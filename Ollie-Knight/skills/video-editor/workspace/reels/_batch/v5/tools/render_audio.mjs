// node tools/render_audio.mjs jobs.json   (audio only, no video frames encoded)
// jobs.json: {"concurrency":2,"jobs":[{"spec":"/abs/merged_spec.json","out":"/abs/out.wav","override":{...},"pad":0.1}]}
import { bundle } from "@remotion/bundler";
import { renderMedia, selectComposition } from "@remotion/renderer";
import fs from "node:fs";
import path from "node:path";

const V = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const cfg = JSON.parse(fs.readFileSync(process.argv[2], "utf8"));
const t0 = Date.now();
const serveUrl = await bundle({
  entryPoint: path.join(V, "src/index.ts"), publicDir: path.join(V, "public"), symlinkPublicDir: true,
  outDir: path.join(V, ".scratch", `bundle_a_${process.pid}`), enableCaching: true,
});
process.on("exit", () => { try { fs.rmSync(path.join(V, ".scratch", `bundle_a_${process.pid}`), { recursive: true, force: true }); } catch {} });
console.log(`bundle ${((Date.now() - t0) / 1000).toFixed(1)} s`);
for (const j of cfg.jobs) {
  if (j.skipIfExists && fs.existsSync(j.out)) { console.log(`SKIP ${j.out}`); continue; }
  const spec = { ...JSON.parse(fs.readFileSync(j.spec, "utf8")), ...(j.override ?? {}) };
  const rd = path.join(V, "public/reels", spec.reel);
  const meta = JSON.parse(fs.readFileSync(path.join(rd, "meta.json"), "utf8"));
  if (meta.phone && spec.layout == null) spec.layout = "phone";   // phone 9:16 plate (tools/prep_phone.py) -> phone layout (kit/core.ts applyLayout)
  const words = JSON.parse(fs.readFileSync(path.join(rd, "words.json"), "utf8"));
  let acc = 0; const cuts = meta.segments.slice(0, -1).map(([a, b]) => Math.round((acc += b - a) * 1000) / 1000);
  spec.t1 = Math.min(spec.t1 + (j.pad ?? 0), meta.duration);
  const inputProps = { spec, words, cuts };
  const s = Date.now();
  const comp = await selectComposition({ serveUrl, id: "Section", inputProps });
  fs.mkdirSync(path.dirname(j.out), { recursive: true });
  await renderMedia({ serveUrl, composition: comp, codec: "wav", outputLocation: j.out, inputProps, concurrency: cfg.concurrency ?? 2, chromiumOptions: { gl: "angle" } });
  console.log(`AUDIO ${j.out} ${(spec.t1 - spec.t0).toFixed(2)} s in ${((Date.now() - s) / 1000).toFixed(1)} s`);
}
console.log(`total ${((Date.now() - t0) / 1000).toFixed(1)} s`);
