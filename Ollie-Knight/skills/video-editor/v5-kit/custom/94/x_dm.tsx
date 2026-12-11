// Reel 94 explainer (idea: comment the word, get the guide by DM). A plain comment bubble pops and CLEAN stamps into it;
// a dashed arrow carries it to a plain envelope (no app, no inbox window) whose flap opens on "DM"; two cards rise out
// of it, FULL GUIDE and EXACT PROMPT, each ticking on its word. props: at, out, commentAt, cleanAt, dmAt, guideAt, promptAt, scale
import { CustomProps } from "../../src/Section";
import { React, Wrap, Svg, Pill, Badge, Burst, Txt, lin, popT, EMBER, INK, RUST, DIM, HEAVY } from "./xkit";

export default (({ t, props: p }) => {
  const at: number = p.at, dm: number = p.dmAt;
  const B = { x: p.scale ? 360 : 250, y: p.scale ? 430 : 470 }, E = { x: p.scale ? 690 : 740, y: p.scale ? 660 : 690 };   // scale (2026-12-10): blow the whole idea up about (540, 600)
  const bs = popT(t, p.commentAt ?? at);
  const fly = lin(t, dm - 0.3, dm, 0, 1);
  const flap = lin(t, dm, dm + 0.2, 0, 1);
  const card = (text: string, a: number | undefined, i: number) => {
    if (a === undefined || t < a - 0.05) return null;
    const k = popT(t, a - 0.05, 260, 15);
    const y = E.y - 60 - k * (200 + i * 120);
    return (
      <React.Fragment key={text}>
        <div style={{ position: "absolute", left: E.x - 200, top: y - 45, width: 400, whiteSpace: "nowrap", height: 90, borderRadius: 16, background: "#fff", transform: `rotate(${i ? 3 : -3}deg) scale(${0.6 + 0.4 * k})`,
          boxShadow: "0 14px 30px rgba(0,0,0,0.4)", display: "flex", alignItems: "center", justifyContent: "center", ...HEAVY, fontSize: 44, color: "#0B1A20" }}>{text}</div>
        {Badge(t, a + 0.15, E.x + 200, y - 30, 64)}
      </React.Fragment>
    );
  };
  return (
    <Wrap t={t} at={at} out={p.out}>
      {p.scale && <div style={{ position: "absolute", left: 48, top: 250, width: 984, height: 570, borderRadius: 26, background: "#0B1A20",
        border: "5px solid rgba(245,247,246,0.14)", boxShadow: "0 24px 50px rgba(0,0,0,0.45)", transform: `scale(${0.92 + 0.08 * popT(t, at, 280, 16)})` }} />}
      <div style={{ position: "absolute", inset: 0, transform: `scale(${p.scale ?? 1})`, transformOrigin: "540px 560px" }}>
      <Svg>
        <path d={`M ${B.x - 170} ${B.y - 100} h 340 a 30 30 0 0 1 30 30 v 140 a 30 30 0 0 1 -30 30 h -220 l -60 60 v -60 h -60 a 30 30 0 0 1 -30 -30 v -140 a 30 30 0 0 1 30 -30 z`}
          fill={INK} transform={`translate(${B.x} ${B.y + 30}) scale(${bs}) translate(${-B.x} ${-B.y - 30})`} />
        {t >= dm - 0.35 && <path d={`M ${B.x + 120} ${B.y + 140} Q ${(B.x + E.x) / 2} ${B.y + 260} ${E.x - 150} ${E.y + 10}`} fill="none" stroke={EMBER} strokeWidth={9}
          strokeDasharray="18 14" strokeDashoffset={-(t * 80) % 32} pathLength={undefined} opacity={lin(t, dm - 0.35, dm - 0.2, 0, 1)} />}
        <g opacity={p.scale ? 0.35 + 0.65 * popT(t, dm - 0.3) : popT(t, dm - 0.3)} transform={p.scale ? `translate(${E.x} ${E.y}) scale(${0.85 + 0.15 * popT(t, dm - 0.3)}) translate(${-E.x} ${-E.y})` : undefined}>   {/* scaled: the envelope waits, dimmed, from the start */}
          <rect x={E.x - 150} y={E.y - 95} width={300} height={190} rx={18} fill={RUST} stroke={INK} strokeWidth={6} />
          <path d={`M ${E.x - 146} ${E.y + 90} L ${E.x} ${E.y - 5} L ${E.x + 146} ${E.y + 90}`} fill="none" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
          <path d={`M ${E.x - 150} ${E.y - 95} L ${E.x} ${E.y + 10 - flap * 190 * 0.95} L ${E.x + 150} ${E.y - 95}`} fill={t >= dm ? EMBER : RUST} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        </g>
        {Burst(t, dm, E.x, E.y, 120, "dm")}
      </Svg>
      {t >= (p.cleanAt ?? at) && fly < 1 && Pill("CLEAN", B.x + (E.x - B.x) * fly * fly, B.y + 15 + (E.y - B.y - 15) * fly * fly, 70, popT(t, p.cleanAt ?? at) * (1 - 0.6 * fly), RUST, INK, -4)}
      {t < (p.cleanAt ?? at) && Txt("COMMENT", B.x, B.y + 15, 52, bs, "#0B1A20")}
      {fly > 0 && Txt("CLEAN", B.x, B.y + 15, 64, popT(t, dm - 0.3), RUST)}
      {card("EXACT PROMPT", p.promptAt, 1)}
      {card("FULL GUIDE", p.guideAt, 0)}
      {t >= dm && Txt("DM", E.x - 220, E.y + 40, 52, popT(t, dm), INK)}
      </div>
    </Wrap>
  );
}) as React.FC<CustomProps>;
