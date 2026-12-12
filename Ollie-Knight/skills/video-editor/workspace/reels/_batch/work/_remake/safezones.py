#!/usr/bin/env python3
"""safezones.py: the platform UI overlay zones over a 1080 x 1920 reel (Instagram Reels, TikTok, YouTube Shorts) and their UNION.

  python3 work/_remake/safezones.py --build      writes brand/safe_zones.json and the overlay PNGs
                                                  (brand/safe_instagram.png, safe_tiktok.png, safe_youtube.png, safe_union.png)
  import safezones as SZ; SZ.load(); SZ.hits(box) -> [(platform, zone, overlap_px)]

Ollie's rule (2026-12-04): no animation, text or important visual may sit under the right side buttons or the bottom caption/name
area on ANY platform. So the reel is checked against the union: a box is in trouble when it overlaps any platform's zone.

Values are the ORGANIC (posted reel) interface, researched 2026-12-04 (sources in the json). Each platform also carries its paid ad
safe zone for reference ("ads"): ads add a CTA button and sponsored label and are stricter; the reels are posted organically, so the
union uses the organic interface. Where sources disagreed the more conservative organic value was taken.
"""
import json, sys
from pathlib import Path

B = Path(__file__).resolve().parents[2]          # _batch
JSON = B / "brand" / "safe_zones.json"
W, H = 1080, 1920

# top, bottom = px covered from that edge; side = px each side; rail = the right button column (x_from to the right edge, y_from down
# to the bottom band). All for the 1080 x 1920 frame.
PLATFORMS = {
    "instagram": {
        "label": "Instagram Reels",
        "top": 220, "bottom": 450, "side": 35, "rail": {"x_from": 945, "y_from": 1160},
        "what": {"top": "Reels header, camera icon", "rail": "like, comment, share, save/more, audio square",
                 "bottom": "profile icon, username + Follow, caption (1 to 2 lines), audio line, progress bar"},
        "note": "Ollie's own measured diagram (2026-11-22). Third party organic guides give top 220, bottom 320 to 420, rail 120 to 200 px wide.",
        "ads": {"top": 269, "bottom": 672, "side": 65, "rail": {"x_from": 853, "y_from": 1040},
                "note": "Meta ad spec: top 14%, bottom 35%, sides 6% (with a disclaimer the bottom is 768)."},
        "sources": ["https://www.facebook.com/business/ads-guide/update/video/instagram-reels",
                    "https://www.socialync.io/tools/safe-zones/instagram-reels",
                    "https://www.krumzi.com/tools/safe-zone-checker/instagram-reels",
                    "https://admanage.ai/instagram-reels-safe-zone"],
    },
    "tiktok": {
        "label": "TikTok",
        "top": 240, "bottom": 380, "side": 48, "rail": {"x_from": 900, "y_from": 780},
        "what": {"top": "LIVE, Following / For You tabs, search", "rail": "avatar + follow, like, comment, save, share, sound disc",
                 "bottom": "username, caption (grows with lines), sound line, progress bar"},
        "note": "Rail = TikTok's own template (180 px wide from y 780 at 1080 wide), the most conservative common width; the bottom grows "
                "to 812 to 1014 px with 1 to 4 caption lines plus an anchor in ads, so keep captions short.",
        "ads": {"top": 252, "bottom": 660, "side": 120, "rail": {"x_from": 780, "y_from": 780},
                "note": "TikTok In-Feed ad template scaled from 720 x 1280; an anchor moves the rail up to y 360, 240 px wide."},
        "sources": ["https://ads.tiktok.com/help/article/tiktok-auction-in-feed-ads?lang=en",
                    "https://www.krumzi.com/tools/safe-zone-checker/tiktok",
                    "https://www.socialync.io/tools/safe-zones/tiktok",
                    "https://www.manypixels.co/blog/social-media-design/tiktok-ad-specs"],
    },
    "youtube": {
        "label": "YouTube Shorts",
        "top": 240, "bottom": 320, "side": 48, "rail": {"x_from": 850, "y_from": 1130},
        "what": {"top": "search, camera, more", "rail": "like, dislike, comment, share, remix",
                 "bottom": "channel + Subscribe, title (1 to 2 lines), sound/remix chip, progress bar"},
        "note": "Organic as measured by Krumzi (rail 230 px wide from y 1130). A June 2026 redesign reportedly made the bottom block "
                "taller (unverified); the union's 450 px bottom covers up to 130 px more.",
        "ads": {"top": 288, "bottom": 672, "side": 48, "rail": {"x_from": 888, "y_from": 288},
                "note": "Google Ads Shorts diagram: safe box 840 x 960 at x 48, y 288 (everything right of x 888 is outside it)."},
        "sources": ["https://support.google.com/google-ads/answer/9128498?hl=en",
                    "https://www.krumzi.com/tools/safe-zone-checker",
                    "https://www.socialync.io/tools/safe-zones/youtube-shorts"],
    },
}
COLOURS = {"instagram": (225, 48, 108), "tiktok": (37, 244, 238), "youtube": (255, 0, 0), "union": (255, 140, 0)}


def rects(p):
    """The zones of one platform as {name: (x0, y0, x1, y1)}."""
    yb = H - p["bottom"]
    return {"top": (0, 0, W, p["top"]), "bottom": (0, yb, W, H), "left": (0, 0, p["side"], H), "right": (W - p["side"], 0, W, H),
            "rail": (p["rail"]["x_from"], p["rail"]["y_from"], W, yb)}


def union(plats=PLATFORMS):
    top = max(p["top"] for p in plats.values()); bottom = max(p["bottom"] for p in plats.values()); side = max(p["side"] for p in plats.values())
    rails = sorted(({"x_from": p["rail"]["x_from"], "y_from": p["rail"]["y_from"], "from": k} for k, p in plats.items()), key=lambda r: r["y_from"])
    # drop a rail that another rail already covers (starts higher AND reaches further left)
    keep = [r for r in rails if not any(o is not r and o["x_from"] <= r["x_from"] and o["y_from"] <= r["y_from"] for o in rails)]
    return {"top": top, "bottom": bottom, "side": side, "rails": keep,
            "safe": [side, top, W - side, H - bottom],
            "note": "A box is unsafe when it overlaps the top band, the bottom band, a side margin, or ANY rail (x >= x_from and y >= y_from)."}


def build():
    from PIL import Image, ImageDraw, ImageFont
    u = union()
    data = {"frame": [W, H], "updated": "2026-12-04", "kind": "organic posted reel interface, px on the 1080 x 1920 frame",
            "rule": "Ollie: no animation, text or important visual under the right side buttons or the bottom caption/name area on any platform",
            "platforms": {k: {**p, "zones": {n: list(r) for n, r in rects(p).items()}} for k, p in PLATFORMS.items()},
            "union": {**u, "zones": {n: list(r) for n, r in zones_union(u).items()}}}
    JSON.parent.mkdir(parents=True, exist_ok=True)
    JSON.write_text(json.dumps(data, indent=1))
    try:
        font = ImageFont.truetype("/System/Library/Fonts/Supplemental/Arial Bold.ttf", 30)
    except Exception:
        font = ImageFont.load_default()
    for k, p in PLATFORMS.items():
        draw_overlay({n: r for n, r in rects(p).items()}, COLOURS[k], f"{p['label']} UI", font).save(B / "brand" / f"safe_{k}.png")
    img = draw_overlay(zones_union(u), COLOURS["union"], "UNION: IG + TikTok + Shorts", font)
    d = ImageDraw.Draw(img)
    for k, p in PLATFORMS.items():       # each platform's own outline on top of the union fill
        for n, r in rects(p).items():
            if n in ("top", "bottom", "rail"):
                d.rectangle(r, outline=COLOURS[k] + (255,), width=4)
    y = 260
    for k, p in PLATFORMS.items():
        d.text((60, y), p["label"], fill=COLOURS[k] + (255,), font=font); y += 40
    img.save(B / "brand" / "safe_union.png")
    return data


def zones_union(u):
    yb = H - u["bottom"]
    z = {"top": (0, 0, W, u["top"]), "bottom": (0, yb, W, H), "left": (0, 0, u["side"], H), "right": (W - u["side"], 0, W, H)}
    for r in u["rails"]:
        z[f"rail_{r['from']}"] = (r["x_from"], r["y_from"], W, yb)
    return z


def draw_overlay(zs, col, title, font):
    from PIL import Image, ImageDraw
    img = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    for n, r in zs.items():
        d.rectangle(r, fill=col + (90,), outline=col + (230,), width=3)
    for n, r in zs.items():
        if n.startswith(("top", "bottom", "rail")):
            d.text((r[0] + 12, r[1] + 10), n.replace("_", " "), fill=(255, 255, 255, 255), font=font, stroke_width=3, stroke_fill=(0, 0, 0, 255))
    d.text((60, 120 if zs["top"][3] > 160 else 10), title, fill=(255, 255, 255, 255), font=font, stroke_width=3, stroke_fill=(0, 0, 0, 255))
    return img


def load():
    if not JSON.exists():
        build()
    return json.loads(JSON.read_text())


def union_zones(data=None):
    """{zone name: (x0, y0, x1, y1), ...} of the union; rails keep the platform they come from in their name."""
    data = data or load()
    return {n: tuple(r) for n, r in data["union"]["zones"].items()}


def hits(box, data=None, pad=0):
    """Every platform zone a box (x0, y0, x1, y1) overlaps: [(platform, zone, overlap_w, overlap_h)]. pad shrinks the box first."""
    data = data or load()
    x0, y0, x1, y1 = box[0] + pad, box[1] + pad, box[2] - pad, box[3] - pad
    out = []
    for k, p in data["platforms"].items():
        for n, r in p["zones"].items():
            ow, oh = min(x1, r[2]) - max(x0, r[0]), min(y1, r[3]) - max(y0, r[1])
            if ow > 0 and oh > 0:
                out.append((k, n, int(ow), int(oh)))
    return out


if __name__ == "__main__":
    if "--build" in sys.argv:
        d = build()
        print(json.dumps(d["union"], indent=1))
        print("wrote", JSON, "and brand/safe_{instagram,tiktok,youtube,union}.png")
    else:
        print(__doc__)
