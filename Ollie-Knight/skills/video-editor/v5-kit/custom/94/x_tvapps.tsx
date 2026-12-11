// Reel 94 explainer (idea: 25 apps on his TV). Left: a real crop of his parents' TV (stock-home.jpg); an ember line runs
// from it to a 5 x 5 grid of 25 plain tiles (one per app, no logos, no app screens).
//   mode "off":  tiles light up, then switch off in a wave from offAt (grey + ember cross), a counter runs to 25 with
//                the wave; APPS on appsAt; NOBODY ASKED stamp on stampAt. props: at, out, offAt, offDur, appsAt, stampAt
//   mode "back": tiles start switched off; a rewind ring turns on backAt and they light back up in a wave, AS IT WAS on
//                wasAt. props: at, out, backAt, backDur, wasAt
import { CustomProps } from "../../src/Section";
import { React, Wrap, Svg, Pill, Photo, Burst, Txt, lin, popT, EMBER, INK, RUST, DIM, HEAVY } from "./xkit";
import { Stamp } from "../../kit";

export default (({ t, props: p }) => {
  const at: number = p.at, mode: string = p.mode ?? "off";
  const d = 78, g = 14, gx = 476, gy = 318;
  const sw: number = mode === "off" ? p.offAt : p.backAt;
  const dur: number = (mode === "off" ? p.offDur : p.backDur) ?? 0.55;
  const order = (i: number) => ((i % 5) + Math.floor(i / 5)) / 8;          // diagonal wave
  const flipped = (i: number) => t >= sw + order(i) * dur;
  const nOff = [...Array(25)].reduce((a, _, i) => a + (flipped(i) ? 1 : 0), 0);
  return (
    <Wrap t={t} at={at} out={p.out}>
      {Photo("reels/94/assets/stock-home.jpg", 1448, 1086, 225, 530, 290, 166, [723, 540, 0.245], popT(t, at), 14, { border: `5px solid ${INK}` })}
      {Txt("HIS TV", 225, 660, 38, popT(t, at + 0.05), "rgba(245,247,246,0.75)")}
      <Svg>
        <path d={`M 372 530 C 420 530 420 530 ${gx - 12} 530`} stroke={EMBER} strokeWidth={9} strokeDasharray="16 12" strokeDashoffset={-(t * 70) % 28} opacity={popT(t, at + 0.05)} />
        {mode === "back" && t >= sw - 0.1 && (() => { const k = lin(t, sw - 0.1, sw + 0.35, 0, 1); const a0 = -Math.PI / 2, a1 = a0 - k * 1.7 * Math.PI, r = 120;
          return <path d={`M ${225 + r * Math.cos(a0)} ${530 + r * Math.sin(a0)} A ${r} ${r} 0 ${k > 0.59 ? 1 : 0} 0 ${225 + r * Math.cos(a1)} ${530 + r * Math.sin(a1)}`} fill="none" stroke={EMBER} strokeWidth={14} strokeLinecap="round" opacity={1 - lin(t, sw + 0.6, sw + 0.8, 0, 1)} />; })()}
      </Svg>
      {[...Array(25)].map((_, i) => {
        const x = gx + (i % 5) * (d + g), y = gy + Math.floor(i / 5) * (d + g);
        const s = popT(t, at + 0.04 + order(i) * 0.25, 300, 14);
        const f = flipped(i);
        const on = mode === "off" ? !f : f;
        const k = popT(t, sw + order(i) * dur, 380, 12);
        const bounce = f ? 1 + 0.18 * (1 - k) : 1;
        return (
          <div key={i} style={{ position: "absolute", left: x, top: y, width: d, height: d, borderRadius: 16, transform: `scale(${s * bounce})`,
            background: on ? (i % 3 === 0 ? EMBER : i % 3 === 1 ? RUST : INK) : "#0B1A20", border: `5px solid ${on ? "transparent" : DIM}`, opacity: on ? 1 : 0.8 }}>
            {!on && mode === "off" && <svg width={d} height={d} style={{ position: "absolute", left: -5, top: -5 }}><path d={`M 24 24 L ${d - 24} ${d - 24} M ${d - 24} 24 L 24 ${d - 24}`} stroke={EMBER} strokeWidth={8} strokeLinecap="round" /></svg>}
          </div>
        );
      })}
      {mode === "off" && t >= sw && <div style={{ position: "absolute", left: 80, top: 286, width: 300, textAlign: "center", ...HEAVY, fontSize: 120, color: EMBER, lineHeight: 1,
        transform: `scale(${1 + 0.06 * Math.sin(Math.min(nOff, 24) * 1.3)})` }}>{nOff}</div>}
      {mode === "off" && p.appsAt !== undefined && t >= p.appsAt && Pill("APPS OFF", 225, 760, 48, popT(t, p.appsAt), RUST, INK, -3)}
      {mode === "off" && p.stampAt !== undefined && <Stamp text="NOBODY ASKED" t={t} at={p.stampAt} x={706} y={560} size={62} rot={-7} />}
      {mode === "back" && p.wasAt !== undefined && t >= p.wasAt && Pill("AS IT WAS", 690, 780, 52, popT(t, p.wasAt), RUST, INK, -3)}
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>{Burst(t, sw + dur + 0.02, 690, 530, 200, "w")}</svg>
    </Wrap>
  );
}) as React.FC<CustomProps>;
