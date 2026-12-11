// Reel 94 explainer (idea: 145 different brands). 145 dots spiral out from the middle (one per brand, no logos, no
// names) while the real figure counts to 145 (cleanyour.tv live stats); BRANDS on its word, the dots pulse after.
// props: at, out, countAt, countDur, brandsAt
import { CustomProps } from "../../src/Section";
import { React, Wrap, Svg, Pill, Burst, lin, popT, EMBER, INK, RUST, DIM } from "./xkit";
import { CountUp } from "../../kit";

export default (({ t, props: p }) => {
  const at: number = p.at, ca: number = p.countAt ?? at, cd: number = p.countDur ?? 0.6;
  const C = { x: 760, y: 535 }, G = Math.PI * (3 - Math.sqrt(5));
  const shown = 145 * lin(t, ca, ca + cd, 0, 1);
  const rot = (t - at) * 0.25;
  return (
    <Wrap t={t} at={at} out={p.out} ox={C.x}>
      <Svg>
        {[...Array(145)].map((_, i) => {
          if (i >= shown) return null;
          const r = 19 * Math.sqrt(i + 0.6), a = i * G + rot;
          const s = popT(t, ca + (i / 145) * cd, 320, 14);
          const pulse = p.brandsAt !== undefined && t >= p.brandsAt ? 1 + 0.25 * Math.max(0, Math.sin((t - p.brandsAt) * 10 - r / 40)) * Math.max(0, 1 - (t - p.brandsAt) * 1.5) : 1;
          return <circle key={i} cx={C.x + r * Math.cos(a)} cy={C.y + r * Math.sin(a)} r={9 * s * pulse} fill={i % 5 === 0 ? INK : EMBER} />;
        })}
        {p.brandsAt !== undefined && Burst(t, p.brandsAt, C.x, C.y, 250, "b")}
      </Svg>
      <CountUp t={t} at={ca} dur={cd} to={145} x={235} y={480} size={160} />
      {p.brandsAt !== undefined && t >= p.brandsAt && Pill("BRANDS", 235, 620, 60, popT(t, p.brandsAt), RUST, INK, -3)}
    </Wrap>
  );
}) as React.FC<CustomProps>;
