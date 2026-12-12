#!/usr/bin/env python3
"""fonts_add.py [Family ...]: download web fonts into assets/fonts/ so renders stay offline (the gate fails an overlay that
loads a font from the internet). With no arguments it adds the fonts of your own brand looks (brand_styles.json, written by
`node setup.mjs`). A family that is already in assets/fonts/fonts.json is skipped. Needs the internet once.
Fonts come from Google Fonts (open licences, see assets/fonts/LICENCE.md)."""
import hashlib, json, re, sys, urllib.error, urllib.request
from pathlib import Path

HERE = Path(__file__).resolve().parent
FD = HERE / "assets/fonts"
UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36"
SUBSETS = ("latin", "latin-ext")
# what each role asks for, most wanted first; a family that lacks a weight falls back to the next request
SPECS = {"title": [":wght@600;700;800", ":wght@700", ""], "sans": [":wght@600;700;800", ":wght@700", ""],
         "serif": [":ital,wght@0,400;1,400;1,600", ":ital,wght@0,400;1,400", ":ital@0;1", ""]}


def get(url):
    return urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": UA}), timeout=30).read()


def wanted():
    """[(family, role)] from the command line (every role) or from brand_styles.json."""
    if len(sys.argv) > 1:
        return [(f, r) for f in sys.argv[1:] for r in SPECS]
    bf = HERE / "brand_styles.json"
    if not bf.exists():
        print("no brand_styles.json and no family named: nothing to add"); return []
    out = []
    for st in json.loads(bf.read_text())["styles"].values():
        out += [(st["fonts"][r], r) for r in ("title", "serif", "sans")]
    return out


def main():
    man = json.loads((FD / "fonts.json").read_text())
    faces = {(f["family"], f["style"], f["weight"], f["stretch"], f["subset"]): f for f in man["faces"]}
    seen = {hashlib.sha1((FD / f["file"]).read_bytes()).hexdigest(): f["file"] for f in man["faces"] if (FD / f["file"]).exists()}
    added, failed = 0, []
    have = {f["family"] for f in man["faces"]}   # a family that is already here is left exactly as it is (renders must not shift)
    for fam, role in dict.fromkeys(wanted()):
        if fam in have:
            continue
        css = None
        for spec in SPECS[role]:
            try:
                css = get("https://fonts.googleapis.com/css2?family=" + fam.replace(" ", "+") + spec + "&display=block").decode(); break
            except urllib.error.HTTPError:
                continue
            except OSError as e:
                failed.append(f"{fam}: {e}"); break
        if css is None:
            if not any(x.startswith(fam + ":") for x in failed):
                failed.append(f"{fam}: not on Google Fonts under that name")
            continue
        for subset, block in re.findall(r"/\*\s*([\w-]+)\s*\*/\s*(@font-face\s*\{[^}]*\})", css):
            if subset not in SUBSETS:
                continue
            style = re.search(r"font-style:\s*(\w+)", block).group(1)
            weight = re.search(r"font-weight:\s*([\d ]+);", block).group(1).strip()
            stretch = (re.search(r"font-stretch:\s*([\d% ]+);", block) or [None, None])[1]
            stretch = stretch.strip() if stretch else None
            key = (fam, style, weight, stretch, subset)
            if key in faces:
                continue
            m = re.search(r"url\((https://[^)]+)\)", block)
            if not m:
                continue
            src = m.group(1)
            rng = re.search(r"unicode-range:\s*([^;]+);", block).group(1).strip()
            slug = fam.lower().replace(" ", "-")
            name = f"{slug}-{style}-{weight.replace(' ', '_')}{'-' + stretch.replace(' ', '_').replace('%', '') if stretch else ''}-{subset}.woff2"
            data = get(src)
            if data[:4] != b"wOF2":
                failed.append(f"{fam}: not a woff2 file"); continue
            sha = hashlib.sha1(data).hexdigest()
            if sha in seen:
                file = seen[sha]
            else:
                (FD / slug).mkdir(exist_ok=True)
                (FD / slug / name).write_bytes(data)
                file = seen[sha] = f"{slug}/{name}"
            faces[key] = {"family": fam, "style": style, "weight": weight, "stretch": stretch, "subset": subset, "unicodeRange": rng,
                          "file": file, "bytes": len(data), "uses": ["brand"]}
            added += 1
            print(f"added {fam:22s} {style:6s} {weight:8s} {subset}")
    man["faces"] = list(faces.values())
    (FD / "fonts.json").write_text(json.dumps(man, indent=1) + "\n")
    print(f"fonts: {added} new faces, {len(man['faces'])} in total" + ("; FAILED: " + "; ".join(failed) if failed else ""))
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())
