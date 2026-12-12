// h94_kit (2026-12-11, clawd1211, h94_ agent): shared helpers for the h94_v2.._v5 variation beats of reel 94 s1_hack,
// s2_views and s2_typed. Same living room world as h94_squeegee.tsx (constants copied from u94_room.tsx), in both layouts:
// the split panel or the whole safe area (face mode "screen": x 35..1045, y 220..1470, action above ~1340, nothing important
// at x > 945 below y 1160). Helper only: the default export renders nothing.
import React from "react";
import { popT, BODY, HEAVY, INK, RUST, EMBER, TEAL, TEAL_D } from "../../kit";
import { ClaudeWinView } from "../_shared/claudewin";

export const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const ease = (p: number) => { p = clamp(p); return p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2; };
export const eOut = (p: number) => 1 - Math.pow(1 - clamp(p), 3);
export const eIn = (p: number) => Math.pow(clamp(p), 3);
export const rnd = (i: number, k = 1) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };
export const WALL = "#0E4652", WALL_D = "#0B3843", TV_INK = "#16181D", BEZEL = 14, FLOOR_C = "#7A4A2C";

export type Box = { x: number; y: number; w: number; h: number };
export type Layout = { FULL: boolean; K: number; PANEL: Box; SCREEN: Box; FLOOR_Y: number; FEET: number; U: number };
/** living room layout for the current panel (split or screen) */
export const roomLayout = (panel?: { mode: string; box: any }, uSplit = 9, uFull = 14): Layout => {
  const FULL = panel?.mode === "screen";
  return FULL
    ? { FULL, K: 880 / 760, PANEL: { x: 35, y: 220, w: 1010, h: 1250 }, SCREEN: { x: 100, y: 330, w: 880, h: 496 }, FLOOR_Y: 1150, FEET: 1278, U: uFull }
    : { FULL, K: 1, PANEL: { x: 48, y: 240, w: 984, h: 590 }, SCREEN: { x: 160, y: 300, w: 760, h: 428 }, FLOOR_Y: 750, FEET: 786, U: uSplit };
};

// invented generic apps (same list and colours as u94_room.tsx: no real brands)
export const APPS = [
  { c: RUST, g: "play" }, { c: "#2F7D6D", g: "note" }, { c: "#3A5BA0", g: "ball" }, { c: "#5B4B8A", g: "lines" }, { c: "#C9902A", g: "star" }, { c: "#8A3B5C", g: "pad" },
  { c: "#4E7A2E", g: "wave" }, { c: "#9C5A2B", g: "bag" }, { c: "#B23A3A", g: "dot" }, { c: "#2B6F8F", g: "sun" }, { c: "#6B6B2A", g: "bolt" }, { c: "#7A4E3A", g: "heart" },
];
export const Glyph: React.FC<{ g: string; s: number }> = ({ g, s }) => {
  const c = "#FFFFFF";
  const b = (() => {
    switch (g) {
      case "play": return <path d="M8 5 L19 12 L8 19 Z" fill={c} />;
      case "note": return <><rect x="13" y="4" width="2.4" height="12" fill={c} /><circle cx="10.5" cy="16.5" r="3.4" fill={c} /><path d="M13 4 L19 6 L19 9 L13 7 Z" fill={c} /></>;
      case "ball": return <><circle cx="12" cy="12" r="7.5" fill="none" stroke={c} strokeWidth="2.4" /><path d="M12 7.5 L15.5 10 L14.2 14 L9.8 14 L8.5 10 Z" fill={c} /></>;
      case "lines": return <><rect x="5" y="6" width="14" height="2.6" rx="1" fill={c} /><rect x="5" y="10.7" width="14" height="2.6" rx="1" fill={c} /><rect x="5" y="15.4" width="9" height="2.6" rx="1" fill={c} /></>;
      case "star": return <path d="M12 3.5 L14.4 9 L20.3 9.4 L15.8 13.2 L17.2 19 L12 15.9 L6.8 19 L8.2 13.2 L3.7 9.4 L9.6 9 Z" fill={c} />;
      case "pad": return <><rect x="3.5" y="8" width="17" height="9" rx="4.5" fill={c} /><rect x="6.5" y="11.6" width="5" height="1.8" fill="#00000055" /><rect x="8.1" y="10" width="1.8" height="5" fill="#00000055" /><circle cx="16.5" cy="12.5" r="1.4" fill="#00000055" /></>;
      case "wave": return <path d="M3 12 Q6 5 9 12 T15 12 T21 12" fill="none" stroke={c} strokeWidth="2.6" strokeLinecap="round" />;
      case "bag": return <><rect x="5" y="9" width="14" height="11" rx="2" fill={c} /><path d="M9 9 Q9 4 12 4 Q15 4 15 9" fill="none" stroke={c} strokeWidth="2.2" /></>;
      case "dot": return <><circle cx="12" cy="12" r="4" fill={c} /><circle cx="12" cy="12" r="8" fill="none" stroke={c} strokeWidth="2" /></>;
      case "sun": return <><circle cx="12" cy="12" r="4.4" fill={c} />{[0, 45, 90, 135, 180, 225, 270, 315].map((a) => <rect key={a} x="11" y="3" width="2" height="3.2" fill={c} transform={`rotate(${a} 12 12)`} />)}</>;
      case "bolt": return <path d="M13.5 3 L6 13.5 L11 13.5 L9.5 21 L18 9.8 L12.8 9.8 Z" fill={c} />;
      case "heart": return <path d="M12 20 L4.5 12.5 A4.2 4.2 0 0 1 12 7 A4.2 4.2 0 0 1 19.5 12.5 Z" fill={c} />;
    }
    return null;
  })();
  return <svg width={s} height={s} viewBox="0 0 24 24" style={{ display: "block" }}>{b}</svg>;
};
// the busy stock home in SCREEN px at scale 1 (u94_room STOCK_BANNER / STOCK_TILES)
export const BAN = { x: 24, y: 20, w: 712, h: 150 };
export const TILE = { w: 104, h: 98 };
export const tileXY = (i: number) => ({ x: 24 + (i % 6) * 121, y: 190 + Math.floor(i / 6) * 115 });
export const STRIP_W = BAN.w / 6;
export const Banner: React.FC<{ glow?: number }> = ({ glow = 0 }) => (
  <div style={{ position: "absolute", left: 0, top: 0, width: BAN.w, height: BAN.h, borderRadius: 14, overflow: "hidden",
    background: `linear-gradient(100deg, ${RUST} 0%, #8A3B5C 55%, #3A5BA0 100%)`, filter: `brightness(${1 + 0.25 * glow})` }}>
    <div style={{ position: "absolute", left: 30, top: 30, width: 260, height: 26, borderRadius: 8, background: "rgba(255,255,255,0.85)" }} />
    <div style={{ position: "absolute", left: 30, top: 70, width: 180, height: 18, borderRadius: 6, background: "rgba(255,255,255,0.55)" }} />
    <div style={{ position: "absolute", left: 30, top: 104, width: 120, height: 30, borderRadius: 15, background: INK }} />
    <div style={{ position: "absolute", right: 40, top: 20, width: 220, height: 110, borderRadius: 10, background: "rgba(0,0,0,0.22)" }} />
  </div>
);
export const Tile: React.FC<{ i: number }> = ({ i }) => (
  <div style={{ width: TILE.w, height: TILE.h, borderRadius: 16, background: APPS[i].c, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 10px rgba(0,0,0,0.3)" }}>
    <Glyph g={APPS[i].g} s={56} />
  </div>
);
export const Strip: React.FC<{ c: number; glow?: number }> = ({ c, glow = 0 }) => (
  <div style={{ width: STRIP_W, height: BAN.h, overflow: "hidden", position: "relative", borderRadius: 6 }}>
    <div style={{ position: "absolute", left: -c * STRIP_W, top: 0 }}><Banner glow={glow} /></div>
  </div>
);
/** frame px centre of tile i / banner strip c in a layout */
export const tileC = (L: Layout, i: number): [number, number] => { const xy = tileXY(i); return [L.SCREEN.x + (xy.x + TILE.w / 2) * L.K, L.SCREEN.y + (xy.y + TILE.h / 2) * L.K]; };
export const stripC = (L: Layout, c: number): [number, number] => [L.SCREEN.x + (BAN.x + (c + 0.5) * STRIP_W) * L.K, L.SCREEN.y + (BAN.y + BAN.h / 2) * L.K];

/** wall + wood floor, clipped to the panel */
export const Room: React.FC<{ L: Layout; children?: React.ReactNode }> = ({ L, children }) => (
  <div style={{ position: "absolute", left: L.PANEL.x, top: L.PANEL.y, width: L.PANEL.w, height: L.PANEL.h, borderRadius: 24, overflow: "hidden", background: WALL }}>
    {Array.from({ length: 9 }, (_, i) => <div key={i} style={{ position: "absolute", left: i * 123 + 60, top: 0, width: 3, height: L.FLOOR_Y - L.PANEL.y, background: WALL_D, opacity: 0.55 }} />)}
    <div style={{ position: "absolute", left: 0, top: L.FLOOR_Y - L.PANEL.y, width: L.PANEL.w, height: L.PANEL.y + L.PANEL.h - L.FLOOR_Y, background: FLOOR_C }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: L.PANEL.w, height: 6, background: "#5A341E" }} />
      {Array.from({ length: Math.ceil((L.PANEL.y + L.PANEL.h - L.FLOOR_Y) / 25) }, (_, r) => (
        <div key={r} style={{ position: "absolute", left: 0, top: 6 + r * 25, width: L.PANEL.w, height: 25, borderBottom: "2px solid #6A3E24" }}>
          {Array.from({ length: 7 }, (_, k) => <div key={k} style={{ position: "absolute", left: k * 160 + (r % 2) * 80, top: 0, width: 2, height: 25, background: "#6A3E24" }} />)}
        </div>
      ))}
    </div>
    {children}
  </div>
);

/** the TV (stand, or stand + media console in screen mode), with the screen body drawn by `screen` in SCREEN px at scale 1
 *  (so the same 760 x 428 home screen content fills the bigger screen). glow 0..1, punch scale. */
export const TV: React.FC<{ L: Layout; glow?: number; punch?: number; bg?: string; screen?: React.ReactNode; over?: React.ReactNode; back?: boolean }> = ({ L, glow = 0, punch = 1, bg, screen, over, back }) => {
  const S = L.SCREEN;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: `scale(${punch})`, transformOrigin: `540px ${S.y + S.h + BEZEL}px` }}>
      {!L.FULL && <>
        <div style={{ position: "absolute", left: 512, top: S.y + S.h + BEZEL - 2, width: 56, height: 22, background: "#22252B" }} />
        <div style={{ position: "absolute", left: 420, top: S.y + S.h + BEZEL + 18, width: 240, height: 10, borderRadius: 5, background: "#22252B" }} />
      </>}
      {L.FULL && <>
        <div style={{ position: "absolute", left: 505, top: S.y + S.h + BEZEL - 2, width: 70, height: 62, background: "#22252B" }} />
        <div style={{ position: "absolute", left: 390, top: 892, width: 300, height: 14, borderRadius: 6, background: "#22252B" }} />
        <div style={{ position: "absolute", left: 120, top: 906, width: 840, height: 236, borderRadius: 12, background: "#5A341E", boxShadow: "0 14px 30px rgba(0,0,0,0.35), inset 0 10px 0 #6E4527" }}>
          {[0, 1, 2].map((k) => <div key={k} style={{ position: "absolute", left: 24 + k * 272, top: 34, width: 248, height: 176, borderRadius: 8, background: "#4A2B18", boxShadow: "inset 0 0 0 4px #3B2213" }}>
            <div style={{ position: "absolute", left: k === 1 ? 104 : k === 0 ? 210 : 18, top: 78, width: 20, height: 20, borderRadius: 10, background: "#C9902A" }} /></div>)}
        </div>
      </>}
      <div style={{ position: "absolute", left: S.x - BEZEL, top: S.y - BEZEL, width: S.w + 2 * BEZEL, height: S.h + 2 * BEZEL, borderRadius: 14, background: TV_INK,
        boxShadow: `0 18px 40px rgba(0,0,0,0.45)${glow > 0 ? `, 0 0 ${40 * glow}px rgba(244,124,74,${0.35 * glow})` : ""}` }} />
      {!back && <div style={{ position: "absolute", left: 534, top: S.y + S.h + 4, width: 12, height: 4, borderRadius: 2, background: EMBER, opacity: 0.85 }} />}
      <div style={{ position: "absolute", left: S.x, top: S.y, width: S.w, height: S.h, overflow: "hidden", borderRadius: 4,
        background: bg ?? `radial-gradient(120% 110% at 30% 20%, #1E5361 0%, ${TEAL} 38%, ${TEAL_D} 100%)` }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: S.w / L.K, height: S.h / L.K, transform: `scale(${L.K})`, transformOrigin: "0 0" }}>{screen}</div>
        {over}
      </div>
    </div>
  );
};

/** the clutter (stock home) at scale 1: hide(kind, i) removes pieces already gone; wob(i) degrees; banner glow */
export const Clutter: React.FC<{ hide?: (kind: "tile" | "strip", i: number) => boolean; wob?: (i: number) => number; jit?: (i: number) => number; glow?: number; clip?: string }> = ({ hide, wob, jit, glow = 0, clip }) => (
  <div style={{ position: "absolute", left: 0, top: 0, width: 760, height: 428 }}>
    <div style={{ position: "absolute", left: 0, top: 0, width: 760, height: 428, background: "#0F1418", clipPath: clip }} />
    {[0, 1, 2, 3, 4, 5].map((c) => !(hide && hide("strip", c)) && (
      <div key={"s" + c} style={{ position: "absolute", left: BAN.x + c * STRIP_W + (jit ? jit(c) : 0), top: BAN.y }}><Strip c={c} glow={glow} /></div>
    ))}
    {APPS.map((_, i) => {
      if (hide && hide("tile", i)) return null;
      const xy = tileXY(i);
      return <div key={i} style={{ position: "absolute", left: xy.x + (jit ? jit(i + 10) : 0), top: xy.y, transform: `rotate(${wob ? wob(i) : 0}deg)` }}><Tile i={i} /></div>;
    })}
  </div>
);

export const Sparkle: React.FC<{ x: number; y: number; s: number; color?: string }> = ({ x, y, s, color = INK }) => s <= 0.01 ? null : (
  <svg width={60} height={60} viewBox="-30 -30 60 60" style={{ position: "absolute", left: x - 30, top: y - 30, transform: `scale(${s})` }}>
    <path d="M0 -26 L5 -5 L26 0 L5 5 L0 26 L-5 5 L-26 0 L-5 -5 Z" fill={color} />
  </svg>
);
/** glints popping on a clean screen from `at` */
export const Glints: React.FC<{ L: Layout; t: number; at: number }> = ({ L, t, at }) => (
  <>{[[0.18, 0.19, 0], [0.70, 0.14, 0.08], [0.41, 0.75, 0.14], [0.87, 0.61, 0.2]].map(([fx, fy, d], k) => {
    const a = at + d, s = t >= a ? popT(t, a, 300, 12) * (1 - clamp((t - a - 0.35) / 0.2)) : 0;
    return <Sparkle key={k} x={L.SCREEN.x + fx * L.SCREEN.w} y={L.SCREEN.y + fy * L.SCREEN.h} s={s * (L.FULL ? 1.3 : 1)} />;
  })}</>
);

/** an illegible handwritten code: pixel squiggles on a 4 px grid, revealed left to right by p (never a real model number) */
export const Scribble: React.FC<{ w: number; h: number; p: number; color: string; seed?: number }> = ({ w, h, p, color, seed = 0 }) => {
  const G = 4, cols = Math.floor(w / G), rows = Math.floor(h / G), mid = rows / 2;
  const cells: React.ReactNode[] = [];
  for (let i = 0; i < cols * clamp(p); i++) {
    if ((i % 13) === 12) continue;
    const j = i + seed * 7;
    const a = Math.sin(j * 0.55) * 0.55 + Math.sin(j * 1.7 + 1) * 0.3 + Math.sin(j * 0.23) * 0.15;
    const y = Math.round(mid + a * (rows / 2 - 1.5));
    cells.push(<rect key={i} x={i * G} y={y * G} width={G} height={G * 2} fill={color} />);
    if (j % 5 === 2) cells.push(<rect key={"l" + i} x={i * G} y={(y - 3) * G} width={G} height={G * 3} fill={color} />);
  }
  return <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} shapeRendering="crispEdges" style={{ display: "block", overflow: "visible" }}>{cells}</svg>;
};

/** a falling piece: from centre a to landing centre b between k and land, arcing; returns {x, y, rot} */
export const fall = (t: number, k: number, land: number, a: [number, number], b: [number, number], rot: number, pop = 70) => {
  const s = clamp((t - k) / (land - k));
  const x = a[0] + (b[0] - a[0]) * s;
  const y = a[1] + (b[1] - a[1]) * s * s - pop * Math.sin(Math.PI * s) * (1 - s);
  const dt = t - land, bounce = dt > 0 && dt < 0.25 ? -10 * Math.sin(Math.PI * dt / 0.25) * (1 - dt / 0.25) : 0;
  return { x, y: y + bounce, rot: rot * s, s };
};

/** claw position (frame px) for the right (side 1) or left (-1) arm of a placed Clawd */
export const claw = (x: number, y: number, u: number, arm: string, dy = 0, side = 1): [number, number] => {
  const ay = arm === "up" || arm === "high" ? -15 : arm === "fwd" ? -9.5 : arm === "down" ? -4 : -7.5;
  return [x + side * 10.5 * u, y + (ay + dy) * u];
};

// ---------------------------------------------------------------- the s2_typed chat (shared by the v2..v5 typed beats)
export type ChatG = { box: Box; Z: number; W: number; H: number; compTop: number; FEET: number; BUB: Box; RIGHT: number; fy: (wy: number) => number; SCW: number };
/** ClaudeWin geometry in a box (split [50, 240, 980, 590] or any): composer at H - 144 (window units), one user bubble
 *  "My parents' TV:" over a scribble, right aligned. FEET = the composer's top edge in frame px (Clawd stands on it). */
export const chatGeo = (box: Box, Z: number): ChatG => {
  const W = box.w / Z, H = box.h / Z, compTop = H - 144, SCW = 240, BWC = SCW + 48;
  const fy = (wy: number) => box.y + wy * Z;
  const bh = 36 + 37.5 * 2;
  return { box, Z, W, H, compTop, FEET: fy(compTop), SCW, fy,
    BUB: { x: box.x + (W - 28 - BWC) * Z, y: fy(compTop - 18 - bh), w: BWC * Z, h: bh * Z }, RIGHT: box.x + (W - 28) * Z };
};
/** the designed Claude Code window with the only message landing at landAt, and the model number ringed at modelAt */
export const ChatWin: React.FC<{ t: number; G: ChatG; at: number; landAt: number; modelAt?: number; msgHead?: string; rise?: boolean; composer?: any }> = ({ t, G, at, landAt, modelAt, msgHead = "My parents' TV:", rise = true, composer }) => {
  const msgText = <>{msgHead}<br /><span style={{ display: "inline-block", verticalAlign: "middle" }}><Scribble w={G.SCW} h={34} p={1} color={INK} /></span></>;
  const win = { x: G.box.x, y: G.box.y, w: G.box.w, h: G.box.h, zoom: G.Z, at, rise, title: "Claude Code", compTop: G.compTop, compRight: G.W - 28, composer,
    msgs: [{ id: "u", kind: "user", at: landAt, text: msgText, lines: 2, w: 420, scroll: 0.1 }] };
  const ringP = modelAt === undefined ? 0 : clamp((t - modelAt) / (5 / 30));
  const ring = { cx: G.RIGHT - (24 + G.SCW / 2) * G.Z, cy: G.BUB.y + (21 + 56.25) * G.Z, rx: (G.SCW / 2 + 16) * G.Z, ry: 21 * G.Z };
  return (
    <>
      <ClaudeWinView t={t} p={win} />
      {modelAt !== undefined && t >= modelAt && (
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          <ellipse cx={ring.cx} cy={ring.cy} rx={ring.rx} ry={ring.ry} fill="none" stroke={EMBER} strokeWidth={6} strokeLinecap="round" pathLength={1}
            strokeDasharray={1} strokeDashoffset={1 - 0.96 * ringP} transform={`rotate(-3 ${ring.cx} ${ring.cy})`} />
        </svg>
      )}
    </>
  );
};
/** a cream note / sticker card: "TV model no." over the scribble (s = scale of the 336 x 240 card) */
export const NoteCard: React.FC<{ w: number; h: number; scrib: number; label?: string; kind?: "note" | "sticker"; s?: number }> = ({ w, h, scrib, label = "TV model no.", kind = "note", s = 1 }) => (
  <div style={{ position: "absolute", inset: 0, borderRadius: 6 * s, background: kind === "note" ? "#FBE3C4" : "#F4F1EA", boxShadow: "0 12px 22px rgba(0,0,0,0.28)", overflow: "hidden",
    border: kind === "sticker" ? `${3 * s}px solid #D6D0C4` : undefined, boxSizing: "border-box" }}>
    {kind === "note" && <div style={{ position: "absolute", left: 0, top: 0, width: "100%", height: 34 * s, background: "#F6CFA0" }} />}
    <div style={{ position: "absolute", left: 22 * s, top: (kind === "note" ? 44 : 22) * s, width: w - 30 * s }}>
      <div style={{ ...BODY, fontSize: 38 * s, color: TEAL, lineHeight: 1.1, transform: "rotate(-2deg)", transformOrigin: "0 50%", whiteSpace: "nowrap" }}>{label}</div>
      <div style={{ marginTop: 22 * s }}><Scribble w={Math.min(280 * s, w - 40 * s)} h={70 * s} p={scrib} color={RUST} /></div>
      {kind === "sticker" && <div style={{ marginTop: 14 * s, display: "flex", gap: 3 * s }}>{Array.from({ length: 22 }, (_, i) => <div key={i} style={{ width: (i % 3 ? 4 : 8) * s, height: 34 * s, background: INK }} />)}</div>}
    </div>
  </div>
);
/** six puffs bursting from (x, y) over 0.3 s from at */
export const Poof: React.FC<{ t: number; at: number; x: number; y: number; s?: number; color?: string }> = ({ t, at, x, y, s = 1, color = INK }) => (
  t < at || t >= at + 0.3 ? null : <>{[0, 1, 2, 3, 4, 5].map((k) => {
    const c = (t - at) / 0.3, a = (k / 6) * Math.PI * 2;
    return <div key={k} style={{ position: "absolute", left: x + Math.cos(a) * (60 + 70 * c) * s - 14 * s, top: y + Math.sin(a) * (40 + 50 * c) * s - 14 * s, width: 28 * s, height: 28 * s, borderRadius: 14 * s, background: color, opacity: 0.7 * (1 - c) }} />;
  })}</>
);
/** dust flicked off both claws (frame px of his feet, unit u) while dusting */
export const DustOff: React.FC<{ t: number; at: number; x: number; feet: number; u: number }> = ({ t, at, x, feet, u }) => (
  <>{[0, 1, 2, 3, 4, 5].map((k) => {
    const c = ((t - at) * 3 + k / 6) % 1, side = k % 2 ? 1 : -1;
    return <div key={k} style={{ position: "absolute", left: x + side * (10 + 4.5 * c) * u - 7, top: feet - 9.5 * u - 30 * c - 7, width: 14 * u / 8, height: 14 * u / 8, background: "#C9B8A6", opacity: 0.85 * (1 - c) }} />;
  })}</>
);
/** pose overrides for dusting his hands (call while dusting) */
export const dustPose = (pose: any, t: number, at: number) => { const k = Math.floor((t - at) * 14) % 2; pose.armL = pose.armR = "fwd"; pose.armLy = k ? -1.5 : 0.5; pose.armRy = k ? 0.5 : -1.5; pose.lx = 0; };

/** a small free standing TV (front) with the stock home that switches on at onAt; w = screen width */
export const MiniTV: React.FC<{ x: number; y: number; w: number; t: number; onAt: number }> = ({ x, y, w, t, onAt }) => {
  const h = w * 0.5625, on = t >= onAt ? clamp((t - onAt) / 0.08) : 0, k = w / 760;
  return (
    <div data-clawd="prop" data-clawd-id="minitv" style={{ position: "absolute", left: x, top: y, width: w + 20, height: h + 20 }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: w + 20, height: h + 20, borderRadius: 8, background: TV_INK, boxShadow: "0 10px 24px rgba(0,0,0,0.35)" }} />
      <div style={{ position: "absolute", left: 10, top: 10, width: w, height: h, overflow: "hidden", background: on > 0 ? "#0F1418" : "#05090B" }}>
        {on > 0 && <div style={{ position: "absolute", left: 0, top: 0, width: 760, height: 428, transform: `scale(${k})`, transformOrigin: "0 0", opacity: on }}><Clutter /></div>}
        {t >= onAt && t < onAt + 0.12 && <div style={{ position: "absolute", inset: 0, background: "#FFFFFF", opacity: 0.8 * (1 - (t - onAt) / 0.12) }} />}
      </div>
      <div style={{ position: "absolute", left: (w + 20) / 2 - 20, top: h + 20, width: 40, height: 16, background: TV_INK }} />
      <div style={{ position: "absolute", left: (w + 20) / 2 - 70, top: h + 34, width: 140, height: 8, borderRadius: 4, background: TV_INK }} />
    </div>
  );
};

// ---------------------------------------------------------------- the real post (reels/94/ASSETS.md), rebuilt as a card
export const XINK = "#0F1419", XGREY = "#536471", XBLUE = "#1D9BF0";
/** the X post as a compact card, 360 x 470 at s = 1 (text 34 px or more at s >= 1); hi 0..1 highlights the line */
export const XPostCard: React.FC<{ s?: number; hi?: number }> = ({ s = 1, hi = 0 }) => (
  <div style={{ position: "absolute", left: 0, top: 0, width: 360 * s, height: 470 * s, borderRadius: 22 * s, background: "#FFFFFF", boxShadow: "0 14px 30px rgba(0,0,0,0.35)", overflow: "hidden" }}>
    <div style={{ position: "absolute", left: 22 * s, top: 24 * s, width: 64 * s, height: 64 * s, borderRadius: 32 * s, background: "#CFD9DE" }} />
    <div style={{ position: "absolute", left: 100 * s, top: 18 * s, display: "flex", alignItems: "center", gap: 8 * s }}>
      <div style={{ ...BODY, fontWeight: 800, fontSize: 36 * s, color: XINK }}>Gathin</div>
      <svg width={30 * s} height={30 * s} viewBox="0 0 24 24"><path d="M12 1.5 L14.6 4 L18.2 3.6 L18.9 7.1 L22 9 L20.6 12 L22 15 L18.9 16.9 L18.2 20.4 L14.6 20 L12 22.5 L9.4 20 L5.8 20.4 L5.1 16.9 L2 15 L3.4 12 L2 9 L5.1 7.1 L5.8 3.6 L9.4 4 Z" fill={XBLUE} /><path d="M7.5 12.2 L10.6 15.2 L16.6 8.9" fill="none" stroke="#fff" strokeWidth={2.4} /></svg>
    </div>
    <div style={{ position: "absolute", left: 100 * s, top: 58 * s, ...BODY, fontWeight: 500, fontSize: 34 * s, color: XGREY }}>@gathint</div>
    <div style={{ position: "absolute", left: 22 * s, top: 120 * s, width: 320 * s, ...BODY, fontWeight: 600, fontSize: 40 * s, lineHeight: 1.22, color: XINK }}>
      <span style={{ background: `linear-gradient(90deg, rgba(244,124,74,0.45) ${hi * 100}%, rgba(244,124,74,0) ${hi * 100}%)`, boxDecorationBreak: "clone", WebkitBoxDecorationBreak: "clone", padding: `0 ${4 * s}px` }}>Vibe coded my parents' TV this afternoon!</span>
    </div>
    <div style={{ position: "absolute", left: 22 * s, top: 330 * s, ...BODY, fontWeight: 500, fontSize: 34 * s, color: XGREY }}>17 Oct 2026</div>
    <div style={{ position: "absolute", left: 22 * s, top: 395 * s, display: "flex", gap: 26 * s, ...BODY, fontWeight: 500, fontSize: 34 * s, color: XGREY }}>
      <span style={{ display: "flex", alignItems: "center", gap: 8 * s }}><svg width={30 * s} height={30 * s} viewBox="0 0 24 24"><path d="M4 5 H20 V16 H10 L5 20 V16 H4 Z" fill="none" stroke={XGREY} strokeWidth={2.2} strokeLinejoin="round" /></svg>972</span>
      <span style={{ display: "flex", alignItems: "center", gap: 8 * s }}><svg width={30 * s} height={30 * s} viewBox="0 0 24 24"><path d="M12 20 L4.5 12.5 A4.2 4.2 0 0 1 12 7 A4.2 4.2 0 0 1 19.5 12.5 Z" fill="none" stroke={XGREY} strokeWidth={2.2} strokeLinejoin="round" /></svg>35k</span>
    </div>
  </div>
);

const Nothing: React.FC = () => null;
export default Nothing;
