// Reel 92 explainer (idea: only what survives the checks is real). Plain FINDING chips drop onto a sieve; most fall
// through and fade, two stay and turn burnt orange on "survives"; REAL PROBLEM on "real", WORTH FIXING on "worth",
// ticks on "fixing". props: at, out, surviveAt, realAt, worthAt, tickAt
import { CustomProps } from "../../src/Section";
import { React, Wrap, Svg, Txt, Pill, Burst, Badge, Tri, Brick, Crack, lin, popT, EMBER, INK, RUST, TEAL_D, DIM, HEAVY } from "./xkit";
const XS = [175, 300, 425, 550, 675, 800, 925].map((x) => x - 20);
const KEEP = [2, 5];
export default (({ t, props: p }) => {
  const at: number = p.at;
  const surv = p.surviveAt !== undefined && t >= p.surviveAt;
  return (
    <Wrap t={t} at={at} out={p.out} zoom={p.zoom} oy={p.oy} kicks={[p.surviveAt, p.realAt].filter((x) => x !== undefined)}>
      <Svg>
        <g opacity={popT(t, at)}>
          <rect x={100} y={588} width={880} height={22} rx={11} fill="none" stroke={INK} strokeWidth={6} />
          {Array.from({ length: 22 }).map((_, i) => <line key={i} x1={120 + i * 40} y1={588} x2={120 + i * 40} y2={610} stroke={INK} strokeWidth={5} />)}
        </g>
      </Svg>
      {XS.map((x, i) => { const s = at + i * 0.05; const keep = KEEP.includes(i);
        const land = lin(t, s, s + 0.18, 0, 1); let y = 330 + 225 * land * land; let o = 1, rot = 0;
        if (!keep) { const f = lin(t, s + 0.25, s + 0.55, 0, 1); y += 260 * f * f; o = 1 - f; rot = 25 * f * (i % 2 ? 1 : -1); }
        const pu = keep && surv ? 1 + 0.2 * Math.max(0, 1 - (t - p.surviveAt) * 4) : 1;
        return <React.Fragment key={i}>{o > 0 && Pill("FINDING", x, y, 34, pu, keep && surv ? RUST : "#3b5058", INK, rot)}
          {keep && p.tickAt !== undefined && Badge(t, p.tickAt, x + 70, y - 40, 56)}</React.Fragment>; })}
      {surv && Pill(p.worthAt !== undefined && t >= p.worthAt ? "WORTH FIXING" : p.realAt !== undefined && t >= p.realAt ? "REAL PROBLEM" : "SURVIVES", 540, 300, 64,
        popT(t, p.worthAt !== undefined && t >= p.worthAt ? p.worthAt : p.realAt !== undefined && t >= p.realAt ? p.realAt : p.surviveAt), RUST, INK, -3)}
      {Txt("FALLS THROUGH", 540, 790, 40, lin(t, at + 0.4, at + 0.6, 0, 0.6) * (surv ? 0.5 : 1), INK)}
    </Wrap>
  );
}) as React.FC<CustomProps>;
