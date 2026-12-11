// Reel 92 explainer (idea: plenty of holes look scary but lead nowhere). Three plain doors marked HOLE; GET IN? on
// "get in", the doors rattle on "scary", swing open on "lead" onto brick walls, crosses and NOWHERE on "nowhere".
// HOLE tags punch one by one on "plenty of holes" (countAt[]). props: at, out, getInAt, countAt[], scaryAt, openAt, nowhereAt
import { CustomProps } from "../../src/Section";
import { React, Wrap, Svg, Txt, Pill, Burst, Badge, Tri, Brick, Crack, lin, popT, EMBER, INK, RUST, TEAL_D, DIM, HEAVY } from "./xkit";
const XS = [250, 540, 830]; const TOP = 420, DW = 210, DH = 320;
export default (({ t, props: p }) => {
  const at: number = p.at;
  const scary = p.scaryAt !== undefined && t >= p.scaryAt, nowhere = p.nowhereAt !== undefined && t >= p.nowhereAt;
  return (
    <Wrap t={t} at={at} out={p.out} zoom={p.zoom} oy={p.oy} kicks={[p.getInAt, ...(p.countAt ?? []), p.scaryAt, p.nowhereAt].filter((x) => x !== undefined)}>
      {XS.map((x, i) => { const s = popT(t, at + i * 0.07, 240, 15);
        const open = p.openAt !== undefined ? lin(t, p.openAt + i * 0.1, p.openAt + i * 0.1 + 0.25, 0, 1) : 0;
        const shake = scary && open === 0 ? Math.sin(t * 70 + i) * 4 * Math.max(0.15, 1 - ((t - p.scaryAt) % 0.3) * 4) : 0;
        return (
          <div key={i} style={{ position: "absolute", left: x - DW / 2, top: TOP, width: DW, height: DH, transform: `scale(${s}) rotate(${shake}deg)`, transformOrigin: "50% 100%" }}>
            <div style={{ position: "absolute", inset: -12, borderRadius: 10, border: `8px solid ${INK}`, background: "#0e1f25", overflow: "hidden" }}>
              {Array.from({ length: 18 }).map((_, b) => { const r = Math.floor(b / 3), c = b % 3; return Brick((r % 2 ? -50 : 4) + c * 106, 8 + r * 56, 98, 46, 1, "#3a2a24", "rgba(245,247,246,0.25)", "w" + b); })}
            </div>
            <div style={{ position: "absolute", inset: 0, background: "#1d3640", border: `5px solid rgba(245,247,246,0.5)`, borderRadius: 6, transformOrigin: "0% 50%",
              transform: `perspective(900px) rotateY(${-80 * open}deg)` }}>
              <div style={{ position: "absolute", right: 22, top: DH / 2 - 14, width: 28, height: 28, borderRadius: 14, background: EMBER }} />
            </div>
            {Pill("HOLE", DW / 2, -46, 36, s * (p.countAt && p.countAt[i] !== undefined && t >= p.countAt[i] ? 1 + 0.35 * Math.max(0, 1 - (t - p.countAt[i]) * 4) : 1), p.countAt && p.countAt[i] !== undefined && t >= p.countAt[i] ? EMBER : RUST, INK, 0)}
            {nowhere && Badge(t, p.nowhereAt + i * 0.06, DW / 2, DH / 2, 90, true)}
          </div>
        ); })}
      {p.getInAt !== undefined && t >= p.getInAt && !scary && Pill("GET IN?", 540, 800, 58, popT(t, p.getInAt), RUST, INK, -2)}
      {scary && !nowhere && Pill("SCARY", 540, 800, 64, popT(t, p.scaryAt, 320, 12), RUST, INK, 3)}
      {nowhere && Pill("NOWHERE", 540, 800, 70, popT(t, p.nowhereAt, 320, 12), RUST, INK, -4, `6px solid ${INK}`)}
    </Wrap>
  );
}) as React.FC<CustomProps>;
