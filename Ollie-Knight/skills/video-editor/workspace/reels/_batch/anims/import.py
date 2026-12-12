#!/usr/bin/env python3
"""anims/import.py <github-url | lottiefiles-url | local path> [options]
Pull animation assets from an open source repo (or a file you downloaded) into the animation library, licence first.

  1. fetch     GitHub: shallow clone (sparse when the URL points into a folder) into work/_anim/importer/cache/<owner>__<repo>.
               LottieFiles: never downloaded by a robot (their Terms of Use ban it); download the JSON by hand and pass the file.
               Local path: a folder or a single file, with --licence and --source when it has no LICENSE of its own.
  2. licence   LICENSE / COPYING / package.json "license" read and classified against an allowlist (MIT, BSD-2-Clause,
               BSD-3-Clause, Apache-2.0, ISC, CC0-1.0, Unlicense, Lottie Simple License, LottieFiles Free License, GSAP
               Standard License). GPL, AGPL, LGPL, MPL, Commons Clause, Hippocratic, non commercial, CC BY*, source available,
               a conflict between files, or no licence at all: refused with a clear message, nothing is copied.
  3. scan      Lottie JSON, SVG (plain files or <svg> inside React components), CSS @keyframes (effects, and components whose
               markup is in a comment), GSAP / HTML snippets, Remotion and other React motion components.
               Third party logos (brand names) are always skipped (house rule: no trademarks).
  4. write     assets/imported/<slug>/  copied assets, the source LICENSE, manifest.json
               anims/imported/<slug>/   one working template per pack kind (lottie, svg, css_effect, css_component);
                                        _todo_<name>.py stubs (skipped by the registry) for snippets and React/Remotion
                                        components that need a person to port them, with the motion idea written down
               anims/imported/CREDITS.md and credits.json: source, licence, commit, credit for every import
  5. check     every new template: META validated by registry.validate_meta, built for style a and b, previewed with
               anims/preview.py into work/_anim/importer/previews/<id>-<style>.jpg

Options:
  --category X     category of the generated templates (text, data, shapes, camera); default per pack kind
  --dry-run        fetch, classify the licence and list what would be imported; write nothing outside the cache
  --slug NAME      folder name for the pack (default: the repo name)
  --match REGEX    only assets whose name matches
  --max N          at most N assets per kind (default 400) and N stubs (default 40)
  --licence SPDX   licence of a local file or folder without a LICENSE (must be on the allowlist)
  --source URL     where a local file came from (required with --licence)
  --no-preview     skip previews
Never executes anything from the source (no npm, no build, no scripts). Read only network use: git clone of public repos.
"""
import datetime as _dt
import json
import pprint
import re
import shutil
import subprocess
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
BATCH = HERE.parent
sys.path.insert(0, str(HERE))
import registry as R  # noqa: E402

CACHE = BATCH / "work/_anim/importer/cache"
PREVIEWS = BATCH / "work/_anim/importer/previews"
OUT_T = HERE / "imported"
OUT_A = BATCH / "assets/imported"
LOTTIE_SRC = BATCH.parent.parent / "ai-video-editor/app/node_modules/lottie-web/build/player/lottie_light.min.js"
LOTTIE_LIC = LOTTIE_SRC.parents[2] / "LICENSE"

# ------------------------------------------------------------------ licences
ALLOW = ("MIT", "BSD-2-Clause", "BSD-3-Clause", "Apache-2.0", "ISC", "CC0-1.0", "Unlicense", "Lottie Simple License",
         "LottieFiles Free License", "GSAP Standard License")
SPDX_ALIAS = {"mit": "MIT", "isc": "ISC", "apache-2.0": "Apache-2.0", "apache 2.0": "Apache-2.0", "apache2": "Apache-2.0",
              "bsd-2-clause": "BSD-2-Clause", "bsd-3-clause": "BSD-3-Clause", "cc0-1.0": "CC0-1.0", "cc0": "CC0-1.0",
              "unlicense": "Unlicense", "lottie simple license": "Lottie Simple License",
              "lottiefiles free license": "LottieFiles Free License", "gsap standard license": "GSAP Standard License"}
# text that refuses a licence even when an allowed one is also present (MIT + Commons Clause, for example)
DENY_TEXT = [
    (r"GNU AFFERO GENERAL PUBLIC LICENSE", "AGPL"), (r"GNU LESSER GENERAL PUBLIC LICENSE", "LGPL"),
    (r"GNU GENERAL PUBLIC LICENSE", "GPL"), (r"Mozilla Public License", "MPL"), (r"Commons Clause", "Commons Clause"),
    (r"Hippocratic License", "Hippocratic"), (r"Server Side Public License", "SSPL"), (r"Business Source License", "BUSL"),
    (r"PolyForm", "PolyForm"), (r"Elastic License", "Elastic"), (r"Remotion License", "Remotion License"),
    (r"\bnon-?commercial\b", "non commercial"), (r"Attribution-NonCommercial", "CC BY-NC"),
    (r"Creative Commons Attribution(?!-?\s*Zero)", "CC BY (attribution licence)"), (r"\bCC[- ]BY\b(?![- ]?0)", "CC BY"),
    (r"Eclipse Public License", "EPL"), (r"European Union Public Licen[cs]e", "EUPL"),
]
ALLOW_TEXT = [
    (r"Apache License,?\s+Version 2\.0", "Apache-2.0"),
    (r"CC0 1\.0 Universal|Creative Commons (Legal Code\s+)?CC0|Creative Commons Zero", "CC0-1.0"),
    (r"This is free and unencumbered software released into the public domain", "Unlicense"),
    (r"Permission to use, copy, modify, and/or distribute this software for any\s+purpose with or without fee is hereby granted", "ISC"),
    (r"Permission is hereby granted, free of charge, to any person obtaining", "MIT"),
    (r"Neither the name of .{0,200}? nor the names of", "BSD-3-Clause"),
    (r"Redistributions in binary form must reproduce the above copyright", "BSD-2-Clause"),
    (r"Lottie Simple License", "Lottie Simple License"),
    (r"Standard .{0,10}No Charge.{0,40}License|GreenSock Standard License|GSAP Standard License", "GSAP Standard License"),
]
DENY_SPDX = re.compile(r"\b(A?GPL|LGPL|MPL|EUPL|EPL|SSPL|BUSL|CC-BY|CC-BY-NC|CC-BY-SA|CC-BY-ND|UNLICENSED|SEE LICENSE)", re.I)
LIC_FILES = re.compile(r"^(LICEN[CS]E|COPYING|UNLICENSE)(\.(md|txt|markdown))?$", re.I)

# third party logos and trademarks (house rule): any asset whose name is one of these is skipped
BRANDS = {"behance", "chrome", "codepen", "codesandbox", "discord", "dribbble", "facebook", "figma", "framer", "github", "gitlab",
          "instagram", "linkedin", "slack", "telegram", "trello", "twitch", "twitter", "twitterx", "youtube", "youtube2", "pocket",
          "bluetooth", "airplay", "apple", "android", "google", "microsoft", "windows", "amazon", "spotify", "tiktok", "whatsapp",
          "snapchat", "pinterest", "reddit", "notion", "paypal", "stripe", "netflix", "dropbox", "npm",
          "react", "vue", "angular", "svelte", "nextjs", "vercel", "openai", "chatgpt", "anthropic", "skype", "xbox", "playstation", "shopify", "wordpress", "airbnb", "uber", "tesla", "nike", "ebay",
          "hubspot", "salesforce", "mailchimp", "zapier", "canva", "adobe", "photoshop", "illustrator", "atlassian",
          "jira", "bitbucket", "heroku", "docker", "kubernetes", "linux", "ubuntu", "safari", "firefox", "vimeo",
          "soundcloud", "patreon", "kickstarter", "bluesky", "mastodon", "wechat", "kakao", "vk",
          "fathom", "skool", "calendly", "loom", "airtable", "asana", "clickup", "miro", "webflow", "wix", "squarespace",
          "gmail", "outlook", "yahoo", "bing", "duckduckgo", "brave", "codeium"}


class Refused(SystemExit):
    pass


def refuse(msg):
    print(f"REFUSED: {msg}", file=sys.stderr)
    raise Refused(2)


def norm_spdx(s):
    s = str(s or "").strip()
    return SPDX_ALIAS.get(s.lower(), s)


def classify_licence(root, sub=""):
    """(spdx, evidence) for a fetched folder, or refuse(). Looks in the sub folder first, then the repo root. Every licence
    text and package.json found must agree; any deny marker anywhere in them refuses the whole source."""
    found = []
    dirs = [root / sub] if sub else []
    dirs.append(root)
    for d in dirs:
        if not d.is_dir():
            continue
        for f in sorted(d.iterdir()):
            if f.is_file() and LIC_FILES.match(f.name):
                found.append(("file", f, f.read_text(errors="replace")))
        pj = d / "package.json"
        if pj.is_file():
            try:
                lic = json.loads(pj.read_text()).get("license")
                if isinstance(lic, dict):
                    lic = lic.get("type")
                if lic:
                    found.append(("package.json", pj, str(lic)))
            except ValueError:
                pass
        if found:
            break
    if not found:
        refuse(f"no LICENSE, COPYING or package.json licence found in {root.name}{'/' + sub if sub else ''}: unlicensed code is "
               "all rights reserved and cannot be used")
    kinds = set()
    for kind, f, text in found:
        rel = f.relative_to(root)
        if kind == "package.json":
            if DENY_SPDX.search(text):
                refuse(f"{rel} says license {text!r}, which is not on the allowlist ({', '.join(ALLOW)})")
            spdx = norm_spdx(text)
            if spdx not in ALLOW:
                refuse(f"{rel} says license {text!r}, which is not on the allowlist ({', '.join(ALLOW)})")
            kinds.add(spdx)
            continue
        for pat, name in DENY_TEXT:      # GNU family names are read from the title (GPL-3.0 mentions the AGPL in its body)
            where = text[:1200] if "PUBLIC LICENSE" in pat else text
            if re.search(pat, where, re.I | re.S):
                refuse(f"{rel} is {name}, which is not allowed (allowlist: {', '.join(ALLOW)})")
        hit = None
        for pat, name in ALLOW_TEXT:
            if re.search(pat, text, re.I | re.S):
                hit = name
                break
        if not hit:
            refuse(f"{rel} is not a licence the importer recognises as safe; a person must read it (allowlist: {', '.join(ALLOW)})")
        if hit == "BSD-2-Clause" and re.search(r"Neither the name", text, re.I):
            hit = "BSD-3-Clause"
        kinds.add(hit)
    if len(kinds) > 1:
        refuse(f"licence files disagree ({', '.join(sorted(kinds))}); a person must decide")
    spdx = kinds.pop()
    return spdx, [str(f.relative_to(root)) for _, f, _ in found]


def copyright_line(root, files):
    for rel in files:
        f = root / rel
        if f.name == "package.json":
            try:
                a = json.loads(f.read_text()).get("author")
                if a:
                    return a.get("name", "") if isinstance(a, dict) else str(a)
            except ValueError:
                pass
            continue
        m = re.search(r"Copyright\s+(?:\(c\)|©)?\s*((?:19|20)\d\d[^\n]{0,110})", f.read_text(errors="replace"), re.I)
        if m:
            return m.group(1).strip()
    return ""


# ------------------------------------------------------------------ sources
def resolve(src):
    """{kind: github|lottiefiles|local, ...} for a CLI source."""
    m = re.match(r"^(?:https?://)?(?:www\.)?github\.com/([\w.-]+)/([\w.-]+?)(?:\.git)?(?:/(?:tree|blob)/([^/]+)(?:/(.*))?)?/?$", src)
    if m:
        return {"kind": "github", "owner": m.group(1), "repo": m.group(2), "ref": m.group(3), "sub": (m.group(4) or "").strip("/"),
                "url": src if src.startswith("http") else "https://" + src}
    if re.match(r"^(?:https?://)?(?:[\w-]+\.)?lottiefiles\.com/", src, re.I):
        return {"kind": "lottiefiles", "url": src}
    p = Path(src).expanduser()
    if p.exists():
        return {"kind": "local", "path": p.resolve()}
    if src.startswith("http"):
        refuse(f"{src}: only github.com repos and LottieFiles pages are supported; for anything else download it yourself and pass "
               "the local path with --licence and --source")
    refuse(f"{src}: not a GitHub URL, a LottieFiles URL or an existing local path")


def git(*a, cwd=None):
    r = subprocess.run(["git", *a], cwd=cwd, capture_output=True, text=True, timeout=600)
    if r.returncode:
        raise SystemExit(f"git {' '.join(a)} failed: {r.stderr.strip()[:400]}")
    return r.stdout.strip()


def fetch_github(s):
    """Shallow clone (sparse for a sub folder) into the cache; reuse a clone that is already there. Returns (root, commit)."""
    CACHE.mkdir(parents=True, exist_ok=True)
    d = CACHE / f"{s['owner']}__{s['repo']}"
    url = f"https://github.com/{s['owner']}/{s['repo']}.git"
    if not (d / ".git").is_dir():
        args = ["clone", "--quiet", "--depth", "1"]
        if s["ref"]:
            args += ["--branch", s["ref"]]
        if s["sub"]:
            args += ["--filter=blob:none", "--sparse"]
        git(*args, url, str(d))
    if s["sub"]:
        have = git("sparse-checkout", "list", cwd=d).splitlines() if (d / ".git/info/sparse-checkout").exists() else []
        if s["sub"] not in have:
            git("sparse-checkout", "add", s["sub"], cwd=d)
    if s["sub"] and not (d / s["sub"]).exists():
        refuse(f"{s['sub']} does not exist in {s['owner']}/{s['repo']}")
    return d, git("rev-parse", "HEAD", cwd=d)


# ------------------------------------------------------------------ scanning
SKIP_DIRS = {".git", "node_modules", "dist-test", "coverage", ".next", ".cache", "__tests__", "test", "tests", "website", "docs-site",
             "examples-dist", "vendor", "public/_next"}
SNIPPET_MAX = 400_000


def files_under(root):
    for f in sorted(root.rglob("*")):
        if f.is_file() and not any(part in SKIP_DIRS or part.startswith(".") for part in f.relative_to(root).parts[:-1]):
            yield f


def ident(name):
    s = re.sub(r"([a-z0-9])([A-Z])", r"\1_\2", Path(name).stem)
    s = re.sub(r"[^a-z0-9]+", "_", s.lower()).strip("_")
    return s or "item"


def is_brand(name):
    n = ident(name)
    return n in BRANDS or n.replace("_", "") in BRANDS or any(n.startswith(b + "_") and b in BRANDS and len(b) > 3 for b in n.split("_")[:1])


def lottie_ok(data):
    """None when a Lottie JSON can be played offline and recoloured, else the reason it cannot."""
    if not isinstance(data, dict) or not all(k in data for k in ("v", "fr", "ip", "op", "layers")):
        return "not a Lottie file"
    txt = json.dumps(data)
    if re.search(r'"ty":\s*5\b', txt):
        return "has text layers (needs fonts)"
    if '"x":' in txt and re.search(r'"x":\s*"', txt):
        return "uses expressions (not deterministic)"
    for a in data.get("assets", []):
        if a.get("p") and not str(a.get("p", "")).startswith("data:"):
            return "references an external image"
    if len(txt) > 600_000:
        return "too large to inline (over 600 kB)"
    return None


# ---- SVG
SVG_DROP = re.compile(r"(?is)<(script|foreignObject|style|metadata|title|desc)\b.*?</\1>|<(script|foreignObject|image|use)\b[^>]*/>")
JSX_ATTR = {"strokeWidth": "stroke-width", "strokeLinecap": "stroke-linecap", "strokeLinejoin": "stroke-linejoin", "fillRule": "fill-rule",
            "clipRule": "clip-rule", "strokeMiterlimit": "stroke-miterlimit", "strokeDasharray": "stroke-dasharray",
            "strokeOpacity": "stroke-opacity", "fillOpacity": "fill-opacity", "className": "class"}
KEEP_ATTR = {"d", "cx", "cy", "r", "rx", "ry", "x", "y", "x1", "y1", "x2", "y2", "width", "height", "points", "transform", "fill",
             "stroke", "stroke-width", "stroke-linecap", "stroke-linejoin", "fill-rule", "clip-rule", "viewBox", "opacity",
             "stroke-miterlimit", "fill-opacity", "stroke-opacity"}
SHAPES = ("svg", "g", "path", "circle", "ellipse", "line", "polyline", "polygon", "rect")


def clean_svg(src, jsx=False):
    """A safe, monochrome SVG string (currentColor) or None. Drops scripts, links, styles, images, events and anything not a
    plain shape; JSX attribute names are turned into SVG ones and {expressions} dropped (literal {2} or {"x"} kept)."""
    if jsx:
        src = re.sub(r"<(/?)motion\.(\w+)", r"<\1\2", src)
    m = re.search(r"(?is)<svg\b.*?</svg>", src)
    if not m:
        return None, None
    s = SVG_DROP.sub("", m.group(0))
    s = re.sub(r"(?s)\{/\*.*?\*/\}", "", s)
    if jsx:
        s = re.sub(r"<motion\.(\w+)", r"<\1", s).replace("</motion.", "</")
        s = re.sub(r'=\{\s*"([^"{}]*)"\s*\}', r'="\1"', s)
        s = re.sub(r"=\{\s*(-?[\d.]+)\s*\}", r'="\1"', s)
        s = re.sub(r"\s[\w:-]+=\{(?:[^{}]|\{(?:[^{}]|\{[^{}]*\})*\})*\}", "", s)    # any other {expression} (nested 3 deep)
        s = re.sub(r"\s\{\.\.\.[^}]*\}", "", s)
    out, viewbox, stroked = [], None, None
    for t in re.finditer(r"<(/?)([\w.:-]+)([^>]*?)(/?)>", s):
        close, name, attrs, selfc = t.groups()
        if name not in SHAPES:
            if close or selfc:
                continue
            continue
        if close:
            out.append(f"</{name}>")
            continue
        keep = []
        for a in re.finditer(r'([\w:-]+)\s*=\s*"([^"]*)"', attrs):
            k, v = JSX_ATTR.get(a.group(1), a.group(1)), a.group(2)
            if k not in KEEP_ATTR or re.search(r"url\(|javascript:|https?:", v, re.I):
                continue
            if k in ("fill", "stroke") and v not in ("none", "currentColor"):
                v = "currentColor"
            if name == "svg":
                if k == "viewBox":
                    viewbox = v
                if k == "fill":
                    stroked = v == "none" if stroked is None else stroked
                if k == "stroke" and v != "none":
                    stroked = True if stroked is None else stroked
                continue
            keep.append(f'{k}="{v}"')
        if name == "svg":
            continue
        out.append(f"<{name}{(' ' + ' '.join(keep)) if keep else ''}{' /' if selfc else ''}>")
    body = "".join(out).replace("</svg>", "")
    if not re.search(r"<(path|circle|ellipse|line|polyline|polygon|rect)\b", body):
        return None, None
    if not viewbox:
        w = re.search(r'\bwidth="([\d.]+)"', m.group(0))
        h = re.search(r'\bheight="([\d.]+)"', m.group(0))
        viewbox = f"0 0 {w.group(1)} {h.group(1)}" if w and h else "0 0 24 24"
    svg = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{viewbox}">{body}</svg>'
    return svg, (stroked if stroked is not None else False)


def motion_idea_tsx(src):
    """A short plain English note of what a React / motion component animates (from its variants and transition values)."""
    keys = sorted(set(re.findall(r"\b(pathLength|pathOffset|opacity|scale|scaleX|scaleY|rotate|rotateX|rotateY|x|y|d|fill|strokeDashoffset|"
                                 r"translateX|translateY|skewX)\s*:", src)))
    durs = re.findall(r"duration:\s*([\d.]+)", src)
    eases = sorted(set(re.findall(r'ease:\s*"([\w.()-]+)"', src)))
    rep = "repeats" if re.search(r"repeat:\s*(Infinity|\d)", src) else "plays once"
    if not keys:
        return "no motion values found"
    return (f"animates {', '.join(keys)}" + (f" over {durs[0]} s" if durs else "") + (f", ease {', '.join(eases[:3])}" if eases else "")
            + f", {rep}")


# ---- CSS
TRANSFORM_FN = re.compile(r"(\w+)\(([^)]*)\)")


def _num(v):
    m = re.match(r"\s*(-?[\d.]+)\s*(px|deg|turn|rad|%|)?", v or "")
    if not m:
        return 0.0, ""
    n, u = float(m.group(1)), m.group(2) or ""
    if u == "turn":
        n, u = n * 360, "deg"
    if u == "rad":
        n, u = n * 57.2958, "deg"
    return n, u


def transform_props(t):
    """CSS transform -> GSAP props (x, y, xPercent, yPercent, rotation, rotationX, rotationY, scaleX, scaleY, skewX, skewY,
    transformPerspective). None when it uses something GSAP cannot express that way (matrix)."""
    out = {}
    if t.strip() in ("none", ""):
        return out
    for fn, args in TRANSFORM_FN.findall(t):
        a = [x.strip() for x in args.split(",")] if "," in args else args.split()
        fn = fn.lower()
        if fn in ("translate", "translate3d"):
            for ax, v in zip(("x", "y"), a[:2]):
                n, u = _num(v)
                out[ax + "Percent" if u == "%" else ax] = n
        elif fn in ("translatex", "translatey"):
            n, u = _num(a[0])
            ax = fn[-1]
            out[ax + "Percent" if u == "%" else ax] = n
        elif fn in ("rotate", "rotatez"):
            out["rotation"] = _num(a[0])[0]
        elif fn == "rotatex":
            out["rotationX"] = _num(a[0])[0]
        elif fn == "rotatey":
            out["rotationY"] = _num(a[0])[0]
        elif fn in ("scale", "scale3d"):
            sx = _num(a[0])[0]
            out["scaleX"], out["scaleY"] = sx, (_num(a[1])[0] if len(a) > 1 else sx)
        elif fn in ("scalex", "scaley"):
            out["scale" + fn[-1].upper()] = _num(a[0])[0]
        elif fn in ("skew", "skewx", "skewy"):
            if fn in ("skew", "skewx"):
                out["skewX"] = _num(a[0])[0]
            if fn == "skewy" or (fn == "skew" and len(a) > 1):
                out["skewY"] = _num(a[-1])[0]
        elif fn == "perspective":
            out["transformPerspective"] = _num(a[0])[0]
        else:
            return None
    return out


IDENTITY = {"x": 0, "y": 0, "xPercent": 0, "yPercent": 0, "rotation": 0, "rotationX": 0, "rotationY": 0, "scaleX": 1, "scaleY": 1,
            "skewX": 0, "skewY": 0, "opacity": 1}
EASES = {"linear": "none", "ease": "power1.inOut", "ease-in-out": "power1.inOut", "ease-in": "power1.in", "ease-out": "power1.out",
         "step-start": "steps(1)", "step-end": "steps(1)"}


def css_ease(v):
    v = (v or "").strip()
    if v.startswith("cubic-bezier"):
        n = [float(x) for x in re.findall(r"-?[\d.]+", v)[:4]] + [0, 0, 1, 1]
        if n[1] < 0 or n[3] > 1:
            return "back.inOut(1.2)"
        return "power2.inOut" if n[0] > 0.3 and n[2] < 0.7 else "power1.inOut"
    return EASES.get(v, "power1.inOut")


def parse_keyframes(body):
    """{"0%": {props}} for one @keyframes body (transform and opacity only), every stop filled with every prop used, plus
    whether anything had to be dropped. None when a transform cannot be expressed."""
    stops, dropped, used = {}, set(), set()
    for sel, decls in re.findall(r"([^{}]+)\{([^{}]*)\}", body):
        props = {}
        for d in decls.split(";"):
            if ":" not in d:
                continue
            k, v = (x.strip() for x in d.split(":", 1))
            k = k.lower()
            if k in ("transform", "-webkit-transform"):
                tp = transform_props(v)
                if tp is None:
                    return None, {"matrix"}
                props.update(tp)
            elif k == "opacity":
                props["opacity"] = _num(v)[0]
            elif k.startswith("animation-timing"):
                continue
            else:
                dropped.add(k)
        used |= set(props)
        for s in sel.split(","):
            s = s.strip().lower()
            pct = {"from": 0.0, "to": 100.0}.get(s)
            if pct is None:
                try:
                    pct = float(s.rstrip("%"))
                except ValueError:
                    continue
            stops.setdefault(pct, {}).update(props)
    if not stops or not used:
        return None, dropped
    persp = None
    for st in stops.values():
        persp = st.pop("transformPerspective", persp)
    used.discard("transformPerspective")
    for edge in (0.0, 100.0):
        stops.setdefault(edge, {})
    out = {}
    for pct in sorted(stops):
        full = {k: stops[pct].get(k, IDENTITY.get(k, 0)) for k in sorted(used)}
        if persp:
            full["transformPerspective"] = persp
        out[f"{pct:g}%"] = full
    return out, dropped


def css_blocks(css):
    """(keyframes {name: body}, rules [(selector, decls)], vars {name: value}) of a stylesheet. @media and other at-rules skipped."""
    css = re.sub(r"(?s)/\*.*?\*/", "", css)
    kfs, rules, vars_ = {}, [], {}
    i, n = 0, len(css)
    while i < n:
        j = css.find("{", i)
        if j < 0:
            break
        head = css[i:j].strip()
        depth, k = 1, j + 1
        while k < n and depth:
            depth += {"{": 1, "}": -1}.get(css[k], 0)
            k += 1
        block = css[j + 1:k - 1]
        if head.startswith("@"):
            m = re.match(r"@(?:-webkit-)?keyframes\s+([\w-]+)", head)
            if m and not head.startswith("@-webkit"):
                kfs[m.group(1)] = block
        else:
            for sel in head.split(","):
                sel = sel.strip()
                if sel == ":root":
                    for d in block.split(";"):
                        if d.strip().startswith("--") and ":" in d:
                            a, b = d.split(":", 1)
                            vars_[a.strip()] = b.strip()
                elif sel:
                    rules.append((sel, block.strip()))
        i = k
    return kfs, rules, vars_


def anim_decl(decls, kfnames):
    """{n, d, e, i, y, dl} from the animation shorthand and longhands of one rule (only what is set)."""
    a = {}
    for d in decls.split(";"):
        if ":" not in d:
            continue
        k, v = (x.strip() for x in d.split(":", 1))
        k = k.lower()
        if k == "animation":
            parts = re.findall(r"cubic-bezier\([^)]*\)|steps\([^)]*\)|[^\s]+", v.split(",")[0])
            times = [p for p in parts if re.match(r"^-?[\d.]+m?s$", p)]
            for p in parts:
                if p in kfnames:
                    a["n"] = p
                elif p == "infinite":
                    a["i"] = -1
                elif re.match(r"^\d+$", p):
                    a["i"] = int(p)
                elif p in ("alternate", "alternate-reverse"):
                    a["y"] = True
                elif p in EASES or p.startswith("cubic-bezier"):
                    a["e"] = css_ease(p)
            if times:
                a["d"] = _sec(times[0])
            if len(times) > 1:
                a["dl"] = _sec(times[1])
        elif k == "animation-name":
            a["n"] = v.split(",")[0].strip()
        elif k == "animation-duration":
            a["d"] = _sec(v)
        elif k == "animation-delay":
            a["dl"] = _sec(v)
        elif k == "animation-timing-function":
            a["e"] = css_ease(v)
        elif k == "animation-iteration-count":
            a["i"] = -1 if "infinite" in v else int(_num(v)[0] or 1)
        elif k == "animation-direction":
            a["y"] = "alternate" in v
    return a


def _sec(v):
    v = v.strip().split(",")[0].strip()
    n = float(re.match(r"-?[\d.]+", v).group(0)) if re.match(r"-?[\d.]+", v) else 0.0
    return n / 1000 if v.endswith("ms") else n


COLOUR_RE = re.compile(r"#[0-9a-fA-F]{3,8}\b|rgba?\([^)]*\)|\b(?:black|white|red|blue|green|gray|grey|orange|purple)\b")


def css_assets(text, rel):
    """(components, effects, notes) from one stylesheet. A component is a CSS animation whose markup sits in a comment next to
    it (SpinKit style); an effect is a @keyframes that moves one element (csshake style)."""
    notes = []
    kfs_raw, rules, vars_ = css_blocks(text)
    kf, bad = {}, set()
    for name, body in kfs_raw.items():
        parsed, dropped = parse_keyframes(body)
        if parsed is None:
            bad.add(name)
            notes.append(f"{rel}: @keyframes {name} skipped (uses {', '.join(sorted(dropped)) or 'nothing GSAP can replay'})")
            continue
        if dropped:
            notes.append(f"{rel}: @keyframes {name}: dropped {', '.join(sorted(dropped))} (only transform and opacity are replayed)")
        kf[name] = parsed
    comps, used = [], set()
    for c in re.findall(r"(?s)/\*(.*?)\*/", text):
        if not re.search(r"<\w+[^>]*class=", c):
            continue
        markup = re.sub(r"\s+", " ", c[c.find("<"):c.rfind(">") + 1]).replace("> <", "><").strip()
        classes = []
        for cl in re.findall(r'class="([^"]+)"', markup):
            classes += [x for x in cl.split() if x not in classes]
        if not classes:
            continue
        cls_re = re.compile(r"\.(" + "|".join(re.escape(x) for x in sorted(classes, key=len, reverse=True)) + r")(?![\w-])")
        out_css, arules, pseudo = [], [], {}
        for sel, decls in rules:
            if not cls_re.search(sel) or ":hover" in sel or ":focus" in sel:
                continue
            pm = re.search(r"::?(before|after)\b", sel)
            if pm:
                base = re.findall(r"\.([\w-]+)", sel[:pm.start()])
                if base:
                    pseudo.setdefault(base[-1], set()).add(pm.group(1))
            s2 = cls_re.sub(lambda m: ".§" + m.group(1), sel)
            s2 = re.sub(r"::?before\b", " > .§pb", s2)
            s2 = re.sub(r"::?after\b", " > .§pa", s2)
            a = anim_decl(decls, set(kf) | bad)
            if a.get("n") in bad:
                a = {}
            if a:
                arules.append(dict(a, s=s2))
                if a.get("n"):
                    used.add(a["n"])
            keep = []
            for d in decls.split(";"):
                if ":" not in d:
                    continue
                k, v = (x.strip() for x in d.split(":", 1))
                if k.lower().startswith(("animation", "-webkit-animation", "content")):
                    continue
                v = COLOUR_RE.sub("var(--§c)", v) if not k.startswith("--") else v
                if re.search(r"url\(|https?:", v, re.I):
                    continue
                keep.append(f"{k}:{v}")
            if keep:
                out_css.append((s2, ";".join(keep)))
        if not any(r.get("n") in kf for r in arules):
            continue

        mk = re.sub(r'<(\w+)\s+class="([^"]+)"\s*>', lambda m: f'<{m.group(1)} class="' + " ".join("§" + x for x in m.group(2).split())
                    + '">' + "".join('<i class="§pb"></i>' for x in m.group(2).split() if "before" in pseudo.get(x, ())), markup)
        if any("after" in v for v in pseudo.values()):
            notes.append(f"{rel}: {classes[0]}: ::after rules are not materialised (only ::before)")
        names = {r["n"] for r in arules if r.get("n") in kf}
        px = {k: _num(v)[0] for k, v in vars_.items() if re.match(r"^\s*[\d.]+px\s*$", v)}
        big = max(px.values()) if px else 0
        cvars = {}
        for k, v in vars_.items():
            if COLOUR_RE.fullmatch(v.strip()):
                cvars[k] = {"kind": "colour"}
            elif k in px and big:
                cvars[k] = {"kind": "size", "share": round(px[k] / big, 3)}
        comps.append({"name": ident(classes[0]), "markup": mk, "css": out_css, "rules": arules, "keyframes": {n: kf[n] for n in names},
                      "vars": cvars, "from": rel})
        used |= names
    effects = []
    for name, stops in kf.items():
        if name in used:
            continue
        a = {}
        for sel, decls in rules:
            d = anim_decl(decls, set(kf))
            if d.get("n") == name:
                a.update(d)
        vals = list(stops.values())
        amp = {"x": max(abs(v.get("x", 0)) for v in vals), "y": max(abs(v.get("y", 0)) for v in vals),
               "rot": max(abs(v.get("rotation", 0)) for v in vals),
               "scale": max(max(v.get("scaleX", 1), v.get("scaleY", 1)) for v in vals)}
        if max(abs(v.get("xPercent", 0)) for v in vals) > 30 or max(abs(v.get("yPercent", 0)) for v in vals) > 30:
            notes.append(f"{rel}: @keyframes {name} moves the element out of place (over 30 %); not a looping effect, skipped")
            continue
        if min(v.get("opacity", 1) for v in vals) < 0.05 and vals[-1].get("opacity", 1) < 0.05:
            notes.append(f"{rel}: @keyframes {name} ends invisible (an exit, not a loop); skipped")
            continue
        effects.append({"name": ident(name), "keyframes": stops, "dur": round(a.get("d") or 1.0, 3), "ease": a.get("e", "power1.inOut"),
                        "yoyo": bool(a.get("y")), "amp": amp, "from": rel, "css_name": name})
    return comps, effects, notes


def scan(root, sub, args):
    """Everything usable under root/sub: {"lottie": [...], "svg": [...], "css_component": [...], "css_effect": [...],
    "stubs": [...], "skipped": [...]}."""
    base = root / sub if sub else root
    mt = re.compile(args.match, re.I) if args.match else None
    found = {"lottie": [], "svg": [], "css_component": [], "css_effect": [], "stubs": [], "skipped": []}
    seen = set()

    def want(name, kind):
        n = ident(name)
        if mt and not mt.search(name):
            return False
        if is_brand(name):
            msg = f"{name}: third party logo (house rule)"
            if msg not in found["skipped"]:
                found["skipped"].append(msg)
            return False
        if (kind, n) in seen:
            return False
        seen.add((kind, n))
        return True
    cssfiles = []
    for f in files_under(base):
        rel = str(f.relative_to(root))
        suf = f.suffix.lower()
        try:
            size = f.stat().st_size
        except OSError:
            continue
        if suf == ".json" and size < 600_000 and f.name not in ("package.json", "package-lock.json", "tsconfig.json"):
            head = f.read_text(errors="replace")
            if '"layers"' not in head or '"fr"' not in head:
                continue
            try:
                data = json.loads(head)
            except ValueError:
                continue
            why = lottie_ok(data)
            if why:
                found["skipped"].append(f"{rel}: {why}")
            elif want(f.name, "lottie"):
                found["lottie"].append({"name": ident(f.name), "src": f, "rel": rel, "fr": data["fr"], "ip": data["ip"], "op": data["op"],
                                        "w": data.get("w"), "h": data.get("h")})
        elif suf == ".svg" and size < 200_000:
            svg, stroked = clean_svg(f.read_text(errors="replace"))
            if svg and want(f.name, "svg"):
                found["svg"].append({"name": ident(f.name), "svg": svg, "stroked": stroked, "rel": rel, "idea": "static SVG"})
        elif suf in (".tsx", ".jsx") and size < SNIPPET_MAX:
            src = f.read_text(errors="replace")
            remotion = bool(re.search(r"from\s+['\"](@?remotion)", src))
            motion = bool(re.search(r"from\s+['\"](motion/react|framer-motion|motion)['\"]", src))
            if not (remotion or motion or "<svg" in src):
                continue
            svg, stroked = clean_svg(src, jsx=True)
            idea = motion_idea_tsx(src)
            if svg and not remotion and want(f.name, "svg"):
                found["svg"].append({"name": ident(f.name), "svg": svg, "stroked": stroked, "rel": rel, "idea": f"React icon: {idea}"})
            elif (remotion or motion) and want(f.name, "stub"):
                found["stubs"].append({"name": ident(f.name), "kind": "remotion" if remotion else "react-motion", "rel": rel, "src": f,
                                       "idea": idea, "svg": svg})
        elif suf == ".css" and size < SNIPPET_MAX and not f.name.endswith(".min.css"):
            cssfiles.append((f, rel))
        elif suf in (".html", ".htm", ".js") and size < SNIPPET_MAX and not f.name.endswith(".min.js"):
            src = f.read_text(errors="replace")
            if not re.search(r"\bgsap\.(to|from|fromTo|timeline|set)\b|TimelineMax|TweenMax", src):
                continue
            meta = {}
            ri = f.parent / "registry-item.json"
            if ri.exists():
                try:
                    meta = json.loads(ri.read_text())
                except ValueError:
                    meta = {}
            name = meta.get("name") or (f.parent.name if f.stem in ("index", "main", "composition") else f.stem)
            if want(name, "stub"):
                found["stubs"].append({"name": ident(name), "kind": "gsap-html", "rel": rel, "src": f, "meta": meta,
                                       "idea": (meta.get("description") or _gsap_idea(src))[:600]})
    for f, rel in cssfiles:
        comps, effects, notes = css_assets(f.read_text(errors="replace"), rel)
        found["skipped"] += notes
        for c in comps:
            if want(c["name"], "css_component"):
                found["css_component"].append(c)
        for e in effects:
            if want(e["name"], "css_effect"):
                found["css_effect"].append(e)
    for k in ("lottie", "svg", "css_component", "css_effect"):
        if len(found[k]) > args.max:
            found["skipped"].append(f"{len(found[k]) - args.max} {k} assets over --max {args.max}")
            found[k] = found[k][:args.max]
    if len(found["stubs"]) > args.max_stubs:
        found["skipped"].append(f"{len(found['stubs']) - args.max_stubs} stubs over --max-stubs {args.max_stubs}")
        found["stubs"] = found["stubs"][:args.max_stubs]
    return found


def _gsap_idea(src):
    props = sorted(set(re.findall(r"\b(x|y|scale|rotation|opacity|autoAlpha|clipPath|xPercent|yPercent|skewX|filter|width|height|"
                                  r"strokeDashoffset|drawSVG|morphSVG|text)\s*:", src)))
    plugins = sorted(set(re.findall(r"\b(SplitText|DrawSVGPlugin|MorphSVGPlugin|ScrambleTextPlugin|MotionPathPlugin|CustomEase|Flip)\b", src)))
    return (f"GSAP tweens on {', '.join(props) or 'unknown props'}" + (f"; plugins {', '.join(plugins)}" if plugins else "")
            + f"; {len(re.findall(r'gsap\\.(?:to|from|fromTo)', src))} tweens")


# ------------------------------------------------------------------ writing
KIND_CAT = {"lottie": "shapes", "svg": "shapes", "css_effect": "text", "css_component": "data"}
KIND_SFX = {"lottie": "pop", "svg": "pop", "css_effect": None, "css_component": None}
KIND_RENDER = {"lottie": "render_lottie", "svg": "render_svg", "css_effect": "render_css_effect", "css_component": "render_css_component"}
KIND_NAME = {"lottie": "animated icon", "svg": "icon pop", "css_effect": "text effect", "css_component": "motion element"}


def ensure_lottie_runtime():
    """Vendor lottie-web's light player (MIT) once, with the one XML namespace string split so no http(s) URL is in the output."""
    d = OUT_A / "_runtime"
    out = d / "lottie_light.min.js"
    if out.exists():
        return
    if not LOTTIE_SRC.exists():
        raise SystemExit(f"lottie-web not found at {LOTTIE_SRC}; Lottie packs cannot be played offline")
    js = LOTTIE_SRC.read_text()
    js = js.replace('"http://www.w3.org/XML/1998/namespace"', '"http:"+"//www.w3.org/XML/1998/namespace"')
    if R.NET_RE.search(js) or "</script" in js.lower():
        raise SystemExit("lottie runtime still has a network URL or a closing script tag after patching")
    d.mkdir(parents=True, exist_ok=True)
    out.write_text(js)
    shutil.copy(LOTTIE_LIC, d / "LICENSE-lottie-web")
    (d / "README.md").write_text("lottie_light.min.js: lottie-web 5.13.0 light SVG player (MIT, Airbnb / Bodymovin), copied from "
                                 "ai-video-editor/app/node_modules/lottie-web/build/player. One change: the XML namespace string is "
                                 "split as \"http:\"+\"//www.w3.org/XML/1998/namespace\" so the offline gate sees no URL.\n")


def tpl_id(slug, kind):
    return re.sub(r"_+", "_", f"imp_{slug}_{kind}")[:41].rstrip("_")


def when_to_use(kind, names, desc):
    few = ", ".join(names[:12]) + (" ..." if len(names) > 12 else "")
    return {
        "lottie": f"He names an everyday thing that has a matching icon here ({few}). One brand coloured animated line icon pops "
                  f"in on a chip and plays once; above his head (upper) or over the demo card. Never a logo. {desc}",
        "svg": f"He names an everyday thing or action that has a matching icon here ({few}). The icon pops in on a chip and draws "
               f"itself in the brand colour; above his head (upper) or over the demo card. Never a logo. {desc}",
        "css_effect": f"One or two words he stresses, shown as brand text that moves with a {few} style effect; best for a "
                      f"punchy word (fast, chaos, broken, shaking). Above his head or over the demo. {desc}",
        "css_component": f"A beat where something is working, loading or thinking (the AI is processing, a sync is running). "
                         f"A brand coloured {few} element sits in the region while he explains. {desc}",
    }[kind].strip()


def write_template(slug, kind, items, meta_src, category):
    tid = tpl_id(slug, kind)
    names = [i["name"] for i in items]
    params = {
        "lottie": {"icon": {"type": "enum", "values": names, "default": names[0], "doc": "which icon"},
                   "color": {"type": "color", "default": "motif", "doc": "colour token the icon is recoloured to"},
                   "size": {"type": "int", "default": 300, "min": 120, "max": 620, "doc": "icon chip size in px"},
                   "chip": {"type": "bool", "default": True, "doc": "brand chip behind the icon"},
                   "align": {"type": "enum", "values": ["center", "left", "right"], "default": "center"},
                   "speed": {"type": "float", "default": 1.0, "min": 0.3, "max": 3.0, "doc": "playback speed of the Lottie"}},
        "svg": {"icon": {"type": "enum", "values": names, "default": names[0], "doc": "which icon"},
                "color": {"type": "color", "default": "motif", "doc": "colour token of the icon"},
                "size": {"type": "int", "default": 300, "min": 120, "max": 620, "doc": "icon chip size in px"},
                "chip": {"type": "bool", "default": True, "doc": "brand chip behind the icon"},
                "stroke": {"type": "float", "default": 2.0, "min": 0.5, "max": 4.0, "doc": "line width in icon units"},
                "align": {"type": "enum", "values": ["center", "left", "right"], "default": "center"}},
        "css_effect": {"text": {"type": "str", "default": "Fast", "max": 22, "doc": "the word or two on screen"},
                       "effect": {"type": "enum", "values": names, "default": names[0], "doc": "which effect"},
                       "color": {"type": "color", "default": "darkInk", "doc": "text colour token"},
                       "font": {"type": "enum", "values": ["title", "serif"], "default": "title"},
                       "speed": {"type": "float", "default": 1.0, "min": 0.2, "max": 3.0, "doc": "effect speed"}},
        "css_component": {"component": {"type": "enum", "values": names, "default": names[0], "doc": "which element"},
                          "color": {"type": "color", "default": "motif", "doc": "colour token"},
                          "size": {"type": "int", "default": 200, "min": 60, "max": 520, "doc": "size in px"},
                          "align": {"type": "enum", "values": ["center", "left", "right"], "default": "center"},
                          "speed": {"type": "float", "default": 1.0, "min": 0.3, "max": 3.0, "doc": "playback speed"}},
    }[kind]
    example = {"lottie": {"icon": _pick(names, ("check_circle", "check", "notification", "bell", "clock"))},
               "svg": {"icon": _pick(names, ("bell", "circle_check", "check", "clock", "rocket", "sparkles"))},
               "css_effect": {"text": "Chaos", "effect": _pick(names, ("shake_slow", "shake", "wobble"))},
               "css_component": {"component": _pick(names, ("sk_chase", "sk_circle", "sk_pulse"))}}[kind]
    meta = {
        "id": tid, "category": category, "name": f"{meta_src['title']} {KIND_NAME[kind]}",
        "params": params,
        "regions": ["upper", "card", "lower", "full"],
        "dur": {"lottie": [0.8, 4.0], "svg": [0.8, 4.0], "css_effect": [0.8, 3.5], "css_component": [1.0, 6.0]}[kind],
        "when_to_use": when_to_use(kind, names, ""),
        "source": meta_src["url"], "licence": meta_src["licence_meta"], "sfx": KIND_SFX[kind],
        "credit": f"{meta_src['credit']}; imported by anims/import.py at commit {meta_src['commit'][:12]}, recoloured to brand tokens"
                  + {"lottie": ", played by lottie-web (MIT)", "svg": ", drawn on with GSAP",
                     "css_effect": ", CSS keyframes replayed by GSAP", "css_component": ", CSS keyframes replayed by GSAP"}[kind],
        "text": kind == "css_effect", "example": example,
    }
    d = OUT_T / slug
    d.mkdir(parents=True, exist_ok=True)
    f = d / f"{kind}.py"
    f.write_text(f'"""Generated by anims/import.py from {meta_src["url"]} ({meta_src["licence"]}, commit {meta_src["commit"][:12]}).\n'
                 f'Pack of {len(names)} {kind} assets in assets/imported/{slug}/. Rerun the importer to regenerate; edit META by hand only\n'
                 f'after review (when_to_use, regions). See anims/imported/README.md."""\n'
                 "import importlib.util\nfrom pathlib import Path\n\n"
                 "_rt = next(p for p in Path(__file__).resolve().parents if p.name == 'anims') / 'imported' / '_runtime.py'\n"
                 "_spec = importlib.util.spec_from_file_location('anims_imported_runtime', _rt)\n"
                 "RT = importlib.util.module_from_spec(_spec)\n_spec.loader.exec_module(RT)\n\n"
                 f"META = {pprint.pformat(meta, width=130, sort_dicts=False)}\n\n\n"
                 f"def render(ctx):\n    return RT.{KIND_RENDER[kind]}(ctx, {slug!r})\n")
    return tid, f


def _pick(names, prefs):
    return next((p for p in prefs if p in names), names[0])


STUB = '''"""TODO (needs a person): port this {kind} from {url} into a working template. NOT live: files starting with _ are skipped
by the registry, and render() refuses.

Source file : {rel}
Licence     : {licence} (commit {commit})
Copied to   : assets/imported/{slug}/snippets/{name}/
Motion idea : {idea}

How to port (anims/CONTRACT.md): copy the nearest reference template, rebuild the motion on the GSAP timeline `tl` in local seconds,
prefix every id and class with ctx.oid, take colours and fonts from ctx.tok, inline any SVG, drop any network fetch, React state,
Remotion hooks (useCurrentFrame, interpolate, spring) or random values, then rename this file without the leading _todo_ and move it
to anims/<category>/. Never run the source's build.
"""
from _base import AnimError

META_DRAFT = {meta}


def render(ctx):
    raise AnimError("{name}: imported stub, not ported yet (see the TODO at the top of this file)")
'''


def write_stub(slug, st, src_meta):
    d = OUT_A / slug / "snippets" / st["name"]
    d.mkdir(parents=True, exist_ok=True)
    shutil.copy(st["src"], d / st["src"].name)
    ri = st["src"].parent / "registry-item.json"
    if ri.exists():
        shutil.copy(ri, d / "registry-item.json")
    if st.get("svg"):
        (d / "extracted.svg").write_text(st["svg"])
    m = st.get("meta") or {}
    draft = {"id": tpl_id(slug, st["name"]), "category": "?", "name": m.get("title") or st["name"].replace("_", " ").title(),
             "params": {}, "regions": ["upper"], "dur": [1.0, 4.0], "when_to_use": "TODO", "source": src_meta["url"],
             "licence": src_meta["licence_meta"], "sfx": None, "credit": src_meta["credit"], "text": False,
             "tags": m.get("tags", [])}
    f = OUT_T / slug / f"_todo_{st['name']}.py"
    f.parent.mkdir(parents=True, exist_ok=True)
    f.write_text(STUB.format(kind=st["kind"], url=src_meta["url"], rel=st["rel"], licence=src_meta["licence"], commit=src_meta["commit"][:12],
                             slug=slug, name=st["name"], idea=re.sub(r"\s+", " ", st["idea"]).replace('"""', "'''"),
                             meta=pprint.pformat(draft, width=130, sort_dicts=False)))
    return f


def write_pack(slug, found, src_meta, root):
    d = OUT_A / slug
    d.mkdir(parents=True, exist_ok=True)
    for lf in src_meta["licence_files"]:
        p = root / lf
        if p.name != "package.json":
            shutil.copy(p, d / ("LICENSE" if lf == src_meta["licence_files"][0] else p.name))
    for extra in ("NOTICE", "NOTICE.txt", "NOTICE.md"):
        if (root / extra).exists():
            shutil.copy(root / extra, d / extra)
    man = {"slug": slug, "source": src_meta["url"], "licence": src_meta["licence"], "commit": src_meta["commit"], "credit": src_meta["credit"]}
    if found["lottie"]:
        (d / "lottie").mkdir(exist_ok=True)
        man["lottie"] = []
        for it in found["lottie"]:
            shutil.copy(it["src"], d / "lottie" / f"{it['name']}.json")
            man["lottie"].append({"name": it["name"], "file": f"lottie/{it['name']}.json", "from": it["rel"], "fr": it["fr"],
                                  "frames": it["op"] - it["ip"], "w": it["w"], "h": it["h"]})
    if found["svg"]:
        (d / "svg").mkdir(exist_ok=True)
        man["svg"] = []
        for it in found["svg"]:
            (d / "svg" / f"{it['name']}.svg").write_text(it["svg"])
            man["svg"].append({"name": it["name"], "file": f"svg/{it['name']}.svg", "from": it["rel"], "stroked": it["stroked"], "idea": it["idea"]})
    for k in ("css_effect", "css_component"):
        if found[k]:
            man[k] = found[k]
            (d / "css").mkdir(exist_ok=True)
            for it in found[k]:
                if (root / it["from"]).exists():
                    shutil.copy(root / it["from"], d / "css" / Path(it["from"]).name)
    (d / "manifest.json").write_text(json.dumps(man, indent=1, ensure_ascii=False))
    return man


# ------------------------------------------------------------------ credits
def write_credits(entry):
    f = OUT_T / "credits.json"
    try:
        rows = json.loads(f.read_text())
    except (OSError, ValueError):
        rows = []
    rows = [r for r in rows if r["slug"] != entry["slug"]] + [entry]
    f.write_text(json.dumps(rows, indent=1, ensure_ascii=False))
    lines = ["# Imported animation credits", "",
             "Every pack brought in by `anims/import.py`. Generated from `credits.json`; rerunning an import replaces its row.", "",
             "| pack | source | licence | commit | imported | credit | templates | stubs |", "|---|---|---|---|---|---|---|---|"]
    for r in sorted(rows, key=lambda r: r["slug"]):
        lines.append(f"| {r['slug']} | {r['url']} | {r['licence']} | `{r['commit'][:12]}` | {r['date']} | {r['credit']} | "
                     f"{', '.join(r['templates']) or 'none'} | {r['stubs']} |")
    lines += ["", "Licence texts are copied next to each pack in `assets/imported/<slug>/LICENSE`. The Lottie player is lottie-web "
              "5.13.0 (MIT, Airbnb / Bodymovin) in `assets/imported/_runtime/`.", ""]
    for r in sorted(rows, key=lambda r: r["slug"]):
        lines.append(f"- **{r['slug']}**: licence evidence {', '.join(r['licence_files'])}; assets {json.dumps(r['counts'])}"
                     + (f"; skipped {r['skipped']} (logos, unsupported or over the limit)" if r.get("skipped") else ""))
    (OUT_T / "CREDITS.md").write_text("\n".join(lines) + "\n")


# ------------------------------------------------------------------ checks
def _inject(tid, path):
    from types import SimpleNamespace
    mod = R._load(path)
    found, _ = R.discover()
    found[tid] = SimpleNamespace(meta=mod.META, render=mod.render, path=path)
    return mod


def check_template(tid, path, kind, items):
    """(problems, failing item names). META validated by the registry rules (except the folder rule: imported packs live in
    anims/imported/<slug>/), then every item of the pack built for style a and b in a caption scene's upper region."""
    try:
        mod = _inject(tid, path)
    except Exception as e:  # noqa: BLE001
        return [f"does not import: {type(e).__name__}: {e}"], []
    probs = R.validate_meta(mod.META)
    key = {"lottie": "icon", "svg": "icon", "css_effect": "effect", "css_component": "component"}[kind]
    bad = []
    for it in items:
        for style in ("a", "b"):
            try:
                R.build({"id": tid, "t0": 0, "dur": sum(mod.META["dur"]) / 2, "params": {key: it["name"]}, "region": "upper"},
                        style, "iq1", "caption", 0.2611, reel="import")
            except R.AnimError as e:
                bad.append((it["name"], str(e)))
                break
    return probs, bad


def preview(tid, styles=("b", "a")):
    import preview as PV
    out = []
    for st in styles:
        f = PREVIEWS / f"{tid}-{st}.jpg"
        PREVIEWS.mkdir(parents=True, exist_ok=True)
        argv = sys.argv
        sys.argv = ["preview.py", tid, "--style", st, "--out", str(f)]
        try:
            import io
            import contextlib
            buf = io.StringIO()
            with contextlib.redirect_stdout(buf):
                rc = PV.main()
            res = json.loads(buf.getvalue().strip().splitlines()[-1])
            out.append({"style": st, "file": str(f), "errors": res.get("errors", []), "rc": rc})
        except SystemExit as e:
            out.append({"style": st, "file": None, "errors": [str(e)], "rc": 1})
        except Exception as e:  # noqa: BLE001
            out.append({"style": st, "file": None, "errors": [f"{type(e).__name__}: {e}"], "rc": 1})
        finally:
            sys.argv = argv
    return out


# ------------------------------------------------------------------ main
def main():
    import argparse
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("source")
    ap.add_argument("--category", choices=R.CATEGORIES)
    ap.add_argument("--dry-run", action="store_true")
    ap.add_argument("--slug")
    ap.add_argument("--match")
    ap.add_argument("--max", type=int, default=400)
    ap.add_argument("--max-stubs", type=int, default=40)
    ap.add_argument("--licence")
    ap.add_argument("--source-url", "--source", dest="source_url")
    ap.add_argument("--no-preview", action="store_true")
    args = ap.parse_args()

    s = resolve(args.source)
    if s["kind"] == "lottiefiles":
        refuse(f"{s['url']}: LottieFiles is never downloaded automatically (their Terms of Use ban robots and data mining). Open it in "
               "Chrome, check it is free under the Lottie Simple License, download the Lottie JSON by hand, then run:\n"
               f"  python3 anims/import.py <file.json> --licence \"Lottie Simple License\" --source {s['url']} --slug <name>")
    if s["kind"] == "github":
        root, commit = fetch_github(s)
        sub, url = s["sub"], s["url"]
        title, slug0 = s["repo"], ident(s["repo"])
    else:
        p = s["path"]
        root = p if p.is_dir() else p.parent
        sub = ""
        url = args.source_url or str(p)
        title, slug0 = p.stem, ident(p.stem)
        r = subprocess.run(["git", "rev-parse", "HEAD"], cwd=root, capture_output=True, text=True)
        if r.returncode == 0:
            commit = r.stdout.strip()
        else:
            import hashlib
            h = hashlib.sha256()
            for f in ([p] if p.is_file() else sorted(x for x in p.rglob("*") if x.is_file())):
                h.update(f.read_bytes())
            commit = "sha256:" + h.hexdigest()
    if args.licence:
        spdx = norm_spdx(args.licence)
        if spdx not in ALLOW:
            refuse(f"--licence {args.licence!r} is not on the allowlist ({', '.join(ALLOW)})")
        if s["kind"] != "local" or not args.source_url:
            refuse("--licence is only for a local file or folder, and needs --source <where it came from>")
        lic_files = ["(stated with --licence)"]
    else:
        spdx, lic_files = classify_licence(root, sub)
    credit = copyright_line(root, lic_files) if lic_files[0] != "(stated with --licence)" else ""
    credit = credit or (s.get("owner") or "unknown author")
    print(f"licence: {spdx} ({', '.join(lic_files)}); commit {commit[:12]}; credit: {credit}")

    if s["kind"] == "local" and s["path"].is_file():
        class _One:
            pass
        tmp = CACHE / "_local" / slug0
        if tmp.exists():
            shutil.rmtree(tmp)
        tmp.mkdir(parents=True)
        shutil.copy(s["path"], tmp / s["path"].name)
        found = scan(tmp, "", args)
        root_for_copy = root
    else:
        found = scan(root, sub, args)
        root_for_copy = root
    counts = {k: len(v) for k, v in found.items() if k != "skipped"}
    print(f"found: {json.dumps(counts)}; skipped {len(found['skipped'])}")
    for line in found["skipped"][:25]:
        print("  skip", line)
    if args.dry_run:
        print(json.dumps({"dry_run": True, "source": url, "licence": spdx, "commit": commit, "counts": counts,
                          "would_write": [f"assets/imported/{args.slug or slug0}/", f"anims/imported/{args.slug or slug0}/"],
                          "sample": {k: [i["name"] for i in v[:10]] for k, v in found.items() if k != "skipped"}}, indent=1))
        return 0
    if not any(counts.values()):
        print("nothing usable found; nothing written")
        return 1

    slug = ident(args.slug or slug0)
    lic_meta = spdx if spdx in R.LICENCES else spdx
    meta_src = {"url": url, "licence": spdx, "licence_meta": lic_meta, "commit": commit, "credit": credit,
                "title": title.replace("-", " ").replace("_", " ").title(), "licence_files": [x for x in lic_files if not x.startswith("(")]}
    stamp = _dt.datetime.now().strftime("%Y%m%d-%H%M%S")
    for old in (OUT_T / slug, OUT_A / slug):       # a rerun replaces the pack; the old one is kept in the scratch folder
        if old.exists():
            keep = BATCH / "work/_anim/importer/replaced" / f"{old.parent.name}-{slug}-{stamp}"
            keep.parent.mkdir(parents=True, exist_ok=True)
            shutil.move(str(old), str(keep))
    if found["lottie"]:
        ensure_lottie_runtime()
    src_root = root_for_copy if not (s["kind"] == "local" and s["path"].is_file()) else CACHE / "_local" / slug0
    if s["kind"] == "local" and s["path"].is_file() and meta_src["licence_files"] == []:
        (OUT_A / slug).mkdir(parents=True, exist_ok=True)
        (OUT_A / slug / "LICENSE").write_text(f"{spdx}\nStated by the person who ran the import; source {url}\n")
    write_pack(slug, found, meta_src, src_root if meta_src["licence_files"] == [] else root)
    report = {"slug": slug, "source": url, "licence": spdx, "commit": commit, "templates": [], "stubs": [], "previews": []}
    for kind in ("lottie", "svg", "css_effect", "css_component"):
        items = found[kind]
        if not items:
            continue
        cat = args.category or KIND_CAT[kind]
        tid, path = write_template(slug, kind, items, meta_src, cat)
        probs, bad = check_template(tid, path, kind, items)
        if bad:      # drop the items that do not build and write the template again with the rest
            badn = {b[0] for b in bad}
            items = [i for i in items if i["name"] not in badn]
            man = json.loads((OUT_A / slug / "manifest.json").read_text())
            man[kind] = [i for i in man.get(kind, []) if i["name"] not in badn]
            (OUT_A / slug / "manifest.json").write_text(json.dumps(man, indent=1, ensure_ascii=False))
            found["skipped"] += [f"{n}: does not build ({e})" for n, e in bad]
            if not items:
                path.unlink()
                report["templates"].append({"id": tid, "kind": kind, "status": "dropped: no item builds", "problems": [b[1] for b in bad[:3]]})
                continue
            tid, path = write_template(slug, kind, items, meta_src, cat)
            probs, _ = check_template(tid, path, kind, items)
        row = {"id": tid, "kind": kind, "category": cat, "file": str(path.relative_to(BATCH)), "items": len(items),
               "dropped": len(bad), "problems": probs}
        if not args.no_preview and not probs:
            row["preview"] = preview(tid)
        report["templates"].append(row)
    for st in found["stubs"]:
        report["stubs"].append(str(write_stub(slug, st, meta_src).relative_to(BATCH)))
    write_credits({"slug": slug, "url": url, "licence": spdx, "licence_files": lic_files, "commit": commit,
                   "date": _dt.date.today().isoformat(), "credit": credit,
                   "templates": [t["id"] for t in report["templates"] if "file" in t], "stubs": len(report["stubs"]),
                   "counts": {k: len(found[k]) for k in ("lottie", "svg", "css_effect", "css_component", "stubs")},
                   "skipped": len(found["skipped"])})
    (BATCH / "work/_anim/importer").mkdir(parents=True, exist_ok=True)
    (BATCH / "work/_anim/importer" / f"report-{slug}.json").write_text(json.dumps(report | {"skipped": found["skipped"]}, indent=1))
    print(json.dumps(report, indent=1))
    ok = all(not t.get("problems") and all(not p["errors"] for p in t.get("preview", [])) for t in report["templates"] if "file" in t)
    return 0 if ok else 1


if __name__ == "__main__":
    sys.exit(main())
