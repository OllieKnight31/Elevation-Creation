// Reel 92 explainer (idea: could anyone actually use these holes to get in?). Three plain lock plates marked HOLE; an
// ember key tries each on the spoken words, twists, fails with a cross; the last gets a question mark and TO GET IN?
// props: at, out, tries[], getInAt
import { CustomProps } from "../../src/Section";
import { React, Wrap, Svg, Txt, Pill, Burst, Badge, Tri, Brick, Crack, lin, popT, EMBER, INK, RUST, TEAL_D, DIM, HEAVY } from "./xkit";
const XS = [260, 540, 820]; const Y = 540;
export default (({ t, props: p }) => {
  const at: number = p.at; const tries: number[] = p.tries ?? [];
  let kx = 540, ky = 860, rot = 0, cur = -1;
  tries.forEach((tr, i) => { if (t >= tr - 0.2) { const e = lin(t, tr - 0.2, tr, 0, 1); kx = kx + (XS[i] + 95 - kx) * e; ky = ky + (Y - ky) * e; cur = i; } });
  if (cur >= 0) { const d = t - tries[cur]; rot = d > 0 ? Math.sin(d * 40) * 18 * Math.max(0, 1 - d * 3) : 0; }
  return (
    <Wrap t={t} at={at} out={p.out} zoom={p.zoom} oy={p.oy} kicks={tries}>
      {XS.map((x, i) => { const s = popT(t, at + i * 0.07, 240, 15); const fail = tries[i] !== undefined && i < 2 && t >= tries[i] + 0.25;
        return <React.Fragment key={i}>
          <div style={{ position: "absolute", left: x - 95, top: Y - 140, width: 190, height: 280, borderRadius: 26, background: "#1d3640", border: `7px solid ${fail ? DIM : INK}`, transform: `scale(${s})` }}>
            <div style={{ position: "absolute", left: 95 - 30, top: 92, width: 60, height: 60, borderRadius: 30, background: "#020607" }} />
            <div style={{ position: "absolute", left: 95 - 18, top: 140, width: 36, height: 60, background: "#020607", clipPath: "polygon(25% 0, 75% 0, 100% 100%, 0 100%)" }} />
          </div>
          {Pill("HOLE", x, Y - 180, 36, s, RUST, INK, 0)}
          {fail && Badge(t, tries[i] + 0.25, x, Y + 100, 70, true)}
          {i === 2 && tries[2] !== undefined && t >= tries[2] + 0.2 && Pill("?", x, Y + 100, 60, popT(t, tries[2] + 0.2), EMBER, TEAL_D, 6)}
        </React.Fragment>; })}
      {t >= at + 0.1 && (
        <svg width={260} height={80} viewBox="0 0 260 80" style={{ position: "absolute", left: kx, top: ky - 40, overflow: "visible", transformOrigin: "0px 40px", transform: `rotate(${rot}deg)` }}>
          <rect x={0} y={32} width={170} height={16} rx={6} fill={EMBER} stroke={INK} strokeWidth={4} />
          <rect x={20} y={46} width={16} height={22} fill={EMBER} stroke={INK} strokeWidth={4} />
          <rect x={52} y={46} width={16} height={16} fill={EMBER} stroke={INK} strokeWidth={4} />
          <circle cx={205} cy={40} r={38} fill={EMBER} stroke={INK} strokeWidth={6} />
          <circle cx={215} cy={40} r={13} fill={TEAL_D} />
        </svg>
      )}
      {p.getInAt !== undefined && t >= p.getInAt && Pill("TO GET IN?", 540, 300, 56, popT(t, p.getInAt), RUST, INK, -2)}
    </Wrap>
  );
}) as React.FC<CustomProps>;
