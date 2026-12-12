// Reel 94 explainer (idea: he typed one single thing). A big 1 counts in beside a ONE THING pill; the pill rides a
// dashed path into the real Claude logo tile, which takes it in with a ring and a tick. No window, no typing.
// props: at, out, thingAt, claudeAt, inAt
import { CustomProps } from "../../src/Section";
import { React, Wrap, Svg, Pill, LogoTile, Burst, Badge, lin, popT, EMBER, INK, RUST, HEAVY } from "./xkit";

export default (({ t, props: p }) => {
  const at: number = p.at, inAt: number = p.inAt;
  const A = { x: 300, y: 560 }, B = { x: 800, y: 540 };
  const path = `M ${A.x} ${A.y} C ${A.x + 180} ${A.y - 230} ${B.x - 200} ${B.y - 230} ${B.x} ${B.y}`;
  const k = lin(t, inAt - 0.28, inAt, 0, 1); const e = k * k;
  const bez = (u: number) => { const q = 1 - u; const P = [A, { x: A.x + 180, y: A.y - 230 }, { x: B.x - 200, y: B.y - 230 }, B];
    return { x: q*q*q*P[0].x + 3*q*q*u*P[1].x + 3*q*u*u*P[2].x + u*u*u*P[3].x, y: q*q*q*P[0].y + 3*q*q*u*P[1].y + 3*q*u*u*P[2].y + u*u*u*P[3].y }; };
  const c = bez(e);
  const inn = t >= inAt;
  return (
    <Wrap t={t} at={at} out={p.out}>
      <div style={{ position: "absolute", left: A.x - 190, top: 250, width: 380, textAlign: "center", ...HEAVY, fontSize: 210, lineHeight: 1, color: EMBER,
        transform: `scale(${popT(t, p.thingAt ?? at) * (1 + 0.04 * Math.sin(t * 5))})` }}>1</div>
      <Svg>
        {t >= (p.claudeAt ?? at) && <path d={path} fill="none" stroke={EMBER} strokeWidth={9} strokeLinecap="round" strokeDasharray="20 16" strokeDashoffset={-(t * 90) % 36}
          opacity={lin(t, p.claudeAt, p.claudeAt + 0.15, 0, 1)} />}
        {Burst(t, inAt, B.x, B.y, 100, "in")}
      </Svg>
      {LogoTile("shared/logos/claude.icon.svg", B.x, B.y, 200, popT(t, p.claudeAt ?? at) * (inn ? 1 + 0.14 * Math.max(0, 1 - (t - inAt) * 4) : 1), 3)}
      {!inn && t >= (p.thingAt ?? at) && Pill("ONE THING", c.x, c.y, 58, popT(t, p.thingAt ?? at) * (1 - 0.5 * e), RUST, INK, -4 + 8 * e)}
      {inn && Badge(t, inAt + 0.08, B.x + 100, B.y - 100, 80)}
    </Wrap>
  );
}) as React.FC<CustomProps>;
