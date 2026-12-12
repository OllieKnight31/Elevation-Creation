#!/usr/bin/env python3
"""qa.py NN K: checks a finished version: frame count = reel length, voice in sync at every join, loudness."""
import json, glob, subprocess, sys, wave, numpy as np
from pathlib import Path
B = Path(__file__).resolve().parents[3]; V = B / "v5"
nn, k = sys.argv[1], sys.argv[2]
out = B / f"out/v5_versions/{nn}/reel-{nn}-v5-{k}.mp4"; W = B / "out/v5_versions/_work"
meta = json.load(open(V / f"public/reels/{nn}/meta.json"))
fr = int(subprocess.run(["ffprobe","-v","error","-count_frames","-select_streams","v","-show_entries","stream=nb_read_frames","-of","csv=p=0",str(out)],capture_output=True,text=True).stdout)
exp = round(meta["duration"] * 30)
subprocess.run(["ffmpeg","-v","error","-y","-i",str(out),"-ac","1","-ar","16000",str(W/"qa_a.wav")],check=True)
subprocess.run(["ffmpeg","-v","error","-y","-i",str(V/f"public/reels/{nn}/voice.wav"),"-ac","1","-ar","16000",str(W/"qa_b.wav")],check=True)
rd = lambda p: (lambda w: np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(float))(wave.open(str(p)))
a, b = rd(W/"qa_a.wav"), rd(W/"qa_b.wav"); sr = 16000
joins = sorted(json.load(open(f))["t0"] for f in glob.glob(str(V/f"reels/{nn}/sections/*/section.json")))
bad = []
for t in joins + [meta["duration"] / 2]:
    i = int(t * sr)
    if i < 4000 or i + 5600 > min(len(a), len(b)): continue
    seg = b[i-4000:i+4000]
    if np.std(seg) < 50: continue   # silence, nothing to match
    best = max(range(-800, 801, 8), key=lambda L: np.dot(a[i-4000+L:i+4000+L], seg))
    if abs(best) > 16: bad.append(f"{t:.2f}s off {best/sr*1000:+.0f}ms")
ln = subprocess.run(["ffmpeg","-hide_banner","-i",str(out),"-af","ebur128","-f","null","-"],capture_output=True,text=True).stderr
I = [l for l in ln.splitlines() if l.strip().startswith("I:")][-1].split()[1]
ok = fr == exp and not bad
print(f"{'PASS' if ok else 'FAIL'} {out.name}: frames {fr}/{exp}, joins {'in sync' if not bad else bad}, loudness {I} LUFS")
sys.exit(0 if ok else 1)
