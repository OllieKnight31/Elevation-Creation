"""Shapes: a ring draws round a point, a Lucide line icon draws itself inside it with a snap, holds, then shrinks away."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from _base import color, rgba, timing  # noqa: E402
from _kit import ICONS, LUCIDE_SRC, clamp_pt, icon_svg, local  # noqa: E402

META = {
    "id": "icon_pop",
    "category": "shapes",
    "name": "Icon pop (line icon draws in a ring)",
    "params": {
        "icon": {"type": "enum", "default": "check", "values": ICONS, "doc": "Lucide icon name"},
        "x": {"type": "float", "default": 0.5, "min": 0.0, "max": 1.0, "doc": "centre, share of the region width"},
        "y": {"type": "float", "default": 0.5, "min": 0.0, "max": 1.0, "doc": "centre, share of the region height"},
        "size": {"type": "int", "default": 170, "min": 60, "max": 400, "doc": "ring diameter in px (shrunk to fit the region)"},
        "color": {"type": "color", "default": "motif", "doc": "colour token of the ring and icon"},
        "chip": {"type": "color", "default": "dark", "doc": "colour token of the disc behind the icon"},
        "chip_alpha": {"type": "float", "default": 0.72, "min": 0.0, "max": 1.0, "doc": "disc opacity (0 for no disc)"},
    },
    "regions": ["upper", "card", "lower", "full"],
    "dur": [0.8, 3.5],
    "when_to_use": "A concept he names that has a plain icon: a tick for done or sorted, clock for time, mail for an email, bell for a "
                   "notification, lock for secure, users for a team, search for finding things. Calmer than emoji_pop; good on demo scenes.",
    "source": LUCIDE_SRC,
    "licence": "ISC",
    "sfx": "click",
    "credit": "Icons: Lucide (ISC) from the editor library, recoloured to brand tokens; draw motion built for Ainable on GSAP",
    "text": False,
    "example": {"icon": "alarm-clock"},
}


def render(ctx):
    p, tok, P = ctx.params, ctx.tok, ctx.P
    x0, y0, x1, y1 = ctx.box
    w, h = x1 - x0, y1 - y0
    col, chip = color(tok, p["color"]), color(tok, p["chip"])
    d = min(p["size"], (min(w, h) - 16) / 1.1)
    cx, cy = clamp_pt(ctx.box, *local(ctx.box, p["x"], p["y"]), d * 0.55 + 6, d * 0.55 + 6)
    left, top = x0 + cx - d / 2, y0 + cy - d / 2
    tm = timing(ctx.dur, enter=0.55, exit=0.22)
    sw = max(4, d / 26)
    css = (f"#{P('w')}{{position:absolute;left:{left:.0f}px;top:{top:.0f}px;width:{d:.0f}px;height:{d:.0f}px;opacity:0}}"
           f"#{P('o')}{{position:absolute;inset:0;overflow:visible;filter:drop-shadow(0 0 14px {rgba(col, 0.55)})}}"
           f"#{P('o')} circle{{fill:{rgba(chip, p['chip_alpha'])};stroke:{col};stroke-width:{sw:.1f}}}"
           f"#{P('i')}{{position:absolute;left:24%;top:24%;width:52%;height:52%;filter:drop-shadow(0 0 10px {rgba(col, 0.5)})}}"
           f"#{P('g')} *{{stroke-dasharray:1;stroke-dashoffset:1}}")
    body = (f'<div id="{P("w")}" data-anim-box><svg id="{P("o")}" viewBox="0 0 100 100">'
            f'<circle id="{P("c")}" cx="50" cy="50" r="{50 - sw * 50 / d - 1:.1f}" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1" '
            f'transform="rotate(-90 50 50)"/></svg><div id="{P("i")}">{icon_svg(p["icon"], P("g"), col, stroke=2.2)}</div></div>')
    t, e = tm["in"], tm["enter"]
    js = (f'tl.set("#{P("w")}", {{opacity:1}}, {t:.3f});\n'
          f'tl.fromTo("#{P("w")}", {{scale:0.6}}, {{scale:1, duration:{e * 0.6:.3f}, ease:"back.out(2.6)"}}, {t:.3f});\n'
          f'tl.fromTo("#{P("c")}", {{attr:{{"stroke-dashoffset":1}}}}, {{attr:{{"stroke-dashoffset":0}}, duration:{e * 0.6:.3f}, ease:"power2.out"}}, {t:.3f});\n'
          f'tl.fromTo("#{P("g")} *", {{strokeDashoffset:1}}, {{strokeDashoffset:0, duration:{e * 0.6:.3f}, ease:"power2.out", stagger:0.05}}, {t + e * 0.35:.3f});\n'
          f'tl.fromTo("#{P("i")}", {{scale:0.7, rotation:-14}}, {{scale:1, rotation:0, duration:{e * 0.6:.3f}, ease:"back.out(3)"}}, {t + e * 0.35:.3f});\n'
          f'tl.to("#{P("i")}", {{scale:1.08, duration:0.12, ease:"sine.out", yoyo:true, repeat:1}}, {tm["hold"] + 0.1:.3f});\n'
          f'tl.to("#{P("w")}", {{scale:0.4, opacity:0, duration:{tm["exit"]}, ease:"back.in(2)"}}, {tm["out"]:.3f});\n')
    return {"css": css, "body": body, "js": js}
