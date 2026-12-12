// Reel 94 v2 s7_prompt second half (2026-12-11, clawd1211, g94_; VARIANTS option 2 "treadmill diet"), split mode:
// "It strips out the bloat and makes things so slow". The bloated TV (bloat apps bulging off its sides as labelled lumps,
// invented names, no real brands) jogs on a treadmill, sweating; the speed gauge sits in the red. Coach Clawd blows his whistle
// on each beat word (strips, out, bloat, makes, things, slow) and one lump drops off the TV each time; the TV slims down and
// the gauge needle swings toward fast. On "slow" the last lump falls, the TV sprints (speed lines) and he fist pumps.
// props: at, until, pops [t x 6]
import React from "react";
import { CustomProps } from "../../src/Section";
import { INK, HEAVY, RUST } from "../../kit";
import { Seg } from "../_shared/clawd";
import { Room, GEO_SPLIT, Hero, BLOAT, clamp, ease, rnd } from "./g94_room";

const g = GEO_SPLIT, U = g.U, FEET = g.FEET;
const TVB = { cx: 600, top: 400, w: 330, h: 210 };
const SHORT = ["AdHub", "Shop", "Promo", "Trends", "Games", "News"];
const LUMPS: [number, number, string][] = [[380, 440, "#E2574C"], [520, 352, "#E8B04A"], [850, 450, "#7A5CC7"], [372, 560, "#3DB36B"], [700, 352, "#3F7E8B"], [850, 580, "#D9531E"]];

const G94V2Tread: React.FC<CustomProps> = ({ t, props: p }) => {
  const at: number = p.at, pops: number[] = p.pops;
  if (t < at || (p.until !== undefined && t >= p.until)) return null;
  const gone = pops.filter((x) => t >= x).length, slim = 1 + 0.16 * (1 - gone / 6);
  const fast = t >= pops[5];
  const step = Math.floor((t - at) * (fast ? 16 : 6)) % 2;
  const bob = step ? -6 : 0;
  const end = (p.until ?? pops[5] + 1) + 0.5, CX = 165;
  const track: Seg[] = [
    { t0: at - 0.2, t1: pops[5], kind: "hold", to: [CX, FEET], mood: "angry" },
    { t0: pops[5], t1: end, kind: "hold", pose: "fistpump", dir: 1, to: [CX, FEET], mood: "excited", emote: "sparkles" },
  ];
  const blow = pops.some((x) => t >= x - 2 / 30 && t < x + 0.12);
  const needle = -70 + 140 * ease(gone / 6);
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
      <Room g={g}>
        {/* treadmill: belt, base, upright post and speed gauge */}
        <div style={{ position: "absolute", left: 330, top: 700, width: 640, height: 44, borderRadius: 22, background: "#22252B", overflow: "hidden" }}>
          {[...Array(12)].map((_, i) => <div key={i} style={{ position: "absolute", left: ((i * 70 - (t * (fast ? 900 : 260))) % 840 + 840) % 840 - 70, top: 8, width: 30, height: 28, background: "#3A4048" }} />)}
        </div>
        <div style={{ position: "absolute", left: 320, top: 736, width: 660, height: 22, borderRadius: 8, background: "#5B6670" }} />
        <div style={{ position: "absolute", left: 950, top: 340, width: 18, height: 380, background: "#5B6670" }} />
        <div style={{ position: "absolute", left: 870, top: 262, width: 150, height: 96, borderRadius: 16, background: "#16181D", boxShadow: "inset 0 0 0 5px #2B3036" }}>
          <svg width={150} height={96} viewBox="0 0 150 96">
            <path d="M25 80 A50 50 0 0 1 125 80" fill="none" stroke="#3A4048" strokeWidth={12} />
            <path d="M25 80 A50 50 0 0 1 60 33" fill="none" stroke="#E2574C" strokeWidth={12} />
            <path d="M90 33 A50 50 0 0 1 125 80" fill="none" stroke="#3DB36B" strokeWidth={12} />
            <rect x={72} y={36} width={6} height={46} fill={INK} transform={`rotate(${needle} 75 80)`} /><circle cx={75} cy={80} r={8} fill={INK} />
          </svg>
        </div>
        {/* the TV runner: legs, body (wider while bloated), sweat */}
        {[0, 1].map((k) => { const up = (k === step) ? -14 : 0; return <div key={k} style={{ position: "absolute", left: TVB.cx - 70 + k * 110, top: TVB.top + TVB.h + up, width: 30, height: 700 - (TVB.top + TVB.h) - up, background: "#16181D" }} />; })}
        <div style={{ position: "absolute", left: TVB.cx - TVB.w / 2, top: TVB.top + bob, width: TVB.w, height: TVB.h, transform: `scaleX(${slim})`, borderRadius: 18, background: "#16181D", boxShadow: "0 10px 20px rgba(0,0,0,0.35)" }}>
          <div style={{ position: "absolute", left: 14, top: 14, right: 14, bottom: 14, borderRadius: 6, background: fast ? "linear-gradient(160deg, #F4B860, #F47C4A 55%, #3B2A5C)" : "linear-gradient(160deg, #1A2A30, #0A1418)" }}>
            {/* a pixel face: strained while bloated, grinning when fast */}
            <div style={{ position: "absolute", left: 90, top: 60, width: 16, height: fast ? 10 : 28, background: INK }} /><div style={{ position: "absolute", right: 90, top: 60, width: 16, height: fast ? 10 : 28, background: INK }} />
            <div style={{ position: "absolute", left: 120, top: 120, width: 62, height: fast ? 18 : 8, background: INK, borderRadius: fast ? "0 0 20px 20px" : 2 }} />
          </div>
        </div>
        {!fast && [0, 1].map((k) => { const c = ((t * 2.2 + k * 0.5) % 1); return <div key={"s" + k} style={{ position: "absolute", left: TVB.cx + (k ? 150 : -170), top: TVB.top + 10 + c * 90 + bob, width: 16, height: 24, borderRadius: "50% 50% 50% 50% / 60% 60% 40% 40%", background: "#9FD8E8", opacity: 1 - c }} />; })}
        {fast && [0, 1, 2].map((i) => <div key={"f" + i} style={{ position: "absolute", left: 360 - ((t * 900 + i * 60) % 120), top: 440 + i * 60, width: 120, height: 8, borderRadius: 4, background: INK, opacity: 0.6 }} />)}
        {/* bloat lumps stuck to the TV; each drops off on its beat word */}
        {LUMPS.map(([x, y, c], k) => {
          const d = t >= pops[k] ? (t - pops[k]) / 0.4 : -1;
          if (d >= 1) return null;
          const dx = d < 0 ? 0 : (x < TVB.cx ? -1 : 1) * 120 * d, dy = d < 0 ? bob : -40 * d + 420 * d * d;
          return <div key={k} style={{ position: "absolute", left: x - 88 + dx, top: y - 34 + dy, width: 176, height: 68, borderRadius: 34, background: c, boxShadow: "inset 0 -8px 0 rgba(0,0,0,0.2), 0 6px 10px rgba(0,0,0,0.3)",
            display: "flex", alignItems: "center", justifyContent: "center", ...HEAVY, fontSize: 34, color: INK, opacity: d < 0 ? 1 : 1 - d * 0.6, transform: `rotate(${d < 0 ? Math.sin(t * 9 + k) * 3 : d * 160 * (rnd(k, 2) > 0.5 ? 1 : -1)}deg)` }}>{SHORT[k]}</div>;
        })}
      </Room>
      <Hero t={t} track={track} u={U} id="g94v2tm" over={(pose) => { if (blow) { pose.armR = "fwd"; pose.armRy = -1; pose.sy *= 1.04; } }}>
        {(pl) => (
          <svg data-clawd="prop" data-clawd-id="whistle" width={6 * U} height={4 * U} viewBox="0 0 6 4" shapeRendering="crispEdges" style={{ position: "absolute", left: pl.x + 9 * U, top: pl.y - 13 * U + pl.pose.dy * U }}>
            <rect x={0} y={1} width={4} height={3} fill="#C9D2D1" /><rect x={4} y={1} width={2} height={1} fill="#C9D2D1" /><rect x={1} y={2} width={1} height={1} fill="#5B6670" />
          </svg>
        )}
      </Hero>
      {blow && <div style={{ position: "absolute", left: CX + 15 * U, top: FEET - 22 * U, ...HEAVY, fontSize: 40, color: INK, transform: "rotate(-10deg)" }}>{")))"}</div>}
      {void BLOAT}{void RUST}
    </div>
  );
};
export default G94V2Tread;
