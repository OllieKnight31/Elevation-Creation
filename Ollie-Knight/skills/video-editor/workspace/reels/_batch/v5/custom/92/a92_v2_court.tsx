// a92_v2_court (2026-12-11, clawd9294, reel 92 s5_survive v2): "Then fresh agents try to knock each finding down. Whatever
// survives is a real problem worth fixing."  COURTROOM (Audit option 2).
// On "fresh agents" a judge Clawd in a white wig poofs in behind the bench and the five evidence folders from the audit slide
// onto the exhibits table; on "try" he lifts his gavel. On each knock ("knock", "each finding", "down") the gavel bangs, the
// folder in the dock gets a red OUT stamp and is thrown out of court. One folder takes two bangs and does not budge; on
// "survives" the judge leans in, wide eyed; on "real" a gold GUILTY stamp lands on it and he fist pumps; on "worth" the real
// top finding card appears (audit_rows.json: CRITICAL Login form database injection), on "fixing" its FIX line.
// Lays out from panel.box (split card or the tall screen area).
// props: at, freshAt, bounceAt, knocks [[t, folder]], surviveAt, realAt, worthAt, fixAt, surv
import React from "react";
import { CustomProps } from "../../src/Section";
import { INK, TEAL_D, popT } from "../../kit";
import { ClawdSprite, Pose, placeClawd, P, Seg } from "../_shared/clawd";
import { Backdrop, CardClip, FindingCard, Folder, GoldTag, Poof, clamp, easeOut, lay } from "./a92_kit";

const WOOD = "#6B4A2E", WOOD_D = "#4A3220", WOOD_L = "#8A6440";
/** white judge's wig on the sprite grid, drawn over the sprite with the same x, y, u */
const Wig: React.FC<{ x: number; y: number; u: number; p: Pose }> = ({ x, y, u, p }) => {
  const s = p.seat + p.dy;
  const R = (k: string, a: number, b: number, w: number, h: number, f: string) => <rect key={k} x={a} y={b + s} width={w} height={h} fill={f} />;
  return (
    <svg data-clawd="prop" width={30 * u} height={26 * u} viewBox="0 0 30 26" shapeRendering="crispEdges" style={{ position: "absolute", left: x - 15 * u, top: y - 22 * u, overflow: "visible" }}>
      {R("o", 5, 3, 20, 5, INK)}{R("w", 6, 4, 18, 3, "#F2EFE8")}{R("c1", 8, 3.5, 2, 1, "#D8D3C8")}{R("c2", 13, 3.5, 2, 1, "#D8D3C8")}{R("c3", 18, 3.5, 2, 1, "#D8D3C8")}
      {R("lo", 3, 6, 4, 10, INK)}{R("l", 4, 7, 2, 8, "#F2EFE8")}{R("l2", 4, 9, 2, 1, "#D8D3C8")}{R("l3", 4, 12, 2, 1, "#D8D3C8")}
      {R("ro", 23, 6, 4, 10, INK)}{R("r", 24, 7, 2, 8, "#F2EFE8")}{R("r2", 24, 9, 2, 1, "#D8D3C8")}{R("r3", 24, 12, 2, 1, "#D8D3C8")}
    </svg>
  );
};
/** gavel: handle from the claw, head on top; a = swing angle (deg, 0 = up, 90 = down on the block) */
const Gavel: React.FC<{ x: number; y: number; u: number; a: number }> = ({ x, y, u, a }) => (
  <div data-clawd="prop" style={{ position: "absolute", left: x, top: y, width: 0, height: 0, transform: `rotate(${a}deg)` }}>
    <div style={{ position: "absolute", left: -0.6 * u, top: -9 * u, width: 1.2 * u, height: 9 * u, background: WOOD_L, border: `${u * 0.3}px solid ${INK}`, boxSizing: "border-box" }} />
    <div style={{ position: "absolute", left: -3 * u, top: -12 * u, width: 6 * u, height: 3.4 * u, background: WOOD, border: `${u * 0.4}px solid ${INK}`, boxSizing: "border-box", borderRadius: u * 0.4 }} />
  </div>
);

const Court: React.FC<CustomProps> = ({ t, props: p, panel }) => {
  const L = lay(panel), { G, S, box } = L, U = L.scr ? 17 : 12;
  const freshAt: number = p.freshAt, bounceAt: number = p.bounceAt, surviveAt: number = p.surviveAt, realAt: number = p.realAt;
  const worthAt: number = p.worthAt, fixAt: number = p.fixAt, surv: number = p.surv ?? 1;
  const knocks: [number, number][] = p.knocks;
  // bench on the right, exhibits table on the left
  const BX = L.X(L.scr ? 0.62 : 0.7), benchW = 30 * U, benchH = 11 * U, benchTop = G - benchH;
  const TX0 = L.X(0.05), TX1 = L.X(L.scr ? 0.44 : 0.46), tableTop = G - 7 * U;
  const n = 5, fw = L.scr ? 150 : 112;
  const slot = (i: number) => TX0 + (TX1 - TX0) * ((i + 0.5) / n);
  // judge: stands on a dais behind the bench (feet hidden), only his top shows over it
  const JY = benchTop + 7 * U;
  const lastK = knocks[knocks.length - 1]?.[0] ?? surviveAt;
  const track: Seg[] = [
    { t0: freshAt, t1: bounceAt, kind: "hold", to: [BX, JY], mood: "smug", dir: -1 },
    { t0: bounceAt, t1: surviveAt, kind: "hold", to: [BX, JY], mood: "angry", dir: -1 },
    { t0: surviveAt, t1: realAt, kind: "hold", to: [BX - 10, JY], mood: "wide", dir: -1, emote: "exclaim", emoteDur: 0.35 },
    { t0: realAt, t1: 99, kind: "hold", pose: "fistpump", to: [BX, JY], dir: -1 },
  ];
  const pl = placeClawd(track, t, (q: P): [number, number] => [q[0], q[1]]);
  pl.pose.lx = -1;
  const sc = t < freshAt ? 0 : clamp(0.3 + 0.7 * (t - freshAt) / (4 / 30));
  // gavel swing: up after "try", bang at each knock and on "real"
  const bangs = [...knocks.map((k) => k[0]), realAt];
  let ga = t >= bounceAt ? -20 : 40;
  bangs.forEach((T) => { const d = t - T; if (d >= -0.12 && d < 0) ga = -20 + 110 * easeOut((d + 0.12) / 0.12); else if (d >= 0 && d < 0.18) ga = 90 - 110 * clamp(d / 0.18); });
  const raised = t >= bounceAt && t < realAt;
  if (t >= freshAt && t < realAt) { pl.pose.armL = raised ? "up" : "fwd"; }
  const claw: [number, number] = [pl.x - 10 * U, pl.y - (raised ? 19 : 12) * U + (pl.pose.dy) * U];
  const bang = bangs.some((T) => t >= T && t < T + 0.1);
  // folders: slide in on "fresh", flung out (OUT) at their knock, survivor wobbles and stays
  const flungAt = (i: number) => { const k = knocks.filter((q) => q[1] === i); return i === surv || !k.length ? 1e9 : k[0][0]; };
  const folders = Array.from({ length: n }, (_, i) => {
    const x = slot(i), y = tableTop - fw * 0.42, inC = clamp((t - freshAt - i * 0.04) / 0.22);
    if (inC <= 0) return null;
    const fa = flungAt(i);
    if (t >= fa) {
      const d = t - fa; if (d > 0.5) return null;
      const st = clamp(d / 0.06);
      // fixpass1211: a thrown out folder is tossed up and away INSIDE the panel, shrinking as it goes (it used to fly 450 px out
      // of the left edge of the card)
      const w2 = fw * (1 - 0.7 * clamp((d - 0.1) / 0.4)), rr = w2 * 0.66;
      const fx = Math.max(box[0] + 10 + rr, x - 1400 * d * d - 200 * d), fy = Math.max(box[1] + 10 + rr, y - 760 * d + 700 * d * d);
      return <Folder key={i} x={fx} y={fy} w={w2} rot={-540 * d} op={1 - clamp((d - 0.4) / 0.1)} stamp="OUT" stampE={st} />;
    }
    let rot = 0;
    knocks.filter((q) => q[1] === i).forEach(([K], j) => { const d = t - K; if (d >= 0) rot = (j ? 18 : 12) * Math.exp(-5 * d) * Math.sin(d * 30); });
    const dock = knocks.some(([K, f]) => f === i && t >= K - 0.25 && t < K);
    // fixpass1211: the folders drop onto the table from inside the panel (they used to slide in from 500 px left, outside it)
    return <Folder key={i} x={x} y={y - (dock ? 14 : 0) - (1 - easeOut(inC)) * Math.min(260, y - box[1] - fw)} w={fw} rot={rot - (1 - easeOut(inC)) * 20} op={clamp(inC * 4)} />;
  });
  const sx = slot(surv), sy = tableTop - fw * 0.42;
  const cardE = popT(t, worthAt, 300, 15), fixE = popT(t, fixAt, 320, 15);
  const shake = bang ? Math.sin(t * 160) * 4 : 0;
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateY(${shake}px)` }}>
      <CardClip box={box}>
        <Backdrop g={G} box={box} />
        {/* wood panelling behind the bench */}
        <div style={{ position: "absolute", left: BX - benchW / 2 - 3 * U, top: box[1], width: benchW + 6 * U, height: benchTop - box[1], background: `repeating-linear-gradient(90deg, ${WOOD_D} 0 ${4 * U}px, #3E2A1B ${4 * U}px ${4.4 * U}px)`, opacity: 0.6 }} />
      </CardClip>
      {sc > 0.01 && pl.visible && <div style={{ position: "absolute", inset: 0, transform: `scale(${sc})`, transformOrigin: `${BX}px ${JY}px` }}>
        <ClawdSprite x={pl.x} y={pl.y} gy={pl.gy} air={0} u={U} pose={pl.pose} shadow={false} id="judge" />
        <Wig x={pl.x} y={pl.y} u={U} p={pl.pose} />
        <Gavel x={claw[0]} y={claw[1]} u={U} a={ga} />
      </div>}
      <Poof t={t} at={freshAt} x={BX} y={JY - 10 * U} s={S} />
      {/* the bench (in front of the judge) and its block */}
      <div data-clawd="prop" style={{ position: "absolute", left: BX - benchW / 2, top: benchTop, width: benchW, height: benchH, background: WOOD, border: `${U * 0.6}px solid ${INK}`, boxSizing: "border-box" }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: U * 1.2, background: WOOD_L }} />
        <div style={{ position: "absolute", left: "40%", top: U * 3, width: "20%", height: U * 4, borderRadius: "50%", background: "#D9A441", border: `${U * 0.4}px solid ${INK}` }} />
      </div>
      {/* exhibits table */}
      <div style={{ position: "absolute", left: TX0 - 10, top: tableTop, width: TX1 - TX0 + 20, height: U * 1.6, background: WOOD_L, border: `${U * 0.4}px solid ${INK}`, boxSizing: "border-box" }} />
      <div style={{ position: "absolute", left: TX0 + 10, top: tableTop + U * 1.6, width: U * 1.4, height: G - tableTop - U * 1.6, background: WOOD_D }} />
      <div style={{ position: "absolute", left: TX1 - 10 - U * 1.4, top: tableTop + U * 1.6, width: U * 1.4, height: G - tableTop - U * 1.6, background: WOOD_D }} />
      <CardClip box={box}>{folders}</CardClip>
      {t >= realAt && <Folder x={sx} y={sy} w={fw} stamp="GUILTY" stampE={clamp((t - realAt) / (4 / 30))} tag={false} />}
      <GoldTag x={Math.max(sx, box[0] + 4.1 * 52 * S)} y={sy - fw * 1.25} t={t} at={realAt + 0.05} text="REAL" size={52 * S} />
      <FindingCard x={L.X(0.5) - 420} y={L.scr ? box[1] + 330 : box[1] + 16} w={840} s={L.scr ? 1.1 : 1} e={cardE} fixE={fixE} />
    </div>
  );
};
export default Court;
