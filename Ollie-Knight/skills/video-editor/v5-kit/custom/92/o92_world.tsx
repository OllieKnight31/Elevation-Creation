// o92_world (2026-12-11, clawd1211, reel 92 open + s3 agent): the reel 92 "building site plus vault" world, shared by
// custom/92/o92_open.tsx (the open, 0 to 12.93 s, mounted by work/92/sample_v5/src/Sample.tsx) and custom/92/o92_attacker.tsx (s3).
// Pure functions of t, no staticFile, no kit import (so the open's separate Remotion project can import it too).
//   Costume  hoodie | builder (hard hat, optional horse blinkers) | red (Claude Red uniform, zips up) | detective | raptor | boss
//            drawn on Clawd's own 1 unit grid with the SAME placement and transform as ClawdSprite, so it moves with him.
//   Actor    placeClawd + Dust + ClawdSprite + Costume (+ glowing eyes, + shadow-burglar filter) in frame px.
//   Props    PixelHouse (the app), Rocket, Countdown, Medallion, Vault, Lasers, Cheque, BrickWall, Plaque. Every prop is tagged
//            data-clawd="prop" so tools/clawd_bounds.py keeps it inside the panel.
import React from "react";
import { spring as rspring } from "remotion";
import { ClawdSprite, Dust, placeClawd, P, Pose, Seg } from "../_shared/clawd";
import { Costume92 } from "./costumes92";

export const FPS = 30;
export const INK = "#F5F7F6", RUST = "#B5451B", EMBER = "#F47C4A", PEN = "#D9531E", TEAL = "#0B5563", TEAL_D = "#0B1A20";
export const HEAVY: React.CSSProperties = { fontFamily: "Archivo", fontWeight: 900, fontVariationSettings: "'wght' 900, 'wdth' 112", textTransform: "uppercase", letterSpacing: -1 };
export const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const lin = (t: number, a: number, b: number, v0 = 0, v1 = 1) => v0 + (v1 - v0) * clamp((t - a) / (b - a));
export const easeOut = (u: number) => 1 - Math.pow(1 - clamp(u), 3);
/** spring 0 -> 1 with a small overshoot, frame snapped like the kit's popT */
export const pop = (t: number, at: number, stiff = 260, damp = 13) =>
  t < at ? 0 : rspring({ frame: Math.round(t * FPS) - Math.round(at * FPS), fps: FPS, config: { damping: damp, stiffness: stiff, mass: 0.55 } });
export const punch = (t: number, at: number, to = 1.12) => {
  if (t < at) return 1; const d = t - at; return 1 + (to - 1) * Math.exp(-d * 9) * Math.cos(d * 22);
};

// split panel (face below) and the "out" panel (face hidden)
export const PANEL = { x0: 48, x1: 1032, y0: 240, y1: 830 };
export const PANEL_OUT = { x0: 48, x1: 1032, y0: 232, y1: 1014 };

// ---------------------------------------------------------------------------------------------------------------------
// Costumes. Sprite grid: 30 x 26 units, feet centre at (15, 22); body x 6..24, y 7..19 (+seat); eyes at x 9 / 20 (+lx),
// y 10..13 (+seat +ly); legs y 19..22.
// ---------------------------------------------------------------------------------------------------------------------
export const HOOD = "#2E3B44", HOOD_D = "#1D272E", RED = "#B3261E", RED_D = "#7E1912", TAN = "#B98B55", TAN_D = "#8E6A40",
  BROWN = "#5A3A24", GREEN = "#4E9A4A", GREEN_D = "#2F6B30", SUIT = "#25313A", STEEL = "#9AA6AB", STEEL_D = "#5E6B71", GLOW = "#FF3B24";

export type Cos = { kind: string; zip?: number; blinkers?: number; hat?: number; glow?: number; glowC?: string; mask?: number };

const R = (x: number, y: number, w: number, h: number, f: string, k: string, op?: number) =>
  <rect key={k} x={x} y={y} width={w} height={h} fill={f} opacity={op} />;

export const Costume: React.FC<{ x: number; y: number; u: number; pose: Pose; c: Cos; id?: string }> = ({ x, y, u, pose: p, c, id }) => {
  const s = p.seat, out: React.ReactNode[] = [];
  const k = c.kind;
  if (k === "hoodie") {   // a grey hood framing his face (top and thin sides) and a hoodie body with a pocket and strings
    const HC = "#56656F", HL = "#6E7E88", HDk = "#3B4850";
    out.push(R(6, 4 + s, 18, 3, HC, "ht"), R(7, 3 + s, 16, 1, HC, "ht2"), R(7, 3 + s, 16, 1, HL, "hhl"), R(6, 7 + s, 2, 9, HC, "hl"), R(22, 7 + s, 2, 9, HC, "hr"),
      R(8, 7 + s, 14, 1, HDk, "hi"), R(6, 15 + s, 18, 4, HC, "hb"), R(10, 16 + s, 10, 2, HDk, "pk"), R(12, 15 + s, 1, 3, INK, "s1"), R(17, 15 + s, 1, 3, INK, "s2"));
  }
  if (k === "builder") {
    const hp = c.hat ?? 1, dy = -8 * (1 - easeOut(hp));
    if (hp > 0) out.push(<g key="hat" transform={`translate(0 ${dy})`} opacity={clamp(hp * 3)}>
      {R(4, 6 + s, 22, 2, PEN, "br")}{R(8, 2 + s, 14, 4, EMBER, "dm")}{R(9, 1 + s, 12, 1, EMBER, "dt")}{R(14, 1 + s, 2, 5, INK, "st")}{R(8, 5 + s, 14, 1, PEN, "dl")}
    </g>);
    out.push(R(6, 16 + s, 18, 3, EMBER, "vest"), R(6, 17 + s, 18, 1, INK, "vs"));
    const b = c.blinkers ?? 0;
    if (b > 0) {
      const o = Math.round(5 * (1 - easeOut(b)));
      out.push(<g key="bl" opacity={clamp(b * 4)}>
        {R(4, 8 + s, 22, 1, BROWN, "strap")}
        {R(3 - o, 8 + s, 4, 7, BROWN, "fl")}{R(3 - o, 8 + s, 1, 7, "#7A5236", "fle")}{R(6 - o, 9 + s, 1, 5, "#3B2416", "fli")}
        {R(23 + o, 8 + s, 4, 7, BROWN, "fr")}{R(26 + o, 8 + s, 1, 7, "#7A5236", "fre")}{R(23 + o, 9 + s, 1, 5, "#3B2416", "fri")}
      </g>);
    }
  }
  if (k === "boss") {
    out.push(R(6, 13 + s, 18, 6, SUIT, "jk"), R(13, 13 + s, 4, 2, INK, "sh"), R(14, 13 + s, 2, 5, RUST, "tie"), R(14, 13 + s, 2, 1, "#8C3415", "knot"),
      R(8, 1 + s, 14, 5, "#151B20", "tophat"), R(6, 6 + s, 18, 1, "#151B20", "brim"), R(8, 5 + s, 14, 1, RUST, "band"));
  }
  if (k === "balaclava") {   // heist crew: black knit over the whole head, an eye slot
    const B = "#15191C";
    out.push(R(6, 6 + s, 18, 3, B, "bt"), R(6, 9 + s, 2, 5, B, "bl"), R(22, 9 + s, 2, 5, B, "br"), R(6, 14 + s, 18, 3, B, "bm"),
      R(6, 7 + s, 18, 1, RUST, "bs"), R(13, 4 + s, 4, 2, B, "bp"), R(6, 17 + s, 18, 2, "#2B3238", "sw"));
  }
  if (k === "helmet") {      // crash test helmet with a checker stripe
    out.push(R(7, 2 + s, 16, 5, EMBER, "hd"), R(6, 5 + s, 18, 2, PEN, "hb"), R(14, 2 + s, 2, 5, INK, "hs"), R(8, 2 + s, 4, 1, "#F79A70", "hl"),
      R(6, 15 + s, 18, 4, EMBER, "suit"), R(6, 16 + s, 18, 1, TEAL_D, "sb"));
  }
  if (k === "specs" || k === "redspecs") {   // round glasses: builder (clear) or attacker (red lenses)
    const F = k === "specs" ? "#1D272E" : "#7E1912", L = k === "specs" ? "rgba(200,235,245,0.35)" : "rgba(255,59,36,0.75)";
    const lens = (x0: number, kk: string) => [R(x0, 9 + s + p.ly, 5, 1, F, kk + "t"), R(x0, 13 + s + p.ly, 5, 1, F, kk + "b"), R(x0, 10 + s + p.ly, 1, 3, F, kk + "l"), R(x0 + 4, 10 + s + p.ly, 1, 3, F, kk + "r"), R(x0 + 1, 10 + s + p.ly, 3, 3, L, kk + "g")];
    out.push(...lens(7 + p.lx, "a"), ...lens(18 + p.lx, "b"), R(12 + p.lx, 11 + s + p.ly, 6, 1, F, "br"));
  }
  if (k === "beanie") {   // the shadow burglar's hat
    out.push(R(6, 4 + s, 18, 4, "#0E1418", "bn"), R(6, 7 + s, 18, 1, "#1B252C", "bnr"), R(13, 2 + s, 4, 2, "#0E1418", "pom"));
  }
  const glow = c.glow ?? 0;
  const eyes = glow > 0 ? [9 + p.lx, 20 + p.lx].map((ex, i) => (
    <g key={"g" + i}>
      <rect x={ex - 1} y={9 + s + p.ly} width={3} height={5} fill={c.glowC ?? GLOW} opacity={0.45 * glow} />
      <rect x={ex} y={10 + s + p.ly} width={1} height={3} fill="#FFE2D6" opacity={glow} />
    </g>)) : null;
  return (
    <svg width={30 * u} height={26 * u} viewBox="0 0 30 26" shapeRendering="crispEdges"
      style={{ position: "absolute", left: x - 15 * u, top: y - 22 * u + p.dy * u, overflow: "visible",
        transform: `scale(${p.sx}, ${p.sy}) skewX(${p.lean}deg)` + (p.rot ? ` rotate(${p.rot}deg)` : ""), transformOrigin: `${15 * u}px ${22 * u}px`,
        filter: glow > 0 ? `drop-shadow(0 0 ${6 * glow}px ${c.glowC ?? GLOW})` : undefined }}>
      <g data-clawd="body" data-clawd-id={id ? id + "-cos" : undefined}>{out}{eyes}</g>
    </svg>
  );
};

// ---------------------------------------------------------------------------------------------------------------------
// the skill costumes (Red, Detective, Raptor) come from the shared custom/92/costumes92.tsx; zip 0..1 reveals the costume
// from his feet up (the "zips into the uniform" beat) with a clip in frame px
const SKILL = ["red", "detective", "raptor"];
const ZipWrap: React.FC<{ c: Cos; x: number; y: number; u: number; pose: Pose; children: React.ReactNode }> = ({ c, x, y, u, pose, children }) => {
  const z = c.zip ?? 1;
  if (z <= 0) return null;
  if (z >= 1) return <>{children}</>;
  const feet = y + pose.dy * u, cut = feet - z * 24 * u * pose.sy;
  return <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, clipPath: `polygon(0px ${cut}px, 1080px ${cut}px, 1080px 1920px, 0px 1920px)` }}>{children}
    <div style={{ position: "absolute", left: x - 9 * u, top: cut - u, width: 18 * u, height: u * 1.2, background: "#F5F7F6", opacity: 0.9 }} /></div>;
};

// Actor: one Clawd in frame px (toBox is the identity: positions are [x, y] of his feet in the 1080 x 1920 frame)
// ---------------------------------------------------------------------------------------------------------------------
const ID = (q: P): [number, number] => [q[0], q[1]];
export const Actor: React.FC<{ t: number; track: Seg[]; u: number; id: string; cos?: Cos | Cos[]; over?: (p: Pose, x: number, y: number) => void;
  shadowMan?: number; noShadow?: boolean; grey?: number; goggles?: number; held?: string; opacity?: number; children?: (x: number, y: number, p: Pose) => React.ReactNode }> =
  ({ t, track, u, id, cos, over, shadowMan = 0, noShadow = false, grey, goggles, held, opacity = 1, children }) => {
  const pl = placeClawd(track, t, ID);
  if (!pl.visible) return null;
  if (over) over(pl.pose, pl.x, pl.y);
  const list = cos ? (Array.isArray(cos) ? cos : [cos]) : [];
  const body = (
    <>
      <ClawdSprite x={pl.x} y={pl.y} gy={pl.gy} air={pl.air} u={u} pose={pl.pose} id={id} grey={grey} goggles={goggles} held={held} shadow={shadowMan || noShadow ? false : true} />
      {list.filter((c) => !(shadowMan && c.kind === "none")).map((c, i) => SKILL.includes(c.kind)
        ? <ZipWrap key={i} c={c} x={pl.x} y={pl.y} u={u} pose={pl.pose}><Costume92 kind={c.kind} x={pl.x} y={pl.y} u={u} p={pl.pose} id={id + "-" + c.kind} /></ZipWrap>
        : <Costume key={i} x={pl.x} y={pl.y} u={u} pose={pl.pose} c={c} id={id} />)}
      {list.filter((c) => SKILL.includes(c.kind) && (c.glow ?? 0) > 0).map((c, i) => <Costume key={"gl" + i} x={pl.x} y={pl.y} u={u} pose={pl.pose} c={{ kind: "none", glow: c.glow }} id={id} />)}
    </>
  );
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 0, height: 0, opacity }}>
      <Dust track={track} t={t} toBox={ID} u={u} />
      {shadowMan ? <div style={{ position: "absolute", left: 0, top: 0, filter: `brightness(${1 - 0.86 * shadowMan}) saturate(${1 - shadowMan}) drop-shadow(0 0 3px rgba(245,247,246,0.55))` }}>{body}</div> : body}
      {shadowMan ? list.filter((c) => c.kind === "none").map((c, i) => <Costume key={"sg" + i} x={pl.x} y={pl.y} u={u} pose={pl.pose} c={c} id={id} />) : null}
      {children && children(pl.x, pl.y, pl.pose)}
    </div>
  );
};

// ---------------------------------------------------------------------------------------------------------------------
// Props
// ---------------------------------------------------------------------------------------------------------------------
const Px: React.FC<{ x: number; y: number; w: number; h: number; u: number; id: string; tag?: boolean; style?: React.CSSProperties; children: React.ReactNode }> =
  ({ x, y, w, h, u, id, tag = true, style, children }) => (
  <svg width={w * u} height={h * u} viewBox={`0 0 ${w} ${h}`} shapeRendering="crispEdges"
    style={{ position: "absolute", left: x, top: y, overflow: "visible", ...style }}><g data-clawd={tag ? "prop" : undefined} data-clawd-id={tag ? id : undefined}>{children}</g></svg>
);

export const BRICK = "#C7643F", BRICK_L = "#D9784F", MORTAR = "#5B2410";

/** the app: a pixel house, 28 x 28 units, feet (ground) at y. rows = wall brick rows shown (0..9), drop = 0..1 for the newest row,
 * roof 0..1 (drops in), door 0..1 (swings open), lock {open 0..1, wob}, plaque text + punch */
export const PixelHouse: React.FC<{ x: number; y: number; U: number; rows?: number; rowDrop?: number; roof?: number; door?: number;
  lockOpen?: number; lockWob?: number; plaque?: string; plaqueP?: number; plaquePunch?: number; id?: string; holeAt?: number }> =
  ({ x, y, U, rows = 9, rowDrop = 1, roof = 1, door = 0, lockOpen = 0, lockWob = 0, plaque, plaqueP = 1, plaquePunch = 1, id = "house" }) => {
  const top = y - 28 * U;
  const wall: React.ReactNode[] = [];
  const full = Math.floor(rows), frac = rows - full;
  for (let r = 0; r < 9; r++) {             // r 0 = bottom row
    if (r > full || (r === full && frac <= 0)) continue;
    const d = r === full ? frac : r === full - 1 ? rowDrop : 1;
    const dy = -(1 - easeOut(d)) * 6;
    const yy = 26 - r * 2;
    const off = r % 2 ? 2 : 0;
    const cells: React.ReactNode[] = [];
    for (let c = -1; c < 8; c++) {
      const x0 = Math.max(0, c * 4 + off), x1 = Math.min(28, c * 4 + off + 4);
      if (x1 <= x0) continue;
      if (r < 5 && x1 > 11 && x0 < 17) {     // door gap
        if (x0 < 11) cells.push(R(x0, yy, 11 - x0 - 0.0, 2, BRICK, `c${c}a`));
        if (x1 > 17) cells.push(R(17, yy, x1 - 17, 2, BRICK, `c${c}b`));
        continue;
      }
      cells.push(R(x0, yy, x1 - x0, 2, BRICK, `c${c}`), R(x0, yy, x1 - x0, 0.5, BRICK_L, `h${c}`), R(x1 - 0.5, yy, 0.5, 2, MORTAR, `m${c}`));
    }
    wall.push(<g key={r} transform={`translate(0 ${dy})`} opacity={clamp(d * 3)}>{R(0, yy + 1.75, 28, 0.25, MORTAR, "mh")}{cells}</g>);
  }
  const rp = easeOut(roof), roofDy = -(1 - rp) * 14;
  const roofRows = [[-2, 32], [1, 26], [4, 20], [7, 14], [10, 8]];
  const lockX = 14.5, lockY = 21;
  return (
    <div style={{ position: "absolute", left: 0, top: 0 }}>
      <Px x={x} y={top} w={28} h={28} u={U} id={id}>
        {/* door frame + door (swings open by shrinking toward its hinge) */}
        {R(11, 18, 6, 10, "#1A1210", "dk")}
        {door < 1 && <g transform={`translate(${11} 0) scale(${1 - 0.8 * easeOut(door)} 1) translate(${-11} 0)`}>
          {R(11, 18, 6, 10, "#4A2E22", "dr")}{R(11, 18, 6, 0.6, "#5E3B2B", "drt")}{R(12, 19.5, 4, 3, "#3A2318", "dp1")}{R(12, 23.5, 4, 3, "#3A2318", "dp2")}
        </g>}
        {door > 0 && R(11, 18, 6, 10, "#F47C4A", "glow", 0.25 * easeOut(door))}
        {wall}
        {rows >= 9 && roof > 0 && <g transform={`translate(0 ${roofDy})`} opacity={clamp(roof * 3)}>
          {roofRows.map(([a, w], i) => <g key={i}>{R(a, 8 - i * 2, w, 2, "#8C3415", "rf" + i)}{R(a, 8 - i * 2, w, 0.5, "#A8461C", "rh" + i)}</g>)}
          {R(13, -2, 2, 2, EMBER, "ridge")}
        </g>}
        {/* padlock on the door: shackle lifts and swings when open */}
        {door < 0.6 && <g transform={`rotate(${lockWob * 10} ${lockX} ${lockY})`}>
          <g transform={`translate(0 ${-1.2 * easeOut(lockOpen)}) rotate(${-35 * easeOut(lockOpen)} ${lockX - 1} ${lockY - 1})`}>
            {R(lockX - 1.5, lockY - 3, 0.8, 2.4, STEEL, "sk1")}{R(lockX + 0.7, lockY - 3, 0.8, 2.4, STEEL, "sk2")}{R(lockX - 1.5, lockY - 3.4, 3, 0.8, STEEL, "sk3")}
          </g>
          {R(lockX - 2, lockY - 1, 4, 3.2, "#D8DDDF", "lb")}{R(lockX - 2, lockY + 1.6, 4, 0.6, STEEL_D, "lbs")}{R(lockX - 0.3, lockY, 0.6, 1.2, "#1A1210", "kh")}
        </g>}
      </Px>
      {plaque && plaqueP > 0 && rows >= 8 && (
        <div data-clawd="prop" data-clawd-id={id + "-plaque"} style={{ position: "absolute", left: x + 3 * U, top: top + 11.2 * U, width: 22 * U, height: 5 * U,
          background: TEAL_D, border: `${Math.max(3, U * 0.35)}px solid ${INK}`, borderRadius: U * 0.7, boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center",
          transform: `scale(${pop(0, 0) + easeOut(plaqueP) * plaquePunch})`, ...HEAVY, fontSize: Math.round(U * 3.3), color: INK, whiteSpace: "nowrap" }}>{plaque}</div>
      )}
    </div>
  );
};

/** rocket on a pad, 14 x 34 units, base (pad) at y; lift = px it has risen; lit 0..1 flames */
export const Rocket: React.FC<{ x: number; y: number; U: number; lift?: number; lit?: number; t: number; tag?: boolean; shake?: number }> = ({ x, y, U, lift = 0, lit = 0, t, tag = true, shake = 0 }) => {
  const fl = lit > 0 ? 2 + 4 * lit + (Math.floor(t * 30) % 2) * 1.5 : 0;
  const sx = shake ? Math.sin(t * 90) * shake : 0;
  return (
    <div style={{ position: "absolute", left: 0, top: 0 }}>
      {/* pad, stays */}
      <Px x={x - 9 * U} y={y - 2 * U} w={18} h={2} u={U} id="pad">{R(0, 0, 18, 2, STEEL_D, "p")}{R(0, 0, 18, 0.5, STEEL, "ph")}</Px>
      <Px x={x - 7 * U + sx} y={y - 34 * U - 2 * U - lift} w={14} h={34 + 8} u={U} id="rocket" tag={tag}>
        {R(6, 0, 2, 2, PEN, "n0")}{R(5, 2, 4, 2, PEN, "n1")}{R(4, 4, 6, 2, RUST, "n2")}{R(3, 6, 8, 2, RUST, "n3")}
        {R(3, 8, 8, 20, INK, "body")}{R(3, 8, 1, 20, "#D7DDDF", "bs")}{R(10, 8, 1, 20, "#C6CDD0", "bs2")}
        {R(5, 11, 4, 4, "#1D272E", "pr")}{R(6, 12, 2, 2, TEAL, "pw")}{R(6, 12, 1, 1, "#7FC1CF", "pg")}
        {R(3, 19, 8, 2, RUST, "stripe")}
        {R(0, 22, 3, 8, RUST, "fl")}{R(11, 22, 3, 8, RUST, "fr")}{R(1, 20, 2, 2, RUST, "fl2")}{R(11, 20, 2, 2, RUST, "fr2")}
        {R(5, 28, 4, 2, STEEL_D, "nz")}
        {fl > 0 && <g>{R(4, 30, 6, fl, EMBER, "f1")}{R(5, 30, 4, fl * 0.75, "#FFD27A", "f2")}{R(6, 30, 2, fl * 0.45, INK, "f3")}</g>}
      </Px>
    </div>
  );
};

/** countdown board: PUBLISH over a big digit */
export const Countdown: React.FC<{ x: number; y: number; w: number; t: number; steps: [number, string][]; flashAt?: number }> = ({ x, y, w, t, steps, flashAt }) => {
  let cur = "", at = -1; for (const [a, s] of steps) if (t >= a) { cur = s; at = a; }
  const flash = flashAt !== undefined && t >= flashAt ? 0.5 + 0.5 * Math.sin((t - flashAt) * 40) : 0;
  return (
    <div data-clawd="prop" data-clawd-id="countdown" style={{ position: "absolute", left: x, top: y, width: w, height: 250, background: TEAL_D, border: `6px solid ${INK}`, borderRadius: 18,
      boxSizing: "border-box", display: "flex", flexDirection: "column", alignItems: "center", paddingTop: 12, boxShadow: flash ? `0 0 ${30 * flash}px ${EMBER}` : "0 14px 30px rgba(0,0,0,0.35)" }}>
      <div style={{ ...HEAVY, fontSize: 44, color: flash ? EMBER : INK }}>PUBLISH</div>
      <div style={{ ...HEAVY, fontSize: 150, lineHeight: 1, color: EMBER, transform: `scale(${cur ? 0.6 + 0.4 * pop(t, at, 420, 14) : 1})` }}>{cur}</div>
    </div>
  );
};

/** a round badge (medallion) of diameter d, centred at (cx, cy) */
export const Medallion: React.FC<{ cx: number; cy: number; d: number; p: number; n: string; id: string; children?: React.ReactNode }> = ({ cx, cy, d, p, n, id, children }) => {
  if (p <= 0) return null;
  const sc = p;
  return (
    <div style={{ position: "absolute", left: cx - d / 2, top: cy - d / 2, width: d, height: d, transform: `scale(${sc})`, transformOrigin: "50% 50%" }}>
      <div data-clawd="prop" data-clawd-id={id} style={{ position: "absolute", inset: 0, borderRadius: "50%", background: `radial-gradient(circle at 50% 40%, #134C58 0%, ${TEAL_D} 75%)`,
        border: `10px solid ${INK}`, boxSizing: "border-box", boxShadow: "0 18px 36px rgba(0,0,0,0.45)", overflow: "hidden" }}>{children}</div>
      <div style={{ position: "absolute", left: d / 2 - 36, top: -26, width: 72, height: 72, borderRadius: 36, background: RUST, border: `6px solid ${INK}`, boxSizing: "border-box",
        display: "flex", alignItems: "center", justifyContent: "center", ...HEAVY, fontSize: 44, color: INK, letterSpacing: 0 }}>{n}</div>
    </div>
  );
};

/** round steel vault door in a wall; open 0..1 swings it toward the hinge on the left; dial angle in degrees */
export const Vault: React.FC<{ cx: number; cy: number; r: number; open?: number; dial?: number; id?: string; alarm?: number }> = ({ cx, cy, r, open = 0, dial = 0, id = "vault", alarm = 0 }) => {
  const o = easeOut(open);
  const spokes = [0, 60, 120, 180, 240, 300];
  return (
    <div data-clawd="prop" data-clawd-id={id} style={{ position: "absolute", left: cx - r - 14, top: cy - r - 14, width: 2 * r + 28, height: 2 * r + 28 }}>
      <svg width={2 * r + 28} height={2 * r + 28} viewBox={`${-r - 14} ${-r - 14} ${2 * r + 28} ${2 * r + 28}`} style={{ overflow: "visible" }}>
        <circle r={r + 12} fill="#3A464C" /><circle r={r + 12} fill="none" stroke={STEEL_D} strokeWidth={6} />
        <circle r={r} fill="#0A1013" />
        {o > 0 && <circle r={r * 0.82} fill={EMBER} opacity={0.35 * o} />}
        {o > 0 && [-0.4, 0, 0.4].map((k, i) => <rect key={i} x={-r * 0.5 + i * r * 0.36} y={r * 0.2} width={r * 0.3} height={r * 0.16} fill="#E9B44C" opacity={o} />)}
        <g transform={`translate(${-r * o * 0.9} 0) scale(${1 - 0.78 * o} 1)`}>
          <circle r={r} fill="#B7C1C5" /><circle r={r * 0.9} fill="#A3AEB3" /><circle r={r * 0.9} fill="none" stroke="#C9D1D4" strokeWidth={4} />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => <circle key={a} cx={Math.cos(a * Math.PI / 180) * r * 0.95} cy={Math.sin(a * Math.PI / 180) * r * 0.95} r={6} fill={STEEL_D} />)}
          <g transform={`rotate(${dial})`}>
            {spokes.map((a) => <rect key={a} x={-5} y={-r * 0.55} width={10} height={r * 0.55} fill="#5E6B71" transform={`rotate(${a})`} />)}
            {spokes.map((a) => <circle key={"k" + a} cx={0} cy={-r * 0.58} r={11} fill="#3A464C" transform={`rotate(${a})`} />)}
            <circle r={r * 0.2} fill="#5E6B71" /><circle r={r * 0.12} fill="#C9D1D4" /><rect x={-2} y={-r * 0.2} width={4} height={r * 0.1} fill={RUST} />
          </g>
        </g>
        {alarm > 0 && <circle r={r + 12} fill="none" stroke={GLOW} strokeWidth={8} opacity={alarm} />}
      </svg>
    </div>
  );
};

/** criss-cross laser beams between two posts; on 0..1 (snaps on), flicker by t */
export const Lasers: React.FC<{ x0: number; x1: number; y0: number; y1: number; on: number; t: number; id?: string }> = ({ x0, x1, y0, y1, on, t, id = "lasers" }) => {
  const beams: [number, number, number, number][] = [[x0, y0 + 30, x1, y1 - 60], [x0, y1 - 60, x1, y0 + 30], [x0, (y0 + y1) / 2 + 20, x1, (y0 + y1) / 2 + 20], [x0, y1 - 20, x1, y1 - 120]];
  const fl = 0.75 + 0.25 * Math.sin(t * 50);
  return (
    <div style={{ position: "absolute", left: 0, top: 0 }}>
      <div data-clawd="prop" data-clawd-id={id + "-l"} style={{ position: "absolute", left: x0 - 14, top: y0, width: 28, height: y1 - y0, background: "#3A464C", borderRadius: 6, borderTop: `6px solid ${STEEL}`, boxSizing: "border-box" }} />
      <div data-clawd="prop" data-clawd-id={id + "-r"} style={{ position: "absolute", left: x1 - 14, top: y0, width: 28, height: y1 - y0, background: "#3A464C", borderRadius: 6, borderTop: `6px solid ${STEEL}`, boxSizing: "border-box" }} />
      {on > 0 && <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        {beams.map(([a, b, c, d], i) => {
          const p = clamp(on * 1.6 - i * 0.2);
          if (p <= 0) return null;
          return <g key={i} opacity={fl}>
            <line x1={a} y1={b} x2={a + (c - a) * p} y2={b + (d - b) * p} stroke={GLOW} strokeWidth={14} opacity={0.3} strokeLinecap="round" />
            <line x1={a} y1={b} x2={a + (c - a) * p} y2={b + (d - b) * p} stroke="#FF8A78" strokeWidth={5} strokeLinecap="round" />
          </g>;
        })}
      </svg>}
    </div>
  );
};

/** a cheque card: "BREAK IN" on the memo line; (x, y) = its centre */
export const Cheque: React.FC<{ x: number; y: number; s?: number; rot?: number; op?: number }> = ({ x, y, s = 1, rot = 0, op = 1 }) => (
  <div data-clawd="prop" data-clawd-id="cheque" style={{ position: "absolute", left: x - 150, top: y - 80, width: 300, height: 160, opacity: op, transform: `rotate(${rot}deg) scale(${s})`,
    background: "#F3EEE2", borderRadius: 10, border: `5px solid ${TEAL_D}`, boxSizing: "border-box", boxShadow: "0 12px 26px rgba(0,0,0,0.4)", padding: "10px 16px" }}>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ height: 10, width: 120, background: "#C9C0AE", borderRadius: 5 }} />
      <div style={{ ...HEAVY, fontSize: 36, color: "#2E6B3A", letterSpacing: 0 }}>$$$</div>
    </div>
    <div style={{ ...HEAVY, fontSize: 52, color: RUST, lineHeight: 1.05, marginTop: 6, whiteSpace: "nowrap" }}>BREAK IN</div>
    <svg width={260} height={24} style={{ display: "block" }}><path d="M150 16 q12 -14 22 0 t22 0 t22 -4 t24 2" fill="none" stroke={TEAL_D} strokeWidth={3} /></svg>
  </div>
);

/** a big wall of bricks (the code) from x0..x1, rows from yBottom up; loose = index of the brick that slides out (0..1 out) */
export const BrickWall: React.FC<{ x0: number; x1: number; yb: number; rows: number; bh: number; bw: number; knock?: { i: number; r: number; a: number }[];
  loose?: { i: number; r: number; out: number }; t: number; id?: string; c?: string; cl?: string; m?: string }> = ({ x0, x1, yb, rows, bh, bw, knock = [], loose, t, id = "wall", c: BC = BRICK, cl: BL = BRICK_L, m: BM = MORTAR }) => {
  const W = x1 - x0, cells: React.ReactNode[] = [];
  for (let r = 0; r < rows; r++) {
    const y = yb - (r + 1) * bh, off = r % 2 ? bw / 2 : 0;
    for (let c = -1; c * bw + off < W; c++) {
      const a = Math.max(0, c * bw + off), b = Math.min(W, c * bw + off + bw);
      if (b - a < 4) continue;
      const kn = knock.find((k) => k.r === r && k.i === c);
      const wob = kn ? Math.exp(-Math.max(0, t - kn.a) * 10) * Math.sin(Math.max(0, t - kn.a) * 60) * (t >= kn.a ? 1 : 0) : 0;
      const isLoose = loose && loose.r === r && loose.i === c;
      if (isLoose) {
        cells.push(<rect key={`h${r}-${c}`} x={x0 + a + 3} y={y + 3} width={b - a - 6} height={bh - 6} fill="#120A08" />);
        continue;
      }
      cells.push(<g key={`${r}-${c}`} transform={`translate(${wob * 4} 0)`}>
        <rect x={x0 + a + 3} y={y + 3} width={b - a - 6} height={bh - 6} fill={BC} />
        <rect x={x0 + a + 3} y={y + 3} width={b - a - 6} height={6} fill={BL} />
      </g>);
    }
  }
  return (
    <svg data-clawd="prop" data-clawd-id={id} width={W} height={rows * bh} viewBox={`${x0} ${yb - rows * bh} ${W} ${rows * bh}`} shapeRendering="crispEdges"
      style={{ position: "absolute", left: x0, top: yb - rows * bh, overflow: "visible" }}>
      <rect x={x0} y={yb - rows * bh} width={W} height={rows * bh} fill={BM} />
      {cells}
    </svg>
  );
};

/** the loose brick (pulled out of the wall) with its tag; (x, y) = brick centre */
export const LooseBrick: React.FC<{ x: number; y: number; bw: number; bh: number; rot?: number; c?: string; cl?: string }> = ({ x, y, bw, bh, rot = 0, c = BRICK, cl = BRICK_L }) => (
  <div data-clawd="prop" data-clawd-id="brick" style={{ position: "absolute", left: x - bw / 2, top: y - bh / 2, width: bw, height: bh, transform: `rotate(${rot}deg)`,
    background: c, borderTop: `6px solid ${cl}`, boxSizing: "border-box", boxShadow: "0 10px 20px rgba(0,0,0,0.4)" }} />
);

/** a plaque on a wall or a sign (TEAL_D plate, INK border, heavy INK text) */
export const Plaque: React.FC<{ x: number; y: number; text: string; size?: number; p?: number; punchS?: number; id: string; color?: string; bg?: string }> =
  ({ x, y, text, size = 48, p = 1, punchS = 1, id, color = INK, bg = TEAL_D }) => p <= 0 ? null : (
  <div data-clawd="prop" data-clawd-id={id} style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${p * punchS})`, background: bg, color,
    border: `6px solid ${INK}`, borderRadius: 14, padding: `${size * 0.12}px ${size * 0.38}px`, ...HEAVY, fontSize: size, lineHeight: 1.05, whiteSpace: "nowrap",
    boxShadow: "0 12px 26px rgba(0,0,0,0.35)" }}>{text}</div>
);

/** soft ground strip at the panel bottom so everyone stands on something */
export const Ground: React.FC<{ y: number; x0?: number; x1?: number; color?: string; y1?: number }> = ({ y, x0 = 48, x1 = 1032, color = "rgba(5,14,18,0.45)", y1 = 830 }) => (
  <div style={{ position: "absolute", left: x0, top: y, width: x1 - x0, height: y1 - y, background: color, borderTop: "4px solid rgba(245,247,246,0.18)" }} />
);

// ---------------------------------------------------------------------------------------------------------------------
// Layout: split (face below) or screen (face dropped, x 35..1045, y 220..1470, captions 1358..1452, button column x>945 y>1160)
// ---------------------------------------------------------------------------------------------------------------------
export type Lay = { F: boolean; M?: boolean };
export const LAYS = { split: { G: 800, top: 240, x0: 48, x1: 1032, y1: 830 }, screen: { G: 1320, top: 220, x0: 35, x1: 1045, y1: 1470 } };
export const lay = (F: boolean) => (F ? LAYS.screen : LAYS.split);
/** the stage floor for a layout */
export const Floor: React.FC<{ F: boolean }> = ({ F }) => { const L = lay(F); return <Ground y={L.G} x0={L.x0} x1={L.x1} y1={L.y1} />; };

/** museum glass case on a pedestal: (cx, G) = pedestal base centre; w x h glass box; cut 0..1 traces a circle, popped 0..1 the disc falls */
export const GlassCase: React.FC<{ cx: number; G: number; w: number; h: number; ped: number; cut: number; popped: number; alarm?: number; id?: string; children?: React.ReactNode }> =
  ({ cx, G, w, h, ped, cut, popped, alarm = 0, id = "case", children }) => {
  const gy = G - ped - h, r = Math.min(w, h) * 0.3, ccx = cx + w * 0.18, ccy = gy + h * 0.5;
  const circ = 2 * Math.PI * r;
  return (
    <div style={{ position: "absolute", left: 0, top: 0 }}>
      <div data-clawd="prop" data-clawd-id={id + "-ped"} style={{ position: "absolute", left: cx - w * 0.42, top: G - ped, width: w * 0.84, height: ped, background: "linear-gradient(180deg,#C9D1D4,#8C979C)", borderTop: `8px solid ${INK}`, boxSizing: "border-box" }} />
      {children}
      <svg data-clawd="prop" data-clawd-id={id} width={w} height={h} style={{ position: "absolute", left: cx - w / 2, top: gy, overflow: "visible" }}>
        <rect x={0} y={0} width={w} height={h} fill="rgba(180,225,235,0.18)" stroke={alarm > 0 ? GLOW : INK} strokeWidth={6} opacity={1} />
        <path d={`M ${w * 0.08} ${h * 0.12} L ${w * 0.3} ${h * 0.12}`} stroke="rgba(255,255,255,0.6)" strokeWidth={6} />
        {cut > 0 && <circle cx={ccx - (cx - w / 2)} cy={ccy - gy} r={r} fill="none" stroke={INK} strokeWidth={4} strokeDasharray={`${circ * cut} ${circ}`} />}
        {popped > 0 && <circle cx={ccx - (cx - w / 2)} cy={ccy - gy} r={r} fill="#0B1A20" opacity={0.55} />}
      </svg>
      {popped > 0 && popped < 1 && <div style={{ position: "absolute", left: ccx - r, top: ccy - r + popped * 120, width: 2 * r, height: 2 * r, borderRadius: "50%", border: `4px solid ${INK}`, background: "rgba(180,225,235,0.35)", opacity: 1 - popped, transform: `rotate(${popped * 90}deg) scaleY(${1 - popped * 0.6})` }} />}
    </div>
  );
};

/** PUBLISH gate on a test track: two posts, a sign and a barrier arm (up 0..1) */
export const Gate: React.FC<{ x: number; G: number; h: number; up: number; flash?: number; k?: number; arm?: number }> = ({ x, G, h, up, flash = 0, k = 1, arm = 230 }) => (
  <div style={{ position: "absolute", left: 0, top: 0 }}>
    <div data-clawd="prop" data-clawd-id="gate-post" style={{ position: "absolute", left: x - 14 * k, top: G - h, width: 28 * k, height: h, background: "#3A464C", borderTop: `6px solid ${STEEL}`, boxSizing: "border-box" }} />
    <Plaque x={x} y={G - h - 40 * k} text="PUBLISH" size={Math.round(44 * k)} id="gate-sign" bg={flash ? RUST : TEAL_D} />
    <div data-clawd="prop" data-clawd-id="gate-arm" style={{ position: "absolute", left: x - arm * k, top: G - h * 0.25, width: arm * k, height: 22 * k, transformOrigin: "100% 50%", transform: `rotate(${up * 80}deg)`,
      background: `repeating-linear-gradient(90deg, ${RUST} 0 ${30 * k}px, ${INK} ${30 * k}px ${60 * k}px)`, borderRadius: 6 }} />
  </div>
);

/** a pixel go-kart under a seated Clawd; (x, G) = ground centre */
export const Kart: React.FC<{ x: number; G: number; u: number; t: number; moving?: boolean; dir?: number }> = ({ x, G, u, t, moving, dir = 1 }) => {
  const sp = moving ? Math.floor(t * 20) % 2 : 0;
  return (
    <svg width={34 * u} height={10 * u} viewBox="0 0 34 10" shapeRendering="crispEdges" style={{ position: "absolute", left: x - 17 * u, top: G - 10 * u, overflow: "visible", transform: dir < 0 ? "scaleX(-1)" : undefined }}>
      <g data-clawd="prop" data-clawd-id="kart">
        <rect x={3} y={2} width={28} height={4} fill={RUST} /><rect x={3} y={2} width={28} height={1} fill={EMBER} /><rect x={29} y={0} width={4} height={6} fill={INK} />
        <rect x={0} y={3} width={3} height={2} fill={STEEL_D} />
        {[6, 24].map((wx) => <g key={wx}><rect x={wx - 3} y={5} width={6} height={5} fill="#15191C" /><rect x={wx - 1} y={6 + sp} width={2} height={2} fill={STEEL} /></g>)}
      </g>
    </svg>
  );
};

/** a tall corporate tower with a window grid; broken = index of the smashed window (row*cols+col), sign on the roof */
export const Tower: React.FC<{ x0: number; x1: number; top: number; G: number; rows: number; cols: number; broken?: number; brokeP?: number; lit?: number[]; id?: string }> =
  ({ x0, x1, top, G, rows, cols, broken = -1, brokeP = 0, lit = [], id = "tower" }) => {
  const w = x1 - x0, h = G - top, cw = w / cols, rh = (h - 30) / rows;
  const wins: React.ReactNode[] = [];
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const i = r * cols + c, bx = x0 + c * cw + cw * 0.18, by = top + 30 + r * rh + rh * 0.16, ww = cw * 0.64, hh = rh * 0.62;
    const isB = i === broken && brokeP > 0;
    wins.push(<rect key={i} x={bx} y={by} width={ww} height={hh} fill={isB ? "#0A1013" : lit.includes(i) ? "#F4C04A" : "#5E8FA0"} opacity={isB ? 1 : 0.85} />);
    if (isB) [0, 1, 2, 3].forEach((q) => wins.push(<rect key={i + "s" + q} x={bx + ww * (0.2 + 0.2 * q)} y={by + hh + brokeP * (30 + q * 25)} width={8} height={8} fill="#BFE6EE" opacity={1 - brokeP * 0.8} />));
  }
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", pointerEvents: "none" }}>
      <g data-clawd="prop" data-clawd-id={id}><rect x={x0} y={top} width={w} height={h} fill="#26343C" /><rect x={x0} y={top} width={w} height={14} fill={STEEL} /><rect x={x0} y={top} width={10} height={h} fill="#2F3F48" />
      {wins}</g>
    </svg>
  );
};

/** thought bubble: (cx, cy) centre, w x h; flip 0..1 turns the plan from a blueprint into a burglar plan (red Xs) */
export const Plan: React.FC<{ x: number; y: number; w: number; h: number; flip: number; xs?: { x: number; y: number; at: number }[]; path?: number; t: number; id?: string; bubble?: boolean }> =
  ({ x, y, w, h, flip, xs = [], path = 0, t, id = "plan", bubble = false }) => {
  const sx = Math.abs(Math.cos(flip * Math.PI)), burglar = flip >= 0.5;
  const bg = burglar ? "#1A0F12" : "#14466B", ln = burglar ? "#FF8A78" : "#BFE3F5";
  const P = (fx: number, fy: number) => [x + fx * w, y + fy * h];
  const [ax, ay] = P(0.12, 0.88), [bx, by] = P(0.3, 0.5), [cx2, cy2] = P(0.62, 0.42), [dx, dy] = P(0.8, 0.22);
  const pd = `M ${ax} ${ay} L ${bx} ${by} L ${cx2} ${cy2} L ${dx} ${dy}`;
  return (
    <div data-clawd="prop" data-clawd-id={id} style={{ position: "absolute", left: 0, top: 0 }}>
      {bubble && [0.18, 0.1].map((r, i) => <div key={i} style={{ position: "absolute", left: x + w * (0.12 - i * 0.08), top: y + h + 14 + i * 34, width: w * r * 0.4, height: w * r * 0.4, borderRadius: "50%", background: INK }} />)}
      <div style={{ position: "absolute", left: x, top: y, width: w, height: h, transform: `scaleX(${Math.max(0.02, sx)})`, background: bg, border: `8px solid ${INK}`, borderRadius: bubble ? 40 : 14, boxSizing: "border-box", overflow: "hidden" }}>
        <svg width={w} height={h} viewBox={`${x} ${y} ${w} ${h}`} style={{ position: "absolute", left: -8, top: -8 }}>
          {Array.from({ length: 9 }, (_, i) => <line key={"g" + i} x1={x + (i + 1) * w / 10} y1={y} x2={x + (i + 1) * w / 10} y2={y + h} stroke={ln} strokeOpacity={0.18} strokeWidth={2} />)}
          {Array.from({ length: 5 }, (_, i) => <line key={"h" + i} x1={x} y1={y + (i + 1) * h / 6} x2={x + w} y2={y + (i + 1) * h / 6} stroke={ln} strokeOpacity={0.18} strokeWidth={2} />)}
          {/* floor plan: outer wall, rooms, a door gap, the vault circle */}
          <rect x={x + w * 0.1} y={y + h * 0.14} width={w * 0.8} height={h * 0.74} fill="none" stroke={ln} strokeWidth={6} />
          <line x1={x + w * 0.45} y1={y + h * 0.14} x2={x + w * 0.45} y2={y + h * 0.6} stroke={ln} strokeWidth={5} />
          <line x1={x + w * 0.1} y1={y + h * 0.6} x2={x + w * 0.62} y2={y + h * 0.6} stroke={ln} strokeWidth={5} />
          <circle cx={dx} cy={dy + h * 0.1} r={h * 0.1} fill="none" stroke={ln} strokeWidth={5} />
          {burglar && path > 0 && <path d={pd} fill="none" stroke={GLOW} strokeWidth={6} strokeDasharray="16 12" pathLength={100} strokeDashoffset={0} style={{ strokeDasharray: `${path * 100} 100` }} />}
          {burglar && xs.filter((q) => t >= q.at).map((q, i) => { const [qx, qy] = P(q.x, q.y), k = 0.6 + 0.4 * pop(t, q.at, 420, 12), s2 = h * 0.07 * k;
            return <g key={i}><line x1={qx - s2} y1={qy - s2} x2={qx + s2} y2={qy + s2} stroke={GLOW} strokeWidth={10} strokeLinecap="round" /><line x1={qx + s2} y1={qy - s2} x2={qx - s2} y2={qy + s2} stroke={GLOW} strokeWidth={10} strokeLinecap="round" /></g>; })}
        </svg>
      </div>
    </div>
  );
};

/** a big rubber stamp, TESTED on its label, covered in cobwebs (never used); (x, y) = handle top centre, k scale */
export const Stamp: React.FC<{ x: number; y: number; k?: number; rot?: number; web?: number }> = ({ x, y, k = 1, rot = 0, web = 1 }) => (
  <div data-clawd="prop" data-clawd-id="stamp" style={{ position: "absolute", left: x - 110 * k, top: y, width: 220 * k, height: 230 * k, transform: `rotate(${rot}deg)`, transformOrigin: "50% 0%" }}>
    <div style={{ position: "absolute", left: 70 * k, top: 0, width: 80 * k, height: 70 * k, borderRadius: `${40 * k}px ${40 * k}px ${10 * k}px ${10 * k}px`, background: "#8C5A34", borderTop: `${8 * k}px solid #A8703F`, boxSizing: "border-box" }} />
    <div style={{ position: "absolute", left: 92 * k, top: 66 * k, width: 36 * k, height: 50 * k, background: "#6E4426" }} />
    <div style={{ position: "absolute", left: 0, top: 112 * k, width: 220 * k, height: 90 * k, background: "#4A3626", borderRadius: 10 * k, display: "flex", alignItems: "center", justifyContent: "center", border: `${5 * k}px solid ${TEAL_D}`, boxSizing: "border-box" }}>
      <div style={{ ...HEAVY, fontSize: 46 * k, color: INK, letterSpacing: 0 }}>TESTED</div>
    </div>
    <div style={{ position: "absolute", left: 4 * k, top: 200 * k, width: 212 * k, height: 26 * k, background: "#2A1B10", borderRadius: 6 * k }} />
    {web > 0 && <svg width={220 * k} height={230 * k} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }} opacity={web}>
      {[[20, 110, 70, 30], [200, 110, 150, 30], [20, 110, 60, 200], [200, 112, 168, 210]].map(([a, b, c, d], i) => <line key={i} x1={a * k} y1={b * k} x2={c * k} y2={d * k} stroke="rgba(245,247,246,0.8)" strokeWidth={2} />)}
      {[0.35, 0.65].map((q, i) => <path key={"c" + i} d={`M ${(20 + 50 * q) * k} ${(110 - 80 * q) * k} Q ${110 * k} ${(60 + 40 * i) * k} ${(200 - 50 * q) * k} ${(110 - 80 * q) * k}`} fill="none" stroke="rgba(245,247,246,0.7)" strokeWidth={2} />)}
    </svg>}
  </div>
);
