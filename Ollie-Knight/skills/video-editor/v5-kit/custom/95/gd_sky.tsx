// gd_sky (2026-12-11, gd_ variants, reel 95 s01 v3): "...these five MCPs installed, you're generally missing out" as a
// PARACHUTE DROP. Plain Clawd waits on a Claude landing pad; on "these five" the five uniformed Clawds drift down under
// canopies in their tool colours (1 per 2 f), badges punch on "MCPs", they touch down on "installed" (canopies collapse);
// on "missing" a gust (wind lines) re-inflates the canopies and lifts them away, shrinking into the sky, poof; he is left
// on "out". Frame px from the generator.
// props: at, until?, ground, pad? {x, w, logo}, chutes: [{uniform, x, dropAt, landAt, liftAt?, goneAt?, badgeAt?, u, topY}],
//   gust? {at, until, y0, y1}, actors: Actor[] (hero), clouds?: [[x, y, w]]
import React from "react";
import { CustomProps } from "../../src/Section";
import { INK, RUST, TEAL_D, popT } from "../../kit";
import { ClawdSprite, makePose, UNIFORMS } from "../_shared/clawd";
import { Actors, Actor } from "../_shared/actors";
import { IconTile } from "../_shared/icon";

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ease = (p: number) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
const COL: Record<string, string> = { perplexity: "#3F7E8B", playwright: "#2EAD33", firecrawl: "#F05010", hyperframes: "#F0A0F0", chrome: "#1070E0" };

const Canopy: React.FC<{ x: number; y: number; w: number; col: string; open: number }> = ({ x, y, w, col, open }) => {
  // y = bottom of the canopy dome; open 0 = collapsed rag, 1 = full dome
  const h = w * 0.42 * (0.15 + 0.85 * open), ww = w * (0.55 + 0.45 * open);
  const n = 5;
  return (
    <div data-clawd="prop" style={{ position: "absolute", left: x - ww / 2, top: y - h, width: ww, height: h, borderRadius: `${ww / 2}px ${ww / 2}px 6px 6px / ${h}px ${h}px 6px 6px`, overflow: "hidden", background: col, boxShadow: `inset 0 -8px 0 rgba(0,0,0,0.18)` }}>
      {[...Array(n)].map((_, k) => k % 2 === 1 ? <div key={k} style={{ position: "absolute", left: (ww / n) * k, top: 0, width: ww / n, height: h, background: INK, opacity: 0.85 }} /> : null)}
    </div>
  );
};

const GdSky: React.FC<CustomProps> = ({ t, props: p }) => {
  const G = p.ground;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
      {p.card && <div style={{ position: "absolute", left: p.card[0], top: p.card[1], width: p.card[2], height: p.card[3], borderRadius: 22, overflow: "hidden", background: "linear-gradient(#1D6573, #0B5563)", boxShadow: "0 10px 30px rgba(0,0,0,0.25)" }}>
        <div style={{ position: "absolute", left: 0, top: G - p.card[1] + 30, width: p.card[2], height: p.card[3], background: "#2E6B3A" }} /></div>}
      {(p.clouds ?? []).map((c: number[], i: number) => (
        <div key={"c" + i} style={{ position: "absolute", left: c[0] - c[2] / 2 + Math.sin(t * 0.8 + i) * 12, top: c[1], width: c[2], height: c[2] * 0.32, background: INK, opacity: 0.18, borderRadius: c[2] * 0.16 }} />
      ))}
      {p.pad && (
        <div style={{ position: "absolute", left: p.pad.x - p.pad.w / 2, top: G, width: p.pad.w, height: 34, background: TEAL_D, borderRadius: 8, boxShadow: `inset 0 6px 0 ${RUST}` }}>
          <IconTile logo={p.pad.logo ?? "claude"} size={26} radius={6} bg={INK} set="pad" style={{ position: "absolute", left: p.pad.w / 2 - 13, top: 6 }} />
        </div>
      )}
      {p.gust && t >= p.gust.at && t < p.gust.until && [0, 1, 2, 3, 4].map((k) => {
        const c = (t - p.gust.at) / (p.gust.until - p.gust.at);
        const y = p.gust.y0 + (p.gust.y1 - p.gust.y0) * (k / 4);
        const x = 60 + ((c * 1.4 + k * 0.17) % 1) * 760;
        return <div key={"g" + k} style={{ position: "absolute", left: x, top: y, width: 170, height: 10, borderRadius: 5, background: INK, opacity: 0.55 * Math.sin(Math.PI * c) }} />;
      })}
      {(p.chutes ?? []).map((c: any, i: number) => {
        if (t < c.dropAt || (c.goneAt !== undefined && t >= c.goneAt)) return null;
        const u = c.u ?? 6, col = COL[c.uniform] ?? RUST, CW = c.cw ?? 190;
        let y: number, x = c.x, open = 1, sc = 1, sway = 0;
        if (t < c.landAt) {
          const f = ease(clamp((t - c.dropAt) / (c.landAt - c.dropAt)));
          y = c.topY + (G - c.topY) * f; sway = Math.sin((t - c.dropAt) * 9 + i) * 8 * (1 - f);
        } else if (c.liftAt === undefined || t < c.liftAt) {
          y = G; open = clamp(1 - (t - c.landAt) / 0.15);
        } else {
          const f = clamp((t - c.liftAt) / ((c.goneAt ?? c.liftAt + 0.5) - c.liftAt));
          open = clamp((t - c.liftAt) / 0.08); y = G - (G - c.topY) * ease(f); x = c.x + (c.drift ?? 160) * f * f; sc = 1 - 0.55 * f;
        }
        const land = t >= c.landAt && (c.liftAt === undefined || t < c.liftAt);
        const bp = c.badgeAt !== undefined && t >= c.badgeAt ? 1 + 0.25 * Math.max(0, 1 - (t - c.badgeAt) / 0.15) : 1;
        const squash = land ? Math.exp(-(t - c.landAt) * 10) * Math.sin((t - c.landAt) * 32) : 0;
        const pose = makePose(t, { mood: land ? "excited" : t >= (c.liftAt ?? 99) ? "wide" : "happy", armL: "up", armR: "up", sy: 1 - 0.12 * squash, sx: 1 + 0.1 * squash } as any);
        const headY = y - 20 * u - 10, cy = headY - 70;
        const e = popT(t, c.dropAt, 300, 14);
        return (
          <div key={i} style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: `translate(${x - c.x + sway}px, 0) scale(${sc})`, transformOrigin: `${c.x}px ${y}px`, opacity: Math.min(1, e * 2) }}>
            {open > 0.02 && (
              <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
                {[-1, -0.35, 0.35, 1].map((k) => <line key={k} x1={c.x + k * CW * 0.42 * (0.55 + 0.45 * open)} y1={cy} x2={c.x + k * 9 * u * 0.6} y2={headY + 30} stroke={TEAL_D} strokeWidth={3} opacity={open} />)}
              </svg>
            )}
            {open > 0.02 && <Canopy x={c.x} y={cy} w={CW} col={col} open={open} />}
            <ClawdSprite x={c.x} y={y} u={u} pose={pose} uniform={c.uniform} badgePop={bp} shadow={land} id={`sky_${i}`} />
          </div>
        );
      })}
      <Actors actors={(p.actors ?? []) as Actor[]} t={t} />
    </div>
  );
};
export default GdSky;
