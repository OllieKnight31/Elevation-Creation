"""vframes.py: shared helpers for the reel verifiers (verify_safe.py, verify_motion.py) and rerender_segment.py.
Frame reading straight from ffmpeg (one decode pass, numpy), the reel's video and scene boundaries, and the blind Claude reviewer call."""
import json, os, re, subprocess, sys
from pathlib import Path

B = Path(__file__).resolve().parents[2]          # _batch
W, H = 1080, 1920


def need_libs():
    """numpy + PIL: re-exec with the pipeline's own python (.venv-upgrade) when the current one lacks them."""
    try:
        import numpy, PIL  # noqa: F401
    except ImportError:
        alt = B / ".venv-upgrade/bin/python3"
        if alt.exists() and Path(sys.executable).resolve() != alt.resolve():
            os.execv(str(alt), [str(alt)] + sys.argv)
        raise


def probe(path):
    r = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries",
                        "stream=width,height,r_frame_rate,nb_frames:format=duration", "-of", "json", str(path)], capture_output=True, text=True)
    d = json.loads(r.stdout)
    s = d["streams"][0]
    a, b = s["r_frame_rate"].split("/")
    fps = float(a) / float(b)
    dur = float(d["format"]["duration"])
    n = int(s.get("nb_frames") or round(dur * fps))
    return {"w": int(s["width"]), "h": int(s["height"]), "fps": fps, "frames": n, "dur": dur}


def resolve_video(nn, arg=None):
    """--video, else the styled render out/styled/reel-NN-*.mp4, else the newest draft in out/preview."""
    if arg:
        p = Path(arg)
        return p if p.is_absolute() else (B / p)
    c = [p for p in (B / "out/styled").glob(f"reel-{nn}-*.mp4")]
    if c:
        return max(c, key=lambda p: p.stat().st_mtime)
    c = [p for p in (B / "out/preview").glob(f"reel-{nn}-*.mp4")] + [p for p in (B / "out/preview").glob(f"reel-{nn}b-*.mp4")]
    if c:
        return max(c, key=lambda p: p.stat().st_mtime)
    raise SystemExit(f"no rendered reel {nn}: nothing in out/styled/reel-{nn}-*.mp4 or out/preview/ (pass --video)")


def cover_state(video):
    """(offset_sec, inset) when cover_styled.sh has put the 0.1 s cover and the 0.96 inset on this file, else (0, 1)."""
    v = Path(video)
    nc = v.parent / "_nocover" / v.name
    if v.parent.name == "styled" and nc.exists() and nc.stat().st_mtime >= v.stat().st_mtime - 1:
        return 0.1, float(os.environ.get("REEL_INSET", "0.96"))
    return 0.0, 1.0


def scenes(nn):
    """[(k, kind, t0, t1)] in output seconds from work/NN/style.json (the styled build), else []."""
    f = B / "work" / nn / "style.json"
    if not f.exists():
        return []
    return [(s["scene"], s["kind"], float(s["start"]), float(s["end"])) for s in json.loads(f.read_text())["scenes"]]


def stream(path, w=540, h=960, gray=False):
    """Yield (index, frame ndarray HxWx3 uint8 or HxW) for every frame, decoded once and scaled to w x h."""
    import numpy as np
    pix = "gray" if gray else "rgb24"
    ch = 1 if gray else 3
    p = subprocess.Popen(["ffmpeg", "-v", "error", "-i", str(path), "-vf", f"scale={w}:{h}:flags=area", "-f", "rawvideo",
                          "-pix_fmt", pix, "pipe:1"], stdout=subprocess.PIPE)
    size = w * h * ch
    i = 0
    try:
        while True:
            buf = p.stdout.read(size)
            if len(buf) < size:
                break
            a = np.frombuffer(buf, np.uint8)
            yield i, (a.reshape(h, w) if gray else a.reshape(h, w, 3))
            i += 1
    finally:
        p.stdout.close(); p.wait()


def review(prompt, model=None, timeout=1200):
    """A blind Claude reviewer (claude -p, Read tool only, as showcase/slop_review.py). Returns (parsed JSON or None, raw text)."""
    model = model or os.environ.get("REEL_REVIEW_MODEL", "sonnet")
    try:
        r = subprocess.run(["claude", "-p", "--model", model, "--allowedTools", "Read", "--output-format", "json", prompt],
                           capture_output=True, text=True, timeout=timeout, cwd=str(B))
    except Exception as e:
        return None, f"reviewer did not run: {e}"
    try:
        txt = json.loads(r.stdout).get("result", "")
    except Exception:
        return None, (r.stderr or r.stdout)[-400:]
    m = re.search(r"\{.*\}", txt, re.S)
    if not m:
        return None, txt[-400:]
    try:
        return json.loads(m.group(0)), txt
    except Exception:
        return None, txt[-400:]


def fmt(t):
    return f"{t:5.2f}"


def tile(images, cols, label_fn=None, tw=360):
    """Contact sheet of PIL images (same aspect), cols wide, each scaled to tw wide, with a label strip on top of each."""
    from PIL import Image, ImageDraw, ImageFont
    th = int(images[0].height * tw / images[0].width)
    rows = (len(images) + cols - 1) // cols
    sheet = Image.new("RGB", (cols * tw + (cols - 1) * 6, rows * (th + 34) + (rows - 1) * 6), (20, 20, 20))
    try:
        font = ImageFont.truetype("/System/Library/Fonts/Supplemental/Arial Bold.ttf", 24)
    except Exception:
        font = ImageFont.load_default()
    d = ImageDraw.Draw(sheet)
    for i, im in enumerate(images):
        x, y = (i % cols) * (tw + 6), (i // cols) * (th + 40)
        sheet.paste(im.resize((tw, th)), (x, y + 34))
        if label_fn:
            d.text((x + 6, y + 4), label_fn(i), fill=(255, 220, 120), font=font)
    return sheet


def edl_for(nn, dur, offset=0.0):
    """The styled EDL that made this render: work/NN/edl.style.json, else the project's variant 2 (what the server last rendered),
    whichever ends where the video ends (a rebuild after the render changes the cut). (edl dict, path) or (None, why)."""
    cands = [B / "work" / nn / "edl.style.json"]
    try:
        pid = json.loads(cands[0].read_text())["projectId"]
        sys.path.insert(0, str(B)); import paths as P  # noqa: E402
        cands.append(Path(P.APP) / "data/projects" / pid / "variants/2.edl.json")
    except Exception:
        pass
    seen = []
    for c in cands:
        if not c.exists():
            continue
        e = json.loads(c.read_text())
        end = max([sum(s["out"] - s["in"] for s in e["aroll"])] + [o["end"] for o in e["overlays"] if o["id"].startswith("sty")])
        seen.append(f"{c.name} {end:.2f} s")
        if abs(end + offset - dur) < 0.12:
            return e, c
    return None, f"no styled EDL matches the {dur:.2f} s video ({', '.join(seen)}): the reel was rebuilt after this render"


def scenes_from_edl(edl, offset=0.0):
    """[(k, kind, t0, t1)] output seconds, from the sty overlays (sty<NN>_<k>_<kind>)."""
    out = []
    for o in edl["overlays"]:
        p = o["id"].split("_")
        if o["id"].startswith("sty") and len(p) >= 3 and p[1].isdigit():
            out.append((int(p[1]), p[2], o["start"] + offset, o["end"] + offset))
    return sorted(out)


def words_from_edl(edl, offset=0.0):
    """[(t_out, word)]: each kept word placed through the A-roll segments (source in/out -> output time)."""
    segs, t, out = [], 0.0, []
    for s in edl["aroll"]:
        segs.append((s["in"], s["out"], t)); t += s["out"] - s["in"]
    for w in edl.get("words", []):
        for a, b, o in segs:
            if a <= w["start"] < b:
                out.append((round(o + w["start"] - a + offset, 2), w["text"])); break
    return out
