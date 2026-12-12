// Reel 95 v2, s07 rows 22 to 24 (2026-12-11, fc_): "So competitors pages, price lists and reviews, all data becomes your own."
// SCREEN mode (face dropped) for rows 22 and 23, THE TABLECLOTH TRICK again: on "competitors" three rebuilt competitor pricing
// pages (real URLs, real plan names and prices, ASSETS.md lines 153 to 155) drop onto a table, and a Trustpilot sheet covers the
// last column. Firefighter Clawd holds the corner rope; on "price" he yanks the pages away and a clean PAGE / PRICE table stays
// behind; on "reviews" he yanks the Trustpilot sheet and the real scores stay behind (4.2 (163), 1.4 (353), 1.3 (555)).
// Row 24 is SPLIT: the clean table sits on the table; he climbs on top, and on "your" he plants a flag: a big rust YOURS
// unfurls over the data. On "own" he salutes with a hooray.
// props: at, until, compAt, priceAt, revAt, allAt, becomesAt, yourAt, ownAt
import React from "react";
import { CustomProps } from "../../src/Section";
import { BODY, HEAVY, INK, RUST, TEAL, TEAL_D, popT } from "../../kit";
import { ClawdSprite, Dust, placeClawd, Seg, P } from "../_shared/clawd";
import { FC_ORANGE } from "./fc_hose";

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ioe = (p: number) => { p = clamp(p); return p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2; };
const F = 1 / 30;
export const COMP_ROWS = [
  { host: "buffer.com", path: "/pricing", plan: "Essentials", price: "$5/month", score: "4.2", n: "163" },
  { host: "later.com", path: "/pricing", plan: "Starter", price: "$18.75/month", score: "1.4", n: "353" },
  { host: "hootsuite.com", path: "/plans", plan: "Essentials", price: "$69/month", score: "1.3", n: "555" },
];
type T = { x: number; y: number; head: number; row: number; cols: number[]; font: number };
const SCR: T = { x: 60, y: 560, head: 70, row: 124, cols: [375, 270, 255], font: 35 };   // fixpass1211: was cols [410, 250, 240], font 42: the long price ran into the Trustpilot column
const SPL: T = { x: 80, y: 484, head: 52, row: 76, cols: [400, 260, 260], font: 34 };   // fixpass1211: was y 460, row 82: his hooray on the table top reached y 223 (panel starts at 240)

export const TpStar: React.FC<{ s: number }> = ({ s }) => (
  <svg width={s} height={s} viewBox="0 0 20 20" style={{ flexShrink: 0 }}><rect width={20} height={20} fill="#00B67A" />
    <path d="M10 3.2 L11.9 8.1 L17 8.2 L12.9 11.3 L14.4 16.3 L10 13.3 L5.6 16.3 L7.1 11.3 L3 8.2 L8.1 8.1 Z" fill="#fff" /></svg>
);

const DataTable: React.FC<{ T: T; t: number; show: number[] }> = ({ T, t, show }) => {
  const W = T.cols[0] + T.cols[1] + T.cols[2];
  return (
    <div style={{ position: "absolute", left: T.x, top: T.y, width: W, height: T.head + 3 * T.row, borderRadius: 16, background: "#fff", boxShadow: "0 0 0 3px #D0D9D8, 0 14px 30px rgba(0,0,0,0.35)", overflow: "hidden" }}>
      <div style={{ height: T.head, background: "#E7ECEB", display: "flex", alignItems: "center" }}>
        {["PAGE", "PRICE", "TRUSTPILOT"].map((h, c) => <div key={h} style={{ width: T.cols[c], paddingLeft: 22, boxSizing: "border-box", ...HEAVY, fontSize: Math.round(T.font * 0.72), color: TEAL, letterSpacing: 1 }}>{h}</div>)}
      </div>
      {COMP_ROWS.map((R, r) => (
        <div key={r} style={{ height: T.row, display: "flex", alignItems: "center", borderTop: r ? "2px solid #E3E8E7" : "none" }}>
          {[0, 1, 2].map((c) => {
            const on = t >= show[c] ? popT(t, show[c] + r * 2 * F, 320, 13) : 0;
            return <div key={c} style={{ width: T.cols[c], paddingLeft: 22, boxSizing: "border-box", ...BODY, fontSize: T.font, color: TEAL_D, whiteSpace: "nowrap", opacity: clamp(on * 2), transform: `scale(${0.8 + 0.2 * on})`, transformOrigin: "0 50%", display: "flex", alignItems: "center", gap: 10 }}>
              {c === 0 && <>{R.host}<span style={{ color: "#7D8C90" }}>{R.path}</span></>}
              {c === 1 && R.price}
              {c === 2 && <><TpStar s={T.font - 2} />{R.score}<span style={{ color: "#7D8C90" }}>({R.n})</span></>}
            </div>;
          })}
        </div>
      ))}
    </div>
  );
};

const Wood: React.FC<{ x: number; y: number; w: number; h: number }> = ({ x, y, w, h }) => (
  <svg data-clawd="prop" width={w} height={h} viewBox={`0 0 ${w} ${h}`} shapeRendering="crispEdges" style={{ position: "absolute", left: x, top: y }}>
    <rect x={0} y={0} width={w} height={24} fill="#A86F38" /><rect x={0} y={0} width={w} height={5} fill="#C98B4E" /><rect x={0} y={21} width={w} height={5} fill="#6E4520" />
    <rect x={40} y={26} width={26} height={h - 26} fill="#7A4E24" /><rect x={w - 66} y={26} width={26} height={h - 26} fill="#7A4E24" />
  </svg>
);

export default (({ t, props: p }) => {
  const { at, compAt, priceAt, revAt, allAt, becomesAt, yourAt, ownAt } = p as Record<string, number>;
  if (t < at || t >= p.until) return null;
  const screen = t < allAt;
  // ---------------- rows 22 and 23 (screen)
  if (screen) {
    const U = 11, FEET = { x: 244, y: 1334 };   // fixpass1211: was u 12 at x 200, the haul lean reached x -10
    const yankP = ioe((t - priceAt) / (4 * F)), yankR = ioe((t - revAt) / (4 * F));
    const track: Seg[] = [
      { t0: at, t1: priceAt, kind: "hold", to: [FEET.x, FEET.y, "card"], mood: "smug", dir: 1 } as Seg,
      { t0: priceAt, t1: priceAt + 5 * F, kind: "hold", pose: "haul", dir: 1, to: [FEET.x, FEET.y, "card"] } as Seg,
      { t0: priceAt + 5 * F, t1: revAt, kind: "hold", to: [FEET.x, FEET.y, "card"], mood: "excited", dir: 1 } as Seg,
      { t0: revAt, t1: revAt + 5 * F, kind: "hold", pose: "haul", dir: 1, to: [FEET.x, FEET.y, "card"] } as Seg,
      { t0: revAt + 5 * F, t1: allAt + 0.3, kind: "hold", pose: "fistpump", dir: 1, to: [FEET.x, FEET.y, "card"] } as Seg,
    ];
    const tb = (q: P): [number, number] => [q[0], q[1]];
    const pl = placeClawd(track, t, tb);
    const claw: [number, number] = [pl.x + 11 * U, pl.y - 8 * U];
    const pile: [number, number] = [pl.x - 30, FEET.y - 60];
    const corner: [number, number] = [70, 1004];
    const ropeEnd = t < priceAt ? corner : t < revAt ? [SCR.x + 660, 1004] : [SCR.x + 670, 1004];
    return (
      <div style={{ position: "absolute", inset: 0 }}>
        <Wood x={45} y={1010} w={900} h={324} />
        <DataTable T={SCR} t={t} show={[priceAt + 3 * F, priceAt + 3 * F, revAt + 3 * F]} />
        {/* the Trustpilot sheet over the last column */}
        {t >= compAt + 12 * F && yankR < 1 && (
          <div style={{ position: "absolute", left: SCR.x + 645, top: SCR.y - 10, width: 265, height: SCR.head + 3 * SCR.row + 20, borderRadius: 12, background: "#00B67A", boxShadow: "0 10px 24px rgba(0,0,0,0.35)",
            transform: `translate(${(pile[0] - SCR.x - 777) * yankR}px, ${(pile[1] - SCR.y - 200) * yankR}px) scale(${1 - 0.8 * yankR}) rotate(${-20 * yankR}deg)`, opacity: popT(t, compAt + 12 * F, 300, 14),
            display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 18 }}>
            <TpStar s={90} /><div style={{ ...HEAVY, fontSize: 34, color: "#fff", textTransform: "none", letterSpacing: 0 }}>Trustpilot</div>
          </div>
        )}
        {/* the three competitor pricing pages (rebuilt windows: real URL, real plan and price) */}
        {yankP < 1 && COMP_ROWS.map((R, k) => {
          const a = compAt + k * 6 * F; if (t < a) return null;
          const e = popT(t, a, 300, 14), x = SCR.x + k * 44, y = 520 + k * 84;
          return (
            <div key={k} style={{ position: "absolute", left: x, top: y, width: 640, height: 330, borderRadius: 18, overflow: "hidden", background: "#fff", boxShadow: "0 14px 30px rgba(0,0,0,0.4)",
              transform: `translate(${(pile[0] - x - 320) * yankP}px, ${(pile[1] - y - 165) * yankP}px) scale(${(0.6 + 0.4 * e) * (1 - 0.85 * yankP)}) rotate(${-25 * yankP + (k - 1) * 2}deg)`, opacity: clamp(e * 2) }}>
              <div style={{ height: 58, background: "#16262C", display: "flex", alignItems: "center", gap: 10, padding: "0 20px" }}>
                {["#E2574C", "#E8B04A", "#3DB36B"].map((c) => <div key={c} style={{ width: 14, height: 14, borderRadius: 7, background: c }} />)}
                <div style={{ marginLeft: 12, flex: 1, height: 38, borderRadius: 19, background: TEAL_D, display: "flex", alignItems: "center", padding: "0 18px", ...BODY, fontSize: 26, color: INK }}>{R.host}<span style={{ opacity: 0.55 }}>{R.path}</span></div>
              </div>
              <div style={{ padding: "26px 34px" }}>
                <div style={{ ...BODY, fontSize: 40, color: "#5A6A70" }}>{R.plan}</div>
                <div style={{ ...HEAVY, fontSize: R.price.length > 9 ? 62 : 84, color: TEAL_D, textTransform: "none", letterSpacing: -2, whiteSpace: "nowrap" }}>{R.price}</div>
              </div>
            </div>);
        })}
        {/* the rope from his claw to the corner of the cloth */}
        {t < revAt + 2 * F && <svg width={1080} height={1400} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          <path data-clawd="prop" d={`M ${claw[0]} ${claw[1]} Q ${(claw[0] + ropeEnd[0]) / 2 + 30} ${Math.max(claw[1], ropeEnd[1]) + 40} ${ropeEnd[0]} ${ropeEnd[1]}`} fill="none" stroke="#E8D9B0" strokeWidth={8} strokeLinecap="round" />
        </svg>}
        {/* the yanked pile at his feet */}
        {t >= priceAt + 4 * F && <svg data-clawd="prop" width={150} height={90} viewBox="0 0 15 9" shapeRendering="crispEdges" style={{ position: "absolute", left: pile[0] - 120, top: FEET.y - 90 }}>
          <rect x={1} y={3} width={13} height={6} fill="#F4F4F4" /><rect x={3} y={1} width={8} height={3} fill="#F4F4F4" /><rect x={2} y={5} width={4} height={1} fill="#C8CDD0" /><rect x={8} y={4} width={4} height={1} fill="#C8CDD0" />
          {t >= revAt + 4 * F && <><rect x={9} y={0} width={5} height={4} fill="#00B67A" /><rect x={10} y={1} width={3} height={2} fill="#fff" /></>}
        </svg>}
        {pl.visible && <>
          <Dust track={track} t={t} toBox={tb} u={U} />
          <ClawdSprite x={pl.x} y={pl.y} gy={pl.gy} air={pl.air} u={U} pose={pl.pose} uniform="firecrawl" id="fc" />
        </>}
      </div>
    );
  }
  // ---------------- row 24 (split): he plants a YOURS flag on top of the clean data
  const U = 7, TOP = SPL.y, FX = 190;
  const plantAt = yourAt - 3 * F;
  const track: Seg[] = [
    { t0: allAt, t1: allAt + 8 * F, kind: "jump", from: [FX, 818, "card"], to: [FX, TOP, "card"], h: 90, mood: "excited" } as Seg,
    { t0: allAt + 8 * F, t1: plantAt, kind: "hold", to: [FX, TOP, "card"], mood: "smug", dir: 1 } as Seg,
    { t0: plantAt, t1: yourAt, kind: "jump", from: [FX, TOP, "card"], to: [FX, TOP, "card"], h: 34, stomp: true } as Seg,
    { t0: yourAt, t1: ownAt, kind: "hold", pose: "press", dir: 1, to: [FX, TOP, "card"] } as Seg,
    { t0: ownAt, t1: p.until + 0.3, kind: "hold", pose: "fistpump", dir: 1, to: [FX, TOP, "card"] } as Seg,   // fixpass1211: was "hooray", its hops on the table top left the panel (y 219)
  ];
  const tb = (q: P): [number, number] => [q[0], q[1]];
  const pl = placeClawd(track, t, tb);
  const POLE = { x: FX + 92, top: 252 };
  const held = t < yourAt;
  const poleY = 244;
  const unf = ioe((t - yourAt) / (6 * F));
  const wave = (i: number) => Math.sin(t * 9 - i * 0.6) * 6 * unf;
  const shake = t >= yourAt && t < yourAt + 0.18 ? Math.sin((t - yourAt) * 90) * 5 : 0;
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateY(${shake}px)` }}>
      <Wood x={60} y={SPL.y + SPL.head + 3 * SPL.row + 6} w={960} h={818 - (SPL.y + SPL.head + 3 * SPL.row + 6)} />
      <DataTable T={SPL} t={t} show={[0, 0, 0]} />
      {t >= becomesAt && (
        <div data-clawd="prop" style={{ position: "absolute", left: POLE.x - 7, top: held ? poleY : POLE.top, width: 14, height: TOP - POLE.top, background: "linear-gradient(90deg, #F2CF7A, #A87A25)", borderRadius: 4 }}>
          <div style={{ position: "absolute", left: -6, top: -14, width: 26, height: 26, borderRadius: 13, background: "#F2CF7A", border: `3px solid ${TEAL_D}` }} />
        </div>
      )}
      {unf > 0 && (
        <div data-clawd="prop" style={{ position: "absolute", left: POLE.x + 7, top: POLE.top + 4, width: 520 * unf, height: 168, overflow: "hidden", transformOrigin: "0 50%" }}>
          <div style={{ position: "absolute", left: 0, top: 0, width: 520, height: 168, background: RUST, border: `6px solid ${TEAL_D}`, boxSizing: "border-box", borderRadius: "0 10px 10px 0",
            display: "flex", alignItems: "center", justifyContent: "center", clipPath: `polygon(0 0, 100% ${wave(1)}%, 100% ${100 + wave(2)}%, 0 100%)` }}>
            <div style={{ ...HEAVY, fontSize: 118, color: INK, lineHeight: 1, transform: `skewY(${wave(0) * 0.4}deg)` }}>YOURS</div>
          </div>
        </div>
      )}
      {pl.visible && <>
        <Dust track={track} t={t} toBox={tb} u={U} />
        <ClawdSprite x={pl.x} y={pl.y} gy={pl.gy} air={pl.air} u={U} pose={held && t >= becomesAt ? { ...pl.pose, armR: "up" } : pl.pose} uniform="firecrawl" id="fc" />
      </>}
    </div>
  );
}) as React.FC<CustomProps>;
