// Reel 94 v3 s6_stars (2026-12-11, clawd1211, g94_; VARIANTS option 3 "star rocket collecting stars"), SCREEN mode:
// "It's called Clean Your TV and it sits at over 62,000 stars". Night sky over a launch pad. A pixel rocket with a little TV
// porthole; the name is painted down its side word by word (Clean / Your / TV). Clawd stands on the nose with a butterfly net.
// On "and it" the engines light, on "sits" it lifts off, on "over" the sky streams past and he sweeps stars into his net while
// the counter climbs to 62,000+ (he says "over 62,000"; the repo showed 62.7k on 2026-12-03). On "stars" one giant star is
// netted and he hoorays.
// props: at, calledAt, cleanAt, yourAt, tvAt, andAt, sitsAt, overAt, landAt, starsAt, until
import React from "react";
import { CustomProps } from "../../src/Section";
import { EMBER, INK, HEAVY, RUST } from "../../kit";
import { Seg } from "../_shared/clawd";
import { IconTile } from "../_shared/icon";
import { Hero, clamp, ease, rnd, starPath } from "./g94_room";

const BX = { x: 35, y: 220, w: 1010, h: 1250 }, U = 13;
const RX = 540, NOSE = 860, BODY_W = 230, BASE = 1320;
const fmt = (n: number) => Math.round(n).toLocaleString("en-US");

const G94V3Rocket: React.FC<CustomProps> = ({ t, props: p }) => {
  const { at, calledAt, cleanAt, yourAt, tvAt, andAt, sitsAt, overAt, landAt, starsAt } = p;
  if (t < at || (p.until !== undefined && t >= p.until)) return null;
  const end = (p.until ?? starsAt + 1) + 0.5;
  const lift = t < sitsAt ? 0 : ease((t - sitsAt) / 0.5) * 120;           // the rocket rises a little, then the sky does the moving
  const shake = t >= andAt && t < sitsAt + 0.4 ? Math.sin(t * 90) * 3 : 0;
  const scroll = t < sitsAt ? 0 : (t - sitsAt) * (t < overAt ? 500 : 1500);
  const ry = -lift + shake, feetY = NOSE + ry;
  const track: Seg[] = [
    { t0: at, t1: calledAt, kind: "hold", to: [RX, NOSE], mood: "happy" },
    { t0: calledAt, t1: andAt, kind: "hold", to: [RX, NOSE], mood: "excited" },
    { t0: andAt, t1: sitsAt, kind: "hold", to: [RX, NOSE], mood: "wide", emote: "exclaim" },
    { t0: sitsAt, t1: overAt, kind: "hold", pose: "hooray", to: [RX, NOSE] },
    { t0: overAt, t1: starsAt, kind: "hold", to: [RX, NOSE], mood: "excited" },
    { t0: starsAt, t1: end, kind: "hold", pose: "hooray", to: [RX, NOSE] },
  ];
  const word = (a: number) => (t < a ? 0 : clamp((t - a) / (3 / 30)));
  const count = t < overAt ? 0 : 62000 * ease((t - overAt) / Math.max(0.1, landAt - overAt));
  const cPop = t >= landAt ? 1 + 0.18 * Math.max(0, 1 - (t - landAt) / 0.16) : 1;
  const sweep = t >= overAt && t < starsAt ? Math.sin((t - overAt) * 14) : 0;   // net swinging left and right
  const giant = t >= starsAt - 0.3 ? clamp((t - (starsAt - 0.3)) / 0.3) : -1;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
      <div style={{ position: "absolute", left: BX.x, top: BX.y, width: BX.w, height: BX.h, borderRadius: 26, overflow: "hidden", background: "linear-gradient(180deg, #0B1A20 0%, #0B3843 60%, #0E4652 100%)" }}>
        {/* star field: small dots drifting down as the rocket climbs */}
        {[...Array(46)].map((_, i) => { const x = 20 + rnd(i, 1) * (BX.w - 40), y = ((rnd(i, 2) * BX.h + scroll * (0.4 + rnd(i, 3) * 0.6)) % BX.h);
          const len = t >= overAt ? 26 : 4; return <div key={i} style={{ position: "absolute", left: x, top: y, width: 4, height: len, borderRadius: 2, background: INK, opacity: 0.35 + 0.4 * rnd(i, 4) }} />; })}
        {/* the launch pad drops away */}
        <div style={{ position: "absolute", left: 0, top: BASE - BX.y + 40 + scroll * 0.9, width: BX.w, height: 400, background: "#3A2A1E" }} />
        <div style={{ position: "absolute", left: RX - BX.x - 210, top: BASE - BX.y + 10 + scroll * 0.9, width: 420, height: 40, background: "#5B6670" }} />
      </div>
      {/* counter */}
      <div style={{ position: "absolute", left: BX.x, top: 250, width: BX.w, display: "flex", alignItems: "center", justifyContent: "center", gap: 18, opacity: t >= calledAt ? 1 : 0 }}>
        {t < overAt ? <><IconTile logo="github" size={92} radius={20} bg={INK} set="g94v3rk" /><div style={{ ...HEAVY, fontSize: 84, color: INK }}>STARS</div></>
          : <><svg width={124} height={124} viewBox="0 0 20 20"><path d={starPath(10, 10.6, 9.6)} fill={EMBER} /></svg>
            <div style={{ ...HEAVY, fontSize: 150, color: EMBER, minWidth: 620, transform: `scale(${cPop})`, fontVariantNumeric: "tabular-nums" }}>{fmt(count) + (t >= landAt ? "+" : "")}</div></>}
      </div>
      {/* flame */}
      {t >= andAt && (() => { const f = 1 + 0.25 * Math.sin(t * 60), L = (t < sitsAt ? 70 : 170) * f; return (
        <svg width={180} height={L + 40} viewBox={`0 0 180 ${L + 40}`} style={{ position: "absolute", left: RX - 90, top: BASE + ry - 10 }}>
          <path d={`M30 0 Q90 ${L * 1.2} 150 0 Z`} fill={EMBER} /><path d={`M60 0 Q90 ${L * 0.7} 120 0 Z`} fill="#FFE7B0" />
        </svg>); })()}
      {/* rocket */}
      <div style={{ position: "absolute", left: RX - BODY_W / 2, top: NOSE + ry, width: BODY_W, height: BASE - NOSE }}>
        <svg width={BODY_W + 160} height={BASE - NOSE + 20} viewBox={`0 0 ${BODY_W + 160} ${BASE - NOSE + 20}`} style={{ position: "absolute", left: -80, top: 0, overflow: "visible" }}>
          <path d={`M80 ${BASE - NOSE - 170} L0 ${BASE - NOSE} L80 ${BASE - NOSE - 40} Z`} fill={RUST} />
          <path d={`M${BODY_W + 80} ${BASE - NOSE - 170} L${BODY_W + 160} ${BASE - NOSE} L${BODY_W + 80} ${BASE - NOSE - 40} Z`} fill={RUST} />
          <path d={`M80 110 Q${80 + BODY_W / 2} -40 ${BODY_W + 80} 110 V${BASE - NOSE} H80 Z`} fill="#E9E4DC" stroke="#16181D" strokeWidth={6} />
          <path d={`M80 110 Q${80 + BODY_W / 2} -40 ${BODY_W + 80} 110 Z`} fill={RUST} />
          {/* TV porthole */}
          <rect x={80 + BODY_W / 2 - 62} y={140} width={124} height={86} rx={10} fill="#16181D" /><rect x={80 + BODY_W / 2 - 52} y={150} width={104} height={66} rx={4} fill={t >= calledAt ? "#2F7D6D" : "#05090B"} />
        </svg>
        <div style={{ position: "absolute", left: 0, top: 250, width: BODY_W, display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
          {[["CLEAN", cleanAt], ["YOUR", yourAt], ["TV", tvAt]].map(([w, a]) => <div key={w as string} style={{ ...HEAVY, fontSize: 54, color: "#16181D", lineHeight: 1, opacity: word(a as number), transform: `scale(${1 + 0.3 * Math.max(0, 1 - (t - (a as number)) / 0.12) * (t >= (a as number) ? 1 : 0)})` }}>{w}</div>)}
        </div>
      </div>
      {/* stars flying at him while he nets them */}
      {t >= overAt && t < starsAt && [...Array(14)].map((_, i) => { const t0 = overAt + i * ((starsAt - overAt) / 14), c = (t - t0) / 0.35; if (c < 0 || c >= 1) return null;
        const sxp = i % 2 ? 140 : 940, sy = 420 + rnd(i, 7) * 160, tx = RX + (i % 2 ? -110 : 110), ty = feetY - 22 * U;
        const x = sxp + (tx - sxp) * c, y = sy + (ty - sy) * c, r = 24;
        return <svg key={i} width={2 * r} height={2 * r} style={{ position: "absolute", left: x - r, top: y - r, opacity: 1 - c * 0.3 }}><path d={starPath(r, r, r)} fill={i % 3 ? EMBER : INK} /></svg>; })}
      {giant >= 0 && giant < 1 && (() => { const r = 70, x = 900 + (RX + 110 - 900) * giant, y = 520 + (feetY - 22 * U - 520) * giant;
        return <svg width={2 * r} height={2 * r} style={{ position: "absolute", left: x - r, top: y - r }}><path d={starPath(r, r, r)} fill={EMBER} stroke={INK} strokeWidth={4} /></svg>; })()}
      <Hero t={t} track={track} u={U} id="g94v3rk" over={(pose) => { if (t >= calledAt && t < starsAt && !(t >= sitsAt && t < overAt)) { pose.armR = "up"; } }}>
        {(pl) => (t >= calledAt && t < starsAt && !(t >= sitsAt && t < overAt)) ? (() => {
          const hx = pl.x + 10.5 * U, hy = pl.y - 17 * U + pl.pose.dy * U, ang = 10 + 45 * sweep, L = 7 * U;
          const ex = hx + Math.sin(ang * Math.PI / 180) * L, ey = hy - Math.cos(ang * Math.PI / 180) * L;
          const full = t >= overAt ? clamp((t - overAt) / (starsAt - overAt)) : 0;
          return (
            <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
              <line x1={hx} y1={hy + 2 * U} x2={ex} y2={ey} stroke="#8A5A34" strokeWidth={U * 0.8} strokeLinecap="round" />
              <circle cx={ex} cy={ey - 4 * U} r={4 * U} fill="rgba(245,247,246,0.25)" stroke={INK} strokeWidth={U * 0.5} />
              {full > 0 && [...Array(Math.ceil(full * 6))].map((_, i) => <path key={i} d={starPath(ex - 2 * U + (i % 3) * 2 * U, ey - 3 * U - Math.floor(i / 3) * 2 * U, U * 1.1)} fill={EMBER} />)}
            </svg>
          );
        })() : null}
      </Hero>
    </div>
  );
};
export default G94V3Rocket;
