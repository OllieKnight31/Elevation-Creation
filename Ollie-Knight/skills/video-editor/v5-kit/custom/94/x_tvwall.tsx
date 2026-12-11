// Reel 94 explainer (idea: 529 different TV models). A 23 x 23 wall of 529 tiny screens, one per model (plain shapes),
// lights up in a sweep while the real figure counts to 529 (cleanyour.tv live stats); TV MODELS on its word, LISTED ticks.
// props: at, out, countAt, countDur, modelsAt, listedAt
import { CustomProps } from "../../src/Section";
import { React, Wrap, Svg, Pill, Badge, lin, popT, EMBER, INK, RUST, DIM } from "./xkit";
import { CountUp } from "../../kit";

export default (({ t, props: p }) => {
  const at: number = p.at, ca: number = p.countAt ?? at, cd: number = p.countDur ?? 0.8;
  const n = 23, cell = 18, gap = 3, X = 430, Y = 340, dy = 17;
  const lit = Math.round(529 * lin(t, ca, ca + cd, 0, 1));
  return (
    <Wrap t={t} at={at} out={p.out}>
      <Svg>
        {[...Array(529)].map((_, i) => {
          const c = i % n, r = Math.floor(i / n);
          const order = Math.floor(((c + r) / (2 * n - 2)) * 528);           // diagonal sweep order
          const on = order < lit;
          const s = popT(t, at + ((c + r) / (2 * n)) * 0.25, 300, 16);
          const tw = on && (i * 37 + Math.floor(t * 8) * 11) % 29 === 0;
          return <rect key={i} x={X + c * (cell + gap) + (cell * (1 - s)) / 2} y={Y + r * dy + (cell * 0.7 * (1 - s)) / 2} width={cell * s} height={cell * 0.7 * s} rx={3}
            fill={on ? (tw ? INK : EMBER) : DIM} />;
        })}
      </Svg>
      <CountUp t={t} at={ca} dur={cd} to={529} x={230} y={470} size={130} />
      {p.modelsAt !== undefined && t >= p.modelsAt && Pill("TV MODELS", 235, 600, 52, popT(t, p.modelsAt), RUST, INK, -3)}
      {p.listedAt !== undefined && Badge(t, p.listedAt, 360, 380, 70)}
    </Wrap>
  );
}) as React.FC<CustomProps>;
