// a92_audit (2026-12-11, clawd9294, reel 92 s5_audit AND s5_survive; one beat, same props in both sections so the join is seamless)
// s5_audit "Second, security audit. Agents go looking for weak spots in your code."  DETECTIVES (Ollie's pick).
//   Window phase (at .. wallAt): a centred rebuilt GitHub window for the REAL skill (github.com/cloudflare/security-audit-skill,
//   real Cloudflare mark, real About line). On "Second" a Detective Clawd pops out of the Cloudflare tile and lands on the body;
//   on "security" his torch beam sweeps the skill name; on "audit" the name is underlined.
//   Wall phase (wallAt ..): the code is a brick wall. On "Agents" three Detective Clawds poof in; on "go looking" their torch
//   beams sweep the wall; on "weak", "spots", "in", "your", "code" a beam finds a crack (it glows) and a flag is thrown into it.
// s5_survive "Then fresh agents try to knock each finding down. Whatever survives is a real problem worth fixing."  BOXERS.
//   On "Then" the detectives poof out and two Boxer Clawds poof in, bouncing; on "knock", "each", "finding", "down" they
//   jump-punch the flags: four fly off and fall. The fifth only wobbles; on "survives" the boxer hits it again, it springs back
//   and knocks him over (dizzy). On "real" a gold REAL tag stamps onto it; on "worth" it opens into the REAL finding from our
//   real run of the skill (caps/92/real/sa_run/out/summary.json: CRITICAL, Login form database injection) and on "fixing" its
//   real fix line (reels/92/final1210/audit_rows.json: check the email safely).
// The flags are unlabelled on purpose: the real run confirmed all 6 of its findings (0 refuted), so no real title is ever shown
// as knocked down.
import React from "react";
import { interpolate } from "remotion";
import { CustomProps } from "../../src/Section";
import { BODY, HEAVY, INK, RUST, EMBER, TEAL_D, popT } from "../../kit";
import { ClawdSprite, Dust, placeClawd, P, Seg, Placed } from "../_shared/clawd";
import { IconTile } from "../_shared/icon";
import { RebuiltWinView } from "../_shared/rebuiltwin";
import { Costume92 } from "./costumes92";
import { BrickWall } from "./o92_world";
import { Backdrop, Boxer, CardClip, Crack, Flag, Folder, Rock, Pin, G as G0, GOLD, Poof, isScreen, clamp, ease, easeOut, pennantCentre } from "./a92_kit";

export const CF = "reels/92/assets/a92_cf_norm.png";
type Crk = { x: number; y: number; det: number };
type WLay = { U: number; G: number; FU: number; CR: Crk[]; DX: number[]; dir: Record<number, number>; A0: number; B0: number; sitX: number;
  fly: [number, number]; tag: [number, number]; card: { x: number; y: number; w: number; s: number }; wall: { x0: number; x1: number; yb: number; rows: number; top: number }; box: number[] };
// cracks (flag bases) in throw order: weak, spots, in, your, code; det = who finds it
const WL_SPLIT: WLay = { U: 8, G: 800, FU: 8, DX: [220, 540, 860],
  CR: [{ x: 160, y: 595, det: 0 }, { x: 470, y: 540, det: 1 }, { x: 800, y: 520, det: 2 }, { x: 310, y: 490, det: 0 }, { x: 880, y: 580, det: 2 }],
  dir: { 0: -1, 3: 1, 1: 1, 4: 1, 2: 1 }, A0: 300, B0: 780, sitX: 200, fly: [190, 900], tag: [96, -28], card: { x: 120, y: 256, w: 840, s: 1 },
  wall: { x0: 70, x1: 1010, yb: 652, rows: 7, top: 330 }, box: [50, 240, 980, 590] };
const WL_SCREEN: WLay = { U: 12, G: 1310, FU: 12, DX: [228, 540, 770],   // fixpass1211: left detective 18 px in from the edge (was 1 px clear)
 
  CR: [{ x: 404, y: 770, det: 0 }, { x: 470, y: 470, det: 1 }, { x: 456, y: 680, det: 2 }, { x: 374, y: 600, det: 0 }, { x: 430, y: 880, det: 2 }],   // fixpass1211: 0, 3 right 24 px, 2 left 24 px (boxer squash frames were 16 px out)
  dir: { 0: 1, 3: 1, 1: 1, 4: -1, 2: -1 }, A0: 270, B0: 740, sitX: 210, fly: [200, 760], tag: [150, -50], card: { x: 80, y: 250, w: 840, s: 1.1 },
  wall: { x0: 48, x1: 1032, yb: 900, rows: 14, top: 256 }, box: [35, 220, 1010, 1250] };
const SURV = 1;
type V2 = [number, number];
const kf = (k: [number, number, number][], t: number): V2 => {   // [t, x, y] eased keyframes
  if (t <= k[0][0]) return [k[0][1], k[0][2]];
  for (let i = 1; i < k.length; i++) if (t < k[i][0]) { const a = k[i - 1], b = k[i], e = ease((t - a[0]) / (b[0] - a[0])); return [a[1] + (b[1] - a[1]) * e, a[2] + (b[2] - a[2]) * e]; }
  const l = k[k.length - 1]; return [l[1], l[2]];
};

/** a costumed Clawd, optionally scaled about his feet (pop in / out) */
const Who: React.FC<{ pl: Placed; kind: "detective" | "boxer"; id: string; sc?: number; pL?: number; pR?: number; shadow?: boolean; u?: number }> = ({ pl, kind, id, sc = 1, pL = 0, pR = 0, shadow = true, u: U = 8 }) => {
  if (!pl.visible || sc <= 0.01) return null;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: `scale(${sc})`, transformOrigin: `${pl.x}px ${pl.gy}px` }}>
      <ClawdSprite x={pl.x} y={pl.y} gy={pl.gy} air={pl.air} u={U} pose={pl.pose} id={id} shadow={shadow} />
      {kind === "detective" ? <Costume92 kind="detective" x={pl.x} y={pl.y} u={U} p={pl.pose} id={id} />
        : <Boxer x={pl.x} y={pl.y} u={U} p={pl.pose} punchL={pL} punchR={pR} id={id} />}
    </div>
  );
};
// torch tip (frame px) with the arm up: Costume92 draws the torch at grid x 23.5..26.5, y -1 + armRy
const torchTip = (pl: Placed, U = 8): V2 => [pl.x + (25 - 15) * U, pl.y + (-3 + pl.pose.armRy - 22 + pl.pose.dy) * U];
const Beam: React.FC<{ from: V2; to: V2; op: number; r?: number }> = ({ from, to, op, r = 62 }) => {
  if (op <= 0.01) return null;
  const a = Math.atan2(to[1] - from[1], to[0] - from[0]), nx = -Math.sin(a), ny = Math.cos(a);
  const pts = `${from[0] + nx * 8},${from[1] + ny * 8} ${to[0] + nx * r},${to[1] + ny * r} ${to[0] - nx * r},${to[1] - ny * r} ${from[0] - nx * 8},${from[1] - ny * 8}`;
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", pointerEvents: "none" }}>
      <polygon points={pts} fill="#FFE9A8" opacity={0.22 * op} />
      <ellipse cx={to[0]} cy={to[1]} rx={r} ry={r * 0.8} fill="#FFE9A8" opacity={0.42 * op} />
      <ellipse cx={to[0]} cy={to[1]} rx={r * 0.55} ry={r * 0.45} fill="#FFF6D8" opacity={0.35 * op} />
    </svg>
  );
};

const Audit: React.FC<CustomProps> = ({ t, props: p, panel }) => {
  const wallAt: number = p.wallAt;
  const fl: number[] = p.flags;
  // ------------------------------------------------ window phase ------------------------------------------------
  if (t < wallAt) {
    const W0 = { x: 50, y: 240, w: 980, h: 590 };
    const secondAt: number = p.secondAt, secAt: number = p.secAt, auditAt: number = p.auditAt;
    const tile = { x: W0.x + 44, y: W0.y + 64 + 40, s: 150 };
    const tc: V2 = [tile.x + tile.s / 2, tile.y + tile.s / 2];
    const track: Seg[] = [
      { t0: secondAt - 0.03, t1: secondAt + 0.05, kind: "hold", to: [tc[0], tc[1] + 80], mood: "excited" },
      { t0: secondAt + 0.05, t1: secondAt + 0.33, kind: "jump", from: [tc[0], tc[1] + 80], to: [800, G0], h: 60 },
      { t0: secondAt + 0.33, t1: secAt - 0.05, kind: "hold", to: [800, G0], mood: "smug" },
      { t0: secAt - 0.05, t1: wallAt + 1, kind: "hold", to: [800, G0], mood: "excited" },
      { t0: auditAt, t1: auditAt + 0.3, kind: "fx", emote: "sparkles" },
    ];
    const pl = placeClawd(track, t, (q: P) => [q[0], q[1]]);
    pl.pose.armR = t >= secAt - 0.08 ? "up" : pl.pose.armR;
    const sc = interpolate(clamp((t - (secondAt - 0.03)) / (4 / 30)), [0, 1], [0.3, 1]);
    const head = { x: 274, y: 344 + 30 };
    const bx = interpolate(t, [secAt, auditAt], [300, 900], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    const ul = easeOut((t - auditAt) / (5 / 30));
    const nameS = 1 + 0.06 * (t >= auditAt ? Math.max(0, 1 - (t - auditAt) / 0.2) : 0);
    return (
      <div style={{ position: "absolute", inset: 0 }}>
        <RebuiltWinView t={t} p={{ ...W0, at: p.at, url: "github.com/cloudflare/security-audit-skill", favicon: "github" }}>
          {(g) => (
            <div style={{ position: "absolute", inset: 0 }}>
              <IconTile logo={CF} size={tile.s} radius={30} bg="#FFFFFF" border="3px #D8DEE2" set="a92cf" style={{ position: "absolute", left: 44, top: 40 }} />
              <div style={{ position: "absolute", left: 224, top: 52, ...HEAVY, textTransform: "none", letterSpacing: -1.5, fontSize: 60, color: "#15212A", whiteSpace: "nowrap", transform: `scale(${nameS})`, transformOrigin: "0 50%" }}>security-audit-skill</div>
              {ul > 0 && <div style={{ position: "absolute", left: 224, top: 128, width: 650 * ul, height: 9, borderRadius: 5, background: EMBER }} />}
              <div style={{ position: "absolute", left: 226, top: 146, ...BODY, fontSize: 34, color: "#5B6B73" }}>cloudflare</div>
              <div style={{ position: "absolute", left: 44, top: 236, width: 600, ...BODY, fontSize: 36, lineHeight: 1.3, color: "#24343B" }}>
                A coding-agent skill for multi-phase security audits with independently verified, machine-readable findings
              </div>
            </div>
          )}
        </RebuiltWinView>
        {t >= secAt - 0.05 && pl.visible && <Beam from={torchTip(pl)} to={[bx, head.y]} op={clamp((t - secAt + 0.05) / 0.08)} r={56} />}
        {t >= secondAt - 0.03 && <Who pl={pl} kind="detective" id="det_win" sc={sc} shadow={t >= secondAt + 0.33} />}
        <Poof t={t} at={secondAt - 0.03} x={tc[0]} y={tc[1]} />
      </div>
    );
  }
  // ------------------------------------------------ wall phase ------------------------------------------------
  // layout: split (Ollie's approved v1) or screen (tall safe area: a tall wall, flags in a central column at many heights,
  // boxers either side jumping high; floor at 1150 so nothing sits in the button column below y 1160)
  const scr = isScreen(panel);
  const W = scr ? WL_SCREEN : WL_SPLIT;
  const U = W.U, G = W.G, FU = W.FU, CR = W.CR, DX = W.DX, ks8 = U / 8;
  const agentsAt: number = p.agentsAt, goAt: number = p.goAt, outAt: number = p.outAt;
  const freshAt: number = p.freshAt ?? 1e9, bounceAt: number = p.bounceAt ?? 1e9;
  const surviveAt: number = p.surviveAt ?? 1e9, realAt: number = p.realAt ?? 1e9, worthAt: number = p.worthAt ?? 1e9, fixAt: number = p.fixAt ?? 1e9;
  const withDir = (k: number[][]): [number, number, number][] => k.map(([T, f, d]) => [T, f, W.dir[f] ?? d]);
  const KA = withDir(p.knocksA ?? []), KB = withDir(p.knocksB ?? []);   // [t, flag, dir]
  const pc = (f: number) => pennantCentre(CR[f].x, CR[f].y, FU);
  // detectives: beam keyframes (split: the approved hand-placed sweep; screen: generated from the cracks)
  const BEAMK: [number, number, number][][] = scr ? DX.map((x, k) => {
    const out: [number, number, number][] = [[goAt, x + (k - 1) * 90, W.wall.top + 90], [goAt + 0.3, x - (k - 1) * 140, W.wall.top + 260]];
    CR.forEach((c, i) => { if (c.det === k) out.push([fl[i] - 0.25, c.x, c.y], [fl[i] + 0.08, c.x, c.y]); });
    const l = out[out.length - 1]; out.push([l[0] + 0.35, x, W.wall.top + 150]);
    return out.sort((a, b) => a[0] - b[0]);
  }) : [
    [[goAt, 330, 350], [goAt + 0.25, 110, 420], [fl[0] - 0.25, 160, 595], [fl[0] + 0.08, 160, 595], [fl[3] - 0.26, 420, 380], [fl[3] - 0.08, 310, 490], [fl[3] + 0.08, 310, 490], [fl[3] + 0.34, 200, 350]],
    [[goAt, 420, 360], [goAt + 0.3, 680, 440], [fl[1] - 0.25, 470, 540], [fl[1] + 0.08, 470, 540], [fl[1] + 0.35, 600, 350], [fl[1] + 0.65, 700, 490], [fl[1] + 0.9, 500, 400]],
    [[goAt, 950, 350], [goAt + 0.3, 700, 350], [fl[2] - 0.25, 800, 520], [fl[2] + 0.06, 800, 520], [fl[4] - 0.1, 880, 580], [fl[4] + 0.08, 880, 580], [fl[4] + 0.3, 950, 400]],
  ];
  const dets = DX.map((x, k) => {
    const inA = agentsAt + k * 2 / 30, outK = outAt + k * 1.5 / 30;
    const mine = CR.map((c, i) => ({ c, i })).filter((q) => q.c.det === k);
    const track: Seg[] = p.enter === "drop"
      ? [{ t0: inA - 0.26, t1: inA, kind: "jump", from: [x, W.box[1] - 40], to: [x, G], h: 10, mood: "wide" }, { t0: inA, t1: outK, kind: "hold", to: [x, G], mood: "smug" }]
      : [{ t0: inA, t1: outK, kind: "hold", to: [x, G], mood: "smug" }];
    mine.forEach(({ i }) => track.push({ t0: fl[i] - 0.18, t1: fl[i] + 0.25, kind: "fx", mood: "excited", emote: "exclaim", emoteDur: 0.25 }));
    const pl = placeClawd(track, t, (q: P) => [q[0], q[1]]);
    if (t >= goAt - 0.04 || (scr && p.enter === "drop")) pl.pose.armR = "up";   // fixpass1211
    const throwing = mine.some(({ i }) => t >= fl[i] - 0.16 && t < fl[i] + 0.04);
    if (throwing) pl.pose.armL = "up";
    const sc = p.enter === "drop" ? (t < inA - 0.26 ? 0 : t >= outK ? 1 - clamp((t - outK) / (3 / 30)) : 1)
      : t < inA ? 0 : t >= outK ? 1 - clamp((t - outK) / (3 / 30)) : interpolate(clamp((t - inA) / (4 / 30)), [0, 1], [0.3, 1]);
    return { pl, sc, inA, outK, beamTo: kf(BEAMK[k], t) };
  });
  // boxers
  const boxTrack = (x0: number, ks: [number, number, number][], tail: Seg[]): Seg[] => {
    let x = x0, tc = freshAt;
    const segs: Seg[] = [];
    ks.forEach(([T, f, dir], j) => {
      const [tx, ty] = pc(f), bx = tx - dir * 17 * U, h = G - (ty + 9.5 * U);
      const isLast = j === ks.length - 1 && tail.length > 0 && f === SURV && ks.filter((q) => q[1] === SURV).length > 1;
      if (Math.abs(bx - x) > 1) { const r0 = Math.max(tc, T - 0.13 - Math.max(0.09, Math.abs(bx - x) / 1200)); segs.push({ t0: tc, t1: r0, kind: "hold", to: [x, G], mood: "excited" }, { t0: r0, t1: T - 0.13, kind: "run", from: [x, G], to: [bx, G], dir: Math.sign(bx - x) }); }
      else segs.push({ t0: tc, t1: T - 0.13, kind: "hold", to: [x, G], mood: "angry" });
      if (isLast) { segs.push({ t0: T - 0.13, t1: T, kind: "jump", from: [bx, G], to: [bx, G - h], h: 30, mood: "angry" }); tc = T; x = bx; return; }
      segs.push({ t0: T - 0.13, t1: T + 0.13, kind: "jump", from: [bx, G], to: [bx, G], h: h, mood: "angry" });
      x = bx; tc = T + 0.13;
    });
    // fixpass1211: the run-in starts INSIDE the panel (it used to start 120 px outside it), clear of the button column in screen mode
    const runFrom = x0 < 540 ? Math.min(x0, W.box[0] + 16 * U + 6) : Math.max(x0, Math.min(W.box[0] + W.box[2] - 16 * U - 6, scr ? 945 - 16 * U - 6 : 9e9));
    const head: Seg[] = p.boxEnter === "run" ? [{ t0: freshAt - 0.3, t1: freshAt, kind: "run", from: [runFrom, G], to: [x0, G], dir: x0 < 540 ? 1 : -1 }] : [];
    return [...head, { t0: freshAt, t1: segs.length ? segs[0].t0 : 9e9, kind: "hold", to: [x0, G], mood: "excited" }, ...segs.filter((s) => s.t1 > s.t0), ...tail.map((s) => ({ ...s, t0: Math.max(s.t0, tc) }))];
  };
  const lastA = KA[KA.length - 1];
  const sxA = lastA ? pc(lastA[1])[0] - lastA[2] * 17 * U : W.A0;
  const hA = lastA ? G - (pc(lastA[1])[1] + 9.5 * U) : 0;
  const trA = boxTrack(W.A0, KA, lastA ? [
    { t0: surviveAt, t1: surviveAt + 0.34, kind: "jump", from: [sxA, G - hA], to: [W.sitX, G], h: 60 * ks8, mood: "dizzy" },
    { t0: surviveAt + 0.34, t1: realAt + 0.3, kind: "hold", pose: "sit", to: [W.sitX, G], mood: "dizzy" },
    { t0: realAt + 0.3, t1: fixAt, kind: "hold", to: [W.sitX, G], mood: "happy" },
    { t0: fixAt, t1: 9e9, kind: "hold", pose: "hooray", to: [W.sitX, G] },
  ] : []);
  const KBl = KB[KB.length - 1];
  const bEnd = KBl ? pc(KBl[1])[0] - KBl[2] * 17 * U : W.B0;
  const trB = boxTrack(W.B0, KB, [
    { t0: 0, t1: surviveAt, kind: "hold", to: [bEnd, G], mood: "wide", dir: -1 },
    { t0: surviveAt, t1: realAt, kind: "hold", pose: "facepalm", dir: -1, to: [bEnd, G] },
    { t0: realAt, t1: 9e9, kind: "hold", pose: "fistpump", dir: -1, to: [bEnd, G] },
  ]);
  const punchAmt = (ks: [number, number, number][], side: number) => ks.reduce((m, [T, , dir]) => (dir === side ? Math.max(m, t >= T - 0.06 && t < T + 0.08 ? (t < T ? easeOut((t - T + 0.06) / 0.06) : 1 - (t - T) / 0.08) : 0) : m), 0);
  const plA = placeClawd(trA, t, (q: P) => [q[0], q[1]]), plB = placeClawd(trB, t, (q: P) => [q[0], q[1]]);
  [plA, plB].forEach((pl) => { if (pl.pose.armL === "side" && pl.pose.armR === "side") { pl.pose.armL = "fwd"; pl.pose.armR = "fwd"; } });
  const bounce = (k: number) => (t >= bounceAt && t < bounceAt + 0.5 ? Math.abs(Math.sin((t - bounceAt) * 12 + k)) * -10 * ks8 : 0);
  if (t < (KA[0]?.[0] ?? 9e9) - 0.3) { plA.y += bounce(0); }
  if (t < (KB[0]?.[0] ?? 9e9) - 0.3) { plB.y += bounce(1); }
  const popIn = p.boxEnter === "run" ? freshAt - 0.3 : freshAt;   // fixpass1211: the run-in pops in at its (inside) start point
  const scA = interpolate(clamp((t - popIn) / (4 / 30)), [0, 1], [0.3, 1]), scB = interpolate(clamp((t - popIn - (p.boxEnter === "run" ? 0 : 2 / 30)) / (4 / 30)), [0, 1], [0.3, 1]);
  const boxing = t >= freshAt - (p.boxEnter === "run" ? 0.3 : 0);
  // flags
  const knockOf = (f: number) => [...KA, ...KB].filter((q) => q[1] === f).sort((a, b) => a[0] - b[0]);
  const [flo, fhi] = W.fly;
  const MK: React.FC<any> = (q) => {
    const [fx, fy] = pennantCentre(q.x, q.y, FU);
    if (p.mark === "folder") return <Folder x={fx} y={fy} w={12 * FU} rot={q.rot} op={q.op ?? 1} />;
    if (p.mark === "rock") return <Rock x={fx} y={fy} w={11 * FU} rot={q.rot} op={q.op ?? 1} />;
    if (p.mark === "pin") return <Pin x={q.x + 5 * FU} y={q.y} h={15 * FU} rot={q.rot} op={q.op ?? 1} />;
    return <Flag {...q} />;
  };
  const flags = CR.map((c, i) => {
    const T = fl[i]; if (t < T - 0.16) return null;
    if (t < T) {   // thrown from the detective
      const from: V2 = [DX[c.det] - 40 * ks8, G - 150 * ks8], u = (t - (T - 0.16)) / 0.16;
      const x = from[0] + (c.x - from[0]) * u, y = from[1] + (c.y - from[1]) * u - 120 * ks8 * Math.sin(Math.PI * u);
      return <MK key={i} u={FU} x={x} y={y} rot={-360 * (1 - u)} s={0.6 + 0.4 * u} />;
    }
    const ks = knockOf(i);
    if (i !== SURV && ks.length && t >= ks[0][0]) {
      const dt = t - ks[0][0], dir = ks[0][2], v0 = 260 * ks8, gg = 1900 * ks8;
      const yy = c.y - v0 * dt + gg * dt * dt, landT = (v0 + Math.sqrt(v0 * v0 + 4 * gg * Math.max(0, G - 10 * FU - c.y))) / (2 * gg);
      if (dt < landT) return <MK key={i} u={FU} x={Math.max(flo, Math.min(fhi, c.x + dir * 300 * ks8 * dt))} y={yy} rot={dir * 900 * dt} />;
      const lx = Math.max(flo, Math.min(fhi, c.x + dir * 300 * ks8 * landT)), fc = (dt - landT) / 0.25;
      if (fc >= 1) return null;   // flat on the floor, then gone in a puff
      return <React.Fragment key={i}><MK u={FU} x={lx} y={G - 4 * FU} rot={-80} op={1 - fc} /><Poof t={t} at={ks[0][0] + landT} x={lx - 5 * FU} y={G - 6 * FU} s={0.7 * ks8} /></React.Fragment>;
    }
    let rot = 0;
    ks.forEach(([K], j) => { const dt = t - K; if (dt >= 0) rot = (j === 0 ? 24 : 38) * Math.exp(-5 * dt) * Math.sin(dt * 26); });
    return <MK key={i} u={FU} x={c.x} y={c.y} rot={rot} s={t < T + 0.1 ? 1 + 0.15 * (1 - (t - T) / 0.1) : 1} />;
  });
  // REAL tag and the real finding
  const realE = t >= realAt ? clamp(popT(t, realAt, 420, 16)) : 0;
  const realS = t >= realAt ? interpolate(clamp((t - realAt) / (4 / 30)), [0, 1], [2, 1]) : 0;
  const cardE = popT(t, worthAt, 300, 15), fixE = popT(t, fixAt, 320, 15);
  const [spx, spy] = pc(SURV), C = W.card, ts = FU / 8;
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <CardClip box={W.box}>
        <Backdrop g={G} box={W.box} />
        <BrickWall x0={W.wall.x0} x1={W.wall.x1} yb={W.wall.yb} rows={W.wall.rows} bh={46} bw={136} t={t} id="a92wall" />
        {CR.map((c, i) => <Crack key={i} x={c.x} y={c.y} k={i} lit={clamp((t - (fl[i] - 0.12)) / 0.1)} />)}
        {t >= goAt && t < outAt && dets.map((d, k) => d.sc > 0.5 && <Beam key={k} from={torchTip(d.pl, U)} to={d.beamTo} r={62 * ks8} op={clamp((t - goAt) / 0.1) * (1 - clamp((t - outAt + 0.06) / 0.06))} />)}
      </CardClip>
      {flags}
      {dets.map((d, k) => <React.Fragment key={k}>
        {t < d.outK + 0.2 && <Who pl={d.pl} kind="detective" id={"det" + k} sc={d.sc} u={U} />}
        <Poof t={t} at={p.enter === "drop" ? d.inA - 0.02 : d.inA} x={DX[k]} y={G - (p.enter === "drop" ? (scr ? 80 : 20) : 70) * ks8} s={ks8} />{/* fixpass1211: screen landing dust stays above the caption band */}
        <Poof t={t} at={d.outK} x={DX[k]} y={G - 70 * ks8} s={ks8} />
      </React.Fragment>)}
      {boxing && <>
        <Dust track={trA} t={t} toBox={(q: P) => [q[0], q[1]]} u={U} />
        <Dust track={trB} t={t} toBox={(q: P) => [q[0], q[1]]} u={U} />
        <Who pl={plA} kind="boxer" id="boxA" sc={scA} pL={punchAmt(KA, -1)} pR={punchAmt(KA, 1)} u={U} />
        <Who pl={plB} kind="boxer" id="boxB" sc={scB} pL={punchAmt(KB, -1)} pR={punchAmt(KB, 1)} u={U} />
        {p.boxEnter !== "run" && <><Poof t={t} at={freshAt} x={W.A0} y={G - 70 * ks8} s={ks8} />
        <Poof t={t} at={freshAt + 2 / 30} x={W.B0} y={G - 70 * ks8} s={ks8} /></>}
      </>}
      {realE > 0.01 && (
        <div data-clawd="prop" style={{ position: "absolute", left: spx + W.tag[0], top: spy + W.tag[1], transform: `translate(-50%, -50%) rotate(-8deg) scale(${realS})`, opacity: clamp(realE * 3),
          background: GOLD, color: TEAL_D, ...HEAVY, fontSize: 60 * ts, lineHeight: 1, padding: `${12 * ts}px ${22 * ts}px ${10 * ts}px`, borderRadius: 14, border: `6px solid ${TEAL_D}`, boxShadow: "0 10px 22px rgba(0,0,0,0.35)" }}>REAL</div>
      )}
      {cardE > 0.01 && (
        <div style={{ position: "absolute", left: C.x, top: C.y, width: C.w, transform: `scale(${interpolate(cardE, [0, 1], [0.6, 1]) * C.s})`, transformOrigin: "50% 0", opacity: clamp(cardE * 3),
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
      )}
    </div>
  );
};
export default Audit;
