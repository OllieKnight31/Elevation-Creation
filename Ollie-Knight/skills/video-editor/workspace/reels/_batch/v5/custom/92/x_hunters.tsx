// Reel 92 explainer (idea: agents go looking for weak spots in your code). A grid of plain blocks stands for your code;
// three ember agent dots hop from block to block, the block under each lights; two blocks crack and turn burnt orange on
// "weak", WEAK SPOTS lands, IN YOUR CODE on "code". props: at, out, weakAt, codeAt
import { CustomProps } from "../../src/Section";
import { React, Wrap, Svg, Txt, Pill, Burst, Badge, Tri, Brick, Crack, lin, popT, EMBER, INK, RUST, TEAL_D, DIM, HEAVY } from "./xkit";
const C = 6, R = 4, BW = 128, BH = 70, X0 = 140, Y0 = 380, GX = 136, GY = 92;
const P = (i: number) => ({ x: X0 + (i % C) * GX, y: Y0 + Math.floor(i / C) * GY });
const ROUTES = [[0, 7, 14, 15, 9, 4], [23, 16, 10, 11, 18, 12], [5, 2, 8, 13, 20, 21]];
const WEAK = [15, 10];
export default (({ t, props: p }) => {
  const at: number = p.at; const k = Math.max(0, t - at);
  const weak = p.weakAt !== undefined && t >= p.weakAt;
  const dots = ROUTES.map((r, j) => { const f = k / 0.28 + j * 0.33; const i0 = Math.floor(f) % r.length, i1 = (i0 + 1) % r.length; const e = Math.min(1, (f % 1) * 1.6);
    const a = P(r[i0]), b = P(r[i1]); const stop = weak && j < 2 ? P(WEAK[j]) : null;
    return stop ? { x: stop.x + BW / 2, y: stop.y + BH / 2, cell: WEAK[j] } : { x: a.x + (b.x - a.x) * e + BW / 2, y: a.y + (b.y - a.y) * e + BH / 2 - Math.sin(e * Math.PI) * 30, cell: e < 0.5 ? r[i0] : r[i1] }; });
  const lit = new Set(dots.map((d) => d.cell));
  return (
    <Wrap t={t} at={at} out={p.out} zoom={p.zoom} oy={p.oy} kicks={[p.weakAt, p.codeAt].filter((x) => x !== undefined)}>
      {Array.from({ length: C * R }).map((_, i) => { const b = P(i); const w = weak && WEAK.includes(i);
        return Brick(b.x, b.y, BW, BH, popT(t, at + i * 0.015, 260, 16), w ? RUST : "#1d3640", lit.has(i) || w ? EMBER : "rgba(245,247,246,0.35)", "b" + i); })}
      <Svg>
        {weak && WEAK.map((i, j) => { const b = P(i); return <g key={"c" + j}>{Crack(b.x + 20, b.y + 10, 110, lin(t, p.weakAt, p.weakAt + 0.2, 0, 1), 25, "k" + j, 7)}</g>; })}
        {dots.map((d, j) => <circle key={j} cx={d.x} cy={d.y} r={26 * popT(t, at + 0.1 + j * 0.06)} fill={EMBER} stroke={INK} strokeWidth={6} />)}
      </Svg>
      {Pill(p.codeAt !== undefined && t >= p.codeAt ? "IN YOUR CODE" : "AGENTS", 540, 295, 54, popT(t, p.codeAt !== undefined && t >= p.codeAt ? p.codeAt : at), TEAL_D, INK, -2, `5px solid ${INK}`)}
      {weak && Pill("WEAK SPOTS", 540, 785, 60, popT(t, p.weakAt), RUST, INK, 3)}
    </Wrap>
  );
}) as React.FC<CustomProps>;
