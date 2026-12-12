// Reel 94 explainer (2026-12-10, idea: Claude goes out on the wifi and finds the TV). One big plain WI-FI DEVICES list
// (no product UI, no logos besides the real Claude mark): wifi rings pulse from the header, devices drop into the list one
// per ring, the last row is his parents' TV (real crop of stock-home.jpg) and it lights ember and ticks on "found".
// Optional Clawd (custom/_shared/clawd.tsx) hides BEHIND the TV row and peeks out of the list when it is found.
// props: at, out, rows [[t, label]...], tvAt, foundAt, frontAt (Clawd drawn in front of the TV row from then, default foundAt + 0.2), wifiAt (ON HIS WIFI pill), track (Clawd, frame px), u, top (y of card)
import React from "react";
import { CustomProps } from "../../src/Section";
import { Wrap, Txt, Pill, Photo, Badge, lin, popT, EMBER, INK, RUST, TEAL_D, DIM, HEAVY } from "./xkit";
import { ClawdSprite, placeClawd, P } from "../_shared/clawd";

export default (({ t, props: p }) => {
  const at: number = p.at, found: number = p.foundAt;
  const X = 70, W = 940, Y = p.top ?? 262, H = 556;
  const rows: [number, string][] = p.rows ?? [];
  const RH = 104, R0 = Y + 112;
  const scanning = t < found;
  const rings = [0, 1, 2, 3, 4, 5].map((i) => at + 0.05 + i * 0.3);
  const C = p.track ? placeClawd(p.track, t, (q: P) => [q[0], q[1]]) : null;
  const front = t >= (p.frontAt ?? (p.foundAt ?? 1e9) + 0.2);   // after the find he steps out IN FRONT of the TV row
  const row = (i: number, label: string, ta: number, tv = false) => {
    if (t < ta) return null;
    const s = popT(t, ta, 300, 15), y = R0 + i * RH;
    const lit = tv && t >= found;
    return (
      <div key={i} style={{ position: "absolute", left: X + 24, top: y, width: W - 48, height: RH - 14, borderRadius: 18,
        background: lit ? RUST : "#17313A", border: `5px solid ${lit ? EMBER : "rgba(245,247,246,0.10)"}`, boxSizing: "border-box",
        transform: `translateX(${(1 - s) * 80}px)`, opacity: Math.min(1, s * 1.6) }}>
        {tv ? Photo("reels/94/assets/stock-home.jpg", 1448, 1086, 92, (RH - 14) / 2 - 5, 150, 74, [723, 540, 0.125], 1, 10,
          { filter: `grayscale(${lit ? 0 : 0.8})` })
          : <div style={{ position: "absolute", left: 30, top: (RH - 14) / 2 - 27, width: 54, height: 54, borderRadius: 14, background: "rgba(245,247,246,0.16)" }} />}
        <div style={{ position: "absolute", left: tv ? 190 : 110, top: 0, height: RH - 14, display: "flex", alignItems: "center", ...HEAVY,
          fontSize: 50, color: INK, letterSpacing: 0.5 }}>{label}</div>
        <div style={{ position: "absolute", right: 30, top: 0, height: RH - 14, display: "flex", alignItems: "center", ...HEAVY, fontSize: 30,
          color: lit ? INK : "rgba(245,247,246,0.5)" }}>{lit ? "FOUND" : "ON WIFI"}</div>
      </div>
    );
  };
  const n = rows.length;
  const tvRow = n ? rows[n - 1] : null;
  return (
    <Wrap t={t} at={at} out={p.out} push={0.02}>
      <div style={{ position: "absolute", left: X, top: Y, width: W, height: H, borderRadius: 26, background: TEAL_D, border: "5px solid rgba(245,247,246,0.14)",
        boxShadow: "0 24px 50px rgba(0,0,0,0.45)", transform: `scale(${0.9 + 0.1 * popT(t, at, 280, 16)})`, overflow: "hidden" }} />
      {/* header: wifi mark with pulsing arcs, title, scan state */}
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        {[0, 1, 2].map((k) => <path key={k} d={`M ${X + 70 - 18 - k * 16} ${Y + 66 - k * 13} A ${22 + k * 18} ${22 + k * 18} 0 0 1 ${X + 70 + 18 + k * 16} ${Y + 66 - k * 13}`}
          fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" opacity={0.9} />)}
        <circle cx={X + 70} cy={Y + 74} r={7} fill={INK} />
        {scanning && rings.map((r0, i) => { const k = t - r0; if (k < 0) return null; const r = k * 900; const o = Math.max(0, 1 - r / 700);
          return <circle key={i} cx={X + 70} cy={Y + 66} r={r} fill="none" stroke={EMBER} strokeWidth={6} strokeOpacity={o * 0.6} />; })}
      </svg>
      {Txt("CONNECTED DEVICES", X + 300, Y + 62, 40, 1, INK, 1, { textAlign: "left", left: X + 120, width: 700 })}
      <div style={{ position: "absolute", left: X + W - 250, top: Y + 36, width: 220, textAlign: "right", ...HEAVY, fontSize: 32, color: scanning ? "rgba(245,247,246,0.6)" : EMBER }}>
        {scanning ? "SCANNING" + ".".repeat(1 + (Math.floor(t * 4) % 3)) : "TV FOUND"}</div>
      {rows.slice(0, -1).map((r, i) => row(i, r[1], r[0]))}
      {C && C.visible && !front && <div style={{ position: "absolute", inset: 0 }}><ClawdSprite x={C.x} y={C.y} gy={C.gy} air={C.air} u={p.u ?? 5} pose={C.pose} /></div>}
      {tvRow && row(n - 1, tvRow[1], tvRow[0], true)}
      {C && C.visible && front && <div style={{ position: "absolute", inset: 0 }}><ClawdSprite x={C.x} y={C.y} gy={C.gy} air={C.air} u={p.u ?? 5} pose={C.pose} /></div>}
      {tvRow && Badge(t, found + 0.06, X + W - 40, R0 + (n - 1) * RH + 4, 70)}
      {p.wifiAt !== undefined && t >= p.wifiAt && Pill("ON HIS WIFI", 540, Y + H - 22, 54, popT(t, p.wifiAt), RUST, INK, -3)}
    </Wrap>
  );
}) as React.FC<CustomProps>;
