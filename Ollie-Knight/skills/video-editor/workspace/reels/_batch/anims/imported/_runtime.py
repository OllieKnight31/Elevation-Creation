"""Shared render code for templates made by anims/import.py (see anims/CONTRACT.md and anims/imported/README.md).

A generated template is a thin file: META plus render(ctx) that calls one of the pack renderers here with the asset folder it
came with (assets/imported/<slug>/). Everything here follows the contract: ids start with ctx.oid, colours and fonts come from
ctx.tok, nothing loads from the network, and every motion is on the GSAP timeline `tl` (inner tweens are paused and driven from
tl, so a seeked frame is always the same).

Pack kinds:
  lottie        Lottie JSON icons, recoloured to one brand token, played once by lottie-web (vendored, inline)
  svg           static SVG icons (or SVG taken out of React icon components), recoloured, drawn on and popped
  css_effect    CSS @keyframes effects (shake, wobble ...) applied to a word or two of brand text
  css_component CSS components with markup (loaders and the like), classes prefixed, keyframes replayed by GSAP
"""
import json
import re
import sys
from pathlib import Path

_HERE = Path(__file__).resolve()
_ANIMS = next(p for p in _HERE.parents if p.name == "anims")
if str(_ANIMS) not in sys.path:
    sys.path.insert(0, str(_ANIMS))
from _base import AnimError, box_css, color, esc, fit_size, rgba, stretch_of, timing  # noqa: E402

BATCH = _ANIMS.parent
ASSETS = BATCH / "assets" / "imported"
LOTTIE_JS = ASSETS / "_runtime" / "lottie_light.min.js"


# ------------------------------------------------------------------ shared helpers
def pack(slug):
    """The manifest of one imported pack (assets/imported/<slug>/manifest.json)."""
    f = ASSETS / slug / "manifest.json"
    try:
        return json.loads(f.read_text())
    except (OSError, ValueError) as e:
        raise AnimError(f"imported pack {slug!r} has no readable manifest ({e})") from e


def item(man, kind, name):
    for it in man.get(kind, []):
        if it["name"] == name:
            return it
    raise AnimError(f"pack {man.get('slug')!r} has no {kind} item {name!r}")


def _hex_rgb01(hx):
    hx = str(hx)
    if hx.startswith("rgba(") or hx.startswith("rgb("):
        v = [float(x) for x in re.findall(r"[\d.]+", hx)[:3]]
        return [round(x / 255, 4) for x in v]
    return [round(int(hx[i:i + 2], 16) / 255, 4) for i in (1, 3, 5)]


def _place(ctx, size, align):
    """(left, top) of a size x size square inside the region box, centred vertically, aligned left / centre / right."""
    x0, y0, x1, y1 = ctx.box
    w, h = x1 - x0, y1 - y0
    left = {"left": x0 + 10, "right": x1 - size - 10}.get(align, x0 + (w - size) / 2)
    return round(left), round(y0 + (h - size) / 2)


def _square(ctx, want, pad=0.9):
    x0, y0, x1, y1 = ctx.box
    return int(max(48, min(want, (x1 - x0) * pad, (y1 - y0) * pad)))


def _chip_css(ctx, sel, on):
    tok = ctx.tok
    if not on:
        return f"{sel}{{background:transparent}}"
    return (f"{sel}{{background:{color(tok, 'chipBg')};border:{tok['border']}px solid {color(tok, 'chipBorder')};border-radius:50%;"
            f"box-shadow:0 0 {round(tok['glow']['size'] * 0.7)}px {rgba(color(tok, 'glow'), min(1, tok['glow']['strength'] * 0.8))}, 0 18px 50px rgba(0,0,0,0.45)}}")


# ------------------------------------------------------------------ Lottie
def recolour_lottie(data, rgb):
    """Every solid fill and stroke colour (static or animated) becomes rgb (0..1 floats), alpha kept. Gradients are left alone."""
    def walk(o):
        if isinstance(o, dict):
            if o.get("ty") in ("fl", "st") and isinstance(o.get("c"), dict):
                c = o["c"]
                if c.get("a") == 1 and isinstance(c.get("k"), list):
                    for kf in c["k"]:
                        for key in ("s", "e"):
                            if isinstance(kf, dict) and isinstance(kf.get(key), list) and len(kf[key]) >= 3:
                                kf[key] = rgb + kf[key][3:4]
                elif isinstance(c.get("k"), list) and len(c["k"]) >= 3 and not isinstance(c["k"][0], dict):
                    c["k"] = rgb + c["k"][3:4]
            for v in o.values():
                walk(v)
        elif isinstance(o, list):
            for v in o:
                walk(v)
    walk(data)
    return data


def shared_player():
    """anims/lottie/_play.py, the one Lottie player the core templates use (loaded once under the same module name as the
    lottie_<key> stubs, so its runtime cache is shared). Its runtime_js() is the vendored lottie-web 5.12.2 light build made gate
    safe (the xml namespace literal split, Math.random swapped for a seeded generator) and guarded by window.lottie."""
    m = sys.modules.get("anims_lottie_play")
    if m is None:
        import importlib.util
        spec = importlib.util.spec_from_file_location("anims_lottie_play", _ANIMS / "lottie" / "_play.py")
        m = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(m)
        sys.modules["anims_lottie_play"] = m
    return m


def lottie_script():
    """OLD (kept for reference, no longer used by render_lottie): the importer's own lottie-web 5.13.0 build as a raw <script>
    in the body. It kept lottie-web's unseeded Math.random and sat outside the js the registry checks."""
    try:
        js = LOTTIE_JS.read_text()
    except OSError as e:
        raise AnimError(f"lottie runtime missing: {LOTTIE_JS} ({e}); rerun anims/import.py on any Lottie source") from e
    return f"<script>if(!window.lottie){{\n{js}\n}}</script>"


def render_lottie(ctx, slug):
    p, tok, P = ctx.params, ctx.tok, ctx.P
    man = pack(slug)
    it = item(man, "lottie", p["icon"])
    data = json.loads((ASSETS / slug / it["file"]).read_text())
    rgb = _hex_rgb01(color(tok, p["color"]))
    data = recolour_lottie(data, rgb)
    PL = shared_player()
    PL.recolour(data, rgb + [1.0], rgb + [1.0], rgb + [1.0])   # also catches gradient fills and strokes
    frames = max(1, float(data.get("op", 1)) - float(data.get("ip", 0)))
    natural = frames / float(data.get("fr", 30) or 30)
    outer = _square(ctx, p["size"] * 1.12)
    size = int(outer / 1.12)
    left, top = _place(ctx, outer, p["align"])
    tm = timing(ctx.dur, enter=0.35, exit=0.25)
    play = round(max(0.3, min(natural / max(0.2, p["speed"]), tm["out"] - tm["hold"])), 3)
    inner = int(size * (0.62 if p["chip"] else 1.0))
    css = (f"#{P('w')}{{position:absolute;left:{left}px;top:{top}px;width:{outer}px;height:{outer}px;opacity:0}}"
           f"#{P('c')}{{position:absolute;left:{(outer - size) / 2:.0f}px;top:{(outer - size) / 2:.0f}px;width:{size}px;height:{size}px;"
           f"display:flex;align-items:center;justify-content:center}}"
           + _chip_css(ctx, f"#{P('c')}", p["chip"]) +
           f"#{P('l')}{{width:{inner}px;height:{inner}px}}#{P('l')} svg{{display:block}}")
    body = f'<div id="{P("w")}" data-anim-box><div id="{P("c")}"><div id="{P("l")}"></div></div></div>'
    js = (PL.runtime_js() +
          f"var D={json.dumps(data, separators=(',', ':')).replace('</', '<' + chr(92) + '/')};\n"
          f"var A=window.lottie.loadAnimation({{container:document.getElementById('{P('l')}'),renderer:'svg',loop:false,autoplay:false,animationData:D,"
          f"rendererSettings:{{preserveAspectRatio:'xMidYMid meet'}}}});\n"
          f"var F=Math.max(0,A.totalFrames-1),o={{f:0}};A.goToAndStop(0,true);\n"
          f"function S(){{A.goToAndStop(Math.min(F,o.f),true);}}\n"
          f"tl.set('#{P('w')}',{{opacity:1}},{tm['in']:.3f});\n"
          f"tl.fromTo('#{P('c')}',{{scale:0.5,opacity:0}},{{scale:1,opacity:1,duration:{tm['enter']},ease:'back.out(1.8)'}},{tm['in']:.3f});\n"
          f"tl.fromTo(o,{{f:0}},{{f:F,duration:{play},ease:'none',onUpdate:S,onComplete:S}},{tm['hold']:.3f});\n"
          f"tl.to('#{P('c')}',{{scale:0.85,opacity:0,duration:{tm['exit']},ease:'power1.in'}},{tm['out']:.3f});\n"
          f"tl.set('#{P('w')}',{{opacity:0}},{ctx.dur - 0.01:.3f});\n")
    return {"css": css, "body": body, "js": js}


# ------------------------------------------------------------------ SVG
DRAWABLE = ("path", "circle", "ellipse", "line", "polyline", "polygon", "rect")


def render_svg(ctx, slug):
    p, tok, P = ctx.params, ctx.tok, ctx.P
    man = pack(slug)
    it = item(man, "svg", p["icon"])
    svg = (ASSETS / slug / it["file"]).read_text()
    vb = re.search(r'viewBox="([^"]+)"', svg)
    vb = vb.group(1) if vb else "0 0 24 24"
    inner = re.sub(r"(?s)^.*?<svg[^>]*>|</svg>\s*$", "", svg.strip())
    stroked = it.get("stroked", True)
    k = [0]

    def tag(m):
        k[0] += 1
        extra = ' pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"' if stroked else ""
        return f'<{m.group(1)} class="{P("e")}"{extra}'
    inner = re.sub(r"<(" + "|".join(DRAWABLE) + r")\b", tag, inner)
    outer = _square(ctx, p["size"] * 1.12)
    size = int(outer / 1.12)
    left, top = _place(ctx, outer, p["align"])
    isz = int(size * (0.58 if p["chip"] else 0.92))
    col = color(tok, p["color"])
    tm = timing(ctx.dur, enter=0.35, exit=0.25)
    draw = round(max(0.25, min(0.9, (tm["out"] - tm["hold"]) * 0.5)), 3)
    sw = p["stroke"]
    paint = (f"fill:none;stroke:{col};stroke-width:{sw};stroke-linecap:round;stroke-linejoin:round" if stroked
             else f"fill:{col};stroke:none")
    css = (f"#{P('w')}{{position:absolute;left:{left}px;top:{top}px;width:{outer}px;height:{outer}px;opacity:0}}"
           f"#{P('c')}{{position:absolute;left:{(outer - size) / 2:.0f}px;top:{(outer - size) / 2:.0f}px;width:{size}px;height:{size}px;"
           f"display:flex;align-items:center;justify-content:center}}" + _chip_css(ctx, f"#{P('c')}", p["chip"]) +
           f"#{P('s')}{{width:{isz}px;height:{isz}px;overflow:visible;color:{col};{paint}}}"
           f"#{P('s')} *{{vector-effect:none}}")
    body = (f'<div id="{P("w")}" data-anim-box><div id="{P("c")}"><svg id="{P("s")}" viewBox="{vb}" '
            f'xmlns="http://www.w3.org/2000/svg">{inner}</svg></div></div>')
    js = (f"tl.set('#{P('w')}',{{opacity:1}},{tm['in']:.3f});\n"
          f"tl.fromTo('#{P('c')}',{{scale:0.5,opacity:0}},{{scale:1,opacity:1,duration:{tm['enter']},ease:'back.out(1.8)'}},{tm['in']:.3f});\n")
    if stroked and k[0]:
        js += (f"tl.fromTo('#{P('s')} .{P('e')}',{{attr:{{'stroke-dashoffset':1}}}},{{attr:{{'stroke-dashoffset':0}},duration:{draw},"
               f"ease:'power2.inOut',stagger:{round(min(0.12, draw / max(1, k[0])), 3)}}},{tm['in'] + tm['enter'] * 0.4:.3f});\n")
    js += (f"tl.to('#{P('s')}',{{rotation:-8,duration:0.12,ease:'sine.out',yoyo:true,repeat:1}},{tm['hold'] + draw:.3f});\n"
           f"tl.to('#{P('c')}',{{scale:0.85,opacity:0,duration:{tm['exit']},ease:'power1.in'}},{tm['out']:.3f});\n"
           f"tl.set('#{P('w')}',{{opacity:0}},{ctx.dur - 0.01:.3f});\n")
    return {"css": css, "body": body, "js": js}


# ------------------------------------------------------------------ CSS keyframes replayed by GSAP
# CSS animations run on the wall clock, which a seeked render cannot use, so the importer turns every @keyframes into GSAP
# percent keyframes (transform and opacity only) and the player below builds one paused tween per animated element and drives
# its totalTime from a proxy tween on tl. Same frame for the same time, every time.
PLAYER = """var KF=__KF__,R=__R__,root=document.getElementById('__ROOT__'),items=[];
[root].concat(Array.prototype.slice.call(root.querySelectorAll('*'))).forEach(function(el){var a={};
R.forEach(function(r){if(el.matches(r.s)){for(var k in r){if(k!=='s'){a[k]=r[k];}}}});
if(a.n&&KF[a.n]){var kf=Object.assign({},KF[a.n]);kf.easeEach=a.e||'power1.inOut';
items.push({t:gsap.to(el,{keyframes:kf,duration:a.d||1,repeat:(a.i===-1)?-1:Math.max(0,(a.i||1)-1),yoyo:!!a.y,ease:'none',paused:true}),dl:a.dl||0});}});
var pr={t:0};function U(){items.forEach(function(it){it.t.totalTime(Math.max(0,pr.t*__SPEED__-it.dl));});}
U();
"""


def _player(root_id, kf, rules, speed=1.0):
    return (PLAYER.replace("__KF__", json.dumps(kf, separators=(",", ":"))).replace("__R__", json.dumps(rules, separators=(",", ":")))
            .replace("__ROOT__", root_id).replace("__SPEED__", f"{float(speed):.3f}"))


def render_css_effect(ctx, slug):
    """A word or two of brand text that moves with a CSS keyframe effect from the source (shake, wobble, pulse ...)."""
    p, tok, P = ctx.params, ctx.tok, ctx.P
    man = pack(slug)
    it = item(man, "css_effect", p["effect"])
    x0, y0, x1, y1 = ctx.box
    w, h = x1 - x0, y1 - y0
    amp = it.get("amp", {})
    import math
    ax = abs(amp.get("x", 0)) + 12
    ay = abs(amp.get("y", 0)) + 12
    sc = max(1.0, amp.get("scale", 1.0))
    rot = math.radians(min(25, abs(amp.get("rot", 0))))
    tw = (w - 2 * ax) / sc
    ay += tw * 0.5 * math.sin(rot)
    th = (h - 2 * ay) / sc
    if tw < 80 or th < 40:
        raise AnimError(f"{p['effect']}: region too small for this effect's movement")
    font = p["font"]
    fam = tok["f"]["title" if font == "title" else "serif"]
    st = stretch_of(tok, "title") if font == "title" else 1.0
    size = fit_size(p["text"], tw, th, min(tok["title"]["size"] * 1.6, 150), font=font, stretch=st, line_h=1.05)
    weight = tok["title"]["weight"] if font == "title" else 400
    style = "normal" if font == "title" else "italic"
    tm = timing(ctx.dur, enter=0.25, exit=0.22)
    play = round(max(0.1, tm["out"] - tm["hold"]), 3)
    css = (f"#{P('w')}{{position:absolute;{box_css(ctx.box)};display:flex;align-items:center;justify-content:center;pointer-events:none}}"
           f"#{P('t')}{{display:inline-block;font-family:\"{fam}\",serif;font-size:{size}px;font-weight:{weight};font-style:{style};"
           f"font-stretch:{tok['title']['stretch'] if font == 'title' else '100%'};line-height:1.05;letter-spacing:{tok['title']['tracking'] if font == 'title' else '0'};"
           f"color:{color(tok, p['color'])};white-space:nowrap;text-shadow:{tok['caption']['shadowDark']};opacity:0;transform-origin:50% 50%}}")
    body = f'<div id="{P("w")}"><span id="{P("t")}" data-safe>{esc(p["text"])}</span></div>'
    rules = [{"s": f"#{P('t')}", "n": it["name"], "d": it["dur"], "e": it["ease"], "i": -1, "y": it.get("yoyo", False), "dl": 0}]
    js = (_player(P("w"), {it["name"]: it["keyframes"]}, rules, p["speed"]) +
          f"tl.fromTo('#{P('t')}',{{opacity:0}},{{opacity:1,duration:{tm['enter']},ease:'power2.out'}},{tm['in']:.3f});\n"
          f"tl.fromTo(pr,{{t:0}},{{t:{play},duration:{play},ease:'none',onUpdate:U}},{tm['hold']:.3f});\n"
          f"tl.to('#{P('t')}',{{opacity:0,duration:{tm['exit']},ease:'power1.in'}},{tm['out']:.3f});\n")
    return {"css": css, "body": body, "js": js}


def render_css_component(ctx, slug):
    """A CSS component from the source (a loader, a pulse ...) rebuilt with prefixed classes, brand colour and GSAP playback."""
    p, tok, P = ctx.params, ctx.tok, ctx.P
    man = pack(slug)
    it = item(man, "css_component", p["component"])
    outer = _square(ctx, p["size"] * 1.3)
    size = int(outer / 1.3)
    left, top = _place(ctx, outer, p["align"])
    col = color(tok, p["color"])
    o = ctx.oid
    sub = lambda s: s.replace("§", o)  # noqa: E731
    vars_ = []
    for name, v in it.get("vars", {}).items():
        if v.get("kind") == "colour":
            vars_.append(f"{name}:{col}")
        elif v.get("kind") == "size":
            vars_.append(f"{name}:{round(size * v.get('share', 1.0), 1)}px")
    vars_.append(f"--{o}c:{col}")
    css = (f"#{P('w')}{{position:absolute;left:{left}px;top:{top}px;width:{outer}px;height:{outer}px;display:flex;align-items:center;"
           f"justify-content:center;opacity:0;{';'.join(vars_)}}}"
           f"#{P('k')}{{width:{size}px;height:{size}px;display:flex;align-items:center;justify-content:center}}"
           + "".join(f"{sub(sel)}{{{sub(decl)}}}" for sel, decl in it["css"]))
    body = f'<div id="{P("w")}" data-anim-box><div id="{P("k")}">{sub(it["markup"])}</div></div>'
    rules = [dict(r, s=sub(r["s"])) for r in it["rules"]]
    tm = timing(ctx.dur, enter=0.3, exit=0.25)
    play = round(max(0.1, ctx.dur), 3)
    js = (_player(P("k"), it["keyframes"], rules, p["speed"]) +
          f"tl.set('#{P('w')}',{{opacity:1}},{tm['in']:.3f});\n"
          f"tl.fromTo('#{P('k')}',{{opacity:0,scale:0.7}},{{opacity:1,scale:1,duration:{tm['enter']},ease:'back.out(1.6)'}},{tm['in']:.3f});\n"
          f"tl.fromTo(pr,{{t:0}},{{t:{play},duration:{play},ease:'none',onUpdate:U}},0);\n"
          f"tl.to('#{P('k')}',{{opacity:0,scale:0.85,duration:{tm['exit']},ease:'power1.in'}},{tm['out']:.3f});\n"
          f"tl.set('#{P('w')}',{{opacity:0}},{ctx.dur - 0.01:.3f});\n")
    return {"css": css, "body": body, "js": js}
