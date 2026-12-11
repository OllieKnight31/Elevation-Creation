// Reel 92 explainer (idea: no idea which warnings are right and which are wrong). A plain dial from REAL to NOISE; the
// needle swings and never settles; RIGHT? pops by REAL on "right", WRONG? by NOISE on "wrong". props: at, out, rightAt, wrongAt
import { CustomProps } from "../../src/Section";
import { React, Wrap, Svg, Txt, Pill, Burst, Badge, Tri, Brick, Crack, lin, popT, EMBER, INK, RUST, TEAL_D, DIM, HEAVY } from "./xkit";
export default (({ t, props: p }) => {
  const at: number = p.at; const k = t - at;
  const ang = (62 * Math.sin(k * 6.3) + 18 * Math.sin(k * 15.1)) * lin(t, at, at + 0.2, 0.2, 1);
  const C = { x: 540, y: 715 }; const s = popT(t, at, 240, 15);
  const a = (ang * Math.PI) / 180;
  const right = p.rightAt !== undefined && t >= p.rightAt, wrong = p.wrongAt !== undefined && t >= p.wrongAt;
  return (
    <Wrap t={t} at={at} out={p.out} zoom={p.zoom} oy={p.oy} kicks={[p.rightAt, p.wrongAt].filter((x) => x !== undefined)}>
      {Txt("WHICH IS IT?", 540, 300, 76, s)}
      <Svg>
        <g opacity={s}>
          <path d={`M ${C.x - 330} ${C.y} A 330 330 0 0 1 ${C.x + 330} ${C.y}`} fill="none" stroke={DIM} strokeWidth={34} />
          <path d={`M ${C.x - 330} ${C.y} A 330 330 0 0 1 ${C.x} ${C.y - 330}`} fill="none" stroke={RUST} strokeWidth={34} opacity={right ? 1 : 0.55} />
          {Array.from({ length: 11 }).map((_, i) => { const b = Math.PI - (i * Math.PI) / 10;
            return <line key={i} x1={C.x + Math.cos(b) * 290} y1={C.y - Math.sin(b) * 290} x2={C.x + Math.cos(b) * 250} y2={C.y - Math.sin(b) * 250} stroke={INK} strokeWidth={6} />; })}
          <line x1={C.x} y1={C.y} x2={C.x + Math.sin(a) * 280} y2={C.y - Math.cos(a) * 280} stroke={EMBER} strokeWidth={18} strokeLinecap="round" />
          <circle cx={C.x} cy={C.y} r={34} fill={INK} />
        </g>
      </Svg>
      {Txt("REAL", 215, 748, 50, s, right ? EMBER : INK, right ? 1 + 0.15 * Math.max(0, 1 - (t - p.rightAt) * 4) : 1)}
      {Txt("NOISE", 860, 748, 50, s, wrong ? EMBER : INK, wrong ? 1 + 0.15 * Math.max(0, 1 - (t - p.wrongAt) * 4) : 1)}
      {right && Pill("RIGHT?", 250, 600, 58, popT(t, p.rightAt), RUST, INK, -4)}
      {wrong && Pill("WRONG?", 830, 600, 58, popT(t, p.wrongAt), RUST, INK, 4)}
    </Wrap>
  );
}) as React.FC<CustomProps>;
