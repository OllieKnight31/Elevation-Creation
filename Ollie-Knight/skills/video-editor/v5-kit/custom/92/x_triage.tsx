// Reel 92 explainer (idea: check whether each bug can actually be exploited). Plain BUG chips drop one per spoken word
// and slide into one of two trays, DEAD END or WAY IN; EXPLOITABLE stamps on the WAY IN tray on "exploit".
// props: at, out, drops[{at, to: "L"|"R"}], exploitAt
import { CustomProps } from "../../src/Section";
import { React, Wrap, Svg, Txt, Pill, Burst, Badge, Tri, Brick, Crack, lin, popT, EMBER, INK, RUST, TEAL_D, DIM, HEAVY } from "./xkit";
const BIN = { L: { x: 290 }, R: { x: 790 } }; const BY = 615;
export default (({ t, props: p }) => {
  const at: number = p.at; const drops: { at: number; to: string }[] = p.drops ?? [];
  const cnt: Record<string, number> = { L: 0, R: 0 };
  const ex = p.exploitAt !== undefined && t >= p.exploitAt;
  return (
    <Wrap t={t} at={at} out={p.out} zoom={p.zoom} oy={p.oy} kicks={p.exploitAt !== undefined ? [p.exploitAt] : []}>
      {Pill("EACH BUG", 540, 292, 50, popT(t, at), TEAL_D, INK, -2, `5px solid ${INK}`)}
      {(["L", "R"] as const).map((b) => { const x = BIN[b].x; const s = popT(t, at + (b === "R" ? 0.06 : 0), 240, 15) * (b === "R" && ex ? 1 + 0.1 * Math.max(0, 1 - (t - p.exploitAt) * 4) : 1);
        return <div key={b} style={{ position: "absolute", left: x - 190, top: BY, width: 380, height: 150, borderRadius: "0 0 28px 28px", borderLeft: `8px solid ${INK}`, borderRight: `8px solid ${INK}`, borderBottom: `8px solid ${INK}`,
          background: b === "R" ? "rgba(181,69,27,0.35)" : "rgba(245,247,246,0.06)", transform: `scale(${s})` }}>
          <div style={{ position: "absolute", left: 0, right: 0, bottom: 14, textAlign: "center", ...HEAVY, fontSize: 40, color: INK }}>{b === "R" ? "WAY IN" : "DEAD END"}</div>
        </div>; })}
      {drops.map((d, i) => { if (t < d.at - 0.25) return null; const n = cnt[d.to]++; const x1 = BIN[d.to as "L" | "R"].x + ((n % 2) ? 62 : -62), y1 = BY + 40 - Math.floor(n / 2) * 52;
        const g = lin(t, d.at - 0.25, d.at, 0, 1); const e = g * g; const x = 540 + (x1 - 540) * e, y = 400 + (y1 - 400) * e - Math.sin(g * Math.PI) * 60;
        return <React.Fragment key={i}>{Pill("BUG", x, y, 36, popT(t, d.at - 0.25), d.to === "R" ? RUST : "#3b5058", INK, (g < 1 ? 1 - g : 0) * 30 * (d.to === "R" ? 1 : -1))}</React.Fragment>; })}
      {ex && Pill("EXPLOITABLE", 790, 560, 50, popT(t, p.exploitAt, 320, 12), RUST, INK, -6, `6px solid ${INK}`)}
    </Wrap>
  );
}) as React.FC<CustomProps>;
