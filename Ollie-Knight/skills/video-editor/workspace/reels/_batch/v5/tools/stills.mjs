// node tools/stills.mjs jobs.json   (2026-12-11, clawdled1211)
// jobs.json: {"scale":0.5,"look":"teal","jobs":[{"spec":"/abs/spec.json","times":[4.3, 5.1],"out":"/abs/dir","tag":"s02"}]}
// Renders single frames of a section spec (output seconds; each time snaps to the section frame grid) as JPEGs
// <out>/<tag>_<t>.jpg. One bundle for all jobs. Used for quick looks and the shared-code regression check.
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import fs from "node:fs";
import path from "node:path";

const V = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const cfg = JSON.parse(fs.readFileSync(process.argv[2], "utf8"));
const outB = path.join(V, ".scratch", `bundle_st_${process.pid}`);
const serveUrl = await bundle({ entryPoint: path.join(V, "src/index.ts"), publicDir: path.join(V, "public"), symlinkPublicDir: true, outDir: outB, enableCaching: true });
process.on("exit", () => { try { fs.rmSync(outB, { recursive: true, force: true }); } catch {} });
for (const j of cfg.jobs) {
  const spec = JSON.parse(fs.readFileSync(j.spec, "utf8"));
  if (j.t0 !== undefined) spec.t0 = j.t0;
  if (j.t1 !== undefined) spec.t1 = j.t1;
  if (j.look ?? cfg.look) spec.look = j.look ?? cfg.look;
  spec.bed = false;
  const rd = path.join(V, "public/reels", spec.reel);
  const meta = JSON.parse(fs.readFileSync(path.join(rd, "meta.json"), "utf8"));
  if (meta.phone && spec.layout == null) spec.layout = "phone";   // phone 9:16 plate (tools/prep_phone.py) -> phone layout (kit/core.ts applyLayout)
  const words = JSON.parse(fs.readFileSync(path.join(rd, "words.json"), "utf8"));
  let acc = 0; const cuts = meta.segments.slice(0, -1).map(([a, b]) => Math.round((acc += b - a) * 1000) / 1000);
  const inputProps = { spec, words, cuts };
  const comp = await selectComposition({ serveUrl, id: "Section", inputProps });
  fs.mkdirSync(j.out, { recursive: true });
  for (const tt of j.times) {
    const frame = Math.min(comp.durationInFrames - 1, Math.max(0, Math.round((tt - spec.t0) * 30)));
    const o = path.join(j.out, `${j.tag ?? "f"}_${tt.toFixed(2)}.jpg`);
    await renderStill({ serveUrl, composition: comp, frame, output: o, inputProps, scale: cfg.scale ?? 0.5, imageFormat: "jpeg", jpegQuality: 88, chromiumOptions: { gl: "angle" } });
    console.log("STILL", o);
  }
}
