#!/usr/bin/env python3
"""Lint one reel kit. Exits 0 only when every check passes.

usage: python3 editor-kit/_lib/check_kit.py editor-kit/reel-NN [--fast]
  --fast skips the headless Chrome pass (rendered-text digit check, safe zone, JS errors). A kit is not done until the
  full run passes.

Checks (05-round6-brief.md "Checks", rev/part1.md sections 1, 2, 4):
  C01 zero U+2014 / U+2013 in every file of the kit folder
  C02 edl.json transitions: Part 1 duration and EDL kind, no glitch kind, flash only for T7, both neighbouring segments >= D
  C03 every transition has its overlay tr<reel>_<n>_<T#> at c-D/2..c+D/2 and exactly its Part 1 SFX pair (file, gain, offset)
  C04 transition windows do not overlap; every scene change has a transition (no cut)
  C05 SFX ids and paths exist in the library; rate per minute stated; override note required above 20
  C06 every HtmlOverlay has anim/<id>.html, props.html equals the file byte for byte; every anim file is used
  C07 every edl item id (segment, transition, overlay, sfx, music) is named by a steps.md Op line
  C08 every "<s> s / f<n>" pair in steps.md and recording.md has n == round(s x 30); anim header frames match the overlay
  C09 anim colours: only the six tokens (rgba of a token allowed); #000000/#FFFFFF only inside <mask>
  C10 no digit, currency sign, [X] or number word in any rendered text (static params + headless Chrome text dump)
  C11 safe zone: every data-safe element inside x 108..888, y 288..1248 at every 0.1 s, no JS error (headless Chrome)
  C12 consecutive beat animations are separated by a transition window (no two animations back to back)
  C13 every screen source scr_<id> has redact/<id>.redact.json (ainable.redact/2, frost only, valid strength and padding)
  C14 runtime 40 to 60 s, equals the last segment end and ext.kit.runtimeSec; caption replacement text has no figure
  C15 steps.md and recording.md exist; every scr_ source is in recording.md
"""
import json
import re
import subprocess
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import kitlib as K  # noqa: E402

FAILS: list[str] = []
PASSES: list[str] = []


def check(code: str, ok: bool, msg: str) -> None:
    (PASSES if ok else FAILS).append(f"{code} {'PASS' if ok else 'FAIL'}: {msg}")


def visible_static_strings(html: str) -> list[str]:
    """Text nodes outside script/style/comments plus string values of the /*P*/ params block."""
    body = re.sub(r"<!--.*?-->", " ", html, flags=re.S)
    body = re.sub(r"<script.*?</script>", " ", body, flags=re.S)
    body = re.sub(r"<style.*?</style>", " ", body, flags=re.S)
    body = re.sub(r"<[^>]+>", "\n", body)
    out = [s.strip() for s in body.split("\n") if s.strip()]
    m = re.search(r"/\*P\*/(.*?)/\*P\*/", html, flags=re.S)
    if m:
        def walk(v):
            if isinstance(v, str):
                out.append(v)
            elif isinstance(v, dict):
                for x in v.values():
                    walk(x)
            elif isinstance(v, list):
                for x in v:
                    walk(x)
        walk(json.loads(m.group(1)))
    return out


def bad_text(s: str) -> str | None:
    if K.DIGIT_RE.search(s):
        return "digit/currency/[X]"
    m = K.NUMBER_WORD_RE.search(s)
    if m:
        return f"number word '{m.group(0)}'"
    return None


def main() -> int:
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    fast = "--fast" in sys.argv
    kit = Path(args[0]).resolve()
    reel = kit.name.split("-")[-1]
    edl = json.loads((kit / "edl.json").read_text())
    steps = (kit / "steps.md").read_text() if (kit / "steps.md").exists() else ""
    rec = (kit / "recording.md").read_text() if (kit / "recording.md").exists() else ""

    # C01
    bad = [str(p.relative_to(kit)) for p in kit.rglob("*") if p.is_file() and p.suffix in {".md", ".json", ".html", ".py", ".css", ".mjs", ".mts"}
           and ("\u2014" in p.read_text(errors="ignore") or "\u2013" in p.read_text(errors="ignore"))]
    check("C01", not bad, f"no em/en dashes ({len(list(kit.rglob('*')))} paths scanned){'; found in ' + ', '.join(bad) if bad else ''}")

    # segment output times
    t, seg_out = 0.0, {}
    for s in edl["aroll"]:
        d = s["out"] - s["in"]
        seg_out[s["id"]] = (round(t, 3), round(t + d, 3))
        t += d
    order = [s["id"] for s in edl["aroll"]]
    ovs = {o["id"]: o for o in edl["overlays"]}
    sfx = edl["sfx"]

    # C02 / C03
    windows = []
    for tr in edl["transitions"]:
        after = tr["afterSegmentId"]
        i = order.index(after)
        c = seg_out[after][1]
        matches = [o for o in edl["overlays"] if re.fullmatch(rf"tr{reel}_\d+_T[1-8]", o["id"]) and abs((o["start"] + o["end"]) / 2 - c) < 0.011]
        if len(matches) != 1:
            check("C03", False, f"{tr['id']} at c {c:.2f}: expected one tr overlay centred on the cut, found {len(matches)}")
            continue
        ov = matches[0]
        tid = ov["id"].split("_")[-1]
        spec = K.TRANSITIONS[tid]
        D = spec["D"]
        ok = tr["kind"] == spec["kind"] and abs(tr["durationSec"] - D) < 1e-6 and D >= 2.0 and tr["kind"] != "glitch" and (tr["kind"] != "flash" or tid == "T7")
        nxt = order[i + 1] if i + 1 < len(order) else None
        lens_ok = nxt is not None and (seg_out[after][1] - seg_out[after][0]) >= D and (seg_out[nxt][1] - seg_out[nxt][0]) >= D
        check("C02", ok and lens_ok, f"{tr['id']} {tid} kind {tr['kind']} D {tr['durationSec']} at c {c:.2f}; neighbour segments >= D: {lens_ok}")
        win_ok = abs(ov["start"] - (c - D / 2)) < 0.011 and abs(ov["end"] - (c + D / 2)) < 0.011
        linked = [s for s in sfx if s.get("linkedTo") == ov["id"]]
        want = sorted((f"cache/lib/sfx/{f}", g, round(c + off, 2)) for f, g, off in spec["pair"])
        got = sorted((s["path"], s["gainDb"], round(s["start"], 2)) for s in linked)
        check("C03", win_ok and got == want, f"{ov['id']} window {ov['start']:.2f}..{ov['end']:.2f}, SFX pair {'exact' if got == want else f'got {got} want {want}'}")
        windows.append((ov["start"], ov["end"], ov["id"]))
    # C04
    windows.sort()
    overlap = [f"{a[2]}/{b[2]}" for a, b in zip(windows, windows[1:]) if b[0] < a[1] - 1e-6]
    n_changes = len(order) - 1
    check("C04", not overlap and len(edl["transitions"]) == n_changes and all(t["kind"] != "cut" for t in edl["transitions"]),
          f"{len(edl['transitions'])} transitions for {n_changes} scene changes; overlaps: {overlap or 'none'}")

    # C05
    lib_ok = all(Path(s["path"]).stem in K.SFX_LIB and s["path"].startswith("cache/lib/sfx/") for s in sfx)
    music_ok = all(Path(m["path"]).stem in K.MUSIC_LIB for m in edl["music"])
    runtime = max(e for _, e in seg_out.values())
    rate = round(len(sfx) * 60 / runtime, 1)
    over_ok = rate <= 20 or "sfxPerMinOverride" in edl["variant"].get("recipe", {})
    stated = f"{len(sfx)} in" in json.dumps(edl["variant"].get("recipe", {}))
    check("C05", lib_ok and music_ok and over_ok and stated, f"{len(sfx)} SFX in {runtime:.1f} s = {rate} per minute; library ids valid {lib_ok and music_ok}; count stated {stated}")

    # C06
    anim_files = {p.stem for p in (kit / "anim").glob("*.html")}
    used = set()
    for o in edl["overlays"]:
        if o["component"] != "HtmlOverlay":
            continue
        f = kit / "anim" / f"{o['id']}.html"
        same = f.exists() and o["props"].get("html") == f.read_text()
        used.add(o["id"])
        check("C06", same and o.get("engine") == "hyperframes", f"{o['id']} has anim/{o['id']}.html and props.html is identical: {same}")
    check("C06", anim_files <= used, f"every anim file used by an overlay (unused: {sorted(anim_files - used) or 'none'})")

    # C07
    op_lines = [l for l in steps.splitlines() if re.match(r"^\s*(\*\*)?Op \d{3}", l)]
    op_text = "\n".join(op_lines)
    ids = order + [t["id"] for t in edl["transitions"]] + list(ovs) + [s["id"] for s in sfx] + [m["id"] for m in edl["music"]]
    missing = [i for i in ids if not re.search(rf"\b{re.escape(i)}\b", op_text)]
    check("C07", bool(op_lines) and not missing, f"{len(op_lines)} Op lines; ids without an Op: {missing or 'none'}")

    # C08
    pairs = re.findall(r"(-?\d+\.\d{2}) s / f(-?\d+)", steps + "\n" + rec)
    wrong = [f"{s}/f{f}" for s, f in pairs if K.frame(float(s)) != int(f)]
    check("C08", bool(pairs) and not wrong, f"{len(pairs)} time/frame pairs; wrong: {wrong[:10] or 'none'}")
    for o in edl["overlays"]:
        f = kit / "anim" / f"{o['id']}.html"
        if not f.exists():
            continue
        m = re.search(r"in/out \(output s\): (\d+\.\d{2}) to (\d+\.\d{2}); frames (\d+) to (\d+)", f.read_text())
        ok = bool(m) and abs(float(m.group(1)) - o["start"]) < 0.006 and abs(float(m.group(2)) - o["end"]) < 0.006 \
            and int(m.group(3)) == K.frame(o["start"]) and int(m.group(4)) == K.frame(o["end"])
        check("C08", ok, f"anim/{o['id']}.html header in/out and frames match the overlay")

    # C09 / C10 static
    for f in sorted((kit / "anim").glob("*.html")):
        html = f.read_text()
        no_mask = re.sub(r"<mask.*?</mask>", " ", html, flags=re.S)
        no_mask = re.sub(r"<!--.*?-->", " ", no_mask, flags=re.S)
        hexes = {h.upper() for h in re.findall(r"#[0-9A-Fa-f]{6}\b", no_mask)}
        rgbas = {tuple(int(x) for x in m) for m in re.findall(r"rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)", html)}
        short = re.findall(r"#[0-9A-Fa-f]{3}\b", no_mask)
        named = re.findall(r"(?:color|background|fill|stroke)\s*[:=]\s*[\"']?(red|green|blue|yellow|orange|white|black|purple)\b", no_mask, flags=re.I)
        mask_cols = {h.upper() for h in re.findall(r"#[0-9A-Fa-f]{6}\b", " ".join(re.findall(r"<mask.*?</mask>", html, flags=re.S)))}
        ok = hexes <= set(K.TOKENS) and rgbas <= K.TOKEN_RGB and not short and not named and mask_cols <= set(K.TOKENS) | K.MASK_ONLY
        check("C09", ok, f"{f.name} colours {sorted(hexes)} rgba {sorted(rgbas)}")
        bads = [(s, bad_text(s)) for s in visible_static_strings(html) if bad_text(s)]
        check("C10", not bads, f"{f.name} static visible text clean{': ' + str(bads[:5]) if bads else ''}")

    # C10 / C11 dynamic
    if not fast:
        import tempfile
        lst = [[round(max(0.2, o["end"] - o["start"]), 3), str(kit / "anim" / f"{o['id']}.html")] for o in edl["overlays"]]
        with tempfile.NamedTemporaryFile("w", suffix=".json", delete=False) as tf:
            json.dump(lst, tf)
        r = subprocess.run(["node", str(HERE / "layout_check.mjs"), "--batch", tf.name], capture_output=True, text=True, timeout=1800)
        try:
            results = json.loads(r.stdout[r.stdout.index("["):])
        except ValueError:
            results = []
            check("C11", False, f"layout_check did not run: {(r.stdout + r.stderr)[-400:]}")
        for res in results:
            name = Path(res["file"]).name
            bads = [(s, bad_text(s)) for s in res["texts"] if bad_text(s)]
            check("C10", not bads, f"{name} rendered text {res['texts'][:12]}{' BAD ' + str(bads) if bads else ''}")
            check("C11", res["findingCount"] == 0 and not res["errors"], f"{name} safe zone over {res['probes']} probes, findings {res['findings'][:3] or 'none'}, JS errors {res['errors'] or 'none'}")
    else:
        PASSES.append("C10/C11 SKIPPED (--fast)")

    # C12
    beats = sorted([o for o in edl["overlays"] if not o["id"].startswith("tr")], key=lambda o: o["start"])
    for a, b in zip(beats, beats[1:]):
        cover = [w for w in windows if w[0] <= a["end"] + 1e-6 and w[1] >= b["start"] - 1e-6]
        check("C12", a["end"] <= b["start"] + 1e-6 and bool(cover), f"{a['id']} ({a['end']:.2f}) to {b['id']} ({b['start']:.2f}) inside {cover[0][2] if cover else 'NO transition'}")

    # C13
    for s in edl["sources"]:
        if not s["id"].startswith("scr_"):
            continue
        cid = s["id"][4:]
        f = kit / "redact" / f"{cid}.redact.json"
        ok, why = f.exists(), "missing"
        if ok:
            r = json.loads(f.read_text())
            probs = [b["id"] for b in r["boxes"] if b.get("style") != "frost" or b.get("strength", "standard") not in ("standard", "strong")
                     or b.get("padPx", 16) < (24 if b.get("strength") == "strong" else 16) or not b.get("keys")
                     or any(k["x"] - max(b.get("padPx", 16), 24 if b.get("strength") == "strong" else 16) < 0
                            or k["x"] + b["w"] + max(b.get("padPx", 16), 24 if b.get("strength") == "strong" else 16) > r["width"]
                            for k in b["keys"])]  # padded box must stay inside the frame horizontally (ffmpeg crop fails otherwise)
            ok = r.get("schema") == "ainable.redact/2" and not probs and len(r["boxes"]) > 0
            why = f"{len(r['boxes'])} boxes, problems {probs or 'none'}"
        check("C13", ok, f"{s['id']} redact/{cid}.redact.json: {why}")
        check("C15", s["id"] in rec, f"{s['id']} named in recording.md")

    # C14
    kr = edl.get("ext", {}).get("kit", {}).get("runtimeSec")
    caps = edl.get("ext", {}).get("kit", {}).get("captionOverridesPending", [])
    cap_bad = [c["shown"] for c in caps if bad_text(c["shown"]) or bad_text(c["override"].get("text", ""))]
    check("C14", 40 <= runtime <= 60 and kr is not None and abs(kr - runtime) < 0.011 and all(abs(m["end"] - runtime) < 0.011 for m in edl["music"]) and not cap_bad,
          f"runtime {runtime:.2f} s (ext.kit {kr}); caption replacements clean: {not cap_bad}")
    check("C15", bool(steps) and bool(rec), "steps.md and recording.md present")

    for line in PASSES + FAILS:
        print(line)
    print(f"\n{len(PASSES)} pass, {len(FAILS)} fail: {'KIT OK' if not FAILS else 'KIT FAILS'} ({kit.name})")
    return 0 if not FAILS else 1


if __name__ == "__main__":
    sys.exit(main())
