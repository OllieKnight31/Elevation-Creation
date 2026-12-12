// h94_v3_stadium (2026-12-11, clawd1211, h94_ agent; reel 94 s2_views v3): "And the post that actually started this has over 8.8
// million views". STADIUM CROWD (option 3). Split first: the real post rebuilt as a card on the big screen of a stadium; Clawd
// poofs onto the pitch on "And" with a megaphone, points at the post on "post", the line is highlighted on "actually", he
// bellows into the megaphone on "started this". Full screen on "has": the whole stadium, empty, with the scoreboard; the
// seats FILL from the front rows up as the count races on "over 8.8"; full house and 8.8M on "million" (confetti, a wave
// runs round the stands), VIEWS slams on "views" while Clawd conducts and cheers on the pitch.
// props: at, until, andAt, postAt, hiAt, strikeAt, thisAt, hopAt, igniteAt, launchAt, pointAt, millionAt, viewsAt
import React from "react";
import { CustomProps } from "../../src/Section";
import { popT, HEAVY, INK, RUST, EMBER, TEAL, TEAL_D } from "../../kit";
import { ClawdSprite, Dust, placeClawd, P, Seg } from "../_shared/clawd";
import { XPostCard, Poof, clamp, ease, rnd } from "./h94_kit";

const SHIRTS = [RUST, "#2F7D6D", "#3A5BA0", "#C9902A", "#8A3B5C", EMBER, "#4E7A2E", "#E8E2D6"];
const fmt = (v: number) => (v >= 1e6 ? (v / 1e6).toFixed(1) + "M" : v >= 1e3 ? Math.round(v / 1e3) + "K" : Math.round(v).toString());

const Megaphone: React.FC<{ x: number; y: number; u: number; flip?: boolean }> = ({ x, y, u, flip }) => (
  <svg data-clawd="prop" data-clawd-id="megaphone" width={9 * u} height={6 * u} viewBox="0 0 18 12" shapeRendering="crispEdges" style={{ position: "absolute", left: x - (flip ? 9 * u : 0), top: y - 3 * u, transform: flip ? "scaleX(-1)" : undefined, transformOrigin: "50% 50%" }}>
    <path d="M0 4 L6 4 L16 0 L16 12 L6 8 L0 8 Z" fill="#E8E2D6" /><path d="M6 4 L16 0 L16 2 L6 5 Z" fill="#FFFFFF" /><rect x="15" y="0" width="3" height="12" fill={RUST} /><rect x="1" y="8" width="2" height="3" fill="#7D888C" />
  </svg>
);

const H94V3Stadium: React.FC<CustomProps> = ({ t, props: p, panel }) => {
  const at = p.at ?? 0;
  if (t < at || (p.until !== undefined && t >= p.until)) return null;
  const { andAt, postAt, hiAt, strikeAt, thisAt, hopAt, igniteAt, launchAt, pointAt, millionAt, viewsAt } = p;
  const SCR = panel?.mode === "screen";
  if (!SCR) {
    // ================= split: the post on the stadium's big screen, Clawd on the pitch with a megaphone
    const U = 9, FEET = 790, CX = 790;
    const track: Seg[] = [
      { t0: andAt, t1: postAt, kind: "hold", to: [CX, FEET], mood: "happy" },
      { t0: postAt, t1: hiAt, kind: "hold", pose: "fistpump", dir: -1, to: [CX, FEET], mood: "excited", emote: "sparkles" },
      { t0: hiAt, t1: strikeAt, kind: "hold", to: [CX, FEET], mood: "smug" },
      { t0: strikeAt, t1: hopAt + 1, kind: "hold", to: [CX, FEET], mood: "excited", emote: "exclaim", emoteDur: 0.3 },
    ];
    const toBox = (q: P): [number, number] => [q[0], q[1]];
    const pl = placeClawd(track, t, toBox);
    const shout = t >= strikeAt;
    if (shout) { pl.pose.armL = "fwd"; pl.pose.lx = -1; pl.pose.lean = -6 + 3 * Math.sin(t * 30); }
    const inP = t < andAt ? 0 : popT(t, andAt, 320, 13);
    const cardIn = popT(t, Math.max(at, postAt - 0.1), 300, 12);
    return (
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
        <div style={{ position: "absolute", left: 48, top: 240, width: 984, height: 590, borderRadius: 24, overflow: "hidden", background: `linear-gradient(180deg, #08252D 0%, ${TEAL} 70%)` }}>
          {/* empty stands */}
          {Array.from({ length: 6 }, (_, r) => <div key={r} style={{ position: "absolute", left: 0, top: 120 + r * 62, width: 984, height: 50, background: r % 2 ? "#0E4652" : "#0B3843" }}>
            {Array.from({ length: 24 }, (_, c) => <div key={c} style={{ position: "absolute", left: c * 42 + 6, top: 18, width: 30, height: 22, borderRadius: 4, background: "#16323A" }} />)}
          </div>)}
          <div style={{ position: "absolute", left: 0, top: 500, width: 984, height: 90, background: "#2F7D4D" }}>
            <div style={{ position: "absolute", left: 0, top: 10, width: 984, height: 6, background: "#DDEFE3", opacity: 0.7 }} />
          </div>
        </div>
        {/* the big screen */}
        <div data-clawd="prop" data-clawd-id="bigscreen" style={{ position: "absolute", left: 120, top: 262, width: 440, height: 540, borderRadius: 20, background: "#16181D", boxShadow: "0 16px 40px rgba(0,0,0,0.45)", transform: `scale(${0.7 + 0.3 * Math.min(1, cardIn)})`, transformOrigin: "50% 100%", opacity: clamp(cardIn * 3) }}>
          <div style={{ position: "absolute", left: 40, top: 30, width: 360, height: 470 }}><XPostCard hi={clamp((t - hiAt) / 0.3)} /></div>
        </div>
        {/* sound rings from the megaphone */}
        {shout && [0, 1, 2].map((k) => {
          const c = ((t - strikeAt) * 2.2 + k / 3) % 1;
          return <div key={k} style={{ position: "absolute", left: CX - 11 * U - 40 - 90 * c, top: FEET - 9 * U - 50 - 40 * c, width: 40 + 30 * c, height: 100 + 80 * c, borderRadius: "50%", borderLeft: `6px solid ${EMBER}`, opacity: 1 - c }} />;
        })}
        <Poof t={t} at={andAt} x={CX} y={FEET - 80} s={0.9} />
        <Dust track={track} t={t} toBox={toBox} u={U} />
        {pl.visible && t >= andAt && (
          <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: `scale(${inP})`, transformOrigin: `${CX}px ${FEET}px` }}>
            <ClawdSprite x={pl.x} y={pl.y} gy={pl.gy} air={pl.air} u={U} pose={pl.pose} id="h94_v3_stadium" />
            <Megaphone x={pl.x - 10.5 * U} y={pl.y + (shout ? -9.5 : -7.5) * U + pl.pose.dy * U} u={U} flip />
          </div>
        )}
      </div>
    );
  }
  // ================= full screen: the stadium fills
  const U = 14, FEET = 1300, CX = 540;
  const s = clamp((t - igniteAt) / (millionAt - igniteAt));
  const val = t < igniteAt ? 0 : 8.8e6 * (Math.pow(10, 3.2 * s) - 1) / (Math.pow(10, 3.2) - 1);
  const fill = t < igniteAt ? 0 : Math.pow(s, 0.55);
  const ROWS = 9, COLS = 20, RT = 560, RH = 64;
  const track: Seg[] = [
    { t0: hopAt, t1: igniteAt, kind: "hold", to: [CX, FEET], mood: "wide", emote: "exclaim" },
    { t0: igniteAt, t1: millionAt, kind: "hold", pose: "fistpump", dir: 1, to: [CX, FEET], mood: "excited" },
    { t0: millionAt, t1: millionAt + 2, kind: "hold", pose: "hooray", to: [CX, FEET], mood: "excited", emote: "sparkles" },
  ];
  const toBox = (q: P): [number, number] => [q[0], q[1]];
  const pl = placeClawd(track, t, toBox);
  if (t >= igniteAt && t < millionAt) { const k = Math.floor((t - igniteAt) * 6) % 2; pl.pose.armL = k ? "up" : "side"; pl.pose.armR = k ? "side" : "up"; }
  const land = t >= millionAt ? popT(t, millionAt, 320, 12) : 0;
  const vw = t >= viewsAt ? popT(t, viewsAt, 320, 12) : 0;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
      <div style={{ position: "absolute", left: 35, top: 220, width: 1010, height: 1250, borderRadius: 24, overflow: "hidden", background: `linear-gradient(180deg, #06171C 0%, #0B3843 40%)` }}>
        {/* floodlights */}
        {[80, 860].map((x, k) => <div key={k} style={{ position: "absolute", left: x, top: 20, width: 70, height: 40, borderRadius: 8, background: "#FFF3D0", boxShadow: "0 0 60px 20px rgba(255,243,208,0.35)" }} />)}
        {/* stands */}
        {Array.from({ length: ROWS }, (_, r) => {
          const rowFrom = r / ROWS;                       // front rows fill first (r 0 is the top row)
          const fr = ROWS - 1 - r;
          return <div key={r} style={{ position: "absolute", left: 0, top: RT - 220 + r * RH, width: 1010, height: RH - 6, background: r % 2 ? "#0E4652" : "#0B3843" }}>
            {Array.from({ length: COLS }, (_, c) => {
              const order = (fr + rnd(r * COLS + c, 1) * 0.9) / ROWS;
              const on = fill > order;
              const wave = t >= millionAt ? Math.max(0, Math.sin((t - millionAt) * 10 - c * 0.5)) * 14 : 0;
              const bob = on ? Math.sin(t * 12 + c * 1.3 + r) * 2 : 0;
              const popIn = on ? clamp((fill - order) * 12) : 0;
              return <div key={c} style={{ position: "absolute", left: c * 50 + 8, top: 18, width: 34, height: 30, borderRadius: 5, background: "#16323A" }}>
                {on && <div style={{ position: "absolute", left: 2, top: -22 - bob - wave, width: 30, height: 40, transform: `scale(${popIn})`, transformOrigin: "50% 100%" }}>
                  <div style={{ position: "absolute", left: 5, top: 0, width: 20, height: 18, borderRadius: 5, background: ["#E2967B", "#C98A5E", "#8A5A3C", "#F0C8A8"][(r + c) % 4] }} />
                  <div style={{ position: "absolute", left: 9, top: 7, width: 3, height: 5, background: "#141414" }} /><div style={{ position: "absolute", left: 18, top: 7, width: 3, height: 5, background: "#141414" }} />
                  <div style={{ position: "absolute", left: 0, top: 18, width: 30, height: 22, borderRadius: "8px 8px 0 0", background: SHIRTS[(r * 7 + c * 3) % SHIRTS.length] }} />
                  {wave > 6 && <div style={{ position: "absolute", left: -2, top: -10, width: 6, height: 16, background: SHIRTS[(r + c) % SHIRTS.length] }} />}
                </div>}
              </div>;
            })}
          </div>;
        })}
        {/* the pitch */}
        <div style={{ position: "absolute", left: 0, top: 980, width: 1010, height: 280, background: "#2F7D4D" }}>
          <div style={{ position: "absolute", left: 0, top: 16, width: 1010, height: 8, background: "#DDEFE3", opacity: 0.8 }} />
          <div style={{ position: "absolute", left: 355, top: 70, width: 300, height: 300, borderRadius: "50%", border: "8px solid rgba(221,239,227,0.8)", boxSizing: "border-box" }} />
        </div>
      </div>
      {/* scoreboard */}
      <div data-clawd="prop" data-clawd-id="scoreboard" style={{ position: "absolute", left: 190, top: 240, width: 700, height: 300, borderRadius: 22, background: "#16181D", border: `6px solid ${t >= millionAt && Math.floor(t * 10) % 2 ? EMBER : "#2B3A40"}`, boxSizing: "border-box", boxShadow: "0 16px 40px rgba(0,0,0,0.5)" }}>
        <div style={{ position: "absolute", left: 0, top: 24, width: "100%", textAlign: "center", ...HEAVY, fontSize: 40, color: "#7D888C" }}>@gathint</div>
        <div style={{ position: "absolute", left: 0, top: 70, width: "100%", textAlign: "center", ...HEAVY, fontSize: 130, lineHeight: 1, color: EMBER, transform: `scale(${1 + 0.15 * land * (1 - clamp((t - millionAt - 0.2) / 0.2))})` }}>{fmt(val)}</div>
        <div style={{ position: "absolute", left: 0, top: 208, width: "100%", textAlign: "center", ...HEAVY, fontSize: 58, color: t >= viewsAt ? INK : "#3B4A50", transform: `scale(${1 + 0.3 * vw * (1 - clamp((t - viewsAt - 0.15) / 0.2))})` }}>VIEWS</div>
      </div>
      {/* confetti */}
      {t >= millionAt && Array.from({ length: 40 }, (_, i) => {
        const c = t - millionAt, x = 60 + rnd(i, 1) * 880, y = 230 + ((rnd(i, 2) * 200 + c * (500 + rnd(i, 3) * 400)) % 1050);
        return <div key={i} style={{ position: "absolute", left: x + Math.sin(c * 8 + i) * 20, top: y, width: 14, height: 22, background: SHIRTS[i % SHIRTS.length], transform: `rotate(${c * 400 + i * 40}deg)` }} />;
      })}
      <Dust track={track} t={t} toBox={toBox} u={U} />
      {pl.visible && <ClawdSprite x={pl.x} y={pl.y} gy={pl.gy} air={pl.air} u={U} pose={pl.pose} id="h94_v3_stadium" />}
    </div>
  );
};
export default H94V3Stadium;
