// Reel 92 explainer (idea: researchers who break things for a living). A plain block marked YOUR APP; a hammer swings
// down on each spoken word and ember cracks spread across it; SECURITY RESEARCHERS on "researchers".
// props: at, out, hits[], resAt
import { CustomProps } from "../../src/Section";
import { React, Wrap, Svg, Txt, Pill, Burst, Badge, Tri, Brick, Crack, lin, popT, EMBER, INK, RUST, TEAL_D, DIM, HEAVY } from "./xkit";
const P = { x: 900, y: 430 };
const CR = [[560, 480, 70], [470, 500, 120], [640, 500, 40], [540, 520, 95]];
export default (({ t, props: p }) => {
  const at: number = p.at; const hits: number[] = p.hits ?? [];
  let a = 42;
  hits.forEach((h) => { if (t >= h - 0.12 && t < h + 0.25) a = t < h ? 42 * (1 - lin(t, h - 0.12, h, 0, 1)) : 42 * lin(t, h + 0.05, h + 0.25, 0, 1); });
  const s = popT(t, at, 240, 15);
  return (
    <Wrap t={t} at={at} out={p.out} zoom={p.zoom} oy={p.oy} kicks={hits}>
      <div style={{ position: "absolute", left: 330, top: 470, width: 420, height: 270, borderRadius: 20, background: "#1d3640", border: `8px solid ${INK}`, transform: `scale(${s})` }} />
      {Txt("YOUR APP", 540, 640, 64, s, INK)}
      <Svg>
        {hits.map((h, i) => { const c = CR[i % CR.length]; return t >= h ? <g key={i}>{Crack(c[0], c[1], 120, lin(t, h, h + 0.15, 0, 1), c[2], "c" + i, 9)}{Burst(t, h, c[0], c[1], 30, "b" + i)}</g> : null; })}
        <g transform={`rotate(${a} ${P.x} ${P.y})`} opacity={s}>
          <line x1={P.x} y1={P.y} x2={P.x - 250} y2={P.y} stroke={DIM} strokeWidth={26} strokeLinecap="round" />
          <line x1={P.x} y1={P.y} x2={P.x - 250} y2={P.y} stroke={INK} strokeWidth={14} strokeLinecap="round" />
          <rect x={P.x - 300} y={P.y - 85} width={74} height={150} rx={12} fill={EMBER} stroke={INK} strokeWidth={6} />
        </g>
      </Svg>
      {p.resAt !== undefined && t >= p.resAt && Pill("SECURITY RESEARCHERS", 540, 295, 48, popT(t, p.resAt), RUST, INK, -2)}
    </Wrap>
  );
}) as React.FC<CustomProps>;
