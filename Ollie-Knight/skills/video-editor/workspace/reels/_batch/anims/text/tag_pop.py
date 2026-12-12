"""Kinetic text: a small label pill (NEW, FREE, STEP 2, 2 MIN SETUP) pops in with an overshoot and a slight tilt, a shine
sweeps across it once, then it pops out. Silent: text templates stay silent by house rule."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import _kt as K  # noqa: E402
from _base import box_css, color, esc, rgba, timing  # noqa: E402

META = {
    "id": "tag_pop",
    "category": "text",
    "name": "Tag or label pop",
    "params": {
        "text": {"type": "str", "required": True, "max": 20, "doc": "one to three words for the tag (NEW, FREE, STEP 2, NO CODE)"},
        "bg": {"type": "color", "default": "labelBg", "doc": "colour token of the pill"},
        "ink": {"type": "color", "default": "labelInk", "doc": "colour token of the text"},
        "pos": {"type": "enum", "values": ["center", "left", "right"], "default": "center", "doc": "where in the region the pill sits"},
        "tilt": {"type": "float", "default": -4, "min": -10, "max": 10, "doc": "rest angle in degrees"},
    },
    "regions": ["upper", "lower", "card", "full"],
    "dur": [0.8, 3.5],
    "when_to_use": "A short tag word that labels the moment: 'free', 'new', 'step two', 'no code', 'two minute setup', 'bonus', 'tip'. "
                   "Pops on the word and sits small, so it pairs well beside a bigger graphic. Any text region.",
    "source": "original",
    "licence": "Original (Ainable)",
    "sfx": None,
    "credit": "Built for Ainable after the brand label tag in build_style.py, GSAP timeline",
    "text": True,
    "example": {"text": "No code"},
}


def render(ctx):
    p, tok, P = ctx.params, ctx.tok, ctx.P
    box = K.text_box(ctx)
    x0, y0, x1, y1 = box
    w, h = x1 - x0, y1 - y0
    lcss, lem, lst = K.face(tok, "label")
    size = K.layout(p["text"], w * 0.7, h * 0.5, 64, lem, lst, max_lines=1, line_h=1.2, min_size=22)[1]
    bg, ink = color(tok, p["bg"]), color(tok, p["ink"])
    just = {"center": "center", "left": "flex-start", "right": "flex-end"}[p["pos"]]
    css = (f"#{P('w')}{{position:absolute;{box_css(box)};display:flex;align-items:center;justify-content:{just};padding:0 24px}}"
           f"#{P('t')}{{position:relative;overflow:hidden;display:inline-block;{lcss}font-size:{size}px;line-height:1.2;color:{ink};background:{bg};"
           f"padding:{int(size * 0.32)}px {int(size * 0.8)}px {int(size * 0.36)}px;border-radius:{max(tok['radius']['label'], int(size * 0.5))}px;"
           f"white-space:nowrap;opacity:0;box-shadow:0 12px 36px rgba(0,0,0,0.45), 0 0 26px {rgba(bg, 0.45) if bg.startswith('#') else 'rgba(0,0,0,0)'}}}"
           f"#{P('s')}{{position:absolute;top:-20%;bottom:-20%;left:-40%;width:30%;background:rgba(255,255,255,0.35);transform:skewX(-20deg) translateX(0)}}")
    body = f'<div id="{P("w")}"><span id="{P("t")}" data-anim-box><span id="{P("x")}" data-safe>{esc(p["text"].upper())}</span><span id="{P("s")}"></span></span></div>'
    tm = timing(ctx.dur, enter=0.28, exit=0.2)
    js = (f'tl.fromTo("#{P("t")}", {{opacity:0, scale:0.2, rotation:{p["tilt"] * 4:.1f}}}, {{opacity:1, scale:1, rotation:{p["tilt"]:.1f}, '
          f'duration:{tm["enter"]}, ease:"back.out(1.7)"}}, 0.02);\n'
          f'tl.fromTo("#{P("s")}", {{left:"-40%"}}, {{left:"130%", duration:0.4, ease:"power2.inOut"}}, {tm["hold"] + 0.05:.3f});\n'
          f'tl.to("#{P("t")}", {{opacity:0, scale:0.4, duration:{tm["exit"]}, ease:"back.in(2)"}}, {tm["out"]:.3f});\n')
    return {"css": css, "body": body, "js": js}
