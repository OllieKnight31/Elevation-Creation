// Reel 95: a camera over a REAL capture (still image or a real recorded frame sequence from caps/95, copied to
// public/reels/95/assets). The camera eases between keyframes [t, cx, cy, z] (source px centre, z = screen px per
// source px) with a slow push on top, and pen marks are drawn in SOURCE pixels so they stay glued to the page as the
// camera moves. Kit tokens only.
import React from "react";
import { Img, interpolate } from "remotion";
import { CustomProps } from "../../src/Section";
import { Card, asset, lin, popT, draw, circlePath, linePath, arrowPath, PEN, EMBER, col } from "../../kit";
import { evolvePath } from "@remotion/paths";

const ease = (p: number) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);

export const camAt = (cam: number[][], t: number): [number, number, number] => {
  if (t <= cam[0][0]) return [cam[0][1], cam[0][2], cam[0][3]];
  for (let i = 1; i < cam.length; i++) {
    const a = cam[i - 1], b = cam[i];
    if (t < b[0]) {
      const dur = b[4] ?? Math.min(0.45, b[0] - a[0]);        // move takes `dur` s ending at b[0]
      const p = ease(lin(t, b[0] - dur, b[0], 0, 1));
      return [a[1] + (b[1] - a[1]) * p, a[2] + (b[2] - a[2]) * p, a[3] + (b[3] - a[3]) * p];
    }
  }
  const l = cam[cam.length - 1];
  return [l[1], l[2], l[3]];
};

const Mark: React.FC<{ m: any; t: number; z: number; sw: number; sh: number }> = ({ m, t, z, sw, sh }) => {
  if (t < m.at) return null;
  const sw0 = (m.w0 ?? 9) / z;
  if (m.type === "sweep") {
    const p = lin(t, m.at, m.at + (m.dur ?? 0.18), 0, 1);
    return <div style={{ position: "absolute", left: m.x, top: m.y, width: m.w * p, height: m.h, background: m.color ?? "rgba(217,83,30,0.34)", borderRadius: 6 / z, mixBlendMode: m.dark ? "screen" : "multiply" }} />;
  }
  let d = "";
  if (m.type === "circle") d = circlePath(m.cx, m.cy, m.rx, m.ry, m.seed ?? 2);
  if (m.type === "underline") d = linePath(m.x0, m.y0, m.x1, m.y1 ?? m.y0, (m.bend ?? 4) / z);
  if (m.type === "strike") d = linePath(m.x0, m.y0, m.x1, m.y1 ?? m.y0, (m.bend ?? -4) / z);
  if (m.type === "arrow") d = arrowPath(m.x0, m.y0, m.x1, m.y1, m.bend ?? -40, (m.head ?? 30) / z);
  const p = draw(t, m.at, m.dur ?? (m.type === "strike" ? 0.18 : 0.28));
  if (p <= 0 || !d) return null;
  const ev = evolvePath(Math.min(1, p), d);
  return (
    <svg width={sw} height={sh} viewBox={`0 0 ${sw} ${sh}`} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <path d={d} fill="none" stroke={col(m.color, m.type === "strike" ? EMBER : PEN)} strokeWidth={sw0} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={ev.strokeDasharray} strokeDashoffset={ev.strokeDashoffset} />
    </svg>
  );
};

const Cam: React.FC<CustomProps> = ({ t, props: p }) => {
  const at = p.at ?? 0;
  let src = p.src as string;
  if (p.seq) {
    const q = p.seq; const start = q.start ?? 0; const end = q.end ?? q.n - 1;
    const idx = Math.max(start, Math.min(end, start + Math.floor((t - (q.at ?? at)) * 30 * (q.speed ?? 1))));
    src = `${q.dir}/f${String(idx + 1).padStart(3, "0")}.jpg`;
  }
  let [cx, cy, z] = camAt(p.cam, t);
  z *= 1 + (p.push ?? 0.025) * Math.max(0, t - at);
  const sharp = p.blurUntil !== undefined ? lin(t, p.blurUntil, p.blurUntil + 0.14, 0, 1) : 1;
  const e = p.pop ? popT(t, at, 300, 16) : 1;
  const tilt = p.tilt ?? 0;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, perspective: 1600, perspectiveOrigin: `${p.x + p.w / 2}px ${p.y + p.h / 2}px` }}>
      <div style={{ position: "absolute", inset: 0, transform: `rotateX(${tilt}deg) rotateZ(${p.rz ?? 0}deg) scale(${interpolate(e, [0, 1], [0.6, 1])})`, transformOrigin: `${p.x + p.w / 2}px ${p.y + p.h / 2}px`, opacity: Math.min(1, e * 2) }}>
        <Card x={p.x} y={p.y} w={p.w} h={p.h} radius={p.radius ?? 20} bg={p.bg ?? "#fff"} style={{ filter: sharp < 1 ? `blur(${(1 - sharp) * 10}px)` : undefined, opacity: 0.55 + 0.45 * sharp }}>
          <div style={{ position: "absolute", left: p.w / 2 - cx * z, top: p.h / 2 - cy * z, width: p.sw, height: p.sh, transform: `scale(${z})`, transformOrigin: "0 0" }}>
            <Img src={asset(src)} style={{ position: "absolute", left: 0, top: 0, width: p.sw, height: p.sh }} />
            {(p.marks ?? []).map((m: any, k: number) => <Mark key={k} m={m} t={t} z={z} sw={p.sw} sh={p.sh} />)}
          </div>
        </Card>
      </div>
    </div>
  );
};
export default Cam;
