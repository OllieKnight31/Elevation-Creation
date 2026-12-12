#!/usr/bin/env python3
"""reaudio.py NN [K ...] [--out-dir DIR] : rebuild the sound of finished reel NN option(s) K with the current
public/reels/NN/voice.wav, without touching the picture.

Per section it renders audio only (Remotion, same spec, same SFX and bed) for the option assemble.py used
(substitutes.json applied), joins them with the exact frame trims assemble.py uses, -14 LUFS + 0.4 s fade,
then copies the existing video stream and swaps in the new audio.
Old finals are moved to out/v5_versions/_before_audio_fix/NN/ once (never deleted).
Reel 92's opening audio is rendered from v5/specs/proof_92_open.json.
"""
import json, glob, math, os, shutil, subprocess, sys
from pathlib import Path

B = Path(__file__).resolve().parents[3]            # reels/_batch
V = B / "v5"
W = B / "out/v5_versions"
args = sys.argv[1:]
nn = args[0].zfill(2)
out_dir = Path(args[args.index("--out-dir") + 1]) if "--out-dir" in args else None
ks = [a for a in args[1:] if a.isdigit()] or ["1", "2", "3", "4", "5"]
meta = json.load(open(V / f"public/reels/{nn}/meta.json"))
secs = sorted((json.load(open(f))["t0"], json.load(open(f))["t1"], Path(f).parent.name)
              for f in glob.glob(str(V / f"reels/{nn}/sections/*/section.json")))
subs = json.load(open(W / "_work/substitutes.json"))
BED = os.environ.get("BED", "soft")          # soft = hiss-free bed (lowpassed copy), orig = as delivered, none = no music
cache = W / "_audio" / (nn if BED == "orig" else f"{nn}_{BED}")
voice_m = os.path.getmtime(V / f"public/reels/{nn}/voice.wav")
jr = lambda x: math.floor(x + 0.5)

# ---- 1. audio-only renders (one node process, bundle once) ----
tmp = V / ".scratch" / f"reaudio_{nn}"; tmp.mkdir(parents=True, exist_ok=True)
jobs, need = [], {}
def add(spec_path, sp, out):
    if BED == "none":
        sp["bed"] = False
    elif BED == "soft" and sp.get("bed") is not False:
        sp["bed"] = {**(sp.get("bed") or {}), "track": "shared/bed/holizna-dear-mr-super-computer-soft.mp3"}
    if out.exists() and os.path.getmtime(out) > voice_m:
        return
    p = tmp / (out.parent.name + "_" + out.stem + ".json"); p.write_text(json.dumps(sp))
    jobs.append({"spec": str(p), "out": str(out), "pad": 0.1})
if nn == "92":
    sp = json.load(open(V / "specs/proof_92_open.json")); sp["reel"] = "92"
    add(None, sp, cache / "_open" / "open.wav")
for k in ks:
    for a, b, s in secs:
        kk = subs.get(f"{nn}/{s}/v{k}", f"v{k}")
        sp = json.load(open(V / f"reels/{nn}/sections/{s}/{kk}.json"))
        sj = json.load(open(V / f"reels/{nn}/sections/{s}/section.json"))
        sp.setdefault("t0", sj["t0"]); sp.setdefault("t1", sj["t1"]); sp["reel"] = nn
        out = cache / s / f"{kk}.wav"
        if str(out) not in need:
            need[str(out)] = 1; add(None, sp, out)
if jobs:
    jf = tmp / "jobs.json"; jf.write_text(json.dumps({"concurrency": 2, "jobs": jobs}))
    r = subprocess.run(["node", "tools/render_audio.mjs", str(jf)], cwd=V, capture_output=True, text=True)
    if r.returncode:
        sys.exit(r.stdout[-1500:] + r.stderr[-1500:])
    print(f"[{nn}] rendered {len(jobs)} section audio files")

# ---- 2. join + mux per option ----
def frames(p):
    return int(subprocess.run(["ffprobe", "-v", "error", "-count_frames", "-select_streams", "v", "-show_entries",
                               "stream=nb_read_frames", "-of", "csv=p=0", str(p)], capture_output=True, text=True).stdout.strip())
for k in ks:
    final = W / nn / f"reel-{nn}-v5-{k}.mp4"
    bak = W / "_before_audio_fix" / nn / final.name
    if not bak.exists():
        bak.parent.mkdir(parents=True, exist_ok=True); shutil.copy2(final, bak)
    wavs = ([cache / "_open" / "open.wav"] if nn == "92" else []) + \
           [cache / s / f"{subs.get(f'{nn}/{s}/v{k}', f'v{k}')}.wav" for a, b, s in secs]
    starts = ([0] if nn == "92" else []) + [jr(a * 30) for a, b, s in secs]
    total = jr(meta["duration"] * 30)
    want = [(starts[i + 1] if i + 1 < len(starts) else total) - starts[i] for i in range(len(starts))]
    inp, filt = ["-i", str(bak)], []
    for i, (wv, n) in enumerate(zip(wavs, want)):
        inp += ["-i", str(wv)]
        filt.append(f"[{i + 1}:a]aresample=48000,aformat=channel_layouts=stereo,atrim=end={n / 30:.6f},apad=whole_dur={n / 30:.6f},asetpts=PTS-STARTPTS[a{i}]")
    tot = sum(want) / 30
    filt.append("".join(f"[a{i}]" for i in range(len(wavs))) + f"concat=n={len(wavs)}:v=0:a=1[a0]")
    filt.append(f"[a0]loudnorm=I=-14:TP=-1.0:LRA=11,afade=t=out:st={tot - 0.4:.3f}:d=0.4,aresample=48000[a]")
    dst = (out_dir / final.name) if out_dir else final
    dst.parent.mkdir(parents=True, exist_ok=True)
    cmd = ["ffmpeg", "-v", "error", "-y", *inp, "-filter_complex", ";".join(filt), "-map", "0:v", "-map", "[a]",
           "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", str(dst)]
    r = subprocess.run(cmd, capture_output=True, text=True)
    if r.returncode:
        sys.exit(r.stderr[-2000:])
    print(f"[{nn}] {dst.name}: audio rebuilt, {frames(dst)} frames (want {sum(want)})")
