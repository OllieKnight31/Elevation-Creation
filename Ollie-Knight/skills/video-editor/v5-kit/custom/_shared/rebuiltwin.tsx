// RebuiltWin (2026-12-11, fix1211): a clean DESIGNED browser window for recreating only the part of a site the line is about
// (a Perplexity answer with sources, a scrape result, an editor panel, a form being filled step by step). Ollie's rule: never
// a zoomed crop of a real site and never a pan across one. The chrome is Ollie's panel style (dark #16262C bar), with the
// site's REAL favicon in an IconTile and its real URL, an optional MCP chip on the right (who is driving), and a body slot.
// See custom/_shared/CLAWD.md "Website windows" for the rules, props and an example.
//
// Two ways to use it:
//  A) from TSX (a section beat):  <RebuiltWinView t={t} p={props}>{(g) => <MyBody t={t} g={g} />}</RebuiltWinView>
//     g = {w, h, bodyTop, bodyH} in WINDOW px; draw your body at (0, 0) of the body box, w x bodyH.
//  B) from a spec only: {type: "custom", name: "_shared/rebuiltwin", props: {..., blocks: [...]}} with the simple blocks below.
//
// props: x, y, w, h (default the split panel 50, 240, 980, 590; face out 50, 232, 980, 782), at, until?,
//   enter?: "present" (default: rises 36 px and settles from 94% with the shadow deepening, ~8 f spring) | "cut" | {from: [x, y, w, h]}
//     (grows out of that frame rect, e.g. a link chip or a torn page, over `dur` s, default 0.2),
//   url: string | [[t, url]] (swaps with a short lift), favicon?: logo key or path (normalised IconTile), title? (tab title text
//   shown before the URL), chip?: {logo, name, at?} (MCP chip on the right of the bar), bg? (body colour, default #FFFFFF),
//   bar? (bar height, default 64), radius? (22), punch?: {at, to?, back?} (whole window punch-in),
//   hop?: [{at, dur?, dir?}] (the body slides out and back in: "next site"), dim?: [[t, v]] (body dim 0..1),
//   blocks?: Block[] (mode B), actors?: Actor[] (custom/_shared/actors.tsx) with points [x, y, "card"] in WINDOW px
//     (top-left of the window = 0, 0; the bar is y 0..bar) or [x, y, "body"] in BODY px, ripples?: [{at, x, y, space?}].
// Blocks (mode B; stacked top-down with `gap` 18 inside 36 px padding; each pops in on its `at`):
//   {kind: "heading", text, size? 44}   {kind: "text", text, size? 30, color?}   {kind: "chip", logo?, text}
//   {kind: "field", label, value, t0, rate? (chars/s, default 60), focusAt?}   {kind: "button", text, pressAt?, color?}
//   {kind: "row", logo?, title, sub?, tickAt?}   {kind: "divider"}   {kind: "image", src, h} (whole image, contained, never cropped)
import React from "react";
import { Img, staticFile, interpolate } from "remotion";
import { CustomProps } from "../../src/Section";
import { BODY, HEAVY, INK, RUST, EMBER, TEAL, TEAL_D, popT } from "../../kit";
import { IconTile } from "./icon";
import { Actors, Actor, kLin } from "./actors";
import { P } from "./clawd";

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ease = (p: number) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
export const PANEL = { split: [50, 240, 980, 590], out: [50, 232, 980, 782] } as const;
export type WinGeo = { x: number; y: number; w: number; h: number; bar: number; bodyTop: number; bodyH: number };

/** the entrance shared by RebuiltWin and PresentWin: returns the window transform and the shadow strength 0..1 */
export const presentAt = (t: number, at: number, enter: any, box: { x: number; y: number; w: number; h: number }) => {
  if (enter === "cut") return { tr: "none", origin: "0 0", op: 1, sh: 1 };
  if (enter && enter.from) {
    const [fx, fy, fw, fh] = enter.from, g = ease(clamp((t - at) / (enter.dur ?? 0.2)));
    const sx = fw / box.w + (1 - fw / box.w) * g, sy = fh / box.h + (1 - fh / box.h) * g;
    return { tr: `translate(${(fx - box.x) * (1 - g)}px, ${(fy - box.y) * (1 - g)}px) scale(${sx}, ${sy})`, origin: `${box.x}px ${box.y}px`, op: 1, sh: g };
  }
  const e = popT(t, at, 300, 18);                                   // spring 0 -> 1 (slight overshoot), settles in ~8 f
  return { tr: `translateY(${(1 - e) * 36}px) scale(${interpolate(e, [0, 1], [0.94, 1])})`, origin: `${box.x + box.w / 2}px ${box.y + box.h}px`, op: clamp(e * 3), sh: clamp(e) };
};

/** the address pill: real favicon in an IconTile, optional tab title, the URL (host bright, path dim) */
export const AddressBar: React.FC<{ t: number; w: number; bar: number; url: string | [number, string][]; favicon?: string; title?: string; chip?: any }> = ({ t, w, bar, url, favicon, title, chip }) => {
  const urls: [number, string][] = typeof url === "string" ? [[0, url]] : url;
  let ui = 0; urls.forEach((u, i) => { if (t >= u[0]) ui = i; });
  const cur = urls[ui]?.[1] ?? "", uIn = ui > 0 ? ease(clamp((t - urls[ui][0]) / 0.18)) : 1;
  const host = cur.split("/")[0], path = cur.includes("/") ? "/" + cur.split("/").slice(1).join("/") : "";
  const cE = chip ? (chip.at === undefined ? 1 : popT(t, chip.at, 320, 14)) : 0;
  const pillH = bar - 22;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: w, height: bar, background: "#16262C", display: "flex", alignItems: "center", gap: 12, padding: "0 14px 0 18px", boxSizing: "border-box" }}>
      <div style={{ display: "flex", gap: 8, flexShrink: 0 }}>{["#E2574C", "#E8B04A", "#3DB36B"].map((c) => <div key={c} style={{ width: 14, height: 14, borderRadius: 7, background: c, opacity: 0.9 }} />)}</div>
      <div style={{ flex: 1, minWidth: 0, height: pillH, borderRadius: pillH / 2, background: TEAL_D, display: "flex", alignItems: "center", gap: 12, padding: "0 18px 0 8px", overflow: "hidden" }}>
        {favicon ? <IconTile logo={favicon} size={pillH - 12} radius={(pillH - 12) / 2} bg={INK} set="favicon" /> : <div style={{ width: pillH - 12 }} />}
        {title && <div style={{ ...BODY, color: INK, fontSize: 23, whiteSpace: "nowrap", flexShrink: 0 }}>{title}<span style={{ opacity: 0.35, margin: "0 4px 0 12px" }}>|</span></div>}
        <div style={{ ...BODY, color: INK, fontSize: 24, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", transform: `translateY(${(1 - uIn) * 26}px)`, opacity: uIn }}>
          {host}<span style={{ color: "rgba(245,247,246,0.55)" }}>{path}</span>
        </div>
      </div>
      {chip && cE > 0.01 && (
        <div style={{ height: pillH, borderRadius: pillH / 2, background: TEAL_D, display: "flex", alignItems: "center", gap: 10, padding: "0 16px 0 7px", flexShrink: 0, transform: `scale(${interpolate(cE, [0, 1], [0.5, 1])})`, transformOrigin: "100% 50%" }}>
          <IconTile logo={chip.logo} size={pillH - 14} radius={8} bg={INK} set="barchip" />
          <div style={{ ...BODY, color: INK, fontSize: 21, whiteSpace: "nowrap" }}>{chip.name}</div>
        </div>
      )}
    </div>
  );
};

// ---------- mode B blocks ----------
const Block: React.FC<{ b: any; t: number; w: number }> = ({ b, t, w }) => {
  const e = b.at === undefined ? 1 : popT(t, b.at, 300, 16);
  if (e <= 0.01) return null;
  const st: React.CSSProperties = { opacity: clamp(e * 2), transform: `translateY(${(1 - e) * 14}px)` };
  switch (b.kind) {
    case "heading": return <div style={{ ...st, ...HEAVY, fontSize: b.size ?? 44, lineHeight: 1.08, color: b.color ?? TEAL_D }}>{b.text}</div>;
    case "text": return <div style={{ ...st, ...BODY, fontSize: b.size ?? 30, lineHeight: 1.3, color: b.color ?? "#33464B" }}>{b.text}</div>;
    case "divider": return <div style={{ ...st, height: 2, background: "#E3E8E7" }} />;
    case "chip": return <div style={{ ...st, alignSelf: "flex-start", display: "flex", alignItems: "center", gap: 10, height: 44, padding: "0 18px 0 8px", borderRadius: 22, background: "#EEF2F1" }}>
      {b.logo && <IconTile logo={b.logo} size={30} radius={8} bg="#FFFFFF" set="blockchip" />}<div style={{ ...BODY, fontSize: 24, color: TEAL_D }}>{b.text}</div></div>;
    case "field": {
      const n = t < b.t0 ? 0 : Math.floor((t - b.t0) * (b.rate ?? 60) + 1e-6), v = (b.value ?? "").slice(0, n), typing = t >= b.t0 && n < (b.value ?? "").length;
      const focus = t >= (b.focusAt ?? b.t0) && (typing || n === 0);
      return <div style={st}><div style={{ ...BODY, fontSize: 22, color: "#5A6A70", marginBottom: 6 }}>{b.label}</div>
        <div style={{ height: 62, borderRadius: 12, border: `2px solid ${focus ? EMBER : "#C9D2D1"}`, boxShadow: focus ? `0 0 0 3px rgba(244,124,74,0.25)` : undefined, display: "flex", alignItems: "center", padding: "0 18px", ...BODY, fontSize: 28, color: TEAL_D, boxSizing: "border-box", background: "#fff" }}>
          {v}{typing && <span style={{ display: "inline-block", width: 2, height: 30, marginLeft: 2, background: TEAL_D }} />}</div></div>;
    }
    case "button": {
      const pr = b.pressAt !== undefined && t >= b.pressAt && t < b.pressAt + 2 / 30 ? 0.92 : 1;
      return <div style={{ ...st, alignSelf: "flex-start", height: 60, padding: "0 30px", borderRadius: 14, background: b.color ?? RUST, display: "flex", alignItems: "center", ...HEAVY, fontSize: 26, color: INK, transform: `${st.transform} scale(${pr})` }}>{b.text}</div>;
    }
    case "row": {
      const ok = b.tickAt !== undefined && t >= b.tickAt;
      return <div style={{ ...st, display: "flex", alignItems: "center", gap: 16, padding: "12px 16px", borderRadius: 14, background: "#F3F6F5" }}>
        {b.logo && <IconTile logo={b.logo} size={48} radius={12} bg="#FFFFFF" set="row" />}
        <div style={{ flex: 1, minWidth: 0 }}><div style={{ ...BODY, fontSize: 28, color: TEAL_D }}>{b.title}</div>{b.sub && <div style={{ ...BODY, fontSize: 22, color: "#5A6A70" }}>{b.sub}</div>}</div>
        {ok && <svg width={36} height={36} viewBox="0 0 20 20"><circle cx={10} cy={10} r={9.5} fill={RUST} /><path d="M5.5 10.3 L8.6 13.2 L14.6 6.9" fill="none" stroke={INK} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" /></svg>}
      </div>;
    }
    case "image": return <div style={{ ...st, height: b.h ?? 240, display: "flex", justifyContent: "center" }}><Img src={staticFile(b.src)} style={{ height: "100%", maxWidth: "100%", objectFit: "contain" }} /></div>;
  }
  return null;
};

/** the window: chrome + body slot. children(g) draws the body in BODY px (0, 0 = top-left under the bar) */
export const RebuiltWinView: React.FC<{ t: number; p: any; panel?: any; children?: (g: WinGeo) => React.ReactNode }> = ({ t, p, panel, children }) => {
  const [dx, dy, dw, dh] = panel?.box ?? PANEL.split;      // default box = the current panel (split, out or screen)
  const X = p.x ?? dx, Y = p.y ?? dy, W = p.w ?? dw, H = p.h ?? dh, bar = p.bar ?? 64, at = p.at ?? 0;
  if (t < at || (p.until !== undefined && t >= p.until)) return null;
  const g: WinGeo = { x: X, y: Y, w: W, h: H, bar, bodyTop: bar, bodyH: H - bar };
  const en = presentAt(t, at, p.enter, { x: X, y: Y, w: W, h: H });
  const pu = p.punch ? 1 + ((p.punch.to ?? 1.06) - 1) * (t < p.punch.at ? 0 : ease(clamp((t - p.punch.at) / 0.18))) * (p.punch.back !== undefined ? 1 - ease(clamp((t - p.punch.back) / 0.2)) : 1) : 1;
  // hop: the body slides out left and the next page slides in from the right (dir 1) over dur
  let hopX = 0;
  (p.hop ?? []).forEach((h: any) => { const d = h.dur ?? 0.3, u = (t - h.at) / d; if (u >= 0 && u < 1) hopX = (u < 0.5 ? -ease(u * 2) : 1 - ease((u - 0.5) * 2)) * W * (h.dir ?? 1); });
  const dim = kLin(p.dim, t, 0);
  const toBox = (q: P | any): [number, number] => (q[2] === "body" ? [q[0], bar + q[1]] : [q[0], q[1]]);
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: en.tr === "none" ? `scale(${pu})` : `${en.tr} scale(${pu})`, transformOrigin: en.origin, opacity: en.op }}>
      <div style={{ position: "absolute", left: X, top: Y, width: W, height: H, borderRadius: p.radius ?? 22, overflow: "hidden", background: p.bg ?? "#FFFFFF",
        boxShadow: `0 ${10 + 18 * en.sh}px ${30 + 30 * en.sh}px rgba(0,0,0,${0.22 + 0.2 * en.sh}), 0 6px 14px rgba(0,0,0,0.2)` }}>
        <div style={{ position: "absolute", left: hopX, top: bar, width: W, height: H - bar, overflow: "hidden" }}>
          {children ? children(g) : (
            <div style={{ position: "absolute", left: 36, top: 30, right: 36, bottom: 30, display: "flex", flexDirection: "column", gap: p.gap ?? 18 }}>
              {(p.blocks ?? []).map((b: any, k: number) => <Block key={k} b={b} t={t} w={W - 72} />)}
            </div>
          )}
        </div>
        {dim > 0 && <div style={{ position: "absolute", left: 0, top: bar, width: W, height: H - bar, background: TEAL_D, opacity: dim * 0.72 }} />}
        <AddressBar t={t} w={W} bar={bar} url={p.url ?? ""} favicon={p.favicon} title={p.title} chip={p.chip} />
        {(p.ripples ?? []).filter((r: any) => t >= r.at && t < r.at + 0.26).map((r: any, k: number) => {
          const c = (t - r.at) / 0.26, [rx, ry] = toBox([r.x, r.y, r.space ?? "body"]), R = 60 * (0.15 + 0.85 * (1 - Math.pow(1 - c, 3)));
          return <div key={"r" + k} style={{ position: "absolute", left: rx - R, top: ry - R, width: 2 * R, height: 2 * R, borderRadius: "50%", border: `6px solid ${EMBER}`, background: "rgba(244,124,74,0.18)", opacity: 1 - c, boxSizing: "border-box" }} />;
        })}
      </div>
      {/* Clawd is NOT clipped by the window: tools/clawd_bounds.py proves he stays inside the panel box */}
      {p.actors && <div style={{ position: "absolute", left: X, top: Y, width: 0, height: 0 }}><Actors actors={p.actors as Actor[]} t={t} toBox={toBox as any} /></div>}
    </div>
  );
};

const RebuiltWin: React.FC<CustomProps> = ({ t, props, panel }) => <RebuiltWinView t={t} p={props} panel={panel} />;
export default RebuiltWin;
