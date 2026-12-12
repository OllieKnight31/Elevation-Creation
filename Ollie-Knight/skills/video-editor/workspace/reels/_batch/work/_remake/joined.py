"""joined.py NN [--from i --to j]: join the kept pieces of work/NN/cuts.json from the take audio at the reel speed, transcribe the
whole thing with medium.en (filler prompt) and report fillers, pauses over 0.14 s (energy, in output seconds) and repeats."""
import json, re, subprocess, sys
from pathlib import Path
HERE = Path(__file__).resolve().parents[2]; sys.path.insert(0, str(HERE))
import paths as P, layout as L
import numpy as np
from faster_whisper import WhisperModel
n = sys.argv[1]
c = json.loads((HERE / f"work/{n}/cuts.json").read_text()); cuts, sp = c["cuts"], c.get("speed", 1.14)
i0 = int(sys.argv[sys.argv.index("--from") + 1]) if "--from" in sys.argv else 0
i1 = int(sys.argv[sys.argv.index("--to") + 1]) if "--to" in sys.argv else len(cuts) - 1
clip = json.loads((HERE / "takes.json").read_text())[n]["clip"]
pid = json.loads((P.ROOT / "raw" / clip / "project.json").read_text())["id"]
pcm, sr = L.load_pcm(P.APP / "data/projects" / pid / "work/audio.wav")
parts, marks, t = [], [], 0.0
for k in range(i0, i1 + 1):
    a, b = cuts[k][:2]; seg = pcm[int(a * sr): int(b * sr)]
    parts.append(seg); marks.append((k, round(t / sp, 2))); t += len(seg) / sr
j = np.concatenate(parts)
tmp = HERE / "work/_remake/joined_raw.wav"; out = HERE / f"work/_remake/joined_{n}.wav"
import wave
with wave.open(str(tmp), "wb") as wf:
    wf.setnchannels(1); wf.setsampwidth(2); wf.setframerate(sr); wf.writeframes((np.clip(j, -1, 1) * 32767).astype(np.int16).tobytes())
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(tmp), "-af", f"atempo={sp}", "-ac", "1", "-ar", "16000", str(out)], check=True)
pj, sr2 = L.load_pcm(out)
db = L.level_db(pj, sr2); ref = float(np.percentile(db, 95))
m = WhisperModel("medium.en", device="cpu", compute_type="int8")
segs, _ = m.transcribe(str(out), language="en", vad_filter=False, condition_on_previous_text=False, word_timestamps=True,
                       initial_prompt="Umm, so, uh, let me think, like, hmm. Okay, uh, here's what I, um, mean.")
ws = [x for s in segs for x in (s.words or [])]
print("HEARD:", " ".join(x.word.strip() for x in ws))
FILL = {"uh", "um", "erm", "er", "ah", "hmm", "mm"}
nm = lambda s: re.sub(r"[^a-z']", "", s.lower())
f = []
for x in ws:
    if nm(x.word) in FILL: f.append(f"filler '{x.word.strip()}' at {x.start:.2f}")
for p, q in zip(ws, ws[1:]):
    if nm(p.word) == nm(q.word) and len(nm(p.word)) > 2: f.append(f"repeat '{q.word.strip()}' at {q.start:.2f}")
# energy pauses: runs below ref-28 dB (silence) or ref-18 (breath) longer than 0.14 s (output seconds), not at the very end
for thr, what in ((28, "silence"), (18, "quiet/breath")):
    for rs, rd in L.quiet_runs(db, ref - thr):
        if rd > 0.14 and rs > 0.05 and rs + rd < len(db) * L.HOP - 0.6:
            words_in = [x for x in ws if rs + 0.03 < x.start < rs + rd - 0.03]
            if what == "quiet/breath" and words_in: continue
            near = min(ws, key=lambda x: abs(x.end - rs)) if ws else None
            f.append(f"{what} {rd:.2f}s at {rs:.2f} (after '{near.word.strip() if near else ''}')")
print("JOINS (piece, output s):", " ".join(f"{k}@{t}" for k, t in marks))
for x in f: print("  !", x)
print(f"{n} JOINED AUDIT: {len(f)} findings, {len(pj)/sr2:.2f} s")
