// Reel 92 helpers for the a92_ beats (2026-12-11, clawd9294, sections s4_scan, s5_audit, s5_survive). No default export:
// the custom loader registers it as an empty beat, which is harmless. Building site world: teal site hoarding wall, concrete
// floor with a RUST / INK hazard strip, everything inside the split panel card (50, 240, 980, 590).
import React from "react";
import { Pose } from "../_shared/clawd";
import { BODY, HEAVY, INK, RUST, EMBER, TEAL, TEAL_D } from "../../kit";

export const CARD = { x: 50, y: 240, w: 980, h: 590, r: 22 };
export const G = 800;                                   // ground line (feet) in frame px, the same as custom/92/o92_world (s3)
export const GOLD = "#D9A441", GOLD_D = "#A87A25";
export const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const ease = (p: number) => { p = clamp(p); return p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2; };
export const easeOut = (p: number) => 1 - Math.pow(1 - clamp(p), 3);
export const hash = (n: number) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

/** a clipped layer with the card's rect and radius (draw back and front layers in two of these, Clawds in between) */
export const CardClip: React.FC<{ children: React.ReactNode; shadow?: boolean; box?: number[] }> = ({ children, shadow, box }) => {
  const [bx, by, bw, bh] = box ?? [CARD.x, CARD.y, CARD.w, CARD.h];
  return (
  <div style={{ position: "absolute", left: bx, top: by, width: bw, height: bh, borderRadius: CARD.r, overflow: "hidden",
    boxShadow: shadow ? "0 18px 44px rgba(0,0,0,0.4), 0 6px 14px rgba(0,0,0,0.22)" : undefined }}>
    <div style={{ position: "absolute", left: -bx, top: -by, width: 1080, height: 1920 }}>{children}</div>
  </div>
  );
};

/** the reel 92 world floor (same as o92_world Ground, used by the open and s3): no card, the look's teal behind */
export const Backdrop: React.FC<{ g?: number; box?: number[] }> = ({ g = G, box = [50, 240, 980, 590] }) => (
  <div style={{ position: "absolute", left: box[0] + (box[2] > 990 ? 0 : -2), top: g, width: box[2] + (box[2] > 990 ? 0 : 4), height: box[1] + box[3] - g, background: "rgba(5,14,18,0.45)", borderTop: "4px solid rgba(245,247,246,0.18)" }} />
);
/** the layout box for a beat: the panel box in screen mode, else the split card */
export const boxOf = (panel: any): [number, number, number, number] => (panel && panel.mode === "screen" && panel.box ? panel.box : [50, 240, 980, 590]);
export const isScreen = (panel: any) => !!(panel && panel.mode === "screen");

/** grey dust puffs (a poof) centred on (x, y) */
export const Poof: React.FC<{ t: number; at: number; x: number; y: number; s?: number }> = ({ t, at, x, y, s = 1 }) => {
  const c = (t - at) / 0.32; if (c < 0 || c > 1) return null;
  return <>{[0, 1, 2, 3, 4, 5, 6, 7].map((k) => {
    const a = k * Math.PI / 4 + 0.3, r = (20 + 70 * easeOut(c)) * s, sz = Math.round((26 - 14 * c) * s);
    return <div key={k} data-clawd="prop" style={{ position: "absolute", left: x + Math.cos(a) * r - sz / 2, top: y + Math.sin(a) * r * 0.8 - sz / 2, width: sz, height: sz, background: "#D8D2C8", opacity: 1 - c }} />;
  })}</>;
};

// Clawd arm stubs (copied from custom/_shared/clawd.tsx ARM, read only): [x, y, w, h] in units for his LEFT side
const ARM: Record<string, [number, number, number, number]> = {
  side: [-12, -9, 3, 3], up: [-12, -17, 3, 4], down: [-11, -6, 2, 4], fwd: [-12, -11, 3, 3], tap: [-10, -4, 2, 4],
  shrug: [-13, -13, 3, 3], palm: [-8, -12, 4, 4], high: [-11, -20, 3, 5], wave: [-13, -18, 3, 4],
};
const BODYC = "#D27A5E", GLOVE = "#C0281B", GLOVE_L = "#E04A3A";

/** boxer kit drawn over the sprite (same box and transform as ClawdSprite): RUST headband, TEAL_D shorts and two red gloves.
 *  punchL / punchR 0..1 shoot that glove straight out sideways (the arm stretches to it). */
export const Boxer: React.FC<{ x: number; y: number; u: number; p: Pose; punchL?: number; punchR?: number; id?: string }> = ({ x, y, u, p, punchL = 0, punchR = 0, id }) => {
  const s = p.seat;
  const glove = (side: number, kind: string, dy: number, amt: number) => {
    const [ax, ay, aw, ah] = amt > 0.02 ? ARM.fwd : (ARM[kind] ?? ARM.side);
    const xx = side < 0 ? ax : -ax - aw;
    const gx = xx + 15 + (side < 0 ? -1 : aw - 3) + side * 6 * amt, gy = ay + (amt > 0.02 ? 0 : dy) + 22 - 0.5;
    const out: React.ReactNode[] = [];
    if (amt > 0.02) {   // stretched arm from the body edge to the glove
      const x0 = side < 0 ? gx + 3 : 24, x1 = side < 0 ? 6 : gx;
      out.push(<rect key="arm" x={Math.min(x0, x1)} y={gy + 1} width={Math.abs(x1 - x0)} height={2} fill={BODYC} />);
    }
    out.push(<rect key="g" x={gx} y={gy} width={4} height={4} fill={GLOVE} />, <rect key="gl" x={gx} y={gy} width={4} height={1} fill={GLOVE_L} />,
      <rect key="cf" x={side < 0 ? gx + 3 : gx} y={gy + 0.5} width={1} height={3} fill={INK} />);
    return <g key={"s" + side}>{out}</g>;
  };
  return (
    <svg width={30 * u} height={26 * u} viewBox="0 0 30 26" shapeRendering="crispEdges"
      style={{ position: "absolute", left: x - 15 * u, top: y - 22 * u + p.dy * u, overflow: "visible",
        transform: `scale(${p.sx}, ${p.sy}) skewX(${p.lean}deg)` + (p.rot ? ` rotate(${p.rot}deg)` : ""), transformOrigin: `${15 * u}px ${22 * u}px` }}>
      <g data-clawd="body" data-clawd-id={id}>
        <rect x={6} y={8 + s} width={18} height={1} fill={RUST} /><rect x={24} y={8 + s} width={2} height={1} fill={RUST} /><rect x={25} y={9 + s} width={2} height={1} fill={RUST} />
        <rect x={6} y={17 + s} width={18} height={1} fill={INK} /><rect x={6} y={18 + s} width={18} height={1} fill={TEAL_D} />
        {glove(-1, p.armL, p.armLy, punchL)}
        {glove(1, p.armR, p.armRy, punchR)}
      </g>
    </svg>
  );
};
/** frame px of a glove centre when fully punched (amt 1), for aiming: dir 1 = right glove */
export const gloveReach = (u: number) => 17 * u;   // glove centre y is feet - 9.5 u

// ---------------- the code wall: dark bricks, each with faint grey bars standing for lines of code (no code text) ----------------
export const WALL = { y0: 262, y1: 700, bw: 140, bh: 54 };
export const Wall: React.FC = () => {
  const rows = Math.ceil((WALL.y1 - WALL.y0) / WALL.bh);
  const out: React.ReactNode[] = [];
  for (let r = 0; r < rows; r++) {
    const off = r % 2 ? -WALL.bw / 2 : 0;
    for (let c = -1; c < 9; c++) {
      const x = CARD.x + off + c * WALL.bw, y = WALL.y0 + r * WALL.bh, k = r * 13 + c;
      const shade = ["#163F49", "#12363F", "#1A4652"][Math.floor(hash(k) * 3)];
      out.push(<div key={`b${r}_${c}`} style={{ position: "absolute", left: x + 3, top: y + 3, width: WALL.bw - 6, height: WALL.bh - 6, background: shade, borderRadius: 3 }}>
        <div style={{ position: "absolute", left: 14, top: 14, width: 40 + hash(k + 5) * 60, height: 7, borderRadius: 4, background: "rgba(245,247,246,0.13)" }} />
        <div style={{ position: "absolute", left: 14 + hash(k + 9) * 20, top: 29, width: 30 + hash(k + 7) * 50, height: 7, borderRadius: 4, background: "rgba(245,247,246,0.09)" }} />
      </div>);
    }
  }
  return <>
    <div style={{ position: "absolute", left: CARD.x, top: WALL.y0, width: CARD.w, height: G - WALL.y0, background: "#0A2A31" }} />
    {out}
  </>;
};

/** a jagged crack centred on (x, y); lit 0..1 glows EMBER */
export const Crack: React.FC<{ x: number; y: number; lit: number; k: number }> = ({ x, y, lit, k }) => {
  const pts: string[] = [];
  for (let i = 0; i <= 6; i++) pts.push(`${-48 + i * 16},${(i % 2 ? 9 : -9) * (0.6 + hash(k * 7 + i) * 0.8)}`);
  const d = "M " + pts.join(" L ");
  const br = `M ${-16} ${-6} L ${-24} ${-22} M ${16} ${6} L ${26} ${20}`;
  return (
    <svg width={140} height={80} viewBox="-70 -40 140 80" style={{ position: "absolute", left: x - 70, top: y - 40, overflow: "visible" }}>
      {lit > 0 && <path d={d} fill="none" stroke="#FFE9A8" strokeWidth={20} strokeOpacity={0.7 * lit} strokeLinejoin="round" />}
      <path d={d + " " + br} fill="none" stroke="#120A08" strokeWidth={7} strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  );
};

/** a marker flag: pole planted at (x, y) (the crack), pennant up and to the right. rot in deg about the base. */
export const FLAG_U = 8;
export const pennantCentre = (x: number, y: number, fu = FLAG_U): [number, number] => [x + 5.5 * fu, y - 8 * fu];
export const Flag: React.FC<{ x: number; y: number; rot?: number; s?: number; op?: number; tag?: boolean; u?: number }> = ({ x, y, rot = 0, s = 1, op = 1, tag = true, u = FLAG_U }) => {
  return (
    <svg data-clawd={tag ? "prop" : undefined} width={10 * u} height={11 * u} viewBox="0 0 10 11" shapeRendering="crispEdges"
      style={{ position: "absolute", left: x - 1 * u, top: y - 11 * u, overflow: "visible", opacity: op, transform: `rotate(${rot}deg) scale(${s})`, transformOrigin: `${1 * u}px ${11 * u}px` }}>
      <rect x={0.4} y={0} width={1.2} height={11} fill="#2B3A40" /><rect x={0.4} y={0} width={0.5} height={11} fill="#9AA3A6" />
      <rect x={1.6} y={0.6} width={8} height={5.4} fill={TEAL_D} />
      <rect x={1.6} y={1.1} width={7.5} height={4.4} fill={INK} /><rect x={1.6} y={1.1} width={7.5} height={0.8} fill={RUST} /><rect x={1.6} y={4.7} width={7.5} height={0.8} fill={RUST} />
      <rect x={5} y={2.1} width={1.1} height={1.6} fill={RUST} /><rect x={5} y={4} width={1.1} height={0.6} fill={RUST} />
    </svg>
  );
};

/** warning sheet printed by the scanner: white paper, EMBER warning triangle, a short title (34 px). Centred on (x, y). */
export const SHEET = { w: 372, h: 84 };
export const Sheet: React.FC<{ x: number; y: number; rot: number; title: string; s?: number; op?: number; tag?: boolean; w?: number }> = ({ x, y, rot, title, s = 1, op = 1, tag = false, w = SHEET.w }) => (
  <div data-clawd={tag ? "prop" : undefined} style={{ position: "absolute", left: x - w / 2, top: y - SHEET.h / 2, width: w, height: SHEET.h, borderRadius: 6, background: "#FBFAF6",
    boxShadow: "0 4px 0 #C9C2B8, 0 8px 16px rgba(0,0,0,0.3)", transform: `rotate(${rot}deg) scale(${s})`, opacity: op,
    display: "flex", alignItems: "center", gap: 12, padding: "0 14px", boxSizing: "border-box" }}>
    <svg width={46} height={42} viewBox="0 0 46 42" style={{ flexShrink: 0 }}>
      <path d="M23 3 L43 39 L3 39 Z" fill={EMBER} stroke={TEAL_D} strokeWidth={4} strokeLinejoin="round" />
      <rect x={21} y={14} width={4} height={13} fill={TEAL_D} /><rect x={21} y={30} width={4} height={4} fill={TEAL_D} />
    </svg>
    <div style={{ ...BODY, fontSize: 34, color: TEAL_D, whiteSpace: "nowrap", letterSpacing: -0.5 }}>{title}</div>
  </div>
);

/** heavy word pill (spoken keywords only) */
export const WordPill: React.FC<{ text: string; x: number; y: number; s: number; size?: number; bg?: string; color?: string; rot?: number; border?: string }> = ({ text, x, y, s, size = 44, bg = RUST, color = INK, rot = 0, border }) => (
  <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${s})`, background: bg, color, ...HEAVY, fontSize: size,
    lineHeight: 1, padding: `${size * 0.26}px ${size * 0.4}px`, borderRadius: size * 0.26, whiteSpace: "nowrap", border, boxShadow: "0 10px 22px rgba(0,0,0,0.35)" }}>{text}</div>
);

// ---------------------------------------------------------------- variations (v2 to v5) helpers
/** scene metrics for a beat that lays itself out from the panel: split card or the tall screen area */
export const lay = (panel: any) => {
  const scr = isScreen(panel), box = boxOf(panel);
  return { scr, box, G: scr ? 1150 : 800, u: scr ? 13 : 9, S: scr ? 1.3 : 1, X: (f: number) => box[0] + f * box[2], top: box[1] };
};
/** a ticked / crossed disc with a word under it (RIGHT? / WRONG? / GUILTY ...) */
export const Mark: React.FC<{ x: number; y: number; e: number; ok: boolean; word: string; s?: number }> = ({ x, y, e, ok, word, s = 1 }) => e <= 0.01 ? null : (
  <div data-clawd="prop" style={{ position: "absolute", left: x - 60, top: y - 60, width: 120, transform: `scale(${e * s})`, transformOrigin: "60px 60px" }}>
    <svg width={120} height={120} viewBox="-60 -60 120 120">
      <circle r={54} fill={ok ? RUST : TEAL_D} stroke={INK} strokeWidth={7} />
      {ok ? <path d="M -26 0 L -8 20 L 28 -20" fill="none" stroke={INK} strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" />
        : <path d="M -22 -22 L 22 22 M 22 -22 L -22 22" fill="none" stroke={EMBER} strokeWidth={13} strokeLinecap="round" />}
    </svg>
    <div style={{ position: "absolute", left: 60, top: 136, transform: "translate(-50%, -50%)", ...HEAVY, fontSize: 42, color: INK, whiteSpace: "nowrap", textShadow: `0 4px 0 ${TEAL_D}` }}>{word}</div>
  </div>
);
/** "???" over a head (x centre, y = top of the text) */
export const Qmarks: React.FC<{ x: number; y: number; e: number; t: number; s?: number }> = ({ x, y, e, t, s = 1 }) => e <= 0.01 ? null : (
  <div data-clawd="prop" style={{ position: "absolute", left: x - 90, top: y, width: 180, textAlign: "center", ...HEAVY, fontSize: 74 * s, color: EMBER, letterSpacing: 2,
    WebkitTextStroke: `3px ${TEAL_D}`, transform: `scale(${e}) translateY(${Math.sin(t * 9) * 4}px)`, transformOrigin: "90px 50px" }}>???</div>
);
/** gold REAL / GUILTY tag */
export const GoldTag: React.FC<{ x: number; y: number; t: number; at: number; text?: string; size?: number; rot?: number }> = ({ x, y, t, at, text = "REAL", size = 60, rot = -8 }) => {
  if (t < at) return null;
  const c = clamp((t - at) / (4 / 30)), sc = 2 - c;
  return <div data-clawd="prop" style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) rotate(${rot}deg) scale(${sc})`, opacity: clamp(c * 3),
    background: GOLD, color: TEAL_D, ...HEAVY, fontSize: size, lineHeight: 1, padding: `${size * 0.2}px ${size * 0.37}px ${size * 0.17}px`, borderRadius: 14, border: `6px solid ${TEAL_D}`, boxShadow: "0 10px 22px rgba(0,0,0,0.35)" }}>{text}</div>;
};
/** the real top finding (audit_rows.json): CRITICAL Login form database injection, FIX check the email safely */
export const FindingCard: React.FC<{ x: number; y: number; w?: number; s?: number; e: number; fixE: number }> = ({ x, y, w = 840, s = 1, e, fixE }) => e <= 0.01 ? null : (
  <div style={{ position: "absolute", left: x, top: y, width: w, transform: `scale(${(0.6 + 0.4 * e) * s})`, transformOrigin: "50% 0", opacity: clamp(e * 3),
    background: "#FFFFFF", borderRadius: 18, boxShadow: "0 14px 30px rgba(0,0,0,0.4)", padding: "16px 22px", boxSizing: "border-box", borderLeft: `12px solid ${GOLD}` }}>
    <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
      <div style={{ ...HEAVY, fontSize: 34, color: INK, background: "#C0281B", borderRadius: 10, padding: "6px 12px 5px" }}>CRITICAL</div>
      <div style={{ ...BODY, fontSize: 38, color: "#15212A", whiteSpace: "nowrap" }}>Login form database injection</div>
    </div>
    {fixE > 0.01 && <div style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 12, opacity: clamp(fixE * 3), transform: `translateY(${(1 - fixE) * 12}px)` }}>
      <div style={{ ...HEAVY, fontSize: 34, color: INK, background: RUST, borderRadius: 10, padding: "6px 14px 5px" }}>FIX</div>
      <div style={{ ...BODY, fontSize: 36, color: "#24343B" }}>check the email safely</div>
    </div>}
  </div>
);
/** a manila evidence folder with a red "!" tab (cx, cy = centre), w px wide */
export const Folder: React.FC<{ x: number; y: number; w?: number; rot?: number; op?: number; stamp?: string; stampE?: number; tag?: boolean }> = ({ x, y, w = 96, rot = 0, op = 1, stamp, stampE = 0, tag = true }) => {
  const u = w / 12;
  const R = (a: number, b: number, ww: number, h: number, f: string, k: string) => <rect key={k} x={a} y={b} width={ww} height={h} fill={f} />;
  return (
    <div data-clawd={tag ? "prop" : undefined} style={{ position: "absolute", left: x - 6 * u, top: y - 5 * u, width: 12 * u, height: 10 * u, transform: `rotate(${rot}deg)`, opacity: op }}>
      <svg width={12 * u} height={10 * u} viewBox="0 0 12 10" shapeRendering="crispEdges" style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        {R(0, 1, 12, 9, INK, "o")}{R(0.6, 0, 4.5, 1.5, INK, "to")}{R(1, 0.6, 3.5, 1.2, "#C9A15E", "tab")}
        {R(0.6, 1.6, 10.8, 7.8, "#D8B06A", "b")}{R(0.6, 1.6, 10.8, 0.8, "#E9C98A", "hl")}{R(0.6, 8.6, 10.8, 0.8, "#B48A48", "sh")}
        {R(5.3, 3, 1.4, 3.2, "#C0281B", "e1")}{R(5.3, 6.8, 1.4, 1.2, "#C0281B", "e2")}
      </svg>
      {stamp && stampE > 0.01 && <div style={{ position: "absolute", left: 6 * u, top: 5 * u, transform: `translate(-50%,-50%) rotate(-14deg) scale(${2 - clamp(stampE)})`, opacity: clamp(stampE * 3),
        ...HEAVY, fontSize: 34, lineHeight: 1, color: "#C0281B", border: "5px solid #C0281B", borderRadius: 8, padding: "4px 8px 2px", background: "rgba(255,250,240,0.85)", whiteSpace: "nowrap" }}>{stamp}</div>}
    </div>
  );
};
/** a finding as a pixel rock with a glowing "!" crack (sieve), or gold when real; (x, y) = centre, w px wide */
export const Rock: React.FC<{ x: number; y: number; w?: number; rot?: number; op?: number; gold?: number; crumble?: number; tag?: boolean }> = ({ x, y, w = 96, rot = 0, op = 1, gold = 0, crumble = 0, tag = true }) => {
  const u = w / 10, base = gold > 0.5 ? GOLD : "#8B8F8C", dark = gold > 0.5 ? "#A9781F" : "#5E625F", lite = gold > 0.5 ? "#F3D27A" : "#B3B7B3";
  const R = (a: number, b: number, ww: number, h: number, f: string, k: string) => <rect key={k} x={a} y={b} width={ww} height={h} fill={f} />;
  if (crumble > 0) {   // falls apart into grit
    return <>{[0, 1, 2, 3, 4, 5, 6, 7, 8].map((k) => {
      const gx = x + ((k % 3) - 1) * 2.4 * u + ((k * 37) % 7 - 3) * crumble * 6, gy = y + (Math.floor(k / 3) - 1) * 2.2 * u + crumble * crumble * 300 + (k % 4) * crumble * 30;
      return <div key={k} style={{ position: "absolute", left: gx - u, top: gy - u, width: 2 * u, height: 2 * u, background: k % 2 ? base : dark, opacity: op * (1 - crumble) }} />;
    })}</>;
  }
  return (
    <svg data-clawd={tag ? "prop" : undefined} width={10 * u} height={8 * u} viewBox="0 0 10 8" shapeRendering="crispEdges"
      style={{ position: "absolute", left: x - 5 * u, top: y - 4 * u, transform: `rotate(${rot}deg)`, opacity: op, overflow: "visible" }}>
      {R(2, 0, 6, 1, INK, "o1")}{R(1, 1, 8, 1, INK, "o2")}{R(0, 2, 10, 5, INK, "o3")}{R(1, 7, 8, 1, INK, "o4")}
      {R(2, 1, 6, 1, lite, "a")}{R(1, 2, 8, 5, base, "b")}{R(1, 2, 3, 1, lite, "c")}{R(1, 6, 8, 1, dark, "d")}
      {gold > 0.5 ? <>{R(3, 3, 1, 1, "#FFF6D8", "s1")}{R(6, 4, 1, 1, "#FFF6D8", "s2")}</> : <>{R(4.5, 2.6, 1, 2.4, EMBER, "e1")}{R(4.5, 5.4, 1, 0.9, EMBER, "e2")}</>}
    </svg>
  );
};
/** a bowling pin with a red "!" band; (x, y) = base centre, h px tall */
export const Pin: React.FC<{ x: number; y: number; h?: number; rot?: number; op?: number; tag?: boolean }> = ({ x, y, h = 110, rot = 0, op = 1, tag = true }) => {
  const u = h / 14;
  const R = (a: number, b: number, ww: number, hh: number, f: string, k: string) => <rect key={k} x={a} y={b} width={ww} height={hh} fill={f} />;
  return (
    <svg data-clawd={tag ? "prop" : undefined} width={8 * u} height={14 * u} viewBox="0 0 8 14" shapeRendering="crispEdges"
      style={{ position: "absolute", left: x - 4 * u, top: y - 14 * u, transform: `rotate(${rot}deg)`, transformOrigin: "50% 100%", opacity: op, overflow: "visible" }}>
      {R(2.5, 0, 3, 1, INK, "o1")}{R(1.5, 1, 5, 3, INK, "o2")}{R(2, 4, 4, 2, INK, "o3")}{R(1, 6, 6, 1, INK, "o4")}{R(0, 7, 8, 6, INK, "o5")}{R(1, 13, 6, 1, INK, "o6")}
      {R(3, 0.6, 2, 1, "#FBFAF6", "w1")}{R(2.2, 1.4, 3.6, 2.6, "#FBFAF6", "w2")}{R(2.6, 4, 2.8, 2, "#FBFAF6", "w3")}{R(1.6, 6.4, 4.8, 1, "#FBFAF6", "w4")}{R(0.6, 7.2, 6.8, 5.6, "#FBFAF6", "w5")}
      {R(2.6, 4.4, 2.8, 0.7, "#C0281B", "b1")}{R(2.6, 5.3, 2.8, 0.5, "#C0281B", "b2")}{R(3.5, 8.2, 1, 2.4, "#C0281B", "x1")}{R(3.5, 11.2, 1, 0.9, "#C0281B", "x2")}
      {R(0.6, 11.8, 6.8, 1, "#D8D3C8", "sh")}
    </svg>
  );
};
