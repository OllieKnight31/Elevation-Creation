// Reel 95 v3, s06 row 20b (2026-12-11, fc_): "and firecrawl pulls everything off that page." THE VACUUM.
// The REAL firecrawl.dev hero stays whole (presentwin) and steps aside to the left on "and". Firefighter Clawd hauls a big
// pixel vacuum cleaner with a clear bag on top; on "pulls" he aims the wand and hoovers the page: each real piece (headline,
// button, nav links) is ripped off (a dashed hole stays) and sucked down the wand, and lands inside the clear bag as a labelled
// card, the bag puffing up each time. On "page" the bag is full and he fist pumps.
// props: linkAt, andAt, fcAt, pullsAt, pageAt, until, from, chunks [t,t,t], cw
import React from "react";
import { getLength, getPointAtLength } from "@remotion/paths";
import { CustomProps } from "../../src/Section";
import { BODY, TEAL_D, popT } from "../../kit";
import { PresentWinView, presentFit } from "../_shared/presentwin";
import { ClaudeWinView } from "../_shared/claudewin";
import { ClawdSprite, Dust, placeClawd, Seg, P } from "../_shared/clawd";
import { FC_PIECES, PieceCard, CARD_H, FC_ORANGE } from "./fc_hose";

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ioe = (p: number) => { p = clamp(p); return p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2; };
const F = 1 / 30;
const HERO = { src: "reels/95/assets/fc_site_hero.jpg", sw: 2560, sh: 1992 };
const BOX0 = [50, 240, 980, 590], BOX1 = [55, 240, 500, 461];
const U = 7, FEET = { x: 596, y: 818 };
const BAG = { x: 700, y: 258, w: 318, h: 462 }, BODYV = { x: 690, y: 726, w: 338, h: 92 };
const SC = 0.74;

export const Vacuum: React.FC<{ bag: typeof BAG; body: typeof BODYV; puff: number }> = ({ bag, body, puff }) => (
  <>
    <div data-clawd="prop" style={{ position: "absolute", left: bag.x, top: bag.y, width: bag.w, height: bag.h, borderRadius: 40, border: `6px solid ${TEAL_D}`, boxSizing: "border-box",
      background: "rgba(220,236,240,0.30)", boxShadow: "inset 0 0 0 4px rgba(255,255,255,0.5)", transform: `scale(${1 + 0.03 * puff})`, transformOrigin: "50% 100%" }}>
      <div style={{ position: "absolute", left: 18, top: 14, width: 26, height: bag.h * 0.6, borderRadius: 13, background: "rgba(255,255,255,0.45)" }} />
    </div>
    <svg data-clawd="prop" width={body.w} height={body.h} viewBox="0 0 34 9" shapeRendering="crispEdges" style={{ position: "absolute", left: body.x, top: body.y }}>
      <rect x={1} y={0} width={32} height={7} fill={FC_ORANGE} /><rect x={1} y={0} width={32} height={1} fill="#FF8A55" /><rect x={1} y={6} width={32} height={1} fill="#B8400E" />
      <rect x={4} y={2} width={8} height={3} fill={TEAL_D} /><rect x={5} y={3} width={2} height={1} fill="#3DB36B" />
      <rect x={3} y={7} width={4} height={2} fill={TEAL_D} /><rect x={27} y={7} width={4} height={2} fill={TEAL_D} />
    </svg>
  </>
);

export default (({ t, props: p }) => {
  const { linkAt, andAt, fcAt, pullsAt, pageAt } = p as Record<string, number>;
  const chunks: number[] = p.chunks;
  if (t < linkAt || t >= p.until) return null;
  const m = ioe((t - andAt) / 0.22);
  const box = BOX0.map((v, i) => v + (BOX1[i] - v) * m);
  const G = presentFit(box, HERO.sw, HERO.sh, 56);
  const toScr = (sx: number, sy: number): [number, number] => [G.x + sx * G.z, G.y + G.bar + sy * G.z];
  const track: Seg[] = [
    { t0: andAt, t1: fcAt + 0.2, kind: "run", from: [1000 - 12 * U, FEET.y, "card"], to: [FEET.x, FEET.y, "card"], dir: -1, mood: "excited" } as Seg,
    { t0: fcAt + 0.2, t1: pullsAt, kind: "hold", to: [FEET.x, FEET.y, "card"], mood: "smug", dir: -1 } as Seg,
    { t0: pullsAt, t1: pageAt, kind: "hold", pose: "haul", dir: -1, to: [FEET.x, FEET.y, "card"] } as Seg,
    { t0: pageAt, t1: p.until + 0.3, kind: "hold", pose: "fistpump", dir: 1, to: [FEET.x, FEET.y, "card"] } as Seg,
  ];
  const tb = (q: P): [number, number] => [q[0], q[1]];
  const pl = placeClawd(track, t, tb);
  const on = t >= fcAt + 0.2;
  const sucking = t >= pullsAt && t < pageAt;
  const claw: [number, number] = [pl.x - 11 * U, pl.y - 8 * U];
  const pageC = toScr(HERO.sw / 2, HERO.sh * 0.42);
  const ang = Math.atan2(pageC[0] - claw[0], -(pageC[1] - claw[1]));
  const L = 150, mouth: [number, number] = [claw[0] + Math.sin(ang) * L, claw[1] - Math.cos(ang) * L];
  const hoseD = `M ${claw[0]} ${claw[1]} C ${claw[0] + 40} ${claw[1] + 60}, ${BODYV.x - 60} ${BODYV.y + 70}, ${BODYV.x + 4} ${BODYV.y + 40}`;
  const puff = chunks.reduce((a, c) => a + (t >= c + 8 * F ? Math.max(0, 1 - (t - c - 8 * F) / 0.25) : 0), 0);
  const slotY: number[] = []; let yy = BAG.y + 24; CARD_H.forEach((h) => { slotY.push(yy); yy += h * SC + 8; });
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      {p.cw && t < linkAt + 5 * F && (() => { const f = ioe((t - linkAt) / (5 * F));
        return <div style={{ position: "absolute", inset: 0, opacity: 1 - f, transform: `scale(${1 - 0.08 * f})`, transformOrigin: "540px 535px" }}><ClaudeWinView t={t} p={p.cw} /></div>; })()}
      <PresentWinView t={t} p={{ at: linkAt, box, src: HERO.src, sw: HERO.sw, sh: HERO.sh, url: "firecrawl.dev", favicon: "firecrawl", enter: { from: p.from, dur: 5 * F } }} />
      {FC_PIECES.map((pc, k) => {
        const c0 = chunks[k]; if (t < c0) return null;
        const [x0, y0] = toScr(pc.region[0], pc.region[1]);
        return <div key={"h" + k} style={{ position: "absolute", left: x0, top: y0, width: pc.region[2] * G.z, height: pc.region[3] * G.z, background: "#F9F9F9", border: `2px dashed ${FC_ORANGE}`, borderRadius: 6, boxSizing: "border-box", opacity: clamp((t - c0) / (2 * F)) }} />;
      })}
      {t >= andAt && <Vacuum bag={BAG} body={BODYV} puff={puff} />}
      {/* the cards inside the clear bag */}
      {FC_PIECES.map((_, k) => {
        const inAt = chunks[k] + 8 * F; if (t < inAt) return null;
        const e = popT(t, inAt, 300, 13);
        return <PieceCard key={"b" + k} k={k} w={414} h={CARD_H[k]} style={{ left: BAG.x + (BAG.w - 414 * SC) / 2, top: slotY[k], transform: `scale(${SC * (0.5 + 0.5 * Math.min(e, 1.03))})`, transformOrigin: "0 0" }} />;
      })}
      {on && <svg width={1080} height={900} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><g data-clawd="prop">
        <path d={hoseD} fill="none" stroke={TEAL_D} strokeWidth={26} strokeLinecap="round" /><path d={hoseD} fill="none" stroke="#7A8C92" strokeWidth={18} strokeLinecap="round" />
        {chunks.map((c0, k) => { const u = (t - c0 - 4 * F) / (4 * F); if (u < 0 || u > 1) return null;
          const q = getPointAtLength(hoseD, getLength(hoseD) * ioe(u)); return <circle key={k} cx={q.x} cy={q.y} r={18} fill={FC_ORANGE} stroke={TEAL_D} strokeWidth={3} />; })}
        <line x1={claw[0]} y1={claw[1]} x2={mouth[0]} y2={mouth[1]} stroke="#B8C3C7" strokeWidth={16} strokeLinecap="round" />
        <g transform={`translate(${mouth[0]} ${mouth[1]}) rotate(${ang * 180 / Math.PI})`}><rect x={-34} y={-14} width={68} height={18} fill={TEAL_D} /><rect x={-30} y={-10} width={60} height={6} fill={FC_ORANGE} /></g>
      </g></svg>}
      {/* suction: pieces fly off the page into the wand */}
      {FC_PIECES.map((pc, k) => {
        const c0 = chunks[k], u = (t - c0) / (4 * F); if (u < 0 || u >= 1) return null;
        const [x0, y0] = toScr(pc.region[0] + pc.region[2] / 2, pc.region[1] + pc.region[3] / 2);
        const e = ioe(u);
        return <div key={"c" + k} data-clawd="prop" style={{ position: "absolute", left: x0 + (mouth[0] - x0) * e, top: y0 + (mouth[1] - y0) * e, transform: `translate(-50%, -50%) scale(${1 - 0.8 * e}) rotate(${(k - 1) * 14 * e}deg)`, ...BODY, fontSize: 26, color: TEAL_D, background: "#fff", border: `3px solid ${FC_ORANGE}`, borderRadius: 8, padding: "4px 10px", whiteSpace: "nowrap" }}>{pc.label}</div>;
      })}
      {sucking && [...Array(6)].map((_, i) => {
        const ph = ((t - pullsAt) * 3.4 + i / 6) % 1, sx = pageC[0] + Math.sin(i * 2.1) * 110 * (1 - ph), sy = pageC[1] + Math.cos(i * 1.3) * 80 * (1 - ph);
        return <div key={"s" + i} data-clawd="prop" style={{ position: "absolute", left: sx + (mouth[0] - sx) * ph - 5, top: sy + (mouth[1] - sy) * ph - 5, width: 10, height: 10, background: i % 2 ? FC_ORANGE : "#fff", border: `2px solid ${TEAL_D}`, opacity: Math.sin(Math.PI * ph) }} />;
      })}
      {pl.visible && t >= andAt && <>
        <Dust track={track} t={t} toBox={tb} u={U} />
        <ClawdSprite x={pl.x} y={pl.y} gy={pl.gy} air={pl.air} u={U} pose={pl.pose} uniform="firecrawl" id="fc" />
      </>}
    </div>
  );
}) as React.FC<CustomProps>;
