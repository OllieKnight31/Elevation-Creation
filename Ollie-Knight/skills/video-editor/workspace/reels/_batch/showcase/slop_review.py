"""slop_review.py NN: fresh eyes anti AI-slop review of every showcase scene (2026-12-03). See showcase/REAL-FIRST.md.

A separate Claude that has not seen the build looks at 4 frames of each showcase (caps/NN/f<k>.mp4, else the s<k>_check.jpg still)
and judges it against the anti-slop checklist and the claim in sources.json ("real claude.ai", "real GitHub page"...).
Writes work/NN/slop_review.json and caps/NN/review/s<k>.jpg (the frames it saw). Exit 1 when any scene fails.
  python3 showcase/slop_review.py NN [--warn] [--model sonnet]
Off for a run with REEL_SLOP_REVIEW=0 (render_styled.sh). Needs the `claude` command (subscription).
"""
import json, os, re, subprocess, sys
from pathlib import Path

B = Path(__file__).resolve().parent.parent
PROMPT = """You are a strict reviewer of Instagram reel footage for Ollie Knight. You did NOT make it. Your only job: say whether each
scene looks like a REAL screen that someone really used (real website, real app, real claude.ai, real GitHub page, real document)
or like AI-made / template / mock-up footage ("AI slop"). Ollie's audience must never think it was faked.

Read each image file listed below (each is 4 frames of one scene, left to right in time) with the Read tool.

A scene FAILS if any of these is true:
- it looks like a template, a Dribbble shot or a slide rather than a real screen: perfect empty cards, no real browser or app chrome,
  unnaturally sparse content, generic gradients;
- stand-in content: example.com, Acme, lorem ipsum, stock names (John Doe), round invented numbers, "your logo";
- it claims to be Claude but is not the real claude.ai interface (real sidebar, real input box, real model picker, a real reply);
- glow frames, gradient blobs, floating 3D cards, particles, sparkles, emoji, or decorative icons not part of a real UI;
- a before/after whose "before" looks made up to look bad;
- the important text is too small to read on a phone, or code / a terminal / monospace on black is shown;
- the substance on screen does not match the claim (it claims real claude.ai but shows a drawn window; it claims a real result but
  shows invented content).
EXPLAINER ANIMATIONS (2026-12-04, Ollie wants them, balanced with the real footage): some frames are marked "EXPLAINER", and a
scene's own 4 frames may also catch one of its explainer shots (a flat diagram rather than a screen). Those
are animated diagrams that explain an idea (a process, a comparison, a number, a before and after of a concept). Do NOT fail them
for not being a real screen. Judge them as a top motion designer would judge a client explainer:
PASS when it is a clean, flat diagram in the reel's two or three brand colours, one idea, large readable words, real tool logos where
a tool is named, and it clearly shows what the spoken line says.
FAIL when it looks like generic AI motion graphics: glow or neon, gradient blobs, floating 3D or tilted cards, particles or sparkles,
stock icon grids, emoji, rows of identical rounded cards with icons, meaningless decoration, cramped or tiny text, more than one idea
at once, a fake app or website screen pretending to be real, or invented numbers.

PASS a scene whose content is genuinely the real page or app, even when it is shown without the browser frame, cropped, zoomed or
moved by a camera, and even when a caption, a highlight or a cursor sits over it: those are normal editing. Do not fail a scene for
blurred private details (names, emails, chat history, avatars): those blurs are required. Judge the substance, not the wording of
the claim.

Scenes:
{scenes}

Reply with ONLY this JSON, no prose:
{{"scenes": {{"<k>": {{"verdict": "pass" | "fail", "looks_like": "real <what>" | "mock-up", "tells": ["each specific problem you saw"],
 "fix": "one sentence: what real capture would fix it"}}}}, "overall": "pass" | "fail"}}
"""


def frames(nn, k, out, ts=None):
    v = B / "caps" / nn / f"f{k}.mp4"
    if v.exists():
        d = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(v)],
                                 capture_output=True, text=True).stdout.strip() or 4)
        ts = ts or [d * f for f in (0.12, 0.38, 0.62, 0.88)]
        sel = "+".join(f"between(t,{t:.2f},{t + 0.04:.2f})" for t in ts)
        r = subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(v), "-vf",
                            f"select='{sel}',scale=540:-1,tile=4x1", "-frames:v", "1", "-vsync", "vfr", str(out)])
        if r.returncode == 0 and out.exists(): return out
    still = B / "caps" / nn / "show" / f"s{k}_check.jpg"
    return still if still.exists() else None


def main():
    nn = sys.argv[1].zfill(2); warn = "--warn" in sys.argv
    model = sys.argv[sys.argv.index("--model") + 1] if "--model" in sys.argv else os.environ.get("REEL_REVIEW_MODEL", "sonnet")
    show = B / "caps" / nn / "show"
    ks = sorted({p.stem[1:] for p in show.glob("s*.html") if re.fullmatch(r"s\d+", p.stem)}, key=int) if show.exists() else []
    if not ks: print(f"{nn} SLOP REVIEW PASS (no showcase scenes)"); return 0
    src = {}
    sf = B / "caps" / nn / "sources.json"
    if sf.exists(): src = json.loads(sf.read_text()).get("scenes", {})
    rd = B / "caps" / nn / "review"; rd.mkdir(parents=True, exist_ok=True)
    lines = []
    for k in ks:
        img = frames(nn, k, rd / f"s{k}.jpg")
        if not img: lines.append(f"- scene {k}: NO FRAMES (not rendered yet): fail it"); continue
        e = src.get(k) or {}
        claim = e.get("shows") or "no claim given"
        lines.append(f"- scene {k}: image {img}  | claimed: {claim}")
        for i, x in enumerate(e.get("explain") or []):
            t0, t1 = float(x.get("t0", 0)), float(x.get("t1", 0))
            if t1 <= t0: continue
            ei = frames(nn, k, rd / f"s{k}_ex{i}.jpg", [t0 + (t1 - t0) * f for f in (0.2, 0.45, 0.7, 0.95)])
            if ei and ei.name.startswith(f"s{k}_ex"):
                lines.append(f"  - scene {k} EXPLAINER frames: image {ei}  | explains: {x.get('explains')}  | he says: {x.get('line')}")
    r = subprocess.run(["claude", "-p", "--model", model, "--allowedTools", "Read", "--output-format", "json",
                        PROMPT.format(scenes="\n".join(lines))], capture_output=True, text=True, timeout=900, cwd=str(B))
    try:
        txt = json.loads(r.stdout).get("result", "")
        res = json.loads(re.search(r"\{.*\}", txt, re.S).group(0))
    except Exception:
        print(f"{nn} SLOP REVIEW could not run: {(r.stderr or r.stdout)[-300:]}"); return 0 if warn else 1
    (B / "work" / nn).mkdir(parents=True, exist_ok=True)
    (B / "work" / nn / "slop_review.json").write_text(json.dumps(res, indent=1))
    bad = {k: v for k, v in res.get("scenes", {}).items() if v.get("verdict") != "pass"}
    for k, v in res.get("scenes", {}).items():
        print(f"  s{k} {v.get('verdict','?').upper():4} {v.get('looks_like','')}" + (f"  tells: {'; '.join(v.get('tells', []))[:240]}  fix: {v.get('fix','')}" if v.get("verdict") != "pass" else ""))
    if bad and not warn:
        print(f"{nn} SLOP REVIEW FAIL: {len(bad)} scene(s) look made up; recapture them for real (work/{nn}/slop_review.json)"); return 1
    print(f"{nn} SLOP REVIEW " + ("PASS" if not bad else f"REPORT ONLY ({len(bad)} would fail)")); return 0


if __name__ == "__main__":
    sys.exit(main())
