"""Clock or calendar tick: a clock face sweeps from one time to another (or a calendar page flips day by day), with a short label."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
import _dataui as U  # noqa: E402

META = {
    "id": "clock_tick",
    "category": "data",
    "name": "Clock or calendar tick",
    "params": {
        "mode": {"type": "enum", "default": "clock", "values": ["clock", "calendar"]},
        "start": {"type": "float", "default": 9, "min": 0, "max": 31, "doc": "clock: start hour (9 = 9 o'clock, 9.5 = half past); calendar: start day"},
        "end": {"type": "float", "default": 17, "min": 0, "max": 31, "doc": "clock: end hour; calendar: end day"},
        "month": {"type": "str", "default": "", "max": 9, "doc": "calendar only: month name on the page"},
        "label": {"type": "str", "default": "", "max": 26, "doc": "short line beside it (all day on admin, 2 weeks later)"},
        "dim": {"type": "bool", "default": True},
    },
    "regions": ["upper", "card", "full"],
    "dur": [1.6, 5.0],
    "when_to_use": "He talks about time passing, a deadline or a working day (from 9 till 5, it took all week, by Friday, 30 days "
                   "later). The clock hands sweep or the calendar flips as he says it. Upper above his head, or over the demo card.",
    "source": "original",
    "licence": "Original (Ainable)",
    "sfx": "typewriter-tick",
    "credit": "Built for Ainable, GSAP timeline, clock and calendar drawn in SVG and HTML",
    "text": True,
    "example": {"mode": "clock", "start": 9, "end": 17, "label": "all day on admin"},
}


def render(ctx):
    p, tok, P = ctx.params, ctx.tok, ctx.P
    c = U.pal(tok)
    W, H = 880, 300
    st = U.stage(ctx, W, H, dim=p["dim"])
    lab = U.two_lines(p["label"]) if len(p["label"]) > 12 else p["label"]
    lsize = U.fit_size(lab or "x", W - 380, 200, 76, font="title", stretch=U.stretch_of(tok, "title"), lines=lab.count("\n") + 1)
    tm = U.timing(ctx.dur, enter=0.35, exit=0.25)
    sweep = max(0.6, min(1.6, tm["out"] - 0.5))
    js = U.stage_in(ctx, st, 0, 0.2)
    js += f'tl.fromTo("#{P("c")}", {{scale:0.85}}, {{scale:1, duration:{tm["enter"]:.3f}, ease:"back.out(2)"}}, 0.02);\n'
    if p["mode"] == "clock":
        R = 110
        ticks = "".join(f'<line x1="0" y1="{-R + 16}" x2="0" y2="{-R + (34 if a % 90 == 0 else 26)}" stroke="{c["ink"]}" stroke-width="{7 if a % 90 == 0 else 4}" '
                        f'stroke-linecap="round" transform="rotate({a})"/>' for a in range(0, 360, 30))
        hs, he = p["start"] % 12, p["end"] % 12 if p["end"] % 12 or p["end"] == p["start"] else 12
        span = (p["end"] - p["start"]) if p["end"] >= p["start"] else (p["end"] + 24 - p["start"])
        art = (f'<svg id="{P("k")}" width="250" height="250" viewBox="-125 -125 250 250" style="flex:none">'
               f'<circle r="{R}" fill="{c["bg"]}" stroke="{c["onCard"]}" stroke-width="10"/>{ticks}'
               f'<path id="{P("arc")}" d="" fill="{U.rgba(c["brand"], 0.22)}"/>'
               f'<line id="{P("hh")}" x1="0" y1="0" x2="0" y2="-56" stroke="{c["ink"]}" stroke-width="12" stroke-linecap="round" transform="rotate({hs * 30:.1f})"/>'
               f'<line id="{P("mh")}" x1="0" y1="0" x2="0" y2="-84" stroke="{c["onCard"]}" stroke-width="7" stroke-linecap="round" transform="rotate({(p["start"] % 1) * 360:.1f})"/>'
               f'<circle r="10" fill="{c["onCard"]}"/></svg>')
        js += f'tl.fromTo("#{P("hh")}", {{rotation:{hs * 30:.1f}}}, {{rotation:{hs * 30 + span * 30:.1f}, svgOrigin:"0 0", duration:{sweep:.3f}, ease:"power1.inOut"}}, 0.2);\n'
        js += f'tl.fromTo("#{P("mh")}", {{rotation:{(p["start"] % 1) * 360:.1f}}}, {{rotation:{(p["start"] % 1) * 360 + span * 360:.1f}, svgOrigin:"0 0", duration:{sweep:.3f}, ease:"power1.inOut"}}, 0.2);\n'
        # the swept sector grows with the hour hand (a timeline tween, so seeking is exact)
        v = P("av")
        js += (f'var {v} = {{a:0}}; tl.fromTo({v}, {{a:0}}, {{a:{min(359.9, span * 30):.1f}, duration:{sweep:.3f}, ease:"power1.inOut", onUpdate:function(){{ '
               f'var s = {hs * 30:.1f} * Math.PI / 180, e = s + {v}.a * Math.PI / 180, r = {R - 6}; '
               f'var d = "M0,0 L" + (r * Math.sin(s)).toFixed(1) + "," + (-r * Math.cos(s)).toFixed(1) + " A" + r + "," + r + " 0 " + ({v}.a > 180 ? 1 : 0) + " 1 " '
               f'+ (r * Math.sin(e)).toFixed(1) + "," + (-r * Math.cos(e)).toFixed(1) + " Z"; document.getElementById("{P("arc")}").setAttribute("d", {v}.a > 0.1 ? d : ""); }}}}, 0.2);\n')
    else:
        d0, d1 = int(p["start"]) or 1, int(p["end"]) or 1
        art = (f'<div id="{P("k")}" style="width:230px;height:250px;flex:none;border-radius:{tok["radius"]["chip"]}px;overflow:hidden;background:{c["bg"]};'
               f'border:{tok["border"]}px solid {c["line"]};display:flex;flex-direction:column">'
               f'<div style="height:70px;background:{c["brand"]};display:flex;align-items:center;justify-content:center">'
               f'<span id="{P("mo")}" data-safe>{U.esc(p["month"] or "Day")}</span></div>'
               f'<div style="flex:1;display:flex;align-items:center;justify-content:center"><span id="{P("dd")}" data-safe>{d0}</span></div></div>')
        js += U.count_js(ctx, "dd", d0, d1, 0, "", "", 0.2, sweep, "power1.inOut")
        js += f'tl.fromTo("#{P("dd")}", {{rotationX:0}}, {{rotationX:360, duration:{sweep:.3f}, ease:"power1.inOut"}}, 0.2);\n'
    css = st["css"] + U.card_css(tok, f"#{P('c')}", pad="0 44px") + (
        f"#{P('c')}{{position:absolute;inset:0;display:flex;align-items:center;gap:44px}}"
        f"#{P('mo')}{{{U.font(tok, 'label', 30, 800, 'letter-spacing:0.12em;text-transform:uppercase;white-space:nowrap;color:' + c['brandInk'])}}}"
        f"#{P('dd')}{{display:inline-block;{U.font(tok, 'number', 120, extra='line-height:1;font-variant-numeric:tabular-nums;color:' + c['ink'])}}}"
        f"#{P('l')}{{{U.font(tok, 'title', lsize, extra='line-height:1.1;white-space:pre;color:' + c['ink'])}}}")
    body = (st["open"] + f'<div id="{P("c")}">{art}' + (f'<span id="{P("l")}" data-safe>{U.esc(lab)}</span>' if p["label"] else "")
            + "</div>" + st["close"])
    if p["label"]:
        js += f'tl.fromTo("#{P("l")}", {{opacity:0, x:-20}}, {{opacity:1, x:0, duration:0.3}}, 0.3);\n'
    js += U.stage_out(ctx, st, tm)
    return {"css": css, "body": body, "js": js}
