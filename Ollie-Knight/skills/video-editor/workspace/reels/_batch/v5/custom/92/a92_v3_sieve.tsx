// a92_v3_sieve (2026-12-11, clawd9294, reel 92 s5_survive v3): "Then fresh agents try to knock each finding down. Whatever
// survives is a real problem worth fixing."  SIEVE (Audit option 3).
// On "fresh agents" two Clawds poof in holding a big sieve between them, the five finding rocks from the audit drop into it;
// on "try" they lift it. On each knock ("knock", "each finding", "down") they shake it hard and one fake rock crumbles to grit
// and falls through the mesh. One rock takes two shakes and stays; on "survives" it rolls to the middle, alone; on "real" it
// turns gold with a gold REAL tag and the Clawds cheer; on "worth" the real top finding card appears (audit_rows.json), on
// "fixing" its FIX line. Lays out from panel.box (split card or the tall screen area).
// props: at, freshAt, bounceAt, knocks [[t, rock]], surviveAt, realAt, worthAt, fixAt, surv
import React from "react";
import { CustomProps } from "../../src/Section";
import { INK } from "../../kit";
import { popT } from "../../kit";
import { ClawdSprite, Dust, placeClawd, P, Seg } from "../_shared/clawd";
import { Backdrop, CardClip, FindingCard, GoldTag, Poof, Rock, clamp, easeOut, lay } from "./a92_kit";

const RIM = "#8A6440", RIM_D = "#4A3220";

const Sieve: React.FC<CustomProps> = ({ t, props: p, panel }) => {
  // fixpass1211: both Clawds fit inside the panel in every pose (their cheer is 15.3 U wide each side). The pair is centred on
  // the box; screen: U 13 with the floor at 1140 so their shadows stay above the button column line (y 1160).
  const L = lay(panel), { S, box } = L, G = L.scr ? 1140 : L.G, U = L.scr ? 13 : 11;
  const freshAt: number = p.freshAt, bounceAt: number = p.bounceAt, surviveAt: number = p.surviveAt, realAt: number = p.realAt;
  const worthAt: number = p.worthAt, fixAt: number = p.fixAt, surv: number = p.surv ?? 1;
  const knocks: [number, number][] = p.knocks;
  const CX = L.X(0.5), SW = L.scr ? 360 : 430, lift = clamp((t - bounceAt) / 0.2);
  // sieve height: held at claw height, lifted on "try"
  const baseY = G - 12 * U - lift * (L.scr ? 150 : 50);
  // shake: a burst at every knock
  let shx = 0, shy = 0;
  knocks.forEach(([K]) => { const d = t - K + 0.12; if (d >= 0 && d < 0.32) { const a = Math.sin(d * 60) * (1 - d / 0.32); shx += a * 26 * S; shy += Math.abs(a) * -14 * S; } });
  const SY = baseY + shy, SX = CX + shx;
  const LX = SX - SW / 2 - 9 * U, RX = SX + SW / 2 + 9 * U;
  const tr = (x: number, mood: string, dir: number): Seg[] => [
    { t0: freshAt, t1: surviveAt, kind: "hold", to: [x, G], mood: mood as any, dir },
    { t0: surviveAt, t1: realAt, kind: "hold", to: [x, G], mood: "wide", dir, emote: "exclaim", emoteDur: 0.35 },
    { t0: realAt, t1: 99, kind: "hold", pose: "hooray", to: [x, G], dir },
  ];
  const trL = tr(CX - SW / 2 - 9 * U, "strain", 1), trR = tr(CX + SW / 2 + 9 * U, "strain", -1);
  const tb = (q: P): [number, number] => [q[0], q[1]];
  const plL = placeClawd(trL, t, tb), plR = placeClawd(trR, t, tb);
  [plL, plR].forEach((pl, k) => {
    if (t < realAt) { pl.x += shx; pl.pose.armL = pl.pose.armR = "up"; pl.pose.armLy = pl.pose.armRy = lift > 0.5 ? -1 : 1; pl.pose.lx = k ? -1 : 1; pl.pose.ly = 0; }
  });
  const sc = (d: number) => (t < freshAt + d ? 0 : clamp(0.3 + 0.7 * (t - freshAt - d) / (4 / 30)));
  // rocks in the sieve
  const rw = L.scr ? 140 : 104;
  const slotX = (i: number) => SX + (i - 2) * SW * 0.18;
  const fallAt = (i: number) => { if (i === surv) return 1e9; const k = knocks.find((q) => q[1] === i); return k ? k[0] : 1e9; };
  const rocks = [0, 1, 2, 3, 4].map((i) => {
    const dropC = clamp((t - freshAt - 0.08 - i * 0.05) / 0.22);
    if (dropC <= 0) return null;
    // fixpass1211: the rocks drop in from inside the top of the panel (they used to start 500 px up, above the split card)
    const dropH = Math.min(500, SY - rw * 0.42 - (box[1] + rw * 0.4 + 14));
    let x = slotX(i), y = SY - rw * 0.42 - (1 - easeOut(dropC)) * dropH;
    if (i === surv && t >= surviveAt) { const m = easeOut(clamp((t - surviveAt) / 0.3)); x = slotX(i) + (SX - slotX(i)) * m; }
    const fa = fallAt(i);
    if (t >= fa) { const d = (t - fa) / 0.5; if (d >= 1) return null; return <Rock key={i} x={x} y={SY} w={rw} crumble={d} />; }
    const jig = knocks.some(([K, f]) => f === i && t >= K - 0.12 && t < K + 0.2) ? Math.sin(t * 70) * 8 : 0;
    const bounceY = knocks.some(([K]) => t >= K - 0.12 && t < K + 0.2) ? -Math.abs(Math.sin(t * 40 + i)) * 26 * S : 0;
    return <Rock key={i} x={x + jig} y={y + bounceY} w={rw} rot={jig} gold={i === surv && t >= realAt ? 1 : 0} />;
  });
  const mesh = (
    <svg data-clawd="prop" width={SW + 40} height={80 * S} style={{ position: "absolute", left: SX - SW / 2 - 20, top: SY - 10 * S, overflow: "visible" }}>
      <path d={`M 20 ${10 * S} Q ${SW / 2 + 20} ${70 * S} ${SW + 20} ${10 * S}`} fill="rgba(20,30,34,0.35)" stroke={INK} strokeWidth={5} />
      {Array.from({ length: 13 }, (_, k) => { const x = 20 + SW * (k + 1) / 14; const yy = 10 * S + 60 * S * (1 - Math.pow((2 * (k + 1) / 14 - 1), 2)); return <line key={k} x1={x} y1={10 * S} x2={x} y2={yy} stroke="#9AA3A6" strokeWidth={3} />; })}
      {[0.35, 0.65].map((f, k) => <line key={"h" + k} x1={20} y1={10 * S + 60 * S * f * 0.9} x2={SW + 20} y2={10 * S + 60 * S * f * 0.9} stroke="#9AA3A6" strokeWidth={3} />)}
      <rect x={0} y={0} width={SW + 40} height={20 * S} rx={8} fill={RIM} stroke={INK} strokeWidth={5} />
      <rect x={6} y={4} width={SW + 28} height={5 * S} fill="#B08660" />
    </svg>
  );
  const sx = SX, sy = SY - rw * 0.42;
  const cardE = popT(t, worthAt, 300, 15), fixE = popT(t, fixAt, 320, 15);
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <CardClip box={box}>
        <Backdrop g={G} box={box} />
        {/* grit heap under the sieve */}
        {knocks.filter(([K, f]) => f !== surv && t >= K + 0.3).map(([K], k) => <div key={k} style={{ position: "absolute", left: CX - 60 * S - k * 14 * S + (k % 2) * 40 * S, top: G - (10 + k * 8) * S, width: (120 + k * 28) * S, height: (10 + k * 8) * S, borderRadius: "50% 50% 0 0", background: "#6F736F", border: `3px solid ${INK}`, boxSizing: "border-box" }} />)}
      </CardClip>
      {sc(0) > 0.01 && <>
        <Dust track={trL} t={t} toBox={tb} u={U} /><Dust track={trR} t={t} toBox={tb} u={U} />
        <div style={{ position: "absolute", inset: 0, transform: `scale(${sc(0)})`, transformOrigin: `${plL.x}px ${G}px` }}><ClawdSprite x={plL.x} y={plL.y} gy={plL.gy} air={plL.air} u={U} pose={plL.pose} id="sL" /></div>
        <div style={{ position: "absolute", inset: 0, transform: `scale(${sc(2 / 30)})`, transformOrigin: `${plR.x}px ${G}px` }}><ClawdSprite x={plR.x} y={plR.y} gy={plR.gy} air={plR.air} u={U} pose={plR.pose} id="sR" /></div>
      </>}
      <Poof t={t} at={freshAt} x={trL[0].to![0]} y={G - 70 * S} s={S} />
      <Poof t={t} at={freshAt + 2 / 30} x={trR[0].to![0]} y={G - 70 * S} s={S} />
      {t >= freshAt && t < realAt + 99 && <>{rocks}{mesh}</>}
      <GoldTag x={sx + rw * 0.9} y={sy - rw * 0.7} t={t} at={realAt} text="REAL" size={56 * S} />
      <FindingCard x={L.X(0.5) - 420} y={L.scr ? box[1] + 330 : box[1] + 16} w={840} s={L.scr ? 1.1 : 1} e={cardE} fixE={fixE} />
    </div>
  );
};
export default Sieve;
