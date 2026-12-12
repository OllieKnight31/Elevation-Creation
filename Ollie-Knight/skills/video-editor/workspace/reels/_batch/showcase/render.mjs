/**
 * showcase/render.mjs: render a full screen showcase scene (an HTML page built on showcase/kit.js) to an mp4, frame exact.
 * usage: node showcase/render.mjs <scene.html> <out.mp4> [--fps 30] [--still t:out.jpg ...]
 * The page builds a paused GSAP timeline through SC (kit.js). Every frame is SC.seek(i / fps) then a screenshot, so the result
 * never depends on how busy the Mac is. 1080 x 1920, H.264 crf 16, no audio. Offline: the page may only load local files.
 */
import { createRequire } from "node:module";
import { spawn } from "node:child_process";
import { pathToFileURL, fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
const HERE = dirname(fileURLToPath(import.meta.url));
const APP = process.env.VEDIT_ROOT ? resolve(process.env.VEDIT_ROOT, "ai-video-editor/app") : resolve(HERE, "../../../ai-video-editor/app");
const require = createRequire(APP + "/package.json");
const puppeteer = require("puppeteer-core");
const args = process.argv.slice(2);
const [html, out] = args;
const fps = +(args[args.indexOf("--fps") + 1] || 30) || 30;
const stills = args.filter((a, i) => args[i - 1] === "--still");
// tempo (2026-11-22): a reel re-cut faster than the speed its showcases were timed at plays them faster by the same ratio.
// Set by a plain number in <show folder>/tempo (e.g. 1.0364 for a 1.1x timing played in a 1.14x reel) or SHOW_TEMPO.
const tf = require("node:path").join(require("node:path").dirname(resolve(html)), "tempo");
const tempo = +(process.env.SHOW_TEMPO || (require("node:fs").existsSync(tf) ? require("node:fs").readFileSync(tf, "utf8").trim() : 1)) || 1;
const browser = await puppeteer.launch({ executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", headless: true,
  args: ["--hide-scrollbars", "--force-color-profile=srgb", "--allow-file-access-from-files", "--font-render-hinting=none"], protocolTimeout: 600000 });
try {
  const page = await browser.newPage();
  page.on("pageerror", (e) => { console.error("page error:", e.message); process.exitCode = 3; });
  page.on("request", (r) => { const u = r.url(); if (/^https?:/.test(u)) { console.error("blocked network request:", u); process.exitCode = 4; } });
  const LOG = (...a) => process.env.SC_DEBUG && console.error(...a);
  await page.setViewport({ width: 1080, height: 1920, deviceScaleFactor: 1 });
  // split screen (SHOW_PANEL="l,t,r,b,seam"): kit.js frames every shot inside the top panel's safe box; the status pill is hidden
  // (it sat at y 1226, under the seam) because the caption already says what is happening
  const panel = process.env.SHOW_PANEL ? process.env.SHOW_PANEL.split(",").map(Number) : null;
  if (panel) await page.evaluateOnNewDocument((p) => { window.SC_PANEL = p; }, panel);
  LOG("goto"); await page.goto(pathToFileURL(resolve(html)).href, { waitUntil: "load" });
  if (panel) await page.addStyleTag({ content: "#hud{display:none!important}" });
  await page.evaluate(async () => { await document.fonts.ready; if (window.SC && SC.ready) await SC.ready(); });
  if (panel) await page.evaluate(() => {
    // zoomed out to fit the panel, a page can be smaller than the panel: each full size screen's own background runs on past its edges
    // (a wide box shadow in its colour, or the first colour of its gradient), so the panel never shows an empty band
    for (const e of document.querySelectorAll("body *")) {
      if (e.id === "hud" || e.closest("#hud") || e.offsetWidth < 1000 || e.offsetHeight < 900) continue;
      const cs = getComputedStyle(e);
      let c = cs.backgroundColor;
      if (!c || /rgba\(.*,\s*0\)$/.test(c) || c === "transparent") c = (cs.backgroundImage.match(/(#[0-9a-f]{3,8}|rgba?\([^)]*\))/i) || [])[1];
      if (c && !/rgba\(.*,\s*0\)$/.test(c)) e.style.boxShadow = (cs.boxShadow && cs.boxShadow !== "none" ? cs.boxShadow + ", " : "") + `0 0 0 3000px ${c}`;
    }
  });
  if (panel) await page.evaluate(() => {
    // a scene whose first screen fades in over its first frames showed the page's dark body behind it: a dark flash at the scene change.
    // The body takes the colour of the screen that is up at 0.4 s, so the fade in is invisible.
    SC.seek(0.4);
    let c = null;
    for (const e of document.querySelectorAll("body *")) {
      if (e.closest("#hud") || e.offsetWidth < 1000 || e.offsetHeight < 900) continue;
      let o = 1; for (let n = e; n && n !== document.body; n = n.parentElement) { const cs = getComputedStyle(n); if (cs.display === "none" || cs.visibility === "hidden") { o = 0; break; } o *= +cs.opacity; }
      if (o < 0.9) continue;
      const cs = getComputedStyle(e); let k = cs.backgroundColor;
      if (!k || /rgba\(.*,\s*0\)$/.test(k)) k = (cs.backgroundImage.match(/(#[0-9a-f]{3,8}|rgba?\([^)]*\))/i) || [])[1];
      if (k && !/rgba\(.*,\s*0\)$/.test(k)) c = k;
    }
    if (c) { document.documentElement.style.background = c; document.body.style.background = c; }
    SC.seek(0);
  });
  if (panel) { const pf = await page.evaluate(() => SC.panelize && SC.panelize()); if (process.env.SC_PANEL_LOG) console.error(JSON.stringify(pf)); }
  LOG("ready"); const dur = await page.evaluate(() => SC.duration());
  if (!(dur > 0)) throw new Error("the page has no SC timeline");
  LOG("dur", dur); const cdp = await page.target().createCDPSession();
  const shot = async (t) => { await page.evaluate((t) => { SC.seek(t); }, t); const r = await cdp.send("Page.captureScreenshot", { format: "jpeg", quality: 94 }); return Buffer.from(r.data, "base64"); };
  LOG("cdp"); for (const s of stills) { const [t, f] = s.split(":"); require("node:fs").writeFileSync(f, await shot(+t)); }
  if (out && out !== "-") {
    const n = Math.round(dur / tempo * fps);
    const ff = spawn("ffmpeg", ["-v", "error", "-y", "-f", "image2pipe", "-framerate", String(fps), "-c:v", "mjpeg", "-i", "-", "-frames:v", String(n), "-c:v", "libx264", "-preset", "medium", "-crf", "16", "-pix_fmt", "yuv420p", "-r", String(fps), "-an", out], { stdio: ["pipe", "inherit", "inherit"] });
    for (let i = 0; i < n; i++) { const b = await shot(i / fps * tempo); if (!ff.stdin.write(b)) await new Promise((r) => ff.stdin.once("drain", r)); }
    ff.stdin.end();
    const code = await new Promise((r) => ff.on("close", r));
    if (code) throw new Error("ffmpeg failed " + code);
    const cues = (await page.evaluate(() => (SC.cues ? SC.cues() : []))).map((c) => ({ ...c, t: +(c.t / tempo).toFixed(3) }));
    require("node:fs").writeFileSync(out.replace(/\.mp4$/, ".sfx.json"), JSON.stringify({ seconds: +(n / fps).toFixed(3), cues }, null, 1));
    console.log(JSON.stringify({ out, frames: n, seconds: +(n / fps).toFixed(3), sounds: cues.length }));
  }
} finally { await browser.close(); }
