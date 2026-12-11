// Reel 94 explainer (idea: tens of thousands of people starred it). Plain ember stars rain down and pile up into a
// rising column while the real figure counts up to 62,000+ (he says "over 62,000"; the repo page shows 62.7k).
// props: at, out, countAt, countDur, to
import { CustomProps } from "../../src/Section";
import { React, Wrap, Svg, Txt, lin, popT, EMBER, INK, RUST, DIM } from "./xkit";
import { CountUp, rand } from "../../kit";

const star = (cx: number, cy: number, r: number) => { let d = ""; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, rr = i % 2 ? r * 0.45 : r; d += `${i ? "L" : "M"} ${cx + rr * Math.cos(a)} ${cy + rr * Math.sin(a)} `; } return d + "Z"; };

export default (({ t, props: p }) => {
  const at: number = p.at, ca: number = p.countAt ?? at, cd: number = p.countDur ?? 1.0;
  const fill = lin(t, ca, ca + cd, 0, 1); const e = 1 - Math.pow(1 - fill, 2);
  const base = 800, colH = 520 * e;                                 // pile column on the right
  const N = 46;
  return (
    <Wrap t={t} at={at} out={p.out}>
      <Svg>
        <rect x={640} y={base - colH} width={260} height={colH} rx={18} fill={RUST} opacity={0.9} />
        <rect x={640} y={base - 520} width={260} height={520} rx={18} fill="none" stroke={DIM} strokeWidth={6} opacity={popT(t, at)} />
        {[...Array(N)].map((_, i) => {
          const t0 = at + (i / N) * Math.max(0.6, cd + (ca - at)) * 0.95; const k = (t - t0) / 0.45;
          if (k < 0 || k > 1) return null;
          const x0 = 640 + rand(i, 3) * 260, y = 250 + k * (base - colH - 250);
          return <path key={i} d={star(x0 + Math.sin(k * 6 + i) * 14, y, 18 + rand(i, 7) * 14)} fill={i % 4 ? EMBER : INK} transform={`rotate(${k * 160 * (i % 2 ? 1 : -1)} ${x0} ${y})`} />;
        })}
        <path d={star(780, base - colH - 40 + 6 * Math.sin(t * 6), 46 * popT(t, at))} fill={INK} />
      </Svg>
      <CountUp t={t} at={ca} dur={cd} to={p.to ?? 62000} x={320} y={520} size={118} suffix="+" />
      {Txt("GITHUB STARS", 320, 640, 50, popT(t, ca + cd * 0.5), INK)}
    </Wrap>
  );
}) as React.FC<CustomProps>;
