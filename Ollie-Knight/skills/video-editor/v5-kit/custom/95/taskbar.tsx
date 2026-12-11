// Reel 95: an idea explainer, "your task" as a progress bar that fills on the spoken words. A real logo (shared/logos
// or a reel 95 asset) drops onto the bar at `markAt` (e.g. "halfway"), a pen tick lands at the end. No numbers shown.
// Kit tokens only.
import React from "react";
import { Img, interpolate } from "remotion";
import { CustomProps } from "../../src/Section";
import { HEAVY, INK, EMBER, DIM, RUST, asset, lin, popT, TickCircle } from "../../kit";

const fillAt = (keys: number[][], t: number) => {
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) {
    const a = keys[i - 1], b = keys[i];
    if (t < b[0]) { const p = lin(t, a[0], b[0], 0, 1); const e = 1 - Math.pow(1 - p, 2); return a[1] + (b[1] - a[1]) * e; }
  }
  return keys[keys.length - 1][1];
};

const TaskBar: React.FC<CustomProps> = ({ t, props: p }) => {
  const at = p.at ?? 0;
  const x = p.x ?? 100, y = p.y ?? 560, w = p.w ?? 880, h = p.h ?? 70;
  const e = popT(t, at, 280, 16);
  const f = fillAt(p.fill ?? [[at, 0], [at + 2, 1]], t);
  const mf = p.markFrac ?? 0.5;
  const mark = p.markAt !== undefined && t >= p.markAt;
  const drop = mark ? popT(t, p.markAt, 380, 14) : 0;
  const pulse = p.punchAt !== undefined && t >= p.punchAt ? interpolate(popT(t, p.punchAt, 400, 10), [0, 1], [1.12, 1]) : 1;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, opacity: Math.min(1, e * 2), transform: `translateY(${(1 - e) * 60}px)` }}>
      {p.label && <div style={{ position: "absolute", left: x, top: y - 86, ...HEAVY, fontSize: p.labelSize ?? 64, color: INK, whiteSpace: "nowrap" }}>{p.label}</div>}
      <div style={{ position: "absolute", left: x, top: y, width: w, height: h, borderRadius: h / 2, background: DIM, overflow: "hidden", border: `5px solid ${INK}`, transform: `scale(${pulse})`, transformOrigin: `${w / 2}px ${h / 2}px` }}>
        <div style={{ width: `${f * 100}%`, height: "100%", background: EMBER }} />
      </div>
      {mark && (
        <>
          <div style={{ position: "absolute", left: x + w * mf - 4, top: y - 30, width: 8, height: h + 60, background: RUST, borderRadius: 4, transform: `scaleY(${drop})` }} />
          {p.logo && (
            <Img src={asset(p.logo)} style={{ position: "absolute", left: x + w * mf - (p.logoSize ?? 120) / 2, top: y + h + 34, width: p.logoSize ?? 120, height: p.logoSize ?? 120, objectFit: "contain", transform: `translateY(${(1 - drop) * -160}px) scale(${drop}) rotate(${3 * Math.sin(t * 2)}deg)` }} />
          )}
        </>
      )}
      {p.tickAt !== undefined && <TickCircle t={t} at={p.tickAt} x={x + w + 10} y={y + h / 2} d={96} />}
    </div>
  );
};
export default TaskBar;
