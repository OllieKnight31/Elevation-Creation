// Reel 92 explainer (idea: knock each finding down, see what is left standing). Six plain pins (the findings) in a
// triangle; a FRESH AGENT ball rolls in on each spoken word and knocks pins over; one is left standing, turns burnt
// orange and SURVIVED stamps. props: at, out, rolls[{at, hit[]}], standAt
import { CustomProps } from "../../src/Section";
import { React, Wrap, Svg, Txt, Pill, Burst, Badge, Tri, Brick, Crack, lin, popT, EMBER, INK, RUST, TEAL_D, DIM, HEAVY } from "./xkit";
const PIN = [[360, 450], [540, 450], [720, 450], [450, 570], [630, 570], [540, 690]];
export default (({ t, props: p }) => {
  const at: number = p.at; const rolls: { at: number; hit: number[] }[] = p.rolls ?? [];
  const downAt: Record<number, number> = {}; rolls.forEach((r) => r.hit.forEach((h) => (downAt[h] = r.at)));
  const stand = p.standAt !== undefined && t >= p.standAt;
  return (
    <Wrap t={t} at={at} out={p.out} zoom={p.zoom} oy={p.oy} kicks={rolls.map((r) => r.at)}>
      {Pill("EACH FINDING", 540, 292, 50, popT(t, at), TEAL_D, INK, -2, `5px solid ${INK}`)}
      {PIN.map((q, i) => { const d = downAt[i]; const f = d !== undefined ? lin(t, d, d + 0.22, 0, 1) : 0; const dir = i % 2 ? 1 : -1;
        const keep = d === undefined;
        return <div key={i} style={{ position: "absolute", left: q[0] - 44, top: q[1] - 95, width: 88, height: 190, borderRadius: "44px 44px 24px 24px",
          background: keep && stand ? RUST : INK, border: `5px solid ${keep && stand ? INK : "#9aa7ab"}`, transformOrigin: "50% 100%",
          transform: `translate(${dir * 70 * f}px, ${30 * f}px) rotate(${dir * 85 * f}deg) scale(${popT(t, at + i * 0.04) * (keep && stand ? 1 + 0.15 * Math.max(0, 1 - (t - p.standAt) * 4) : 1)})`, opacity: 1 - 0.75 * lin(t, (d ?? 1e9) + 0.2, (d ?? 1e9) + 0.4, 0, 1) }}>
          <div style={{ position: "absolute", left: 0, right: 0, top: 52, height: 18, background: keep && stand ? INK : RUST }} />
        </div>; })}
      {rolls.map((r, j) => { const a = lin(t, r.at - 0.22, r.at + 0.2, 0, 1); if (a <= 0 || a >= 1) return null; const q = PIN[r.hit[0]];
        const x0 = j % 2 ? 960 : 120, y0 = 800; const e = a < 0.55 ? a / 0.55 : 1 + (a - 0.55) * 1.5;
        const x = x0 + (q[0] - x0) * e, y = y0 + (q[1] + 40 - y0) * e;
        return <div key={"b" + j} style={{ position: "absolute", left: x - 55, top: y - 55, width: 110, height: 110, borderRadius: 55, background: EMBER, border: `6px solid ${INK}`,
          transform: `rotate(${t * 900}deg)`, opacity: 1 - lin(a, 0.8, 1, 0, 1) }}>
          <div style={{ position: "absolute", left: 22, top: 22, width: 18, height: 18, borderRadius: 9, background: TEAL_D }} />
          <div style={{ position: "absolute", left: 58, top: 30, width: 18, height: 18, borderRadius: 9, background: TEAL_D }} />
        </div>; })}
      {p.freshAt !== undefined && t >= p.freshAt && t < (p.standAt ?? 1e9) && Pill("FRESH AGENT", 540, 790, 46, popT(t, p.freshAt), EMBER, TEAL_D, 2)}
      {stand && Pill("SURVIVED", 540, 790, 64, popT(t, p.standAt, 320, 12), RUST, INK, -6, `6px solid ${INK}`)}
    </Wrap>
  );
}) as React.FC<CustomProps>;
