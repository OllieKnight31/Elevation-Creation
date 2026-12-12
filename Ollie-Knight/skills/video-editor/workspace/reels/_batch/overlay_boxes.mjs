/**
 * Measures every text element (data-safe) of the overlay fragments in headless Google Chrome, wrapped exactly like the editor does.
 * usage: node overlay_boxes.mjs <list.json>   list = [[durationSec, file], ...]  ->  JSON on stdout:
 *   [{file, boxes: {id: {text, ink, settledInk, seenFrom, seenTo}}, texts, errors, problems}]
 * ink = the extreme pixels the text ever touches while visible; settledInk = where it sits once fully faded in.
 */
import { createRequire } from "node:module";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { fileURLToPath as __f2p } from "node:url";
import { dirname as __dn, resolve as __rs } from "node:path";
const __HERE = __dn(__f2p(import.meta.url));
const APP = process.env.VEDIT_ROOT ? __rs(process.env.VEDIT_ROOT, "ai-video-editor/app") : __rs(__HERE, "../../ai-video-editor/app");
const require = createRequire(APP + "/package.json");
const puppeteer = require("puppeteer-core");
const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const GSAP_INLINE = readFileSync(__rs(__HERE, "assets/js/gsap-3.14.2.min.js"), "utf8").replace(/<\/script/gi, "<\\/script");   // offline: no CDN at check time
const CACHE = join(tmpdir(), "ainable-reel-qc-cache");
mkdirSync(CACHE, { recursive: true });

function wrap(html, d, w = 1080, h = 1920) {
  return `<!doctype html>
<html lang="en"><head><meta charset="UTF-8" />
<meta name="viewport" content="width=${w}, height=${h}" />
<script>${GSAP_INLINE}</script>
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

async function checkOne(page, dur, file) {
  const probes = []; for (let t = 0; t <= dur + 1e-9; t += 0.1) probes.push(+t.toFixed(2));
  const errors = [];
  await load(page, file, dur, errors);
  const boxes = {}, texts = new Set(), problems = new Set();
  const fonts = await page.evaluate(() => ({ gsap: typeof window.gsap !== "undefined",
    missing: [...document.querySelectorAll("[data-safe]")].filter((el) => { const cs = getComputedStyle(el); return !document.fonts.check(`${cs.fontStyle} ${cs.fontWeight} 40px ${cs.fontFamily}`); }).map((el) => el.id) }));
  if (!fonts.gsap) problems.add("animation library did not load");
  for (const id of fonts.missing) problems.add(`${id}: its font did not load`);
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
        let vis = cs.display !== "none" && cs.visibility !== "hidden", op = 1;
        for (let p = el; p && vis; p = p.parentElement) { op *= parseFloat(getComputedStyle(p).opacity); if (op < 0.05) vis = false; }
        if (!vis) return;
        const b = el.getBoundingClientRect();
        if (b.width < 1 || b.height < 1) return;
        const rg = document.createRange(); rg.selectNodeContents(el); const tb = rg.getBoundingClientRect();   // the ink itself, not the block
        out.push({ id: el.id || el.className || el.tagName, box: [b.left, b.top, b.right, b.bottom], ink: [tb.left, tb.top, tb.right, tb.bottom],
          settled: op > 0.95, overflow: el.scrollWidth > el.clientWidth + 1, align: cs.textAlign, text: el.textContent.trim() });
      });
      return { out, txt };
    }, t);
    r.txt.forEach((x) => texts.add(x));
    for (const b of r.out) {
      const e = (boxes[b.id] = boxes[b.id] || { text: b.text, ink: [1e9, 1e9, -1e9, -1e9], settledInk: null, seenFrom: t, seenTo: t });
      e.seenTo = t;
      e.ink = [Math.min(e.ink[0], b.ink[0]), Math.min(e.ink[1], b.ink[1]), Math.max(e.ink[2], b.ink[2]), Math.max(e.ink[3], b.ink[3])].map((v) => Math.round(v));
      if (b.settled) {
        const s = e.settledInk || [1e9, 1e9, -1e9, -1e9];
        e.settledInk = [Math.min(s[0], b.ink[0]), Math.min(s[1], b.ink[1]), Math.max(s[2], b.ink[2]), Math.max(s[3], b.ink[3])].map((v) => Math.round(v));
      }
      if (b.overflow) problems.add(`${b.id}: text overflows its box`);
    }
  }
  return { file, boxes, texts: [...texts], errors: [...new Set(errors)], problems: [...problems] };
}

const list = JSON.parse(readFileSync(process.argv[2], "utf8"));
const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, timeout: 240000, protocolTimeout: 240000, args: ["--no-sandbox"] });
const res = [];
try {
  for (const [dur, file] of list) {      // a fresh page per fragment: reusing one page can hang the second load
    const page = await newPage(browser);
    res.push(await checkOne(page, Number(dur), file));
    await page.close();
  }
} finally { await browser.close(); }
console.log(JSON.stringify(res));
