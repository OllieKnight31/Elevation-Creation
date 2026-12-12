// w94_v3_trap (2026-12-11, reel 94 s4_sponsored v3, w94_ agent, OPTION 3 "trapdoor"): "It got rid of the sponsored ad that you
// had to sit through before Netflix". Screen framing: the TV big on top playing the post's real sponsored ad; a trapdoor in the
// floor; Clawd with his claw on a big lever.
//   "rid"   the ad slides down out of the TV and lands on the trapdoor, standing there, still counting down
//   "sponsored" its Sponsored tag flashes    "ad" it wobbles smugly
//   "sit through" Clawd taps his foot, waiting it out (dots), while the countdown ticks
//   "before" he YANKS the lever: the trapdoor drops open and the ad falls through, gone
//   "Netflix" Netflix opens on the TV (the real N); he fist pumps
// props: at, ridAt, sponsAt, adAt, waitAt, bootAt, nfAt, full?, until?
import React from "react";
import { CustomProps } from "../../src/Section";
import { EMBER, RUST, popT, punch } from "../../kit";
import { ClawdSprite, placeClawd, P, Seg } from "../_shared/clawd";
import { IconTile } from "../_shared/icon";
import { Room, TV, NETFLIX, clamp, ease } from "./w94_room";
import { geo, isFull, Ad, AW, AH, adSec } from "./w94_vx";

export default (({ t, props: p, panel }: any) => {
  const at: number = p.at, ridAt = p.ridAt, sponsAt = p.sponsAt, adAt = p.adAt, waitAt = p.waitAt, bootAt = p.bootAt, nfAt = p.nfAt;
  if (t < at || (p.until !== undefined && t >= p.until)) return null;
  const full = isFull(p, panel), g = geo(full), S = g.S, GY = g.GY, U = full ? 13 : 8, k0 = S.w / AW;
  const TD = full ? { x0: 420, x1: 860 } : { x0: 470, x1: 830 };            // the trapdoor
  const LV = full ? { x: 170, y0: GY - 230 } : { x: 160, y0: GY - 150 };     // lever post
  const CX = full ? 300 : 270;
  const AS = (TD.x1 - TD.x0 - 20) / AW;                                       // the ad standing on the trapdoor
  const track: Seg[] = [
    { t0: at, t1: waitAt, kind: "hold", to: [CX, GY], mood: "smug", dir: 1 },
    { t0: waitAt, t1: bootAt - 0.04, kind: "hold", pose: "tapfoot", to: [CX, GY], dir: 1 },
    { t0: bootAt - 0.04, t1: nfAt, kind: "hold", to: [CX, GY], mood: "excited" },
    { t0: nfAt, t1: at + 9, kind: "hold", pose: "fistpump", dir: 1, to: [CX, GY] },
    { t0: ridAt, t1: ridAt + 0.4, kind: "fx", emote: "exclaim" },
  ];
  const tb = (q: P): [number, number] => [q[0], q[1]];
  const pl = placeClawd(track, t, tb);
  if (t < waitAt || (t >= bootAt - 0.04 && t < nfAt)) { pl.pose.armL = "fwd"; pl.pose.lx = 1; }
  const yank = clamp((t - bootAt + 0.04) / 0.1), open = clamp((t - bootAt) / 0.08);
  const sec = adSec(t, at), flash = t >= sponsAt && t < sponsAt + 0.35 ? Math.sin(Math.PI * (t - sponsAt) / 0.35) : 0;
  const onScreen = t < ridAt;
  // the ad's flight: TV -> standing on the trapdoor -> falling through
  const sx = S.x + S.w / 2, sy = S.y + S.h / 2, tx = (TD.x0 + TD.x1) / 2, ty = GY - 18 - AH * AS / 2;
  const m = ease((t - ridAt) / 0.18), wob = t >= adAt && t < bootAt ? Math.sin((t - adAt) * 16) * 3 : 0;
  const fall = t >= bootAt ? Math.pow(Math.max(0, t - bootAt - 0.03), 2) * 5200 : 0;
  const ax = sx + (tx - sx) * m, ay = sy + (ty - sy) * m + fall, as = (k0 + (AS - k0) * m);
  const nf = t >= nfAt ? popT(t, nfAt, 280, 13) : 0, nfSize = full ? 300 : 220;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
      <Room box={g.box} floorTop={g.ft}>
        <TV s={S}>
          <div style={{ position: "absolute", inset: 0, background: t >= nfAt ? "radial-gradient(ellipse at 50% 42%, #3A060B 0%, #0B0203 70%)" : "#06080C" }} />
          {nf > 0 && <div style={{ position: "absolute", left: S.w / 2 - nfSize / 2, top: 40 * k0, transform: `scale(${nf * punch(t, nfAt, 1.08)})`, boxShadow: `0 0 60px 10px rgba(229,9,20,${0.45 * nf})`, borderRadius: 30 }}>
            <IconTile logo={NETFLIX} size={nfSize} radius={30} bg="#000000" set="w94v3nf" border="3px #2A0A0D" />
          </div>}
          {onScreen && <div style={{ position: "absolute", left: 0, top: 0, transform: `scale(${k0})`, transformOrigin: "0 0" }}><Ad t={t} flash={flash} sec={sec} /></div>}
        </TV>
        {/* the trapdoor: a frame in the floor, two flaps that drop open */}
        <div style={{ position: "absolute", left: TD.x0 - 10, top: g.ft + 4, width: TD.x1 - TD.x0 + 20, height: 30, background: "#2B1A10", borderRadius: 4 }} />
        {open > 0 && <div style={{ position: "absolute", left: TD.x0, top: g.ft + 8, width: TD.x1 - TD.x0, height: 22, background: "#050505" }} />}
        {[0, 1].map((i) => <div key={i} style={{ position: "absolute", left: i ? (TD.x0 + TD.x1) / 2 : TD.x0, top: g.ft + 8, width: (TD.x1 - TD.x0) / 2, height: 22, background: "#9A6038",
          boxShadow: "inset 0 0 0 3px #6B4127", transformOrigin: i ? "100% 0" : "0 0", transform: `rotateX(${open * 80}deg)`, opacity: 1 - 0.7 * open }} />)}
      </Room>
      {/* the ad off the screen: clipped at the floor so it falls INTO the hole */}
      {!onScreen && ay - AH * as / 2 < g.ft + 30 && (
        <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: g.ft + 20, overflow: "hidden" }}>
          <div data-clawd={fall > 0 ? undefined : "prop"} data-clawd-id="ad" style={{ position: "absolute", left: ax - AW / 2, top: ay - AH / 2, width: AW, height: AH, transform: `rotate(${wob}deg) scale(${as})`,
            transformOrigin: "50% 50%", boxShadow: "0 18px 40px rgba(0,0,0,0.5)", borderRadius: 6 }}>
            <Ad t={t} flash={flash} sec={sec} />
          </div>
        </div>
      )}
      {/* the lever */}
      <div data-clawd="prop" data-clawd-id="lever" style={{ position: "absolute", left: LV.x - 10, top: LV.y0 + 60, width: 20, height: GY - LV.y0 - 60, background: "#5A636B" }} />
      <div data-clawd="prop" style={{ position: "absolute", left: LV.x - 6, top: LV.y0, width: 12, height: 110, background: "#9AA3A6", transformOrigin: "50% 100%",
        transform: `translateY(-10px) rotate(${-25 + 60 * yank}deg)` }}>
        <div style={{ position: "absolute", left: -14, top: -24, width: 40, height: 40, borderRadius: 20, background: RUST, boxShadow: `0 0 0 4px ${EMBER}` }} />
      </div>
      {pl.visible && <ClawdSprite x={pl.x} y={pl.y} gy={pl.gy} air={pl.air} u={U} pose={pl.pose} id="trap" />}
    </div>
  );
}) as React.FC<CustomProps>;
