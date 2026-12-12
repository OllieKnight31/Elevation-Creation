#!/usr/bin/env python3
"""prep.py NN [--force] [--skip-matte] [--crop-x 458]

Builds the per-reel inputs every V5 section render needs, for the WHOLE final cut of reel NN:

  v5/public/reels/NN/face.webm    1080x1080 face plate with alpha (Apple Vision person matte), cut exactly like the reel
  v5/public/reels/NN/voice.wav    the cleaned voice (voice_dn.wav) cut by the same segments, 48 kHz mono, -16 LUFS
  v5/public/reels/NN/words.json   faster-whisper small.en word timings in OUTPUT seconds of the final cut [{w,s,e}]
  v5/public/reels/NN/scenes.json  scene table in output seconds (from work/NN/words.json) with the words inside each scene
  v5/public/reels/NN/meta.json    project id, segments, duration, the "current" video (draft or delivered) and its offset
  v5/public/reels/NN/assets/      empty folder for this reel's real captures used by the section specs

Source of truth for the cut: work/NN/edl.style.json "aroll" (source in/out of the editor project's raw.mp4 and
work/voice_dn.wav). It matches the delivered reel for 93 to 98 and the 2026-12-04 tight draft for 92 (checked by duration).
Same approach as work/92/sample_v5/build/cut.py: fixed 1296 square crop of the 2304x1296 camera at x=458, scaled to 1080.
--frame-exact (optional, 2026-12-09): cut the face by frame index so the face never drifts from the voice. Each piece
takes round(out_end*30) - round(out_start*30) frames starting at the raw frame nearest its in point (raw video starts at
its own start_time). Without it, time trims of pieces not on whole frames add up to a few frames of lag (reel 92: 2 frames
at 12.93).
Intermediates (face_sq.mp4, matte frames) live in v5/.scratch/NN and are deleted at the end. Footage is never touched.
"""
import json
import os
import shutil
import subprocess
import sys
import time
from pathlib import Path

B = Path(__file__).resolve().parents[2]            # reels/_batch
V = B / "v5"
APP = Path(os.environ.get("VEDIT_ROOT") or B.parent.parent) / "ai-video-editor/app"   # ROOT (the folder holding reels/) / ai-video-editor/app, as paths.py
MATTE = APP / "pipeline/tools/person-matte/person-matte"
VENV_PY = B / ".venv-upgrade/bin/python3"
FPS = 30


def run(cmd, **kw):
    r = subprocess.run([str(c) for c in cmd], capture_output=True, text=True, **kw)
    if r.returncode:
        sys.exit(f"failed: {' '.join(map(str, cmd))[:300]}\n{r.stderr[-2000:]}")
    return r.stdout


def current_video(nn):
    """the existing reel to cut 'current' clips from: the newest tight draft if it matches the edl, else the delivered one"""
    prev = sorted((B / "out/preview").glob(f"reel-{nn}-*-draft.mp4"))
    delivered = None
    for f in sorted((B / "out/delivered").glob(f"reel-{nn}-*.delivery.json")):
        src = json.loads(f.read_text()).get("source")
        if src and Path(src).exists():
            delivered = Path(src)
    if not delivered:
        delivered = next(iter(sorted((B / "out/styled").glob(f"reel-{nn}-*.mp4"))), None)
    return prev, delivered


def dur(p):
    return float(run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", p]).strip())


def pcm(p, t=None, sr=8000):
    import numpy as np
    cmd = ["ffmpeg", "-v", "error"] + (["-t", str(t)] if t else []) + ["-i", p, "-ac", "1", "-ar", str(sr), "-f", "f32le", "-"]
    return np.frombuffer(subprocess.run(cmd, capture_output=True).stdout, np.float32)


def offset_of(voice, video):
    """seconds the video's audio is late against the cut voice (xcorr of the first 12 s, 8 kHz)"""
    import numpy as np
    a = pcm(voice, 12); b = pcm(video, 12.5)
    n = 1 << int(np.ceil(np.log2(len(a) + len(b))))
    c = np.fft.irfft(np.fft.rfft(b, n) * np.conj(np.fft.rfft(a, n)), n)
    lag = int(np.argmax(c[: int(1.0 * 8000)]))      # only look for 0 to 1 s of lead-in (the 0.1 s cover)
    neg = int(np.argmax(c[-int(0.3 * 8000):]))
    if c[-int(0.3 * 8000) + neg] > c[lag]:
        return -(int(0.3 * 8000) - neg) / 8000
    return lag / 8000


def main():
    args = sys.argv[1:]
    if not args:
        sys.exit(__doc__)
    nn = args[0].zfill(2)
    force = "--force" in args
    crop_x = int(args[args.index("--crop-x") + 1]) if "--crop-x" in args else 458
    t_start = time.time()
    edl_p = B / f"work/{nn}/edl.style.json"
    if not edl_p.exists():
        edl_p = B / f"work/{nn}/edl.json"
    edl = json.loads(edl_p.read_text())
    pid = edl["projectId"]
    P = APP / f"data/projects/{pid}"
    raw = P / "source/raw.mp4"
    vdn = P / (edl.get("audio", {}).get("enhancedAudioPath") or "work/voice_dn.wav")
    if not vdn.exists():   # no cleaned voice (the voice clean-up tool is not installed, or REEL_DENOISE=0): use the camera sound of the take
        vdn = raw
    if (P / "work/voice_dfn.wav").exists():   # 2026-12-09: raw mic + DeepFilterNet3 (tools/dfn_voice.py), removes the static
        vdn = P / "work/voice_dfn.wav"
    segs = [(round(s["in"], 3), round(s["out"], 3), s.get("audio") or {}) for s in edl["aroll"] if s.get("sourceId", "src_main") == "src_main"]
    if len(segs) != len(edl["aroll"]):
        sys.exit("edl has a-roll from more than one source; extend prep.py before using it")
    total = sum(b - a for a, b, _ in segs)
    out = V / f"public/reels/{nn}"
    (out / "assets").mkdir(parents=True, exist_ok=True)
    scratch = V / f".scratch/{nn}"
    scratch.mkdir(parents=True, exist_ok=True)

    # ---- face square + voice, cut like the reel (cut.py approach) ----
    face_sq = scratch / "face_sq.mp4"
    voice = out / "voice.wav"
    if force or not (out / "face.webm").exists() or not voice.exists():
        fc = []
        o = 0.0
        exact = "--frame-exact" in args
        if exact:
            vst = float(run(["ffprobe", "-v", "error", "-select_streams", "v", "-show_entries", "stream=start_time", "-of", "csv=p=0", raw]).strip() or 0)
        for i, (a, b, au) in enumerate(segs):
            fi = (au.get("fadeInMs", 30) or 0) / 1000; fo = (au.get("fadeOutMs", 30) or 0) / 1000; g = au.get("gainDb", 0) or 0
            if exact:
                nf = round((o + b - a) * FPS) - round(o * FPS); sf = round((a - vst) * FPS)
                fc.append(f"[0:v]trim=start_frame={sf}:end_frame={sf + nf},setpts=N/({FPS}*TB),crop=1296:1296:{crop_x}:0,scale=1080:1080[v{i}]")
                o += b - a
            else:
                fc.append(f"[0:v]trim=start={a}:end={b},setpts=PTS-STARTPTS,crop=1296:1296:{crop_x}:0,scale=1080:1080[v{i}]")
            fc.append(f"[1:a]atrim=start={a}:end={b},asetpts=PTS-STARTPTS,volume={g}dB,afade=t=in:d={max(fi, 0.001)},"
                      f"afade=t=out:st={max(0, b - a - fo):.3f}:d={max(fo, 0.001)}[a{i}]")
        n = len(segs)
        fc.append("".join(f"[v{i}]" for i in range(n)) + f"concat=n={n}:v=1:a=0[v]")
        fc.append("".join(f"[a{i}]" for i in range(n)) + f"concat=n={n}:v=0:a=1,aformat=channel_layouts=mono[a]")
        tmpv = scratch / "voice_raw.wav"
        run(["ffmpeg", "-v", "error", "-y", "-i", raw, "-i", vdn, "-filter_complex", ";".join(fc),
             "-map", "[v]", "-c:v", "libx264", "-crf", "16", "-preset", "fast", "-r", FPS, "-an", face_sq,
             "-map", "[a]", "-ar", "48000", tmpv])
        # one fixed gain to -16 LUFS integrated (keeps the relative dynamics of the delivered voice)
        meas = subprocess.run(["ffmpeg", "-nostats", "-i", tmpv, "-af", "ebur128", "-f", "null", "-"], capture_output=True, text=True).stderr
        I = [l for l in meas.splitlines() if l.strip().startswith("I:")]
        lufs = float(I[-1].split()[1]) if I else -16.0
        run(["ffmpeg", "-v", "error", "-y", "-i", tmpv, "-af", f"volume={-16.0 - lufs:.2f}dB,alimiter=limit=0.95", "-ar", "48000", voice])
        tmpv.unlink()
        print(f"[{nn}] cut {n} segments, {total:.2f} s; voice {lufs:.1f} LUFS -> -16 ({time.time() - t_start:.0f} s)")

        # ---- person matte -> alpha webm ----
        if "--skip-matte" in args:
            run(["ffmpeg", "-v", "error", "-y", "-i", face_sq, "-c:v", "libvpx-vp9", "-b:v", "3M", "-deadline", "realtime",
                 "-cpu-used", "8", "-row-mt", "1", out / "face.webm"])
        else:
            t1 = time.time()
            md = scratch / "matte"
            shutil.rmtree(md, ignore_errors=True)
            run([MATTE, "--input", face_sq, "--start", 0, "--duration", f"{dur(face_sq) + 0.2:.2f}", "--out", md,
                 "--mask-only", "--max-width", 1080, "--quality", "accurate"])
            frames = sorted(md.glob("f_*.png"))
            print(f"[{nn}] matte {len(frames)} frames ({time.time() - t1:.0f} s)")
            t2 = time.time()
            run(["ffmpeg", "-v", "error", "-y", "-i", face_sq, "-framerate", FPS, "-i", md / "f_%05d.png", "-filter_complex",
                 "[0:v]eq=contrast=1.06:saturation=1.08:gamma=0.98,colorbalance=rs=0.03:bs=-0.03:rh=0.02,format=rgba[c];"
                 "[1:v]format=gray,erosion,erosion,gblur=sigma=1.2[m];[c][m]alphamerge,format=yuva420p[v]",
                 "-map", "[v]", "-c:v", "libvpx-vp9", "-pix_fmt", "yuva420p", "-b:v", "5M", "-deadline", "realtime",
                 "-cpu-used", "8", "-row-mt", "1", "-auto-alt-ref", "0", out / "face.webm"])
            shutil.rmtree(md, ignore_errors=True)
            print(f"[{nn}] alpha webm ({time.time() - t2:.0f} s)")
        face_sq.unlink(missing_ok=True)

    # ---- whisper word timings in output seconds ----
    wj = out / "words.json"
    if force or not wj.exists():
        t3 = time.time()
        code = ("import json,sys\nfrom faster_whisper import WhisperModel\n"
                "m=WhisperModel('small.en',device='cpu',compute_type='int8')\n"
                "segs,_=m.transcribe(sys.argv[1],word_timestamps=True,language='en',vad_filter=False)\n"
                "out=[{'w':w.word.strip(),'s':round(w.start,2),'e':round(w.end,2)} for s in segs for w in s.words]\n"
                "json.dump(out,open(sys.argv[2],'w'))\n")
        py = VENV_PY if VENV_PY.exists() else "python3"
        run([py, "-c", code, voice, wj])
        print(f"[{nn}] whisper {len(json.loads(wj.read_text()))} words ({time.time() - t3:.0f} s)")
    words = json.loads(wj.read_text())

    # ---- scene table ----
    sc = json.loads((B / f"work/{nn}/words.json").read_text())
    scenes = []
    for k in sorted(sc, key=lambda x: int(x)):
        s = sc[k]; a = float(s["start"]); b = a + float(s["seconds"])
        scenes.append({"scene": int(k), "kind": s.get("kind"), "t0": round(a, 2), "t1": round(b, 2),
                       "text": " ".join(w["w"] for w in words if a - 0.05 <= w["s"] < b - 0.05)})
    (out / "scenes.json").write_text(json.dumps(scenes, indent=1))

    # ---- the current reel to compare against ----
    prev, delivered = current_video(nn)
    cur = None
    for p in prev + ([delivered] if delivered else []):
        if p and abs(dur(p) - total) < 0.6:
            cur = p; break
    cur = cur or delivered
    off = round(offset_of(voice, cur), 3) if cur else None
    meta = {"reel": nn, "projectId": pid, "edl": str(edl_p), "raw": str(raw), "voiceSource": str(vdn), "cropX": crop_x,
            "segments": [[a, b] for a, b, _ in segs], "duration": round(total, 3), "fps": FPS,
            "current": {"path": str(cur) if cur else None, "duration": round(dur(cur), 3) if cur else None,
                        "offset": off, "note": "current clip for output t = current video at t + offset"},
            "builtAt": time.strftime("%Y-%m-%d %H:%M:%S")}
    (out / "meta.json").write_text(json.dumps(meta, indent=1))
    shutil.rmtree(scratch, ignore_errors=True)
    size = sum(f.stat().st_size for f in out.rglob("*") if f.is_file()) / 1e6
    print(f"[{nn}] done in {time.time() - t_start:.0f} s: {out} ({size:.1f} MB); current={cur} offset={off}")


if __name__ == "__main__":
    main()
