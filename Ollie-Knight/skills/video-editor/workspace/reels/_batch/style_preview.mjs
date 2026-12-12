/**
 * A still preview of a styled reel without rendering it: the picture file at that moment with every graphic that is on
 * screen drawn over it in headless Google Chrome (same wrapper as the editor uses). For checking a look in seconds.
 * usage: node style_preview.mjs <NN> <out.jpg> <second> [<second> ...]      seconds are output time; frames are tiled left to right
 * It shows the zooms (slow push, punch-ins) on the picture but not b-roll cutaways or the final encode. The render is still the proof.
 */
import { createRequire } from "node:module";
import { execFileSync } from "node:child_process";
import { readFileSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { fileURLToPath as __f2p } from "node:url";
import { dirname as __dn, resolve as __rs } from "node:path";
const __HERE = __dn(__f2p(import.meta.url));
const HERE = __HERE;
const APP = process.env.VEDIT_ROOT ? __rs(process.env.VEDIT_ROOT, "ai-video-editor/app") : __rs(__HERE, "../../ai-video-editor/app");
const require = createRequire(APP + "/package.json");
const puppeteer = require("puppeteer-core");
const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const [nn, out, ...times] = process.argv.slice(2);
const edl = JSON.parse(readFileSync(`${HERE}/work/${nn}/edl.style.json`, "utf8"));
const P = `${APP}/data/projects/${edl.projectId}`;
const plate = `${P}/${edl.sources.find((s) => s.id === "mc_style").path}`;
const GSAP_INLINE = readFileSync(__rs(__HERE, "assets/js/gsap-3.14.2.min.js"), "utf8").replace(/<\/script/gi, "<\\/script");   // offline: no CDN at check time
const tmp = mkdtempSync(join(tmpdir(), "style-preview-"));

function sourceTime(t) {
  let at = 0;
  for (const s of edl.aroll) {
    const d = Math.round((s.out - s.in) * 100) / 100;
    if (t < at + d) return s.in + (t - at);
    at = Math.round((at + d) * 100) / 100;
  }
  return edl.aroll[edl.aroll.length - 1].out - 0.05;
}
// the editor's zoomAt (render/src/composition/footage.tsx): the slow push and the punch-ins, so a still shows the zoom as rendered
const eIOC = (x) => { x = Math.min(1, Math.max(0, x)); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const eOC = (x) => { x = Math.min(1, Math.max(0, x)); return 1 - Math.pow(1 - x, 3); };
function zoomAt(t) {
  let best = { s: 1, ox: 0.5, oy: 0.4 };
  for (const z of edl.zooms || []) {
    if (t < z.start || t >= z.end + 0.25) continue;
    const local = t - z.start, dur = Math.max(0.01, z.end - z.start);
    const k = z.ease === "snap" ? (t < z.end ? 1 : 0) : z.ease === "push" ? (t < z.end ? eIOC(local / dur) : 0) : Math.min(eOC(local / 0.25), t < z.end ? 1 : 1 - eIOC((t - z.end) / 0.22));
    const s = 1 + (z.scale - 1) * k;
    if (s >= best.s) best = { s, ox: z.focusX ?? 0.5, oy: z.focusY ?? 0.4 };
  }
  return best;
}
const wrap = (html, d) => `<div data-ov style="position:absolute;inset:0">${html.replace(/tl\./g, "TL.").replace("(function(){", `(function(){ var TL = gsap.timeline({paused:true}); window.__tls.push(TL);`)}</div>`;

const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, timeout: 240000, protocolTimeout: 240000, args: ["--no-sandbox", "--allow-file-access-from-files"] });
const shots = [];
try {
  for (const [i, ts] of times.entries()) {
    const t = Number(ts);
    const bg = join(tmp, `bg${i}.png`);
    execFileSync("ffmpeg", ["-v", "error", "-y", "-ss", sourceTime(t).toFixed(3), "-i", plate, "-frames:v", "1", bg]);
    const live = edl.overlays.filter((o) => t >= o.start && t < o.end);
    const zm = zoomAt(t);
    const page = await browser.newPage();
    await page.setViewport({ width: 1080, height: 1920 });
    const b64 = readFileSync(bg).toString("base64");
    await page.setContent(`<!doctype html><html><head><meta charset="utf-8"><script>${GSAP_INLINE}</script>
<style>*{margin:0;padding:0;box-sizing:border-box}html,body{width:1080px;height:1920px;overflow:hidden;background:#000}#bgz{position:absolute;inset:0;background:url(data:image/png;base64,${b64});transform:scale(${zm.s});transform-origin:${zm.ox * 100}% ${zm.oy * 100}%}</style>
<script>window.__tls = [];</script></head><body><div id="bgz"></div>${live.map((o) => wrap(o.props.html, o.end - o.start)).join("\n")}</body></html>`, { waitUntil: "load", timeout: 240000 });
    await page.evaluate(async (locals) => { await document.fonts.ready; window.__tls.forEach((tl, k) => tl.seek(locals[k], false)); }, live.map((o) => t - o.start));
    const shot = join(tmp, `s${i}.png`);
    await page.screenshot({ path: shot, type: "png" });
    shots.push(shot);
    await page.close();
  }
} finally { await browser.close(); }
const args = ["-v", "error", "-y"];
shots.forEach((s) => args.push("-i", s));
args.push("-filter_complex", `${shots.map((_, i) => `[${i}:v]scale=540:960[s${i}]`).join(";")};${shots.map((_, i) => `[s${i}]`).join("")}hstack=inputs=${shots.length}`.replace(/hstack=inputs=1$/, "null"), "-q:v", "3", out);
execFileSync("ffmpeg", args);
rmSync(tmp, { recursive: true, force: true });
console.log(out);
