// Reel 94 explainer (idea: switching apps off, or all back on). A column of plain switches (no app window, no logos)
// scrolls past a marker line; each switch flips as it crosses it. A big counter beside it runs with the flips.
//   mode "off": switches flip from on (ember) to off (dim), counter runs to `count` (25, from the post). props: at, out,
//               flipAt, flipDur, count, label, labelAt, stamp, stampAt (optional stamp text)
//   mode "on":  switches flip back on, counter word ALL BACK ON on doneAt. props: at, out, flipAt, flipDur, label, labelAt, doneAt
import { CustomProps } from "../../src/Section";
import { React, Wrap, Svg, Pill, Txt, Badge, lin, popT, EMBER, INK, RUST, DIM, HEAVY } from "./xkit";
import { Stamp } from "../../kit";

export default (({ t, props: p }) => {
  const at: number = p.at, mode: string = p.mode ?? "off";
  const n: number = p.count ?? 25, f0: number = p.flipAt, fd: number = p.flipDur ?? 1.0;
  const rowH = 96, X = 560, lineY = 535;
  // scroll so row i crosses lineY at f0 + i/(n-1)*fd
  const hops = 5, slot = fd / hops;                               // 5 hops of 5 rows, each eased over 60% of its slot
  const hi = Math.floor((t - f0) / slot), hk = Math.max(0, Math.min(1, ((t - f0) - hi * slot) / (slot * 0.6)));
  const pos = t < f0 ? (t - f0) / fd * (n - 1) : Math.min(n - 1, (Math.min(hi, hops - 1) + (hi >= hops ? 1 : 1 - Math.pow(1 - hk, 3))) * ((n - 1) / hops));
  const nDone = Math.max(0, Math.min(n, Math.floor(pos) + 1));
  const s0 = popT(t, at);
  return (
    <Wrap t={t} at={at} out={p.out} push={0.015}>
      <div style={{ position: "absolute", left: 0, top: 250, width: 1080, height: 575, overflow: "hidden",
        WebkitMaskImage: "linear-gradient(to bottom, transparent 0, #000 22%, #000 78%, transparent 100%)" }}>
        {[...Array(n)].map((_, i) => {
          const y = lineY - 250 + (i - Math.max(-1.2, Math.min(n - 1, pos))) * rowH;
          if (y < -rowH || y > 575 + rowH) return null;
          const fl = mode === "off" ? i < nDone : i < nDone;
          const on = mode === "off" ? !fl : fl;
          const k = fl ? popT(t, f0 + (Math.floor(i / 5) + 0.3) * slot, 420, 14) : 0;
          const kx = mode === "off" ? (fl ? 1 - k : 1) : (fl ? k : 0);         // knob: 1 = right (on)
          return (
            <div key={i} style={{ position: "absolute", left: X, top: y - 34, opacity: s0 }}>
              <div style={{ position: "absolute", left: 0, top: 18, width: 220, height: 32, borderRadius: 16, background: on ? "rgba(245,247,246,0.85)" : DIM }} />
              <div style={{ position: "absolute", left: 250, top: 0, width: 130, height: 68, borderRadius: 34, background: on ? EMBER : "#0B1A20", border: `5px solid ${on ? EMBER : DIM}` }}>
                <div style={{ position: "absolute", left: 6 + kx * 62, top: 6, width: 46, height: 46, borderRadius: 23, background: INK }} />
              </div>
            </div>
          );
        })}
      </div>
      <Svg><line x1={X - 40} y1={lineY} x2={X - 10} y2={lineY} stroke={EMBER} strokeWidth={10} strokeLinecap="round" opacity={s0} /></Svg>
      {mode === "off"
        ? <div style={{ position: "absolute", left: 60, top: 380, width: 420, textAlign: "center", ...HEAVY, fontSize: 190, lineHeight: 1, color: EMBER, opacity: s0,
            transform: `scale(${t >= f0 ? 1 + 0.05 * Math.sin(nDone * 1.4) : 1})` }}>{t >= f0 ? nDone : 0}</div>
        : Txt(t >= f0 ? "ON" : "OFF", 270, 470, 150, s0, t >= f0 ? EMBER : "rgba(245,247,246,0.45)", 1 + (t >= f0 ? 0.1 * (1 - popT(t, f0)) : 0))}
      {p.label && t >= (p.labelAt ?? at) && Pill(p.label, 270, 660, 50, popT(t, p.labelAt ?? at), RUST, INK, -3)}
      {mode === "on" && p.doneAt !== undefined && Badge(t, p.doneAt, 420, 400, 84)}
      {p.stamp && p.stampAt !== undefined && <Stamp text={p.stamp} t={t} at={p.stampAt} x={700} y={540} size={62} rot={-7} />}
    </Wrap>
  );
}) as React.FC<CustomProps>;
