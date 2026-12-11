// Reel 95 rebuild (2026-12-10): ONE big window playing REAL recorded runs (caps/95/real, retimed to the voice by
// reels/95/capture_rb/build_seq_rb.py), the same standard as custom/95/browser.tsx but data driven, so each section's spec
// carries its own pages and its own Clawd track (custom/_shared/clawd.tsx; browser.tsx, clawd_pw3.ts and clawd.tsx untouched).
// Pages switch by a hop (old page slides out, new slides in) or a pull (the old page is hauled off sideways by Clawd on a rope,
// uncovering the new page underneath). Clawd can carry a card cut from a real frame and drop it (it shrinks into a target).
// Camera keyframes [t, cx, cy, z, dur] in page source CSS px (1280 x 800), as in cam.tsx. Kit tokens only.
// props: at, x, y, w, h, radius, bar (0 = no address bar), urls [[t, url]], label {text, logos[], at, punch},
//   pages [{at, seq {dir, n, at} | src, sw, sh, cam, push, pushAt, enter {kind: "hop" | "pull" | "cut", dur, dir, t1}, marks}],
//   clawd {track, u}, ripples [{at, x, y, page?}], rope {t0, t1, hook [x, y] (card px, moves with the pulled page)},
//   carry {t0, drop, t1, src, sw, sh, crop [x, y, w, h], w, to [x, y] (card px)}
import React from "react";
import { Img, interpolate } from "remotion";
import { evolvePath } from "@remotion/paths";
import { CustomProps } from "../../src/Section";
import { Card, asset, lin, popT, punch, draw, circlePath, linePath, PEN, EMBER, INK, TEAL_D, HEAVY, BODY } from "../../kit";
import { camAt } from "./cam";
import { ClawdSprite, Dust, placeClawd, P } from "../_shared/clawd";
import { Actors } from "../_shared/actors";
import { WsProp } from "../_shared/workshop";
// 2026-12-11 (clawdled1211), optional: clawd.actors (custom/_shared/actors.tsx: uniforms, held props, carries) instead of
//   clawd.track; grow {at, dur, from [x, y, w, h]} (frame px: the window unfolds out of that rect); props (Workshop props in
//   frame px drawn over the window); rope / carry / ripples are tagged for tools/clawd_bounds.py.

const ease = (p: number) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);

const Win: React.FC<CustomProps> = ({ t, props: p }) => {
  const at: number = p.at ?? 0;
  const barH: number = p.bar ?? 0;
  const pw = p.w, ph = p.h - barH;
  const pages: any[] = p.pages ?? [];
  let pi = 0; pages.forEach((q, i) => { if (t >= q.at) pi = i; });
  const cur = pages[pi];
  const view = (q: any) => {
    let [cx, cy, z] = camAt(q.cam, t);
    z *= 1 + (q.push ?? 0) * Math.max(0, t - (q.pushAt ?? q.at));
    return [cx, cy, z];
  };
  const srcOf = (q: any, tt: number) => {
    if (!q.seq) return q.src;
    const S = q.seq;
    // optional (final1210): start/end/speed, or map [[t, frame], ...] (linear between keys) to skip dead frames of the run
    let i = Math.floor((tt - S.at) * 30 * (S.speed ?? 1)) + (S.start ?? 0);
    if (S.map) {
      const m: number[][] = S.map; i = m[m.length - 1][1];
      if (tt <= m[0][0]) i = m[0][1];
      else for (let k = 1; k < m.length; k++) if (tt < m[k][0]) { i = Math.floor(m[k - 1][1] + (m[k][1] - m[k - 1][1]) * (tt - m[k - 1][0]) / (m[k][0] - m[k - 1][0])); break; }
    }
    i = Math.max(S.start ?? 0, Math.min(Math.min(S.n - 1, S.end ?? 1e9), i));
    return `${q.seq.dir}/f${String(i + 1).padStart(3, "0")}.jpg`;
  };
  const page = (q: any, dx: number, tt: number, key: string) => {
    const [cx, cy, z] = view(q);
    return (
      <div key={key} style={{ position: "absolute", left: pw / 2 - cx * z + dx, top: ph / 2 - cy * z, width: q.sw, height: q.sh, transform: `scale(${z})`, transformOrigin: "0 0" }}>
        <Img src={asset(srcOf(q, tt))} style={{ position: "absolute", left: 0, top: 0, width: q.sw, height: q.sh }} />
        {(q.marks ?? []).map((m: any, k: number) => {
          if (t < m.at) return null;
          const d = m.type === "circle" ? circlePath(m.cx, m.cy, m.rx, m.ry, m.seed ?? 2) : linePath(m.x0, m.y0, m.x1, m.y1 ?? m.y0, (m.bend ?? 4) / z);
          const ev = evolvePath(Math.min(1, draw(t, m.at, m.dur ?? 0.28)), d);
          return (
            <svg key={k} width={q.sw} height={q.sh} viewBox={`0 0 ${q.sw} ${q.sh}`} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
              <path d={d} fill="none" stroke={m.color === "ember" ? EMBER : PEN} strokeWidth={(m.w0 ?? 9) / z} strokeLinecap="round" strokeDasharray={ev.strokeDasharray} strokeDashoffset={ev.strokeDashoffset} />
            </svg>
          );
        })}
      </div>
    );
  };
  // page layers: hop (both slide) or pull (the old page on top, hauled off sideways)
  const en = cur.enter ?? { kind: "cut" };
  const prev = pi > 0 ? pages[pi - 1] : null;
  let layers: React.ReactNode[] = [page(cur, 0, t, "c")];
  let pullDx = 0;
  if (prev && en.kind === "hop" && t < cur.at + (en.dur ?? 0.3)) {
    const hp = ease(lin(t, cur.at, cur.at + (en.dur ?? 0.3), 0, 1)), dir = en.dir ?? 1;
    layers = [page(prev, -hp * pw * dir, cur.at - 1 / 30, "p"), page(cur, (1 - hp) * pw * dir, t, "c")];
  }
  if (prev && en.kind === "pull" && t < (en.t1 ?? cur.at + 0.6)) {
    // follows the rope: slow heave while Clawd leans in, then he runs and the page goes with him, speeding off
    const t1 = en.t1 ?? cur.at + 0.6, u = lin(t, cur.at, t1, 0, 1), dir = en.dir ?? -1;
    pullDx = dir * (pw + 60) * (u * u * (0.35 + 0.65 * u));
    if (en.keys) {   // [[t, dx]]: the page moves exactly with Clawd's run, then flies off
      const ks: number[][] = en.keys; pullDx = ks[ks.length - 1][1];
      if (t <= ks[0][0]) pullDx = ks[0][1];
      else for (let i = 1; i < ks.length; i++) if (t < ks[i][0]) { pullDx = ks[i - 1][1] + (ks[i][1] - ks[i - 1][1]) * (t - ks[i - 1][0]) / (ks[i][0] - ks[i - 1][0]); break; }
    }
    layers = [page(cur, 0, t, "c"), <div key="pp" style={{ position: "absolute", inset: 0, boxShadow: "0 0 40px rgba(0,0,0,0.25)" }}>{page(prev, pullDx, cur.at, "p")}</div>];
  }
  // url bar
  const urls: [number, string][] = p.urls ?? [];
  let ui = 0; urls.forEach((u, i) => { if (t >= u[0]) ui = i; });
  const url = urls.length ? urls[ui][1] : "";
  const uIn = ui > 0 ? ease(lin(t, urls[ui][0], urls[ui][0] + 0.18, 0, 1)) : 1;
  const L = p.label;
  const lp = L ? punch(t, L.punch, 1.12) : 1;
  const lab = L ? popT(t, L.at ?? at, 300, 16) : 0;
  // Clawd lives in window px (y measured from the window top, bar included); page px go through the current page's camera
  const [cx, cy, z] = view(cur);
  const toBox = (q: P): [number, number] => (q[2] === "card" ? [q[0], q[1]] : [pw / 2 + (q[0] - cx) * z, barH + ph / 2 + (q[1] - cy) * z]);
  const C = p.clawd;
  const U = C?.u ?? C?.actors?.[0]?.u ?? 6;
  const trk = C?.track ?? C?.actors?.[0]?.track;
  const cl = C && trk ? placeClawd(trk, t, toBox) : null;
  const e = p.pop === false ? 1 : popT(t, at, 300, 16);
  const sc = interpolate(e, [0, 1], [0.6, 1]);
  // rope from his hands to a hook on the page being pulled
  const R = p.rope;
  let rope: React.ReactNode = null;
  if (R && cl && cl.visible && t >= R.t0 && t < R.t1) {
    const hx = R.hook[0] + pullDx, hy = R.hook[1];
    const ax = cl.x + (hx > cl.x ? 9 : -9) * U * 0.6, ay = cl.y - 11 * U;
    const thrown = lin(t, R.t0, R.t0 + 0.14, 0, 1);
    const ex = ax + (hx - ax) * thrown, ey = ay + (hy - ay) * thrown;
    const sag = t < (R.taut ?? R.t0 + 0.14) ? 26 : 4;
    rope = (
      <svg width={pw} height={p.h} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        <g data-clawd="prop" data-clawd-id="rope">
        <path d={`M ${ax} ${ay} Q ${(ax + ex) / 2} ${(ay + ey) / 2 + sag} ${ex} ${ey}`} fill="none" stroke="#7A5A3A" strokeWidth={U * 0.9} strokeLinecap="round" />
        {thrown >= 1 && <rect x={ex - U * 1.6} y={ey - U * 1.6} width={U * 3.2} height={U * 3.2} fill={INK} stroke="#7A5A3A" strokeWidth={U * 0.6} />}
        </g>
      </svg>
    );
  }
  // a card cut from a real frame, carried over his head and dropped into the target
  const K = p.carry;
  let carry: React.ReactNode = null;
  if (K && cl && t >= K.t0 && t < K.t1) {
    const [kx, ky, kw, kh] = K.crop, w = K.w, h = (w * kh) / kw;
    let x = cl.x - w / 2, y = cl.y - 23 * U - h, s = 1, op = 1;
    if (t >= K.drop) {
      const u = ease(lin(t, K.drop, K.drop + 0.16, 0, 1));
      x = x + (K.to[0] - w / 2 - x) * u; y = y + (K.to[1] - h / 2 - y) * u; s = 1 - 0.75 * u; op = 1 - lin(t, K.drop + 0.1, K.drop + 0.18, 0, 1);
    } else {
      const pk = popT(t, K.t0, 300, 16); s = interpolate(pk, [0, 1], [0.3, 1]);
    }
    carry = (
      <div data-clawd="prop" style={{ position: "absolute", left: x, top: y, width: w, height: h, transform: `scale(${s}) rotate(${t < K.drop ? Math.sin(t * 9) * 2 : 0}deg)`, opacity: op,
        borderRadius: 10, overflow: "hidden", background: "#fff", boxShadow: "0 10px 24px rgba(0,0,0,0.35)", border: `3px solid ${EMBER}` }}>
        <Img src={asset(K.src)} style={{ position: "absolute", left: -kx * (w / kw), top: -ky * (w / kw), width: K.sw * (w / kw), height: K.sh * (w / kw) }} />
      </div>
    );
  }
  let gT = `scale(${sc})`, gO = `${p.x + p.w / 2}px ${p.y + p.h / 2}px`;
  if (p.grow && t < p.grow.at + (p.grow.dur ?? 0.27)) {   // unfolds out of a rect (e.g. a torn book page)
    const [fx, fy, fw, fh] = p.grow.from, g = ease(lin(t, p.grow.at, p.grow.at + (p.grow.dur ?? 0.27), 0, 1));
    const sx = fw / p.w + (1 - fw / p.w) * g, sy = fh / p.h + (1 - fh / p.h) * g;
    gT = `translate(${(fx - p.x) * (1 - g)}px, ${(fy - p.y) * (1 - g)}px) scale(${sx}, ${sy})`; gO = `${p.x}px ${p.y}px`;
  }
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: gT, transformOrigin: gO, opacity: p.grow ? 1 : Math.min(1, e * 2) }}>
      <Card x={p.x} y={p.y} w={p.w} h={p.h} radius={p.radius ?? 20} bg="#fff">
        {barH > 0 && (
          <div style={{ position: "absolute", left: 0, top: 0, width: pw, height: barH, background: "#16262C", display: "flex", alignItems: "center", padding: "0 12px", boxSizing: "border-box", gap: 12 }}>
            <div style={{ flex: 1, height: 42, borderRadius: 21, background: TEAL_D, display: "flex", alignItems: "center", padding: "0 16px", overflow: "hidden", minWidth: 0 }}>
              <svg width="16" height="20" viewBox="0 0 16 20" style={{ marginRight: 10, flexShrink: 0 }}><rect x="1" y="8" width="14" height="11" rx="2.5" fill="rgba(245,247,246,0.7)" /><path d="M4 8 V5.5 a4 4 0 0 1 8 0 V8" fill="none" stroke="rgba(245,247,246,0.7)" strokeWidth="2.2" /></svg>
              <div style={{ ...BODY, color: INK, fontSize: 24, whiteSpace: "nowrap", overflow: "hidden", transform: `translateY(${(1 - uIn) * 30}px)`, opacity: uIn }}>
                {url.split("/")[0]}<span style={{ color: "rgba(245,247,246,0.55)" }}>{url.includes("/") ? "/" + url.split("/").slice(1).join("/") : ""}</span>
              </div>
            </div>
            {L && (
              <div style={{ display: "flex", alignItems: "center", gap: 8, flexShrink: 0, transform: `scale(${interpolate(lab, [0, 1], [0.5, 1]) * lp})`, opacity: Math.min(1, lab * 2), transformOrigin: "100% 50%" }}>
                {(L.logos ?? []).map((s: string, k: number) => <Img key={k} src={asset(s)} style={{ width: 34, height: 34, objectFit: "contain" }} />)}
                <div style={{ ...HEAVY, color: INK, fontSize: 24, letterSpacing: 0.3 }}>{L.text}</div>
              </div>
            )}
          </div>
        )}
        <div style={{ position: "absolute", left: 0, top: barH, width: pw, height: ph, overflow: "hidden", background: "#fff" }}>{layers}</div>
        {(C || p.ripples) && (
          <div style={{ position: "absolute", left: 0, top: 0, width: pw, height: p.h, overflow: "hidden" }}>
            {(p.ripples ?? []).filter((r: any) => t >= r.at && t < r.at + 0.26).map((r: any, k: number) => {
              const c = (t - r.at) / 0.26, g = 1 - Math.pow(1 - c, 3), [rx, ry] = toBox([r.x, r.y, r.space ?? "page"]), RR = 65 * z * (0.15 + 0.85 * g);
              return <div key={k} style={{ position: "absolute", left: rx - RR, top: ry - RR, width: 2 * RR, height: 2 * RR, borderRadius: "50%",
                border: `${Math.max(3, 6 * z)}px solid ${EMBER}`, background: "rgba(244,124,74,0.18)", opacity: 1 - c, boxSizing: "border-box" }} />;
            })}
            {rope}
            {C && C.track && <Dust track={C.track} t={t} toBox={toBox} u={U} />}
            {C && C.track && cl && cl.visible && <ClawdSprite x={cl.x} y={cl.y} gy={cl.gy} air={cl.air} u={U} pose={cl.pose} />}
            {carry}
          </div>
        )}
      </Card>
      {C && C.actors && <div style={{ position: "absolute", left: p.x, top: p.y, width: 0, height: 0 }}><Actors actors={C.actors} t={t} toBox={toBox} /></div>}
      {(p.props ?? []).map((q: any, k: number) => <WsProp key={k} q={q} t={t} />)}
    </div>
  );
};
export default Win;
