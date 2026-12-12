"""App card: a tool's name becomes its card. A letter tile (no logo) flips in, the name lands in brand type, a tagline and a tag follow."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
import _dataui as U  # noqa: E402

META = {
    "id": "app_card",
    "category": "data",
    "name": "App card",
    "params": {
        "name": {"type": "str", "required": True, "max": 18, "doc": "the tool's name exactly as he says it (Notion, Fathom, Zapier)"},
        "tagline": {"type": "str", "default": "", "max": 30, "doc": "what it does in a few words (call recorder)"},
        "tag": {"type": "str", "default": "", "max": 10, "doc": "small pill such as Free, AI, Step 1"},
        "mono": {"type": "str", "default": "", "max": 2, "doc": "letters on the tile; default the name's first letter"},
        "dim": {"type": "bool", "default": True},
    },
    "regions": ["upper", "card", "full"],
    "dur": [1.4, 5.0],
    "when_to_use": "He names a tool or an app (Fathom, Notion, ChatGPT, Zapier, GoHighLevel). The name becomes a card in our "
                   "brand type with a letter tile; never a real logo (house rule). Upper above his head, or over the demo card.",
    "source": "original",
    "licence": "Original (Ainable)",
    "sfx": "pop",
    "credit": "Built for Ainable, GSAP timeline. No third-party logos or trademarks: the tool appears as its name in brand fonts "
              "(Ollie, brief Later answers, 2026-11-18)",
    "text": True,
    "example": {"name": "Fathom", "tagline": "records every call", "tag": "Step 1"},
}


def render(ctx):
    p, tok, P = ctx.params, ctx.tok, ctx.P
    c = U.pal(tok)
    mono = (p["mono"] or (U.clean(p["name"]) or "A")[0]).upper()
    W, H = 900, 250
    st = U.stage(ctx, W, H, dim=p["dim"])
    nsize = U.fit_size(p["name"], W - 330 - (len(p["tag"]) * 22 + 60 if p["tag"] else 0), 110, 96, font="title", stretch=U.stretch_of(tok, "title"))
    tsize = U.fit_size(p["tagline"] or "x", W - 330, 50, 40, font="sans", min_size=24)
    css = st["css"] + U.card_css(tok, f"#{P('c')}", pad="0 44px") + (
        f"#{P('c')}{{position:absolute;inset:0;display:flex;align-items:center;gap:40px;perspective:900px}}"
        f"#{P('ti')}{{width:170px;height:170px;flex:none;border-radius:{tok['radius']['chip']}px;background:{c['brand']};display:flex;align-items:center;justify-content:center;"
        f"box-shadow:inset 0 -10px 0 rgba(0,0,0,0.18)}}"
        f"#{P('m')}{{{U.font(tok, 'number', 104 if len(mono) == 1 else 76, extra='line-height:1;letter-spacing:-0.03em;color:' + c['brandInk'])}}}"
        f"#{P('x')}{{display:flex;flex-direction:column;gap:10px;min-width:0}}"
        f"#{P('r')}{{display:flex;align-items:center;gap:20px}}"
        f"#{P('n')}{{{U.font(tok, 'title', nsize, extra='line-height:1;letter-spacing:-0.02em;white-space:nowrap;color:' + c['ink'])}}}"
        f"#{P('g')}{{{U.font(tok, 'label', 26, 800, 'letter-spacing:0.1em;text-transform:uppercase;white-space:nowrap;padding:8px 16px;border-radius:999px;color:' + c['brandInk'] + ';background:' + c['brand'])}}}"
        f"#{P('t')}{{{U.font(tok, 'sans', tsize, 600, 'white-space:nowrap;color:' + c['muted'])}}}")
    body = (st["open"] + f'<div id="{P("c")}"><div id="{P("ti")}"><span id="{P("m")}" data-safe>{U.esc(mono)}</span></div><div id="{P("x")}">'
            f'<div id="{P("r")}"><span id="{P("n")}" data-safe>{U.esc(p["name"])}</span>'
            + (f'<span id="{P("g")}" data-safe>{U.esc(p["tag"])}</span>' if p["tag"] else "") + "</div>"
            + (f'<span id="{P("t")}" data-safe>{U.esc(p["tagline"])}</span>' if p["tagline"] else "") + "</div></div>" + st["close"])
    tm = U.timing(ctx.dur, enter=0.35, exit=0.25)
    js = U.stage_in(ctx, st, 0, 0.15)
    js += f'tl.fromTo("#{P("c")}", {{scale:0.8}}, {{scale:1, duration:{tm["enter"]:.3f}, ease:"back.out(2.2)"}}, 0);\n'
    js += f'tl.fromTo("#{P("ti")}", {{rotationY:-100, opacity:0}}, {{rotationY:0, opacity:1, duration:0.45, ease:"back.out(1.6)"}}, 0.06);\n'
    js += f'tl.fromTo("#{P("n")}", {{opacity:0, x:-24}}, {{opacity:1, x:0, duration:0.3, ease:"power3.out"}}, 0.16);\n'
    if p["tag"]:
        js += f'tl.fromTo("#{P("g")}", {{scale:0, opacity:0}}, {{scale:1, opacity:1, duration:0.3, ease:"back.out(3)"}}, 0.4);\n'
    if p["tagline"]:
        js += f'tl.fromTo("#{P("t")}", {{opacity:0, y:10}}, {{opacity:1, y:0, duration:0.25}}, 0.32);\n'
    js += U.stage_out(ctx, st, tm)
    return {"css": css, "body": body, "js": js}
