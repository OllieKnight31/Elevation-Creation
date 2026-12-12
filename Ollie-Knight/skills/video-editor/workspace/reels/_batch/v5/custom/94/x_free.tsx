// Reel 94 explainer (idea: an afternoon project, now free for anyone). A sun crosses a plain afternoon arc (no clock
// figures); a parcel marked PROJECT pops on its word; a padlock over it springs open on "free" and FREE stamps.
// props: at, out, sunFrom, sunTo, projAt, freeAt
import { CustomProps } from "../../src/Section";
import { React, Wrap, Svg, Txt, Burst, lin, popT, EMBER, INK, RUST, DIM, HEAVY } from "./xkit";
import { Stamp } from "../../kit";

export default (({ t, props: p }) => {
  const at: number = p.at, free: number = p.freeAt;
  const C = { x: 300, y: 620 }, R = 210;
  const u0 = lin(t, p.sunFrom ?? at, p.sunTo ?? at + 1, 0, 1); const hop = Math.min(3, Math.floor(u0 * 4)); const hk = Math.min(1, (u0 * 4 - hop) / 0.5);
  const u = 0.12 + 0.76 * ((u0 >= 1 ? 4 : hop + 1 - Math.pow(1 - hk, 3)) / 4);
  const sx = C.x - R * Math.cos(u * Math.PI), sy = C.y - R * Math.sin(u * Math.PI);
  const box = { x: 760, y: 640 };
  const open = lin(t, free, free + 0.18, 0, 1);
  const ps = popT(t, p.projAt ?? at);
  return (
    <Wrap t={t} at={at} out={p.out}>
      <Svg>
        <path d={`M ${C.x - R} ${C.y} A ${R} ${R} 0 0 1 ${C.x + R} ${C.y}`} fill="none" stroke={DIM} strokeWidth={10} strokeDasharray="4 18" strokeLinecap="round" opacity={popT(t, at)} />
        <line x1={C.x - R - 40} y1={C.y} x2={C.x + R + 40} y2={C.y} stroke={INK} strokeOpacity={0.5} strokeWidth={8} strokeLinecap="round" opacity={popT(t, at)} />
        {[...Array(8)].map((_, i) => { const a = (i / 8) * 2 * Math.PI + t * 1.5; return <line key={i} x1={sx + 52 * Math.cos(a)} y1={sy + 52 * Math.sin(a)} x2={sx + 72 * Math.cos(a)} y2={sy + 72 * Math.sin(a)} stroke={EMBER} strokeWidth={8} strokeLinecap="round" opacity={popT(t, at)} />; })}
        <circle cx={sx} cy={sy} r={40 * popT(t, at)} fill={EMBER} />
        {/* padlock shackle: lifts and swings open on free */}
        <path d={`M ${box.x - 50} ${box.y - 150} L ${box.x - 50} ${box.y - 200} A 50 50 0 0 1 ${box.x + 50} ${box.y - 200} L ${box.x + 50} ${box.y - 150 - open * 0}`}
          fill="none" stroke={t >= free ? EMBER : INK} strokeWidth={18} strokeLinecap="round" opacity={ps}
          transform={`translate(0 ${-open * 40}) rotate(${-open * 28} ${box.x - 50} ${box.y - 150})`} />
        {Burst(t, free, box.x, box.y - 110, 90, "f")}
      </Svg>
      {Txt("ONE AFTERNOON", C.x, C.y + 70, 44, popT(t, (p.sunFrom ?? at) + 0.05), INK)}
      <div style={{ position: "absolute", left: box.x - 90, top: box.y - 160, width: 180, height: 130, borderRadius: 20, background: t >= free ? RUST : "#0B1A20",
        border: `6px solid ${t >= free ? EMBER : INK}`, transform: `scale(${ps * (t >= free ? 1 + 0.1 * Math.max(0, 1 - (t - free) * 4) : 1)})`, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ width: 26, height: 44, borderRadius: 13, background: t >= free ? INK : EMBER }} />
      </div>
      {Txt("PROJECT", box.x, box.y + 30, 44, ps, INK)}
      <Stamp text="FREE" t={t} at={free} x={box.x} y={box.y - 300 + 40} size={78} rot={-6} />
    </Wrap>
  );
}) as React.FC<CustomProps>;
