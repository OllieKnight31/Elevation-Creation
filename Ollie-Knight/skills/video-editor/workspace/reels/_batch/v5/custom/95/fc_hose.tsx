// Reel 95 s06 rows 20a/20b (2026-12-11, fix1211, fc_): "Give Claude a web address and firecrawl pulls everything off that page."
// The REAL firecrawl.dev hero is presented WHOLE (presentwin: grown out of the composer link chip, centred, nothing cropped).
// On "and" it steps aside to the left, still whole. Firefighter Clawd (Firecrawl uniform) runs in with a suction hose, aims the
// nozzle up at the page and on "pulls" the page's real content is sucked out piece by piece: each piece flies off the page into
// the nozzle (its spot on the page is left as an empty dashed hole), a bulge runs down the hose, and it pops out of the outlet
// as a neat labelled card in the stack on the right (HEADLINE, BUTTON, LINKS; the real text of fc_site_hero.jpg). On "page"
// the page is empty and he fist pumps.
// props: linkAt, andAt, pullsAt, pageAt, until, from [x, y, w, h] (composer rect the window grows out of), chunks [t, t, t]
import React from "react";
import { interpolate } from "remotion";
import { getLength, getPointAtLength } from "@remotion/paths";
import { CustomProps } from "../../src/Section";
import { BODY, HEAVY, INK, RUST, TEAL, TEAL_D, popT } from "../../kit";
import { PresentWinView, presentFit } from "../_shared/presentwin";
import { ClaudeWinView } from "../_shared/claudewin";
import { ClawdSprite, Dust, placeClawd, Seg, P } from "../_shared/clawd";

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ease = (p: number) => 1 - Math.pow(1 - clamp(p), 3);
const ioe = (p: number) => { p = clamp(p); return p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2; };
export const FC_ORANGE = "#FA5D19";
const HERO = { src: "reels/95/assets/fc_site_hero.jpg", sw: 2560, sh: 1992 };
const BOX0 = [50, 240, 980, 590], BOX1 = [55, 240, 520, 461];
// real content regions of fc_site_hero.jpg (source px) and the card each becomes
export const FC_PIECES = [
  { label: "HEADLINE", region: [591, 700, 1372, 226], text: "Knowledge infrastructure to make your agents smarter", kind: "text" },
  { label: "BUTTON", region: [930, 1130, 220, 76], text: "Start for free", kind: "button" },
  { label: "LINKS", region: [780, 200, 990, 56], text: "Pricing  Docs  Blog  Playground", kind: "text" },
];
export const CARD_H = [196, 124, 150];
// layouts: "split" (Ollie's v1 pick in the split panel), "screen" (the face dropped, the scene fills the safe area: x 35..1045,
// y 220..1340 for the action, nothing at x > 945 below y 1160), "mirror" (v4 re-stage: page on the right, cards on the left,
// Clawd slides down a fire pole)
type Lay = { box1: number[]; col: { x: number; w: number; y: number; gap: number }; cardH: number[]; outlet: { x: number; y: number }; feet: { x: number; y: number };
  U: number; NU: number; from: number[]; hose: number[]; bulge: number; cut: boolean; pole?: boolean; fs: number };
const LAYS: Record<string, Lay> = {
  split: { box1: [55, 240, 520, 461], col: { x: 598, w: 414, y: 252, gap: 8 }, cardH: CARD_H, outlet: { x: 812, y: 818 }, feet: { x: 330, y: 818 }, U: 8, NU: 6,
    from: [920, 818], hose: [28, 20], bulge: 21, cut: false, fs: 1 },
  // fixpass1211: u 12 -> 11 and feet 185 -> 198 (landing squash and fist pump stay right of x 35); cards 345..945 -> 350..925 (pop overshoot clear of the button column)
  screen: { box1: [140, 232, 800, 616], col: { x: 350, w: 575, y: 872, gap: 8 }, cardH: [150, 108, 112], outlet: { x: 800, y: 1336 }, feet: { x: 198, y: 1336 }, U: 11, NU: 8,
    from: [780, 1336], hose: [40, 30], bulge: 30, cut: true, fs: 1 },
  mirror: { box1: [505, 240, 520, 461], col: { x: 62, w: 414, y: 252, gap: 8 }, cardH: CARD_H, outlet: { x: 270, y: 818 }, feet: { x: 760, y: 818 }, U: 8, NU: 6,
    from: [760, 470], hose: [28, 20], bulge: 21, cut: false, pole: true, fs: 1 },
};

export const PieceCard: React.FC<{ k: number; w: number; h: number; style?: React.CSSProperties; flash?: number }> = ({ k, w, h, style, flash = 0 }) => {
  const pc = FC_PIECES[k];
  return (
    <div data-clawd="prop" style={{ position: "absolute", width: w, height: h, borderRadius: 16, background: "#FFFFFF", boxSizing: "border-box",
      borderLeft: `10px solid ${FC_ORANGE}`, boxShadow: `0 10px 24px rgba(0,0,0,0.35), 0 0 0 ${4 * flash}px ${FC_ORANGE}`, padding: "16px 20px 0 22px", ...style }}>
      <div style={{ display: "inline-block", ...HEAVY, fontSize: 24, color: INK, background: RUST, borderRadius: 8, padding: "3px 12px 4px", letterSpacing: 1 }}>{pc.label}</div>
      {pc.kind === "button"
        ? <div style={{ marginTop: 14 }}><span style={{ display: "inline-block", ...BODY, fontSize: 34, color: "#fff", background: FC_ORANGE, borderRadius: 12, padding: "6px 22px 9px" }}>{pc.text}</span></div>
        : <div style={{ marginTop: 10, ...BODY, fontSize: 34, lineHeight: 1.16, color: TEAL_D, wordSpacing: pc.label === "LINKS" ? 10 : undefined }}>{pc.text}</div>}
    </div>
  );
};

const Nozzle: React.FC<{ x: number; y: number; ang: number; kick: number; NU: number }> = ({ x, y, ang, kick, NU }) => (
  // brass nozzle on a red hose end; drawn on a 1 unit pixel grid, pointing along -y then rotated to `ang` (deg, 0 = up)
  <svg data-clawd="prop" width={14 * NU} height={22 * NU} viewBox="0 0 14 22" shapeRendering="crispEdges"
    style={{ position: "absolute", left: x - 7 * NU, top: y - 20 * NU, overflow: "visible", transform: `rotate(${ang}deg) translateY(${kick}px)`, transformOrigin: `${7 * NU}px ${20 * NU}px` }}>
    <rect x={2} y={0} width={10} height={3} fill={TEAL_D} /><rect x={3} y={1} width={8} height={1} fill="#3A3A3A" />
    <rect x={3} y={3} width={8} height={6} fill="#D9A441" /><rect x={3} y={3} width={2} height={6} fill="#F2CF7A" /><rect x={9} y={3} width={2} height={6} fill="#A87A25" />
    <rect x={4} y={9} width={6} height={5} fill="#C08D33" /><rect x={4} y={9} width={1} height={5} fill="#F2CF7A" />
    <rect x={4} y={14} width={6} height={8} fill={FC_ORANGE} /><rect x={4} y={14} width={1} height={8} fill="#FF8A55" /><rect x={9} y={14} width={1} height={8} fill="#B8400E" />
  </svg>
);

export default (({ t, props: p }) => {
  const L = LAYS[p.layout ?? "split"];
  const { col: COL, outlet: OUTLET, feet: FEET, U, NU } = L, CH = L.cardH;
  const linkAt: number = p.linkAt, andAt: number = p.andAt, pullsAt: number = p.pullsAt, pageAt: number = p.pageAt;
  const chunks: number[] = p.chunks ?? [pullsAt, pullsAt + 5 / 30, pullsAt + 10 / 30];
  if (t < linkAt || t >= p.until) return null;
  // page box: centred whole page, then (on "and") it steps aside to the left, still whole
  const fcAt: number = p.fcAt ?? andAt;
  const m = L.cut ? (t >= andAt ? 1 : 0) : ioe((t - fcAt) / 0.25);
  const box = BOX0.map((v, i) => v + (L.box1[i] - v) * m);
  const G = presentFit(box, HERO.sw, HERO.sh, 56);
  const toScr = (sx: number, sy: number): [number, number] => [G.x + sx * G.z, G.y + G.bar + sy * G.z];
  // Clawd
  const track: Seg[] = [
    { t0: fcAt, t1: fcAt + 0.27, kind: "jump", from: [L.from[0], L.from[1], "card"], to: [FEET.x, FEET.y, "card"], h: L.pole ? 0 : 70, mood: "excited" } as Seg,
    { t0: fcAt + 0.27, t1: pullsAt, kind: "hold", to: [FEET.x, FEET.y, "card"], mood: "excited", emote: "exclaim", emoteDur: 0.25 } as Seg,
    { t0: pullsAt, t1: pageAt, kind: "hold", to: [FEET.x, FEET.y, "card"], mood: "strain", emote: "sweat", flush: 0.3 } as Seg,
    { t0: pageAt, t1: p.until + 0.3, kind: "hold", pose: "fistpump", dir: 1, to: [FEET.x, FEET.y, "card"] } as Seg,
  ];
  const tb = (q: P): [number, number] => [q[0], q[1]];
  const pl = placeClawd(track, t, tb);
  const sucking = t >= pullsAt && t < pageAt;
  const shake = sucking ? Math.sin(t * 90) * 2 : 0;
  const landed = t >= fcAt + 0.27;
  // nozzle aims at the page centre while sucking
  const pageC = toScr(HERO.sw / 2, HERO.sh / 2);
  const side = OUTLET.x >= FEET.x ? 1 : -1;
  const claw: [number, number] = [pl.x + side * 11 * U + shake, pl.y - 7.5 * U + pl.pose.dy * U];
  const ang = Math.atan2(pageC[0] - claw[0], -(pageC[1] - claw[1])) * 180 / Math.PI;
  const tip: [number, number] = [claw[0] + Math.sin(ang * Math.PI / 180) * 20 * NU, claw[1] - Math.cos(ang * Math.PI / 180) * 20 * NU];
  // hose: from the claw down to the floor and along it to the outlet under the card stack
  const sd = side, fy = FEET.y - 14;
  const hoseD = `M ${claw[0]} ${claw[1]} C ${claw[0] + sd * 40} ${claw[1] + 30}, ${claw[0] + sd * 40} ${fy}, ${claw[0] + sd * 90} ${fy} L ${OUTLET.x - sd * 90} ${fy} C ${OUTLET.x - sd * 40} ${fy}, ${OUTLET.x - sd * 24} ${fy - 6}, ${OUTLET.x - sd * 18} ${OUTLET.y - 34}`;
  const hoseOn = landed ? 1 : 0;
  // card slots (top-down)
  const slotY: number[] = []; let yy = COL.y; CH.forEach((h) => { slotY.push(yy); yy += h + COL.gap; });
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      {p.cw && t < linkAt + 5 / 30 && (() => { const f = ioe((t - linkAt) / (5 / 30));
        return <div style={{ position: "absolute", inset: 0, opacity: 1 - f, transform: `scale(${1 - 0.08 * f})`, transformOrigin: "540px 535px" }}><ClaudeWinView t={t} p={p.cw} /></div>; })()}
      <PresentWinView t={t} p={{ at: linkAt, box, src: HERO.src, sw: HERO.sw, sh: HERO.sh, url: "firecrawl.dev", favicon: "firecrawl", enter: { from: p.from, dur: 5 / 30 } }} />
      {/* holes left where each piece was pulled off the page */}
      {FC_PIECES.map((pc, k) => {
        const c0 = chunks[k]; if (t < c0) return null;
        const [x0, y0] = toScr(pc.region[0], pc.region[1]); const w = pc.region[2] * G.z, h = pc.region[3] * G.z;
        const e = clamp((t - c0) / (2 / 30));
        return <div key={"h" + k} style={{ position: "absolute", left: x0, top: y0, width: w, height: h, background: "#F9F9F9", border: `2px dashed ${FC_ORANGE}`, borderRadius: 6, boxSizing: "border-box", opacity: e }} />;
      })}
      {/* the outlet the cards pop out of */}
      {hoseOn > 0 && (
        <svg data-clawd="prop" width={128} height={40} viewBox="0 0 16 5" shapeRendering="crispEdges" style={{ position: "absolute", left: OUTLET.x - 64, top: OUTLET.y - 40 }}>
          <rect x={0} y={0} width={16} height={2} fill={FC_ORANGE} /><rect x={0} y={0} width={16} height={1} fill="#FF8A55" /><rect x={2} y={2} width={12} height={3} fill={TEAL_D} /><rect x={3} y={2} width={10} height={1} fill="#3A3A3A" />
        </svg>
      )}
      {hoseOn > 0 && (
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", pointerEvents: "none" }}>
          <path data-clawd="prop" d={hoseD} fill="none" stroke="#8E2E0A" strokeWidth={L.hose[0]} strokeLinecap="round" />
          <path d={hoseD} fill="none" stroke={FC_ORANGE} strokeWidth={L.hose[1]} strokeLinecap="round" />
          {/* a bulge runs down the hose for each piece */}
          {chunks.map((c0, k) => {
            const u = (t - c0 - 4 / 30) / (5 / 30); if (u < 0 || u > 1) return null;
            const pt = getPointAtLength(hoseD, getLength(hoseD) * ioe(u));
            return <circle data-clawd="prop" key={k} cx={pt.x} cy={pt.y} r={L.bulge} fill={FC_ORANGE} stroke="#8E2E0A" strokeWidth={3} />;
          })}
        </svg>
      )}
      {/* suction streaks from the page into the nozzle */}
      {sucking && [...Array(7)].map((_, i) => {
        const ph = ((t - pullsAt) * 3.2 + i / 7) % 1;
        const sx = pageC[0] + Math.sin(i * 2.3) * 120 * (1 - ph), sy = pageC[1] + 40 + Math.cos(i * 1.7) * 60 * (1 - ph);
        const x = sx + (tip[0] - sx) * ph, y = sy + (tip[1] - sy) * ph;
        return <div key={"s" + i} data-clawd="prop" style={{ position: "absolute", left: x - 5, top: y - 5, width: 10, height: 10, background: i % 2 ? FC_ORANGE : "#FFFFFF", border: `2px solid ${TEAL_D}`, opacity: 0.85 * Math.sin(Math.PI * ph) }} />;
      })}
      {/* each real piece flies off the page into the nozzle */}
      {FC_PIECES.map((pc, k) => {
        const c0 = chunks[k], u = (t - c0) / (4 / 30); if (u < 0 || u >= 1) return null;
        const [x0, y0] = toScr(pc.region[0] + pc.region[2] / 2, pc.region[1] + pc.region[3] / 2);
        const e = ioe(u), x = x0 + (tip[0] - x0) * e, y = y0 + (tip[1] - y0) * e, s = 1 - 0.85 * e;
        return <div key={"c" + k} data-clawd="prop" style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${s}) rotate(${(k - 1) * 8 * e}deg)`, ...BODY, fontSize: 26, color: TEAL_D, background: "#fff", border: `3px solid ${FC_ORANGE}`, borderRadius: 8, padding: "4px 10px", whiteSpace: "nowrap" }}>{pc.label}</div>;
      })}
      {/* the cards pop out of the outlet and stack up neatly on the right */}
      {FC_PIECES.map((pc, k) => {
        const out = chunks[k] + 9 / 30; if (t < out) return null;
        const e = popT(t, out, 240, 15), fly = ioe((t - out) / (5 / 30));
        const tx = COL.x, ty = slotY[k], sx0 = OUTLET.x - COL.w / 2, sy0 = OUTLET.y - 40 - CH[k];
        const x = sx0 + (tx - sx0) * fly, y = sy0 + (ty - sy0) * fly, sc = interpolate(e, [0, 1], [0.2, 1]);
        const flash = clamp(1 - (t - out - 5 / 30) / 0.2);
        return <PieceCard key={"k" + k} k={k} w={COL.w} h={CH[k]} flash={flash} style={{ left: x, top: y, transform: `scale(${sc})`, transformOrigin: "50% 100%" }} />;
      })}
      {L.pole && t < pullsAt && <svg data-clawd="prop" width={14} height={FEET.y - 244} style={{ position: "absolute", left: FEET.x - 7 - 6 * U, top: 242, opacity: clamp(1 - (t - fcAt - 0.6) / 0.15) }}>
        <rect x={2} y={0} width={10} height={FEET.y - 244} fill="#D9A441" /><rect x={2} y={0} width={3} height={FEET.y - 244} fill="#F2CF7A" /></svg>}
      {/* Clawd, his nozzle in his claw */}
      {pl.visible && <>
        <Dust track={track} t={t} toBox={tb} u={U} />
        <ClawdSprite x={pl.x + shake} y={pl.y} gy={pl.gy} air={pl.air} u={U} pose={pl.pose} uniform="firecrawl" id="fc" />
        {landed && <Nozzle x={claw[0]} y={claw[1]} ang={ang} NU={NU} kick={sucking ? Math.sin(t * 70) * 2 : 0} />}
      </>}
    </div>
  );
}) as React.FC<CustomProps>;
