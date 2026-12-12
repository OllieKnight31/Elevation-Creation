// Reel 92 explainer (idea: fresh agents try to knock each finding down). Six plain FINDING chips; FRESH AGENTS sits on
// top and an ember pen stroke hits a chip on each spoken word, the chip is crossed and drops grey; the two left turn
// burnt orange and tick on "survives". props: at, out, freshAt, knocks[], surviveAt
import { CustomProps } from "../../src/Section";
import { React, Wrap, Svg, Txt, Pill, Burst, Badge, Tri, Brick, Crack, lin, popT, EMBER, INK, RUST, TEAL_D, DIM, HEAVY } from "./xkit";
const POS = [[270, 470], [540, 470], [810, 470], [270, 660], [540, 660], [810, 660]];
const ORDER = [0, 4, 2, 5];
export default (({ t, props: p }) => {
  const at: number = p.at; const knocks: number[] = p.knocks ?? [];
  const surv = p.surviveAt !== undefined && t >= p.surviveAt;
  const hitAt = (i: number) => { const j = ORDER.indexOf(i); return j >= 0 && j < knocks.length ? knocks[j] : undefined; };
  return (
    <Wrap t={t} at={at} out={p.out} zoom={p.zoom} oy={p.oy} kicks={knocks}>
      {Pill("FRESH AGENTS", 540, 300, 52, popT(t, p.freshAt ?? at), TEAL_D, INK, -2, `5px solid ${INK}`)}
      <Svg>
        {knocks.map((k, j) => { const q = POS[ORDER[j]]; const d = lin(t, k - 0.12, k, 0, 1); const o = 1 - lin(t, k + 0.1, k + 0.3, 0, 1);
          if (t < k - 0.12 || o <= 0) return null;
          return <path key={j} d={`M 540 335 Q ${(540 + q[0]) / 2 + 80} ${(335 + q[1]) / 2 - 40} ${q[0]} ${q[1] - 30}`} fill="none" stroke={EMBER} strokeWidth={10} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - d} opacity={o} />; })}
        {knocks.map((k, j) => Burst(t, k, POS[ORDER[j]][0], POS[ORDER[j]][1], 60, "kb" + j))}
      </Svg>
      {POS.map((q, i) => { const h = hitAt(i); const down = h !== undefined && t >= h; const f = down ? lin(t, h + 0.05, h + 0.3, 0, 1) : 0;
        const keep = !ORDER.includes(i);
        return <React.Fragment key={i}>
          {Pill("FINDING", q[0], q[1] + 40 * f, 46, popT(t, at + i * 0.05) * (keep && surv ? 1 + 0.15 * Math.max(0, 1 - (t - p.surviveAt) * 4) : 1), keep && surv ? RUST : down ? "#26363b" : "#3b5058", down ? DIM : INK, 14 * f * (i % 2 ? 1 : -1))}
          {down && Badge(t, h, q[0] + 110, q[1] - 30 + 40 * f, 54, true)}
          {keep && surv && Badge(t, p.surviveAt + 0.05, q[0] + 110, q[1] - 30, 60)}
        </React.Fragment>; })}
    </Wrap>
  );
}) as React.FC<CustomProps>;
