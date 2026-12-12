#!/usr/bin/env python3
"""The publish gate. A reel is only finished when both stages pass.
  qc.py <NN>                 before the render: speed, dead space, layout lanes, text, transitions, demos
  qc.py <NN> --post <mp4>    after the render: length, frozen or black picture, loudness (fixes peaks), contact sheet
Writes out/qc/reel-<NN>.json and prints PASS or FAIL with every finding. Exit 1 on any failure."""
import json, re, subprocess, sys
from pathlib import Path
import numpy as np

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent.parent
APP = ROOT / "ai-video-editor/app"
sys.path.insert(0, str(HERE))
import layout as L  # noqa: E402

ARG = sys.argv[1]
N = __import__('re').match(r'\d+', ARG).group(); V = ARG[len(N):].lower()
POST = sys.argv[sys.argv.index("--post") + 1] if "--post" in sys.argv else None
W = HERE / "work" / ARG
TAKE = json.loads((HERE / "takes.json").read_text())[N]
PID = json.loads((ROOT / "raw" / TAKE["clip"] / "project.json").read_text())["id"]
PDIR = APP / "data/projects" / PID
QC = HERE / "out/qc"; QC.mkdir(parents=True, exist_ok=True)
NUMBERS = set("zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty thirty forty fifty "
              "sixty seventy eighty ninety hundred hundreds thousand thousands million millions billion billions".split())
fails, warns, facts = [], [], {}


def sh(*a):
    return subprocess.run([str(x) for x in a], capture_output=True, text=True)


def text_problems(where, text):
    plain = re.sub(r"<[^>]+>", "", text)
    if re.search(r"\d", plain):
        fails.append(f"{where}: a numeral is on screen: '{plain}'")
    bad = [w for w in re.findall(r"[a-z']+", plain.lower()) if w in NUMBERS]
    if bad:
        fails.append(f"{where}: a number word is on screen ({', '.join(bad)}): '{plain}'")
    if "\u2014" in plain or "\u2013" in plain:
        fails.append(f"{where}: a long dash is on screen: '{plain}'")


def pre():
    edl = json.loads((W / "edl.json").read_text())
    cuts = json.loads((W / "cuts.json").read_text())
    runtime, kinds, head_row = cuts["runtime"], cuts["kinds"], cuts["head_row"]
    if "head_rows" not in cuts:
        fails.append("layout: built before headlines were sized scene by scene: run build.py again")
    rows = cuts.get("head_rows") or [head_row] * len(kinds)
    kind_row = lambda k: min([r for r, kk in zip(rows, kinds) if kk == k] or [head_row])
    spans = {int(k): v for k, v in cuts["scene_span"].items()}

    # 1 speed
    sp = json.loads((PDIR / "work/speed.json").read_text())["speed"] if (PDIR / "work/speed.json").exists() else 1.0
    facts["speed"] = sp
    want = float(json.load(open(HERE / "takes.json"))[N].get("speed", L.SPEED)) if (HERE / "takes.json").exists() else L.SPEED   # a take may set its own speed
    if abs(sp - want) > 1e-6 or abs(cuts.get("speed", 1.0) - want) > 1e-6:
        fails.append(f"speed: footage is at x{sp}, the foundation is x{want}")

    # 2 dead space: the kept audio, joined exactly as the cut plays it
    pcm, sr = L.load_pcm(PDIR / "work/audio.wav")
    joined = np.concatenate([pcm[int(s["in"] * sr): int(s["out"] * sr)] for s in edl["aroll"]])
    db = L.level_db(joined, sr)
    n = len(db)
    floor = float(np.percentile(db, 95)) - L.QUIET_DB    # this far under his speaking level counts as silence
    quiet = db < floor
    runs = L.quiet_runs(db, floor)
    total = len(joined) / sr
    lead = runs[0][1] if runs and runs[0][0] == 0 else 0.0
    tail = runs[-1][1] if runs and abs(runs[-1][0] + runs[-1][1] - n * 0.02) < 0.05 else 0.0
    inner = [r for r in runs if r[0] > 0 and abs(r[0] + r[1] - n * 0.02) >= 0.05]
    worst = max([r[1] for r in inner], default=0.0)
    facts["deadSpace"] = {"longestPauseSec": worst, "leadSec": lead, "tailSec": tail, "silentShare": round(float(quiet.mean()), 3),
                          "limitSec": L.MAX_PAUSE}
    for at, d in inner:
        if d > L.MAX_PAUSE:
            fails.append(f"dead space: {d:.2f} s of silence at {at:.2f} s (limit {L.MAX_PAUSE} s)")
    if lead > L.MAX_LEAD:
        fails.append(f"dead space: {lead:.2f} s of silence before the first word (limit {L.MAX_LEAD} s)")
    if tail > L.MAX_TAIL:
        fails.append(f"dead space: {tail:.2f} s of silence after the last word (limit {L.MAX_TAIL} s)")
    if abs(total - runtime) > 0.1:
        fails.append(f"timeline: segments add up to {total:.2f} s but the runtime says {runtime:.2f} s")

    # 3 captions: what is shown, numbers, line count, lane
    ov = edl["captions"].get("overrides", {})
    keep = [(s["in"], s["out"]) for s in edl["aroll"]]
    shown = []
    for w in edl["words"]:
        if not any(a <= w["start"] < b for a, b in keep):
            continue
        o = ov.get(w["id"], {})
        if o.get("hidden"):
            continue
        shown.append(o.get("text", w["text"]))
    text_problems("captions", " ".join(shown))
    for trip in L.caption_lines_risk(edl):
        fails.append(f"captions: '{trip}' could wrap to three lines and leave the caption lane")
    if edl["captions"].get("position") != L.CAP_POS or edl["captions"].get("fontSize") != L.CAPTION_STYLE[V][1] or edl["captions"].get("preset") != L.CAPTION_STYLE[V][0]:
        fails.append("captions: not on the caption lane (position or size differs from layout.py)")
    for kind in sorted(set(kinds)):
        z = L.zones(kind, kind_row(kind))
        for other in z:
            if other != "captions" and L.hit(z["captions"], z[other]):
                fails.append(f"layout: in a {kind} scene the caption lane {z['captions'][1]}..{z['captions'][3]} runs into the {other} at {z[other][1]}..{z[other][3]}")
    facts["headTop"] = {k: L.zones(k, kind_row(k))["face"][1] for k in sorted(set(kinds))}

    # 4 graphics: measure every text element in a real browser, then prove each one stays in its lane and clear of the rest
    todo = [o for o in edl["overlays"] if re.match(r"^(h|w)\d", o["id"]) or o["id"].endswith("_T8")]
    lst = W / "qc_list.json"
    lst.write_text(json.dumps([[round(o["end"] - o["start"], 2), str(W / "anim" / f"{o['id']}.html")] for o in todo]))
    for _try in range(4):          # a busy machine can time the browser out: try again before failing the reel
        r = sh("node", HERE / "overlay_boxes.mjs", lst)
        if not r.returncode and r.stdout.strip().startswith("["):
            break
    if r.returncode or not r.stdout.strip().startswith("["):
        fails.append("layout: the browser measurement did not run: " + (r.stderr or r.stdout)[-300:])
        res = []
    else:
        res = json.loads(r.stdout)
    placed = []
    for o, m in zip(todo, res):
        lane = "headline" if o["id"].startswith("h") else "seam" if o["id"].startswith("w") else "card"
        for e in m["errors"]:
            fails.append(f"{o['id']}: script error: {e[:160]}")
        for p in m["problems"]:
            fails.append(f"{o['id']}: {p}")
        for t in m["texts"]:
            text_problems(o["id"], t)
        if not m["boxes"]:
            fails.append(f"{o['id']}: no text ever becomes visible")
        active = [i for i, (a, b) in spans.items() if min(b, o["end"]) - max(a, o["start"]) > 0.2]
        for bid, b in m["boxes"].items():
            ink, st = b["ink"], b["settledInk"]
            if st is None:
                fails.append(f"{o['id']}: '{b['text']}' never fully appears")
                continue
            if st[0] < L.SAFE[0] or st[2] > L.SAFE[2] or st[1] < L.SAFE[1] or st[3] > L.SAFE[3]:
                fails.append(f"{o['id']}: '{b['text']}' sits outside the safe frame (x {st[0]}..{st[2]}, y {st[1]}..{st[3]})")
            if abs((st[0] + st[2]) / 2 - L.W / 2) > 6:
                fails.append(f"{o['id']}: '{b['text']}' is not centred (centre at x {(st[0] + st[2]) / 2:.0f})")
            for si in active:
                z = L.zones(kinds[si], rows[si])
                if lane not in z:
                    fails.append(f"{o['id']}: a {lane} is showing during scene {si + 1}, a {kinds[si]} scene that has no {lane} lane")
                    continue
                own = z[lane]
                top = L.SAFE[1] if lane == "headline" else own[1] - 4      # a text box is a little taller than its letters at the top
                if st[1] < top or st[3] > own[3] + 4:
                    fails.append(f"{o['id']}: '{b['text']}' leaves its lane in scene {si + 1} (text y {st[1]}..{st[3]}, lane {own[1]}..{own[3]})")
                for other, rect in z.items():
                    if other != lane and L.hit(ink, rect, 2):
                        fails.append(f"{o['id']}: '{b['text']}' overlaps the {other} in scene {si + 1} (text y {ink[1]}..{ink[3]}, {other} y {rect[1]}..{rect[3]})")
            placed.append((o["id"], bid, o["start"] + b["seenFrom"], o["start"] + b["seenTo"], ink, b["text"]))
    for i, a in enumerate(placed):
        for b in placed[i + 1:]:
            if a[0] != b[0] and min(a[3], b[3]) - max(a[2], b[2]) > 0.05 and L.hit(a[4], b[4], 2):
                fails.append(f"layout: '{a[5]}' ({a[0]}) and '{b[5]}' ({b[0]}) are on screen on top of each other at {max(a[2], b[2]):.2f} s")
    facts["graphicsMeasured"] = len(placed)

    # 5 transitions: one at every scene change, two seconds or more, exactly two sounds
    trs = [o for o in edl["overlays"] if o["id"].startswith("tr")]
    if len(trs) != len(kinds) - 1:
        fails.append(f"transitions: {len(trs)} for {len(kinds) - 1} scene changes")
    for o in trs:
        if o["end"] - o["start"] < 2.0 - 1e-6:
            fails.append(f"{o['id']}: transition is {o['end'] - o['start']:.2f} s, under two seconds")
        k = sum(1 for s in edl["sfx"] if s.get("linkedTo") == o["id"])
        if k != 2:
            fails.append(f"{o['id']}: {k} sounds on the transition, it must be exactly two")

    # 6 demos: a screen that sits frozen is dead space too
    for sc, d in cuts.get("demo", {}).items():
        if (HERE / "caps" / N / f"f{sc}.mp4").exists() and not d["captureSec"]:
            continue     # a full screen showcase is this scene's recording (its own freeze check runs on f<k>.mp4 and after the render)
        if not d["captureSec"]:
            fails.append(f"demo: scene {sc} has no screen recording")
        elif d["frozenSec"] > 1.5:
            fails.append(f"demo: scene {sc} holds a frozen screen for {d['frozenSec']} s (recording {d['captureSec']} s, scene {d['sceneSec']} s)")
        elif d["unseenSec"] > 1.5:
            warns.append(f"demo: scene {sc} loses the last {d['unseenSec']} s of its recording even at full speed-up")
    facts["demos"] = cuts.get("demo", {})
    facts["runtimeSec"] = runtime


def post(mp4):
    cuts = json.loads((W / "cuts.json").read_text())
    dur = float(sh("ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", mp4).stdout.strip() or 0)
    if abs(dur - cuts["runtime"]) > 0.25:
        fails.append(f"render: file is {dur:.2f} s, the cut is {cuts['runtime']:.2f} s")
    r = sh("ffmpeg", "-hide_banner", "-nostats", "-i", mp4, "-vf", "freezedetect=n=-52dB:d=1.2,blackdetect=d=0.8:pic_th=0.98", "-an", "-f", "null", "-").stderr
    for s, d in re.findall(r"freeze_start: ([\d.]+)[\s\S]*?freeze_duration: ([\d.]+)", r):
        fails.append(f"render: the whole picture is frozen for {float(d):.1f} s from {float(s):.1f} s")
    for s, d in re.findall(r"black_start:([\d.]+).*?black_duration:([\d.]+)", r):
        fails.append(f"render: black screen for {float(d):.1f} s from {float(s):.1f} s")

    def loud():
        e = sh("ffmpeg", "-hide_banner", "-nostats", "-i", mp4, "-af", "ebur128=peak=true", "-f", "null", "-").stderr
        tail = e[e.rfind("Summary:"):]
        return float(re.search(r"I:\s+(-?[\d.]+) LUFS", tail).group(1)), float(re.search(r"Peak:\s+(-?[\d.]+) dBFS", tail).group(1))
    lufs, peak = loud()
    if peak > -1.0:      # tame the peaks without touching the picture
        tmp = str(mp4) + ".lim.mp4"
        if not sh("ffmpeg", "-v", "error", "-y", "-i", mp4, "-c:v", "copy", "-af", "alimiter=limit=0.79:level=false:attack=3:release=60", "-c:a", "aac", "-b:a", "256k", tmp).returncode:
            Path(tmp).replace(mp4)
            facts["peakFixedFrom"] = peak
            lufs, peak = loud()
    facts["loudness"] = {"lufs": lufs, "truePeakDb": peak}
    if not -15.5 <= lufs <= -12.5:
        fails.append(f"audio: loudness is {lufs} LUFS, target is -14")
    if peak > -0.5:
        fails.append(f"audio: peaks reach {peak} dB, they will clip")
    sheet = QC / f"reel-{ARG}-sheet.jpg"
    cols = 7; rows = int(dur // 2) // cols + 1
    sh("ffmpeg", "-v", "error", "-y", "-i", mp4, "-vf", f"fps=1/2,scale=300:-2,tile={cols}x{rows}", "-frames:v", "1", "-q:v", "4", sheet)
    facts["sheet"] = str(sheet); facts["fileSec"] = dur


out = QC / f"reel-{ARG}.json"
rep = json.loads(out.read_text()) if out.exists() and POST else {}
if POST:
    if not rep.get("pre", {}).get("pass"):
        fails.append("the pre-render gate has not passed for this build")
    post(POST)
    rep["post"] = {"pass": not fails, "fails": fails, "warnings": warns, "facts": facts, "file": str(POST)}
else:
    pre()
    rep = {"reel": ARG, "pre": {"pass": not fails, "fails": fails, "warnings": warns, "facts": facts}}
rep["publishReady"] = bool(rep.get("pre", {}).get("pass") and rep.get("post", {}).get("pass"))
out.write_text(json.dumps(rep, indent=1))
stage = "post-render" if POST else "pre-render"
print(f"QC {ARG} {stage}: {'PASS' if not fails else 'FAIL'}" + (f" ({len(warns)} warnings)" if warns else ""))
for f in fails:
    print("  FAIL", f)
for w in warns:
    print("  warn", w)
sys.exit(1 if fails else 0)
