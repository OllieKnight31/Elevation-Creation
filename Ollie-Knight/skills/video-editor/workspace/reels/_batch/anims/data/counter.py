"""Reference template (data): a brand chip pops in, the number counts up to its value, a short label fades in under it."""
import json

from _base import box_css, color, esc, fit_size, rgba, stretch_of, timing

META = {
    "id": "counter",
    "category": "data",
    "name": "Number counter",
    "params": {
        "value": {"type": "float", "required": True, "min": -1e9, "max": 1e9, "doc": "the number it lands on (the one he says)"},
        "start": {"type": "float", "default": 0, "doc": "the number it counts from"},
        "decimals": {"type": "int", "default": 0, "min": 0, "max": 2},
        "prefix": {"type": "str", "default": "", "max": 3, "doc": "before the number, such as a currency sign"},
        "suffix": {"type": "str", "default": "", "max": 4, "doc": "after the number, such as % or k"},
        "label": {"type": "str", "default": "", "max": 26, "doc": "one short line under the number"},
        "dim": {"type": "bool", "default": True, "doc": "darken the region behind the chip (over a busy demo card)"},
    },
    "regions": ["card", "upper", "lower", "full"],
    "dur": [1.6, 5.0],
    "when_to_use": "He says a number that matters (a count, a time saved, money, a percentage). Lands as he says it, counts up, holds "
                   "long enough to read. Over the demo card (card) in a demo scene, or above his head (upper) in a face scene.",
    "source": "original",
    "licence": "Original (Ainable)",
    "sfx": "pop",  # library sfx id or None (CONTRACT.md, Sound)
    "credit": "Built for Ainable after chip_part in build_style.py, GSAP timeline",
    "text": True,
    "example": {"value": 100, "suffix": "%", "label": "of the call written up"},
}


def _fmt(v, dec):
    return f"{v:,.{dec}f}"


def render(ctx):
    p, tok, P = ctx.params, ctx.tok, ctx.P
    x0, y0, x1, y1 = ctx.box
    w, h = x1 - x0, y1 - y0
    final = f"{p['prefix']}{_fmt(p['value'], p['decimals'])}{p['suffix']}"
    nb = tok["number"]
    st = stretch_of(tok, "number")
    label_size = min(nb["label"], 40)
    chip_h = h * 0.86 - (label_size * 1.6 if p["label"] else 0) - 80
    size = fit_size(final, w * 0.8 - 120, chip_h, min(nb["size"], 220), font="number", stretch=st, line_h=1.0)
    lsize = fit_size(p["label"] or "x", w * 0.8 - 120, label_size * 1.4, label_size, font="sans", min_size=22)
    tm = timing(ctx.dur, enter=0.35, exit=0.25)
    count = min(0.9, max(0.35, (ctx.dur - 1.2) * 0.4))
    dim = (f"#{P('d')}{{position:absolute;{box_css(ctx.box)};border-radius:{tok['radius']['card']}px;background:rgba(8,8,10,0.62);opacity:0}}"
           if p["dim"] else "")
    css = (dim +
           f"#{P('n')}{{position:absolute;{box_css(ctx.box)};display:flex;justify-content:center;align-items:center}}"
           f"#{P('c')}{{background:{color(tok, 'chipBg')};border:{tok['border']}px solid {color(tok, 'chipBorder')};border-radius:{tok['radius']['chip']}px;"
           f"padding:26px 60px 34px;text-align:center;white-space:nowrap;opacity:0;"
           f"box-shadow:0 0 {round(tok['glow']['size'] * 1.1)}px {rgba(color(tok, 'glow'), min(1, tok['glow']['strength'] * 0.9))}, 0 30px 80px rgba(0,0,0,0.6)}}"
           f"#{P('r')}{{display:inline-block;font-family:\"{tok['f']['number']}\",sans-serif;font-size:{size}px;font-weight:{nb['weight']};"
           f"font-stretch:{nb['stretch']};line-height:1;letter-spacing:-0.03em;color:{color(tok, 'numberInk')};font-variant-numeric:tabular-nums}}"
           f"#{P('l')}{{display:block;margin-top:14px;font-family:\"{tok['f']['sans']}\",sans-serif;font-size:{lsize}px;font-weight:{nb['labelWeight']};"
           f"letter-spacing:{nb['labelTrack']};text-transform:{nb['labelCase']};color:{color(tok, 'chipLabel')};opacity:0}}")
    lab = f'<span id="{P("l")}" data-safe>{esc(p["label"])}</span>' if p["label"] else ""
    body = ((f'<div id="{P("d")}" data-anim-box></div>' if p["dim"] else "") +
            f'<div id="{P("n")}"><div id="{P("c")}" data-anim-box><span id="{P("r")}" data-safe>{esc(final)}</span>{lab}</div></div>')
    a = tm["in"]
    js = ""
    if p["dim"]:
        js += f'tl.fromTo("#{P("d")}", {{opacity:0}}, {{opacity:1, duration:0.2}}, {a:.3f});\n'
    js += f'tl.fromTo("#{P("c")}", {{scale:0.8, opacity:0}}, {{scale:1, opacity:1, duration:{tm["enter"]}, ease:"back.out(2.2)"}}, {a + 0.05:.3f});\n'
    if p["value"] != p["start"]:
        js += (f'var {P("k")} = {{v:{p["start"]}}}; tl.fromTo({P("k")}, {{v:{p["start"]}}}, {{v:{p["value"]}, duration:{count:.2f}, ease:"power2.out", '
               f'onUpdate:function(){{ document.getElementById("{P("r")}").textContent = {json.dumps(p["prefix"])} + {P("k")}.v.toLocaleString("en-GB", '
               f'{{minimumFractionDigits:{p["decimals"]}, maximumFractionDigits:{p["decimals"]}}}) + {json.dumps(p["suffix"])}; }}}}, {a + 0.1:.3f});\n')
    if lab:
        js += f'tl.fromTo("#{P("l")}", {{opacity:0, y:10}}, {{opacity:1, y:0, duration:0.25}}, {a + 0.1 + count:.3f});\n'
    js += f'tl.to(["#{P("n")}"{", " + chr(34) + "#" + P("d") + chr(34) if p["dim"] else ""}], {{opacity:0, duration:{tm["exit"]}}}, {tm["out"]:.3f});\n'
    return {"css": css, "body": body, "js": js}
