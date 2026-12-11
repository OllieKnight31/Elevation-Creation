// Reel 95 explainer (retimed 2026-12-09 to the 55.598 s cut: hands 9.60, research 10.22, engine 10.60, sources 11.16)
// Reel 95 explainer (idea, not a product screen): Claude sends one question out to three sources, each source sends a
// result back along its line, and they land as numbered source chips under one answer. Flat, kit tokens only, no fills
// tied to a look. Props: at (start), fan (sources appear), back (pulses return), ans (answer lands), ring (pen ring on chips).
import React from "react";
import { Img } from "remotion";
import { CustomProps } from "../../src/Section";
import { asset, lin, popT, draw, circlePath, HEAVY, BODY, INK, EMBER, RUST, PEN } from "../../kit";
import { evolvePath } from "@remotion/paths";

const C = { x: 190, y: 470 };                         // Claude node
const SRC = [{ x: 800, y: 330 }, { x: 800, y: 500 }, { x: 800, y: 670 }];
const bez = (a: { x: number; y: number }, b: { x: number; y: number }) => `M ${a.x} ${a.y} C ${a.x + 260} ${a.y}, ${b.x - 260} ${b.y}, ${b.x} ${b.y}`;
const ptOn = (a: any, b: any, p: number) => {          // point on the same cubic
  const c1 = { x: a.x + 260, y: a.y }, c2 = { x: b.x - 260, y: b.y }, q = 1 - p;
  return { x: q * q * q * a.x + 3 * q * q * p * c1.x + 3 * q * p * p * c2.x + p * p * p * b.x, y: q * q * q * a.y + 3 * q * q * p * c1.y + 3 * q * p * p * c2.y + p * p * p * b.y };
};

const Tile: React.FC<{ n: number; x: number; y: number; s: number; v?: string }> = ({ n, x, y, s, v }) => (
  <div style={{ position: "absolute", left: x - 120, top: y - 62, width: 240, height: 124, borderRadius: 18, background: v === "b" ? "#0B1A20" : "#fff", border: v === "b" ? `5px solid ${INK}` : undefined,
    transform: `scale(${s})`, boxShadow: "0 14px 30px rgba(0,0,0,0.35)", padding: "18px 20px", boxSizing: "border-box" }}>
    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
      <div style={{ width: 40, height: 40, borderRadius: 20, background: RUST, color: INK, ...HEAVY, fontSize: 24, display: "flex", alignItems: "center", justifyContent: "center" }}>{n}</div>
      <div style={{ height: 14, width: 120, borderRadius: 7, background: "#d9dcdb" }} />
    </div>
    <div style={{ height: 11, width: 190, borderRadius: 6, background: "#e8eaea", marginTop: 16 }} />
    <div style={{ height: 11, width: 150, borderRadius: 6, background: "#e8eaea", marginTop: 10 }} />
  </div>
);

export default (({ t, props }) => {
  const { fan = [10.22, 10.38, 10.54], back = 10.6, ans = 11.16, ring = 11.48, out = 11.92, v = "a" } = props ?? {};
  const fade = 1 - lin(t, out - 0.15, out, 0, 1);
  const toAns = lin(t, ans - 0.2, ans + 0.15, 0, 1);    // tiles shrink away as the answer lands
  const cP = popT(t, props?.at ?? 9.6);
  const qP = popT(t, (props?.at ?? 9.6) + 0.14);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: fade }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        {SRC.map((s, i) => {
          const p = draw(t, fan[i] - 0.12, 0.2);
          if (p <= 0) return null;
          const ev = evolvePath(p, bez(C, s));
          return <path key={i} d={bez(C, s)} fill="none" stroke={INK} strokeOpacity={0.55 * (1 - toAns)} strokeWidth={5}
            strokeDasharray={ev.strokeDasharray} strokeDashoffset={ev.strokeDashoffset} strokeLinecap="round" />;
        })}
        {SRC.map((s, i) => {                                  // result pulses travel back to Claude
          const p = lin(t, back + i * 0.1, back + i * 0.1 + 0.45, 0, 1);
          if (p <= 0 || p >= 1) return null;
          const q = ptOn(C, s, 1 - p);
          return <circle key={"d" + i} cx={q.x} cy={q.y} r={14} fill={EMBER} />;
        })}
      </svg>
      {/* Claude node + question */}
      <div style={{ position: "absolute", left: C.x - 95, top: C.y - 95, width: 190, height: 190, borderRadius: 40, background: "#fff",
        transform: `translate(${toAns * 250}px, ${-toAns * 150}px) scale(${cP * (1 - 0.35 * toAns)})`, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 14px 30px rgba(0,0,0,0.35)" }}>
        <Img src={asset("shared/logos/claude.icon.svg")} style={{ width: 120, height: 120 }} />
      </div>
      <div style={{ position: "absolute", left: C.x - 70, top: C.y + 115, transform: `scale(${qP * (1 - toAns)})`, ...HEAVY, fontSize: 40, color: INK,
        background: RUST, padding: "6px 18px", borderRadius: 12 }}>ASKS</div>
      {SRC.map((s, i) => {
        const p = popT(t, fan[i]);
        if (p <= 0.01 || toAns >= 1) return null;
        return <Tile key={i} v={v} n={i + 1} x={s.x - toAns * 260} y={s.y + toAns * 120} s={p * (1 - 0.7 * toAns)} />;
      })}
      {/* answer with numbered sources */}
      {t >= ans - 0.05 && (() => {
        const a = popT(t, ans);
        const bars = [lin(t, ans + 0.05, ans + 0.35, 0, 1), lin(t, ans + 0.15, ans + 0.45, 0, 1), lin(t, ans + 0.25, ans + 0.5, 0, 1)];
        return (
          <div style={{ position: "absolute", left: 150, top: 430, width: 780, height: 330, borderRadius: 26, background: "#fff", transform: `scale(${a})`,
            boxShadow: "0 18px 40px rgba(0,0,0,0.4)", padding: "30px 36px", boxSizing: "border-box" }}>
            <div style={{ ...HEAVY, fontSize: 46, color: "#14191b" }}>THE ANSWER</div>
            {[620, 560, 420].map((w, i) => <div key={i} style={{ height: 18, width: w * bars[i], borderRadius: 9, background: "#d9dcdb", marginTop: 18 }} />)}
            <div style={{ display: "flex", gap: 16, marginTop: 30 }}>
              {[1, 2, 3].map((n, i) => {
                const c = popT(t, ans + 0.1 + i * 0.08);
                return <div key={n} style={{ transform: `scale(${c})`, ...BODY, fontWeight: 800, fontSize: 30, color: INK, background: RUST, borderRadius: 24, padding: "6px 22px" }}>source {n}</div>;
              })}
            </div>
            <svg width={780} height={330} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
              {draw(t, ring, 0.3) > 0 && (() => { const d = circlePath(250, 268, 250, 52, 3); const ev = evolvePath(draw(t, ring, 0.3), d);
                return <path d={d} fill="none" stroke={PEN} strokeWidth={8} strokeLinecap="round" strokeDasharray={ev.strokeDasharray} strokeDashoffset={ev.strokeDashoffset} />; })()}
            </svg>
          </div>
        );
      })()}
    </div>
  );
}) as React.FC<CustomProps>;
