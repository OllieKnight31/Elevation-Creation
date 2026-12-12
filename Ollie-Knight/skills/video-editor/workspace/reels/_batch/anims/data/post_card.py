"""Tweet / post card: a social post card lands (avatar letter, name, handle, text), then the like heart fills and the counts tick up."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
import _dataui as U  # noqa: E402

META = {
    "id": "post_card",
    "category": "data",
    "name": "Post card",
    "params": {
        "text": {"type": "str", "required": True, "max": 90, "doc": "the post's words (what he quotes)"},
        "name": {"type": "str", "default": "Ollie Knight", "max": 20},
        "handle": {"type": "str", "default": "ainable", "max": 18, "doc": "without the @"},
        "likes": {"type": "int", "default": 0, "min": 0, "max": 9999999, "doc": "like count it ticks up to (0 hides the counts)"},
        "reposts": {"type": "int", "default": 0, "min": 0, "max": 9999999},
        "replies": {"type": "int", "default": 0, "min": 0, "max": 9999999},
        "dim": {"type": "bool", "default": True},
    },
    "regions": ["card", "full"],
    "dur": [2.0, 6.0],
    "when_to_use": "He quotes a post, a tweet, a comment or a review, or says something went viral (a post got 2,000 likes). "
                   "Generic card with no platform logo. Over the demo card.",
    "source": "original",
    "licence": "Original (Ainable)",
    "sfx": "pop",
    "credit": "Built for Ainable, GSAP timeline, original heart, repeat and reply icons; no platform marks",
    "text": True,
    "example": {"text": "Every sales call now writes its own notes and tasks. Nothing slips any more.", "likes": 2400, "reposts": 310, "replies": 86},
}


def _wrap(s, per):
    out, cur = [], ""
    for w in s.split():
        if cur and len(cur) + 1 + len(w) > per:
            out.append(cur)
            cur = w
        else:
            cur = (cur + " " + w).strip()
    return out + ([cur] if cur else [])


def render(ctx):
    p, tok, P = ctx.params, ctx.tok, ctx.P
    c = U.pal(tok)
    W = 880
    fs = 46
    lines = _wrap(U.clean(p["text"]), int((W - 100) / (fs * 0.57)))
    if len(lines) > 4:
        fs = 38
        lines = _wrap(U.clean(p["text"]), int((W - 100) / (fs * 0.57)))
    lh = int(fs * 1.3)
    stats = p["likes"] or p["reposts"] or p["replies"]
    H = 170 + len(lines) * lh + (110 if stats else 40)
    st = U.stage(ctx, W, H, dim=p["dim"])
    css = st["css"] + U.card_css(tok, f"#{P('c')}", radius=tok["radius"]["card"]) + (
        f"#{P('c')}{{position:absolute;inset:0}}"
        f"#{P('av')}{{position:absolute;left:44px;top:40px;width:96px;height:96px;border-radius:50%;background:{c['brand']};display:flex;align-items:center;"
        f"justify-content:center;{U.font(tok, 'number', 50, extra='line-height:1;color:' + c['brandInk'])}}}"
        f"#{P('nm')}{{position:absolute;left:164px;top:44px;{U.font(tok, 'title', 42, extra='white-space:nowrap;color:' + c['ink'])}}}"
        f"#{P('hd')}{{position:absolute;left:164px;top:98px;{U.font(tok, 'sans', 32, 500, 'white-space:nowrap;color:' + c['muted'])}}}"
        f"#{P('tx')}{{position:absolute;left:44px;right:44px;top:166px;{U.font(tok, 'sans', fs, 600, 'white-space:pre;line-height:' + str(lh) + 'px;color:' + c['ink'])}}}"
        f"#{P('st')}{{position:absolute;left:44px;right:44px;bottom:34px;display:flex;gap:56px;align-items:center}}"
        f".{P('sg')}{{display:flex;align-items:center;gap:14px}}"
        f".{P('n')}{{{U.font(tok, 'number', 36, extra='white-space:nowrap;line-height:1;font-variant-numeric:tabular-nums;color:' + c['muted'])}}}"
        f"#{P('hf')}{{position:absolute;inset:0}}")
    heart_fill = U.icon("heart", 44, c["onCard"], "position:absolute;left:0;top:0").replace('fill="none"', f'fill="{c["onCard"]}"')
    st_html = ""
    if stats:
        for key, ic in (("replies", "reply"), ("reposts", "repeat"), ("likes", "heart")):
            ico = U.icon(ic, 44, c["muted"])
            if key == "likes":
                ico = f'<span style="position:relative;width:44px;height:44px;flex:none">{U.icon("heart", 44, c["muted"])}<span id="{P("hf")}">{heart_fill}</span></span>'
            st_html += f'<div class="{P("sg")}">{ico}<span id="{P("n" + {"replies": "c", "reposts": "s", "likes": "l"}[key])}" class="{P("n")}" data-safe>0</span></div>'
        st_html = f'<div id="{P("st")}">{st_html}</div>'
    body = (st["open"] + f'<div id="{P("c")}"><span id="{P("av")}" data-safe>{U.esc((U.clean(p["name"]) or "A")[0].upper())}</span>'
            f'<span id="{P("nm")}" data-safe>{U.esc(p["name"])}</span><span id="{P("hd")}" data-safe>@{U.esc(p["handle"])}</span>'
            f'<span id="{P("tx")}" data-safe>{U.esc(chr(10).join(lines))}</span>{st_html}</div>' + st["close"])
    tm = U.timing(ctx.dur, enter=0.35, exit=0.25)
    js = U.stage_in(ctx, st, 0, 0.2)
    js += f'tl.fromTo("#{P("c")}", {{y:60, rotation:-2, scale:0.92}}, {{y:0, rotation:0, scale:1, duration:{tm["enter"] + 0.1:.3f}, ease:"back.out(1.6)"}}, 0);\n'
    js += f'tl.fromTo("#{P("tx")}", {{opacity:0, y:12}}, {{opacity:1, y:0, duration:0.3}}, 0.2);\n'
    if stats:
        a = min(0.8, max(0.45, tm["out"] * 0.3))
        cnt = max(0.4, min(1.2, tm["out"] - a - 0.3))
        js += f'tl.fromTo("#{P("hf")}", {{scale:0, opacity:0}}, {{scale:1, opacity:1, duration:0.35, ease:"back.out(4)"}}, {a + cnt * 0.5:.3f});\n'
        for key in ("replies", "reposts", "likes"):
            js += U.count_js(ctx, "n" + {"replies": "c", "reposts": "s", "likes": "l"}[key], 0, p[key], 0, "", "", a, cnt)
    js += U.stage_out(ctx, st, tm)
    return {"css": css, "body": body, "js": js}
