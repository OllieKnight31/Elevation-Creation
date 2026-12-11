// Reel 92 explainer (idea: agents sweep your code for weak spots). A plain radar sweeps round; ember blips land on the
// spoken words, WEAK SPOTS on "weak". props: at, out, blips[], weakAt
import { CustomProps } from "../../src/Section";
import { React, Wrap, Svg, Txt, Pill, Burst, Badge, Tri, Brick, Crack, lin, popT, EMBER, INK, RUST, TEAL_D, DIM, HEAVY } from "./xkit";
const PTS = [[-120, -80], [110, -120], [150, 60], [-60, 130], [30, 20]];
export default (({ t, props: p }) => {
  const at: number = p.at; const blips: number[] = p.blips ?? [];
  const C = { x: 540, y: 545 }, R = 215; const s = popT(t, at, 240, 15);
  const sw = ((t - at) * 300) % 360; const a = (sw * Math.PI) / 180, a2 = ((sw - 45) * Math.PI) / 180;
  return (
    <Wrap t={t} at={at} out={p.out} zoom={p.zoom} oy={p.oy} kicks={p.weakAt !== undefined ? [p.weakAt] : []}>
      <Svg>
        <g opacity={s}>
          <circle cx={C.x} cy={C.y} r={R} fill={TEAL_D} stroke={INK} strokeWidth={8} />
          {[0.33, 0.66].map((f) => <circle key={f} cx={C.x} cy={C.y} r={R * f} fill="none" stroke={DIM} strokeWidth={5} />)}
          <line x1={C.x - R} y1={C.y} x2={C.x + R} y2={C.y} stroke={DIM} strokeWidth={4} />
          <line x1={C.x} y1={C.y - R} x2={C.x} y2={C.y + R} stroke={DIM} strokeWidth={4} />
          <path d={`M ${C.x} ${C.y} L ${C.x + Math.cos(a2) * R} ${C.y + Math.sin(a2) * R} A ${R} ${R} 0 0 1 ${C.x + Math.cos(a) * R} ${C.y + Math.sin(a) * R} Z`} fill={EMBER} opacity={0.35} />
          <line x1={C.x} y1={C.y} x2={C.x + Math.cos(a) * R} y2={C.y + Math.sin(a) * R} stroke={EMBER} strokeWidth={8} />
        </g>
        {blips.map((b, i) => { if (t < b) return null; const q = PTS[i % PTS.length];
          return <g key={i}>{Burst(t, b, C.x + q[0], C.y + q[1], 16, "bb" + i)}<circle cx={C.x + q[0]} cy={C.y + q[1]} r={20 * popT(t, b, 320, 12)} fill={RUST} stroke={INK} strokeWidth={5} /></g>; })}
      </Svg>
      {Pill("AGENTS", 540, 292, 52, popT(t, at), TEAL_D, INK, -2, `5px solid ${INK}`)}
      {p.weakAt !== undefined && t >= p.weakAt && Pill("WEAK SPOTS", 540, 795, 58, popT(t, p.weakAt), RUST, INK, 3)}
    </Wrap>
  );
}) as React.FC<CustomProps>;
