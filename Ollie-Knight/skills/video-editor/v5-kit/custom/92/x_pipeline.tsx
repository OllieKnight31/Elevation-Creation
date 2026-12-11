// Reel 92 explainer (idea: Raptor's order of work: bug, exploit check, fix, you). Four plain stations on a track; an
// ember dot travels and each station lights and ticks on its spoken word; YOU SIGN OFF on "sign".
// props: at, out, steps[{text, at}], doneAt
import { CustomProps } from "../../src/Section";
import { React, Wrap, Svg, Txt, Pill, Burst, Badge, Tri, Brick, Crack, lin, popT, EMBER, INK, RUST, TEAL_D, DIM, HEAVY } from "./xkit";
const XS = [180, 420, 660, 900]; const Y = 520;
export default (({ t, props: p }) => {
  const at: number = p.at; const steps: { text: string; at: number }[] = p.steps ?? [];
  const lit = steps.filter((s) => t >= s.at).length;
  let dx = XS[0];
  steps.forEach((s, i) => { if (i > 0) { const e = lin(t, s.at - 0.25, s.at, 0, 1); if (t >= s.at - 0.25) dx = XS[i - 1] + (XS[i] - XS[i - 1]) * e; } });
  return (
    <Wrap t={t} at={at} out={p.out} zoom={p.zoom} oy={p.oy} kicks={steps.map((s) => s.at).slice(1)}>
      {Txt("EACH BUG", 540, 300, 72, popT(t, at))}
      <Svg>
        <line x1={XS[0]} y1={Y} x2={XS[3]} y2={Y} stroke={DIM} strokeWidth={14} strokeLinecap="round" />
        <line x1={XS[0]} y1={Y} x2={dx} y2={Y} stroke={EMBER} strokeWidth={14} strokeLinecap="round" />
        {steps.map((s, i) => <g key={i}>{Burst(t, s.at, XS[i], Y, 70, "b" + i)}</g>)}
      </Svg>
      {steps.map((s, i) => { const on = t >= s.at; const sc = popT(t, at + i * 0.06, 240, 15) * (on ? 1 + 0.15 * Math.max(0, 1 - (t - s.at) * 4) : 1);
        return <React.Fragment key={i}>
          <div style={{ position: "absolute", left: XS[i] - 70, top: Y - 70, width: 140, height: 140, borderRadius: 70, background: on ? RUST : TEAL_D, border: `8px solid ${on ? INK : DIM}`, transform: `scale(${sc})` }} />
          {Txt(String(i + 1), XS[i], Y + 4, 70, sc, on ? INK : DIM)}
          {Txt(s.text, XS[i], Y + 125, 42, popT(t, at + i * 0.06), on ? INK : DIM)}
          {on && i < lit && Badge(t, s.at + 0.05, XS[i] + 55, Y - 55, 50)}
        </React.Fragment>; })}
      <Svg><circle cx={dx} cy={Y} r={18} fill={INK} stroke={EMBER} strokeWidth={6} /></Svg>
      {p.doneAt !== undefined && t >= p.doneAt && Pill("YOU SIGN OFF", 540, 780, 58, popT(t, p.doneAt), RUST, INK, -2)}
    </Wrap>
  );
}) as React.FC<CustomProps>;
