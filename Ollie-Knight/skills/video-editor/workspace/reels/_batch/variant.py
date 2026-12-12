"""variant.py (2026-12-08, Ollie: "5 variations of each reel", different openings, one cover each).
REEL_VARIANT=NN:i picks variant i (1 based) of work/_remake/variants/NN.json:
  [{"hook": ["line one", "line <em>two</em>"], "hook_scene": k, "head": "Line one<br><b>line two</b>", "badge": {...}}, ...]
scenes.py swaps the reel's hook headline, fixes.py its hook_scene, thumbs/device_scenes.py its cover copy (screen left out, so the
cover shows the variant's own hook showcase frame). Unset, nothing changes."""
import json
import os
from pathlib import Path


def current():
    v = os.environ.get("REEL_VARIANT")
    if not v or ":" not in v:
        return None, None
    n, i = v.split(":", 1)
    f = Path(__file__).resolve().parent / "work/_remake/variants" / f"{n}.json"
    return n, json.loads(f.read_text())[int(i) - 1]
