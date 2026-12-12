// u94_v2_parade (2026-12-11, clawd1211 v2/v5, reel 94 s9_models; SCREEN mode): "There are already 529 TV models listed from 145
// brands". PARADE OF 529 TVs. Clawd is the drum major (tall pixel shako, baton). He hops on "There" and stomps on "529": four
// lanes of little walking TVs march in from the right and keep marching while 529 TV MODELS counts; screens switch on on "TV",
// the label lands on "models". On "145" every TV raises a brand flag (colour groups) while 145 BRANDS counts, the label lands on
// "brands" and he hoorays. He marches in place, baton pumping, the whole time. (After the 42.0 s cut the spec hands over to
// u94_wall in split for "mostly Android and Google TV".)
// props: at, hopAt, stompAt, powerAt, modelsAt, brandsCountAt, brandsAt
import React from "react";
import { interpolate } from "remotion";
import { CustomProps } from "../../src/Section";
import { popT, punch, HEAVY, INK, RUST, EMBER, TEAL_D } from "../../kit";
import { ClawdSprite, Dust, placeClawd, P, Seg } from "../_shared/clawd";
import { Room, FULLBOX, ramp, easeOut } from "./u94_room";

const LANES = [610, 770, 930, 1090];                   // feet line per lane (TV bottom + legs)
const TW = 130, TH = 92, GAP = 200;
const BRAND = ["#3A5BA0", "#2F7D6D", "#C9902A", "#8A3B5C", "#5B4B8A", "#B23A3A", "#4E7A2E"];

const Counter: React.FC<{ t: number; x: number; at: number; dur: number; to: number; label: string; labelAt: number }> = ({ t, x, at, dur, to, label, labelAt }) => {
  const v = Math.round(to * easeOut(ramp(t, at, dur)));
  const lE = popT(t, labelAt, 340, 13);
  return (
    <div style={{ position: "absolute", left: x - 235, top: 240, width: 470, height: 206, borderRadius: 26, background: TEAL_D, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 8, boxShadow: "0 10px 24px rgba(0,0,0,0.35)" }}>
      <div style={{ ...HEAVY, fontSize: 120, color: EMBER, lineHeight: 1, transform: `scale(${punch(t, at + dur, 1.12)})`, fontVariantNumeric: "tabular-nums" }}>{v}</div>
      <div style={{ ...HEAVY, fontSize: 48, color: INK, lineHeight: 1, opacity: t >= labelAt ? 1 : 0.22, transform: `scale(${t >= labelAt ? interpolate(lE, [0, 1], [1.6, 1]) : 1})`, whiteSpace: "nowrap" }}>{label}</div>
    </div>
  );
};

const U94Parade: React.FC<CustomProps> = ({ t, props: p }) => {
  const U = 13, CX = 250, FEET = 1300;
  const en = popT(t, p.at, 300, 16);
  const march = Math.max(0, t - p.stompAt);
  const travel = 320 * march + 700 * Math.min(1, march / 0.5);   // a fast surge in, then a steady march
  const toBox = (q: P): [number, number] => [q[0], q[1]];
  const track: Seg[] = [
    { t0: p.at, t1: p.hopAt, kind: "hold", to: [CX, FEET], mood: "smug", dir: 1 },
    { t0: p.hopAt, t1: p.stompAt, kind: "jump", from: [CX, FEET], to: [CX, FEET], h: 110, stomp: true },
    { t0: p.stompAt, t1: p.brandsCountAt, kind: "run", from: [CX, FEET], to: [CX, FEET], dir: 1, mood: "excited" },
    { t0: p.brandsCountAt, t1: p.brandsAt, kind: "hold", to: [CX, FEET], pose: "fistpump", dir: 1 },
    { t0: p.brandsAt, t1: p.brandsAt + 3, kind: "hold", to: [CX, FEET], pose: "hooray" },
    { t0: p.stompAt, t1: p.stompAt + 0.35, kind: "fx", emote: "exclaim" },
  ];
  const cl = placeClawd(track, t, toBox);
  const pose = { ...cl.pose };
  const beat = Math.floor((t - p.stompAt) * 4) % 2;
  if (t >= p.stompAt && t < p.brandsCountAt) { pose.armR = beat ? "high" : "up"; pose.armL = "side"; }
  const hand: [number, number] = [cl.x + 12 * U, cl.y - (pose.armR === "high" ? 21 : 17) * U];
  const bAng = -80 + (t >= p.stompAt ? 25 * Math.sin((t - p.stompAt) * 12) : 0);
  const BL = 17 * U;
  const bt: [number, number] = [hand[0] + BL * Math.cos(bAng * Math.PI / 180), hand[1] + BL * Math.sin(bAng * Math.PI / 180)];
  const headTop = cl.y - 15 * U * cl.pose.sy + cl.pose.dy * U;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, opacity: Math.min(1, en * 2.5) }}>
      <Room box={FULLBOX} floorY={1180} />
      {/* the parade lanes, clipped to the room */}
      <div style={{ position: "absolute", left: FULLBOX[0], top: FULLBOX[1], width: FULLBOX[2], height: FULLBOX[3], overflow: "hidden", borderRadius: 24 }}>
        {LANES.map((ly, li) => {
          const off = (li % 2) * GAP / 2;
          return Array.from({ length: 9 }, (_, k) => {
            const x = 1080 + k * GAP + off - travel - FULLBOX[0];
            if (x > FULLBOX[2] + 20 || x < -TW - 20) return null;
            const idx = li * 9 + k, step = Math.floor((t * 8 + k + li)) % 2;
            const pw = ramp(t, p.powerAt + ((idx * 7) % 10) * 0.02, 0.05);
            const flag = popT(t, p.brandsCountAt + ((idx * 3) % 10) * 0.02, 360, 12);
            const c = BRAND[Math.floor((k + li * 2) / 2) % BRAND.length];
            const y = ly - FULLBOX[1] - TH - 26 - (step ? 4 : 0);
            return (
              <div key={`${li}_${k}`} style={{ position: "absolute", left: x, top: y, width: TW, height: TH + 26 }}>
                {t >= p.brandsCountAt && (
                  <div style={{ position: "absolute", left: TW - 30, top: -64 * flag, width: 6, height: 64 * flag, background: "#2B2B2B" }}>
                    <div style={{ position: "absolute", left: 6, top: 0, width: 44, height: 28, background: c, opacity: flag > 0.2 ? 1 : 0 }} />
                  </div>
                )}
                <div style={{ position: "absolute", left: 0, top: 0, width: TW, height: TH, borderRadius: 8, background: t >= p.brandsCountAt ? c : "#16181D", padding: 6, boxSizing: "border-box", boxShadow: "0 6px 12px rgba(0,0,0,0.35)" }}>
                  <div style={{ width: "100%", height: "100%", borderRadius: 3, background: pw > 0 ? "#2D5966" : "#0F1418" }}>
                    {pw > 0 && <div style={{ width: "55%", height: 8, margin: "12px 0 0 10px", borderRadius: 4, background: "rgba(255,255,255,0.4)" }} />}
                  </div>
                </div>
                <div style={{ position: "absolute", left: 34, top: TH, width: 12, height: step ? 26 : 18, background: "#22252B" }} />
                <div style={{ position: "absolute", left: TW - 46, top: TH, width: 12, height: step ? 18 : 26, background: "#22252B" }} />
              </div>
            );
          });
        })}
      </div>
      <Counter t={t} x={285} at={p.stompAt} dur={0.56} to={529} label="TV MODELS" labelAt={p.modelsAt} />
      <Counter t={t} x={795} at={p.brandsCountAt} dur={0.32} to={145} label="BRANDS" labelAt={p.brandsAt} />
      <Dust track={track} t={t} toBox={toBox} u={U} />
      {cl.visible && (
        <>
          {(() => { const x0 = Math.min(hand[0], bt[0]) - U, y0 = Math.min(hand[1], bt[1]) - U;
            return <svg data-clawd="prop" width={Math.abs(bt[0] - hand[0]) + 2 * U} height={Math.abs(bt[1] - hand[1]) + 2 * U} style={{ position: "absolute", left: x0, top: y0, overflow: "visible" }}>
              <line x1={hand[0] - x0} y1={hand[1] - y0} x2={bt[0] - x0} y2={bt[1] - y0} stroke={INK} strokeWidth={1.2 * U} /></svg>; })()}
          <div data-clawd="prop" style={{ position: "absolute", left: bt[0] - 2 * U, top: bt[1] - 2 * U, width: 4 * U, height: 4 * U, background: RUST, borderRadius: 2 }} />
          <ClawdSprite x={cl.x} y={cl.y} gy={cl.gy} air={cl.air} u={U} pose={pose} id="u94_parade" />
          {/* the shako: tall drum-major hat with a plume */}
          <svg data-clawd="prop" width={12 * U} height={14 * U} viewBox="0 0 12 14" shapeRendering="crispEdges" style={{ position: "absolute", left: cl.x - 6 * U, top: headTop - 13.5 * U }}>
            <rect x="1" y="4" width="10" height="9" fill={RUST} /><rect x="0" y="12" width="12" height="2" fill="#16181D" /><rect x="1" y="7" width="10" height="1" fill="#F5D76E" />
            <rect x="5" y="0" width="2" height="4" fill={INK} /><rect x="4" y="1" width="4" height="2" fill={INK} />
          </svg>
        </>
      )}
    </div>
  );
};
export default U94Parade;
