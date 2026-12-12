// node tools/clawd_bounds.mjs cfg.json   (2026-12-11, clawdled1211; driven by tools/clawd_bounds.py)
// cfg: {"out": "/abs/boxes.jsonl", "jobs": [{"spec": "/abs/spec.json", "sid": "s01_mcps"}]}
// Runs every frame of each section spec with spec.bounds = true (no face, no audio, no screenshots: imageFormat none) and
// records the CLAWDBOX lines the BoundsProbe in src/Section.tsx logs: the unclipped screen box of every data-clawd element.
import { bundle } from "@remotion/bundler";
import { renderFrames, selectComposition } from "@remotion/renderer";
import fs from "node:fs";
import path from "node:path";

const V = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const cfg = JSON.parse(fs.readFileSync(process.argv[2], "utf8"));
const outB = path.join(V, ".scratch", `bundle_cb_${process.pid}`);
const serveUrl = await bundle({ entryPoint: path.join(V, "src/index.ts"), publicDir: path.join(V, "public"), symlinkPublicDir: true, outDir: outB, enableCaching: true });
process.on("exit", () => { try { fs.rmSync(outB, { recursive: true, force: true }); } catch {} });
const out = fs.createWriteStream(cfg.out);
for (const j of cfg.jobs) {
  const spec = JSON.parse(fs.readFileSync(j.spec, "utf8"));
  spec.bounds = true; spec.bed = false;
  const rd = path.join(V, "public/reels", spec.reel);
  const meta = JSON.parse(fs.readFileSync(path.join(rd, "meta.json"), "utf8"));
  if (meta.phone && spec.layout == null) spec.layout = "phone";   // phone 9:16 plate (tools/prep_phone.py) -> phone layout (kit/core.ts applyLayout)
  const words = JSON.parse(fs.readFileSync(path.join(rd, "words.json"), "utf8"));
  let acc = 0; const cuts = meta.segments.slice(0, -1).map(([a, b]) => Math.round((acc += b - a) * 1000) / 1000);
  const inputProps = { spec, words, cuts };
  const comp = await selectComposition({ serveUrl, id: "Section", inputProps });
  let n = 0;
  await renderFrames({
    serveUrl, composition: comp, inputProps, imageFormat: "none", outputDir: null, concurrency: cfg.concurrency ?? 1,
    onStart: () => {}, onFrameUpdate: () => {}, chromiumOptions: { gl: "angle" },
    onBrowserLog: (log) => {
      const s = log.text ?? "";
      if (s.startsWith("CLAWDBOX ")) { out.write(JSON.stringify({ sid: j.sid, ...JSON.parse(s.slice(9)) }) + "\n"); n++; }
    },
  });
  console.log(`BOUNDS ${j.sid}: ${n} frames logged of ${comp.durationInFrames}`);
}
out.end();
