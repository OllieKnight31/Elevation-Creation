// node tools/icon_probe.mjs cfg.json   (2026-12-11, fix1211; driven by tools/icon_align_check.py)
// cfg: {"mode": "probe" | "stills", "out": "/abs/dir", "scale": 1, "concurrency": 1,
//       "jobs": [{"spec": "/abs/spec.json", "sid": "s01_mcps", "frames": [12, 40]}]}
// probe : runs EVERY frame with spec.iconprobe (no screenshots) and writes <out>/tiles_<sid>.jsonl from the ICONTILE logs
//         (src/Section.tsx IconProbe: every data-icontile plate's screen box, set, opacity and glyph box).
// stills: for each listed frame renders two PNGs at `scale`: <sid>_f<frame>.png (normal) and <sid>_f<frame>_noicon.png
//         (spec.hideIcons: every data-icon glyph hidden), and logs that frame's tiles to <out>/still_tiles.jsonl.
import { bundle } from "@remotion/bundler";
import { renderFrames, renderStill, selectComposition } from "@remotion/renderer";
import fs from "node:fs";
import path from "node:path";

const V = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const cfg = JSON.parse(fs.readFileSync(process.argv[2], "utf8"));
const outB = path.join(V, ".scratch", `bundle_ip_${process.pid}`);
const serveUrl = await bundle({ entryPoint: path.join(V, "src/index.ts"), publicDir: path.join(V, "public"), symlinkPublicDir: true, outDir: outB, enableCaching: true });
process.on("exit", () => { try { fs.rmSync(outB, { recursive: true, force: true }); } catch {} });
fs.mkdirSync(cfg.out, { recursive: true });
const stillLog = cfg.mode === "stills" ? fs.createWriteStream(path.join(cfg.out, "still_tiles.jsonl"), { flags: "a" }) : null;
for (const j of cfg.jobs) {
  const spec = JSON.parse(fs.readFileSync(j.spec, "utf8"));
  spec.bed = false; spec.iconprobe = true;
  const rd = path.join(V, "public/reels", spec.reel);
  const meta = JSON.parse(fs.readFileSync(path.join(rd, "meta.json"), "utf8"));
  if (meta.phone && spec.layout == null) spec.layout = "phone";   // phone 9:16 plate (tools/prep_phone.py) -> phone layout (kit/core.ts applyLayout)
  const words = JSON.parse(fs.readFileSync(path.join(rd, "words.json"), "utf8"));
  let acc = 0; const cuts = meta.segments.slice(0, -1).map(([a, b]) => Math.round((acc += b - a) * 1000) / 1000);
  if (cfg.mode === "probe") {
    spec.bounds = true;                                   // no face, voice or sfx: layout only
    const inputProps = { spec, words, cuts };
    const comp = await selectComposition({ serveUrl, id: "Section", inputProps });
    const w = fs.createWriteStream(path.join(cfg.out, `tiles_${j.sid}.jsonl`));
    let n = 0;
    await renderFrames({ serveUrl, composition: comp, inputProps, imageFormat: "none", outputDir: null, concurrency: cfg.concurrency ?? 1,
      onStart: () => {}, onFrameUpdate: () => {}, chromiumOptions: { gl: "angle" },
      onBrowserLog: (log) => { const s = log.text ?? ""; if (s.startsWith("ICONTILE ")) { w.write(s.slice(9) + "\n"); n++; } } });
    w.end();
    console.log(`ICONPROBE ${j.sid}: ${n} frames of ${comp.durationInFrames}`);
  } else {
    for (const hide of [false, true]) {
      const sp = { ...spec, hideIcons: hide };
      const inputProps = { spec: sp, words, cuts };
      const comp = await selectComposition({ serveUrl, id: "Section", inputProps });
      for (const f of j.frames) {
        const o = path.join(cfg.out, `${j.sid}_f${String(f).padStart(4, "0")}${hide ? "_noicon" : ""}.png`);
        await renderStill({ serveUrl, composition: comp, frame: f, output: o, inputProps, scale: cfg.scale ?? 1, imageFormat: "png", chromiumOptions: { gl: "angle" },
          onBrowserLog: (log) => { const s = log.text ?? ""; if (!hide && s.startsWith("ICONTILE ")) stillLog.write(JSON.stringify({ sid: j.sid, ...JSON.parse(s.slice(9)), f }) + "\n"); } });
      }
    }
    console.log(`ICONSTILLS ${j.sid}: ${j.frames.length} frames`);
  }
}
if (stillLog) stillLog.end();
