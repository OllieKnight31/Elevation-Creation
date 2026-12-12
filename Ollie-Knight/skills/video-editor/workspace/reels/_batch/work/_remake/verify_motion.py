#!/usr/bin/env python3
"""verify_motion.py NN [--video path] [--no-review] [--model sonnet]: frame by frame motion verifier (2026-12-04).

Measured (no AI), on the rendered reel (default out/styled/reel-NN-*.mp4, else the newest draft in out/preview):
  - frames every 0.25 s; for every 1 s window, whether something changes on screen (cut, animation, camera move) from the
    frame difference energy of the top panel (the showcase, y 232 to the seam) and of the whole frame;
  - DEAD: a stretch over 2 s where the top panel of a showcase scene does not move, or nothing on the whole frame moves;
  - TOO FAST: more than 3 distinct cuts/changes inside 1 s in the top panel (counted on every frame), or a showcase shot held
    under 1.2 s between two cuts (the scene change transitions themselves are not counted as shots).
Then a blind Claude reviewer (claude -p, Read tool only) looks at contact sheets of every flagged window plus a sample of the rest
(with the words he says in each window) and judges placement: is the animation where the eye is, does it use the full panel width,
is anything cut off, does it read at phone size, does it land on the word.
Writes work/NN/verify_motion.json (time ranges, what, fix) and work/NN/verify_motion/*.jpg. Exit 1 on any real finding
(a measured DEAD or TOO FAST window, or a reviewer finding of severity high or medium).
"""
import json, sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import vframes as VF  # noqa: E402
VF.need_libs()
import numpy as np  # noqa: E402
from PIL import Image  # noqa: E402

B = VF.B
sys.path.insert(0, str(B))
import styles as ST  # noqa: E402

STEP = 0.25
DEAD_SEC = 2.0
FAST_CUTS = 3          # more than this many cuts/changes in any 1 s of the top panel is too fast
MIN_SHOT = 1.2         # a showcase shot shown for less than this is too fast
SHOW_KINDS = ("full", "hook", "split", "demo")

PROMPT = """You are a senior short-form video editor reviewing an Instagram Reel (1080 x 1920 split screen: the showcase / graphic
in the TOP PANEL, the speaker below, a caption pill on the seam) for a non-technical audience watching on a phone. You did NOT make it.
Judge the MOTION and PLACEMENT of what is shown in the top panel, frame by frame.

Read every contact sheet image below with the Read tool. Each tile is one frame, 0.25 s apart; the yellow label is its time in
seconds. Each sheet line says why it was picked (a measured problem, or a random sample) and the words he says in that window
with their times.

For each sheet judge:
- PLACEMENT: is the animation / camera on the thing he is talking about, where the eye already is, or does the eye have to hunt?
- WIDTH: does the showcase use the full panel width, or is it a small thing in a big empty panel?
- CUT OFF: is any text, UI or the subject cut off by the panel edge or the caption pill?
- READABLE: can the key words be read at phone size (about a third of this tile size)?
- ON THE WORD: does each change land on the word that names it (not early, not late)?
- PACE: a measured DEAD window (nothing moves over 2 s) or TOO FAST window (more than 3 changes in 1 s, or a shot under 1.2 s):
  confirm whether it really feels dead or rushed to a viewer, or is fine (e.g. a deliberate hold on a result while he speaks).
{sheets}

Reply with ONLY this JSON, no prose:
{{"findings": [{{"t0": <s>, "t1": <s>, "issue": "placement|width|cut_off|readable|on_word|dead|too_fast", "severity": "high"|"medium"|"low",
  "what": "one sentence, specific", "fix": "one sentence: the concrete edit (move the camera to X on the word Y at Z s, hold A for 2 s...)"}}],
 "confirmed_measured": [{{"t0": <s>, "t1": <s>, "kind": "dead|too_fast", "real": true|false, "why": "one sentence"}}],
 "overall": "pass"|"fail"}}
severity: high = a viewer would lose the thread or not be able to read/see it; medium = clearly worse than it should be; low = polish.
"""


def args():
    a = sys.argv[1:]
    if not a or a[0].startswith("-"):
        raise SystemExit(__doc__)
    o = {"nn": __import__('re').match(r'\d+', a[0].zfill(2)).group(), "video": None, "review": "--no-review" not in a, "model": None}
    for k in ("--video", "--model"):
        if k in a:
            o[k[2:]] = a[a.index(k) + 1]
    return o


def runs(flags, times, min_len):
    """Stretches where flags is True for at least min_len seconds: [(t0, t1)]."""
    out, s = [], None
    for i, f in enumerate(flags):
        if f and s is None:
            s = i
        if (not f or i == len(flags) - 1) and s is not None:
            e = i if f else i - 1
            t0, t1 = times[s], times[e] + STEP
            if t1 - t0 >= min_len:
                out.append((round(t0, 2), round(t1, 2)))
            s = None
    return out


def main():
    o = args()
    nn = o["nn"]
    video = VF.resolve_video(nn, o["video"])
    info = VF.probe(video)
    offset, inset = VF.cover_state(video)
    fps = info["fps"]
    out_dir = B / "work" / nn / "verify_motion"; out_dir.mkdir(parents=True, exist_ok=True)
    edl, edl_path = VF.edl_for(nn, info["dur"], offset)
    scn = VF.scenes_from_edl(edl, offset) if edl else []
    kind_at = lambda t: next((kd for _, kd, a, b in scn if a <= t < b), "?" if scn else "full")
    seam = ST.GEO["full"].get("seam", 1080)
    py0, py1 = 232, seam - ST.CAP_HALF - 12                  # the top panel, build pixels
    sw, sh = 135, 240                                        # analysis size (averages away the film grain)
    k = sh / VF.H
    y0, y1 = int((VF.H / 2 + (py0 - VF.H / 2) * inset) * k), int((VF.H / 2 + (py1 - VF.H / 2) * inset) * k)
    pw, ph = 360, 640
    every = max(1, int(round(STEP * fps)))
    fd_panel, fd_all, samp, small = [], [], {}, {}
    prev = None
    for i, rgb in VF.stream(video, pw, ph):
        g = rgb.mean(axis=2)
        gs = g.reshape(sh, ph // sh, sw, pw // sw).mean(axis=(1, 3)) if ph % sh == 0 else np.array(Image.fromarray(g.astype(np.uint8)).resize((sw, sh), Image.BOX), float)
        if prev is not None:
            d = np.abs(gs - prev)
            fd_panel.append(float(d[y0:y1].mean())); fd_all.append(float(d.mean()))
        else:
            fd_panel.append(0.0); fd_all.append(0.0)
        prev = gs
        if i % every == 0:
            samp[i] = rgb.copy(); small[i] = gs
    idx = sorted(samp)
    times = [i / fps for i in idx]
    # change between consecutive 0.25 s samples
    sp = [0.0] + [float(np.abs(small[b][y0:y1] - small[a][y0:y1]).mean()) for a, b in zip(idx, idx[1:])]
    sa = [0.0] + [float(np.abs(small[b] - small[a]).mean()) for a, b in zip(idx, idx[1:])]
    floor_p = float(np.percentile([x for x in sp[1:] if x > 0] or [0.3], 5))      # film grain and encoder noise on a still panel
    thr_p = max(0.8, 2.5 * floor_p)                        # the panel moved (camera, animation, typing, a cut)
    thr_a = 0.8                                            # the whole frame: practically frozen (he talks, captions turn over)
    moving_p = [x > thr_p for x in sp]
    moving_a = [x > thr_a for x in sa]
    # cuts / big changes on every frame in the top panel
    fp = np.array(fd_panel)
    med = float(np.median(fp[1:])) if len(fp) > 2 else 0.0
    cut_thr = max(10.0, 6 * med)
    ev = [i for i in range(1, len(fp)) if fp[i] > cut_thr and fp[i] >= fp[i - 1] and (i + 1 >= len(fp) or fp[i] >= fp[i + 1])]
    events = []
    for i in ev:                                          # one change = one event, even when it spans 2 frames
        if not events or i - events[-1] > 6:        # changes closer than 0.2 s are one change (a whip, a 2 frame cut)
            events.append(i)
    ev_t = [i / fps for i in events]
    bounds = [a for _, _, a, _ in scn[1:]]
    # per 1 s window summary
    windows = []
    for w0 in np.arange(0, info["dur"], 1.0):
        sel = [j for j, t in enumerate(times) if w0 <= t < w0 + 1]
        n_ev = sum(1 for t in ev_t if w0 <= t < w0 + 1)
        windows.append({"t0": round(float(w0), 2), "t1": round(float(min(w0 + 1, info["dur"])), 2), "kind": kind_at(w0 + 0.5),
                        "panelEnergy": round(max([sp[j] for j in sel] or [0]), 2), "allEnergy": round(max([sa[j] for j in sel] or [0]), 2),
                        "panelMoves": any(moving_p[j] for j in sel), "anyMoves": any(moving_a[j] for j in sel), "cuts": n_ev})
    findings = []
    # DEAD: the panel of a showcase scene, or the whole frame
    show_flags = [(not moving_p[j]) and kind_at(times[j]) in SHOW_KINDS for j in range(len(times))]
    for t0, t1 in runs(show_flags, times, DEAD_SEC):
        findings.append({"t0": t0, "t1": t1, "kind": "dead", "where": "top panel", "severity": "medium", "source": "measured",
                         "what": f"the showcase panel does not move for {t1 - t0:.1f} s",
                         "fix": "add a small camera push, a highlight or a cursor move on his next key word inside this range (EDITING-STANDARD 5: never still over 1.2 s)"})
    for t0, t1 in runs([not m for m in moving_a], times, DEAD_SEC):
        findings.append({"t0": t0, "t1": t1, "kind": "dead", "where": "whole frame", "severity": "medium", "source": "measured",
                         "what": f"nothing on screen moves for {t1 - t0:.1f} s", "fix": "cut to the showcase or move the camera on the key word"})
    # TOO FAST: more than 3 cuts in any 1 s (sliding, per frame)
    fast = []
    for a in range(len(ev_t)):
        b = a
        while b + 1 < len(ev_t) and ev_t[b + 1] - ev_t[a] < 1.0:
            b += 1
        if b - a + 1 > FAST_CUTS:
            fast.append((ev_t[a], ev_t[b]))
    for t0, t1 in fast:
        if findings and findings[-1]["kind"] == "too_fast" and t0 <= findings[-1]["t1"]:
            findings[-1]["t1"] = round(t1 + 1 / fps, 2); continue
        findings.append({"t0": round(t0, 2), "t1": round(t1 + 1 / fps, 2), "kind": "too_fast", "where": "top panel", "severity": "medium",
                         "source": "measured", "what": f"more than {FAST_CUTS} cuts/changes inside 1 s in the top panel",
                         "fix": "hold each shot at least 1.5 s; drop or merge the middle shots"})
    # TOO FAST: a showcase shot under 1.2 s (between two cuts, inside one showcase scene, transitions excluded)
    for _, kd, a, b in scn:
        if kd not in SHOW_KINDS:
            continue
        cs = [a] + [t for t in ev_t if a + 0.35 < t < b - 0.35] + [b]
        for c0, c1 in zip(cs, cs[1:]):
            if c1 - c0 < MIN_SHOT and not (c0 == a and c1 == b):
                findings.append({"t0": round(c0, 2), "t1": round(c1, 2), "kind": "too_fast", "where": "top panel", "severity": "medium",
                                 "source": "measured", "what": f"a showcase shot is on screen only {c1 - c0:.2f} s",
                                 "fix": f"hold it at least {MIN_SHOT} s (1.5 s is the house minimum) or cut it"})
    # ---- the reviewer: every flagged window plus a sample of the rest
    words = VF.words_from_edl(edl, offset) if edl else []
    def said(t0, t1):
        return " ".join(f"{w}@{t:.2f}" for t, w in words if t0 <= t < t1) or "(no words)"
    picks = [(max(0, f["t0"] - 0.5), min(info["dur"], f["t1"] + 0.5), f"MEASURED {f['kind'].upper()} {f['t0']:.2f} to {f['t1']:.2f} s ({f['what']})") for f in findings]
    flagged = lambda t: any(a <= t <= b for a, b, _ in picks)
    rng = np.random.default_rng(int(nn) if nn.isdigit() else 0)
    for _, kd, a, b in scn:                    # one sample window per showcase scene and one per other scene, not already covered
        if b - a < 1.2:
            continue
        c = float(rng.uniform(a + 0.3, max(a + 0.31, b - 2.3)))
        if not flagged(c + 1):
            picks.append((c, min(b, c + 2.5), f"SAMPLE scene of kind {kd}"))
    picks.sort()
    sheets = []
    for n, (a, b, why) in enumerate(picks, 1):
        js = [j for j, t in enumerate(times) if a <= t <= b][:20]
        if not js:
            continue
        ims = [Image.fromarray(samp[idx[j]]) for j in js]
        img = VF.tile(ims, min(5, len(ims)), lambda i, js=js: f"{times[js[i]]:.2f} s", tw=240)
        p = out_dir / f"w{n:02d}.jpg"
        img.save(p, quality=85)
        sheets.append({"file": str(p), "t0": round(a, 2), "t1": round(b, 2), "why": why, "words": said(a, b)})
    review, notes = None, []
    if o["review"] and sheets:
        pr = PROMPT.format(sheets="\n".join(f"- {s['file']}  ({s['t0']:.2f} to {s['t1']:.2f} s) {s['why']}\n  he says: {s['words']}" for s in sheets))
        review, raw = VF.review(pr, o["model"])
        if review is None:
            notes.append("the reviewer did not return JSON: " + raw[-200:])
    # the reviewer can clear a measured window (a deliberate hold); it never adds to the measure without saying why
    if review:
        for c in review.get("confirmed_measured", []):
            if c.get("real") is False:
                for f in findings:
                    if f["source"] == "measured" and f["kind"] == c.get("kind") and abs(f["t0"] - float(c.get("t0", -9))) < 0.6:
                        f["severity"] = "low"; f["reviewer"] = "not a real problem: " + str(c.get("why", ""))
        for f in review.get("findings", []):
            f["source"] = "reviewer"
            f.setdefault("kind", f.get("issue", "placement"))
            if f.get("severity") not in ("high", "medium", "low"):
                f["severity"] = "medium"
            findings.append(f)
    real = [f for f in findings if f["severity"] in ("high", "medium")]
    out = {"reel": nn, "video": str(video), "edl": str(edl_path), "coverOffset": offset, "step": STEP, "thresholds": {"panelMove": round(thr_p, 2), "allMove": round(thr_a, 2), "cut": round(cut_thr, 2)},
           "cuts": [round(t, 2) for t in ev_t], "sceneStarts": [round(a, 2) for _, _, a, _ in scn], "windows": windows,
           "findings": sorted(findings, key=lambda f: float(f.get("t0", 0))), "sheets": sheets, "notes": notes,
           "reviewer": {"ran": review is not None, "overall": (review or {}).get("overall")}, "verdict": "fail" if real else "pass"}
    (B / "work" / nn / "verify_motion.json").write_text(json.dumps(out, indent=1))
    for f in out["findings"]:
        print(f"  {f['severity']:6} {float(f.get('t0', 0)):5.2f}-{float(f.get('t1', 0)):5.2f} s  {f['kind']:9} {str(f.get('what'))[:90]}  [{f['source']}]")
    if not edl:
        notes.append(str(edl_path) + " (scene kinds unknown: every scene is treated as a showcase scene)")
    for n_ in notes:
        print("  note:", n_)
    print(f"{nn} MOTION {'FAIL' if real else 'PASS'}: {len(real)} real finding(s), {len(findings) - len(real)} low, {len(ev_t)} panel cuts, "
          f"{len(sheets)} sheets reviewed (work/{nn}/verify_motion.json)")
    return 1 if real else 0


if __name__ == "__main__":
    sys.exit(main())
