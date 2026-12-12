// node tools/render.mjs jobs.json
// jobs.json: {"scale":0.5,"concurrency":2,"crf":23,"jobs":[{"spec":"/abs/spec.json","out":"/abs/out.mp4","poster":"/abs/out.jpg","posterAt":2.1}]}
// Bundles once (public dir symlinked, nothing copied), renders each job, prints seconds per job.
import { bundle } from "@remotion/bundler";
import { renderMedia, renderStill, selectComposition } from "@remotion/renderer";
import fs from "node:fs";
import path from "node:path";

const V = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const cfg = JSON.parse(fs.readFileSync(process.argv[2], "utf8"));
const t0 = Date.now();
const serveUrl = await bundle({
  entryPoint: path.join(V, "src/index.ts"), publicDir: path.join(V, "public"), symlinkPublicDir: true,
  outDir: path.join(V, ".scratch", `bundle_${process.pid}`), enableCaching: true,
});
process.on("exit", () => { try { fs.rmSync(path.join(V, ".scratch", `bundle_${process.pid}`), { recursive: true, force: true }); } catch {} });
console.log(`bundle ${((Date.now() - t0) / 1000).toFixed(1)} s`);
for (const j of cfg.jobs) {
  const spec = JSON.parse(fs.readFileSync(j.spec, "utf8"));
  if (j.look ?? cfg.look) spec.look = j.look ?? cfg.look;
  const rd = path.join(V, "public/reels", spec.reel);
  const meta = JSON.parse(fs.readFileSync(path.join(rd, "meta.json"), "utf8"));
  if (meta.phone && spec.layout == null) spec.layout = "phone";   // phone 9:16 plate (tools/prep_phone.py) -> phone layout (kit/core.ts applyLayout)
  const words = JSON.parse(fs.readFileSync(path.join(rd, "words.json"), "utf8"));
  let acc = 0; const cuts = meta.segments.slice(0, -1).map(([a, b]) => Math.round((acc += b - a) * 1000) / 1000);
  if (spec.t1 > meta.duration + 0.01) spec.t1 = meta.duration;
  if (j.pad) spec.t1 = Math.min(spec.t1 + j.pad, meta.duration);
  if (j.override) Object.assign(spec, j.override);
  if (j.skipIfExists && fs.existsSync(j.out)) { console.log(`SKIP ${j.out}`); continue; }
  const inputProps = { spec, words, cuts };
  const s = Date.now();
  const comp = await selectComposition({ serveUrl, id: "Section", inputProps });
  await renderMedia({
    serveUrl, composition: comp, codec: "h264", outputLocation: j.out, inputProps, scale: cfg.scale ?? 0.5,
    concurrency: cfg.concurrency ?? 2, crf: cfg.crf ?? 23, audioBitrate: cfg.audioBitrate ?? "128k", x264Preset: cfg.preset ?? "fast", chromiumOptions: { gl: "angle" },
    imageFormat: cfg.imageFormat ?? "jpeg", ...((cfg.imageFormat ?? "jpeg") === "jpeg" ? { jpegQuality: cfg.jpegQuality ?? 85 } : {}),
  });
  const r = (Date.now() - s) / 1000;
  if (j.poster) {
    const frame = Math.min(comp.durationInFrames - 1, Math.max(0, Math.round(((j.posterAt ?? spec.posterAt ?? (spec.t0 + spec.t1) / 2) - spec.t0) * 30)));
    await renderStill({ serveUrl, composition: comp, frame, output: j.poster, inputProps, scale: cfg.scale ?? 0.5, imageFormat: "jpeg", jpegQuality: cfg.posterQuality ?? 80, chromiumOptions: { gl: "angle" } });
  }
  const secs = (spec.t1 - spec.t0);
  console.log(`RENDERED ${j.out} ${secs.toFixed(2)} s clip in ${r.toFixed(1)} s (${(r / secs * 5).toFixed(1)} s per 5 s)`);
}
console.log(`total ${((Date.now() - t0) / 1000).toFixed(1)} s`);
