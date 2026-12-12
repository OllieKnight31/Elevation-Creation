// Reel 95 v2 rebuild (2026-12-10): ONE big Chrome window over a REAL chrome-devtools-mcp run on a staged Google Chrome
// (caps/95/real/cd4_run, recorded by reels/95/capture_b/rec_chrome.py, retimed by capture_b/build_seq.py). The page frames
// are real 2x screenshots of the tab the MCP server brought to the front. The tab strip and address bar are DRAWN (page
// screenshots carry no browser UI) from the run's real tab titles, URLs and favicons, in kit tokens; they do not claim to
// be Chrome's own pixels. Optional: Clawd (custom/_shared/clawd.tsx) carries a plug along the window's top edge and
// plugs it into a socket there ("It plugs Claude into your Chrome"); the window then lights up as connected.
// props: seq {dir, n, at}, sw, sh, x, y, w, h, cam [[t, cx, cy, z, dur]], tabs [{title, icon}], active [[t, idx]],
//        urls [[t, url]], titles [[t, idx, title]], connectAt, flash [[t, idx]] (tab pulses, list_pages), hide [[t0, t1]],
//        scale [[t, s, dur]] (whole window, origin bottom centre), clawd {track, u, plugAt, socketX, fadeAt}, marks, at
import React from "react";
import { Img, interpolate } from "remotion";
import { CustomProps } from "../../src/Section";
import { Card, asset, lin, popT, punch, EMBER, INK, TEAL_D, RUST, HEAVY, BODY } from "../../kit";
import { camAt } from "./cam";
import { Actors } from "../_shared/actors";
// 2026-12-11 (clawdled1211), optional: clawd.uniform / clawd.id (uniformed Clawd), cableFrom [x, y] (card px: the cable starts
//   inside the window instead of off its left edge), actors (custom/_shared/actors.tsx; points in card px or page px through the
//   camera). Plug, socket, cable and Clawd are tagged for tools/clawd_bounds.py.
import { ClawdSprite, Dust, placeClawd, P, Seg } from "../_shared/clawd";

const ease = (p: number) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
const keyAt = (k: number[][] | undefined, t: number, d0: number) => {
  if (!k || !k.length) return d0;
  let v = d0;
  for (let i = 0; i < k.length; i++) {
    const [tt, s, dur] = k[i];
    const prev = i ? k[i - 1][1] : d0;
    if (t >= tt - (dur ?? 0)) v = dur ? prev + (s - prev) * ease(lin(t, tt - dur, tt, 0, 1)) : s;
  }
  return v;
};
const lastOf = <T,>(arr: [number, ...any[]][] | undefined, t: number, d: T): any => {
  let v: any = d; (arr ?? []).forEach((a) => { if (t >= a[0]) v = a; }); return v;
};

const Globe: React.FC<{ s: number }> = ({ s }) => (
  <svg width={s} height={s} viewBox="0 0 20 20"><circle cx="10" cy="10" r="8" fill="none" stroke="rgba(245,247,246,0.75)" strokeWidth="1.8" />
    <ellipse cx="10" cy="10" rx="3.6" ry="8" fill="none" stroke="rgba(245,247,246,0.75)" strokeWidth="1.5" /><path d="M2 10 H18" stroke="rgba(245,247,246,0.75)" strokeWidth="1.5" /></svg>
);

// the plug: a pixel style block plug with two prongs, drawn in card px, prongs pointing down at (x, y)
const Plug: React.FC<{ x: number; y: number; u: number; rot?: number }> = ({ x, y, u, rot = 0 }) => (
  <svg width={10 * u} height={12 * u} viewBox="0 0 10 12" shapeRendering="crispEdges"
    style={{ position: "absolute", left: x - 5 * u, top: y - 12 * u, overflow: "visible", transform: `rotate(${rot}deg)`, transformOrigin: "50% 100%" }}>
    <rect x="3.5" y="0" width="3" height="3" fill="#2B3A40" />
    <rect x="1" y="3" width="8" height="6" fill={INK} />
    <rect x="1" y="8" width="8" height="1" fill="#C9C2B8" />
    <rect x="2" y="9" width="1.4" height="3" fill="#C9C2B8" /><rect x="6.6" y="9" width="1.4" height="3" fill="#C9C2B8" />
  </svg>
);

const ChromeWin: React.FC<CustomProps> = ({ t, props: p }) => {
  const at: number = p.at ?? 0;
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
  const src = `${q.dir}/f${String(idx(t) + 1).padStart(3, "0")}.jpg`;
  // final1210: tabK [[t, k, dur]] enlarges the tab strip and address bar (k=1 default) so the open tabs read on a phone
  const K = keyAt(p.tabK, t, 1);
  const tabH = 56 * K, barH = 56 * K, top = tabH + barH;
  const pw = p.w, ph = p.h - top;
  const [cx, cy, z] = camAt(p.cam, t);
  const e = popT(t, at, 300, 16);
  const S = keyAt(p.scale, t, p.scale?.[0]?.[1] ?? 1);
  const sc = interpolate(e, [0, 1], [0.7, 1]) * S;
  const tabs: { title: string; icon?: string }[] = p.tabs ?? [];
  const act = lastOf(p.active, t, [0, 0]);
  const ai: number = act[1], aChange: number = act[0];
  const titleOf = (k: number) => { let s = tabs[k]?.title ?? ""; (p.titles ?? []).forEach((x: any) => { if (t >= x[0] && x[1] === k) s = x[2]; }); return s; };
  const urlA = lastOf(p.urls, t, [0, ""]); const url: string = urlA[1]; const uIn = ease(lin(t, urlA[0], urlA[0] + 0.18, 0, 1));
  const con = p.connectAt !== undefined && t >= p.connectAt;
  const cE = p.connectAt !== undefined ? popT(t, p.connectAt, 300, 14) : 0;
  const cP = punch(t, p.connectAt, 1.14);
  const tabW = Math.min(300 * K, (pw - 40) / Math.max(1, tabs.length));
  // Clawd and the plug live in card px of this window (top edge = y 0); they are drawn outside the clipped card
  const cl = p.clawd;
  const toBox = (qq: P): [number, number] => [p.x + qq[0], p.y + qq[1]];
  const U = cl?.u ?? 6;
  const placed = cl ? placeClawd(cl.track as Seg[], t, toBox) : null;
  if (placed && cl) {
    const s: Seg | undefined = (cl.track as Seg[]).find((g) => t >= g.t0 && t < g.t1);
    if (t < cl.plugAt) { placed.pose.armL = "fwd"; placed.pose.armR = "fwd"; placed.pose.item = 0; }
    if (s && s.pose === "press") { placed.pose.armL = "down"; placed.pose.armR = "down"; }
  }
  const plugFade = cl && placed && placed.visible ? 1 - lin(t, cl.fadeAt, cl.fadeAt + 0.2, 0, 1) : 0;
  const sockX: number = cl?.socketX ?? 760;
  let plugX = 0, plugY = 0;
  if (cl && placed) {
    const push = lin(t, cl.plugAt - 0.12, cl.plugAt, 0, 1);
    if (t < cl.plugAt - 0.12) { plugX = placed.x - p.x + 13 * U; plugY = placed.y - p.y - 5 * U; }
    else { const hx = placed.x - p.x + 13 * U, hy = placed.y - p.y - 5 * U; plugX = hx + (sockX - hx) * ease(push); plugY = hy + (4 - hy) * ease(push); }
    if (t >= cl.plugAt) { plugX = sockX; plugY = 4; }
  }
  const spark = cl ? lin(t, cl.plugAt, cl.plugAt + 0.3, 0, 1) : 1;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: `scale(${sc})`, transformOrigin: `${p.x + p.w / 2}px ${p.y + p.h}px`, opacity: Math.min(1, e * 2) }}>
      {/* the socket on the window's top edge, with its light */}
      {cl && plugFade > 0 && (
        <div data-clawd="prop" style={{ position: "absolute", left: p.x + sockX - 9 * U / 2 - 6, top: p.y - 3 * U, width: 9 * U + 12, height: 3 * U + 4, background: INK, borderRadius: 6, opacity: plugFade, boxShadow: "0 0 0 3px #2B3A40" }}>
          <div style={{ position: "absolute", left: 3 * U / 2 + 6, top: 3, width: 1.6 * U, height: 6, background: "#2B3A40" }} /><div style={{ position: "absolute", left: 6.4 * U / 1 - 4, top: 3, width: 1.6 * U, height: 6, background: "#2B3A40" }} />
          <div style={{ position: "absolute", right: 5, top: 4, width: 10, height: 10, borderRadius: 5, background: con ? EMBER : "#9AA3A6" }} />
        </div>
      )}
      <Card x={p.x} y={p.y} w={p.w} h={p.h} radius={p.radius ?? 22} bg="#fff">
        {/* tab strip, drawn from the real tab titles and favicons */}
        <div style={{ position: "absolute", left: 0, top: 0, width: pw, height: tabH, background: "#0E1D23", display: "flex", alignItems: "flex-end", padding: "0 14px", gap: 4, boxSizing: "border-box" }}>
          {tabs.map((tb, k) => {
            const on = k === ai;
            const fe = (p.flash ?? []).reduce((m: number, f: number[]) => (f[1] === k && t >= f[0] && t < f[0] + 0.4 ? Math.max(m, 1 - (t - f[0]) / 0.4) : m), 0);
            const jump = on && t >= aChange ? 1 - lin(t, aChange, aChange + 0.25, 0, 1) : 0;
            return (
              <div key={k} style={{ width: tabW, height: 46 * K, borderRadius: "14px 14px 0 0", background: on ? "#16262C" : "transparent", display: "flex", alignItems: "center", gap: 10 * K, padding: `0 ${14 * K}px`, boxSizing: "border-box",
                transform: `translateY(${-8 * jump}px)`, boxShadow: fe ? `inset 0 0 0 ${3}px rgba(244,124,74,${fe})` : undefined, position: "relative" }}>
                {on && <div style={{ position: "absolute", left: 10, right: 10, top: 0, height: 4, borderRadius: 2, background: con ? EMBER : "rgba(245,247,246,0.25)" }} />}
                {tb.icon ? <Img src={asset(tb.icon)} style={{ width: 24 * K, height: 24 * K, flexShrink: 0, borderRadius: 4, background: tb.iconBg ?? "transparent" }} /> : <Globe s={24 * K} />}
                <div style={{ ...BODY, color: on ? INK : "rgba(245,247,246,0.62)", fontSize: 21 * K, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{titleOf(k)}</div>
              </div>
            );
          })}
        </div>
        {/* address bar */}
        <div style={{ position: "absolute", left: 0, top: tabH, width: pw, height: barH, background: "#16262C", display: "flex", alignItems: "center", padding: "0 12px", boxSizing: "border-box", gap: 12 }}>
          <div style={{ flex: 1, height: 40 * K, borderRadius: 20 * K, background: TEAL_D, display: "flex", alignItems: "center", padding: "0 16px", overflow: "hidden", minWidth: 0 }}>
            <svg width="16" height="20" viewBox="0 0 16 20" style={{ marginRight: 10, flexShrink: 0 }}><rect x="1" y="8" width="14" height="11" rx="2.5" fill="rgba(245,247,246,0.7)" /><path d="M4 8 V5.5 a4 4 0 0 1 8 0 V8" fill="none" stroke="rgba(245,247,246,0.7)" strokeWidth="2.2" /></svg>
            <div style={{ ...BODY, color: INK, fontSize: 23 * K, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", transform: `translateY(${(1 - uIn) * 26}px)`, opacity: uIn }}>
              {url.split("/")[0]}<span style={{ color: "rgba(245,247,246,0.55)" }}>{url.includes("/") ? "/" + url.split("/").slice(1).join("/") : ""}</span>
            </div>
          </div>
          {p.connectAt !== undefined && (
            <div style={{ display: "flex", alignItems: "center", gap: 8, flexShrink: 0, height: 40, padding: "0 14px", borderRadius: 20,
              background: con ? RUST : "rgba(245,247,246,0.08)", transform: `scale(${(con ? interpolate(cE, [0, 1], [0.7, 1]) : 1) * cP})`, transformOrigin: "100% 50%" }}>
              <Img src={asset("shared/logos/claude.icon.svg")} style={{ width: 28, height: 28, opacity: con ? 1 : 0.35, filter: con ? "brightness(0) invert(1)" : "grayscale(1)" }} />
              <div style={{ ...HEAVY, color: con ? INK : "rgba(245,247,246,0.45)", fontSize: 22, letterSpacing: 0.3 }}>{con ? (p.label ?? "CLAUDE CONNECTED") : "NOT CONNECTED"}</div>
              {con && <div style={{ width: 11, height: 11, borderRadius: 6, background: INK, opacity: 0.55 + 0.45 * Math.abs(Math.sin(t * 5)) }} />}
            </div>
          )}
        </div>
        {/* the real page */}
        <div style={{ position: "absolute", left: 0, top, width: pw, height: ph, overflow: "hidden", background: "#fff" }}>
          <div style={{ position: "absolute", left: pw / 2 - cx * z, top: ph / 2 - cy * z, width: p.sw, height: p.sh, transform: `scale(${z})`, transformOrigin: "0 0" }}>
            <Img src={asset(src)} style={{ position: "absolute", left: 0, top: 0, width: p.sw, height: p.sh }} />
          </div>
        </div>
        {p.dimUntil !== undefined && t < p.dimUntil && <div style={{ position: "absolute", left: 0, top, width: pw, height: ph, background: "rgba(11,26,32,0.72)" }} />}
        {/* the connect sweep along the top edge */}
        {p.connectAt !== undefined && t >= p.connectAt && t < p.connectAt + 0.5 && (
          <div style={{ position: "absolute", left: 0, top: 0, width: pw * ease(lin(t, p.connectAt, p.connectAt + 0.35, 0, 1)), height: 6, background: EMBER, opacity: 1 - lin(t, p.connectAt + 0.3, p.connectAt + 0.5, 0, 1) }} />
        )}
      </Card>
      {cl && placed && (
        <>
          {plugFade > 0 && (
            <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, opacity: plugFade, overflow: "visible" }}>
              {/* the cable runs back off the window's left edge, sagging onto the top edge */}
              <path data-clawd="prop" data-clawd-id="cable" d={`M ${p.cableFrom ? p.x + p.cableFrom[0] : p.x - 120} ${p.cableFrom ? p.y + p.cableFrom[1] : p.y - 6} C ${p.x + plugX * 0.3} ${p.y + 4}, ${p.x + plugX - 60} ${p.y + plugY - 12 * U + 30}, ${p.x + plugX} ${p.y + plugY - 12 * U + 6}`}
                fill="none" stroke="#C9C2B8" strokeWidth={U * 1.3} strokeLinecap="round" />
            </svg>
          )}
          {plugFade > 0 && <div data-clawd="prop" style={{ position: "absolute", left: p.x, top: p.y, opacity: plugFade }}><Plug x={plugX} y={plugY} u={U} /></div>}
          {spark > 0 && spark < 1 && (() => {
            const R = 20 + 70 * (1 - Math.pow(1 - spark, 3));
            return <div style={{ position: "absolute", left: p.x + sockX - R, top: p.y - R, width: 2 * R, height: 2 * R, borderRadius: "50%", border: `6px solid ${EMBER}`, background: "rgba(244,124,74,0.18)", opacity: 1 - spark, boxSizing: "border-box" }} />;
          })()}
          <Dust track={cl.track} t={t} toBox={toBox} u={U} />
          {placed.visible && <ClawdSprite x={placed.x} y={placed.y} gy={placed.gy} air={placed.air} u={U} pose={placed.pose} uniform={cl.uniform} id={cl.id} />}
        </>
      )}
      {p.actors && <Actors actors={p.actors} t={t} toBox={((qq: any) => qq[2] === "page" ? [p.x + pw / 2 + (qq[0] - cx) * z, p.y + top + ph / 2 + (qq[1] - cy) * z] : [p.x + qq[0], p.y + qq[1]]) as any} />}
    </div>
  );
};
export default ChromeWin;
