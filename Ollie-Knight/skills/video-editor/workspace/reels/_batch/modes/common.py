"""Shared helpers for the extra footage modes (long-form, screen, b-roll).

Runtime: the editor app's pipeline venv (numpy, OpenCV, MediaPipe, requests, and the vedit modules we reuse).
`ensure_runtime()` re-runs the calling script under that venv when it was started with a plain python3.
Nothing here writes outside the output folder the caller passes in."""
from __future__ import annotations

import json
import os
import re
import subprocess
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent            # _batch/modes
BATCH = HERE.parent                               # _batch
CLIENT = BATCH.parent.parent                      # ROOT: the folder that holds reels/
APP = CLIENT / "ai-video-editor/app"
PIPE = APP / "pipeline"
APP_PY = PIPE / ".venv/bin/python"
# The transcriber: modes/whisper_cli.py (faster-whisper) run by the pipeline Python that doctor.sh --fix makes.
# Override with VEDIT_WHISPER_CLI (a script taking --input --output --format json --model --language --word-timestamps)
# and VEDIT_WHISPER_PY (the Python that runs it).
WHISPER_PY = Path(os.environ.get("VEDIT_WHISPER_PY") or BATCH / ".venv-upgrade/bin/python")
WHISPER_CLI = Path(os.environ.get("VEDIT_WHISPER_CLI") or HERE / "whisper_cli.py")


def log(msg: str) -> None:
    sys.stderr.write(msg.rstrip() + "\n")
    sys.stderr.flush()


def ensure_runtime() -> None:
    """Re-exec under the app venv if numpy / cv2 are missing here. Fails safe: if the venv is gone we keep going and the
    callers fall back (centre crops, no face tracking)."""
    try:
        import cv2  # noqa: F401
        import numpy  # noqa: F401
    except ImportError:
        if APP_PY.exists() and Path(sys.executable).resolve() != APP_PY.resolve() and not os.environ.get("MODES_NO_REEXEC"):
            os.environ["MODES_NO_REEXEC"] = "1"
            os.execv(str(APP_PY), [str(APP_PY), *sys.argv])
        log("[modes] numpy/cv2 not available and the app venv is missing: face tracking and zoom paths are off")
    if str(PIPE) not in sys.path:
        sys.path.insert(0, str(PIPE))


def sh(cmd: list, check: bool = True, **kw) -> subprocess.CompletedProcess:
    p = subprocess.run([str(c) for c in cmd], capture_output=True, text=True, **kw)
    if check and p.returncode != 0:
        raise RuntimeError(f"{Path(str(cmd[0])).name} failed: {p.stderr[-600:]}")
    return p


def probe(path: Path) -> dict:
    d = json.loads(sh(["ffprobe", "-v", "error", "-print_format", "json", "-show_format", "-show_streams", path]).stdout)
    v = next((s for s in d["streams"] if s.get("codec_type") == "video"), {})
    a = next((s for s in d["streams"] if s.get("codec_type") == "audio"), None)
    w, h = int(v.get("width", 0)), int(v.get("height", 0))
    rot = 0
    for sd in v.get("side_data_list", []) or []:
        if "rotation" in sd:
            rot = int(float(sd["rotation"]))
    if abs(rot) % 180 == 90:
        w, h = h, w
    num, den = (v.get("avg_frame_rate") or "30/1").split("/")
    fps = float(num) / float(den) if float(den or 0) else 30.0
    return {"duration": float(d["format"].get("duration") or 0), "width": w, "height": h, "fps": fps or 30.0, "hasAudio": a is not None}


# ------------------------------------------------------------------ transcription

def transcribe(media: Path, out_dir: Path, model: str = "small") -> dict:
    """faster-whisper via modes/whisper_cli.py (or VEDIT_WHISPER_CLI). Same JSON shape as _batch/tx/<CLIP>.json (segments with words). Cached."""
    out_dir.mkdir(parents=True, exist_ok=True)
    cached = out_dir / "transcript.json"
    if cached.exists():
        return json.loads(cached.read_text())
    wav = out_dir / "audio16k.wav"
    sh(["ffmpeg", "-v", "error", "-y", "-i", media, "-vn", "-ac", "1", "-ar", "16000", "-c:a", "pcm_s16le", wav])
    if not WHISPER_PY.exists() or not WHISPER_CLI.exists():
        raise RuntimeError(f"the transcriber is not set up ({WHISPER_PY} with {WHISPER_CLI}): run ./doctor.sh --fix, or set VEDIT_WHISPER_PY and VEDIT_WHISPER_CLI")
    sh([WHISPER_PY, WHISPER_CLI, "--input", wav, "--output", out_dir, "--format", "json", "--model", model, "--language", "en", "--word-timestamps"])
    got = out_dir / "audio16k.json"
    if not got.exists():
        raise RuntimeError("whisper produced no JSON")
    got.rename(cached)
    wav.unlink(missing_ok=True)
    return json.loads(cached.read_text())


def words_of(tx: dict) -> list[dict]:
    out = []
    for sg in tx.get("segments", []):
        for w in sg.get("words", []) or []:
            t = (w.get("word") or w.get("text") or "").strip()
            if t:
                out.append({"t": t, "s": float(w["start"]), "e": float(w["end"])})
    return out


END = re.compile(r"[.?!][\"')\]]*$")


def sentences(words: list[dict], max_gap: float = 1.2, max_words: int = 45) -> list[dict]:
    """Sentence units from word timings: split at . ? ! or a long pause."""
    out, cur = [], []
    for i, w in enumerate(words):
        cur.append(w)
        nxt = words[i + 1] if i + 1 < len(words) else None
        if END.search(w["t"]) or nxt is None or nxt["s"] - w["e"] > max_gap or len(cur) >= max_words:
            out.append({"id": f"s{len(out)}", "start": cur[0]["s"], "end": cur[-1]["e"], "text": " ".join(x["t"] for x in cur)})
            cur = []
    return out


# ------------------------------------------------------------------ Claude (subscription through the app's adapter)

def claude_json(system: str, user: str, schema: dict, stage: str, model: str | None = None, effort: str = "medium", validate=None) -> dict | None:
    """Structured Claude call through vedit.providers.llm (CLAUDE_BILLING=subscription runs `claude -p` on Ollie's plan).
    Returns None when Claude is not reachable, so callers can fall back."""
    try:
        os.environ.setdefault("CLAUDE_BILLING", "subscription")
        from vedit.providers.llm import CLAUDE_DEFAULT, call_json, claude_available
        if not claude_available():
            log("[modes] Claude not available: falling back")
            return None
        return call_json(system, user, schema, stage=stage, provider="claude", model=model or CLAUDE_DEFAULT, effort=effort, validate=validate)
    except Exception as e:  # noqa: BLE001
        log(f"[modes] Claude call failed ({type(e).__name__}: {str(e)[:200]}): falling back")
        return None


# ------------------------------------------------------------------ frame IO + crop paths

def read_frames(src: Path, t0: float, dur: float, w: int, h: int, fps: float):
    import numpy as np
    cmd = ["ffmpeg", "-v", "error", "-ss", f"{t0:.3f}", "-t", f"{dur:.3f}", "-i", str(src), "-vf", f"fps={fps},scale={w}:{h}",
           "-f", "rawvideo", "-pix_fmt", "rgb24", "-"]
    p = subprocess.Popen(cmd, stdout=subprocess.PIPE)
    n = w * h * 3
    i = 0
    try:
        while True:
            buf = p.stdout.read(n)
            if len(buf) < n:
                break
            yield i / fps, np.frombuffer(buf, np.uint8).reshape(h, w, 3)
            i += 1
    finally:
        p.stdout.close()
        p.wait()


def interp(keys: list[dict], t: float, fields=("x", "y", "w", "h")) -> dict:
    """Linear interpolation of crop keys [{t, x, y, w, h}] with smoothstep easing between keys."""
    if not keys:
        return {"x": 0.0, "y": 0.0, "w": 1.0, "h": 1.0}
    if t <= keys[0]["t"]:
        return {f: keys[0][f] for f in fields}
    for a, b in zip(keys, keys[1:]):
        if a["t"] <= t <= b["t"]:
            u = (t - a["t"]) / max(1e-6, b["t"] - a["t"])
            u = u * u * (3 - 2 * u)
            return {f: a[f] + (b[f] - a[f]) * u for f in fields}
    return {f: keys[-1][f] for f in fields}


def render_layout(src: Path, t0: float, dur: float, out: Path, size: tuple[int, int], panels, fps: float = 30.0,
                  audio_src: Path | None = None, audio_t0: float | None = None, bubble=None, crf: int = 26, preset: str = "veryfast") -> Path:
    """Render a 9:16 picture from one source window.
    panels: list of (keys, (px, py, pw, ph)) where keys is a normalised crop path in clip seconds and the box is where it lands
    on the output canvas. bubble: optional (src2, t0_2, keys2, (cx, cy, r)) circular face cam, same timing.
    Frames go through numpy + OpenCV (the crop moves per frame, which ffmpeg's crop filter cannot do)."""
    import cv2
    import numpy as np
    info = probe(src)
    sw, sh_ = info["width"], info["height"]
    # decode at a size that keeps detail for the largest zoom but stays light
    dec_w = min(sw, 1920)
    dec_h = int(round(sh_ * dec_w / sw / 2) * 2)
    W, H = size
    out.parent.mkdir(parents=True, exist_ok=True)
    tmp = out.with_suffix(".video.mp4")
    enc = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", f"{fps}", "-i", "-",
                            "-c:v", "libx264", "-preset", preset, "-crf", str(crf), "-pix_fmt", "yuv420p", str(tmp)], stdin=subprocess.PIPE)
    cam_iter = None
    if bubble:
        b_src, b_t0, b_keys, (bcx, bcy, br) = bubble
        bi = probe(b_src)
        bw = min(bi["width"], 960)
        bh = int(round(bi["height"] * bw / bi["width"] / 2) * 2)
        cam_iter = read_frames(b_src, b_t0, dur, bw, bh, fps)
        yy, xx = np.ogrid[:2 * br, :2 * br]
        dist = np.sqrt((xx - br + 0.5) ** 2 + (yy - br + 0.5) ** 2)
        alpha = np.clip(br - dist, 0, 1)[..., None].astype(np.float32)        # anti-aliased circle
        ring = ((dist > br - 6) & (dist <= br)).astype(np.float32)[..., None]
    canvas = np.zeros((H, W, 3), np.uint8)
    n = 0
    for t, img in read_frames(src, t0, dur, dec_w, dec_h, fps):
        canvas[:] = 14
        for keys, (px, py, pw, ph) in panels:
            r = interp(keys, t)
            x0, y0 = int(r["x"] * dec_w), int(r["y"] * dec_h)
            x1, y1 = max(x0 + 2, int((r["x"] + r["w"]) * dec_w)), max(y0 + 2, int((r["y"] + r["h"]) * dec_h))
            crop = img[max(0, y0):min(dec_h, y1), max(0, x0):min(dec_w, x1)]
            canvas[py:py + ph, px:px + pw] = cv2.resize(crop, (pw, ph), interpolation=cv2.INTER_AREA if crop.shape[1] > pw else cv2.INTER_LINEAR)
        if cam_iter is not None:
            try:
                _, cimg = next(cam_iter)
                ch, cw = cimg.shape[:2]
                r = interp(b_keys, t)
                x0, y0 = int(r["x"] * cw), int(r["y"] * ch)
                side = int(min(r["w"] * cw, r["h"] * ch))
                sq = cimg[y0:y0 + side, x0:x0 + side]
                if sq.size:
                    sq = cv2.resize(sq, (2 * br, 2 * br), interpolation=cv2.INTER_AREA).astype(np.float32)
                    sq = sq * (1 - ring) + 245 * ring
                    ys, xs = bcy - br, bcx - br
                    region = canvas[ys:ys + 2 * br, xs:xs + 2 * br].astype(np.float32)
                    canvas[ys:ys + 2 * br, xs:xs + 2 * br] = (sq * alpha + region * (1 - alpha)).astype(np.uint8)
            except StopIteration:
                cam_iter = None
        enc.stdin.write(canvas.tobytes())
        n += 1
    enc.stdin.close()
    enc.wait()
    a_src = audio_src or src
    a_t0 = t0 if audio_t0 is None else audio_t0
    if probe(a_src)["hasAudio"]:
        sh(["ffmpeg", "-v", "error", "-y", "-i", tmp, "-ss", f"{a_t0:.3f}", "-t", f"{dur:.3f}", "-i", a_src, "-map", "0:v", "-map", "1:a",
            "-c:v", "copy", "-c:a", "aac", "-b:a", "128k", "-shortest", "-movflags", "+faststart", out])
        tmp.unlink(missing_ok=True)
    else:
        tmp.rename(out)
    log(f"[modes] rendered {out.name}: {n} frames")
    return out


def fit_rect(cx: float, cy: float, w: float, h: float) -> dict:
    x = min(max(cx - w / 2, 0.0), 1 - w)
    y = min(max(cy - h / 2, 0.0), 1 - h)
    return {"x": round(x, 4), "y": round(y, 4), "w": round(w, 4), "h": round(h, 4)}


def write_json(path: Path, data) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(data, indent=1, ensure_ascii=False) + "\n")
