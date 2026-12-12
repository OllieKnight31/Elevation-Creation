// PresentWin (2026-12-11, fix1211): a REAL site capture shown WHOLE. The full page (still or recorded frame sequence) is fitted
// inside the panel with nothing cropped and no camera: never a zoomed crop, never a pan (Ollie, 2026-12-11). The window is
// sized to the page's own aspect ratio, centred in the panel, and "presents itself": it rises 36 px and settles from 94 %
// on a spring (~8 f) while its shadow deepens. Same chrome as RebuiltWin (real favicon IconTile + URL + optional MCP chip).
// Use it only when the whole page reads at phone size; when the page is dense, recreate the part with RebuiltWin instead.
// See custom/_shared/CLAWD.md "Website windows".
//
// props: box? [x, y, w, h] (default the split panel 50, 240, 980, 590; face out 50, 232, 980, 782), at, until?,
//   src? (one still) | seq? {dir, n, at, map? [[t, frame]] (linear between keys)} (frames f001.jpg ...), sw, sh (source px),
//   url, favicon?, title?, chip? {logo, name, at?}, bar? (default 56), enter? ("present" | "cut" | {from, dur}),
//   marks?: [{type: "underline" | "circle", at, x0, y0, x1 | cx, cy, rx, ry, dur?}] in SOURCE px (pen on the page),
//   ripples?: [{at, x, y}] source px, actors?: Actor[] with points [x, y, "page"] (SOURCE px, mapped through the fit) or
//   [x, y, "card"] (window px), anchor?: {name: [x, y]} (named source-px spots, e.g. {"submit": [1066, 395]}, so a
//   track can use [dx, dy, "@submit"] = that spot plus an offset in screen px: the Clawd interaction anchor).
// The fit, for planning tracks: z = min(box.w / sw, (box.h - bar) / sh); window w = sw * z, h = sh * z + bar, centred in box.
import React from "react";
import { Img, staticFile } from "remotion";
import { evolvePath } from "@remotion/paths";
import { CustomProps } from "../../src/Section";
import { PEN, EMBER, circlePath, linePath, draw } from "../../kit";
import { Actors, Actor } from "./actors";
import { AddressBar, PANEL, presentAt } from "./rebuiltwin";

export const presentFit = (box: number[], sw: number, sh: number, bar = 56) => {
  const [bx, by, bw, bh] = box, z = Math.min(bw / sw, (bh - bar) / sh), w = Math.round(sw * z), h = Math.round(sh * z) + bar;
  return { z, x: Math.round(bx + (bw - w) / 2), y: Math.round(by + (bh - h) / 2), w, h, bar };
};

const frameOf = (S: any, t: number) => {
  let i = Math.floor((t - S.at) * 30);
  if (S.map) {
    const m: number[][] = S.map; i = m[m.length - 1][1];
    if (t <= m[0][0]) i = m[0][1];
    else for (let k = 1; k < m.length; k++) if (t < m[k][0]) { i = Math.floor(m[k - 1][1] + (m[k][1] - m[k - 1][1]) * (t - m[k - 1][0]) / (m[k][0] - m[k - 1][0])); break; }
  }
  i = Math.max(0, Math.min(S.n - 1, i));
  return `${S.dir}/f${String(i + 1).padStart(3, "0")}.jpg`;
};

export const PresentWinView: React.FC<{ t: number; p: any; panel?: any }> = ({ t, p, panel }) => {
  const at = p.at ?? 0;
  if (t < at || (p.until !== undefined && t >= p.until)) return null;
  const G = presentFit(p.box ?? panel?.box ?? [...PANEL.split], p.sw, p.sh, p.bar ?? 56);
  const en = presentAt(t, at, p.enter, G);
  const src = p.seq ? frameOf(p.seq, t) : p.src;
  const anchors: Record<string, number[]> = p.anchor ?? {};
  const toBox = (q: any): [number, number] => {
    const sp: string = q[2] ?? "card";
    if (sp === "page") return [q[0] * G.z, G.bar + q[1] * G.z];
    if (sp.startsWith("@")) { const a = anchors[sp.slice(1)] ?? [0, 0]; return [a[0] * G.z + q[0], G.bar + a[1] * G.z + q[1]]; }
    return [q[0], q[1]];
  };
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: en.tr === "none" ? undefined : en.tr, transformOrigin: en.origin, opacity: en.op }}>
      <div style={{ position: "absolute", left: G.x, top: G.y, width: G.w, height: G.h, borderRadius: 20, overflow: "hidden", background: "#fff",
        boxShadow: `0 ${10 + 18 * en.sh}px ${30 + 30 * en.sh}px rgba(0,0,0,${0.22 + 0.2 * en.sh}), 0 6px 14px rgba(0,0,0,0.2)` }}>
        <div style={{ position: "absolute", left: 0, top: G.bar, width: p.sw, height: p.sh, transform: `scale(${G.z})`, transformOrigin: "0 0" }}>
          <Img src={staticFile(src)} style={{ position: "absolute", left: 0, top: 0, width: p.sw, height: p.sh }} />
          {(p.marks ?? []).map((m: any, k: number) => {
            if (t < m.at) return null;
            const d = m.type === "circle" ? circlePath(m.cx, m.cy, m.rx, m.ry, m.seed ?? 2) : linePath(m.x0, m.y0, m.x1, m.y1 ?? m.y0, 4 / G.z);
            const ev = evolvePath(Math.min(1, draw(t, m.at, m.dur ?? 0.28)), d);
            return <svg key={k} width={p.sw} height={p.sh} viewBox={`0 0 ${p.sw} ${p.sh}`} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
              <path d={d} fill="none" stroke={m.color === "ember" ? EMBER : PEN} strokeWidth={(m.w0 ?? 7) / G.z} strokeLinecap="round" strokeDasharray={ev.strokeDasharray} strokeDashoffset={ev.strokeDashoffset} /></svg>;
          })}
        </div>
        <AddressBar t={t} w={G.w} bar={G.bar} url={p.url ?? ""} favicon={p.favicon} title={p.title} chip={p.chip} />
        {(p.ripples ?? []).filter((r: any) => t >= r.at && t < r.at + 0.26).map((r: any, k: number) => {
          const c = (t - r.at) / 0.26, [rx, ry] = toBox([r.x, r.y, "page"]), R = 60 * (0.15 + 0.85 * (1 - Math.pow(1 - c, 3)));
          return <div key={"r" + k} style={{ position: "absolute", left: rx - R, top: ry - R, width: 2 * R, height: 2 * R, borderRadius: "50%", border: `6px solid ${EMBER}`, background: "rgba(244,124,74,0.18)", opacity: 1 - c, boxSizing: "border-box" }} />;
        })}
      </div>
      {p.actors && <div style={{ position: "absolute", left: G.x, top: G.y, width: 0, height: 0 }}><Actors actors={p.actors as Actor[]} t={t} toBox={toBox as any} /></div>}
    </div>
  );
};

const PresentWin: React.FC<CustomProps> = ({ t, props, panel }) => <PresentWinView t={t} p={props} panel={panel} />;
export default PresentWin;
