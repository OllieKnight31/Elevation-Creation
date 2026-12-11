// Reel 94 explainer (idea: the bloat is what makes the TV slow). A plain speed dial (no numbers, SLOW and FAST ends).
// Real bloat crops from the stock home (stock-home.jpg) pile onto it and the needle sinks to SLOW; on "strips out"
// they are pulled off one by one and the needle swings up to FAST. props: at, out, pileAt, bloatAt, slowAt, strip[]
import { CustomProps } from "../../src/Section";
import { React, Wrap, Svg, Pill, Txt, Bloat, Burst, Badge, lin, popT, EMBER, INK, RUST, DIM } from "./xkit";

export default (({ t, props: p }) => {
  const at: number = p.at, strip: number[] = p.strip ?? [];
  const G = { x: 330, y: 700 }, R = 230;
  const n = 6;
  const onPile = (i: number) => t >= (p.pileAt ?? at) + i * 0.07 && (strip[i] === undefined || t < strip[i]);
  const load = [...Array(n)].reduce((a, _, i) => a + (onPile(i) ? 1 : 0), 0);
  const tgt = 0.92 - (load / n) * 0.8;                              // 0 = SLOW end, 1 = FAST end
  const wob = 0.03 * Math.sin(t * 13) * (load > 0 ? 1 : 0.3);
  const k = Math.max(0, Math.min(1, tgt + wob));
  const ang = Math.PI + k * Math.PI;                                // needle angle, left to right over the top
  const arc = (a0: number, a1: number) => `M ${G.x + R * Math.cos(Math.PI + a0 * Math.PI)} ${G.y + R * Math.sin(Math.PI + a0 * Math.PI)} A ${R} ${R} 0 0 1 ${G.x + R * Math.cos(Math.PI + a1 * Math.PI)} ${G.y + R * Math.sin(Math.PI + a1 * Math.PI)}`;
  const s0 = popT(t, at);
  const done = strip.length ? strip[strip.length - 1] : 1e9;
  return (
    <Wrap t={t} at={at} out={p.out}>
      <Svg>
        <g opacity={s0}>
          <path d={arc(0, 1)} fill="none" stroke={DIM} strokeWidth={34} strokeLinecap="round" />
          <path d={arc(0, Math.max(0.01, k))} fill="none" stroke={k < 0.4 ? RUST : EMBER} strokeWidth={34} strokeLinecap="round" />
          {[...Array(9)].map((_, i) => { const a = Math.PI + (i / 8) * Math.PI; return <line key={i} x1={G.x + (R - 46) * Math.cos(a)} y1={G.y + (R - 46) * Math.sin(a)} x2={G.x + (R - 70) * Math.cos(a)} y2={G.y + (R - 70) * Math.sin(a)} stroke={INK} strokeOpacity={0.5} strokeWidth={6} />; })}
          <line x1={G.x} y1={G.y} x2={G.x + (R - 40) * Math.cos(ang)} y2={G.y + (R - 40) * Math.sin(ang)} stroke={INK} strokeWidth={14} strokeLinecap="round" />
          <circle cx={G.x} cy={G.y} r={26} fill={EMBER} />
        </g>
        {Burst(t, done + 0.05, G.x + (R - 40) * Math.cos(ang), G.y + (R - 40) * Math.sin(ang), 30, "f")}
      </Svg>
      {Txt("SLOW", G.x - R, G.y + 60, 40, s0, k < 0.4 ? EMBER : "rgba(245,247,246,0.5)")}
      {Txt("FAST", G.x + R, G.y + 60, 40, s0, k > 0.7 ? EMBER : "rgba(245,247,246,0.5)")}
      {[...Array(n)].map((_, i) => {
        const a0 = (p.pileAt ?? at) + i * 0.07;
        if (t < a0) return null;
        const gone = strip[i] !== undefined && t >= strip[i];
        const fl = gone ? lin(t, strip[i], strip[i] + 0.25, 0, 1) : 0;
        const x = 790 + (i % 2 ? 40 : -40) + fl * 420, y = 690 - i * 72 - fl * 160 * (i % 2 ? 1 : -0.4);
        return <React.Fragment key={i}>{Bloat(i, x, y, 230, popT(t, a0, 300, 14) * (1 - fl * 0.4), (i % 2 ? 4 : -4) + fl * 40, { opacity: 1 - fl })}</React.Fragment>;
      })}
      {p.bloatAt !== undefined && t >= p.bloatAt && Pill("BLOAT", 560, 360, 60, popT(t, p.bloatAt) * (t >= done || (p.slowAt !== undefined && t >= p.slowAt) ? 0 : 1), RUST, INK, -4)}
      {p.slowAt !== undefined && t >= p.slowAt && Pill("SO SLOW", G.x, 360, 58, popT(t, p.slowAt), RUST, INK, 3)}
      {t >= done && Badge(t, done + 0.08, G.x + R - 10, G.y - R + 40, 80)}
    </Wrap>
  );
}) as React.FC<CustomProps>;
