"""cutcheck.py NN: transcribe each cut of work/NN/cuts.json from the take audio (medium.en) and print it, to hear clipped words."""
import json
import subprocess
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(HERE))
import paths as P  # noqa: E402
from faster_whisper import WhisperModel  # noqa: E402

m = WhisperModel("medium.en", device="cpu", compute_type="int8")
for n in sys.argv[1:]:
    clip = json.loads((HERE / "takes.json").read_text())[n]["clip"]
    pid = json.loads((P.ROOT / "raw" / clip / "project.json").read_text())["id"]
    raw = P.APP / "data/projects" / pid / "source/raw.mp4"
    cuts = json.loads((HERE / f"work/{n}/cuts.json").read_text())["cuts"]
    print(f"== {n}", flush=True)
    for a, b, beat, si in cuts:
        w = HERE / f"work/_remake/cut_{n}.wav"
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", str(a), "-to", str(b), "-i", str(raw), "-vn", "-ac", "1", "-ar", "16000", str(w)], check=True)
        segs, _ = m.transcribe(str(w), language="en", vad_filter=False, condition_on_previous_text=False)
        print(f"  beat {beat:>2} scene {si + 1} {a:7.2f}-{b:7.2f}: {' '.join(s.text.strip() for s in segs)}", flush=True)
        w.unlink()
