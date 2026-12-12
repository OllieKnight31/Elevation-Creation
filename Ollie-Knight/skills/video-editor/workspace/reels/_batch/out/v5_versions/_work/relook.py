#!/usr/bin/env python3
"""relook.py NN [K ...] : re-render reel NN's 5 options, each in its own look (v1 teal, v2 ember, v3 rust, v4 night, v5 graphite),
with the cleaned voice and NO music, then join them frame exact (like assemble.py) and burn that option's cover in as frame 1.
Clips: out/v5_versions/_looks/NN/vK/<section>.mp4 (resumable). Final: out/v5_versions/NN/looks/reel-NN-vK.mp4
Covers: out/v5_versions/NN/cover-NN-vK.png (made by the covers driver). Old finals are untouched."""
import json, glob, math, os, subprocess, sys
from pathlib import Path
B = Path(__file__).resolve().parents[3]; V = B / "v5"; W = B / "out/v5_versions"
PREV = os.environ.get("PREVIEW") == "1"   # 2026-12-10: low-quality preview for Ollie first (half scale, own clip dir, Desktop out)
LOOK = {"1": "teal", "2": "ember", "3": "rust", "4": "night", "5": "graphite"}
a = sys.argv[1:]; nn = a[0].zfill(2); ks = [x for x in a[1:] if x.isdigit()] or list("12345")
meta = json.load(open(V / f"public/reels/{nn}/meta.json"))
secs = sorted((json.load(open(f))["t0"], json.load(open(f))["t1"], Path(f).parent.name) for f in glob.glob(str(V / f"reels/{nn}/sections/*/section.json")))
subs = json.load(open(W / "_work/substitutes.json"))
jr = lambda x: math.floor(x + 0.5)
tmp = V / ".scratch" / f"relook_{nn}"; tmp.mkdir(parents=True, exist_ok=True)
def frames(p):
    return int(subprocess.run(["ffprobe", "-v", "error", "-count_frames", "-select_streams", "v", "-show_entries", "stream=nb_read_frames", "-of", "csv=p=0", str(p)], capture_output=True, text=True).stdout.strip() or 0)
for k in ks:
    look = LOOK[k]; cd = W / ("_preview" if PREV else "_looks") / nn / f"v{k}"; cd.mkdir(parents=True, exist_ok=True)
    jobs, clips = [], []
    if nn == "92":   # the approved opening comes from work/92/sample_v5 (Sample composition), rendered per look by open92_looks.sh
        o = cd / "_open.mp4"
        if not o.exists(): sys.exit(f"missing 92 opening for v{k}: reel 92 opens with a one off clip (_open.mp4 per look) that is not part of this kit")
        clips.append(o)
    for t0, t1, s in secs:
        kk = subs.get(f"{nn}/{s}/v{k}", f"v{k}")
        sp = json.load(open(V / f"reels/{nn}/sections/{s}/{kk}.json")); sj = json.load(open(V / f"reels/{nn}/sections/{s}/section.json"))
        sp.setdefault("t0", sj["t0"]); sp.setdefault("t1", sj["t1"]); sp["reel"] = nn
        p = tmp / f"v{k}_{s}.json"; p.write_text(json.dumps(sp)); o = cd / f"{s}.mp4"
        jobs.append({"spec": str(p), "out": str(o), "look": look, "pad": 0.1, "override": {"bed": False}, "skipIfExists": not PREV}); clips.append(o)
    cfg = tmp / f"jobs_v{k}.json"
    cfg.write_text(json.dumps({"scale": 0.5 if PREV else 1.0, "concurrency": int(os.environ.get("CONC", "2")), "crf": 16, "preset": "medium", "imageFormat": "jpeg", "jpegQuality": 95, "audioBitrate": "192k", "jobs": jobs}))
    r = subprocess.run(["node", "tools/render.mjs", str(cfg)], cwd=V)
    if r.returncode: sys.exit(f"render failed for v{k}")
    starts = ([0] if nn == "92" else []) + [jr(t0 * 30) for t0, t1, s in secs]
    total = jr(meta["duration"] * 30)
    want = [(starts[i + 1] if i + 1 < len(starts) else total) - starts[i] for i in range(len(starts))]
    for c, w in zip(clips, want):
        h = frames(c)
        if h < w: sys.exit(f"clip too short: {c} {h} < {w}")
    cover = W / nn / f"cover-{nn}-v{k}.png"
    inp, filt = [], []
    for i, (c, n) in enumerate(zip(clips, want)):
        inp += ["-i", str(c)]
        filt.append(f"[{i}:v]settb=AVTB,setpts=PTS-STARTPTS,fps=30,trim=end_frame={n},setpts=PTS-STARTPTS,scale=1080:1920,setsar=1[v{i}];[{i}:a]aresample=48000,atrim=end={n/30:.6f},apad=whole_dur={n/30:.6f},asetpts=PTS-STARTPTS[a{i}]")
    tot = sum(want) / 30; n = len(clips)
    filt.append("".join(f"[v{i}][a{i}]" for i in range(n)) + f"concat=n={n}:v=1:a=1[vc][a0]")
    if cover.exists():
        inp += ["-loop", "1", "-i", str(cover)]
        filt.append(f"[{n}:v]scale=1080:1920,format=yuv420p[cv];[vc][cv]overlay=0:0:enable='eq(n,0)':shortest=1[v]")
    else:
        filt.append("[vc]null[v]")
    filt.append(f"[a0]loudnorm=I=-14:TP=-1.0:LRA=11,afade=t=out:st={tot-0.4:.3f}:d=0.4,aresample=48000[a]")
    out = (Path.home() / "Desktop" / f"Reel {nn} v{k} PREVIEW.mp4") if PREV else W / nn / "looks" / f"reel-{nn}-v{k}.mp4"; out.parent.mkdir(parents=True, exist_ok=True)
    r = subprocess.run(["ffmpeg", "-v", "error", "-y", *inp, "-filter_complex", ";".join(filt), "-map", "[v]", "-map", "[a]", "-c:v", "libx264", "-crf", "17", "-preset", "slow", "-pix_fmt", "yuv420p", "-r", "30", "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", str(out)], capture_output=True, text=True)
    if r.returncode: sys.exit(r.stderr[-1500:])
    print(f"DONE {out.name} {look}: {frames(out)} frames (want {sum(want)}), cover {'yes' if cover.exists() else 'NO'}", flush=True)
