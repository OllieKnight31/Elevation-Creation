// h94_squeegee (2026-12-11, clawd1211, h94_ agent; reel 94 s1_hack): "People are using Claude to hack their smart TVs and wipe
// out all their built-in apps". GIANT SQUEEGEE. The living room (dark teal wall, 80 px wood floor, the BIG TV with the busy
// stock home: a promo banner and two rows of six invented app tiles). Frame 0: Clawd on the floor stomping mad at the clutter,
// a giant squeegee upright in his claw. "Claude": fist pump. "to": he leaps onto the screen and on "hack" slaps the squeegee
// onto the glass (the screen glitches). "TVs": a test squeak. "wipe": he wall-runs across the screen dragging the blade; every
// column of tiles (and its slice of the banner) is knocked off by the blade and tumbles to the floor. "apps": the last pieces
// land in a heap, he drops to the floor beside it and cheers at the clean, shining screen.
// World constants copied from custom/94/u94_room.tsx (not imported, so the owners can change theirs).
// props: at, until?, claudeAt, jumpAt, slapAt, tvsAt, windAt, wipeAt, wipeEnd, appsAt
import React from "react";
import { CustomProps } from "../../src/Section";
import { popT, INK, RUST, EMBER, TEAL, TEAL_D } from "../../kit";
import { ClawdSprite, Dust, placeClawd, P, Seg } from "../_shared/clawd";

const PANEL_S = { x: 48, y: 240, w: 984, h: 590 };
const SCREEN_S = { x: 160, y: 300, w: 760, h: 428 };
const BEZEL = 14, TV_INK = "#16181D", FLOOR_S = 750, FEET_S = 786, WALL = "#0E4652", WALL_D = "#0B3843";
const U_S = 9;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ease = (p: number) => { p = clamp(p); return p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2; };
const eOut = (p: number) => 1 - Math.pow(1 - clamp(p), 3);
const rnd = (i: number, k = 1) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };

// invented generic apps (same list and colours as u94_room.tsx: no real brands)
const APPS = [
  { c: RUST, g: "play" }, { c: "#2F7D6D", g: "note" }, { c: "#3A5BA0", g: "ball" }, { c: "#5B4B8A", g: "lines" }, { c: "#C9902A", g: "star" }, { c: "#8A3B5C", g: "pad" },
  { c: "#4E7A2E", g: "wave" }, { c: "#9C5A2B", g: "bag" }, { c: "#B23A3A", g: "dot" }, { c: "#2B6F8F", g: "sun" }, { c: "#6B6B2A", g: "bolt" }, { c: "#7A4E3A", g: "heart" },
];
const Glyph: React.FC<{ g: string; s: number }> = ({ g, s }) => {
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

// the busy stock home in SCREEN px (u94_room STOCK_BANNER / STOCK_TILES): banner 712 x 150, tiles 104 x 98 in 6 columns
const BAN = { x: 24, y: 20, w: 712, h: 150 };
const TILE = { w: 104, h: 98 };
const tileXY = (i: number) => ({ x: 24 + (i % 6) * 121, y: 190 + Math.floor(i / 6) * 115 });
const STRIP_W = BAN.w / 6;

const Banner: React.FC<{ glow: number }> = ({ glow }) => (
  <div style={{ position: "absolute", left: 0, top: 0, width: BAN.w, height: BAN.h, borderRadius: 14, overflow: "hidden",
    background: `linear-gradient(100deg, ${RUST} 0%, #8A3B5C 55%, #3A5BA0 100%)`, filter: `brightness(${1 + 0.25 * glow})` }}>
    <div style={{ position: "absolute", left: 30, top: 30, width: 260, height: 26, borderRadius: 8, background: "rgba(255,255,255,0.85)" }} />
    <div style={{ position: "absolute", left: 30, top: 70, width: 180, height: 18, borderRadius: 6, background: "rgba(255,255,255,0.55)" }} />
    <div style={{ position: "absolute", left: 30, top: 104, width: 120, height: 30, borderRadius: 15, background: INK }} />
    <div style={{ position: "absolute", right: 40, top: 20, width: 220, height: 110, borderRadius: 10, background: "rgba(0,0,0,0.22)" }} />
  </div>
);
const Tile: React.FC<{ i: number }> = ({ i }) => (
  <div style={{ width: TILE.w, height: TILE.h, borderRadius: 16, background: APPS[i].c, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 10px rgba(0,0,0,0.3)" }}>
    <Glyph g={APPS[i].g} s={56} />
  </div>
);
// one sixth of the banner (column c), drawn at its own top-left
const Strip: React.FC<{ c: number; glow: number }> = ({ c, glow }) => (
  <div style={{ width: STRIP_W, height: BAN.h, overflow: "hidden", position: "relative", borderRadius: 6 }}>
    <div style={{ position: "absolute", left: -c * STRIP_W, top: 0 }}><Banner glow={glow} /></div>
  </div>
);

// the squeegee: blade (rubber + metal channel) of length L centred at (bx, by), rotated a deg (0 = horizontal), handle to (hx, hy)
const Squeegee: React.FC<{ bx: number; by: number; a: number; L: number; hx: number; hy: number }> = ({ bx, by, a, L, hx, hy }) => {
  const hl = Math.hypot(hx - bx, hy - by), ha = (Math.atan2(hy - by, hx - bx) * 180) / Math.PI;
  return (
    <div data-clawd="prop" data-clawd-id="squeegee" style={{ position: "absolute", left: 0, top: 0, width: 0, height: 0 }}>
      {hl > 4 && (
        <div style={{ position: "absolute", left: bx, top: by - 12, width: hl + 14, height: 24, borderRadius: 12, background: RUST, transformOrigin: "0 12px", transform: `rotate(${ha}deg)`,
          boxShadow: "inset 0 -6px 0 rgba(0,0,0,0.25), 0 0 0 3px #0B1A20" }}>
          <div style={{ position: "absolute", right: 0, top: -3, width: 60, height: 26, borderRadius: 13, background: EMBER }} />
        </div>
      )}
      <div style={{ position: "absolute", left: bx - L / 2, top: by - 22, width: L, height: 44, transformOrigin: `${L / 2}px 22px`, transform: `rotate(${a}deg)` }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: L, height: 26, borderRadius: 7, background: "#C3CBCD", boxShadow: "inset 0 -7px 0 #7D888C, 0 0 0 3px #0B1A20" }} />
        <div style={{ position: "absolute", left: 8, top: 26, width: L - 16, height: 18, borderRadius: "0 0 8px 8px", background: "#1A2328", boxShadow: "0 0 0 3px #0B1A20" }} />
        <div style={{ position: "absolute", left: L / 2 - 30, top: -14, width: 60, height: 18, borderRadius: 5, background: "#7D888C", boxShadow: "0 0 0 3px #0B1A20" }} />
      </div>
    </div>
  );
};

const Sparkle: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => s <= 0.01 ? null : (
  <svg width={60} height={60} viewBox="-30 -30 60 60" style={{ position: "absolute", left: x - 30, top: y - 30, transform: `scale(${s})` }}>
    <path d="M0 -26 L5 -5 L26 0 L5 5 L0 26 L-5 5 L-26 0 L-5 -5 Z" fill={INK} />
  </svg>
);

const H94Squeegee: React.FC<CustomProps> = ({ t, props: p, panel }) => {
  const at = p.at ?? 0;
  if (t < at || (p.until !== undefined && t >= p.until)) return null;
  const { claudeAt, jumpAt, slapAt, tvsAt, windAt, wipeAt, wipeEnd, appsAt } = p;
  // ---- the blade's x on the glass (frame px) and when it reaches each column ----
  // layout: the split panel, or the whole screen when the face is dropped (face mode "screen", x 35..1045, y 220..1470; the
  // captions band sits at ~1358..1452 so the action stays above ~1340; nothing important at x > 945 below y 1160)
  const FULL = panel?.mode === "screen";
  const K = FULL ? 880 / 760 : 1;                                  // stock home scale on the bigger screen
  const PANEL = FULL ? { x: 35, y: 220, w: 1010, h: 1250 } : PANEL_S;
  const SCREEN = FULL ? { x: 100, y: 330, w: 880, h: 496 } : SCREEN_S;
  const FLOOR_Y = FULL ? 1150 : FLOOR_S, FEET = FULL ? 1278 : FEET_S, U = FULL ? 14 : U_S;
  const BX0 = FULL ? 262 : 222, BX1 = FULL ? 818 : 886, CLING_Y = SCREEN.y + SCREEN.h / 2 + 9.5 * U, LAND_X = FULL ? 720 : 862, START_X = FULL ? 290 : 300;
  const JUMP_H = FULL ? 200 : 110;
  const bxAt = (tt: number) => BX0 + (BX1 - BX0) * clamp((tt - wipeAt) / (wipeEnd - wipeAt));
  const colCx = (c: number) => SCREEN.x + (24 + 52 + 121 * c) * K;
  const knock = [0, 1, 2, 3, 4, 5].map((c) => wipeAt + clamp((colCx(c) - 40 * K - BX0) / (BX1 - BX0)) * (wipeEnd - wipeAt));
  const onGlass = t >= slapAt && t < wipeEnd;
  const bx = bxAt(t);
  // ---- Clawd ----
  const track: Seg[] = [
    { t0: at, t1: claudeAt, kind: "hold", pose: "stomp", to: [START_X, FEET], mood: "angry", emote: "anger" },
    { t0: claudeAt, t1: jumpAt, kind: "hold", pose: "fistpump", dir: -1, to: [START_X, FEET], mood: "excited", emote: "sparkles" },
    { t0: jumpAt, t1: slapAt, kind: "jump", from: [START_X, FEET], to: [BX0, CLING_Y], h: JUMP_H },
    { t0: slapAt, t1: wipeAt, kind: "hold", to: [BX0, CLING_Y], mood: "smug" },
    { t0: tvsAt, t1: tvsAt + 0.3, kind: "fx", mood: "excited", emote: "exclaim" },
    { t0: windAt, t1: wipeAt, kind: "fx", mood: "strain" },
    { t0: wipeAt, t1: wipeEnd, kind: "run", from: [BX0, CLING_Y], to: [BX1, CLING_Y], dir: 1, mood: "excited" },
    { t0: wipeEnd, t1: appsAt, kind: "jump", from: [BX1, CLING_Y], to: [LAND_X, FEET], h: 24, stomp: true },
    { t0: appsAt, t1: appsAt + 1.5, kind: "hold", pose: "hooray", to: [LAND_X, FEET], mood: "excited", emote: "sparkles" },
  ];
  const toBox = (q: P): [number, number] => [q[0], q[1]];
  const pl = placeClawd(track, t, toBox);
  const clinging = t >= slapAt && t < wipeEnd;
  if (clinging) {
    pl.pose.armL = "fwd"; pl.pose.armR = "fwd"; pl.pose.armLy = pl.pose.armRy = 0;
    if (t < wipeAt) {   // dangling on the glass: legs kick slowly; wind-up leans back before the run
      const k = Math.floor((t - slapAt) * 6) % 2; pl.pose.legs = k ? [1, 0, 1, 0] : [0, 1, 0, 1];
      if (t >= windAt) { const w = clamp((t - windAt) / 0.08); pl.pose.lean = 10 * w; pl.pose.sx = 1 + 0.06 * w; pl.pose.sy = 1 - 0.08 * w; }
      if (t >= tvsAt && t < tvsAt + 0.2) pl.pose.dy = -Math.sin(Math.PI * (t - tvsAt) / 0.2) * 1.5;
    }
  }
  // ---- squeegee pose: upright T in his right claw on the floor; flat on the glass (blade vertical) while he clings ----
  const clawUp = (x: number, y: number, arm: string): [number, number] => {
    const dy = arm === "up" || arm === "high" ? -15 : arm === "fwd" ? -9.5 : -7.5;
    return [x + 10.5 * U, y + (dy + pl.pose.dy) * U];
  };
  let sq: { bx: number; by: number; a: number; L: number; hx: number; hy: number };
  // upright T: side = 1 right claw, -1 left claw
  const upright = (x: number, y: number, arm: string, side = 1) => { const [hx0, hy] = clawUp(x, y, arm); const hx = side > 0 ? hx0 + 4 : 2 * x - hx0 - 4;
    return { bx: hx, by: hy - 28 * U, a: 0, L: 35 * U, hx, hy: hy + 3 * U }; };
  const glass = (x: number) => ({ bx: x, by: SCREEN.y + SCREEN.h / 2, a: 90, L: SCREEN.h + 20, hx: x, hy: SCREEN.y + SCREEN.h / 2 });
  const mixSq = (A: any, B: any, k: number, hx: number, hy: number) => ({ bx: A.bx + (B.bx - A.bx) * k, by: A.by + (B.by - A.by) * k, a: A.a + (B.a - A.a) * k, L: A.L + (B.L - A.L) * k, hx, hy });
  if (t < jumpAt) sq = upright(pl.x, pl.y, pl.pose.armR);
  else if (t < slapAt) {   // flips from upright to flat on the glass during the leap; the handle stays in his claw
    const k = ease((t - jumpAt) / (slapAt - jumpAt)), A = upright(START_X, FEET, "side"), B = glass(BX0);
    const [cx, cy] = clawUp(pl.x, pl.y, pl.pose.armR);
    sq = mixSq(A, B, k, cx + (B.hx - cx) * k, cy + (B.hy - cy) * k);
  } else if (t < wipeEnd) sq = glass(bx);
  else if (t < appsAt) {   // back to upright (left claw) as he drops to the floor
    const k = ease((t - wipeEnd) / (appsAt - wipeEnd)), A = glass(BX1), B = upright(LAND_X, FEET, "up", -1);
    sq = mixSq(A, B, k, A.hx + (B.hx - A.hx) * k, A.hy + (B.hy - A.hy) * k);
  } else sq = upright(pl.x, pl.y, pl.pose.armL, -1);
  // squeak test on "TVs": the blade shivers
  if (t >= tvsAt && t < tvsAt + 0.25 && onGlass) sq.bx += Math.sin((t - tvsAt) * 90) * 5 * (1 - (t - tvsAt) / 0.25);
  // ---- screen state ----
  const glitch = t >= slapAt && t < slapAt + 0.2 ? 1 - (t - slapAt) / 0.2 : 0;
  const jit = (i: number) => (glitch > 0 ? (rnd(i, Math.floor(t * 30)) - 0.5) * 16 * glitch : 0);
  const banGlow = t < wipeAt ? 0.5 + 0.5 * Math.sin(t * 14) : 0;          // the promo pulses for attention
  const tvPunch = t >= tvsAt ? 1 + 0.018 * Math.max(0, 1 - (t - tvsAt) / 0.25) * Math.sin((t - tvsAt) * 40) : 1;
  const wiped = (c: number) => t >= knock[c];
  const clipL = t < wipeAt ? 0 : clamp(bx - SCREEN.x, 0, SCREEN.w);       // screen px cleaned so far
  // ---- falling pieces: 12 tiles + 6 banner strips, each knocked off when the blade reaches its column ----
  type Piece = { kind: "tile" | "strip"; i: number; c: number; x0: number; y0: number; w: number; h: number; lx: number; ly: number; rot: number; s1: number; k: number; land: number };
  const pieces: Piece[] = [];
  const hx = (x: number) => (FULL ? 150 + (x - 150) * 0.85 : x);   // full: the heap stays left of the Instagram button column
  for (let c = 0; c < 6; c++) {
    const land = (r: number) => Math.min(appsAt, knock[c] + 0.3 + 0.05 * r);
    const fx = colCx(c);
    pieces.push({ kind: "strip", i: c, c, x0: SCREEN.x + (BAN.x + c * STRIP_W) * K, y0: SCREEN.y + BAN.y * K, w: STRIP_W, h: BAN.h,
      lx: hx(fx) + (rnd(c, 3) - 0.5) * 50 * K, ly: FLOOR_Y + 2 + rnd(c, 4) * 10 * K, rot: (rnd(c, 5) > 0.5 ? 1 : -1) * (78 + rnd(c, 6) * 18), s1: 0.6, k: knock[c], land: land(2) });
    for (let r = 0; r < 2; r++) {
      const i = r * 6 + c, xy = tileXY(i);
      pieces.push({ kind: "tile", i, c, x0: SCREEN.x + xy.x * K, y0: SCREEN.y + xy.y * K, w: TILE.w, h: TILE.h,
        lx: hx(fx) + ((r ? 28 : -28) + (rnd(i, 7) - 0.5) * 24) * K, ly: FLOOR_Y + 8 + (r * 6 + rnd(i, 8) * 4) * K, rot: (rnd(i, 9) - 0.5) * 44, s1: 0.74, k: knock[c] + 0.02 * r, land: land(r) });
    }
  }
  const pieceAt = (q: Piece) => {
    const s = clamp((t - q.k) / (q.land - q.k));
    const cx0 = q.x0 + q.w * K / 2, cy0 = q.y0 + q.h * K / 2;
    const x = cx0 + (q.lx - cx0) * s + 40 * Math.sin(Math.PI * s) * 0.6;
    const y = cy0 + (q.ly - cy0) * s * s - 70 * Math.sin(Math.PI * s) * (1 - s);
    const dt = t - q.land, bounce = dt > 0 && dt < 0.25 ? -10 * Math.sin(Math.PI * dt / 0.25) * (1 - dt / 0.25) : 0;
    return { x, y: y + bounce, rot: q.rot * s + (s < 1 ? 160 * s * (q.c % 2 ? 1 : -1) * (1 - s) : 0), sc: K * (1 + (q.s1 - 1) * s) };
  };
  const flying = pieces.filter((q) => t >= q.k).sort((a, b) => a.land - b.land);
  // landing dust
  const lastLand = Math.max(...pieces.map((q) => q.land));
  const shine = t >= appsAt ? eOut((t - appsAt) / 0.35) : 0;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
      {/* room: wall + wood floor, clipped to the panel */}
      <div style={{ position: "absolute", left: PANEL.x, top: PANEL.y, width: PANEL.w, height: PANEL.h, borderRadius: 24, overflow: "hidden", background: WALL }}>
        {Array.from({ length: 9 }, (_, i) => <div key={i} style={{ position: "absolute", left: i * 123 + 60, top: 0, width: 3, height: FLOOR_Y - PANEL.y, background: WALL_D, opacity: 0.55 }} />)}
        <div style={{ position: "absolute", left: 0, top: FLOOR_Y - PANEL.y, width: PANEL.w, height: PANEL.y + PANEL.h - FLOOR_Y, background: "#7A4A2C" }}>
          <div style={{ position: "absolute", left: 0, top: 0, width: PANEL.w, height: 6, background: "#5A341E" }} />
          {Array.from({ length: Math.ceil((PANEL.y + PANEL.h - FLOOR_Y) / 25) }, (_, r) => (
            <div key={r} style={{ position: "absolute", left: 0, top: 6 + r * 25, width: PANEL.w, height: 25, borderBottom: "2px solid #6A3E24" }}>
              {Array.from({ length: 7 }, (_, k) => <div key={k} style={{ position: "absolute", left: k * 160 + (r % 2) * 80, top: 0, width: 2, height: 25, background: "#6A3E24" }} />)}
            </div>
          ))}
        </div>
      </div>
      {/* the TV */}
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: `scale(${tvPunch})`, transformOrigin: `540px ${SCREEN.y + SCREEN.h + BEZEL}px` }}>
        {!FULL && <>
          <div style={{ position: "absolute", left: 512, top: SCREEN.y + SCREEN.h + BEZEL - 2, width: 56, height: 22, background: "#22252B" }} />
          <div style={{ position: "absolute", left: 420, top: SCREEN.y + SCREEN.h + BEZEL + 18, width: 240, height: 10, borderRadius: 5, background: "#22252B" }} />
        </>}
        {FULL && <>
          {/* full screen: the TV on its stand on a low media console */}
          <div style={{ position: "absolute", left: 505, top: SCREEN.y + SCREEN.h + BEZEL - 2, width: 70, height: 62, background: "#22252B" }} />
          <div style={{ position: "absolute", left: 390, top: 892, width: 300, height: 14, borderRadius: 6, background: "#22252B" }} />
          <div style={{ position: "absolute", left: 120, top: 906, width: 840, height: 236, borderRadius: 12, background: "#5A341E", boxShadow: "0 14px 30px rgba(0,0,0,0.35), inset 0 10px 0 #6E4527" }}>
            {[0, 1, 2].map((k) => <div key={k} style={{ position: "absolute", left: 24 + k * 272, top: 34, width: 248, height: 176, borderRadius: 8, background: "#4A2B18", boxShadow: "inset 0 0 0 4px #3B2213" }}>
              <div style={{ position: "absolute", left: k === 1 ? 104 : k === 0 ? 210 : 18, top: 78, width: 20, height: 20, borderRadius: 10, background: "#C9902A" }} /></div>)}
          </div>
        </>}
        <div style={{ position: "absolute", left: SCREEN.x - BEZEL, top: SCREEN.y - BEZEL, width: SCREEN.w + 2 * BEZEL, height: SCREEN.h + 2 * BEZEL, borderRadius: 14, background: TV_INK,
          boxShadow: `0 18px 40px rgba(0,0,0,0.45)${shine > 0 ? `, 0 0 ${40 * shine}px rgba(244,124,74,${0.35 * shine})` : ""}` }} />
        <div style={{ position: "absolute", left: 534, top: SCREEN.y + SCREEN.h + 4, width: 12, height: 4, borderRadius: 2, background: EMBER, opacity: 0.85 }} />
        <div style={{ position: "absolute", left: SCREEN.x, top: SCREEN.y, width: SCREEN.w, height: SCREEN.h, overflow: "hidden", borderRadius: 4,
          background: `radial-gradient(120% 110% at 30% 20%, #1E5361 0%, ${TEAL} 38%, ${TEAL_D} 100%)` }}>
          {/* the clean, freshly squeegeed glass: a diagonal shine */}
          <div style={{ position: "absolute", left: -200 + 900 * shine, top: -100, width: 120, height: 700, background: "rgba(255,255,255,0.10)", transform: "rotate(24deg)" }} />
          {/* the clutter (the stock home), cut away left of the blade */}
          <div style={{ position: "absolute", left: 0, top: 0, width: SCREEN.w, height: SCREEN.h, background: "#0F1418", clipPath: `inset(0 0 0 ${clipL}px)` }}>
           <div style={{ position: "absolute", left: 0, top: 0, width: SCREEN.w / K, height: SCREEN.h / K, transform: `scale(${K})`, transformOrigin: "0 0" }}>
            {[0, 1, 2, 3, 4, 5].map((c) => !wiped(c) && (
              <div key={"s" + c} style={{ position: "absolute", left: BAN.x + c * STRIP_W + jit(c), top: BAN.y }}><Strip c={c} glow={banGlow} /></div>
            ))}
            {APPS.map((_, i) => {
              const c = i % 6; if (wiped(c)) return null;
              const xy = tileXY(i), wob = t >= tvsAt && t < tvsAt + 0.3 ? Math.sin((t - tvsAt) * 50 + i) * 4 * (1 - (t - tvsAt) / 0.3) : 0;
              return <div key={i} style={{ position: "absolute", left: xy.x + jit(i + 10), top: xy.y, transform: `rotate(${wob}deg)` }}><Tile i={i} /></div>;
            })}
            {/* hack: glitch bands across the screen */}
            {glitch > 0 && [0, 1, 2, 3, 4].map((k) => (
              <div key={"g" + k} style={{ position: "absolute", left: (rnd(k, Math.floor(t * 30) + 3) - 0.5) * 60, top: 30 + rnd(k, Math.floor(t * 30)) * 360, width: SCREEN.w + 60, height: 18 + 26 * rnd(k, 9),
                background: [EMBER, TEAL, INK, RUST, "#3A5BA0"][k], opacity: 0.55 * glitch, mixBlendMode: "screen" }} />
            ))}
           </div>
          </div>
          {/* the wet streak just behind the blade */}
          {onGlass && t >= wipeAt && <div style={{ position: "absolute", left: bx - SCREEN.x - 90 * K, top: 0, width: 90 * K, height: SCREEN.h, background: "linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.16) 100%)" }} />}
        </div>
        {/* glints on the clean screen when the last app hits the floor */}
        {[[300, 380, 0], [690, 360, 0.08], [470, 620, 0.14], [820, 560, 0.2]].map(([x0, y0, d], k) => {
          const x = SCREEN.x + (x0 - 160) * K, y = SCREEN.y + (y0 - 300) * K;
          const a = appsAt + d, s = t >= a ? popT(t, a, 300, 12) * (1 - clamp((t - a - 0.35) / 0.2)) : 0;
          return <Sparkle key={k} x={x} y={y} s={s} />;
        })}
      </div>
      {/* the heap and the falling pieces (frame px; tagged so the bounds check sees them) */}
      {flying.map((q, k) => {
        const f = pieceAt(q);
        return (
          <div key={q.kind + q.i} data-clawd="prop" data-clawd-id={`piece_${q.kind}${q.i}`} style={{ position: "absolute", left: f.x - q.w / 2, top: f.y - q.h / 2, width: q.w, height: q.h,
            transform: `rotate(${f.rot}deg) scale(${f.sc})`, zIndex: 2 }}>
            {q.kind === "tile" ? <Tile i={q.i} /> : <Strip c={q.i} glow={0} />}
          </div>
        );
      })}
      {/* landing puffs */}
      {pieces.filter((q) => t >= q.land && t < q.land + 0.3 && q.kind === "tile" && q.i < 6).map((q) => {
        const c = (t - q.land) / 0.3;
        return [-1, 1].map((d) => <div key={`${q.i}${d}`} style={{ position: "absolute", left: q.lx + d * (40 + 50 * c) - 9, top: FEET + 4 - 16 * c, width: 18, height: 18, background: "#C9B8A6", opacity: 0.8 * (1 - c), zIndex: 3 }} />);
      })}
      {/* Clawd and his squeegee: blade behind him on the glass, the handle in his claws */}
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, zIndex: 4 }}>
        {(t >= slapAt && t < appsAt) && <Squeegee {...sq} />}
        <Dust track={track} t={t} toBox={toBox} u={U} />
        {pl.visible && <ClawdSprite x={pl.x} y={pl.y} gy={pl.gy} air={pl.air} u={U} pose={pl.pose} id="h94_hero" shadow={!clinging} />}
        {(t < slapAt || t >= appsAt) && <Squeegee {...sq} />}
        {/* the grip bar across his claws while he is on the glass */}
        {clinging && <div data-clawd="prop" data-clawd-id="grip" style={{ position: "absolute", left: pl.x - 11.5 * U, top: pl.y + (pl.pose.dy - 10.5) * U - 1.2 * U, width: 23 * U, height: 2.4 * U, borderRadius: 1.2 * U, background: RUST, boxShadow: "inset 0 -5px 0 rgba(0,0,0,0.25)" }}>
          <div style={{ position: "absolute", left: 9 * U, top: -0.7 * U, width: 5 * U, height: 3.8 * U, borderRadius: 8, background: "#7D888C" }} />
        </div>}
        {/* water flicked off the blade's leading edge */}
        {onGlass && t >= wipeAt && [0, 1, 2, 3, 4].map((k) => {
          const ph = ((t * 3 + k * 0.2) % 1);
          return <div key={"w" + k} style={{ position: "absolute", left: bx + 20 + ph * 50, top: SCREEN.y + (40 + k * 80 + ph * 30) * K, width: 12, height: 12, borderRadius: 6, background: "#BFE3EA", opacity: 0.8 * (1 - ph) }} />;
        })}
      </div>
      {t >= lastLand && <div />}
    </div>
  );
};
export default H94Squeegee;
