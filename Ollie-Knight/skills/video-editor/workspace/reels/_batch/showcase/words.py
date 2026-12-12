"""showcase/words.py NN: write work/NN/words.json (each scene's kind, start, length and its words timed from the scene start) from
work/NN/style.json, which `./render_styled.sh NN --build-only` makes. The showcase builders time every move from this file."""
import json
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent.parent
n = sys.argv[1]
p = json.loads((HERE / "work" / n / "style.json").read_text())
out = {}
for i, s in enumerate(p["scenes"]):
    a, b = s["start"], s["end"]
    ws = [{"w": w.get("said") or w["text"], "t": round(w["t0"] - a, 2)} for w in p["words"] if w["scene"] == i and w.get("t0") is not None]
    out[str(i + 1)] = {"kind": s["kind"], "start": round(a, 2), "seconds": round(b - a, 2), "words": ws}
(HERE / "work" / n / "words.json").write_text(json.dumps(out, indent=1))
print(f"work/{n}/words.json: " + ", ".join(f"{k} {v['kind']} {v['seconds']}s" for k, v in out.items()))
