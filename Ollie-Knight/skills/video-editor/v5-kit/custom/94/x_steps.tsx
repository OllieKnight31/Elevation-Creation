// Reel 94 explainer (idea: the set up, as numbered steps). All steps sit on screen (dim) for the whole beat so each is
// up 2 s or more; each lights, punches and ticks on its spoken word and the line between them fills.
// props: at, out, steps [{text, at}], lastTick
import { CustomProps } from "../../src/Section";
import { React, Wrap, Svg, Badge, lin, popT, EMBER, INK, RUST, DIM, HEAVY } from "./xkit";

export default (({ t, props: p }) => {
  const at: number = p.at;
  const steps: { text: string; at: number }[] = p.steps ?? [];
  const n = steps.length, gap = n > 3 ? 140 : 170;
  const y0 = 535 - ((n - 1) * gap) / 2;
  const pos = (i: number) => ({ x: 150, y: y0 + i * gap });
  const tickAt = (i: number) => (i + 1 < n ? steps[i + 1].at : p.lastTick ?? steps[i].at + 0.5);
  return (
    <Wrap t={t} at={at} out={p.out} push={0.02} ox={150}>
      <Svg>
        {steps.slice(0, -1).map((s, i) => { const a = pos(i), b = pos(i + 1); const f = lin(t, steps[i + 1].at - 0.2, steps[i + 1].at, 0, 1);
          return <g key={i} opacity={popT(t, at + i * 0.06)}><line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={DIM} strokeWidth={10} /><line x1={a.x} y1={a.y} x2={a.x} y2={a.y + (b.y - a.y) * f} stroke={EMBER} strokeWidth={10} /></g>; })}
      </Svg>
      {steps.map((s, i) => {
        const c = pos(i), e = popT(t, at + i * 0.06, 260, 16), lit = t >= s.at, lp = lit ? popT(t, s.at, 420, 11) : 0, done = t >= tickAt(i), d = 112;
        return (
          <React.Fragment key={i}>
            <div style={{ position: "absolute", left: c.x - d / 2, top: c.y - d / 2, width: d, height: d, borderRadius: d / 2, background: lit ? RUST : "#0B1A20",
              border: `6px solid ${lit ? INK : DIM}`, transform: `scale(${e * (lit ? 1 + 0.2 * (1 - lp) : 0.9)})`, display: "flex", alignItems: "center", justifyContent: "center",
              ...HEAVY, fontSize: 60, color: lit ? INK : "rgba(245,247,246,0.45)" }}>{done ? "" : i + 1}</div>
            {done && Badge(t, tickAt(i), c.x, c.y, d)}
            <div style={{ position: "absolute", left: c.x + 92, top: c.y - 40, ...HEAVY, fontSize: 54, lineHeight: 1.1, color: INK, whiteSpace: "nowrap",
              opacity: e * (lit ? 1 : 0.4), transform: `translateX(${(1 - e) * 50}px) scale(${1 + 0.06 * lp})`, transformOrigin: "left center" }}>{s.text}</div>
          </React.Fragment>
        );
      })}
    </Wrap>
  );
}) as React.FC<CustomProps>;
