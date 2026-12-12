"""Browser window mockup: a window with a URL bar drops in, the query types into the search box with a blinking caret, results slide in."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
import _dataui as U  # noqa: E402

META = {
    "id": "browser_search",
    "category": "data",
    "name": "Browser search mockup",
    "params": {
        "query": {"type": "str", "required": True, "max": 36, "doc": "what gets typed (the search or prompt he says)"},
        "url": {"type": "str", "default": "search", "max": 28, "doc": "text in the URL bar, a bare domain only (no http)"},
        "results": {"type": "list", "default": [], "max": 3, "doc": "up to 3 result titles (28 characters each); empty draws plain lines"},
        "dim": {"type": "bool", "default": True},
    },
    "regions": ["card", "full"],
    "dur": [2.2, 6.0],
    "when_to_use": "He says he searched, googled or typed something (you type in what you want, I asked it for ...). The query "
                   "types in as he says it, then results appear. Over the demo card. Generic browser, no brand marks.",
    "source": "original",
    "licence": "Original (Ainable)",
    "sfx": "typewriter-tick",
    "sfx_at": 0.45,
    "credit": "Built for Ainable, GSAP timeline, original search and lock icons; no third-party browser chrome or logos",
    "text": True,
    "example": {"query": "how to automate call notes", "url": "search.com", "results": ["Turn calls into tasks", "Notes written for you", "Never miss a follow up"]},
}


def render(ctx):
    p, tok, P = ctx.params, ctx.tok, ctx.P
    c = U.pal(tok)
    res = [U.clean(x)[:28] for x in p["results"] if U.clean(x)][:3]
    W, H = 860, 700
    st = U.stage(ctx, W, H, dim=p["dim"])
    bar_bg = c["sub"]
    bar_ink = c["subInk"]
    qsize = U.fit_size(p["query"] + "_", W - 230, 60, 44, font="sans", min_size=24)
    usize = U.fit_size(p["url"], W - 330, 40, 30, font="sans", min_size=20)
    rsize = U.fit_size(max(res, key=len) if res else "x", W - 160, 50, 38, font="title", stretch=U.stretch_of(tok, "title"), min_size=22)
    css = st["css"] + U.card_css(tok, f"#{P('c')}", radius=tok["radius"]["card"]) + (
        f"#{P('c')}{{position:absolute;inset:0;overflow:hidden}}"
        f"#{P('tb')}{{position:absolute;left:0;right:0;top:0;height:96px;background:{bar_bg};display:flex;align-items:center;gap:14px;padding:0 30px}}"
        f".{P('dot')}{{width:20px;height:20px;border-radius:50%;flex:none;background:{U.rgba(bar_ink, 0.3)}}}"
        f"#{P('ub')}{{margin-left:20px;flex:1;height:56px;border-radius:28px;background:{c['bg']};display:flex;align-items:center;gap:12px;padding:0 24px}}"
        f"#{P('u')}{{{U.font(tok, 'sans', usize, 600, 'white-space:nowrap;color:' + c['muted'])}}}"
        f"#{P('sb')}{{position:absolute;left:60px;right:60px;top:170px;height:110px;border-radius:55px;border:4px solid {c['onCard']};"
        f"display:flex;align-items:center;gap:22px;padding:0 34px;box-shadow:0 10px 30px rgba(0,0,0,0.18)}}"
        f"#{P('q')}{{{U.font(tok, 'sans', qsize, 600, 'white-space:pre;color:' + c['ink'])}}}"
        f"#{P('ca')}{{width:4px;height:{qsize + 6}px;background:{c['onCard']};flex:none;margin-left:-18px}}"
        f".{P('rs')}{{position:absolute;left:60px;right:60px;height:100px;display:flex;flex-direction:column;justify-content:center;gap:12px}}"
        f".{P('rt')}{{{U.font(tok, 'title', rsize, extra='white-space:nowrap;color:' + c['onCard'])}}}"
        f".{P('ln')}{{height:16px;border-radius:8px;background:{U.rgba(c['muted'], 0.35) if c['muted'].startswith('#') else c['line']}}}")
    rows = ""
    for i in range(3):
        y = 330 + i * 118
        title = (f'<span id="{P("rt" + str(i))}" class="{P("rt")}" data-safe>{U.esc(res[i])}</span>' if i < len(res)
                 else f'<div class="{P("ln")}" style="width:55%;height:24px;opacity:0.9"></div>')
        rows += (f'<div id="{P("r" + str(i))}" class="{P("rs")}" style="top:{y}px">{title}'
                 f'<div class="{P("ln")}" style="width:{88 - i * 9}%"></div></div>')
    body = (st["open"] + f'<div id="{P("c")}"><div id="{P("tb")}"><span class="{P("dot")}"></span><span class="{P("dot")}"></span><span class="{P("dot")}"></span>'
            f'<div id="{P("ub")}">{U.icon("lock", 28, c["muted"])}<span id="{P("u")}" data-safe>{U.esc(p["url"])}</span></div></div>'
            f'<div id="{P("sb")}">{U.icon("search", 50, c["onCard"])}<span id="{P("q")}" data-safe></span><span id="{P("ca")}"></span></div>'
            + rows + "</div>" + st["close"])
    tm = U.timing(ctx.dur, enter=0.3, exit=0.25)
    tstart = 0.45
    tdur = max(0.5, min(1.6, len(p["query"]) * 0.045, tm["out"] - tstart - 0.7))
    js = U.stage_in(ctx, st, 0, 0.2)
    js += f'tl.fromTo("#{P("c")}", {{y:50, scale:0.94}}, {{y:0, scale:1, duration:0.4, ease:"power3.out"}}, 0);\n'
    js += f'tl.fromTo("#{P("ca")}", {{opacity:1}}, {{opacity:0, duration:0.25, repeat:{int((tm["out"]) / 0.5)}, yoyo:true, ease:"steps(1)"}}, 0.2);\n'
    js += U.typed_js(ctx, "q", p["query"], tstart, tdur)
    js += f'tl.fromTo("#{P("sb")}", {{scale:1}}, {{scale:0.97, duration:0.08, yoyo:true, repeat:1}}, {tstart + tdur + 0.05:.3f});\n'
    for i in range(3):
        js += f'tl.fromTo("#{P("r" + str(i))}", {{opacity:0, y:24}}, {{opacity:1, y:0, duration:0.3, ease:"power2.out"}}, {tstart + tdur + 0.2 + i * 0.12:.3f});\n'
    js += U.stage_out(ctx, st, tm)
    return {"css": css, "body": body, "js": js}
