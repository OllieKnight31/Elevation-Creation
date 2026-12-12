"""Kinetic text: a stacked headline of two or three short lines; each line wipes up out of its own baseline on its beat with a small
overshoot and skew (no line ever passes over another), one line set in the italic serif accent, then the stack lifts away."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import _kt as K  # noqa: E402
from _base import EM, box_css, color, esc, fit_size, timing  # noqa: E402

META = {
    "id": "stack_drop",
    "category": "text",
    "name": "Stacked headline drop",
    "params": {
        "lines": {"type": "list", "required": True, "max": 3, "doc": "2 or 3 short lines, each up to about 14 characters"},
        "key_line": {"type": "int", "default": -1, "min": -1, "max": 2, "doc": "index of the line set in the italic serif accent (-1 = the last)"},
        "ink": {"type": "color", "default": "darkInk", "doc": "colour token of the lines"},
        "accent": {"type": "color", "default": "keyOnDark", "doc": "colour token of the key line"},
        "upper": {"type": "bool", "default": True, "doc": "set the title lines in capitals"},
    },
    "regions": ["upper", "card", "full"],
    "dur": [1.6, 4.5],
    "when_to_use": "A punchy two or three part headline: the hook, a big claim or a three beat line ('Record. Transcribe. Done.', "
                   "'One call / zero notes'). Each line lands on its beat. Needs height: upper band in a caption scene, or the card.",
    "source": "original",
    "licence": "Original (Ainable)",
    "sfx": None,
    "credit": "Built for Ainable, GSAP timeline",
    "text": True,
    "example": {"lines": ["One call", "Zero notes", "every task"], "key_line": -1},
}


def render(ctx):
    p, tok, P = ctx.params, ctx.tok, ctx.P
    box = K.text_box(ctx)
    x0, y0, x1, y1 = box
    w, h = x1 - x0, y1 - y0
    lines = [str(x).strip() for x in p["lines"] if str(x).strip()][:3] or [" "]
    n = len(lines)
    k = p["key_line"] if p["key_line"] >= 0 else n - 1
    k = min(k, n - 1)
    fcss, em, st = K.face(tok, "title")
    scss, sem, sst = K.face(tok, "serif")
    ink, acc = color(tok, p["ink"]), color(tok, p["accent"])
    line_h = (h - 24) / n * 0.74      # each line's slot; the font fills ~0.9 of it, so the stack keeps air between lines
    sizes = []
    for i, ln in enumerate(lines):
        txt = ln if (i == k or not p["upper"]) else ln.upper()
        f, s = (sem, sst) if i == k else (em, st)
        sizes.append(fit_size(txt, w - 60, line_h, 150 if i == k else 130, font=f, stretch=s, line_h=1.0))
    css = (f"#{P('w')}{{position:absolute;{box_css(box)};display:flex;flex-direction:column;justify-content:center;align-items:center}}"
           f".{P('m')}{{display:block;overflow:hidden;padding:0.06em 0.1em 0.1em;margin:0}}"
           f".{P('l')}{{display:block;white-space:nowrap;line-height:1.25;text-shadow:{K.SHADOW};opacity:0}}"
           f".{P('t')}{{{fcss}color:{ink}}}"
           f".{P('k')}{{{scss}color:{acc};text-shadow:{K.SHADOW}{K.glow(tok, p['accent'])}}}")
    rows = []
    for i, ln in enumerate(lines):
        txt = ln if (i == k or not p["upper"]) else ln.upper()
        rows.append(f'<span class="{P("m")}" style="font-size:{sizes[i]}px"><span id="{P("l" + str(i))}" class="{P("l")} {P("k") if i == k else P("t")}" '
                    f'data-safe>{esc(txt)}</span></span>')
    body = f'<div id="{P("w")}">{"".join(rows)}</div>'
    tm = timing(ctx.dur, enter=0.3, exit=0.25)
    beat = min(0.3, max(0.14, ctx.dur * 0.3 / n))
    js = ""
    for i in range(n):
        # each line wipes up out of its own baseline with a short lift and a skew that settles (skew keeps the line's height, a
        # tilt would not): the gate unions each line's ink over time, so a line may never travel into the one above or below
        js += (f'tl.fromTo("#{P("l" + str(i))}", {{yPercent:5, skewX:{-8 if i % 2 else 8}, clipPath:"inset(100% 0% 0% 0%)"}}, '
               f'{{yPercent:0, skewX:0, clipPath:"inset(0% 0% 0% 0%)", duration:0.4, ease:"back.out(1.7)"}}, {0.02 + i * beat:.3f});\n'
               f'tl.fromTo("#{P("l" + str(i))}", {{opacity:0}}, {{opacity:1, duration:0.3, ease:"power2.in"}}, {0.02 + i * beat:.3f});\n')
    js += (f'tl.to(".{P("l")}", {{opacity:0, yPercent:-4, clipPath:"inset(0% 0% 100% 0%)", duration:{tm["exit"]}, ease:"power2.in", stagger:0.04}}, '
           f'{max(0.3, ctx.dur - tm["exit"] - 0.04 * (n - 1) - 0.03):.3f});\n')
    return {"css": css, "body": body, "js": js}


_ = EM
