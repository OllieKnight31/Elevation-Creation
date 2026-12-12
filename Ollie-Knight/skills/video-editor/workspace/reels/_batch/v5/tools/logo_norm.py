#!/usr/bin/env python3
"""logo_norm.py [--out public/shared/logo_norm] [--size 512] [--check]   (run from v5/; 2026-12-11, fix1211)

Builds ONE normalised PNG per brand mark so every icon tile in every reel renders its logo the same way:
  1. rasterise (SVG via rsvg-convert at 1024 px) or load the file;
  2. opaque avatars (GitHub repo icons such as reels/95/assets/fc_icon.png, 88 px RGB with their own white tile and grey
     ring) are KEYED: the ring and the tile background are removed, so only the brand glyph keeps alpha;
  3. trim to the real ALPHA bounding box (alpha > 8), never the file box;
  4. scale to the same visual weight: sqrt(bbox w x h) = WEIGHT x canvas, reduced for solid shapes (coverage^0.25)
     and capped so the long side is at most CAP x canvas;
  5. paste with the alpha bbox centre exactly on the canvas centre (transparent square canvas).
So a tile that centres the canvas centres the glyph. tools/icon_align_check.py proves it on rendered stills.
Writes <out>/<key>.png and <out>/manifest.json ({key: {src, bbox, scale, coverage}}). Sources are only read, never changed.
Add new marks to LOGOS (key -> [path under public/, mode]); mode "alpha" (has transparency) or "key" (opaque avatar).
"""
import json, subprocess, sys, tempfile
from pathlib import Path
from PIL import Image, ImageFilter
import numpy as np

V = Path(__file__).resolve().parents[1]
P = V / "public"
LOGOS = {
    "perplexity": ["shared/logos/perplexity.icon.svg", "alpha"],
    "playwright": ["shared/logos/playwright.svg", "alpha"],
    "firecrawl": ["reels/95/assets/fc_icon.png", "key"],
    "hyperframes": ["reels/95/assets/hf_icon.png", "key"],
    "chrome": ["reels/95/assets/cd_icon.png", "key"],
    "claude": ["shared/logos/claude.icon.svg", "alpha"],
    "github": ["shared/logos/github.icon.svg", "alpha"],
    "googlechrome": ["shared/logos/googlechrome.svg", "alpha"],
    "heygen": ["reels/95/assets/hf_icon.png", "key"],
}
WEIGHT, CAP = 0.74, 0.92
a = sys.argv[1:]
out = V / (a[a.index("--out") + 1] if "--out" in a else "public/shared/logo_norm")
N = int(a[a.index("--size") + 1]) if "--size" in a else 512


def load(rel, mode):
    f = P / rel
    if f.suffix == ".svg":
        with tempfile.TemporaryDirectory() as d:
            o = Path(d) / "x.png"
            subprocess.run(["rsvg-convert", "-w", "1024", "--keep-aspect-ratio", str(f), "-o", str(o)], check=True)
            return Image.open(o).convert("RGBA")
    im = Image.open(f).convert("RGBA")
    if mode != "key": return im
    # opaque avatar: drop GitHub's ring (outer 5 % each side) and key out the tile background colour
    w, h = im.size; big = im.resize((w * 8, h * 8), Image.LANCZOS)
    A = np.asarray(big).astype(np.float32)
    rgb = A[..., :3]
    m = int(round(w * 8 * 0.075))
    # background = the most common light colour just inside the ring
    ring = np.concatenate([rgb[m:m + 6, m:-m].reshape(-1, 3), rgb[-m - 6:-m, m:-m].reshape(-1, 3), rgb[m:-m, m:m + 6].reshape(-1, 3), rgb[m:-m, -m - 6:-m].reshape(-1, 3)])
    q = np.round(ring / 4) * 4
    vals, cnt = np.unique(q, axis=0, return_counts=True)
    bg = vals[cnt.argmax()]
    # the glyph is the coloured part: chroma (max - min channel) keys out the white / grey tile AND its grey outline;
    # holes inside the glyph (white facet gaps, the white lines of a mark on a solid tile) are filled back in
    chroma = rgb.max(-1) - rgb.min(-1)
    dark = 255 - rgb.max(-1)
    alpha = np.clip((np.maximum(chroma, dark - 50) - 22) / 30, 0, 1)
    alpha[:m, :] = 0; alpha[-m:, :] = 0; alpha[:, :m] = 0; alpha[:, -m:] = 0
    hard = Image.fromarray(((alpha > 0.5) * 255).astype(np.uint8), "L").filter(ImageFilter.MaxFilter(3)).filter(ImageFilter.MinFilter(3))
    from PIL import ImageDraw
    ff = hard.copy(); ImageDraw.floodfill(ff, (0, 0), 128)
    holes = np.asarray(ff) == 0                       # not glyph and not reachable from outside
    alpha = np.maximum(alpha, holes.astype(np.float32))
    A[..., 3] = alpha * 255
    im = Image.fromarray(A.astype(np.uint8), "RGBA")
    return im


def norm(im):
    al = np.asarray(im.getchannel("A"))
    ys, xs = np.where(al > 8)
    x0, x1, y0, y1 = xs.min(), xs.max() + 1, ys.min(), ys.max() + 1
    g = im.crop((x0, y0, x1, y1)); bw, bh = g.size
    cov = float((np.asarray(g.getchannel("A")) > 128).mean())
    s = WEIGHT * N / (np.sqrt(bw * bh) * cov ** 0.25)
    s = min(s, CAP * N / max(bw, bh))
    nw, nh = max(1, round(bw * s)), max(1, round(bh * s))
    if (N - nw) % 2: nw += 1          # even margins so the bbox centre is exactly the canvas centre
    if (N - nh) % 2: nh += 1
    g = g.resize((nw, nh), Image.LANCZOS)
    c = Image.new("RGBA", (N, N), (0, 0, 0, 0)); c.paste(g, ((N - nw) // 2, (N - nh) // 2), g)
    return c, {"bbox": [int(x0), int(y0), int(x1), int(y1)], "scale": round(s, 4), "coverage": round(cov, 3), "glyph": [nw, nh]}


def centre_err(c):
    al = np.asarray(c.getchannel("A")); ys, xs = np.where(al > 8)
    return ((xs.min() + xs.max() + 1) / 2 - N / 2, (ys.min() + ys.max() + 1) / 2 - N / 2)


if __name__ == "__main__":
    out.mkdir(parents=True, exist_ok=True)
    man = {}
    old = json.loads((out / "manifest.json").read_text()) if (out / "manifest.json").exists() else {}
    for k, (rel, mode) in LOGOS.items():
        if not (P / rel).exists():   # a per reel capture that is not on this machine: use the fetched logo with the same key when there is one
            alt = next((f"shared/logos/{k}{e}" for e in (".icon.svg", ".icon.png", ".svg", ".png") if (P / f"shared/logos/{k}{e}").exists()), None)
            if not alt:
                print(f"{k:12s} SKIPPED: {rel} is missing (run showcase/restore_logos.py, or showcase/logo.sh {k} <domain>)")
                if k in old: man[k] = old[k]
                continue
            rel, mode = alt, "alpha"
        c, info = norm(load(rel, mode))
        c.save(out / f"{k}.png")
        ex, ey = centre_err(c)
        man[k] = {"src": rel, "file": str((out / f"{k}.png").relative_to(P)), **info, "centre_err_px": [round(ex, 2), round(ey, 2)]}
        print(f"{k:12s} glyph {info['glyph']} cov {info['coverage']} centre err {ex:+.1f},{ey:+.1f} px of {N}")
    (out / "manifest.json").write_text(json.dumps(man, indent=1))
    if "--check" in a:
        bad = [k for k, m in man.items() if max(map(abs, m["centre_err_px"])) > N / 256]
        sys.exit(f"off centre: {bad}" if bad else 0)
