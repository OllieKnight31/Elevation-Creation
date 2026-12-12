#!/usr/bin/env python3
"""The animation registry (see anims/CONTRACT.md).
  python3 anims/registry.py --list          every valid template's metadata as JSON (what the planner reads)
  python3 anims/registry.py --check         validate every template, print problems, exit 1 if any
  python3 anims/registry.py --show <id>     one template's metadata
Templates live in anims/<category>/<name>.py (files starting with _ are skipped). Each one has META (dict) and render(ctx).
Imported packs (anims/import.py) live in anims/imported/<pack>/<kind>.py: same META and rules, except the folder is the pack,
not the category, and the id must start with imp_. _todo_ stubs are skipped. --check also builds every item of every imported
pack in both styles and fails on a colour that is not a brand token (--quick builds only each pack's example).
build_style.py calls build() for every entry of work/<NN>/anims.json; preview.py calls it for one template."""
import importlib.util
import json
import re
import sys
from pathlib import Path
from types import SimpleNamespace

HERE = Path(__file__).resolve().parent
if str(HERE) not in sys.path:
    sys.path.insert(0, str(HERE))
import _base as B  # noqa: E402

ST = B.ST
AnimError = B.AnimError
CATEGORIES = ("text", "data", "shapes", "camera")
LICENCES = ("MIT", "BSD-2-Clause", "BSD-3-Clause", "Apache-2.0", "ISC", "CC0-1.0", "Lottie Simple License", "LottieFiles Free License",
            "GSAP Standard License", "Original (Ainable)")
PARAM_TYPES = ("str", "int", "float", "bool", "color", "enum", "list")
REQUIRED = ("id", "category", "name", "params", "regions", "dur", "when_to_use", "source", "licence", "text", "sfx")
# sfx ids come from the editor library (ai-video-editor/app/library/index.json "sfx"); a template's sound is one of them or None
SFX_INDEX = HERE.parents[2] / "ai-video-editor" / "app" / "library" / "index.json"


def sfx_ids():
    """{id: path relative to the library} of every library sound effect, or None when the index cannot be read."""
    if "sfx" not in _SFX:
        try:
            _SFX["sfx"] = {x["id"]: x.get("path", "") for x in json.loads(SFX_INDEX.read_text()).get("sfx", []) if x.get("id")}
        except Exception:  # noqa: BLE001  no library on this machine: only the type is checked
            _SFX["sfx"] = None
    return _SFX["sfx"]
ID_RE = re.compile(r"^[a-z][a-z0-9_]{1,40}$")
# what a template may never put in its output: a network reference (an SVG namespace is a name, not a fetch), a long dash
NET_RE = re.compile(r"https?://(?!www\.w3\.org/(2000/svg|1999/xlink))", re.I)
DASH_RE = re.compile("[–—]")
_CACHE = {}
_SFX = {}


def _load(path):
    name = f"anims_{IMPORTED}_{path.parent.name}_{path.stem}" if is_imported(path) else f"anims_{path.parent.name}_{path.stem}"
    spec = importlib.util.spec_from_file_location(name, path)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


IMPORTED = "imported"   # anims/imported/<pack>/<kind>.py, written by anims/import.py (see anims/imported/README.md)


def is_imported(path):
    """True for a template file inside anims/imported/<pack>/."""
    path = Path(path).resolve()
    return path.parent.parent == HERE / IMPORTED


def validate_meta(meta, path=None):
    """Problems with one template's META as a list of strings (empty = valid)."""
    p = []
    if not isinstance(meta, dict):
        return ["META is not a dict"]
    for k in REQUIRED:
        if k not in meta:
            p.append(f"META has no {k!r}")
    if p:
        return p
    if not ID_RE.match(str(meta["id"])):
        p.append(f"id {meta['id']!r} must be lower case letters, digits and _")
    if meta["category"] not in CATEGORIES:
        p.append(f"category {meta['category']!r} is not one of {CATEGORIES}")
    if path is not None and is_imported(path):
        # an imported pack folder is named after its source, not its category; the id prefix keeps it apart from core ids
        if not str(meta["id"]).startswith("imp_"):
            p.append(f"imported template id {meta['id']!r} must start with 'imp_'")
    elif path is not None and Path(path).parent.name != meta["category"]:
        p.append(f"category {meta['category']!r} does not match its folder {Path(path).parent.name!r}")
    elif str(meta["id"]).startswith("imp_"):
        p.append(f"id {meta['id']!r}: the imp_ prefix is kept for anims/imported/ packs")
    if not meta["regions"] or any(r not in ST.REGION_NAMES for r in meta["regions"]):
        p.append(f"regions {meta['regions']} must be a non empty list from {ST.REGION_NAMES}")
    if meta["text"] and "face" in meta["regions"]:
        p.append("a template that shows text may not list the face region")
    d = meta["dur"]
    if not (isinstance(d, (list, tuple)) and len(d) == 2 and 0 < d[0] <= d[1] <= 30):
        p.append(f"dur {d} must be [min, max] seconds with 0 < min <= max <= 30")
    sfx = meta["sfx"]
    if sfx is not None:
        ids = sfx_ids()
        if not isinstance(sfx, str) or not sfx:
            p.append(f"sfx {sfx!r} must be a library sfx id or None")
        elif ids is not None and sfx not in ids:
            p.append(f"sfx {sfx!r} is not in the library index {SFX_INDEX.name} (has: {', '.join(sorted(ids))})")
        if meta["category"] == "text":
            p.append("a text template stays silent (house rule): sfx must be None")
    sa = meta.get("sfx_at", 0)
    if not (sa == "end" or (isinstance(sa, (int, float)) and not isinstance(sa, bool) and 0 <= sa <= 30)):
        p.append(f"sfx_at {sa!r} must be seconds from the start (0..30) or 'end'")
    if len(str(meta["when_to_use"])) < 20:
        p.append("when_to_use must be a plain English sentence for the planner")
    if meta["licence"] not in LICENCES:
        p.append(f"licence {meta['licence']!r} is not allowed (allowed: {', '.join(LICENCES)})")
    if not str(meta["source"]).strip():
        p.append("source is empty (a URL, or 'original' for work made here)")
    if not isinstance(meta["params"], dict):
        p.append("params must be a dict of name -> spec")
    else:
        for name, sp in meta["params"].items():
            if not isinstance(sp, dict) or sp.get("type") not in PARAM_TYPES:
                p.append(f"param {name}: type must be one of {PARAM_TYPES}")
                continue
            if sp["type"] == "enum" and not sp.get("values"):
                p.append(f"param {name}: an enum needs values")
            if "default" not in sp and not sp.get("required"):
                p.append(f"param {name}: needs a default or required: True")
            if sp["type"] == "color" and "default" in sp and sp["default"] not in B.color_names():
                p.append(f"param {name}: default colour {sp['default']!r} is not a token every style has")
    for k in ("id", "name", "when_to_use"):
        if DASH_RE.search(str(meta.get(k, ""))):
            p.append(f"{k} has a long dash")
    return p


# 2026-11-24, Ollie: "random icons (like emojis) keep popping up; remove them completely. Also remove the circle being drawn around
# my face". These templates are never offered to the planner and never built, even from an older or hand made anims.json.
BANNED = {"emoji_pop", "icon_pop", "sticker_slap", "confetti_burst", "pointing_hand", "burst_lines", "circle_draw", "circle_point",
          "pulse_ring", "imp_lucide_animated_svg", "imp_useanimations_lottie"}


def is_banned(tid):
    return tid in BANNED or str(tid).startswith("lottie_")


def discover(refresh=False):
    """({id: template}, [problems]). A template is SimpleNamespace(meta, render, path)."""
    if _CACHE and not refresh:
        return _CACHE["t"], _CACHE["p"]
    found, problems = {}, []
    # core folders first (anims/<category>/*.py), then imported packs (anims/imported/<pack>/*.py), so a core id always wins
    core = [p for p in sorted(HERE.glob("*/*.py")) if p.parent.name != IMPORTED]
    packs = sorted(HERE.glob(f"{IMPORTED}/*/*.py"))
    for path in core + packs:
        if path.name.startswith("_") or path.parent.name.startswith(("_", ".")):
            continue    # helpers, _todo_ stubs, __pycache__
        rel = path.relative_to(HERE)
        try:
            mod = _load(path)
        except Exception as e:  # noqa: BLE001  one broken template never hides the others
            problems.append(f"{rel}: does not import: {type(e).__name__}: {e}")
            continue
        meta = getattr(mod, "META", None)
        bad = validate_meta(meta, path)
        if not callable(getattr(mod, "render", None)):
            bad.append("no render(ctx) function")
        if bad:
            problems += [f"{rel}: {b}" for b in bad]
            continue
        if meta["id"] in found:
            problems.append(f"{rel}: id {meta['id']} is already used by {found[meta['id']].path.relative_to(HERE)}")
            continue
        if is_banned(meta["id"]):
            continue
        found[meta["id"]] = SimpleNamespace(meta=meta, render=mod.render, path=path)
    _CACHE.update(t=found, p=problems)
    return found, problems


def coerce(meta, params):
    """Params of one entry, checked against the template's spec, defaults filled in. Raises AnimError on a bad value."""
    params = dict(params or {})
    out = {}
    for name in params:
        if name not in meta["params"]:
            raise AnimError(f"{meta['id']}: unknown param {name!r} (has: {', '.join(meta['params']) or 'none'})")
    for name, sp in meta["params"].items():
        if name not in params:
            if sp.get("required"):
                raise AnimError(f"{meta['id']}: param {name!r} is required")
            out[name] = sp.get("default")
            continue
        v, t = params[name], sp["type"]
        try:
            if t == "str":
                v = str(v)
                if DASH_RE.search(v):
                    raise AnimError(f"{meta['id']}: param {name!r} has a long dash (house rule: none on screen)")
                if sp.get("max") and len(v) > sp["max"]:
                    raise AnimError(f"{meta['id']}: param {name!r} is {len(v)} characters, at most {sp['max']}")
                if NET_RE.search(v):
                    raise AnimError(f"{meta['id']}: param {name!r} holds a URL")
            elif t == "int":
                v = int(v)
            elif t == "float":
                v = float(v)
            elif t == "bool":
                v = v if isinstance(v, bool) else str(v).lower() in ("1", "true", "yes")
            elif t == "color":
                if v not in B.color_names():
                    raise AnimError(f"{meta['id']}: param {name!r} must be a colour token name, got {v!r}")
            elif t == "enum":
                if v not in sp["values"]:
                    raise AnimError(f"{meta['id']}: param {name!r} must be one of {sp['values']}, got {v!r}")
            elif t == "list":
                if not isinstance(v, list):
                    raise AnimError(f"{meta['id']}: param {name!r} must be a list")
                for x in v:
                    if DASH_RE.search(str(x)):
                        raise AnimError(f"{meta['id']}: param {name!r} has a long dash")
                if sp.get("max") and len(v) > sp["max"]:
                    raise AnimError(f"{meta['id']}: param {name!r} has {len(v)} items, at most {sp['max']}")
        except (TypeError, ValueError) as e:
            if isinstance(e, AnimError):
                raise
            raise AnimError(f"{meta['id']}: param {name!r}: {e}") from e
        if t in ("int", "float"):
            if "min" in sp and v < sp["min"] or "max" in sp and v > sp["max"]:
                raise AnimError(f"{meta['id']}: param {name!r} = {v} is outside {sp.get('min')}..{sp.get('max')}")
        out[name] = v
    return out


def build(entry, style, oid, kind, head_row, cap_y=None, reel=""):
    """One anims.json entry -> {"css", "body", "js", "dur", "region", "box", "notes", "meta"}. Raises AnimError when it cannot be
    built; the caller skips the entry and logs the message. entry = {"id", "t0", "dur", "params", "region"}."""
    if not isinstance(entry, dict) or "id" not in entry:
        raise AnimError(f"entry {entry!r} has no id")
    found, _ = discover()
    t = found.get(entry["id"])
    if not t:
        raise AnimError(f"no template {entry['id']!r} (have: {', '.join(sorted(found))})")
    m, notes = t.meta, []
    region = entry.get("region") or m["regions"][0]
    if region not in m["regions"]:
        raise AnimError(f"{m['id']}: region {region!r} is not one it supports ({m['regions']})")
    avail = ST.regions(kind, head_row, cap_y)
    if region not in avail:
        raise AnimError(f"{m['id']}: a {kind} scene has no {region!r} region (has: {', '.join(avail)})")
    lo, hi = m["dur"]
    dur = float(entry.get("dur") or lo)
    if not lo <= dur <= hi:
        notes.append(f"duration {dur:.2f} s clamped to {lo}..{hi}")
        dur = min(hi, max(lo, dur))
    params = coerce(m, entry.get("params"))
    tok = B.tokens(style)
    ctx = SimpleNamespace(oid=oid, dur=round(dur, 3), params=params, tok=tok, style=style, region=region, box=avail[region],
                          kind=kind, face=ST.zones(kind, head_row).get("face"), t0=float(entry.get("t0", 0)), reel=reel, P=B.ids(oid))
    try:
        out = t.render(ctx)
    except AnimError:
        raise
    except Exception as e:  # noqa: BLE001
        raise AnimError(f"{m['id']}: render failed: {type(e).__name__}: {e}") from e
    if not isinstance(out, dict) or not all(isinstance(out.get(k), str) for k in ("css", "body", "js")):
        raise AnimError(f"{m['id']}: render must return a dict of css, body, js strings")
    allx = out["css"] + out["body"] + out["js"]
    if NET_RE.search(allx):
        raise AnimError(f"{m['id']}: output references the network ({NET_RE.search(allx).group(0)}); everything must be inline")
    if DASH_RE.search(re.sub(r"<[^>]+>", " ", out["body"])):
        raise AnimError(f"{m['id']}: output shows a long dash")
    for i in re.findall(r'\bid="([^"]+)"', out["body"]):
        if not i.startswith(oid):
            raise AnimError(f"{m['id']}: element id {i!r} does not start with the oid {oid!r}")
    if "Math.random" in out["js"]:
        raise AnimError(f"{m['id']}: Math.random in js (a seeked frame must always look the same)")
    return {**out, "dur": ctx.dur, "region": region, "box": ctx.box, "notes": notes, "meta": m, "params": params}


def fragment(oid, purpose, dur, css, body, js, style, reel=""):
    """The same fragment shape as build_style.frag(): header comment, inline fonts, style, body, script in an IIFE on tl."""
    F = ST.STYLES[style]["fonts"]
    return (f"<!--\nid: {oid}\nreel: {reel}\nstyle: {style}\npurpose: {purpose}\nduration: {dur:.2f} s\n-->\n{ST.font_tags(F, css, body + js)}\n<style>{css}</style>\n{body}\n"
            f"<script>\n(function(){{\n{js}\n}})();\n</script>\n")


HEX_RE = re.compile(r"(?<![\w-])#([0-9a-fA-F]{6}|[0-9a-fA-F]{3})(?![\w-])")
RGB_RE = re.compile(r"rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)")
PICKERS = ("icon", "effect", "component")


def _token_rgbs(tok):
    """Every colour a style's tokens hold, as (r, g, b) ints."""
    out = set()

    def walk(v):
        if isinstance(v, dict):
            for x in v.values():
                walk(x)
        elif isinstance(v, (list, tuple)):
            for x in v:
                walk(x)
        elif isinstance(v, str):
            for h in HEX_RE.findall(v):
                h = h if len(h) == 6 else "".join(c * 2 for c in h)
                out.add(tuple(int(h[i:i + 2], 16) for i in (0, 2, 4)))
            for m in RGB_RE.findall(v):
                out.add(tuple(round(float(x)) for x in m))
    walk(tok)
    return out


def check_imported(every=True):
    """Deeper check of anims/imported/ packs, run by --check: every item of each pack's picker param (icon / effect / component)
    is built in both brand styles in its first region. A build must pass build()'s own rules (no network, no long dash, ids on the
    oid, no Math.random in js), and every colour in its css and body must be a brand token colour (black or white allowed for
    shadows and knockouts), so a pack can never bring its source colours into a reel. Returns (items built, [problems])."""
    found, _ = discover()
    probs, n = [], 0
    for t in sorted(found.values(), key=lambda t: t.meta["id"]):
        if not is_imported(t.path):
            continue
        m = t.meta
        ex = dict(m.get("example") or {})
        pick = next((k for k in PICKERS if k in m["params"] and m["params"][k]["type"] == "enum"), None)
        values = (m["params"][pick]["values"] if every else [ex.get(pick, m["params"][pick]["default"])]) if pick else [None]
        region = m["regions"][0]
        kind = next((k for k in ("caption", "demo", "split", "hook", "cta") if region in ST.regions(k, 0.2611)), "caption")
        for style in ST.STYLES:
            allowed = _token_rgbs(B.tokens(style)) | {(0, 0, 0), (255, 255, 255)}
            for v in values:
                params = dict(ex, **({pick: v} if pick else {}))
                n += 1
                try:
                    got = build({"id": m["id"], "t0": 0, "dur": sum(m["dur"]) / 2, "params": params, "region": region}, style, "zz1", kind, 0.2611)
                except AnimError as e:
                    probs.append(f"{m['id']} {pick}={v} style {style}: {e}")
                    continue
                txt = got["css"] + got["body"]
                bad = set()
                for h in HEX_RE.findall(txt):
                    h6 = h if len(h) == 6 else "".join(c * 2 for c in h)
                    if tuple(int(h6[i:i + 2], 16) for i in (0, 2, 4)) not in allowed:
                        bad.add("#" + h)
                for mm in RGB_RE.findall(txt):
                    if tuple(round(float(x)) for x in mm) not in allowed:
                        bad.add("rgb(" + ",".join(mm) + ")")
                if bad:
                    probs.append(f"{m['id']} {pick}={v} style {style}: colour not from the brand tokens: {', '.join(sorted(bad))}")
    return n, probs


def listing():
    found, problems = discover()
    return [{k: v for k, v in t.meta.items()} | {"file": str(t.path.relative_to(HERE))} for t in sorted(found.values(), key=lambda t: (t.meta["category"], t.meta["id"]))], problems


if __name__ == "__main__":
    a = sys.argv[1:]
    rows, probs = listing()
    if "--show" in a:
        tid = a[a.index("--show") + 1]
        hit = [r for r in rows if r["id"] == tid]
        print(json.dumps(hit[0] if hit else {"error": f"no template {tid}"}, indent=1))
        sys.exit(0 if hit else 1)
    if "--check" in a:
        print(f"{len(rows)} valid templates: {', '.join(r['id'] for r in rows)}")
        for p in probs:
            print("  INVALID", p)
        n_imp, iprobs = check_imported(every="--quick" not in a)
        print(f"imported packs: {sum(1 for r in rows if r['file'].startswith(IMPORTED + '/'))} templates, {n_imp} item builds checked "
              f"(both styles), {len(iprobs)} problems")
        for p in iprobs[:60]:
            print("  IMPORTED", p)
        if len(iprobs) > 60:
            print(f"  ... and {len(iprobs) - 60} more")
        sys.exit(1 if probs or iprobs else 0)
    print(json.dumps({"templates": rows, "invalid": probs}, indent=1))
