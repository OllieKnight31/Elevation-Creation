// Reel 94 (2026-12-10): his parents' REAL stock TV home (stock-home.jpg, 1448x1086) filling the panel; the apps and ad
// rows the new home no longer has switch off one by one ON the photo (dim + small OFF switch), and a counter runs to the
// spoken number. With mode "on" they start off and switch back on. Optional Clawd stands on the photo (image px) and
// stomps each tile as it goes off (track positions in IMAGE px, so he rides the camera).
// props: at, out, x, y, w, h, cam [[t, cx, cy, z]] (image px centre, frame px per image px), offs [[t, i]] (i = index into
//        BOX), count {to, at, end, x, y, label}, mode "off" | "on", track, u, radius
import React from "react";
import { Img } from "remotion";
import { CustomProps } from "../../src/Section";
import { asset, lin, popT, HEAVY, INK, EMBER, RUST, TEAL_D } from "../../kit";
import { camAt } from "./cam";
import { ClawdSprite, placeClawd, P } from "../_shared/clawd";

// [x0, y0, x1, y1] in image px: tv app, Play Store, Z5, aha, red tile, 5 chips, Discover note, Sponsored banner
export const BOX: number[][] = [
  [362, 635, 466, 698], [617, 635, 734, 698], [748, 635, 862, 698], [1128, 635, 1241, 698], [1253, 635, 1306, 698],
  [208, 757, 335, 795], [346, 757, 469, 795], [481, 757, 667, 795], [679, 757, 934, 795], [945, 757, 1132, 795],
  [207, 483, 1250, 571], [200, 300, 1252, 480],
];

export default (({ t, props: p }) => {
  const at: number = p.at, mode: string = p.mode ?? "off";
  const X = p.x ?? 48, Y = p.y ?? 250, W = p.w ?? 984, H = p.h ?? 570;
  const [cx, cy, z] = camAt(p.cam ?? [[at, 724, 540, 0.83]], t);
  const offs: [number, number][] = p.offs ?? [];
  const e = popT(t, at, 280, 16);
  const fade = p.out !== undefined ? 1 - lin(t, p.out - 0.12, p.out, 0, 1) : 1;
  const C = p.track ? placeClawd(p.track, t, (q: P) => [q[0], q[1]]) : null;
  const cnt = p.count;
  let shown = 0;
  if (cnt) { const k = lin(t, cnt.at, cnt.end ?? cnt.at + 0.4, 0, 1); shown = Math.round(k * cnt.to); }
  return (
    <div style={{ position: "absolute", left: X, top: Y, width: W, height: H, borderRadius: p.radius ?? 22, overflow: "hidden", background: "#000",
      boxShadow: "0 24px 50px rgba(0,0,0,0.45)", opacity: fade * Math.min(1, e * 2), transform: `scale(${0.94 + 0.06 * e})` }}>
      <div style={{ position: "absolute", left: W / 2 - cx * z, top: H / 2 - cy * z, width: 1448, height: 1086, transform: `scale(${z})`, transformOrigin: "0 0" }}>
        <Img src={asset("reels/94/assets/stock-home.jpg")} style={{ position: "absolute", left: 0, top: 0, width: 1448, height: 1086 }} />
        {offs.map(([ot, i], k) => {
          const b = BOX[i]; const on = mode === "off" ? t >= ot : t < ot;
          const g = mode === "off" ? lin(t, ot, ot + 0.12, 0, 1) : 1 - lin(t, ot, ot + 0.12, 0, 1);
          if (g <= 0) return null;
          const sw = Math.min(64, (b[3] - b[1]) * 0.9), sh = sw * 0.56;
          return (
            <div key={k} style={{ position: "absolute", left: b[0], top: b[1], width: b[2] - b[0], height: b[3] - b[1], borderRadius: 8,
              background: `rgba(8,14,18,${0.78 * g})`, outline: `${4 * g}px solid rgba(244,124,74,${0.9 * g})`, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <div style={{ width: sw, height: sh, borderRadius: sh / 2, background: "rgba(245,247,246,0.25)", opacity: g, position: "relative",
                transform: `scale(${on ? 0.8 + 0.2 * popT(t, ot, 320, 12) : 1})` }}>
                <div style={{ position: "absolute", left: sh * 0.12 + (1 - g) * (sw - sh), top: sh * 0.12, width: sh * 0.76, height: sh * 0.76, borderRadius: "50%", background: INK }} />
              </div>
            </div>
          );
        })}
        {C && C.visible && <ClawdSprite x={C.x} y={C.y} gy={C.gy} air={C.air} u={p.u ?? 7} pose={C.pose} />}
      </div>
      {cnt && t >= cnt.at && (
        <div style={{ position: "absolute", left: cnt.x ?? 30, top: cnt.y ?? 22, transform: `scale(${popT(t, cnt.at, 300, 13)})`, transformOrigin: "0 0",
          background: RUST, borderRadius: 18, padding: "8px 22px", display: "flex", alignItems: "baseline", gap: 14, boxShadow: "0 10px 24px rgba(0,0,0,0.4)" }}>
          <div style={{ ...HEAVY, fontSize: 92, color: INK, lineHeight: 1 }}>{shown}</div>
          <div style={{ ...HEAVY, fontSize: 40, color: INK }}>{cnt.label ?? "APPS OFF"}</div>
        </div>
      )}
    </div>
  );
}) as React.FC<CustomProps>;
