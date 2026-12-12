"""The brand cover family for reel thumbnails: covers drawn in the reel's own look, not a fixed house style.

Three layouts, all a split screen (title card on top, the speaker below):
  title   line one in the title font, line two in the italic serif on a box in the brand colour, a small real demo card under it
  demo    a one line headline with one key word in the italic serif, a large real demo card with a label tag on its edge
  quote   a big serif quote mark and a short line in the title font, the key word in the italic serif

Everything comes from a look ("style"): its colours, fonts and signature detail (motif "stroke": the pen stroke under the key
word and pen flicks by the box; motif "ember": the glowing ember dot by the title, in the label and on the card corner).
Looks are found in this order:
  1. styles.STYLES (looks a and b, and any custom look styles.py already loads)
  2. a brand file: --brand <file>, else env THUMB_BRAND, else reels/_batch/brand_styles.json (written by `node setup.mjs`),
     else brand.config.json at the repo root. A brand file gives the looks "custom" and "custom2".
Nothing about a person or a brand is written here: the optional handle on the card comes from brand.config.json ("handle").

Copy fields (mark the key word with *asterisks*): title: l1, l2. demo: head, label. quote: quote. Six words at most per cover.
demo: (capture file in caps/<NN>/, second or share of its length, crop w:h:x:y)."""
import base64
import json
import os
import re
from pathlib import Path

HERE = Path(__file__).resolve().parent.parent            # reels/_batch
ROOT = HERE.parent.parent                                 # the repo (or client) root
FONT_DIR = HERE / "assets/fonts"
REMOTE = os.environ.get("REEL_REMOTE_FONTS", "") == "1"

# ---------------------------------------------------------------- colour helpers


def _hex(h):
    h = h.strip().lstrip("#")
    return [int(h[i:i + 2], 16) for i in (0, 2, 4)]


def mix(a, b, t):
    return "#" + "".join(f"{round(x + (y - x) * t):02X}" for x, y in zip(_hex(a), _hex(b)))


def rgba(h, a):
    if h.startswith("rgba"):
        return h
    r, g, b = _hex(h)
    return f"rgba({r},{g},{b},{a})"


def _lum(h):
    def ch(v):
        v /= 255
        return v / 12.92 if v <= 0.03928 else ((v + 0.055) / 1.055) ** 2.4
    r, g, b = (ch(v) for v in _hex(h))
    return 0.2126 * r + 0.7152 * g + 0.0722 * b


def contrast(a, b):
    x, y = sorted((_lum(a), _lum(b)), reverse=True)
    return (x + 0.05) / (y + 0.05)


# ---------------------------------------------------------------- finding the look


def _brand_file(path=None):
    for p in (path, os.environ.get("THUMB_BRAND"), HERE / "brand_styles.json", ROOT / "brand.config.json"):
        if p and Path(p).exists():
            return Path(p)
    return None


def load_brand(path=None):
    """(looks, meta): looks {key: entry in the brand_styles.json shape}, meta {name, handle}. Reads brand_styles.json or
    brand.config.json (the setup answers, converted the same way setup.mjs does it). Empty when no brand is set up."""
    p = _brand_file(path)
    meta = {}
    cfg = ROOT / "brand.config.json"
    if cfg.exists():
        try:
            c = json.loads(cfg.read_text())
            meta = {"name": c.get("name", ""), "handle": c.get("handle", "")}
        except ValueError:
            pass
    if not p:
        return {}, meta
    d = json.loads(p.read_text())
    if "styles" in d:                       # brand_styles.json
        if "handle" in d or "name" in d:
            meta = {"name": d.get("name", ""), "handle": d.get("handle", "")}
        return d["styles"], meta
    # brand.config.json
    meta = {"name": d.get("name", ""), "handle": d.get("handle", "")}
    one = lambda col, tone, fonts, motif: {   # noqa: E731
        "colors": col, "tone": tone, "fonts": fonts, "motif": motif,
        "keyOnLight": col["brand"] if contrast(col["brand"], "#F6EFE3") >= 3 else mix(col["brand"], "#000000", 0.25),
        "keyOnDark": col["brand"] if contrast(col["brand"], "#101010") >= 4.5 else mix(col["brand"], "#FFFFFF", 0.35)}
    looks = {"custom": one(d["colors"], d.get("tone", "dark"), d["fonts"], d.get("motif") or ("stroke" if d.get("tone") == "light" else "ember"))}
    return looks, meta


def tokens(key, brand_path=None):
    """Everything a cover needs from a look, as one flat dict. key: a, b, custom, custom2 or any key styles.py knows."""
    looks, meta = load_brand(brand_path)
    if key in looks:
        t = _from_brand(looks[key])
    else:
        import styles as ST
        if key not in ST.STYLES:
            raise SystemExit(f"cover: no look called '{key}'. Known: {sorted(ST.STYLES) + sorted(looks)}")
        t = _from_styles(ST, key)
    t["key_name"] = key
    t["handle"] = (meta.get("handle") or "").strip()
    return t


def _from_styles(ST, key):
    S, c, f = ST.STYLES[key], ST.STYLES[key]["c"], ST.STYLES[key]["fonts"]
    light = S["tone"].get("hook") == "light"
    bd = ST.BACKDROP.get(key, {})
    grade = (bd.get("grade") or {}).get("caption") or {}
    return {
        "tone": "light" if light else "dark", "bg": bd.get("light" if light else "dark", c["light" if light else "dark"]),
        "solid": c["light" if light else "dark"], "ink": c["lightInk" if light else "darkInk"], "muted": c["lightMuted" if light else "darkMuted"],
        "brand": c["brand"], "brandInk": c["brandInk"], "key": c["brand"] if light else c["keyOnDark"],
        "labelBg": c["labelBg"], "labelInk": c["labelInk"], "cardBorder": c["cardBorder"], "glow": c["glow"],
        "glowStrength": S["glow"]["strength"], "ember": c["keyOnDark"], "dark": c["dark"], "ring": c.get("accent2", "#FFFFFF"),
        "motif": S["motif"], "fonts": {k: f[k] for k in ("title", "serif", "sans", "label")}, "fontsUrl": f.get("url", ""),
        "stretch": S["title"]["stretch"], "titleWeight": S["title"]["weight"], "serifWeight": S["title"]["l2weight"],
        "tracking": S["title"]["tracking"], "tilt": S["title"]["tilt"], "radius": S["radius"], "border": S["border"],
        "labelWeight": S["label"]["weight"], "labelTrack": S["label"]["tracking"],
        # the speaker half: style b grades the white wall to its dusk colour, style a keeps the real room
        "gradeMul": None if light else grade.get("mul"), "gradeOver": None if light else _floor_only(grade.get("over")),
    }


def _floor_only(over):
    """The scene grade's coloured floor glow, without the dark caption scrim (a cover has no captions)."""
    if not over:
        return None
    return over.split("), linear-gradient")[0] + ")" if "), linear-gradient" in over else over


def _from_brand(b):
    """A look from brand_styles.json: built the way styles.py builds custom looks (light like a, dark like b)."""
    col, f = b["colors"], b["fonts"]
    br, a1, a2 = col["brand"], col["accent1"], col["accent2"]
    light = b.get("tone") == "light"
    kd, kl = b.get("keyOnDark", br), b.get("keyOnLight", br)
    if light:
        bgc, bgc2 = mix(a1, "#FFFFFF", 0.78), mix(a1, "#FFFFFF", 0.55)
        dark = mix(a2, "#000000", 0.55)
        return {"tone": "light", "bg": f"radial-gradient(120% 70% at 50% 18%, {bgc} 0%, {bgc} 35%, {bgc2} 100%)", "solid": bgc,
                "ink": "#1C1917" if contrast("#1C1917", bgc) > 7 else "#000000", "muted": mix(a2, "#FFFFFF", 0.45),
                "brand": br, "brandInk": "#FFFFFF" if contrast(br, "#FFFFFF") >= 3 else "#111111", "key": kl,
                "labelBg": a1, "labelInk": a2 if contrast(a1, a2) >= 4 else ("#111111" if _lum(a1) > 0.3 else "#FFFFFF"),
                "cardBorder": br, "glow": br, "glowStrength": 0.42, "ember": kd, "dark": dark, "ring": a1,
                "motif": b.get("motif") or "stroke", "fonts": _fonts(f, light), "fontsUrl": _fonts_url(f),
                "stretch": "100%", "titleWeight": 800, "serifWeight": 400, "tracking": "-0.03em", "tilt": -1.5,
                "radius": {"card": 40, "box": 12, "label": 12}, "border": 3, "labelWeight": 800, "labelTrack": "0.14em",
                "gradeMul": None, "gradeOver": None}
    # the backdrop is built from the deeper of the two accents (a bright accent such as lime would tint the whole cover and the face)
    base = a1 if _lum(a1) <= _lum(a2) else a2
    a1, a2 = base, (col["accent2"] if base == col["accent1"] else col["accent1"])
    dark = mix(base, "#000000", 0.82)
    mid, deep = mix(base, "#000000", 0.45), mix(base, "#000000", 0.65)
    return {"tone": "dark",
            "bg": f"radial-gradient(85% 40% at 50% 100%, {rgba(kd, 0.46)} 0%, {rgba(br, 0.18)} 55%, transparent 100%), radial-gradient(110% 60% at 50% 8%, {mid} 0%, {deep} 45%, {dark} 100%)",
            "solid": dark, "ink": "#F5F7F6", "muted": mix(a2, dark, 0.3), "brand": br, "brandInk": "#FFFFFF" if contrast(br, "#FFFFFF") >= 3 else "#111111",
            "key": kd, "labelBg": br, "labelInk": "#FFFFFF" if contrast(br, "#FFFFFF") >= 3 else "#111111", "cardBorder": br, "glow": kd,
            "glowStrength": 0.62, "ember": kd, "dark": dark, "ring": a2, "motif": b.get("motif") or "ember", "fonts": _fonts(f, light),
            "fontsUrl": _fonts_url(f), "stretch": "100%", "titleWeight": 800, "serifWeight": 600, "tracking": "-0.025em", "tilt": -2,
            "radius": {"card": 28, "box": 10, "label": 12}, "border": 3, "labelWeight": 700, "labelTrack": "0.14em",
            "gradeMul": f"radial-gradient(78% 46% at 50% {{fy}}%, #FFFFFF 0%, {mix(a1, '#FFFFFF', 0.9)} 30%, {mix(a1, '#FFFFFF', 0.45)} 62%, {mix(a1, '#000000', 0.25) if _lum(a1) > 0.03 else mix(a1, '#FFFFFF', 0.28)} 100%)",
            "gradeOver": f"radial-gradient(80% 26% at 50% 102%, {rgba(kd, 0.30)} 0%, transparent 100%)"}


def _fonts(f, light):
    return {"title": f["title"], "serif": f["serif"], "sans": f["sans"], "label": f["sans"] if light else f["title"]}


def _fonts_url(f):
    fam = lambda n, spec: "family=" + n.replace(" ", "+") + spec  # noqa: E731
    return ("https://fonts.googleapis.com/css2?" + "&".join([fam(f["title"], ":wght@600;700;800"), fam(f["serif"], ":ital,wght@0,400;1,400;1,600"),
            fam(f["sans"], ":wght@600;700;800")]) + "&display=block")


# ---------------------------------------------------------------- fonts: local files first, Google Fonts only for what is missing


def font_head(T, log=print):
    """(html, local, remote): @font-face rules with the woff2 inlined for every family that has files in assets/fonts/,
    a Google Fonts <link> for the rest. With no assets/fonts/ (or REEL_REMOTE_FONTS=1) it is the Google link alone, as before."""
    fams = sorted(set(T["fonts"].values()))
    man = []
    if not REMOTE and (FONT_DIR / "fonts.json").exists():
        try:
            man = json.loads((FONT_DIR / "fonts.json").read_text())["faces"]
        except (ValueError, KeyError) as e:
            log(f"  fonts: assets/fonts/fonts.json unreadable ({e}); using Google Fonts")
    rules, local, remote = [], [], []
    for fam in fams:
        faces = [x for x in man if x["family"] == fam and x["subset"] in ("latin", "latin-ext")]
        files = [FONT_DIR / x["file"] for x in faces]
        if not faces or not all(p.exists() for p in files):
            remote.append(fam)
            continue
        local.append(fam)
        for x, p in zip(faces, files):
            ws = x["weight"].split()
            rules.append(f'@font-face{{font-family:"{fam}";font-style:{x["style"]};font-weight:{" ".join(ws)};'
                         + (f'font-stretch:{x["stretch"]};' if x.get("stretch") else "")
                         + f'font-display:block;src:url(data:font/woff2;base64,{base64.b64encode(p.read_bytes()).decode()}) format("woff2");'
                         + f'unicode-range:{x["unicodeRange"]}}}')
    link = ""
    if remote:
        url = T.get("fontsUrl") or ""
        if "?" in url:
            keep = [q for q in url.split("?", 1)[1].split("&") if not q.startswith("family=") or q[7:].split(":")[0].replace("+", " ") in remote]
            link = f'<link rel="stylesheet" href="{url.split("?", 1)[0]}?{"&".join(keep)}">'
        else:
            link = _link_for(remote)
    return (f"<style>{''.join(rules)}</style>" if rules else "") + link, local, remote


def _link_for(fams):
    return ('<link rel="stylesheet" href="https://fonts.googleapis.com/css2?' + "&".join("family=" + f.replace(" ", "+") + ":ital,wght@0,400;0,600;0,700;0,800;1,400;1,600" for f in fams)
            + '&display=block">')


# ---------------------------------------------------------------- copy helpers


def words_of(sc):
    """The headline words of a brand cover (the handle is a signature, not a headline, and is not counted)."""
    return re.sub(r"[*]", "", " ".join(str(sc.get(k, "")) for k in ("l1", "l2", "head", "label", "quote"))).split()


def marked(text, T, cls="key"):
    """*word* becomes the italic serif key word, with the look's signature under or beside it."""
    def rep(m):
        tail = '<i class="pen"></i>' if T["motif"] == "stroke" else ""
        return f'<span class="{cls}" id="key" data-safe>{m.group(1)}{tail}</span>'
    return re.sub(r"\*([^*]+)\*", rep, text)


# ---------------------------------------------------------------- the page


def css(T):
    F, R = T["fonts"], T["radius"]
    g = rgba(T["glow"], round(T["glowStrength"], 2))
    pen = ("url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 24' preserveAspectRatio='none'%3E%3Cpath d='M3 13 "
           "C48 5 150 1 297 6 C300 8 300 13 296 15 C200 11 96 13 8 23 C2 24 -1 16 3 13Z'/%3E%3C/svg%3E\")")
    flicks = ("url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Cg stroke='%23000' stroke-width='11' "
              "stroke-linecap='round' fill='none'%3E%3Cpath d='M22 58 L12 16'/%3E%3Cpath d='M46 68 L66 26'/%3E%3Cpath d='M58 88 L94 72'/%3E%3C/g%3E%3C/svg%3E\")")
    return f"""
#lane{{position:absolute;left:60px;top:262px;width:960px;height:650px;display:flex;flex-direction:column;align-items:center}}
.l1,.head,.quote{{font-family:"{F['title']}";font-weight:{T['titleWeight']};font-stretch:{T['stretch']};letter-spacing:{T['tracking']};color:{T['ink']};line-height:1.02;white-space:nowrap;text-align:center}}
.key{{position:relative;display:inline-block;font-family:"{F['serif']}";font-style:italic;font-weight:{T['serifWeight']};font-stretch:100%;letter-spacing:0;color:{T['key']};font-size:1.12em;line-height:1;padding:0 .04em}}
.key .pen{{position:absolute;left:-3%;right:-5%;bottom:-.1em;height:.17em;background:{T['key']};-webkit-mask:{pen} center / 100% 100% no-repeat;mask:{pen} center / 100% 100% no-repeat}}
.boxw{{position:relative;transform:rotate({T['tilt']}deg);margin-top:26px}}
.box{{display:inline-block;background:{T['brand']};color:{T['brandInk']};font-family:"{F['serif']}";font-style:italic;font-weight:{T['serifWeight']};line-height:1;
  white-space:nowrap;padding:.06em .32em .16em;border-radius:{R['box']}px;box-shadow:0 14px 34px {rgba(T['brand'], 0.28)}}}
.flicks{{position:absolute;right:-96px;top:10px;width:80px;height:80px;transform:rotate(52deg);background:{T['brand']};-webkit-mask:{flicks} center / contain no-repeat;mask:{flicks} center / contain no-repeat}}
.card{{position:relative;flex:1 1 0;min-height:0;border-radius:{R['card']}px;border:{T['border']}px solid {T['cardBorder']};
  box-shadow:0 0 {80 if T['tone'] == 'light' else 90}px {g}, 0 24px 50px rgba(0,0,0,{0.18 if T['tone'] == 'light' else 0.5});background:#fff}}
.card img{{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:top;border-radius:{R['card'] - T['border']}px}}
.corner{{position:absolute;right:-13px;top:-13px;width:26px;height:26px;border-radius:50%;background:{T['ember']};
  box-shadow:0 0 0 7px {T['solid']}, 0 0 0 9px {rgba(T['ring'], 0.55)}, 0 0 26px 10px {rgba(T['ember'], 0.85)}}}
.tag{{position:absolute;left:50%;bottom:0;transform:translate(-50%,50%);display:flex;align-items:center;gap:14px;white-space:nowrap;
  background:{T['labelBg']};color:{T['labelInk']};font-family:"{F['label']}";font-weight:{T['labelWeight']};font-size:34px;letter-spacing:{T['labelTrack']};
  text-transform:uppercase;line-height:1;padding:14px 30px 14px 28px;border-radius:{R['label']}px}}
.tag b{{display:block;width:16px;height:16px;border-radius:50%;background:#FFD9C4;box-shadow:0 0 0 5px rgba(255,255,255,.22), 0 0 16px 4px rgba(255,190,150,.9)}}
.ember{{position:absolute;border-radius:50%;background:{T['ember']};box-shadow:0 0 0 6px {rgba(T['ring'], 0.18)}, 0 0 18px 6px {rgba(T['ember'], 0.85)}, 0 0 46px 12px {rgba(T['ember'], 0.45)}}}
.qmark{{font-family:"{F['serif']}";font-style:italic;font-weight:{T['serifWeight']};color:{T['key']};line-height:.6;height:.42em;overflow:visible}}
.handle{{font-family:"{F['sans']}";font-weight:700;font-size:30px;letter-spacing:.06em;color:{T['muted']};white-space:nowrap}}
"""


FIT_JS = """<script>
window.__fit = () => {
  for (const e of document.querySelectorAll('[data-fit]')) {
    const maxW = +e.dataset.w || e.parentElement.clientWidth, maxH = +e.dataset.h || 1e9;
    let s = parseFloat(getComputedStyle(e).fontSize);
    while (s > 20 && (e.scrollWidth > maxW || e.getBoundingClientRect().width > maxW || e.offsetHeight > maxH)) { s -= 2; e.style.fontSize = s + 'px'; }
  }
  for (const c of document.querySelectorAll('.card[data-ratio]')) {
    const r = +c.dataset.ratio, h = c.getBoundingClientRect().height, w = Math.min(+c.dataset.maxw, h * r);
    c.style.width = w + 'px'; c.style.flex = '0 0 ' + Math.min(h, w / r) + 'px';
  }
};
document.fonts.ready.then(() => window.__fit());
</script>"""


def card_title(sc, T, demo):
    """Title card: line one, line two on the brand box (pen flicks or ember dots), a small real demo card below."""
    l1, l2 = sc["l1"], sc["l2"]
    deco = '<i class="flicks"></i>' if T["motif"] == "stroke" else ""
    embers = ('<i class="ember" style="left:44px;top:300px;width:30px;height:30px"></i><i class="ember" style="right:60px;top:430px;width:18px;height:18px"></i>'
              if T["motif"] == "ember" else "")
    card = ""
    if demo:
        corner = '<i class="corner"></i>' if T["motif"] == "ember" else ""
        card = (f'<div style="height:30px;flex:0 0 30px"></div><div class="card" data-ratio="{demo[1]:.4f}" data-maxw="1010">'
                f'<img src="{demo[0]}">{corner}</div>')
    return embers + (
        (f'<div id="lane" class="lane-wide">' if demo else f'<div id="lane">')
        + f'<div class="l1" id="kicker" data-safe data-fit data-w="{1000 if demo else 900}" style="font-size:104px">{marked(l1, T)}</div>'
        f'<div class="boxw"><div class="box" id="big" data-safe data-fit data-w="{820 if deco else 940}" style="font-size:118px">{marked(l2, T, "k2")}</div>{deco}</div>'
        f'{card}</div>')


def card_demo(sc, T, demo):
    """Demo card: one headline line with a key word, a large real demo card, the label tag on its bottom edge."""
    corner = '<i class="corner"></i>' if T["motif"] == "ember" else ""
    dot = "<b></b>" if T["motif"] == "ember" else ""
    tag = f'<div class="tag" id="label" data-safe>{dot}<span>{sc["label"]}</span></div>' if sc.get("label") else ""
    img = f'<img src="{demo[0]}">' if demo else ""
    return (f'<div id="lane" class="lane-demo">'
            f'<div class="head" id="big" data-safe data-fit data-w="940" style="font-size:108px">{marked(sc["head"], T)}</div>'
            f'<div style="flex:0 0 40px"></div>'
            f'<div class="card" data-ratio="{demo[1] if demo else 1.8:.4f}" data-maxw="960">{img}{corner}{tag}</div></div>')


def card_quote(sc, T, demo):
    """Quote card: a big serif quote mark, the line in the title font wrapped over two or three lines, the key word in the serif."""
    embers = ('<i class="ember" style="left:96px;top:330px;width:26px;height:26px"></i><i class="ember" style="right:92px;top:842px;width:18px;height:18px"></i>'
              if T["motif"] == "ember" else "")
    hand = f'<div class="handle" id="handle">{T["handle"]}</div>' if T.get("handle") else ""
    return embers + (
        f'<div id="lane" style="justify-content:center">'
        f'<div class="qmark" style="font-size:300px">&ldquo;</div>'
        f'<div class="quote" id="big" data-safe data-fit data-w="900" data-h="440" style="font-size:156px;white-space:normal;line-height:1.04;max-width:900px">{marked(sc["quote"], T)}</div>'
        f'<div style="flex:0 0 34px"></div>{hand}</div>')


CARDS = {"title": card_title, "demo": card_demo, "quote": card_quote}


def page(sc, T, demo, fonts_html):
    """The whole cover page, 1080 x 1920. demo: (file name next to the page, width / height) or None. The speaker frame is face.png."""
    lay = sc.get("brand", "title")
    top = CARDS[lay](sc, T, demo)
    # 2026-11-24, Ollie: the box was "way too small": with a demo the title card takes the screen left to right, the whole showcase
    # panel inside it uncropped, and the face shrinks to the bottom band
    fy = 1390 if (demo and lay == "title") else 960
    grade = ""
    if T.get("gradeMul"):
        grade += f'<div style="position:absolute;left:0;top:{fy}px;width:1080px;height:{1920 - fy}px;mix-blend-mode:multiply;background:{T["gradeMul"].replace("{fy}", "34")}"></div>'
    if T.get("gradeOver"):
        grade += f'<div style="position:absolute;left:0;top:{fy}px;width:1080px;height:{1920 - fy}px;background:{T["gradeOver"]}"></div>'
    hand = (f'<div class="handle" style="position:absolute;left:0;width:1080px;top:262px;text-align:center;font-size:26px">{T["handle"]}</div>'
            if T.get("handle") and lay != "quote" else "")
    if hand:   # make room for the handle above the lane
        top = top.replace('<div id="lane"', '<div id="lane" data-shift', 1)
    return f"""<!doctype html><html><head><meta charset="utf-8">{fonts_html}
<style>html,body{{margin:0;width:1080px;height:1920px;background:{T['solid']};overflow:hidden}}
#top{{position:absolute;left:0;top:0;width:1080px;height:{fy}px;background:{T['bg']};overflow:hidden}}
#lane.lane-wide{{left:35px;width:1010px;height:{fy - 262 - 24}px}}
#lane.lane-wide[data-shift]{{height:{fy - 306 - 24}px}}
#lane.lane-demo{{height:618px}}
#lane[data-shift]{{top:306px;height:606px}}
#lane.lane-demo[data-shift]{{height:574px}}
#face{{position:absolute;left:0;top:{fy}px;width:1080px;height:{1920 - fy}px;object-fit:cover;object-position:50% {22 if fy > 960 else 30}%;filter:contrast(1.05) saturate(1.04)}}
{css(T)}</style></head><body>
<div id="top">{top}{hand}</div><img id="face" src="{'face_wide.png' if fy > 960 else 'face.png'}">{grade}
{FIT_JS}</body></html>"""
