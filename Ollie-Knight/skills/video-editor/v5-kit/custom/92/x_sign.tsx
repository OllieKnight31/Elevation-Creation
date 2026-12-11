// Reel 92 explainer (idea: Raptor drafts the fix, you sign it off). A plain paper sheet headed FIX with grey lines (no
// readable text) and a DRAFT mark; a signature line marked YOU; the pen signs on "sign", APPROVED stamps on "off".
// props: at, out, fixAt, youAt, signAt, offAt
import { CustomProps } from "../../src/Section";
import { React, Wrap, Svg, Txt, Pill, Burst, Badge, Tri, Brick, Crack, lin, popT, EMBER, INK, RUST, TEAL_D, DIM, HEAVY } from "./xkit";
export default (({ t, props: p }) => {
  const at: number = p.at; const s = popT(t, at, 240, 15);
  const k = p.signAt !== undefined ? lin(t, p.signAt, p.signAt + 0.3, 0, 1) : 0;
  const you = p.youAt !== undefined && t >= p.youAt;
  return (
    <Wrap t={t} at={at} out={p.out} zoom={p.zoom} oy={p.oy} kicks={[p.youAt, p.offAt].filter((x) => x !== undefined)}>
      <div style={{ position: "absolute", left: 270, top: 290, width: 540, height: 500, background: "#F2EEE6", borderRadius: 6, boxShadow: "0 18px 40px rgba(0,0,0,0.45)", transform: `rotate(-3deg) scale(${s})` }}>
        <div style={{ position: "absolute", left: 40, top: 30, ...HEAVY, fontSize: 70, color: TEAL_D }}>FIX</div>
        {[0, 1, 2, 3].map((r) => <div key={r} style={{ position: "absolute", left: 40, top: 140 + r * 52, height: 20, width: [420, 360, 400, 250][r] * lin(t, at + 0.1 + r * 0.06, at + 0.3 + r * 0.06, 0, 1), borderRadius: 10, background: "#cfc8bb" }} />)}
        <div style={{ position: "absolute", left: 40, top: 420, width: 300, height: 6, background: TEAL_D }} />
        <div style={{ position: "absolute", left: 40, top: 436, ...HEAVY, fontSize: 34, color: you ? RUST : "#7d8a8e", transform: `scale(${you ? 1 + 0.25 * Math.max(0, 1 - (t - p.youAt) * 4) : 1})`, transformOrigin: "0 0" }}>YOU</div>
        <svg width={540} height={500} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          <path d="M 50 410 C 80 340 100 430 130 380 C 150 350 160 420 190 390 C 210 370 230 400 260 375 C 280 360 300 395 330 380" fill="none" stroke={RUST} strokeWidth={8} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - k} />
        </svg>
      </div>
      {p.fixAt !== undefined && t >= p.fixAt && Pill("DRAFT", 720, 340, 44, popT(t, p.fixAt), "transparent", RUST, 10, `5px solid ${RUST}`)}
      {p.offAt !== undefined && t >= p.offAt && Pill("APPROVED", 560, 560, 90, popT(t, p.offAt, 320, 12), RUST, INK, -10, `6px solid ${INK}`)}
      {p.offAt !== undefined && Badge(t, p.offAt + 0.08, 830, 700, 84)}
    </Wrap>
  );
}) as React.FC<CustomProps>;
