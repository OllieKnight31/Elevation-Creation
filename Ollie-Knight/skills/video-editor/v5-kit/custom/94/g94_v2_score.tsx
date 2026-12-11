// Reel 94 v2 s6_stars (2026-12-11, clawd1211, g94_; VARIANTS option 2 "trophy on a podium with confetti"), split mode:
// "It's called Clean Your TV and it sits at over 62,000 stars". The gold TV trophy stands on a pedestal. With a big pen Clawd
// engraves its plaque word by word on their words (Clean / Your TV). On "and it" he runs to a star cannon, on "sits" he hauls
// its cord, on "over" it fires: star confetti bursts out again and again while the scoreboard climbs to 62,000+ (he says
// "over 62,000"; the repo showed 62.7k on 2026-12-03). On "stars" the biggest burst goes off and he hoorays.
// props: at, calledAt, cleanAt, yourAt, tvAt, andAt, sitsAt, overAt, landAt, starsAt, until
import React from "react";
import { CustomProps } from "../../src/Section";
import { EMBER, INK, HEAVY } from "../../kit";
import { Seg } from "../_shared/clawd";
import { Room, GEO_SPLIT, Hero, Confetti, clamp, ease, starPath } from "./g94_room";
import { Trophy } from "./g94_v2_trophy";

const g = GEO_SPLIT, U = g.U, FEET = g.FEET;
const PED = { x0: 110, x1: 430, top: 560 }, MUZ: [number, number] = [600, 560];
const fmt = (n: number) => Math.round(n).toLocaleString("en-US");

const G94V2Score: React.FC<CustomProps> = ({ t, props: p }) => {
  const { at, calledAt, cleanAt, yourAt, tvAt, andAt, sitsAt, overAt, landAt, starsAt } = p;
  if (t < at || (p.until !== undefined && t >= p.until)) return null;
  const end = (p.until ?? starsAt + 1) + 0.5, XA = 540, XB = 850;
  const track: Seg[] = [
    { t0: at, t1: calledAt, kind: "hold", to: [XA, FEET], mood: "happy" },
    { t0: calledAt, t1: andAt, kind: "hold", to: [XA, FEET], mood: "excited" },
    { t0: andAt, t1: andAt + 0.28, kind: "run", from: [XA, FEET], to: [XB, FEET] },
    { t0: andAt + 0.28, t1: sitsAt, kind: "hold", to: [XB, FEET], mood: "excited" },
    { t0: sitsAt, t1: overAt, kind: "hold", pose: "haul", dir: -1, to: [XB, FEET] },
    { t0: overAt, t1: overAt + 0.3, kind: "hold", to: [XB, FEET], mood: "wide", emote: "exclaim" },
    { t0: overAt + 0.3, t1: starsAt, kind: "hold", pose: "fistpump", dir: -1, to: [XB, FEET] },
    { t0: starsAt, t1: end, kind: "hold", pose: "hooray", to: [XB, FEET] },
  ];
  const writing = t < andAt;
  const word = (a: number) => (t < a ? 0 : clamp((t - a) / (3 / 30)));
  const fires = [overAt, overAt + 0.3, overAt + 0.6, overAt + 0.9, landAt, starsAt];
  const lastFire = fires.filter((f) => t >= f).pop();
  const recoil = lastFire !== undefined ? Math.exp(-(t - lastFire) * 18) : 0;
  const count = t < overAt ? 0 : 62000 * ease((t - overAt) / Math.max(0.1, landAt - overAt));
  const cPop = t >= landAt ? 1 + 0.18 * Math.max(0, 1 - (t - landAt) / 0.16) : 1;
  const pull = t >= sitsAt && t < overAt ? 1 : 0;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
      <Room g={g}>
        {/* scoreboard */}
        <div style={{ position: "absolute", left: 470, top: 262, width: 540, height: 200, borderRadius: 18, background: "#16181D", boxShadow: "0 10px 20px rgba(0,0,0,0.4), inset 0 0 0 6px #2B3036",
          display: "flex", alignItems: "center", justifyContent: "center", gap: 14, opacity: t >= sitsAt ? 1 : 0.35 }}>
          <svg width={86} height={86} viewBox="0 0 20 20"><path d={starPath(10, 10.6, 9.6)} fill={t >= sitsAt ? EMBER : "#3A4048"} /></svg>
          <div style={{ ...HEAVY, fontSize: 96, color: t >= sitsAt ? EMBER : "#3A4048", minWidth: 380, transform: `scale(${cPop})`, fontVariantNumeric: "tabular-nums" }}>{t >= sitsAt ? fmt(count) + (t >= landAt ? "+" : "") : "0"}</div>
        </div>
        {/* pedestal + plaque + trophy */}
        <div style={{ position: "absolute", left: PED.x0, top: PED.top, width: PED.x1 - PED.x0, height: g.FLOOR_Y + 10 - PED.top, background: "#E9E4DC", borderRadius: "10px 10px 0 0", boxShadow: "0 10px 18px rgba(0,0,0,0.35)" }}>
          <div style={{ position: "absolute", left: 18, top: 22, right: 18, height: 150, borderRadius: 10, background: "#B8862E", boxShadow: "inset 0 0 0 5px #8A6420", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 4 }}>
            <div style={{ ...HEAVY, fontSize: 52, color: "#FFF3C4", opacity: word(cleanAt), lineHeight: 1 }}>CLEAN</div>
            <div style={{ ...HEAVY, fontSize: 52, color: "#FFF3C4", lineHeight: 1 }}><span style={{ opacity: word(yourAt) }}>YOUR</span> <span style={{ opacity: word(tvAt) }}>TV</span></div>
          </div>
        </div>
        <Trophy x={(PED.x0 + PED.x1) / 2} bot={PED.top} s={0.82} glow={t >= starsAt ? clamp(1 - (t - starsAt) / 0.6) : 0} />
        {/* star cannon: barrel tilted up-left, cord to Clawd */}
        <div style={{ position: "absolute", left: MUZ[0] - 20, top: MUZ[1] - 30, width: 210, height: 84, borderRadius: 20, background: "#2B3A40", boxShadow: "inset 0 -10px 0 #1A252A",
          transform: `rotate(-48deg) translateX(${18 * recoil}px)`, transformOrigin: "180px 42px" }}>
          <div style={{ position: "absolute", left: -12, top: -8, width: 30, height: 100, borderRadius: 10, background: "#1A252A" }} />
          <div style={{ position: "absolute", left: 60, top: 10, width: 90, height: 14, background: RUSTISH }} />
        </div>
        <div style={{ position: "absolute", left: 690, top: 690, width: 110, height: 70, borderRadius: "40px 40px 6px 6px", background: "#5B3A24" }} />
        {[700, 790].map((x) => <div key={x} style={{ position: "absolute", left: x - 26, top: 724, width: 52, height: 52, borderRadius: 26, background: "#16181D", boxShadow: "inset 0 0 0 10px #3A2A1E" }} />)}
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
          <path d={`M 760 700 Q 800 ${740 + 40 * pull} ${XB - 60} ${FEET - 14 * U + 20 * pull}`} fill="none" stroke="#E9E4DC" strokeWidth={5} />
        </svg>
        {fires.map((f, i) => <Confetti key={i} t={t} at={f} x={MUZ[0] - 30} y={MUZ[1] - 40} n={i === fires.length - 1 ? 30 : 16} r={i === fires.length - 1 ? 520 : 380} dur={0.9} star s={i === fires.length - 1 ? 1.6 : 1.1} />)}
        {lastFire !== undefined && t - lastFire < 0.14 && <div style={{ position: "absolute", left: MUZ[0] - 110, top: MUZ[1] - 150, width: 140, height: 140, borderRadius: 70, background: "rgba(255,243,196,0.85)", transform: `scale(${0.4 + (t - lastFire) * 6})` }} />}
      </Room>
      <Hero t={t} track={track} u={U} id="g94v2sc" held={writing ? "pen" : undefined}
        over={(pose) => { if (writing && t >= calledAt) { pose.armR = "fwd"; pose.lx = -1; pose.armRy = [cleanAt, yourAt, tvAt].some((a) => t >= a && t < a + 0.1) ? 1 : 0; } }} />
    </div>
  );
};
const RUSTISH = "#B5451B";
export default G94V2Score;
