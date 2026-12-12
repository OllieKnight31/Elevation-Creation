"""Kinetic text: a brand bar wipes across, the words appear behind it, the bar wipes off the other side (mask wipe reveal);
on two lines each line gets its own bar a beat apart."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import _kt as K  # noqa: E402
from _base import box_css, color, esc, timing  # noqa: E402

META = {
    "id": "split_reveal",
    "category": "text",
    "name": "Split reveal (bar wipe)",
    "params": {
        "text": {"type": "str", "required": True, "max": 36, "doc": "a title or short statement, 1 to 6 words"},
        "ink": {"type": "color", "default": "darkInk", "doc": "colour token of the words"},
        "bar": {"type": "color", "default": "brand", "doc": "colour token of the wiping bar"},
        "upper": {"type": "bool", "default": True, "doc": "set in capitals"},
        "font": {"type": "enum", "values": ["title", "serif"], "default": "title", "doc": "title face or the italic serif"},
    },
    "regions": ["upper", "lower", "card", "full"],
    "dur": [1.2, 4.0],
    "when_to_use": "A section title or chapter change ('step one', 'the setup', 'here is the problem'), or a bold statement he wants "
                   "to land cleanly. A brand bar wipes across and leaves the words. Upper band on a face scene, or lower band in a demo.",
    "source": "https://github.com/tobiasahlin/moving-letters",
    "licence": "MIT",
    "sfx": None,
    "credit": "Bar wipe reveal pattern after Moving Letters by Tobias Ahlin (MIT); rebuilt per line with clip-path on a GSAP timeline",
    "text": True,
    "example": {"text": "Step one the setup"},
}


def render(ctx):
    p, tok, P = ctx.params, ctx.tok, ctx.P
    box = K.text_box(ctx)
    x0, y0, x1, y1 = box
    text = p["text"].upper() if p["upper"] else p["text"]
    fcss, em, st = K.face(tok, p["font"])
    lines, size = K.layout(text, x1 - x0 - 60, (y1 - y0) - 30, 128, em, st, max_lines=2, line_h=1.2)
    ink, bar = color(tok, p["ink"]), color(tok, p["bar"])
    css = (f"#{P('w')}{{position:absolute;{box_css(box)};display:flex;flex-direction:column;justify-content:center;align-items:center}}"
           f".{P('l')}{{position:relative;display:block;margin:{size // 14}px 0}}"
           f".{P('t')}{{display:inline-block;{fcss}font-size:{size}px;line-height:1.1;color:{ink};white-space:nowrap;padding:0 0.08em;"
           f"text-shadow:{K.SHADOW};clip-path:inset(0 100% 0 0)}}"
           f".{P('b')}{{position:absolute;left:-10px;right:-10px;top:8%;bottom:4%;background:{bar};transform:scaleX(0);transform-origin:0 50%;"
           f"border-radius:{tok['radius']['label'] // 2}px}}")
    rows = []
    for i, ln in enumerate(lines):
        rows.append(f'<span class="{P("l")}"><span id="{P("t" + str(i))}" class="{P("t")}" data-safe>{esc(ln)}</span>'
                    f'<span id="{P("b" + str(i))}" class="{P("b")}" data-anim-box></span></span>')
    body = f'<div id="{P("w")}">{"".join(rows)}</div>'
    tm = timing(ctx.dur, enter=0.5, exit=0.25)
    half = max(0.14, min(0.24, ctx.dur * 0.1))
    js = ""
    for i in range(len(lines)):
        a = 0.02 + i * 0.12
        js += (f'tl.fromTo("#{P("b" + str(i))}", {{scaleX:0, transformOrigin:"0% 50%"}}, {{scaleX:1, duration:{half:.3f}, ease:"power3.in"}}, {a:.3f});\n'
               f'tl.set("#{P("t" + str(i))}", {{clipPath:"inset(0 0% 0 0)"}}, {a + half:.3f});\n'
               f'tl.set("#{P("b" + str(i))}", {{transformOrigin:"100% 50%"}}, {a + half:.3f});\n'
               f'tl.to("#{P("b" + str(i))}", {{scaleX:0, duration:{half:.3f}, ease:"power3.out"}}, {a + half + 0.03:.3f});\n')
    js += (f'tl.fromTo(".{P("t")}", {{x:-6}}, {{x:6, duration:{max(0.2, tm["out"] - 0.5):.3f}, ease:"none"}}, 0.4);\n'
           f'tl.to(".{P("t")}", {{clipPath:"inset(0 0 0 100%)", duration:{tm["exit"]}, ease:"power2.in"}}, {tm["out"]:.3f});\n'
           f'tl.set("#{P("w")}", {{opacity:0}}, {ctx.dur - 0.01:.3f});\n')
    return {"css": css, "body": body, "js": js}
