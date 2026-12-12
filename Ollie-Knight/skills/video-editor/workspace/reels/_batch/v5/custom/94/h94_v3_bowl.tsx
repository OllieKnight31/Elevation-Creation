// h94_v3_bowl (2026-12-11, clawd1211, h94_ agent; reel 94 s1_hack v3): "People are using Claude to hack their smart TVs and
// wipe out all their built-in apps". BOWLING (option 3). Full screen from frame 0: a bowling lane runs up to the parents' TV,
// whose crammed home screen is the pin deck. Clawd stomps at the bottom with a heavy ball (frame 0), lifts it overhead on
// "Claude", swings back on "to" and BOWLS on "hack"; it rolls up the lane on "their smart TVs" (the apps quiver). Cut to the
// split room on the jump cut: the ball smashes into the screen on "wipe" and every app scatters like pins on "out all their
// built-in", tumbling to the floor; clean screen on "apps" and Clawd cheers the strike.
// props: at, until, claudeAt, jumpAt, hackAt, tvsAt, wipeAt, wipeEnd, appsAt
import React from "react";
import { CustomProps } from "../../src/Section";
import { INK, RUST, EMBER, TEAL, TEAL_D } from "../../kit";
import { ClawdSprite, Dust, placeClawd, P, Seg } from "../_shared/clawd";
import { roomLayout, Room, TV, Clutter, Glints, APPS, Tile, Strip, TILE, BAN, STRIP_W, tileXY, clamp, ease, eOut, rnd } from "./h94_kit";

const Ball: React.FC<{ x: number; y: number; r: number; spin: number }> = ({ x, y, r, spin }) => (
  <div data-clawd="prop" data-clawd-id="ball" style={{ position: "absolute", left: x - r, top: y - r, width: 2 * r, height: 2 * r, borderRadius: r, background: `radial-gradient(circle at 35% 30%, #2C7A8A 0%, ${TEAL} 45%, #062B33 100%)`, boxShadow: "0 10px 20px rgba(0,0,0,0.4)", overflow: "hidden" }}>
    {[[0.38, 0.3], [0.58, 0.3], [0.48, 0.52]].map(([a, b], k) => {
      const ang = spin + Math.atan2(b - 0.5, a - 0.5), d = Math.hypot(a - 0.5, b - 0.5);
      const px = 0.5 + Math.cos(ang) * d, py = 0.5 + Math.sin(ang) * d * Math.cos(spin * 0.7);
      return <div key={k} style={{ position: "absolute", left: (px - 0.08) * 2 * r, top: (py - 0.08) * 2 * r, width: 0.16 * 2 * r, height: 0.16 * 2 * r, borderRadius: r, background: "#04161B", opacity: Math.cos(spin * 0.7) > -0.2 ? 1 : 0 }} />;
    })}
  </div>
);

const H94V3Bowl: React.FC<CustomProps> = ({ t, props: p, panel }) => {
  const at = p.at ?? 0;
  if (t < at || (p.until !== undefined && t >= p.until)) return null;
  const { claudeAt, jumpAt, hackAt, tvsAt, wipeAt, wipeEnd, appsAt } = p;
  const SCR = panel?.mode === "screen";
  const quiver = (i: number) => (t >= tvsAt ? Math.sin(t * 46 + i * 1.7) * 4 * clamp((t - tvsAt) / 0.25) : 0);
  if (SCR) {
    // ================= the lane (full screen): TV at the far end, Clawd at the foul line
    const U = 14, FEET = 1290, CX = 540;
    const TVB = { x: 300, y: 300, w: 480, h: 270 }, K = TVB.w / 760;
    const track: Seg[] = [
      { t0: at, t1: claudeAt, kind: "hold", pose: "stomp", to: [CX, FEET], mood: "angry", emote: "anger" },
      { t0: claudeAt, t1: jumpAt, kind: "hold", to: [CX, FEET], mood: "excited", emote: "sparkles" },
      { t0: jumpAt, t1: hackAt, kind: "hold", to: [CX, FEET], mood: "strain" },
      { t0: hackAt, t1: tvsAt, kind: "hold", to: [CX, FEET], mood: "excited" },
      { t0: tvsAt, t1: tvsAt + 1, kind: "hold", to: [CX, FEET], mood: "wide", emote: "exclaim", emoteDur: 0.35 },
    ];
    const toBox = (q: P): [number, number] => [q[0], q[1]];
    const pl = placeClawd(track, t, toBox);
    // ball: held in front, overhead on "Claude", swung back on "to", released on "hack"
    let bx = CX + 3 * U, by = FEET - 9 * U, br = 5 * U, spin = 0;
    if (t < claudeAt) { pl.pose.armL = pl.pose.armR = "fwd"; bx = CX; by = FEET - 9.5 * U + pl.pose.dy * U; }
    else if (t < jumpAt) { pl.pose.armL = pl.pose.armR = "up"; bx = CX; by = FEET - 22 * U - 4 * U; }
    else if (t < hackAt) { const s = ease((t - jumpAt) / (hackAt - jumpAt)); pl.pose.armR = "side"; pl.pose.armL = "up"; pl.pose.lean = -10 * s; bx = CX + (14 + 4 * s) * U; by = FEET - (8 + 8 * s) * U; }
    else {
      pl.pose.armR = "fwd"; pl.pose.armL = "up"; pl.pose.lean = 12 * (1 - clamp((t - hackAt - 0.3) / 0.3));
      const s = clamp((t - hackAt) / (1.8 - hackAt)), z = 1 + 3.4 * s;
      bx = CX + 6 * U / z; by = 520 + 690 / z; br = (5 * U) / Math.pow(z, 0.8); spin = (t - hackAt) * 18;
    }
    const laneTop = 600, laneBot = 1470;
    const lx = (y: number, side: number) => { const s = (y - laneTop) / (laneBot - laneTop); return 540 + side * (150 + 380 * s); };
    return (
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
        <div style={{ position: "absolute", left: 35, top: 220, width: 1010, height: 1250, borderRadius: 24, overflow: "hidden", background: `linear-gradient(180deg, #0B3843 0%, ${TEAL_D} 60%)` }}>
          {/* alley lights */}
          {[0, 1, 2, 3, 4].map((k) => <div key={k} style={{ position: "absolute", left: 60 + k * 200, top: 30, width: 90, height: 16, borderRadius: 8, background: "#FFE9C2", opacity: 0.6, boxShadow: "0 0 30px #FFE9C2" }} />)}
        </div>
        {/* the lane, in perspective, with gutters and arrows */}
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
          <path d={`M ${lx(laneTop, -1) - 40} ${laneTop} L ${lx(laneTop, 1) + 40} ${laneTop} L ${lx(laneBot, 1) + 110} ${laneBot} L ${lx(laneBot, -1) - 110} ${laneBot} Z`} fill="#0A2128" />
          <path d={`M ${lx(laneTop, -1)} ${laneTop} L ${lx(laneTop, 1)} ${laneTop} L ${lx(laneBot, 1)} ${laneBot} L ${lx(laneBot, -1)} ${laneBot} Z`} fill="#C98A4E" />
          {Array.from({ length: 9 }, (_, i) => { const f = (i + 1) / 10; return <line key={i} x1={540 + (f * 2 - 1) * 150} y1={laneTop} x2={540 + (f * 2 - 1) * 530} y2={laneBot} stroke="#B37840" strokeWidth={3} />; })}
          {[-2, -1, 0, 1, 2].map((k) => { const y = 1080 - Math.abs(k) * 30; const x = 540 + k * 80 * ((y - laneTop) / (laneBot - laneTop) + 0.3); return <path key={k} d={`M ${x} ${y - 30} L ${x + 16} ${y} L ${x - 16} ${y} Z`} fill={RUST} />; })}
          <line x1={lx(1180, -1)} y1={1180} x2={lx(1180, 1)} y2={1180} stroke={RUST} strokeWidth={6} />
        </svg>
        {/* the TV at the end of the lane: its crammed home screen is the pin deck */}
        <div data-clawd="prop" data-clawd-id="tv" style={{ position: "absolute", left: TVB.x - 12, top: TVB.y - 12, width: TVB.w + 24, height: TVB.h + 24, borderRadius: 12, background: "#16181D", boxShadow: "0 16px 40px rgba(0,0,0,0.5)" }}>
          <div style={{ position: "absolute", left: 12, top: 12, width: TVB.w, height: TVB.h, overflow: "hidden" }}>
            <div style={{ position: "absolute", left: 0, top: 0, width: 760, height: 428, transform: `scale(${K})`, transformOrigin: "0 0" }}><Clutter wob={quiver} /></div>
          </div>
        </div>
        <div style={{ position: "absolute", left: 510, top: TVB.y + TVB.h + 12, width: 60, height: 30, background: "#16181D" }} />
        <Dust track={track} t={t} toBox={toBox} u={U} />
        {t >= hackAt && <Ball x={bx} y={by} r={br} spin={spin} />}
        {pl.visible && <ClawdSprite x={pl.x} y={pl.y} gy={pl.gy} air={pl.air} u={U} pose={pl.pose} id="h94_v3_bowl" />}
        {t < hackAt && <Ball x={bx} y={by} r={br} spin={0} />}
      </div>
    );
  }
  // ================= split: the strike
  const L = roomLayout(panel, 9, 14);
  const { SCREEN: S, FEET, U, K, FLOOR_Y, PANEL } = L;
  const IMP: [number, number] = [S.x + S.w * 0.5, S.y + S.h * 0.82];
  type Pc = { kind: "tile" | "strip"; i: number; cx: number; cy: number; k: number; vx: number; vy: number; w: number; ly: number };
  const pcs: Pc[] = [];
  const span = wipeEnd - wipeAt - 0.15;
  const add = (kind: "tile" | "strip", i: number, cx: number, cy: number) => {
    const dx = cx - IMP[0], dy = cy - IMP[1], d = Math.hypot(dx, dy);
    pcs.push({ kind, i, cx, cy, k: wipeAt + clamp(d / 560) * span, vx: (dx / (d + 1)) * (420 + 200 * rnd(i, kind === "tile" ? 3 : 9)), vy: -260 - 260 * rnd(i, 4) + dy * 0.4, w: (rnd(i, 5) - 0.5) * 900, ly: FLOOR_Y + 14 + rnd(i, 6) * 30 });
  };
  for (let c = 0; c < 6; c++) add("strip", c, S.x + (BAN.x + (c + 0.5) * STRIP_W) * K, S.y + (BAN.y + BAN.h / 2) * K);
  APPS.forEach((_, i) => { const xy = tileXY(i); add("tile", i, S.x + (xy.x + TILE.w / 2) * K, S.y + (xy.y + TILE.h / 2) * K); });
  const g = 2600;
  const where = (q: Pc) => {
    const dt = t - q.k;
    const tl = (-q.vy + Math.sqrt(q.vy * q.vy + 2 * g * (q.ly - q.cy))) / g;   // time to the floor
    const d = Math.min(dt, tl);
    let x = q.cx + q.vx * d, y = q.cy + q.vy * d + 0.5 * g * d * d;
    const lo = PANEL.x + 50, hi = PANEL.x + PANEL.w - 50;
    if (x < lo) x = lo + (lo - x) * 0.3; if (x > hi) x = hi - (x - hi) * 0.3;
    const landed = dt >= tl;
    const bounce = landed && dt - tl < 0.2 ? -12 * Math.sin(Math.PI * (dt - tl) / 0.2) : 0;
    return { x, y: y + bounce, rot: q.w * d, landed };
  };
  const CX = 214, X1 = 214;
  const ballIn = clamp((t - 1.8) / (wipeAt - 1.8));
  const track: Seg[] = [
    { t0: at, t1: wipeAt, kind: "hold", to: [CX, FEET], mood: "excited" },
    { t0: wipeAt, t1: wipeAt + 0.3, kind: "fx", mood: "wide", emote: "exclaim" },
    { t0: wipeAt, t1: appsAt, kind: "hold", pose: "fistpump", dir: 1, to: [CX, FEET], mood: "excited" },
    { t0: appsAt, t1: appsAt + 2, kind: "hold", pose: "hooray", to: [X1, FEET], mood: "excited", emote: "sparkles" },
  ];
  const toBox = (q: P): [number, number] => [q[0], q[1]];
  const pl = placeClawd(track, t, toBox);
  if (t < wipeAt) { pl.pose.armR = "fwd"; pl.pose.armL = "up"; pl.pose.lean = 10; }
  const shake = t >= wipeAt && t < wipeAt + 0.25 ? Math.sin((t - wipeAt) * 90) * 10 * (1 - (t - wipeAt) / 0.25) : 0;
  const gone = (kind: string, i: number) => { const q = pcs.find((z) => z.kind === kind && z.i === i)!; return t >= q.k; };
  const crack = t >= wipeAt ? clamp((t - wipeAt) / 0.08) * (1 - clamp((t - appsAt + 0.2) / 0.25)) : 0;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
      <Room L={L} />
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: `translateX(${shake}px)` }}>
        <TV L={L} screen={<Clutter hide={gone} wob={t < wipeAt ? quiver : undefined} clip={t >= wipeAt ? `inset(0 0 0 ${clamp((t - wipeAt) / (appsAt - wipeAt)) * 100}%)` : undefined} />}
          over={crack > 0 ? <svg width={S.w} height={S.h} style={{ position: "absolute", left: 0, top: 0, opacity: crack }}>
            {[[-150, -200], [-40, -260], [120, -230], [230, -120], [-250, -60], [260, 20]].map(([dx, dy], k) => <path key={k} d={`M ${IMP[0] - S.x} ${IMP[1] - S.y} l ${dx * 0.5} ${dy * 0.45} l ${dx * 0.3} ${dy * 0.35}`} stroke="#E8F4F6" strokeWidth={4} fill="none" opacity={0.8} />)}
          </svg> : undefined} />
      </div>
      {t >= appsAt && <Glints L={L} t={t} at={appsAt + 0.04} />}
      {pcs.map((q, n) => {
        if (t < q.k) return null;
        const w = where(q);
        return <div key={n} style={{ position: "absolute", left: w.x, top: w.y, width: 0, height: 0, transform: `scale(${K * (w.landed ? 0.62 : 0.85)}) rotate(${w.rot}deg)` }}>
          <div style={{ position: "absolute", left: q.kind === "tile" ? -TILE.w / 2 : -STRIP_W / 2, top: q.kind === "tile" ? -TILE.h / 2 : -BAN.h / 2 }}>{q.kind === "tile" ? <Tile i={q.i} /> : <Strip c={q.i} />}</div>
        </div>;
      })}
      {/* the ball rolling in from the camera and smashing the screen */}
      {t < wipeAt + 0.25 && (() => { const r = (t < wipeAt ? 95 - 40 * ballIn : 55) * (L.FULL ? 1.4 : 1), yMax = PANEL.y + PANEL.h - 14 - r;   // fixpass1211: never below the panel
        return <Ball x={IMP[0] + (1 - ballIn) * 60} y={Math.min(yMax, t < wipeAt ? 770 + (IMP[1] - 770) * ease(ballIn) : IMP[1] + (t - wipeAt) * 400)} r={r} spin={t * 18} />; })()}
      <Dust track={track} t={t} toBox={toBox} u={U} />
      {pl.visible && <ClawdSprite x={pl.x} y={pl.y} gy={pl.gy} air={pl.air} u={U} pose={pl.pose} id="h94_v3_bowl" />}
    </div>
  );
};
export default H94V3Bowl;
