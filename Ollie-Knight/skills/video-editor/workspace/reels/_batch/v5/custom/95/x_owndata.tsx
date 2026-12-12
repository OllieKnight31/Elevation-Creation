// Reel 95 explainer (idea: other people's pages become your own data). Three labelled chips (what he names) slide into
// one YOUR DATA box, each turns into a filled row, and a YOUR OWN stamp lands on "own". Optional tick on "handy".
// props: at, chips[{text, at}], fill (rows settle), ownAt, ownText, handyAt, out, v ("a" chips on the left drop in,
// "b" chips fall from the top into an outlined box)
import React from "react";
import { interpolate } from "remotion";
import { CustomProps } from "../../src/Section";
import { lin, popT, HEAVY, INK, EMBER, RUST, TEAL_D, DIM, TickCircle } from "../../kit";

export default (({ t, props: p }) => {
  const v: string = p.v ?? "a";
  const at: number = p.at ?? 0;
  const chips: { text: string; at: number }[] = p.chips ?? [];
  const fill: number = p.fill ?? at + 0.3;
  const out: number = p.out ?? 1e9;
  const fade = 1 - lin(t, out - 0.12, out, 0, 1);
  const B = v === "b" ? { x: 190, y: 470, w: 700, h: 300 } : { x: 120, y: 290, w: 840, h: 440 };
  const be = popT(t, p.boxAt ?? (v === "b" ? at : fill - 0.06), 260, 16);
  const own = p.ownAt !== undefined && t >= p.ownAt;
  return (
    <div style={{ position: "absolute", inset: 0, opacity: fade }}>
      <div style={{ position: "absolute", left: B.x, top: B.y, width: B.w, height: B.h, borderRadius: 24, background: v === "b" ? TEAL_D : "#fff",
        border: v === "b" ? `6px solid ${own ? EMBER : INK}` : undefined, boxShadow: v === "b" ? undefined : "0 18px 40px rgba(0,0,0,0.4)",
        transform: `scale(${be})`, opacity: Math.min(1, be * 2) }}>
        <div style={{ position: "absolute", left: 30, top: 22, ...HEAVY, fontSize: 46, color: v === "b" ? INK : "#14191b" }}>YOUR DATA</div>
      </div>
      {chips.map((c, i) => {
        if (t < c.at) return null;
        const e = popT(t, c.at, 300, 16);
        const m = lin(t, fill + i * 0.07, fill + i * 0.07 + 0.3, 0, 1); const em = 1 - Math.pow(1 - m, 3);
        // start: chip outside the box; end: a row inside the box
        const sx = v === "b" ? 90 + i * 300 : 170 + [-40, 80, 0][i], sy = v === "b" ? 290 : 330 + i * 140;
        const ex = B.x + 30, ey = B.y + (v === "b" ? 94 : 110) + i * (v === "b" ? 64 : 100);
        const x = sx + (ex - sx) * em, y = sy + (ey - sy) * em;
        const w = interpolate(em, [0, 1], [v === "b" ? 280 : 560, B.w - 60]);
        const size = interpolate(em, [0, 1], [v === "b" ? 30 : 46, v === "b" ? 30 : 40]);
        const onWhite = v !== "b" && em > 0.5;
        return (
          <div key={i} style={{ position: "absolute", left: x, top: y, width: w, height: v === "b" ? 54 : 80, borderRadius: 14, transform: `rotate(${v === "b" ? 0 : [-4, 3, -2][i] * (1 - em)}deg) scale(${e})`, transformOrigin: "left center",
            background: em >= 1 ? (onWhite ? "#f1f2f1" : "rgba(245,247,246,0.08)") : RUST, border: em >= 1 ? `4px solid ${EMBER}` : `4px solid ${INK}`,
            boxSizing: "border-box", display: "flex", alignItems: "center", padding: "0 18px", ...HEAVY, fontSize: size, color: onWhite ? "#14191b" : INK, whiteSpace: "nowrap", overflow: "hidden" }}>
            {c.text}
            {em >= 1 && <div style={{ marginLeft: "auto", display: "flex", gap: 8 }}>{[0, 1, 2].map((k) => (
              <div key={k} style={{ width: 34 * lin(t, fill + 0.35 + k * 0.06, fill + 0.5 + k * 0.06, 0, 1), height: 14, borderRadius: 7, background: v === "b" ? DIM : "#cfd3d2" }} />))}</div>}
          </div>
        );
      })}
      {own && (
        <div style={{ position: "absolute", left: B.x + B.w / 2, top: B.y + B.h - (v === "b" ? 4 : 10), transform: `translate(-50%,-50%) rotate(-7deg) scale(${interpolate(popT(t, p.ownAt, 420, 16), [0, 1], [2.2, 1])})`,
          ...HEAVY, fontSize: 70, color: INK, background: RUST, padding: "6px 26px", borderRadius: 14, border: `6px solid ${INK}`, whiteSpace: "nowrap", boxShadow: "0 18px 40px rgba(0,0,0,0.4)" }}>{p.ownText ?? "YOUR OWN"}</div>
      )}
      {p.handyAt !== undefined && <TickCircle t={t} at={p.handyAt} x={B.x + B.w - 6} y={B.y + 6} d={90} />}
    </div>
  );
}) as React.FC<CustomProps>;
