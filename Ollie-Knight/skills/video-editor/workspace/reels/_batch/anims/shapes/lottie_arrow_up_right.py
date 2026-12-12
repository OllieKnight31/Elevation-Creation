"""Lottie template lottie_arrow_up_right: Arrow up right. Written by anims/lottie/_play.py --stubs; edit CATALOG there, not this file."""
import importlib.util
import sys
from pathlib import Path

_P = Path(__file__).resolve().parents[1] / "lottie" / "_play.py"
_M = sys.modules.get("anims_lottie_play")
if _M is None:
    _S = importlib.util.spec_from_file_location("anims_lottie_play", _P)
    _M = importlib.util.module_from_spec(_S)
    _S.loader.exec_module(_M)
    sys.modules["anims_lottie_play"] = _M

META = _M.meta("arrow_up_right")


def render(ctx):
    return _M.render(ctx, "arrow_up_right")
