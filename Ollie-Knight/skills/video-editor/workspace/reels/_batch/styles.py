"""The reel brand styles (chosen by Ollie on 2026-11-17: "i like b and a, rotate through them both").
Single source of truth for the styled path: build_style.py draws with it, qc_style.py checks against it.
Tokens come from .swarm/2026-11-17-brand-video-style/palettes.json and variations/<a|b>/theme.json + extra.css.

  a  classic burnt orange #C45200 on cream. Face scenes light, demo scenes warm charcoal. Signature: the pen stroke.
     Bricolage Grotesque / Instrument Serif italic / DM Sans.
  b  deep rust #B5451B on deep teal, dark all the way through. Signature: the ember dot.
     Archivo / Playfair Display italic / Manrope.

Scene kinds of the styled path (1080 x 1920):
  hook     two line title, small demo card, caption line, Ollie cut out below on the style's backdrop
  split    demo card with border, glow and a label tag, caption line, Ollie cut out below on a rounded panel
  demo     dark backdrop, the demo card large, caption under it, no face
  caption  face full frame in the real room (a: soft scrim, b: teal dusk grade), caption on the chest
  cta      tight face, "comment" in italic serif above the keyword in quotes with a glow
"""
import json
import os
from pathlib import Path

W, H = 1080, 1920
SAFE = (48, 240, 1032, 1470)
# 2026-12-04 multi-platform (Instagram Reels, TikTok, YouTube Shorts; brand/safe_zones.json, work/_remake/safezones.py): the UNION of
# the three interfaces. Was (35, 220, 1045, 1470): top 220 -> 240 (TikTok tabs, Shorts search), sides 35 -> 48 (TikTok/Shorts text
# margin); the bottom stays 1470 (Instagram's 450 px is the deepest). Ollie: nothing important under any platform's buttons or caption.
# 2026-11-22, Ollie's safe zone diagram: 220 px top, 450 px bottom, 35 px each side, and the button column (100 px wide plus the
# 35 px margin) from y ~1160 down. Text, captions and the focus of any showcase stay inside; backgrounds may use the whole frame.
# Instagram Reels interface over a 1080 x 1920 frame (2026-11-21): top bar to y ~200, the like/comment/share/save/audio column at
# x > ~950 from y ~1100 down, the profile icon, name, caption and audio line across the bottom from y ~1540. A face never goes there.
IG_UI = {"top": 220, "rail_x": 945, "rail_y": 1160, "bottom": 1470, "side": 35}
# the right button column of EVERY platform, (x_from, y_from): a box is clear only when it is left of x_from or above y_from for each.
# TikTok (180 px wide from y 780), YouTube Shorts (230 px wide from y 1130), Instagram (IG_UI above). Values: brand/safe_zones.json.
RAILS = ((900, 780), (850, 1130), (IG_UI["rail_x"], IG_UI["rail_y"]))


def rail_left(y0, y1):
    """The x where the first platform button column starts for anything spanning rows y0..y1 (SAFE's right edge when none)."""
    return min([SAFE[2]] + [x for x, y in RAILS if y < y1])


def lane_x(y0, y1, centred=True):
    """A text lane (x0, x1) for rows y0..y1 (caption ink is about cap_y +/- 44) inside SAFE and clear of every rail; centred lanes stay symmetric round the frame centre."""
    r = rail_left(y0, y1)
    return (max(SAFE[0], W - r), r) if centred else (SAFE[0], r)


def clear_of_rails(b, pad=0):
    """True when box (x0, y0, x1, y1) is clear of every platform's button column."""
    return all(b[2] <= x - pad or b[3] <= y - pad for x, y in RAILS)


def in_safe(b, pad=0):
    """True when box (x0, y0, x1, y1) sits inside the safe zone: the safe frame minus the notch for Instagram's button column."""
    if b[0] < SAFE[0] - pad or b[2] > SAFE[2] + pad or b[1] < SAFE[1] - pad or b[3] > SAFE[3] + pad:
        return False
    return all(b[2] <= x + pad or b[3] <= y - pad for x, y in RAILS)
SRC_W, SRC_H = 2304, 1296            # the camera take
SRC_CX = (0.332 + 0.3164 / 2) * SRC_W  # where Ollie sits in the take (same centre as layout.HEAD_CROP)
BASE_K = H / SRC_H                   # take pixels to output pixels when the take fills the height

STYLES = {
    "a": {
        "name": "Ember (classic burnt orange, calm)",
        "fonts": {
            "url": "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,700;12..96,800&family=Instrument+Serif:ital@0;1&family=DM+Sans:opsz,wght@9..40,600;9..40,700;9..40,800&display=block",
            "title": "Bricolage Grotesque", "serif": "Instrument Serif", "sans": "DM Sans", "number": "Bricolage Grotesque", "label": "DM Sans",
        },
        "c": {
            "brand": "#C45200", "brandInk": "#FFFFFF", "accent1": "#D8C4A3", "accent2": "#2A2826",
            "light": "#F6EFE3", "light2": "#EADFCB", "lightInk": "#1C1917", "lightMuted": "#8A8176",
            "dark": "#171513", "dark2": "#24211E", "darkInk": "#FBF6EE", "darkMuted": "#A39A8E",
            "cardBorder": "#C45200", "glow": "#C45200", "chipBg": "#FFFAF2", "chipInk": "#1C1917", "chipLabel": "#5E564C",
            "chipBorder": "#D8C4A3", "numberInk": "#C45200", "panelFill": "#E6D7BC", "panelBorder": "#CDB68F",
            "labelBg": "#D8C4A3", "labelInk": "#2A2826", "key": "#A84600", "keyOnDark": "#FF8A3D", "motif": "#C45200",
            "ctaWord": "#FBF6EE", "ctaLead": "#FBF6EE", "ctaStroke": "#FF8A3D", "frameLine": "#C45200",
        },
        "radius": {"card": 40, "box": 12, "chip": 40, "panel": 60, "label": 12}, "border": 3,
        "glow": {"strength": 0.42, "size": 80},
        "title": {"size": 92, "weight": 800, "tracking": "-0.03em", "stretch": "100%", "l2size": 112, "l2weight": 400, "tilt": -1.5, "gap": 34, "l2pad": "8px 40px 18px"},
        "caption": {"size": 60, "weight": 700, "tracking": "-0.015em", "keyWeight": 400, "keyScale": 1.3, "keyStroke": "1.3px",
                    "shadowDark": "0 4px 22px rgba(0,0,0,0.8), 0 1px 3px rgba(0,0,0,0.7)"},
        "number": {"size": 240, "weight": 800, "unit": 84, "label": 44, "labelWeight": 700, "labelCase": "none", "labelTrack": "0", "stretch": "100%"},
        "cta": {"word": 250, "wordWeight": 800, "lead": 120, "leadWeight": 400, "stretch": "100%", "scrim": 0.7},
        "label": {"size": 32, "weight": 800, "tracking": "0.14em", "pad": "14px 34px"},
        # which backdrop each scene kind sits on
        "tone": {"hook": "light", "split": "light", "demo": "dark", "full": "dark", "caption": "dark", "cta": "dark"},
        "motif": "stroke",                     # pen stroke under the key word, the number and the CTA word; pen flicks by the title
        "rim": None,                           # no glow rim on the cut out
        "shadow": 0.16,                        # soft shadow behind the cut out on cream
        "look": ("clean-commercial", 0.6),     # library look on the camera footage only (the brand colours stay exact)
        "music": "holizna-dear-mr-super-computer",
    },
    "b": {
        "name": "Ember night (deep rust on deep teal)",
        "fonts": {
            "url": "https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@100..125,600..900&family=Playfair+Display:ital,wght@1,500..700&family=Manrope:wght@600;700;800&display=block",
            "title": "Archivo", "serif": "Playfair Display", "sans": "Manrope", "number": "Archivo", "label": "Archivo",
        },
        "c": {
            "brand": "#B5451B", "brandInk": "#FFFFFF", "accent1": "#0B5563", "accent2": "#BFE3E0",
            "light": "#F4F1EC", "light2": "#E4DED3", "lightInk": "#0E1B21", "lightMuted": "#7C898C",
            "dark": "#0B1A20", "dark2": "#12262E", "darkInk": "#F5F7F6", "darkMuted": "#8FA3A8",
            "cardBorder": "#B5451B", "glow": "#F0652E", "chipBg": "#0B5563", "chipInk": "#FFFFFF", "chipLabel": "#BFE3E0",
            "chipBorder": "rgba(191,227,224,0.55)", "numberInk": "#FFFFFF", "panelFill": "rgba(11,85,99,0.38)", "panelBorder": "#1C7F8F",
            "labelBg": "#B5451B", "labelInk": "#FFFFFF", "key": "#B5451B", "keyOnDark": "#F47C4A", "motif": "#F47C4A",
            "ctaWord": "#FFFFFF", "ctaLead": "#BFE3E0", "ctaStroke": "#F47C4A", "frameLine": "#F47C4A",
        },
        "radius": {"card": 28, "box": 10, "chip": 32, "panel": 40, "label": 12}, "border": 3,
        "glow": {"strength": 0.62, "size": 90},
        "title": {"size": 88, "weight": 800, "tracking": "-0.025em", "stretch": "112%", "l2size": 100, "l2weight": 600, "tilt": -2, "gap": 34, "l2pad": "10px 34px 16px"},
        "caption": {"size": 60, "weight": 800, "tracking": "-0.01em", "keyWeight": 600, "keyScale": 1.14, "keyStroke": "0",
                    "shadowDark": "0 4px 22px rgba(0,0,0,0.75), 0 1px 3px rgba(0,0,0,0.6)"},
        "number": {"size": 250, "weight": 800, "unit": 84, "label": 34, "labelWeight": 600, "labelCase": "uppercase", "labelTrack": "0.1em", "stretch": "110%"},
        "cta": {"word": 250, "wordWeight": 800, "lead": 104, "leadWeight": 600, "stretch": "112%", "scrim": 0.7},
        "label": {"size": 32, "weight": 700, "tracking": "0.14em", "pad": "14px 28px 14px 26px"},
        "tone": {"hook": "dark", "split": "dark", "demo": "dark", "full": "dark", "caption": "dark", "cta": "dark"},
        "motif": "ember",                      # the ember dot by the title, in every label and on every card corner
        "rim": ("#F0652E", 0.34),              # ember rim so the black shirt separates from the dark
        "shadow": 0.0,
        "look": ("teal-orange", 0.35),
        "music": "holizna-retro-synths",
    },
}

# ---- layout, the same for both styles. y values are output pixels.
GEO = {
    # hook (2026-11-21, Ollie: the walkthrough box was "very small"): the card runs the full width under the title; the face sits higher so
    # Instagram's name and caption text at the bottom left never reach it
    # 2026-11-24, Ollie: the opening box cut the showcase off top and bottom: it now shows the whole top panel (the showcase's panel
    # rect, uncropped) at the size of the split screen, title above, him below as in the split screen
    # 2026-12-04: the title row starts 16 px under SAFE's top (the tilted second line reaches 8 px above its box) and every caption lane
    # is derived from SAFE and the platform rails (lane_x), so a safe zone change moves the layout with it
    "hook":    {"scale": 0.5, "hair": 1168, "card": (120, 356, 840, 672), "title_top": SAFE[1] + 16, "title_row": True, "cap_y": 1100,
                "cap_box": lane_x(1100 - 44, 1100 + 44), "matte": True},
    "split":   {"scale": 1.15, "hair": 1165, "card": (90, 164, 900, 800), "cap_y": 1072, "panel": (96, 1392, 888, 640), "matte": True},
    "demo":    {"card": (60, 400, 960, 853), "cap_y": 1392},
    # full (2026-11-20, Ollie: "utilise all the screen rather than a box"): the showcase fills the whole frame, he sits in a round bubble
    # bottom left, the captions ride on a pill above it. The showcase keeps what matters above SHOW_BOTTOM (see showcase/CONTRACT.md).
    # 2026-11-21, Ollie: bottom left his bubble sat under Instagram's profile icon. It now sits right of centre, clear of the like,
    # comment, share and save column (x > 950) and above the name and caption text (y > 1520); the caption pill moves left of it.
    "full":    {"card": (0, 0, 1080, 1920), "cap_y": 1396, "cap_box": (40, 720), "bubble": (750, 1266, 190)},
    "caption": {"scale": 1.0,  "hair": None, "cap_y": 1400, "cap_try": list(range(1400, 1239, -20)), "cap_box": lane_x(1240 - 44, 1400 + 44, centred=False)},   # hair None: the take's own framing
    "cta":     {"scale": 1.2,  "hair": 190, "block_try": list(range(1300, 999, -10))},   # no caption line: the lockup is the words
}
# stack (2026-11-22, Ollie: "use a split screen approach where i'm always on the screen"): the showcase fills the top panel to the seam,
# shrunk so its action (rows 200 to 1160 of the 1080 x 1920 showcase) lands inside the safe zone; he sits below the seam in the real room,
# face clear of Instagram's text; the caption pill rides on the seam. Switched on per reel by GEO["full"].update(STACK) (fixes.TUNE geo).
# 2026-11-23, Ollie: "you cut off the border ... utilise as much of the real estate while not going all the way to the borders": the
# showcase is now rendered FOR the top panel (SHOW_PANEL, kit.js fits every camera frame inside "panel" = l, t, r, b), so the top panel
# is the showcase's own rows 0 to seam, unscaled and uncropped. The seam sits lower (1080) for a bigger panel; he is a touch smaller so
# his chin stays above Instagram's caption area (1470).
STACK = {"stack": True, "seam": 1080, "panel": (max(50, SAFE[0]), SAFE[1], min(1030, SAFE[2]), 1080 - 52 - 14), "scale": 0.56, "hair": 1135,
         "cap_y": 1080, "cap_box": lane_x(1080 - 44, 1080 + 44)}      # panel and lane from SAFE and the rails (2026-12-04)
# 2026-11-23, Ollie: "fully render all the reels" in it: the default from now on (REEL_SHOW_LAYOUT=bubble for the old face bubble)
if os.environ.get("REEL_SHOW_LAYOUT", "stack") == "stack":
    GEO["full"].update(STACK)
SHOW_BOTTOM = 1150       # a full showcase fills the frame edge to edge; its action stays above this line, the caption pill and bubble float below it
CAP_HALF = 52            # half height of a caption line, key word and pen stroke included
FACE_H = 0.31            # hair top to chin as a share of the frame height at scale 1
FACE_HALF_W = 0.19       # half the head width as a share of the frame width at scale 1
SKIN_LIMIT = 0.10        # most of a text box that may sit on skin (face, hands, forearms), averaged over the scene
SKIN_TIME = 0.15         # most of the time a text box may have a hand or face behind a quarter or more of it (a gesture passing behind the words)
MIN_ENTER = 0.10         # graphics start this long after the cut
NUMBER_HOLD = 1.0        # a number pop holds at least this long after counting up


def person_xy(kind, head_row):
    """(k, x, y): the take is scaled by k and its top left corner goes to x, y so Ollie sits centred with his hair at the lane's top.
    A scene without a cut out (caption, cta) must stay covered by the take, so its y is held inside the picture."""
    g = GEO[kind]
    k = BASE_K * g["scale"]
    y = 0.0 if g["hair"] is None else g["hair"] - head_row * SRC_H * k
    if not g.get("matte"):
        y = min(0.0, max(H - SRC_H * k, y))
    return k, W / 2 - SRC_CX * k, y


def face_zone(kind, head_row):
    """Where the head is in a scene, (x0, y0, x1, y1), or None for a scene with no face. head_row = hair top as a share of the take height."""
    g = GEO[kind]
    if kind == "full" and g.get("stack"):
        return stack_face(head_row)
    if "scale" not in g:
        return None
    s = g["scale"]
    k, _x, y = person_xy(kind, head_row)
    top = y + head_row * SRC_H * k
    return (int(W / 2 - FACE_HALF_W * W * s), int(top), int(W / 2 + FACE_HALF_W * W * s), int(top + FACE_H * H * s))


def stack_take(head_row):
    """(k, x, y) for the take in the stack layout's bottom panel: scaled by k, top left corner at x, y, hair at GEO hair, and the take
    always covering the panel down to the frame bottom."""
    g = GEO["full"]
    k = BASE_K * g["scale"]
    y = g["hair"] - head_row * SRC_H * k
    y = min(g["seam"], max(H - SRC_H * k, y))
    return k, W / 2 - SRC_CX * k, y


def stack_face(head_row):
    g = GEO["full"]
    k, _x, y = stack_take(head_row)
    top = y + head_row * SRC_H * k
    s = g["scale"]
    return (int(W / 2 - FACE_HALF_W * W * s), int(top), int(W / 2 + FACE_HALF_W * W * s), int(top + FACE_H * H * s))


def zones(kind, head_row):
    """Lanes for one styled scene kind as {name: (x0, y0, x1, y1)}. qc_style.py proves every text box stays in its lane."""
    g, z = GEO[kind], {}
    if kind == "full" and g.get("stack"):
        f = stack_face(head_row)
        return {"face": f, "demo": (0, 0, W, g["seam"] - CAP_HALF - 12),      # the caption pill rides on the seam, over the panel edge
                "captions": (g["cap_box"][0], g["cap_y"] - CAP_HALF, g["cap_box"][1], g["cap_y"] + CAP_HALF)}
    if kind == "full":
        bx, by, bd = g["bubble"]
        return {"face": (bx, by, bx + bd, by + bd), "demo": (0, 0, W, SHOW_BOTTOM),
                "captions": (g["cap_box"][0], g["cap_y"] - CAP_HALF, g["cap_box"][1], g["cap_y"] + CAP_HALF)}
    f = face_zone(kind, head_row)
    if f:
        z["face"] = f
    if "card" in g:
        x, y, w, h = g["card"]
        z["demo"] = (x, y, x + w, y + h)
        z["label"] = (x, y + h - 40, x + w, y + h + 40)
        z["chip"] = (x, y, x + w, y + h)
    if kind == "hook":
        z["title"] = (SAFE[0], SAFE[1], SAFE[2], g["card"][1] - 8)
    if "cap_y" in g:
        cb = g.get("cap_box", (SAFE[0], SAFE[2]))
        z["captions"] = (cb[0], g["cap_y"] - CAP_HALF, cb[1], g["cap_y"] + CAP_HALF)
    if kind == "cta":
        z["cta"] = (SAFE[0], SAFE[1], SAFE[2], SAFE[3]) if g.get("above") else (SAFE[0], f[3] + 10, SAFE[2], SAFE[3])
    return z


def kinds_for(base_kinds):
    """Styled scene kinds from build.py's head and split kinds: first scene hook, last scene cta, other face scenes caption,
    demo scenes alternate split (face under the card) and demo (card only) so the picture changes every scene."""
    out, n_split = [], 0
    has_demo = any(k != "head" for k in base_kinds)   # the hook card teases a demo: a reel with nothing to show opens on the face instead
    for i, k in enumerate(base_kinds):
        if i == 0:
            out.append("hook" if has_demo else "caption")
        elif i == len(base_kinds) - 1:
            out.append("cta")
        elif k == "head":
            out.append("caption")
        elif os.environ.get("REEL_DEMO_LAYOUT", "full") == "full":
            out.append("full")       # 2026-11-20 default: the real showcase fills the screen (REEL_DEMO_LAYOUT=boxed for the old cards)
        else:
            out.append("split" if n_split % 2 == 0 else "demo")
            n_split += 1
    return out


def style_for(reel, takes=None):
    """The style of a reel: the "style" field in takes.json, else a, b, a, b by its position in the file."""
    takes = takes or json.loads((Path(__file__).resolve().parent / "takes.json").read_text())
    s = str(takes[reel].get("style", "")).lower()
    if s in STYLES:
        return s
    return "ab"[list(takes).index(reel) % 2]


# ---- still layers under the footage, as CSS backgrounds (drawn once per reel by style_shots.mjs). {fy} = face centre, % of the height.
BACKDROP = {
    "a": {
        "light": "radial-gradient(120% 70% at 50% 18%, #F6EFE3 0%, #F6EFE3 35%, #EADFCB 100%)",
        "dark": "radial-gradient(90% 55% at 50% 42%, color-mix(in srgb, #C45200 26%, #171513) 0%, #171513 72%)",
        "panel_shadow": "none",
        "grade": {   # caption and cta scenes keep the real room: a soft scrim so white captions read on the shirt
            "caption": {"mul": None, "over": "linear-gradient(180deg, transparent 52%, rgba(0,0,0,0.30) 72%, rgba(0,0,0,0.45) 100%)"},
            "cta": {"mul": None, "over": "linear-gradient(180deg, transparent 40%, rgba(0,0,0,0.525) 62%, rgba(0,0,0,0.7) 100%)"},
        },
    },
    "b": {
        "light": "#F4F1EC",
        "dark": "radial-gradient(85% 40% at 50% 100%, rgba(240,101,46,0.46) 0%, rgba(181,69,27,0.18) 55%, transparent 100%), radial-gradient(110% 60% at 50% 8%, #14414B 0%, #0E2A32 45%, #0B1A20 100%)",
        "demo": "radial-gradient(85% 50% at 50% 44%, rgba(240,101,46,0.20) 0%, transparent 70%), radial-gradient(110% 60% at 50% 8%, #123840 0%, #0D242B 45%, #0B1A20 100%)",
        "panel_shadow": "0 0 54px rgba(240,101,46,0.28)",
        "grade": {   # the white wall pulled down to teal dusk, the face left lit; no matting needed
            "caption": {"mul": "radial-gradient(78% 46% at 50% {fy}%, #FFFFFF 0%, #E9F1F0 30%, #7FA9AE 62%, #1F505A 100%)",
                        "over": "radial-gradient(80% 26% at 50% 102%, rgba(240,101,46,0.30) 0%, transparent 100%), linear-gradient(180deg, transparent 50%, rgba(11,26,32,0.55) 74%, rgba(11,26,32,0.80) 100%)"},
            "cta": {"mul": "radial-gradient(70% 40% at 50% {fy}%, #FFFFFF 0%, #E9F1F0 40%, #7FA9AE 72%, #1F505A 100%)",
                    "over": "radial-gradient(80% 26% at 50% 102%, rgba(240,101,46,0.30) 0%, transparent 100%), linear-gradient(180deg, transparent 46%, rgba(11,26,32,0.60) 70%, rgba(11,26,32,0.84) 100%)"},
        },
    },
}
# ---- offline fonts (2026-11-18): every overlay carries its own @font-face rules with the woff2 inlined as data URIs, from
# assets/fonts/ (downloaded once by work/_upgrade/joins-fonts/fetch_fonts.py, OFL, see assets/fonts/LICENCE.md). A render never
# fetches Google Fonts: HyperFrames only fetches a family that has no @font-face in the page, and data URIs load from any origin
# (HyperFrames serves the page over a local http server, so file:// URLs would be blocked). Switch off with REEL_REMOTE_FONTS=1
# (back to the Google Fonts <link>). A missing font file is logged and that family falls back to the <link> as before.
FONT_DIR = Path(__file__).resolve().parent / "assets/fonts"
OFFLINE_FONTS = __import__("os").environ.get("REEL_REMOTE_FONTS", "") != "1"
_FONT_CACHE = {}


def _latin(ch, ranges):
    c = ord(ch)
    return any(a <= c <= b for a, b in ranges)


def _ranges(spec):
    out = []
    for part in spec.split(","):
        part = part.strip().upper().replace("U+", "")
        if "?" in part:
            a, b = int(part.replace("?", "0"), 16), int(part.replace("?", "F"), 16)
        elif "-" in part:
            a, b = (int(x, 16) for x in part.split("-"))
        else:
            a = b = int(part, 16)
        out.append((a, b))
    return out


def font_faces(families, text="", log=print):
    """(css, missing): @font-face rules for the given family names with the woff2 files inlined, latin always and latin-ext only
    when text holds a character outside latin. missing = families with no local file (the caller links those from Google)."""
    import base64
    man = _FONT_CACHE.get("man")
    if man is None:
        try:
            man = json.loads((FONT_DIR / "fonts.json").read_text())["faces"]
        except (OSError, ValueError, KeyError) as e:
            log(f"  fonts: no local font list ({e}); using Google Fonts")
            man = []
        _FONT_CACHE["man"] = man
    rules, missing = [], []
    for fam in families:
        faces = [f for f in man if f["family"] == fam]
        lat = [f for f in faces if f["subset"] == "latin"]
        if not lat:
            missing.append(fam)
            continue
        need_ext = any(not _latin(ch, _ranges(lat[0]["unicodeRange"])) for ch in set(text) if ord(ch) > 127)
        groups = {}
        for f in faces:
            if f["subset"] == "latin" or need_ext:
                groups.setdefault((f["file"], f["style"], f["stretch"]), []).append(f)
        ok = True
        for (file, style, stretch), fs in sorted(groups.items()):
            p = FONT_DIR / file
            if not p.exists():
                log(f"  fonts: {file} is missing; {fam} falls back to Google Fonts")
                ok = False
                break
            ws = [int(x) for f in fs for x in f["weight"].split()]
            weight = f"{min(ws)} {max(ws)}" if min(ws) != max(ws) else str(ws[0])
            key = ("b64", file)
            if key not in _FONT_CACHE:
                _FONT_CACHE[key] = base64.b64encode(p.read_bytes()).decode()
            rules.append(f'@font-face{{font-family:"{fam}";font-style:{style};font-weight:{weight};'
                         + (f"font-stretch:{stretch};" if stretch else "")
                         + f'font-display:block;src:url(data:font/woff2;base64,{_FONT_CACHE[key]}) format("woff2");unicode-range:{fs[0]["unicodeRange"]}}}')
        if not ok:
            missing.append(fam)
            rules = [r for r in rules if f'font-family:"{fam}"' not in r]
    return "".join(rules), missing


def google_link(url, families):
    """The old Google Fonts <link>, narrowed to the given families (the fallback path)."""
    if not families:
        return ""
    keep = [p for p in url.split("?", 1)[1].split("&") if not p.startswith("family=") or p[7:].split(":")[0].replace("+", " ") in families]
    return f'<link rel="stylesheet" href="{url.split("?", 1)[0]}?{"&".join(keep)}">'


def font_tags(style_fonts, css, text=""):
    """What an overlay puts before its CSS for fonts: inline @font-face for every family of the style its CSS uses
    (nothing for a fragment without text, such as a transition), the Google <link> only for families with no local file."""
    used = sorted({v for k, v in style_fonts.items() if k != "url" and v in css})
    if not OFFLINE_FONTS:
        return google_link(style_fonts["url"], used)
    rules, missing = font_faces(used, text)
    return (f"<style>{rules}</style>" if rules else "") + google_link(style_fonts["url"], missing)


# the pen stroke (style a), one SVG shape used as a mask so it takes any colour and stretches to any word
PEN_STROKE = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 24' preserveAspectRatio='none'%3E%3Cpath d='M3 13 C48 5 150 1 297 6 C300 8 300 13 296 15 C200 11 96 13 8 23 C2 24 -1 16 3 13Z'/%3E%3C/svg%3E\")"


# ---- animation regions (2026-11-18, anims/CONTRACT.md): where a template from anims/ may draw in a scene. qc_style.py proves
# every anim text box stays inside its region (and off the face), and every non-text anim box (data-anim-box) inside its region.
#   upper  above the face (caption scenes) or above the demo card (demo scenes); stops FACE_MARGIN above the hair so a punch-in
#          can grow the face without reaching the text
#   lower  below the caption line, down to the bottom of the safe frame, never into the face
#   card   over the demo card, clear of its border and of the label tag along its bottom edge
#   full   the whole frame: transitions and full screen accents; text in it must still stay in the safe frame and off the face
#   face   the head grown by FACE_PAD each side: shapes drawn round the face only, NEVER text (TEXT_REGIONS leaves it out)
REGION_NAMES = ("upper", "lower", "card", "full", "face")
TEXT_REGIONS = ("upper", "lower", "card", "full")
REGION_MIN_H = 110       # a text region thinner than this is not offered
FACE_MARGIN = 60         # gap between the upper region and the hair line
FACE_PAD = 40            # the face region is the head box grown by this much
CARD_INSET = 20          # the card region keeps this far inside the card border
CARD_LABEL = 56          # ... and this far above the card bottom (the label tag sits across that edge)


def regions(kind, head_row, cap_y=None):
    """Animation regions of one styled scene as {name: (x0, y0, x1, y1)}; a region with no room in this scene kind is left out.
    cap_y: where the build really put the caption line (style.json capY), else the scene kind's default."""
    g, z = GEO[kind], zones(kind, head_row)
    if kind == "full":
        return {"full": (0, 0, W, H)}     # transitions only: anims/plan.py lays no stock animation over a real showcase
    out = {"full": (0, 0, W, H)}
    f = z.get("face")
    cap = cap_y if cap_y is not None else g.get("cap_y")
    cap_band = (cap - CAP_HALF - 16, cap + CAP_HALF + 16) if cap is not None else None
    if f:
        out["face"] = (max(0, f[0] - FACE_PAD), max(0, f[1] - FACE_PAD), min(W, f[2] + FACE_PAD), min(H, f[3] + FACE_PAD))
    if "card" in g:
        x, y, w, h = g["card"]
        out["card"] = (x + CARD_INSET, y + CARD_INSET, x + w - CARD_INSET, y + h - CARD_LABEL)
    # upper: from the top of the safe frame (under the title in a hook) to the first thing below it
    top = z["title"][3] + 16 if "title" in z else SAFE[1]
    stops = [SAFE[3]]
    if f:
        stops.append(f[1] - FACE_MARGIN)
    if "card" in g:
        stops.append(g["card"][1] - 16)
    if cap_band and cap_band[0] > top:
        stops.append(cap_band[0])
    if kind == "cta":
        stops.append(z["cta"][1] - 16)
    bot = min(stops)
    if bot - top >= REGION_MIN_H and (f or "card" in g):
        out["upper"] = (SAFE[0], top, SAFE[2], bot)
    # lower: from under the caption line to the bottom of the safe frame, never into the face or a cta lockup
    if cap_band and kind != "cta":
        top = cap_band[1]
        bot = SAFE[3]
        if f and f[3] > top:
            bot = min(bot, f[1] - 16) if f[1] > top else top      # the face is below the line (hook, split): no lower region
        if bot - top >= REGION_MIN_H:
            out["lower"] = (SAFE[0], top, SAFE[2], bot)
    return out


# ---- your own brand looks, written by `node setup.mjs` at the repo root (reels/_batch/brand_styles.json).
# Each one is built on style a (light face scenes) or b (dark all through) with your colours and fonts swapped in.
# When the file exists, reels without a "style" field in takes.json rotate through its looks instead of a and b.
import copy as _copy

BRAND_FILE = Path(__file__).resolve().parent / "brand_styles.json"
BRAND = json.loads(BRAND_FILE.read_text()) if BRAND_FILE.exists() else None


def _hex(h):
    h = h.lstrip("#")
    return [int(h[i:i + 2], 16) for i in (0, 2, 4)]


def _mix(a, b, t):
    return "#" + "".join(f"{round(x + (y - x) * t):02X}" for x, y in zip(_hex(a), _hex(b)))


def _rgba(h, a):
    r, g, b = _hex(h)
    return f"rgba({r},{g},{b},{a})"


def _fonts_url(f):
    fam = lambda n, spec: "family=" + n.replace(" ", "+") + spec  # noqa: E731
    return ("https://fonts.googleapis.com/css2?" + "&".join([fam(f["title"], ":wght@600;700;800"), fam(f["serif"], ":ital,wght@0,400;1,400;1,600"),
            fam(f["sans"], ":wght@600;700;800")]) + "&display=block")


def _brand_style(key, b):
    light = b["tone"] == "light"
    s = _copy.deepcopy(STYLES["a" if light else "b"])
    col, f = b["colors"], b["fonts"]
    br, a1, a2, kd, kl = col["brand"], col["accent1"], col["accent2"], b["keyOnDark"], b["keyOnLight"]
    s["name"] = f"{key} (your brand)"
    s["fonts"] = {"url": _fonts_url(f), "title": f["title"], "serif": f["serif"], "sans": f["sans"], "number": f["title"], "label": f["sans"] if light else f["title"]}
    c = s["c"]
    dark = _mix(a2 if light else a1, "#000000", 0.55 if light else 0.82)
    c.update({"brand": br, "accent1": a1, "accent2": a2, "cardBorder": br, "glow": kd, "key": kl, "keyOnDark": kd, "motif": kd if not light else br,
              "ctaStroke": kd, "frameLine": kd, "numberInk": br if light else "#FFFFFF", "dark": dark, "dark2": _mix(dark, "#FFFFFF", 0.06)})
    if light:
        c.update({"light": _mix(a1, "#FFFFFF", 0.78), "light2": _mix(a1, "#FFFFFF", 0.55), "panelFill": _mix(a1, "#FFFFFF", 0.35), "panelBorder": a1,
                  "labelBg": a1, "labelInk": a2, "chipBorder": a1})
    else:
        c.update({"chipBg": a1, "chipLabel": a2, "panelFill": _rgba(a1, 0.38), "panelBorder": _mix(a1, "#FFFFFF", 0.2), "labelBg": br,
                  "ctaLead": _mix(max((a1, a2), key=lambda h: sum(_hex(h))), "#FFFFFF", 0.35)})   # the lighter accent, so "comment" reads on the dark scene
    s["motif"] = b.get("motif", s["motif"])
    s["rim"] = None if light else (kd, 0.34)
    s["look"] = (b.get("look") or s["look"][0], s["look"][1])
    BACKDROP[key] = _brand_backdrop(light, br, a1, a2, kd, dark, c)
    return s


def _brand_backdrop(light, br, a1, a2, kd, dark, c):
    if light:
        d = _copy.deepcopy(BACKDROP["a"])
        d["light"] = f"radial-gradient(120% 70% at 50% 18%, {c['light']} 0%, {c['light']} 35%, {c['light2']} 100%)"
        d["dark"] = f"radial-gradient(90% 55% at 50% 42%, color-mix(in srgb, {br} 26%, {dark}) 0%, {dark} 72%)"
        return d
    d = _copy.deepcopy(BACKDROP["b"])
    mid, deep = _mix(a1, "#000000", 0.45), _mix(a1, "#000000", 0.65)
    d["dark"] = f"radial-gradient(85% 40% at 50% 100%, {_rgba(kd, 0.46)} 0%, {_rgba(br, 0.18)} 55%, transparent 100%), radial-gradient(110% 60% at 50% 8%, {mid} 0%, {deep} 45%, {dark} 100%)"
    d["demo"] = f"radial-gradient(85% 50% at 50% 44%, {_rgba(kd, 0.20)} 0%, transparent 70%), radial-gradient(110% 60% at 50% 8%, {mid} 0%, {deep} 45%, {dark} 100%)"
    d["panel_shadow"] = f"0 0 54px {_rgba(kd, 0.28)}"
    # the room grade: a light wash of the accent, pulled towards grey so a loud accent (lime, pink) cannot colour the skin
    soft = _mix(a1, "#8C8C8C", 0.6)
    tint, far = _mix(soft, "#FFFFFF", 0.7), _mix(soft, "#000000", 0.35)
    for k, (r, mids) in {"caption": ("78% 46%", "30%, " + tint + " 62%"), "cta": ("70% 40%", "40%, " + tint + " 72%")}.items():
        d["grade"][k]["mul"] = f"radial-gradient({r} at 50% {{fy}}%, #FFFFFF 0%, {_mix(soft, '#FFFFFF', 0.92)} {mids}, {far} 100%)"
        d["grade"][k]["over"] = (f"radial-gradient(80% 26% at 50% 102%, {_rgba(kd, 0.30)} 0%, transparent 100%), "
                                 f"linear-gradient(180deg, transparent 50%, {_rgba(dark, 0.55)} 74%, {_rgba(dark, 0.80)} 100%)")
    return d


if BRAND:
    for _k, _b in BRAND["styles"].items():
        STYLES[_k] = _brand_style(_k, _b)
    _style_for_default = style_for

    def style_for(reel, takes=None):  # noqa: F811
        """With a brand set up: the reel's "style" field if it names a known look, else the brand rotation by position."""
        takes = takes or json.loads((Path(__file__).resolve().parent / "takes.json").read_text())
        s = str(takes[reel].get("style", "")).lower()
        if s in STYLES:
            return s
        rot = BRAND["rotation"]
        return rot[list(takes).index(reel) % len(rot)]


def _apply_tune():
    """Per reel layout overrides: fixes.TUNE[NN]["geo"] = {kind: {key: value}} (2026-11-22). E.g. a closing shot where his hands
    cover the space under his face: {"cta": {"hair": 620, "above": True}} puts the face lower and the lockup on the wall above it.
    Applied for the reel named as the first argument of build_style.py, qc_style.py and anims/plan.py."""
    import sys
    try:
        n = __import__('re').match(r'\d+', sys.argv[1]).group()
        if not n.isdigit():
            return
        from fixes import TUNE
        for kind, upd in TUNE.get(n, {}).get("geo", {}).items():
            if kind == "full" and upd.get("stack"):
                GEO[kind].update(STACK)
            GEO[kind].update(upd)
    except Exception:   # noqa: BLE001  no fixes.py or no override: the house layout
        pass


_apply_tune()


# 2026-11-25, Ollie: "at the end of the videos when it shows my face there is a fade where the bottom of the screen is darker than the
# rest; if the person in the video is ever alone in the frame I don't want there to be any fade in that section moving forward".
# Every scene where he is alone in the frame (caption and cta, full frame face) gets no darkening overlay and no edge vignette: the
# bottom scrim is gone and style b's room grade is a flat even wash (same colour everywhere, so nothing is darker at the edges).
# Caption legibility on a bright shirt or wall is left to the caption pill / matte switch and the contrast gate.
import re as _re
ALONE_KINDS = ("caption", "cta")
for _bd in BACKDROP.values():
    for _k in ALONE_KINDS:
        _g = _bd.get("grade", {}).get(_k)
        if not _g:
            continue
        _g["over"] = "transparent"
        if _g.get("mul"):
            _m = _re.findall(r"#[0-9A-Fa-f]{6}", _g["mul"])
            _g["mul"] = _m[1] if len(_m) > 1 else None     # the near-white mid stop, flat over the whole frame
