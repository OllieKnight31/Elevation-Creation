// a92_v5_bowl (2026-12-11, clawd9294, reel 92 s5_survive v5): "Then fresh agents try to knock each finding down. Whatever
// survives is a real problem worth fixing."  BOWLING (fresh word-play on "knock down").
// The five findings stand as bowling pins at the end of a lane (the detectives set them up in s5_audit v5). On "fresh agents"
// two bowler Clawds poof in at the line; on "try" they swing their balls. Each knock ("knock", "each finding", "down") a ball
// rolls down the lane and knocks a pin flying. One pin is hit twice, wobbles and stays up; on "survives" the bowlers stare at
// it; on "real" it gets a gold REAL tag (the bowlers facepalm, then fist pump); on "worth" the real top finding card
// (audit_rows.json) appears, on "fixing" its FIX line. Lays out from panel.box (split card or the tall screen area).
// props: at, freshAt, bounceAt, knocks [[t, pin, who]], surviveAt, realAt, worthAt, fixAt, surv
import React from "react";
import { CustomProps } from "../../src/Section";
import { INK, RUST, popT } from "../../kit";
import { ClawdSprite, Dust, placeClawd, P, Seg } from "../_shared/clawd";
import { Backdrop, CardClip, FindingCard, GoldTag, Pin, Poof, clamp, easeOut, lay } from "./a92_kit";

const LANE = "#C99A5E", LANE_D = "#A27A44";

const Bowl: React.FC<CustomProps> = ({ t, props: p, panel }) => {
  // fixpass1211: nothing cut off and the screen layout fills the tall safe area. Split: U 10 and the bowlers stand fully
  // inside the card. Screen: floor at 1300 (action area ends at 1340), a deep lane with the pin triangle climbing in three
  // rows, the second bowler a row further back, U 15; everything standing below y 1160 stays left of the button column.
  const L = lay(panel), { S, box } = L, G = L.scr ? 1300 : L.G, U = L.scr ? 15 : 10;
  const DEPTH = L.scr ? 170 : 30;   // px a row sits further up the lane
  const freshAt: number = p.freshAt, bounceAt: number = p.bounceAt, surviveAt: number = p.surviveAt, realAt: number = p.realAt;
  const worthAt: number = p.worthAt, fixAt: number = p.fixAt, surv: number = p.surv ?? 1;
  const knocks: [number, number, number][] = p.knocks;
  const ph = L.scr ? 340 : 130;
  // pins: a staggered triangle near the right end (front row lower)
  const PX = L.scr ? [610, 735, 830, 690, 860] : [0.66, 0.74, 0.82, 0.7, 0.78].map((f) => L.X(f)), PY = [G, G - DEPTH, G, G - 2 * DEPTH, G - 2 * DEPTH];
  const order = [3, 4, 1, 0, 2];   // back row drawn first
  const BXs = L.scr ? [262, 340] : [L.X(0.165), L.X(0.31)], GY = [G, L.scr ? G - 230 : G];
  const roll = 0.34;
  const mk = (x: number, k: number): Seg[] => {
    const G = GY[k];
    const mine = knocks.filter((q) => q[2] === k);
    const out: Seg[] = [{ t0: freshAt, t1: bounceAt, kind: "hold", to: [x, G], mood: "excited", dir: 1 }];
    let tc = bounceAt;
    mine.forEach(([K]) => {
      const r0 = K - roll - 0.14;
      if (r0 > tc) out.push({ t0: tc, t1: r0, kind: "hold", to: [x, G], mood: "angry", dir: 1 });
      out.push({ t0: Math.max(tc, r0), t1: K - roll, kind: "hold", pose: "heave", to: [x + 10, G], mood: "strain", dir: 1 });
      tc = K - roll;
    });
    out.push({ t0: tc, t1: surviveAt, kind: "hold", to: [x, G], mood: "excited", dir: 1 });
    out.push({ t0: surviveAt, t1: realAt, kind: "hold", pose: k ? "facepalm" : "shrug", to: [x, G], dir: 1, mood: "wide" });
    out.push({ t0: realAt, t1: 99, kind: "hold", pose: "fistpump", to: [x, G], dir: 1 });
    return out;
  };
  const trs = BXs.map((x, k) => mk(x, k));
  const tb = (q: P): [number, number] => [q[0], q[1]];
  const pls = trs.map((tr) => placeClawd(tr, t, tb));
  pls.forEach((pl) => { if (t >= surviveAt - 0.02) { pl.pose.lx = 1; } });
  const sc = (d: number) => (t < freshAt + d ? 0 : clamp(0.3 + 0.7 * (t - freshAt - d) / (4 / 30)));
  // balls: held before the roll, then rolling to the pin
  const br = (L.scr ? 44 : 22);
  const balls = knocks.map(([K, pin, who], j) => {
    const r0 = K - roll; if (t < r0 - 0.4 || t > K + 0.25) return null;
    const x0 = BXs[who] + 11 * U, x1 = PX[pin] - ph * 0.18;
    const g0 = GY[who], g1 = PY[pin];
    let x = x0, y = g0 - br - 6 * U * clamp((r0 - t) / 0.4 + 0.2);
    if (t >= r0) { const c = clamp((t - r0) / roll); x = x0 + (x1 - x0) * c; y = g0 + (g1 - g0) * c - br; }
    if (t >= K) { const d = t - K; x = x1 + 300 * d; y = g1 - br - 300 * d + 1200 * d * d; }
    return <svg key={j} width={br * 2} height={br * 2} style={{ position: "absolute", left: x - br, top: y - br, transform: `rotate(${(x - x0) * 2}deg)` }}>
      <circle cx={br} cy={br} r={br - 3} fill="#2B3A40" stroke={INK} strokeWidth={5} /><rect x={br * 0.55} y={br * 0.45} width={br * 0.22} height={br * 0.22} fill="#101A1E" /><rect x={br * 0.95} y={br * 0.5} width={br * 0.22} height={br * 0.22} fill="#101A1E" />
      <rect x={br * 0.2} y={br * 1.2} width={br * 1.6} height={br * 0.2} fill={RUST} /></svg>;
  });
  const pins = order.map((i) => {
    const hits = knocks.filter((q) => q[1] === i).map((q) => q[0]).sort((a, b) => a - b);
    const appear = clamp((t - freshAt + 0.3 - i * 0.03) / 0.15);
    if (i !== surv && hits.length && t >= hits[0]) {
      const d = t - hits[0]; if (d > 0.6) return null;
      // fixpass1211: a knocked pin spins up and away but its whole box stays inside the panel (it used to fly out of the right
      // edge and through the floor): it shrinks as it goes and its base is held so the rotated box clears every edge
      const h = ph * (1 - 0.75 * clamp(d / 0.6)), rot = 600 * d, a = rot * Math.PI / 180, hw = h * 4 / 14;
      const cs = [[-hw, 0], [hw, 0], [-hw, -h], [hw, -h]].map(([cx, cy]) => [cx * Math.cos(a) - cy * Math.sin(a), cx * Math.sin(a) + cy * Math.cos(a)]);
      const x0 = Math.min(...cs.map((q) => q[0])), x1 = Math.max(...cs.map((q) => q[0])), y0 = Math.min(...cs.map((q) => q[1])), y1 = Math.max(...cs.map((q) => q[1]));
      const fy = Math.max(box[1] + 8 - y0, Math.min((L.scr ? 1334 : 822) - y1, PY[i] - 700 * S * d + 1500 * S * d * d));
      const right = L.scr ? (fy + y1 > 1154 ? 939 : 1037) : 1024;
      const fx = Math.max(box[0] + 8 - x0, Math.min(right - x1, PX[i] + 420 * d));
      return <Pin key={i} x={fx} y={fy} h={h} rot={rot} op={1 - clamp((d - 0.45) / 0.15)} />;
    }
    let rot = 0;
    hits.forEach((K, j) => { const d = t - K; if (d >= 0) rot = (j ? 26 : 18) * Math.exp(-4 * d) * Math.sin(d * 22); });
    return <Pin key={i} x={PX[i]} y={PY[i]} h={ph} rot={rot} op={appear} />;
  });
  const cardE = popT(t, worthAt, 300, 15), fixE = popT(t, fixAt, 320, 15);
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <CardClip box={box}>
        <Backdrop g={G} box={box} />
        {/* the lane: wooden boards on the floor with arrows */}
        <div style={{ position: "absolute", left: box[0], top: G - (L.scr ? 2 * DEPTH + 60 : 70), width: box[2], height: L.scr ? 2 * DEPTH + 64 : 74, background: LANE, borderTop: `5px solid ${INK}`, borderBottom: `5px solid ${INK}`, boxSizing: "border-box",
          backgroundImage: `repeating-linear-gradient(90deg, transparent 0 58px, ${LANE_D} 58px 62px)` }} />
        {(L.scr ? [0, 1, 2] : [0]).map((row) => [0.4, 0.48, 0.56].map((f, k) => <div key={row + "_" + k} style={{ position: "absolute", left: L.X(L.scr ? f + 0.09 : f), top: L.scr ? G - 40 - row * DEPTH - 10 * S : G - 44 * S, width: 0, height: 0, borderTop: `${10 * S}px solid transparent`, borderBottom: `${10 * S}px solid transparent`, borderLeft: `${22 * S}px solid ${RUST}` }} />))}
        <div style={{ position: "absolute", left: L.X(L.scr ? 0.47 : 0.36), top: G - (L.scr ? 2 * DEPTH + 60 : 70), width: 6, height: L.scr ? 2 * DEPTH + 64 : 74, background: "#C0281B" }} />
        {pins}
      </CardClip>
      {(L.scr ? [1, 0] : [0, 1]).map((k) => { const pl = pls[k]; return sc(k * 2 / 30) > 0.01 && <React.Fragment key={k}>
        <Dust track={trs[k]} t={t} toBox={tb} u={U} />
        <div style={{ position: "absolute", inset: 0, transform: `scale(${sc(k * 2 / 30)})`, transformOrigin: `${BXs[k]}px ${GY[k]}px` }}><ClawdSprite x={pl.x} y={pl.y} gy={pl.gy} air={pl.air} u={U} pose={pl.pose} id={"bowl" + k} /></div>
      </React.Fragment>; })}
      {BXs.map((x, k) => <Poof key={k} t={t} at={freshAt + k * 2 / 30} x={x} y={GY[k] - 70 * S} s={S} />)}
      <CardClip box={box}>{balls}</CardClip>
      <GoldTag x={PX[surv]} y={PY[surv] - ph * 1.3} t={t} at={realAt} text="REAL" size={56 * S} />
      <FindingCard x={L.X(0.5) - 420} y={L.scr ? box[1] + 330 : box[1] + 16} w={840} s={L.scr ? 1.1 : 1} e={cardE} fixE={fixE} />
    </div>
  );
};
export default Bowl;
