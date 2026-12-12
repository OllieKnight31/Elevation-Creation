"""Shapes: a pointing hand slides in so its fingertip lands on a target, taps it (press plus a ripple), holds, slides away."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from _base import color, rgba, timing  # noqa: E402
from _kit import local  # noqa: E402

# Lucide "pointer" (ISC, lucide-static 0.460.0, icons/pointer.svg); fingertip at (8, 2) in its 24 x 24 box
HAND = ('<path d="M22 14a8 8 0 0 1-8 8"/><path d="M18 11v-1a2 2 0 0 0-2-2a2 2 0 0 0-2 2"/>'
        '<path d="M14 10V9a2 2 0 0 0-2-2a2 2 0 0 0-2 2v1"/><path d="M10 9.5V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v10"/>'
        '<path d="M18 11a2 2 0 1 1 4 0v3a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/>')
# the hand's own fill (closed outline of the same shape, drawn under the strokes so it reads on busy footage)
FILL = ('<path d="M6 14V4A2 2 0 0 1 10 4V9A2 2 0 0 1 14 9V10A2 2 0 0 1 18 10V11A2 2 0 0 1 22 11V14A8 8 0 0 1 14 22H12'
        'C9.2 22 7.5 21.14 6.01 19.66L2.41 16.06A2 2 0 0 1 5.24 13.24L7 15Z"/>')
TIP = (8.0, 2.0)

META = {
    "id": "pointing_hand",
    "category": "shapes",
    "name": "Pointing hand tap",
    "params": {
        "x": {"type": "float", "default": 0.5, "min": 0.0, "max": 1.0, "doc": "target, share of the region width"},
        "y": {"type": "float", "default": 0.4, "min": 0.0, "max": 1.0, "doc": "target, share of the region height"},
        "size": {"type": "int", "default": 190, "min": 90, "max": 360, "doc": "hand size in px"},
        "come_from": {"type": "enum", "default": "below_right", "values": ["below_right", "below_left", "below"], "doc": "where it slides in from"},
        "tilt": {"type": "float", "default": -12.0, "min": -35.0, "max": 35.0, "doc": "lean in degrees round the fingertip"},
        "ink": {"type": "color", "default": "lightInk", "doc": "colour token of the outline"},
        "fill": {"type": "color", "default": "darkInk", "doc": "colour token of the hand fill"},
        "ripple": {"type": "color", "default": "motif", "doc": "colour token of the tap ripple"},
        "taps": {"type": "int", "default": 1, "min": 1, "max": 3, "doc": "how many taps"},
    },
    "regions": ["card", "full", "upper", "lower"],
    "dur": [1.0, 4.0],
    "when_to_use": "He tells people to press, click or tap something ('hit this button', 'tap here', 'click connect'), or a demo step "
                   "where a click happens. Put the target (x, y) on the button in the card region. Not for pointing at his face.",
    "source": "https://github.com/lucide-icons/lucide",
    "licence": "ISC",
    "sfx": "click",
    "sfx_at": 0.55,
    "credit": "Hand: Lucide pointer icon (ISC), filled and recoloured to brand tokens; slide and tap built for Ainable on GSAP",
    "text": False,
    "example": {"x": 0.55, "y": 0.45},
}


def render(ctx):
    p, tok, P = ctx.params, ctx.tok, ctx.P
    x0, y0, x1, y1 = ctx.box
    w, h = x1 - x0, y1 - y0
    ink, fill, rip = color(tok, p["ink"]), color(tok, p["fill"]), color(tok, p["ripple"])
    s = min(p["size"], w * 0.5, h * 0.8) / 24.0
    tx, ty = local(ctx.box, p["x"], p["y"])
    tx, ty = min(max(tx, 20), w - 20), min(max(ty, 20), h - 20)
    hx, hy = tx - TIP[0] * s, ty - TIP[1] * s                    # hand top left so the fingertip sits on the target
    dx = {"below_right": 1, "below_left": -1, "below": 0}[p["come_from"]] * 24 * s * 0.9
    dy = 24 * s * 0.9
    tm = timing(ctx.dur, enter=0.45, exit=0.3)
    t, e = tm["in"], tm["enter"]
    rr = 24 * s * 0.5
    css = (f"#{P('b')}{{position:absolute;left:{x0}px;top:{y0}px;width:{w}px;height:{h}px;overflow:hidden;opacity:0;pointer-events:none}}"
           f"#{P('h')}{{position:absolute;left:{hx:.1f}px;top:{hy:.1f}px;width:{24 * s:.1f}px;height:{24 * s:.1f}px;overflow:visible;"
           f"transform-origin:{TIP[0] / 24 * 100:.1f}% {TIP[1] / 24 * 100:.1f}%;filter:drop-shadow(0 10px 18px rgba(0,0,0,0.45))}}"
           f"#{P('f')} path{{fill:{fill};stroke:none}}"
           f"#{P('o')} path{{fill:none;stroke:{ink};stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}}"
           f"#{P('r')}{{fill:none;stroke:{rip};stroke-width:{max(3, s * 0.35):.1f};opacity:0;filter:drop-shadow(0 0 8px {rgba(rip, 0.6)})}}")
    body = (f'<div id="{P("b")}" data-anim-box><svg style="position:absolute;inset:0;overflow:visible" width="{w}" height="{h}" '
            f'viewBox="0 0 {w} {h}"><circle id="{P("r")}" cx="{tx:.1f}" cy="{ty:.1f}" r="4"/></svg>'
            f'<svg id="{P("h")}" viewBox="0 0 24 24"><g id="{P("f")}">{FILL}</g><g id="{P("o")}">{HAND}</g></svg></div>')
    js = (f'tl.set("#{P("b")}", {{opacity:1}}, {t:.3f});\n'
          f'tl.fromTo("#{P("h")}", {{x:{dx:.0f}, y:{dy:.0f}, rotation:{p["tilt"] + 10:.1f}, opacity:0}}, {{x:0, y:0, rotation:{p["tilt"]:.1f}, opacity:1, '
          f'duration:{e:.3f}, ease:"power3.out"}}, {t:.3f});\n')
    tap0 = t + e
    room = max(0.2, tm["out"] - tap0 - 0.1)
    per = min(0.45, room / p["taps"])
    for k in range(p["taps"]):
        a = tap0 + k * per
        js += (f'tl.to("#{P("h")}", {{scale:0.86, duration:{per * 0.3:.3f}, ease:"power2.in", yoyo:true, repeat:1}}, {a:.3f});\n'
               f'tl.fromTo("#{P("r")}", {{attr:{{r:{rr * 0.15:.1f}}}, opacity:0.95}}, {{attr:{{r:{rr:.1f}}}, opacity:0, duration:{per * 1.2:.3f}, '
               f'ease:"power2.out", immediateRender:false}}, {a + per * 0.3:.3f});\n')
    js += f'tl.to("#{P("h")}", {{x:{dx * 0.5:.0f}, y:{dy * 0.6:.0f}, opacity:0, duration:{tm["exit"]}, ease:"power2.in"}}, {tm["out"]:.3f});\n'
    js += f'tl.to("#{P("b")}", {{opacity:0, duration:0.01}}, {max(tm["out"] + tm["exit"] - 0.01, tm["out"]):.3f});\n'
    return {"css": css, "body": body, "js": js}
