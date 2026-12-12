"""Time saved counter: a clock whose hand sweeps round while the hours (or minutes) count up, with a SAVED tag and a label."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
import _dataui as U  # noqa: E402

META = {
    "id": "counter_time",
    "category": "data",
    "name": "Time saved counter",
    "params": {
        "value": {"type": "float", "required": True, "min": 0, "max": 100000, "doc": "how much time he says (10 for ten hours)"},
        "unit": {"type": "enum", "default": "hrs", "values": ["hrs", "mins", "days", "weeks", "secs"], "doc": "the unit he says"},
        "decimals": {"type": "int", "default": 0, "min": 0, "max": 1},
        "tag": {"type": "str", "default": "saved", "max": 12, "doc": "small tag: saved, back, a week, every day"},
        "label": {"type": "str", "default": "", "max": 28, "doc": "one short line under the number"},
        "dim": {"type": "bool", "default": True, "doc": "darken the region behind the card"},
    },
    "regions": ["card", "upper", "full"],
    "dur": [1.6, 5.0],
    "when_to_use": "He says how much time something saves or takes (10 hours a week, 2 minutes instead of an hour). Lands on the "
                   "number, the clock hand spins and the figure counts up. Over the demo card, or above his head (upper).",
    "source": "original",
    "licence": "Original (Ainable)",
    "sfx": "pop",
    "credit": "Built for Ainable from data/counter, GSAP timeline, original clock drawn in SVG",
    "text": True,
    "example": {"value": 10, "unit": "hrs", "tag": "saved a week", "label": "on call notes alone"},
}


def render(ctx):
    p, tok, P = ctx.params, ctx.tok, ctx.P
    c = U.pal(tok)
    unit = f" {p['unit']}"
    final = f"{U.fmt(p['value'], p['decimals'])}{unit}"
    W, H = 900, 330 if p["label"] else 270
    st = U.stage(ctx, W, H, dim=p["dim"])
    nsize = U.fit_size(final + "0", 600, 160, 160, font="number", stretch=U.stretch_of(tok, "number"), line_h=1.0)
    lsize = U.fit_size(p["label"] or "x", 600, 50, 40, font="sans", min_size=24)
    R = 70
    clock = (f'<svg id="{P("k")}" width="180" height="180" viewBox="-90 -90 180 180" style="flex:none">'
             f'<circle r="{R + 8}" fill="{c["brand"]}"/><circle r="{R - 4}" fill="none" stroke="{c["brandInk"]}" stroke-width="6" opacity="0.9"/>'
             + "".join(f'<line x1="0" y1="{-R + 14}" x2="0" y2="{-R + 24}" stroke="{c["brandInk"]}" stroke-width="5" stroke-linecap="round" transform="rotate({a})"/>' for a in range(0, 360, 90))
             + f'<line id="{P("hh")}" x1="0" y1="0" x2="0" y2="-30" stroke="{c["brandInk"]}" stroke-width="8" stroke-linecap="round"/>'
             f'<line id="{P("mh")}" x1="0" y1="0" x2="0" y2="-48" stroke="{c["brandInk"]}" stroke-width="6" stroke-linecap="round"/>'
             f'<circle r="7" fill="{c["brandInk"]}"/></svg>')
    css = st["css"] + U.card_css(tok, f"#{P('c')}", pad="30px 44px") + (
        f"#{P('c')}{{position:absolute;inset:0;display:flex;align-items:center;gap:36px}}"
        f"#{P('x')}{{display:flex;flex-direction:column;gap:12px}}"
        f"#{P('r')}{{{U.font(tok, 'number', nsize, extra='letter-spacing:-0.03em;line-height:1;white-space:nowrap;font-variant-numeric:tabular-nums;color:' + c['onCard'])}}}"
        f"#{P('g')}{{align-self:flex-start;{U.font(tok, 'label', 28, 700, 'letter-spacing:0.08em;text-transform:uppercase;padding:6px 16px;border-radius:999px;color:' + c['brandInk'] + ';background:' + c['brand'])}}}"
        f"#{P('l')}{{{U.font(tok, 'sans', lsize, 600, 'white-space:nowrap;color:' + c['muted'])}}}"
        )
    body = (st["open"] + f'<div id="{P("c")}">{clock}<div id="{P("x")}"><span id="{P("r")}" data-safe>0{U.esc(unit)}</span>'
            + (f'<span id="{P("g")}" data-safe>{U.esc(p["tag"])}</span>' if p["tag"] else "")
            + (f'<span id="{P("l")}" data-safe>{U.esc(p["label"])}</span>' if p["label"] else "")
            + "</div></div>" + st["close"])
    tm = U.timing(ctx.dur, enter=0.35, exit=0.25)
    count = min(1.1, max(0.45, (ctx.dur - 1.1) * 0.5))
    js = U.stage_in(ctx, st, 0, 0.2)
    js += f'tl.fromTo("#{P("c")}", {{scale:0.82}}, {{scale:1, duration:{tm["enter"]:.3f}, ease:"back.out(2)"}}, 0.02);\n'
    js += f'tl.fromTo("#{P("mh")}", {{rotation:0}}, {{rotation:1080, svgOrigin:"0 0", duration:{count + 0.1:.3f}, ease:"power2.out"}}, 0.1);\n'
    js += f'tl.fromTo("#{P("hh")}", {{rotation:0}}, {{rotation:90, svgOrigin:"0 0", duration:{count + 0.1:.3f}, ease:"power2.out"}}, 0.1);\n'
    js += U.count_js(ctx, "r", 0, p["value"], p["decimals"], "", unit, 0.12, count)
    for i, el in enumerate(x for x in ("g", "l") if p[{"g": "tag", "l": "label"}[x]]):
        js += f'tl.fromTo("#{P(el)}", {{opacity:0, y:12}}, {{opacity:1, y:0, duration:0.25}}, {0.12 + count * 0.7 + i * 0.12:.3f});\n'
    js += U.stage_out(ctx, st, tm)
    return {"css": css, "body": body, "js": js}
