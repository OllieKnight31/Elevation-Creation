// Reel 92 explainer (idea: holes that look scary but lead nowhere). A plain wall with four holes; on "scary" the holes
// gape; from "lead" a pen path runs from each hole and winds into a dead end; crosses and NOWHERE on "nowhere".
// props: at, out, plentyAt, scaryAt, leadAt, nowhereAt
import { CustomProps } from "../../src/Section";
import { React, Wrap, Svg, Txt, Pill, Burst, Badge, Tri, Brick, Crack, lin, popT, EMBER, INK, RUST, TEAL_D, DIM, HEAVY } from "./xkit";
const HX = [210, 430, 650, 870];
const path = (x: number, d: number) => `M ${x} 400 L ${x} 470 L ${x + d * 90} 470 L ${x + d * 90} 570 L ${x - d * 20} 570 L ${x - d * 20} 680`;
export default (({ t, props: p }) => {
  const at: number = p.at;
  const scary = p.scaryAt !== undefined && t >= p.scaryAt, nowhere = p.nowhereAt !== undefined && t >= p.nowhereAt;
  const gape = scary ? 1 + 0.3 * popT(t, p.scaryAt, 300, 10) : 1;
  return (
    <Wrap t={t} at={at} out={p.out} zoom={p.zoom} oy={p.oy} kicks={[p.scaryAt, p.nowhereAt].filter((x) => x !== undefined)}>
      {Brick(90, 300, 900, 100, popT(t, at, 240, 16), "#1d3640", "rgba(245,247,246,0.45)", "wall")}
      <Svg>
        {HX.map((x, i) => <ellipse key={i} cx={x} cy={350} rx={60 * popT(t, at + 0.1 + i * 0.06) * gape} ry={30 * popT(t, at + 0.1 + i * 0.06) * gape} fill="#020607" stroke={scary ? EMBER : INK} strokeWidth={6} />)}
        {p.leadAt !== undefined && HX.map((x, i) => { const d = i % 2 ? -1 : 1; const k = lin(t, p.leadAt + i * 0.07, p.leadAt + i * 0.07 + 0.32, 0, 1); const ex = x - d * 20;
          return <g key={"p" + i}>
            <path d={path(x, d)} fill="none" stroke={EMBER} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - k} />
            {k >= 1 && <line x1={ex - 36} y1={690} x2={ex + 36} y2={690} stroke={INK} strokeWidth={12} strokeLinecap="round" />}
          </g>; })}
      </Svg>
      {nowhere && HX.map((x, i) => <React.Fragment key={"x" + i}>{Badge(t, p.nowhereAt + i * 0.05, x - (i % 2 ? -1 : 1) * 20, 740, 60, true)}</React.Fragment>)}
      {p.plentyAt !== undefined && t >= p.plentyAt && !scary && Pill("PLENTY OF HOLES", 540, 790, 52, popT(t, p.plentyAt), TEAL_D, INK, -2, `5px solid ${INK}`)}
      {scary && !nowhere && Pill("LOOK SCARY", 540, 790, 58, popT(t, p.scaryAt), RUST, INK, 3)}
      {nowhere && Pill("LEAD NOWHERE", 540, 790, 60, popT(t, p.nowhereAt, 320, 12), RUST, INK, -4, `6px solid ${INK}`)}
    </Wrap>
  );
}) as React.FC<CustomProps>;
