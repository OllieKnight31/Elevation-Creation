// Reel 92 explainer (idea: security researchers break things for a living). A plain padlock; a pick goes into the
// keyhole and works it; BREAK on "break", the shackle springs open on "things", FOR A LIVING on "living".
// props: at, out, breakAt, openAt, livingAt, leverAt (Clawd lands on the pick handle: it levers down 14 deg about the keyhole), lift (shackle rise, 55)
import { CustomProps } from "../../src/Section";
import { React, Wrap, Svg, Txt, Pill, Burst, Badge, Tri, Brick, Crack, lin, popT, EMBER, INK, RUST, TEAL_D, DIM, HEAVY } from "./xkit";
export default (({ t, props: p }) => {
  const at: number = p.at; const s = popT(t, at, 240, 15);
  const op = p.openAt !== undefined ? popT(t, p.openAt, 260, 11) : 0;
  const pin = lin(t, at + 0.05, at + 0.3, 0, 1);
  const lv = p.leverAt !== undefined ? 14 * lin(t, p.leverAt, p.leverAt + 0.14, 0, 1) : 0;
  const jig = t < (p.leverAt ?? p.openAt ?? 1e9) ? Math.sin(t * 38) * 10 : lv;
  return (
    <Wrap t={t} at={at} out={p.out} zoom={p.zoom} oy={p.oy} kicks={[p.breakAt, p.openAt].filter((x) => x !== undefined)}>
      <Svg>
        <g transform={`translate(540 0) scale(${s}) translate(-540 0)`}>
          <g transform={`translate(0 ${-(p.lift ?? 55) * op}) rotate(${-22 * op} 650 520)`}>
            <path d="M 430 520 L 430 440 A 110 110 0 0 1 650 440 L 650 520" fill="none" stroke={INK} strokeWidth={36} strokeLinecap="round" />
          </g>
          <rect x={380} y={500} width={320} height={250} rx={30} fill={RUST} stroke={INK} strokeWidth={8} />
          <circle cx={540} cy={600} r={30} fill={TEAL_D} />
          <path d="M 528 615 L 552 615 L 560 680 L 520 680 Z" fill={TEAL_D} />
          <g transform={`translate(${540 + 260 * (1 - pin)} 610) rotate(${jig} 0 0)`}>
            <line x1={0} y1={0} x2={250} y2={90} stroke={INK} strokeWidth={10} strokeLinecap="round" />
            <path d="M 0 0 L -14 -16" stroke={INK} strokeWidth={10} strokeLinecap="round" />
            <rect x={220} y={70} width={90} height={40} rx={12} fill={EMBER} stroke={INK} strokeWidth={5} transform="rotate(20 265 90)" />
          </g>
        </g>
        {p.openAt !== undefined && Burst(t, p.openAt, 540, 420, 90, "ob")}
      </Svg>
      {p.breakAt !== undefined && t >= p.breakAt && Pill("BREAK", p.bx ?? 230, p.by ?? 360, p.bs ?? 72, popT(t, p.breakAt, 320, 12), RUST, INK, -6, `6px solid ${INK}`)}
      {p.livingAt !== undefined && t >= p.livingAt && Pill("FOR A LIVING", 540, 795, 54, popT(t, p.livingAt), TEAL_D, INK, 2, `5px solid ${INK}`)}
    </Wrap>
  );
}) as React.FC<CustomProps>;
