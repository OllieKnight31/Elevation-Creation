"""Line chart draw: a trend line draws itself left to right over a soft area fill; the last point pops with its value chip."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
import _dataui as U  # noqa: E402

META = {
    "id": "line_chart",
    "category": "data",
    "name": "Line chart draw",
    "params": {
        "values": {"type": "list", "required": True, "max": 12, "doc": "3 to 12 numbers, oldest first (the trend he describes)"},
        "end_label": {"type": "str", "default": "", "max": 12, "doc": "the value shown on the last point (£28k, 3x); empty shows the last value"},
        "prefix": {"type": "str", "default": "", "max": 3},
        "suffix": {"type": "str", "default": "", "max": 4},
        "title": {"type": "str", "default": "", "max": 30, "doc": "one line above the chart"},
        "start_label": {"type": "str", "default": "", "max": 10, "doc": "x axis label at the left (Jan, Day 1)"},
        "finish_label": {"type": "str", "default": "", "max": 10, "doc": "x axis label at the right (Dec, Day 90)"},
        "dim": {"type": "bool", "default": True},
    },
    "regions": ["card", "full"],
    "dur": [2.0, 6.0],
    "when_to_use": "He talks about growth or a trend over time (leads went up every week, revenue climbed, costs came down). "
                   "The line draws in step with the sentence and the last point lands on the figure he says. Over the demo card.",
    "source": "original",
    "licence": "Original (Ainable)",
    "sfx": None,
    "credit": "Built for Ainable, GSAP timeline, SVG stroke-dashoffset draw",
    "text": True,
    "example": {"values": [3, 4, 3.6, 6, 7.5, 7, 11, 14], "end_label": "£14k", "title": "Leads per week", "start_label": "Week 1",
                "finish_label": "Week 8"},
}


def render(ctx):
    p, tok, P = ctx.params, ctx.tok, ctx.P
    c = U.pal(tok)
    try:
        vals = [float(v) for v in p["values"]][:12]
    except (TypeError, ValueError):
        raise U.AnimErr("line_chart: values must be numbers") from None
    if len(vals) < 3:
        raise U.AnimErr("line_chart: needs at least 3 values")
    W, H = 860, 680
    st = U.stage(ctx, W, H, dim=p["dim"])
    has_x = bool(p["start_label"] or p["finish_label"])
    L, R, T, B = 60, W - 150, (130 if p["title"] else 70), H - (100 if has_x else 60)
    lo, hi = min(vals), max(vals)
    rng = (hi - lo) or 1
    pts = [(L + (R - L) * i / (len(vals) - 1), B - (B - T) * (v - lo) / rng * 0.92 - 10) for i, v in enumerate(vals)]
    d = "M" + " L".join(f"{x:.1f},{y:.1f}" for x, y in pts)
    area = d + f" L{pts[-1][0]:.1f},{B} L{pts[0][0]:.1f},{B} Z"
    dec = 0 if vals[-1] == int(vals[-1]) else 1
    endl = p["end_label"] or f"{p['prefix']}{U.fmt(vals[-1], dec)}{p['suffix']}"
    tsize = U.fit_size(p["title"] or "x", W - 100, 60, 52, font="title", stretch=U.stretch_of(tok, "title"))
    esize = U.fit_size(endl, 230, 60, 50, font="number", stretch=U.stretch_of(tok, "number"))
    ex, ey = pts[-1]
    chip_w = min(250, len(endl) * esize * 0.66 + 40)
    chip_x = min(W - chip_w - 20, ex - chip_w / 2)
    chip_y = max(T - 60, ey - esize - 50)
    grid = "".join(f'<line x1="{L}" x2="{R}" y1="{T + (B - T) * k / 3:.1f}" y2="{T + (B - T) * k / 3:.1f}" stroke="{c["line"]}" stroke-width="2" opacity="0.5"/>' for k in range(3))
    svg = (f'<svg id="{P("g")}" width="{W}" height="{H}" viewBox="0 0 {W} {H}" style="position:absolute;left:0;top:0">{grid}'
           f'<line x1="{L}" x2="{R}" y1="{B}" y2="{B}" stroke="{c["line"]}" stroke-width="4"/>'
           f'<path id="{P("a")}" d="{area}" fill="{c["brand"]}" opacity="0"/>'
           f'<path id="{P("l")}" d="{d}" fill="none" stroke="{c["onCard"]}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" pathLength="1000" stroke-dasharray="1000" stroke-dashoffset="1000"/>'
           f'<circle id="{P("o")}" cx="{ex:.1f}" cy="{ey:.1f}" r="18" fill="{c["onCard"]}" stroke="{c["bg"]}" stroke-width="6"/></svg>')
    css = st["css"] + U.card_css(tok, f"#{P('c')}", radius=tok["radius"]["card"]) + (
        f"#{P('c')}{{position:absolute;inset:0;overflow:hidden}}"
        f"#{P('t')}{{position:absolute;left:50px;top:34px;{U.font(tok, 'title', tsize, extra='white-space:nowrap;color:' + c['ink'])}}}"
        f"#{P('e')}{{position:absolute;left:{chip_x:.1f}px;top:{chip_y:.1f}px;padding:6px 18px;border-radius:999px;background:{c['brand']};"
        f"{U.font(tok, 'number', esize, extra='white-space:nowrap;line-height:1.1;color:' + c['brandInk'])}}}"
        f".{P('x')}{{position:absolute;top:{B + 22}px;{U.font(tok, 'sans', 32, 600, 'white-space:nowrap;color:' + c['muted'])}}}")
    xl = ""
    if p["start_label"]:
        xl += f'<span id="{P("x0")}" class="{P("x")}" data-safe style="left:{L - 10}px">{U.esc(p["start_label"])}</span>'
    if p["finish_label"]:
        xl += f'<span id="{P("x1")}" class="{P("x")}" data-safe style="right:{W - R - 10}px">{U.esc(p["finish_label"])}</span>'
    body = (st["open"] + f'<div id="{P("c")}">' + (f'<span id="{P("t")}" data-safe>{U.esc(p["title"])}</span>' if p["title"] else "")
            + svg + xl + f'<span id="{P("e")}" data-safe>{U.esc(endl)}</span></div>' + st["close"])
    tm = U.timing(ctx.dur, enter=0.3, exit=0.25)
    draw = max(0.6, min(1.8, tm["out"] - 0.9))
    js = U.stage_in(ctx, st, 0, 0.25)
    js += f'tl.fromTo("#{P("c")}", {{y:30}}, {{y:0, duration:0.35, ease:"power3.out"}}, 0);\n'
    if xl:
        js += f'tl.fromTo(".{P("x")}", {{opacity:0}}, {{opacity:1, duration:0.25}}, 0.2);\n'
    js += f'tl.fromTo("#{P("l")}", {{attr:{{"stroke-dashoffset":1000}}}}, {{attr:{{"stroke-dashoffset":0}}, duration:{draw:.3f}, ease:"power1.inOut"}}, 0.25);\n'
    js += f'tl.fromTo("#{P("a")}", {{opacity:0}}, {{opacity:0.16, duration:{draw:.3f}, ease:"none"}}, 0.25);\n'
    js += f'tl.fromTo("#{P("o")}", {{scale:0, svgOrigin:"{ex:.1f} {ey:.1f}"}}, {{scale:1, svgOrigin:"{ex:.1f} {ey:.1f}", duration:0.35, ease:"back.out(3)"}}, {0.25 + draw - 0.05:.3f});\n'
    js += f'tl.fromTo("#{P("e")}", {{opacity:0, y:16, scale:0.8}}, {{opacity:1, y:0, scale:1, duration:0.3, ease:"back.out(2)"}}, {0.25 + draw:.3f});\n'
    js += U.stage_out(ctx, st, tm)
    return {"css": css, "body": body, "js": js}
