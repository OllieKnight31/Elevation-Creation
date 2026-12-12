// Reel 92 final1210 CTA ("Comment secure, and I'll send you all three") as a flat explainer in kit tokens (not Instagram's
// own UI): a comment card with SECURE typed in, a DM window from @oliverknzght, a message on "send", and the three skills
// land in the DM one per word ("all", "three") as cards with their real marks (Cloudflare logo; the other two by name).
// props: at, commentAt, dmAt, msgAt, cards [{t, name, sub, logo?}], tickAt, layout ("side" | "stack"), preload (the three tiles wait
//   dimmed in the DM with a sending bar from dmAt, then go solid on their word)
import React from "react";
import { Img, interpolate } from "remotion";
import { CustomProps } from "../../src/Section";
import { Card, asset, lin, popT, EMBER, INK, TEAL_D, TEAL, RUST, HEAVY, BODY } from "../../kit";

const XDm92: React.FC<CustomProps> = ({ t, props: p }) => {
  const at: number = p.at;
  const out: number = p.out ?? 1e9;
  const fade = 1 - lin(t, out - 0.12, out, 0, 1);
  const cA = p.commentAt ?? at;
  const cE = popT(t, cA, 300, 15);
  const dE = popT(t, p.dmAt ?? at, 280, 16);
  const mE = popT(t, p.msgAt ?? at, 300, 15);
  const W = "SECURE";
  const typed = W.slice(0, Math.max(0, Math.min(W.length, Math.floor((t - cA - 0.05) / 0.045) + 1)));
  const stack = p.layout === "stack";
  const cards: any[] = p.cards ?? [];
  // comment card: left column (side) or a strip across the top (stack)
  const CX = stack ? 60 : 50, CY = stack ? 262 : 300, CW = stack ? 960 : 430, CH = stack ? 150 : 200;
  // DM window: right column (side) or under the comment (stack)
  const DX = stack ? 60 : 500, DY = stack ? 430 : 262, DW = stack ? 960 : 530, DH = stack ? 392 : 560;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, opacity: fade }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: `scale(${interpolate(cE, [0, 1], [0.7, 1])})`, transformOrigin: `${CX + CW / 2}px ${CY + CH / 2}px`, opacity: Math.min(1, cE * 2) }}>
        <Card x={CX} y={CY} w={CW} h={CH} radius={26} bg="#fff">
          <div style={{ position: "absolute", left: 24, top: CH / 2 - 36, width: 72, height: 72, borderRadius: 36, background: TEAL, color: INK, ...HEAVY, fontSize: 34, display: "flex", alignItems: "center", justifyContent: "center" }}>Y</div>
          <div style={{ position: "absolute", left: 118, top: stack ? 18 : 34, ...BODY, fontSize: 26, color: "#4A5B61" }}>you <span style={{ color: "#9AA3A6" }}>· comment</span></div>
          <div style={{ position: "absolute", left: 114, top: stack ? 52 : 72, ...HEAVY, fontSize: stack ? 76 : 56, color: TEAL_D, letterSpacing: 1 }}>{typed}<span style={{ opacity: t < cA + 0.45 ? (Math.floor(t * 4) % 2 ? 1 : 0) : 0, color: RUST }}>|</span></div>
          <svg width="44" height="44" viewBox="0 0 24 24" style={{ position: "absolute", right: 18, top: stack ? CH / 2 - 22 : 26 }}><path d="M12 21 L4 13 A4.6 4.6 0 0 1 12 6.5 A4.6 4.6 0 0 1 20 13 Z" fill={t >= (p.likeAt ?? 99) ? RUST : "none"} stroke={t >= (p.likeAt ?? 99) ? RUST : "#9AA3A6"} strokeWidth="2" /></svg>
        </Card>
      </div>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: `translate${stack ? "Y" : "X"}(${(1 - dE) * 240}px)`, opacity: Math.min(1, dE * 2) }}>
        <Card x={DX} y={DY} w={DW} h={DH} radius={26} bg="#16262C">
          <div style={{ position: "absolute", left: 0, top: 0, width: DW, height: 80, borderBottom: "2px solid rgba(245,247,246,0.1)", display: "flex", alignItems: "center", gap: 14, padding: "0 22px", boxSizing: "border-box" }}>
            <div style={{ width: 50, height: 50, borderRadius: 25, background: RUST, color: INK, ...HEAVY, fontSize: 26, display: "flex", alignItems: "center", justifyContent: "center" }}>O</div>
            <div><div style={{ ...HEAVY, color: INK, fontSize: 26 }}>oliverknzght</div><div style={{ ...BODY, color: "rgba(245,247,246,0.55)", fontSize: 19 }}>Direct message</div></div>
          </div>
          {t >= (p.msgAt ?? at) && (
            <div style={{ position: "absolute", right: 22, top: 100, padding: "12px 20px", borderRadius: 22, background: RUST, color: INK, ...BODY, fontSize: 30, lineHeight: 1.2,
              transform: `scale(${interpolate(mE, [0, 1], [0.5, 1])})`, transformOrigin: "100% 0%", opacity: Math.min(1, mE * 2) }}>Here are all three skills</div>
          )}
          {cards.map((c, i) => {
            const pre = p.preload && t < c.t && t >= (p.dmAt ?? at);
            if (t < c.t && !pre) return null;
            const e = pre ? 1 : popT(t, c.t, 320, 14);
            const cw = stack ? (DW - 60) / 3 : DW - 44, ch = stack ? 190 : 104;
            const x = stack ? 22 + i * (cw + 8) : 22, y = stack ? 178 : 180 + i * 120;
            const tk = p.tickAt !== undefined && t >= p.tickAt + i * 0.04;
            return (
              <div key={i} style={{ position: "absolute", left: x, top: y, width: cw, height: ch, borderRadius: 18, background: INK, transform: `translateY(${(1 - e) * 50}px) scale(${interpolate(e, [0, 1], [0.6, 1]) * (pre ? 0.94 : 1)})`, opacity: pre ? 0.38 : Math.min(1, e * 2),
                display: "flex", flexDirection: stack ? "column" : "row", alignItems: "center", justifyContent: stack ? "center" : "flex-start", gap: 14, padding: stack ? 10 : "0 20px", boxSizing: "border-box" }}>
                <div style={{ width: 62, height: 62, borderRadius: 14, background: c.logo ? "#fff" : RUST, border: c.logo ? "2px solid #E1E6E8" : undefined, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, ...HEAVY, color: INK, fontSize: 32 }}>
                  {c.logo ? <Img src={asset(c.logo)} style={{ width: 48, height: 48, objectFit: "contain" }} /> : String(i + 1)}
                </div>
                <div style={{ textAlign: stack ? "center" : "left" }}>
                  <div style={{ ...HEAVY, color: TEAL_D, fontSize: stack ? 30 : 34, lineHeight: 1 }}>{c.name}</div>
                  <div style={{ ...BODY, color: "#5B6B73", fontSize: 22, marginTop: 4 }}>{c.sub}</div>
                </div>
                {pre && <div style={{ position: "absolute", left: 14, right: 14, bottom: 12, height: 10, borderRadius: 5, background: "rgba(0,0,0,0.15)" }}>
                  <div style={{ width: `${100 * lin(t, p.dmAt ?? at, c.t, 0.05, 1)}%`, height: 10, borderRadius: 5, background: RUST }} /></div>}
                {tk && <svg width="44" height="44" viewBox="0 0 44 44" style={{ position: stack ? "absolute" : "relative", right: stack ? 8 : undefined, top: stack ? 8 : undefined, marginLeft: stack ? 0 : "auto", flexShrink: 0 }}>
                  <circle cx="22" cy="22" r="20" fill={RUST} /><path d="M12 23 L19 30 L32 15" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /></svg>}
              </div>
            );
          })}
        </Card>
      </div>
      {cards.map((c, i) => (t >= c.t && t < c.t + 0.3 ? (() => {
        const q = (t - c.t) / 0.3, R = 40 + 90 * (1 - Math.pow(1 - q, 3));
        const cx = stack ? DX + 22 + i * ((DW - 60) / 3 + 8) + (DW - 60) / 6 : DX + DW / 2, cy = stack ? DY + 178 + 95 : DY + 180 + i * 120 + 52;
        return <div key={"r" + i} style={{ position: "absolute", left: cx - R, top: cy - R, width: 2 * R, height: 2 * R, borderRadius: "50%", border: `6px solid ${EMBER}`, opacity: 1 - q, boxSizing: "border-box" }} />;
      })() : null))}
    </div>
  );
};
export default XDm92;
