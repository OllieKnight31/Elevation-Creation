#!/usr/bin/env python3
"""fetch_logos.py: real brand logos and app icons, saved offline into showcase/logos/ before a render (opusjake auto assets, 2026-11-25).

usage:
  python3 showcase/fetch_logos.py --names "Claude, ChatGPT, Higgsfield"     # fetch by name (registry key, display name or alias)
  python3 showcase/fetch_logos.py --reel 84                                 # scan reel 84's transcript, fetch every brand it names,
                                                                            #   write caps/84/brands.json with the time of each mention
  python3 showcase/fetch_logos.py --tx tx/C1228.json [--a 7.39 --b 129.29]  # any transcript (times in the take file's seconds)
  python3 showcase/fetch_logos.py --text script.txt                         # a plain script (no times)
  python3 showcase/fetch_logos.py --path Claude [--icon]                    # print the cached file a scene should use
  python3 showcase/fetch_logos.py --path Stripe --tile                      # the SQUARE file for a tile (app icon, else glyph; never a wordmark)
  options: --force (fetch again), --strict (exit 1 when any brand has no logo), --list (registry names)

Two files per brand (same idea as the spec, section 3a):
  logos/<key>.svg          the monochrome GLYPH from Simple Icons (13.21.0, then latest), for tiles built on the brand hex
  logos/<key>.wordmark.*   a wide mark met on the way (aspect over 1.6), kept for lockups; the icon search goes on
  logos/<key>.icon.svg|png the full colour APP ICON (roughly square): the registry's icon_urls (the brand's own favicon.svg /
                           apple-touch-icon, set for wordmark-only brands like OpenAI, Stripe, Bloomberg) first, then Iconify sets (logos CC0, thesvg-color MIT, selfhst CC BY 4.0) in the registry's
                           order, then the site's apple-touch-icon / <link rel=icon>, then the registry's press URL, then Wikimedia Commons
Every saved file gets an entry in logos/_sources.json (brand, kind, source, url, licence, trademark note, date). logos/_hex.json holds
the Simple Icons brand colours. Never draws, emojis or AI-generates a logo: a brand with nothing found prints NO LOGO FOUND.
Renders are offline, so run this before render_styled.sh. The older one-shot logo.sh still works and reads the same folder."""
from __future__ import annotations

import argparse
import datetime as dt
import hashlib
import json
import re
import shutil
import subprocess
import sys
import tempfile
import urllib.parse
import urllib.request
from pathlib import Path

HERE = Path(__file__).resolve().parent
BATCH = HERE.parent
LOGOS = HERE / "logos"
REG = HERE / "brands.json"
SOURCES = LOGOS / "_sources.json"
HEX = LOGOS / "_hex.json"
SI_PIN, SI_LATEST = "13.21.0", "latest"
UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36"
TM = "Trademark of its owner. Use only to refer to the real product, never recolour or distort, never imply endorsement."
SET_LICENCE = {"logos": "CC0 1.0 (gilbarbara/logos via Iconify)", "thesvg-color": "MIT (glincker/thesvg via Iconify)",
               "selfhst": "CC BY 4.0 (selfh.st/icons via Iconify; credit selfh.st)", "simple-icons": "CC0 1.0 (Simple Icons)"}


def get(url: str, timeout: int = 25) -> bytes:
    req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "*/*"})
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return r.read()


def kind_of(b: bytes) -> str | None:
    head = b[:600].lstrip().lower()
    if b[:8] == b"\x89PNG\r\n\x1a\n":
        return "png"
    if b"<svg" in head or (head.startswith(b"<?xml") and b"<svg" in b[:2000].lower()):
        return "svg"
    if b[:4] == b"\x00\x00\x01\x00":
        return "ico"
    if b[:3] == b"\xff\xd8\xff":
        return "jpg"
    if b[:4] == b"RIFF" and b[8:12] == b"WEBP":
        return "webp"
    return None


def to_png(b: bytes, ext: str) -> bytes | None:
    """ico / jpg / webp to png through macOS sips (largest frame for ico)."""
    with tempfile.TemporaryDirectory() as d:
        src, dst = Path(d) / f"in.{ext}", Path(d) / "out.png"
        src.write_bytes(b)
        p = subprocess.run(["sips", "-s", "format", "png", str(src), "--out", str(dst)], capture_output=True)
        return dst.read_bytes() if p.returncode == 0 and dst.exists() else None


def png_size(b: bytes) -> tuple[int, int]:
    return (int.from_bytes(b[16:20], "big"), int.from_bytes(b[20:24], "big")) if b[:8] == b"\x89PNG\r\n\x1a\n" else (0, 0)


def load(p: Path, default):
    try:
        return json.loads(p.read_text())
    except Exception:  # noqa: BLE001
        return default


def save(p: Path, d) -> None:
    p.write_text(json.dumps(d, indent=1, ensure_ascii=False) + "\n")


# ------------------------------------------------------------------ registry

def registry() -> dict:
    return {k: v for k, v in load(REG, {}).items() if not k.startswith("_")}


def norm(s: str) -> str:
    return re.sub(r"[^a-z0-9.]+", " ", s.lower()).strip()


def lookup(name: str, reg: dict) -> tuple[str, dict]:
    n = norm(name)
    for k, v in reg.items():         # an exact key or display name wins over another brand's alias ("OpenAI" is not ChatGPT)
        if n in {k, norm(v["name"]), norm(v["name"]).replace(" ", "")}:
            return k, v
    for k, v in reg.items():
        if n in v.get("aliases", []):
            return k, v
    key = re.sub(r"[^a-z0-9]", "", name.lower())
    return key, {"name": name.strip(), "si": key, "iconify": [f"logos:{key}-icon", f"logos:{key}", f"thesvg-color:{key}", f"selfhst:{key}"],
                 "domain": f"{key}.com", "aliases": [n], "_guess": True}


def hexes() -> dict:
    h = load(HEX, None)
    if h:
        return h
    try:
        d = json.loads(get(f"https://cdn.jsdelivr.net/npm/simple-icons@{SI_PIN}/_data/simple-icons.json", 60))
        icons = d["icons"] if isinstance(d, dict) else d
        keep = {v.get("si") for v in registry().values()}
        h = {}
        for i in icons:
            slug = i.get("slug") or si_slug(i["title"])
            if slug in keep:
                h[slug] = "#" + i["hex"]
        save(HEX, h)
        return h
    except Exception as e:  # noqa: BLE001
        print(f"  (no Simple Icons colour table: {e})", file=sys.stderr)
        return {}


def si_slug(title: str) -> str:
    t = title.lower().replace("+", "plus").replace(".", "dot").replace("&", "and")
    t = re.sub(r"[^a-z0-9]", "", __import__("unicodedata").normalize("NFKD", t))
    return t


# ------------------------------------------------------------------ sources

def try_si(slug: str):
    for ver in (SI_PIN, SI_LATEST):
        url = f"https://cdn.jsdelivr.net/npm/simple-icons@{ver}/icons/{slug}.svg"
        try:
            b = get(url)
            if kind_of(b) == "svg":
                return b, "svg", f"Simple Icons {ver}", url, SET_LICENCE["simple-icons"]
        except Exception:  # noqa: BLE001
            pass
    return None


def try_iconify(icon_id: str):
    prefix, nm = icon_id.split(":", 1)
    url = f"https://api.iconify.design/{prefix}/{nm}.svg?height=512"
    try:
        b = get(url)
        if kind_of(b) == "svg":
            return b, "svg", f"Iconify {icon_id}", url, SET_LICENCE.get(prefix, f"see iconify collection '{prefix}'")
    except Exception:  # noqa: BLE001
        pass
    return None


def try_site(domain: str):
    base = f"https://{domain}"
    try:
        html = get(base, 20).decode("utf8", "ignore")
    except Exception:  # noqa: BLE001
        html = ""
    links = re.findall(r"<link\b[^>]*>", html, re.I)
    cands = []
    for rel in ("apple-touch-icon", "icon"):
        for ln in links:
            m = re.search(r'rel=["\']([^"\']+)["\']', ln, re.I)
            h = re.search(r'href=["\']([^"\']+)["\']', ln, re.I)
            if m and h and rel in m.group(1).lower().split():
                sz = re.search(r'sizes=["\'](\d+)x', ln, re.I)
                cands.append((rel, int(sz.group(1)) if sz else (180 if rel == "apple-touch-icon" else 32), urllib.parse.urljoin(base + "/", h.group(1).replace("&amp;", "&"))))
    cands.sort(key=lambda c: (c[0] != "apple-touch-icon", -c[1]))
    cands.append(("favicon", 16, base + "/favicon.ico"))
    for rel, _sz, url in cands:
        try:
            b = get(url)
        except Exception:  # noqa: BLE001
            continue
        k = kind_of(b)
        if k in ("ico", "jpg", "webp"):
            b, k = to_png(b, k), "png"
        if not b or k not in ("svg", "png"):
            continue
        if k == "png" and min(png_size(b)) < 64:     # a 16 or 32 px favicon is too small for a tile: keep looking
            continue
        return b, k, f"site {rel} ({domain})", url, "Brand asset served by the brand's own site"
    return None


def freeze_scheme(svg: bytes, scheme: str) -> bytes:
    """An official favicon.svg often swaps colours with prefers-color-scheme through CSS variables. Inside a reel that would follow the
    render machine, so pin it to one of the brand's OWN two schemes (never a new colour): var(--x) becomes that scheme's value."""
    t = svg.decode("utf8", "ignore")
    st = re.search(r"<style[^>]*>(.*?)</style>", t, re.S)
    if not st or "prefers-color-scheme" not in st.group(1):
        return svg
    css = st.group(1)
    def block_vars(txt: str) -> dict:
        return dict(re.findall(r"(--[\w-]+)\s*:\s*([^;}{]+?)\s*;", txt))
    media = re.search(r"@media\s*\(\s*prefers-color-scheme\s*:\s*(\w+)\s*\)\s*\{(.*\})\s*\}", css, re.S)
    base = block_vars(css[:media.start()] if media else css)
    if media and media.group(1) == scheme:
        base.update(block_vars(media.group(2)))
    t = t[:st.start()] + t[st.end():]
    t = re.sub(r"var\((--[\w-]+)\)", lambda m: base.get(m.group(1), m.group(0)), t)
    return t.encode()


def add_viewbox(svg: bytes) -> bytes:
    """A favicon.svg with width/height but no viewBox does not scale in an <img> sized for a tile: add viewBox="0 0 w h"."""
    t = svg.decode("utf8", "ignore")
    m = re.search(r"<svg\b[^>]*>", t)
    if not m or "viewBox" in m.group(0):
        return svg
    w, h = re.search(r'\bwidth=["\']([\d.]+)', m.group(0)), re.search(r'\bheight=["\']([\d.]+)', m.group(0))
    if not (w and h):
        return svg
    tag = m.group(0)[:-1].rstrip("/") + f' viewBox="0 0 {w.group(1)} {h.group(1)}"' + ("/>" if m.group(0).endswith("/>") else ">")
    return (t[:m.start()] + tag + t[m.end():]).encode()


def try_url(url: str, label: str, licence: str = "Official press kit asset", scheme: str | None = None):
    try:
        b = get(url, 40)
    except Exception:  # noqa: BLE001
        return None
    k = kind_of(b)
    if k in ("ico", "jpg", "webp"):
        b, k = to_png(b, k), "png"
    if k == "svg" and scheme:
        b = freeze_scheme(b, scheme)
    if k == "svg":
        b = add_viewbox(b)
    return (b, k, label, url, licence) if b and k in ("svg", "png") else None


def try_commons(title: str):
    api = "https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode(
        {"action": "query", "titles": title, "prop": "imageinfo", "iiprop": "url|extmetadata", "format": "json"})
    try:
        pages = json.loads(get(api))["query"]["pages"]
        ii = next(iter(pages.values()))["imageinfo"][0]
        lic = ii.get("extmetadata", {}).get("LicenseShortName", {}).get("value", "see Commons page")
        b = get(ii["url"], 40)
        k = kind_of(b)
        if k in ("svg", "png"):
            return b, k, f"Wikimedia Commons ({title})", ii["url"], f"{lic} (Wikimedia Commons; logo is a trademark)"
    except Exception:  # noqa: BLE001
        pass
    return None


# ------------------------------------------------------------------ fetch one brand

def existing(key: str, kind: str) -> Path | None:
    names = [f"{key}.svg"] if kind == "glyph" else [f"{key}.icon.svg", f"{key}.icon.png", f"{key}.png"]   # <key>.png = an older logo.sh site icon
    return next((LOGOS / n for n in names if (LOGOS / n).exists() and (LOGOS / n).stat().st_size > 0), None)


def aspect(b: bytes, ext: str) -> float:
    if ext == "png":
        w, h = png_size(b)
        return w / h if h else 1.0
    head = b[:1500].decode("utf8", "ignore")
    m = re.search(r'viewBox=["\'][\d.\-]+[ ,]+[\d.\-]+[ ,]+([\d.]+)[ ,]+([\d.]+)', head)
    if m and float(m.group(2)):
        return float(m.group(1)) / float(m.group(2))
    w, h = re.search(r'\bwidth=["\']([\d.]+)', head), re.search(r'\bheight=["\']([\d.]+)', head)
    return float(w.group(1)) / float(h.group(1)) if w and h and float(h.group(1)) else 1.0


SUFFIX = {"glyph": "", "icon": ".icon", "wordmark": ".wordmark"}


def store(key: str, kind: str, hit, brand: str, sources: dict) -> Path:
    b, ext, src, url, lic = hit
    p = LOGOS / f"{key}{SUFFIX[kind]}.{ext}"
    for old in (LOGOS / f"{key}{SUFFIX[kind]}.{e}" for e in ("svg", "png")):
        if old != p and old.exists():
            old.unlink()
    p.write_bytes(b)
    sources[p.name] = {"brand": brand, "kind": kind, "source": src, "url": url, "licence": lic, "trademark": TM,
                       "fetched": dt.date.today().isoformat(), "bytes": len(b), "sha1": hashlib.sha1(b).hexdigest()[:12]}
    return p


def icon_candidates(v: dict):
    # the brand's own square icon first (favicon.svg / apple-touch-icon / press kit), set for wordmark-only brands (OpenAI, Stripe, Bloomberg)
    for u in v.get("icon_urls", []):
        yield lambda u=u: try_url(u, f"official site icon ({urllib.parse.urlparse(u).netloc})",
                                  "Brand asset served by the brand's own site", v.get("icon_scheme"))
    for iid in v.get("iconify", []):
        yield lambda iid=iid: try_iconify(iid)
    if v.get("domain"):
        yield lambda: try_site(v["domain"])
    for u in v.get("press", []):
        yield lambda u=u: try_url(u, "official press kit")
    yield lambda: try_commons(v.get("commons") or f"File:{v['name']} logo.svg")


def fetch(key: str, v: dict, sources: dict, force: bool) -> dict:
    res = {"key": key, "name": v["name"], "glyph": None, "icon": None, "wordmark": None, "hex": hexes().get(v.get("si") or "", None)}
    # glyph
    g = None if force else existing(key, "glyph")
    if g:
        res["glyph"] = g.name
        if g.name not in sources:       # a file logo.sh fetched earlier: record where it came from when it matches Simple Icons
            si = try_si(v["si"]) if v.get("si") else None
            same = si and hashlib.sha1(si[0]).hexdigest() == hashlib.sha1(g.read_bytes()).hexdigest()
            sources[g.name] = {"brand": v["name"], "kind": "glyph",
                               "source": si[2] if same else "pre-existing (logo.sh), source not recorded",
                               "url": si[3] if same else None, "licence": si[4] if same else "unknown: check before publishing",
                               "trademark": TM, "fetched": dt.date.fromtimestamp(g.stat().st_mtime).isoformat()}
    elif v.get("si"):
        hit = try_si(v["si"])
        if hit:
            res["glyph"] = store(key, "glyph", hit, v["name"], sources).name
    # app icon (roughly square); a wide mark on the way is kept as the wordmark
    wm = next((LOGOS / f"{key}.wordmark.{e}" for e in ("svg", "png") if (LOGOS / f"{key}.wordmark.{e}").exists()), None)
    res["wordmark"] = wm.name if wm else None
    ic = None if force else existing(key, "icon")
    if ic:
        res["icon"] = ic.name
        if ic.name not in sources:
            sources[ic.name] = {"brand": v["name"], "kind": "icon", "source": "pre-existing (logo.sh site icon), source not recorded",
                                "url": None, "licence": "unknown: check before publishing", "trademark": TM,
                                "fetched": dt.date.fromtimestamp(ic.stat().st_mtime).isoformat()}
    else:
        for cand in icon_candidates(v):
            hit = cand()
            if not hit:
                continue
            if not 0.6 <= aspect(hit[0], hit[1]) <= 1.6:
                if not res["wordmark"]:
                    res["wordmark"] = store(key, "wordmark", hit, v["name"], sources).name
                continue
            res["icon"] = store(key, "icon", hit, v["name"], sources).name
            break
    t = tile_file(key)
    res["tile"] = t.name if t else None
    res["source_icon"] = sources.get(res["icon"] or "", {}).get("source")
    res["source_glyph"] = sources.get(res["glyph"] or "", {}).get("source")
    res["source_wordmark"] = sources.get(res["wordmark"] or "", {}).get("source")
    return res


def tile_file(key: str) -> Path | None:
    """The file to put in a SQUARE tile (roster grid, logo drop, app tile): the colour app icon if it is roughly square, else the Simple
    Icons glyph (always square, drawn on the brand hex). Never a wordmark: a wide mark shrinks to a sliver in a square tile."""
    ic = existing(key, "icon")
    if ic and 0.8 <= aspect(ic.read_bytes(), ic.suffix[1:]) <= 1.25:
        return ic
    return existing(key, "glyph")


# ------------------------------------------------------------------ transcripts

def words_from_tx(tx: dict) -> list[dict]:
    out = []
    for sg in tx.get("segments", []):
        for w in sg.get("words", []) or []:
            t = (w.get("word") or w.get("text") or "").strip()
            if t:
                out.append({"t": t, "s": float(w["start"]), "e": float(w["end"])})
    return out


def reel_words(nn: str) -> list[dict]:
    t = load(BATCH / "takes.json", {})[nn]
    a, b, sp = float(t["a"]), float(t["b"]), 1.0
    client = BATCH.parent.parent
    try:
        pid = load(client / "raw" / t["clip"] / "project.json", {})["id"]
        sp = float(load(client / "ai-video-editor/app/data/projects" / pid / "work/speed.json", {})["speed"])
    except Exception:  # noqa: BLE001
        pass
    ws = words_from_tx(load(BATCH / "tx" / f"{t['clip']}.json", {}))
    return [{"t": w["t"], "s": round((w["s"] - a) / sp, 2), "e": round((w["e"] - a) / sp, 2)} for w in ws if a <= w["s"] < b]


def scan(words: list[dict], reg: dict) -> tuple[dict, list[str]]:
    """{key: [{t, said}]} for every alias said (whole words, longest alias first) + capitalised words the registry does not know."""
    toks = [norm(w["t"]) for w in words]
    alias = sorted(((a.split(), k) for k, v in reg.items() for a in v.get("aliases", []) + [norm(v["name"])]), key=lambda x: -len(x[0]))
    hits, used = {}, set()
    for i in range(len(toks)):
        for parts, k in alias:
            n = len(parts)
            seg = toks[i:i + n]
            joined = " ".join(seg)
            if (seg == parts or joined.replace(" ", "") == "".join(parts)) and not used.intersection(range(i, i + n)):
                hits.setdefault(k, []).append({"t": words[i].get("s"), "said": " ".join(w["t"] for w in words[i:i + n])})
                used.update(range(i, i + n))
                break
    known = {p for a, _ in alias for p in a}
    unknown = []
    for i, w in enumerate(words):
        raw = re.sub(r"[^\w.]", "", w["t"])
        prev = words[i - 1]["t"] if i else "."
        if raw[:1].isupper() and len(raw) > 2 and not re.search(r"[.?!]$", prev) and norm(raw) not in known and raw not in unknown \
                and raw not in {"I", "I'm", "I've", "I'll", "Ollie", "AI", "UK", "US", "OK", "SEO", "CTA", "API", "URL", "PDF"}:
            unknown.append(raw)
    return hits, unknown


# ------------------------------------------------------------------ main

def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--names")
    ap.add_argument("--reel")
    ap.add_argument("--tx", type=Path)
    ap.add_argument("--a", type=float, default=0.0)
    ap.add_argument("--b", type=float)
    ap.add_argument("--text", type=Path)
    ap.add_argument("--path")
    ap.add_argument("--icon", action="store_true", help="with --path: prefer the colour app icon over the glyph")
    ap.add_argument("--tile", action="store_true", help="with --path: a square file for a tile (app icon, else glyph), never a wordmark")
    ap.add_argument("--force", action="store_true")
    ap.add_argument("--strict", action="store_true")
    ap.add_argument("--list", action="store_true")
    args = ap.parse_args()
    reg = registry()
    LOGOS.mkdir(exist_ok=True)
    if args.list:
        for k, v in reg.items():
            print(f"{k:16} {v['name']:16} {', '.join(v.get('aliases', []))}")
        return 0
    if args.path:
        k, _ = lookup(args.path, reg)
        wm = next((LOGOS / f"{k}.wordmark.{e}" for e in ("svg", "png") if (LOGOS / f"{k}.wordmark.{e}").exists()), None)
        if args.tile:
            p = tile_file(k)
            if not p:
                print(f"NO SQUARE LOGO for {args.path}: only {wm.name if wm else 'nothing'} cached. Add the brand's apple-touch-icon or "
                      f"press kit icon to icon_urls in brands.json and run --names \"{args.path}\" --force", file=sys.stderr)
                return 1
            print(p)
            return 0
        order = ([existing(k, "icon"), existing(k, "glyph"), wm] if args.icon else [existing(k, "glyph"), existing(k, "icon"), wm])
        p = next((x for x in order if x), None)
        if not p:
            print(f"NO LOGO FOUND for {args.path}: run fetch_logos.py --names \"{args.path}\" first", file=sys.stderr)
            return 1
        print(p)
        return 0

    mentions: dict = {}
    unknown: list[str] = []
    if args.names:
        wanted = [lookup(n, reg) for n in re.split(r"[,\n]", args.names) if n.strip()]
    else:
        if args.reel:
            words = reel_words(args.reel)
        elif args.tx:
            ws = words_from_tx(load(args.tx, {}))
            words = [w for w in ws if args.a <= w["s"] < (args.b or 1e9)]
        elif args.text:
            words = [{"t": t, "s": None, "e": None} for t in args.text.read_text().split()]
        else:
            ap.error("give --names, --reel, --tx or --text")
        mentions, unknown = scan(words, reg)
        wanted = [(k, reg[k]) for k in mentions]
    if shutil.disk_usage("/").free < 1.5e9:
        print("STOP: less than 1.5 GB free on /", file=sys.stderr)
        return 2
    sources = load(SOURCES, {})
    rows, missing = [], []
    for k, v in wanted:
        r = fetch(k, v, sources, args.force)
        r["mentions"] = mentions.get(k, [])
        rows.append(r)
        if not r["glyph"] and not r["icon"] and not r["wordmark"]:
            missing.append(v["name"])
            print(f"NO LOGO FOUND for {v['name']}: add a press kit URL to brands.json, never draw one", file=sys.stderr)
        else:
            src = r["source_icon"] or r["source_wordmark"] or r["source_glyph"] or "cached"
            print(f"{v['name']:12} glyph={r['glyph'] or '-':16} icon={r['icon'] or '-':22} wordmark={r['wordmark'] or '-':24} {src}{'  (name not in registry: guessed)' if v.get('_guess') else ''}")
    save(SOURCES, {k: v for k, v in sorted(sources.items()) if (LOGOS / k).exists()})
    if args.reel:
        out = BATCH / "caps" / args.reel / "brands.json"
        out.parent.mkdir(parents=True, exist_ok=True)
        save(out, {"reel": args.reel, "timebase": "take seconds after the speed-up", "brands": rows, "unknownCapitalised": unknown})
        print(f"wrote {out}")
    if unknown:
        print(f"capitalised words not in the registry (check for tools): {', '.join(unknown[:30])}")
    return 1 if (missing and args.strict) else 0


if __name__ == "__main__":
    sys.exit(main())
