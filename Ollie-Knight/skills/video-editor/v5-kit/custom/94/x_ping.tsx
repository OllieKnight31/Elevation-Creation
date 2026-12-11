// Reel 94 explainer (idea: Claude went out and found the TV on his wifi). Real Claude logo sends wifi rings out; plain
// device dots light as a ring reaches them; the TV node is a real crop of his parents' TV (stock-home.jpg) that goes
// from grey to colour, punches and ticks on "found". props: at, out, foundAt, tvAt, wifiAt
import { CustomProps } from "../../src/Section";
import { React, Wrap, Svg, Txt, Pill, LogoTile, Photo, Burst, Badge, lin, popT, EMBER, INK, DIM } from "./xkit";

export default (({ t, props: p }) => {
  const at: number = p.at, found: number = p.foundAt;
  const C = { x: 190, y: 540 };
  const nodes = [{ x: 470, y: 330, l: "PHONE" }, { x: 430, y: 735, l: "LAPTOP" }, { x: 640, y: 720, l: "SPEAKER" }];
  const rings = [0, 1, 2, 3, 4, 5, 6].map((i) => at + 0.1 + i * 0.32);
  const reach = (n: { x: number; y: number }) => Math.hypot(n.x - C.x, n.y - C.y) / 1100;   // ring speed 1100 px/s
  const tv = { x: 830, y: 520 };
  const seen = t >= found;
  const tvS = popT(t, at + 0.15) * (seen ? 1 + 0.12 * Math.max(0, 1 - (t - found) * 4) : 0.92);
  return (
    <Wrap t={t} at={at} out={p.out}>
      <Svg>
        {rings.map((r0, i) => { const k = t - r0; if (k < 0 || (seen && r0 > found)) return null; const r = k * 1100; const o = Math.max(0, 1 - r / 820);
          return <circle key={i} cx={C.x} cy={C.y} r={r} fill="none" stroke={EMBER} strokeWidth={8} strokeOpacity={o * 0.8} />; })}
        {seen && <line x1={C.x} y1={C.y} x2={C.x + (tv.x - 150 - C.x) * lin(t, found, found + 0.2, 0, 1)} y2={C.y + (tv.y - C.y) * lin(t, found, found + 0.2, 0, 1)}
          stroke={EMBER} strokeWidth={10} strokeLinecap="round" strokeDasharray="22 16" strokeDashoffset={-(t * 80) % 38} />}
        {Burst(t, found, tv.x, tv.y, 150, "tvb")}
        {nodes.map((n, i) => { const hit = rings.find((r0) => t >= r0 + reach(n) && t < r0 + reach(n) + 0.18); return hit !== undefined ? <circle key={"h" + i} cx={n.x} cy={n.y} r={62} fill="none" stroke={EMBER} strokeWidth={6} /> : null; })}
      </Svg>
      {nodes.map((n, i) => {
        const s = popT(t, at + 0.12 + i * 0.07);
        const lit = rings.some((r0) => t >= r0 + reach(n) && t < r0 + reach(n) + 0.18);
        return (
          <React.Fragment key={i}>
            <div style={{ position: "absolute", left: n.x - 42, top: n.y - 42, width: 84, height: 84, borderRadius: 42, background: lit ? INK : "#0B1A20",
              border: `6px solid ${lit ? EMBER : DIM}`, transform: `scale(${s})` }} />
            {Txt(n.l, n.x, n.y + 78, 34, s * (seen ? 0.35 : 0.75))}
            {seen && Badge(t, found + 0.05 + i * 0.05, n.x + 34, n.y - 34, 46, true)}
          </React.Fragment>
        );
      })}
      {Photo("reels/94/assets/stock-home.jpg", 1448, 1086, tv.x, tv.y, 300, 172, [723, 540, 0.25], tvS, 14,
        { filter: `grayscale(${1 - lin(t, found, found + 0.15, 0, 1)}) brightness(${0.55 + 0.45 * lin(t, found, found + 0.15, 0, 1)})`, border: `6px solid ${seen ? EMBER : "transparent"}` })}
      {seen && Badge(t, found + 0.1, tv.x + 150, tv.y - 86, 84)}
      {p.tvAt !== undefined && t >= p.tvAt && Pill("HIS TV", tv.x, tv.y + 140, 50, popT(t, p.tvAt), undefined, undefined, -3)}
      {LogoTile("shared/logos/claude.icon.svg", C.x, C.y, 170, popT(t, at), -3)}
      {p.wifiAt !== undefined && t >= p.wifiAt && Pill("ON HIS WIFI", 540, 300, 62, popT(t, p.wifiAt), undefined, undefined, 2)}
    </Wrap>
  );
}) as React.FC<CustomProps>;
