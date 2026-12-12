"""dfn_voice.py PROJECT_DIR [...]: raw.mp4 mic audio -> DeepFilterNet3 -> work/voice_dfn.wav (48 kHz mono), same timeline as raw.
2026-12-09: replaces voice_dn.wav as the voice source because the old denoiser left a -43 dB grainy floor ("static");
raw + DFN measures about -80 dB in silences with words intact. Run with a Python that has torch, deepfilternet and soundfile (./doctor.sh --fix --dfn makes one at reels/_batch/.venv-dfn; or set DFN_PY to your own). prep.py prefers voice_dfn.wav."""
import subprocess, sys, numpy as np, soundfile as sf, torch
from pathlib import Path
from df.enhance import enhance, init_df
m, st, _ = init_df(log_level="ERROR")
for p in sys.argv[1:]:
    P = Path(p); src = P / "source/raw.mp4"; out = P / "work/voice_dfn.wav"; tmp = P / "work/_raw_mono48.wav"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(src), "-vn", "-ac", "1", "-ar", "48000", str(tmp)], check=True)
    x, sr = sf.read(tmp); B, O = sr * 60, sr * 3; y = np.zeros(len(x), np.float32); w = np.zeros(len(x), np.float32)
    for i in range(0, len(x), B - O):                         # 60 s blocks, 3 s overlap, linear crossfade (hard block edges glitched mid-word)
        seg = enhance(m, st, torch.from_numpy(x[i:i + B].astype(np.float32))[None])[0].numpy(); n = len(seg)
        r = np.ones(n, np.float32)
        if i > 0: r[:min(O, n)] = np.linspace(0, 1, min(O, n))
        if i + B < len(x): r[-O:] = np.minimum(r[-O:], np.linspace(1, 0, O))
        y[i:i + n] += seg * r; w[i:i + n] += r
        if i + B >= len(x): break
    y = y / np.maximum(w, 1e-6)
    sf.write(out, y, sr, subtype="PCM_24"); tmp.unlink(); print("wrote", out, round(len(x) / sr, 1), "s", flush=True)
