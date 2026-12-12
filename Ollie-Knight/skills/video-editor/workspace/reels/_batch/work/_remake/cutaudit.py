"""cutaudit.py NN: Instagram-tight cut audit (2026-12-04). Transcribes every kept piece of work/NN/cuts.json from the take audio
with medium.en, word times on, and a filler-friendly prompt (plain Whisper drops "uh"/"um", which is how they survived the cut).
Flags: filler words, pauses inside a piece over 0.14 s, a word cut at a piece edge (starts before 0.03 s or ends after the end),
and a word or phrase repeated across a join. Writes work/NN/cutaudit.json; prints one line per piece and per finding."""
import json, re, subprocess, sys
from pathlib import Path
HERE = Path(__file__).resolve().parents[2]; sys.path.insert(0, str(HERE))
import paths as P
from faster_whisper import WhisperModel
FILL = {"uh", "um", "erm", "er", "ah", "hmm", "mm", "uhm", "umm"}
PROMPT = "Umm, so, uh, let me think, like, hmm. Okay, uh, here's what I, um, mean."
m = WhisperModel("medium.en", device="cpu", compute_type="int8")
n = sys.argv[1]
clip = json.loads((HERE / "takes.json").read_text())[n]["clip"]
pid = json.loads((P.ROOT / "raw" / clip / "project.json").read_text())["id"]
raw = P.APP / "data/projects" / pid / "source/raw.mp4"
cuts = json.loads((HERE / f"work/{n}/cuts.json").read_text())["cuts"]
out, prev_tail = [], []
norm = lambda s: re.sub(r"[^a-z0-9']", "", s.lower())
for i, (a, b, beat, si) in enumerate(cuts):
    pad = 0.25
    w = HERE / f"work/_remake/audit_{n}.wav"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", str(max(0, a - pad)), "-to", str(b + pad), "-i", str(raw), "-vn", "-ac", "1", "-ar", "16000", str(w)], check=True)
    segs, _ = m.transcribe(str(w), language="en", vad_filter=False, condition_on_previous_text=False, word_timestamps=True, initial_prompt=PROMPT)
    words = [{"w": x.word.strip(), "s": round(x.start + max(0, a - pad), 2), "e": round(x.end + max(0, a - pad), 2)} for s in segs for x in (s.words or [])]
    w.unlink()
    kept = [x for x in words if x["e"] > a + 0.03 and x["s"] < b - 0.03]
    f = []
    for x in kept:
        if norm(x["w"]) in FILL: f.append(f"filler '{x['w']}' {x['s']:.2f}-{x['e']:.2f}")
        if x["s"] < a - 0.02: f.append(f"clipped start '{x['w']}' starts {x['s']:.2f} before the cut {a:.2f}")
        if x["e"] > b + 0.02: f.append(f"clipped end '{x['w']}' ends {x['e']:.2f} after the cut {b:.2f}")
    for p, q in zip(kept, kept[1:]):
        if q["s"] - p["e"] > 0.14: f.append(f"pause {q['s'] - p['e']:.2f}s between '{p['w']}' and '{q['w']}' at {p['e']:.2f}-{q['s']:.2f}")
    head = [norm(x["w"]) for x in kept[:3]]
    for k in (3, 2, 1):
        if prev_tail[-k:] and prev_tail[-k:] == head[:k] and (k > 1 or len(head[0]) > 3):
            f.append(f"repeat across the join: '{' '.join(head[:k])}'"); break
    prev_tail = [norm(x["w"]) for x in kept[-3:]]
    out.append({"i": i, "a": a, "b": b, "beat": beat, "scene": si + 1, "text": " ".join(x["w"] for x in kept), "words": kept, "findings": f})
    print(f"[{i:2}] beat {beat:>2} {a:7.2f}-{b:7.2f}: {' '.join(x['w'] for x in kept)}", flush=True)
    for x in f: print(f"      ! {x}", flush=True)
(HERE / f"work/{n}/cutaudit.json").write_text(json.dumps(out, indent=1))
print(f"{n} CUT AUDIT: {sum(len(o['findings']) for o in out)} findings in {len(out)} pieces")
