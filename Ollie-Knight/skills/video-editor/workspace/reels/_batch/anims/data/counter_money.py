"""Money counter: a stat card with a currency tile; the amount counts up, a period tag (per month) and a label fade in."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
import _dataui as U  # noqa: E402

META = {
    "id": "counter_money",
    "category": "data",
    "name": "Money counter",
    "params": {
        "value": {"type": "float", "required": True, "min": 0, "max": 1e9, "doc": "the amount he says (12000 for twelve grand)"},
        "start": {"type": "float", "default": 0, "min": 0, "max": 1e9, "doc": "the amount it counts from"},
        "currency": {"type": "str", "default": "£", "max": 3, "doc": "the sign before the number"},
        "unit": {"type": "str", "default": "", "max": 3, "doc": "after the number, such as k or m (12k)"},
        "decimals": {"type": "int", "default": 0, "min": 0, "max": 2},
        "period": {"type": "str", "default": "", "max": 12, "doc": "small tag such as 'per month' or 'a year'"},
        "label": {"type": "str", "default": "", "max": 28, "doc": "one short line under the number"},
        "dim": {"type": "bool", "default": True, "doc": "darken the region behind the card"},
    },
    "regions": ["card", "upper", "full"],
    "dur": [1.6, 5.0],
    "when_to_use": "He says an amount of money (revenue, savings, a price, cost of a hire). Lands as he says it and counts up to "
                   "the exact figure he says. Over the demo card, or above his head (upper) in a face scene.",
    "source": "original",
    "licence": "Original (Ainable)",
    "sfx": "pop",
    "credit": "Built for Ainable from data/counter, GSAP timeline, original pound icon (assets/icons/ui-pound.svg)",
    "text": True,
    "example": {"value": 12000, "currency": "£", "period": "per month", "label": "back in the business"},
}


def render(ctx):
    p, tok, P = ctx.params, ctx.tok, ctx.P
    c = U.pal(tok)
    final = f"{p['currency']}{U.fmt(p['value'], p['decimals'])}{p['unit']}"
    W, H = 900, 330 if (p["label"] or p["period"]) else 260
    st = U.stage(ctx, W, H, dim=p["dim"])
    nsize = U.fit_size(final + "0", 600, 170, 170, font="number", stretch=U.stretch_of(tok, "number"), line_h=1.0)
    lsize = U.fit_size(p["label"] or "x", 600, 50, 40, font="sans", min_size=24)
    css = st["css"] + U.card_css(tok, f"#{P('c')}", pad="34px 44px") + (
        f"#{P('c')}{{position:absolute;inset:0;display:flex;align-items:center;gap:36px}}"
        f"#{P('t')}{{width:150px;height:150px;border-radius:{tok['radius']['box'] * 2}px;background:{c['brand']};display:flex;align-items:center;justify-content:center;flex:none}}"
        f"#{P('x')}{{display:flex;flex-direction:column;gap:12px;min-width:0}}"
        f"#{P('r')}{{{U.font(tok, 'number', nsize, extra='letter-spacing:-0.03em;line-height:1;font-variant-numeric:tabular-nums;white-space:nowrap;color:' + c['onCard'])}}}"
        f"#{P('p')}{{align-self:flex-start;{U.font(tok, 'label', 28, 700, 'letter-spacing:0.08em;text-transform:uppercase;padding:6px 16px;border-radius:999px;color:' + c['brandInk'] + ';background:' + c['brand'])}}}"
        f"#{P('l')}{{{U.font(tok, 'sans', lsize, 600, 'white-space:nowrap;color:' + c['muted'])}}}")
    start = f"{p['currency']}{U.fmt(p['start'], p['decimals'])}{p['unit']}"
    body = (st["open"] + f'<div id="{P("c")}"><div id="{P("t")}">{U.icon("pound", 96, c["brandInk"])}</div><div id="{P("x")}">'
            f'<span id="{P("r")}" data-safe>{U.esc(start)}</span>'
            + (f'<span id="{P("p")}" data-safe>{U.esc(p["period"])}</span>' if p["period"] else "")
            + (f'<span id="{P("l")}" data-safe>{U.esc(p["label"])}</span>' if p["label"] else "")
            + "</div></div>" + st["close"])
    tm = U.timing(ctx.dur, enter=0.35, exit=0.25)
    count = min(1.0, max(0.4, (ctx.dur - 1.1) * 0.45))
    js = U.stage_in(ctx, st, 0, 0.2)
    js += f'tl.fromTo("#{P("c")}", {{scale:0.82}}, {{scale:1, duration:{tm["enter"]:.3f}, ease:"back.out(2)"}}, 0.02);\n'
    js += f'tl.fromTo("#{P("t")}", {{rotation:-25, scale:0.4}}, {{rotation:0, scale:1, duration:0.4, ease:"back.out(2.6)"}}, 0.08);\n'
    js += U.count_js(ctx, "r", p["start"], p["value"], p["decimals"], p["currency"], p["unit"], 0.12, count)
    for i, el in enumerate(x for x in ("p", "l") if p[{"p": "period", "l": "label"}[x]]):
        js += f'tl.fromTo("#{P(el)}", {{opacity:0, y:12}}, {{opacity:1, y:0, duration:0.25}}, {0.12 + count * 0.7 + i * 0.12:.3f});\n'
    js += U.stage_out(ctx, st, tm)
    return {"css": css, "body": body, "js": js}
