// node shot.mjs <page.html> <out.png> [width height]: screenshot a page in headless Google Chrome once fonts and images are in.
// Prints the boxes of every [data-safe] element as JSON on the last line: position, text, font (document.fonts.check) and
// famLoaded (the element's first font family has a face that actually loaded, so a silent fallback to a system font is caught).
// Paths: the editor app is found next to the repo (../../../ai-video-editor/app from here) or at VEDIT_APP; Chrome at CHROME_PATH.
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
const HERE = dirname(fileURLToPath(import.meta.url));
const APP = process.env.VEDIT_APP || join(HERE, "../../../ai-video-editor/app");
const puppeteer = createRequire(join(APP, "package.json"))("puppeteer-core");
const CHROME = process.env.CHROME_PATH || ["/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", "/usr/bin/google-chrome", "/usr/bin/chromium"].find((p) => existsSync(p));
const [page_, out, w = "1080", h = "1920"] = process.argv.slice(2);
const b = await puppeteer.launch({ executablePath: CHROME, headless: "new", timeout: 240000, args: ["--allow-file-access-from-files"] });
const p = await b.newPage();
await p.setViewport({ width: +w, height: +h, deviceScaleFactor: 1 });
await p.goto("file://" + page_, { waitUntil: "networkidle0", timeout: 120000 });
await p.evaluate(() => document.fonts.ready);
await p.evaluate(() => window.__fit && window.__fit());
const boxes = await p.evaluate(() => [...document.querySelectorAll("[data-safe]")].map((e) => {
  const r = e.getBoundingClientRect(), cs = getComputedStyle(e);
  const fam = cs.fontFamily.split(",")[0].replace(/["']/g, "").trim();
  const famLoaded = [...document.fonts].some((f) => f.family.replace(/["']/g, "") === fam && f.status === "loaded");
  return { id: e.id, text: e.textContent.trim(), x0: r.left, y0: r.top, x1: r.right, y1: r.bottom, font: document.fonts.check(cs.font || `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`), fam, famLoaded };
}));
await p.screenshot({ path: out });
await b.close();
console.log(JSON.stringify(boxes));
