// Reel 94 s6_stars (2026-12-11, clawd1211, g94_): "It's called Clean Your TV and it sits at over 62,000 stars".
// The living room TV. Clawd clicks the remote on "called": the TV powers on and the name builds word by word on its words
// (Clean / Your TV) beside the GitHub mark. On "and it" he swaps the remote for a bucket, holds it over his head and from
// "sits" stars rain down; he runs left and right catching every one (each lands in the bucket and the pile grows) while the
// counter on the TV climbs to 62,000+ (he says "over 62,000"; the repo page showed 62.7k on 2026-12-03). On "stars" one giant
// star drops in, the bucket overflows with sparkles and he hoorays.
// props: at, calledAt, cleanAt, yourAt, tvAt, andAt, sitsAt, overAt, landAt, starsAt, until, to?
import React from "react";
import { CustomProps } from "../../src/Section";
import { RUST, EMBER, INK, HEAVY } from "../../kit";
import { IconTile } from "../_shared/icon";
import { ClawdSprite, Dust, placeClawd, Seg, P } from "../_shared/clawd";
import { Room, TV, clamp, ease, rnd, starPath, geo, Geo } from "./g94_room";

const BK0 = { w: 150, h: 104 };                                 // bucket at split size (scaled by g.k)
const fmt = (n: number) => Math.round(n).toLocaleString("en-US");

export const starsTrack = (p: any, g: Geo = geo(p)): Seg[] => {
  const { at, calledAt, andAt, sitsAt, starsAt } = p, end = (p.until ?? starsAt + 1) + 0.5, FEET = g.FEET;
  const X = g.full ? [230, 260, 700, 330, 720, 520] : [230, 300, 640, 380, 720, 540];
  const xs: [number, number][] = [[sitsAt, X[1]], [sitsAt + 0.4, X[2]], [sitsAt + 0.85, X[3]], [sitsAt + 1.3, X[4]], [starsAt - 0.12, X[5]]];
  const tr: Seg[] = [
    { t0: at, t1: calledAt, kind: "hold", to: [X[0], FEET], mood: "neutral" },
    { t0: calledAt, t1: andAt, kind: "hold", to: [X[0], FEET], mood: "excited" },
    { t0: calledAt, t1: calledAt + 0.3, kind: "fx", emote: "exclaim" },
    { t0: andAt, t1: sitsAt - 0.1, kind: "hold", pose: "carry", to: [X[0], FEET], mood: "happy" },
    { t0: sitsAt - 0.1, t1: sitsAt, kind: "run", from: [X[0], FEET], to: [X[1], FEET] },
  ];
  for (let i = 0; i + 1 < xs.length; i++) tr.push({ t0: xs[i][0], t1: xs[i + 1][0], kind: "run", from: [xs[i][1], FEET], to: [xs[i + 1][1], FEET] });
  tr.push({ t0: starsAt - 0.12, t1: starsAt, kind: "hold", pose: "carry", to: [X[5], FEET], mood: "excited" });
  tr.push({ t0: starsAt, t1: end, kind: "hold", pose: "hooray", to: [X[5], FEET] });
  tr.push({ t0: sitsAt, t1: starsAt, kind: "fx", mood: "excited", emote: "none" });
  return tr;
};
/** star landing times: one every ~2.4 f from "sits" until just before "stars" */
export const starTimes = (p: any) => { const out: number[] = []; for (let k = p.sitsAt + 0.3; k < p.starsAt - 0.06; k += 0.075) out.push(+k.toFixed(3)); return out; };

const G94Stars: React.FC<CustomProps> = ({ t, props: p }) => {
  const { at, calledAt, cleanAt, yourAt, tvAt, andAt, sitsAt, overAt, landAt, starsAt } = p;
  if (t < at || (p.until !== undefined && t >= p.until)) return null;
  const g = geo(p), U = g.U, SCR = g.SCR, sk = g.sk, BK = { w: BK0.w * g.k, h: BK0.h * g.k };
  const id = (q: P): [number, number] => [q[0], q[1]];
  const track = starsTrack(p, g);
  const pl = placeClawd(track, t, id);
  const pose = { ...pl.pose, item: 0 };
  const holdingBucket = t >= andAt;
  if (!holdingBucket) { pose.armR = "fwd"; if (t >= calledAt - 2 / 30 && t < calledAt + 0.12) pose.armRy = 1; }
  const bucketAt = (tt: number) => { const q = placeClawd(track, tt, id); return [q.x, q.y - 17 * U + q.pose.dy * U] as [number, number]; };
  const [bx, bb] = bucketAt(t);                                    // bucket bottom centre
  const lands = starTimes(p).filter((s) => s <= t).length;
  const big = t >= starsAt;
  // the TV: powers on on "called" (a line opens to the full screen)
  const on = clamp((t - calledAt) / (4 / 30));
  const count = t < overAt ? 0 : (p.to ?? 62000) * ease((t - overAt) / Math.max(0.1, landAt - overAt));
  const cPop = t >= landAt ? 1 + 0.18 * Math.max(0, 1 - (t - landAt) / 0.16) : 1;
  const wIn = (a: number) => (t < a ? 0 : Math.min(1, (t - a) / (3 / 30)));
  const sE = (a: number) => { const k = wIn(a); return { opacity: k, transform: `translateY(${(1 - k) * 24}px) scale(${0.8 + 0.2 * k})`, display: "inline-block" } as React.CSSProperties; };
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
      <Room g={g}>
        <TV g={g} glow={big ? clamp(1 - (t - starsAt) / 0.6) : 0}>
          {t >= calledAt && (
            <div style={{ position: "absolute", left: SCR.x, top: SCR.y, width: SCR.w, height: SCR.h, background: "linear-gradient(160deg, #10343C, #071A20)",
              clipPath: `inset(${50 * (1 - clamp(on * 2 - 1))}% ${50 * (1 - clamp(on * 2))}% round 3px)` }}>
              <div style={{ position: "absolute", left: 0, right: 0, top: 22 * sk, display: "flex", justifyContent: "center", alignItems: "center", gap: 18 * sk }}>
                <IconTile logo="github" size={Math.round(66 * sk)} radius={15} bg={INK} set="g94gh" />
                <div style={{ ...HEAVY, fontSize: 58 * sk, color: INK, whiteSpace: "nowrap", lineHeight: 1 }}>
                  <span style={sE(cleanAt)}>Clean</span> <span style={sE(yourAt)}>Your</span> <span style={sE(tvAt)}>TV</span>
                </div>
              </div>
              {t >= sitsAt && (
                <div style={{ position: "absolute", left: 0, right: 0, top: (g.full ? 215 : 102) * sk, display: "flex", justifyContent: "center", alignItems: "center", gap: 18, opacity: wIn(sitsAt), transform: `scale(${cPop})` }}>
                  <svg width={(g.full ? 116 : 96) * sk} height={(g.full ? 116 : 96) * sk} viewBox="0 0 20 20"><path d={starPath(10, 10.6, 9.6)} fill={EMBER} /></svg>
                  <div style={{ ...HEAVY, fontSize: (g.full ? 136 : 112) * sk, color: EMBER, lineHeight: 1, minWidth: (g.full ? 520 : 430) * sk, fontVariantNumeric: "tabular-nums" }}>{fmt(count)}{t >= landAt ? "+" : ""}</div>
                </div>
              )}
            </div>
          )}
        </TV>
      </Room>
      {/* falling stars, each aimed at where the bucket will be when it lands */}
      {starTimes(p).map((s, i) => {
        const fall = 0.42, c = (t - (s - fall)) / fall;
        if (c < 0 || c >= 1) return null;
        const [tx, ty] = bucketAt(s), x0 = p.fromTV ? SCR.x + 80 + rnd(i, 5) * (SCR.w - 160) : 120 + rnd(i, 5) * 840, y0 = p.fromTV ? SCR.y + SCR.h * 0.62 : g.PX.y + 30;
        const x = x0 + (tx - x0) * c, y = y0 + (ty - BK.h + 10 - y0) * c * c - (p.fromTV ? 220 * g.k * Math.sin(Math.PI * c) : 0), r = (22 + rnd(i, 7) * 10) * (g.full ? 1.4 : 1);
        return <svg key={i} width={2 * r} height={2 * r} viewBox={`0 0 ${2 * r} ${2 * r}`} style={{ position: "absolute", left: x - r, top: y - r, transform: `rotate(${c * 240 * (i % 2 ? 1 : -1)}deg)` }}>
          <path d={starPath(r, r * 1.05, r)} fill={i % 3 ? EMBER : INK} stroke="#0B1A20" strokeWidth={2} /></svg>;
      })}
      {/* the giant star on "stars" */}
      {t >= starsAt - 0.2 && t < starsAt + 0.1 && (() => {
        const c = clamp((t - (starsAt - 0.2)) / 0.2), [tx, ty] = bucketAt(starsAt), y = g.PX.y + 10 + (ty - BK.h - g.PX.y - 10) * c * c, r = 70 * (g.full ? 1.5 : 1);
        return <svg width={2 * r} height={2 * r} style={{ position: "absolute", left: tx - r, top: y - r + 20 }}><path d={starPath(r, r, r)} fill={EMBER} stroke="#0B1A20" strokeWidth={3} /></svg>;
      })()}
      <Dust track={track} t={t} toBox={id} u={U} />
      {pl.visible && <ClawdSprite x={pl.x} y={pl.y} gy={pl.gy} air={pl.air} u={U} pose={pose} id="g94stars" />}
      {/* remote in his claw until "and it" */}
      {!holdingBucket && pl.visible && (
        <svg data-clawd="prop" data-clawd-id="remote" width={4 * U} height={9 * U} viewBox="0 0 4 9" shapeRendering="crispEdges"
          style={{ position: "absolute", left: pl.x + 10 * U, top: pl.y - 15 * U + pose.armRy * U + pose.dy * U, transform: "rotate(-20deg)" }}>
          <rect x={0} y={0} width={4} height={9} fill="#1E2328" /><rect x={1} y={1} width={2} height={1.4} fill={t >= calledAt && t < calledAt + 0.25 ? EMBER : RUST} />
          <rect x={1} y={3.5} width={2} height={0.8} fill="#5B6670" /><rect x={1} y={5} width={2} height={0.8} fill="#5B6670" /><rect x={1} y={6.5} width={2} height={0.8} fill="#5B6670" />
        </svg>
      )}
      {/* the bucket over his head, filling with the caught stars */}
      {holdingBucket && pl.visible && (() => {
        const k = clamp((t - andAt) / (3 / 30)), fillN = Math.min(9, Math.ceil(lands / 2.6)) + (big ? 2 : 0);
        return (
          <svg data-clawd="prop" data-clawd-id="bucket" width={BK.w} height={BK.h + 70 * g.k} viewBox={`0 0 ${BK0.w} ${BK0.h + 70}`}
            style={{ position: "absolute", left: bx - BK.w / 2, top: bb - BK.h - 70 * g.k, transform: `scale(${0.5 + 0.5 * k})`, transformOrigin: "50% 100%", overflow: "visible" }}>
            {[...Array(fillN)].map((_, i) => { const cx = 22 + ((i * 37) % (BK0.w - 44)), cy = 76 - Math.floor(i / 4) * 20; return <path key={i} d={starPath(cx, cy, 20)} fill={i % 3 ? EMBER : INK} stroke="#0B1A20" strokeWidth={2} />; })}
            <path d={`M6 70 L${BK0.w - 6} 70 L${BK0.w - 22} ${BK0.h + 70} L22 ${BK0.h + 70} Z`} fill="#9AA3A6" stroke="#0B1A20" strokeWidth={4} />
            <rect x={2} y={64} width={BK0.w - 4} height={14} rx={5} fill="#C9D2D1" stroke="#0B1A20" strokeWidth={4} />
            <rect x={30} y={98} width={BK0.w - 60} height={8} fill="#7D898D" />
            {big && [...Array(8)].map((_, i) => { const c = clamp((t - starsAt) / 0.5), a = -Math.PI * (0.1 + 0.8 * i / 7), r = 30 + 60 * c;
              return <path key={"s" + i} d={starPath(BK0.w / 2 + Math.cos(a) * r * 1.4, 60 + Math.sin(a) * r, 9 * (1 - c * 0.6))} fill={INK} opacity={1 - c} />; })}
          </svg>
        );
      })()}
    </div>
  );
};
export default G94Stars;
