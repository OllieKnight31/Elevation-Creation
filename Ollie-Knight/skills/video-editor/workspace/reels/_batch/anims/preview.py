#!/usr/bin/env python3
"""preview.py <id> [--style a|b] [--params '<json>'] [--region <name>] [--dur <sec>] [--reel <NN>] [--out <file.jpg>]
A quick look at one animation template without a build or a render: 6 frames across its duration, drawn in headless Google
Chrome with the vendored GSAP (offline, same wrapper as overlay_boxes.mjs), top row over the plain brand backdrop, bottom row
over a still frame of a real styled reel (13 for style b, 02 for style a) in a scene that has the region. Each frame is drawn
at the full 1080 x 1920 and scaled to 360 x 640 in the strip, so the jpg is 2160 x 1280 (one row if the reel still is missing).
The plain row has the region outlined (dashed). Prints a JSON line: file, frame times, region box, any script or network error.
Default out: work/_anim/preview/<id>-<style>.jpg. Params default to the template's META["example"]."""
import json
import subprocess
import sys
import tempfile
from pathlib import Path

HERE = Path(__file__).resolve().parent
BATCH = HERE.parent
APP = BATCH.parent.parent / "ai-video-editor/app"
sys.path.insert(0, str(HERE))
import registry as R  # noqa: E402

ST = R.ST
KIND_FOR = {"face": ("caption", "cta", "hook"), "upper": ("caption", "demo"), "lower": ("demo", "caption"), "card": ("demo", "split", "hook"),
            "full": ("caption", "demo")}

NODE = r"""
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
const job = JSON.parse(readFileSync(process.argv[process.argv.length - 1], "utf8"));
const require = createRequire(job.app + "/package.json");
const puppeteer = require("puppeteer-core");
const GSAP = readFileSync(job.gsap, "utf8").replace(/<\/script/gi, "<\\/script");
const frag = readFileSync(job.frag, "utf8");
const browser = await puppeteer.launch({ executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", headless: true,
  timeout: 120000, protocolTimeout: 120000, args: ["--no-sandbox"] });
const errors = [];
try {
  for (const bg of job.backdrops) {
    const page = await browser.newPage();
    page.on("pageerror", (e) => errors.push(String(e)));
    page.on("request", (r) => { if (/^https?:/.test(r.url())) errors.push("network request: " + r.url()); });
    await page.setViewport({ width: 1080, height: 1920 });
    await page.setContent(`<!doctype html><html><head><meta charset="utf-8"><script>${GSAP}</script>
<style>*{margin:0;padding:0;box-sizing:border-box}html,body{width:1080px;height:1920px;overflow:hidden;background:#000}#bg{position:absolute;inset:0;${bg.css}}${job.guides}</style>
<script>window.__timelines = {}; var tl = gsap.timeline({ paused: true }); window.__timelines.overlay = tl;</script></head>
<body><div id="bg"></div>${bg.guides || ""}<div id="root" style="position:absolute;inset:0">${frag}</div></body></html>`, { waitUntil: "load", timeout: 120000 });
    await page.evaluate(async () => { await document.fonts.ready; });
    for (const [i, t] of job.times.entries()) {
      await page.evaluate((t) => { window.__timelines.overlay.seek(t, false); }, t);
      await page.screenshot({ path: `${job.tmp}/${bg.name}_${i}.png`, type: "png" });
    }
    await page.close();
  }
} finally { await browser.close(); }
console.log(JSON.stringify({ errors: [...new Set(errors)] }));
"""


def arg(name, default=None):
    return sys.argv[sys.argv.index(name) + 1] if name in sys.argv else default


def still(reel, kind, tmp):
    """(png, scene) of a still frame of a styled reel in its first scene of this kind, from its picture file; None if not there."""
    wd = BATCH / "work" / reel
    try:
        plan = json.loads((wd / "style.json").read_text())
        edl = json.loads((wd / "edl.style.json").read_text())
    except (OSError, ValueError):
        return None
    sc = next((s for s in plan["scenes"] if s["kind"] == kind), None)
    if not sc:
        return None
    t = sc["start"] + (sc["end"] - sc["start"]) * 0.45
    at, src = 0.0, None
    for s in edl["aroll"]:
        d = round(s["out"] - s["in"], 2)
        if t < at + d:
            src = s["in"] + (t - at)
            break
        at = round(at + d, 2)
    plate = APP / "data/projects" / edl["projectId"] / plan["plate"]
    if src is None or not plate.exists():
        return None
    png = Path(tmp) / "still.png"
    r = subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", f"{src:.3f}", "-i", str(plate), "-frames:v", "1", str(png)], capture_output=True)
    return (png, sc) if not r.returncode and png.exists() else None


def main():
    if len(sys.argv) < 2 or sys.argv[1].startswith("-"):
        raise SystemExit(__doc__)
    tid = sys.argv[1]
    found, problems = R.discover()
    if tid not in found:
        raise SystemExit(f"no template {tid}. Valid: {', '.join(sorted(found))}" + ("".join(f"\n  INVALID {p}" for p in problems)))
    meta = found[tid].meta
    style = arg("--style", "b")
    params = json.loads(arg("--params", "null") or "null") or meta.get("example", {})
    region = arg("--region", meta["regions"][0])
    reel = arg("--reel", "13" if style == "b" else "02")
    out = Path(arg("--out", BATCH / "work/_anim/preview" / f"{tid}-{style}.jpg"))
    out.parent.mkdir(parents=True, exist_ok=True)
    rows = {}
    try:
        cuts = json.loads((BATCH / "work" / reel / "cuts.json").read_text())
        kinds, head_rows = ST.kinds_for(cuts["kinds"]), cuts["head_rows"]
        plan = json.loads((BATCH / "work" / reel / "style.json").read_text())
    except (OSError, ValueError):
        kinds, head_rows, plan = [], [], {"scenes": []}
    kind = next((k for k in KIND_FOR.get(region, ("caption",)) if region in ST.regions(k, 0.2611)), None)
    if not kind:
        raise SystemExit(f"no scene kind offers the region {region}")
    row = next((r for k, r in zip(kinds, head_rows) if k == kind), 0.2611)
    cap_y = next((s.get("capY") for s in plan["scenes"] if s["kind"] == kind), None)
    built = R.build({"id": tid, "t0": 0, "dur": float(arg("--dur", sum(meta["dur"]) / 2)), "params": params, "region": region},
                    style, "pv1", kind, row, cap_y, reel="preview")
    dur = built["dur"]
    times = [round(x, 2) for x in (0.06, 0.16, min(0.4, dur * 0.3), dur * 0.5, dur * 0.8, dur - 0.08)]
    html = R.fragment("pv1", f"preview of {tid}", dur, built["css"], built["body"], built["js"], style, "preview")
    if R.NET_RE.search(html):
        raise SystemExit(f"{tid}: the fragment references the network: {R.NET_RE.search(html).group(0)}")
    bd = ST.BACKDROP[style]
    x0, y0, x1, y1 = built["box"]
    guide = f'<div style="position:absolute;left:{x0}px;top:{y0}px;width:{x1 - x0}px;height:{y1 - y0}px;outline:3px dashed rgba(255,255,255,0.35)"></div>'
    with tempfile.TemporaryDirectory(prefix="anim-preview-") as tmp:
        frag = Path(tmp) / "frag.html"
        frag.write_text(html)
        backdrops = [{"name": "plain", "css": f"background:{bd.get('demo', bd['dark']) if kind == 'demo' else bd['dark']}", "guides": guide}]
        s = still(reel, kind, tmp)
        if s:      # the still goes in as a data URL so the page never asks for anything outside itself
            import base64
            backdrops.append({"name": "reel", "css": f"background:url(data:image/png;base64,{base64.b64encode(s[0].read_bytes()).decode()}) 0 0/1080px 1920px", "guides": ""})
        else:
            print(f"  no still of reel {reel} for a {kind} scene; plain backdrop only", file=sys.stderr)
        job = Path(tmp) / "job.json"
        job.write_text(json.dumps({"app": str(APP), "gsap": str(BATCH / "assets/js/gsap-3.14.2.min.js"), "frag": str(frag), "tmp": tmp,
                                   "times": times, "backdrops": backdrops, "guides": ""}))
        r = subprocess.run(["node", "--input-type=module", "-e", NODE, str(job)], capture_output=True, text=True, timeout=300)
        if r.returncode:
            raise SystemExit(f"preview failed: {r.stderr[:900]}")
        res = json.loads(r.stdout.strip().splitlines()[-1])
        shots = [Path(tmp) / f"{b['name']}_{i}.png" for b in backdrops for i in range(len(times))]
        n = len(times)
        args = ["ffmpeg", "-v", "error", "-y"]
        for sh in shots:
            args += ["-i", str(sh)]
        fc = ";".join(f"[{i}:v]scale=360:640[s{i}]" for i in range(len(shots)))
        rows_f = []
        for b in range(len(backdrops)):
            fc += ";" + "".join(f"[s{b * n + i}]" for i in range(n)) + f"hstack=inputs={n}[r{b}]"
            rows_f.append(f"[r{b}]")
        fc += ";" + ("".join(rows_f) + f"vstack=inputs={len(rows_f)}[o]" if len(rows_f) > 1 else f"{rows_f[0]}null[o]")
        subprocess.run(args + ["-filter_complex", fc, "-map", "[o]", "-q:v", "3", str(out)], check=True)
    rows = {"file": str(out), "id": tid, "style": style, "region": region, "kind": kind, "box": built["box"], "dur": dur, "times": times,
            "rows": [b["name"] for b in backdrops], "notes": built["notes"], "errors": res["errors"]}
    print(json.dumps(rows))
    return 1 if res["errors"] else 0


if __name__ == "__main__":
    sys.exit(main())
