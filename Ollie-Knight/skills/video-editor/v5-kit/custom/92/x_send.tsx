// Reel 92 explainer (idea: comment the word, get all three sent to you). A comment bubble reading SECURE flies along an
// ember dashed arc on "send"; the three real repo names (crops of the captured GitHub headers) drop in one per spoken
// word and tick. props: at, out, sendAt, repos[{src, at}], tickAt
import { CustomProps } from "../../src/Section";
import { React, Img, asset, Wrap, Svg, Pill, Badge, lin, popT, EMBER, INK, RUST } from "./xkit";

export default (({ t, props: p }) => {
  const at: number = p.at; const send: number = p.sendAt ?? at; const repos: { src: string; at: number }[] = p.repos ?? [];
  const f = lin(t, send - 0.1, send + 0.18, 0, 1); const e = 1 - Math.pow(1 - f, 3);
  const bx = 270 + 0 * e, by = 330 - 20 * e;
  return (
    <Wrap t={t} at={at} out={p.out} zoom={p.zoom} oy={p.oy} kicks={repos.map((r) => r.at)}>
      {Pill("SECURE", bx, by, 64, popT(t, at, 300, 12) * (1 - 0.15 * e), RUST, INK, -4, `6px solid ${INK}`)}
      <Svg>
        <path d="M 420 330 Q 760 260 860 420" fill="none" stroke={EMBER} strokeWidth={10} strokeLinecap="round" strokeDasharray="22 16" strokeDashoffset={-(t * 90) % 38}
          opacity={t >= send - 0.1 ? 1 : 0} />
        {t >= send - 0.1 && <circle cx={420 + (860 - 420) * e} cy={330 + (420 - 330) * e - Math.sin(e * Math.PI) * 70} r={16} fill={INK} stroke={EMBER} strokeWidth={6} />}
      </Svg>
      {repos.map((r, i) => { if (t < r.at) return null; const s = popT(t, r.at, 300, 13); const y = 470 + i * 118 - (1 - s) * 60;
        return <React.Fragment key={i}>
          <div style={{ position: "absolute", left: 240, top: y - 50, width: 560, height: 100, borderRadius: 14, overflow: "hidden", background: "#fff", boxShadow: "0 14px 30px rgba(0,0,0,0.4)", transform: `scale(${s}) rotate(${i % 2 ? 1.5 : -1.5}deg)` }}>
            <Img src={asset(r.src)} style={{ position: "absolute", left: 0, top: -5, width: 560, height: 90 }} />
          </div>
          {p.tickAt !== undefined && Badge(t, p.tickAt + i * 0.05, 840, y, 64)}
        </React.Fragment>; })}
    </Wrap>
  );
}) as React.FC<CustomProps>;
