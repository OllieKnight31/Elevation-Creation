// Reel 95 explainer (idea: Firecrawl pulls everything off a page and drops it into what you build). A plain page tile
// (bars only, no fake site) with the real Firecrawl icon on it; its lines lift off one by one on the spoken words, the
// page empties, then the lines drop into a dashed YOUR BUILD box that fills and ticks on "building".
// props: at, pull[] (lines lift), emptyAt, drop (lines fly into the box), buildAt, out, logo, v ("a" white page, "b" outlined)
import React from "react";
import { Img } from "remotion";
import { CustomProps } from "../../src/Section";
import { asset, lin, popT, HEAVY, INK, EMBER, RUST, TEAL_D, DIM, TickCircle } from "../../kit";

const PG = { x: 80, y: 300, w: 360, h: 470 };
const BX = { x: 620, y: 330, w: 360, h: 420 };
const LINES = [0.8, 0.62, 0.72, 0.5, 0.66];

export default (({ t, props: p }) => {
  const v: string = p.v ?? "a";
  const at: number = p.at ?? 0;
  const pull: number[] = p.pull ?? LINES.map((_, i) => at + 0.1 * i);
  const drop: number = p.drop ?? at + 1.2;
  const out: number = p.out ?? 1e9;
  const fade = 1 - lin(t, out - 0.12, out, 0, 1);
  const pe = popT(t, at, 260, 16);
  const empty = p.emptyAt !== undefined ? lin(t, p.emptyAt, p.emptyAt + 0.2, 0, 1) : 0;
  const be = popT(t, p.boxAt ?? at + 0.1, 260, 16);
  const built = p.buildAt !== undefined && t >= p.buildAt;
  const bp = built ? 1 + 0.06 * (1 - popT(t, p.buildAt, 400, 10)) : 1;
  const paper = v === "b" ? TEAL_D : "#fff";
  return (
    <div style={{ position: "absolute", inset: 0, opacity: fade }}>
      {/* the page */}
      <div style={{ position: "absolute", left: PG.x, top: PG.y, width: PG.w, height: PG.h, borderRadius: 22, background: paper,
        border: v === "b" ? `5px solid ${INK}` : undefined, boxShadow: v === "b" ? undefined : "0 16px 34px rgba(0,0,0,0.4)",
        transform: `scale(${pe * (1 - 0.06 * empty)})`, opacity: 1 - 0.45 * empty }}>
        <div style={{ position: "absolute", left: 26, top: 24, display: "flex", alignItems: "center", gap: 14 }}>
          <Img src={asset(p.logo ?? "reels/95/assets/fc_icon.png")} style={{ width: 64, height: 64, objectFit: "contain", borderRadius: 14 }} />
          <div style={{ height: 18, width: 170, borderRadius: 9, background: v === "b" ? DIM : "#d9dcdb" }} />
        </div>
        {LINES.map((w, i) => <div key={i} style={{ position: "absolute", left: 26, top: 130 + i * 62, height: 20, width: (PG.w - 52) * w, borderRadius: 10,
          background: v === "b" ? "rgba(245,247,246,0.14)" : "#eef0ef" }} />)}
      </div>
      {/* the build box */}
      <div style={{ position: "absolute", left: BX.x, top: BX.y, width: BX.w, height: BX.h, borderRadius: 24, border: `6px ${built ? "solid" : "dashed"} ${built ? EMBER : INK}`,
        opacity: be, transform: `scale(${be * bp})` }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: -72, textAlign: "center", ...HEAVY, fontSize: 48, color: INK, whiteSpace: "nowrap" }}>{p.boxLabel ?? "YOUR BUILD"}</div>
      </div>
      {/* lines in flight: lift off the page, hover beside it, then drop into the box */}
      {LINES.map((w, i) => {
        const a = pull[i] ?? pull[pull.length - 1];
        if (t < a) return null;
        const lift = lin(t, a, a + 0.22, 0, 1); const el = 1 - Math.pow(1 - lift, 3);
        const d = lin(t, drop + i * 0.06, drop + i * 0.06 + 0.32, 0, 1); const ed = 1 - Math.pow(1 - d, 3);
        const x0 = PG.x + 26, y0 = PG.y + 130 + i * 62;
        const x1 = PG.x + PG.w + 30 + (i % 2) * 14, y1 = PG.y + 30 + i * 84;        // hover column beside the page
        const x2 = BX.x + 30, y2 = BX.y + 40 + i * 72;                                 // stacked inside the box
        const x = x0 + (x1 - x0) * el + (x2 - x1) * ed, y = y0 + (y1 - y0) * el + (y2 - y1) * ed - Math.sin(ed * Math.PI) * 60;
        const ww = (PG.w - 52) * w * (1 - 0.35 * el + 0.35 * ed) * (ed > 0 ? (BX.w - 60) / (PG.w - 52) : 1);
        return <div key={i} style={{ position: "absolute", left: x, top: y, width: ww, height: 26 + 18 * ed, borderRadius: 12,
          background: ed >= 1 ? (i % 2 ? RUST : EMBER) : EMBER, boxShadow: "0 8px 18px rgba(0,0,0,0.3)", transform: `rotate(${Math.sin((t + i) * 3) * 2 * (1 - ed)}deg)` }} />;
      })}
      {built && <TickCircle t={t} at={p.buildAt} x={BX.x + BX.w - 10} y={BX.y + 10} d={90} />}
    </div>
  );
}) as React.FC<CustomProps>;
