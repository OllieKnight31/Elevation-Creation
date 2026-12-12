// r92_site (2026-12-11, clawd1211, reel 92 s6_holes / s7_raptor / s8_exploit). One beat file, `scene` picks the view.
// World: "building site plus vault" (the code is a brick wall). All positions are FRAME px in the split panel
// (x 50..1030, y 240..830). Costumes the shared kit does not have yet are drawn here as an overlay on the real
// ClawdSprite (same unit grid and transform): "detective" (fedora, khaki trench coat, torch) and "raptor" (green
// dinosaur hood with teeth, spikes and a tail). Everything Clawd wears or handles carries data-clawd for
// tools/clawd_bounds.py.
//   holes    s6: the wall, holes burst in one by one, each casts a monster shadow; Detective Clawd peeks, gets scared,
//            his torch shows tiny spiders in three; the last one hides a real monster (glowing eyes, shadow stays)
//   raptor   s7: the REAL Raptor GitHub page (presentwin, whole page fitted) with Raptor Clawd growing out of the GitHub
//            mark, stomping, a magnifier on "researchers", snapping a padlock in two on "break"
//   exploit  s8: padlocked hatches on the holes; Raptor Clawd tries a key in each, the last one clicks open (EXPLOIT
//            stamp), he patches it with a brick and holds out a "Fix ready" clipboard; a signature scribbles in
import React from "react";
import { Img, staticFile } from "remotion";
import { CustomProps } from "../../src/Section";
import { BODY, HEAVY, INK, RUST, EMBER, PEN, TEAL, TEAL_D, popT } from "../../kit";
import { ClawdSprite, Dust, placeClawd, P, Seg, Pose } from "../_shared/clawd";
import { PresentWinView, presentFit } from "../_shared/presentwin";
import { Costume92 } from "./costumes92";

export const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const ease = (p: number) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
export const R = (x: number, y: number, w: number, h: number, f: string, k?: string | number, op?: number) =>
  <rect key={k ?? `${x}-${y}-${w}-${h}-${f}`} x={x} y={y} width={w} height={h} fill={f} opacity={op} />;
export const PANEL = { x: 50, y: 240, w: 980, h: 590 };
export const GY = 790;                                     // ground line (feet) in the wall scenes
export const BRICK = "#B5451B", BRICK_HI = "#C9603A", MORTAR = "#7E2F12", DIRT = "#4A3428", DIRT_HI = "#5E4433";
export const G = { g: "#3E9B4F", d: "#2A6E38", l: "#5CC261" };          // raptor hood green (Ollie's pick)
export const KH = { c: "#C8A06A", d: "#A07C48" };                       // detective trench coat khaki
export const STEEL = "#9AA3A6", STEEL_D = "#5A6A70", GLOW = "#F6E27A";
export const kLin = (k: [number, number][] | undefined, t: number, d: number) => {
  if (!k || !k.length) return d; if (t <= k[0][0]) return k[0][1];
  for (let i = 1; i < k.length; i++) if (t < k[i][0]) { const a = k[i - 1], b = k[i]; return a[1] + (b[1] - a[1]) * (t - a[0]) / Math.max(1e-6, b[0] - a[0]); }
  return k[k.length - 1][1];
};
export const kStep = <T,>(k: [number, T][] | undefined, t: number, d: T): T => { let v = d; (k ?? []).forEach(([a, x]) => { if (t >= a) v = x; }); return v; };

// ---------------------------------------------------------------- costume overlay on the ClawdSprite grid
export const Costume: React.FC<{ x: number; y: number; u: number; p: Pose; kind: string; held?: string; torchOn?: boolean }> = ({ x, y, u, p, kind, held, torchOn }) => {
  const s = p.seat, els: React.ReactNode[] = [];
  if (kind === "raptor") {
    // tail behind (viewer's left), hood over the head, snout forward, teeth on the brim, spikes on top
    els.push(R(0, 17 + s, 6, 2, G.g, "t1"), R(-3, 18 + s, 3, 1, G.g, "t2"), R(-5, 19 + s, 2, 1, G.d, "t3"), R(1, 16 + s, 1, 1, G.d, "ts1"), R(3, 16 + s, 1, 1, G.d, "ts2"));
    els.push(R(5, 3 + s, 20, 6, G.g, "hd"), R(7, 3 + s, 8, 1, G.l, "hl"), R(5, 8 + s, 2, 5, G.g, "fl"), R(23, 8 + s, 2, 5, G.g, "fr"));
    els.push(R(8, 1 + s, 2, 2, G.d, "s1"), R(13, 0 + s, 2, 3, G.d, "s2"), R(18, 1 + s, 2, 2, G.d, "s3"));
    els.push(R(24, 4 + s, 5, 4, G.g, "sn"), R(24, 4 + s, 5, 1, G.l, "snl"), R(27, 5 + s, 1, 1, G.d, "ns"));
    els.push(R(8, 4 + s, 3, 2, GLOW, "e1"), R(10, 4 + s, 1, 2, TEAL_D, "p1"), R(18, 4 + s, 3, 2, GLOW, "e2"), R(20, 4 + s, 1, 2, TEAL_D, "p2"));
    for (let i = 0; i < 10; i++) els.push(R(6 + i * 2, 9 + s, 1, 1, INK, "tt" + i));
    els.push(R(24, 8 + s, 1, 1, INK, "st1"), R(26, 8 + s, 1, 1, INK, "st2"), R(28, 8 + s, 1, 1, INK, "st3"));
  }
  if (kind === "detective") {
    els.push(R(6, 14 + s, 6, 7, KH.c, "cl"), R(18, 14 + s, 6, 7, KH.c, "cr"), R(11, 14 + s, 1, 3, KH.d, "ll"), R(18, 14 + s, 1, 3, KH.d, "lr"));
    els.push(R(6, 17 + s, 18, 1, KH.d, "bt"), R(14, 17 + s, 2, 1, "#C9A227", "bk"), R(9, 19 + s, 1, 1, TEAL_D, "b1"), R(20, 19 + s, 1, 1, TEAL_D, "b2"));
    els.push(R(8, 1 + s, 14, 5, "#2B3A40", "cw"), R(13, 1 + s, 4, 1, "#1A262B", "dt"), R(8, 5 + s, 14, 1, RUST, "bd"), R(3, 6 + s, 24, 1, "#2B3A40", "br"), R(9, 2 + s, 3, 1, "#3E5058", "hh"));
  }
  const ay = 13 + p.armRy + s, up = p.armR === "up" || p.armR === "high";
  const hy = up ? 6 + p.armRy + s : ay;
  if (held === "torch") els.push(R(26, hy, 5, 2, "#2B3A40", "tb"), R(26, hy, 5, 1, "#3E5058", "tbh"), R(31, hy - 1, 1, 4, torchOn ? GLOW : STEEL, "tl"));
  if (held === "key") els.push(R(25, hy - 1, 3, 3, EMBER, "kb"), R(26, hy, 1, 1, TEAL_D, "kh"), R(28, hy, 5, 1, EMBER, "ks"), R(31, hy + 1, 1, 1, EMBER, "kt1"), R(33, hy + 1, 1, 1, EMBER, "kt2"));
  if (held === "lock") els.push(R(25, hy - 1, 6, 5, STEEL, "lb"), R(25, hy - 1, 6, 1, "#C0C7C9", "lbh"), R(27, hy + 1, 2, 2, TEAL_D, "lk"), R(26, hy - 4, 1, 3, STEEL_D, "ls1"), R(29, hy - 4, 1, 3, STEEL_D, "ls2"), R(26, hy - 4, 4, 1, STEEL_D, "ls3"));
  if (held === "tube") els.push(R(26, hy - 6, 3, 8, "#CFE8EE", "tg", 0.85), R(26, hy - 1, 3, 3, EMBER, "tl"), R(25, hy - 6, 5, 1, "#E8F4F6", "tr"));
  if (held === "pipette") els.push(R(27, hy - 6, 1, 7, "#CFE8EE", "pg"), R(26, hy - 9, 3, 3, RUST, "pb"), R(27, hy + 1, 1, 1, "#6FD08C", "pd"));
  if (held === "net") { els.push(R(26, hy, 8, 1, "#8A5A34", "nh"), R(34, hy - 5, 1, 7, INK, "n1"), R(40, hy - 5, 1, 7, INK, "n2"), R(34, hy - 5, 7, 1, INK, "n3"), R(34, hy + 1, 7, 1, INK, "n4"));
    for (let i = 0; i < 3; i++) els.push(R(36 + i * 2, hy - 4, 0.4, 5, "#C9D2D1", "nm" + i), R(35, hy - 3 + i * 2, 5, 0.4, "#C9D2D1", "nn" + i)); }
  if (held === "twig") els.push(R(24, hy, 11, 1, "#8A5A34", "tw"), R(30, hy - 1, 1, 1, "#8A5A34", "tk"), R(33, hy - 2, 1, 2, "#6FA04A", "tf"));
  if (held === "pen") els.push(R(27, hy - 7, 2, 7, RUST, "pnb"), R(27, hy - 8, 2, 1, INK, "pnc"), R(27.5, hy, 1, 2, TEAL_D, "pnn"));
  if (held === "hammer") els.push(R(27, hy - 6, 1, 8, "#8A5A34", "hmh"), R(25, hy - 8, 5, 3, STEEL_D, "hmd"), R(25, hy - 8, 5, 1, STEEL, "hmt"));
  return (
    <svg width={30 * u} height={26 * u} viewBox="0 0 30 26" shapeRendering="crispEdges"
      style={{ position: "absolute", left: x - 15 * u, top: y - 22 * u + p.dy * u, overflow: "visible",
        transform: `scale(${p.sx}, ${p.sy}) skewX(${p.lean}deg)` + (p.rot ? ` rotate(${p.rot}deg)` : ""), transformOrigin: `${15 * u}px ${22 * u}px` }}>
      <g data-clawd="prop">{els}</g>
    </svg>
  );
};

/** torch tip in frame px for a placed Clawd (matches the "torch" overlay above) */
export const torchTip = (x: number, y: number, u: number, p: Pose) => [x + (30 - 15) * u * p.sx, y - 22 * u + p.dy * u + ((p.armR === "fwd" ? 11 : 13) + 1 + p.armRy + p.seat) * u * p.sy] as [number, number];

export type Hero = { kind: "detective" | "raptor"; u?: number; rot?: [number, number][]; goggles?: [number, number][]; op?: [number, number][]; track: Seg[]; held?: [number, string][]; torch?: [number, number][]; sc?: [number, number][];
  shake?: [number, number][]; arms?: [number, string][]; carry?: { t0: number; t1: number; kind: string; fly?: { at: number; to: [number, number]; dur: number } }[];
  from?: number; until?: number };

export const placeHero = (h: Hero, t: number, toBox?: (q: P) => [number, number]) => {
  const tb = toBox ?? ((q: P): [number, number] => [q[0], q[1]]);
  const pl = placeClawd(h.track, t, tb);
  const s = kLin(h.sc, t, 1), u = (h.u ?? 8) * s;
  const sh = kLin(h.shake, t, 0), jit = sh > 0 ? Math.sin(t * 95) * sh : 0;
  const pose = { ...pl.pose };
  const arms = kStep(h.arms, t, "");
  if (arms) { pose.armL = arms; pose.armR = arms; }
  if (h.rot) pose.rot = kLin(h.rot, t, 0);
  return { ...pl, x: pl.x + jit, u, pose, tb };
};

export type Lay = { box: number[]; gy: number; k: number };
export const layOf = (p: any): Lay => ({ box: p.layout?.box ?? [PANEL.x, PANEL.y, PANEL.w, PANEL.h], gy: p.layout?.gy ?? GY, k: p.layout?.k ?? 1 });

export const HeroView: React.FC<{ h: Hero; t: number; toBox?: (q: P) => [number, number] }> = ({ h, t, toBox }) => {
  if ((h.from !== undefined && t < h.from) || (h.until !== undefined && t >= h.until)) return null;
  const q = placeHero(h, t, toBox);
  if (!q.visible) return null;
  const held = kStep(h.held, t, "");
  const builtin = held === "magnifier" ? held : undefined;
  const torchOn = kStep(h.torch, t, 0) > 0;
  const carry = (h.carry ?? []).filter((c) => t >= c.t0 && t < c.t1);
  const pose = { ...q.pose };
  if (carry.length && !(carry[0].fly && t >= carry[0].fly.at)) { pose.armL = "up"; pose.armR = "up"; }
  const op = kLin(h.op, t, 1);
  if (op <= 0.01) return null;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 0, height: 0, opacity: op }}>
      <Dust track={h.track} t={t} toBox={q.tb} u={q.u} />
      <ClawdSprite x={q.x} y={q.y} gy={q.gy} air={q.air} u={q.u} pose={pose} held={builtin} id={h.kind} goggles={kLin(h.goggles, t, 0)} />
      <Costume92 kind={h.kind} x={q.x} y={q.y} u={q.u} p={pose} id={h.kind} />
      {held && held !== "torch" && !builtin && <Costume x={q.x} y={q.y} u={q.u} p={pose} kind="none" held={held} torchOn={torchOn} />}
      {carry.map((c, k) => {
        const bw = 150 * q.u / 8, bh = 66 * q.u / 8;
        let cx = q.x, cy = q.y - 22 * q.u + pose.dy * q.u - bh / 2 - 4, rot = Math.sin(t * 9) * 2, sc = t < c.t0 + 0.08 ? 0.4 + 0.6 * ease(clamp((t - c.t0) / 0.08)) : 1;
        if (c.fly && t >= c.fly.at) { const f = ease(clamp((t - c.fly.at) / c.fly.dur)); cx += (c.fly.to[0] - cx) * f; cy += (c.fly.to[1] - cy) * f; rot = rot * (1 - f); sc = 1 - 0.1 * f; }
        return <div key={k} data-clawd="prop" style={{ position: "absolute", left: cx - bw / 2, top: cy - bh / 2, width: bw, height: bh, background: "#E8875A", border: `5px solid ${TEAL_D}`, boxSizing: "border-box", borderRadius: 4,
          boxShadow: `inset 0 8px 0 #F2A57E, 0 8px 16px rgba(0,0,0,0.35)`, transform: `rotate(${rot}deg) scale(${sc})` }} />;
      })}
    </div>
  );
};

// ---------------------------------------------------------------- the brick wall world
export const Wall: React.FC<{ children?: React.ReactNode; L?: Lay }> = ({ children, L }) => {
  const [x, y, w, h] = L?.box ?? [PANEL.x, PANEL.y, PANEL.w, PANEL.h], GY = L?.gy ?? 790, kk = L?.k ?? 1, bw = 98 * kk, bh = 46 * kk, rows: React.ReactNode[] = [];
  for (let r = 0; r * bh < GY - y + bh; r++) {
    const off = r % 2 ? -bw / 2 : 0;
    for (let c = -1; c * bw < w + bw; c++) {
      const bx = x + off + c * bw, by = y + r * bh;
      rows.push(<g key={`${r}-${c}`}><rect x={bx + 3 * kk} y={by + 3 * kk} width={bw - 6 * kk} height={bh - 6 * kk} fill={BRICK} /><rect x={bx + 3 * kk} y={by + 3 * kk} width={bw - 6 * kk} height={5 * kk} fill={BRICK_HI} />
        <rect x={bx + 3 * kk} y={by + bh - 7 * kk} width={bw - 6 * kk} height={4 * kk} fill="#9A3A16" /></g>);
    }
  }
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, borderRadius: 22, overflow: "hidden", boxShadow: "0 10px 30px rgba(0,0,0,0.25)" }}>
      <svg width={1080} height={1920} style={{ position: "absolute", left: -x, top: -y }} shapeRendering="crispEdges">
        <rect x={x} y={y} width={w} height={GY - y} fill={MORTAR} />
        {rows}
        <rect x={x} y={GY} width={w} height={y + h - GY} fill={DIRT} />
        <rect x={x} y={GY} width={w} height={6} fill={DIRT_HI} />
        {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((k) => <rect key={k} x={x + 40 + k * 118} y={GY + 16 * kk + (k % 3) * 6 * kk} width={10 * kk} height={6 * kk} fill="#6E5442" />)}
      </svg>
      <div style={{ position: "absolute", left: -x, top: -y, width: 1080, height: 1920 }}>{children}</div>
    </div>
  );
};

// a broken hole in the wall: dark opening with stepped (pixel) edges and a rim of broken brick; centre (cx, cy)
export const HW = 136, HH = 124;
export const HoleShape: React.FC<{ cx: number; cy: number; s: number; lit?: number; k?: number; children?: React.ReactNode }> = ({ cx, cy, s, lit = 0, k = 1, children }) => {
  if (s <= 0.01) return null;
  const st = 12, pts = `${-HW / 2 + st},${-HH / 2} ${HW / 2 - st * 2},${-HH / 2} ${HW / 2 - st * 2},${-HH / 2 + st} ${HW / 2 - st},${-HH / 2 + st} ${HW / 2 - st},${-HH / 2 + st * 2} ${HW / 2},${-HH / 2 + st * 2} ${HW / 2},${HH / 2 - st} ${HW / 2 - st},${HH / 2 - st} ${HW / 2 - st},${HH / 2} ${-HW / 2 + st * 2},${HH / 2} ${-HW / 2 + st * 2},${HH / 2 - st} ${-HW / 2},${HH / 2 - st} ${-HW / 2},${-HH / 2 + st} ${-HW / 2 + st},${-HH / 2 + st}`;
  return (
    <div style={{ position: "absolute", left: cx, top: cy, width: 0, height: 0, transform: `scale(${s * k})` }}>
      <svg width={HW + 40} height={HH + 40} viewBox={`${-HW / 2 - 20} ${-HH / 2 - 20} ${HW + 40} ${HH + 40}`} style={{ position: "absolute", left: -HW / 2 - 20, top: -HH / 2 - 20, overflow: "visible" }} shapeRendering="crispEdges">
        <polygon points={pts} fill="#5E2410" transform="translate(6 6)" />
        <polygon points={pts} fill="#0B1A20" />
        {lit > 0 && <polygon points={pts} fill={GLOW} opacity={0.42 * lit} />}
        <rect x={-HW / 2 - 14} y={-HH / 2 - 8} width={22} height={14} fill={BRICK_HI} /><rect x={HW / 2 - 6} y={HH / 2 - 10} width={20} height={12} fill={BRICK_HI} />
      </svg>
      {children}
    </div>
  );
};

// pixel monster silhouettes (16 wide), # = shadow
export const MON: string[][] = [[
  "..#..........#..", "..##........##..", "...##......##...", "....########....", "...##########...", "..####.##.####..", "..############..",
  "#.############.#", "##.##########.##", ".##.##....##.##.", "..##.#.##.#.##..", "....##########..", "...############.", "..##############",
  "..##############", "...############.", "....##########..", "....###....###..", "...####....####.", "...####....####."],
[ ".#....######....", ".##..########...", "..#.##########..", "...####..##..###", "..#############.", ".###.#.#.#.#.##.", ".###...........#", ".###.#.#.#.#.##.",
  "..##############", "#..############.", "##..##########..", ".##.##########..", "..############..", "...###########..", "...##.##.##.##..", "..##..##..##..##",
  ".##...##..##...#", "##....##...##...", "#.....#.....#...", ".....##.....##.."]];
export const Monster: React.FC<{ k: number; flip: boolean; cx: number; base: number; px: number; sy: number; sx: number; op: number }> = ({ k, flip, cx, base, px, sy, sx, op }) => {
  const m = MON[k % MON.length], W = 16, H = m.length;
  const cells: React.ReactNode[] = [];
  m.forEach((row, j) => row.split("").forEach((c, i) => { if (c === "#") cells.push(<rect key={`${i}-${j}`} x={flip ? W - 1 - i : i} y={j} width={1.02} height={1.02} fill="#0B1A20" />); }));
  return (
    <svg width={W * px} height={H * px} viewBox={`0 0 ${W} ${H}`} shapeRendering="crispEdges"
      style={{ position: "absolute", left: cx - (W * px) / 2, top: base - H * px, opacity: op, transform: `scale(${sx}, ${sy})`, transformOrigin: "50% 100%", overflow: "visible" }}>{cells}</svg>
  );
};

export const Spider: React.FC<{ cx: number; top: number; drop: number; t: number }> = ({ cx, top, drop, t }) => {
  const y = top + 14 + drop * 34, wig = Math.floor(t * 12) % 2;
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }} shapeRendering="crispEdges">
      <rect x={cx - 1} y={top} width={2} height={y - top} fill="#E8E2D6" opacity={0.8} />
      <g transform={`translate(${cx - 18} ${y})`}>
        {[0, 1, 2].map((i) => <g key={i}><rect x={0} y={2 + i * 5 + (wig && i === 1 ? 1 : 0)} width={10} height={3} fill="#1A262B" /><rect x={26} y={2 + i * 5 + (!wig && i === 1 ? 1 : 0)} width={10} height={3} fill="#1A262B" /></g>)}
        <rect x={9} y={0} width={18} height={18} fill="#1A262B" /><rect x={12} y={5} width={4} height={4} fill={INK} /><rect x={20} y={5} width={4} height={4} fill={INK} />
        <rect x={13} y={6} width={2} height={2} fill="#141414" /><rect x={21} y={6} width={2} height={2} fill="#141414" />
      </g>
    </svg>
  );
};

// ---------------------------------------------------------------- s6: scary shadows
const HolesScene: React.FC<{ t: number; p: any }> = ({ t, p }) => {
  const holes: any[] = p.holes, L = layOf(p), K = L.k;
  const hero: Hero = p.hero;
  const q = placeHero(hero, t);
  const beamTo = kStep<number>(p.beam, t, -1);
  const torchOn = kStep(hero.torch, t, 0) > 0 && beamTo >= 0;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
      <Wall L={L}>
        {holes.map((h, k) => {
          // the monster shadow: rises out of the hole on `riseAt`, lunges on `scaryAt`, shrinks to nothing when lit (spider), or stays
          if (h.riseAt === undefined || t < h.riseAt) return null;
          const r = ease(clamp((t - h.riseAt) / 0.16));
          const lunge = p.scaryAt !== undefined && t >= p.scaryAt ? 1 + 0.12 * Math.max(0, Math.sin(Math.min(1, (t - p.scaryAt) / 0.2) * Math.PI)) + 0.04 * Math.sin((t - p.scaryAt) * 30) * (h.real ? 1 : 0.5) : 1;
          const shrink = h.litAt !== undefined && t >= h.litAt && !h.real ? ease(clamp((t - h.litAt) / 0.12)) : 0;
          const grow = h.real && h.litAt !== undefined && t >= h.litAt ? 1 + 0.15 * popT(t, h.litAt, 300, 12) : 1;
          return <Monster key={k} k={k} flip={k % 2 === 1} cx={h.x} base={h.y - (HH / 2 - 10) * K} px={h.px ?? 15} sy={r * lunge * (1 - shrink) * grow * (h.tall ?? 1)} sx={(0.7 + 0.3 * r) * lunge * grow} op={0.78 * (1 - shrink)} />;
        })}
        {holes.map((h, k) => {
          const s = t < h.at ? 0 : popT(t, h.at, 320, 13);
          const lit = h.litAt !== undefined && t >= h.litAt && beamTo === k ? 1 : 0;
          return (
            <React.Fragment key={k}>
              <HoleShape cx={h.x} cy={h.y} s={s} lit={lit} k={K} />
              {h.litAt !== undefined && t >= h.litAt && !h.real && <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: `scale(${K})`, transformOrigin: `${h.x}px ${h.y - HH * K / 2}px` }}><Spider cx={h.x + 8} top={h.y - HH * K / 2 + 4} drop={ease(clamp((t - h.litAt) / 0.18))} t={t} /></div>}
              {h.real && h.litAt !== undefined && t >= h.litAt && (() => {
                const e = popT(t, h.litAt, 320, 12), bl = Math.floor((t - h.litAt) * 30) % 18 === 9;
                return <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, transform: `scale(${K})`, transformOrigin: `${h.x}px ${h.y}px` }} shapeRendering="crispEdges">
                  {[-26, 14].map((dx) => <g key={dx} transform={`translate(${h.x + dx} ${h.y - 10})`}><rect x={0} y={bl ? 8 : 0} width={22 * e} height={bl ? 4 : 20} fill={EMBER} /><rect x={8} y={bl ? 8 : 6} width={6 * e} height={bl ? 2 : 8} fill="#3A0E04" /></g>)}
                  <rect x={h.x - 30} y={h.y + 22} width={60 * e} height={8} fill={INK} opacity={0.9} />
                  {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={h.x - 30 + i * 12} y={h.y + 30} width={6} height={8 * e} fill={INK} opacity={0.9} />)}
                </svg>;
              })()}
              {/* crumbs on the burst */}
              {t >= h.at && t < h.at + 0.3 && [0, 1, 2, 3, 4].map((i) => {
                const c = (t - h.at) / 0.3, ang = (i / 5) * Math.PI * 2 + k;
                return <div key={"c" + i} style={{ position: "absolute", left: h.x + Math.cos(ang) * (70 + 70 * c), top: h.y + Math.sin(ang) * (50 + 60 * c) + 120 * c * c, width: 14, height: 10, background: BRICK_HI, opacity: 1 - c }} />;
              })}
            </React.Fragment>
          );
        })}
        {torchOn && q.visible && (() => {
          const [tx, ty] = torchTip(q.x, q.y, q.u, q.pose), h = holes[beamTo];
          const swing = p.beamSwing ? ease(clamp((t - kStep<number>(p.beamSwing, t, -9)) / 0.08)) : 1;
          const prev = holes[Math.max(0, beamTo - 1)], hx = prev.x + (h.x - prev.x) * swing;
          return <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
            <polygon points={`${tx},${ty - 8 * K} ${hx - (HW / 2 - 4) * K},${h.y - (HH / 2 - 6) * K} ${hx + (HW / 2 - 4) * K},${h.y + (HH / 2 - 6) * K} ${tx},${ty + 8 * K}`} fill={GLOW} opacity={0.32} />
          </svg>;
        })()}
      </Wall>
      <HeroView h={hero} t={t} />
    </div>
  );
};

// ---------------------------------------------------------------- s7: the real Raptor page, Raptor Clawd stomping on it
export const RaptorScene: React.FC<{ t: number; p: any }> = ({ t, p }) => {
  const box = p.box ?? [50, 240, 980, 590];
  const Gf = presentFit(box, p.sw, p.sh, p.bar ?? 56);
  const toBox = (q: P): [number, number] => q[2] === "page" ? [Gf.x + q[0] * Gf.z, Gf.y + Gf.bar + q[1] * Gf.z] : [q[0], q[1]];
  // page shake on each big stomp
  const sh = (p.stomps ?? []).reduce((a: number, s: number) => { const d = t - s; return d >= 0 && d < 0.2 ? a + Math.sin(d * 80) * 7 * (1 - d / 0.2) : a; }, 0);
  const brk = p.breakAt;
  const q = placeHero(p.hero, t, toBox);
  const PC: Record<string, string[]> = { lock: [STEEL, "#C0C7C9", TEAL_D, STEEL_D], tube: ["#CFE8EE", "#E8F4F6", EMBER, "#CFE8EE"], twig: ["#8A5A34", "#A8744A", "#6FA04A", "#8A5A34"],
    brick: ["#E8875A", "#F2A57E", MORTAR, "#E8875A"] };
  const pcol = PC[p.breakKind ?? "lock"];
  const fl = p.floor;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
      {fl && <Wall L={{ box: fl.box, gy: fl.gy, k: fl.k ?? 1.2 }} />}
      <div style={{ position: "absolute", left: 0, top: sh, width: 1080, height: 1920 }}><PresentWinView t={t} p={{ ...p, box, actors: undefined }} /></div>
      {p.egg && t >= p.egg.at && (() => {
        const e = p.egg, u = e.u ?? 10, crack = t >= e.crackAt, burst = t >= e.burstAt, c = burst ? clamp((t - e.burstAt) / 0.35) : 0;
        const wob = !burst && crack ? Math.sin((t - e.crackAt) * 60) * 4 : 0;
        if (c >= 1) return null;
        return <svg data-clawd="prop" width={14 * u} height={18 * u} viewBox="0 0 14 18" shapeRendering="crispEdges" style={{ position: "absolute", left: e.x - 7 * u, top: e.y - 18 * u, overflow: "visible", transform: `rotate(${wob}deg)`, transformOrigin: "50% 100%", opacity: 1 - c }}>
          <g transform={burst ? `translate(${-6 * c} ${-6 * c + 20 * c * c}) rotate(${-40 * c} 7 9)` : undefined}>{R(3, 0, 8, 2, INK, "a")}{R(1, 2, 12, 7, INK, "b")}{R(4, 3, 2, 2, G.g, "s1")}{R(9, 5, 2, 2, G.g, "s2")}</g>
          <g transform={burst ? `translate(${6 * c} ${4 * c + 20 * c * c}) rotate(${30 * c} 7 12)` : undefined}>{R(0, 9, 14, 6, INK, "c")}{R(2, 15, 10, 3, INK, "d")}{R(3, 11, 2, 2, G.g, "s3")}{R(10, 12, 2, 2, G.g, "s4")}</g>
          {crack && !burst && <g>{[[1, 8], [3, 10], [5, 8], [7, 10], [9, 8], [11, 10]].map(([x, y], i) => <rect key={i} x={x} y={y} width={2} height={1} fill={TEAL_D} />)}</g>}
        </svg>;
      })()}
      {(p.poofs ?? []).filter((f: any) => t >= f.at && t < f.at + 0.35).map((f: any, i: number) => {
        const c = (t - f.at) / 0.35, s0 = f.s ?? 1;
        return <div key={"pf" + i} style={{ position: "absolute", left: 0, top: 0 }}>{[0, 1, 2, 3, 4, 5, 6, 7].map((k) => { const a = k / 8 * Math.PI * 2, d = (20 + 110 * c) * s0, z = (34 - 20 * c) * s0;
          return <div key={k} style={{ position: "absolute", left: f.x + Math.cos(a) * d - z / 2, top: f.y + Math.sin(a) * d * 0.6 - z / 2, width: z, height: z, borderRadius: "50%", background: "#E8DFD2", opacity: 0.9 * (1 - c) }} />; })}</div>;
      })}
      <HeroView h={p.hero} t={t} toBox={toBox} />
      {brk !== undefined && t >= brk && t < brk + 0.36 && q.visible && (() => {
        const c = (t - brk) / 0.6, u = q.u, hx = q.x + 13 * u, hy = q.y - 22 * u + (6 + q.pose.armRy) * u, ps = u / 8;
        const pc = [[-1, -1.2, -20], [1.2, -0.9, 25], [0.4, -1.5, 60]];
        return <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }} shapeRendering="crispEdges">
          {pc.map(([vx, vy, rot], i) => {
            const px = hx + vx * (p.breakDir ?? 1) * (p.breakReach ?? 220) * c * ps,   // fixpass1211: breakReach (optional; v4 screen keeps the pieces out of the button column)
              py = hy + vy * 260 * c * ps + 700 * c * c * ps;
            return <g key={i} data-clawd="prop" transform={`translate(${px} ${py}) rotate(${rot * c * 4}) scale(${ps})`} opacity={c > 0.42 ? Math.max(0, (0.6 - c) / 0.18) : 1}>
              {i === 2 ? <><rect x={-12} y={-20} width={8} height={24} fill={pcol[3]} /><rect x={-12} y={-20} width={24} height={8} fill={pcol[3]} /></> : <><rect x={-20} y={-14} width={40} height={30} fill={pcol[0]} /><rect x={-20} y={-14} width={40} height={6} fill={pcol[1]} /><rect x={i ? -20 : 8} y={-2} width={12} height={12} fill={pcol[2]} /></>}
            </g>;
          })}
          {c < 0.3 && [0, 1, 2, 3, 4, 5].map((i) => { const a = i / 6 * Math.PI * 2, d = 30 + 150 * c; return <rect key={"s" + i} x={hx + Math.cos(a) * d - 6} y={hy + Math.sin(a) * d - 6} width={12} height={12} fill={EMBER} opacity={1 - c / 0.3} />; })}
        </svg>;
      })()}
    </div>
  );
};

// ---------------------------------------------------------------- s8: keys, the EXPLOIT stamp, the brick, the clipboard
export const Hatch: React.FC<{ h: any; t: number; tries: number[]; openAt?: number; patchAt?: number; failAt?: number }> = ({ h, t, openAt, patchAt, failAt }) => {
  const patched = patchAt !== undefined && t >= patchAt;
  if (patched) {
    const e = popT(t, patchAt!, 340, 12);
    return (
      <div style={{ position: "absolute", left: h.x - HW / 2 - 6, top: h.y - HH / 2 - 6, width: HW + 12, height: HH + 12, transform: `scale(${1.25 - 0.25 * e})` }}>
        <svg width={HW + 12} height={HH + 12} shapeRendering="crispEdges">
          <rect x={0} y={0} width={HW + 12} height={HH + 12} fill={MORTAR} />
          {[0, 1, 2].map((r) => [0, 1].map((c) => <g key={`${r}-${c}`}><rect x={4 + c * 72 - (r % 2) * 30} y={4 + r * 44} width={66} height={38} fill="#E8875A" /><rect x={4 + c * 72 - (r % 2) * 30} y={4 + r * 44} width={66} height={5} fill="#F2A57E" /></g>))}
          {[0, 1, 2].map((r) => <rect key={"x" + r} x={4 + 144 - (r % 2) * 30} y={4 + r * 44} width={66} height={38} fill="#E8875A" />)}
        </svg>
      </div>
    );
  }
  const open = openAt !== undefined && t >= openAt ? ease(clamp((t - openAt) / 0.14)) : 0;
  const fail = failAt !== undefined && t >= failAt && t < failAt + 0.25 ? Math.sin((t - failAt) * 70) * 5 * (1 - (t - failAt) / 0.25) : 0;
  return (
    <div style={{ position: "absolute", left: h.x - HW / 2, top: h.y - HH / 2, width: HW, height: HH }}>
      {/* iron door, swings open to the left (perspective squash) */}
      <div style={{ position: "absolute", left: 0, top: 0, width: HW, height: HH, background: "#2B3A40", border: `6px solid #1A262B`, boxSizing: "border-box", transformOrigin: "0 50%", transform: `scaleX(${1 - 0.82 * open})` }}>
        {[0, 1, 2].map((i) => <div key={i} style={{ position: "absolute", left: 0, right: 0, top: 18 + i * 34, height: 6, background: "#3E5058" }} />)}
      </div>
      {/* padlock on the door's right edge */}
      <div data-clawd="prop" style={{ position: "absolute", left: HW - 46 + fail, top: HH / 2 + 2, width: 52, height: 64, transform: open ? `translate(${-30 * open}px, ${40 * open * open}px) rotate(${-40 * open}deg)` : undefined, opacity: 1 - clamp((open - 0.7) / 0.3) }}>
        <svg width={52} height={64} viewBox="0 0 13 16" shapeRendering="crispEdges">
          <rect x={3} y={0 - (open > 0 ? 2 : 0)} width={7} height={1} fill={STEEL_D} /><rect x={2} y={1 - (open > 0 ? 2 : 0)} width={1} height={6} fill={STEEL_D} /><rect x={10} y={1} width={1} height={6} fill={STEEL_D} />
          <rect x={0} y={6} width={13} height={10} fill={STEEL} /><rect x={0} y={6} width={13} height={2} fill="#C0C7C9" /><rect x={5} y={9} width={3} height={3} fill={TEAL_D} /><rect x={6} y={12} width={1} height={2} fill={TEAL_D} />
        </svg>
      </div>
      {failAt !== undefined && t >= failAt && t < failAt + 0.4 && (
        <svg width={60} height={60} viewBox="0 0 10 10" style={{ position: "absolute", left: HW - 50, top: -8, transform: `scale(${popT(t, failAt, 340, 14)})` }} shapeRendering="crispEdges">
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <g key={i}><rect x={1 + i} y={1 + i} width={2} height={2} fill={RUST} /><rect x={7 - i} y={1 + i} width={2} height={2} fill={RUST} /></g>)}
        </svg>
      )}
    </div>
  );
};

const ExploitScene: React.FC<{ t: number; p: any }> = ({ t, p }) => {
  const holes: any[] = p.holes, hero: Hero = p.hero, L = layOf(p), K = L.k;
  const cb = p.clip;                                   // clipboard {at, x, y, w, h, signAt, tickAt}
  const cbE = cb && t >= cb.at ? popT(t, cb.at, 300, 15) : 0;
  const st = p.stamp;                                  // {at, hole}
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
      <Wall L={L}>
        {holes.map((h, k) => (
          <React.Fragment key={k}>
            {p.shadow && h.real && h.openAt !== undefined && t >= h.openAt && (() => {
              const r = ease(clamp((t - h.openAt) / 0.16)), gone = h.patchAt !== undefined && t >= h.patchAt ? ease(clamp((t - h.patchAt) / 0.12)) : 0;
              const wob = 1 + 0.03 * Math.sin((t - h.openAt) * 24);
              return gone >= 1 ? null : <Monster k={0} flip={false} cx={h.x} base={h.y - (HH / 2 - 10) * K} px={p.shadow.px} sy={r * (p.shadow.tall ?? 1.3) * wob * (1 - gone)} sx={(0.7 + 0.3 * r) * wob} op={0.8 * (1 - gone)} />;
            })()}
            <HoleShape cx={h.x} cy={h.y} s={1} k={K} />
            {h.real && h.openAt !== undefined && t >= h.openAt && !(h.patchAt !== undefined && t >= h.patchAt) && (
              <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, transform: `scale(${K})`, transformOrigin: `${h.x}px ${h.y}px` }} shapeRendering="crispEdges">
                {[-26, 14].map((dx) => <g key={dx} transform={`translate(${h.x + dx - 18} ${h.y - 10})`}><rect x={0} y={0} width={22} height={20} fill={EMBER} /><rect x={8} y={6} width={6} height={8} fill="#3A0E04" /></g>)}
              </svg>
            )}
            <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: `scale(${K})`, transformOrigin: `${h.x}px ${h.y}px` }}><Hatch h={h} t={t} tries={[]} openAt={h.openAt} patchAt={h.patchAt} failAt={h.failAt} /></div>
            {h.patchAt !== undefined && t >= h.patchAt && t < h.patchAt + 0.35 && [0, 1, 2, 3, 4, 5].map((i) => {
              const c = (t - h.patchAt) / 0.35, a = (i / 6) * Math.PI * 2;
              return <div key={"d" + i} style={{ position: "absolute", left: h.x + Math.cos(a) * (80 + 80 * c) - 14, top: h.y + Math.sin(a) * (60 + 60 * c) - 14, width: 28 + 20 * c, height: 28 + 20 * c, borderRadius: "50%", background: "#E8DFD2", opacity: 0.8 * (1 - c) }} />;
            })}
          </React.Fragment>
        ))}
        {st && t >= st.at && !(holes[st.hole].patchAt !== undefined && t >= holes[st.hole].patchAt) && (() => {
          const h = holes[st.hole], c = clamp((t - st.at) / 0.12), sc = 2 - ease(c);
          return <div style={{ position: "absolute", left: st.x - 170, top: st.y - 52, width: 340, height: 104, border: `8px solid ${RUST}`, borderRadius: 12, boxSizing: "border-box", background: "rgba(245,247,246,0.92)",
            display: "flex", alignItems: "center", justifyContent: "center", ...HEAVY, fontSize: 60, letterSpacing: 2, color: RUST, transform: `rotate(-7deg) scale(${sc * (st.k ?? 1)})`, opacity: clamp(c * 4) }}>EXPLOIT</div>;
        })()}
      </Wall>
      {cb && cbE > 0.01 && (
        <div data-clawd="prop" style={{ position: "absolute", left: cb.x, top: cb.y, width: cb.w, height: cb.h, transform: `translateY(${(1 - cbE) * 50}px) scale(${0.85 + 0.13 * cbE}) rotate(${-2 * cbE}deg)`, transformOrigin: "50% 100%", opacity: clamp(cbE * 3) }}>
          <div style={{ position: "absolute", inset: 0, borderRadius: 20, background: "#8A5A34", boxShadow: "0 14px 30px rgba(0,0,0,0.45)" }} />
          <div style={{ position: "absolute", left: 22, top: 40, right: 22, bottom: 22, background: "#FBF8F2", borderRadius: 8, padding: "28px 34px", boxSizing: "border-box" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <svg width={56} height={56} viewBox="0 0 20 20"><circle cx={10} cy={10} r={9.5} fill={RUST} /><path d="M5.5 10.3 L8.6 13.2 L14.6 6.9" fill="none" stroke={INK} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" /></svg>
              <div style={{ ...HEAVY, fontSize: 60, color: TEAL_D, lineHeight: 1 }}>FIX READY</div>
            </div>
            <div style={{ ...BODY, fontSize: 40, color: "#33464B", marginTop: 26, lineHeight: 1.15 }}>{cb.line1}</div>
            <div style={{ ...BODY, fontWeight: 800, fontSize: 48, color: TEAL_D, marginTop: 6, lineHeight: 1.1, whiteSpace: "nowrap" }}>{cb.line2}</div>
            <div style={{ position: "absolute", left: 34, right: 34, bottom: 34 }}>
              <div style={{ ...BODY, fontSize: 34, color: "#4A5A60" }}>Sign off</div>
              <div style={{ height: 4, background: TEAL_D, marginTop: 64 }} />
            </div>
            {/* the signature scribbles itself in */}
            <svg width={cb.w - 44} height={110} viewBox="0 0 400 100" style={{ position: "absolute", left: 40, bottom: 30, overflow: "visible" }}>
              {(() => {
                const d = "M 30 70 C 50 20, 70 20, 66 64 C 64 84, 90 40, 110 44 C 124 48, 108 76, 132 66 C 150 58, 160 30, 176 40 C 190 50, 178 74, 200 64 C 226 52, 236 36, 252 48 C 262 56, 250 72, 276 60 L 330 46";
                const L = 520, k = cb.signAt !== undefined ? clamp((t - cb.signAt) / (cb.signDur ?? 0.3)) : 0;
                return <path d={d} fill="none" stroke={PEN} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={L} strokeDashoffset={L * (1 - k)} />;
              })()}
            </svg>
            {cb.tickAt !== undefined && t >= cb.tickAt && (
              <svg width={70} height={70} viewBox="0 0 20 20" style={{ position: "absolute", right: 26, bottom: 54, transform: `scale(${popT(t, cb.tickAt, 340, 13)})` }}>
                <circle cx={10} cy={10} r={9.5} fill={RUST} /><path d="M5.5 10.3 L8.6 13.2 L14.6 6.9" fill="none" stroke={INK} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" /></svg>
            )}
          </div>
          <div style={{ position: "absolute", left: cb.w / 2 - 80, top: -16, width: 160, height: 50, borderRadius: 10, background: STEEL, border: `4px solid ${STEEL_D}`, boxSizing: "border-box" }} />
        </div>
      )}
      <HeroView h={hero} t={t} />
    </div>
  );
};

const R92Site: React.FC<CustomProps> = ({ t, props }) => {
  const p = props ?? {};
  if (t < (p.at ?? 0) || (p.until !== undefined && t >= p.until)) return null;
  switch (p.scene) {
    case "holes": return <HolesScene t={t} p={p} />;
    case "raptor": return <RaptorScene t={t} p={p} />;
    case "exploit": return <ExploitScene t={t} p={p} />;
  }
  return null;
};
export default R92Site;
