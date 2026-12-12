"""Camera accent: speed ramp zoom punch. The real move is two EDL zooms (a fast smooth punch to about 1.14x laid over a slow push,
so it snaps in and then keeps creeping, which reads like a speed ramp; see zooms()). The overlay is the CSS part that works
on its own today: radial speed lines rushing in to the face and a vignette that tightens and lets go."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from _base import color, rgba  # noqa: E402
import _tx  # noqa: E402

META = {
    "id": "zoom_punch", "category": "camera", "name": "Speed ramp zoom punch",
    "params": {"scale": {"type": "float", "default": 1.14, "min": 1.05, "max": 1.3, "doc": "peak scale of the EDL punch"},
               "color": {"type": "color", "default": "keyOnDark", "doc": "colour token of the speed lines"},
               "lines": {"type": "bool", "default": True, "doc": "draw the radial speed lines"}},
    "regions": ["full"], "dur": [0.5, 2.5],
    "when_to_use": "The key line of a section, a reveal or a direct line to camera (here is the secret, listen, this is the "
                   "part). Starts just before the key word, 0.8 to 1.6 s. Use instead of the build's own punch-in at that moment, "
                   "not on top of it; at most once every 6 s.",
    "source": "original", "licence": "Original (Ainable)", "sfx": None, "text": False,
    "credit": "Built for Ainable; the zoom pair follows the editor's Zoom eases (render/src/composition/footage.tsx zoomAt)",
    "example": {},
    "camera": True, "edl_zooms": True, "styles": ["a", "b"],
}


def zooms(ctx):
    """Two EDL zooms in reel seconds (shared/src/edl.ts Zoom). The renderer shows the larger scale of overlapping zooms, so the
    smooth punch leads and the push carries on under it after the punch eases out."""
    s, fy, t0 = ctx.params["scale"], _tx.face_focus_y(ctx), round(ctx.t0, 2)
    return [{"anchor": None, "start": t0, "end": round(t0 + 0.3, 2), "scale": round(s, 3), "focusX": 0.5, "focusY": fy, "ease": "smooth", "reason": "zoom punch (ramp in)"},
            {"anchor": None, "start": t0, "end": round(t0 + ctx.dur, 2), "scale": round(1 + (s - 1) * 0.55, 3), "focusX": 0.5, "focusY": fy, "ease": "push",
             "reason": "zoom punch (ramp hold)"}]


def render(ctx):
    P, p, d = ctx.P, ctx.params, ctx.dur
    col = color(ctx.tok, p["color"])
    fy = int(_tx.face_focus_y(ctx) * 100)
    rays = (f"repeating-conic-gradient(from 0deg at 50% {fy}%, {rgba(col, 0)} 0deg 4deg, {rgba(col, 0.6)} 4.4deg 4.8deg, {rgba(col, 0)} 5.2deg 9deg)")
    mask = f"radial-gradient(ellipse 60% 45% at 50% {fy}%, transparent 55%, black 100%)"
    css = (f"#{P('r')}{{background:{rays};-webkit-mask-image:{mask};mask-image:{mask};transform-origin:50% {fy}%;opacity:0}}"
           f"#{P('v')}{{background:radial-gradient(ellipse 65% 55% at 50% {fy}%, rgba(0,0,0,0) 40%, rgba(0,0,0,0.55) 100%);opacity:0}}")
    inner = f'<div class="{P("l")}" id="{P("v")}"></div>' + (f'<div class="{P("l")}" id="{P("r")}"></div>' if p["lines"] else "")
    js = _tx.on_off(ctx) + (
        f'tl.fromTo("#{P("v")}", {{opacity:0}}, {{opacity:1, duration:0.18, ease:"power3.out"}}, 0);\n'
        f'tl.to("#{P("v")}", {{opacity:0.45, duration:{max(0.1, d - 0.5):.3f}, ease:"sine.inOut"}}, 0.2);\n'
        f'tl.to("#{P("v")}", {{opacity:0, duration:0.25, ease:"power1.in"}}, {d - 0.27:.3f});\n')
    if p["lines"]:
        js += (f'tl.fromTo("#{P("r")}", {{opacity:0, scale:1.6}}, {{opacity:1, scale:1.0, duration:0.22, ease:"power3.in"}}, 0);\n'
               f'tl.to("#{P("r")}", {{opacity:0, scale:0.85, duration:0.3, ease:"power2.out"}}, 0.22);\n')
    css, body = _tx.stage(ctx, inner, css)
    return {"css": css, "body": body, "js": js}
