// Reel 94 explainer (idea: an ad you had to sit through before Netflix, cut out). A strip from TV ON to Netflix: the real
// 'Sponsored' banner crop (stock-home.jpg) sits in the middle as the AD block, a playhead crawls through it on "sit
// through", then the block is snipped out, the strip closes and the playhead lands on the real Netflix tile crop.
// props: at, out, adAt, sitAt, netAt, cutAt
import { CustomProps } from "../../src/Section";
import { React, Wrap, Svg, Pill, Photo, Burst, Badge, Txt, lin, popT, EMBER, INK, RUST, DIM } from "./xkit";

export default (({ t, props: p }) => {
  const at: number = p.at, cut: number = p.cutAt;
  const y = 560, x0 = 110, x3 = 970;
  const gap = lin(t, cut, cut + 0.22, 0, 1);             // 0: ad block in, 1: removed and closed
  const adW = 400 * (1 - gap), ax = 330;                  // ad block from ax to ax+adW
  const nx = ax + adW + 150 + 120;                        // netflix tile centre
  // playhead: start to ad, crawl inside ad on sit, then to netflix
  const ph = t < p.sitAt ? lin(t, at + 0.2, p.adAt + 0.1, x0 + 40, ax + 20)
    : t < cut ? ax + 20 + (adW - 40) * lin(t, p.sitAt, cut, 0, 0.45)
    : lin(t, cut + 0.05, cut + 0.3, ax + 20, nx - 120);
  const adS = popT(t, p.adAt);
  return (
    <Wrap t={t} at={at} out={p.out}>
      {Txt("TURN ON", x0 + 60, y - 120, 40, popT(t, at), INK)}
      <Svg>
        <line x1={x0} y1={y} x2={Math.min(x3, nx)} y2={y} stroke={DIM} strokeWidth={14} strokeLinecap="round" opacity={popT(t, at)} />
        <line x1={x0} y1={y} x2={ph} y2={y} stroke={EMBER} strokeWidth={14} strokeLinecap="round" />
        <circle cx={x0} cy={y} r={22} fill={INK} opacity={popT(t, at)} />
        {Burst(t, cut, ax + 20, y, 40, "cut")}
        {Burst(t, p.netAt, nx, y, 90, "net")}
      </Svg>
      {adW > 6 && Photo("reels/94/assets/stock-home.jpg", 1448, 1086, ax + adW / 2, y, adW, 170, [430, 400, 0.62], adS, 14,
        { border: `6px solid ${t >= p.sitAt ? EMBER : INK}`, opacity: 1 - gap })}
      {adW > 6 && t >= p.adAt && Pill("AD", ax + adW / 2, y - 140, 56, adS * (1 - gap), RUST, INK, -4)}
      {t >= p.sitAt && t < cut && Txt("WAIT", ax + adW / 2, y + 140, 44, popT(t, p.sitAt) * (0.7 + 0.3 * Math.abs(Math.sin((t - p.sitAt) * 7))), EMBER)}
      {t >= cut && Pill("CUT OUT", 330, y + 150, 50, popT(t, cut), RUST, INK, -3)}
      {Photo("reels/94/assets/stock-home.jpg", 1448, 1086, nx, y, 210, 118, [1058, 666, 1.85], popT(t, p.netAt) * (1 + 0.1 * Math.max(0, 1 - (t - p.netAt) * 4)), 12,
        { border: `5px solid ${t >= cut + 0.25 ? EMBER : "transparent"}` })}
      {t >= cut + 0.25 && Badge(t, cut + 0.25, nx + 100, y - 64, 70)}
      <div style={{ position: "absolute", left: ph - 18, top: y - 18, width: 36, height: 36, borderRadius: 18, background: INK, border: `6px solid ${EMBER}`,
        opacity: popT(t, at + 0.2), transform: `scale(${t >= p.sitAt && t < cut ? 1 + 0.15 * Math.sin((t - p.sitAt) * 14) : 1})` }} />
    </Wrap>
  );
}) as React.FC<CustomProps>;
