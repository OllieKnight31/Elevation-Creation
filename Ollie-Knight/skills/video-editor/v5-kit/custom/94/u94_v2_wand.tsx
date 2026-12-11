// u94_v2_wand (2026-12-11, clawd1211 v2/v5, reel 94 s8_design): "Or you just tell Claude what you want the design to look like in your
// own words". MAGIC WAND. Clawd poofs in wearing a pixel wizard hat with a wand. On "tell" he waves it and his words appear as
// glowing spell words ("dark", "big tiles", "just my 4 apps") floating beside him. On "design", "look" and "own" he points the
// wand and each spell word zaps into the TV along a sparkle bolt and becomes that change (dark screen, big tiles, just four
// apps). On "words" the last spark fizzles into sparkles and he hoorays. Works in split and in screen mode (panel.box).
// props: at, poofAt, tellAt, wordAt [3], fly [3] (zap starts; each lands 0.12 s later), doneAt
import React from "react";
import { interpolate } from "remotion";
import { CustomProps } from "../../src/Section";
import { popT, INK, RUST, EMBER, TEAL_D, BODY } from "../../kit";
import { ClawdSprite, Dust, placeClawd, P, Seg } from "../_shared/clawd";
import { TvScene, stageOf, AppTile, APPS, grid, lerpR, mixHex, ramp, easeOut, clamp, R } from "./u94_room";

const LIGHT = "#DCE6E6", DARK = "#0F1418";
const WORDS = ["dark", "big tiles", "just my 4 apps"];
const FLY = 0.12;

const Hat: React.FC<{ x: number; y: number; u: number; tilt: number }> = ({ x, y, u, tilt }) => (
  <svg data-clawd="prop" width={18 * u} height={14 * u} viewBox="0 0 18 14" shapeRendering="crispEdges"
    style={{ position: "absolute", left: x - 9 * u, top: y - 14 * u, transform: `rotate(${tilt}deg)`, transformOrigin: "50% 100%" }}>
    <rect x="0" y="12" width="18" height="2" fill="#2E2A55" />
    <rect x="3" y="9" width="12" height="3" fill="#3B3570" /><rect x="5" y="6" width="8" height="3" fill="#3B3570" />
    <rect x="7" y="3" width="5" height="3" fill="#3B3570" /><rect x="10" y="1" width="3" height="2" fill="#3B3570" />
    <rect x="6" y="9" width="2" height="2" fill="#F5D76E" /><rect x="11" y="6" width="1" height="1" fill="#F5D76E" />
  </svg>
);

const U94Wand: React.FC<CustomProps> = ({ t, props: p, panel }) => {
  const st = stageOf(panel, 8, 13);
  const U = st.u, CX = st.scr ? 250 : 176, FEET = st.feet;
  const fly: number[] = p.fly, land = fly.map((f) => f + FLY);
  const en = popT(t, p.at, 300, 16);
  const kDark = ramp(t, land[0], 0.13), kBig = easeOut(ramp(t, land[1], 0.2)), kFour = easeOut(ramp(t, land[2] + 0.06, 0.2));
  const L0 = grid(12, 6, 100, 88, 20), L1 = grid(6, 3, 214, 160, 22), L2 = grid(4, 2, 300, 176, 24, 760 - 624 - 34);
  const KEEP = [0, 1, 3, 4], DROP = [2, 5];
  const tiles = APPS.slice(0, 12).map((app, i) => {
    let r: R = L0[i], o = 1, s = 1;
    if (i < 6) r = lerpR(L0[i], L1[i], kBig); else { r = { ...L0[i], y: L0[i].y + 460 * kBig }; o = 1 - kBig; }
    if (KEEP.includes(i)) r = lerpR(r, L2[KEEP.indexOf(i)], kFour);
    else if (DROP.includes(i)) { const k = ramp(t, land[2], 0.1); s = 1 - k; o = 1 - k; }
    return { app, r, o, s, label: clamp(kBig * 1.4 - 0.3) };
  });
  // ---- Clawd + wand ----
  const toBox = (q: P): [number, number] => [q[0], q[1]];
  const track: Seg[] = [
    { t0: p.poofAt, t1: p.tellAt, kind: "hold", to: [CX, FEET], mood: "smug" },
    { t0: p.tellAt, t1: p.doneAt, kind: "hold", to: [CX, FEET], mood: "excited" },
    { t0: p.doneAt, t1: p.doneAt + 2, kind: "hold", to: [CX, FEET], pose: "hooray", emote: "sparkles" },
  ];
  const cl = placeClawd(track, t, toBox);
  const zapping = fly.findIndex((f) => t >= f - 0.03 && t < f + 0.16);
  const waving = t >= p.tellAt && t < fly[0] - 0.03;
  const pose = { ...cl.pose, lx: 1, armR: "high", armRy: 0 };
  if (zapping >= 0) { pose.armR = "fwd"; pose.lean = -6; pose.mouth = "o"; }
  // wand: from his right claw, angled toward the TV; it wiggles while he casts
  const hand: [number, number] = [cl.x + 12 * U, cl.y - (zapping >= 0 ? 11 : 18) * U];
  const ang = zapping >= 0 ? -32 : waving ? -70 + 18 * Math.sin(t * 22) : -64;
  const WL = 16 * U;
  const tip: [number, number] = [hand[0] + WL * Math.cos(ang * Math.PI / 180), hand[1] + WL * Math.sin(ang * Math.PI / 180)];
  const target = st.M(540, 514);
  // spell words: positions beside him (split: over the screen's left; screen: the floor area right of him)
  const wordPos = (i: number): [number, number] => (st.scr ? [520, 1040 + i * 96] : [70, 310 + i * 76]);
  const cS = t < p.poofAt ? 0 : interpolate(popT(t, p.poofAt, 360, 13), [0, 1], [0.3, 1]);
  const FS = st.scr ? 60 : 46;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, opacity: Math.min(1, en * 2.5) }}>
      <TvScene st={st} screenBg={mixHex(LIGHT, DARK, kDark)} glow={zapping >= 0 ? 1 : 0}>
        {tiles.map((q, i) => (q.o > 0.01 ? <AppTile key={i} app={q.app} x={q.r.x} y={q.r.y} w={q.r.w} h={q.r.h} o={q.o} s={q.s} label={q.label} dark={kDark} /> : null))}
        {/* sparkle flash on each landing */}
        {land.map((l, i) => { const k = ramp(t, l, 0.25); if (k <= 0 || k >= 1) return null;
          return [0, 1, 2, 3, 4, 5, 6, 7].map((j) => { const a = j * Math.PI / 4, d = 40 + 200 * easeOut(k);
            return <div key={`${i}${j}`} style={{ position: "absolute", left: 380 + Math.cos(a) * d - 10, top: 214 + Math.sin(a) * d - 10, width: 20, height: 20, background: "#F5D76E", opacity: 1 - k, transform: "rotate(45deg)" }} />; }); })}
      </TvScene>
      {/* the spell words */}
      {WORDS.map((w, i) => {
        const at = p.wordAt[i]; if (t < at || t >= land[i]) return null;
        const [x0, y0] = wordPos(i);
        const k = t >= fly[i] ? easeOut((t - fly[i]) / FLY) : 0;
        const e = popT(t, at, 360, 12);
        const x = x0 + (target[0] - 100 - x0) * k, y = y0 + (target[1] - y0) * k;
        return (
          <div key={i} style={{ position: "absolute", left: x, top: y, height: FS * 1.4, padding: `0 ${FS * 0.45}px`, borderRadius: FS * 0.7, background: k > 0 ? "#F5D76E" : INK,
            display: "flex", alignItems: "center", ...BODY, fontWeight: 800, fontSize: FS, color: TEAL_D, whiteSpace: "nowrap", boxShadow: `0 0 ${18 + 10 * Math.sin(t * 20)}px rgba(245,215,110,0.85)`,
            transform: `scale(${interpolate(e, [0, 1], [0.3, 1]) * (1 - 0.5 * k)}) rotate(${-4 + 8 * k}deg)`, transformOrigin: "0% 50%" }}>{w}</div>
        );
      })}
      {/* the bolt from the wand tip to the screen */}
      {zapping >= 0 && t >= fly[zapping] && (
        <svg width="1080" height="1920" style={{ position: "absolute", left: 0, top: 0 }}>
          {(() => { const n = 7, pts: string[] = [];
            for (let j = 0; j <= n; j++) { const u = j / n, jx = j % n ? ((j * 53 + Math.round(t * 30) * 17) % 40) - 20 : 0;
              pts.push(`${tip[0] + (target[0] - tip[0]) * u + jx},${tip[1] + (target[1] - tip[1]) * u + jx * 0.6}`); }
            return <><polyline points={pts.join(" ")} fill="none" stroke="#F5D76E" strokeWidth={14} opacity={0.5} /><polyline points={pts.join(" ")} fill="none" stroke={INK} strokeWidth={5} /></>; })()}
        </svg>
      )}
      <Dust track={track} t={t} toBox={toBox} u={U} />
      {cl.visible && t >= p.poofAt && (
        <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: `scale(${cS})`, transformOrigin: `${CX}px ${FEET}px` }}>
          {(() => { const x0 = Math.min(hand[0], tip[0]) - U, y0 = Math.min(hand[1], tip[1]) - U, w = Math.abs(tip[0] - hand[0]) + 2 * U, h = Math.abs(tip[1] - hand[1]) + 2 * U;
            return <svg data-clawd="prop" width={w} height={h} style={{ position: "absolute", left: x0, top: y0, overflow: "visible" }}>
              <line x1={hand[0] - x0} y1={hand[1] - y0} x2={tip[0] - x0} y2={tip[1] - y0} stroke="#3E2414" strokeWidth={1.6 * U} strokeLinecap="square" /></svg>; })()}
          <div data-clawd="prop" style={{ position: "absolute", left: tip[0] - 2.5 * U, top: tip[1] - 2.5 * U, width: 5 * U, height: 5 * U, background: "#F5D76E", transform: "rotate(45deg)",
            boxShadow: zapping >= 0 || waving ? `0 0 ${3 * U}px #F5D76E` : "none" }} />
          <ClawdSprite x={cl.x} y={cl.y} gy={cl.gy} air={cl.air} u={U} pose={pose} id="u94_wand" />
          <Hat x={cl.x} y={cl.y - 15 * U * cl.pose.sy + cl.pose.dy * U + 0.5 * U} u={U} tilt={-6 + 3 * Math.sin(t * 6)} />
        </div>
      )}
    </div>
  );
};
export default U94Wand;
