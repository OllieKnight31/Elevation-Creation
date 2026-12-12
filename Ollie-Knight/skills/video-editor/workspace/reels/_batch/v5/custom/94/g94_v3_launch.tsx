// Reel 94 v3 s5_github (2026-12-11, clawd1211, g94_; VARIANTS option 3 "star rocket"), split mode:
// "That afternoon project is now free and it's on GitHub". A launch pad at sunset. On "afternoon" the sun sinks and the sky
// warms. On "project" the pixel rocket (TV porthole) drops onto the pad held by a chained clamp with a padlock. On "free" Clawd
// turns a giant key: the padlock springs open, a FREE tag flips out and the chain falls. On "on" the REBUILT GitHub repo window
// (real values from gh_about.png) slides up as the mission screen; on "GitHub" he salutes (fist pump). s6 v3 carries on with
// the same rocket lifting off full screen.
// props: at, aftAt, projAt, freeAt, andAt, onAt, ghAt, until
import React from "react";
import { CustomProps } from "../../src/Section";
import { EMBER, INK, HEAVY, RUST } from "../../kit";
import { RebuiltWinView } from "../_shared/rebuiltwin";
import { Seg } from "../_shared/clawd";
import { Hero, PX, clamp, ease } from "./g94_room";
import { RepoBody } from "./g94_gift";

const U = 8, FEET = 806, RX = 860, NOSE = 380, BASE = 760, BW = 130, CX = 640;

const G94V3Launch: React.FC<CustomProps> = ({ t, props: p }) => {
  const { at, aftAt, projAt, freeAt, onAt, ghAt } = p;
  if (t < at || (p.until !== undefined && t >= p.until)) return null;
  const end = (p.until ?? ghAt + 1) + 0.5;
  const sun = ease((t - aftAt) / 0.5);
  const dk = clamp((t - (projAt - 4 / 30)) / (4 / 30)), ry = t < projAt ? -600 * (1 - dk * dk) : 0;
  const bounce = t >= projAt ? Math.exp(-(t - projAt) * 16) * Math.cos((t - projAt) * 40) * 12 : 0;
  const open = t >= freeAt ? clamp((t - freeAt) / 0.15) : 0;
  const chainFall = t >= freeAt ? clamp((t - freeAt) / 0.4) : 0;
  const track: Seg[] = [
    { t0: at, t1: projAt, kind: "hold", to: [CX, FEET], mood: "happy" },
    { t0: projAt, t1: projAt + 0.3, kind: "hold", to: [CX, FEET], mood: "wide", emote: "exclaim" },
    { t0: projAt + 0.3, t1: freeAt, kind: "hold", to: [CX, FEET], pose: "haul", dir: 1 },
    { t0: freeAt, t1: onAt, kind: "hold", to: [CX, FEET], pose: "hooray" },
    { t0: onAt, t1: end, kind: "hold", to: [CX, FEET], pose: "fistpump", dir: 1, mood: "excited" },
  ];
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
      <div style={{ position: "absolute", left: PX.x, top: PX.y, width: PX.w, height: PX.h, borderRadius: 26, overflow: "hidden",
        background: `linear-gradient(180deg, ${sun ? "#3B2A5C" : "#0E4652"} 0%, ${sun ? "#F47C4A" : "#3F7E8B"} 70%, #F4B860 100%)` }}>
        <div style={{ position: "absolute", left: 120, top: 120 + 200 * sun, width: 150, height: 150, borderRadius: 75, background: "#FFE7B0", boxShadow: "0 0 60px #FFE7B0" }} />
        <div style={{ position: "absolute", left: 0, top: 750 - PX.y, width: PX.w, height: 200, background: "#3A2A1E" }} />
        <div style={{ position: "absolute", left: RX - PX.x - 120, top: BASE - PX.y, width: 240, height: 30, background: "#5B6670" }} />
        {/* gantry */}
        <div style={{ position: "absolute", left: RX - PX.x + 110, top: 300 - PX.y, width: 26, height: BASE - 300, background: "#5B6670" }} />
      </div>
      {/* rocket, chain, padlock and tag are clipped to the panel */}
      <div style={{ position: "absolute", left: PX.x, top: PX.y, width: PX.w, height: PX.h, overflow: "hidden", borderRadius: 26 }}><div style={{ position: "absolute", left: -PX.x, top: -PX.y, width: 1080, height: 1920 }}>
      {/* rocket */}
      <svg width={BW + 100} height={BASE - NOSE} viewBox={`0 0 ${BW + 100} ${BASE - NOSE}`} style={{ position: "absolute", left: RX - BW / 2 - 50, top: NOSE + ry - bounce, overflow: "visible" }}>
        <path d={`M50 ${BASE - NOSE - 110} L0 ${BASE - NOSE} L50 ${BASE - NOSE - 26} Z`} fill={RUST} />
        <path d={`M${BW + 50} ${BASE - NOSE - 110} L${BW + 100} ${BASE - NOSE} L${BW + 50} ${BASE - NOSE - 26} Z`} fill={RUST} />
        <path d={`M50 80 Q${50 + BW / 2} -30 ${BW + 50} 80 V${BASE - NOSE} H50 Z`} fill="#E9E4DC" stroke="#16181D" strokeWidth={5} />
        <path d={`M50 80 Q${50 + BW / 2} -30 ${BW + 50} 80 Z`} fill={RUST} />
        <rect x={50 + BW / 2 - 40} y={110} width={80} height={56} rx={8} fill="#16181D" /><rect x={50 + BW / 2 - 33} y={117} width={66} height={42} rx={3} fill="#2F7D6D" />
      </svg>
      {/* chain from the gantry to the rocket, padlock in the middle */}
      {t >= projAt && chainFall < 1 && (
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
          {[...Array(7)].map((_, i) => <ellipse key={i} cx={RX + 70 - i * 22 - (i > 3 ? 0 : 0)} cy={560 + 300 * chainFall * chainFall + (i % 2) * 4} rx={13} ry={8} fill="none" stroke="#C9D2D1" strokeWidth={5} opacity={1 - chainFall} />)}
        </svg>
      )}
      {t >= projAt && (() => { const lx = RX - 20, ly = 590 + 300 * chainFall * chainFall; return (
        <svg width={70} height={90} viewBox="0 0 70 90" style={{ position: "absolute", left: lx - 35, top: ly - 50, opacity: 1 - chainFall * 0.8 }}>
          <path d={`M15 40 V22 A20 20 0 0 1 55 22 V${40 - 18 * open}`} fill="none" stroke="#C9D2D1" strokeWidth={9} transform={open ? `rotate(${-25 * open} 15 40)` : undefined} />
          <rect x={4} y={38} width={62} height={48} rx={8} fill="#E8B04A" stroke="#16181D" strokeWidth={4} /><rect x={31} y={52} width={8} height={18} fill="#16181D" />
        </svg>); })()}
      {open > 0 && (
        <div style={{ position: "absolute", left: RX - 200, top: 470, transform: `rotateX(${90 * (1 - open)}deg) rotate(-8deg)`, padding: "8px 22px", background: RUST, borderRadius: 10, ...HEAVY, fontSize: 56, color: INK, boxShadow: "0 8px 14px rgba(0,0,0,0.35)" }}>FREE</div>
      )}
      </div></div>
      <Hero t={t} track={track} u={U} id="g94v3la" over={(pose) => { if (t >= projAt + 0.3 && t < freeAt) { pose.armR = "fwd"; } }}>
        {(pl) => t >= projAt + 0.3 && t < freeAt + 0.2 ? (
          <svg data-clawd="prop" data-clawd-id="key" width={14 * U} height={5 * U} viewBox="0 0 14 5" shapeRendering="crispEdges"
            style={{ position: "absolute", left: pl.x + 9 * U, top: pl.y - 13 * U + pl.pose.dy * U, transform: `rotate(${t >= freeAt ? -90 * open : 0}deg)`, transformOrigin: "2px 50%" }}>
            <rect x={0} y={0} width={4} height={5} fill="#E8B04A" /><rect x={1} y={1.5} width={2} height={2} fill="#3A2A1E" /><rect x={4} y={2} width={9} height={1.2} fill="#E8B04A" /><rect x={10} y={3.2} width={1} height={1.3} fill="#E8B04A" /><rect x={12} y={3.2} width={1} height={1.3} fill="#E8B04A" />
          </svg>
        ) : null}
      </Hero>
      {t >= onAt && <RebuiltWinView t={t} p={{ at: onAt, x: 60, y: 250, w: 680, h: 520, url: "github.com/Gathin23/cleanyourtv", favicon: "github", enter: { from: [60, 820, 680, 10], dur: 0.14 } }}>
        {(gg) => <RepoBody t={t} w={gg.w} h={gg.bodyH} ghAt={ghAt} topicLeft={40} topicTop={290} maxTopics={2} pill={false} btnTop={370} btnRight={30} />}
      </RebuiltWinView>}
      {void EMBER}
    </div>
  );
};
export default G94V3Launch;
