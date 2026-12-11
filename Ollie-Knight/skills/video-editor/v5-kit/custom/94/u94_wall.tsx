// u94_wall (2026-12-11, clawd1211, reel 94 s9_models): "There are already 529 TV models listed from 145 brands, mostly Android
// and Google TV". TV WALL. The living room wall carries three empty shelves and two counters. Clawd hops on "There" and STOMPS
// the floor on "529": TVs rain onto the shelves (two a frame) while 529 TV MODELS climbs; on "TV" every screen powers on; on
// "models" the label lands and he fist pumps at it. On "from" he runs under the second counter, on "145" it climbs while the
// TV bezels tint into brand groups, BRANDS lands on "brands" (hooray). On the cut before "mostly" every screen blinks off and he
// hops back to the middle; on "Android" most screens light ember with the Android TV badge (real Android mark), on "Google" a
// few light white with the Google TV badge (real Google mark); three stay dark (that is the "mostly"). Hooray on "TV".
// Full screen (fix 2026-12-11, VARIANTS): when the face mode is "screen" the same beat lays out in the tall box: 5 shelves of 9,
// counters twice the size, Clawd at u 13 on the floor; the split layout returns after the cut (Android / Google).
// props: at, hopAt, stompAt (TVs start landing), powerAt, modelsAt, runAt, brandsCountAt, brandsAt, offAt, androidAt, googleAt, tvAt, u?
import React from "react";
import { interpolate } from "remotion";
import { CustomProps } from "../../src/Section";
import { popT, punch, HEAVY, INK, RUST, EMBER, TEAL_D } from "../../kit";
import { IconTile } from "../_shared/icon";
import { ClawdSprite, Dust, placeClawd, P, Seg } from "../_shared/clawd";
import { Room, FEET, FULLBOX, ramp, easeOut, clamp } from "./u94_room";

type Lay = { cols: number; rows: number; tw: number; th: number; sx: number; rowY: number[]; u: number; cx: number; rx: number; feet: number; per: number;
  box?: [number, number, number, number]; floorY?: number; cy: number; ch: number; cw: number; cxs: [number, number]; num: number; lab: number; stack: boolean };
const SPLIT: Lay = { cols: 10, rows: 3, tw: 84, th: 58, sx: 96, rowY: [372, 462, 552], u: 8, cx: 540, rx: 770, feet: FEET, per: 2,
  cy: 252, ch: 96, cw: 460, cxs: [300, 780], num: 72, lab: 38, stack: false };
const FULL: Lay = { cols: 9, rows: 5, tw: 88, th: 62, sx: 100, rowY: [478, 576, 674, 772, 870], u: 13, cx: 280, rx: 690, feet: 1300, per: 3,
  box: FULLBOX, floorY: 1180, cy: 240, ch: 206, cw: 470, cxs: [285, 795], num: 120, lab: 48, stack: true };
const BRAND = ["#16181D", "#3B4049", "#5E4536", "#24414F", "#4E4060", "#3E4E31", "#6A3328", "#285050", "#4A4A4A", "#33302C", "#523A4A"];
// screen type per TV: 0 dark, 1 Android TV, 2 Google TV (about 70 / 20 / 10 %)
const kindOf = (i: number, n: number) => (n === 30 ? ([4, 17, 26].includes(i) ? 0 : [2, 7, 12, 15, 21, 25, 28].includes(i) ? 2 : 1) : (i % 11 === 4 ? 0 : i % 4 === 2 ? 2 : 1));
const ANDROID = "reels/94/assets/u94_logo/android.png", GOOGLE = "reels/94/assets/u94_logo/google.png";

const Counter: React.FC<{ t: number; L: Lay; x: number; at: number; dur: number; to: number; label: string; labelAt: number }> = ({ t, L, x, at, dur, to, label, labelAt }) => {
  const v = Math.round(to * easeOut(ramp(t, at, dur)));
  const lE = popT(t, labelAt, 340, 13);
  const s = punch(t, at + dur, 1.12);
  return (
    <div style={{ position: "absolute", left: x - L.cw / 2, top: L.cy, width: L.cw, height: L.ch, borderRadius: 26, background: TEAL_D, display: "flex", flexDirection: L.stack ? "column" : "row",
      alignItems: "center", justifyContent: "center", gap: L.stack ? 8 : 14, boxShadow: "0 10px 24px rgba(0,0,0,0.35)" }}>
      <div style={{ ...HEAVY, fontSize: L.num, color: EMBER, lineHeight: 1, transform: `scale(${s})`, minWidth: L.stack ? 0 : 130, textAlign: L.stack ? "center" : "right", fontVariantNumeric: "tabular-nums" }}>{v}</div>
      <div style={{ ...HEAVY, fontSize: L.lab, color: INK, lineHeight: 1, opacity: t >= labelAt ? 1 : 0.22, transform: `scale(${t >= labelAt ? interpolate(lE, [0, 1], [1.6, 1]) : 1}) rotate(${t >= labelAt ? -3 * (1 - lE) : 0}deg)`, whiteSpace: "nowrap" }}>{label}</div>
    </div>
  );
};

const U94Wall: React.FC<CustomProps> = ({ t, props: p, panel }) => {
  const L = panel?.mode === "screen" ? FULL : SPLIT;
  const U = L.u, COLS = L.cols, ROWS = L.rows, TW = L.tw, TH = L.th, SX = L.sx, ROW_Y = L.rowY, N = COLS * ROWS, X0 = 540 - ((COLS - 1) * SX) / 2, FEET_ = L.feet;
  const en = popT(t, p.at, 300, 16);
  const CX = L.cx, RX = L.rx;
  const toBox = (q: P): [number, number] => [q[0], q[1]];
  const track: Seg[] = [
    { t0: p.at, t1: p.hopAt, kind: "hold", to: [CX, FEET_], mood: "happy", dir: 1 },
    { t0: p.hopAt, t1: p.stompAt, kind: "jump", from: [CX, FEET_], to: [CX, FEET_], h: 120, stomp: true },
    { t0: p.stompAt, t1: p.modelsAt, kind: "hold", to: [CX, FEET_], mood: "wide" },
    { t0: p.stompAt, t1: p.stompAt + 0.4, kind: "fx", emote: "exclaim" },
    { t0: p.powerAt, t1: p.modelsAt, kind: "fx", mood: "excited" },
    { t0: p.modelsAt, t1: p.runAt, kind: "hold", to: [CX, FEET_], pose: "fistpump", dir: -1 },
    { t0: p.runAt, t1: p.runAt + 0.25, kind: "run", from: [CX, FEET_], to: [RX, FEET_], dir: 1 },
    { t0: p.runAt + 0.25, t1: p.brandsCountAt, kind: "hold", to: [RX, FEET_], mood: "happy" },
    { t0: p.brandsCountAt, t1: p.brandsAt, kind: "hold", to: [RX, FEET_], pose: "fistpump", dir: 1 },
    { t0: p.brandsAt, t1: p.offAt - 0.02, kind: "hold", to: [RX, FEET_], pose: "hooray" },
    { t0: p.offAt - 0.02, t1: p.offAt + 0.2, kind: "jump", from: [RX, FEET_], to: [CX, FEET_], h: 90 },
    { t0: p.offAt + 0.2, t1: p.androidAt, kind: "hold", to: [CX, FEET_], mood: "worried", dir: -1 },
    { t0: p.androidAt, t1: p.googleAt, kind: "hold", to: [CX, FEET_], pose: "fistpump", dir: -1 },
    { t0: p.googleAt, t1: p.tvAt, kind: "hold", to: [CX, FEET_], pose: "fistpump", dir: 1 },
    { t0: p.tvAt, t1: p.tvAt + 2, kind: "hold", to: [CX, FEET_], pose: "hooray" },
  ];
  const cl = placeClawd(track, t, toBox);
  // floor shake on the stomp
  const shake = t >= p.stompAt && t < p.stompAt + 0.25 ? Math.sin((t - p.stompAt) * 90) * 6 * (1 - (t - p.stompAt) / 0.25) : 0;
  const bA = popT(t, p.androidAt, 340, 13), bG = popT(t, p.googleAt, 340, 13);
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, opacity: Math.min(1, en * 2.5) }}>
      <Room box={L.box} floorY={L.floorY} />
      <div style={{ position: "absolute", left: 0, top: 0 }}>
        {/* shelf boards */}
        {ROW_Y.map((y, r) => (
          <div key={r} style={{ position: "absolute", left: X0 - SX / 2 - 12, top: y + TH + 8, width: COLS * SX + 24, height: 10, background: "#5A341E", boxShadow: "0 6px 0 rgba(0,0,0,0.25)" }} />
        ))}
      </div>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: `translateY(${shake}px)` }}>
        {/* the TVs, raining onto the shelves two a frame from the stomp */}
        {Array.from({ length: N }, (_, i) => {
          const r = Math.floor(i / COLS), c = i % COLS;
          const order = r * COLS + (r % 2 ? COLS - 1 - c : c);
          const at = p.stompAt + Math.floor(order / L.per) / 30;
          if (t < at) return null;
          const k = ramp(t, at, 0.1), bounce = t >= at + 0.1 ? Math.max(0, Math.sin((t - at - 0.1) * 30)) * 6 * Math.max(0, 1 - (t - at - 0.1) / 0.2) : 0;
          const x = X0 + c * SX - TW / 2, y = ROW_Y[r] - 140 * (1 - easeOut(k)) - bounce;
          const pw = ramp(t, p.powerAt + c * 0.02, 0.05);
          const tint = ramp(t, p.brandsCountAt + c * 0.025, 0.08);
          const off = ramp(t, p.offAt, 0.04);
          const kind = kindOf(i, N);
          const lit = kind === 1 ? ramp(t, p.androidAt + ((i * 7) % 11) / 30 * 0.5, 0.05) : kind === 2 ? ramp(t, p.googleAt + ((i * 5) % 7) / 30 * 0.5, 0.05) : 0;
          const bez = tint > 0 ? BRAND[(Math.floor(c / 2) + r * 3) % BRAND.length] : "#16181D";
          let scr = "#0F1418";
          if (pw > 0 && off < 1) scr = pw >= 1 ? "#2D5966" : "#1E3A42";
          if (lit > 0) scr = kind === 1 ? EMBER : INK;
          const glow = lit > 0 && lit < 1 ? 1 - lit : 0;
          return (
            <div key={i} style={{ position: "absolute", left: x, top: y, width: TW, height: TH + 8 }}>
              <div style={{ position: "absolute", left: TW / 2 - 10, top: TH - 2, width: 20, height: 10, background: "#22252B" }} />
              <div style={{ position: "absolute", left: 0, top: 0, width: TW, height: TH, borderRadius: 5, background: bez, padding: 4, boxSizing: "border-box",
                boxShadow: glow > 0 ? `0 0 ${18 * glow}px ${kind === 1 ? EMBER : INK}` : "0 3px 6px rgba(0,0,0,0.35)" }}>
                <div style={{ width: "100%", height: "100%", borderRadius: 2, background: scr }}>
                  {pw > 0 && off < 1 && lit === 0 && <div style={{ width: "60%", height: 6, margin: "9px 0 0 6px", borderRadius: 3, background: "rgba(255,255,255,0.35)" }} />}
                </div>
              </div>
            </div>
          );
        })}
      </div>
      {/* the counters */}
      <Counter t={t} L={L} x={L.cxs[0]} at={p.stompAt} dur={0.56} to={529} label="TV MODELS" labelAt={p.modelsAt} />
      <Counter t={t} L={L} x={L.cxs[1]} at={p.brandsCountAt} dur={0.32} to={145} label="BRANDS" labelAt={p.brandsAt} />
      {/* the badges on the floor */}
      {t >= p.androidAt && (
        <div style={{ position: "absolute", left: 58, top: 652, width: 340, height: 120, borderRadius: 26, background: EMBER, display: "flex", alignItems: "center", gap: 16, padding: "0 18px", boxSizing: "border-box",
          transform: `scale(${interpolate(bA, [0, 1], [0.3, 1])})`, transformOrigin: "50% 100%", boxShadow: "0 10px 24px rgba(0,0,0,0.4)" }}>
          <IconTile logo={ANDROID} size={80} radius={18} bg={INK} set="u94_os" />
          <div style={{ ...HEAVY, fontSize: 38, color: TEAL_D, lineHeight: 1.0, letterSpacing: 0 }}>ANDROID<br />TV</div>
        </div>
      )}
      {t >= p.googleAt && (
        <div style={{ position: "absolute", left: 682, top: 652, width: 340, height: 120, borderRadius: 26, background: INK, display: "flex", alignItems: "center", gap: 16, padding: "0 18px", boxSizing: "border-box",
          transform: `scale(${interpolate(bG, [0, 1], [0.3, 1])})`, transformOrigin: "50% 100%", boxShadow: "0 10px 24px rgba(0,0,0,0.4)" }}>
          <IconTile logo={GOOGLE} size={80} radius={18} bg={INK} border={`2px #D5DCDB`} set="u94_os" />
          <div style={{ ...HEAVY, fontSize: 38, color: TEAL_D, lineHeight: 1.0, letterSpacing: 0 }}>GOOGLE<br />TV</div>
        </div>
      )}
      <Dust track={track} t={t} toBox={toBox} u={U} />
      {cl.visible && <ClawdSprite x={cl.x} y={cl.y} gy={cl.gy} air={cl.air} u={U} pose={cl.pose} id="u94_wall" />}
    </div>
  );
};
export default U94Wall;
