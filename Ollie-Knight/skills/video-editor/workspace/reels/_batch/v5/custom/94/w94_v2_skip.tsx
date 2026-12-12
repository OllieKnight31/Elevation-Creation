// w94_v2_skip (2026-12-11, reel 94 s4_sponsored v2/v5, w94_ agent, OPTION 2 "giant SKIP AD button shatters it"):
// "It got rid of the sponsored ad that you had to sit through before Netflix". The TV plays the post's real sponsored ad. A giant
// skip button stands on the floor in front of it, locked: "Skip in 30".
//   "got"   Clawd runs and jumps on it      "rid"  lands with a STOMP: nothing, the button just counts down (he fumes)
//   "sponsored" the Sponsored tag flashes    "ad"   angry stomps, the button keeps refusing
//   "sit"   he gives up and SITS on it, bored, while it counts down (literally sitting through it)
//   "before" he leaps up and comes down with everything: the button cracks to "SKIP AD" and the ad SHATTERS off the screen
//   "Netflix" Netflix opens behind (the real N), he fist pumps on the button
// Split or screen framing (props.full, else panel.mode === "screen").
// props: at, gotAt, ridAt, sponsAt, adAt, sitAt, leapAt, bootAt, nfAt, full?, until?
import React from "react";
import { CustomProps } from "../../src/Section";
import { HEAVY, BODY, INK, EMBER, RUST, popT, punch } from "../../kit";
import { ClawdSprite, Dust, placeClawd, P, Seg } from "../_shared/clawd";
import { IconTile } from "../_shared/icon";
import { Room, TV, NETFLIX, clamp } from "./w94_room";
import { geo, isFull, Ad, AW, AH, adSec, Poof } from "./w94_vx";

export default (({ t, props: p, panel }: any) => {
  const at: number = p.at, gotAt = p.gotAt, ridAt = p.ridAt, sponsAt = p.sponsAt, adAt = p.adAt, sitAt = p.sitAt, leapAt = p.leapAt, bootAt = p.bootAt, nfAt = p.nfAt;
  if (t < at || (p.until !== undefined && t >= p.until)) return null;
  const full = isFull(p, panel), G = geo(full), S = G.S, U = full ? 13 : 8, k0 = S.w / AW;
  const B = full ? { x0: 300, x1: 780, h: 170 } : { x0: 500, x1: 860, h: 110 };
  const top = G.GY - B.h, bx = (B.x0 + B.x1) / 2, xA = full ? 210 : 200;
  const shatter = t >= bootAt;
  const track: Seg[] = [
    { t0: at, t1: gotAt, kind: "hold", to: [xA, G.GY], mood: "angry", dir: 1 },
    { t0: gotAt, t1: ridAt, kind: "jump", from: [xA, G.GY], to: [bx, top], h: full ? 160 : 100, stomp: true },
    { t0: ridAt, t1: adAt, kind: "hold", to: [bx, top], mood: "angry", emote: "anger" },
    { t0: adAt, t1: sitAt, kind: "hold", pose: "stomp", to: [bx, top] },
    { t0: sitAt, t1: leapAt, kind: "hold", pose: "sit", to: [bx, top], mood: "bored", emote: "dots" },
    { t0: leapAt, t1: bootAt, kind: "jump", from: [bx, top], to: [bx, top], h: full ? 220 : 130, stomp: true },
    { t0: bootAt, t1: nfAt, kind: "hold", to: [bx, top], mood: "wide", emote: "exclaim" },
    { t0: nfAt, t1: at + 9, kind: "hold", pose: "fistpump", dir: -1, to: [bx, top] },
  ];
  const tb = (q: P): [number, number] => [q[0], q[1]];
  const pl = placeClawd(track, t, tb);
  if (t < gotAt) { pl.pose.armL = pl.pose.armR = "fwd"; pl.pose.armLy = pl.pose.armRy = 1.5; pl.pose.lx = 1; }
  // stomp impacts: the button dips and flashes "no"
  const hits = [ridAt, ...[0, 1, 2, 3, 4, 5].map((i) => adAt + 0.12 + i * 0.24).filter((x) => x < sitAt), bootAt];
  let dip = 0, no = 0;
  hits.forEach((h) => { const d = t - h; if (d >= 0 && d < 0.14) { dip = Math.max(dip, Math.sin(Math.PI * d / 0.14)); if (h !== bootAt) no = Math.max(no, 1 - d / 0.14); } });
  const sec = adSec(t, at), flash = t >= sponsAt && t < sponsAt + 0.35 ? Math.sin(Math.PI * (t - sponsAt) / 0.35) : 0;
  const nf = t >= nfAt ? popT(t, nfAt, 280, 13) : 0;
  const crack = shatter ? popT(t, bootAt, 300, 12) : 0;
  const nfSize = full ? 300 : 220;
  // the ad shatters into 4 x 3 shards that fall and spin away
  const shards = [] as React.ReactNode[];
  if (shatter) {
    const f = t - bootAt;
    for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) {
      const w = AW / 4, h = AH / 3, i = r * 4 + c, dx = (c - 1.5) * 90 * f * 3, vy = -260 + (i % 3) * 60;
      const y = vy * f + 1500 * f * f, rot = (i % 2 ? 1 : -1) * (120 + i * 17) * f, op = clamp(1 - (f - 0.22) / 0.12);
      if (op <= 0) continue;
      shards.push(<div key={i} style={{ position: "absolute", left: c * w * k0, top: r * h * k0, width: w * k0, height: h * k0, overflow: "hidden", opacity: op,
        transform: `translate(${dx}px, ${y}px) rotate(${rot}deg)`, boxShadow: "0 0 0 2px rgba(245,247,246,0.6)" }}>
        <div style={{ position: "absolute", left: -c * w * k0, top: -r * h * k0, transform: `scale(${k0})`, transformOrigin: "0 0" }}><Ad t={bootAt} sec={sec} /></div>
      </div>);
    }
  }
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
      <Room box={G.box} floorTop={G.ft}>
        <TV s={S}>
          <div style={{ position: "absolute", inset: 0, background: t >= nfAt ? "radial-gradient(ellipse at 50% 42%, #3A060B 0%, #0B0203 70%)" : "#06080C" }} />
          {nf > 0 && <div style={{ position: "absolute", left: S.w / 2 - nfSize / 2, top: 40 * k0, transform: `scale(${nf * punch(t, nfAt, 1.08)})`, boxShadow: `0 0 60px 10px rgba(229,9,20,${0.45 * nf})`, borderRadius: 30 }}>
            <IconTile logo={NETFLIX} size={nfSize} radius={30} bg="#000000" set="w94v2nf" border="3px #2A0A0D" />
          </div>}
          {!shatter && <div style={{ position: "absolute", left: 0, top: 0, transform: `scale(${k0})`, transformOrigin: "0 0" }}><Ad t={t} flash={flash} sec={sec} /></div>}
          {shards}
        </TV>
      </Room>
      {/* the giant skip button on the floor */}
      <div data-clawd="prop" data-clawd-id="skip" style={{ position: "absolute", left: B.x0, top: top + 8 * dip, width: B.x1 - B.x0, height: B.h - 8 * dip, borderRadius: 18,
        background: shatter ? INK : "rgba(20,24,30,0.92)", boxShadow: `inset 0 0 0 4px ${shatter ? RUST : "#5A636B"}, 0 12px 26px rgba(0,0,0,0.45)`,
        display: "flex", alignItems: "center", justifyContent: "center", gap: 18, transform: `translateX(${no ? Math.sin(t * 90) * 6 * no : 0}px) scale(${shatter ? punch(t, bootAt, 1.1) : 1})` }}>
        {shatter
          ? <div style={{ ...HEAVY, fontSize: full ? 76 : 52, color: RUST, transform: `scale(${0.7 + 0.3 * crack})` }}>SKIP AD ▸</div>
          : <div style={{ ...BODY, fontSize: full ? 64 : 44, color: no ? EMBER : "#C9D2D1" }}>Skip in {sec}</div>}
      </div>
      {/* crack lines on the big stomp */}
      {shatter && t < bootAt + 0.3 && <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, opacity: 1 - (t - bootAt) / 0.3 }}>
        {[[-1, -0.6], [1, -0.5], [-0.6, 1], [0.7, 0.9]].map(([a, b], i) => <line key={i} x1={bx} y1={top} x2={bx + a * 160} y2={top + b * 90 - 60} stroke={EMBER} strokeWidth={8} strokeLinecap="round" />)}
      </svg>}
      {pl.visible && <>
        <Dust track={track} t={t} toBox={tb} u={U} />
        <ClawdSprite x={pl.x} y={pl.y} gy={pl.gy} air={pl.air} u={U} pose={pl.pose} id="skipper" shadow={false} />
      </>}
    </div>
  );
}) as React.FC<CustomProps>;
