// px_answer (2026-12-11, px fix1211, reel 95 s02_perplexity rows 5b/5c): the torn book page unfolds into a CLEAN REBUILT
// Perplexity answer window (custom/_shared/rebuiltwin). Ollie's rule: no crop of the real site. Values are the real run
// (seq_rb_px): the answer names and the sources aitop3, toolfitr and "10 sources" in total; the query is Ollie's line.
// State A (until liveAt): the Perplexity ask box with the query and the teal submit arrow; Perplexity Clawd stomps the arrow.
// State B: the box rises into the query title, the source chips pop, the answer streams in word by word and is complete on
// webAt (Clawd taps his foot, then fist pumps). Clawd is a rebuiltwin actor (body px), unclipped and inside the panel.
// props: rebuiltwin props + {query, answer, sources [[n, name]], liveAt, webAt}
import React from "react";
import { CustomProps } from "../../src/Section";
import { BODY, HEAVY, INK, RUST, TEAL_D, popT } from "../../kit";
import { RebuiltWinView } from "../_shared/rebuiltwin";
import { IconTile } from "../_shared/icon";
import { placeClawd } from "../_shared/clawd";
import { Rod, kf } from "./px_parts";

const H9: React.CSSProperties = { ...HEAVY, textTransform: "none", letterSpacing: -0.5, fontVariationSettings: "'wght' 900, 'wdth' 100" };   // Perplexity sets its titles in sentence case
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ease = (p: number) => 1 - Math.pow(1 - clamp(p), 3);
const PX = "#20808D", INKP = "#13343B", BG = "#FCFCF9";       // Perplexity's own turquoise, off black and paper
// state A ask box (DESIGN px): x 60 .. Wd - 60, y boxY (default 170), h 124; the arrow centre is (Wd - 118, boxY + 62), r 38.
// The body is laid out at Wd = w / bs and drawn bs x bigger (bs: props.bs, default 1; screen mode uses ~1.3).

const Arrow: React.FC<{ size: number; press: number }> = ({ size, press }) => (
  <div style={{ width: size, height: size, borderRadius: size / 2, background: PX, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${press})`, flexShrink: 0 }}>
    <svg width={size * 0.46} height={size * 0.46} viewBox="0 0 24 24"><path d="M12 20 V4 M5 11 L12 4 L19 11" fill="none" stroke="#FFFFFF" strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round" /></svg>
  </div>
);

const Body: React.FC<{ t: number; p: any; w: number; h: number }> = ({ t, p, w: W0, h: H0 }) => {
  const bs = p.bs ?? 1, w = W0 / bs, hd = H0 / bs;
  const m = ease((t - p.liveAt - 0.1) / 0.2);                 // 0 = ask box, 1 = title at the top
  const B = { x: 60, y: p.boxY ?? 170, w: w - 120, h: 124, ar: 38 };
  const bx = B.x + (36 - B.x) * m, by = B.y + (22 - B.y) * m, bw = B.w + (w - 72 - B.w) * m, bh = B.h + (70 - B.h) * m;
  const press = t >= p.liveAt && t < p.liveAt + 2 / 30 ? 0.86 : 1;
  const words: string[] = p.answer.split(" ");
  const sAt = p.liveAt + 0.08, per = Math.max(0.02, (p.webAt - sAt) / words.length);
  const n = t < sAt ? 0 : Math.min(words.length, Math.floor((t - sAt) / per) + 1);
  const srcs: [string, string][] = p.sources ?? [];
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: W0, height: H0, background: BG }}>
    <div style={{ position: "absolute", left: 0, top: 0, width: w, height: hd, transform: `scale(${bs})`, transformOrigin: "0 0" }}>
      {/* state A hint above the box */}
      {m < 0.99 && <div style={{ position: "absolute", left: 0, width: w, top: p.homeY ?? 62, display: "flex", justifyContent: "center", alignItems: "center", gap: 16, opacity: 1 - m }}>
        <IconTile logo="perplexity" size={64} radius={16} bg="#FFFFFF" border="2px #E3E6E3" set="pxhome" />
        <div style={{ ...H9, fontSize: 52, color: INKP, letterSpacing: -1 }}>perplexity</div>
      </div>}
      {/* the ask box that becomes the title */}
      <div style={{ position: "absolute", left: bx, top: by, width: bw, height: bh, borderRadius: 22 - 8 * m, background: m < 1 ? "#FFFFFF" : "transparent",
        boxShadow: m < 1 ? `0 0 0 ${2 * (1 - m)}px #D9DEDB, 0 6px 18px rgba(19,52,59,${0.1 * (1 - m)})` : "none", display: "flex", alignItems: "center", padding: `0 ${20 * (1 - m)}px 0 ${30 * (1 - m)}px`, boxSizing: "border-box", gap: 16 }}>
        <div style={{ flex: 1, ...(m > 0.5 ? H9 : BODY), fontSize: 40 + 6 * m, color: INKP, whiteSpace: "nowrap", letterSpacing: m > 0.5 ? -0.5 : 0 }}>{p.query}</div>
        {m < 0.6 && <div style={{ opacity: 1 - m / 0.6 }}><Arrow size={B.ar * 2} press={press} /></div>}
      </div>
      {/* source chips */}
      {srcs.map(([num, name], i) => {
        const e = popT(t, p.liveAt + 0.12 + i * 2 / 30, 320, 15);
        if (e <= 0.01) return null;
        return (
          <div key={i} style={{ position: "absolute", top: 112, left: 36 + i * 236, width: 220, height: 56, borderRadius: 28, background: "#EEF1EF", display: "flex", alignItems: "center", gap: 12, padding: "0 16px 0 8px", boxSizing: "border-box",
            transform: `scale(${0.6 + 0.4 * e})`, transformOrigin: "0 50%", opacity: clamp(e * 2) }}>
            <div style={{ width: 40, height: 40, borderRadius: 20, background: num === "+" ? "#C9D1CE" : PX, color: "#FFFFFF", ...H9, fontSize: 24, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{num === "+" ? "+" : num}</div>
            <div style={{ ...BODY, fontSize: 34, color: INKP, whiteSpace: "nowrap" }}>{name}</div>
          </div>);
      })}
      {/* the answer, streamed */}
      {t >= sAt && <>
        <div style={{ position: "absolute", left: 36, top: 196, display: "flex", alignItems: "center", gap: 14 }}>
          <IconTile logo="perplexity" size={44} radius={11} bg="#FFFFFF" border="2px #E3E6E3" set="pxans" />
          <div style={{ ...H9, fontSize: 34, color: INKP }}>Answer</div>
        </div>
        <div style={{ position: "absolute", left: 36, top: 254, width: p.ansW ?? 700, ...BODY, fontWeight: 500, fontSize: 36, lineHeight: 1.3, color: INKP }}>
          {words.slice(0, n).map((wd, i) => <span key={i} style={{ opacity: i === n - 1 && t < p.webAt ? 0.55 : 1 }}>{wd}{i < words.length - 1 ? " " : ""}</span>)}
          {n < words.length && <span style={{ display: "inline-block", width: 14, height: 30, marginLeft: 4, borderRadius: 3, background: PX }} />}
        </div>
      </>}
    </div>
    </div>
  );
};

// rod (v2): {at, until?, to: {x: [[t, v]], y: [[t, v]]} body px}: actor 0 holds a fishing rod whose line runs to that point
const RodOver: React.FC<{ t: number; p: any }> = ({ t, p }) => {
  const r = p.rod; if (!r || t < r.at || (r.until !== undefined && t >= r.until)) return null;
  const a = p.actors[0], X = p.x ?? 50, Y = p.y ?? 240, bar = p.bar ?? 64;
  const pl = placeClawd(a.track, t, (q: any) => (q[2] === "body" ? [q[0], bar + q[1]] : [q[0], q[1]]));
  const sc = a.sc ? kf(a.sc, t) : 1, u = (a.u ?? 6) * sc;
  return <Rod x={X + pl.x} y={Y + pl.y} u={u} dy={pl.pose.dy} lx={X + kf(r.to.x, t)} ly={Y + bar + kf(r.to.y, t)} sag={kf(r.sag ?? [[0, 0]], t)} bend={kf(r.bend ?? [[0, 0.6]], t)} dir={r.dir ?? -1} />;
};

const PxAnswer: React.FC<CustomProps> = ({ t, props }) => (
  <>
    <RebuiltWinView t={t} p={props}>{(g) => <Body t={t} p={props} w={g.w} h={g.bodyH} />}</RebuiltWinView>
    <RodOver t={t} p={props} />
  </>
);
export default PxAnswer;
