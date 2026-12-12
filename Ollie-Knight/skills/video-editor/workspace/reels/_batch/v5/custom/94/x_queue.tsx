// Reel 94 explainer (idea: the ad stood between you and Netflix). Left: the real 'Sponsored' banner (stock-home.jpg)
// inside a ring that sweeps round slowly on "sit through" (no seconds shown). Right: the real Netflix tile from the same
// photo waits dimmed behind chevrons; when the ring closes the chevrons run, the tile lights and the ad is struck.
// props: at, out, adAt, sitAt, doneAt, netAt
import { CustomProps } from "../../src/Section";
import { React, Wrap, Svg, Pill, Photo, Burst, lin, popT, EMBER, INK, RUST, DIM } from "./xkit";
import { PenStrike } from "../../kit";

export default (({ t, props: p }) => {
  const at: number = p.at, done: number = p.doneAt;
  const A = { x: 300, y: 540 }, N = { x: 800, y: 540 }, R = 175;
  const sweep = lin(t, p.sitAt ?? at, done, 0, 1);
  const a1 = -Math.PI / 2 + sweep * 2 * Math.PI * 0.999;
  const big = sweep > 0.5 ? 1 : 0;
  const ok = t >= done;
  return (
    <Wrap t={t} at={at} out={p.out}>
      <Svg>
        <circle cx={A.x} cy={A.y} r={R} fill="none" stroke={DIM} strokeWidth={22} opacity={popT(t, at)} />
        {sweep > 0 && <path d={`M ${A.x} ${A.y - R} A ${R} ${R} 0 ${big} 1 ${A.x + R * Math.cos(a1)} ${A.y + R * Math.sin(a1)}`} fill="none" stroke={EMBER} strokeWidth={22} strokeLinecap="round" />}
        {[0, 1, 2].map((i) => { const x = 530 + i * 50; const on = ok && Math.floor((t - done) * 8 + 3 - i) % 3 === 0;
          return <path key={i} d={`M ${x} ${A.y - 34} L ${x + 30} ${A.y} L ${x} ${A.y + 34}`} fill="none" stroke={ok ? (on ? INK : EMBER) : DIM} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" opacity={popT(t, at + 0.1)} />; })}
        {Burst(t, done, N.x, N.y, 110, "n")}
      </Svg>
      <div style={{ position: "absolute", left: A.x - 135, top: A.y - 135, width: 270, height: 270, borderRadius: 135, overflow: "hidden", transform: `scale(${popT(t, p.adAt ?? at)})` }}>
        {Photo("reels/94/assets/stock-home.jpg", 1448, 1086, 135, 135, 270, 270, [430, 410, 0.6], 1, 0, { boxShadow: "none" })}
      </div>
      {Photo("reels/94/assets/stock-home.jpg", 1448, 1086, N.x, N.y, 230, 128, [1058, 666, 2.02], popT(t, p.netAt ?? at) * (ok ? 1 + 0.12 * Math.max(0, 1 - (t - done) * 4) : 0.92), 14,
        { filter: ok ? "none" : "grayscale(0.9) brightness(0.5)", border: `5px solid ${ok ? EMBER : "transparent"}` })}
      {t >= (p.adAt ?? at) && Pill("AD", A.x, A.y - R - 20, 54, popT(t, p.adAt ?? at), RUST, INK, -4)}
      {p.sitAt !== undefined && t >= p.sitAt && Pill("SIT THROUGH", A.x, A.y + R + 40, 46, popT(t, p.sitAt), "transparent", EMBER, 0, `5px solid ${EMBER}`)}
      {ok && <PenStrike t={t} at={done + 0.05} x0={A.x - 160} y0={A.y + 120} x1={A.x + 160} y1={A.y - 120} />}
    </Wrap>
  );
}) as React.FC<CustomProps>;
