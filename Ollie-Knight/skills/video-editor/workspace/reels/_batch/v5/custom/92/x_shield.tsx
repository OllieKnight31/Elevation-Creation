// Reel 92 explainer (idea: has anything in your code been tested by an attacker?). A plain shield stands for YOUR CODE;
// an ember crosshair roams over it, locks on "actually", TESTED? lands on "tested". props: at, out, anyAt, codeAt, lockAt, testedAt
import { CustomProps } from "../../src/Section";
import { React, Wrap, Svg, Txt, Pill, Burst, Badge, Tri, Brick, Crack, lin, popT, EMBER, INK, RUST, TEAL_D, DIM, HEAVY } from "./xkit";
const SH = "M0 -170 L150 -120 L150 20 C150 110 70 160 0 190 C-70 160 -150 110 -150 20 L-150 -120 Z";
export default (({ t, props: p }) => {
  const at: number = p.at, lock: number = p.lockAt;
  const S = { x: 540, y: 565 };
  const k = t - at;
  const free = { x: S.x + Math.sin(k * 3.1) * 250, y: S.y + Math.cos(k * 2.3) * 150 };
  const g = lin(t, lock, lock + 0.2, 0, 1); const e = 1 - Math.pow(1 - g, 3);
  const c = { x: free.x + (S.x - free.x) * e, y: free.y + (S.y - free.y) * e };
  const r = 95 - 30 * e;
  const locked = t >= lock;
  const ss = popT(t, at, 240, 14);
  const pc = p.codeAt !== undefined && t >= p.codeAt ? 1 + 0.14 * Math.max(0, 1 - (t - p.codeAt) * 4) : 1;
  return (
    <Wrap t={t} at={at} out={p.out} zoom={p.zoom} oy={p.oy} kicks={[lock]}>
      {p.anyAt !== undefined && t >= p.anyAt && Txt("ANYTHING", 540, 300, 92, 1, INK, popT(t, p.anyAt))}
      <Svg>
        <g transform={`translate(${S.x} ${S.y}) scale(${ss})`}>
          <path d={SH} fill={TEAL_D} stroke={locked ? EMBER : INK} strokeWidth={10} strokeLinejoin="round" />
        </g>
      </Svg>
      {Txt("YOUR", S.x, S.y - 40, 54, ss, INK, pc)}
      {Txt("CODE", S.x, S.y + 22, 70, ss, INK, pc)}
      <Svg>
        {t >= at + 0.1 && (
          <g transform={`translate(${c.x} ${c.y})`} opacity={lin(t, at + 0.1, at + 0.25, 0, 1)}>
            <circle r={r} fill="none" stroke={EMBER} strokeWidth={9} />
            {[0, 90, 180, 270].map((a) => <line key={a} x1={0} y1={-(r - 25)} x2={0} y2={-(r + 30)} stroke={EMBER} strokeWidth={9} strokeLinecap="round" transform={`rotate(${a})`} />)}
            <circle r={8} fill={EMBER} />
          </g>
        )}
        {Burst(t, lock, S.x, S.y, 80, "lb")}
      </Svg>
      {p.testedAt !== undefined && t >= p.testedAt && Pill("TESTED?", 540, 790, 62, popT(t, p.testedAt), RUST, INK, -3)}
    </Wrap>
  );
}) as React.FC<CustomProps>;
