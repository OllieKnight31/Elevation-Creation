// u94_v3_map (2026-12-11, clawd1211 v3/v5, reel 94 s9_models): "There are already 529 TV models listed from 145 brands, mostly
// Android and Google TV". WORLD MAP OF BRAND PINS. A pixel world map hangs on the living room wall under two counters. Clawd
// stomps on "529" and the map fills with tiny TV dots while 529 TV MODELS counts; they light on "TV", the label lands on "models".
// He grabs a box of pins on "from" and throws them on "145": brand pins fly onto the map while 145 BRANDS counts; BRANDS lands on
// "brands". On the cut the pins go grey; on "Android" most turn ember with the Android TV badge (real mark), on "Google" a few
// turn white with the Google TV badge (real mark), the rest stay grey ("mostly"). Lays out from panel.box (split or screen).
// props: at, hopAt, stompAt, powerAt, modelsAt, grabAt, pinsAt, brandsAt, offAt, androidAt, googleAt, tvAt
import React from "react";
import { interpolate } from "remotion";
import { CustomProps } from "../../src/Section";
import { popT, punch, HEAVY, INK, EMBER, TEAL_D, RUST } from "../../kit";
import { IconTile } from "../_shared/icon";
import { ClawdSprite, Dust, placeClawd, P, Seg } from "../_shared/clawd";
import { Room, FULLBOX, FEET as FEET_S, ramp, easeOut } from "./u94_room";

// a coarse world map, 32 x 14 cells ('#' land)
const MAP = [
  "................................",
  "...######.......##..#######.....",
  ".#########.....#############....",
  "..########....###############...",
  "...######.....##############....",
  "....####.......#####..#####.....",
  ".....###......######...###......",
  "......##.......#####....##......",
  "......####......####.....#......",
  ".......####.....###.......##....",
  "........###......##......####...",
  "........##.......#.......####...",
  ".........#...............###....",
  "................................",
];
const LAND: [number, number][] = [];
MAP.forEach((row, y) => row.split("").forEach((c, x) => { if (c === "#") LAND.push([x, y]); }));
const pick = (n: number, seed: number) => Array.from({ length: n }, (_, i) => LAND[(i * 37 + seed * 11 + Math.floor(i * i * 0.7)) % LAND.length]);
const DOTS = pick(64, 1), PINS = pick(30, 5);
const KIND = PINS.map((_, i) => (i % 9 === 4 ? 0 : i % 4 === 1 ? 2 : 1));
const ANDROID = "reels/94/assets/u94_logo/android.png", GOOGLE = "reels/94/assets/u94_logo/google.png";

type Lay = { u: number; cx: number; feet: number; map: [number, number, number, number]; cy: number; ch: number; cw: number; cxs: [number, number]; num: number; lab: number; stack: boolean;
  badges: [number, number, number, number][]; bs: number; box?: [number, number, number, number]; floorY?: number };
const SPLIT: Lay = { u: 8, cx: 170, feet: FEET_S, map: [300, 360, 712, 360], cy: 252, ch: 96, cw: 460, cxs: [300, 780], num: 72, lab: 38, stack: false,
  badges: [[312, 616, 330, 100], [668, 616, 330, 100]], bs: 1 };
const FULL: Lay = { u: 13, cx: 260, feet: 1300, map: [60, 476, 960, 520], cy: 240, ch: 206, cw: 470, cxs: [285, 795], num: 120, lab: 48, stack: true,
  badges: [[450, 1030, 470, 116], [450, 1160, 470, 116]], bs: 1.3, box: FULLBOX, floorY: 1180 };

const U94Map: React.FC<CustomProps> = ({ t, props: p, panel }) => {
  const L = panel?.mode === "screen" ? FULL : SPLIT;
  const U = L.u, CX = L.cx, FEET = L.feet;
  const [MX, MY, MW, MH] = L.map, cw = MW / 32, ch = MH / 14;
  const cell = (c: [number, number]): [number, number] => [MX + (c[0] + 0.5) * cw, MY + (c[1] + 0.5) * ch];
  const en = popT(t, p.at, 300, 16);
  const shake = t >= p.stompAt && t < p.stompAt + 0.25 ? Math.sin((t - p.stompAt) * 90) * 6 * (1 - (t - p.stompAt) / 0.25) : 0;
  const toBox = (q: P): [number, number] => [q[0], q[1]];
  const track: Seg[] = [
    { t0: p.at, t1: p.hopAt, kind: "hold", to: [CX, FEET], mood: "happy", dir: 1 },
    { t0: p.hopAt, t1: p.stompAt, kind: "jump", from: [CX, FEET], to: [CX, FEET], h: 110, stomp: true },
    { t0: p.stompAt, t1: p.modelsAt, kind: "hold", to: [CX, FEET], mood: "wide", dir: 1 },
    { t0: p.stompAt, t1: p.stompAt + 0.35, kind: "fx", emote: "exclaim" },
    { t0: p.modelsAt, t1: p.grabAt, kind: "hold", to: [CX, FEET], pose: "fistpump", dir: 1 },
    { t0: p.grabAt, t1: p.brandsAt, kind: "hold", to: [CX, FEET], pose: "carry", mood: "excited" },
    { t0: p.brandsAt, t1: p.offAt, kind: "hold", to: [CX, FEET], pose: "hooray" },
    { t0: p.offAt, t1: p.androidAt, kind: "hold", to: [CX, FEET], mood: "worried", dir: 1 },
    { t0: p.androidAt, t1: p.googleAt, kind: "hold", to: [CX, FEET], pose: "fistpump", dir: 1 },
    { t0: p.googleAt, t1: p.tvAt, kind: "hold", to: [CX, FEET], pose: "fistpump", dir: -1 },
    { t0: p.tvAt, t1: p.tvAt + 2, kind: "hold", to: [CX, FEET], pose: "hooray" },
  ];
  const cl = placeClawd(track, t, toBox);
  const pose = { ...cl.pose, item: 0 };
  const throwing = t >= p.pinsAt && t < p.pinsAt + 0.35;
  if (throwing) { pose.armL = "fwd"; pose.armR = Math.floor(t * 15) % 2 ? "fwd" : "up"; }
  const boxAt: [number, number] = [cl.x, cl.y - 24 * U];
  const off = ramp(t, p.offAt, 0.04);
  const Counter = (x: number, at: number, dur: number, to: number, label: string, labelAt: number) => {
    const v = Math.round(to * easeOut(ramp(t, at, dur))), lE = popT(t, labelAt, 340, 13);
    return (
      <div style={{ position: "absolute", left: x - L.cw / 2, top: L.cy, width: L.cw, height: L.ch, borderRadius: 26, background: TEAL_D, display: "flex", flexDirection: L.stack ? "column" : "row",
        alignItems: "center", justifyContent: "center", gap: L.stack ? 8 : 14, boxShadow: "0 10px 24px rgba(0,0,0,0.35)" }}>
        <div style={{ ...HEAVY, fontSize: L.num, color: EMBER, lineHeight: 1, transform: `scale(${punch(t, at + dur, 1.12)})`, fontVariantNumeric: "tabular-nums" }}>{v}</div>
        <div style={{ ...HEAVY, fontSize: L.lab, color: INK, lineHeight: 1, opacity: t >= labelAt ? 1 : 0.22, transform: `scale(${t >= labelAt ? interpolate(lE, [0, 1], [1.6, 1]) : 1})`, whiteSpace: "nowrap" }}>{label}</div>
      </div>
    );
  };
  const Badge = (i: number, at: number, logo: string, text: string, bg: string) => {
    if (t < at) return null;
    const [x, y, w, h] = L.badges[i], e = popT(t, at, 340, 13), S = L.bs;
    return (
      <div style={{ position: "absolute", left: x, top: y, width: w, height: h, borderRadius: 24 * S, background: bg, display: "flex", alignItems: "center", gap: 16 * S, padding: `0 ${16 * S}px`, boxSizing: "border-box",
        transform: `scale(${interpolate(e, [0, 1], [0.3, 1])})`, boxShadow: "0 10px 24px rgba(0,0,0,0.4)" }}>
        <IconTile logo={logo} size={Math.round(72 * S)} radius={16 * S} bg={INK} border="2px #D5DCDB" set={`u94_map${L.stack ? "f" : "s"}`} />
        <div style={{ ...HEAVY, fontSize: Math.round(38 * S), color: TEAL_D, lineHeight: 1, letterSpacing: 0, whiteSpace: "nowrap" }}>{L.stack ? text : <>{text.split(" ")[0]}<br />{text.split(" ")[1]}</>}</div>
      </div>
    );
  };
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, opacity: Math.min(1, en * 2.5) }}>
      <Room box={L.box} floorY={L.floorY} />
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: `translateY(${shake}px)` }}>
        {/* the map board */}
        <div style={{ position: "absolute", left: MX - 14, top: MY - 14, width: MW + 28, height: MH + 28, borderRadius: 16, background: "#5A341E", boxShadow: "0 12px 26px rgba(0,0,0,0.45)" }} />
        <div style={{ position: "absolute", left: MX, top: MY, width: MW, height: MH, background: "#1F6F80" }}>
          {LAND.map(([x, y], i) => <div key={i} style={{ position: "absolute", left: x * cw, top: y * ch, width: cw + 0.5, height: ch + 0.5, background: "#D9CFB8" }} />)}
        </div>
        {/* TV dots */}
        {DOTS.map((c, i) => {
          const at = p.stompAt + Math.floor(i / 3) / 30; if (t < at) return null;
          const [x, y] = cell(c), s = popT(t, at, 380, 12), lit = t >= p.powerAt + (i % 10) * 0.02 && off < 1, d = cw * 0.62;
          return <div key={i} style={{ position: "absolute", left: x - d / 2 + ((i * 7) % 5 - 2) * 2, top: y - d * 0.4, width: d, height: d * 0.7, borderRadius: 2, background: lit ? "#7FD3E0" : "#16181D",
            border: "2px solid #16181D", boxSizing: "border-box", transform: `scale(${s})`, opacity: t >= p.pinsAt ? 0.55 : 1 }} />;
        })}
        {/* brand pins */}
        {PINS.map((c, i) => {
          const at = p.pinsAt + Math.floor(i / 3) / 30; if (t < at) return null;
          const [x, y] = cell(c), k = easeOut(ramp(t, at, 0.12));
          const sx = boxAt[0] + (x - boxAt[0]) * k, sy = boxAt[1] + (y - boxAt[1]) * k - 120 * Math.sin(Math.PI * k);
          const kind = KIND[i];
          const lit = kind === 1 ? t >= p.androidAt + (i % 8) * 0.02 : kind === 2 ? t >= p.googleAt + (i % 5) * 0.02 : false;
          const col = t >= p.offAt ? (lit ? (kind === 1 ? EMBER : INK) : "#6E7A7D") : RUST;
          const R = cw * 0.42;
          return (
            <div key={i} style={{ position: "absolute", left: sx - R, top: sy - 2.6 * R, width: 2 * R, height: 2.6 * R }}>
              <div style={{ position: "absolute", left: R - 2, top: 1.6 * R, width: 4, height: R, background: "#2B2B2B" }} />
              <div style={{ position: "absolute", left: 0, top: 0, width: 2 * R, height: 2 * R, borderRadius: R, background: col, border: "3px solid #16181D", boxSizing: "border-box",
                boxShadow: lit && t < (kind === 1 ? p.androidAt : p.googleAt) + 0.3 ? `0 0 14px ${col}` : "none" }} />
            </div>
          );
        })}
      </div>
      {Counter(L.cxs[0], p.stompAt, 0.56, 529, "TV MODELS", p.modelsAt)}
      {Counter(L.cxs[1], p.pinsAt, 0.32, 145, "BRANDS", p.brandsAt)}
      {Badge(0, p.androidAt, ANDROID, "ANDROID TV", EMBER)}
      {Badge(1, p.googleAt, GOOGLE, "GOOGLE TV", INK)}
      <Dust track={track} t={t} toBox={toBox} u={U} />
      {/* the pin box over his head */}
      {t >= p.grabAt && t < p.pinsAt + 0.35 && (
        <div data-clawd="prop" style={{ position: "absolute", left: boxAt[0] - 7 * U, top: boxAt[1] - 3 * U, width: 14 * U, height: 6 * U, background: RUST, borderRadius: 4, border: "3px solid #16181D", boxSizing: "border-box" }} />
      )}
      {cl.visible && <ClawdSprite x={cl.x} y={cl.y} gy={cl.gy} air={cl.air} u={U} pose={pose} id="u94_map" />}
    </div>
  );
};
export default U94Map;
