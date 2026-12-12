"""Kinetic text: a word or short line shows as cycling code glyphs that lock into the real letters left to right (decode)."""
import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import _kt as K  # noqa: E402
from _base import box_css, color, esc, rgba, timing  # noqa: E402

GLYPHS = "ABCDEFGHJKLMNPQRSTUVWXYZ0123456789#%&*+/<>=?"

META = {
    "id": "scramble_decode",
    "category": "text",
    "name": "Letter scramble decode",
    "params": {
        "text": {"type": "str", "required": True, "max": 22, "doc": "the word or short line that decodes (an AI result, a name, a secret)"},
        "ink": {"type": "color", "default": "darkInk", "doc": "colour token of the locked letters"},
        "scramble": {"type": "color", "default": "keyOnDark", "doc": "colour token of the scrambling glyphs"},
        "upper": {"type": "bool", "default": True, "doc": "set in capitals"},
    },
    "regions": ["upper", "card", "lower", "full"],
    "dur": [1.4, 4.0],
    "when_to_use": "He reveals what the AI found or produced, a hidden answer, the name of a system, or says 'here is the secret'. "
                   "Glyphs scramble then lock into the word as he says it. Good on AI, data, automation or 'hack' lines. Upper band or over the card.",
    "source": "https://github.com/magicuidesign/magicui",
    "licence": "MIT",
    "sfx": None,
    "credit": "Decode idea from Magic UI HyperText (MIT); written fresh with a deterministic glyph hash on a GSAP proxy tween for Ainable",
    "text": True,
    "example": {"text": "Auto tasks"},
}


def render(ctx):
    p, tok, P = ctx.params, ctx.tok, ctx.P
    box = K.text_box(ctx)
    x0, y0, x1, y1 = box
    text = p["text"].upper() if p["upper"] else p["text"]
    fcss, em, st = K.face(tok, "title")
    lines, size = K.layout(text, x1 - x0 - 140, (y1 - y0) - 24, 150, em, st, max_lines=2, line_h=1.1)
    ink, scr = color(tok, p["ink"]), color(tok, p["scramble"])
    css = (f"#{P('w')}{{position:absolute;{box_css(box)};display:flex;justify-content:center;align-items:center}}"
           f"#{P('t')}{{{fcss}font-size:{size}px;padding:0 0.45em;line-height:1.1;color:{ink};text-align:center;white-space:nowrap;text-shadow:{K.SHADOW}}}"
           f".{P('c')}{{position:relative;display:inline-block}}"
           f".{P('r')}{{opacity:0}}"
           f".{P('g')}{{position:absolute;left:0;right:0;top:0;text-align:center;color:{scr};"
           f"text-shadow:0 0 18px {rgba(scr, 0.7) if scr.startswith('#') else scr}}}")
    rows, n = [], 0
    for ln in lines:
        cs = []
        for ch in ln:
            if ch == " ":
                cs.append('<span style="display:inline-block;white-space:pre"> </span>')
                continue
            cs.append(f'<span class="{P("c")}"><span class="{P("r")}">{esc(ch)}</span><span class="{P("g")}"></span></span>')
            n += 1
        rows.append("".join(cs))
    body = f'<div id="{P("w")}"><div id="{P("t")}" data-safe>{"<br>".join(rows)}</div></div>'
    tm = timing(ctx.dur, enter=0.2, exit=0.25)
    dec = min(max(0.6, ctx.dur * 0.45), tm["out"] - 0.2)
    # every frame is a pure function of progress: letter i locks at (i+1)/n of the way; before that it shows glyph hash(i, step)
    js = (f'var {P("R")} = document.querySelectorAll(".{P("r")}"), {P("G")} = document.querySelectorAll(".{P("g")}"), '
          f'{P("A")} = {json.dumps(GLYPHS)}, {P("q")} = {{v:0}};\n'
          f'function {P("draw")}(v) {{ var n = {P("R")}.length, step = Math.floor(v * 40);\n'
          f'  for (var i = 0; i < n; i++) {{ var lock = v >= 0.15 + 0.85 * (i + 1) / n;\n'
          f'    {P("R")}[i].style.opacity = lock ? 1 : 0;\n'
          f'    {P("G")}[i].textContent = lock || v <= 0 ? "" : {P("A")}[(i * 7 + step * 13 + (i * step) % 5) % {P("A")}.length]; }} }}\n'
          f'{P("draw")}(0);\n'
          f'tl.fromTo("#{P("t")}", {{opacity:0, scale:0.96}}, {{opacity:1, scale:1, duration:{tm["enter"]}, ease:"power2.out"}}, 0);\n'
          f'tl.fromTo({P("q")}, {{v:0}}, {{v:1, duration:{dec:.3f}, ease:"none", onUpdate:function(){{ {P("draw")}({P("q")}.v); }}}}, 0.01);\n'
          f'tl.fromTo("#{P("t")}", {{scale:1.05}}, {{scale:1, duration:0.3, ease:"back.out(2)", immediateRender:false}}, {dec:.3f});\n'
          f'tl.to("#{P("w")}", {{opacity:0, y:-14, duration:{tm["exit"]}, ease:"power2.in"}}, {tm["out"]:.3f});\n')
    return {"css": css, "body": body, "js": js}
