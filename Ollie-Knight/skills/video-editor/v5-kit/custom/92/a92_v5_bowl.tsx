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
  const L = lay(panel), { G, S, box } = L, U = L.scr ? 16 : 11;
  const freshAt: number = p.freshAt, bounceAt: number = p.bounceAt, surviveAt: number = p.surviveAt, realAt: number = p.realAt;
  const worthAt: number = p.worthAt, fixAt: number = p.fixAt, surv: number = p.surv ?? 1;
  const knocks: [number, number, number][] = p.knocks;
  const ph = L.scr ? 190 : 130;
  // pins: a staggered triangle near the right end (front row lower)
  const PX = [0.66, 0.74, 0.82, 0.7, 0.78].map((f) => L.X(f)), PY = [G, G - 30 * S, G, G - 60 * S, G - 60 * S];
  const order = [3, 4, 1, 0, 2];   // back row drawn first
  const BXs = [L.X(0.12), L.X(0.27)];
  const roll = 0.34;
  const mk = (x: number, k: number): Seg[] => {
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
  const br = (L.scr ? 30 : 22);
  const balls = knocks.map(([K, pin, who], j) => {
    const r0 = K - roll; if (t < r0 - 0.4 || t > K + 0.25) return null;
    const x0 = BXs[who] + 11 * U, x1 = PX[pin] - ph * 0.18;
    let x = x0, y = G - br - 6 * U * clamp((r0 - t) / 0.4 + 0.2);
    if (t >= r0) { const c = clamp((t - r0) / roll); x = x0 + (x1 - x0) * c; y = G - br; }
    if (t >= K) { const d = t - K; x = x1 + 300 * d; y = G - br - 300 * d + 1200 * d * d; }
    return <svg key={j} width={br * 2} height={br * 2} style={{ position: "absolute", left: x - br, top: y - br, transform: `rotate(${(x - x0) * 2}deg)` }}>
      <circle cx={br} cy={br} r={br - 3} fill="#2B3A40" stroke={INK} strokeWidth={5} /><rect x={br * 0.55} y={br * 0.45} width={br * 0.22} height={br * 0.22} fill="#101A1E" /><rect x={br * 0.95} y={br * 0.5} width={br * 0.22} height={br * 0.22} fill="#101A1E" />
      <rect x={br * 0.2} y={br * 1.2} width={br * 1.6} height={br * 0.2} fill={RUST} /></svg>;
  });
  const pins = order.map((i) => {
    const hits = knocks.filter((q) => q[1] === i).map((q) => q[0]).sort((a, b) => a - b);
    const appear = clamp((t - freshAt + 0.3 - i * 0.03) / 0.15);
    if (i !== surv && hits.length && t >= hits[0]) {
      const d = t - hits[0]; if (d > 0.6) return null;
      return <Pin key={i} x={PX[i] + 420 * d} y={PY[i] - 700 * d + 1500 * d * d} h={ph} rot={600 * d} op={1 - clamp((d - 0.45) / 0.15)} />;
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
        <div style={{ position: "absolute", left: box[0], top: G - 70 * S, width: box[2], height: 74 * S, background: LANE, borderTop: `5px solid ${INK}`, borderBottom: `5px solid ${INK}`, boxSizing: "border-box",
          backgroundImage: `repeating-linear-gradient(90deg, transparent 0 58px, ${LANE_D} 58px 62px)` }} />
        {[0.4, 0.48, 0.56].map((f, k) => <div key={k} style={{ position: "absolute", left: L.X(f), top: G - 44 * S, width: 0, height: 0, borderTop: `${10 * S}px solid transparent`, borderBottom: `${10 * S}px solid transparent`, borderLeft: `${22 * S}px solid ${RUST}` }} />)}
        <div style={{ position: "absolute", left: L.X(0.36), top: G - 70 * S, width: 6, height: 74 * S, background: "#C0281B" }} />
        {pins}
      </CardClip>
      {pls.map((pl, k) => sc(k * 2 / 30) > 0.01 && <React.Fragment key={k}>
        <Dust track={trs[k]} t={t} toBox={tb} u={U} />
        <div style={{ position: "absolute", inset: 0, transform: `scale(${sc(k * 2 / 30)})`, transformOrigin: `${BXs[k]}px ${G}px` }}><ClawdSprite x={pl.x} y={pl.y} gy={pl.gy} air={pl.air} u={U} pose={pl.pose} id={"bowl" + k} /></div>
      </React.Fragment>)}
      {BXs.map((x, k) => <Poof key={k} t={t} at={freshAt + k * 2 / 30} x={x} y={G - 70 * S} s={S} />)}
      <CardClip box={box}>{balls}</CardClip>
      <GoldTag x={PX[surv] + ph * 0.55} y={PY[surv] - ph * 1.15} t={t} at={realAt} text="REAL" size={56 * S} />
      <FindingCard x={L.X(0.5) - 420} y={L.scr ? box[1] + 330 : box[1] + 16} w={840} s={L.scr ? 1.1 : 1} e={cardE} fixE={fixE} />
    </div>
  );
};
export default Bowl;
