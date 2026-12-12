// Actors (2026-12-11, clawdled1211): one or many Clawds driven by plain JSON, for the Workshop, ClaudeWin, the roll-call and
// any host. Each actor is a Clawd track (custom/_shared/clawd.tsx) plus per-actor keyframes. Positions are in the HOST's px;
// the host passes toBox (identity for frame px). Standalone use ({type:"custom", name:"_shared/actors"}) draws in frame px.
//
// actor: {id, u, track: Seg[], uniform?, uniformAt? (pops on over 3 f; absent = worn from the start), uniformOff?,
//   held?: [[t, kind | ""]] (step), open?: [[t, v]] (clapper, linear), visor?, goggles?, grey?, op?, sc?: [[t, v]] (linear,
//   scale about his feet), badge?: [t] (badge punch 100 -> 115 -> 100 over 3 f), tick?: t (finished tick badge from t),
//   carry?: [{t0, t1, kind: "crate" | "card" | "page" | "sheet" | "guide" | "bundle", src?, crop?, sw?, sh?, w?, h?, drop?: {at, to: [x, y], dur}}],
//   shadow?: false, flip?: [[t, -1 | 1]]}
// Every drawn piece carries data-clawd so tools/clawd_bounds.py can measure it unclipped.
import React from "react";
import { Img, staticFile } from "remotion";
import { CustomProps } from "../../src/Section";
import { ClawdSprite, Dust, placeClawd, P, Seg } from "./clawd";
import { SvgIconTile } from "./icon";

export type K = [number, number][];
export const kLin = (k: K | undefined, t: number, d: number) => {
  if (!k || !k.length) return d;
  if (t <= k[0][0]) return k[0][1];
  for (let i = 1; i < k.length; i++) if (t < k[i][0]) { const a = k[i - 1], b = k[i]; return a[1] + (b[1] - a[1]) * (t - a[0]) / Math.max(1e-6, b[0] - a[0]); }
  return k[k.length - 1][1];
};
export const kStep = <T,>(k: [number, T][] | undefined, t: number, d: T): T => {
  let v = d; (k ?? []).forEach(([a, x]) => { if (t >= a) v = x; }); return v;
};
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ease = (p: number) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);

export type Actor = { id?: string; u?: number; track: Seg[]; uniform?: string; uniformAt?: number; uniformOff?: number; held?: [number, string][];
  open?: K; visor?: K; goggles?: K; grey?: K; op?: K; sc?: K; badge?: number[]; badgeAt?: number; tick?: number; carry?: any[]; shadow?: boolean; from?: number; until?: number };

const badgeScale = (ts: number[] | undefined, t: number) => {
  let s = 1;
  (ts ?? []).forEach((b) => { const c = t - b; if (c >= 0 && c < 0.2) s = Math.max(s, c < 0.05 ? 1 + 0.15 * (c / 0.05) : 1 + 0.15 * Math.max(0, 1 - (c - 0.05) / 0.08)); });
  return s;
};

const Carried: React.FC<{ c: any; x: number; y: number; u: number; t: number }> = ({ c, x, y, u, t }) => {
  const w = c.w ?? 150, h = c.h ?? 100;
  let cx = x, cy = y - 23 * u - h / 2, s = 1, op = 1, rot = Math.sin(t * 9) * 2;
  if (c.drop && t >= c.drop.at) {
    const k = ease(clamp((t - c.drop.at) / (c.drop.dur ?? 0.13)));
    cx = cx + (c.drop.to[0] - cx) * k; cy = cy + (c.drop.to[1] - cy) * k; s = 1 - (1 - (c.drop.scale ?? 0.4)) * k; rot = 0; op = c.drop.keep ? 1 : 1 - clamp((t - c.drop.at - (c.drop.dur ?? 0.13) * 0.7) / 0.06);
  } else if (t < c.t0 + 0.1) { s = 0.4 + 0.6 * ease(clamp((t - c.t0) / 0.1)); }
  if (op <= 0.02) return null;
  const st: React.CSSProperties = { position: "absolute", left: cx - w / 2, top: cy - h / 2, width: w, height: h, transform: `scale(${s}) rotate(${rot}deg)`, opacity: op };
  if (c.kind === "crate") return (
    <svg data-clawd="prop" width={w} height={h} viewBox="0 0 20 14" shapeRendering="crispEdges" style={st}>
      <rect x={0} y={0} width={20} height={14} fill="#8A5A34" /><rect x={0} y={0} width={20} height={1} fill="#A8744A" /><rect x={0} y={13} width={20} height={1} fill="#5E3B20" />
      <rect x={0} y={4} width={20} height={1} fill="#5E3B20" /><rect x={0} y={9} width={20} height={1} fill="#5E3B20" /><rect x={2} y={1} width={1} height={12} fill="#5E3B20" /><rect x={17} y={1} width={1} height={12} fill="#5E3B20" />
      {c.logo && <SvgIconTile logo={c.logo} x={7} y={4} s={6} set="crate" />}
    </svg>);
  if (c.kind === "sheet") return (
    <div data-clawd="prop" style={{ ...st, background: "#F5F1EA", borderRadius: 6, boxShadow: "0 6px 14px rgba(0,0,0,0.3)", overflow: "hidden" }}>
      <div style={{ height: h * 0.32, background: "#B5451B" }} />
      <div style={{ fontFamily: "Archivo", fontWeight: 900, fontSize: h * 0.36, color: "#0B1A20", textAlign: "center", lineHeight: 1.1 }}>{c.text ?? ""}</div>
    </div>);
  if (c.kind === "ball") return <div data-clawd="prop" style={{ ...st, borderRadius: "40%", background: "#E8DFD2", boxShadow: "inset -6px -6px 0 rgba(0,0,0,0.15)" }} />;
  if (c.kind === "guide") return (
    <div data-clawd="prop" style={{ ...st, background: "#F5F7F6", borderRadius: 8, boxShadow: "0 8px 18px rgba(0,0,0,0.35)", borderLeft: "8px solid #B5451B", boxSizing: "border-box", padding: 8 }}>
      <div style={{ fontFamily: "Archivo", fontWeight: 900, fontSize: h * 0.2, lineHeight: 1, color: "#0B1A20", textTransform: "uppercase" }}>{c.text ?? "5 MCP setup guide"}</div>
    </div>);
  // card / page / bundle: a crop of a REAL frame (src, crop [x, y, w, h] in source px)
  const [kx, ky, kw, kh] = c.crop ?? [0, 0, c.sw ?? 100, c.sh ?? 100], sc = w / kw;
  return (
    <div data-clawd="prop" style={{ ...st, height: kh * sc, top: cy - (kh * sc) / 2, borderRadius: 8, overflow: "hidden", background: "#fff", boxShadow: c.kind === "bundle" ? "6px 6px 0 #E3DDD3, 12px 12px 0 #C9C2B8, 0 10px 24px rgba(0,0,0,0.35)" : "0 10px 24px rgba(0,0,0,0.35)", border: "3px solid #F47C4A", boxSizing: "border-box" }}>
      <Img src={staticFile(c.src)} style={{ position: "absolute", left: -kx * sc, top: -ky * sc, width: (c.sw ?? 2560) * sc, height: (c.sh ?? 1600) * sc }} />
    </div>
  );
};

/** draws one actor; toBox maps track points to host px */
export const ActorView: React.FC<{ a: Actor; t: number; toBox: (q: P) => [number, number]; mouse?: (t: number) => [number, number] }> = ({ a, t, toBox, mouse }) => {
  if ((a.from !== undefined && t < a.from) || (a.until !== undefined && t >= a.until)) return null;
  const pl = placeClawd(a.track, t, toBox, mouse);
  if (!pl.visible) return null;
  const op = kLin(a.op, t, 1); if (op <= 0.02) return null;
  const s = kLin(a.sc, t, 1), U = (a.u ?? 6) * s;
  const worn = a.uniform && (a.uniformAt === undefined || t >= a.uniformAt) && (a.uniformOff === undefined || t < a.uniformOff);
  const up = a.uniformAt !== undefined ? clamp((t - a.uniformAt) / 0.1) : 1;
  const held = kStep(a.held, t, "");
  const carry = (a.carry ?? []).filter((c) => t >= c.t0 && t < c.t1);
  const pose = { ...pl.pose };
  if (carry.length && !(carry[0].drop && t >= carry[0].drop.at)) { pose.armL = "up"; pose.armR = "up"; pose.item = 0; }
  const tick = a.tick !== undefined && t >= a.tick;
  return (
    <>
      {a.shadow !== false && <Dust track={a.track} t={t} toBox={toBox} u={U} />}
      <ClawdSprite x={pl.x} y={pl.y} gy={pl.gy} air={pl.air} u={U} pose={pose} opacity={op} shadow={a.shadow !== false} id={a.id}
        uniform={worn ? a.uniform : undefined} uniformP={up} badgePop={a.badgeAt !== undefined && t < a.badgeAt ? 0 : badgeScale(a.badge ?? (a.badgeAt !== undefined ? [a.badgeAt] : []), t)} held={held || undefined} heldOpen={kLin(a.open, t, 0)}
        visor={kLin(a.visor, t, 0)} goggles={kLin(a.goggles, t, 0)} grey={kLin(a.grey, t, 0)} />
      {tick && (
        <svg data-clawd="prop" width={8 * U} height={8 * U} viewBox="0 0 8 8" style={{ position: "absolute", left: pl.x + 6 * U, top: pl.y - 22 * U + pose.dy * U, opacity: op, overflow: "visible" }}>
          <circle cx={4} cy={4} r={3.6} fill="#B5451B" stroke="#0B1A20" strokeWidth={0.6} />
          <path d={`M2.2 4.2 L3.5 5.4 L5.9 2.8`} fill="none" stroke="#F5F7F6" strokeWidth={1.1} strokeLinecap="round" strokeLinejoin="round"
            strokeDasharray={6} strokeDashoffset={6 * (1 - clamp((t - (a.tick ?? 0)) / 0.13))} />
        </svg>
      )}
      {carry.map((c, k) => <Carried key={k} c={c} x={pl.x} y={pl.y + pose.dy * U} u={U} t={t} />)}
    </>
  );
};

export const Actors: React.FC<{ actors: Actor[]; t: number; toBox?: (q: P) => [number, number]; mouse?: (t: number) => [number, number] }> = ({ actors, t, toBox, mouse }) => {
  const tb = toBox ?? ((q: P): [number, number] => [q[0], q[1]]);
  return <>{actors.map((a, k) => <ActorView key={k} a={a} t={t} toBox={tb} mouse={mouse} />)}</>;
};

// standalone: props {actors} in frame px
const ActorsBeat: React.FC<CustomProps> = ({ t, props }) => (
  <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}><Actors actors={props.actors ?? []} t={t} /></div>
);
export default ActorsBeat;
