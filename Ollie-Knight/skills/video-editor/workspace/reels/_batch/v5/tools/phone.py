"""phone.py: is reel NN on the phone 9:16 layout? One rule for every Python tool, the same rule kit/core.ts applyLayout uses.

  spec["layout"] == "phone"            -> yes        spec["layout"] set to anything else -> no
  public/reels/NN/meta.json has "phone" (written by tools/prep_phone.py) -> yes
  NN in LEGACY (the first phone reels, made before the spec field existed) -> yes
"""
import json
from pathlib import Path

V = Path(__file__).resolve().parents[1]
LEGACY = ("99", "100", "101", "102", "103")      # keep in step with PHONE_REELS in kit/core.ts


def is_phone(nn, spec=None):
    lay = (spec or {}).get("layout")
    if lay is not None:
        return lay == "phone"
    try:
        if json.loads((V / "public/reels" / str(nn) / "meta.json").read_text()).get("phone"):
            return True
    except (OSError, ValueError):
        pass
    return str(nn) in LEGACY
