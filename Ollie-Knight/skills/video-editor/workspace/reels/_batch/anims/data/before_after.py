"""Before / after comparison: a muted BEFORE panel lands and gets crossed out, an arrow slides across, the AFTER panel pops in brand."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
import _dataui as U  # noqa: E402

META = {
    "id": "before_after",
    "category": "data",
    "name": "Before and after",
    "params": {
        "before": {"type": "str", "required": True, "max": 16, "doc": "the old way, short (4 hours, Manual notes)"},
        "after": {"type": "str", "required": True, "max": 16, "doc": "the new way, short (2 minutes, Done for you)"},
        "before_label": {"type": "str", "default": "Before", "max": 12},
        "after_label": {"type": "str", "default": "After", "max": 12},
        "caption": {"type": "str", "default": "", "max": 30, "doc": "optional line under both panels"},
        "dim": {"type": "bool", "default": True},
    },
    "regions": ["card", "upper", "full"],
    "dur": [2.0, 5.5],
    "when_to_use": "He contrasts the old way and the new way, or a number before and after (it took 4 hours, now 2 minutes; "
                   "from 3 leads to 30). Before lands first and is crossed out, then after pops. Card, or upper in a face scene.",
    "source": "original",
    "licence": "Original (Ainable)",
    "sfx": None,
    "credit": "Built for Ainable, GSAP timeline, original arrow and cross icons",
    "text": True,
    "example": {"before": "4 hours", "after": "2 minutes", "caption": "to write up one sales call"},
}


def render(ctx):
    p, tok, P = ctx.params, ctx.tok, ctx.P
    c = U.pal(tok)
    W, H = 940, 330 if p["caption"] else 270
    st = U.stage(ctx, W, H, dim=p["dim"])
    pw = 380
    vsize = min(U.fit_size(x, pw - 50, 90, 76, font="number", stretch=U.stretch_of(tok, "number")) for x in (p["before"], p["after"]))
    csize = U.fit_size(p["caption"] or "x", W - 60, 50, 40, font="sans", min_size=24)
    panel = (f"position:absolute;top:0;width:{pw}px;height:230px;border-radius:{tok['radius']['chip']}px;display:flex;flex-direction:column;"
             f"justify-content:center;align-items:center;gap:10px;box-shadow:0 24px 60px rgba(0,0,0,0.5)")
    css = st["css"] + (
        f"#{P('b')}{{{panel};left:0;background:{c['bg']};border:{tok['border']}px solid {c['line']}}}"
        f"#{P('a')}{{{panel};right:0;background:{c['brand']};border:{tok['border']}px solid {c['brand']};"
        f"box-shadow:0 0 {tok['glow']['size']}px {U.rgba(c['glow'], min(1, tok['glow']['strength']))}, 0 24px 60px rgba(0,0,0,0.5)}}"
        f".{P('k')}{{{U.font(tok, 'label', 28, 800, 'letter-spacing:0.12em;text-transform:uppercase;white-space:nowrap')}}}"
        f".{P('v')}{{{U.font(tok, 'number', vsize, extra='white-space:nowrap;line-height:1;letter-spacing:-0.02em')}}}"
        f"#{P('bv')}{{color:{c['muted']}}}#{P('bk')}{{color:{c['muted']}}}#{P('av')},#{P('ak')}{{color:{c['brandInk']}}}"
        f"#{P('x')}{{position:absolute;left:40px;right:40px;top:62%;height:8px;border-radius:4px;background:{c['onCard']};transform-origin:0 50%;transform:rotate(-6deg)}}"
        f"#{P('ar')}{{position:absolute;left:{pw + 10}px;width:{W - 2 * pw - 20}px;top:{115 - 50}px;display:flex;justify-content:center}}"
        f"#{P('cp')}{{position:absolute;left:0;right:0;top:260px;text-align:center;{U.font(tok, 'sans', csize, 600, 'white-space:nowrap;color:' + c['darkInk'] + ';text-shadow:0 2px 12px rgba(0,0,0,0.7)')}}}")
    body = (st["open"]
            + f'<div id="{P("b")}"><span id="{P("bk")}" class="{P("k")}" data-safe>{U.esc(p["before_label"])}</span>'
              f'<span id="{P("bv")}" class="{P("v")}" data-safe>{U.esc(p["before"])}</span><div id="{P("x")}"></div></div>'
            + f'<div id="{P("ar")}">{U.icon("arrow", 100, c["hot"])}</div>'
            + f'<div id="{P("a")}"><span id="{P("ak")}" class="{P("k")}" data-safe>{U.esc(p["after_label"])}</span>'
              f'<span id="{P("av")}" class="{P("v")}" data-safe>{U.esc(p["after"])}</span></div>'
            + (f'<span id="{P("cp")}" data-safe>{U.esc(p["caption"])}</span>' if p["caption"] else "") + st["close"])
    tm = U.timing(ctx.dur, enter=0.3, exit=0.25)
    s = max(0.6, min(1.0, (tm["out"] - 0.3) / 2.2))   # beat length: before, strike, arrow, after inside the hold
    js = U.stage_in(ctx, st, 0, 0.2)
    js += f'tl.fromTo("#{P("b")}", {{x:-60, opacity:0}}, {{x:0, opacity:1, duration:0.35, ease:"power3.out"}}, 0.02);\n'
    js += f'tl.fromTo("#{P("x")}", {{scaleX:0}}, {{scaleX:1, duration:0.25, ease:"power2.in"}}, {0.1 + s * 0.55:.3f});\n'
    js += f'tl.to("#{P("b")}", {{opacity:0.7, scale:0.96, duration:0.25}}, {0.1 + s * 0.8:.3f});\n'
    js += f'tl.fromTo("#{P("ar")}", {{x:-40, opacity:0}}, {{x:0, opacity:1, duration:0.3, ease:"power2.out"}}, {0.1 + s * 0.8:.3f});\n'
    js += f'tl.fromTo("#{P("a")}", {{scale:0.6, opacity:0}}, {{scale:1, opacity:1, duration:0.4, ease:"back.out(2.2)"}}, {0.1 + s * 1.05:.3f});\n'
    if p["caption"]:
        js += f'tl.fromTo("#{P("cp")}", {{opacity:0, y:10}}, {{opacity:1, y:0, duration:0.25}}, {0.1 + s * 1.3:.3f});\n'
    js += U.stage_out(ctx, st, tm)
    return {"css": css, "body": body, "js": js}
