"""Shapes: a flat brand 'emoji' (a Lucide line icon on a filled brand disc) pops in with a squash and stretch bounce, bobs, pops out.
House rule: flat brand icons only, no emoji glyphs and no 3D emoji; colours come from the tokens."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from _base import color, rgba, timing, wobble  # noqa: E402
from _kit import ICONS, LUCIDE_SRC, clamp_pt, icon_svg, local  # noqa: E402

META = {
    "id": "emoji_pop",
    "category": "shapes",
    "name": "Emoji pop (flat brand icon)",
    "params": {
        "icon": {"type": "enum", "default": "flame", "values": ICONS, "doc": "Lucide icon name (flat line icon, recoloured)"},
        "x": {"type": "float", "default": 0.5, "min": 0.0, "max": 1.0, "doc": "centre, share of the region width"},
        "y": {"type": "float", "default": 0.5, "min": 0.0, "max": 1.0, "doc": "centre, share of the region height"},
        "size": {"type": "int", "default": 190, "min": 70, "max": 420, "doc": "disc diameter in px (shrunk to fit the region)"},
        "fill": {"type": "color", "default": "brand", "doc": "colour token of the disc"},
        "ink": {"type": "color", "default": "brandInk", "doc": "colour token of the icon"},
        "tilt": {"type": "float", "default": -8.0, "min": -25.0, "max": 25.0, "doc": "resting tilt in degrees"},
    },
    "regions": ["upper", "card", "lower", "full"],
    "dur": [0.8, 3.5],
    "when_to_use": "A reaction beat, like an emoji in a caption: flame for 'this is hot' or a big win, rocket for growth or launch, "
                   "lightbulb for an idea, heart for love it, thumbs-up for yes, skull for 'dead', alarm-clock for time saved. "
                   "Put it beside his head in upper, never on the face. One every few seconds at most.",
    "source": LUCIDE_SRC,
    "licence": "ISC",
    "sfx": "pop",
    "credit": "Icons: Lucide (ISC) from the editor library, recoloured to brand tokens; pop motion built for Ainable on GSAP",
    "text": False,
    "example": {"icon": "rocket"},
}


def render(ctx):
    p, tok, P = ctx.params, ctx.tok, ctx.P
    x0, y0, x1, y1 = ctx.box
    w, h = x1 - x0, y1 - y0
    fill, ink = color(tok, p["fill"]), color(tok, p["ink"])
    # the bounce overshoots to 1.22: size the resting disc so the overshoot still sits in the region
    d = min(p["size"], (min(w, h) - 16) / 1.22)
    cx, cy = clamp_pt(ctx.box, *local(ctx.box, p["x"], p["y"]), d * 0.61 + 14, d * 0.61 + 14)
    left, top = x0 + cx - d / 2, y0 + cy - d / 2
    tm = timing(ctx.dur, enter=0.45, exit=0.22)
    jt = wobble(2, seed=len(p["icon"]), amp=3)
    css = (f"#{P('w')}{{position:absolute;left:{left:.0f}px;top:{top:.0f}px;width:{d:.0f}px;height:{d:.0f}px;opacity:0;transform:scale(0)}}"
           f"#{P('r')}{{position:absolute;inset:0}}"
           f"#{P('c')}{{position:absolute;inset:0;border-radius:50%;background:{fill};"
           f"box-shadow:0 10px 30px rgba(0,0,0,0.35), 0 0 34px {rgba(fill, 0.45)}, inset 0 -6px 0 rgba(0,0,0,0.12)}}"
           f"#{P('i')}{{position:absolute;left:22%;top:22%;width:56%;height:56%}}")
    body = (f'<div id="{P("w")}" data-anim-box><div id="{P("r")}"><div id="{P("c")}"></div>'
            f'<div id="{P("i")}">{icon_svg(p["icon"], P("g"), ink, stroke=2.1)}</div></div></div>')
    e, t = tm["enter"], tm["in"]
    js = (f'tl.set("#{P("w")}", {{opacity:1}}, {t:.3f});\n'
          f'tl.fromTo("#{P("w")}", {{scaleX:0.2, scaleY:0.2}}, {{keyframes:['
          f'{{scaleX:1.22, scaleY:0.86, duration:{e * 0.42:.3f}, ease:"power3.out"}},'
          f'{{scaleX:0.9, scaleY:1.12, duration:{e * 0.28:.3f}, ease:"sine.inOut"}},'
          f'{{scaleX:1, scaleY:1, duration:{e * 0.30:.3f}, ease:"back.out(2.4)"}}]}}, {t:.3f});\n'
          f'tl.fromTo("#{P("r")}", {{rotation:{p["tilt"] - 30:.1f}}}, {{keyframes:[{{rotation:{p["tilt"] + 6:.1f}, duration:{e * 0.42:.3f}}}, '
          f'{{rotation:{p["tilt"] - 3:.1f}, duration:{e * 0.28:.3f}}}, {{rotation:{p["tilt"]:.1f}, duration:{e * 0.30:.3f}, ease:"back.out(2.4)"}}]}}, {t:.3f});\n'
          f'tl.fromTo("#{P("i")}", {{scale:0.4}}, {{scale:1, duration:{e * 0.8:.3f}, ease:"back.out(3)"}}, {t + e * 0.15:.3f});\n'
          f'tl.to("#{P("r")}", {{y:{-8 + jt[0]:.1f}, rotation:{p["tilt"] + jt[1]:.1f}, duration:{max(0.1, (tm["out"] - tm["hold"]) / 2):.3f}, '
          f'ease:"sine.inOut", yoyo:true, repeat:1}}, {tm["hold"]:.3f});\n'
          f'tl.to("#{P("w")}", {{scaleX:0, scaleY:0, opacity:0, duration:{tm["exit"]:.3f}, ease:"back.in(2)"}}, {tm["out"]:.3f});\n')
    return {"css": css, "body": body, "js": js}
