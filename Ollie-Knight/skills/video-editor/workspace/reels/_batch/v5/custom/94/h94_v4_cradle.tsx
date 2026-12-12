// h94_v4_cradle (2026-12-11, clawd1211, h94_ agent; reel 94 s1_hack v4): "People are using Claude to hack their smart TVs and
// wipe out all their built-in apps". GIANT SQUEEGEE, re-staged as a WINDOW CLEANER'S CRADLE. Frame 0: Clawd stands on a
// cradle at the foot of the crammed TV, a squeegee as wide as the screen in his claws, fuming; fist pump on "Claude", blade
// up on "to"; full screen on "hack": the blade slaps the glass along the bottom (glitch); "TVs" exclaim; on "wipe" the
// cradle is HOISTED up the screen and the blade scrapes every row off from the bottom up (the tiles, then the banner on
// "built-in"), the pieces raining down to the floor; clean screen at the top on "apps" and he cheers.
// props: at, until, claudeAt, jumpAt, hackAt, tvsAt, windAt, wipeAt, wipeEnd, appsAt
import React from "react";
import { CustomProps } from "../../src/Section";
import { INK, RUST, EMBER, TEAL } from "../../kit";
import { ClawdSprite, Dust, placeClawd, P, Seg } from "../_shared/clawd";
import { roomLayout, Room, TV, Clutter, Glints, APPS, Tile, Strip, TILE, BAN, STRIP_W, tileXY, clamp, ease, rnd, fall } from "./h94_kit";

const H94V4Cradle: React.FC<CustomProps> = ({ t, props: p, panel }) => {
  const at = p.at ?? 0;
  if (t < at || (p.until !== undefined && t >= p.until)) return null;
  const { claudeAt, jumpAt, hackAt, tvsAt, windAt, wipeAt, wipeEnd, appsAt } = p;
  const L = roomLayout(panel, 9, 12);
  const { SCREEN: S, U, K, FLOOR_Y, PANEL } = L;
  // the blade's y on the glass: along the bottom from "hack", hoisted to the top over "wipe" .. "-in"
  const B0 = S.y + S.h - 14 * K, B1 = S.y + 14 * K;
  const by = (tt: number) => B0 + (B1 - B0) * ease(clamp((tt - wipeAt) / (wipeEnd - wipeAt)));
  const reach = (y: number) => { const q = clamp((B0 - y) / (B0 - B1)); let lo = 0, hi = 1; for (let i = 0; i < 20; i++) { const m = (lo + hi) / 2; if (ease(m) < q) lo = m; else hi = m; } return wipeAt + lo * (wipeEnd - wipeAt); };
  const bladeY = t < hackAt ? (L.FULL ? B0 : PANEL.y + PANEL.h) : by(t);
  // feet on the plank: blade held up at claw height (arms up = 15 u above the feet)
  const CX = L.FULL ? 380 : 330;
  const feetFor = (y: number) => y + 15 * U;
  const restFeet = L.FULL ? feetFor(B0) : L.FEET;
  // fixpass1211: in screen mode the cradle comes back down 175 px between the end of the wipe and "apps" so his cheer stays in the box
  const lower = L.FULL ? 175 * ease(clamp((t - wipeEnd) / (appsAt - wipeEnd))) : 0;
  const plank = t < hackAt ? restFeet : feetFor(bladeY) + lower;
  const track: Seg[] = [
    { t0: at, t1: claudeAt, kind: "hold", pose: "stomp", to: [CX, restFeet], mood: "angry", emote: "anger" },
    { t0: claudeAt, t1: jumpAt, kind: "hold", pose: "fistpump", dir: 1, to: [CX, restFeet], mood: "excited", emote: "sparkles" },
    { t0: jumpAt, t1: hackAt, kind: "hold", to: [CX, restFeet], mood: "excited" },
    { t0: hackAt, t1: wipeAt, kind: "hold", to: [CX, restFeet], mood: "smug" },
    { t0: tvsAt, t1: tvsAt + 0.3, kind: "fx", mood: "excited", emote: "exclaim" },
    { t0: windAt, t1: wipeAt, kind: "fx", mood: "strain" },
    { t0: wipeAt, t1: appsAt, kind: "hold", to: [CX, restFeet], mood: "excited" },
    { t0: appsAt, t1: appsAt + 2, kind: "hold", pose: "hooray", to: [CX, restFeet], mood: "excited", emote: "sparkles" },
  ];
  const toBox = (q: P): [number, number] => [q[0], q[1]];
  const pl = placeClawd(track, t, toBox);
  pl.y += plank - restFeet; pl.gy += plank - restFeet;
  const holding = t >= jumpAt && t < appsAt;
  if (holding) { pl.pose.armL = pl.pose.armR = "up"; }
  const bladeShown = t < appsAt ? (holding ? pl.y - 15 * U + pl.pose.dy * U : pl.y - 7.5 * U) : pl.y - 22 * U - 6;
  // pieces knocked off as the blade passes their centre (bottom row first), raining to the floor
  type Pc = { kind: "tile" | "strip"; i: number; cx: number; cy: number; k: number; lx: number; ly: number; rot: number };
  const pcs: Pc[] = [];
  const hx = (x: number) => (L.FULL ? 150 + (x - 150) * 0.85 : x);
  for (let c = 0; c < 6; c++) {
    const cx = S.x + (BAN.x + (c + 0.5) * STRIP_W) * K, cy = S.y + (BAN.y + BAN.h / 2) * K;
    pcs.push({ kind: "strip", i: c, cx, cy, k: reach(cy + 30 * K), lx: hx(cx) + (rnd(c, 3) - 0.5) * 40, ly: FLOOR_Y + 6 + rnd(c, 4) * 10 * K, rot: (rnd(c, 2) - 0.5) * 120 });
  }
  APPS.forEach((_, i) => { const xy = tileXY(i), cx = S.x + (xy.x + TILE.w / 2) * K, cy = S.y + (xy.y + TILE.h / 2) * K;
    pcs.push({ kind: "tile", i, cx, cy, k: reach(cy + 30 * K), lx: hx(cx) + (rnd(i, 7) - 0.5) * 30, ly: FLOOR_Y + 14 + rnd(i, 8) * 14 * K, rot: (rnd(i, 5) - 0.5) * 220 }); });
  const gone = (kind: string, i: number) => { const q = pcs.find((z) => z.kind === kind && z.i === i)!; return t >= q.k; };
  const glitch = t >= hackAt && t < hackAt + 0.22 ? 1 - (t - hackAt) / 0.22 : 0;
  const shake = t >= windAt && t < wipeAt ? Math.sin(t * 80) * 3 : 0;
  const PL = { x: S.x - 20, w: S.w + 40 };
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
      <Room L={L} />
      <TV L={L} screen={<>
        <Clutter hide={gone} clip={t >= wipeAt ? `inset(0 0 ${(S.y + S.h - by(t)) / K}px 0)` : undefined} />
        {glitch > 0 && [0, 1, 2, 3].map((k) => <div key={k} style={{ position: "absolute", left: 0, top: 60 + k * 95 + ((t * 300) % 40), width: 760, height: 14, background: [EMBER, TEAL, RUST, "#3A5BA0"][k], opacity: 0.6 * glitch, mixBlendMode: "screen" }} />)}
      </>} />
      {t >= appsAt && <Glints L={L} t={t} at={appsAt + 0.04} />}
      {/* ropes from above the box to the cradle ends */}
      <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        {[PL.x + 30, PL.x + PL.w - 30].map((x, k) => <line key={k} x1={x} y1={PANEL.y} x2={x} y2={plank - 8 * U} stroke="#C9B8A6" strokeWidth={6} />)}
      </svg>
      {/* cradle railing behind him */}
      <div data-clawd="prop" data-clawd-id="cradle" style={{ position: "absolute", left: PL.x, top: plank - 8 * U, width: PL.w, height: 8 * U }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: PL.w, height: 0.9 * U, borderRadius: 4, background: "#7D888C" }} />
        {Array.from({ length: 7 }, (_, i) => <div key={i} style={{ position: "absolute", left: (i / 6) * (PL.w - 12), top: 0, width: 12, height: 8 * U, background: "#7D888C" }} />)}
      </div>
      {/* falling pieces */}
      {pcs.map((q, n) => {
        if (t < q.k) return null;
        const land = q.k + 0.35 + (L.FULL ? 0.15 : 0);
        const f = fall(t, q.k, land, [q.cx, q.cy], [q.lx, q.ly], q.rot, 30);
        const sc = K * (1 + (0.66 - 1) * f.s);
        return <div key={n} style={{ position: "absolute", left: f.x, top: f.y, width: 0, height: 0, transform: `scale(${sc}) rotate(${f.rot}deg)` }}>
          <div style={{ position: "absolute", left: q.kind === "tile" ? -TILE.w / 2 : -STRIP_W / 2, top: q.kind === "tile" ? -TILE.h / 2 : -BAN.h / 2 }}>{q.kind === "tile" ? <Tile i={q.i} /> : <Strip c={q.i} />}</div>
        </div>;
      })}
      <Dust track={track} t={t} toBox={toBox} u={U} />
      {pl.visible && <ClawdSprite x={pl.x} y={pl.y} gy={pl.gy} air={pl.air} u={U} pose={pl.pose} id="h94_v4_cradle" shadow={false} />}
      {/* plank in front of his feet */}
      <div data-clawd="prop" data-clawd-id="plank" style={{ position: "absolute", left: PL.x, top: plank + 2, width: PL.w, height: 2.2 * U, borderRadius: 6, background: "#A86A3A", boxShadow: "inset 0 -6px 0 #7A4A2C, 0 10px 18px rgba(0,0,0,0.35)" }} />
      {/* the screen wide squeegee */}
      <div data-clawd="prop" data-clawd-id="squeegee" style={{ position: "absolute", left: S.x - 10, top: bladeShown - 1.6 * U + shake, width: S.w + 20, height: 3.2 * U }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: "100%", height: 1.1 * U, borderRadius: 6, background: "#22323A" }} />
        <div style={{ position: "absolute", left: 6, top: 1.1 * U, width: "calc(100% - 12px)", height: 1.6 * U, borderRadius: 6, background: RUST, boxShadow: "inset 0 -4px 0 rgba(0,0,0,0.25)" }} />
        {[0.3, 0.7].map((f, k) => <div key={k} style={{ position: "absolute", left: `${f * 100}%`, top: 1.4 * U, width: 2.2 * U, height: 1.8 * U, borderRadius: 4, background: EMBER }} />)}
      </div>
      {/* water drips off the blade while it climbs */}
      {t >= wipeAt && t < wipeEnd && [0, 1, 2, 3, 4, 5].map((k) => {
        const ph = (t * 2.5 + k / 6) % 1;
        return <div key={"w" + k} style={{ position: "absolute", left: S.x + 60 + k * (S.w - 120) / 5, top: bladeShown + 1.6 * U + ph * 70, width: 10, height: 14, borderRadius: 5, background: "#BFE3EA", opacity: 0.8 * (1 - ph) }} />;
      })}
    </div>
  );
};
export default H94V4Cradle;
