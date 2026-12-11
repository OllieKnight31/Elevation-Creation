// Reel 95 v2 (2026-12-09): ONE big browser window playing a REAL Playwright run (caps/95/real/pw2_run, retimed to the voice
// by reels/95/capture_pw2/build_seq.py). The page frames are real 2x screenshots; the cursor and click ripple were drawn
// INSIDE the real page during the run. With props.clawd = "pw3" the window plays the cursor-free re-run (pw3_run ->
// seq_pw3, build_seq_pw3.py) and Clawd, the pixel Claude Code character (custom/_shared/clawd.tsx), is the pointer: he
// follows the real mouse, stomps the links (his landing draws the ripple), taps the fields as they fill and makes the hop
// between sites, on the track in custom/95/clawd_pw3.ts. Around it: a plain address bar showing the run's real URL (it swaps, with a slide
// of the page, on the hop between sites) and a "CLAUDE IS DRIVING" label with the real Claude and Playwright logos.
// Camera keyframes [t, cx, cy, z, dur] in source CSS px (1280 x 800), as in cam.tsx. Kit tokens only.
// props: seq {dir, n, at}, sw, sh, x, y, w, h, bar, urls [[t, url]], label, labelAt, labelPunch, cam, push, hop {at, dur, dir (1 = new site from the right, -1 = from the left)},
//        hide [[t0, t1]], reenter, marks (circle / underline in source px), at
import React from "react";
import { Img, interpolate } from "remotion";
import { evolvePath } from "@remotion/paths";
import { CustomProps } from "../../src/Section";
import { Card, asset, lin, popT, punch, draw, circlePath, linePath, PEN, EMBER, INK, TEAL_D, HEAVY, BODY } from "../../kit";
import { camAt } from "./cam";
import { ClawdSprite, Dust, placeClawd, P } from "../_shared/clawd";
import { TRACK as TRACK0, MOUSE, MOUSE_AT, RIPPLES as RIPPLES0 } from "./clawd_pw3";
import { Actors } from "../_shared/actors";
// 2026-12-11 (clawdled1211), all optional: track (overrides clawd_pw3 TRACK), actors (custom/_shared/actors.tsx, drawn
//   unclipped over the window, card px or page px, "follow" uses the real Playwright mouse), ripples (override),
//   enter "bottom" (springs up bottom-anchored 0 -> 105 -> 100% over 6 f), wheels {at, spinAt} (4 pixel wheels under the
//   window, drop on with a 2 f bounce, spin from spinAt; tagged for tools/clawd_bounds.py).

const ease = (p: number) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);

const Wheels: React.FC<{ t: number; x: number; y: number; w: number; h: number; wh: any }> = ({ t, x, y, w, h, wh }) => {
  if (t < wh.at) return null;
  const u = wh.u ?? 5, d = (t - wh.at) * 30;                     // frames since they dropped on
  const drop = d < 3 ? -40 * (1 - d / 3) : d < 5 ? -6 * Math.sin(((d - 3) / 2) * Math.PI) : 0;
  const spin = wh.spinAt !== undefined && t >= wh.spinAt ? (t - wh.spinAt) * 900 : 0;
  const xs = [x + w * 0.12, x + w * 0.32, x + w * 0.68, x + w * 0.88];
  return <>{xs.map((cx, k) => (
    <svg key={k} data-clawd="ride" width={12 * u} height={12 * u} viewBox="0 0 12 12" shapeRendering="crispEdges"
      style={{ position: "absolute", left: cx - 6 * u, top: y + h - 3 * u + drop, overflow: "visible" }}>
      <rect x={2} y={0} width={8} height={12} fill="#16262C" /><rect x={0} y={2} width={12} height={8} fill="#16262C" />
      <rect x={1} y={1} width={10} height={10} fill="#16262C" />
      <g transform={`rotate(${spin} 6 6)`}><rect x={4} y={4} width={4} height={4} fill="#9AA3A6" /><rect x={5.5} y={1.5} width={1} height={3} fill="#5A6A70" /><rect x={5.5} y={7.5} width={1} height={3} fill="#5A6A70" /><rect x={1.5} y={5.5} width={3} height={1} fill="#5A6A70" /><rect x={7.5} y={5.5} width={3} height={1} fill="#5A6A70" /></g>
    </svg>))}</>;
};

const Browser: React.FC<CustomProps> = ({ t, props: p }) => {
  const at: number = p.at ?? 0;
  const TRACK = p.track ?? TRACK0, RIPPLES = p.ripples ?? RIPPLES0;
  if ((p.hide ?? []).some((h: number[]) => t >= h[0] && t < h[1])) return null;
  const q = p.seq;
  // final1210: optional q.map [[t, frame], ...] (linear between keys), q.start, q.speed; without them the original timing
  const idx = (tt: number) => {
    let i = Math.floor((tt - q.at) * 30 * (q.speed ?? 1)) + (q.start ?? 0);
    if (q.map) {
      const m: number[][] = q.map; i = m[m.length - 1][1];
      if (tt <= m[0][0]) i = m[0][1];
      else for (let k = 1; k < m.length; k++) if (tt < m[k][0]) { i = Math.floor(m[k - 1][1] + (m[k][1] - m[k - 1][1]) * (tt - m[k - 1][0]) / (m[k][0] - m[k - 1][0])); break; }
    }
    return Math.max(0, Math.min(q.n - 1, i));
  };
  const src = (i: number) => `${q.dir}/f${String(i + 1).padStart(3, "0")}.jpg`;
  const barH: number = p.bar ?? 64;
  const pw = p.w, ph = p.h - barH;
  let [cx, cy, z] = camAt(p.cam, t);
  z *= 1 + (p.push ?? 0) * Math.max(0, t - at);
  // enter pop, and a quicker pop when the window comes back after a full face shot
  const re: number | undefined = p.reenter;
  let e = re !== undefined && t >= re ? popT(t, re, 340, 18) : popT(t, at, 300, 16);
  let sc = interpolate(e, [0, 1], [re !== undefined && t >= re ? 0.86 : 0.6, 1]);
  let origin = `${p.x + p.w / 2}px ${p.y + p.h / 2}px`;
  if (p.enter === "bottom") {   // 0 -> 105 -> 100% over 6 f, bottom anchored
    const f = (t - at) * 30; sc = f >= 6 ? 1 : f < 4 ? 1.05 * Math.max(0.02, f / 4) : 1.05 - 0.05 * (f - 4) / 2; e = 1;
    origin = `${p.x + p.w / 2}px ${p.y + p.h}px`;
  }
  if (p.enter === "cut") { sc = 1; e = 1; }
  // the hop: old page slides out left, new site slides in from the right
  const hop = p.hop;
  const hp = hop ? ease(lin(t, hop.at, hop.at + (hop.dur ?? 0.24), 0, 1)) : 1;
  const hopping = hop && t >= hop.at && hp < 1;
  const urls: [number, string][] = p.urls ?? [];
  let ui = 0; urls.forEach((u, i) => { if (t >= u[0]) ui = i; });
  const url = urls.length ? urls[ui][1] : "";
  const uChange = urls.length ? urls[ui][0] : -9;
  const uIn = ui > 0 ? ease(lin(t, uChange, uChange + 0.18, 0, 1)) : 1;
  const lp = punch(t, p.labelPunch, 1.12);
  const lab = popT(t, p.labelAt ?? at, 300, 16);
  const page = (s: string, dx: number) => (
    <div style={{ position: "absolute", left: pw / 2 - cx * z + dx, top: ph / 2 - cy * z, width: p.sw, height: p.sh, transform: `scale(${z})`, transformOrigin: "0 0" }}>
      <Img src={asset(s)} style={{ position: "absolute", left: 0, top: 0, width: p.sw, height: p.sh }} />
      {!hopping && dx === 0 && (p.marks ?? []).map((m: any, k: number) => {
        if (t < m.at) return null;
        const d = m.type === "circle" ? circlePath(m.cx, m.cy, m.rx, m.ry, m.seed ?? 2) : linePath(m.x0, m.y0, m.x1, m.y1 ?? m.y0, (m.bend ?? 4) / z);
        const ev = evolvePath(Math.min(1, draw(t, m.at, m.dur ?? 0.3)), d);
        return (
          <svg key={k} width={p.sw} height={p.sh} viewBox={`0 0 ${p.sw} ${p.sh}`} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
            <path d={d} fill="none" stroke={m.color === "ember" ? EMBER : PEN} strokeWidth={(m.w0 ?? 9) / z} strokeLinecap="round" strokeDasharray={ev.strokeDasharray} strokeDashoffset={ev.strokeDashoffset} />
          </svg>
        );
      })}
    </div>
  );
  const cur = src(idx(t));
  // Clawd lives in card px: page source px go through the same camera as the page
  const toBox = (q: P): [number, number] => (q[2] === "card" ? [q[0], q[1]] : [pw / 2 + (q[0] - cx) * z, barH + ph / 2 + (q[1] - cy) * z]);
  const mouse = (tt: number): [number, number] => MOUSE[Math.max(0, Math.min(MOUSE.length - 1, Math.floor((tt - MOUSE_AT) * 30)))];
  const U = p.clawdU ?? 6;
  const cl = p.clawd ? placeClawd(TRACK, t, toBox, mouse) : null;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: `scale(${sc})`, transformOrigin: origin, opacity: Math.min(1, e * 2) }}>
      <Card x={p.x} y={p.y} w={p.w} h={p.h} radius={p.radius ?? 22} bg="#fff">
        {/* address bar */}
        <div style={{ position: "absolute", left: 0, top: 0, width: pw, height: barH, background: "#16262C", display: "flex", alignItems: "center", padding: "0 12px", boxSizing: "border-box", gap: 12 }}>
          <div style={{ flex: 1, height: 42, borderRadius: 21, background: TEAL_D, display: "flex", alignItems: "center", padding: "0 16px", overflow: "hidden", position: "relative", minWidth: 0 }}>
            <svg width="16" height="20" viewBox="0 0 16 20" style={{ marginRight: 10, flexShrink: 0 }}><rect x="1" y="8" width="14" height="11" rx="2.5" fill="rgba(245,247,246,0.7)" /><path d="M4 8 V5.5 a4 4 0 0 1 8 0 V8" fill="none" stroke="rgba(245,247,246,0.7)" strokeWidth="2.2" /></svg>
            <div style={{ ...BODY, color: INK, fontSize: 24, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", transform: `translateY(${(1 - uIn) * 30}px)`, opacity: uIn }}>
              {url.split("/")[0]}<span style={{ color: "rgba(245,247,246,0.55)" }}>{url.includes("/") ? "/" + url.split("/").slice(1).join("/") : ""}</span>
            </div>
          </div>
          {p.label && (
            <div style={{ display: "flex", alignItems: "center", gap: 8, flexShrink: 0, transform: `scale(${interpolate(lab, [0, 1], [0.5, 1]) * lp})`, opacity: Math.min(1, lab * 2), transformOrigin: "100% 50%" }}>
              <Img src={asset("shared/logos/claude.icon.svg")} style={{ width: 34, height: 34 }} />
              <Img src={asset("shared/logos/playwright.svg")} style={{ width: 40, height: 34, objectFit: "contain" }} />
              <div style={{ ...HEAVY, color: INK, fontSize: 24, letterSpacing: 0.3 }}>{p.label}</div>
              <div style={{ width: 12, height: 12, borderRadius: 6, background: EMBER, opacity: 0.55 + 0.45 * Math.abs(Math.sin(t * 5)) }} />
            </div>
          )}
        </div>
        {/* the real page */}
        <div style={{ position: "absolute", left: 0, top: barH, width: pw, height: ph, overflow: "hidden", background: "#fff" }}>
          {hopping ? (
            <>
              {page(src(idx(hop.at - 1 / 30)), -hp * pw * (hop.dir ?? 1))}
              {page(cur, (1 - hp) * pw * (hop.dir ?? 1))}
            </>
          ) : page(cur, 0)}
        </div>
        {cl && (
          <>
            <div style={{ position: "absolute", left: 0, top: barH, width: pw, height: ph, overflow: "hidden" }}><div style={{ position: "absolute", left: 0, top: -barH }}>
            {RIPPLES.filter((r) => t >= r.at && t < r.at + 0.26).map((r, k) => {
              const c = (t - r.at) / 0.26, g = 1 - Math.pow(1 - c, 3), [rx, ry] = toBox([r.x, r.y, "page"]), R = 65 * z * (0.15 + 0.85 * g);
              return <div key={k} style={{ position: "absolute", left: rx - R, top: ry - R, width: 2 * R, height: 2 * R, borderRadius: "50%",
                border: `${Math.max(3, 6 * z)}px solid ${EMBER}`, background: "rgba(244,124,74,0.18)", opacity: 1 - c, boxSizing: "border-box" }} />;
            })}
            </div></div>
            <Dust track={TRACK} t={t} toBox={toBox} u={U} />
            {cl.visible && <ClawdSprite x={cl.x} y={cl.y} gy={cl.gy} air={cl.air} u={U} pose={cl.pose} />}
          </>
        )}
        {p.actors && (p.ripples ?? []).length > 0 && <div style={{ position: "absolute", left: 0, top: barH, width: pw, height: ph, overflow: "hidden" }}><div style={{ position: "absolute", left: 0, top: -barH }}>
          {RIPPLES.filter((r: any) => t >= r.at && t < r.at + 0.26).map((r: any, k: number) => {
            const c = (t - r.at) / 0.26, g = 1 - Math.pow(1 - c, 3), [rx, ry] = toBox([r.x, r.y, "page"]), R = 65 * z * (0.15 + 0.85 * g);
            return <div key={k} style={{ position: "absolute", left: rx - R, top: ry - R, width: 2 * R, height: 2 * R, borderRadius: "50%", border: `${Math.max(3, 6 * z)}px solid ${EMBER}`, background: "rgba(244,124,74,0.18)", opacity: 1 - c, boxSizing: "border-box" }} />;
          })}</div></div>}
      </Card>
      {p.wheels && <Wheels t={t} x={p.x} y={p.y} w={p.w} h={p.h} wh={p.wheels} />}
      {p.actors && <div style={{ position: "absolute", left: p.x, top: p.y, width: 0, height: 0 }}><Actors actors={p.actors} t={t} toBox={toBox as any} mouse={mouse as any} /></div>}
    </div>
  );
};
export default Browser;
