#!/usr/bin/env python3
"""The publish gate for the styled path (brand styles a and b). A styled reel is only finished when both stages pass.
  qc_style.py <NN>                 before the render
  qc_style.py <NN> --post <mp4>    after the render
It wraps qc.py and never changes it: the checks that do not depend on the look run from qc.py's own code on the styled
timeline (foundation speed, dead space, timeline length, a 2 s transition with exactly two sounds at every scene change,
demos; after the render: length, frozen or black picture, loudness). On top it checks the new layout: every text element
measured in a real browser (fonts and animation library loaded, safe frame, centred, inside its own lane, never on the
face, the demo or another text), text placed on the footage measured against skin (face, hands, forearms), a number pop
only where the number is spoken, every kept word captioned, no long dash, the picture file complete, no black frame.
What changed on 2026-11-17: numbers on screen are allowed, and the old headline, seam word and caption lanes are replaced
by the lanes in styles.py. Writes out/styled/qc/reel-<NN>-<style>.json. Exit 1 on any failure."""
import json, re, shutil, statistics, subprocess, sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent.parent
APP = ROOT / "ai-video-editor/app"
sys.path.insert(0, str(HERE))
import layout as L       # noqa: E402
import styles as ST      # noqa: E402
import stylelib as SL    # noqa: E402
from style_copy import POPS  # noqa: E402

N = __import__('re').match(r'\d+', sys.argv[1]).group()
POST = sys.argv[sys.argv.index("--post") + 1] if "--post" in sys.argv else None
TAKES = json.loads((HERE / "takes.json").read_text())
STYLE = ST.style_for(N, TAKES)
WD = HERE / "work" / N
QC = HERE / "out/styled/qc"; QC.mkdir(parents=True, exist_ok=True)
OUT = QC / f"reel-{N}-{STYLE}.json"
fails, warns, facts = [], [], {"style": STYLE}


def sh(*a):
    return subprocess.run([str(x) for x in a], capture_output=True, text=True)


def core(workdir, tag):
    """qc.py's own functions, loaded without running its command line part, pointed at workdir."""
    src = (HERE / "qc.py").read_text()
    marker = '\nout = QC / f"reel-{ARG}.json"'
    if marker not in src:
        raise SystemExit("qc.py has changed shape: qc_style.py can no longer wrap it, fix the marker in qc_style.core()")
    g = {"__name__": "qc_core", "__file__": str(HERE / "qc.py")}
    argv, sys.argv = sys.argv, ["qc.py", N]
    try:
        exec(compile(src.split(marker)[0], str(HERE / "qc.py"), "exec"), g)
    finally:
        sys.argv = argv
    g["W"], g["QC"], g["ARG"] = Path(workdir), QC, tag
    return g


REMOTE_RE = [(re.compile(r"<script\b[^>]*\bsrc\s*=\s*[\"']?\s*(https?:)?//", re.I), "a script"),
             (re.compile(r"<link\b[^>]*\bhref\s*=\s*[\"']?\s*(https?:)?//", re.I), "a stylesheet or font"),
             (re.compile(r"@import\s+(url\(\s*)?[\"']?\s*(https?:)?//", re.I), "a stylesheet or font (@import)"),
             (re.compile(r"\burl\(\s*[\"']?\s*(https?:)?//", re.I), "a font or image (url())")]


def z_full(kind, row):
    return ST.zones(kind, row)


def remote_refs(html):
    """What an overlay would fetch from the network at render time (fonts, scripts, stylesheets). An SVG xmlns is not a fetch."""
    return sorted({what for rx, what in REMOTE_RE if rx.search(html)})


def check_offline(edl, anim_dir):
    """Every overlay must render with no network: fonts inlined, no script or stylesheet from a CDN (switch off: QC_OFFLINE=0)."""
    if __import__("os").environ.get("QC_OFFLINE", "1") == "0":
        warns.append("offline: the remote font and script check is switched off (QC_OFFLINE=0)")
        return
    bad = 0
    for o in edl["overlays"]:
        html = (o.get("props") or {}).get("html") or ""
        f = Path(anim_dir) / f"{o['id']}.html"
        for src, text in (("edl", html), ("file", f.read_text() if f.exists() else "")):
            got = remote_refs(text)
            if got:
                bad += 1
                fails.append(f"{o['id']}: the overlay ({src}) loads {', '.join(got)} from the network at render time; fonts and scripts must be local "
                             "(styles.font_tags inlines the fonts; REEL_REMOTE_FONTS=1 must not be set for a final build)")
    facts["offlineOverlays"] = {"checked": len(edl["overlays"]), "remote": bad}


ANIM_BOXES_JS = r"""
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
const list = JSON.parse(readFileSync(process.argv[process.argv.length - 1], "utf8"));
const require = createRequire(list.app + "/package.json");
const puppeteer = require("puppeteer-core");
const GSAP = readFileSync(list.gsap, "utf8").replace(/<\/script/gi, "<\\/script");
const browser = await puppeteer.launch({ executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", headless: true, timeout: 120000, protocolTimeout: 120000, args: ["--no-sandbox"] });
const res = [];
try {
  for (const [dur, file] of list.items) {
    const page = await browser.newPage();
    const errors = [];
    page.on("pageerror", (e) => errors.push(String(e)));
    await page.setViewport({ width: 1080, height: 1920 });
    await page.setContent(`<!doctype html><html><head><meta charset="utf-8"><script>${GSAP}</script><style>*{margin:0;padding:0;box-sizing:border-box}html,body{width:1080px;height:1920px;overflow:hidden;background:transparent}</style>
<script>window.__timelines = {}; var tl = gsap.timeline({ paused: true }); window.__timelines.overlay = tl;</script></head><body><div id="overlay-clip" style="position:absolute;inset:0">${readFileSync(file, "utf8")}</div></body></html>`, { waitUntil: "load", timeout: 120000 });
    await page.evaluate(async () => { await document.fonts.ready; });
    const boxes = {};
    for (let t = 0; t <= dur + 1e-9; t += 0.1) {
      const got = await page.evaluate((t) => {
        window.__timelines.overlay.seek(t, false);
        const out = [];
        document.querySelectorAll("[data-anim-box]").forEach((el) => {
          let op = 1, vis = true;
          for (let p = el; p && vis; p = p.parentElement) { const cs = getComputedStyle(p); if (cs.display === "none" || cs.visibility === "hidden") vis = false; op *= parseFloat(cs.opacity); }
          if (!vis || op < 0.05) return;
          const b = el.getBoundingClientRect();
          if (b.width < 1 || b.height < 1) return;
          out.push({ id: el.id || el.tagName, box: [b.left, b.top, b.right, b.bottom] });
        });
        return out;
      }, +t.toFixed(2));
      for (const g of got) {
        const e = (boxes[g.id] = boxes[g.id] || { box: [1e9, 1e9, -1e9, -1e9], seenFrom: +t.toFixed(2) });
        e.box = [Math.min(e.box[0], g.box[0]), Math.min(e.box[1], g.box[1]), Math.max(e.box[2], g.box[2]), Math.max(e.box[3], g.box[3])].map((v) => Math.round(v));
        e.seenTo = +t.toFixed(2);
      }
    }
    res.push({ file, boxes, errors: [...new Set(errors)] });
    await page.close();
  }
} finally { await browser.close(); }
console.log(JSON.stringify(res));
"""


def anim_text(o, m, a, kinds, rows, skin_of, punches, placed):
    """Text of one anims/ overlay: inside its region and the safe frame, never on the face (nor the demo unless its region is
    the card), off skin on the footage, clear of the face under a punch-in. Measured by overlay_boxes.mjs like every other text."""
    if a is None:
        fails.append(f"{o['id']}: an anim overlay that style.json does not list (build_style.py anim_layer writes both)")
        return
    si = a["scene"] - 1
    kind = kinds[si]
    z = ST.zones(kind, rows[si])
    reg = tuple(a["box"])
    for bid, b in m["boxes"].items():
        ink, st = b["ink"], b["settledInk"]
        if a["region"] not in ST.TEXT_REGIONS:
            fails.append(f"{o['id']}: text '{b['text']}' in the {a['region']} region, which may never carry text")
            continue
        if st is None:
            fails.append(f"{o['id']}: '{b['text']}' never fully appears")
            continue
        if not ST.in_safe(st):
            fails.append(f"{o['id']}: '{b['text']}' sits outside the safe frame (x {st[0]}..{st[2]}, y {st[1]}..{st[3]})")
        if st[0] < reg[0] - 4 or st[1] < reg[1] - 4 or st[2] > reg[2] + 4 or st[3] > reg[3] + 4:
            fails.append(f"{o['id']}: '{b['text']}' leaves its {a['region']} region in scene {si + 1} (text {st}, region {list(reg)})")
        for other in ("face", "demo"):
            if other in z and not (other == "demo" and a["region"] == "card") and L.hit(ink, z[other], 2):
                fails.append(f"{o['id']}: '{b['text']}' overlaps the {other} in scene {si + 1} (text y {ink[1]}..{ink[3]}, {other} y {z[other][1]}..{z[other][3]})")
        if kind in ("caption", "cta"):
            avg, _pk, htime = SL.skin_share(skin_of(si, o["start"] + b["seenFrom"], o["start"] + b["seenTo"] + 0.1), st)
            if avg > ST.SKIN_LIMIT or htime > ST.SKIN_TIME:
                fails.append(f"{o['id']}: '{b['text']}' sits on skin: {avg:.0%} on average, a hand or face behind a quarter of it {htime:.0%} of the time")
            for pz in punches:
                if not (o["start"] + b["seenFrom"] < pz["end"] + 0.25 and o["start"] + b["seenTo"] > pz["start"]) or "face" not in z:
                    continue
                sc_, fx, fy = pz["scale"], pz.get("focusX", 0.5) * ST.W, pz.get("focusY", 0.4) * ST.H
                fz_ = z["face"]
                zf = (fx + (fz_[0] - fx) * sc_, fy + (fz_[1] - fy) * sc_, fx + (fz_[2] - fx) * sc_, fy + (fz_[3] - fy) * sc_)
                if L.hit(ink, zf, 2):
                    fails.append(f"{o['id']}: '{b['text']}' overlaps the face once punch-in {pz['id']} ({pz['start']:.2f} s, {sc_:.2f}x) zooms it")
        placed.append((o["id"], bid, o["start"] + b["seenFrom"], o["start"] + b["seenTo"], ink, b["text"]))
    facts.setdefault("animsMeasured", {})[o["id"]] = {"id": a["id"], "region": a["region"], "texts": len(m["boxes"])}


def anim_shapes(todo, anims, kinds, rows):
    """Every non-text box of an anims/ overlay (data-anim-box) stays inside its region (the frame for full) while visible."""
    if not todo:
        return
    lst = WD / "style_tmp" / "qc_anim_boxes.json"
    lst.write_text(json.dumps({"app": str(APP), "gsap": str(HERE / "assets/js/gsap-3.14.2.min.js"),
                               "items": [[round(o["end"] - o["start"], 2), str(WD / "anim_style" / f"{o['id']}.html")] for o in todo]}))
    r = sh("node", "--input-type=module", "-e", ANIM_BOXES_JS, lst)
    if r.returncode or not r.stdout.strip().startswith("["):
        fails.append("anims: the shape measurement did not run: " + (r.stderr or r.stdout)[-300:])
        return
    for o, m in zip(todo, json.loads(r.stdout)):
        a = anims.get(o["id"])
        if a is None:
            continue
        for e in m["errors"]:
            fails.append(f"{o['id']}: script error: {e[:160]}")
        reg = (0, 0, ST.W, ST.H) if a["region"] == "full" else tuple(a["box"])
        for bid, b in m["boxes"].items():
            x = b["box"]
            if x[0] < reg[0] - 6 or x[1] < reg[1] - 6 or x[2] > reg[2] + 6 or x[3] > reg[3] + 6:
                fails.append(f"{o['id']}: shape {bid} leaves its {a['region']} region (box {x}, region {list(reg)})")
        if not m["boxes"] and not facts.get("animsMeasured", {}).get(o["id"], {}).get("texts"):
            fails.append(f"{o['id']}: nothing of anim {a['id']} ever becomes visible")
        facts.setdefault("animsMeasured", {}).setdefault(o["id"], {"id": a["id"], "region": a["region"], "texts": 0})["shapes"] = {k: v["box"] for k, v in m["boxes"].items()}


def anim_density(plan):
    """The planner's timing rules checked again on what was built (anims/plan.py): nothing moves before 0.3 s, the CTA lockup
    stays clean, no two anims share a region at once, one anim with text at a time, and with 4 or more anims the median gap
    between their starts is 2 to 3.5 s (something new every 2 to 3 seconds). A gap over 4.6 s is a warning."""
    rows = sorted(plan.get("anims", []), key=lambda a: a["start"])
    if not rows:
        return
    cta_at = plan.get("ctaAt", 1e9)
    for a in rows:
        if a["start"] < 0.3 - 1e-6:
            fails.append(f"{a['oid']}: anim {a['id']} starts at {a['start']:.2f} s, nothing moves before 0.3 s")
        if a["end"] > cta_at + 0.05:
            fails.append(f"{a['oid']}: anim {a['id']} is on screen with the CTA lockup ({a['start']:.2f} to {a['end']:.2f} s, lockup from {cta_at:.2f} s)")
    for i, a in enumerate(rows):
        for b in rows[i + 1:]:
            if min(a["end"], b["end"]) - max(a["start"], b["start"]) <= 0.05:
                continue
            if a["scene"] == b["scene"] and a["region"] == b["region"]:
                fails.append(f"anims: {a['oid']} ({a['id']}) and {b['oid']} ({b['id']}) share the {a['region']} region at {max(a['start'], b['start']):.2f} s")
            if a.get("text") and b.get("text"):
                fails.append(f"anims: {a['oid']} ({a['id']}) and {b['oid']} ({b['id']}) both show text at {max(a['start'], b['start']):.2f} s (one at a time)")
    starts = [a["start"] for a in rows]
    # a full screen showcase is motion all the way through (camera, typing, highlights every second or so): count it as something
    # new every 2.5 s so the spacing rule judges the reel as the viewer sees it
    for sc in plan.get("scenes", []):
        if sc.get("kind") == "full":
            t = sc["start"] + 0.3
            while t < sc["end"] - 0.3:
                starts.append(round(t, 2)); t += 2.5
    starts = sorted(starts)
    gaps = [round(y - x, 2) for x, y in zip(starts, starts[1:])]
    med = round(statistics.median(gaps), 2) if gaps else None
    facts["animDensity"] = {"count": len(rows), "medianGap": med, "maxGap": max(gaps) if gaps else None, "minGap": min(gaps) if gaps else None}
    if len(rows) >= 4:
        if not 2.0 <= med <= 3.5:
            fails.append(f"anims: the median gap between anim starts is {med} s, it must be 2 to 3.5 s (something new every 2 to 3 seconds)")
        if max(gaps) > 4.6:
            warns.append(f"anims: a {max(gaps)} s stretch with nothing new moving (from {starts[gaps.index(max(gaps))]:.2f} s)")
    else:
        warns.append(f"anims: only {len(rows)} placed, the planner aims for one every 2 to 3 s (python3 anims/plan.py {N} --force)")


def pre():
    for f in ("edl.style.json", "style.json", "cuts.json", "edl.json"):
        if not (WD / f).exists():
            fails.append(f"build: work/{N}/{f} is missing, run build_style.py {N}")
            return
    edl = json.loads((WD / "edl.style.json").read_text())
    plan = json.loads((WD / "style.json").read_text())
    cuts = json.loads((WD / "cuts.json").read_text())
    base = json.loads((WD / "edl.json").read_text())
    if "style" not in TAKES[N]:
        warns.append(f"rotation: takes.json has no style for reel {N}, using {STYLE} from its position in the file")
    if plan.get("style") != STYLE or edl["ext"]["kit"].get("style") != STYLE:
        fails.append(f"rotation: the build is style {plan.get('style')}, takes.json says {STYLE}: run build_style.py again")
    if [(s["in"], s["out"]) for s in edl["aroll"]] != [(s["in"], s["out"]) for s in base["aroll"]]:
        fails.append("cuts: the styled edit does not use the same cuts as work/<NN>/edl.json")
    kinds, rows = ST.kinds_for(cuts["kinds"]), cuts["head_rows"]
    spans = {int(k): v for k, v in cuts["scene_span"].items()}
    runtime = cuts["runtime"]
    PDIR = APP / "data/projects" / edl["projectId"]

    # ---- 1 the checks that do not depend on the look: qc.py's own code on the styled timeline
    shadow = WD / "style_tmp" / "qc_shadow"
    shutil.rmtree(shadow, ignore_errors=True); shadow.mkdir(parents=True)
    sh_edl = json.loads(json.dumps(edl))
    keep = [(s["in"], s["out"]) for s in edl["aroll"]]
    sh_edl["captions"] = {"enabled": True, "preset": L.CAPTION_STYLE[""][0], "position": L.CAP_POS, "fontSize": L.CAPTION_STYLE[""][1], "maxWordsPerPage": 2,
                          "overrides": {w["id"]: {"hidden": True} for w in edl["words"] if any(a <= w["start"] < b for a, b in keep)}}   # styled captions are measured below instead
    (shadow / "edl.json").write_text(json.dumps(sh_edl))
    shutil.copy(WD / "cuts.json", shadow / "cuts.json")
    g = core(shadow, f"{N}-{STYLE}")
    g["pre"]()
    old_lanes = [f for f in g["fails"] if f.startswith("layout: in a ")]      # the old caption lane against the old face lane: replaced by the lanes below
    fails.extend(f for f in g["fails"] if f not in old_lanes)
    warns.extend(g["warns"])
    facts.update({k: v for k, v in g["facts"].items() if k in ("speed", "deadSpace", "demos", "runtimeSec")})
    shutil.rmtree(shadow, ignore_errors=True)

    # ---- 2 the picture file
    plate = PDIR / plan["plate"]
    if not plate.exists():
        fails.append(f"picture: {plan['plate']} is missing from the project")
    else:
        pr = sh("ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height:format=duration", "-of", "csv=p=0", plate).stdout.split()
        w, h = [int(x) for x in pr[0].split(",")[:2]]
        d = float(pr[-1])
        if (w, h) != (ST.W, ST.H):
            fails.append(f"picture: {w} x {h}, it must be {ST.W} x {ST.H}")
        if d < max(s["out"] for s in edl["aroll"]) - 0.05:
            fails.append(f"picture: {d:.2f} s long, the cut needs it to {max(s['out'] for s in edl['aroll']):.2f} s")
        facts["picture"] = {"file": plan["plate"], "sec": round(d, 2), "MB": round(plate.stat().st_size / 1e6, 1)}

    # ---- 3 transitions sit on their scene change
    for o in [o for o in edl["overlays"] if o["id"].startswith("tr")]:
        n = int(o["id"].split("_")[1])
        if abs((o["start"] + o["end"]) / 2 - spans[n - 1][1]) > 0.02:
            fails.append(f"{o['id']}: not centred on the scene change at {spans[n - 1][1]:.2f} s")
    if any(t["kind"] != "cut" for t in edl["transitions"]):
        warns.append("transitions: a footage transition other than a hard cut is in the styled edit (the picture file has no handles for it)")

    # ---- 3b no overlay fetches anything at render time (a Google Fonts fetch once hung a render)
    check_offline(edl, WD / "anim_style")

    # ---- 4 every text element measured in a real browser
    todo =[o for o in edl["overlays"] if o["id"].startswith(("sty", "tr", "an"))]
    anims = {a["oid"]: a for a in plan.get("anims", [])}      # anims/ overlays (build_style.anim_layer), checked against their region
    extra = [o["id"] for o in edl["overlays"] if o not in todo]
    if extra:
        fails.append(f"graphics: overlays that are not part of the style are in the styled edit: {extra[:4]}")
    lst = WD / "style_tmp" / "qc_list.json"
    lst.parent.mkdir(parents=True, exist_ok=True)
    lst.write_text(json.dumps([[round(o["end"] - o["start"], 2), str(WD / "anim_style" / f"{o['id']}.html")] for o in todo]))
    for _try in range(4):
        r = sh("node", HERE / "overlay_boxes.mjs", lst)
        if not r.returncode and r.stdout.strip().startswith("["):
            break
    if r.returncode or not r.stdout.strip().startswith("["):
        fails.append("layout: the browser measurement did not run: " + (r.stderr or r.stdout)[-300:])
        res = []
    else:
        res = json.loads(r.stdout)
    skin = {}
    def skin_of(si, t0=None, t1=None):
        """Skin behind a text box, sampled only while that text can be on screen (output seconds t0..t1)."""
        key = (si, None if t0 is None else round(t0, 1), None if t1 is None else round(t1, 1))
        if key not in skin:
            skin[key] = SL.skin_frames(PDIR / "source/raw.mp4", kinds[si], rows[si], SL.source_spans(cuts, si, t0, t1))
        return skin[key]
    placed, shown_text, worst_skin, cap_boxes = [], [], {}, []
    punches = [z for z in edl.get("zooms", []) if z["id"].startswith("p_")]
    for o, m in zip(todo, res):
        for e in m["errors"]:
            fails.append(f"{o['id']}: script error: {e[:160]}")
        for p in m["problems"]:
            fails.append(f"{o['id']}: {p}")
        for t in m["texts"]:
            if "—" in t or "–" in t:
                fails.append(f"{o['id']}: a long dash is on screen: '{t}'")
        if o["id"].startswith("an"):
            anim_text(o, m, anims.get(o["id"]), kinds, rows, skin_of, punches, placed)
            continue
        if o["id"].startswith("tr"):
            if m["boxes"]:
                fails.append(f"{o['id']}: a scene change accent must not carry text")
            continue
        si = int(o["id"].split("_")[1]) - 1
        kind = kinds[si]
        z = ST.zones(kind, rows[si])
        if not m["boxes"]:
            fails.append(f"{o['id']}: no text ever becomes visible")
        for bid, b in m["boxes"].items():
            ink, st = b["ink"], b["settledInk"]
            tail = bid[len(o["id"]):]
            lane = "title" if re.match(r"t\d$", tail) else "label" if re.match(r"l\d+t$", tail) else "captions" if re.match(r"c\d+t$", tail) else "chip" if tail in ("r", "lb") else "cta" if re.match(r"k\d$", tail) else None
            if lane is None:
                fails.append(f"{o['id']}: text '{b['text']}' ({bid}) is not a known element of the style")
                continue
            if st is None:
                fails.append(f"{o['id']}: '{b['text']}' never fully appears")
                continue
            if not ST.in_safe(st):
                fails.append(f"{o['id']}: '{b['text']}' sits outside the safe frame (x {st[0]}..{st[2]}, y {st[1]}..{st[3]})")
            cb = ST.GEO[kind].get("cap_box") if lane == "captions" else None     # full scenes: the caption sits left of the face bubble
            mid = (cb[0] + cb[1]) / 2 if cb else ST.W / 2
            if lane == "cta":     # the lockup may slide left of centre to clear a hand (build_style ctaCx)
                mid = next((s2.get("ctaCx", ST.W / 2) for s2 in plan["scenes"] if s2["kind"] == "cta"), mid)
            if lane == "title" and ST.GEO[kind].get("title_row"):      # the two title lines share one row: the pair is centred, checked below
                rows_t = [bb["settledInk"] for k2, bb in m["boxes"].items() if re.match(r"t\d$", k2[len(o["id"]):]) and bb["settledInk"]]
                if abs((min(r[0] for r in rows_t) + max(r[2] for r in rows_t)) / 2 - ST.W / 2) > 26:      # ink, not boxes: the serif line sits in a padded brand box
                    fails.append(f"{o['id']}: the title row is not centred {rows_t}")
            elif abs((st[0] + st[2]) / 2 - mid) > 8:
                fails.append(f"{o['id']}: '{b['text']}' is not centred (centre at x {(st[0] + st[2]) / 2:.0f})")
            on_footage = kind in ("caption", "cta")
            if lane not in z and not (lane == "captions" and on_footage):
                fails.append(f"{o['id']}: a {lane} is showing in scene {si + 1}, a {kind} scene that has no {lane} lane")
                continue
            if lane in z and not (lane == "captions" and on_footage):      # on the footage the caption line goes where the skin measure put it
                own = z[lane]
                if st[1] < own[1] - 4 or st[3] > own[3] + 4 or st[0] < own[0] - 4 or st[2] > own[2] + 4:
                    fails.append(f"{o['id']}: '{b['text']}' leaves its {lane} lane in scene {si + 1} (text y {st[1]}..{st[3]}, lane {own[1]}..{own[3]})")
            for other in ("face", "demo"):
                if other in z and not (other == "demo" and lane in ("label", "chip")) and L.hit(ink, z[other], 2):
                    fails.append(f"{o['id']}: '{b['text']}' overlaps the {other} in scene {si + 1} (text y {ink[1]}..{ink[3]}, {other} y {z[other][1]}..{z[other][3]})")
            if on_footage:
                avg, peak, htime = SL.skin_share(skin_of(si, o["start"] + b["seenFrom"], o["start"] + b["seenTo"] + 0.1) if lane == "cta" else skin_of(si), st)
                key = f"scene {si + 1} {lane}"
                worst_skin[key] = max(worst_skin.get(key, (0, 0, 0)), (round(avg, 3), round(peak, 3), round(htime, 3)))
                if avg > ST.SKIN_LIMIT or htime > ST.SKIN_TIME:
                    fails.append(f"{o['id']}: '{b['text']}' sits on skin (face, hands or arms): {avg:.0%} of it on average, a hand or face behind a quarter of it {htime:.0%} of the time (limits {ST.SKIN_LIMIT:.0%} and {ST.SKIN_TIME:.0%})")
                # a punch-in zooms the picture round the face: the text is measured against the zoomed face and skin as well
                for pz in punches:
                    if not (o["start"] + b["seenFrom"] < pz["end"] + 0.25 and o["start"] + b["seenTo"] > pz["start"]) or "face" not in z_full(kind, rows[si]):
                        continue
                    sc_, fx, fy = pz["scale"], pz.get("focusX", 0.5) * ST.W, pz.get("focusY", 0.4) * ST.H
                    fz_ = z_full(kind, rows[si])["face"]
                    zf = (fx + (fz_[0] - fx) * sc_, fy + (fz_[1] - fy) * sc_, fx + (fz_[2] - fx) * sc_, fy + (fz_[3] - fy) * sc_)
                    if L.hit(ink, zf, 2):
                        fails.append(f"{o['id']}: '{b['text']}' overlaps the face once punch-in {pz['id']} ({pz['start']:.2f} s, {sc_:.2f}x) zooms it")
                    inv = (fx + (st[0] - fx) / sc_, fy + (st[1] - fy) / sc_, fx + (st[2] - fx) / sc_, fy + (st[3] - fy) / sc_)
                    za, _zp, zh = SL.skin_share(skin_of(si), inv)
                    if za > ST.SKIN_LIMIT or zh > ST.SKIN_TIME:
                        fails.append(f"{o['id']}: '{b['text']}' sits on skin during punch-in {pz['id']} ({za:.0%} on average, a hand behind it {zh:.0%} of the time)")
            placed.append((o["id"], bid, o["start"] + b["seenFrom"], o["start"] + b["seenTo"], ink, b["text"]))
            if lane == "captions":
                shown_text.append(b["text"])
                cap_boxes.append((o, bid, b, si))
    for i, a in enumerate(placed):
        for b in placed[i + 1:]:
            if (a[0], a[1]) != (b[0], b[1]) and min(a[3], b[3]) - max(a[2], b[2]) > 0.05 and L.hit(a[4], b[4], 2):
                fails.append(f"layout: '{a[5]}' ({a[1]}) and '{b[5]}' ({b[1]}) are on screen on top of each other at {max(a[2], b[2]):.2f} s")
    facts["graphicsMeasured"] = len(placed)
    anim_shapes([o for o in todo if o["id"].startswith("an")], anims, kinds, rows)
    anim_density(plan)

    # ---- 4b caption contrast against the real picture behind each line (plate frames, zoom included). Under 3:1 for more than
    # a tenth of the time with no dark pill fails; the builder already puts the pill on anything under 4.5:1 (switch: QC_CONTRAST=0)
    if __import__("os").environ.get("QC_CONTRAST", "1") == "0":
        warns.append("contrast: the caption contrast check is switched off (QC_CONTRAST=0)")
    elif cap_boxes and plate.exists():
        import contrast as CT
        scene_info = {s_["scene"] - 1: s_ for s_ in plan["scenes"]}
        cuts_placed = SL.placed(edl, cuts)
        zf = CT.zoom_fn(edl.get("zooms", []))
        by_ink = {}
        for o, bid, b, si in cap_boxes:
            ink_ = scene_info.get(si, {}).get("capInk") or (ST.STYLES[STYLE]["c"]["darkInk"] if kinds[si] in ("caption", "cta") else ST.STYLES[STYLE]["c"]["lightInk"] if ST.STYLES[STYLE]["tone"][kinds[si]] == "light" else ST.STYLES[STYLE]["c"]["darkInk"])
            by_ink.setdefault(ink_, []).append({"key": bid, "t0": max(o["start"] + 0.1, o["start"] + b["seenFrom"]), "t1": min(o["end"] - 0.1, o["start"] + b["seenTo"] + 0.1), "box": b["settledInk"], "scene": si, "text": b["text"]})
        worst = {}
        try:
            for ink_, its in by_ink.items():
                got = CT.measure(plate, cuts_placed, its, ink_, zoom=zf)
                for it in its:
                    m = got.get(it["key"], {})
                    if not m.get("samples"):
                        continue
                    si = it["scene"]; pill = bool(scene_info.get(si, {}).get("capHalo"))
                    w_ = worst.setdefault(si, {"p10": 99.0, "low3": 0.0, "low45": 0.0, "pill": pill})
                    w_["p10"] = min(w_["p10"], m["p10"]); w_["low3"] = max(w_["low3"], m["low3"]); w_["low45"] = max(w_["low45"], m["low45"])
                    if not pill and m["low3"] > 0.10:
                        fails.append(f"contrast: caption '{it['text']}' ({it['key']}) is under 3:1 against the picture {m['low3']:.0%} of the time (p10 {m['p10']}:1) with no dark pill")
                    elif not pill and m["low45"] > 0.10:
                        warns.append(f"contrast: caption '{it['text']}' is under 4.5:1 {m['low45']:.0%} of the time (p10 {m['p10']}:1) with no pill")
        except Exception as e:  # noqa: BLE001
            fails.append(f"contrast: the measurement did not run: {str(e)[:200]}")
        facts["captionContrast"] = {f"scene {k + 1}": v for k, v in sorted(worst.items())}
    facts["skinUnderText"] = {k: {"avg": v[0], "worstFrame": v[1], "handTime": v[2]} for k, v in worst_skin.items()}

    # ---- 5 captions: every kept word is on screen (the CTA scene shows the lockup instead), the key word is real
    paged = {w["id"] for p in plan["pages"] for w in p["words"]}
    lockup = {"comment", plan["keyword"].lower()}      # the CTA lockup itself shows these two words
    missing = [w["text"] for w in plan["words"] if w["text"] and (kinds[w["scene"]] != "cta" or (w["t0"] < plan["ctaAt"] - 0.05 and SL.norm(w["text"]) not in lockup))
               and w["id"] not in paged]
    if missing:
        fails.append(f"captions: kept words with no caption: {' '.join(missing[:8])}")
    for p in plan["pages"]:
        if p["end"] - p["start"] < 0.2:
            fails.append(f"captions: the page '{' '.join(w['text'] for w in p['words'])}' is on screen for {p['end'] - p['start']:.2f} s")
        if len(p["words"]) > 3:
            fails.append(f"captions: more than three words on the page '{' '.join(w['text'] for w in p['words'])}'")
    facts["captions"] = {"pages": len(plan["pages"]), "keyWords": sum(1 for p in plan["pages"] if p["key"]), "measured": len(shown_text)}

    # ---- 6 number pops: only where the script really says the number, and held long enough to read
    for sc in plan["scenes"]:
        pop = sc.get("pop")
        if not pop:
            continue
        said = SL.spoken_numbers([w for w in plan["words"] if w["scene"] == sc["scene"] - 1])
        if pop["number"] not in said:
            fails.append(f"number pop: scene {sc['scene']} shows {pop['number']} but that number is not spoken in the scene (spoken: {sorted(said) or 'none'})")
        if pop["until"] - pop["at"] < 0.75 + ST.NUMBER_HOLD - 0.01:
            fails.append(f"number pop: scene {sc['scene']} holds for {pop['until'] - pop['at']:.2f} s, it needs {0.75 + ST.NUMBER_HOLD:.2f} s")
    for sc_no in POPS.get(N, {}):
        if not any(s["scene"] == sc_no and s.get("pop") for s in plan["scenes"]):
            fails.append(f"number pop: style_copy.py asks for one in scene {sc_no}, which is not a demo scene")
    cta = next(s for s in plan["scenes"] if s["kind"] == "cta")
    if not any(SL.norm(w["said"]) == plan["keyword"].lower() for w in plan["words"] if w["scene"] == cta["scene"] - 1):
        warns.append(f"cta: the keyword on screen is {plan['keyword']} but he is not heard saying it in the last scene (check the transcript)")
    facts["cta"] = {"keyword": plan["keyword"], "landsAt": cta.get("ctaAt"), "top": cta.get("ctaTop"), "wordSize": cta.get("wordSize")}
    facts["numberPops"] = [s["pop"] for s in plan["scenes"] if s.get("pop")]
    facts["scenes"] = [f"{s['scene']} {s['kind']}" for s in plan["scenes"]]
    facts["music"] = edl["music"][0]["path"] if edl.get("music") else "none (voice and sound effects only)"


JOIN_WIN = 3          # frames each side of a cut that are read
JOIN_BLACK = 32       # a frame is black when 90 % of its pixels are at or under this luma (limited range, black is 16)
JOIN_FLASH = 30       # a frame (or two) this much brighter or darker than both neighbours, while they agree, is a flash
JOIN_STILL = 0.08     # a frame this close to the one before it is a repeat (a duplicated render frame reads 0.00 to 0.06) ...
JOIN_CAMERA = 0.35    # the camera's own repeats read up to about 0.3 (used only to learn the cadence)
JOIN_MOVING = 1.0     # ... when the rest of the window is moving at least this much (a still demo is not a frozen frame)
# the whole file is read to learn the take's own repeat cadence (every 12th frame repeats after the speed-up); a repeat next
# to a cut that falls on that cadence inside its own segment is the camera's, not the join's


def cut_times(edl):
    """Output seconds of every cut between two A-roll segments, as the editor places them (placeSegments)."""
    t, out = 0.0, []
    for s in edl["aroll"]:
        t += (s["out"] - s["in"]) / float(s.get("speed") or 1)
        out.append(t)
    return out[:-1]


def frame_stats(mp4, windows, fps):
    """{frame: (YAVG, YHIGH, YDIF)} for the frames in the windows, one decode of the file. YDIF is against the previous frame
    of the file (the select keeps each window whole plus one frame before it, and that first frame is not judged)."""
    expr = "+".join(f"between(n,{a - 1},{b})" for a, b in windows)
    r = sh("ffmpeg", "-hide_banner", "-nostats", "-i", mp4, "-an", "-vf",
           f"select='{expr}',signalstats,metadata=print",
           "-f", "null", "-")
    stats, cur = {}, None
    for line in r.stderr.splitlines():
        m = re.search(r"pts_time:([\d.]+)", line)
        if m:
            cur = int(round(float(m.group(1)) * fps)); stats.setdefault(cur, {})
            continue
        m = re.search(r"lavfi\.signalstats\.(YAVG|YHIGH|YDIF)=([\d.]+)", line)
        if m and cur is not None:
            stats[cur][m.group(1)] = float(m.group(2))
    return stats


def check_joins(mp4, edl, fps=30):
    """Every cut boundary (A-roll joins; scene changes are among them): no black frame, no frozen repeat, no luma flash in
    the frames around it. Switch off with QC_JOINS=0. Returns the number of joins read."""
    if __import__("os").environ.get("QC_JOINS", "1") == "0":
        warns.append("joins: the cut boundary check is switched off (QC_JOINS=0)")
        return 0
    dur = float(sh("ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", mp4).stdout.strip() or 0)
    if dur <= 0:
        fails.append(f"joins: {mp4} could not be read")
        return 0
    runtime = sum((s["out"] - s["in"]) / float(s.get("speed") or 1) for s in edl["aroll"])
    lead = dur - runtime          # cover_styled.sh puts 0.1 s of cover in front: every cut moves by that much
    lead = round(lead * fps) / fps if 0.05 <= lead <= 0.25 else 0.0
    cuts = [round((c + lead) * fps) for c in cut_times(edl)]
    if lead:
        cuts.insert(0, round(lead * fps))      # the cover to picture join
    cuts = [c for c in cuts if JOIN_WIN + 1 <= c <= dur * fps - JOIN_WIN - 1]
    wins = [(c - JOIN_WIN, c + JOIN_WIN) for c in cuts]
    # inside a full screen showcase the picture is the showcase, not the camera: it may hold still for a beat on its own (its own
    # freeze check ran on caps/<NN>/f<k>.mp4), so the frozen repeat test only judges cuts where the camera is what you see
    try:
        plan_ = json.loads((WD / "style.json").read_text())
        full_spans = [((sc["start"] + lead) * fps, (sc["end"] + lead) * fps) for sc in plan_.get("scenes", []) if sc.get("kind") == "full"]
    except Exception:  # noqa: BLE001
        full_spans = []
    in_full = lambda c: any(a_ + 2 < c < b_ - 2 for a_, b_ in full_spans)     # noqa: E731
    nf = int(round(dur * fps))
    st = frame_stats(mp4, [(1, nf)], fps)
    bounds = sorted(set([0] + cuts + [nf]))
    seg_of = lambda k: max([i for i, x in enumerate(bounds) if x <= k] or [0])
    def is_rep(k):       # k repeats k-1 inside a moving stretch of its own segment
        ctx = sorted(st[j]["YDIF"] for j in range(k - 3, k + 4) if j != k and j in st and "YDIF" in st[j] and seg_of(j) == seg_of(k) and seg_of(j - 1) == seg_of(j))
        return k in st and st[k].get("YDIF", 99) < JOIN_CAMERA and len(ctx) >= 2 and ctx[len(ctx) // 2] >= JOIN_MOVING
    reps = sorted(k for k in st if seg_of(k - 1) == seg_of(k) and is_rep(k))
    gaps = [b - a for a, b in zip(reps, reps[1:]) if b - a <= 30 and seg_of(a) == seg_of(b)]
    cadence = max(set(gaps), key=gaps.count) if gaps and gaps.count(max(set(gaps), key=gaps.count)) >= 3 else 0
    facts["repeatCadence"] = cadence
    def on_cadence(k):   # another repeat a whole cadence away, in the same segment
        return cadence and any(is_rep(k + m * cadence) for m in (-6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6) if seg_of(k + m * cadence) == seg_of(k) and seg_of(k + m * cadence - 1) == seg_of(k))
    found = []
    for c, (a, b) in zip(cuts, wins):
        y = {k: st.get(k, {}) for k in range(a - 1, b + 1)}
        if any(not y[k] for k in range(a, b + 1)):
            warns.append(f"joins: frames around the cut at {c / fps:.2f} s could not be read")
            continue
        at = lambda k: f"{k / fps:.3f} s (frame {k}, cut at frame {c})"
        # black: a run of one or two dark frames with picture on both sides (the missing plate frame of reel 21). A whole
        # window that is dark is a designed dark hold (a dark demo, a black card), only a warning.
        dark = [y[k]["YHIGH"] <= JOIN_BLACK for k in range(a - 1, b + 1)]
        if all(dark[1:]):
            warns.append(f"joins: the picture is dark all round the cut at {c / fps:.2f} s (a designed dark hold?)")
        k = 1
        while k < len(dark):
            if dark[k]:
                e = k
                while e + 1 < len(dark) and dark[e + 1]:
                    e += 1
                if e - k + 1 <= 2 and not dark[k - 1] and e + 1 < len(dark):
                    for j in range(k, e + 1):
                        found.append(f"render: a black frame at {at(a - 1 + j)}: the picture under the cut is missing")
                k = e + 1
            else:
                k += 1
        for k in range(a, b + 1):        # a one or two frame excursion that the frames either side do not share
            for w in (1, 2):
                if k + w > b + 1 or k - 1 < a - 1 or not y.get(k + w):
                    continue
                inside = [y[j]["YAVG"] for j in range(k, k + w)]
                lo, hi = y[k - 1]["YAVG"], y[k + w]["YAVG"]
                if abs(lo - hi) < JOIN_FLASH / 2 and (min(inside) - max(lo, hi) > JOIN_FLASH or min(lo, hi) - max(inside) > JOIN_FLASH):
                    found.append(f"render: a luma flash of {w} frame{'s' * (w > 1)} at {at(k)} (luma {lo:.0f} > {' '.join(f'{v:.0f}' for v in inside)} > {hi:.0f})")
        for k in ((c - 1, c, c + 1) if not in_full(c) else ()):      # a repeat is only frozen when its own segment moves (a still card or demo is not)
            side = [y[j]["YDIF"] for j in (range(a, c) if k < c else range(c + 1, b + 1)) if j != k and j != c]
            side.sort()
            if side and side[len(side) // 2] >= JOIN_MOVING and y[k]["YDIF"] < JOIN_STILL and not (k != c and on_cadence(k)):
                found.append(f"render: a frozen frame at {at(k)}: it repeats the frame before it while its segment moves "
                             f"(difference {y[k]['YDIF']:.2f}, the segment moves {side[len(side) // 2]:.2f})")
    fails.extend(dict.fromkeys(found))
    facts["joins"] = {"read": len(cuts), "coverLeadSec": lead, "problems": len(dict.fromkeys(found))}
    return len(cuts)


def post(mp4):
    g = core(WD, f"{N}-{STYLE}")
    g["post"](mp4)
    fails.extend(g["fails"]); warns.extend(g["warns"]); facts.update(g["facts"])
    check_joins(mp4, json.loads((WD / "edl.style.json").read_text()))
    r = sh("ffmpeg", "-hide_banner", "-nostats", "-i", mp4, "-vf", "blackdetect=d=0.02:pic_th=0.97:pix_th=0.07", "-an", "-f", "null", "-").stderr
    for s, d in re.findall(r"black_start:([\d.]+).*?black_duration:([\d.]+)", r):
        fails.append(f"render: a black frame at {float(s):.2f} s ({float(d):.2f} s): the picture file does not cover the cut there")


if "--joins-only" in sys.argv:      # qc_style.py <NN> --joins-only <mp4> [--edl <edl.json>]: just the cut boundary check, no report written
    mp4 = sys.argv[sys.argv.index("--joins-only") + 1]
    edl_path = sys.argv[sys.argv.index("--edl") + 1] if "--edl" in sys.argv else WD / "edl.style.json"
    check_joins(mp4, json.loads(Path(edl_path).read_text()))
    print(f"joins {mp4}: {'PASS' if not fails else 'FAIL'} {json.dumps(facts.get('joins'))}")
    for f in fails + [f"warn {w}" for w in warns]:
        print("  ", f)
    sys.exit(1 if fails else 0)

rep = json.loads(OUT.read_text()) if OUT.exists() and POST else {}
if POST:
    if not rep.get("pre", {}).get("pass"):
        fails.append("the pre-render gate has not passed for this build")
    post(POST)
    rep["post"] = {"pass": not fails, "fails": fails, "warnings": warns, "facts": facts, "file": str(POST)}
else:
    pre()
    rep = {"reel": N, "style": STYLE, "pre": {"pass": not fails, "fails": fails, "warnings": warns, "facts": facts}}
rep["publishReady"] = bool(rep.get("pre", {}).get("pass") and rep.get("post", {}).get("pass"))
OUT.write_text(json.dumps(rep, indent=1))
print(f"QC {N} style {STYLE} {'post-render' if POST else 'pre-render'}: {'PASS' if not fails else 'FAIL'}" + (f" ({len(warns)} warnings)" if warns else ""))
for f in fails:
    print("  FAIL", f)
for w in warns:
    print("  warn", w)
sys.exit(1 if fails else 0)
