// Clawd entrances (2026-12-10): the opening pop in of the pixel Claude character, a different setting each reel.
// Use: {"type": "custom", "name": "_shared/clawd_entrance", "at": 0.2, "props": {"variant": "car", "at": 0.2, "x": 760, "y": 800}}
// Props (frame px, output seconds):
//   variant  car | moto | plane | rocket | skate | parachute | surf | hammock | lean
//   at       start time (default the item's start), x / y = where he settles (feet), y is the ground line
//   dir      1 = comes in from the left (default), -1 from the right (everything mirrors)
//   end      "settle" (default: he stays, idling, until the item's `until`) or "exit" (he leaves the panel)
//   u        pixel size in px (default 5), banner = plane banner text (a reel keyword), planeY = plane altitude
//   a, b     hammock anchors [x, y] in FRAME px (window corners, UI edges), sag in px
//   hook     {x, y, w, h} the hook text block he leans on (lean variant), side "right" | "left" of it
//   clip     [y0, y1] vertical band he may draw in (default the top panel 240 to 830, never the face)
//   speed    plays the gag faster (default 1; sound offsets divide by it)
//   idle     what he does after settling: any clawd hold pose (default "idle"), mood = his settled mood
//   act      (2026-12-10 final1210) the finale: {t, x, y, taps?, dur?, h?, mood?, emote?} in output s / FRAME px. At t he leaps
//            off whatever he rides (the vehicle carries on and leaves without him) and lands at x, y (feet, e.g. the field
//            being typed into), then sits on its edge tapping it on every time in taps, so the entrance ends ON the content.
// Everything is a pure function of t, drawn on the clawd.tsx 1 unit pixel grid. Sound cues: entranceSfx() below.
import React from "react";
import { CustomProps } from "../../src/Section";
import { ClawdSprite, makePose, actPose, Pose, CLAWD } from "./clawd";

const INK = "#F5F7F6", TEALD = "#0B1A20", TEAL = "#0B5563", RUST = "#B5451B", EMBER = "#F47C4A", PEN = "#D9531E";
const TIRE = "#141414", HUB = "#9A9187", DUST = "#C9BBAF", SEAF = "#2C7381";
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
const seg = (c: number, a: number, b: number) => clamp((c - a) / (b - a));
const eo = (u: number) => 1 - Math.pow(1 - clamp(u), 3);
const ei = (u: number) => Math.pow(clamp(u), 3);
const sm = (u: number) => { const x = clamp(u); return x * x * (3 - 2 * x); };
const spring = (dt: number, k = 22, w = 30) => (dt < 0 ? 0 : Math.exp(-k * dt * 0.5) * Math.cos(w * dt));
const hash = (n: number) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

export const ENTRANCES = ["car", "moto", "plane", "rocket", "skate", "parachute", "surf", "hammock", "lean"] as const;
export type EntranceVariant = typeof ENTRANCES[number];
export const ENTRANCE_DUR: Record<string, number> = { car: 2.2, moto: 2.0, plane: 2.4, rocket: 2.3, skate: 2.0, parachute: 2.4, surf: 2.3, hammock: 2.6, lean: 2.2 };

// Sound cues per variant: [offset s, sfx name in public/shared/sfx, volume]. Spread into the spec's "sfx" with entranceSfx.
export const ENTRANCE_SFX: Record<string, [number, string, number][]> = {
  car:       [[0, "clawd-rumble", 0.45], [0.82, "clawd-creak", 0.35], [1.0, "pop-high", 0.35], [1.05, "clawd-yay", 0.3], [1.5, "clawd-jump", 0.35], [1.8, "clawd-land", 0.4]],
  moto:      [[0, "clawd-rumble", 0.5], [0.05, "whoosh-push-fast", 0.35], [0.9, "impact-heavy-soft", 0.4], [1.05, "clawd-yay", 0.3], [1.55, "whoosh-fast-medium", 0.35]],
  plane:     [[0, "whoosh-fast-airy", 0.35], [1.0, "clawd-fall", 0.3], [1.45, "clawd-fanfare", 0.3]],
  rocket:    [[0, "clawd-launch", 0.4], [0.75, "impact-heavy-soft", 0.5], [0.97, "pop-high", 0.35], [1.35, "clawd-land", 0.4], [1.9, "clawd-yay", 0.3], [2.05, "clawd-poof", 0.35]],
  skate:     [[0, "swish-slide-light", 0.35], [0.8, "clawd-jump", 0.4], [1.25, "clawd-land", 0.45], [1.3, "shimmer-sparkle-short", 0.25]],
  parachute: [[0, "clawd-cloth", 0.35], [1.3, "clawd-land", 0.45], [1.45, "clawd-cloth", 0.35], [1.95, "clawd-grr", 0.3], [2.05, "swish-quick", 0.3]],
  surf:      [[0, "clawd-splash", 0.35], [1.3, "clawd-splash", 0.5], [1.65, "clawd-land", 0.4], [1.75, "clawd-yay", 0.3]],
  hammock:   [[0, "clawd-creak", 0.3], [1.3, "alert-ping", 0.35], [1.45, "clawd-fall", 0.35], [1.95, "clawd-land", 0.45]],
  lean:      [[0, "clawd-jump", 0.35], [0.4, "clawd-land", 0.35], [0.75, "pop-chip-in", 0.25], [1.15, "clawd-fall", 0.25], [1.3, "clawd-splash", 0.3], [1.5, "clawd-boing", 0.3]],
};
export const entranceSfx = (variant: string, at: number, vol = 1): [number, string, number][] =>
  (ENTRANCE_SFX[variant] ?? []).map(([o, n, v]) => [Math.round((at + o) * 1000) / 1000, n, Math.round(v * vol * 100) / 100]);

// ---------- pixel art helpers (units; 1 unit = u px) ----------
type Rc = [number, number, number, number, string];
const Rs: React.FC<{ rs: Rc[]; ol?: string | false }> = ({ rs, ol = TEALD }) => (
  <>
    {ol && rs.map(([x, y, w, h], i) => <rect key={"o" + i} x={x - 1} y={y - 1} width={w + 2} height={h + 2} fill={ol} />)}
    {rs.map(([x, y, w, h, c], i) => <rect key={i} x={x} y={y} width={w} height={h} fill={c} />)}
  </>
);
const wheel = (cx: number, cy: number, spin: number, r = 3): Rc[] => {
  const a = spin * 2 * Math.PI, sx = Math.round(Math.cos(a) * (r - 1.5)), sy = Math.round(Math.sin(a) * (r - 1.5));
  return [[cx - r + 1, cy - r, 2 * r - 2, 2 * r, TIRE], [cx - r, cy - r + 1, 2 * r, 2 * r - 2, TIRE], [cx - 1, cy - 1, 2, 2, HUB], [cx + sx - 0.5, cy + sy - 0.5, 1, 1, HUB]];
};
const mirrorPose = (p: Pose, dir: number): Pose => (dir >= 0 ? p : { ...p, lx: -p.lx, lean: -p.lean, rot: p.rot ? -p.rot : p.rot,
  armL: p.armR, armR: p.armL, armLy: p.armRy, armRy: p.armLy, legs: [...p.legs].reverse() });

type Who = { x: number; y: number; p: Pose; air?: number; shadow?: boolean; gy?: number; show?: boolean };   // world px rel. settle point (dir 1)
type Scene = { back?: React.ReactNode; front?: React.ReactNode; who?: Who; over?: React.ReactNode };
type Ctx = { c: number; t: number; u: number; end: string; idle: string; mood?: string; P: any; D: number; dir: number };

// after the gag: he stands at the settle point doing his idle pose
const settled = (k: Ctx, from: number, dx = 0): Who => {
  const p = makePose(k.t);
  if (k.idle && k.idle !== "idle") actPose(p, k.idle, k.c - from, 1, k.t);
  if (k.mood) p.mood = k.mood as any;
  return { x: dx, y: 0, p };
};
const land = (p: Pose, dt: number, amp = 0.28) => { if (dt >= 0 && dt < 0.45) { const s = amp * spring(dt, 26, 34); p.sy *= 1 - s; p.sx *= 1 + s * 0.8; } };
const arc = (c: number, a: number, b: number, from: [number, number], to: [number, number], h: number) => {
  const u = seg(c, a, b); return { x: lerp(from[0], to[0], u), y: lerp(from[1], to[1], u) - h * 4 * u * (1 - u), u, vy: 1 - 2 * u };
};
const puffs = (cx: number, cy: number, age: number, u: number, n = 6, spread = 14, col = DUST): React.ReactNode =>
  age < 0 || age > 0.45 ? null : Array.from({ length: n }, (_, i) => {
    const s = i % 2 ? 1 : -1, row = Math.floor(i / 2), q = age / 0.45, sz = Math.max(1, (2.2 - row * 0.4) * (1 - q * 0.5));
    return <rect key={"pf" + i} x={cx + s * (spread * 0.5 + (spread * 0.6 + row * 3) * eo(q)) - sz / 2} y={cy - (1 + row * 1.6 + 4 * q) - sz / 2} width={sz} height={sz} fill={col} opacity={1 - q} />;
  });
const speedLines = (x: number, y: number, len: number, on: number, key: string): React.ReactNode =>
  on <= 0 ? null : [0, 1, 2].map((i) => <rect key={key + i} x={x - len * (0.6 + 0.4 * hash(i + Math.floor(on * 20))) - i * 3} y={y - 4 - i * 4} width={len * 0.6} height={1} fill={INK} opacity={0.75 * on} />);

// ---------- the variants (all built facing right, entering from the left; the host mirrors for dir -1) ----------
// world units: U = pixel size; positions in px relative to the settle point (feet), y up is negative.
function car(k: Ctx): Scene {
  const { c, u } = k, off = -(k.P.x ?? 540) - 40 * u;
  const park = -16 * u, exit = k.end === "exit";
  let cx: number;
  if (c < 0.85) cx = lerp(off, park, eo(c / 0.85));
  else if (exit && c > 1.5) cx = park + ei((c - 1.5) / 0.7) * 1400;
  else if (!exit && c > 1.85) cx = park - ei((c - 1.85) / 0.35) * 1200;     // reverses away once he is out
  else cx = park;
  const pitch = c >= 0.85 ? 5 * spring(c - 0.85, 14, 24) : -1.5 * Math.sin(c * 30) * (1 - c / 0.85);
  const bump = Math.round(Math.sin(c * 40) * (c < 0.85 ? 0.6 : 0)) ;
  const spin = c < 0.85 ? c * 6 * (1 - c / 1.7) : c > 1.5 ? (c - 1.5) * 10 : 2.2;
  const G = (n: React.ReactNode) => <g transform={`translate(${cx} ${0}) scale(${u}) rotate(${pitch} 0 -4) translate(0 ${bump})`}>{n}</g>;
  const back: Rc[] = [[-21, -12, 13, 2, INK], [5, -12, 15, 2, INK], [4, -17, 1, 5, TEALD]];
  const body: Rc[] = [[-22, -10, 44, 6, INK], [-22, -7, 44, 1, RUST], [20, -10, 2, 2, EMBER], [-22, -10, 1, 2, RUST], [-9, -11, 13, 1, TEALD]];
  const wheels: Rc[] = [...wheel(-14, -3, spin), ...wheel(14, -3, spin)];
  // Clawd in the seat; the door hides his legs. He lurches on the brake, cheers, then hops out (settle)
  const p = makePose(k.t); p.lx = 1; let wx = cx + (-2) * u, wy = -6 * u + bump * u, air = 0, show = true;
  if (c < 0.85) { p.lean = -6; p.mood = "happy"; }
  else if (c < 1.0) { const s = spring(c - 0.85, 18, 26); p.lean = -16 * s; p.dy = -2 * Math.max(0, s); p.mood = "wide"; p.emote = "exclaim"; p.emoteAge = c - 0.85; p.emoteDur = 0.5; }
  else if (c < 1.5 || exit) { actPose(p, "hooray", c - 1.0, 1, k.t); p.dy = Math.max(p.dy, -3); if (exit && c > 1.5) { p.lean = 10; p.mood = "excited"; } }
  if (!exit && c >= 1.5) {
    if (c < 1.8) { const a = arc(c, 1.5, 1.8, [park - 2 * u, -6 * u], [0, 0], 28 * u); wx = a.x; wy = a.y; air = 0.5; p.armL = p.armR = a.vy > 0 ? "high" : "side"; p.legs = [1, 1, 1, 1]; p.mood = "excited"; p.sy = 1 + 0.12 * Math.abs(a.vy); p.sx = 1 / p.sy; }
    else { const s = settled(k, 1.8); land(s.p, c - 1.8); return { back: <>{G(<Rs rs={back} />)}{G(<Rs rs={[...wheels, ...body]} />)}{puffs(0, 0, c - 1.8, u)}</>, who: { ...s, shadow: true } }; }
  }
  const lines = speedLines(cx - 24 * u, -2 * u, 18 * u, c < 0.7 ? 1 : exit && c > 1.6 ? 1 : 0, "sl");
  return {
    back: <>{G(<Rs rs={back} />)}{lines}<rect x={cx - 22 * u} y={-0.6 * u} width={44 * u} height={1.2 * u} fill={CLAWD.shadow} /></>,
    who: { x: wx, y: wy, p, air, shadow: !exit && c >= 1.5, show },
    front: <>{G(<Rs rs={[...body, ...wheels]} />)}{c > 0.98 && c < 1.3 ? [0, 1, 2].map((i) => <rect key={"hn" + i} x={cx + 24 * u} y={(-13 + i * 3 - (i === 1 ? 0 : 0)) * u} width={(3 + (i === 1 ? 1 : 0)) * u * (0.6 + 0.4 * Math.abs(Math.sin(c * 30)))} height={u} fill={INK} />) : null}{puffs(cx - 14 * u, 0, c - 0.85, u, 6, 10 * u)}</>,
  };
}

function moto(k: Ctx): Scene {
  const { c, u } = k, off = -(k.P.x ?? 540) - 30 * u, park = -14 * u, exit = k.end === "exit";
  let bx = c < 0.9 ? lerp(off, park, eo(c / 0.9)) : park;
  if (exit && c > 1.55) bx = park + ei((c - 1.55) / 0.45) * 1400;
  let ang = c < 0.9 ? -22 + 4 * Math.sin(c * 14) : c < 1.3 ? -22 * Math.max(0, 1 - (c - 0.9) / 0.1) + 3 * spring(c - 1.0, 16, 28) : 0;
  if (exit && c > 1.45) ang = -16 * sm((c - 1.45) / 0.15);
  let tip = 0;                                                          // settle gag: the parked bike tips over
  if (!exit && c > 1.75) tip = 85 * ei((c - 1.75) / 0.2) - (c > 1.95 ? 8 * spring(c - 1.95) : 0);
  const spin = c * 9;
  const frame: Rc[] = [[-9, -7, 16, 2, INK], [-4, -9, 7, 2, RUST], [5, -12, 2, 6, TEALD], [4, -13, 4, 1, TEALD], [7, -7, 3, 2, INK], [10, -7, 1, 1, EMBER], [-12, -6, 3, 1, RUST]];
  const wh: Rc[] = [...wheel(-10, -3, spin), ...wheel(10, -3, spin)];
  const pivot = tip ? "10 0" : "-10 0";
  const G = (n: React.ReactNode) => <g transform={`translate(${bx} 0) scale(${u}) rotate(${ang + tip} ${pivot})`}>{n}</g>;
  // his seat on the rotated bike
  const rad = ang * Math.PI / 180, sxp = -2 - (-10), syp = -8;
  const seatX = bx + (-10 + sxp * Math.cos(rad) - syp * Math.sin(rad)) * u, seatY = (sxp * Math.sin(rad) + syp * Math.cos(rad)) * u;
  const p = makePose(k.t); p.rot = ang; p.lx = 1; p.legs = [2, 2, 2, 2];
  if (c < 0.9) { p.lean = -8; p.mood = "excited"; p.armL = p.armR = "fwd"; }
  else if (c < 1.05) { land(p, c - 1.0, 0.3); p.mood = "wide"; p.armL = p.armR = "fwd"; }
  else if (c < 1.55 || exit) { actPose(p, "fistpump", c - 1.05, 1, k.t); p.legs = [2, 2, 2, 2]; p.dy = Math.max(-1, p.dy); if (exit && c > 1.45) { p.mood = "excited"; p.armL = p.armR = "fwd"; p.lean = -12; } }
  const sparks = c < 0.9 ? [0, 1, 2, 3, 4].map((i) => { const q = ((c * 7 + i * 0.2) % 1); return <rect key={"sp" + i} x={bx - 13 * u - q * 22 * u} y={-1 * u - q * (5 + i * 2) * u + q * q * 12 * u} width={u} height={u} fill={i % 2 ? EMBER : INK} opacity={1 - q} />; }) : null;
  let who: Who = { x: seatX, y: seatY, p, shadow: false };
  if (!exit && c >= 1.55) {
    if (c < 1.8) { const a = arc(c, 1.55, 1.8, [seatX, seatY], [0, 0], 22 * u); const q = makePose(k.t); q.armL = q.armR = a.vy > 0 ? "up" : "side"; q.legs = [1, 1, 1, 1]; q.mood = "happy"; who = { x: a.x, y: a.y, p: q, air: 0.5 }; }
    else { const s = settled(k, 2.15); if (c < 2.15) { actPose(s.p, c < 1.97 ? "fistpump" : "facepalm", c < 1.97 ? c - 1.8 : c - 1.97, -1, k.t); } land(s.p, c - 1.8); who = s; }
  }
  return {
    back: <>{speedLines(bx - 16 * u, -2 * u, 16 * u, c < 0.8 || (exit && c > 1.6) ? 1 : 0, "ml")}{sparks}{G(<Rs rs={wh} />)}</>,
    who,
    front: <>{G(<Rs rs={frame} />)}{puffs(bx + 10 * u, 0, c - 1.0, u, 6, 8 * u)}{!exit ? puffs(park + 12 * u, 0, c - 1.95, u, 4, 6 * u) : null}</>,
  };
}

function plane(k: Ctx): Scene {
  const { c, u, D } = k, W = 1080, X0 = k.P.x ?? 540, Y = (k.P.planeY ?? 380) - (k.P.y ?? 800);
  const x = lerp(-X0 - 40 * u, W - X0 + 520, c / D);
  const dip = c > 1.0 && c < 1.6 ? Math.sin(Math.PI * (c - 1.0) / 0.6) : 0;
  const y = Y + Math.sin(c * 5) * 1.2 * u + dip * 9 * u, ang = Math.cos(c * 5) * 3 + (c > 1.0 && c < 1.3 ? 14 * Math.sin(Math.PI * (c - 1.0) / 0.3) : 0) - (c > 1.3 && c < 1.6 ? 9 * Math.sin(Math.PI * (c - 1.3) / 0.3) : 0);
  const prop = Math.floor(c * 30) % 2;
  const wings: Rc[] = [[-15, -10, 3, 6, INK], [-17, -10, 3, 2, RUST], [-4, -11, 11, 2, RUST], [-1, -9, 1, 4, TEALD], [5, -9, 1, 4, TEALD]];
  const body: Rc[] = [[-14, -5, 26, 5, INK], [12, -4, 3, 3, RUST], [-4, -2, 11, 2, RUST], [-10, -3, 20, 1, RUST]];
  const wheelR: Rc[] = [[1, 0, 1, 2, TEALD], [0, 2, 3, 2, TIRE]];
  const propR: Rc[] = prop ? [[15, -8, 1, 10, TEALD]] : [[15, -5, 1, 4, TEALD]];
  const G = (n: React.ReactNode) => <g transform={`translate(${x} ${y}) scale(${u}) rotate(${ang})`}>{n}</g>;
  const txt = String(k.P.banner ?? "HELLO").toUpperCase().replace(/[–—]/g, " ");
  const bw = Math.max(26, txt.length * 5.2 + 8), bx0 = -16 - 10 - bw;
  const wave = (i: number) => Math.round(Math.sin(c * 12 - i * 0.6) * 1.2);
  const nSl = Math.ceil(bw / 4);
  const banner = (
    <g transform={`translate(${x} ${y}) scale(${u}) rotate(${ang * 0.4})`}>
      <rect x={bx0 + bw} y={-4 + wave(0) * 0.3} width={-bx0 - bw - 14} height={0.6} fill={INK} />
      {Array.from({ length: nSl }, (_, i) => <rect key={i} x={bx0 + i * 4 - 0.5} y={-8 + wave(nSl - i) - 1} width={4.5} height={10} fill={TEALD} />)}
      {Array.from({ length: nSl }, (_, i) => <rect key={"b" + i} x={bx0 + i * 4} y={-8 + wave(nSl - i)} width={4.01} height={8} fill={INK} />)}
      <rect x={bx0 - 2} y={-8 + wave(nSl + 1)} width={2} height={3} fill={RUST} /><rect x={bx0 - 2} y={-3 + wave(nSl + 1)} width={2} height={3} fill={RUST} />
      <text x={bx0 + bw / 2} y={-2 + wave(Math.round(nSl / 2))} transform={k.dir < 0 ? `translate(${2 * (bx0 + bw / 2)} 0) scale(-1 1)` : undefined} textAnchor="middle" fontFamily="Archivo" fontWeight={900} fontSize={6.4} fill={TEALD}
        style={{ letterSpacing: 0.3 }}>{txt}</text>
    </g>);
  const rad = ang * Math.PI / 180, px = -7, py = 1;
  const p = makePose(k.t); p.rot = ang; p.lx = 1;
  if (c < 1.0) { p.mood = "happy"; p.armR = Math.sin(c * 18) > 0 ? "wave" : "up"; }
  else if (c < 1.45) { p.mood = "wide"; p.emote = "sweat"; p.emoteAge = c - 1.0; p.emoteDur = 0.45; p.armL = p.armR = "fwd"; }
  else { actPose(p, "fistpump", c - 1.45, 1, k.t); }
  const smoke = c > 1.0 && c < 1.7 ? [0, 1, 2, 3].map((i) => { const q = ((c - 1.0) * 3 + i * 0.25) % 1; const sz = (2 + q * 3) * u;
    return <rect key={"sm" + i} x={x + 13 * u - q * 30 * u - sz / 2} y={y - 3 * u - q * 6 * u - sz / 2} width={sz} height={sz} fill={i % 2 ? HUB : DUST} opacity={(1 - q) * 0.9} />; }) : null;
  return {
    back: <>{banner}{smoke}{G(<Rs rs={[...wheelR, ...wings]} />)}</>,
    who: { x: x + (px * Math.cos(rad) - py * Math.sin(rad)) * u, y: y + (px * Math.sin(rad) + py * Math.cos(rad)) * u, p, shadow: false },
    front: G(<Rs rs={[...body, ...propR]} />),
  };
}

function rocket(k: Ctx): Scene {
  const { c, u } = k, exit = k.end === "exit", X0 = k.P.x ?? 540, Yg = k.P.y ?? 800;
  const nose: [number, number] = [-10 * u, 2 * u], start: [number, number] = [-X0 - 10 * u, -(Yg - 240) + 10 * u];
  const tf = 0.75, f = c < tf ? ei(c / tf * 0.9 + 0.1) : 1;
  const nx = lerp(start[0], nose[0], f), ny = lerp(start[1], nose[1], f);
  const fly = Math.atan2(nose[1] - start[1], nose[0] - start[0]) * 180 / Math.PI - 90;   // nose (art +y) along travel
  const ang = fly + (c >= tf ? 6 * spring(c - tf, 12, 30) : 0);
  const gone = c > (exit ? 2.05 : 1.9) ? clamp(1 - (c - (exit ? 2.05 : 1.9)) / 0.12) : 1;
  const hatchOff = c >= 0.97;
  const art: Rc[] = [[-1, 0, 2, 1, RUST], [-2, -2, 4, 2, RUST], [-3, -4, 6, 2, RUST], [-4, -22, 8, 18, INK], [-4, -18, 8, 1, RUST], [-7, -24, 3, 6, RUST], [4, -24, 3, 6, RUST], [-3, -25, 6, 3, HUB]];
  const hatch: Rc[] = [[-2, -14, 4, 4, TEAL], [-1, -13, 1, 1, INK]];
  const flame = c < tf ? [[-2, -28 - (Math.floor(c * 30) % 2) * 2, 4, 3 + (Math.floor(c * 30) % 2) * 2, EMBER], [-1, -27, 2, 2, INK]] as Rc[] : [];
  const G = (n: React.ReactNode, extra = "") => <g opacity={gone} transform={`translate(${nx} ${ny}) scale(${u}) rotate(${ang})${extra}`}>{n}</g>;
  const trail = c < tf + 0.3 ? [0, 1, 2, 3, 4, 5].map((i) => { const q = ((c * 4 + i / 6) % 1), tt = clamp(f - q * 0.35);
    const tx = lerp(start[0], nose[0], tt), ty = lerp(start[1], nose[1], tt), sz = (2 + q * 3.5) * u;
    return <rect key={"tr" + i} x={tx - sz / 2 - 24 * u * Math.sin(-fly * Math.PI / 180) * 0} y={ty - sz / 2 - 26 * u * 0} width={sz} height={sz} fill={i % 2 ? DUST : INK} opacity={(1 - q) * 0.8 * (c < tf ? 1 : clamp(1 - (c - tf) / 0.3))} />; }) : null;
  // hatch pops off and spins away
  const hatchFly = hatchOff && c < 1.6 ? (() => { const q = (c - 0.97) / 0.63; return <g transform={`translate(${nx - 30 * u * q} ${ny - 20 * u - 50 * u * q + 90 * u * q * q}) scale(${u}) rotate(${q * 540})`}><Rs rs={[[-2, -2, 4, 4, TEAL]]} /></g>; })() : null;
  const rubble = c >= tf ? <g opacity={gone} transform={`translate(${nose[0]} ${0}) scale(${u})`}><Rs rs={[[-6, -2, 12, 2, DUST], [-4, -3, 3, 1, DUST], [2, -3, 2, 1, DUST]]} ol={false} /></g> : null;
  let who: Who | undefined;
  if (c >= 1.0) {
    const out = arc(c, 1.0, 1.35, [nx - 13 * u, ny - 16 * u], [0, 0], 26 * u);
    const p = makePose(k.t);
    if (c < 1.35) { p.armL = p.armR = out.vy > 0 ? "high" : "side"; p.legs = [1, 1, 1, 1]; p.mood = "wide"; p.sy = 1 + 0.14 * Math.abs(out.vy); p.sx = 1 / p.sy; who = { x: out.x, y: out.y, p, air: 0.5 }; }
    else if (c < 1.85) { p.mood = "dizzy"; p.lean = Math.sin((c - 1.35) * 11) * 9; p.emote = "sparkles"; p.emoteAge = c - 1.35; p.emoteDur = 0.5; land(p, c - 1.35, 0.32); who = { x: 0, y: 0, p }; }
    else if (exit && c > 2.05) who = undefined;
    else { const s = settled(k, 2.3); if (c < 2.3) actPose(s.p, "hooray", c - 1.85, 1, k.t); who = s; }
  }
  const poof = puffs(nose[0], -6 * u, c - (exit ? 2.05 : 1.9), u, 8, 16 * u, INK);
  return { back: <>{trail}{G(<Rs rs={[...flame, ...art, ...(hatchOff ? [[-2, -14, 4, 4, TEALD] as Rc] : hatch)]} />)}{rubble}{puffs(nose[0], 0, c - tf, u, 8, 14 * u)}{hatchFly}</>, who, front: poof };
}

function skate(k: Ctx): Scene {
  const { c, u } = k, exit = k.end === "exit", off = -(k.P.x ?? 540) - 20 * u;
  // rolling x: in fast, pop at 0.8 to 1.25 travelling, land at -10U, roll to a stop at 0 (or roll away)
  const L = -10 * u;
  let x = c < 0.8 ? lerp(off, -34 * u, eo(c / 0.8 * 0.7)) : c < 1.25 ? lerp(-34 * u, L, (c - 0.8) / 0.45) : exit ? L + (c - 1.25) * 60 * u + ei((c - 1.25) / 0.75) * 900 : lerp(L, 0, eo((c - 1.25) / 0.45));
  const p = makePose(k.t); p.lx = 1;
  let fy = 0, bAng = 0, bFlip = 1, bY = 0, air = 0;
  if (c < 0.68) { p.lean = -8; p.mood = "smug"; p.armL = "side"; p.armR = "fwd"; }
  else if (c < 0.8) { const q = (c - 0.68) / 0.12; p.sy = 1 - 0.22 * sm(q); p.sx = 1 + 0.15 * sm(q); p.armL = p.armR = "down"; p.mood = "angry"; }
  else if (c < 1.25) { const q = (c - 0.8) / 0.45; fy = -30 * u * 4 * q * (1 - q); bY = -24 * u * 4 * q * (1 - q); bFlip = Math.cos(q * 2 * Math.PI); bAng = -10 * Math.sin(q * Math.PI);
    p.armL = p.armR = q < 0.5 ? "high" : "up"; p.legs = [2, 2, 2, 2]; p.mood = "excited"; p.sy = 1 + 0.12 * Math.abs(1 - 2 * q); p.sx = 1 / p.sy; air = 0.6; }
  else { land(p, c - 1.25, 0.32); if (c < 1.7 || exit) { actPose(p, "fistpump", c - 1.3, 1, k.t); if (c < 1.3) p.mood = "excited"; } else { const s = settled(k, 1.7); s.p.sy = p.sy; s.p.sx = p.sx; Object.assign(p, s.p); } }
  const board: Rc[] = [[-11, -3, 22, 1, RUST], [-12, -4, 1, 1, RUST], [11, -4, 1, 1, RUST], [-8, -2, 2, 1, HUB], [6, -2, 2, 1, HUB], [-9, -1, 2, 2, TIRE], [7, -1, 2, 2, TIRE]];
  const sparks = c >= 1.25 && c < 1.5 ? [0, 1, 2, 3].map((i) => { const q = (c - 1.25) / 0.25; return <rect key={"sk" + i} x={x + (i < 2 ? -1 : 1) * (8 + q * (12 + i * 3)) * u} y={-(1 + q * (4 + i)) * u} width={u} height={u} fill={i % 2 ? EMBER : INK} opacity={1 - q} />; }) : null;
  return {
    back: <>{speedLines(x - 14 * u, -4 * u, 14 * u, c < 0.65 || (exit && c > 1.5) ? 1 : 0, "kl")}<rect x={x - 11 * u} y={-0.6 * u} width={22 * u} height={1.2 * u} fill={CLAWD.shadow} opacity={1 - air * 0.5} /></>,
    who: { x, y: fy - 3 * u + (c < 1.25 && c >= 0.8 ? 0 : 0), p, air, shadow: false },
    front: <>{<g transform={`translate(${x} ${bY}) scale(${u}) rotate(${bAng} 0 -2) translate(0 -2) scale(1 ${bFlip.toFixed(3)}) translate(0 2)`}><Rs rs={board} /></g>}{sparks}{puffs(x, 0, c - 1.25, u, 6, 12 * u)}</>,
  };
}

function parachute(k: Ctx): Scene {
  const { c, u } = k, Yg = k.P.y ?? 800, top = -(Yg - 240) - 40 * u;
  const tl = 1.3, q = clamp(c / tl), y = c < tl ? lerp(top, 0, eo(q * 0.85 + 0.15 * q * q)) : 0;
  const sway = c < tl ? 14 * Math.sin(c * 4.2) * (1 - q * 0.6) : 0;
  const x = c < tl ? Math.sin(c * 4.2 - 0.6) * 10 * u * (1 - q) : 0;
  // canopy: above him while falling, then drapes over him and gets kicked away
  let cy = y - 30 * u, cx = x, csy = 1, csx = 1, cang = sway, cop = 1, cfront = false;
  if (c >= tl) {
    const d = c - tl;
    cfront = true;
    if (d < 0.4) { const r = ei(d / 0.4); cy = lerp(-30 * u, -2 * u, r); csy = lerp(1, 0.75, r); csx = lerp(1, 1.15, r); cang = 0; }
    else if (c < 1.95) { cy = -2 * u + Math.round(Math.sin(c * 40)) * u * 0.5; csy = 0.75 + 0.04 * Math.sin(c * 33); csx = 1.15; cang = 0; }
    else { const r = (c - 1.95) / 0.35; cy = -2 * u; csy = 0.75; csx = 1.15; cx = eo(r) * 60 * u; cang = 25 * r; cop = clamp(1 - (r - 0.6) / 0.4); }
  }
  const dome: Rc[] = [[-8, -10, 16, 1, INK], [-11, -9, 22, 1, INK], [-13, -8, 26, 2, INK], [-14, -6, 28, 4, INK], [-6, -9, 4, 7, RUST], [2, -9, 4, 7, RUST], [-14, -2, 3, 1, INK], [-8, -2, 4, 1, INK], [-1, -2, 2, 1, INK], [5, -2, 4, 1, INK], [11, -2, 3, 1, INK]];
  const C = <g opacity={cop} transform={`translate(${cx} ${cy}) scale(${u * csx} ${u * csy}) rotate(${cang} 0 30)`}><Rs rs={dome} /></g>;
  const strings = c < tl + 0.15 ? [-13, -5, 5, 13].map((sx, i) => {
    const a = sway * Math.PI / 180, ex = x + Math.sin(a) * 30 * u + sx * u * Math.cos(a), ey = y - 28 * u + (c >= tl ? (c - tl) / 0.15 * 20 * u : 0);
    return <line key={"st" + i} x1={ex} y1={ey} x2={x + (i < 2 ? -6 : 6) * u} y2={y - 14 * u} stroke={INK} strokeWidth={u * 0.5} />;
  }) : null;
  const p = makePose(k.t); p.rot = c < tl ? sway * 0.5 : 0;
  let who: Who | undefined = { x, y, p, air: c < tl ? 1 - q : 0, shadow: c > tl - 0.4 };
  if (c < tl) { p.armL = p.armR = "high"; p.mood = q < 0.6 ? "happy" : "wide"; p.legs = Math.sin(c * 9) > 0 ? [1, 0, 1, 0] : [0, 1, 0, 1]; }
  else if (c < 1.95) { land(p, c - tl, 0.34); if (c > tl + 0.3) who = { ...who, show: false }; }
  else { actPose(p, c < 2.15 ? "stomp" : "fume", c - 1.95, 1, k.t); p.emote = "swear"; p.emoteAge = c - 1.95; p.emoteDur = 0.45; }
  const sh = <rect x={cx - 12 * u} y={-0.6 * u} width={24 * u} height={1.2 * u} fill={CLAWD.shadow} opacity={clamp(q * 1.5 - 0.5)} />;
  return { back: <>{sh}{!cfront && C}{strings}</>, who, front: <>{cfront && C}{puffs(0, 0, c - tl, u, 6, 16 * u)}</> };
}

function surf(k: Ctx): Scene {
  const { c, u } = k, exit = k.end === "exit", X0 = k.P.x ?? 540;
  const crest = c < 1.3 ? lerp(-X0 - 30 * u, -10 * u, eo(c / 1.3)) : exit ? -10 * u + (c - 1.3) * 900 : -10 * u + (c - 1.3) * 40 * u;
  const brk = c > 1.3 ? clamp((c - 1.3) / 0.5) : 0;                 // the wave breaks and drains away
  const H = 26 * (1 - (exit ? 0 : brk) * 0.95);
  const cols: React.ReactNode[] = [];
  for (let i = -48; i <= 12; i += 2) {
    const d = i / 48, h = Math.max(0, H * (i <= 0 ? Math.pow(1 + d, 1.8) : Math.max(0, 1 - i / 10)) + Math.sin(c * 9 + i * 0.4) * 0.8);
    if (h < 0.5) continue;
    const X = crest + i * u;
    cols.push(<rect key={"w" + i} x={X} y={-h * u} width={2 * u + 0.5} height={h * u} fill={TEAL} />);
    cols.push(<rect key={"f" + i} x={X} y={-h * u} width={2 * u + 0.5} height={(i > -6 ? 2 : 1) * u} fill={i > -10 ? INK : SEAF} />);
  }
  // the curl lip
  if (H > 6) cols.push(<g key="lip" transform={`translate(${crest} ${-H * u}) scale(${u})`}><Rs rs={[[0, 0, 5, 2, INK], [3, 2, 3, 2, INK], [5, 4, 2, 2, SEAF]]} ol={false} /></g>);
  const spray = brk > 0 && brk < 1 ? Array.from({ length: 10 }, (_, i) => { const a = (i / 9) * Math.PI, r = brk * (18 + 10 * hash(i)) * u;
    return <rect key={"sp" + i} x={crest + Math.cos(a) * r} y={-12 * u - Math.sin(a) * r + brk * brk * 30 * u} width={u * 1.5} height={u * 1.5} fill={i % 3 ? INK : SEAF} opacity={1 - brk} />; }) : null;
  const p = makePose(k.t); p.lx = 1;
  let bx = crest - 6 * u, by = -(H * 0.8) * u, bang = -12 + 8 * Math.sin(c * 5), who: Who;
  if (c < 1.3) { p.rot = bang; p.lean = -6; p.mood = "excited"; p.armL = "up"; p.armR = "side"; p.armLy = Math.sin(c * 10) > 0 ? -1 : 0; who = { x: bx, y: by - 2 * u, p, shadow: false }; }
  else if (!exit && c < 1.65) { const a = arc(c, 1.3, 1.65, [bx, by - 2 * u], [0, 0], 24 * u); p.armL = p.armR = a.vy > 0 ? "high" : "side"; p.legs = [1, 1, 1, 1]; p.mood = "excited"; who = { x: a.x, y: a.y, p, air: 0.5 }; bx = lerp(bx, 12 * u, sm(a.u)); by = lerp(by, 0, sm(a.u)) - 20 * u * 4 * a.u * (1 - a.u); bang = lerp(bang, -90, a.u); }
  else if (exit) { p.rot = bang; p.mood = "excited"; actPose(p, "fistpump", c - 1.3, 1, k.t); who = { x: bx, y: by - 2 * u, p, shadow: false }; }
  else { const s = settled(k, 2.0); if (c < 2.0) actPose(s.p, "hooray", c - 1.65, 1, k.t); land(s.p, c - 1.65); who = s; bx = 12 * u; by = 0; bang = -90; }
  const board: Rc[] = [[-10, -2, 20, 2, INK], [-11, -1, 1, 1, INK], [10, -2, 2, 1, INK], [-10, -1, 20, 1, RUST], [-1, -2, 2, 1, PEN]];
  const B = <g transform={`translate(${bx} ${by}) scale(${u}) rotate(${bang} 0 -1)`}><Rs rs={board} /></g>;
  return { back: <>{cols}{c >= 1.65 && !exit ? B : null}</>, who, front: <>{c < 1.65 || exit ? B : null}{spray}{puffs(0, 0, c - 1.65, u, 6, 12 * u)}</> };
}

function hammock(k: Ctx): Scene {
  const { c, u, D } = k, X0 = k.P.x, Y0 = k.P.y;
  const rel = (q: number[] | undefined, d: number[]) => (q ? [(q[0] - X0) * k.dir, q[1] - Y0] : d);   // anchors come in frame px
  let a = rel(k.P.a, [-(34 * u), -30 * u]), b = rel(k.P.b, [34 * u, -30 * u]);
  if (a[0] > b[0]) [a, b] = [b, a];
  const sag = k.P.sag ?? 11 * u;
  const unf = eo(c / 0.3), sw = Math.sin(c * 2.6) * 3 * u * (c < 1.3 ? 1 : 0.4);
  const flip = c > 1.45 && c < 1.75 ? (c - 1.45) / 0.3 : c >= 1.75 ? 1 : 0;
  const fade = clamp(1 - (c - (D - 0.3)) / 0.3);
  const N = 22, pts: React.ReactNode[] = [];
  const pt = (s: number) => { const x = lerp(a[0], b[0], s) + sw * 4 * s * (1 - s), y = lerp(a[1], b[1], s) + sag * unf * 4 * s * (1 - s); return [x, y]; };
  for (let i = 0; i < N; i++) {
    const s = i / (N - 1), [x, y] = pt(s), ww = (b[0] - a[0]) / N + 1;
    const lift = flip > 0 && flip < 1 ? -Math.sin(flip * Math.PI) * 10 * u * 4 * s * (1 - s) : 0;
    pts.push(<rect key={"hm" + i} x={x - ww / 2} y={y + lift - u * 2} width={ww} height={u * 4} fill={TEALD} />);
    pts.push(<rect key={"hn" + i} x={x - ww / 2} y={y + lift - u} width={ww} height={u * 2} fill={i % 4 < 2 ? INK : RUST} />);
  }
  const knots = [a, b].map(([x, y], i) => <rect key={"kn" + i} x={x - u} y={y - u} width={2 * u} height={2 * u} fill={TEALD} />);
  const [mx, my] = pt(0.5);
  const p = makePose(k.t);
  let who: Who;
  if (c < 1.3) { actPose(p, "sleep", c, 1, k.t); p.rot = -24 + Math.sin(c * 2.6) * 4; p.seat = 2; who = { x: mx, y: my + 4 * u, p, shadow: false }; }
  else if (c < 1.45) { p.rot = -24 + 24 * (c - 1.3) / 0.15; p.mood = "wide"; p.emote = "exclaim"; p.emoteAge = c - 1.3; p.emoteDur = 0.4; p.armL = p.armR = "high"; p.dy = -3 * Math.sin(Math.PI * (c - 1.3) / 0.15); who = { x: mx, y: my + 3 * u, p, shadow: false }; }
  else if (c < 1.95) { const f = arc(c, 1.45, 1.95, [mx, my + 3 * u], [0, 0], 10 * u); p.rot = 360 * sm(f.u); p.mood = "wide"; p.armL = p.armR = "high"; p.legs = [1, 1, 1, 1]; who = { x: f.x, y: f.y, p, air: 0.4 }; }
  else { const s = settled(k, 2.4); if (c < 2.4) actPose(s.p, c < 2.12 ? "fume" : "shrug", c < 2.12 ? c - 1.95 : c - 2.12, 1, k.t); if (c < 2.12) s.p.mood = "dizzy"; land(s.p, c - 1.95, 0.34); who = s; }
  return { back: <g opacity={fade}>{knots}</g>, who, front: <><g opacity={fade}>{c < 1.45 ? pts : null}</g>{c >= 1.45 ? <g opacity={fade}>{pts}</g> : null}{puffs(0, 0, c - 1.95, u, 6, 14 * u)}</> };
}

function lean(k: Ctx): Scene {
  // the hook block is given in frame px; everything here is relative to his settle point (the block's edge foot)
  const { c, u } = k, side = k.P.side === "left" ? -1 : 1;
  const p = makePose(k.t); let x = 0, y = 0, air = 0;
  const off = -12 * u;   // world +x points INTO the block (the host mirrors), so he stands at -12U      // gap to the block edge (he leans INTO the block: wall on side -side in world terms)
  if (c < 0.4) { const a = arc(c, 0, 0.4, [-30 * u, -30 * u], [off, 0], 20 * u); x = a.x; y = a.y; air = 0.5; p.armL = p.armR = a.vy > 0 ? "high" : "side"; p.legs = [1, 1, 1, 1]; p.mood = "happy"; }
  else { x = off; land(p, c - 0.4, 0.3); }
  let mugA = 0, spill = -1;
  if (c >= 0.4) {
    if (c < 1.15) { actPose(p, "lean", c - 0.4, 1, k.t); if (c > 0.7 && c < 1.1) { mugA = sm((c - 0.7) / 0.12) * (1 - sm((c - 0.98) / 0.12)); p.mood = mugA > 0.5 ? "happy" : "smug"; } }
    else if (c < 1.5) { const s = sm((c - 1.15) / 0.2); actPose(p, "lean", c - 0.4, 1, k.t); p.rot = 11 + 25 * s; p.dy = 3 * s; x = off + 2 * u * s; p.mood = "worried"; p.emote = "sweat"; p.emoteAge = c - 1.15; p.emoteDur = 0.5; spill = c - 1.25; }
    else { const s = settled(k, 1.9); Object.assign(p, s.p); if (c < 1.9) { actPose(p, "shrug", c - 1.5, 1, k.t); p.mood = "smug"; p.rot = 11 * (1 - spring(c - 1.5)); } else if (!k.idle || k.idle === "idle") { actPose(p, "lean", c - 1.9, 1, k.t); } }
  }
  // the mug in his free hand (side away from the block), raised to his face on the sip
  const hx = x - 11 * u, hy = y - (8 + 6 * mugA) * u + (p.dy ?? 0) * u;
  const mug = c > 0.4 && c < 1.5 || c >= 1.9 ? <g transform={`translate(${hx + (mugA * 6) * u} ${hy}) scale(${-u} ${u}) rotate(${mugA * -35})`}>
    <Rs rs={[[-2, -4, 4, 4, INK], [2, -3, 1, 2, INK], [-2, -4, 4, 1, RUST]]} />
    {[0, 1].map((i) => { const q = ((c * 1.4 + i * 0.5) % 1); return <rect key={"mst" + i} x={-1 + i * 1.5 + Math.sin(q * 6) * 0.6} y={-6 - q * 5} width={1} height={1} fill={INK} opacity={(1 - q) * 0.8} />; })}
  </g> : null;
  const drops = spill >= 0 && spill < 0.5 ? [0, 1, 2, 3, 4].map((i) => { const q = spill / 0.5; return <rect key={"dr" + i} x={hx + (i - 2) * 2 * u * q} y={hy - 4 * u + (-6 + 20 * q) * u * (0.6 + i * 0.1) * q} width={u} height={u} fill={i % 2 ? RUST : EMBER} opacity={1 - q * 0.6} />; }) : null;
  const flyMug = spill >= 0 && spill < 0.6 ? <g transform={`translate(${hx - spill * 30 * u} ${hy - 10 * u * Math.sin(spill * 5) + spill * spill * 60 * u}) scale(${u}) rotate(${spill * 700})`}><Rs rs={[[-2, -4, 4, 4, INK], [2, -3, 1, 2, INK]]} /></g> : null;
  return { who: { x, y, p, air }, front: <>{c < 1.15 || c >= 1.9 ? mug : flyMug}{drops}{puffs(off, 0, c - 0.4, u, 4, 10 * u)}</> };
}

const VARIANTS: Record<string, (k: Ctx) => Scene> = { car, moto, plane, rocket, skate, parachute, surf, hammock, lean };

// renders one entrance at time t (output seconds). Pure; usable by any host (and the demo sheet).
export const ClawdEntrance: React.FC<{ t: number; P: any }> = ({ t, P }) => {
  // speed (optional, default 1): plays the whole gag faster, e.g. 1.7 lands a 2.2 s entrance in 1.3 s
  const variant = P.variant ?? "car", at = P.at ?? 0, c = (t - at) * (P.speed ?? 1), u = P.u ?? 5;
  if (c < 0) return null;
  const D = ENTRANCE_DUR[variant] ?? 2.2;
  let x0 = P.x ?? 540, y0 = P.y ?? 800, dir = P.dir ?? 1;
  if (variant === "lean" && P.hook) { const h = P.hook, side = P.side === "left" ? -1 : 1; dir = -side; x0 = side > 0 ? h.x + h.w : h.x; y0 = h.y + h.h; }
  if (variant === "lean") dir = P.side === "left" ? 1 : -1;
  const [c0, c1] = P.clip ?? [240, 830];
  const k: Ctx = { c, t, u, end: P.end ?? (variant === "plane" ? "exit" : "settle"), idle: P.idle ?? "idle", mood: P.mood, P: { ...P, x: x0, y: y0 }, D, dir };
  const fn = VARIANTS[variant] ?? car;
  // after the variant's time, a settled entrance keeps idling; an exited one is gone
  let sc: Scene;
  if (c > D) {
    // settled: the props stay exactly as they were at D (board under him, tipped bike, planted surfboard, mug), and he
    // carries on idling where he stood, keeping the mood he ended on unless `mood` says otherwise
    if (k.end === "exit" || variant === "plane") { if (!P.act) return null; sc = {}; }
    else { const fz = fn({ ...k, c: D, t: at + D }), w0 = fz.who;
    const s = settled(k, D);
    if (w0) { s.x = w0.x; s.y = w0.y; s.gy = w0.gy; s.shadow = w0.shadow; if (!P.mood && w0.p.mood) s.p.mood = w0.p.mood; if (w0.p.flush) s.p.flush = w0.p.flush; }
    if (variant === "lean" && (!P.idle || P.idle === "idle")) { actPose(s.p, "lean", c - 1.9, 1, t); if (!P.mood) s.p.mood = "smug"; }
    sc = { back: fz.back, front: fz.front, over: fz.over, who: s }; }
  } else sc = fn(k);
  const flip = dir < 0;
  // the finale: he leaps from his ride onto the hook content and works it
  let actor: React.ReactNode = null;
  const A = P.act;
  if (A && t >= A.t) {
    const cj = (A.t - at) * (P.speed ?? 1);
    const s0 = cj <= D ? fn({ ...k, c: cj, t: A.t }).who : undefined;
    const fx0 = s0 ? x0 + (flip ? -s0.x : s0.x) : A.x, fy0 = s0 ? y0 + s0.y : A.y - 240;
    sc = { ...sc, who: undefined };
    const jd = A.dur ?? 0.25, q = clamp((t - A.t) / jd), p = makePose(t);
    p.mood = A.mood ?? "excited";
    let fx: number, fy: number, air = 0;
    if (q < 1) {
      const e = sm(q); fx = lerp(fx0, A.x, e); fy = lerp(fy0, A.y, e) - (A.h ?? 70) * 4 * q * (1 - q); air = 0.5;
      p.armL = p.armR = q < 0.5 ? "up" : "side"; p.legs = [1, 1, 1, 1]; p.lx = A.x >= fx0 ? 1 : -1;
    } else {
      fx = A.x; fy = A.y; const dt = t - A.t - jd; land(p, dt, 0.3);
      const taps: number[] = A.taps ?? []; let last = -1, ki = -1;
      taps.forEach((tt, i) => { if (tt <= t) { last = tt; ki = i; } });
      const hit = last >= 0 && t - last < 0.06 ? 1 - (t - last) / 0.06 : 0;
      p.seat = 1; p.ly = 1; p.lx = 0;
      p.armL = ki % 2 === 0 && hit > 0 ? "tap" : "fwd"; p.armR = ki % 2 === 1 && hit > 0 ? "tap" : "fwd";
      p.armLy = p.armRy = 0; p.sy *= 1 - 0.07 * hit; p.sx *= 1 + 0.05 * hit;
      if (A.emote && dt < 0.6) { p.emote = A.emote; p.emoteAge = dt; p.emoteDur = 0.6; }
    }
    actor = <ClawdSprite x={fx} y={fy} gy={fy} air={air} u={u} pose={p} shadow={q >= 1} />;
  }
  const W = (n: React.ReactNode) => n ? <g transform={`translate(${x0} ${y0}) scale(${flip ? -1 : 1} 1)`}>{n}</g> : null;
  const svg = (n: React.ReactNode) => n ? <svg width={1080} height={1920} viewBox="0 0 1080 1920" shapeRendering="crispEdges" style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{W(n)}</svg> : null;
  const w = sc.who && sc.who.show !== false ? sc.who : null;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, clipPath: `inset(${c0}px 0 ${1920 - c1}px 0)`, pointerEvents: "none" }}>
      {svg(sc.back)}
      {w && <ClawdSprite x={x0 + (flip ? -w.x : w.x)} y={y0 + w.y} gy={y0 + (w.gy ?? 0)} air={w.air ?? 0} u={u} pose={mirrorPose(w.p, dir)} shadow={w.shadow !== false} />}
      {svg(sc.front)}
      {svg(sc.over)}
      {actor}
    </div>
  );
};

const ClawdEntranceBeat: React.FC<CustomProps> = ({ t, props }) => <ClawdEntrance t={t} P={props} />;
export default ClawdEntranceBeat;
