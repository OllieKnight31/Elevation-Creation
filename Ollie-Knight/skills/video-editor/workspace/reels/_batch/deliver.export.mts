/**
 * deliver.export.mts: editable timelines for one styled reel, written straight to a folder of our choosing.
 * Called by deliver.py; run with the editor app's tsx:
 *   <app>/node_modules/.bin/tsx deliver.export.mts <edl.json> <projectDir> <outBase> [--camera] [--offset <sec>]
 * Writes <outBase>.xml (Premiere, FCP7 xmeml), <outBase>.fcpxml (Resolve / Final Cut, FCPXML 1.10) and <outBase>.srt.
 * Uses the editor's own builders (render/src/export/nle.ts and srt.ts) but never writes into the project folder,
 * so the project data in the editor app stays untouched. Prints one JSON line with what it wrote.
 *
 * Picture: by default every A-roll segment points at the styled plate (sources/style/reel-NN-s.mp4, the picture with
 * the look, splits and demos baked in, same timing as the camera) when that file still exists; --camera keeps the raw
 * camera instead. Animated captions and graphics are HTML overlays and are not on the timeline; the SRT carries the words.
 * --offset shifts the SRT later by that many seconds (deliver.py passes 0.1 when the cover frames are on the reel).
 */
import { existsSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { execFileSync } from "node:child_process";

const argv = process.argv.slice(2);
const flag = (k: string) => argv.includes(k);
const opt = (k: string) => { const i = argv.indexOf(k); return i >= 0 ? argv[i + 1] : undefined; };
const pos = argv.filter((a, i) => !a.startsWith("--") && !(i > 0 && argv[i - 1] === "--offset"));
const [edlPath, projectDir, outBase] = pos;
if (!edlPath || !projectDir || !outBase) {
  console.error("usage: deliver.export.mts <edl.json> <projectDir> <outBase> [--camera] [--offset <sec>]");
  process.exit(2);
}
const APP = resolve(projectDir, "../../..");
const { buildFcp7Xml, buildFcpxml } = await import(join(APP, "render/src/export/nle.ts"));
const { buildSrt, srtTime } = await import(join(APP, "render/src/export/srt.ts"));

const edl = JSON.parse(readFileSync(edlPath, "utf8"));
const edlForSrt = JSON.parse(JSON.stringify(edl)); // captions map words through the camera source, so keep it unswapped
const notes: string[] = [];

// picture source: swap to the styled plate when it is there and the multicam says it is in sync (offset 0)
let picture = "camera";
if (!flag("--camera")) {
  const mc = edl.ext?.multicam;
  const plate = edl.sources.find((s: any) => mc?.roles?.[s.id]?.role === "screen" || /sources\/style\//.test(s.path));
  if (!plate) notes.push("no styled plate source in the EDL, camera footage used");
  else if (!existsSync(join(projectDir, plate.path))) notes.push(`styled plate ${plate.path} is gone (render_styled.sh deletes it after a good render unless --keep), camera footage used`);
  else if ((mc?.offsets?.[plate.id] ?? 0) !== 0) notes.push(`styled plate is offset ${mc.offsets[plate.id]} s, camera footage used`);
  else {
    // the plate has no sound: dialogue stays on the camera file (same timing), via the exporter's separate dialogue track
    const cam = edl.sources.find((s: any) => s.id === (mc?.mainId ?? edl.sources[0].id)) ?? edl.sources[0];
    if (!edl.audio.enhancedAudioPath) edl.audio.enhancedAudioPath = cam.path;
    for (const seg of edl.aroll) { seg.sourceId = plate.id; delete seg.crop; }
    picture = "styled plate";
  }
}
// media the timeline points at that is missing on disk
const missing: string[] = [];
const used = new Set<string>([...edl.aroll.map((s: any) => edl.sources.find((x: any) => x.id === s.sourceId)?.path), ...edl.music.map((m: any) => m.path), ...edl.sfx.map((s: any) => s.path), ...edl.broll.map((b: any) => b.asset.path)]);
for (const p of used) if (p && !existsSync(p.startsWith("/") ? p : join(projectDir, p))) missing.push(p);

mkdirSync(dirname(outBase), { recursive: true });
const name = outBase.split("/").pop();
// durations of music, sfx and b-roll, the same way the editor's exporter probes them
const probe: Record<string, any> = {};
for (const p of new Set<string>([...edl.broll.map((b: any) => b.asset.path), ...edl.music.map((m: any) => m.path), ...edl.sfx.map((s: any) => s.path)])) {
  try {
    const j = JSON.parse(execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration:stream=codec_type,width,height", "-of", "json", p.startsWith("/") ? p : join(projectDir, p)], { encoding: "utf8" }));
    const v = (j.streams ?? []).find((s: any) => s.codec_type === "video");
    probe[p] = { durationSec: Number(j.format?.duration ?? 0), width: v?.width, height: v?.height, hasAudio: (j.streams ?? []).some((s: any) => s.codec_type === "audio") };
  } catch { /* missing file: reported in missing[] */ }
}
const input = { edl, projectDir, name, probe };
writeFileSync(outBase + ".xml", buildFcp7Xml(input));
writeFileSync(outBase + ".fcpxml", buildFcpxml(input));
let srt: string = buildSrt(edlForSrt, "phrase");
// shift by the cover offset and keep every cue inside the reel (the exporter pads the last cue to 0.3 s)
const offset = Number(opt("--offset") ?? 0);
const total = edlForSrt.aroll.reduce((t: number, g: any) => t + (g.out - g.in), 0) + offset;
const toSec = (t: string) => { const [h, m, r] = t.split(":"); const [s, ms] = r.split(","); return (+h * 60 + +m) * 60 + +s + +ms / 1000; };
srt = srt.replace(/(\d\d:\d\d:\d\d,\d{3}) --> (\d\d:\d\d:\d\d,\d{3})/g, (_m, a, b) => {
  const s0 = toSec(a) + offset;
  return `${srtTime(s0)} --> ${srtTime(Math.max(s0 + 0.05, Math.min(total, toSec(b) + offset)))}`;
});
writeFileSync(outBase + ".srt", srt);
console.log(JSON.stringify({ ok: true, xml: outBase + ".xml", fcpxml: outBase + ".fcpxml", srt: outBase + ".srt", picture, srtOffset: offset, cues: srt.trim().split(/\n\n+/).length, missing, notes }));
