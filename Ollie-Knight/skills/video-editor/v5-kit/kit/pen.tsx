// Hand drawn pen strokes: circle, underline, strike, arrow. Drawn on over ~0.25 s on the spoken word.
import React from "react";
import { evolvePath } from "@remotion/paths";
import { PEN, EMBER, rand, draw, col } from "./core";

/** wobbly hand circle that overshoots its start by 13% (like a real pen ring) */
export const circlePath = (cx: number, cy: number, rx: number, ry: number, seed = 1) => {
  const pts: string[] = []; const n = 72; const a0 = -Math.PI * 0.62; const turns = 1.13;
  for (let i = 0; i <= n; i++) {
    const p = i / n; const a = a0 + p * Math.PI * 2 * turns;
    const k = 1 + 0.035 * Math.sin(3 * a + seed) + 0.06 * p + 0.01 * (rand(i, seed) - 0.5);
    pts.push(`${i ? "L" : "M"}${(cx + Math.cos(a) * rx * k).toFixed(1)} ${(cy + Math.sin(a) * ry * k).toFixed(1)}`);
  }
  return pts.join(" ");
};
/** slightly bowed line (underline / strike). bend > 0 sags down, < 0 bows up */
export const linePath = (x0: number, y0: number, x1: number, y1: number, bend = 6) =>
  `M${x0} ${y0} Q${(x0 + x1) / 2} ${(y0 + y1) / 2 + bend} ${x1} ${y1}`;
/** curved arrow from (x0,y0) to (x1,y1) with a two stroke head */
export const arrowPath = (x0: number, y0: number, x1: number, y1: number, bend = -60, head = 34) => {
  const mx = (x0 + x1) / 2, my = (y0 + y1) / 2 + bend;
  const a = Math.atan2(y1 - my, x1 - mx);
  const h1 = `${x1 - head * Math.cos(a - 0.5)} ${y1 - head * Math.sin(a - 0.5)}`;
  const h2 = `${x1 - head * Math.cos(a + 0.5)} ${y1 - head * Math.sin(a + 0.5)}`;
  return `M${x0} ${y0} Q${mx} ${my} ${x1} ${y1} M${h1} L${x1} ${y1} L${h2}`;
};

/** low level: an SVG path drawn on to progress p (0..1). vw/vh = the box the coordinates live in (frame or card). */
export const Pen: React.FC<{ d: string; p: number; color?: string; w?: number; vw?: number; vh?: number }> = ({ d, p, color = PEN, w = 9, vw = 1080, vh = 1920 }) => {
  if (p <= 0) return null;
  const ev = evolvePath(Math.min(1, p), d);
  return (
    <svg width={vw} height={vh} viewBox={`0 0 ${vw} ${vh}`} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", pointerEvents: "none" }}>
      <path d={d} fill="none" stroke={col(color, PEN)} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={ev.strokeDasharray} strokeDashoffset={ev.strokeDashoffset} />
    </svg>
  );
};

type Common = { t: number; at: number; dur?: number; color?: string; w?: number; vw?: number; vh?: number };
/** ring around (cx,cy) radii rx/ry. Pen colour on white pages, EMBER on dark. */
export const PenCircle: React.FC<Common & { cx: number; cy: number; rx: number; ry: number; seed?: number }> = ({ t, at, dur = 0.3, cx, cy, rx, ry, seed = 2, color = PEN, w = 10, vw, vh }) =>
  <Pen d={circlePath(cx, cy, rx, ry, seed)} p={draw(t, at, dur)} color={color} w={w} vw={vw} vh={vh} />;
export const PenUnderline: React.FC<Common & { x0: number; y0: number; x1: number; y1?: number; bend?: number }> = ({ t, at, dur = 0.26, x0, y0, x1, y1, bend = 8, color = PEN, w = 9, vw, vh }) =>
  <Pen d={linePath(x0, y0, x1, y1 ?? y0, bend)} p={draw(t, at, dur)} color={color} w={w} vw={vw} vh={vh} />;
/** strike through: a fast, thick, slightly rising line (0.18 s) */
export const PenStrike: React.FC<Common & { x0: number; y0: number; x1: number; y1?: number; bend?: number }> = ({ t, at, dur = 0.18, x0, y0, x1, y1, bend = -10, color = EMBER, w = 18, vw, vh }) =>
  <Pen d={linePath(x0, y0, x1, y1 ?? y0 - 45, bend)} p={draw(t, at, dur)} color={color} w={w} vw={vw} vh={vh} />;
export const PenArrow: React.FC<Common & { x0: number; y0: number; x1: number; y1: number; bend?: number; head?: number }> = ({ t, at, dur = 0.3, x0, y0, x1, y1, bend = -60, head = 34, color = EMBER, w = 10, vw, vh }) =>
  <Pen d={arrowPath(x0, y0, x1, y1, bend, head)} p={draw(t, at, dur)} color={color} w={w} vw={vw} vh={vh} />;
