/**
 * Render or lint ONE anim/*.html fragment through the editor app's own HyperFrames adapter
 * (render/src/hyperframes/index.ts: wrapHtmlOverlay + lintHtmlOverlay + renderHtmlOverlay), read-only use of the app.
 *
 * Run from the app dir so tsx and the hyperframes CLI resolve:
 *   cd <ROOT>/ai-video-editor/app
 *   node_modules/.bin/tsx <kit>/_lib/hf_render.mts lint   <fragment.html> <durationSec>
 *   node_modules/.bin/tsx <kit>/_lib/hf_render.mts render <fragment.html> <durationSec> <out.webm>
 *   node_modules/.bin/tsx <kit>/_lib/hf_render.mts wrap   <fragment.html> <durationSec> <out.html>   (preview page)
 * Output is the same VP9 alpha webm prepareHtmlOverlays() writes to cache/hf_<id>_<hash>.webm.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// <ROOT>/reel-specs/editor-kit/_lib/ -> <ROOT>/ai-video-editor/app (override: VEDIT_APP)
const APP = process.env.VEDIT_APP || resolve(dirname(fileURLToPath(import.meta.url)), "../../../ai-video-editor/app");
const hf = await import(resolve(APP, "render/src/hyperframes/index.ts"));

const [cmd, file, durS, out] = process.argv.slice(2);
if (!cmd || !file || !durS) {
  console.error("usage: hf_render.mts lint|render|wrap <fragment.html> <durationSec> [out]");
  process.exit(2);
}
const html = readFileSync(file, "utf8");
const dur = Number(durS);

if (cmd === "lint") {
  const r = await hf.lintHtmlOverlay(html, dur, 1080, 1920);
  console.log(JSON.stringify({ file, errorCount: r.errorCount, warningCount: r.warningCount, findings: r.findings }, null, 1));
  process.exit(r.errorCount === 0 ? 0 : 1);
} else if (cmd === "render") {
  const t0 = Date.now();
  const p = await hf.renderHtmlOverlay({ html, durationSec: dur, width: 1080, height: 1920, fps: 30, outPath: resolve(out) });
  console.log(JSON.stringify({ file, out: p, seconds: (Date.now() - t0) / 1000 }));
} else if (cmd === "wrap") {
  writeFileSync(resolve(out), hf.wrapHtmlOverlay(html, dur, 1080, 1920));
  console.log(out);
} else {
  console.error("unknown command " + cmd);
  process.exit(2);
}
