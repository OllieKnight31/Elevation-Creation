// Reel 94 explainer (idea: speed of the home screen, no figures). Loading bars, no numbers.
//   mode "fast": two bars. BEFORE (dim, carries real bloat crops from stock-home.jpg) crawls and stalls; NOW (ember) is
//     clean and fills in one go on "quick", ticks. props: at, out, cleanAt, quickAt
//   mode "slow": one bar weighed down by real bloat crops; it crawls and stalls; SO SLOW on "slow"; on stripAt the crops
//     fly off and the bar fills. props: at, out, bloatAt, slowAt, stripAt
import { CustomProps } from "../../src/Section";
import { React, Wrap, Svg, Pill, Txt, Bloat, Badge, Burst, lin, popT, EMBER, INK, RUST, DIM } from "./xkit";

const crawl = (t: number, a: number) => { const k = Math.max(0, t - a); const s = Math.floor(k * 5), f = Math.min(1, (k * 5 - s) / 0.35); return 0.05 * (s + 1 - Math.pow(1 - f, 3)); };

export default (({ t, props: p }) => {
  const at: number = p.at;
  const mode: string = p.mode ?? "fast";
  const X0 = 120, W = 780;
  const bar = (y: number, f: number, col: string, o: number, key: string) => (
    <g key={key} opacity={o}>
      <rect x={X0} y={y - 26} width={W} height={52} rx={26} fill={DIM} />
      <rect x={X0} y={y - 26} width={Math.max(52, W * Math.min(1, f))} height={52} rx={26} fill={col} />
    </g>
  );
  if (mode === "slow") {
    const strip: number = p.stripAt ?? 1e9;
    const f = t < strip ? Math.min(0.42, crawl(t, at + 0.1)) : lin(t, strip + 0.1, strip + 0.35, Math.min(0.42, crawl(strip, at + 0.1)), 1);
    const y = 600;
    return (
      <Wrap t={t} at={at} out={p.out}>
        <Svg>{bar(y, f, t >= strip ? EMBER : RUST, popT(t, at), "b")}{Burst(t, strip + 0.35, X0 + W, y, 30, "e")}</Svg>
        {[0, 1, 2, 3].map((i) => {
          const a0 = (p.bloatAt ?? at) + i * 0.08; if (t < a0) return null;
          const fl = lin(t, strip + i * 0.05, strip + 0.25 + i * 0.05, 0, 1);
          const sag = t < strip ? 6 * Math.sin((t - a0) * 8 + i) : 0;
          return <React.Fragment key={i}>{Bloat(i, 230 + i * 190, y - 100 + sag - fl * 220, 170, popT(t, a0, 300, 14) * (1 - fl * 0.5), (i % 2 ? 5 : -5) + fl * 30, { opacity: 1 - fl })}</React.Fragment>;
        })}
        {p.bloatAt !== undefined && t >= p.bloatAt && t < strip && Pill("BLOAT", 300, 340, 56, popT(t, p.bloatAt), RUST, INK, -4)}
        {p.slowAt !== undefined && t >= p.slowAt && Pill("SO SLOW", 690, 340 + (t >= strip ? 0 : 0), 60, popT(t, p.slowAt) * (t >= strip ? Math.max(0, 1 - (t - strip) * 5) : 1), RUST, INK, 3)}
        {Txt("LOADING", X0 + 110, y + 80, 36, popT(t, at) * (t < strip ? 0.5 + 0.5 * Math.abs(Math.sin(t * 5)) : 0), "rgba(245,247,246,0.7)")}
        {t >= strip + 0.35 && Badge(t, strip + 0.35, X0 + W + 10, y - 70, 76)}
      </Wrap>
    );
  }
  const q: number = p.quickAt;
  const fb = Math.min(0.4, crawl(t, at + 0.1));
  const fn = t < q ? 0.04 : lin(t, q, q + 0.16, 0.04, 1);
  return (
    <Wrap t={t} at={at} out={p.out} kicks={[p.cleanAt, q].filter((x) => x !== undefined)}>
      {Txt("BEFORE", X0 + 120, 330, 40, popT(t, at), "rgba(245,247,246,0.6)")}
      {Txt("NOW", X0 + 75, 590, 44, popT(t, at + 0.08), INK)}
      <Svg>
        {bar(420, fb, "rgba(181,69,27,0.75)", popT(t, at) * (p.cleanAt !== undefined && t >= p.cleanAt ? 0.45 : 1), "a")}
        {bar(680, fn, EMBER, popT(t, at + 0.08), "n")}
        {Burst(t, q + 0.16, X0 + W, 680, 30, "q")}
      </Svg>
      {[0, 2, 3].map((i, k) => Bloat(i, X0 + 70 + fb * W * 0.9 + k * 120, 420, 110, popT(t, at + 0.1 + k * 0.05) * 1, k % 2 ? 4 : -4, { opacity: 0.85 }))}
      {p.cleanAt !== undefined && t >= p.cleanAt && Pill("CLEAN", 640, 590, 52, popT(t, p.cleanAt), "transparent", EMBER, 0, `5px solid ${EMBER}`)}
      {t >= q && Pill("QUICK", 640, 780, 60, popT(t, q), RUST, INK, -3)}
      {t >= q + 0.16 && Badge(t, q + 0.16, X0 + W + 10, 620, 76)}
    </Wrap>
  );
}) as React.FC<CustomProps>;
