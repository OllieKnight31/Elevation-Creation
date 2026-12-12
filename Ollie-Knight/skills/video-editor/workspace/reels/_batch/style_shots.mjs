/**
 * Draws the still layers of a styled reel (backdrops, card masks, grade layers) in headless Google Chrome.
 * usage: node style_shots.mjs <jobs.json>   jobs = [{html, out, width, height, transparent}]  -> one PNG per job
 * The html is the body of the page; the page is exactly width x height with no margin.
 */
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";

import { fileURLToPath as __f2p } from "node:url";
import { dirname as __dn, resolve as __rs } from "node:path";
const __HERE = __dn(__f2p(import.meta.url));
const APP = process.env.VEDIT_ROOT ? __rs(process.env.VEDIT_ROOT, "ai-video-editor/app") : __rs(__HERE, "../../ai-video-editor/app");
const require = createRequire(APP + "/package.json");
const puppeteer = require("puppeteer-core");
const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

const jobs = JSON.parse(readFileSync(process.argv[2], "utf8"));
const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, timeout: 240000, protocolTimeout: 240000, args: ["--no-sandbox"] });
try {
  for (const j of jobs) {
    const page = await browser.newPage();
    await page.setViewport({ width: j.width, height: j.height, deviceScaleFactor: 1 });
    await page.setContent(`<!doctype html><html><head><meta charset="utf-8"><style>*{margin:0;padding:0;box-sizing:border-box}html,body{width:${j.width}px;height:${j.height}px;overflow:hidden;background:${j.transparent ? "transparent" : "#000"}}</style></head><body>${j.html}</body></html>`, { waitUntil: "load" });
    await page.screenshot({ path: j.out, omitBackground: !!j.transparent, type: "png" });
    await page.close();
  }
} finally { await browser.close(); }
console.log(JSON.stringify({ done: jobs.length }));
