// Reel 94 explainer helpers (shared by custom/94/x_*.tsx). A .ts file, so the custom loader (*.tsx) never lists it.
// Flat idea explainers only: kit tokens, plain shapes, real logos or real photo crops. No app windows, no code.
import React from "react";
import { Img } from "remotion";
import { asset, lin as klin, popT, HEAVY, INK, EMBER, RUST, TEAL_D, DIM } from "../../kit";

/** clamped ramp that tolerates b <= a (then a step at a) */
export const lin = (t: number, a: number, b: number, v0: number, v1: number) => (b <= a ? (t >= a ? v1 : v0) : klin(t, a, b, v0, v1));
export { React, Img, asset, popT, HEAVY, INK, EMBER, RUST, TEAL_D, DIM };

/** whole beat: slow push from `at`, quick fade on `out` (props.out), origin mid panel */
export const Wrap: React.FC<{ t: number; at: number; out?: number; push?: number; ox?: number; oy?: number; kicks?: number[]; children: React.ReactNode }> = ({ t, at, out = 1e9, push = 0.025, ox = 540, oy = 535, kicks = [], children }) => {
  const kick = kicks.reduce((a, k) => a + (t >= k ? 0.07 * (1 - popT(t, k, 380, 12)) : 0), 0);   // camera punch on spoken words
  return React.createElement("div", { style: { position: "absolute", inset: 0, opacity: 1 - lin(t, out - 0.12, out, 0, 1),
    transform: `scale(${1 + push * Math.max(0, t - at) + kick})`, transformOrigin: `${ox}px ${oy}px` } }, children);
};

/** heavy caps text centred on (x, y) */
export const Txt = (text: string, x: number, y: number, size: number, o = 1, color = INK, s = 1, extra: React.CSSProperties = {}) =>
  React.createElement("div", { style: { position: "absolute", left: x - 500, width: 1000, top: y - size * 0.62, textAlign: "center", ...HEAVY,
    fontSize: size, lineHeight: 1.1, color, opacity: o, transform: `scale(${s})`, whiteSpace: "nowrap", ...extra } }, text);

/** pill / block with text, centred on (x, y) */
export const Pill = (text: string, x: number, y: number, size: number, s: number, bg = RUST, color = INK, rot = 0, border?: string) =>
  React.createElement("div", { style: { position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${s})`,
    background: bg, color, ...HEAVY, fontSize: size, lineHeight: 1, padding: `${size * 0.28}px ${size * 0.42}px`, borderRadius: size * 0.3,
    whiteSpace: "nowrap", border, boxShadow: bg === "transparent" ? undefined : "0 10px 24px rgba(0,0,0,0.35)" } }, text);

/** real logo on a white rounded tile, centred on (x, y) */
export const LogoTile = (src: string, x: number, y: number, d: number, s: number, rot = 0, bg = "#fff") =>
  React.createElement("div", { style: { position: "absolute", left: x - d / 2, top: y - d / 2, width: d, height: d, borderRadius: d * 0.24, background: bg,
    transform: `rotate(${rot}deg) scale(${s})`, boxShadow: "0 14px 30px rgba(0,0,0,0.4)", display: "flex", alignItems: "center", justifyContent: "center" } },
    React.createElement(Img, { src: asset(src), style: { width: d * 0.64, height: d * 0.64, objectFit: "contain" } }));

/** real photo crop in a rounded frame, centred on (x, y). crop = [cx, cy, z] in image px (z = frame px per image px) */
export const Photo = (src: string, iw: number, ih: number, x: number, y: number, w: number, h: number, crop: number[], s: number, radius = 18, extra: React.CSSProperties = {}) =>
  React.createElement("div", { style: { position: "absolute", left: x - w / 2, top: y - h / 2, width: w, height: h, borderRadius: radius, overflow: "hidden",
    background: "#000", transform: `scale(${s})`, boxShadow: "0 18px 40px rgba(0,0,0,0.45)", ...extra } },
    React.createElement(Img, { src: asset(src), style: { position: "absolute", left: w / 2 - crop[0] * crop[2], top: h / 2 - crop[1] * crop[2], width: iw * crop[2], height: ih * crop[2] } }));

/** ember ring that bursts outward from (x, y) at `at` */
export const Burst = (t: number, at: number, x: number, y: number, r0: number, key?: string) => {
  const r = lin(t, at, at + 0.32, 0, 1);
  if (r <= 0 || r >= 1) return null;
  return React.createElement("circle", { key, cx: x, cy: y, r: r0 + r * 70, fill: "none", stroke: EMBER, strokeWidth: 10 * (1 - r) + 2, strokeOpacity: 1 - r });
};

export const Svg: React.FC<{ children: React.ReactNode }> = ({ children }) =>
  React.createElement("svg", { width: 1080, height: 1920, style: { position: "absolute", inset: 0, overflow: "visible" } }, children);

/** ember tick or cross badge, centred on (x, y) */
export const Badge = (t: number, at: number, x: number, y: number, d: number, cross = false) => {
  if (t < at) return null;
  const s = popT(t, at, 320, 12);
  const k = lin(t, at + 0.03, at + 0.2, 0, 1);
  const path = cross ? `M ${-d * 0.2} ${-d * 0.2} L ${d * 0.2} ${d * 0.2} M ${d * 0.2} ${-d * 0.2} L ${-d * 0.2} ${d * 0.2}` : `M ${-d * 0.22} 0 L ${-d * 0.06} ${d * 0.17} L ${d * 0.24} ${-d * 0.17}`;
  return React.createElement("svg", { key: `b${x}${y}`, width: d, height: d, viewBox: `${-d / 2} ${-d / 2} ${d} ${d}`, style: { position: "absolute", left: x - d / 2, top: y - d / 2, transform: `scale(${s})`, overflow: "visible" } },
    React.createElement("circle", { r: d / 2 - 3, fill: cross ? TEAL_D : RUST, stroke: INK, strokeWidth: 5 }),
    React.createElement("path", { d: path, fill: "none", stroke: cross ? EMBER : INK, strokeWidth: d * 0.12, strokeLinecap: "round", strokeLinejoin: "round", pathLength: 1, strokeDasharray: 1, strokeDashoffset: 1 - k }));
};

/** real crops from stock-home.jpg (1448x1086): things the new home no longer has. [cx, cy, w, h] in image px */
export const BLOAT: number[][] = [
  [414, 667, 104, 62],   // tv app tile
  [675, 667, 118, 64],   // Google Play Store tile
  [805, 667, 112, 64],   // Z5 tile
  [1184, 667, 112, 64],  // aha tile
  [574, 776, 188, 40],   // 'Top-selling movies' chip
  [1039, 776, 188, 40],  // 'Trending on Google' chip
];
/** one BLOAT crop as a little real card centred on (x, y), width w */
export const Bloat = (i: number, x: number, y: number, w: number, s: number, rot = 0, extra: React.CSSProperties = {}) => {
  const b = BLOAT[i % BLOAT.length]; const z = w / b[2]; const h = b[3] * z;
  return Photo("reels/94/assets/stock-home.jpg", 1448, 1086, x, y, w, h, [b[0], b[1], z], s, 10, { transform: `rotate(${rot}deg) scale(${s})`, ...extra });
};
