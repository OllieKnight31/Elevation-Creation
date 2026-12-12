/**
 * Safe-zone, text and JS-error check for anim/*.html fragments, in headless Google Chrome
 * (puppeteer-core from the editor app, read-only). Each fragment is wrapped exactly like the app does
 * (wrapHtmlOverlay in render/src/hyperframes/index.ts, re-implemented 1:1 here so no tsx is needed), fonts are awaited,
 * the GSAP timeline is seeked to every probe time and the bounding box of every element marked data-safe is measured.
 * Fails when a data-safe box leaves x 108..888 / y 288..1248, a data-fit element overflows, or a JS error is thrown.
 * Every visible text node is dumped (check_kit.py lints it for digits and number words).
 * CDN files (GSAP, Google Fonts) are cached on disk in $TMPDIR/ainable-kit-cache so repeat runs do not depend on the network.
 *
 * usage: node layout_check.mjs <durationSec> <fragment.html> [<probe s> ...]       one file (default probes every 0.1 s)
 *        node layout_check.mjs --batch <list.json>                                  [[durationSec, file], ...] -> JSON array
 *        node layout_check.mjs --png <out.png> <t> <durationSec> <fragment.html>    one still over mid-grey #808080
 * exit 0 = pass, 1 = findings or errors.
 */
import { createRequire } from "node:module";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// <ROOT>/reel-specs/editor-kit/_lib/ -> <ROOT>/ai-video-editor/app (override: VEDIT_APP)
const APP = process.env.VEDIT_APP || resolve(dirname(fileURLToPath(import.meta.url)), "../../../ai-video-editor/app");
const require = createRequire(APP + "/package.json");
const puppeteer = require("puppeteer-core");
const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const CACHE = join(tmpdir(), "ainable-kit-cache");
mkdirSync(CACHE, { recursive: true });

function wrap(html, d, w = 1080, h = 1920) {
  return `<!doctype html>
<html lang="en"><head><meta charset="UTF-8" />
<meta name="viewport" content="width=${w}, height=${h}" />
<script src="https://cdn.jsdelivr.net/npm/gsap@3.14.2/dist/gsap.min.js"></script>
<style>*{margin:0;padding:0;box-sizing:border-box}html,body{width:${w}px;height:${h}px;overflow:hidden;background:transparent}#root{position:relative;width:100%;height:100%}</style>
<script>window.__timelines = window.__timelines || {}; var tl = gsap.timeline({ paused: true }); window.__timelines["overlay"] = tl;</script>
</head><body>
<div id="root" data-composition-id="overlay" data-start="0" data-duration="${d}" data-width="${w}" data-height="${h}">
<div id="overlay-clip" class="clip" data-start="0" data-duration="${d}" data-track-index="0" style="position:absolute;inset:0">
${html}
</div></div>
</body></html>`;
}

const cacheable = (u) => /^https:\/\/(cdn\.jsdelivr\.net|fonts\.googleapis\.com|fonts\.gstatic\.com)\//.test(u);
const keyOf = (u) => join(CACHE, createHash("sha1").update(u).digest("hex"));

async function newPage(browser) {
  const page = await browser.newPage();
  await page.setViewport({ width: 1080, height: 1920 });
  await page.setRequestInterception(true);
  page.on("request", (req) => {
    const u = req.url();
    if (cacheable(u) && existsSync(keyOf(u))) {
      const meta = JSON.parse(readFileSync(keyOf(u) + ".json", "utf8"));
      return req.respond({ status: 200, headers: { "access-control-allow-origin": "*" }, contentType: meta.type, body: readFileSync(keyOf(u)) });
    }
    req.continue();
  });
  page.on("response", async (res) => {
    const u = res.url();
    if (!cacheable(u) || res.status() !== 200 || existsSync(keyOf(u))) return;
    try {
      const body = await res.buffer();
      writeFileSync(keyOf(u), body);
      writeFileSync(keyOf(u) + ".json", JSON.stringify({ type: res.headers()["content-type"] || "application/octet-stream" }));
    } catch { /* ignore */ }
  });
  return page;
}

async function load(page, file, dur, errors) {
  page.removeAllListeners("pageerror");
  page.on("pageerror", (e) => errors.push(String(e)));
  for (let attempt = 1; ; attempt++) {
    errors.length = 0;
    try {
      await page.setContent(wrap(readFileSync(file, "utf8"), dur), { waitUntil: "networkidle0", timeout: 90000 });
      await page.evaluate(async () => { await document.fonts.ready; });
      const ok = await page.evaluate(() => typeof window.gsap !== "undefined" && !!window.__timelines?.overlay);
      if (ok) return;
      if (attempt >= 4) return;
    } catch (e) {
      if (attempt >= 4) throw e;
    }
  }
}

async function checkOne(page, dur, file, probes) {
  if (!probes || !probes.length) { probes = []; for (let t = 0; t <= dur + 1e-9; t += 0.1) probes.push(+t.toFixed(2)); }
  const errors = [];
  await load(page, file, dur, errors);
  const findings = [], sizes = {}, texts = new Set();
  for (const t of probes) {
    const r = await page.evaluate((t) => {
      window.__timelines.overlay.seek(t, false);
      const out = [], txt = [];
      const tw = document.createTreeWalker(document.getElementById("overlay-clip"), NodeFilter.SHOW_TEXT);
      for (let n = tw.nextNode(); n; n = tw.nextNode()) {
        const tag = n.parentElement && n.parentElement.tagName.toLowerCase();
        if (tag === "script" || tag === "style") continue;
        const s = n.textContent.replace(/\s+/g, " ").trim();
        if (s) txt.push(s);
      }
      document.querySelectorAll("[data-safe]").forEach((el) => {
        const cs = getComputedStyle(el);
        let vis = cs.display !== "none" && cs.visibility !== "hidden";
        for (let p = el; p && vis; p = p.parentElement) if (parseFloat(getComputedStyle(p).opacity) < 0.02) vis = false;
        if (!vis) return;
        const b = el.getBoundingClientRect();
        if (b.width < 1 || b.height < 1) return;
        const item = { id: el.id || el.className || el.tagName, x0: b.left, y0: b.top, x1: b.right, y1: b.bottom };
        if (el.hasAttribute("data-fit")) item.overflow = el.scrollWidth > el.clientWidth + 1;
        out.push(item);
      });
      return { out, txt };
    }, t);
    r.txt.forEach((x) => texts.add(x));
    for (const b of r.out) {
      sizes[b.id] = sizes[b.id] || { w: 0, h: 0 };
      sizes[b.id].w = Math.max(sizes[b.id].w, Math.round(b.x1 - b.x0));
      sizes[b.id].h = Math.max(sizes[b.id].h, Math.round(b.y1 - b.y0));
      if (b.x0 < 107.5 || b.x1 > 888.5 || b.y0 < 287.5 || b.y1 > 1248.5)
        findings.push(`t=${t}s ${b.id} outside safe zone: x ${b.x0.toFixed(0)}..${b.x1.toFixed(0)} y ${b.y0.toFixed(0)}..${b.y1.toFixed(0)}`);
      if (b.overflow) findings.push(`t=${t}s ${b.id} text overflows its box`);
    }
  }
  const uniq = [...new Set(findings)];
  return { file, probes: probes.length, maxSizes: sizes, texts: [...texts], errors: [...errors], findings: uniq.slice(0, 40), findingCount: uniq.length };
}

const args = process.argv.slice(2);
const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, args: ["--no-sandbox"] });
let code = 0;
try {
  const page = await newPage(browser);
  if (args[0] === "--png") {
    const [, out, t, dur, file] = args;
    const errors = [];
    await load(page, file, Number(dur), errors);
    await page.evaluate((t) => { document.body.style.background = "#808080"; window.__timelines.overlay.seek(t, false); }, Number(t));
    await page.screenshot({ path: out });
    console.log(out);
    code = errors.length ? 1 : 0;
  } else if (args[0] === "--batch") {
    const list = JSON.parse(readFileSync(args[1], "utf8"));
    const results = [];
    await page.close();
    for (const [dur, file] of list) {
      const pg = await newPage(browser);   // fresh page per file: a reused page never reaches networkidle0 again
      const r = await checkOne(pg, Number(dur), file);
      await pg.close();
      results.push(r);
      if (r.errors.length || r.findingCount) code = 1;
    }
    console.log(JSON.stringify(results, null, 1));
  } else {
    const r = await checkOne(page, Number(args[0]), args[1], args.slice(2).map(Number));
    console.log(JSON.stringify(r, null, 1));
    code = r.errors.length || r.findingCount ? 1 : 0;
  }
} finally {
  await browser.close();
}
process.exit(code);
