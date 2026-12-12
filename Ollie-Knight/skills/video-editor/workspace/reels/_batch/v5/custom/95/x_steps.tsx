// Reel 95 explainer (idea: how to get the guide, in numbered steps). All steps appear together (dim) so each one is on
// screen for the whole beat, then each lights up, ticks and the joining line fills on its spoken word.
// props: at, steps[{text, at}], out, v ("a" vertical list, "b" three columns with the number above the words)
import React from "react";
import { CustomProps } from "../../src/Section";
import { lin, popT, HEAVY, INK, EMBER, RUST, DIM, TickCircle } from "../../kit";

export default (({ t, props: p }) => {
  const v: string = p.v ?? "a";
  const at: number = p.at ?? 0;
  const steps: { text: string; at: number }[] = p.steps ?? [];
  const out: number = p.out ?? 1e9;
  const fade = 1 - lin(t, out - 0.12, out, 0, 1);
  const n = steps.length;
  const pos = (i: number) => (v === "b" ? { x: 215 + i * 325, y: 430 } : { x: 150, y: 330 + i * 170 });
  const tickAt = (i: number) => (i + 1 < n ? steps[i + 1].at : p.lastTick ?? steps[i].at + 0.4);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: fade, transform: `scale(${1 + (p.push ?? 0.02) * Math.max(0, t - at)})`, transformOrigin: "540px 535px" }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        {steps.slice(0, -1).map((s, i) => {
          const a = pos(i), b = pos(i + 1);
          const f = lin(t, steps[i + 1].at - 0.2, steps[i + 1].at, 0, 1);
          const show = popT(t, at + i * 0.06);
          return (
            <g key={i} opacity={show}>
              <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={DIM} strokeWidth={10} strokeLinecap="round" />
              <line x1={a.x} y1={a.y} x2={a.x + (b.x - a.x) * f} y2={a.y + (b.y - a.y) * f} stroke={EMBER} strokeWidth={10} strokeLinecap="round" />
            </g>
          );
        })}
        {steps.map((s, i) => { const r = lin(t, s.at, s.at + 0.35, 0, 1); if (r <= 0 || r >= 1) return null; const c = pos(i);
          return <circle key={"b" + i} cx={c.x} cy={c.y} r={60 + r * 90} fill="none" stroke={EMBER} strokeWidth={10 * (1 - r) + 2} strokeOpacity={1 - r} />; })}
      </svg>
      {steps.map((s, i) => {
        const c = pos(i);
        const e = popT(t, at + i * 0.06, 260, 16);
        const lit = t >= s.at;
        const lp = lit ? popT(t, s.at, 420, 11) : 0;
        const done = t >= tickAt(i);
        const d = v === "b" ? 130 : 112;
        return (
          <React.Fragment key={i}>
            <div style={{ position: "absolute", left: c.x - d / 2, top: c.y - d / 2, width: d, height: d, borderRadius: d / 2,
              background: lit ? RUST : "#0B1A20", border: `6px solid ${lit ? INK : DIM}`, transform: `scale(${e * (lit ? 1 + 0.2 * (1 - lp) + (i + 1 >= n || t < steps[i + 1].at ? 0.05 * Math.sin((t - s.at) * 9) : 0) : 0.9)})`,
              display: "flex", alignItems: "center", justifyContent: "center", ...HEAVY, fontSize: 60, color: lit ? INK : "rgba(245,247,246,0.45)" }}>{done ? "" : i + 1}</div>
            {done && <TickCircle t={t} at={tickAt(i)} x={c.x} y={c.y} d={d} />}
            <div style={v === "b"
              ? { position: "absolute", left: c.x - 140, width: 280, top: c.y + 84, textAlign: "center", ...HEAVY, fontSize: 40, lineHeight: 1.05, color: INK, opacity: e * (lit ? 1 : 0.4), transform: `translateY(${(1 - e) * 30}px) scale(${1 + 0.06 * lp})` }
              : { position: "absolute", left: c.x + 92, top: c.y - 38, ...HEAVY, fontSize: 62, lineHeight: 1.1, color: INK, whiteSpace: "nowrap", opacity: e * (lit ? 1 : 0.4), transform: `translateX(${(1 - e) * 50}px) scale(${1 + 0.06 * lp})`, transformOrigin: "left center" }}>
              {s.text}
            </div>
          </React.Fragment>
        );
      })}
    </div>
  );
}) as React.FC<CustomProps>;
