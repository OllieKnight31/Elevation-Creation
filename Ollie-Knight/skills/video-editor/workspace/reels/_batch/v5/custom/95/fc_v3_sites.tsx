// Reel 95 v3, s07 rows 22 to 24 (2026-12-11, fc_), SCREEN mode (face dropped): "So competitors pages, price lists and reviews,
// all data becomes your own." THE VACUUM, part two.
// On "competitors" six rebuilt competitor pages drop in: three pricing pages (real URL, plan and price) over three Trustpilot pages
// (real TrustScore and review count; ASSETS.md lines 153 to 158). On "price" Clawd hoovers the three prices off their pages
// (each leaves a dashed hole) and they land in the clear bag as labelled cards; on "reviews" the three scores follow. On "all"
// the pages fade, the vacuum lifts and tips the bag over a treasure chest and the six cards pour in; the lid slams on "becomes";
// on "your" he snaps a padlock on and a big YOURS plaque lands on the chest; on "own" he hoorays.
// props: at, until, compAt, priceAt, revAt, allAt, becomesAt, yourAt, ownAt
import React from "react";
import { getLength, getPointAtLength } from "@remotion/paths";
import { CustomProps } from "../../src/Section";
import { BODY, HEAVY, INK, RUST, TEAL_D, popT } from "../../kit";
import { ClawdSprite, Dust, placeClawd, Seg, P } from "../_shared/clawd";
import { FC_ORANGE } from "./fc_hose";
import { COMP_ROWS, TpStar } from "./fc_v2_yank";
import { Vacuum } from "./fc_v3_vac";

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ioe = (p: number) => { p = clamp(p); return p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2; };
const F = 1 / 30;
const WIN = { w: 312, h: 206, x: (k: number) => 45 + k * 322, y: [236, 458] };
// fixpass1211: bag, body and chest pulled 8 to 14 px left and the chest 18 px narrower so puff, pop and the open lid stay clear of the button column
const BAG = { x: 552, y: 700, w: 380, h: 540 }, BODYV = { x: 537, y: 1250, w: 395, h: 84 };
const CHEST = { x: 356, y: 1004, w: 552, h: 330 };
const LIFT = 330;   // fixpass1211: the pour lifts the bag 330 px and tips it 20 deg (was 560 px and a 180 deg flip that swung off the frame)
const U = 12, FEET = { x: 200, y: 1334 };
const names = ["Buffer", "Later", "Hootsuite"];

const MiniWin: React.FC<{ url: string; path: string; children: React.ReactNode; style: React.CSSProperties }> = ({ url, path, children, style }) => (
  <div style={{ position: "absolute", width: WIN.w, height: WIN.h, borderRadius: 16, overflow: "hidden", background: "#fff", boxShadow: "0 12px 26px rgba(0,0,0,0.4)", ...style }}>
    <div style={{ height: 46, background: "#16262C", display: "flex", alignItems: "center", gap: 6, padding: "0 12px" }}>
      {["#E2574C", "#E8B04A", "#3DB36B"].map((c) => <div key={c} style={{ width: 10, height: 10, borderRadius: 5, background: c }} />)}
      <div style={{ marginLeft: 6, flex: 1, minWidth: 0, height: 30, borderRadius: 15, background: TEAL_D, display: "flex", alignItems: "center", padding: "0 12px", ...BODY, fontSize: 19, color: INK, whiteSpace: "nowrap", overflow: "hidden" }}>{url}<span style={{ opacity: 0.55 }}>{path}</span></div>
    </div>
    <div style={{ position: "relative", height: WIN.h - 46 }}>{children}</div>
  </div>
);

const BagCard: React.FC<{ k: number; style: React.CSSProperties }> = ({ k, style }) => {
  const r = COMP_ROWS[k % 3], rev = k >= 3;
  return (
    <div data-clawd="prop" style={{ position: "absolute", width: 340, height: 70, borderRadius: 12, background: "#fff", borderLeft: `9px solid ${rev ? "#00B67A" : FC_ORANGE}`, boxSizing: "border-box",
      boxShadow: "0 6px 14px rgba(0,0,0,0.3)", display: "flex", alignItems: "center", gap: 12, padding: "0 16px", ...style }}>
      <div style={{ ...BODY, fontSize: 24, color: "#5A6A70", width: 130, whiteSpace: "nowrap" }}>{names[k % 3]}</div>
      {rev ? <><TpStar s={26} /><div style={{ ...BODY, fontSize: 28, color: TEAL_D, whiteSpace: "nowrap" }}>{r.score} <span style={{ color: "#7D8C90" }}>({r.n})</span></div></>
        : <div style={{ ...BODY, fontSize: 34, color: TEAL_D }}>{r.price}</div>}
    </div>
  );
};

export default (({ t, props: p }) => {
  const { at, compAt, priceAt, revAt, allAt, becomesAt, yourAt, ownAt } = p as Record<string, number>;
  if (t < at || t >= p.until) return null;
  const pull = [0, 1, 2].map((k) => priceAt + k * 4 * F).concat([0, 1, 2].map((k) => revAt + k * 4 * F));
  const spot = (k: number): [number, number] => k < 3 ? [WIN.x(k) + 116, WIN.y[0] + 46 + 104] : [WIN.x(k - 3) + 120, WIN.y[1] + 46 + 70];
  const lockAt = yourAt - 3 * F;
  const track: Seg[] = [
    { t0: at, t1: compAt, kind: "hold", to: [FEET.x, FEET.y, "card"], mood: "excited", dir: 1 } as Seg,
    { t0: compAt, t1: priceAt, kind: "hold", to: [FEET.x, FEET.y, "card"], mood: "smug", dir: 1 } as Seg,
    { t0: priceAt, t1: allAt, kind: "hold", pose: "haul", dir: -1, to: [FEET.x, FEET.y, "card"] } as Seg,
    { t0: allAt, t1: lockAt, kind: "hold", to: [FEET.x, FEET.y, "card"], mood: "excited", dir: 1 } as Seg,
    { t0: lockAt, t1: yourAt, kind: "jump", from: [FEET.x, FEET.y, "card"], to: [FEET.x + 40, FEET.y, "card"], h: 40, stomp: true } as Seg,
    { t0: yourAt, t1: ownAt, kind: "hold", pose: "press", dir: 1, to: [FEET.x + 40, FEET.y, "card"] } as Seg,
    { t0: ownAt, t1: p.until + 0.3, kind: "hold", pose: "hooray", to: [FEET.x + 40, FEET.y, "card"] } as Seg,
  ];
  const tb = (q: P): [number, number] => [q[0], q[1]];
  const pl = placeClawd(track, t, tb);
  // wand aims at the next spot to hoover
  const nextK = pull.findIndex((c) => c + 2 * F > t), cur = nextK < 0 ? 5 : nextK;
  const claw: [number, number] = [pl.x + 11 * U, pl.y - 8 * U];
  const aim = spot(cur);
  const ang = Math.atan2(aim[0] - claw[0], -(aim[1] - claw[1]));
  const mouth: [number, number] = [claw[0] + Math.sin(ang) * 230, claw[1] - Math.cos(ang) * 230];
  const vacOn = t < allAt;
  const hoseD = `M ${claw[0]} ${claw[1]} C ${claw[0] + 60} ${claw[1] + 80}, ${BODYV.x - 80} ${BODYV.y + 70}, ${BODYV.x + 6} ${BODYV.y + 36}`;
  const puff = pull.reduce((a, c) => a + (t >= c + 8 * F ? Math.max(0, 1 - (t - c - 8 * F) / 0.25) : 0), 0);
  // the pour: the bag lifts and turns over the chest
  const lift = ioe((t - allAt) / (5 * F)), fade = 1 - clamp((t - allAt) / (4 * F));
  const lid = ioe((t - becomesAt - 2 * F) / (4 * F));
  const shake = t >= yourAt && t < yourAt + 0.2 ? Math.sin((t - yourAt) * 80) * 6 : 0;
  const plate = t >= yourAt ? popT(t, yourAt, 420, 11) : 0;
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      {/* the six competitor pages */}
      {fade > 0 && COMP_ROWS.map((R, k) => [0, 1].map((row) => {
        const a = compAt + k * 6 * F + row * 2 * F; if (t < a) return null;
        const e = popT(t, a, 300, 14), id = k + row * 3, hole = t >= pull[id];
        return (
          <MiniWin key={`${k}-${row}`} url={row ? "trustpilot.com" : R.host} path={row ? `/review/${R.host}` : R.path} style={{ left: WIN.x(k), top: WIN.y[row], transform: `scale(${0.7 + 0.3 * e})`, opacity: clamp(e * 2) * fade }}>
            {row === 0 ? <div style={{ padding: "14px 20px" }}>
                <div style={{ ...BODY, fontSize: 28, color: "#5A6A70" }}>{R.plan}</div>
                <div style={{ ...HEAVY, fontSize: R.price.length > 9 ? 31 : 42, color: TEAL_D, textTransform: "none", letterSpacing: -1, whiteSpace: "nowrap", opacity: hole ? 0 : 1 }}>{R.price}</div>
                {hole && <div style={{ position: "absolute", left: 18, top: 56, width: 250, height: 52, border: `3px dashed ${FC_ORANGE}`, borderRadius: 8 }} />}
              </div>
              : <div style={{ padding: "16px 20px", display: "flex", alignItems: "center", gap: 14 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, opacity: hole ? 0 : 1 }}><TpStar s={46} /><div style={{ ...HEAVY, fontSize: 52, color: TEAL_D }}>{R.score}</div></div>
                <div style={{ ...BODY, fontSize: 26, color: "#5A6A70", opacity: hole ? 0 : 1 }}>{R.n} reviews</div>
                {hole && <div style={{ position: "absolute", left: 18, top: 12, width: 270, height: 110, border: `3px dashed #00B67A`, borderRadius: 8 }} />}
              </div>}
          </MiniWin>);
      }))}
      {/* the chest (from "all") */}
      {t >= allAt && (() => { const e = popT(t, allAt, 240, 15);
        return <div style={{ position: "absolute", inset: 0, transform: `translateX(${shake}px) scale(${0.85 + 0.15 * e})`, transformOrigin: `${CHEST.x + CHEST.w / 2}px ${CHEST.y + CHEST.h}px`, opacity: clamp(e * 2) }}>
          <div style={{ position: "absolute", left: CHEST.x + 10, top: CHEST.y - 30, width: CHEST.w - 20, height: 40, background: "#3A2010", borderRadius: 8 }} />
        </div>; })()}
      {/* cards: in the bag while hoovering, then poured into the chest */}
      {[0, 1, 2, 3, 4, 5].map((k) => {
        const inAt = pull[k] + 8 * F; if (t < inAt) return null;
        const e = popT(t, inAt, 300, 13);
        const bx = BAG.x + 20, by = BAG.y + 30 + k * 78;
        const pourAt = allAt + (4 + k) * F, u = ioe((t - pourAt) / (3 * F));
        if (u >= 1) return null;
        const rx = bx, ry = by - LIFT * lift;
        const x = rx + (CHEST.x + 115 - rx) * u, y = ry + (CHEST.y - 40 - ry) * u;
        return <BagCard key={k} k={k} style={{ left: x, top: y, transform: `scale(${(0.5 + 0.5 * e) * (1 - 0.3 * u)}) rotate(${(k - 2.5) * 6 * u}deg)`, transformOrigin: "0 0" }} />;
      })}
      {/* the vacuum: bag + body; lifts and turns the bag over the chest on "all" */}
      {t < allAt + 10 * F && <div style={{ position: "absolute", inset: 0, transform: `translateY(${-LIFT * lift}px) rotate(${20 * ioe((lift - 0.5) / 0.5)}deg)`, transformOrigin: `${BAG.x + BAG.w / 2}px ${BAG.y + BAG.h / 2}px`, opacity: 1 - clamp((t - allAt - 7 * F) / (3 * F)) }}>
        <Vacuum bag={BAG} body={BODYV} puff={puff} />
      </div>}
      {/* chest front, lid and the YOURS plaque */}
      {t >= allAt && (() => { const e = popT(t, allAt, 240, 15);
        return <div style={{ position: "absolute", inset: 0, transform: `translateX(${shake}px) scale(${0.85 + 0.15 * e})`, transformOrigin: `${CHEST.x + CHEST.w / 2}px ${CHEST.y + CHEST.h}px`, opacity: clamp(e * 2) }}>
          <div data-clawd="prop" style={{ position: "absolute", left: CHEST.x, top: CHEST.y, width: CHEST.w, height: CHEST.h, background: "#8A5A34", border: `7px solid ${TEAL_D}`, boxSizing: "border-box", borderRadius: 14,
            boxShadow: "inset 0 0 0 12px #A8744A, 0 14px 30px rgba(0,0,0,0.4)" }}>
            {[0.22, 0.78].map((f) => <div key={f} style={{ position: "absolute", left: CHEST.w * f - 18, top: 0, width: 36, height: "100%", background: "#D9A441" }} />)}
          </div>
          <div data-clawd="prop" style={{ position: "absolute", left: CHEST.x - 6, top: CHEST.y - 92, width: CHEST.w + 12, height: 96, background: "#9A6A40", border: `7px solid ${TEAL_D}`, boxSizing: "border-box", borderRadius: "40px 40px 6px 6px",
            transform: `perspective(1400px) rotateX(${-115 * (1 - lid)}deg)`, transformOrigin: "50% 100%" }} />
          {plate > 0.01 && <div data-clawd="prop" style={{ position: "absolute", left: CHEST.x + CHEST.w / 2, top: CHEST.y + 110, transform: `translate(-50%, ${(1 - plate) * -120}px) rotate(-4deg) scale(${0.8 + 0.2 * plate})`, ...HEAVY, fontSize: 112, lineHeight: 1, color: INK, background: RUST,
            border: `8px solid #D9A441`, borderRadius: 18, padding: "12px 32px 16px", whiteSpace: "nowrap", boxShadow: "0 10px 0 rgba(0,0,0,0.35)" }}>YOURS</div>}
          {plate > 0.01 && <svg data-clawd="prop" width={90} height={100} viewBox="0 0 9 10" shapeRendering="crispEdges" style={{ position: "absolute", left: CHEST.x + CHEST.w / 2 - 45, top: CHEST.y - 54 }}>
            <rect x={2} y={0} width={5} height={2} fill="#9AA3A6" /><rect x={1} y={1} width={2} height={4} fill="#9AA3A6" /><rect x={6} y={1} width={2} height={4} fill="#9AA3A6" />
            <rect x={0} y={4} width={9} height={6} fill="#D9A441" /><rect x={4} y={6} width={1} height={2} fill={TEAL_D} /></svg>}
        </div>; })()}
      {/* hose + wand while hoovering */}
      {vacOn && <svg width={1080} height={1400} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><g data-clawd="prop">
        <path d={hoseD} fill="none" stroke={TEAL_D} strokeWidth={34} strokeLinecap="round" /><path d={hoseD} fill="none" stroke="#7A8C92" strokeWidth={24} strokeLinecap="round" />
        {pull.map((c0, k) => { const u = (t - c0 - 4 * F) / (4 * F); if (u < 0 || u > 1) return null;
          const q = getPointAtLength(hoseD, getLength(hoseD) * ioe(u)); return <circle key={k} cx={q.x} cy={q.y} r={24} fill={k < 3 ? FC_ORANGE : "#00B67A"} stroke={TEAL_D} strokeWidth={3} />; })}
        <line x1={claw[0]} y1={claw[1]} x2={mouth[0]} y2={mouth[1]} stroke="#B8C3C7" strokeWidth={22} strokeLinecap="round" />
        <g transform={`translate(${mouth[0]} ${mouth[1]}) rotate(${ang * 180 / Math.PI})`}><rect x={-46} y={-18} width={92} height={24} fill={TEAL_D} /><rect x={-40} y={-13} width={80} height={8} fill={FC_ORANGE} /></g>
      </g></svg>}
      {/* the value flies off its page into the wand */}
      {pull.map((c0, k) => { const u = (t - c0) / (4 * F); if (u < 0 || u >= 1) return null;
        const [x0, y0] = spot(k), e = ioe(u), R = COMP_ROWS[k % 3];
        return <div key={"f" + k} data-clawd="prop" style={{ position: "absolute", left: x0 + (mouth[0] - x0) * e, top: y0 + (mouth[1] - y0) * e, transform: `translate(-50%, -50%) scale(${1 - 0.75 * e})`, ...HEAVY, fontSize: 40, textTransform: "none", color: TEAL_D,
          background: "#fff", border: `4px solid ${k < 3 ? FC_ORANGE : "#00B67A"}`, borderRadius: 10, padding: "4px 14px", whiteSpace: "nowrap" }}>{k < 3 ? R.price : R.score}</div>; })}
      {pl.visible && <>
        <Dust track={track} t={t} toBox={tb} u={U} />
        <ClawdSprite x={pl.x} y={pl.y} gy={pl.gy} air={pl.air} u={U} pose={pl.pose} uniform="firecrawl" id="fc" />
      </>}
    </div>
  );
}) as React.FC<CustomProps>;
