// gd_guide (2026-12-11, gd_ variants, reel 95 s11 row 40 "I've put the setup of all five in a free guide"): the guide
// booklet with two ways for the five to fill it. Only the cover title is ever written; pages are blank.
//   pile:  each page arcs from a Clawd onto the open book on its `at` (the v2 slam: they leap over and slam a page down)
//   row:   five blank pages lie in a row, each lights up EMBER when its Clawd stomps it (litAt), then on flyAt they all
//          fly into the book (the v3 stomp line)
// props: at, until?, book {x, y (bottom), w, h, at, closeAt, title?, sticker? {at, text}}, pile?: [{at, from: [x, y], dur?}],
//   row?: [{x, y, w, h, litAt, flyAt, dur?}], actors: Actor[], ground?: {y, x0, x1}
import React from "react";
import { interpolate } from "remotion";
import { CustomProps } from "../../src/Section";
import { HEAVY, INK, RUST, EMBER, TEAL_D, popT } from "../../kit";
import { Actors, Actor } from "../_shared/actors";

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ease = (p: number) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
const PAPER = "#F5F1EA";

export const GuideBook: React.FC<{ t: number; b: any; n: number }> = ({ t, b, n }) => {
  const { x, y, w, h } = b;
  const e = popT(t, b.at, 300, 14);
  const shut = clamp((t - b.closeAt) / 0.1);
  const st = b.sticker && t >= b.sticker.at ? b.sticker : null;
  const sp = st ? clamp((t - st.at) / 0.033) : 0;
  return (
    <div data-clawd="prop" style={{ position: "absolute", left: x - w / 2, top: y - h, width: w, height: h, transform: `scale(${0.6 + 0.4 * e})`, transformOrigin: "50% 100%", opacity: Math.min(1, e * 2) }}>
      {shut < 1 && (
        <div style={{ position: "absolute", left: 0, top: h * 0.12, width: w, height: h * 0.88, transform: `scaleX(${1 - shut})`, transformOrigin: "50% 50%" }}>
          <div style={{ position: "absolute", left: 0, top: 0, width: w / 2, height: "100%", background: PAPER, borderRadius: "10px 0 0 10px", boxShadow: "0 10px 0 #8E3514" }} />
          <div style={{ position: "absolute", right: 0, top: 0, width: w / 2, height: "100%", background: "#FFFFFF", borderRadius: "0 10px 10px 0", boxShadow: "0 10px 0 #8E3514" }} />
          <div style={{ position: "absolute", left: w / 2 - 3, top: 0, width: 6, height: "100%", background: "#C9BBAF" }} />
          {[...Array(Math.min(5, n))].map((_, k) => <div key={k} style={{ position: "absolute", left: w / 2 + 10 + k * 6, top: -k * 7, width: w / 2 - 26, height: h * 0.88 - 10, background: "#FFFFFF", border: "2px solid #C9BBAF", borderRadius: 6, boxSizing: "border-box" }} />)}
        </div>
      )}
      {shut > 0 && (
        <div style={{ position: "absolute", left: w * 0.18, top: 0, width: w * 0.64, height: h, background: INK, borderRadius: 10, borderLeft: `${Math.round(w * 0.05)}px solid ${RUST}`, boxShadow: "0 10px 0 #07252C", transform: `scaleX(${shut})`, boxSizing: "border-box", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: h * 0.03 }}>
          <div style={{ ...HEAVY, color: TEAL_D, fontSize: w * 0.15, lineHeight: 0.95 }}>5 MCP</div>
          <div style={{ ...HEAVY, color: RUST, fontSize: w * 0.075, lineHeight: 1.05, textAlign: "center" }}>SETUP<br />GUIDE</div>
        </div>
      )}
      {st && <div style={{ position: "absolute", right: -w * 0.08, top: -h * 0.06, ...HEAVY, fontSize: w * 0.15, color: INK, background: RUST, padding: "4px 18px 8px", borderRadius: 12, transform: `rotate(-8deg) scale(${sp < 1 ? 1.1 * sp : 1})`, boxShadow: "0 6px 0 #7A2E12" }}>{st.text}</div>}
    </div>
  );
};

const GdGuide: React.FC<CustomProps> = ({ t, props: p }) => {
  const b = p.book;
  const pile: any[] = p.pile ?? [], row: any[] = p.row ?? [];
  const landed = pile.filter((q) => t >= q.at).length + row.filter((q) => t >= q.flyAt + (q.dur ?? 0.15)).length;
  const top: [number, number] = [b.x + b.w * 0.22, b.y - b.h * 0.6];
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
      {p.card && <div style={{ position: "absolute", left: p.card[0], top: p.card[1], width: p.card[2], height: p.card[3], borderRadius: 22, background: "#0B5563", boxShadow: "0 10px 30px rgba(0,0,0,0.25)" }} />}
      {p.ground && <div style={{ position: "absolute", left: p.ground.x0, top: p.ground.y, width: p.ground.x1 - p.ground.x0, height: 30, background: RUST, borderTop: `6px solid #8E3514` }} />}
      {t >= b.at && <GuideBook t={t} b={b} n={landed} />}
      {row.map((q, i) => {
        const d = q.dur ?? 0.15;
        if (t >= q.flyAt + d) return null;
        const lit = t >= q.litAt;
        const f = ease(clamp((t - q.flyAt) / d));
        const x = q.x + (top[0] - q.x) * f, y = q.y + (top[1] - q.y) * f - 120 * Math.sin(Math.PI * f);
        const pu = lit ? 1 + 0.12 * Math.max(0, 1 - (t - q.litAt) / 0.12) : 1;
        return <div key={"r" + i} data-clawd="prop" style={{ position: "absolute", left: x - q.w / 2, top: y - q.h, width: q.w, height: q.h, background: lit ? EMBER : PAPER, border: `4px solid ${lit ? RUST : "#C9BBAF"}`, borderRadius: 8, boxSizing: "border-box", transform: `scale(${pu * (1 - 0.5 * f)}) rotate(${f * 200}deg)`, transformOrigin: "50% 100%", boxShadow: "0 6px 0 rgba(0,0,0,0.25)" }} />;
      })}
      <Actors actors={(p.actors ?? []) as Actor[]} t={t} />
      {pile.map((q, i) => {
        const d = q.dur ?? 0.14;
        if (t < q.at - d || t >= q.at) return null;
        const f = ease(clamp((t - (q.at - d)) / d));
        const x = q.from[0] + (top[0] - q.from[0]) * f, y = q.from[1] + (top[1] - q.from[1]) * f - 80 * Math.sin(Math.PI * f);
        return <div key={"p" + i} data-clawd="prop" style={{ position: "absolute", left: x - 45, top: y - 60, width: 90, height: 60, background: "#FFFFFF", border: "3px solid #C9BBAF", borderRadius: 6, transform: `rotate(${-20 + 20 * f}deg)` }} />;
      })}
    </div>
  );
};
export default GdGuide;
