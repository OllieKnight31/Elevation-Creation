#!/usr/bin/env python3
"""Rebuild a reel's voice.wav from the raw recording with a cleaner chain, same timing.

python3 v5/tools/revoice.py NN [--out path] [--no-breath] [--report]

Why (2026-12-08): the delivered voice had audible breaths, a lifted hiss floor (compressor makeup in the
editor's 'natural' chain raised silence from -47 to -43 dB) and harsh esses. This keeps every edit point and
fade exactly as prep.py cut it, so captions, face and animations stay in sync, and only changes the sound:
  raw audio -> highpass 80 -> RNNoise (std model) -> light FFT denoise -> de-ess -> gentle compression (no makeup)
  -> same segments/fades as prep.py -> -16 LUFS -> breaths ducked in place (length unchanged) -> soft floor gate.
The original voice.wav is kept once as voice.orig.wav.
"""
import json, os, subprocess, sys, wave
from pathlib import Path
import numpy as np

B = Path(__file__).resolve().parents[2]          # reels/_batch
V = B / "v5"
APP = Path(os.environ.get("VEDIT_ROOT") or B.parent.parent) / "ai-video-editor/app"   # ROOT (the folder holding reels/) / ai-video-editor/app, as paths.py
RNN = V / "tools/rnn/std.rnnn"
CLEAN_DEFAULT = (f"highpass=f=80,arnndn=m={RNN}:mix=0.9,afftdn=nr=6:nf=-55:tn=1,"
         "deesser=i=0.5:m=0.5:f=0.5,acompressor=threshold=-22dB:ratio=2:attack=10:release=250:knee=6:makeup=1")
import os
CLEAN = os.environ.get("REVOICE_CHAIN", "").replace("{RNN}", str(RNN)) or CLEAN_DEFAULT


def run(cmd):
    subprocess.run([str(c) for c in cmd], check=True)


def rd(p):
    with wave.open(str(p)) as f:
        sw, n, ch, sr = f.getsampwidth(), f.getnframes(), f.getnchannels(), f.getframerate()
        a = np.frombuffer(f.readframes(n), dtype={2: np.int16, 4: np.int32}[sw]).astype(np.float64) / (2 ** (8 * sw - 1))
    return a.reshape(-1, ch).mean(1), sr


def wr(p, a, sr):
    x = np.clip(a, -1, 1)
    with wave.open(str(p), "wb") as f:
        f.setnchannels(1); f.setsampwidth(2); f.setframerate(sr)
        f.writeframes((x * 32767).astype(np.int16).tobytes())


def lufs(p):
    e = subprocess.run(["ffmpeg", "-nostats", "-i", str(p), "-af", "ebur128", "-f", "null", "-"], capture_output=True, text=True).stderr
    I = [l for l in e.splitlines() if l.strip().startswith("I:")]
    return float(I[-1].split()[1])


def breath_mask(a, sr, words=None):
    """gain curve: ~-35 dB on breath spans (quiet, unpitched, >=110 ms), soft -10 dB gate under -52 dB, 1 elsewhere."""
    hop, win = int(0.01 * sr), int(0.03 * sr)
    n = (len(a) - win) // hop
    rms = np.empty(n); per = np.empty(n); cen = np.empty(n)
    fr = np.fft.rfftfreq(win, 1 / sr); hw = np.hanning(win)
    lo, hi = int(sr / 400), int(sr / 70)
    for k in range(n):
        x = a[k * hop:k * hop + win]
        r = np.sqrt(np.mean(x ** 2)) + 1e-9; rms[k] = 20 * np.log10(r)
        X = np.abs(np.fft.rfft(x * hw)) ** 2; cen[k] = (X * fr).sum() / (X.sum() + 1e-12)
        Y = np.fft.rfft(x - x.mean()); Y[fr > 1000] = 0; y = np.fft.irfft(Y, win)   # periodicity on <1 kHz only
        ac = np.correlate(y, y, "full")[win - 1:]
        per[k] = (ac[lo:hi].max() / (ac[0] + 1e-12)) if ac[0] > 0 else 0
    tc = (np.arange(n) * hop + win / 2) / sr
    allow = np.ones(n, bool)
    if words:   # only touch the gaps between words: 40 ms after a word ends, 70 ms before the next starts
        allow[:] = False
        ws = sorted((w["s"], w["e"]) for w in words)
        edges = [(-1.0, ws[0][0])] + [(ws[i][1], ws[i + 1][0]) for i in range(len(ws) - 1)] + [(ws[-1][1], 1e9)]
        for e0, s1 in edges:
            if s1 - e0 >= 0.1:
                allow |= (tc > e0 + 0.04) & (tc < s1 - 0.07)
    cand = (rms < (-21 if words else -27)) & (rms > -62) & (per < 0.5) & (cen < 5500) & allow
    g = np.ones(n)
    k = 0; spans = []
    while k < n:
        if cand[k]:
            j = k
            while j < n and cand[j]: j += 1
            if (j - k) >= (6 if words else 11):    # >= 60 ms inside a gap (110 ms without word timings)
                s, e = (k, j) if words else (k + 2, j - 2)
                if e > s: g[s:e] = 10 ** (-35 / 20); spans.append((s * hop / sr, e * hop / sr))
            k = j
        else:
            k += 1
    g = np.minimum(g, np.where((rms < -52) & allow, 10 ** (-10 / 20), 1.0))
    # smooth with a 15 ms ramp so nothing clicks
    ker = np.ones(3) / 3
    for _ in range(2): g = np.convolve(g, ker, "same")
    t = (np.arange(n) * hop + win / 2)
    curve = np.interp(np.arange(len(a)), t, g)
    return curve, spans


def main():
    a = sys.argv[1:]
    nn = a[0].zfill(2)
    rd_dir = V / f"public/reels/{nn}"
    out = Path(a[a.index("--out") + 1]) if "--out" in a else rd_dir / "voice.wav"
    if "--light" in a:
        # keep the delivered voice (best word clarity); only de-ess, duck breaths, gate the hiss in pauses
        orig = rd_dir / "voice.orig.wav"
        src = orig if orig.exists() else rd_dir / "voice.wav"
        scratch = V / f".scratch/{nn}"; scratch.mkdir(parents=True, exist_ok=True)
        de = scratch / "voice_deess.wav"
        run(["ffmpeg", "-v", "error", "-y", "-i", src, "-af", os.environ.get("REVOICE_LIGHT_AF", "treble=g=-5:f=8000:t=q:w=0.7,lowpass=f=15000"), "-ac", "1", "-ar", "48000", de])
        x, sr = rd(de); ref, _ = rd(src)
        curve, spans = breath_mask(x, sr, json.loads((rd_dir / "words.json").read_text()))
        x = (x * curve)
        x = np.pad(x, (0, max(0, len(ref) - len(x))))[:len(ref)]
        if out == rd_dir / "voice.wav" and not orig.exists():
            (rd_dir / "voice.wav").rename(orig)
        wr(out, x, sr)
        print(f"[{nn}] light: {out.name} {len(x) / sr:.2f} s, breaths ducked {len(spans)} ({sum(e - s for s, e in spans):.1f} s)")
        if "--report" in a: print(" ".join(f"{s:.2f}-{e:.2f}" for s, e in spans))
        return
    meta = json.loads((rd_dir / "meta.json").read_text())
    edl = json.loads(Path(meta["edl"]).read_text())
    raw = Path(meta["raw"])
    segs = [(round(s["in"], 3), round(s["out"], 3), s.get("audio") or {}) for s in edl["aroll"]]
    scratch = V / f".scratch/{nn}"; scratch.mkdir(parents=True, exist_ok=True)
    clean_full = scratch / "voice_clean_full.wav"
    run(["ffmpeg", "-v", "error", "-y", "-i", raw, "-vn", "-ac", "1", "-ar", "48000", "-af", CLEAN, clean_full])
    fc = []
    for i, (s, e, au) in enumerate(segs):
        fi = (au.get("fadeInMs", 30) or 0) / 1000; fo = (au.get("fadeOutMs", 30) or 0) / 1000; g = au.get("gainDb", 0) or 0
        fc.append(f"[0:a]atrim=start={s}:end={e},asetpts=PTS-STARTPTS,volume={g}dB,afade=t=in:d={max(fi, 0.001)},"
                  f"afade=t=out:st={max(0, e - s - fo):.3f}:d={max(fo, 0.001)}[a{i}]")
    fc.append("".join(f"[a{i}]" for i in range(len(segs))) + f"concat=n={len(segs)}:v=0:a=1,aformat=channel_layouts=mono[a]")
    cut = scratch / "voice_clean_cut.wav"
    run(["ffmpeg", "-v", "error", "-y", "-i", clean_full, "-filter_complex", ";".join(fc), "-map", "[a]", "-ar", "48000", cut])
    norm = scratch / "voice_clean_norm.wav"
    run(["ffmpeg", "-v", "error", "-y", "-i", cut, "-af", f"volume={-16.0 - lufs(cut):.2f}dB,alimiter=limit=0.95:level=disabled", "-ar", "48000", norm])
    x, sr = rd(norm)
    spans = []
    if "--no-breath" not in a:
        curve, spans = breath_mask(x, sr)
        x = x * curve
    orig = rd_dir / "voice.orig.wav"
    if out == rd_dir / "voice.wav" and not orig.exists():
        (rd_dir / "voice.wav").rename(orig)
    ref, _ = rd(orig if orig.exists() else rd_dir / "voice.wav")
    def lag_of(x):   # samples x is late against the delivered voice (first 20 s)
        m = min(len(ref), len(x), 20 * sr); A = ref[:m]; Bq = x[:m]
        c = np.fft.irfft(np.fft.rfft(A, 2 * m) * np.conj(np.fft.rfft(Bq, 2 * m)))
        return -(int(np.argmax(np.r_[c[-2400:], c[:2400]])) - 2400)
    l0 = lag_of(x)
    if l0 > 0: x = x[l0:]                     # late: drop leading samples
    elif l0 < 0: x = np.r_[np.zeros(-l0), x]  # early: pad the front
    # same length as the delivered voice, sample for sample
    x = np.pad(x, (0, max(0, len(ref) - len(x))))[:len(ref)]
    wr(out, x, sr)
    lag = -lag_of(x)
    print(f"[{nn}] corrected start offset {l0 / sr * 1000:+.1f} ms")
    print(f"[{nn}] {out.name}: {len(segs)} segments, {len(x) / sr:.2f} s, breaths ducked {len(spans)} "
          f"({sum(e - s for s, e in spans):.1f} s), lag vs delivered {lag / sr * 1000:+.1f} ms")
    if "--report" in a:
        print(" ".join(f"{s:.2f}-{e:.2f}" for s, e in spans))


if __name__ == "__main__":
    main()
