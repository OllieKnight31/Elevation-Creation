// Reel 94 "living room" world (wall and floor colours match custom/94/u94_room.tsx) for s5 to s8 (2026-12-11, clawd1211, g94_ agent). Shared pieces for the g94_ beats:
// the room (dark teal wall, 80 px wood floor at the panel bottom), the BIG TV (bezel #16181D 14 px, screen x 160 to 920,
// y 300 to 728 in split frame px, small stand), generic app tiles (invented names and colours, no real brands), a star.
// Everything is drawn in frame px. Exports only; nothing runs at module load.
import React from "react";
import { CustomProps } from "../../src/Section";
import { HEAVY, INK } from "../../kit";

export const PX = { x: 48, y: 240, w: 984, h: 590 };            // the split panel
export const WALL = "#0E4652", WALL_D = "#0B3843", FLOOR_Y = 750, FEET = 806;
export const SCR = { x: 160, y: 300, w: 760, h: 428 };          // TV screen
export const BEZ = 14, BEZEL = "#16181D";
/** scene geometry: "split" (panel y 240..830) or "full" (face out, the whole box x 35..1045, y 220..1470; nothing important at
 *  x > 945 below y 1160). U = Clawd pixel size, k = prop scale relative to split. */
export type Geo = { full: boolean; PX: { x: number; y: number; w: number; h: number }; SCR: { x: number; y: number; w: number; h: number }; FLOOR_Y: number; FEET: number; U: number; k: number; sk: number };
export const GEO_SPLIT: Geo = { full: false, PX, SCR, FLOOR_Y, FEET, U: 8, k: 1, sk: 1 };
export const GEO_FULL: Geo = { full: true, PX: { x: 35, y: 220, w: 1010, h: 1250 }, SCR: { x: 70, y: 290, w: 940, h: 529 }, FLOOR_Y: 1262, FEET: 1328, U: 14, k: 1.75, sk: 940 / 760 };
export const geo = (p: any): Geo => (p && p.full ? { ...GEO_FULL, ...(p.geo ?? {}) } : GEO_SPLIT);
export const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const ease = (p: number) => 1 - Math.pow(1 - clamp(p), 3);
export const ioe = (p: number) => { p = clamp(p); return p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2; };
export const rnd = (i: number, k = 1) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };

/** dark teal wall + wood floor strip, clipped to the panel card */
export const Room: React.FC<{ children?: React.ReactNode; wall?: string; g?: Geo }> = ({ children, wall = WALL, g = GEO_SPLIT }) => { const { PX, FLOOR_Y } = g; return (
  <div style={{ position: "absolute", left: PX.x, top: PX.y, width: PX.w, height: PX.h, borderRadius: 22, overflow: "hidden", background: wall, boxShadow: "0 10px 30px rgba(0,0,0,0.25)" }}>
    {/* faint wallpaper stripes */}
    <svg width={PX.w} height={PX.h} style={{ position: "absolute", left: 0, top: 0 }}>
      {[...Array(13)].map((_, i) => <rect key={i} x={i * 80 + 20} y={0} width={36} height={FLOOR_Y - PX.y} fill={WALL_D} opacity={0.35} />)}
      <rect x={0} y={FLOOR_Y - PX.y - 10} width={PX.w} height={10} fill="#5A341E" />
      <rect x={0} y={FLOOR_Y - PX.y} width={PX.w} height={PX.h - (FLOOR_Y - PX.y)} fill="#7A4A2C" />
      {[...Array(Math.ceil((PX.y + PX.h - FLOOR_Y) / 26))].map((_, r) => <rect key={"r" + r} x={0} y={FLOOR_Y - PX.y + 24 + r * 26} width={PX.w} height={3} fill="#6A3E24" />)}
      {[...Array(Math.ceil((PX.y + PX.h - FLOOR_Y) / 26) * 3)].map((_, i) => <rect key={"j" + i} x={(i * 131 + (i % 2) * 60) % PX.w} y={FLOOR_Y - PX.y + Math.floor(i / 3) * 26} width={3} height={24} fill="#6A3E24" />)}
      <rect x={0} y={FLOOR_Y - PX.y} width={PX.w} height={3} fill="#5A341E" />
    </svg>
    <div style={{ position: "absolute", left: -PX.x, top: -PX.y, width: 1080, height: 1920 }}>{children}</div>
  </div>
); };

/** the big TV: bezel, screen (children drawn in frame px, clipped to the screen), stand */
export const TV: React.FC<{ children?: React.ReactNode; screen?: string; glow?: number; g?: Geo }> = ({ children, screen = "#05090B", glow = 0, g = GEO_SPLIT }) => { const SCR = g.SCR; return (
  <>
    <div style={{ position: "absolute", left: SCR.x + SCR.w / 2 - 120, top: SCR.y + SCR.h + BEZ - 2, width: 240, height: 12, background: BEZEL, borderRadius: 3 }} />
    <div style={{ position: "absolute", left: SCR.x + SCR.w / 2 - 22, top: SCR.y + SCR.h + BEZ - 4, width: 44, height: 10, background: "#22252C" }} />
    <div style={{ position: "absolute", left: SCR.x - BEZ, top: SCR.y - BEZ, width: SCR.w + 2 * BEZ, height: SCR.h + 2 * BEZ, background: BEZEL, borderRadius: 10,
      boxShadow: `0 14px 30px rgba(0,0,0,0.45)${glow > 0 ? `, 0 0 ${60 * glow}px rgba(244,124,74,${0.35 * glow})` : ""}` }} />
    <div style={{ position: "absolute", left: SCR.x, top: SCR.y, width: SCR.w, height: SCR.h, background: screen, overflow: "hidden", borderRadius: 3 }}>
      <div style={{ position: "absolute", left: -SCR.x, top: -SCR.y, width: 1080, height: 1920 }}>{children}</div>
    </div>
  </>
); };

/** invented generic apps (no real brands): name, tile colour, glyph kind */
export const APPS: { name: string; c: string; g: string }[] = [
  { name: "StreamBox", c: "#E2574C", g: "play" }, { name: "Tunes", c: "#3F7E8B", g: "note" }, { name: "Kids", c: "#E8B04A", g: "star" },
  { name: "Sports", c: "#3DB36B", g: "ball" }, { name: "Photos", c: "#7A5CC7", g: "sun" }, { name: "Settings", c: "#5B6670", g: "gear" },
];
/** the bloat (s7 balloons): invented preinstalled junk, no real brands */
export const BLOAT = ["AdHub", "ShopNow", "PromoTV", "Trends", "GameZone", "NewsFeed"];

export const Glyph: React.FC<{ g: string; s: number; color?: string }> = ({ g, s, color = INK }) => (
  <svg width={s} height={s} viewBox="0 0 20 20" style={{ display: "block" }}>
    {g === "play" && <path d="M7 4 L16 10 L7 16 Z" fill={color} />}
    {g === "note" && <><rect x={11} y={3} width={2.4} height={11} fill={color} /><circle cx={9} cy={14.5} r={3.2} fill={color} /><path d="M11 3 L17 5 L17 8 L11 6Z" fill={color} /></>}
    {g === "star" && <path d={starPath(10, 10.5, 8)} fill={color} />}
    {g === "ball" && <><circle cx={10} cy={10} r={7} fill="none" stroke={color} strokeWidth={2.2} /><path d="M3 10 H17 M10 3 C6 7 6 13 10 17 M10 3 C14 7 14 13 10 17" fill="none" stroke={color} strokeWidth={1.6} /></>}
    {g === "sun" && <><circle cx={10} cy={10} r={4} fill={color} />{[...Array(8)].map((_, i) => { const a = i * Math.PI / 4; return <rect key={i} x={9} y={1.5} width={2} height={3.5} fill={color} transform={`rotate(${a * 180 / Math.PI} 10 10)`} />; })}</>}
    {g === "gear" && <><circle cx={10} cy={10} r={5} fill="none" stroke={color} strokeWidth={3} />{[...Array(6)].map((_, i) => <rect key={i} x={8.6} y={1.5} width={2.8} height={4} fill={color} transform={`rotate(${i * 60} 10 10)`} />)}</>}
  </svg>
);

export const starPath = (cx: number, cy: number, r: number) => {
  let d = "";
  for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, rr = i % 2 ? r * 0.45 : r; d += `${i ? "L" : "M"} ${(cx + rr * Math.cos(a)).toFixed(2)} ${(cy + rr * Math.sin(a)).toFixed(2)} `; }
  return d + "Z";
};

/** big label in the kit's heavy face */
export const Big: React.FC<{ x: number; y: number; size: number; color?: string; children: React.ReactNode; style?: React.CSSProperties }> = ({ x, y, size, color = INK, children, style }) => (
  <div style={{ position: "absolute", left: x, top: y, ...HEAVY, fontSize: size, color, lineHeight: 1, whiteSpace: "nowrap", ...style }}>{children}</div>
);

// not a beat on its own: renders the empty room (handy for a quick look)
const RoomBeat: React.FC<CustomProps> = () => <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}><Room><TV /></Room></div>;
export default RoomBeat;

// ---- shared for the g94_ variation beats (v2 to v5) ----
import { ClawdSprite as _CS, Dust as _Dust, placeClawd as _place, Seg as _Seg } from "../_shared/clawd";
/** one Clawd on a track in frame px, with dust; `over` patches the pose (props in his claw etc.) */
export const Hero: React.FC<{ t: number; track: _Seg[]; u: number; id: string; over?: (pose: any, pl: any) => void; uniform?: string; held?: string; children?: (pl: any) => React.ReactNode }> = ({ t, track, u, id, over, uniform, held, children }) => {
  const idf = (q: any): [number, number] => [q[0], q[1]];
  const pl = _place(track, t, idf);
  const pose: any = { ...pl.pose };
  if (over) over(pose, pl);
  return <>{<_Dust track={track} t={t} toBox={idf} u={u} />}{pl.visible && <_CS x={pl.x} y={pl.y} gy={pl.gy} air={pl.air} u={u} pose={pose} id={id} uniform={uniform} held={held} />}{pl.visible && children ? children({ ...pl, pose }) : null}</>;
};
/** a pixel confetti burst from (x, y) at `at`, n pieces, spread r px */
export const Confetti: React.FC<{ t: number; at: number; x: number; y: number; n?: number; r?: number; dur?: number; star?: boolean; s?: number }> = ({ t, at, x, y, n = 18, r = 260, dur = 0.7, star = false, s = 1 }) => {
  const c = (t - at) / dur; if (c < 0 || c >= 1) return null;
  const cols = ["#F47C4A", "#F5F7F6", "#E8B04A", "#B5451B", "#3DB36B"];
  return <>{[...Array(n)].map((_, i) => { const a = -Math.PI * (0.05 + 0.9 * rnd(i, 11)), d = r * (0.4 + 0.6 * rnd(i, 12)) * ease(c);
    const px = x + Math.cos(a) * d, py = y + Math.sin(a) * d + 260 * c * c, sz = (star ? 26 : 16) * s;
    return star ? <svg key={i} width={sz * 2} height={sz * 2} style={{ position: "absolute", left: px - sz, top: py - sz, opacity: 1 - c * c, transform: `rotate(${i * 50 + c * 300}deg)` }}><path d={starPath(sz, sz, sz)} fill={cols[i % 5]} /></svg>
      : <div key={i} style={{ position: "absolute", left: px, top: py, width: sz, height: sz * 0.6, background: cols[i % 5], opacity: 1 - c * c, transform: `rotate(${i * 50 + c * 500}deg)` }} />; })}</>;
};
