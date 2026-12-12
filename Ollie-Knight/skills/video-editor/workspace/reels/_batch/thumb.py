#!/usr/bin/env python3
"""thumb.py <NN> [--t seconds] [--use x] [--out dir] [--style key] [--brand file] [--legacy] : the cover image for a reel, 1080 x 1920.
Default (brand family, thumbs/brand.py): the top half is a title, demo or quote card drawn in the reel's own look (its "style" in
takes.json: a, b, or custom / custom2 from brand_styles.json), the copy from BRAND_SCENES in thumbs/scenes.py. --style overrides the
look, --brand points at another brand_styles.json or brand.config.json. --legacy (or THUMB_LAYOUT=legacy) draws the older layouts:
Top half: the Claude mascot doing what the video is about, with a two line headline. Bottom half: the speaker, from the take.
Writes out/thumbs/reel-NN-thumb.png, reel-NN-faces.jpg (the frames to choose from) and reel-NN-thumb-check.jpg
(the cover, then how the profile grid crops it: 3:4 and square). Exit 1 if a check fails.
The top half comes from thumbs/scenes.py, written after reading the reel's transcript."""
import json, os, re, subprocess, sys
try:    # 2026-11-26: the system python3 may have no numpy; rerun under a Python that has it (the pipeline Python first)
    import numpy  # noqa: F401
except ModuleNotFoundError:
    import shutil as _sh
    for _py in (os.path.join(os.path.dirname(os.path.abspath(__file__)), ".venv-upgrade/bin/python3"), _sh.which("python3") or ""):   # the pipeline Python (doctor.sh --fix) has numpy
        if _py and os.path.exists(_py) and os.path.realpath(_py) != os.path.realpath(sys.executable):
            os.execv(_py, [_py] + sys.argv)
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent.parent
APP = ROOT / "ai-video-editor/app"
sys.path.insert(0, str(HERE)); sys.path.insert(0, str(HERE / "thumbs"))
import layout as L          # noqa: E402
import kit as K             # noqa: E402
from scenes import SCENES   # noqa: E402

import brand as B           # noqa: E402


def arg(name, default=None):
    return sys.argv[sys.argv.index(name) + 1] if name in sys.argv else default


N = __import__('re').match(r'\d+', sys.argv[1]).group()
TAKES = json.loads((HERE / "takes.json").read_text())
TAKE = TAKES[N]
PDIR = APP / "data/projects" / json.loads((ROOT / "raw" / TAKE["clip"] / "project.json").read_text())["id"]
RAW = PDIR / "source/raw.mp4"
# --out <dir>: write everything there (and the working files under <dir>/_work/NN) instead of out/thumbs and work/NN/thumb
OUT = Path(arg("--out")).resolve() if arg("--out") else HERE / "out/thumbs"; OUT.mkdir(parents=True, exist_ok=True)
WK = (OUT / "_work" / N) if arg("--out") else HERE / "work" / N / "thumb"; WK.mkdir(parents=True, exist_ok=True)
# the cover family: brand (default, drawn in the reel's own look) or legacy (the six older layouts). THUMB_LAYOUT=legacy switches it off.
# 2026-11-26: the DEVICE cover (thumbs/device.py, Ollie's pick) is the default. THUMB_LAYOUT=brand or --brand-card for the older
# title/demo/quote cards, THUMB_LAYOUT=legacy or --legacy for the mascot layouts.
_lay = os.environ.get("THUMB_LAYOUT", "")
FAMILY = ("legacy" if ("--legacy" in sys.argv or _lay == "legacy") else
          "brand" if ("--brand-card" in sys.argv or _lay == "brand" or "--style" in sys.argv) else "device")
PICKS = HERE / "thumbs/picks.json"
GRID = (240, 1680)      # the rows the profile grid keeps (3:4); the old square grid keeps 420 to 1500
TEXT_LANE = (36, 246, 1044, 952)   # everything on the title card stays inside what the profile grid keeps of the top half
NUMBERS = re.compile(r"\d|\b(zero|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|twenty|thirty|forty|fifty|hundred|thousand|million|dozen)s?\b", re.I)
FACE_CROP = (0.313, 0.143, 0.3544, 0.56)   # x, y, w, h of the take that fills the bottom half (1080 x 960), head high in the frame


def sh(*a, **k):
    return subprocess.run([str(x) for x in a], capture_output=True, **k)


def face_times():
    """Ten moments from the face scenes of the finished cut (take seconds)."""
    c = json.loads((HERE / "work" / N / "cuts.json").read_text())
    spans = [(a, b) for a, b, _, si in c["cuts"] if c["kinds"][si] == "head" and b - a > 1.0]
    total = sum(b - a - 0.6 for a, b in spans)
    out = []
    for i in range(10):
        x = total * (i + 0.5) / 10
        for a, b in spans:
            if x <= b - a - 0.6:
                out.append(round(a + 0.3 + x, 2)); break
            x -= b - a - 0.6
    return out


def grab(t, dst, w=1080, h=960):
    x, y, cw, ch = FACE_CROP
    sh("ffmpeg", "-v", "error", "-y", "-ss", f"{t:.2f}", "-i", RAW, "-frames:v", "1",
       "-vf", f"crop=iw*{cw}:ih*{ch}:iw*{x}:ih*{y},scale={w}:{h}:flags=lanczos", dst)


def sharpness(png):
    import numpy as np
    r = sh("ffmpeg", "-v", "error", "-i", png, "-vf", "crop=iw*0.4:ih*0.5:iw*0.3:ih*0.15,scale=216:240,format=gray", "-f", "rawvideo", "-")
    g = np.frombuffer(r.stdout, dtype=np.uint8).astype(float).reshape(240, 216)
    return float(np.var(g[1:-1, 1:-1] * 4 - g[:-2, 1:-1] - g[2:, 1:-1] - g[1:-1, :-2] - g[1:-1, 2:]))


FONT = '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Anton&family=Inter:wght@500;700;800&family=Poppins:wght@700;800&family=Instrument+Serif:ital@1&family=Silkscreen:wght@700&family=JetBrains+Mono:wght@500&display=block">'
SPARK = (HERE / "thumbs/assets/claude-spark.svg").read_text()


def fit(text, cap, width, k=0.46):
    return int(min(cap, width / (k * max(1, len(text)))))


def sticker(word, size, top, rot=-4, tid="label"):
    """The tilted orange label: white condensed capitals, ink outline, hard offset shadow, like a printed sticker."""
    return (f'<div style="position:absolute;left:0;top:{top}px;width:1080px;display:flex;justify-content:center;transform:rotate({rot}deg)">'
            f'<div id="{tid}" data-safe style="background:{K.ORANGE};color:#fff;font-family:Anton;font-size:{size}px;line-height:1;padding:{size * .1:.0f}px {size * .28:.0f}px {size * .06:.0f}px;'
            f'border:7px solid {K.INK};border-radius:14px;box-shadow:10px 12px 0 {K.INK};letter-spacing:0.01em;white-space:nowrap">{word}</div></div>')


def card_slam(sc):
    """Text led card: kicker, mascot peeking over a tilted label, one huge word. Paper or night background."""
    night = sc.get("style") == "night"
    ink, bg = ("#FFFFFF", K.NIGHT) if night else (K.INK, K.CREAM)
    big = fit(sc["big"], 250, 950)
    lab = fit(sc["label"], 170, 640)
    y_k, y_m, y_l = 256, 352, 486
    y_b = y_l + round(lab * 1.3) + 34
    big = min(big, 944 - y_b)
    keep = [(60, y_k, 1020, y_b + big)]
    deco = K.stars(1080, 960) if night else K.confetti(1080, 960, keep)
    glow = f'<div style="position:absolute;left:140px;top:300px;width:800px;height:520px;background:radial-gradient(closest-side, rgba(217,119,87,.35), rgba(217,119,87,0))"></div>' if night else ""
    return bg, (f'<svg style="position:absolute;left:0;top:0" width="1080" height="960">{deco}</svg>{glow}'
                f'<div class="t" style="top:{y_k}px;font-size:{fit(sc["kicker"], 104, 900)}px;color:{ink}"><span id="kicker" data-safe>{sc["kicker"]}</span></div>'
                f'<svg style="position:absolute;left:{540 - 8 * 24}px;top:{y_m}px;filter:drop-shadow(0 14px 18px rgba(0,0,0,.35))" width="{16 * 24}" height="{11 * 24}">{K.pixel_mascot(24, sc.get("arms", "up"))}</svg>'
                + sticker(sc["label"], lab, y_l)
                + f'<div class="t" style="top:{y_b}px;font-size:{big}px;color:{ink}"><span id="big" data-safe>{sc["big"]}</span></div>')


def card_show(sc, n):
    """Proof led card: kicker and headline, then a real frame of the reel's own demo on a tilted card, the mascot standing on it, a label on its corner."""
    night = sc.get("style", "night") == "night"
    ink, bg = ("#FFFFFF", K.NIGHT) if night else (K.INK, K.CREAM)
    src, t, crop = sc["demo"]
    if t <= 1:   # a share of the capture's length
        t *= float(sh("ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", HERE / "caps" / n / src, text=True).stdout.strip() or 0)
    sh("ffmpeg", "-v", "error", "-y", "-ss", f"{t:.2f}", "-i", HERE / "caps" / n / src, "-frames:v", "1", "-vf", f"crop={crop},scale=1520:-2:flags=lanczos", WK / "demo.png")
    big = fit(sc["big"], 132, 960)
    y_k, y_b = 254, 254 + 92
    y_c = y_b + big + 112
    ch = 950 - y_c - 40
    cw = 780
    deco = K.stars(1080, 960) if night else K.confetti(1080, 960, [(100, y_k, 980, 950)])
    glow = '<div style="position:absolute;left:90px;top:420px;width:900px;height:560px;background:radial-gradient(closest-side, rgba(70,110,255,.45), rgba(70,110,255,0))"></div>' if night else ""
    u = 11
    return bg, (f'<svg style="position:absolute;left:0;top:0" width="1080" height="960">{deco}</svg>{glow}'
                f'<div class="t" style="top:{y_k}px;font-size:84px;color:{K.ORANGE}"><span id="kicker" data-safe>{sc["kicker"]}</span></div>'
                f'<div class="t" style="top:{y_b}px;font-size:{big}px;color:{ink}"><span id="big" data-safe>{sc["big"]}</span></div>'
                f'<div style="position:absolute;left:{(1080 - cw) // 2}px;top:{y_c}px;width:{cw}px;height:{ch}px;transform:rotate(-2.5deg);border-radius:26px;overflow:hidden;'
                f'border:6px solid #fff;box-shadow:0 30px 70px rgba(0,0,0,.55), 0 6px 14px rgba(0,0,0,.4);background:#fff"><img src="demo.png" style="width:100%;height:100%;object-fit:cover;object-position:top"></div>'
                f'<svg style="position:absolute;left:{(1080 + cw) // 2 - 16 * u - 50}px;top:{y_c - 11 * u + 10}px;filter:drop-shadow(0 10px 12px rgba(0,0,0,.45))" width="{16 * u}" height="{11 * u}">{K.pixel_mascot(u, "wave")}</svg>'
                + f'<div style="position:absolute;left:{(1080 - cw) // 2 - 30}px;top:{y_c + ch - 96}px;transform:rotate(-7deg)">'
                  f'<div id="label" data-safe style="background:{K.ORANGE};color:#fff;font-family:Anton;font-size:76px;line-height:1;padding:8px 22px 4px;border:6px solid {K.INK};border-radius:12px;box-shadow:8px 9px 0 {K.INK};white-space:nowrap">{sc["label"]}</div></div>')

def demo_png(sc, n):
    src, t, crop = sc["demo"]
    if t <= 1:
        t *= float(sh("ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", HERE / "caps" / n / src, text=True).stdout.strip() or 0)
    sh("ffmpeg", "-v", "error", "-y", "-ss", f"{t:.2f}", "-i", HERE / "caps" / n / src, "-frames:v", "1", "-vf", f"crop={crop},scale=1520:-2:flags=lanczos", WK / "demo.png")


SPARK_FILL = None


def spark_tile(size, x, y, glow=None, bg="#F5F1E8", rot=0):
    global SPARK_FILL
    SPARK_FILL = SPARK.replace("<svg ", "<svg style=\"width:100%;height:100%\" ", 1)
    g = f"box-shadow:0 0 0 5px rgba(255,255,255,.14), 0 0 70px 14px {glow};" if glow else "box-shadow:0 10px 26px rgba(0,0,0,.35);"
    return (f'<div style="position:absolute;left:{x}px;top:{y}px;width:{size}px;height:{size}px;border-radius:{size * .24:.0f}px;background:{bg};display:flex;align-items:center;justify-content:center;'
            f'transform:rotate({rot}deg);{g}"><div style="width:{size * .64:.0f}px;height:{size * .64:.0f}px">{SPARK_FILL}</div></div>')


def card_prompt(sc, n):
    """Dark and quiet: a headline with one italic serif word in orange and an underlined second line, the Spark, and the command typed into a prompt box.
    The speaker sits in a rounded card on the same black. (After champmack.)"""
    l1, l2 = sc["l1"], sc["l2"]
    s2 = fit(re.sub(r"<[^>]+>", "", l2), 122, 940, 0.56)
    y1, y2 = 262, 262 + 86
    yb = y2 + s2 + 96
    return "#050506", (
        '<div style="position:absolute;inset:0;background-image:radial-gradient(rgba(255,255,255,.13) 1.6px, transparent 1.7px);background-size:26px 26px"></div>'
        f'<div class="t" style="top:{y1}px;font-family:Inter;font-weight:700;font-size:66px;color:#fff;letter-spacing:-0.02em"><span id="kicker" data-safe>{l1}</span></div>'
        f'<div class="t" style="top:{y2}px;font-family:Inter;font-weight:800;font-size:{s2}px;color:#fff;letter-spacing:-0.035em"><span id="big" data-safe style="border-bottom:10px solid {K.ORANGE};padding-bottom:10px;height:auto">{l2}</span></div>'
        + spark_tile(118, 481, yb - 0, bg="transparent").replace("box-shadow:0 10px 26px rgba(0,0,0,.35);", "")
        + f'<div style="position:absolute;left:110px;top:{yb + 150}px;width:860px;height:{min(190, 940 - yb - 150)}px;border-radius:34px;background:#fff;box-shadow:0 0 0 6px rgba(255,255,255,.12), 0 30px 60px rgba(0,0,0,.6)">'
          f'<div id="label" data-safe style="position:absolute;left:46px;top:30px;font-family:\'JetBrains Mono\';font-weight:500;font-size:56px;color:#1B1B1E;white-space:nowrap">{sc["cmd"]}<span style="color:{K.ORANGE}">|</span></div>'
          f'<div style="position:absolute;right:34px;bottom:26px;width:66px;height:66px;border-radius:18px;background:{K.ORANGE};color:#fff;font-family:Inter;font-weight:800;font-size:44px;display:flex;align-items:center;justify-content:center">&uarr;</div></div>'
    ), "inset"


def card_icons(sc, n):
    """Loud and friendly: a rounded white headline, the second line on a bright pill, and two glowing app tiles (the Spark and the thing it works on)
    with the mascot between them. Navy with a blue glow. (After nateherkai.)"""
    l1, l2 = sc["l1"], sc["l2"]
    s1 = fit(l1, 132, 960, 0.6)
    s2 = fit(l2, 100, 860, 0.6)
    y1 = 250
    y2 = y1 + s1 + 14
    yt = y2 + round(s2 * 1.5) + 44
    size = min(250, 946 - yt)
    blue = "#1E7BFF"
    emoji = (f'<div style="position:absolute;left:{1080 - 150 - size}px;top:{yt}px;width:{size}px;height:{size}px;border-radius:{size * .24:.0f}px;background:linear-gradient(160deg,#1B2B5C,#0B1330);'
             f'display:flex;align-items:center;justify-content:center;font-size:{size * .58:.0f}px;transform:rotate(5deg);box-shadow:0 0 0 5px rgba(255,255,255,.14), 0 0 70px 14px rgba(30,123,255,.75)">{sc["emoji"]}</div>')
    u = 9
    return "#050A1E", (
        f'<div style="position:absolute;left:40px;top:330px;width:1000px;height:700px;background:radial-gradient(closest-side, rgba(30,123,255,.55), rgba(30,123,255,0))"></div>'
        f'<div class="t" style="top:{y1}px;font-family:Poppins;font-weight:800;font-size:{s1}px;color:#fff;letter-spacing:-0.03em;text-shadow:0 6px 0 rgba(0,0,0,.35)"><span id="kicker" data-safe>{l1}</span></div>'
        f'<div style="position:absolute;left:0;top:{y2}px;width:1080px;display:flex;justify-content:center"><div id="big" data-safe style="background:{blue};color:#fff;font-family:Poppins;font-weight:800;font-size:{s2}px;'
        f'line-height:1;padding:{s2 * .2:.0f}px {s2 * .34:.0f}px;border-radius:{s2 * .3:.0f}px;letter-spacing:-0.03em;white-space:nowrap;box-shadow:0 0 0 5px rgba(255,255,255,.9), 0 0 50px rgba(30,123,255,.9)">{l2}</div></div>'
        + spark_tile(size, 150, yt, glow="rgba(217,119,87,.8)", rot=-5)   # the Spark stays as issued: clay on ivory, never recoloured
        + emoji
        + f'<svg style="position:absolute;left:{540 - 8 * u}px;top:{yt + size - 11 * u - 6}px;filter:drop-shadow(0 8px 10px rgba(0,0,0,.5))" width="{16 * u}" height="{11 * u}">{K.pixel_mascot(u, "up")}</svg>'
    ), "full"


def card_highlight(sc, n):
    """Light and newsy: a real frame of the demo floating on top with a glow, line one on a coloured highlight bar, line two in a pixel face.
    The speaker sits under an arch on the same soft gradient. (After ohyesinvest.)"""
    demo_png(sc, n)
    l1, l2 = sc["l1"], sc["l2"]
    s1 = fit(l1, 96, 880, 0.47)
    s2 = fit(l2, 74, 940, 0.82)
    yc, ch = 262, 372
    y1 = yc + ch + 44
    y2 = y1 + round(s1 * 1.22) + 22
    bar = sc.get("bar", "#2F6BFF")
    return "linear-gradient(180deg,#B9C3E8 0%,#E9ECF8 46%,#FFFFFF 100%)", (
        f'<div style="position:absolute;left:150px;top:{yc}px;width:780px;height:{ch}px;border-radius:18px;overflow:hidden;transform:perspective(1400px) rotateX(9deg);'
        f'box-shadow:0 0 90px 10px rgba(255,214,140,.75), 0 30px 50px rgba(40,50,90,.35);background:#fff"><img src="demo.png" style="width:100%;height:100%;object-fit:cover;object-position:top"></div>'
        + spark_tile(120, 800, yc + ch - 150, glow="rgba(255,205,130,.95)", rot=6)
        + f'<div style="position:absolute;left:0;top:{y1}px;width:1080px;display:flex;justify-content:center"><div id="kicker" data-safe style="background:{bar};color:#fff;font-family:Anton;font-size:{s1}px;line-height:1;'
          f'padding:{s1 * .12:.0f}px {s1 * .2:.0f}px {s1 * .06:.0f}px;white-space:nowrap;letter-spacing:.01em">{l1}</div></div>'
        + f'<div class="t" style="top:{y2}px;font-family:Silkscreen;font-weight:700;font-size:{s2}px;color:#0E0E10;letter-spacing:-0.02em"><span id="big" data-safe>{l2}</span></div>'
    ), "arch"


def card_editorial(sc, n):
    """Calm and premium: cream, a tight black headline set left, and up to three short points with ticks beside the mascot.
    (After heyshrutimishra.)"""
    l1, l2 = sc["l1"], sc["l2"]
    s = min(fit(l1, 150, 900, 0.56), fit(l2, 150, 900, 0.56))
    y1 = 258
    yl = y1 + round(s * 1.96) + 44
    items = "".join(
        f'<div id="li{i}" data-safe style="position:absolute;left:96px;top:{yl + i * 84}px;display:flex;align-items:center;gap:20px;font-family:Inter;font-weight:700;font-size:46px;color:#16161A;white-space:nowrap">'
        f'<span style="width:52px;height:52px;border-radius:14px;background:{K.ORANGE};color:#fff;display:flex;align-items:center;justify-content:center;font-size:34px">&#10003;</span>{t}</div>'
        for i, t in enumerate(sc.get("points", [])[:3]))
    u = 17
    return "#F6F1E7", (
        f'<div style="position:absolute;left:90px;top:{y1}px;font-family:Inter;font-weight:800;font-size:{s}px;line-height:.98;letter-spacing:-0.05em;color:#111114;white-space:nowrap">'
        f'<span id="kicker" data-safe style="display:block">{l1}</span><span id="big" data-safe style="display:block">{l2}</span></div>' + items
        + f'<svg style="position:absolute;left:{1080 - 16 * u - 90}px;top:{946 - 11 * u}px;filter:drop-shadow(0 12px 14px rgba(0,0,0,.25))" width="{16 * u}" height="{11 * u}">{K.pixel_mascot(u, "wave")}</svg>'
    ), "full"


CARDS = {"prompt": card_prompt, "icons": card_icons, "highlight": card_highlight, "editorial": card_editorial}


def build(n, sc, key, fails):
    lay = sc.get("layout", "slam")
    if lay in CARDS:
        bg, top, bottom = CARDS[lay](sc, n)
    else:
        (bg, top), bottom = (card_show(sc, n) if lay == "show" else card_slam(sc)), "full"
    solid = bg if bg.startswith("#") else "#FFFFFF"
    face_css = {"full": "left:0;top:960px;width:1080px;height:960px",
                "inset": "left:70px;top:1010px;width:940px;height:760px;border-radius:44px;box-shadow:0 0 0 5px rgba(255,255,255,.1)",
                "arch": "left:50px;top:1000px;width:980px;height:920px;border-radius:260px 260px 0 0"}[bottom]
    tag = "" if lay in ("prompt", "icons", "highlight") else (f'<div id="tag" style="position:absolute;right:44px;top:262px;width:74px;height:74px;border-radius:18px;background:#F5F1E8;display:flex;align-items:center;justify-content:center;'
           f'box-shadow:0 6px 16px rgba(0,0,0,.3)"><div style="width:50px;height:50px">{SPARK_FILL}</div></div>') if sc.get("claude") else ""
    html = f"""<!doctype html><html><head><meta charset="utf-8">{FONT}
<style>html,body{{margin:0;width:1080px;height:1920px;background:{bg};overflow:hidden}}
#top{{position:absolute;left:0;top:0;width:1080px;height:960px;background:{bg};overflow:hidden}}
.t{{position:absolute;left:0;width:1080px;text-align:center;font-family:Anton;line-height:1;white-space:nowrap;letter-spacing:0.005em}}
.t span{{display:inline-block;line-height:1;height:1em;overflow:visible}}
.t em{{font-family:"Instrument Serif";font-style:italic;font-weight:400;color:{K.ORANGE};letter-spacing:0;font-size:1.18em}}
#low{{position:absolute;left:0;top:960px;width:1080px;height:960px;background:{solid}}}
#face{{position:absolute;{face_css};object-fit:cover;object-position:50% 30%;filter:contrast(1.07) saturate(1.06)}}
#shade{{position:absolute;left:0;top:960px;width:1080px;height:960px;background:radial-gradient(900px 760px at 50% 42%, rgba(0,0,0,0) 55%, rgba(0,0,0,.28) 100%);display:{"block" if bottom == "full" else "none"}}}</style></head><body>
<div id="top">{top}{tag}</div><div id="low"></div><img id="face" src="face.png"><div id="shade"></div></body></html>"""
    return shoot(n, sc, key, lay, html, fails)


def shoot(n, sc, key, lay, html, fails, grain=9):
    """Screenshot the page, add the grain, run the checks (fonts, crop, words, numbers, dashes, overlaps), write the check sheet."""
    (WK / f"page-{key}.html").write_text(html)
    raw, png = WK / f"raw-{key}.png", OUT / f"reel-{n}-thumb-{key}.png"
    r = sh("node", HERE / "thumbs/shot.mjs", WK / f"page-{key}.html", raw, text=True)
    if r.returncode or not raw.exists():
        raise SystemExit("the browser did not draw the page: " + (r.stderr or "")[-300:])
    # one film grain over the whole picture, so the drawn half and the filmed half sit in the same space
    sh("ffmpeg", "-v", "error", "-y", "-i", raw, "-vf", f"noise=c0s={grain}:c0f=u,format=rgb24", "-frames:v", "1", png)
    boxes = json.loads(r.stdout.strip().splitlines()[-1])
    for b in boxes:
        if b.get("famLoaded") is False:
            fails.append(f"{key} {b['id']}: font '{b.get('fam')}' did not load (a system font was drawn instead)")
    if lay.startswith("brand"):
        words = " ".join(B.words_of(sc))
    else:
        words = re.sub(r"<[^>]+>", "", " ".join(str(sc.get(k, "")) for k in ("kicker", "label", "big", "l1", "l2")))
    if len(sc.get("points", [])) > 3 or any(len(p.split()) > 3 for p in sc.get("points", [])):
        fails.append(f"{key}: at most three points of three words each")
    words_all = words + " " + " ".join(sc.get("points", [])) + " " + str(sc.get("cmd", ""))
    if NUMBERS.search(words_all) and not NUMBERS.search(words):
        fails.append(f"{key}: a number is on the card: '{words_all}'")
    if NUMBERS.search(words):
        fails.append(f"{key}: a number is on the card: '{words}'")
    if re.search("[\u2013\u2014]", words):
        fails.append(f"{key}: a long dash is on the card")
    if len(words.split()) > 6:
        fails.append(f"{key}: {len(words.split())} words on the card, the limit is six")
    x0, y0, x1, y1 = TEXT_LANE
    for b in boxes:
        if not b["font"]:
            fails.append(f"{key} {b['id']}: font did not load")
        if b["x0"] < x0 or b["x1"] > x1 or b["y0"] < y0 or b["y1"] > y1:
            fails.append(f"{key} {b['id']} '{b['text']}' sits at x {b['x0']:.0f}..{b['x1']:.0f}, y {b['y0']:.0f}..{b['y1']:.0f}, outside the area the grid keeps ({x0}..{x1}, {y0}..{y1})")
    by = {b["id"]: b for b in boxes}
    for p, q in (("kicker", "label"), ("kicker", "big"), ("label", "big")):
        if p in by and q in by and lay in ("slam", "brand-title"):
            if by[p]["y1"] > by[q]["y0"] + 14 and by[q]["y1"] > by[p]["y0"] + 14 and by[p]["x1"] > by[q]["x0"] and by[q]["x1"] > by[p]["x0"]:
                fails.append(f"{key}: {p} and {q} overlap")
    sh("ffmpeg", "-v", "error", "-y", "-i", png, "-filter_complex",
       "[0]split=3[a][b][c];[a]scale=405:720[a1];[b]crop=1080:1440:0:240,scale=540:720[b1];[c]crop=1080:1440:0:240,scale=120:160,pad=240:720:60:280:color=white[c1];[a1][b1][c1]hstack=3",
       "-frames:v", "1", OUT / f"reel-{n}-thumb-{key}-check.jpg")
    return png


def look_key():
    """The look a cover is drawn in: --style, else the reel's "style" in takes.json, else the first look of a brand file, else styles.style_for."""
    if arg("--style"):
        return arg("--style")
    looks, _meta = B.load_brand(arg("--brand"))
    if arg("--brand") and looks:      # an explicit brand file wins over the reel's own style
        return next(iter(looks))
    s = str(TAKE.get("style", "")).lower()
    if s:
        return s
    if looks:
        return next(iter(looks))
    import styles as ST
    return ST.style_for(N, TAKES)


def build_brand(n, sc, key, fails, T, fonts_html):
    """One cover of the brand family: grab the demo frame (if the card has one), write the page, shoot and check it."""
    lay = sc.get("brand", "title")
    demo = None
    if not sc.get("demo") and lay == "title":    # 2026-11-24, Ollie: show the real demo on the cover, full width, nothing cut off
        try:
            from fixes import TUNE
            hs = TUNE.get(n, {}).get("hook_scene")
        except Exception:   # noqa: BLE001
            hs = None
        import styles as ST
        pc = ST.GEO["full"].get("panel")
        for cand in ([f"f{hs}.mp4"] if hs else []) + sorted(p.name for p in (HERE / "caps" / n).glob("f*.mp4")):
            if pc and (HERE / "caps" / n / cand).exists():
                sc = {**sc, "demo": (cand, 0.72, f"{pc[2] - pc[0]}:{pc[3] - pc[1]}:{pc[0]}:{pc[1]}")}
                break
    if sc.get("demo") and lay in ("title", "demo"):
        src, t, crop = sc["demo"]
        if lay == "title" and sc.get("crop_title"):
            crop = sc["crop_title"]
        if t <= 1:
            t *= float(sh("ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", HERE / "caps" / n / src, text=True).stdout.strip() or 0)
        dpng = WK / f"demo-{key}.png"
        sh("ffmpeg", "-v", "error", "-y", "-ss", f"{t:.2f}", "-i", HERE / "caps" / n / src, "-frames:v", "1", "-vf", f"crop={crop},scale=1520:-2:flags=lanczos", dpng)
        if not dpng.exists():
            fails.append(f"{key}: no demo frame from caps/{n}/{src}")
        else:
            cw, ch = (int(v) for v in crop.split(":")[:2])
            demo = (dpng.name, cw / ch)
    elif lay in ("title", "demo"):
        fails.append(f"{key}: a {lay} card needs a real demo frame (demo field)")
    if demo and lay == "title":    # the face band under a full width box is short (530 px): a wider take so the whole head shows
        x, y, cw, ch = FACE_CROP
        hr = json.loads((HERE / "work" / n / "cuts.json").read_text())["head_row"]
        ww = 0.62; hh = ww * (530 / 1080) * (16 / 9)
        src_t = json.loads(PICKS.read_text()).get(n) if PICKS.exists() else None
        sh("ffmpeg", "-v", "error", "-y", "-ss", f"{src_t or FACE_T:.2f}", "-i", RAW, "-frames:v", "1",
           "-vf", f"crop=iw*{ww}:ih*{hh:.4f}:iw*{0.5 - ww / 2 + (x + cw / 2 - 0.5):.4f}:ih*{max(0.0, hr - 0.05):.4f},scale=1080:530:flags=lanczos", WK / "face_wide.png")
    html = B.page(sc, T, demo, fonts_html)
    return shoot(n, sc, key, "brand-" + lay, html, fails, grain=6)


def main_device():
    """The DEVICE cover: the sharpest face frame of the cut (or thumbs/picks.json / --t), full resolution, cut out by device.py."""
    import device as DV
    times = face_times()
    for i, t in enumerate(times):
        grab(t, WK / f"f{i}.png", 432, 384)
    sh("ffmpeg", "-v", "error", "-y", "-pattern_type", "glob", "-i", str(WK / "f?.png"), "-vf", "tile=5x2", "-frames:v", "1", OUT / f"reel-{N}-faces.jpg")
    picks = json.loads(PICKS.read_text()) if PICKS.exists() else {}
    if "--t" in sys.argv:
        picks[N] = float(sys.argv[sys.argv.index("--t") + 1]); PICKS.write_text(json.dumps(picks, indent=1))
    t = picks.get(N) or max(times, key=lambda x: sharpness(WK / f"f{times.index(x)}.png"))
    full = WK / "face_full.jpg"
    sh("ffmpeg", "-v", "error", "-y", "-ss", f"{t:.2f}", "-i", RAW, "-frames:v", "1", "-q:v", "2", full)
    out = OUT / f"reel-{N}-thumb.png"
    fails = DV.build(N, full, out, WK)
    if out.exists():    # the check sheet: the cover, then what the profile grid keeps (3:4)
        sh("ffmpeg", "-v", "error", "-y", "-i", out, "-filter_complex",
           f"[0]scale=540:960[a];[0]crop=1080:{GRID[1] - GRID[0]}:0:{GRID[0]},scale=540:-2,pad=540:960:0:(oh-ih)/2:white[b];[a][b]hstack",
           OUT / f"reel-{N}-thumb-check.jpg")
    for f in fails:
        print("  FAIL", f)
    print(f"THUMB {N}: {'PASS' if not fails else 'FAIL'} device cover {out.name} (face at {t:.2f} s)")
    sys.exit(1 if fails else 0)


def main():
    if FAMILY == "device":
        return main_device()
    if FAMILY == "brand":
        from scenes import BRAND_SCENES, brand_fallback
        opts = BRAND_SCENES.get(N) or brand_fallback(SCENES.get(N))
    else:
        opts = SCENES.get(N)
    if not opts:
        raise SystemExit(f"reel {N}: no thumbnail yet. Read the transcript, then add an entry to thumbs/scenes.py.")
    fails = []
    times = face_times()
    for i, t in enumerate(times):
        grab(t, WK / f"f{i}.png", 432, 384)
    sh("ffmpeg", "-v", "error", "-y", "-pattern_type", "glob", "-i", str(WK / "f?.png"), "-vf", "tile=5x2", "-frames:v", "1", OUT / f"reel-{N}-faces.jpg")
    picks = json.loads(PICKS.read_text()) if PICKS.exists() else {}
    if "--t" in sys.argv:
        picks[N] = float(sys.argv[sys.argv.index("--t") + 1]); PICKS.write_text(json.dumps(picks, indent=1))
    t = picks.get(N) or max(times, key=lambda x: sharpness(WK / f"f{times.index(x)}.png"))
    print("frames to choose from (left to right, top row first):", times, "| using", t)
    grab(t, WK / "face.png")
    global FACE_T
    FACE_T = t
    head_top = 960 + (json.loads((HERE / "work" / N / "cuts.json").read_text())["head_row"] - FACE_CROP[1]) / FACE_CROP[3] * 960
    if not (980 <= head_top <= 1300):
        fails.append(f"the head sits at y {head_top:.0f}: it must start between 980 and 1300 so the face survives the grid crop")
    if FAMILY == "brand":
        T = B.tokens(look_key(), arg("--brand"))
        fonts_html, local, remote = B.font_head(T)
        print(f"look {T['key_name']} ({T['tone']}, motif {T['motif']}); fonts local {local}, from Google {remote}")
        made = [build_brand(N, sc, "abcdefghijkl"[i], fails, T, fonts_html) for i, sc in enumerate(opts)]
    else:
        made = [build(N, sc, "abcdefghijkl"[i], fails) for i, sc in enumerate(opts)]
    pick = sys.argv[sys.argv.index("--use") + 1] if "--use" in sys.argv else "a"
    sh("cp", OUT / f"reel-{N}-thumb-{pick}.png", OUT / f"reel-{N}-thumb.png")
    for f in fails:
        print("  FAIL", f)
    print(f"THUMB {N}: {'PASS' if not fails else 'FAIL'} options {[p.name for p in made]}, using {pick}")
    sys.exit(1 if fails else 0)


main()
