#!/usr/bin/env python3
"""render_section.py NN spec.json out.mp4 [--poster-at S] [--scale 0.5] [--concurrency 2] [--safe]
   render_section.py NN --many spec1.json:out1.mp4 spec2.json:out2.mp4 ...   (one bundle, several clips: use for a section's variants)

Renders the spec's [t0, t1] of reel NN (output seconds of the final cut) at 540x960 draft quality with the real face,
voice, captions, bed and SFX, and writes out.jpg next to out.mp4 (poster at spec.posterAt, else the middle).
Needs `python3 tools/prep.py NN` first. Concurrency stays at 2 (the Mac is shared). Clips over 4.3 MB are re-encoded
smaller so a review site upload stays small (the uploader, style_sync.py, is private and not part of this kit).
"""
import json
import os
import subprocess
import sys
import tempfile
from pathlib import Path

V = Path(__file__).resolve().parents[1]
LIMIT = 4_300_000


def main():
    a = sys.argv[1:]
    if len(a) < 2:
        sys.exit(__doc__)
    nn = a[0].zfill(2)
    opt = lambda k, d: a[a.index(k) + 1] if k in a else d
    if not (V / f"public/reels/{nn}/meta.json").exists():
        sys.exit(f"reel {nn} is not prepped: python3 {V}/tools/prep.py {nn}")
    pairs = []
    if a[1] == "--many":
        for x in a[2:]:
            if x.startswith("--"):
                break
            s, o = x.rsplit(":", 1); pairs.append((s, o))
    else:
        pairs.append((a[1], a[2]))
    jobs = []
    (V / ".scratch").mkdir(exist_ok=True)
    tmpdir = Path(tempfile.mkdtemp(prefix="v5r_", dir=V / ".scratch"))
    for i, (s, o) in enumerate(pairs):
        sp = json.loads(Path(s).read_text())
        sec = Path(s).resolve().parent / "section.json"      # variants inside a section folder inherit its t0/t1
        if sec.exists():
            sj = json.loads(sec.read_text())
            sp.setdefault("t0", sj["t0"]); sp.setdefault("t1", sj["t1"])
        sp["reel"] = str(sp.get("reel", nn)).zfill(2)
        if "--safe" in a:
            sp["safe"] = True
        fixed = tmpdir / f"{i:03d}_{Path(s).parent.name}_{Path(s).stem}.json"; fixed.write_text(json.dumps(sp))
        o = Path(o).resolve(); o.parent.mkdir(parents=True, exist_ok=True)
        j = {"spec": str(fixed), "out": str(o), "poster": str(o.with_suffix(".jpg"))}
        if "--poster-at" in a:
            j["posterAt"] = float(opt("--poster-at", 0))
        jobs.append(j)
    cfg = tmpdir / "jobs.json"
    if "--hq" in a:   # best quality: full 1080x1920, lossless frames, slow x264
        c = {"scale": 1.0, "concurrency": int(opt("--concurrency", 3)), "crf": 16, "preset": "slow", "imageFormat": "png",
             "audioBitrate": "192k", "posterQuality": 92, "jobs": jobs}
    else:
        c = {"scale": float(opt("--scale", 0.5)), "concurrency": int(opt("--concurrency", 2)), "crf": 23, "jobs": jobs}
    cfg.write_text(json.dumps(c))
    r = subprocess.run(["node", str(V / "tools/render.mjs"), str(cfg)], cwd=V)
    for j in jobs:
        p = Path(j["out"])
        if p.exists() and p.stat().st_size > LIMIT and "--nocap" not in a:
            tmp = p.with_suffix(".small.mp4")
            if "--hq" in a:   # keep 1080p, two-pass to land just under the upload limit
                dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", p],
                                           capture_output=True, text=True).stdout.strip() or 5)
                kbps = int((LIMIT * 0.93 * 8 / 1000) / dur) - 160
                log = str(p.with_suffix(".2pass"))
                base = ["ffmpeg", "-v", "error", "-y", "-i", p, "-c:v", "libx264", "-preset", "slow", "-b:v", f"{kbps}k", "-pix_fmt", "yuv420p", "-passlogfile", log]
                subprocess.run(base + ["-pass", "1", "-an", "-f", "mp4", "/dev/null"], check=True)
                subprocess.run(base + ["-pass", "2", "-c:a", "aac", "-b:a", "160k", "-movflags", "+faststart", tmp], check=True)
                for f in p.parent.glob(p.stem + ".2pass*"):
                    f.unlink()
            else:
                subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", p, "-c:v", "libx264", "-crf", "28", "-preset", "fast", "-c:a", "aac", "-b:a", "96k", tmp], check=True)
            tmp.replace(p)
            print(f"re-encoded {p.name} to {p.stat().st_size / 1e6:.1f} MB")
    for f in tmpdir.iterdir():
        f.unlink()
    tmpdir.rmdir()
    sys.exit(r.returncode)


if __name__ == "__main__":
    main()
