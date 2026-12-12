// h94_v5_surf (2026-12-11, clawd1211, h94_ agent; reel 94 s1_hack v5): "People are using Claude to hack their smart TVs and
// wipe out all their built-in apps". WIPEOUT (fresh word play: the surfer's wipe out). Frame 0: the crammed TV; Clawd fumes
// beside it with a surfboard; fist pump on "Claude"; he leaps onto the screen on the board on "hack" (the picture ripples
// like water); a wave swells from the left on "their smart TVs"; on "wipe" he SURFS the wave across the screen and its crest
// washes every app off (they tumble out of the bottom of the screen onto the floor); the wave breaks on the right on
// "built-in" and he WIPES OUT, tumbling into the heap of apps, and pops up cheering on "apps".
// props: at, until, claudeAt, jumpAt, hackAt, tvsAt, windAt, wipeAt, wipeEnd, appsAt
import React from "react";
import { CustomProps } from "../../src/Section";
import { INK, RUST, EMBER, TEAL } from "../../kit";
import { ClawdSprite, Dust, placeClawd, P, Seg } from "../_shared/clawd";
import { roomLayout, Room, TV, Clutter, Glints, APPS, Tile, Strip, TILE, BAN, STRIP_W, tileXY, clamp, ease, rnd, fall } from "./h94_kit";

const WATER = "#2B8FA3", FOAM = "#E8F4F6";

const H94V5Surf: React.FC<CustomProps> = ({ t, props: p, panel }) => {
  const at = p.at ?? 0;
  if (t < at || (p.until !== undefined && t >= p.until)) return null;
  const { claudeAt, jumpAt, hackAt, tvsAt, windAt, wipeAt, wipeEnd, appsAt } = p;
  const L = roomLayout(panel, 9, 14);
  const { SCREEN: S, FEET, U, K, FLOOR_Y } = L;
  const C0 = S.x + 150 * K, C1 = S.x + S.w - 40 * K;
  const crestX = (tt: number) => C0 + (C1 - C0) * clamp((tt - wipeAt) / (wipeEnd - wipeAt));
  const swell = clamp((t - tvsAt) / (wipeAt - tvsAt));
  const crestY = S.y + S.h * (1 - 0.55 * ease(swell));
  const cx = t < wipeAt ? C0 : crestX(t);
  const breakP = clamp((t - wipeEnd) / 0.18);
  // pieces washed off as the crest passes
  type Pc = { kind: "tile" | "strip"; i: number; cx: number; cy: number; k: number; lx: number; ly: number; rot: number };
  const pcs: Pc[] = [];
  const hx = (x: number) => (L.FULL ? 150 + (x - 150) * 0.85 : x);
  const at_ = (x: number) => wipeAt + clamp((x - C0) / (C1 - C0)) * (wipeEnd - wipeAt);
  for (let c = 0; c < 6; c++) { const x = S.x + (BAN.x + (c + 0.5) * STRIP_W) * K; pcs.push({ kind: "strip", i: c, cx: x, cy: S.y + (BAN.y + BAN.h / 2) * K, k: at_(x - 30), lx: hx(x + 40), ly: FLOOR_Y + 6 + rnd(c, 4) * 10, rot: 160 + rnd(c, 2) * 120 }); }
  APPS.forEach((_, i) => { const xy = tileXY(i), x = S.x + (xy.x + TILE.w / 2) * K; pcs.push({ kind: "tile", i, cx: x, cy: S.y + (xy.y + TILE.h / 2) * K, k: at_(x - 30), lx: hx(x + 50 + (rnd(i, 7) - 0.5) * 30), ly: FLOOR_Y + 14 + rnd(i, 8) * 16, rot: 200 + rnd(i, 5) * 200 }); });
  const gone = (kind: string, i: number) => { const q = pcs.find((z) => z.kind === kind && z.i === i)!; return t >= q.k; };
  // ---- Clawd ----
  const X0 = L.FULL ? 260 : 230, LAND: P = [L.FULL ? 700 : 760, FEET];
  const ON: P = [C0 - 20, S.y + S.h - 6];
  const track: Seg[] = [
    { t0: at, t1: claudeAt, kind: "hold", pose: "stomp", to: [X0, FEET], mood: "angry", emote: "anger" },
    { t0: claudeAt, t1: jumpAt, kind: "hold", pose: "fistpump", dir: 1, to: [X0, FEET], mood: "excited", emote: "sparkles" },
    { t0: jumpAt, t1: hackAt, kind: "jump", from: [X0, FEET], to: ON, h: 90, stomp: true },
    { t0: hackAt, t1: wipeAt, kind: "hold", to: ON, mood: "smug" },
    { t0: tvsAt, t1: tvsAt + 0.3, kind: "fx", mood: "excited", emote: "exclaim" },
    { t0: windAt, t1: wipeAt, kind: "fx", mood: "strain" },
    { t0: wipeAt, t1: wipeEnd, kind: "hold", to: ON, mood: "excited" },
    { t0: wipeEnd, t1: appsAt, kind: "jump", from: [C1 - 30, crestY], to: LAND, h: 40, stomp: true },
    { t0: appsAt, t1: appsAt + 2, kind: "hold", pose: "hooray", to: LAND, mood: "excited", emote: "sparkles" },
  ];
  const toBox = (q: P): [number, number] => [q[0], q[1]];
  const pl = placeClawd(track, t, toBox);
  const onBoard = t >= hackAt && t < wipeEnd;
  if (onBoard) { pl.x = cx - 30 * K; pl.y = crestY - 4; pl.gy = pl.y; pl.pose.armL = pl.pose.armR = "side"; pl.pose.lean = t >= wipeAt ? 10 : 0;
    pl.pose.armLy = Math.sin(t * 9) * 0.8; pl.pose.armRy = -Math.sin(t * 9) * 0.8; }
  const tumbling = t >= wipeEnd && t < appsAt;
  if (tumbling) { pl.pose.rot = 360 * clamp((t - wipeEnd) / (appsAt - wipeEnd)); pl.pose.mood = "dizzy"; }
  // board: under his feet on the screen, standing beside him before, flying off on the wipe out
  const jp = t < jumpAt ? 0 : ease(clamp((t - jumpAt) / ((hackAt - jumpAt) * 0.5)));   // fixpass1211: board swings flat under him in the first half of the jump
  const boardRot = onBoard ? -10 * swell : tumbling ? 220 * clamp((t - wipeEnd) / 0.3) : -78 * (1 - jp);
  const boardPos: [number, number] = onBoard || t < jumpAt ? (t < jumpAt ? [X0 - 15 * U, FEET - 9 * U] : [pl.x, pl.y + 1.2 * U]) : t < hackAt ? [X0 - 15 * U + (pl.x - X0 + 15 * U) * jp, FEET - 9 * U + (pl.y + 1.2 * U - FEET + 9 * U) * jp] : [C1 - 20 + 60 * clamp((t - wipeEnd) / 0.3), crestY + 200 * clamp((t - wipeEnd) / 0.3)];
  const showBoard = t < appsAt;
  const ripple = t >= hackAt && t < wipeAt ? Math.sin((t - hackAt) * 30) * 3 * (1 - clamp((t - hackAt) / 0.5)) : 0;
  // wave shape (frame px), clipped to the screen
  const W0 = Math.max(S.x - 20, cx - 300 * K);
  const wave = `M ${W0 - 200} ${S.y + S.h + 10} L ${W0} ${S.y + S.h - 30 * K} Q ${cx - 120 * K} ${crestY + 40 * K} ${cx - 10} ${crestY} Q ${cx + 50 * K} ${crestY - 10} ${cx + 60 * K} ${crestY + 40 * K} Q ${cx + 30 * K} ${crestY + 30 * K} ${cx + 40 * K} ${crestY + 80 * K} L ${cx + 90 * K} ${S.y + S.h + 10} Z`;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
      <Room L={L} />
      <TV L={L} screen={<div style={{ position: "absolute", left: 0, top: 0, width: 760, height: 428, transform: `skewX(${ripple}deg)` }}>
          <Clutter hide={gone} clip={t >= wipeAt ? `inset(0 0 0 ${(cx - S.x) / K}px)` : undefined} />
        </div>}
        over={t >= tvsAt && breakP < 1 ? <svg width={S.w} height={S.h} viewBox={`${S.x} ${S.y} ${S.w} ${S.h}`} style={{ position: "absolute", left: 0, top: 0, opacity: 1 - breakP }}>
          <path d={wave} fill={WATER} opacity={0.92} />
          <path d={`M ${W0} ${S.y + S.h - 30 * K} Q ${cx - 120 * K} ${crestY + 40 * K} ${cx - 10} ${crestY} Q ${cx + 50 * K} ${crestY - 10} ${cx + 60 * K} ${crestY + 40 * K}`} fill="none" stroke={FOAM} strokeWidth={10 * K} strokeLinecap="round" />
        </svg> : undefined} />
      {/* spray as it breaks */}
      {t >= wipeEnd && t < appsAt + 0.2 && Array.from({ length: 10 }, (_, k) => {
        const c = clamp((t - wipeEnd) / 0.4), a = -Math.PI / 2 + (rnd(k, 1) - 0.5) * 2;
        return <div key={k} style={{ position: "absolute", left: C1 + Math.cos(a) * 120 * c - 8, top: crestY + Math.sin(a) * 120 * c + 200 * c * c - 8, width: 16, height: 16, borderRadius: 8, background: FOAM, opacity: 1 - c }} />;
      })}
      {t >= appsAt && <Glints L={L} t={t} at={appsAt + 0.04} />}
      {pcs.map((q, n) => {
        if (t < q.k) return null;
        const f = fall(t, q.k, q.k + 0.45, [q.cx, q.cy], [q.lx, q.ly], q.rot, 20);
        return <div key={n} style={{ position: "absolute", left: f.x, top: f.y, width: 0, height: 0, transform: `scale(${K * (1 - 0.34 * f.s)}) rotate(${f.rot}deg)` }}>
          <div style={{ position: "absolute", left: q.kind === "tile" ? -TILE.w / 2 : -STRIP_W / 2, top: q.kind === "tile" ? -TILE.h / 2 : -BAN.h / 2 }}>{q.kind === "tile" ? <Tile i={q.i} /> : <Strip c={q.i} />}</div>
        </div>;
      })}
      {showBoard && <div data-clawd="prop" data-clawd-id="board" style={{ position: "absolute", left: boardPos[0] - 9 * U, top: boardPos[1] - 1.3 * U, width: 18 * U, height: 2.6 * U, borderRadius: 1.3 * U, background: RUST, transform: `rotate(${boardRot}deg)`, boxShadow: "inset 0 -4px 0 rgba(0,0,0,0.25)" }}>
        <div style={{ position: "absolute", left: 2 * U, top: 0.9 * U, width: 14 * U, height: 0.8 * U, background: EMBER }} />
      </div>}
      <Dust track={track} t={t} toBox={toBox} u={U} />
      {pl.visible && <ClawdSprite x={pl.x} y={pl.y} gy={pl.gy} air={pl.air} u={U} pose={pl.pose} id="h94_v5_surf" shadow={!onBoard} />}
    </div>
  );
};
export default H94V5Surf;
