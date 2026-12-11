// w94_room (2026-12-11, reel 94 clawd-led, w94_ agent): shared pieces of the reel 94 "living room" world for s3_found and
// s4_sponsored. All positions are FRAME px (1080 x 1920); the split panel is x 48..1032, y 240..830.
//   Room        dark teal wall, 80 px wood-floor strip at the panel bottom, clipped to the panel (radius 22)
//   TV          one big TV: INK #16181D bezel (14 px at full size), a small stand, warm backlight like the real photo;
//               full size = screen x 160..920, y 300..728 (TV_FULL); children draw in SCREEN px (0..w, 0..h)
//   AppGrid     the stock home screen: 6 x 5 rounded app tiles, invented generic apps (colour + a plain white shape,
//               no real logos), 25 of them "dead" (greyed) as the switches flip; KEPT are the 5 he leaves on
//   NewHome     the new launcher Claude wrote, rebuilt clean from the real post photo (new-home.jpg): GOOD AFTERNOON,
//               1:13 PM, the Netflix row; Netflix is the real mark (named in the section), the other tiles are plain
//   Costume     pieces Clawd wears for these beats, drawn on HIS 1 unit grid with the sprite's own transform:
//               "sonar" headphones + dish, "tee" black SECURITY tee, "painter" white cap + overalls
// Nothing here is a default beat (the default export renders nothing).
import React from "react";
import { HEAVY, BODY, INK, EMBER, RUST, TEAL_D } from "../../kit";
import { IconTile } from "../_shared/icon";
import { Placed } from "../_shared/clawd";

export const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const ease = (p: number) => { p = clamp(p); return p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2; };
export const easeOut = (p: number) => 1 - Math.pow(1 - clamp(p), 3);
export const PANEL = { x: 48, y: 240, w: 984, h: 590 };
export const WALL = "#0E4652", WALL_D = "#0B3843", FLOOR = "#7A4A2C", FLOOR_L = "#5A341E", FLOOR_D = "#6A3E24", BEZEL = "#16181D";   // matched to u94_room.tsx
export const FLOOR_TOP = 750;                     // 80 px wood strip at the panel bottom
export const TV_FULL = { x: 160, y: 300, w: 760, h: 428 };
export const NETFLIX = "reels/94/assets/w94_netflix.png";   // the real Netflix N, red, normalised like tools/logo_norm.py

/** the room: wall + floor, clipped to a box (default the split panel; FULL for the full-screen mode); children draw in frame px */
export const FULL = { x: 35, y: 220, w: 1010, h: 1250 };
export const Room: React.FC<{ children?: React.ReactNode; floorTop?: number; box?: { x: number; y: number; w: number; h: number } }> = ({ children, floorTop, box = PANEL }) => {
  const bot = box.y + box.h, ft = floorTop ?? bot - 80;
  return (
  <div style={{ position: "absolute", left: box.x, top: box.y, width: box.w, height: box.h, borderRadius: 22, overflow: "hidden", background: WALL,
    boxShadow: "0 10px 30px rgba(0,0,0,0.25)" }}>
    <div style={{ position: "absolute", left: -box.x, top: -box.y, width: 1080, height: 1920 }}>
      {/* soft wall panelling, as u94_room.tsx */}
      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => <div key={i} style={{ position: "absolute", left: box.x + i * 123 + 60, top: box.y, width: 3, height: ft - box.y, background: WALL_D, opacity: 0.55 }} />)}
      {/* wood floor, as u94_room.tsx: top strip, 25 px plank rows with staggered seams */}
      <div style={{ position: "absolute", left: box.x, top: ft, width: box.w, height: bot - ft, background: FLOOR, overflow: "hidden" }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: box.w, height: 6, background: FLOOR_L }} />
        {[0, 1, 2].map((r) => (
          <div key={r} style={{ position: "absolute", left: 0, top: 6 + r * 25, width: box.w, height: 25, borderBottom: `2px solid ${FLOOR_D}` }}>
            {[0, 1, 2, 3, 4, 5, 6, 7].map((k) => <div key={k} style={{ position: "absolute", left: k * 160 + (r % 2) * 80, top: 0, width: 2, height: 25, background: FLOOR_D }} />)}
          </div>
        ))}
      </div>
      {children}
    </div>
  </div>
  );
};

/** the TV: screen rect s (frame px). Children draw in screen px. */
export const TV: React.FC<{ s: { x: number; y: number; w: number; h: number }; children?: React.ReactNode; glow?: number; stand?: boolean; style?: React.CSSProperties }> =
  ({ s, children, glow = 1, stand = true, style }) => {
  const k = s.w / TV_FULL.w, b = Math.round(14 * k);
  return (
    <div style={{ position: "absolute", left: 0, top: 0, ...style }}>
      {/* warm backlight, like the real photo of the TV */}
      <div style={{ position: "absolute", left: s.x - b, top: s.y - b, width: s.w + 2 * b, height: s.h + 2 * b, borderRadius: 8 * k,
        boxShadow: `0 0 ${90 * k}px ${30 * k}px rgba(244,170,90,${0.28 * glow})` }} />
      {stand && <>
        <div style={{ position: "absolute", left: s.x + s.w * 0.22 - 10 * k, top: s.y + s.h + b, width: 20 * k, height: 12 * k, background: BEZEL }} />
        <div style={{ position: "absolute", left: s.x + s.w * 0.78 - 10 * k, top: s.y + s.h + b, width: 20 * k, height: 12 * k, background: BEZEL }} />
      </>}
      <div style={{ position: "absolute", left: s.x - b, top: s.y - b, width: s.w + 2 * b, height: s.h + 2 * b, borderRadius: 8 * k, background: BEZEL }} />
      <div style={{ position: "absolute", left: s.x, top: s.y, width: s.w, height: s.h, overflow: "hidden", background: "#070A0F" }}>{children}</div>
    </div>
  );
};

// ---------- the stock home screen: 6 x 5 generic app tiles ----------
export const TILE_COL = ["#2F6FE4", "#E5484D", "#F2F2F2", "#7C3AED", "#F08A24", "#12A150", "#0EA5B7", "#D946EF", "#FACC15", "#1E293B", "#DC2626", "#2563EB",
  "#F97316", "#0891B2", "#9333EA", "#16A34A", "#E11D48", "#F59E0B", "#334155", "#3B82F6", "#EA580C", "#10B981", "#A21CAF", "#B91C1C", "#0EA5E9",
  "#84CC16", "#C026D3", "#F43F5E", "#2DD4BF", "#6366F1"];
export const KEPT = [0, 9, 14, 22, 27];             // the 5 apps he leaves on
export const DEAD = [...Array(30).keys()].filter((i) => !KEPT.includes(i));   // 25, in reading order = switch order
const Shape: React.FC<{ k: number; s: number; c: string }> = ({ k, s, c }) => {
  const m = k % 5;
  if (m === 0) return <div style={{ width: s, height: s, borderRadius: "50%", background: c }} />;
  if (m === 1) return <div style={{ width: 0, height: 0, borderTop: `${s / 2}px solid transparent`, borderBottom: `${s / 2}px solid transparent`, borderLeft: `${s * 0.86}px solid ${c}` }} />;
  if (m === 2) return <div style={{ width: s * 0.9, height: s * 0.9, borderRadius: s * 0.18, background: c }} />;
  if (m === 3) return <div style={{ width: s, height: s, borderRadius: "50%", boxSizing: "border-box", border: `${s * 0.22}px solid ${c}` }} />;
  return <div style={{ display: "flex", gap: s * 0.14, alignItems: "flex-end", height: s }}>{[0.5, 1, 0.75].map((h, i) => <div key={i} style={{ width: s * 0.22, height: s * h, background: c }} />)}</div>;
};
/** dead(i) 0..1 greys tile i out; w, h = screen px */
export const AppGrid: React.FC<{ w: number; h: number; dead?: (i: number) => number; pop?: (i: number) => number }> = ({ w, h, dead = () => 0, pop = () => 1 }) => {
  const k = w / 760, padX = 34 * k, top = 70 * k, gap = 14 * k, cols = 6, rows = 5;
  const tw = (w - 2 * padX - (cols - 1) * gap) / cols, th = (h - top - 26 * k - (rows - 1) * gap) / rows;
  return (
    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, #101B33 0%, #0A0F1E 100%)" }}>
      {/* top bar: a search dot and a clock dot, no words */}
      <div style={{ position: "absolute", left: padX, top: 24 * k, width: 26 * k, height: 26 * k, borderRadius: "50%", background: "#3B82F6" }} />
      {[0, 1, 2, 3].map((i) => <div key={i} style={{ position: "absolute", left: padX + 50 * k + i * 82 * k, top: 31 * k, width: 62 * k, height: 12 * k, borderRadius: 6 * k, background: "rgba(245,247,246,0.35)" }} />)}
      <div style={{ position: "absolute", right: padX, top: 24 * k, width: 26 * k, height: 26 * k, borderRadius: "50%", background: "rgba(245,247,246,0.45)" }} />
      {[...Array(30)].map((_, i) => {
        const r = Math.floor(i / cols), c = i % cols, d = clamp(dead(i)), sc = pop(i);
        const col = TILE_COL[i];
        const light = col === "#F2F2F2" || col === "#FACC15" || col === "#84CC16" || col === "#2DD4BF";
        return (
          <div key={i} style={{ position: "absolute", left: padX + c * (tw + gap), top: top + r * (th + gap), width: tw, height: th, borderRadius: 10 * k,
            background: col, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${sc})`, overflow: "hidden" }}>
            <Shape k={i} s={th * 0.46} c={light ? "#1E293B" : "#FFFFFF"} />
            <div style={{ position: "absolute", inset: 0, background: "#2A3034", opacity: 0.9 * d }} />
            {d > 0 && <div style={{ position: "absolute", left: "50%", top: "50%", width: th * 0.5, height: 5 * k, marginLeft: -th * 0.25, marginTop: -2.5 * k, background: "rgba(245,247,246,0.35)", opacity: d }} />}
          </div>
        );
      })}
    </div>
  );
};

// ---------- the new launcher (rebuilt from the real post's AFTER photo) ----------
export const NewHome: React.FC<{ w: number; h: number; glint?: number }> = ({ w, h, glint = -1 }) => {
  const k = w / 760, tw = 160 * k, th = 104 * k, gap = 20 * k, x0 = 38 * k, ty = 236 * k;
  const tiles = [
    { bg: "#FFFFFF", nf: true }, { bg: "#1A5BEA" }, { bg: "#F2F2F2" }, { bg: "linear-gradient(120deg, #1677FF 0%, #7A3CF0 60%, #E040C8 100%)" },
  ];
  return (
    <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 42% 40%, #C4101C 0%, #6A0A12 34%, #16070B 70%, #0C0609 100%)" }}>
      <div style={{ position: "absolute", left: x0, top: 26 * k, ...BODY, fontSize: 34 * k, letterSpacing: 4 * k, color: "rgba(245,247,246,0.85)" }}>GOOD AFTERNOON</div>
      <div style={{ position: "absolute", left: x0, top: 66 * k, display: "flex", alignItems: "baseline", gap: 12 * k }}>
        <div style={{ ...BODY, fontSize: 80 * k, color: INK, lineHeight: 1 }}>1:13</div>
        <div style={{ ...BODY, fontSize: 36 * k, color: INK }}>PM</div>
      </div>
      <div style={{ position: "absolute", left: x0, top: 170 * k, ...BODY, fontSize: 48 * k, color: INK }}>Netflix</div>
      <div style={{ position: "absolute", left: x0 - 12 * k, top: ty - 12 * k, width: 4 * tw + 3 * gap + 24 * k, height: th + 24 * k, borderRadius: 18 * k, background: "rgba(255,255,255,0.06)" }} />
      {tiles.map((tl, i) => (
        <div key={i} style={{ position: "absolute", left: x0 + i * (tw + gap), top: ty, width: tw, height: th, borderRadius: 14 * k, background: tl.bg,
          display: "flex", alignItems: "center", justifyContent: "center", boxShadow: i === 0 ? `0 0 0 ${4 * k}px rgba(255,255,255,0.85)` : undefined }}>
          {tl.nf ? <IconTile logo={NETFLIX} size={Math.round(86 * k)} radius={0} bg="#FFFFFF" set="w94nhnf" />
            : <div style={{ width: 34 * k, height: 34 * k, borderRadius: "50%", background: i === 2 ? "#D9D9D9" : "rgba(255,255,255,0.5)" }} />}
        </div>
      ))}
      {[0, 1, 2, 3].map((i) => <div key={"b" + i} style={{ position: "absolute", left: x0 + i * (tw + gap), top: ty + th + 34 * k, width: tw, height: 60 * k, borderRadius: 14 * k,
        background: ["#F08A24", "#3B4BE0", "#F2F2F2", "#B3122A"][i], opacity: 0.9 }} />)}
      {glint >= 0 && glint <= 1 && <div style={{ position: "absolute", top: -h * 0.2, left: -w * 0.4 + glint * w * 1.6, width: w * 0.18, height: h * 1.4, transform: "rotate(18deg)",
        background: "linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.32) 50%, rgba(255,255,255,0) 100%)" }} />}
    </div>
  );
};

// ---------- costume pieces on Clawd's own grid (same transform as ClawdSprite's svg) ----------
const RR = (x: number, y: number, w: number, h: number, f: string, k: string, op?: number) => <rect key={k} x={x} y={y} width={w} height={h} fill={f} opacity={op} />;
export const Costume: React.FC<{ pl: Placed; u: number; kind: "sonar" | "tee" | "painter"; id?: string; dishAng?: number }> = ({ pl, u, kind, id, dishAng = 0 }) => {
  const p = pl.pose, s = p.seat, W = 30, H = 26;
  const els: React.ReactNode[] = [];
  if (kind === "sonar") {
    // headphones: band over the head, EMBER cups on both sides
    els.push(RR(8, 4 + s, 14, 1, TEAL_D, "hb"), RR(7, 5 + s, 1, 3, TEAL_D, "hl"), RR(22, 5 + s, 1, 3, TEAL_D, "hr"),
      RR(4, 8 + s, 3, 5, TEAL_D, "cl0"), RR(4.5, 8.5 + s, 2, 4, EMBER, "cl"), RR(23, 8 + s, 3, 5, TEAL_D, "cr0"), RR(23.5, 8.5 + s, 2, 4, EMBER, "cr"));
  }
  if (kind === "tee") {
    // baggy black tee over the lower body (mouth row stays clear), SECURITY across the chest
    els.push(RR(5, 16.6 + s, 20, 4, "#121416", "t0"), RR(5, 16.6 + s, 20, 0.6, "#2A2E33", "t1"), RR(5, 16.2 + s, 3, 1, "#121416", "sl"), RR(22, 16.2 + s, 3, 1, "#121416", "sr"));
    els.push(<text key="sec" x={15} y={19.75 + s} textAnchor="middle" fontFamily="Archivo" fontWeight={900} fontSize={3.1} fill={INK} textLength={17.4} lengthAdjust="spacingAndGlyphs"
      style={{ shapeRendering: "auto" } as any}>SECURITY</text>);
  }
  if (kind === "painter") {
    // white painter's cap with a brim, white bib overalls with straps, paint spots
    const CAP = "#F3EFE8", CAP_D = "#CFC8BD";
    els.push(RR(8, 3 + s, 14, 4, CAP, "c0"), RR(8, 6 + s, 14, 1, CAP_D, "c1"), RR(19, 6 + s, 9, 1, CAP, "c2"), RR(12, 4 + s, 2, 1, EMBER, "c3"), RR(17, 3 + s, 1, 1, RUST, "c4"));
    els.push(RR(9, 13.5 + s, 1.5, 3, CAP, "s0"), RR(19.5, 13.5 + s, 1.5, 3, CAP, "s1"), RR(9, 16.5 + s, 12, 2.5, CAP, "b0"), RR(6, 18.5 + s, 18, 1.5, CAP, "b1"),
      RR(11, 17 + s, 1, 1, EMBER, "p0"), RR(16, 18 + s, 1, 1, RUST, "p1"), RR(19, 17 + s, 1, 1, EMBER, "p2"));
  }
  const dish = kind === "sonar" ? (
    <g transform={`rotate(${dishAng} 26 11)`}>
      {/* pole in his right claw, then a dish opening to the right with a feed horn */}
      {RR(25.5, 10, 1, 5, "#9AA3A6", "pole")}
      {RR(27, 5, 1, 9, "#D7DDDD", "d0")}{RR(28, 3, 1, 3, "#D7DDDD", "d1")}{RR(28, 13, 1, 3, "#D7DDDD", "d2")}{RR(29, 2, 1, 2, "#D7DDDD", "d3")}{RR(29, 15, 1, 2, "#D7DDDD", "d4")}
      {RR(26, 6, 1, 7, "#9AA3A6", "d5")}{RR(28, 9, 4, 1, "#9AA3A6", "f0")}{RR(32, 8.5, 1.5, 2, EMBER, "f1")}
    </g>
  ) : null;
  return (
    <svg width={W * u} height={H * u} viewBox={`0 0 ${W} ${H}`} shapeRendering="crispEdges"
      style={{ position: "absolute", left: pl.x - 15 * u, top: pl.y - 22 * u + p.dy * u, overflow: "visible",
        transform: `scale(${p.sx}, ${p.sy}) skewX(${p.lean}deg)` + (p.rot ? ` rotate(${p.rot}deg)` : ""), transformOrigin: `${15 * u}px ${22 * u}px` }}>
      <g data-clawd="body" data-clawd-id={id}>{els}{dish}</g>
    </svg>
  );
};

/** where the dish's feed horn points from, in frame px (for the ping) */
export const dishTip = (pl: Placed, u: number): [number, number] => [pl.x + (33 - 15) * u * pl.pose.sx, pl.y + (9.5 - 22 + pl.pose.dy) * u];

export default (() => null) as React.FC<any>;
