// w94_v2_builder (2026-12-11, reel 94 s4_sponsored v2, w94_ agent, OPTION 2 "builder assembles tiles"): "Wrote him a whole new
// home screen". The TV shows the old home (25 dead grey tiles). Builder Clawd (EMBER hard hat, hi-vis vest) stands by a crate of
// parts and hurls the new launcher onto the screen piece by piece, each landing ON its word with a thunk:
//   "Wrote" the greeting and the clock     "whole" the Netflix row title   "new" the first two tiles
//   "home"  the last two tiles              "screen" the bottom row; the screen glints and he hoorays (cause: it is built)
// The pieces are slices of the new launcher rebuilt from the real AFTER photo (NewHome). Split or screen framing.
// props: at, drops [5 times], full?, until?
import React from "react";
import { CustomProps } from "../../src/Section";
import { ClawdSprite, Dust, placeClawd, P, Seg } from "../_shared/clawd";
import { Room, TV, AppGrid, NewHome, DEAD, clamp } from "./w94_room";
import { geo, isFull, Wear } from "./w94_vx";

// slices of the 760 x 428 launcher (screen px at full size, scaled with the screen)
const SL = [[0, 0, 760, 160], [0, 160, 760, 66], [0, 226, 380, 124], [380, 226, 380, 124], [0, 350, 760, 78]];

export default (({ t, props: p, panel }: any) => {
  const at: number = p.at, drops: number[] = p.drops;
  if (t < at || (p.until !== undefined && t >= p.until)) return null;
  const full = isFull(p, panel), G = geo(full), S = G.S, U = full ? 13 : 9, k = S.w / 760;
  const X = full ? 300 : 250;
  const fly = 0.16, last = drops[drops.length - 1];
  const track: Seg[] = [
    { t0: at, t1: last, kind: "hold", to: [X, G.GY], mood: "excited", dir: 1 },
    { t0: last, t1: at + 9, kind: "hold", pose: "hooray", to: [X, G.GY] },
  ];
  const tb = (q: P): [number, number] => [q[0], q[1]];
  const pl = placeClawd(track, t, tb);
  // throwing: each piece leaves his claws `fly` s before it lands
  let throwK = 0;
  drops.forEach((d) => { const c = t - (d - fly - 0.05); if (c >= 0 && c < 0.25) throwK = Math.max(throwK, Math.sin(Math.PI * c / 0.25)); });
  if (t < last) {
    pl.pose.armL = pl.pose.armR = throwK > 0.3 ? "high" : "fwd"; pl.pose.sy = 1 - 0.08 * throwK + 0.04 * throwK; pl.pose.lean = -8 * throwK; pl.pose.ly = -1; pl.pose.lx = 1;
  }
  const hand: [number, number] = [pl.x + 10 * U, G.GY - 18 * U];
  const crate = full ? { x: 560, w: 300, h: 190 } : { x: 520, w: 240, h: 120 };
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
      <Room box={G.box} floorTop={G.ft}>
        <TV s={S}>
          <AppGrid w={S.w} h={S.h} dead={(i) => (DEAD.includes(i) ? 1 : 0)} />
          {SL.map(([x, y, w, h], i) => {
            if (t < drops[i]) return null;
            const thud = t - drops[i] < 0.12 ? Math.sin(Math.PI * (t - drops[i]) / 0.12) : 0;
            return <div key={i} style={{ position: "absolute", left: x * k, top: y * k, width: w * k, height: h * k, overflow: "hidden", transform: `translateY(${4 * thud}px)` }}>
              <div style={{ position: "absolute", left: -x * k, top: -y * k, width: S.w, height: S.h }}><NewHome w={S.w} h={S.h} glint={t >= last ? (t - last) / 0.45 : -1} /></div>
            </div>;
          })}
        </TV>
      </Room>
      {/* the crate of parts */}
      <div data-clawd="prop" data-clawd-id="crate" style={{ position: "absolute", left: crate.x, top: G.GY - crate.h, width: crate.w, height: crate.h, background: "#8A5A34",
        boxShadow: "inset 0 0 0 6px #5E3B20, 0 10px 20px rgba(0,0,0,0.35)" }}>
        {[1, 2].map((r) => <div key={r} style={{ position: "absolute", left: 0, top: (crate.h / 3) * r, width: crate.w, height: 6, background: "#5E3B20" }} />)}
        {[0, 1, 2].map((i) => <div key={"p" + i} style={{ position: "absolute", left: 20 + i * crate.w * 0.3, top: -crate.h * 0.22, width: crate.w * 0.24, height: crate.h * 0.3, borderRadius: 8,
          background: ["#1A5BEA", "#F2F2F2", "#B3101B"][i], transform: `rotate(${(i - 1) * 10}deg)`, opacity: t < drops[2 + Math.min(i, 2)] ? 1 : 0 }} />)}
      </div>
      {/* the piece in flight: from his claws to its slot */}
      {SL.map(([x, y, w, h], i) => {
        const u = (t - (drops[i] - fly)) / fly; if (u < 0 || u >= 1) return null;
        const e = u * u, sx = hand[0], sy = hand[1], tx = S.x + (x + w / 2) * k, ty = S.y + (y + h / 2) * k;
        const cx = sx + (tx - sx) * u, cy = sy + (ty - sy) * u - 120 * Math.sin(Math.PI * u), sc = 0.35 + 0.65 * e;
        return <div key={"f" + i} style={{ position: "absolute", left: cx - (w * k) / 2, top: cy - (h * k) / 2, width: w * k, height: h * k, overflow: "hidden", borderRadius: 8,
          transform: `scale(${sc}) rotate(${(1 - u) * 14}deg)`, boxShadow: "0 12px 24px rgba(0,0,0,0.45)" }}>
          <div style={{ position: "absolute", left: -x * k, top: -y * k, width: S.w, height: S.h }}><NewHome w={S.w} h={S.h} /></div>
        </div>;
      })}
      {pl.visible && <>
        <Dust track={track} t={t} toBox={tb} u={U} />
        <ClawdSprite x={pl.x} y={pl.y} gy={pl.gy} air={pl.air} u={U} pose={pl.pose} id="builder" />
        <Wear pl={pl} u={U} kind="builder" id="builder" />
      </>}
    </div>
  );
}) as React.FC<CustomProps>;
