// Reel 95 explainer (idea: an MCP connects Claude to a tool). Real logos only (shared/logos or reels/95/assets), joined
// to Claude by drawn lines that snap on the spoken word; small dots then run along every live line so the held graphic
// keeps moving. No plugs, cables or app screens are drawn.
//   mode "hub":    Claude in the middle, logos round it. props: at, logos[], show (logos appear dim), link[] (one per logo)
//   mode "single": Claude left, one logo right. props: at, logos[0], link[0], label, labelAt, tickAt
//   v "a" white tiles + ink lines, v "b" dark outlined tiles + ember dashed lines
import React from "react";
import { Img } from "remotion";
import { evolvePath } from "@remotion/paths";
import { CustomProps } from "../../src/Section";
import { asset, lin, popT, draw, HEAVY, INK, EMBER, RUST, TEAL_D, TickCircle, BlockWord } from "../../kit";

type P = { x: number; y: number };
const Tile: React.FC<{ src: string; c: P; d: number; s: number; o: number; v: string; ring?: number }> = ({ src, c, d, s, o, v, ring = 0 }) => (
  <div style={{ position: "absolute", left: c.x - d / 2, top: c.y - d / 2, width: d, height: d, borderRadius: d * 0.24, opacity: o,
    background: v === "b" ? TEAL_D : "#fff", border: v === "b" ? `5px solid ${ring > 0 ? EMBER : INK}` : undefined,
    boxShadow: v === "b" ? undefined : "0 12px 26px rgba(0,0,0,0.35)", transform: `scale(${s})`, display: "flex", alignItems: "center", justifyContent: "center" }}>
    <Img src={asset(src)} style={{ width: d * 0.64, height: d * 0.64, objectFit: "contain" }} />
  </div>
);

export default (({ t, props: p }) => {
  const v: string = p.v ?? "a";
  const at: number = p.at ?? 0;
  const mode: string = p.mode ?? "hub";
  const logos: string[] = p.logos ?? [];
  const link: number[] = p.link ?? logos.map(() => at + 0.3);
  const out: number = p.out ?? 1e9;
  const fade = 1 - lin(t, out - 0.12, out, 0, 1);
  const C: P = mode === "hub" ? { x: 540, y: 535 } : { x: 230, y: p.cy ?? 470 };
  const ends: P[] = mode === "hub"
    ? logos.map((_, i) => { const a = -Math.PI / 2 + (i * 2 * Math.PI) / logos.length; return { x: 540 + Math.cos(a) * 360, y: 535 + Math.sin(a) * 215 }; })
    : [{ x: 830, y: p.cy ?? 470 }];
  const cd = mode === "hub" ? 170 : 220, ld = mode === "hub" ? 130 : 220;
  const curve = (a: P, b: P) => `M ${a.x} ${a.y} Q ${(a.x + b.x) / 2} ${(a.y + b.y) / 2 - (mode === "hub" ? 0 : 70)} ${b.x} ${b.y}`;
  const onQ = (a: P, b: P, k: number) => { const m = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 - (mode === "hub" ? 0 : 70) }, q = 1 - k;
    return { x: q * q * a.x + 2 * q * k * m.x + k * k * b.x, y: q * q * a.y + 2 * q * k * m.y + k * k * b.y }; };
  const lineCol = v === "b" ? EMBER : INK;
  return (
    <div style={{ position: "absolute", inset: 0, opacity: fade, transform: `scale(${1 + (p.push ?? 0.02) * Math.max(0, t - at)})`, transformOrigin: "540px 535px" }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        {ends.map((e, i) => {
          const pr = draw(t, link[i] - 0.18, 0.2);
          if (pr <= 0) return null;
          const d = curve(C, e); const ev = evolvePath(pr, d);
          return <path key={i} d={d} fill="none" stroke={lineCol} strokeOpacity={v === "b" ? 0.95 : 0.7} strokeWidth={mode === "hub" ? 6 : 9} strokeLinecap="round"
            strokeDasharray={v === "b" && pr >= 1 ? "18 16" : ev.strokeDasharray} strokeDashoffset={v === "b" && pr >= 1 ? -(t * 60) % 34 : ev.strokeDashoffset} />;
        })}
        {ends.map((e, i) => {                                  // data dots: run out and back on every live line
          if (t < link[i] + 0.15) return null;
          const k = ((t - link[i] - 0.15) * 0.9 + i * 0.17) % 1;
          const q = onQ(C, e, i % 2 ? 1 - k : k);
          return <circle key={"d" + i} cx={q.x} cy={q.y} r={mode === "hub" ? 10 : 14} fill={EMBER} />;
        })}
        {ends.map((e, i) => {                                  // snap ring at the logo on its word
          const r = lin(t, link[i], link[i] + 0.3, 0, 1);
          if (r <= 0 || r >= 1) return null;
          return <circle key={"r" + i} cx={e.x} cy={e.y} r={ld * 0.55 + r * 50} fill="none" stroke={EMBER} strokeWidth={6} strokeOpacity={1 - r} />;
        })}
      </svg>
      {ends.map((e, i) => {
        const show = p.show ?? at;
        if (t < show) return null;
        const live = t >= link[i];
        const s = popT(t, show + i * 0.04) * (live ? 1 + (mode === "hub" ? 0.08 : 0.22) * Math.max(0, 1 - (t - link[i]) * 4) : 0.85);
        return <Tile key={i} src={logos[i]} c={{ x: e.x, y: e.y + (live ? 6 * Math.sin(t * 4 + i) : 0) }} d={ld} s={s} o={live ? 1 : 0.4} v={v} ring={live ? 1 : 0} />;
      })}
      <Tile src={p.center ?? "shared/logos/claude.icon.svg"} c={C} d={cd} s={popT(t, at)} o={1} v={v} ring={1} />
      {p.label && p.labelAt !== undefined && <BlockWord text={p.label} t={t} at={p.labelAt} x={mode === "hub" ? ends[0].x : ends[0].x - 70} y={ends[0].y + ld / 2 + 70} size={p.labelSize ?? 56} rot={-3} />}
      {p.labelC && p.labelCAt !== undefined && <BlockWord text={p.labelC} t={t} at={p.labelCAt} x={C.x} y={C.y + cd / 2 + 70} size={p.labelSize ?? 56} rot={2} />}
      {p.tickAt !== undefined && <TickCircle t={t} at={p.tickAt} x={ends[0].x + ld / 2} y={ends[0].y - ld / 2} d={84} />}
    </div>
  );
}) as React.FC<CustomProps>;
