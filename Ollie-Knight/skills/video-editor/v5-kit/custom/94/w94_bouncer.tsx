// w94_bouncer (2026-12-11, reel 94 s4_sponsored, w94_ agent, Ollie's pick BOUNCER): "It got rid of the sponsored ad that you
// had to sit through before Netflix". The big TV plays the real sponsored ad from the post's BEFORE photo ("Sponsored",
// "Samajh Se investing Simple"), with an unskippable countdown. Bouncer Clawd (black SECURITY tee) glares at it (cause: the ad),
//   "got"      steps up               "rid"   grabs the ad by the edge and rips it off the screen, holding it over his head
//   "sponsored" the Sponsored tag flashes in his grip      "ad"  it wriggles
//   "sit through" he hauls it, straining, toward the exit while its countdown keeps ticking
//   "before"   BOOT: he kicks it out; it spins off and poofs        "Netflix"  the screen behind opens Netflix (the real N);
//              he fist pumps (cause: Netflix with no ad)
// props: at, gotAt, ridAt, sponsAt, adAt, haulAt, bootAt, nfAt, until?
import React from "react";
import { CustomProps } from "../../src/Section";
import { HEAVY, BODY, INK, EMBER, RUST, popT, punch } from "../../kit";
import { ClawdSprite, Dust, placeClawd, P, Seg } from "../_shared/clawd";
import { IconTile } from "../_shared/icon";
import { Room, TV, TV_FULL, FULL, NETFLIX, Costume, clamp, ease, easeOut } from "./w94_room";

// split: the brief's living-room TV, Clawd u 11. full (props.full, box x 35..1045 / y 220..1470): the TV big on top, Clawd u 16 on
// the floor, the ripped-off ad held in the wall space between them; everything left of the x 945 rail below y 1160.
const SPLITB = { U: 11, GY: 812, XA: 236, XB: 330, XC: 600, S: TV_FULL, HS: 0.72, poof: [900, 430], nf: 220 };
const FULLB = { U: 16, GY: 1340, XA: 250, XB: 340, XC: 600, S: { x: 95, y: 250, w: 890, h: 501 }, HS: 0.6, poof: [820, 520], nf: 300 };
const AW = 760, AH = 428;                                // the ad is laid out at this size and scaled

// the ad, drawn at screen size (760 x 428); text sized so it stays 34 px+ when he holds it at 0.72
const Ad: React.FC<{ t: number; at: number; flash: number; sec: number }> = ({ t, flash, sec }) => (
  <div style={{ position: "absolute", left: 0, top: 0, width: AW, height: AH, overflow: "hidden", borderRadius: 6,
    background: "linear-gradient(120deg, #0E1A3A 0%, #1B2F6B 48%, #3A2A6E 100%)" }}>
    {/* a sunny stripe pattern standing in for the ad's video */}
    {[0, 1, 2, 3, 4].map((i) => <div key={i} style={{ position: "absolute", left: 430 + i * 70, top: -40, width: 34, height: 520, background: ["#F08A24", "#E5484D", "#2F6FE4", "#12A150", "#FACC15"][i], opacity: 0.55, transform: `rotate(18deg) translateY(${Math.sin(t * 3 + i) * 10}px)` }} />)}
    <div style={{ position: "absolute", left: 34, top: 30, ...BODY, fontSize: 48, color: "#0E1A3A", background: INK, borderRadius: 10, padding: "0 16px 4px",
      boxShadow: flash > 0 ? `0 0 0 ${8 * flash}px ${EMBER}` : undefined, transform: `scale(${1 + 0.12 * flash})`, transformOrigin: "0 50%" }}>Sponsored</div>
    <div style={{ position: "absolute", left: 34, top: 120, width: 560, ...BODY, fontWeight: 800, fontSize: 64, lineHeight: 1.05, color: INK }}>Samajh Se investing Simple</div>
    <div style={{ position: "absolute", right: 28, bottom: 26, display: "flex", gap: 12 }}>
      <div style={{ ...BODY, fontSize: 48, color: INK, background: "rgba(0,0,0,0.55)", borderRadius: 10, padding: "0 16px 4px" }}>Ad 0:{String(sec).padStart(2, "0")}</div>
    </div>
  </div>
);

export default (({ t, props: p, panel }: any) => {
  const at: number = p.at, gotAt = p.gotAt, ridAt = p.ridAt, sponsAt = p.sponsAt, adAt = p.adAt, haulAt = p.haulAt, bootAt = p.bootAt, nfAt = p.nfAt;
  if (t < at || (p.until !== undefined && t >= p.until)) return null;
  const full = p.full ?? panel?.mode === "screen", G = full ? FULLB : SPLITB, { U, GY, XA, XB, XC, S, HS } = G, k0 = S.w / AW;
  const track: Seg[] = [
    { t0: at, t1: gotAt, kind: "hold", to: [XA, GY], mood: "angry", emote: "anger" },
    { t0: gotAt, t1: ridAt - 0.02, kind: "run", from: [XA, GY], to: [XB, GY], dir: 1, mood: "angry" },
    { t0: ridAt - 0.02, t1: haulAt, kind: "hold", to: [XB, GY], mood: "angry", emote: "anger", emoteAt: ridAt },
    { t0: haulAt, t1: bootAt - 0.1, kind: "run", from: [XB, GY], to: [XC, GY], dir: 1, mood: "strain", emote: "sweat" },
    { t0: bootAt - 0.1, t1: bootAt, kind: "hold", to: [XC, GY], mood: "angry" },
    { t0: bootAt, t1: nfAt, kind: "hold", to: [XC, GY], mood: "smug" },
    { t0: nfAt, t1: at + 9, kind: "hold", pose: "fistpump", dir: -1, to: [XC, GY] },
  ];
  const tb = (q: P): [number, number] => [q[0], q[1]];
  const pl = placeClawd(track, t, tb);
  const holding = t >= ridAt && t < bootAt;
  if (t < gotAt) { pl.pose.armL = pl.pose.armR = "fwd"; pl.pose.armLy = pl.pose.armRy = 1.5; pl.pose.lx = 1; }   // arms folded, glaring
  if (holding) { pl.pose.armL = pl.pose.armR = "high"; pl.pose.ly = -1; pl.pose.lx = 1; }
  if (t >= haulAt && t < bootAt - 0.1) { pl.pose.lean = -6 + Math.sin(t * 40) * 2; pl.pose.legs = Math.floor(t * 8) % 2 ? [1, 0, 1, 0] : [0, 1, 0, 1]; pl.pose.dy = 0; }
  if (t >= bootAt - 0.1 && t < bootAt) { pl.pose.lean = 10; pl.pose.sy = 0.92; pl.pose.sx = 1.06; pl.pose.armL = pl.pose.armR = "up"; }      // wind up
  if (t >= bootAt && t < bootAt + 0.2) { const k = Math.sin(Math.PI * clamp((t - bootAt) / 0.2)); pl.pose.legs = [0, 0, 4 * k, 4 * k]; pl.pose.lean = -12 * k; pl.pose.dy = -1.5 * k; pl.pose.armL = "up"; pl.pose.armR = "fwd"; }
  // the ad: on the screen -> grabbed over his head -> booted out
  const sec = Math.max(1, 30 - Math.floor(Math.max(0, t - at) / 0.13));
  const flash = t >= sponsAt && t < sponsAt + 0.35 ? Math.sin(Math.PI * (t - sponsAt) / 0.35) : 0;
  const wrig = t >= adAt && t < bootAt ? Math.sin((t - adAt) * 34) * (t < adAt + 0.3 ? 7 : 3) : 0;
  const held: [number, number] = [pl.x + 24, GY - 15 * U - 20 - S.h * HS / 2 + pl.pose.dy * U];
  const scr: [number, number] = [S.x + S.w / 2, S.y + S.h / 2];
  let ax = scr[0], ay = scr[1], as = 1, ar = 0, aop = 1;
  if (t >= ridAt && t < bootAt) { const g = ease((t - ridAt) / 0.14); ax = scr[0] + (held[0] - scr[0]) * g; ay = scr[1] + (held[1] - scr[1]) * g; as = 1 + (HS - 1) * g; ar = -4 * g + wrig; }
  let poof = -1;
  if (t >= bootAt) {
    const f = (t - bootAt) / 0.3, e = easeOut(Math.min(1, f)), h0 = [XC + 24, held[1]];
    const tx = G.poof[0], ty = G.poof[1];
    ax = h0[0] + (tx - h0[0]) * e; ay = h0[1] + (ty - h0[1]) * e - 40 * Math.sin(Math.PI * Math.min(1, f)); as = HS * (1 - 0.82 * e); ar = 300 * e * e;
    if (f >= 1) { aop = 0; poof = (t - bootAt - 0.3) / 0.25; }
  }
  const grabbed = t >= ridAt;
  const nf = t >= nfAt ? popT(t, nfAt, 280, 13) : 0;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
      <Room box={full ? FULL : undefined} floorTop={full ? 1322 : undefined}>
        <TV s={S}>
          {/* behind the ad: a dark screen; on "Netflix" Netflix opens */}
          <div style={{ position: "absolute", inset: 0, background: t >= nfAt ? "radial-gradient(ellipse at 50% 42%, #3A060B 0%, #0B0203 70%)" : "#06080C" }} />
          {grabbed && t < nfAt && <div style={{ position: "absolute", left: S.w / 2 - 24 * k0, top: 150 * k0, width: 48 * k0, height: 48 * k0, borderRadius: 24 * k0, border: `${6 * k0}px solid rgba(245,247,246,0.25)`, borderTopColor: INK,
            transform: `rotate(${t * 720}deg)`, boxSizing: "border-box" }} />}
          {nf > 0 && <div style={{ position: "absolute", left: S.w / 2 - G.nf / 2, top: 40 * k0, transform: `scale(${nf * punch(t, nfAt, 1.08)})`, boxShadow: `0 0 60px 10px rgba(229,9,20,${0.45 * nf})`, borderRadius: 30 }}>
            <IconTile logo={NETFLIX} size={G.nf} radius={30} bg="#000000" set="w94nf" border="3px #2A0A0D" />
          </div>}
          {!grabbed && <div style={{ position: "absolute", left: 0, top: 0, transform: `scale(${k0})`, transformOrigin: "0 0" }}><Ad t={t} at={at} flash={flash} sec={sec} /></div>}
        </TV>
      </Room>
      {/* the ad once it is off the screen (drawn over the frame so it can leave the TV) */}
      {grabbed && aop > 0 && (
        <div data-clawd="prop" data-clawd-id="ad" style={{ position: "absolute", left: ax - AW / 2, top: ay - AH / 2, width: AW, height: AH,
          transform: `rotate(${ar}deg) scale(${as * k0})`, transformOrigin: "50% 50%", boxShadow: "0 18px 40px rgba(0,0,0,0.5)", borderRadius: 6 }}>
          <Ad t={t} at={at} flash={flash} sec={sec} />
        </div>
      )}
      {poof >= 0 && poof < 1 && [0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
        const a = i * Math.PI / 4, r = 20 + 70 * easeOut(poof);
        return <div key={i} style={{ position: "absolute", left: G.poof[0] + Math.cos(a) * r - 10, top: G.poof[1] + Math.sin(a) * r - 10, width: 20, height: 20, background: i % 2 ? INK : "#C9BBAF", opacity: 1 - poof }} />;
      })}
      {pl.visible && <>
        <Dust track={track} t={t} toBox={tb} u={U} />
        <ClawdSprite x={pl.x} y={pl.y} gy={pl.gy} air={pl.air} u={U} pose={pl.pose} id="bouncer" />
        <Costume pl={pl} u={U} kind="tee" id="bouncer" />
      </>}
    </div>
  );
}) as React.FC<CustomProps>;
