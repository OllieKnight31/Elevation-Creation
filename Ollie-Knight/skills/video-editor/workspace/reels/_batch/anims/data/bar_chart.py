"""Bar chart grow: 2 to 6 bars rise from a baseline one after another, each value counts up on top, one bar is the hero."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
import _dataui as U  # noqa: E402

META = {
    "id": "bar_chart",
    "category": "data",
    "name": "Bar chart grow",
    "params": {
        "values": {"type": "list", "required": True, "max": 6, "doc": "2 to 6 numbers in the order he says them"},
        "labels": {"type": "list", "default": [], "max": 6, "doc": "short label under each bar (Jan, Feb, Before, After)"},
        "prefix": {"type": "str", "default": "", "max": 3, "doc": "before each value, such as £"},
        "suffix": {"type": "str", "default": "", "max": 4, "doc": "after each value, such as % or k"},
        "title": {"type": "str", "default": "", "max": 30, "doc": "one line above the chart"},
        "highlight": {"type": "int", "default": -1, "min": -1, "max": 5, "doc": "which bar is the hero (0 first, -1 the last)"},
        "dim": {"type": "bool", "default": True},
    },
    "regions": ["card", "full"],
    "dur": [2.0, 6.0],
    "when_to_use": "He compares a few numbers or shows growth over time (month by month, before and after, us versus them). "
                   "Bars rise in the order he says them; the last or biggest is the hero. Over the demo card.",
    "source": "original",
    "licence": "Original (Ainable)",
    "sfx": None,
    "credit": "Built for Ainable, GSAP timeline, plain HTML bars",
    "text": True,
    "example": {"values": [4, 9, 15, 28], "labels": ["Jan", "Feb", "Mar", "Apr"], "suffix": "k", "prefix": "£", "title": "Monthly revenue"},
}


def render(ctx):
    p, tok, P = ctx.params, ctx.tok, ctx.P
    c = U.pal(tok)
    try:
        vals = [float(v) for v in p["values"]][:6]
    except (TypeError, ValueError):
        raise U.AnimErr("bar_chart: values must be numbers") from None
    if len(vals) < 2:
        raise U.AnimErr("bar_chart: needs at least 2 values")
    n = len(vals)
    labels = [U.clean(x)[:10] for x in (p["labels"] or [])][:n]
    hero = p["highlight"] if 0 <= p["highlight"] < n else n - 1
    dec = 0 if all(v == int(v) for v in vals) else 1
    W, H = 860, 700
    st = U.stage(ctx, W, H, dim=p["dim"])
    top = 110 if p["title"] else 40
    base = H - (110 if labels else 60)
    plot_h = base - top - 70
    vmax = max(max(vals), 1e-9)
    gap = 26
    bw = (W - 100 - gap * (n - 1)) / n
    vsize = U.fit_size(f"{p['prefix']}{U.fmt(vmax, dec)}{p['suffix']}", bw + gap - 6, 60, 52, font="number", stretch=U.stretch_of(tok, "number"))
    lsize = U.fit_size(max(labels, key=len) if labels else "x", bw + gap - 6, 44, 34, font="sans", min_size=20)
    tsize = U.fit_size(p["title"] or "x", W - 100, 60, 52, font="title", stretch=U.stretch_of(tok, "title"))
    css = st["css"] + U.card_css(tok, f"#{P('c')}", radius=tok["radius"]["card"]) + (
        f"#{P('c')}{{position:absolute;inset:0}}"
        f"#{P('t')}{{position:absolute;left:50px;top:34px;{U.font(tok, 'title', tsize, extra='white-space:nowrap;letter-spacing:-0.01em;color:' + c['ink'])}}}"
        f"#{P('ax')}{{position:absolute;left:44px;right:44px;top:{base}px;height:4px;border-radius:2px;background:{c['line']}}}"
        f".{P('b')}{{position:absolute;bottom:{H - base}px;width:{bw:.1f}px;border-radius:{tok['radius']['box']}px {tok['radius']['box']}px 0 0;transform-origin:50% 100%}}"
        f".{P('v')}{{position:absolute;width:{bw + gap:.1f}px;text-align:center;{U.font(tok, 'number', vsize, extra='white-space:nowrap;line-height:1;font-variant-numeric:tabular-nums')}}}"
        f".{P('x')}{{position:absolute;top:{base + 22}px;width:{bw + gap:.1f}px;text-align:center;{U.font(tok, 'sans', lsize, 600, 'white-space:nowrap;color:' + c['muted'])}}}")
    bars = ""
    for i, v in enumerate(vals):
        x = 50 + i * (bw + gap)
        h = max(8, plot_h * v / vmax)
        col = c["brand"] if i == hero else U.rgba(c["muted"], 0.55) if c["muted"].startswith("#") else c["panelLine"]
        ink = c["onCard"] if i == hero else c["ink"]
        bars += (f'<div id="{P("b" + str(i))}" class="{P("b")}" style="left:{x:.1f}px;height:{h:.1f}px;background:{col}"></div>'
                 f'<span id="{P("v" + str(i))}" class="{P("v")}" data-safe style="left:{x - gap / 2:.1f}px;top:{base - h - vsize - 14:.1f}px;color:{ink}">'
                 f'{U.esc(p["prefix"] + U.fmt(0, dec) + p["suffix"])}</span>')
        if i < len(labels):
            bars += f'<span id="{P("x" + str(i))}" class="{P("x")}" data-safe style="left:{x - gap / 2:.1f}px">{U.esc(labels[i])}</span>'
    body = (st["open"] + f'<div id="{P("c")}">' + (f'<span id="{P("t")}" data-safe>{U.esc(p["title"])}</span>' if p["title"] else "")
            + f'<div id="{P("ax")}"></div>{bars}</div>' + st["close"])
    tm = U.timing(ctx.dur, enter=0.3, exit=0.25)
    span = max(0.6, min(1.6, tm["out"] - 0.9))
    step = span / n
    js = U.stage_in(ctx, st, 0, 0.25)
    js += f'tl.fromTo("#{P("c")}", {{y:30}}, {{y:0, duration:0.35, ease:"power3.out"}}, 0);\n'
    for i, v in enumerate(vals):
        a = 0.25 + i * step
        g = 0.55 if i != hero else 0.75
        js += f'tl.fromTo("#{P("b" + str(i))}", {{scaleY:0}}, {{scaleY:1, duration:{g}, ease:"power3.out"}}, {a:.3f});\n'
        js += f'tl.fromTo("#{P("v" + str(i))}", {{opacity:0, y:{plot_h * v / vmax:.0f}}}, {{opacity:1, y:0, duration:{g}, ease:"power3.out"}}, {a:.3f});\n'
        js += U.count_js(ctx, "v" + str(i), 0, v, dec, p["prefix"], p["suffix"], a, g)
        if i < len(labels):
            js += f'tl.fromTo("#{P("x" + str(i))}", {{opacity:0}}, {{opacity:1, duration:0.2}}, {a:.3f});\n'
    js += U.stage_out(ctx, st, tm)
    return {"css": css, "body": body, "js": js}
