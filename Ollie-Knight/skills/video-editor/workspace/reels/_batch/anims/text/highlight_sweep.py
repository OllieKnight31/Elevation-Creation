"""Kinetic text: a short phrase rises in, then a brand marker sweeps left to right behind its key word (pen stroke on style a,
an ember block with glow on style b) and the key word flips to the marker ink."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import _kt as K  # noqa: E402
from _base import AnimError, box_css, color, esc, rgba, timing  # noqa: E402

META = {
    "id": "highlight_sweep",
    "category": "text",
    "name": "Highlight sweep behind a word",
    "params": {
        "text": {"type": "str", "required": True, "max": 40, "doc": "the phrase, 1 to 6 words"},
        "key": {"type": "str", "required": True, "max": 18, "doc": "the word (or two) of the phrase the marker sweeps behind"},
        "ink": {"type": "color", "default": "darkInk", "doc": "colour token of the phrase"},
        "marker": {"type": "color", "default": "brand", "doc": "colour token of the marker"},
        "marker_ink": {"type": "color", "default": "brandInk", "doc": "colour token of the key word once highlighted"},
    },
    "regions": ["upper", "lower", "card", "full"],
    "dur": [1.4, 4.5],
    "when_to_use": "A phrase with one word that carries the point ('the real problem is follow up', 'it saves hours'). The marker "
                   "sweeps behind the key word as he stresses it. Upper band on a face scene or lower band in a demo.",
    "source": "https://github.com/rough-stuff/rough-notation",
    "licence": "MIT",
    "sfx": None,
    "credit": "Highlight annotation idea from rough-notation by Preet Shihn (MIT); brand pen stroke mask from styles.py, GSAP timeline",
    "text": True,
    "example": {"text": "It saves you hours every week", "key": "hours"},
}


def render(ctx):
    p, tok, P = ctx.params, ctx.tok, ctx.P
    box = K.text_box(ctx)
    x0, y0, x1, y1 = box
    text, key = p["text"], p["key"].strip()
    lo = text.lower().find(key.lower())
    if not key or lo < 0:
        raise AnimError(f"highlight_sweep: key {key!r} is not in the text {text!r}")
    fcss, em, st = K.face(tok, "title")
    # keep the key phrase together: lay out with it as one token
    token = "⁠".join(text[lo:lo + len(key)].split())
    joined = text[:lo] + token + text[lo + len(key):]
    lines, size = K.layout(joined, x1 - x0 - 70, (y1 - y0) - 30, 124, em, st, max_lines=2, line_h=1.22)
    multi = len(lines) > 1
    lh = 1.5 if multi else 1.22      # a wrapped phrase gets air between its lines so no word's motion reaches the other line
    if multi:
        size = min(size, int(((y1 - y0) - 30) * 0.9 / (lh * len(lines))))
    ink, mk, mki = color(tok, p["ink"]), color(tok, p["marker"]), color(tok, p["marker_ink"])
    pen = tok["motif"] == "stroke"
    mark_bg = (f"background:{mk};-webkit-mask:{tok['pen']} 0 0/100% 100% no-repeat;mask:{tok['pen']} 0 0/100% 100% no-repeat;"
               if pen else f"background:{mk};border-radius:{tok['radius']['box']}px;box-shadow:0 0 30px {rgba(mk, 0.55) if mk.startswith('#') else mk};")
    css = (f"#{P('w')}{{position:absolute;{box_css(box)};display:flex;justify-content:center;align-items:center}}"
           f"#{P('t')}{{{fcss}font-size:{size}px;line-height:{lh};color:{ink};text-align:center;white-space:nowrap;text-shadow:{K.SHADOW}}}"
           f"#{P('k')}{{position:relative;display:inline-block;padding:0 0.14em;z-index:0}}"
           f"#{P('ki')}{{position:relative;z-index:1}}"
           f"#{P('m')}{{position:absolute;left:0;right:0;top:{'12%' if pen else '10%'};bottom:{'2%' if pen else '4%'};{mark_bg}"
           f"z-index:0;transform:scaleX(0);transform-origin:0 50%}}"
           f".{P('o')}{{display:inline-block}}")
    rows = []
    for ln in lines:
        parts = []
        for wd in ln.split(" "):
            if "⁠" in wd or wd.lower().strip(".,!?") == key.lower():
                shown = esc(wd.replace("⁠", " "))
                parts.append(f'<span id="{P("o" + str(len(rows)) + "_" + str(len(parts)))}" class="{P("o")}" data-safe><span id="{P("k")}"><span id="{P("m")}" data-anim-box></span>'
                             f'<span id="{P("ki")}">{shown}</span></span></span>')
            else:
                parts.append(f'<span id="{P("o" + str(len(rows)) + "_" + str(len(parts)))}" class="{P("o")}" data-safe>{esc(wd)}</span>')
        rows.append(" ".join(parts))
    body = f'<div id="{P("w")}"><div id="{P("t")}">{"<br>".join(rows)}</div></div>'
    tm = timing(ctx.dur, enter=0.3, exit=0.25)
    sweep = min(0.4, max(0.22, ctx.dur * 0.14))
    at = min(0.55, ctx.dur * 0.3)
    # one line: words rise 24 px and the block sinks 16 px on the way out. Wrapped: the travel stays inside the air between the
    # lines (the gate unions each word's ink over time, so a word may never sweep through the line above or below it)
    rise, bump, sink = (24, 6, 16) if not multi else (max(4, round(size * 0.06)), 3, 0)
    js = (f'tl.fromTo(".{P("o")}", {{y:{rise}, opacity:0}}, {{y:0, opacity:1, duration:0.3, ease:"power2.out", stagger:0.05}}, 0.02);\n'
          f'tl.fromTo("#{P("m")}", {{scaleX:0}}, {{scaleX:1, duration:{sweep:.3f}, ease:"power2.inOut"}}, {at:.3f});\n'
          f'tl.set("#{P("ki")}", {{color:"{mki}", textShadow:"none"}}, {at + sweep * 0.5:.3f});\n'
          f'tl.fromTo("#{P("ki")}", {{y:0}}, {{keyframes:[{{y:-{bump}, duration:0.08}}, {{y:0, duration:0.16, ease:"bounce.out"}}]}}, {at + sweep:.3f});\n'
          f'tl.to("#{P("w")}", {{opacity:0, y:{sink}, duration:{tm["exit"]}, ease:"power2.in"}}, {tm["out"]:.3f});\n')
    return {"css": css, "body": body, "js": js}
