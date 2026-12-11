// Reel 94 explainer (idea: describe the look in your own words). A speech bubble on the left says a look in one word;
// on each new word a dashed arrow carries it across and the matching REAL theme from the repo's themes folder
// (public/reels/94/assets/themes, the folder names are the words) drops in on the right. props: at, out, looks [{word, src, at}]
import { CustomProps } from "../../src/Section";
import { React, Wrap, Svg, Photo, Burst, lin, popT, EMBER, INK, RUST, HEAVY } from "./xkit";

export default (({ t, props: p }) => {
  const at: number = p.at;
  const looks: { word: string; src: string; at: number }[] = p.looks ?? [];
  let cur = -1; looks.forEach((l, i) => { if (t >= l.at) cur = i; });
  const B = { x: 250, y: 500 }, T = { x: 740, y: 540 };
  const bs = popT(t, at);
  const ws = cur >= 0 ? popT(t, looks[cur].at, 420, 12) : 0;
  return (
    <Wrap t={t} at={at} out={p.out} push={0.02}>
      <Svg>
        <path d={`M ${B.x - 170} ${B.y - 95} h 340 a 30 30 0 0 1 30 30 v 130 a 30 30 0 0 1 -30 30 h -200 l -70 60 v -60 h -70 a 30 30 0 0 1 -30 -30 v -130 a 30 30 0 0 1 30 -30 z`}
          fill={INK} transform={`translate(${B.x} ${B.y + 30}) scale(${bs}) translate(${-B.x} ${-B.y - 30})`} />
        <path d={`M ${B.x + 200} ${B.y} Q ${(B.x + T.x) / 2 - 40} ${B.y - 120} ${T.x - 250} ${T.y - 40}`} fill="none" stroke={EMBER} strokeWidth={9} strokeLinecap="round"
          strokeDasharray="18 14" strokeDashoffset={-(t * 90) % 32} opacity={popT(t, at + 0.1)} />
        {looks.map((l, i) => Burst(t, l.at, T.x, T.y, 150, "w" + i))}
      </Svg>
      {cur >= 0 && <div style={{ position: "absolute", left: B.x - 200, width: 400, top: B.y - 40, textAlign: "center", ...HEAVY, fontSize: 70, lineHeight: 1.1, color: RUST,
        transform: `scale(${ws})` }}>{looks[cur].word}</div>}
      {cur < 0 && <div style={{ position: "absolute", left: B.x - 200, width: 400, top: B.y - 30, textAlign: "center", ...HEAVY, fontSize: 52, color: "rgba(11,26,32,0.5)", opacity: bs }}>MAKE IT...</div>}
      {looks.map((l, i) => {
        if (i > cur || i < cur - 1) return null;
        const k = popT(t, l.at, 300, 15);
        const old = i < cur;
        return <React.Fragment key={i}>{Photo(l.src, 960, 540, T.x + (old ? -30 : 0), T.y + (old ? -24 : 0), 480, 270, [480, 270, 0.5], old ? 0.9 : 0.6 + 0.4 * k, 16,
          { border: `6px solid ${old ? "transparent" : EMBER}`, opacity: old ? 0.5 : 1, transform: `rotate(${old ? -4 : 2 * (1 - k)}deg) scale(${old ? 0.9 : 0.6 + 0.4 * k})` })}</React.Fragment>;
      })}
    </Wrap>
  );
}) as React.FC<CustomProps>;
