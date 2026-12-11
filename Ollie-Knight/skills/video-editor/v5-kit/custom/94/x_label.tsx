// Reel 94 explainer (idea: all he gave Claude was the model number on his parents' TV). A real crop of their TV
// (stock-vs-new.jpg); a plain drawn model sticker (barcode bars, MODEL NO., the number itself left as blank bars, never
// invented) slaps on, is ringed on "number", then peels off and flies into the real Claude logo tile.
// props: at, out, stickAt, ringAt, parentsAt, sendAt
import { CustomProps } from "../../src/Section";
import { React, Wrap, Svg, Pill, Photo, LogoTile, Burst, Badge, lin, popT, EMBER, INK, RUST, HEAVY } from "./xkit";
import { PenCircle } from "../../kit";

export default (({ t, props: p }) => {
  const at: number = p.at, send: number = p.sendAt;
  const TV = { x: 330, y: 520 }, CL = { x: 830, y: 470 };
  const S0 = { x: 330, y: 560 };
  const k = lin(t, send, send + 0.3, 0, 1); const e = k * k;
  const sx = S0.x + (CL.x - S0.x) * e, sy = S0.y + (CL.y - S0.y) * e - Math.sin(k * Math.PI) * 120;
  const ss = popT(t, p.stickAt ?? at, 420, 14) * (1 - 0.6 * e);
  const slap = t >= (p.stickAt ?? at) ? 1 + 0.5 * (1 - popT(t, p.stickAt ?? at, 420, 14)) : 0;
  return (
    <Wrap t={t} at={at} out={p.out}>
      {Photo("reels/94/assets/stock-vs-new.jpg", 1200, 1593, TV.x, TV.y, 460, 260, [600, 448, 0.44], popT(t, at), 16, { border: `5px solid ${INK}` })}
      {LogoTile("shared/logos/claude.icon.svg", CL.x, CL.y, 180, popT(t, at + 0.08) * (t >= send + 0.3 ? 1 + 0.14 * Math.max(0, 1 - (t - send - 0.3) * 4) : 1), 3)}
      <Svg>{Burst(t, send + 0.3, CL.x, CL.y, 90, "s")}</Svg>
      {t >= (p.stickAt ?? at) && k < 1 && (
        <div style={{ position: "absolute", left: sx - 150, top: sy - 80, width: 300, height: 160, borderRadius: 14, background: "#fff",
          transform: `rotate(${-5 + 30 * e}deg) scale(${ss * (k > 0 ? 1 : Math.min(slap, 1.5))})`, boxShadow: "0 16px 34px rgba(0,0,0,0.45)", padding: 18, boxSizing: "border-box" }}>
          <div style={{ ...HEAVY, fontSize: 26, color: "#0B1A20", letterSpacing: 0 }}>MODEL NO.</div>
          <div style={{ marginTop: 10, height: 26, width: 210, borderRadius: 6, background: "rgba(11,26,32,0.85)" }} />
          <div style={{ marginTop: 12, display: "flex", gap: 4, height: 40 }}>{[...Array(26)].map((_, i) => <div key={i} style={{ width: i % 3 ? 4 : 8, height: 40, background: "#0B1A20", opacity: i % 5 ? 1 : 0.4 }} />)}</div>
        </div>
      )}
      {p.ringAt !== undefined && t < send && <PenCircle t={t} at={p.ringAt} cx={S0.x - 20} cy={S0.y - 10} rx={140} ry={44} color={EMBER} w={10} />}
      {p.parentsAt !== undefined && t >= p.parentsAt && Pill("PARENTS' TV", TV.x, 320, 52, popT(t, p.parentsAt), RUST, INK, -3)}
      {t >= send + 0.3 && Badge(t, send + 0.32, CL.x + 90, CL.y - 90, 72)}
    </Wrap>
  );
}) as React.FC<CustomProps>;
