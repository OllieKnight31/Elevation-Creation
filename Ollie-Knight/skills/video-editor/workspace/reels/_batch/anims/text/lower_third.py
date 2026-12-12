"""Kinetic text: a lower third. A brand accent bar grows, the name slides out from behind it on a dark plate, the role
fades in under it in the label face, then it all retracts into the bar."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import _kt as K  # noqa: E402
from _base import box_css, color, esc, rgba, timing  # noqa: E402

META = {
    "id": "lower_third",
    "category": "text",
    "name": "Lower third (name and role)",
    "params": {
        "name": {"type": "str", "required": True, "max": 24, "doc": "the person's name (or a client, a guest)"},
        "role": {"type": "str", "default": "", "max": 34, "doc": "their role or a one line credential"},
        "accent": {"type": "color", "default": "brand", "doc": "colour token of the bar"},
        "ink": {"type": "color", "default": "darkInk", "doc": "colour token of the name"},
        "role_ink": {"type": "color", "default": "keyOnDark", "doc": "colour token of the role line"},
        "align": {"type": "enum", "values": ["left", "center"], "default": "left", "doc": "left aligned (classic) or centred"},
    },
    "regions": ["lower", "upper", "card", "full"],
    "dur": [2.0, 6.0],
    "when_to_use": "He introduces himself, a client, a guest or a team member ('I'm Ollie', 'this is Sarah, she runs...'), or a "
                   "credential line on the first seconds of a reel. Lower band when the scene has one, else upper band. Hold it 2 to 4 s.",
    "source": "original",
    "licence": "Original (Ainable)",
    "sfx": None,
    "credit": "Built for Ainable, GSAP timeline",
    "text": True,
    "example": {"name": "Ollie Knight", "role": "Founder, Ainable"},
}


def render(ctx):
    p, tok, P = ctx.params, ctx.tok, ctx.P
    box = K.text_box(ctx)
    x0, y0, x1, y1 = box
    w, h = x1 - x0, y1 - y0
    fcss, em, st = K.face(tok, "title")
    lcss, lem, lst = K.face(tok, "label")
    has_role = bool(p["role"].strip())
    pad_v, pad_h = max(10, int(h * 0.07)), 34
    inner_h = h - 2 * pad_v - 12
    inline = has_role and h < 200      # a thin band (the demo lower band): name and role side by side so the role stays readable
    if inline:
        unit = K.EM.get(em, 0.6) * st * len(p["name"]) + 0.5 * K.EM.get(lem, 0.6) * lst * len(p["role"]) + 0.7
        nsize = int(max(30, min(86, inner_h / 1.12, (w - 2 * pad_h - 60) * 0.9 / unit)))
        rsize = max(20, int(nsize * 0.5))
    else:
        rsize = K.layout(p["role"], w - 2 * pad_h - 40, inner_h * 0.34, 38, lem, lst, max_lines=1, line_h=1.2, min_size=22)[1] if has_role else 0
        nsize = K.layout(p["name"], w - 2 * pad_h - 40, inner_h - rsize * 1.35, 86, em, st, max_lines=1, line_h=1.08)[1]
    acc, ink, rink = color(tok, p["accent"]), color(tok, p["ink"]), color(tok, p["role_ink"])
    just = "flex-start" if p["align"] == "left" else "center"
    bar_w = max(10, int(nsize * 0.14))
    css = (f"#{P('w')}{{position:absolute;{box_css(box)};display:flex;align-items:center;justify-content:{just}}}"
           f"#{P('g')}{{position:relative;display:flex;align-items:stretch;max-width:{w}px}}"
           f"#{P('a')}{{width:{bar_w}px;background:{acc};border-radius:{tok['radius']['label'] // 2}px;transform:scaleY(0);"
           f"box-shadow:0 0 22px {rgba(acc, 0.6) if acc.startswith('#') else acc}}}"
           f"#{P('m')}{{overflow:hidden}}"
           f"#{P('p')}{{background:rgba(8,8,10,0.62);padding:{pad_v}px {pad_h}px {pad_v + 2}px;border-radius:0 {tok['radius']['box']}px {tok['radius']['box']}px 0;"
           f"text-align:{p['align']};clip-path:inset(0 100% 0 0);" + ("display:flex;align-items:baseline;gap:" + str(int(nsize * 0.35)) + "px" if inline else "") + "}"
           f"#{P('n')}{{display:block;{fcss}font-size:{nsize}px;line-height:1.08;color:{ink};white-space:nowrap}}"
           f"#{P('r')}{{display:block;{lcss}font-size:{rsize}px;line-height:1.2;color:{rink};white-space:nowrap;margin-top:{0 if inline else max(4, rsize // 4)}px;opacity:0}}")
    body = (f'<div id="{P("w")}"><div id="{P("g")}"><span id="{P("a")}" data-anim-box></span><div id="{P("m")}"><div id="{P("p")}" data-anim-box>'
            f'<span id="{P("n")}" data-safe>{esc(p["name"])}</span>'
            + (f'<span id="{P("r")}" data-safe>{esc(p["role"])}</span>' if has_role else "") + "</div></div></div></div>")
    tm = timing(ctx.dur, enter=0.55, exit=0.4)
    js = (f'tl.fromTo("#{P("a")}", {{scaleY:0}}, {{scaleY:1, duration:0.2, ease:"power3.out"}}, 0.02);\n'
          f'tl.fromTo("#{P("p")}", {{clipPath:"inset(0 100% 0 0)"}}, {{clipPath:"inset(0 0% 0 0)", duration:0.38, ease:"expo.out"}}, 0.16);\n'
          f'tl.fromTo("#{P("n")}", {{x:-24, opacity:0}}, {{x:0, opacity:1, duration:0.4, ease:"expo.out"}}, 0.18);\n')
    if has_role:
        js += f'tl.fromTo("#{P("r")}", {{opacity:0, y:8}}, {{opacity:1, y:0, duration:0.25, ease:"power2.out"}}, 0.42);\n'
    js += (f'tl.to("#{P("p")}", {{clipPath:"inset(0 100% 0 0)", duration:0.28, ease:"power3.in"}}, {tm["out"]:.3f});\n'
           f'tl.to("#{P("a")}", {{scaleY:0, opacity:0, duration:0.14, ease:"power2.in"}}, {tm["out"] + 0.24:.3f});\n'
           f'tl.set("#{P("w")}", {{opacity:0}}, {ctx.dur - 0.01:.3f});\n')
    return {"css": css, "body": body, "js": js}
