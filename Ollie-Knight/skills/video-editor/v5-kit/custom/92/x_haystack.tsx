// Reel 92 explainer (idea: pages of warnings, most of it noise, no way to tell which are real). A field of plain grey
// warning marks; a magnifier glides over it and shows them all the same; MOSTLY NOISE on "noise", question marks land on
// three of them and WHICH ARE REAL? on "idea". props: at, out, noiseAt, whichAt
import { CustomProps } from "../../src/Section";
import { React, Wrap, Svg, Txt, Pill, Burst, Badge, Tri, Brick, Crack, lin, popT, EMBER, INK, RUST, TEAL_D, DIM, HEAVY } from "./xkit";
const C = 9, R = 5;
const Q = [11, 24, 38];
export default (({ t, props: p }) => {
  const at: number = p.at; const k = t - at;
  const lens = { x: 540 + 290 * Math.sin(k * 1.9), y: 520 + 100 * Math.sin(k * 2.9 + 0.6) };
  const noise = p.noiseAt !== undefined && t >= p.noiseAt;
  return (
    <Wrap t={t} at={at} out={p.out} zoom={p.zoom} oy={p.oy} kicks={[p.noiseAt, p.whichAt].filter((x) => x !== undefined)}>
      {Array.from({ length: C * R }).map((_, i) => { const c = i % C, r = Math.floor(i / C);
        const x = 125 + c * 104, y = 355 + r * 95;
        const d = Math.hypot(x - lens.x, y - lens.y); const under = d < 110;
        const s = popT(t, at + ((i * 7) % 13) * 0.025, 260, 15) * (under ? 1.45 : 1);
        return Tri(x, y, 66, s, under ? RUST : "#3b5058", "t" + i, noise && !under ? 0.55 : 1); })}
      {p.whichAt !== undefined && Q.map((i, j) => { const x = 125 + (i % C) * 104, y = 355 + Math.floor(i / C) * 95;
        return t >= p.whichAt + j * 0.08 ? <React.Fragment key={"q" + j}>{Pill("?", x + 30, y - 40, 44, popT(t, p.whichAt + j * 0.08), EMBER, TEAL_D, 6)}</React.Fragment> : null; })}
      <Svg>
        <g transform={`translate(${lens.x} ${lens.y})`} opacity={lin(t, at, at + 0.15, 0, 1)}>
          <circle r={110} fill="rgba(245,247,246,0.08)" stroke={INK} strokeWidth={12} />
          <line x1={78} y1={78} x2={150} y2={150} stroke={INK} strokeWidth={24} strokeLinecap="round" />
        </g>
      </Svg>
      {noise && Pill("MOSTLY NOISE", 540, 292, 52, popT(t, p.noiseAt), TEAL_D, INK, -2, `5px solid ${INK}`)}
      {p.whichAt !== undefined && t >= p.whichAt && Pill("WHICH ARE REAL?", 540, 790, 54, popT(t, p.whichAt), RUST, INK, 2)}
    </Wrap>
  );
}) as React.FC<CustomProps>;
