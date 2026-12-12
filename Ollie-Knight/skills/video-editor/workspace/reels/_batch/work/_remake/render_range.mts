/**
 * render_range.mts: render only frames [from, to] (inclusive) of a project's EDL with EXACTLY the encoder settings of the editor's
 * final render (render/src/service/render.ts renderEdl: h264, hardware encoder if possible, 14M for 1080 x 1920, jpeg 92, muted:
 * the audio is mixed offline there). Used by rerender_segment.py. Run with the editor's tsx:
 *   $APP/node_modules/.bin/tsx render_range.mts <edl.json> <projectDir> <mediaBase> <from> <to> <out.mp4> [final|draft]
 * Prints one JSON line: {durationInFrames, fps, width, height, from, to, out}. With from = -1 it only prints the composition.
 * Nothing in the editor app is changed; the app's own modules are imported by absolute path.
 */
import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";
import { cpus } from "node:os";

const APP = process.env.VEDIT_APP!;
const require = createRequire(APP + "/package.json");
const { renderMedia, selectComposition } = require("@remotion/renderer");
const svc = await import(pathToFileURL(APP + "/render/src/service/render.ts").href);
const hf = await import(pathToFileURL(APP + "/render/src/hyperframes/index.ts").href);

const [edlPath, projectDir, mediaBase, fromS, toS, out, q] = process.argv.slice(2);
const quality = q === "draft" ? "draft" : "final";
const COMMON = {
  timeoutInMilliseconds: 180_000,
  offthreadVideoThreads: Number(process.env.VEDIT_OFFTHREAD_THREADS) || 4,
  chromiumOptions: { gl: "angle" as const },
  logLevel: "error" as const,
};
const from = Number(fromS), to = Number(toS);
let edl = svc.loadEdl(edlPath);
if (from >= 0) {
  // only the HTML overlays that can be on screen in the range are rendered (each is a HyperFrames webm, cached by content hash in
  // <project>/cache); the others cannot change a frame of the range. Duration comes from the A-roll, so it is unchanged.
  const fps = edl.output.fps, a = from / fps - 0.2, b = (to + 1) / fps + 0.2;
  edl = { ...edl, overlays: edl.overlays.filter((o: any) => o.end > a && o.start < b) };
  // HyperFrames sometimes loses its Chrome frame ("detached Frame"): finished overlays are cached, so a retry only redoes the rest
  for (let i = 1; ; i++) {
    try { edl = await hf.prepareHtmlOverlays(edl, projectDir); break; }
    catch (e) { if (i >= 3) throw e; console.error(`[render_range] overlay render failed (try ${i}), retrying`); }
  }
}
const serveUrl = await svc.getBundle();
const inputProps = { edl, mediaBase, mediaMode: quality === "draft" ? "proxy" : "full" };
const composition = await selectComposition({ serveUrl, id: "Edit", inputProps, ...COMMON });
const info = { durationInFrames: composition.durationInFrames, fps: composition.fps, width: composition.width, height: composition.height };
if (from < 0) {
  console.log(JSON.stringify(info));
  process.exit(0);
}
const draft = quality === "draft";
const conc = Number(process.env.VEDIT_RENDER_CONCURRENCY) || Math.max(2, Math.min(6, cpus().length - 2));
await renderMedia({
  ...COMMON,
  composition,
  serveUrl,
  codec: "h264",
  outputLocation: out,
  muted: true,
  inputProps,
  concurrency: conc,
  frameRange: [from, to],
  hardwareAcceleration: "if-possible",
  scale: draft ? 0.5 : 1,
  videoBitrate: draft ? "3M" : composition.width * composition.height > 2_000_000 ? "14M" : "10M",
  imageFormat: "jpeg",
  jpegQuality: draft ? 75 : 92,
  offthreadVideoCacheSizeInBytes: 1024 ** 3,
  overwrite: true,
});
console.log(JSON.stringify({ ...info, from, to, out }));
process.exit(0);
