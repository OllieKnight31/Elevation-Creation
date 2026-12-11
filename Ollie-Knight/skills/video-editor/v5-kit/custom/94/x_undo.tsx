// Reel 94 explainer (idea: one command takes the TV back to how it was). A track with two real photos of the same TV:
// STOCK (stock-home.jpg) left, CLEANED (new-home.jpg) right, a marker sitting on CLEANED. One plain ONE COMMAND button
// presses on its word, the marker slides back along the track under a rewind arrow, STOCK lights up, BACK stamps.
// props: at, out, pressAt, backAt, wasAt
import { CustomProps } from "../../src/Section";
import { React, Wrap, Svg, Pill, Photo, Burst, Badge, Txt, lin, popT, EMBER, INK, RUST, DIM } from "./xkit";
import { Stamp } from "../../kit";

export default (({ t, props: p }) => {
  const at: number = p.at, back: number = p.backAt;
  const A = { x: 250, y: 470 }, B = { x: 790, y: 470 }, ty = 640;
  const k = lin(t, back, back + 0.45, 0, 1); const e = 1 - Math.pow(1 - k, 3);
  const mx = B.x + (A.x - B.x) * e;
  const press = p.pressAt !== undefined && t >= p.pressAt ? popT(t, p.pressAt, 420, 10) : 0;
  const lit = t >= back + 0.4;
  return (
    <Wrap t={t} at={at} out={p.out}>
      {Photo("reels/94/assets/stock-home.jpg", 1448, 1086, A.x, A.y, 340, 196, [723, 540, 0.29], popT(t, at) * (lit ? 1 + 0.1 * Math.max(0, 1 - (t - back - 0.4) * 4) : 0.94), 14,
        { filter: lit ? "none" : "grayscale(0.8) brightness(0.6)", border: `6px solid ${lit ? EMBER : "transparent"}` })}
      {Photo("reels/94/assets/new-home.jpg", 1600, 900, B.x, B.y, 340, 196, [800, 450, 0.215], popT(t, at + 0.06) * (lit ? 0.94 : 1), 14,
        { filter: lit ? "grayscale(0.8) brightness(0.6)" : "none", border: `6px solid ${lit ? "transparent" : INK}` })}
      {Txt("HOW IT WAS", A.x, A.y - 140, 38, popT(t, at), lit ? EMBER : "rgba(245,247,246,0.6)")}
      {Txt("CLEANED", B.x, B.y - 140, 38, popT(t, at + 0.06), lit ? "rgba(245,247,246,0.5)" : INK)}
      <Svg>
        <line x1={A.x} y1={ty} x2={B.x} y2={ty} stroke={DIM} strokeWidth={14} strokeLinecap="round" opacity={popT(t, at)} />
        <line x1={mx} y1={ty} x2={B.x} y2={ty} stroke={EMBER} strokeWidth={14} strokeLinecap="round" opacity={k > 0 ? 1 : 0} />
        {k > 0 && k < 1 && <path d={`M ${B.x - 30} ${ty - 60} Q ${(A.x + B.x) / 2} ${ty - 150} ${A.x + 60} ${ty - 60}`} fill="none" stroke={EMBER} strokeWidth={10} strokeLinecap="round"
          pathLength={1} strokeDasharray={1} strokeDashoffset={1 - e} />}
        <circle cx={mx} cy={ty} r={26} fill={INK} stroke={EMBER} strokeWidth={8} opacity={popT(t, at + 0.1)} />
        {Burst(t, back + 0.42, A.x, A.y, 180, "a")}
      </Svg>
      {p.pressAt !== undefined && t >= p.pressAt - 0.25 && Pill("ONE COMMAND", 520, 755, 50, popT(t, p.pressAt - 0.25) * (1 - 0.12 * Math.sin(Math.min(1, press) * Math.PI)), t >= p.pressAt ? RUST : "transparent", INK, 0, `5px solid ${t >= p.pressAt ? RUST : INK}`)}
      {lit && Badge(t, back + 0.45, A.x + 160, A.y - 90, 76)}
      {p.wasAt !== undefined && <Stamp text="BACK" t={t} at={p.wasAt} x={A.x + 40} y={A.y + 20} size={84} rot={-8} />}
    </Wrap>
  );
}) as React.FC<CustomProps>;
