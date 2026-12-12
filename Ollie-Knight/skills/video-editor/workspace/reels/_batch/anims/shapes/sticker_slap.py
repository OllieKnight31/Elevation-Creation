"""Shapes: a die cut sticker with one or two words slaps onto the frame at a tilt (drops from big, lands with a jolt), holds, peels off."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from _base import box_css, color, esc, fit_size, stretch_of, timing, wobble  # noqa: E402

META = {
    "id": "sticker_slap",
    "category": "shapes",
    "name": "Sticker slap",
    "params": {
        "text": {"type": "str", "required": True, "max": 16, "doc": "one or two words on the sticker"},
        "fill": {"type": "color", "default": "brand", "doc": "colour token of the sticker"},
        "ink": {"type": "color", "default": "brandInk", "doc": "colour token of the words"},
        "edge": {"type": "color", "default": "darkInk", "doc": "colour token of the die cut border"},
        "tilt": {"type": "float", "default": -7.0, "min": -14.0, "max": 14.0, "doc": "resting tilt in degrees"},
        "align": {"type": "enum", "default": "center", "values": ["left", "center", "right"], "doc": "where in the region it lands"},
        "upper": {"type": "bool", "default": True, "doc": "set in capitals"},
    },
    "regions": ["upper", "lower", "card", "full"],
    "dur": [0.9, 3.5],
    "when_to_use": "A verdict or label slapped on what he just showed: NEW, FREE, DONE, NO CODE, 10X, GAME CHANGER, WAIT. "
                   "Short words only. Upper on face scenes, card or upper on demo scenes. Not on the same beat as a kinetic title.",
    "source": "original",
    "licence": "Original (Ainable)",
    "sfx": "pop",
    "credit": "Built for Ainable, GSAP timeline",
    "text": True,
    "example": {"text": "No code"},
}


def render(ctx):
    p, tok, P = ctx.params, ctx.tok, ctx.P
    x0, y0, x1, y1 = ctx.box
    w, h = x1 - x0, y1 - y0
    text = p["text"].upper() if p["upper"] else p["text"]
    fill, ink, edge = color(tok, p["fill"]), color(tok, p["ink"]), color(tok, p["edge"])
    st = stretch_of(tok, "title")
    # the tilt and a 1.3 drop need room: fit the words into a smaller box than the region
    size = fit_size(text, w * 0.55, h * 0.36, 120, font="title", stretch=st, min_size=30)
    pad_x, pad_y = int(size * 0.42), int(size * 0.22)
    just = {"left": "flex-start", "center": "center", "right": "flex-end"}[p["align"]]
    tm = timing(ctx.dur, enter=0.26, exit=0.24)
    jx = wobble(4, seed=len(text) + 3, amp=9)
    css = (f"#{P('w')}{{position:absolute;{box_css(ctx.box)};display:flex;align-items:center;justify-content:{just};padding:0 {int(w * 0.06)}px}}"
           f"#{P('k')}{{display:inline-block;padding:{pad_y}px {pad_x}px;background:{fill};border:{max(6, size // 10)}px solid {edge};"
           f"border-radius:{max(14, size // 4)}px;box-shadow:0 14px 30px rgba(0,0,0,0.45), 0 4px 0 rgba(0,0,0,0.25);opacity:0;"
           f"transform:rotate({p['tilt']}deg)}}"
           f"#{P('t')}{{display:block;white-space:nowrap;font-family:\"{tok['f']['title']}\",sans-serif;font-size:{size}px;line-height:1;"
           f"font-weight:{tok['title']['weight']};font-stretch:{tok['title']['stretch']};letter-spacing:{tok['title']['tracking']};color:{ink}}}")
    body = f'<div id="{P("w")}"><div id="{P("k")}" data-anim-box><span id="{P("t")}" data-safe>{esc(text)}</span></div></div>'
    t, e = tm["in"], tm["enter"]
    js = (f'tl.fromTo("#{P("k")}", {{scale:1.3, opacity:0, rotation:{p["tilt"] + 8:.1f}}}, {{scale:1, opacity:1, rotation:{p["tilt"]:.1f}, '
          f'duration:{e:.3f}, ease:"power4.in"}}, {t:.3f});\n'
          f'tl.to("#{P("k")}", {{keyframes:[{{scale:1.06, x:{jx[0]:.1f}, duration:0.05}}, {{scale:0.98, x:{jx[1]:.1f}, y:{jx[2] / 2:.1f}, duration:0.06}}, '
          f'{{scale:1, x:0, y:0, duration:0.1, ease:"sine.out"}}]}}, {t + e:.3f});\n'
          f'tl.to("#{P("k")}", {{rotation:{p["tilt"] * 0.85:.1f}, duration:{max(0.1, tm["out"] - tm["hold"] - 0.2):.3f}, ease:"sine.inOut"}}, {tm["hold"] + 0.2:.3f});\n'
          f'tl.to("#{P("k")}", {{opacity:0, rotation:{p["tilt"] - 4:.1f}, scale:0.9, duration:{tm["exit"]}, ease:"power2.in"}}, {tm["out"]:.3f});\n')
    return {"css": css, "body": body, "js": js}
