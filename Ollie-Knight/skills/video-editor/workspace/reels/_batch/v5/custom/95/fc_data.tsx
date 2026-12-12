// Reel 95 s07 rows 22 to 24 (2026-12-11, fix1211, fc_): "So competitors pages, price lists and reviews, all data becomes your own."
// RebuiltWin (firecrawl.dev/playground, real favicon): a clean three column table, PAGE / PRICE / TRUSTPILOT, empty at the cut.
// Firefighter Clawd stands on the floor with his hose on a pixel hydrant and SPRAYS each cell full: on "competitors" the three
// real pages land row by row, on "price" he runs over and the real prices land, on "reviews" the real Trustpilot scores and
// counts (values verified in reels/95/ASSETS.md lines 153 to 158). On "all" the window falls away, the three filled rows drop
// into a cardboard box one by one ("data"), the flaps shut on "becomes", and on "your" he slams a giant rubber stamp on the
// box: a big rust YOURS lands as the stamp lifts off. On "own" he hoorays.
// props: at, until, compAt, priceAt, revAt, allAt, becomesAt, yourAt, ownAt
import React from "react";
import { interpolate } from "remotion";
import { CustomProps } from "../../src/Section";
import { BODY, HEAVY, INK, RUST, TEAL, TEAL_D, popT } from "../../kit";
import { RebuiltWinView } from "../_shared/rebuiltwin";
import { ClawdSprite, Dust, placeClawd, Seg, P } from "../_shared/clawd";
import { FC_ORANGE } from "./fc_hose";

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ioe = (p: number) => { p = clamp(p); return p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2; };
const F = 1 / 30;
// table layouts for rows 22 and 23: "split" or "screen" (face dropped, a big table). Set once per render (module state, frames
// render one at a time) so the small helpers below can read them.
type Tab = { x: number; y: number; head: number; row: number; cols: number[]; font: number; star: number; floor: number; u: number; posA: number; posB: number; hy: number; win: number[] };
const TABS: Record<string, Tab> = {
  split: { x: 80, y: 322, head: 52, row: 82, cols: [400, 260, 260], font: 34, star: 32, floor: 812, u: 5, posA: 205, posB: 735, hy: 62, win: [50, 240, 980, 590] },
  // fixpass1211: was x 60, cols [410, 250, 240], font 42: "$18.75/month" ran into the Trustpilot star and the header overflowed
  screen: { x: 55, y: 330, head: 70, row: 124, cols: [410, 285, 275], font: 38, star: 36, floor: 1334, u: 12, posA: 250, posB: 690, hy: 48, win: [35, 220, 1010, 1124] },
};
let TBL = TABS.split, U1 = 5, FLOOR = 812, POS_A = 205, POS_B = 735;
const ROWS = [
  { host: "buffer.com", path: "/pricing", price: "$5/month", score: "4.2", n: "163" },
  { host: "later.com", path: "/pricing", price: "$18.75/month", score: "1.4", n: "353" },
  { host: "hootsuite.com", path: "/plans", price: "$69/month", score: "1.3", n: "555" },
];
const colX = (c: number) => TBL.x + TBL.cols.slice(0, c).reduce((a, b) => a + b, 0);
const rowY = (r: number) => TBL.y + TBL.head + r * TBL.row;
// end layouts for row 24 (the box and the stamp): "split" or "screen" (face dropped, the scene fills the safe area)
type End = { box: { x: number; y: number; w: number; h: number }; floor: number; fh: number; posC: number; u: number; stackY: number; ss: number; k0: number; k1: number; font: number; runAtCut: boolean };
const ENDS: Record<string, End> = {
  split: { box: { x: 270, y: 556, w: 600, h: 258 }, floor: 818, fh: 130, posC: 160, u: 8, stackY: 262, ss: 0.62, k0: 3.4, k1: 10, font: 116, runAtCut: false },
  // fixpass1211: u 12 -> 11 and posC 170 -> 192 (press and stomp stay right of x 35); box right edge 945 -> 930 (pop and shake clear of the button column)
  screen: { box: { x: 330, y: 850, w: 600, h: 484 }, floor: 1334, fh: 230, posC: 192, u: 11, stackY: 300, ss: 0.65, k0: 4.6, k1: 12.2, font: 140, runAtCut: true },
};

const Star: React.FC<{ s: number }> = ({ s }) => (
  <svg width={s} height={s} viewBox="0 0 20 20" style={{ flexShrink: 0 }}><rect width={20} height={20} fill="#00B67A" />
    <path d="M10 3.2 L11.9 8.1 L17 8.2 L12.9 11.3 L14.4 16.3 L10 13.3 L5.6 16.3 L7.1 11.3 L3 8.2 L8.1 8.1 Z" fill="#fff" /></svg>
);

const Cell: React.FC<{ r: number; c: number }> = ({ r, c }) => {
  const R = ROWS[r];
  if (c === 0) return <div style={{ ...BODY, fontSize: TBL.font, color: TEAL_D, whiteSpace: "nowrap" }}>{R.host}<span style={{ color: "#7D8C90" }}>{R.path}</span></div>;
  if (c === 1) return <div style={{ ...BODY, fontSize: TBL.font, color: TEAL_D, whiteSpace: "nowrap" }}>{R.price}</div>;
  return <div style={{ display: "flex", alignItems: "center", gap: 10, ...BODY, fontSize: TBL.font, color: TEAL_D, whiteSpace: "nowrap" }}><Star s={TBL.star} />{R.score}<span style={{ color: "#7D8C90" }}>({R.n})</span></div>;
};

const Hydrant: React.FC = () => (
  <svg data-clawd="prop" width={60} height={80} viewBox="0 0 12 16" shapeRendering="crispEdges" style={{ position: "absolute", left: TBL.hy, top: FLOOR - 80 * (U1 / 5), width: 60 * (U1 / 5), height: 80 * (U1 / 5) }}>
    <rect x={3} y={0} width={6} height={2} fill="#8E2E0A" /><rect x={2} y={2} width={8} height={2} fill={RUST} /><rect x={3} y={4} width={6} height={10} fill="#C9461A" />
    <rect x={3} y={4} width={1} height={10} fill="#E86A3A" /><rect x={0} y={6} width={3} height={3} fill={RUST} /><rect x={9} y={6} width={3} height={3} fill={RUST} />
    <rect x={2} y={14} width={8} height={2} fill="#8E2E0A" />
  </svg>
);

const Stamp: React.FC<{ x: number; y: number; rot: number; k: number }> = ({ x, y, rot, k }) => (
  // giant rubber stamp on a 52 x 22 unit grid, k px per unit; (x, y) = centre of the rubber face
  <svg data-clawd="prop" width={52} height={22} viewBox="0 0 52 22" shapeRendering="crispEdges"
    style={{ position: "absolute", left: x - 26, top: y - 21, transform: `rotate(${rot}deg) scale(${k})`, transformOrigin: "26px 21px", overflow: "visible" }}>
    <rect x={20} y={0} width={12} height={5} fill={RUST} /><rect x={21} y={0} width={5} height={1} fill="#E86A3A" />
    <rect x={24} y={5} width={4} height={6} fill="#7A5A3A" /><rect x={24} y={5} width={1} height={6} fill="#9A7A55" />
    <rect x={1} y={11} width={50} height={7} fill={TEAL_D} /><rect x={1} y={11} width={50} height={1} fill="#2A3A40" />
    <rect x={2} y={18} width={48} height={3} fill={RUST} />
  </svg>
);

export default (({ t, props: p }) => {
  const at: number = p.at, compAt: number = p.compAt, priceAt: number = p.priceAt, revAt: number = p.revAt, allAt: number = p.allAt;
  const becomesAt: number = p.becomesAt, yourAt: number = p.yourAt, ownAt: number = p.ownAt;
  TBL = TABS[p.table ?? "split"]; U1 = TBL.u; FLOOR = TBL.floor; POS_A = TBL.posA; POS_B = TBL.posB;
  const MAGF = p.filler === "magnet", VAULT = p.end === "vault", TW = TBL.cols[0] + TBL.cols[1] + TBL.cols[2];
  const E = ENDS[VAULT ? "screen" : p.end ?? "split"], BOX = E.box, FLOOR2 = E.floor, FH = E.fh, POS_C = E.posC, U2 = E.u;
  const RAC: boolean = p.runAtCut ?? E.runAtCut;
  const VT = { x: 335, y: 770, w: 590, h: 560, cx: 630, cy: 1050, r: 215 };
  if (t < at || t >= p.until) return null;
  // fill times per cell [col][row]
  const fill = [0, 1, 2].map((c) => [0, 1, 2].map((r) => [compAt, priceAt, revAt][c] + r * (c === 0 ? 6 : 4) * F));
  const order: [number, number, number][] = [];
  [0, 1, 2].forEach((c) => [0, 1, 2].forEach((r) => order.push([fill[c][r], c, r])));
  // Clawd: sprays (u 5) until the last review lands, then leaps out left of the box and grows to u 8 for the stamp scene
  const runT0 = priceAt - 8 * F, slamT0 = yourAt - 4 * F, jumpT0 = RAC ? allAt : allAt - 3 * F, landT = RAC ? allAt + 6 * F : allAt + 4 * F;
  const drops = [allAt + 11 * F, allAt + 8 * F, allAt + 5 * F];          // row 2 (lowest in the stack) goes in first
  const stampAt = becomesAt;
  const C1 = POS_C + 30;
  const PB = MAGF ? POS_A : POS_B;
  const track: Seg[] = [
    ...(MAGF ? [{ t0: at, t1: jumpT0, kind: "hold", pose: "type", taps: order.map((o) => o[0] - 2 * F), to: [POS_A, FLOOR, "card"], mood: "excited", dir: 1 } as Seg] : [
    { t0: at, t1: runT0, kind: "hold", to: [POS_A, FLOOR, "card"], mood: "excited" } as Seg,
    { t0: runT0, t1: priceAt - 2 * F, kind: "run", from: [POS_A, FLOOR, "card"], to: [POS_B, FLOOR, "card"], dir: 1, mood: "excited" } as Seg,
    { t0: priceAt - 2 * F, t1: jumpT0, kind: "hold", to: [POS_B, FLOOR, "card"], mood: "excited" } as Seg]),
    // fixpass1211: at a hard cut (runAtCut) he lands a hop on his mark; the old run-in started at POS_C - 60, off the panel
    (RAC ? { t0: jumpT0, t1: landT, kind: "jump", from: [POS_C, FLOOR2, "card"], to: [POS_C, FLOOR2, "card"], h: 36, mood: "excited" }
      : { t0: jumpT0, t1: landT, kind: "run", from: [PB, FLOOR, "card"], to: [POS_C, FLOOR2, "card"], dir: -1, mood: "excited" }) as Seg,
    ...[2, 1, 0].flatMap((r, i) => {
      const d = drops[r], nxt = i < 2 ? drops[[2, 1, 0][i + 1]] : stampAt;
      return [{ t0: i === 0 ? landT : d, t1: d, kind: "hold", to: [POS_C, FLOOR2, "card"], mood: "excited", dir: 1 } as Seg,
              { t0: d, t1: Math.min(d + 4 * F, nxt), kind: "hold", pose: "press", dir: 1, to: [POS_C, FLOOR2, "card"], mood: "excited" } as Seg,
              ...(d + 4 * F < nxt ? [{ t0: d + 4 * F, t1: nxt, kind: "hold", to: [POS_C, FLOOR2, "card"], mood: "happy", dir: 1 } as Seg] : [])];
    }),
    { t0: stampAt, t1: slamT0, kind: "hold", to: [POS_C, FLOOR2, "card"], mood: "smug", dir: 1 } as Seg,
    { t0: slamT0, t1: yourAt, kind: "jump", from: [POS_C, FLOOR2, "card"], to: [C1, FLOOR2, "card"], h: 50, stomp: true } as Seg,
    { t0: yourAt, t1: ownAt, kind: "hold", pose: "press", dir: 1, to: [C1, FLOOR2, "card"], mood: "excited" } as Seg,
    { t0: ownAt, t1: p.until + 0.3, kind: "hold", pose: "hooray", to: [C1, FLOOR2, "card"] } as Seg,
  ];
  const tb = (q: P): [number, number] => [q[0], q[1]];
  const pl = placeClawd(track, t, tb);
  const U = t < jumpT0 ? U1 : RAC ? U2 : t < landT ? U1 + (U2 - U1) * ioe((t - jumpT0) / (landT - jumpT0)) : U2;
  const spraying = t < jumpT0 && !MAGF;
  // window and table fade away on "all"; the box rises
  // fixpass1211: a screen-size table must not fade over the face after the hard cut back to split (v4): cut it with the panel
  const cutWin = (p.table ?? "split") === "screen" && E === ENDS.split;
  const winOp = cutWin && t >= allAt ? 0 : 1 - clamp((t - allAt) / (5 * F));
  const claw: [number, number] = [pl.x + 11 * U, pl.y - 7.5 * U + pl.pose.dy * U];
  const next = order.find((o) => o[0] + 2 * F > t) ?? order[order.length - 1];
  const prev = [...order].reverse().find((o) => o[0] + 2 * F <= t);
  const tgt = (o: [number, number, number]): [number, number] => [colX(o[1]) + (o[1] === 0 ? 170 : 110) * TBL.font / 34, rowY(o[2]) + TBL.row / 2];
  const nt = tgt(next), pt = prev ? tgt(prev) : nt;
  const swing = prev ? ioe((t - prev[0] - 2 * F) / (2 * F)) : 1;
  const aim: [number, number] = [pt[0] + (nt[0] - pt[0]) * swing, pt[1] + (nt[1] - pt[1]) * swing];
  const ang = Math.atan2(aim[0] - claw[0], -(aim[1] - claw[1]));
  const tip: [number, number] = [claw[0] + Math.sin(ang) * 18 * U, claw[1] - Math.cos(ang) * 18 * U];
  const sprayOn = spraying && order.some((o) => t >= o[0] - 4 * F && t < o[0] + 2 * F);
  const back: [number, number] = [pl.x - 9 * U, pl.y - 6 * U];
  const ho: [number, number] = [TBL.hy + 11 * U1, FLOOR - 16 * U1 + 7.5 * U1];
  const hoseD = `M ${ho[0]} ${ho[1]} C ${ho[0] + 30} ${FLOOR - 4}, ${Math.max(Math.min(back[0], 200), ho[0] + 40)} ${FLOOR - 4}, ${back[0] - 40} ${FLOOR - 6} S ${back[0] + 10} ${back[1] + 30}, ${claw[0]} ${claw[1]}`;
  // box
  const boxE = popT(t, allAt, 240, 15);
  const flaps = ioe((t - becomesAt - 3 * F) / (4 * F));                // 0 open .. 1 shut
  const shake = t >= yourAt && t < yourAt + 0.2 ? Math.sin((t - yourAt) * 80) * 7 * (1 - (t - yourAt) / 0.2) : 0;
  // stamp: held over his head, swung onto the box face on "your" (growing to the size of the imprint), lifted back
  const held: [number, number] = [pl.x + 26, pl.y - 21 * U + pl.pose.dy * U];
  const face: [number, number] = [BOX.x + BOX.w / 2 + shake, BOX.y + BOX.h / 2 + 14];
  const K0 = E.k0, K1 = E.k1;
  let st: [number, number] = held, sRot = 0, sk = K0 * clamp((t - stampAt) / (3 * F) * 1.2);
  const stOn = t >= stampAt && !VAULT;
  if (t >= slamT0 && t < yourAt) { const k = ioe((t - slamT0) / (yourAt - slamT0)); st = [held[0] + (face[0] - held[0]) * k, held[1] + (face[1] - held[1]) * k - Math.sin(Math.PI * k) * 40]; sRot = -6 * k; sk = K0 + (K1 - K0) * k; }
  else if (t >= yourAt && t < yourAt + 3 * F) { st = face; sRot = -6; sk = K1; }
  else if (t >= yourAt + 3 * F) { const k = ioe((t - yourAt - 3 * F) / (5 * F)); st = [face[0] + (held[0] - face[0]) * k, face[1] + (held[1] - face[1]) * k - Math.sin(Math.PI * k) * 40]; sRot = -6 * (1 - k); sk = K1 + (K0 - K1) * k; }
  const holding = stOn && !(t >= slamT0 && t < yourAt + 8 * F);
  const door = ioe((t - becomesAt - 3 * F) / (5 * F));
  const pose = holding && t < ownAt ? { ...pl.pose, armL: "up", armR: "up" } : pl.pose;
  const inked = t >= yourAt + 2 * F;
  const ink = clamp((t - yourAt - 2 * F) / (3 * F));
  const boxScale = 0.85 + 0.15 * boxE;
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      {winOp > 0 && <div style={{ position: "absolute", inset: 0, opacity: winOp }}>
        <RebuiltWinView t={t} p={{ x: TBL.win[0], y: TBL.win[1], w: TBL.win[2], h: TBL.win[3], at, enter: "cut", url: "firecrawl.dev/playground", favicon: "firecrawl", chip: { logo: "firecrawl", name: "Firecrawl" } }} />
        <div style={{ position: "absolute", left: TBL.x, top: TBL.y, width: TBL.cols[0] + TBL.cols[1] + TBL.cols[2], height: TBL.head, borderRadius: "14px 14px 0 0", background: "#E7ECEB", display: "flex", alignItems: "center" }}>
          {["PAGE", "PRICE", "TRUSTPILOT"].map((h, c) => <div key={h} style={{ width: TBL.cols[c], paddingLeft: 22, boxSizing: "border-box", ...HEAVY, fontSize: Math.round(TBL.font * 0.76), color: TEAL, letterSpacing: 1 }}>{h}</div>)}
        </div>
        <div style={{ position: "absolute", left: TBL.x, top: TBL.y + TBL.head, width: TBL.cols[0] + TBL.cols[1] + TBL.cols[2], height: 3 * TBL.row, boxShadow: "0 0 0 2px #D0D9D8", borderRadius: "0 0 14px 14px" }} />
        {!MAGF && <Hydrant />}
      </div>}
      {/* box back: open flaps standing up from the rim and the dark opening */}
      {t >= allAt && !VAULT && <div style={{ position: "absolute", inset: 0, transform: `translateX(${shake}px) scale(${boxScale})`, transformOrigin: `${BOX.x + BOX.w / 2}px ${BOX.y + BOX.h}px`, opacity: clamp(boxE * 2) }}>
        <svg data-clawd="prop" width={BOX.w + 120} height={FH + 20} viewBox={`0 0 ${BOX.w + 120} ${FH + 20}`} style={{ position: "absolute", left: BOX.x - 60, top: BOX.y - FH, overflow: "visible" }}>
          {flaps < 1 && <>
            <rect x={66} y={FH - 10} width={BOX.w - 12} height={16} fill="#4A2E18" />
            <polygon points={`60,${FH} ${60 + BOX.w / 2},${FH} ${60 + BOX.w / 2 - 12},${FH - FH * (1 - flaps)} ${60 - 60 * (1 - flaps)},${FH - FH * (1 - flaps)}`} fill="#B97A3F" stroke="#7A4E24" strokeWidth={5} strokeLinejoin="round" />
            <polygon points={`${60 + BOX.w},${FH} ${60 + BOX.w / 2},${FH} ${60 + BOX.w / 2 + 12},${FH - FH * (1 - flaps)} ${60 + BOX.w + 60 * (1 - flaps)},${FH - FH * (1 - flaps)}`} fill="#C48443" stroke="#7A4E24" strokeWidth={5} strokeLinejoin="round" />
          </>}
        </svg>
      </div>}
      {/* the vault (v5 end): an open round door, the rows fly in, it slams shut on "becomes", the YOURS plate drops on "your" */}
      {t >= allAt && VAULT && (() => { const e = popT(t, allAt, 240, 15), plate = t >= yourAt ? popT(t, yourAt, 420, 11) : 0;
        return <div style={{ position: "absolute", inset: 0, transform: `translateX(${shake}px) scale(${0.85 + 0.15 * e})`, transformOrigin: `${VT.cx}px ${VT.y + VT.h}px`, opacity: clamp(e * 2) }}>
          <div data-clawd="prop" style={{ position: "absolute", left: VT.x, top: VT.y, width: VT.w, height: VT.h, borderRadius: 26, background: "#7E8B90", border: `8px solid ${TEAL_D}`, boxSizing: "border-box", boxShadow: "inset 0 -18px 0 #66737A, 0 16px 30px rgba(0,0,0,0.4)" }} />
          <div style={{ position: "absolute", left: VT.cx - VT.r, top: VT.cy - VT.r, width: 2 * VT.r, height: 2 * VT.r, borderRadius: "50%", background: "#1C2429", boxShadow: "inset 0 0 0 10px #4A565C" }} />
        </div>; })()}
      {/* the rows: filled by the spray in the table, then (on "all") lifted into a neat stack over the box and dropped in one by one */}
      {ROWS.map((_, r) => {
        const lift = ioe((t - allAt) / (4 * F)), d = drops[r], fall = ioe((t - d) / (5 * F));
        if (fall >= 1) return null;
        const SS = E.ss, sw = TW * SS;
        const x = TBL.x + (BOX.x + (BOX.w - sw) / 2 - TBL.x) * lift;
        const ys = E.stackY + r * (TBL.row * SS + 10);
        const y = rowY(r) + (ys - rowY(r)) * lift + ((VAULT ? VT.cy - 20 : BOX.y + 40) - ys) * fall;
        const s = (1 - (1 - SS) * lift) * (VAULT ? 1 - 0.75 * fall : 1), lifted = t >= allAt;
        const xx = VAULT ? x + (VT.cx - sw * (1 - 0.75 * fall) / 2 - x) * fall : x;
        return (
          <div key={r} data-clawd={lifted ? "prop" : undefined} style={{ position: "absolute", left: xx, top: y, width: TW, height: TBL.row, transform: `scale(${s})`, transformOrigin: "0 0",
            background: "#fff", borderTop: r > 0 && !lifted ? "1px solid #E3E8E7" : "none", borderRadius: lifted ? 14 : 0, boxShadow: lifted ? `0 10px 24px rgba(0,0,0,0.3), inset 8px 0 0 ${FC_ORANGE}` : "none", display: "flex", alignItems: "center" }}>
            {[0, 1, 2].map((c) => {
              const f0 = fill[c][r], on = t >= f0, e = on ? popT(t, f0, 320, 12) : 0;
              return <div key={c} style={{ width: TBL.cols[c], paddingLeft: 22, boxSizing: "border-box", position: "relative" }}>
                {on && <div style={{ transform: `scale(${interpolate(e, [0, 1], [1.35, 1])})`, transformOrigin: "0 50%", opacity: clamp(e * 2) }}><Cell r={r} c={c} /></div>}
                {on && t < f0 + 8 * F && [...Array(6)].map((_, i) => {
                  const u = (t - f0) / (8 * F), a = i * 1.05 + 0.4;
                  return <div key={i} style={{ position: "absolute", left: 60 + Math.cos(a) * 90 * u, top: TBL.row / 2 + Math.sin(a) * 34 * u - 4, width: 10, height: 10, background: FC_ORANGE, opacity: 1 - u }} />;
                })}
              </div>;
            })}
          </div>);
      })}
      {/* vault door (over the rows that flew in) and the YOURS plate */}
      {t >= allAt && VAULT && (() => { const e = popT(t, allAt, 240, 15), plate = t >= yourAt ? popT(t, yourAt, 420, 11) : 0;
        return <div style={{ position: "absolute", inset: 0, transform: `translateX(${shake}px) scale(${0.85 + 0.15 * e})`, transformOrigin: `${VT.cx}px ${VT.y + VT.h}px`, opacity: clamp(e * 2) }}>
          <div data-clawd="prop" style={{ position: "absolute", left: VT.cx - VT.r, top: VT.cy - VT.r, width: 2 * VT.r, height: 2 * VT.r, borderRadius: "50%", background: "#A9B5BA", border: `8px solid ${TEAL_D}`, boxSizing: "border-box",
            transform: `perspective(900px) rotateY(${-105 * (1 - door)}deg)`, transformOrigin: "0% 50%", boxShadow: "inset 0 0 0 18px #95A2A8" }}>
            <svg width={2 * VT.r - 16} height={2 * VT.r - 16} viewBox="-100 -100 200 200" style={{ position: "absolute", left: 0, top: 0, transform: `rotate(${door * 180}deg)` }}>
              <circle r={28} fill="none" stroke={TEAL_D} strokeWidth={9} />{[0, 60, 120].map((a) => <rect key={a} x={-6} y={-64} width={12} height={128} fill={TEAL_D} transform={`rotate(${a})`} />)}
            </svg>
          </div>
          {plate > 0.01 && <div data-clawd="prop" style={{ position: "absolute", left: VT.cx, top: VT.cy - 80, transform: `translate(-50%, ${(1 - plate) * -200}px) rotate(-4deg)`, ...HEAVY, fontSize: 110, lineHeight: 1, color: INK, background: RUST,
            border: `8px solid ${TEAL_D}`, borderRadius: 18, padding: "14px 36px 18px", whiteSpace: "nowrap", boxShadow: "0 12px 0 rgba(0,0,0,0.3)" }}>YOURS</div>}
        </div>; })()}
      {/* crane magnet (v5 filler): rides a cable from the window bar, drops each value into its cell */}
      {MAGF && t < allAt && (() => { const mx = aim[0], my = aim[1] - TBL.row / 2 - 30, top = TBL.win[1] + 64;
        const drop = order.find((o) => t >= o[0] - 3 * F && t < o[0]);
        return <>
          <svg data-clawd="prop" width={90} height={my - top + 44} style={{ position: "absolute", left: mx - 45, top, overflow: "visible", opacity: winOp }}>
            <rect x={42} y={0} width={6} height={my - top - 2} fill="#2A3A40" />
            <path d={`M 5 ${my - top} h 80 v 40 h -24 v -18 h -32 v 18 h -24 Z`} fill="#C9461A" stroke={TEAL_D} strokeWidth={4} />
            <rect x={5} y={my - top + 30} width={24} height={10} fill="#D9D9D9" /><rect x={61} y={my - top + 30} width={24} height={10} fill="#D9D9D9" />
          </svg>
          {drop && <div data-clawd="prop" style={{ position: "absolute", left: mx - 22, top: my + 40 + (t - drop[0] + 3 * F) / (3 * F) * 30, width: 44, height: 22, borderRadius: 6, background: FC_ORANGE, border: `3px solid ${TEAL_D}` }} />}
          <svg data-clawd="prop" width={70} height={90} viewBox="0 0 7 9" shapeRendering="crispEdges" style={{ position: "absolute", left: POS_A + 11 * U1 + 6, top: FLOOR - 90, opacity: winOp }}>
            <rect x={0} y={4} width={7} height={5} fill={TEAL_D} /><rect x={1} y={5} width={2} height={1} fill={FC_ORANGE} /><rect x={4} y={5} width={2} height={1} fill="#3DB36B" />
            <rect x={3} y={0} width={1} height={4} fill="#9AA3A6" /><rect x={2} y={0} width={3} height={2} fill={RUST} />
          </svg>
        </>; })()}
      {sprayOn && [...Array(9)].map((_, i) => {
        const u = ((t * 6 + i / 9) % 1), mx = (tip[0] + aim[0]) / 2, my = Math.min(tip[1], aim[1]) - 50;
        const x = (1 - u) * (1 - u) * tip[0] + 2 * (1 - u) * u * mx + u * u * aim[0], y = (1 - u) * (1 - u) * tip[1] + 2 * (1 - u) * u * my + u * u * aim[1];
        return <div key={"w" + i} data-clawd="prop" style={{ position: "absolute", left: x - 7, top: y - 7, width: 14, height: 14, background: i % 3 ? FC_ORANGE : "#FFD2BC", border: `2px solid ${TEAL_D}` }} />;
      })}
      {/* box front, over the dropped rows; the YOURS imprint lands on it */}
      {t >= allAt && !VAULT && <div data-clawd="prop" style={{ position: "absolute", left: BOX.x + shake, top: BOX.y, transform: `scale(${boxScale})`, transformOrigin: "50% 100%", width: BOX.w, height: BOX.h, background: "#C98B4E", border: "5px solid #7A4E24", boxSizing: "border-box", borderRadius: 8, opacity: clamp(boxE * 2),
        boxShadow: "inset 0 12px 0 #B97A3F, 0 12px 24px rgba(0,0,0,0.35)" }}>
        <div style={{ position: "absolute", left: BOX.w / 2 - 40, top: 0, width: 70, height: flaps > 0.9 ? BOX.h - 10 : 0, background: "rgba(232,210,170,0.55)" }} />
        {inked && <div style={{ position: "absolute", left: "50%", top: "50%", transform: `translate(-50%, -50%) rotate(-6deg) scale(${1.2 - 0.2 * ink})`, ...HEAVY, fontSize: E.font, lineHeight: 1, color: RUST,
          border: `11px solid ${RUST}`, borderRadius: 18, padding: "8px 26px 14px", opacity: Math.min(1, ink * 3), whiteSpace: "nowrap", background: "rgba(201,139,78,0.0)" }}>YOURS</div>}
      </div>}
      {spraying && <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        <path data-clawd="prop" d={hoseD} fill="none" stroke="#8E2E0A" strokeWidth={17 * Math.sqrt(U1 / 5)} strokeLinecap="round" />
        <path d={hoseD} fill="none" stroke={FC_ORANGE} strokeWidth={12 * Math.sqrt(U1 / 5)} strokeLinecap="round" />
        <g data-clawd="prop" transform={`translate(${claw[0]} ${claw[1]}) rotate(${ang * 180 / Math.PI})`}>
          <rect x={-12} y={-18 * U} width={24} height={14} fill={TEAL_D} /><rect x={-14} y={-18 * U + 14} width={28} height={36} fill="#D9A441" /><rect x={-14} y={-18 * U + 14} width={8} height={36} fill="#F2CF7A" />
          <rect x={-10} y={-18 * U + 50} width={20} height={40} fill={FC_ORANGE} />
        </g>
      </svg>}
      {pl.visible && <>
        <Dust track={track} t={t} toBox={tb} u={U} />
        <ClawdSprite x={pl.x} y={pl.y} gy={pl.gy} air={pl.air} u={U} pose={pose} uniform="firecrawl" id="fc" />
      </>}
      {stOn && sk > 0.05 && <Stamp x={st[0]} y={st[1]} rot={sRot} k={sk} />}
      {t >= yourAt && t < yourAt + 0.25 && [...Array(10)].map((_, i) => {
        const u = (t - yourAt) / 0.25, a = (i / 10) * Math.PI * 2;
        return <div key={"b" + i} data-clawd="prop" style={{ position: "absolute", left: face[0] + Math.cos(a) * (BOX.w / 2 + 10 * u) - 7, top: face[1] + Math.sin(a) * (BOX.h * 0.36 + 15 * u) - 7, width: 14, height: 14, background: INK, border: `2px solid ${TEAL_D}`, opacity: 1 - u }} />;
      })}
    </div>
  );
}) as React.FC<CustomProps>;
