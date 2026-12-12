// Reel 94 s7 (2026-12-11, clawd1211, g94_): the TV model is NEVER a real number (his parents' exact model is unknown), so
// after "TV model:" the composer and the sent bubble carry an illegible pixel scribble (the same treatment as s2's
// custom/94/h94_note.tsx; the drawing code is copied, not imported). Frame px.
// props: marks [{at, until, x, y, w, h, color, draw? (s to scribble in, left to right)}]
import React from "react";
import { CustomProps } from "../../src/Section";

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const Scribble: React.FC<{ w: number; h: number; p: number; color: string }> = ({ w, h, p, color }) => {
  const G = 5, cols = Math.floor(w / G), rows = Math.floor(h / G), mid = rows / 2;
  const cells: React.ReactNode[] = [];
  for (let i = 0; i < cols * clamp(p); i++) {
    if (i % 13 === 12) continue;
    const a = Math.sin(i * 0.55) * 0.55 + Math.sin(i * 1.7 + 1) * 0.3 + Math.sin(i * 0.23) * 0.15;
    const y = Math.round(mid + a * (rows / 2 - 1.5));
    cells.push(<rect key={i} x={i * G} y={y * G} width={G} height={G * 2} fill={color} />);
    if (i % 5 === 2) cells.push(<rect key={"l" + i} x={i * G} y={(y - 3) * G} width={G} height={G * 3} fill={color} />);
  }
  return <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} shapeRendering="crispEdges" style={{ display: "block", overflow: "visible" }}>{cells}</svg>;
};

const G94Scrib: React.FC<CustomProps> = ({ t, props: p }) => (
  <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
    {(p.marks ?? []).filter((m: any) => t >= m.at && (m.until === undefined || t < m.until)).map((m: any, k: number) => (
      <div key={k} style={{ position: "absolute", left: m.x, top: m.y - m.h / 2 }}>
        <Scribble w={m.w} h={m.h} p={m.draw ? (t - m.at) / m.draw : 1} color={m.color} />
      </div>
    ))}
  </div>
);
export default G94Scrib;
