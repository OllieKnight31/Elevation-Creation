// Face plate: the real face (alpha cut-out, public/reels/NN/face.webm) in three modes.
//   split: face under the graphics panel (top 840), z = zoom (1.0 normal, ~1.13 to 1.16 punch-in)
//   full : face fills the frame (top 400, 1.75x) for resets every 6 to 15 s; `punchAt` springs a further 1.12x on a word
//   out  : face dropped out, the panel owns the frame (payoffs)
//   screen: face dropped out, the animation fills the whole Instagram safe area (PANELS.screen; fix1211)
import React from "react";
import { AbsoluteFill, OffthreadVideo, interpolate } from "remotion";
import { FPS, LAYOUT, PANELS, FACE, asset, popT } from "./core";

export type FaceSeg = { t0: number; t1: number; mode: "split" | "out" | "full" | "screen"; z?: number; punchAt?: number; punchTo?: number; push?: number };
export const faceSegAt = (segs: FaceSeg[], t: number): FaceSeg =>
  segs.find((s) => t >= s.t0 && t < s.t1) ?? segs[segs.length - 1] ?? { t0: 0, t1: 1e9, mode: "split", z: 1 };

/** the panel box [x, y, w, h] for the face mode at t (null on a full face frame) */
export const panelAt = (segs: FaceSeg[], t: number) => { const m = faceSegAt(segs, t).mode; return { mode: m, box: PANELS[m] ?? null }; };

/** alternate split zooms on every jump cut of the reel (cut boundaries in output seconds) so each cut reads as a punch in/out */
export const autoFace = (cuts: number[], t0: number, t1: number, zIn = 1.13): FaceSeg[] => {
  const b = [t0, ...cuts.filter((c) => c > t0 + 0.05 && c < t1 - 0.05), t1];
  const all = [0, ...cuts];
  return b.slice(0, -1).map((a, i) => {
    const idx = all.filter((c) => c <= a + 1e-6).length;      // index of the reel segment this piece belongs to
    return { t0: a, t1: b[i + 1], mode: "split" as const, z: idx % 2 === 0 ? 1.0 : zIn };
  });
};

/**
 * t = output seconds; t0 = section start (the webm is the whole reel, so it is trimmed to t0).
 * src defaults to reels/NN/face.webm.
 */
export const FacePlate: React.FC<{ t: number; t0: number; segs: FaceSeg[]; src: string }> = ({ t, t0, segs, src }) => {
  const s = faceSegAt(segs, t);
  let z = (s.z ?? 1) * (1 + (s.push ?? 0.007) * (t - s.t0));     // tiny push inside every shot
  let top: number = LAYOUT.faceTopSplit; let base = 1;
  if (s.mode === "full") { top = LAYOUT.faceTopFull; base = LAYOUT.faceScaleFull; }
  if (s.punchAt !== undefined) z *= interpolate(popT(t, s.punchAt, 320, 18), [0, 1], [1, s.punchTo ?? 1.12]);
  if (FACE.phone) {   // 1080x1920 plate, head top on FACE.headRow; scale about the head top centre so the head top stays put
    const g = s.mode === "full" ? FACE.full : FACE.split;
    return (
      <AbsoluteFill style={{ opacity: s.mode === "out" || s.mode === "screen" ? 0 : 1 }}>
        <div style={{ position: "absolute", left: 0, top: g.headTop - FACE.headRow, width: 1080, height: 1920, transform: `scale(${g.scale * z})`, transformOrigin: `540px ${FACE.headRow}px` }}>
          <OffthreadVideo src={asset(src)} transparent muted trimBefore={Math.round(t0 * FPS)} style={{ width: 1080, height: 1920 }} />
        </div>
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill style={{ opacity: s.mode === "out" || s.mode === "screen" ? 0 : 1 }}>
      <div style={{ position: "absolute", left: 0, top, width: 1080, height: 1080, transform: `scale(${base * z})`, transformOrigin: "540px 400px" }}>
        <OffthreadVideo src={asset(src)} transparent muted trimBefore={Math.round(t0 * FPS)} style={{ width: 1080, height: 1080 }} />
      </div>
    </AbsoluteFill>
  );
};
