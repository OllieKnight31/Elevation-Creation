"""provenance.py NN: the real-first gate (2026-12-03). See showcase/REAL-FIRST.md.

Fails (exit 1) a reel whose showcase scenes are not built from real captures:
  - an S scene (caps/NN/show/s<k>.html) with no entry in caps/NN/sources.json, or evidence files that do not exist;
  - a level 1 or 2 scene whose HTML never loads one of its evidence files (a real capture listed but not used);
  - a level 3 scene with no evidence, or a level 4 scene with no `why_not_real`, or more than one level 4 scene;
  - under half the scenes at level 1 or 2;
  - a drawn Claude window (claude.js CLAUDE.window) with no real claude.ai capture (claude_real.py json) among its evidence;
  - placeholder content in a scene: example.com, Acme, lorem ipsum, John Doe / Jane Doe, "Your Company", emoji.
  - 2026-12-04b balance (Ollie: "use real life examples when it needs and use animations to explain what we are talking about"):
    explainer shots are listed per scene in sources.json "explain" (shot, t0, t1, explains, line, facts); a scene with explain
    entries must load showcase/explain.js; every number an explainer shows needs a fact source; a reel with 3+ showcase scenes
    needs 2+ explainer shots; explainers may cover at most 50% of the showcase seconds; a whole-scene explainer is level "E".
Usage: python3 showcase/provenance.py NN [--warn]   (--warn prints the findings but exits 0)
Required for reels numbered FIRST_REEL and up; older reels print a report only.
"""
import json, re, sys
from pathlib import Path

B = Path(__file__).resolve().parent.parent
FIRST_REEL = 92
PLACEHOLDERS = [r"example\.(com|org|net)", r"\bacme\b", r"lorem ipsum", r"\bjohn doe\b", r"\bjane (doe|smith)\b", r"your company",
                r"company name", r"yourwebsite", r"your logo", r"\bfoo@|\btest@", r"123[- ]456"]
EMOJI = re.compile("[\U0001F300-\U0001FAFF\U00002700-\U000027BF\U0001F000-\U0001F02F☀-⛿]")
MEDIA = re.compile(r"""(?:src|href|url)\s*[=(]\s*["']?([^"')\s>]+\.(?:png|jpe?g|webp|mp4|webm|mov|gif|svg))""", re.I)


def check(nn):
    caps = B / "caps" / nn
    show = caps / "show"
    htmls = sorted(show.glob("s*.html"), key=lambda p: int(re.sub(r"\D", "", p.stem) or 0)) if show.exists() else []
    scenes = [h.stem[1:] for h in htmls if re.fullmatch(r"s\d+", h.stem)]
    src_file = caps / "sources.json"
    problems, notes = [], []
    if not scenes:
        return [], ["no showcase scenes (every scene is a face scene): nothing to check"]
    src = json.loads(src_file.read_text()).get("scenes", {}) if src_file.exists() else {}
    if not src_file.exists():
        problems.append(f"caps/{nn}/sources.json is missing: list every scene's level and real evidence (REAL-FIRST.md)")
    levels = {}
    explain_secs, total_secs, n_explain_scenes = [], [], [0]
    for k in scenes:
        html = (show / f"s{k}.html").read_text(errors="ignore")
        e = src.get(k) or src.get(str(int(k)))
        low = html.lower()
        for pat in PLACEHOLDERS:
            m = re.search(pat, low)
            if m: problems.append(f"scene {k}: placeholder content '{m.group(0)}' (use the real site, name or data)")
        if EMOJI.search(html): problems.append(f"scene {k}: emoji in the scene (no emoji, ever)")
        # 2026-12-04, Ollie: no AI slop animations. Generated motion over or instead of real footage fails the scene.
        # 2026-12-04b: explainer diagrams (showcase/explain.js, PRO.draw for their lines) are allowed; the slop moves stay banned.
        for pat, why in [(r"PRO\.(tilt|words|scramble|focusPull)\b", "generated motion (3D tilt, kinetic or scrambled words, fake depth of field)"),
                         (r"SC\.(icon|drawIcon)\b", "decorative icon"), (r"claude\.js", "drawn Claude window"),
                         (r"lottie|confetti|particle|sparkle|glow", "decoration")]:
            if re.search(pat, html, re.I): problems.append(f"scene {k}: {why} ('{re.search(pat, html, re.I).group(0)}'): show the real capture instead")
        if not e:
            if src_file.exists(): problems.append(f"scene {k}: not listed in sources.json")
            continue
        ex = e.get("explain") or []
        dur_k = None
        try:
            dur_k = float(json.loads((B / "work" / nn / "words.json").read_text()).get(str(int(k)), {}).get("seconds") or 0) or None
        except Exception:
            pass
        for i, x in enumerate(ex):
            for f in ("shot", "explains", "line"):
                if not str(x.get(f, "")).strip(): problems.append(f"scene {k}: explain[{i}] needs '{f}'")
            for fct in x.get("facts", []):
                if not str(fct.get("source", "")).strip(): problems.append(f"scene {k}: explain[{i}] shows '{fct.get('text')}' with no source")
            explain_secs.append(max(0.0, float(x.get("t1", 0)) - float(x.get("t0", 0))))
        if ex and "explain.js" not in html: problems.append(f"scene {k}: explain entries but the HTML does not load showcase/explain.js")
        if "EX." in html and not ex: problems.append(f"scene {k}: uses explain.js but lists no explain shots in sources.json")
        if dur_k: total_secs.append(dur_k)
        if str(e.get("level")).upper() == "E":
            n_explain_scenes[0] += 1
            if not ex: problems.append(f"scene {k}: level E (explainer scene) needs its explain entries")
            continue
        lv = int(e.get("level", 4)); levels[k] = lv
        ev = [x for x in e.get("evidence", []) if x]
        missing = [x for x in ev if not ((B / x).exists() or Path(x).expanduser().exists())]
        if missing: problems.append(f"scene {k}: evidence file(s) not found: {', '.join(missing)}")
        used = {Path(u).name for u in MEDIA.findall(html)}
        ev_names = {Path(x).name for x in ev}
        if lv in (1, 2):
            if not ev: problems.append(f"scene {k}: level {lv} needs the real capture file(s) in evidence")
            elif not (used & ev_names):
                problems.append(f"scene {k}: level {lv} says real, but the HTML loads none of its evidence ({', '.join(sorted(ev_names))})")
        if lv == 3:
            if not ev: problems.append(f"scene {k}: a replay must name the real capture it was rebuilt from")
            if len(e.get("why_not_real", "")) < 25: problems.append(f"scene {k}: level 3 needs why_not_real (why the real screen itself cannot be shown)")
        if lv >= 4 and len(e.get("why_not_real", "")) < 25:
            problems.append(f"scene {k}: level 4 (illustration) needs a real reason in why_not_real")
        if "CLAUDE.window" in html:
            real_claude = any(Path(x).suffix == ".json" and "claude.ai" in ((B / x).read_text(errors="ignore") if (B / x).exists() else "")
                              for x in ev) or any("claude_" in Path(x).name and Path(x).suffix in (".mp4", ".png") for x in ev)
            if not real_claude:
                problems.append(f"scene {k}: drawn Claude window (claude.js). Record real claude.ai with showcase/claude_real.py run and use it")
    if len([l for l in levels.values() if l >= 4]) > 1:
        problems.append(f"{len([l for l in levels.values() if l >= 4])} illustration scenes (level 4); at most one per reel")
    n_ex = len(explain_secs)
    notes.append(f"explainer shots: {n_ex}, {sum(explain_secs):.1f} s of {sum(total_secs):.1f} s showcase")
    need = 2 if len(scenes) >= 3 else 1
    if n_ex < need:
        problems.append(f"only {n_ex} explainer shot(s): use animation to explain the ideas he talks about ({need} or more for this reel)")
    if total_secs and sum(explain_secs) > 0.5 * sum(total_secs):
        problems.append(f"explainers fill {sum(explain_secs):.1f} of {sum(total_secs):.1f} s; at most half, real examples carry the rest")
    if levels or n_explain_scenes[0]:
        real = len([l for l in levels.values() if l <= 2])
        notes.append(f"levels: " + ", ".join(f"s{k}={v}" for k, v in levels.items()) + f"  ({real} of {len(levels)} real footage or real stills)")
        if real * 2 < len(levels) + n_explain_scenes[0]:
            problems.append(f"only {real} of {len(levels) + n_explain_scenes[0]} scenes use real footage or real stills (level 1 or 2); at least half must")
    return problems, notes


if __name__ == "__main__":
    nn = sys.argv[1].zfill(2)
    warn = "--warn" in sys.argv
    probs, notes = check(nn)
    for n in notes: print("  " + n)
    for p in probs: print("  FAIL " + p)
    required = nn.isdigit() and int(nn) >= FIRST_REEL
    if probs and required and not warn:
        print(f"{nn} PROVENANCE FAIL ({len(probs)}): fix with real captures, see showcase/REAL-FIRST.md"); sys.exit(1)
    print(f"{nn} PROVENANCE " + ("PASS" if not probs else f"REPORT ONLY ({len(probs)} findings, reel before {FIRST_REEL} or --warn)"))
