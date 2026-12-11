// Reel 92 explainer (idea: agents hunt in the dark for weak spots). A dark wall of plain blocks; a torch beam moves over
// it and ember cracks are drawn where it stops on the spoken words; WEAK SPOTS on "weak", IN YOUR CODE on "code".
// props: at, out, spots[], weakAt, codeAt
import { CustomProps } from "../../src/Section";
import { React, Wrap, Svg, Txt, Pill, Burst, Badge, Tri, Brick, Crack, lin, popT, EMBER, INK, RUST, TEAL_D, DIM, HEAVY } from "./xkit";
const W = { x: 110, y: 345, w: 860, h: 390 };
const SPOT = [[300, 450], [720, 600], [520, 420], [820, 470]];
export default (({ t, props: p }) => {
  const at: number = p.at; const spots: number[] = p.spots ?? [];
  let cur = { x: 150, y: 640 };
  spots.forEach((s, i) => { const e = lin(t, s - 0.18, s, 0, 1); const q = SPOT[i % SPOT.length]; cur = { x: cur.x + (q[0] - cur.x) * e, y: cur.y + (q[1] - cur.y) * e }; });
  cur = { x: cur.x + Math.sin(t * 7) * 10, y: cur.y + Math.cos(t * 5) * 8 };
  const s0 = popT(t, at, 240, 15);
  return (
    <Wrap t={t} at={at} out={p.out} zoom={p.zoom} oy={p.oy} kicks={[p.weakAt, p.codeAt].filter((x) => x !== undefined)}>
      <div style={{ position: "absolute", left: W.x, top: W.y, width: W.w, height: W.h, borderRadius: 18, overflow: "hidden", transform: `scale(${s0})`, background: "#13262d" }}>
        {Array.from({ length: 24 }).map((_, i) => { const r = Math.floor(i / 6), c = i % 6; return Brick(14 + c * 142 + (r % 2 ? 36 : 0), 16 + r * 94, 126, 76, 1, "#1d3640", "rgba(245,247,246,0.35)", "b" + i); })}
        <div style={{ position: "absolute", inset: 0, background: `radial-gradient(circle 150px at ${cur.x - W.x}px ${cur.y - W.y}px, rgba(0,0,0,0) 0px, rgba(0,0,0,0) 120px, rgba(4,10,12,0.86) 150px)` }} />
      </div>
      <Svg>
        {spots.map((s, i) => { const q = SPOT[i % SPOT.length]; return t >= s ? <g key={i}>{Crack(q[0] - 50, q[1] - 30, 120, lin(t, s, s + 0.18, 0, 1), 35 + i * 40, "c" + i, 9)}{Burst(t, s, q[0], q[1], 30, "bu" + i)}</g> : null; })}
      </Svg>
      {p.weakAt !== undefined && t >= p.weakAt && Pill("WEAK SPOTS", 540, 292, 54, popT(t, p.weakAt), RUST, INK, -3)}
      {p.codeAt !== undefined && t >= p.codeAt && Pill("IN YOUR CODE", 540, 790, 54, popT(t, p.codeAt), TEAL_D, INK, 2, `5px solid ${INK}`)}
    </Wrap>
  );
}) as React.FC<CustomProps>;
