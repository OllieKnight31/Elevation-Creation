// Type: Stamp, Word (big headline), BlockWord (keyword on burnt orange), TypeOn, CountUp, Label.
import React from "react";
import { Img, interpolate } from "remotion";
import { HEAVY, BODY, INK, RUST, EMBER, TEAL_D, popT, lin, punch, col, asset } from "./core";

/** rubber stamp: slams from 2.2x to 1x with a tilt, white border, rust fill. Lands on the payoff word. */
export const Stamp: React.FC<{ text: string; t: number; at: number; x: number; y: number; size?: number; rot?: number; bg?: string; color?: string }> = ({ text, t, at, x, y, size = 96, rot = -8, bg = RUST, color = INK }) => {
  if (t < at) return null;
  const p = popT(t, at, 420, 16);
  const sc = interpolate(p, [0, 1], [2.2, 1]);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${sc})`, opacity: Math.min(1, p * 3) }}>
      <div style={{ ...HEAVY, fontSize: size, color: col(color), background: col(bg), padding: `${size * 0.08}px ${size * 0.28}px`, borderRadius: 14, whiteSpace: "nowrap", border: `6px solid ${INK}`, boxShadow: "0 18px 40px rgba(0,0,0,0.4)" }}>{text}</div>
    </div>
  );
};

/**
 * Big headline word centred on x (default the frame centre) with its top at y.
 * enter: "none" (there from `at`), "pop" (spring scale 0..1), "slam" (1.5x -> 1x, fades in fast)
 * punchAt: spoken-word punch (scale to `punchTo`); dimAt: drops to `dimTo` opacity (e.g. after a strike).
 */
export const Word: React.FC<{ text: string; t: number; at?: number; x?: number; y: number; size?: number; color?: string; enter?: "none" | "pop" | "slam"; punchAt?: number; punchTo?: number; dimAt?: number; dimTo?: number; width?: number; align?: "center" | "left" }> = ({ text, t, at = -1e9, x = 540, y, size = 150, color = INK, enter = "none", punchAt, punchTo = 1.1, dimAt, dimTo = 0.55, width = 1080, align = "center" }) => {
  if (t < at) return null;
  let sc = punch(t, punchAt, punchTo); let op = 1;
  if (enter === "pop") sc *= popT(t, at);
  if (enter === "slam") { const p = popT(t, at, 380, 15); sc *= interpolate(p, [0, 1], [1.5, 1]); op = Math.min(1, p * 2); }
  if (dimAt !== undefined && t > dimAt) op *= dimTo;
  const left = align === "center" ? x - width / 2 : x;
  return (
    <div style={{ position: "absolute", left, width, top: y, textAlign: align, transform: `scale(${sc})`, transformOrigin: align === "center" ? `${width / 2}px ${size * 0.5}px` : `0px ${size * 0.5}px`, opacity: op }}>
      <div style={{ ...HEAVY, fontSize: size, lineHeight: 1, color: col(color) }}>{text}</div>
    </div>
  );
};

/** keyword on a burnt orange block, springs in on the word. (x,y) is the centre. */
export const BlockWord: React.FC<{ text: string; t: number; at: number; x: number; y: number; size?: number; bg?: string; color?: string; rot?: number }> = ({ text, t, at, x, y, size = 64, bg = RUST, color = INK, rot = 0 }) => {
  if (t < at) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${popT(t, at)})` }}>
      <div style={{ ...HEAVY, fontSize: size, color: col(color), background: col(bg), padding: `${size * 0.09}px ${size * 0.4}px`, borderRadius: 12, whiteSpace: "nowrap" }}>{text}</div>
    </div>
  );
};

/** letters typed on between `at` and `end` with an ember caret; optional real logo before it that pops in */
export const TypeOn: React.FC<{ text: string; t: number; at: number; end: number; x: number; y: number; size?: number; color?: string; logo?: string; logoSize?: number; logoAt?: number; bg?: string; rot?: number; centered?: boolean }> = ({ text, t, at, end, x, y, size = 64, color = INK, logo, logoSize = 96, logoAt, bg, rot = 0, centered = false }) => {
  const showFrom = Math.min(at, logoAt ?? at);
  if (t < showFrom) return null;
  const chars = Math.floor(lin(t, at, end, 0, text.length));
  const caret = Math.floor(t * 4) % 2 === 0;
  return (
    <div style={{ position: "absolute", left: x, top: y, display: "flex", alignItems: "center", gap: 26, transform: `${centered ? "translate(-50%,0) " : ""}rotate(${rot}deg)` }}>
      {logo && <Img src={asset(logo)} style={{ width: logoSize, height: logoSize, objectFit: "contain", transform: `scale(${popT(t, logoAt ?? at)}) rotate(${3 * Math.sin(t * 2)}deg)` }} />}
      <div style={{ ...HEAVY, fontSize: size, color: col(color), whiteSpace: "nowrap", background: bg ? col(bg) : undefined, padding: bg ? "4px 14px" : undefined, borderRadius: bg ? 8 : undefined }}>
        {text.slice(0, chars)}<span style={{ color: EMBER, opacity: caret || chars < text.length ? 1 : 0 }}>{chars < text.length || !bg ? "|" : ""}</span>
      </div>
    </div>
  );
};

/** number counting from `from` to `to` over [at, at+dur] (ease out), lands with a pop. Use ONLY real numbers from a capture. */
export const CountUp: React.FC<{ t: number; at: number; dur?: number; from?: number; to: number; x: number; y: number; size?: number; color?: string; prefix?: string; suffix?: string; decimals?: number; comma?: boolean }> = ({ t, at, dur = 0.6, from = 0, to, x, y, size = 220, color = EMBER, prefix = "", suffix = "", decimals = 0, comma = true }) => {
  if (t < at) return null;
  const p = lin(t, at, at + dur, 0, 1); const e = 1 - Math.pow(1 - p, 3);
  const v = from + (to - from) * e;
  const s = comma ? v.toLocaleString("en-GB", { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) : v.toFixed(decimals);
  const land = p >= 1 ? interpolate(popT(t, at + dur, 400, 12), [0, 1], [1.15, 1]) : 1;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${land})` }}>
      <div style={{ ...HEAVY, fontSize: size, lineHeight: 0.9, color: col(color), whiteSpace: "nowrap" }}>{prefix}{s}{suffix}</div>
    </div>
  );
};

/** small plain text (credits, source lines). Not for captions. */
export const Label: React.FC<{ text: string; x: number; y: number; size?: number; color?: string; opacity?: number; heavy?: boolean; bg?: string; rot?: number; anchor?: "left" | "center" }> = ({ text, x, y, size = 21, color = "rgba(245,247,246,0.6)", opacity = 1, heavy, bg, rot = 0, anchor = "left" }) => (
  <div style={{ position: "absolute", left: x, top: y, transform: `${anchor === "center" ? "translate(-50%,0) " : ""}rotate(${rot}deg)`, ...(heavy ? HEAVY : BODY), fontSize: size, color: col(color), opacity, background: bg ? col(bg) : undefined, padding: bg ? "4px 14px" : undefined, borderRadius: bg ? 8 : undefined, whiteSpace: "nowrap" }}>{text}</div>
);
export { TEAL_D };
