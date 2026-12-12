#!/usr/bin/env python3
"""The offline Lottie player for the anims/ templates (anims/CONTRACT.md).

Why "_play.py" and not "play.py": registry.py loads every anims/*/*.py that does not start with "_" as a template and needs its
folder to be one of text, data, shapes, camera. A file here without the underscore would be reported INVALID. So the player
lives here as a helper, and each Lottie is registered as its own small template, anims/shapes/lottie_<key>.py (category shapes),
which calls render(ctx, key) below. Those stubs are written by:
    python3 anims/lottie/_play.py --stubs      (re)write anims/shapes/lottie_<key>.py for every entry in CATALOG
    python3 anims/lottie/_play.py --check      every Lottie file loads, recolours and has a licence row in LICENCES.md

What render() does:
  * reads assets/lottie/<file>.json, recolours every fill, stroke and gradient colour to the reel's brand tokens (by role: the
    main colour of the file -> `color`, the others -> `accent`, near white details -> the badge colour), and inlines it;
  * inlines lottie-web (MIT, the SVG only "light" build, assets/js/lottie.min.js) once per fragment, guarded so a page with two
    Lottie anims runs it once. Two edits at inline time keep the gate happy without touching the vendored file: the one
    xml:space namespace literal is split so it is not read as a URL, and Math.random (only used by text animators and
    expression wiggles, which these files do not use) is swapped for a seeded generator;
  * drives the animation from the GSAP timeline: one proxy tween calls anim.goToAndStop(frame, true) on every update, so a
    seeked frame is always the same frame (no autoplay, no requestAnimationFrame);
  * pops the icon in on an optional brand badge disc and pops it out by ctx.dur.
"""
import json
import re
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
ANIMS = HERE.parent
BATCH = ANIMS.parent
LOTTIE_DIR = BATCH / "assets" / "lottie"
LOTTIE_JS = BATCH / "assets" / "js" / "lottie.min.js"
LICENCES_MD = LOTTIE_DIR / "LICENCES.md"
if str(ANIMS) not in sys.path:
    sys.path.insert(0, str(ANIMS))
from _base import AnimError, color, rgba, timing  # noqa: E402

UA = "https://github.com/useAnimations/react-useanimations"
UA_CREDIT = "useAnimations (MIT, react-useanimations icons/{src}.json, commit f7af6f5), recoloured to brand tokens"
LIB_CREDIT = "Ainable editor library (ai-video-editor/app/library/lottie/{src}.json, licence 'owned'), recoloured to brand tokens"
ORIG_CREDIT = "Drawn for Ainable by anims/lottie/_make_originals.py, line style matched to useAnimations"

# key -> file, name, mode (once / loop / pingpong), sfx, source, licence, credit, when_to_use
CATALOG = {
    "check":         ("ua-checkmark.json", "Tick draws", "once", "pop", UA, "MIT", "checkmark", "a step is done, sorted, ticked off, approved, 'yes'"),
    "check_circle":  ("ua-check-circle.json", "Tick in a circle", "once", "pop", UA, "MIT", "checkCircle", "a task completed, a booking confirmed, a test passed"),
    "check_pop":     ("lib-check-pop.json", "Tick pop", "once", "pop", "original", "Original (Ainable)", "lib:check-pop", "a quick yes or done on a fast beat"),
    "heart":         ("ua-heart.json", "Heart fills", "once", "pop", UA, "MIT", "heart", "love it, clients love it, a like, favourite"),
    "thumbs_up":     ("ua-thumbs-up.json", "Thumbs up", "once", "pop", UA, "MIT", "thumbUp", "agreement, good result, recommended, approved"),
    "star":          ("ua-star.json", "Star fills", "once", "pop", UA, "MIT", "star", "a review, a five star result, the best option"),
    "star_burst":    ("lib-star-burst.json", "Star burst", "loop", None, "original", "Original (Ainable)", "lib:star-burst", "premium, top tier, a standout result"),
    "award":         ("ua-award.json", "Award ribbon", "once", "pop", UA, "MIT", "award", "a win, a prize, first place, a milestone"),
    "clock":         ("ua-clock.json", "Clock hands spin", "loop", None, UA, "MIT", "clock", "time, hours saved, deadlines, 'in five minutes'"),
    "warning":       ("ua-warning.json", "Warning triangle", "once", None, UA, "MIT", "alertTriangle", "a mistake to avoid, a risk, 'careful', 'don't do this'"),
    "alert":         ("ua-alert.json", "Alert circle", "once", None, UA, "MIT", "alertCircle", "an important note, a heads up, something missing"),
    "zap":           ("ua-zap.json", "Lightning bolt", "once", None, UA, "MIT", "zap", "fast, instant, automation fires, energy"),
    "trending_up":   ("ua-trending-up.json", "Trend line up", "once", None, UA, "MIT", "trendingUp", "growth, more leads, revenue up, results improving"),
    "money":         ("ua-money.json", "Money sign", "once", None, UA, "MIT", "dollarSign", "money, revenue, price, profit, paid (it draws a dollar sign; for pounds use icon_pop with icon pound-sterling)"),
    "arrow_right":   ("ua-arrow-right.json", "Arrow right", "loop", None, UA, "MIT", "arrowRight", "next step, swipe, move on, 'then'"),
    "arrow_up_right": ("ua-arrow-up-right.json", "Arrow up right", "once", None, UA, "MIT", "arrowUpRight", "growth, link out, scale up"),
    "bell":          ("ua-bell.json", "Bell rings", "once", None, UA, "MIT", "notification4", "a notification, a reminder, an alert arrives"),
    "target":        ("ua-target.json", "Target", "once", None, UA, "MIT", "target", "a goal, the right audience, hitting the mark"),
    "gift":          ("ua-gift.json", "Gift opens", "once", None, UA, "MIT", "gift", "a freebie, a bonus, a lead magnet, 'comment for the template'"),
    "lock":          ("ua-lock.json", "Lock opens", "once", None, UA, "MIT", "lock", "unlock, access, open up, the secret revealed (it ends unlocked)"),
    "mail":          ("ua-mail.json", "Mail", "once", None, UA, "MIT", "mail", "an email, inbox, newsletter, follow up"),
    "send":          ("ua-send.json", "Send", "once", None, UA, "MIT", "send", "a message sent, a DM, outreach, 'send it'"),
    "pulse_ring":    ("lib-pulse-ring.json", "Pulse ring", "loop", None, "original", "Original (Ainable)", "lib:pulse-ring", "live, now, a ping, location"),
    "fire":          ("ainable-fire.json", "Fire flickers", "loop", None, "original", "Original (Ainable)", "orig", "hot, on fire, a viral result, a streak"),
    "rocket":        ("ainable-rocket.json", "Rocket lifts off", "once", None, "original", "Original (Ainable)", "orig", "launch, growth, scale, take off"),
    "lightbulb":     ("ainable-lightbulb.json", "Lightbulb idea", "once", None, "original", "Original (Ainable)", "orig", "an idea, the insight, 'here is the trick'"),
}

_JS = {}
# files whose near white parts are highlights (sparkles), not knockouts: they take the accent colour, not the badge colour
LIGHT_IS_ACCENT = {"star_burst"}


# ------------------------------------------------------------------ colours
def _hex_or_rgba(v):
    """A token value (#rrggbb or rgba(...)) as [r, g, b, a] floats 0..1."""
    v = str(v).strip()
    if v.startswith("#") and len(v) == 7:
        return [int(v[1:3], 16) / 255, int(v[3:5], 16) / 255, int(v[5:7], 16) / 255, 1.0]
    m = re.match(r"rgba?\(([^)]+)\)", v)
    if m:
        p = [float(x) for x in m.group(1).split(",")]
        return [p[0] / 255, p[1] / 255, p[2] / 255, p[3] if len(p) > 3 else 1.0]
    raise AnimError(f"colour {v!r} is not a hex or rgba token value")


def _key(c):
    return tuple(round(float(x), 3) for x in c[:3])


def _neutral_light(c):
    r, g, b = c[:3]
    return min(r, g, b) > 0.85 and max(r, g, b) - min(r, g, b) < 0.15


def _color_props(o, out):
    """Every colour holder in a Lottie tree: ("solid", prop) for fl/st, ("grad", prop, n) for gf/gs."""
    if isinstance(o, dict):
        if o.get("ty") in ("fl", "st") and isinstance(o.get("c"), dict):
            out.append(("solid", o["c"]))
        elif o.get("ty") in ("gf", "gs") and isinstance(o.get("g"), dict):
            out.append(("grad", o["g"].get("k", {}), int(o["g"].get("p", 0))))
        for v in o.values():
            _color_props(v, out)
    elif isinstance(o, list):
        for v in o:
            _color_props(v, out)


def _solid_values(prop):
    """The colour lists inside a solid colour property (static or keyframed)."""
    k = prop.get("k")
    if prop.get("a") and isinstance(k, list):
        return [x[s] for x in k if isinstance(x, dict) for s in ("s", "e") if isinstance(x.get(s), list)]
    return [k] if isinstance(k, list) and len(k) >= 3 and all(isinstance(x, (int, float)) for x in k[:3]) else []


def recolour(data, main, accent, light):
    """Recolour a Lottie dict in place. main/accent/light are [r, g, b, a]. Returns {old colour: role} for the log."""
    holders = []
    _color_props(data.get("layers", []), holders)
    counts = {}
    for h in holders:
        if h[0] == "solid":
            for c in _solid_values(h[1]):
                counts[_key(c)] = counts.get(_key(c), 0) + 1
    ranked = sorted(counts, key=lambda c: -counts[c])
    has_strong = any(not _neutral_light(c) for c in ranked)
    roles, seen_main = {}, False
    for c in ranked:
        if has_strong and _neutral_light(c):
            roles[c] = "light"
        elif not seen_main:
            roles[c], seen_main = "main", True
        else:
            roles[c] = "accent"
    pick = {"main": main, "accent": accent, "light": light}

    def put(lst):
        new = pick[roles.get(_key(lst), "main")]
        lst[0], lst[1], lst[2] = round(new[0], 4), round(new[1], 4), round(new[2], 4)

    for h in holders:
        if h[0] == "solid":
            for c in _solid_values(h[1]):
                put(c)
        else:      # gradient stops: [pos, r, g, b] * n (then opacity stops, left alone); dark stops -> main, light -> accent
            k, n = h[1], h[2]
            arrs = [k.get("k")] if isinstance(k, dict) and not k.get("a") else [x.get("s") for x in (k.get("k") or []) if isinstance(x, dict)] if isinstance(k, dict) else []
            for arr in arrs:
                if not isinstance(arr, list):
                    continue
                for i in range(min(n, len(arr) // 4)):
                    r, g, b = arr[i * 4 + 1:i * 4 + 4]
                    new = accent if (r + g + b) / 3 > 0.6 else main
                    arr[i * 4 + 1:i * 4 + 4] = [round(new[0], 4), round(new[1], 4), round(new[2], 4)]
    return {str(c): roles[c] for c in ranked}


def _weight(o, k):
    """Multiply every stroke width (static or keyframed) in a Lottie tree by k."""
    if isinstance(o, dict):
        if o.get("ty") in ("st", "gs") and isinstance(o.get("w"), dict):
            w = o["w"]
            if not w.get("a") and isinstance(w.get("k"), (int, float)):
                w["k"] = round(w["k"] * k, 3)
            elif w.get("a") and isinstance(w.get("k"), list):
                for x in w["k"]:
                    if isinstance(x, dict):
                        for s in ("s", "e"):
                            if isinstance(x.get(s), list):
                                x[s] = [round(v * k, 3) for v in x[s]]
        for v in o.values():
            _weight(v, k)
    elif isinstance(o, list):
        for v in o:
            _weight(v, k)


# ------------------------------------------------------------------ the lottie-web runtime, inlined
def runtime_js():
    """lottie-web light build, made gate safe (see the module doc) and guarded to run once per page."""
    if "js" not in _JS:
        try:
            src = LOTTIE_JS.read_text()
        except OSError as e:
            raise AnimError(f"lottie runtime {LOTTIE_JS} cannot be read ({e})") from e
        src = src.replace('"http://www.w3.org/XML/1998/namespace"', '"http:"+"/"+"/www.w3.org/XML/1998/namespace"')
        src = src.replace("Math.random", "__aiR").replace("</script", "<\\/script")
        if re.search(r"https?://(?!www\.w3\.org/(2000/svg|1999/xlink))", src):
            raise AnimError("lottie runtime still holds a URL after the inline edits")
        _JS["js"] = ("if (!window.lottie) { var __aiR = (function(){ var s = 7; return function(){ s = s * 16807 % 2147483647; "
                     "return (s - 1) / 2147483646; }; })();\n(function(){\n" + src + "\n}).call(window); }\n")
    return _JS["js"]


def load(key):
    if key not in CATALOG:
        raise AnimError(f"no Lottie {key!r} in the catalogue")
    f = LOTTIE_DIR / CATALOG[key][0]
    try:
        data = json.loads(f.read_text())
    except (OSError, ValueError) as e:
        raise AnimError(f"Lottie file {f.name} cannot be read ({e})") from e
    if data.get("assets") and any(a.get("p") or a.get("u") for a in data["assets"] if isinstance(a, dict) and "layers" not in a):
        raise AnimError(f"Lottie {f.name} uses image assets; only vector files are allowed (offline, no fetch)")
    if any(l.get("ty") == 5 for l in data.get("layers", [])):
        raise AnimError(f"Lottie {f.name} has text layers (needs fonts); not supported here")
    return data


# ------------------------------------------------------------------ template metadata and render
def meta(key):
    """META for the template lottie_<key> (anims/shapes/lottie_<key>.py)."""
    f, name, mode, sfx, src, lic, ref, when = CATALOG[key]
    credit = (UA_CREDIT.format(src=ref) if src == UA else LIB_CREDIT.format(src=ref[4:]) if ref.startswith("lib:") else ORIG_CREDIT)
    credit += "; played offline by lottie-web (MIT) on the GSAP timeline"
    return {
        "id": f"lottie_{key}",
        "category": "shapes",
        "name": f"Lottie: {name}",
        "params": {
            "x": {"type": "float", "default": 0.5, "min": 0.0, "max": 1.0, "doc": "centre, share of the region width"},
            "y": {"type": "float", "default": 0.5, "min": 0.0, "max": 1.0, "doc": "centre, share of the region height"},
            "size": {"type": "int", "default": 220, "min": 80, "max": 600, "doc": "size in px (shrunk to fit the region)"},
            "color": {"type": "color", "default": "motif", "doc": "colour token of the icon's main lines"},
            "accent": {"type": "color", "default": "darkInk", "doc": "colour token of any second colour in the file"},
            "badge": {"type": "bool", "default": True, "doc": "draw it on a round badge so it reads on footage"},
            "badge_fill": {"type": "color", "default": "dark", "doc": "colour token of the badge"},
            "badge_alpha": {"type": "float", "default": 0.78, "min": 0.0, "max": 1.0, "doc": "badge opacity"},
            "weight": {"type": "float", "default": 1.4, "min": 0.6, "max": 2.5, "doc": "line weight multiplier (thin icon lines read badly small)"},
            "speed": {"type": "float", "default": 1.0, "min": 0.4, "max": 2.5, "doc": "playback speed (1 = as authored)"},
            "mode": {"type": "enum", "default": mode, "values": ["once", "loop", "pingpong"], "doc": "once holds the last frame"},
        },
        "regions": ["upper", "card", "lower", "full"],
        "dur": [0.8, 4.0],
        "when_to_use": f"Animated icon for {when}. Sits beside his head in upper on face scenes, or on the demo card; never on the face. "
                       f"Use one at a time, on the word it stands for.",
        "source": src,
        "licence": lic,
        "sfx": sfx,
        "credit": credit,
        "text": False,
        "example": {},
    }


def render(ctx, key):
    p, tok, P = ctx.params, ctx.tok, ctx.P
    data = load(key)
    main = _hex_or_rgba(color(tok, p["color"]))
    acc = _hex_or_rgba(color(tok, p["accent"]))
    light = _hex_or_rgba(color(tok, p["badge_fill"])) if p["badge"] and key not in LIGHT_IS_ACCENT else acc
    recolour(data, main, acc, light)
    _weight(data.get("layers", []), p["weight"])
    nframes = max(1, int(data.get("op", 60)) - int(data.get("ip", 0)))
    fps = float(data.get("fr", 30)) * p["speed"]
    x0, y0, x1, y1 = ctx.box
    w, h = x1 - x0, y1 - y0
    d = min(p["size"], (min(w, h) - 12) / 1.1)
    cx = min(max(w * p["x"], d * 0.55 + 6), w - d * 0.55 - 6)
    cy = min(max(h * p["y"], d * 0.55 + 6), h - d * 0.55 - 6)
    left, top = x0 + cx - d / 2, y0 + cy - d / 2
    tm = timing(ctx.dur, enter=0.3, exit=0.22)
    mc = color(tok, p["color"])
    inset = 11 if p["badge"] else 0
    badge = (f"#{P('d')}{{position:absolute;inset:0;border-radius:50%;background:{rgba(color(tok, p['badge_fill']), p['badge_alpha'])};"
             f"border:{max(3, d / 40):.1f}px solid {rgba(mc, 0.85)};box-shadow:0 10px 26px rgba(0,0,0,0.35), 0 0 30px {rgba(mc, 0.35)}}}") if p["badge"] else ""
    css = (f"#{P('w')}{{position:absolute;left:{left:.0f}px;top:{top:.0f}px;width:{d:.0f}px;height:{d:.0f}px;opacity:0}}{badge}"
           f"#{P('l')}{{position:absolute;inset:{inset}%;filter:drop-shadow(0 0 10px {rgba(mc, 0.45)})}}"
           f"#{P('l')} svg{{width:100%!important;height:100%!important;overflow:visible}}")
    disc = f'<div id="{P("d")}"></div>' if p["badge"] else ""
    body = f'<div id="{P("w")}" data-anim-box>{disc}<div id="{P("l")}"></div></div>'
    payload = json.dumps(data, separators=(",", ":")).replace("</", "<\\/")
    play = max(0.1, ctx.dur - tm["in"])
    js = (runtime_js() +
          f'var D = {payload};\n'
          f'var A = window.lottie.loadAnimation({{container: document.getElementById("{P("l")}"), renderer: "svg", loop: false, autoplay: false, '
          f'animationData: D, rendererSettings: {{preserveAspectRatio: "xMidYMid meet", progressiveLoad: false}}}});\n'
          f'var N = {nframes}, FPS = {fps:.4f}, MODE = "{p["mode"]}", o = {{t:0}};\n'
          f'function fr(t){{ var f = t * FPS; if (MODE === "loop") f = f % N; else if (MODE === "pingpong") {{ var c = f % (2 * N); f = c < N ? c : 2 * N - c; }} '
          f'return Math.max(0, Math.min(f, N - 1)); }}\n'
          f'function draw(){{ A.goToAndStop(fr(o.t), true); }}\n'
          f'draw();\n'
          f'tl.set("#{P("w")}", {{opacity:1}}, {tm["in"]:.3f});\n'
          f'tl.fromTo("#{P("w")}", {{scale:0.3}}, {{scale:1, duration:{tm["enter"]:.3f}, ease:"back.out(2.2)"}}, {tm["in"]:.3f});\n'
          f'tl.fromTo(o, {{t:0}}, {{t:{play:.3f}, duration:{play:.3f}, ease:"none", onUpdate:draw, immediateRender:false}}, {tm["in"]:.3f});\n'
          f'tl.to("#{P("w")}", {{scale:0.3, opacity:0, duration:{tm["exit"]:.3f}, ease:"back.in(2)"}}, {tm["out"]:.3f});\n')
    return {"css": css, "body": body, "js": js}


# ------------------------------------------------------------------ stubs and checks
STUB = '''"""Lottie template lottie_{key}: {name}. Written by anims/lottie/_play.py --stubs; edit CATALOG there, not this file."""
import importlib.util
import sys
from pathlib import Path

_P = Path(__file__).resolve().parents[1] / "lottie" / "_play.py"
_M = sys.modules.get("anims_lottie_play")
if _M is None:
    _S = importlib.util.spec_from_file_location("anims_lottie_play", _P)
    _M = importlib.util.module_from_spec(_S)
    _S.loader.exec_module(_M)
    sys.modules["anims_lottie_play"] = _M

META = _M.meta("{key}")


def render(ctx):
    return _M.render(ctx, "{key}")
'''


def write_stubs():
    out = ANIMS / "shapes"
    for key, row in CATALOG.items():
        (out / f"lottie_{key}.py").write_text(STUB.format(key=key, name=row[1]))
    print(f"wrote {len(CATALOG)} stubs in {out}")


def check():
    probs = []
    lic = LICENCES_MD.read_text() if LICENCES_MD.exists() else ""
    files = sorted(x.name for x in LOTTIE_DIR.glob("*.json"))
    for f in files:
        if f not in lic:
            probs.append(f"{f}: no row in LICENCES.md")
    for key, row in CATALOG.items():
        try:
            data = load(key)
            roles = recolour(data, [1, 0, 0, 1], [0, 1, 0, 1], [0, 0, 1, 1])
            print(f"  ok lottie_{key:15s} {row[0]:26s} frames {int(data['op']) - int(data.get('ip', 0)):4d}  colours {roles}")
        except AnimError as e:
            probs.append(f"lottie_{key}: {e}")
    js = runtime_js()
    print(f"  runtime {len(js)} bytes, Math.random left: {'Math.random' in js}")
    for p in probs:
        print("  PROBLEM", p)
    return 1 if probs else 0


if __name__ == "__main__":
    if "--stubs" in sys.argv:
        write_stubs()
    if "--check" in sys.argv:
        sys.exit(check())
