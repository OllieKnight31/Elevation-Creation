#!/usr/bin/env python3
"""assemble.py NN K [--src DIR] : join reel NN's section clips (option vK) into one finished 1080x1920 reel.
Each clip's audio is trimmed to its exact frame length so joins don't drift. Reel 92 starts with the approved opening.
Output: out/v5_versions/NN/reel-NN-v5-K.mp4 (loudness -14 LUFS, 0.4 s fade at the end)."""
import json, glob, subprocess, sys, os
from pathlib import Path
B = Path(__file__).resolve().parents[3]            # reels/_batch
V = B / "v5"
nn, k = sys.argv[1], sys.argv[2]
masters = B / "out/v5_versions/_masters" / nn
var = B / "brand/anim_variants" / nn
meta = json.load(open(V / f"public/reels/{nn}/meta.json"))
secs = sorted((json.load(open(f))["t0"], json.load(open(f))["t1"], Path(f).parent.name) for f in glob.glob(str(V / f"reels/{nn}/sections/*/section.json")))
subs = json.load(open(B / "out/v5_versions/_work/substitutes.json")) if (B / "out/v5_versions/_work/substitutes.json").exists() else {}
clips = []
if nn == "92":
    clips.append(str(B / "out/preview/reel-92-sample-v5-1080.mp4"))
for a, b, s in secs:
    kk = subs.get(f"{nn}/{s}/v{k}", f"v{k}")
    m = masters / s / f"{kk}.mp4"
    clips.append(str(m if m.exists() else var / s / f"{kk}.mp4"))
def frames(p):
    return int(subprocess.run(["ffprobe", "-v", "error", "-count_frames", "-select_streams", "v", "-show_entries", "stream=nb_read_frames", "-of", "csv=p=0", p], capture_output=True, text=True).stdout.strip())
import math
jr = lambda x: math.floor(x + 0.5)            # Remotion rounds halves up (JS Math.round)
starts = ([0] if nn == "92" else []) + [jr(a * 30) for a, b, s in secs]
total = jr(meta["duration"] * 30)
want = [(starts[i + 1] if i + 1 < len(starts) else total) - starts[i] for i in range(len(starts))]
have = [frames(c) for c in clips]
for c, w, h in zip(clips, want, have):
    if h < w:
        sys.exit(f"clip too short: {c} has {h} frames, join needs {w}")
fr = want                                       # longer clips are trimmed to meet the next section exactly
inp, filt = [], []
for i, (c, n) in enumerate(zip(clips, fr)):
    inp += ["-i", c]
    filt.append(f"[{i}:v]settb=AVTB,setpts=PTS-STARTPTS,fps=30,trim=end_frame={n},setpts=PTS-STARTPTS,scale=1080:1920,setsar=1[v{i}];[{i}:a]aresample=48000,atrim=end={n/30:.6f},apad=whole_dur={n/30:.6f},asetpts=PTS-STARTPTS[a{i}]")
tot = sum(fr) / 30
cat = "".join(f"[v{i}][a{i}]" for i in range(len(clips))) + f"concat=n={len(clips)}:v=1:a=1[v][a0]"
filt.append(cat)
filt.append(f"[a0]loudnorm=I=-14:TP=-1.0:LRA=11,afade=t=out:st={tot-0.4:.3f}:d=0.4,aresample=48000[a]")
out = B / "out/v5_versions" / nn / f"reel-{nn}-v5-{k}.mp4"
out.parent.mkdir(parents=True, exist_ok=True)
cmd = ["ffmpeg", "-v", "error", "-y", *inp, "-filter_complex", ";".join(filt), "-map", "[v]", "-map", "[a]",
       "-c:v", "libx264", "-crf", "17", "-preset", "slow", "-pix_fmt", "yuv420p", "-r", "30", "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", str(out)]
r = subprocess.run(cmd, capture_output=True, text=True)
if r.returncode:
    sys.exit(r.stderr[-2000:])
got = frames(str(out))
print(f"{out.name}: {len(clips)} clips, {got} frames (expected {sum(fr)}, reel {round(meta['duration']*30)}), {os.path.getsize(out)/1e6:.1f} MB")
