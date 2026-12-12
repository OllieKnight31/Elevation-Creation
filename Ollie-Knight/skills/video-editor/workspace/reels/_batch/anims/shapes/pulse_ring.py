"""Shapes: two to four rings ripple out from a point (a 'live' or 'here' ping), with a small dot at the centre."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from _base import color, timing  # noqa: E402
from _kit import fit_r, glow_css, local  # noqa: E402

META = {
    "id": "pulse_ring",
    "category": "shapes",
    "name": "Pulse ring",
    "params": {
        "x": {"type": "float", "default": 0.5, "min": 0.0, "max": 1.0, "doc": "centre, share of the region width"},
        "y": {"type": "float", "default": 0.5, "min": 0.0, "max": 1.0, "doc": "centre, share of the region height"},
        "r": {"type": "int", "default": 130, "min": 30, "max": 480, "doc": "largest ring radius in px (shrunk to fit)"},
        "rings": {"type": "int", "default": 3, "min": 1, "max": 4, "doc": "rings per pulse"},
        "dot": {"type": "bool", "default": True, "doc": "solid dot at the centre"},
        "color": {"type": "color", "default": "motif", "doc": "colour token of the rings"},
        "stroke": {"type": "int", "default": 6, "min": 2, "max": 16, "doc": "ring stroke width in px"},
    },
    "regions": ["card", "upper", "lower", "full"],
    "dur": [0.8, 4.0],
    "when_to_use": "Draw the eye to one spot without covering it: a notification, a button to press, a new item that arrives "
                   "('it pings you', 'click here', 'live'). Centre it on the spot inside the card region.",
    "source": "original",
    "licence": "Original (Ainable)",
    "sfx": None,
    "credit": "Built for Ainable, SVG rings on GSAP",
    "text": False,
    "example": {},
}


def render(ctx):
    p, tok, P = ctx.params, ctx.tok, ctx.P
    x0, y0, x1, y1 = ctx.box
    w, h = x1 - x0, y1 - y0
    col = color(tok, p["color"])
    cx, cy = local(ctx.box, p["x"], p["y"])
    R = fit_r(ctx.box, cx, cy, p["r"], p["stroke"] + 4)
    rings = "".join(f'<circle class="{P("r")}" cx="{cx:.1f}" cy="{cy:.1f}" r="1"/>' for _ in range(p["rings"]))
    dot = f'<circle id="{P("d")}" cx="{cx:.1f}" cy="{cy:.1f}" r="{max(8, R * 0.11):.1f}"/>' if p["dot"] else ""
    tm = timing(ctx.dur, enter=0.2, exit=0.25)
    per = max(0.45, min(0.8, (tm["out"] - tm["in"]) / 2.2))
    gap = per / max(1, p["rings"]) * 0.75
    css = (f"#{P('s')}{{position:absolute;left:{x0}px;top:{y0}px;width:{w}px;height:{h}px;overflow:visible;opacity:0;{glow_css(col, True, 0.6)}}}"
           f".{P('r')}{{fill:none;stroke:{col};stroke-width:{p['stroke']};opacity:0}}#{P('d')}{{fill:{col}}}")
    body = f'<svg id="{P("s")}" data-anim-box viewBox="0 0 {w} {h}">{rings}{dot}</svg>'
    js = f'tl.set("#{P("s")}", {{opacity:1}}, {tm["in"]:.3f});\n'
    if p["dot"]:
        js += f'tl.from("#{P("d")}", {{attr:{{r:0}}, duration:{tm["enter"]}, ease:"back.out(3)"}}, {tm["in"]:.3f});\n'
    # each ring grows 0 -> R and fades; the set repeats until the exit (a fixed number of repeats: seekable)
    reps = max(0, int((tm["out"] - tm["in"] - per) / (per + 0.1)))
    js += (f'tl.fromTo(".{P("r")}", {{attr:{{r:{R * 0.12:.1f}}}, opacity:0.95}}, {{attr:{{r:{R:.1f}}}, opacity:0, duration:{per:.3f}, ease:"power2.out", '
           f'stagger:{{each:{gap:.3f}, repeat:{reps}, repeatDelay:0.1}}}}, {tm["in"]:.3f});\n'
           f'tl.to("#{P("s")}", {{opacity:0, duration:{tm["exit"]}, ease:"power1.in"}}, {tm["out"]:.3f});\n')
    return {"css": css, "body": body, "js": js}
