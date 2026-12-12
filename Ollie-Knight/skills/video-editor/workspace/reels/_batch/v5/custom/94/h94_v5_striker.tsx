// h94_v5_striker (2026-12-11, clawd1211, h94_ agent; reel 94 s2_views v5): "And the post that actually started this has over 8.8
// million views". HIGH STRIKER (fresh word play: the fairground test of strength, "has over" = how high it goes). Full screen:
// the real post (card, ASSETS.md) pinned up at a night fair beside a strongman tower marked 1K, 10K, 100K, 1M up to a bell.
// Clawd hops in on "And", points at the post on "post", the line is highlighted on "actually", he heaves up a giant mallet on
// "started this", swings it overhead on "has" and SLAMS the pad on "over": the puck rockets up the tower, its readout racing
// through "8 .8" and it RINGS the bell at 8.8M on "million" (flash, rings); VIEWS lights up over the bell on "views" and he cheers.
// props: at, until, andAt, postAt, hiAt, strikeAt, thisAt, hopAt, igniteAt, launchAt, pointAt, millionAt, viewsAt
import React from "react";
import { CustomProps } from "../../src/Section";
import { popT, HEAVY, INK, RUST, EMBER, TEAL, TEAL_D } from "../../kit";
import { ClawdSprite, Dust, placeClawd, P, Seg } from "../_shared/clawd";
import { XPostCard, Poof, clamp, ease, eOut, rnd } from "./h94_kit";

const GOLD = "#E3B23C";
const fmt = (v: number) => (v >= 1e6 ? (Math.floor(v / 1e5) / 10).toFixed(1) + "M" : v >= 1e3 ? Math.floor(v / 1e3) + "K" : Math.floor(v).toString());

const H94V5Striker: React.FC<CustomProps> = ({ t, props: p, panel }) => {
  const at = p.at ?? 0;
  if (t < at || (p.until !== undefined && t >= p.until)) return null;
  const { andAt, postAt, hiAt, strikeAt, thisAt, hopAt, igniteAt, millionAt, viewsAt } = p;
  const SCR = panel?.mode === "screen";
  // designed for the screen box; in split it scales to 0.47 about the box top
  const SC = SCR ? 1 : 0.47, OY = SCR ? 220 : 240;
  const U = 14, FEET = 1290, CX = 470;
  const TW = { x: 690, w: 70, top: 380, base: 1215 };
  const pr = clamp((t - igniteAt) / (millionAt - igniteAt));
  const valAt = (q: number) => 8.8e6 * (Math.pow(10, 3.6 * q) - 1) / (Math.pow(10, 3.6) - 1);
  const yAt = (q: number) => TW.base - (TW.base - TW.top) * eOut(q);
  const puckY = t < igniteAt ? TW.base : yAt(pr);
  const val = t < igniteAt ? 0 : valAt(pr);
  const qFor = (v: number) => { let lo = 0, hi = 1; for (let i = 0; i < 30; i++) { const m = (lo + hi) / 2; if (valAt(m) < v) lo = m; else hi = m; } return lo; };
  const MARKS: [number, string][] = [[1e3, "1K"], [1e4, "10K"], [1e5, "100K"], [1e6, "1M"]];
  const ding = t >= millionAt ? popT(t, millionAt, 320, 12) : 0;
  // ---- Clawd + mallet ----
  const track: Seg[] = [
    { t0: andAt, t1: postAt, kind: "jump", from: [260, FEET], to: [CX, FEET], h: 80 },
    { t0: postAt, t1: hiAt, kind: "hold", pose: "fistpump", dir: -1, to: [CX, FEET], mood: "excited", emote: "sparkles" },
    { t0: hiAt, t1: strikeAt, kind: "hold", to: [CX, FEET], mood: "smug" },
    { t0: strikeAt, t1: hopAt, kind: "hold", to: [CX, FEET], mood: "strain", emote: "sweat" },
    { t0: hopAt, t1: igniteAt, kind: "hold", to: [CX, FEET], mood: "angry" },
    { t0: igniteAt, t1: millionAt, kind: "hold", to: [CX, FEET], mood: "wide", emote: "exclaim" },
    { t0: millionAt, t1: millionAt + 2, kind: "hold", pose: "hooray", to: [CX, FEET], mood: "excited", emote: "sparkles" },
  ];
  const toBox = (q: P): [number, number] => [q[0], q[1]];
  const pl = placeClawd(track, t, toBox);
  let grip: [number, number] = [pl.x + 10.5 * U, pl.y - 7.5 * U], head: [number, number] = [pl.x + 13 * U, FEET - 3 * U];
  if (t < strikeAt) { pl.pose.armR = "side"; grip = [pl.x + 10.5 * U, pl.y + (-7.5 + pl.pose.dy) * U]; head = [grip[0] + 1 * U, FEET - 2 * U]; }
  else if (t < hopAt) { const s = ease((t - strikeAt) / 0.25); pl.pose.armR = "up"; pl.pose.armL = "up"; pl.pose.dy = 0.6 * Math.sin(t * 20); grip = [pl.x + 6 * U, pl.y - 15 * U]; head = [grip[0] - 10 * U * s + 2 * U, grip[1] - 6 * U * s + 8 * U * (1 - s)]; }
  else if (t < igniteAt) { const s = ease((t - hopAt) / (igniteAt - hopAt)); pl.pose.armR = pl.pose.armL = "up"; pl.pose.lean = -10 * s; grip = [pl.x + 4 * U, pl.y - 16 * U]; head = [grip[0] - 8 * U + 6 * U * s, grip[1] - 10 * U * s - 4 * U]; }
  else { const s = ease((t - igniteAt) / 0.08); pl.pose.armR = pl.pose.armL = "fwd"; pl.pose.lean = 12 * (1 - clamp((t - igniteAt - 0.3) / 0.3)); grip = [pl.x + 11 * U, pl.y - 9.5 * U]; head = [grip[0] + (TW.x + 20 - grip[0]) * s, grip[1] + (TW.base - 10 - grip[1]) * s - 10 * U * (1 - s)]; }
  if (t >= millionAt) { grip = [pl.x + 10.5 * U, pl.y - 7.5 * U]; head = [grip[0] + 2 * U, FEET - 2 * U]; }
  const inP = t < andAt ? 0 : popT(t, andAt, 300, 12);
  const cardIn = popT(t, Math.max(at, postAt - 0.12), 300, 12);
  const slam = t >= igniteAt && t < igniteAt + 0.25 ? 1 - (t - igniteAt) / 0.25 : 0;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
      <div style={{ position: "absolute", left: SCR ? 35 : 48, top: OY, width: SCR ? 1010 : 984, height: SCR ? 1250 : 590, borderRadius: 24, overflow: "hidden", background: `linear-gradient(180deg, ${TEAL_D} 0%, #0E3440 60%, #2B1A12 60%, #3A2416 100%)` }} />
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: SCR ? undefined : `scale(${SC})`, transformOrigin: "540px 240px" }}>
        {/* fair bulbs */}
        <svg width={1080} height={400} style={{ position: "absolute", left: 0, top: 230 }}>
          <path d="M 40 20 Q 300 110 560 20 Q 800 110 1040 20" fill="none" stroke="#3B4A50" strokeWidth={4} />
          {Array.from({ length: 14 }, (_, i) => { const x = 60 + i * 70, y = 20 + 80 * Math.sin(((x - 40) % 520) / 520 * Math.PI) * 0.9; return <circle key={i} cx={x} cy={y + 8} r={9} fill={(Math.floor(t * 6) + i) % 3 ? "#FFE9C2" : EMBER} />; })}
        </svg>
        {/* the post, pinned up */}
        <div data-clawd="prop" data-clawd-id="post" style={{ position: "absolute", left: 70, top: 380, width: 360, height: 470, transform: `scale(${(0.6 + 0.4 * cardIn) * 0.9}) rotate(-3deg)`, transformOrigin: "0 0", opacity: clamp(cardIn * 3) }}>
          <XPostCard hi={clamp((t - hiAt) / 0.3)} />
          <div style={{ position: "absolute", left: 160, top: -14, width: 28, height: 28, borderRadius: 14, background: RUST }} />
        </div>
        {/* the tower */}
        <div data-clawd="prop" data-clawd-id="tower" style={{ position: "absolute", left: TW.x, top: TW.top - 10, width: TW.w, height: TW.base - TW.top + 10, borderRadius: 10, background: "#E8E2D6", boxShadow: "inset -10px 0 0 #C9C2B8" }}>
          {Array.from({ length: 12 }, (_, i) => <div key={i} style={{ position: "absolute", left: 0, top: 20 + i * 70, width: TW.w, height: 30, background: i % 2 ? RUST : "#E8E2D6" }} />)}
        </div>
        {MARKS.map(([v, lab], k) => { const y = yAt(qFor(v)), on = val >= v;
          return <div key={k} style={{ position: "absolute", left: TW.x + TW.w + 14, top: y - 22, ...HEAVY, fontSize: 40, lineHeight: 1, color: on ? EMBER : "#7D888C" }}>{lab}</div>; })}
        {/* bell + 8.8M + VIEWS */}
        <div data-clawd="prop" data-clawd-id="bell" style={{ position: "absolute", left: TW.x - 45 + (ding > 0 ? Math.sin(t * 60) * 4 * (1 - clamp((t - millionAt) / 0.5)) : 0), top: TW.top - 110, width: TW.w + 90, height: 100 }}>
          <svg width={160} height={100} viewBox="0 0 160 100"><path d="M 20 92 Q 20 10 80 8 Q 140 10 140 92 Z" fill={GOLD} stroke="#8C6A1E" strokeWidth={6} /><rect x={8} y={86} width={144} height={12} rx={6} fill="#8C6A1E" /></svg>
        </div>
        {t >= millionAt && [0, 1, 2].map((k) => { const c = clamp((t - millionAt - k * 0.08) / 0.4); return c > 0 && c < 1 ? <div key={k} style={{ position: "absolute", left: TW.x + TW.w / 2 - 80 - 140 * c, top: TW.top - 60 - 80 - 140 * c, width: 160 + 280 * c, height: 160 + 280 * c, borderRadius: "50%", border: `8px solid ${GOLD}`, opacity: 1 - c, boxSizing: "border-box" }} /> : null; })}
        <div style={{ position: "absolute", left: TW.x - 330, top: TW.top - 140, width: 300, textAlign: "right", ...HEAVY, fontSize: 96, lineHeight: 1, color: t >= millionAt ? EMBER : "transparent", transform: `scale(${1 + 0.3 * ding * (1 - clamp((t - millionAt - 0.2) / 0.2))})`, transformOrigin: "100% 50%" }}>8.8M</div>
        <div style={{ position: "absolute", left: TW.x - 330, top: TW.top - 40, width: 300, textAlign: "right", ...HEAVY, fontSize: 56, lineHeight: 1, color: t >= viewsAt ? INK : "transparent", transform: `scale(${t >= viewsAt ? 1 + 0.3 * (1 - clamp((t - viewsAt) / 0.2)) : 1})`, transformOrigin: "100% 50%" }}>VIEWS</div>
        {/* striker pad */}
        <div data-clawd="prop" data-clawd-id="pad" style={{ position: "absolute", left: TW.x - 50, top: TW.base - 6 + (slam > 0 ? 6 * slam : 0), width: TW.w + 100, height: 30, borderRadius: 8, background: "#7D888C", boxShadow: "inset 0 -8px 0 #4A525C" }} />
        <div style={{ position: "absolute", left: TW.x - 80, top: TW.base + 24, width: TW.w + 160, height: 60, borderRadius: 10, background: "#4A2B18" }} />
        {/* the puck and its readout */}
        <div data-clawd="prop" data-clawd-id="puck" style={{ position: "absolute", left: TW.x - 18, top: puckY - 30, width: TW.w + 36, height: 40, borderRadius: 10, background: EMBER, boxShadow: `0 0 ${t >= igniteAt && t < millionAt ? 24 : 0}px ${EMBER}` }} />
        {t >= igniteAt && t < millionAt && <div style={{ position: "absolute", left: TW.x - 300, top: puckY - 40, width: 270, textAlign: "right", ...HEAVY, fontSize: 60, lineHeight: 1, color: INK }}>{fmt(val)}</div>}
        {t >= igniteAt && t < millionAt && [0, 1, 2, 3].map((k) => <div key={k} style={{ position: "absolute", left: TW.x + 8 + k * 14, top: puckY + 14, width: 6, height: 60 + k * 20, background: INK, opacity: 0.35 }} />)}
        {slam > 0 && [0, 1, 2, 3, 4, 5].map((k) => { const a = Math.PI + (k / 5) * Math.PI; return <div key={k} style={{ position: "absolute", left: TW.x + TW.w / 2 + Math.cos(a) * (80 + 80 * (1 - slam)) - 6, top: TW.base + Math.sin(a) * (40 + 60 * (1 - slam)) - 6, width: 12, height: 26, background: "#FFF3B0", opacity: slam, transform: `rotate(${(a * 180) / Math.PI + 90}deg)` }} />; })}
        {/* the mallet: handle from his grip to the head */}
        {t >= andAt && <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          <line data-clawd="prop" data-clawd-id="mallet" x1={grip[0]} y1={grip[1]} x2={head[0]} y2={head[1]} stroke="#A86A3A" strokeWidth={22} strokeLinecap="round" />
        </svg>}
        {t >= andAt && <div data-clawd="prop" data-clawd-id="malletHead" style={{ position: "absolute", left: head[0] - 60, top: head[1] - 45, width: 120, height: 90, borderRadius: 14, background: RUST, boxShadow: "inset 0 -10px 0 rgba(0,0,0,0.25)", transform: `rotate(${(Math.atan2(head[1] - grip[1], head[0] - grip[0]) * 180) / Math.PI - 90}deg)` }}>
          <div style={{ position: "absolute", left: 0, top: 30, width: 120, height: 14, background: EMBER }} />
        </div>}
        <Poof t={t} at={andAt} x={260} y={FEET - 120} s={1.3} />
        <Dust track={track} t={t} toBox={toBox} u={U} />
        {pl.visible && t >= andAt && (
          <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: `scale(${t < postAt ? 1 : inP})`, transformOrigin: `${CX}px ${FEET}px` }}>
            <ClawdSprite x={pl.x} y={pl.y} gy={pl.gy} air={pl.air} u={U} pose={pl.pose} id="h94_v5_striker" />
          </div>
        )}
      </div>
    </div>
  );
};
export default H94V5Striker;
