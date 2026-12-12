"""Kinetic text: a short headline rises word by word out of its own baseline mask, one key word in the italic serif accent."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import _kt as K  # noqa: E402
from _base import box_css, color, esc, timing  # noqa: E402

META = {
    "id": "word_stagger",
    "category": "text",
    "name": "Word by word stagger",
    "params": {
        "text": {"type": "str", "required": True, "max": 44, "doc": "the phrase, 2 to 7 words, as he says it"},
        "key": {"type": "str", "default": "", "max": 16, "doc": "one word of the phrase set in the italic serif accent colour (optional)"},
        "ink": {"type": "color", "default": "darkInk", "doc": "colour token of the words"},
        "accent": {"type": "color", "default": "keyOnDark", "doc": "colour token of the key word"},
        "upper": {"type": "bool", "default": False, "doc": "set in capitals"},
    },
    "regions": ["upper", "lower", "card", "full"],
    "dur": [1.2, 4.5],
    "when_to_use": "A short headline sentence he says at a steady pace (the hook line, a promise, a rule: 'this changes how you plan'). "
                   "Words rise in on the beat of his speech; mark the one stressed word as key. Upper band on a face scene.",
    "source": "https://github.com/tobiasahlin/moving-letters",
    "licence": "MIT",
    "sfx": None,
    "credit": "Rise-from-baseline mask idea from Moving Letters by Tobias Ahlin (MIT); rebuilt per word on a GSAP timeline for Ainable",
    "text": True,
    "example": {"text": "Your calls write your tasks now", "key": "tasks"},
}


def render(ctx):
    p, tok, P = ctx.params, ctx.tok, ctx.P
    box = K.text_box(ctx)
    x0, y0, x1, y1 = box
    text = p["text"].upper() if p["upper"] else p["text"]
    fcss, em, st = K.face(tok, "title")
    lines, size = K.layout(text, x1 - x0 - 40, (y1 - y0) - 20, 132, em, st, max_lines=3, line_h=1.16)
    if len(lines) > 1:      # wrapped: each line is a 1.16 em line plus its 0.24 em mask padding, so fit the real pitch
        size = min(size, int(((y1 - y0) - 20) * 0.92 / (1.42 * len(lines))))
    ink, acc = color(tok, p["ink"]), color(tok, p["accent"])
    scss, _, _ = K.face(tok, "serif")
    key = p["key"].strip().lower()
    css = (f"#{P('w')}{{position:absolute;{box_css(box)};display:flex;justify-content:center;align-items:center}}"
           f"#{P('t')}{{{fcss}font-size:{size}px;line-height:1.16;color:{ink};text-align:center;white-space:nowrap;text-shadow:{K.SHADOW}}}"
           f".{P('i')}{{will-change:transform}}"
           f".{P('k')}{{{scss}color:{acc};font-size:1.08em;padding-right:0.06em{K.glow(tok, p['accent'])}}}")
    pad_b = "0.14em" if len(lines) == 1 else "0.2em"
    rows = []
    for ln in lines:
        ws = []
        for wd in ln.split():
            is_key = key and wd.lower().strip(".,!?'") == key
            ws.append(f'<span class="{P("o")}" style="display:inline-block;overflow:hidden;vertical-align:top;padding:0.04em 0.05em {pad_b}">'
                      f'<span id="{P("i" + str(len(ws)) + "_" + str(len(rows)))}" class="{P("i")}{" " + P("k") if is_key else ""}" style="display:inline-block" data-safe>{esc(wd)}</span></span>')
        rows.append(" ".join(ws))
    body = f'<div id="{P("w")}"><div id="{P("t")}">{"<br>".join(rows)}</div></div>'
    n = sum(len(ln.split()) for ln in lines)
    tm = timing(ctx.dur, enter=0.3, exit=0.25)
    stag = min(0.14, max(0.05, (ctx.dur * 0.4) / max(1, n)))
    out_at = max(0.3, ctx.dur - tm["exit"] - 0.03 * (n - 1) - 0.03)
    if len(lines) == 1:      # one line: each word rises right out of its own baseline mask (nothing above or below it)
        js = (f'tl.fromTo(".{P("i")}", {{yPercent:70, rotate:4}}, {{yPercent:0, rotate:0, duration:0.34, ease:"power3.out", stagger:{stag:.3f}}}, 0.02);\n'
              f'tl.fromTo(".{P("i")}", {{opacity:0}}, {{opacity:1, duration:0.34, ease:"power2.in", stagger:{stag:.3f}}}, 0.02);\n')
        if key:
            js += (f'tl.fromTo(".{P("k")}", {{scale:1}}, {{scale:1.08, duration:0.14, yoyo:true, repeat:1, ease:"power2.out"}}, '
                   f'{0.02 + stag * n + 0.2:.3f});\n')
        js += f'tl.to(".{P("i")}", {{yPercent:-110, opacity:0, duration:{tm["exit"]}, ease:"power2.in", stagger:0.03}}, {out_at:.3f});\n'
    else:      # 2+ lines: a word must never travel into the line above or below it (the gate unions each word's ink over time),
        # so the rise is a clip wipe up out of the baseline with only a small lift, and the exit wipes away upward in place
        js = (f'tl.fromTo(".{P("i")}", {{yPercent:5, clipPath:"inset(100% 0% 0% 0%)"}}, {{yPercent:0, clipPath:"inset(0% 0% 0% 0%)", duration:0.34, ease:"power3.out", stagger:{stag:.3f}}}, 0.02);\n'
              f'tl.fromTo(".{P("i")}", {{opacity:0}}, {{opacity:1, duration:0.3, ease:"power2.out", stagger:{stag:.3f}}}, 0.02);\n')
        if key:
            js += (f'tl.fromTo(".{P("k")}", {{scale:1}}, {{scale:1.04, duration:0.14, yoyo:true, repeat:1, ease:"power2.out"}}, '
                   f'{0.02 + stag * n + 0.2:.3f});\n')
        js += (f'tl.to(".{P("i")}", {{clipPath:"inset(0% 0% 100% 0%)", opacity:0, duration:{tm["exit"]}, ease:"power2.in", stagger:0.03}}, {out_at:.3f});\n')
    js += f'tl.set("#{P("w")}", {{opacity:0}}, {ctx.dur - 0.01:.3f});\n'
    return {"css": css, "body": body, "js": js}
