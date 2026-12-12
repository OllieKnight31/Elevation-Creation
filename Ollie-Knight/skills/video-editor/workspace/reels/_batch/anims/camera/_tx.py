"""Helpers for the camera templates (transitions and camera accents). Not a template (the name starts with _).

Why transitions live in anims/camera/: registry.py only knows the categories text, data, shapes and camera and requires the
folder to equal META["category"], so a template in anims/transitions/ would be rejected. anims/transitions/ holds the
rotation helper (_rotation.py) and its notes instead.

Extra META keys a transition carries (registry.py keeps unknown keys, so --list shows them to the planner):
  transition   True
  cut_at       share of the duration where the hard cut sits (0.5 = the middle; the frame is fully covered there)
  sfx_pair     exactly two library catalog sfx ids (library/catalog/sfx.json, what build_style's SoundDesk places)
  sfx_pair_at  seconds from the cut for each of the two (negative = before the cut)
  styles       the brand styles it suits
  weight       how often the rotation uses it (1 = normal)
META["sfx"] stays None on transitions: the build's transition loop places the two sounds, so anim_layer must never add a
third (CONTRACT.md, Sound: transitions keep exactly two)."""
import json
from pathlib import Path

ANIMS = Path(__file__).resolve().parent.parent
SFX_CATALOG = ANIMS.parents[2] / "ai-video-editor" / "app" / "library" / "catalog" / "sfx.json"
W, H = 1080, 1920
_CAT = {}


def catalog_sfx():
    """{id: item} of the editor's sfx catalog, or None when it cannot be read (then only the shape of a pair is checked)."""
    if "ids" not in _CAT:
        try:
            _CAT["ids"] = {x["id"]: x for x in json.loads(SFX_CATALOG.read_text())["items"] if x.get("id")}
        except Exception:  # noqa: BLE001
            _CAT["ids"] = None
    return _CAT["ids"]


def tx_meta(tid, name, dur, when, pair, pair_at, params=None, example=None, credit="", cut_at=0.5, styles=("a", "b"), weight=1,
            source="original", licence="Original (Ainable)"):
    """META of a full frame scene change transition."""
    return {
        "id": tid, "category": "camera", "name": name, "params": params or {}, "regions": ["full"], "dur": list(dur),
        "when_to_use": when, "source": source, "licence": licence, "sfx": None, "text": False, "example": example or {},
        "credit": credit or "Built for Ainable, CSS and SVG on a GSAP timeline",
        "transition": True, "cut_at": cut_at, "sfx_pair": list(pair), "sfx_pair_at": list(pair_at), "styles": list(styles), "weight": weight,
    }


def check_pair(meta):
    """Problems with a transition's sound pairing (exactly two catalog ids, one offset each)."""
    p = []
    pair, at = meta.get("sfx_pair"), meta.get("sfx_pair_at")
    if not isinstance(pair, list) or len(pair) != 2 or not all(isinstance(x, str) and x for x in pair):
        p.append(f"{meta.get('id')}: sfx_pair must be exactly two sfx ids, got {pair!r}")
    if not isinstance(at, list) or len(at) != 2 or not all(isinstance(x, (int, float)) for x in at):
        p.append(f"{meta.get('id')}: sfx_pair_at must be two offsets in seconds from the cut, got {at!r}")
    ids = catalog_sfx()
    if ids is not None and isinstance(pair, list):
        for x in pair:
            if x not in ids:
                p.append(f"{meta.get('id')}: sfx {x!r} is not in {SFX_CATALOG.name}")
    return p


def stage(ctx, inner, css="", persp=None):
    """The full frame clip box every transition draws inside: one data-anim-box the size of the frame with overflow hidden, so
    streaks, blobs and scaled layers inside it can never leave the region. Returns (css, body)."""
    P = ctx.P
    pp = f"perspective:{persp}px;" if persp else ""
    base = (f"#{P('w')}{{position:absolute;left:0;top:0;width:{W}px;height:{H}px;overflow:hidden;opacity:0;pointer-events:none;{pp}}}"
            f"#{P('w')} .{P('l')}{{position:absolute;left:0;top:0;width:{W}px;height:{H}px}}")
    return base + css, f'<div id="{P("w")}" data-anim-box>{inner}</div>'


def on_off(ctx):
    """Show the clip box for the whole anim and hide it at the end (everything gone by dur)."""
    P = ctx.P
    return (f'tl.set("#{P("w")}", {{opacity:1}}, 0);\n'
            f'tl.set("#{P("w")}", {{opacity:0}}, {max(0.0, ctx.dur - 0.01):.3f});\n')


def cut_time(ctx, meta):
    return round(ctx.dur * float(meta.get("cut_at", 0.5)), 3)


def face_focus_y(ctx, default=0.4):
    """focusY (0..1 of the frame) of the face centre in this scene, for an EDL zoom; default when there is no face."""
    f = ctx.face
    return round(((f[1] + f[3]) / 2) / H, 3) if f else default
