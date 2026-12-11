// w94_vx (2026-12-11, reel 94 s3_found + s4_sponsored variations v2..v5, w94_ agent): shared pieces for the variation beats.
//   geo(full)   split vs "screen" (CLAWD.md screen mode, box x 35..1045 / y 220..1470) framings of the living room
//   Ad          the post's real sponsored ad ("Sponsored", "Samajh Se investing Simple"), laid out at 760 x 428
//   Wear        costume pieces on Clawd's own 1 unit grid: explorer hat, builder hard hat + vest, hound ears + nose,
//               landlord bowler + keys; drawn with the sprite's transform so they ride his squash, lean and breath
//   Poof        8 square puffs
// Nothing here is a default beat.
import React from "react";
import { BODY, INK, EMBER, RUST, TEAL_D } from "../../kit";
import { Placed } from "../_shared/clawd";
import { TV_FULL, FULL } from "./w94_room";

export const isFull = (p: any, panel: any) => (p.full ?? panel?.mode === "screen") as boolean;
/** framings. GY = Clawd's feet line, ft = the floor top. screen: action in y 220..1340, captions over the floor */
export const geo = (full: boolean) => full
  ? { full, box: FULL, S: { x: 95, y: 250, w: 890, h: 501 }, ft: 1322, GY: 1340, U: 13, xMax: 945 - 13 * 13, xMin: 35 + 13 * 13 }
  : { full, box: undefined as any, S: TV_FULL, ft: 750, GY: 812, U: 9, xMax: 1032 - 12 - 12 * 9, xMin: 48 + 12 + 12 * 9 };

export const AW = 760, AH = 428;
export const Ad: React.FC<{ t: number; flash?: number; sec: number }> = ({ t, flash = 0, sec }) => (
  <div style={{ position: "absolute", left: 0, top: 0, width: AW, height: AH, overflow: "hidden", borderRadius: 6,
    background: "linear-gradient(120deg, #0E1A3A 0%, #1B2F6B 48%, #3A2A6E 100%)" }}>
    {[0, 1, 2, 3, 4].map((i) => <div key={i} style={{ position: "absolute", left: 430 + i * 70, top: -40, width: 34, height: 520, background: ["#F08A24", "#E5484D", "#2F6FE4", "#12A150", "#FACC15"][i], opacity: 0.55, transform: `rotate(18deg) translateY(${Math.sin(t * 3 + i) * 10}px)` }} />)}
    <div style={{ position: "absolute", left: 34, top: 30, ...BODY, fontSize: 48, color: "#0E1A3A", background: INK, borderRadius: 10, padding: "0 16px 4px",
      boxShadow: flash > 0 ? `0 0 0 ${8 * flash}px ${EMBER}` : undefined, transform: `scale(${1 + 0.12 * flash})`, transformOrigin: "0 50%" }}>Sponsored</div>
    <div style={{ position: "absolute", left: 34, top: 120, width: 560, ...BODY, fontWeight: 800, fontSize: 64, lineHeight: 1.05, color: INK }}>Samajh Se investing Simple</div>
    <div style={{ position: "absolute", right: 28, bottom: 26, ...BODY, fontSize: 48, color: INK, background: "rgba(0,0,0,0.55)", borderRadius: 10, padding: "0 16px 4px" }}>Ad 0:{String(sec).padStart(2, "0")}</div>
  </div>
);
export const adSec = (t: number, at: number) => Math.max(1, 30 - Math.floor(Math.max(0, t - at) / 0.13));

const RR = (x: number, y: number, w: number, h: number, f: string, k: string, op?: number) => <rect key={k} x={x} y={y} width={w} height={h} fill={f} opacity={op} />;
export type WearKind = "explorer" | "builder" | "hound" | "landlord";
export const Wear: React.FC<{ pl: Placed; u: number; kind: WearKind; id?: string; sniff?: number; ears?: number }> = ({ pl, u, kind, id, sniff = 0, ears = 0 }) => {
  const p = pl.pose, s = p.seat, e: React.ReactNode[] = [];
  if (kind === "explorer") {       // pith helmet + a strap; khaki
    e.push(RR(9, 2 + s, 12, 1, "#D8C38E", "a"), RR(7, 3 + s, 16, 3, "#C9B27A", "b"), RR(4, 6 + s, 22, 1, "#A88F55", "c"), RR(8, 3 + s, 4, 1, "#E8D9AE", "d"), RR(7, 5 + s, 16, 0.6, RUST, "band"));
  }
  if (kind === "builder") {        // EMBER hard hat, hi-vis vest with INK stripes (the mouth row stays clear)
    e.push(RR(9, 2 + s, 12, 1, EMBER, "a"), RR(7, 3 + s, 16, 3, EMBER, "b"), RR(5, 6 + s, 20, 1, "#C8551F", "c"), RR(14, 2 + s, 2, 4, "#FFA06E", "d"));
    e.push(RR(6, 16.5 + s, 5, 2.5, EMBER, "v0"), RR(19, 16.5 + s, 5, 2.5, EMBER, "v1"), RR(6, 17.5 + s, 5, 0.6, INK, "v2"), RR(19, 17.5 + s, 5, 0.6, INK, "v3"));
  }
  if (kind === "hound") {          // floppy ears (perk up with `ears`), a dark nose that twitches while he sniffs
    const up = Math.max(0, Math.min(1, ears)), dy = -3 * up;
    e.push(RR(3, 7 + s + dy, 4, 7 - 2 * up, "#8A4A2C", "el"), RR(23, 7 + s + dy, 4, 7 - 2 * up, "#8A4A2C", "er"), RR(3.5, 8 + s + dy, 3, 1, "#A35E3A", "el2"), RR(23.5, 8 + s + dy, 3, 1, "#A35E3A", "er2"));
    const tw = Math.sin(sniff * 40) > 0 ? 0.3 : 0;
    e.push(RR(13.5, 13 + s - tw, 3, 2, "#2A1712", "n"), RR(14, 13.2 + s - tw, 1, 0.6, "#6B4A40", "nh"));
  }
  if (kind === "landlord") {       // bowler hat
    e.push(RR(10, 1 + s, 10, 4, "#1D2226", "a"), RR(6, 5 + s, 18, 1.4, "#1D2226", "b"), RR(10, 4 + s, 10, 0.8, RUST, "c"));
  }
  return (
    <svg width={30 * u} height={26 * u} viewBox="0 0 30 26" shapeRendering="crispEdges"
      style={{ position: "absolute", left: pl.x - 15 * u, top: pl.y - 22 * u + p.dy * u, overflow: "visible",
        transform: `scale(${p.sx}, ${p.sy}) skewX(${p.lean}deg)` + (p.rot ? ` rotate(${p.rot}deg)` : ""), transformOrigin: `${15 * u}px ${22 * u}px` }}>
      <g data-clawd="body" data-clawd-id={id}>{e}</g>
    </svg>
  );
};

export const Poof: React.FC<{ x: number; y: number; k: number; r?: number }> = ({ x, y, k, r = 80 }) => (k < 0 || k >= 1 ? null : <>
  {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const a = i * Math.PI / 4, rr = 20 + r * (1 - Math.pow(1 - k, 3));
    return <div key={i} style={{ position: "absolute", left: x + Math.cos(a) * rr - 10, top: y + Math.sin(a) * rr - 10, width: 20, height: 20, background: i % 2 ? INK : "#C9BBAF", opacity: 1 - k }} />; })}
</>);

export const Tag: React.FC<{ text: string; x: number; y: number; s: number; size?: number; origin?: string }> = ({ text, x, y, s, size = 50, origin = "0 100%" }) => (s <= 0 ? null :
  <div style={{ position: "absolute", left: x, top: y, transform: `scale(${s})`, transformOrigin: origin, background: RUST, borderRadius: 12, padding: "2px 18px 4px",
    fontFamily: "Archivo", fontWeight: 900, fontSize: size, color: INK, lineHeight: 1.1, boxShadow: "0 8px 18px rgba(0,0,0,0.35)", whiteSpace: "nowrap" }}>{text}</div>);

export const WifiGlyph: React.FC<{ s: number; c: string }> = ({ s, c }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" style={{ display: "block" }}>
    {[9, 6, 3].map((r, i) => <path key={i} d={`M ${12 - r * 1.5} ${19 - r * 1.05} A ${r * 1.8} ${r * 1.8} 0 0 1 ${12 + r * 1.5} ${19 - r * 1.05}`} fill="none" stroke={c} strokeWidth={2.6} strokeLinecap="round" />)}
    <circle cx={12} cy={19.5} r={2} fill={c} />
  </svg>
);
export const WifiBadge: React.FC<{ x: number; y: number; s: number; d?: number }> = ({ x, y, s, d = 104 }) => (s <= 0 ? null :
  <div style={{ position: "absolute", left: x - d / 2, top: y - d / 2, width: d, height: d, borderRadius: d / 2, background: INK, display: "flex", alignItems: "center", justifyContent: "center",
    transform: `scale(${s})`, boxShadow: `0 0 0 6px ${TEAL_D}, 0 10px 22px rgba(0,0,0,0.4)` }}><WifiGlyph s={d * 0.73} c={RUST} /></div>);

export default (() => null) as React.FC<any>;
