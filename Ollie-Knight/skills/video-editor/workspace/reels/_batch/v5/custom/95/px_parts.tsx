// px_parts (2026-12-11, px agent): pixel props shared by the px_* beats of reel 95's Perplexity sections (v1 to v5).
// Everything Clawd holds or works with is tagged data-clawd="prop" so tools/clawd_bounds.py measures it.
// Not a beat (no default export of a scene): import from "./px_parts".
import React from "react";
import { BODY, HEAVY } from "../../kit";

export const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const ease = (p: number) => 1 - Math.pow(1 - clamp(p), 3);
export const easeIO = (p: number) => { const x = clamp(p); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
export const H9: React.CSSProperties = { ...HEAVY, textTransform: "none", letterSpacing: -0.5, fontVariationSettings: "'wght' 900, 'wdth' 100" };
export const B6: React.CSSProperties = { ...BODY };
export const PX = "#20808D", INKP = "#13343B";
export const R = (x: number, y: number, w: number, h: number, f: string, k?: string | number, op?: number) => <rect key={k} x={x} y={y} width={w} height={h} fill={f} opacity={op} />;
export const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
/** piecewise linear keyframes [[t, v], ...] */
export const kf = (k: [number, number][], t: number) => {
  if (t <= k[0][0]) return k[0][1];
  for (let i = 1; i < k.length; i++) if (t < k[i][0]) { const a = k[i - 1], b = k[i]; return a[1] + (b[1] - a[1]) * (t - a[0]) / Math.max(1e-6, b[0] - a[0]); }
  return k[k.length - 1][1];
};

/** marker underline that grows under its children from `at` over 0.27 s */
export const Marker: React.FC<{ t: number; at: number; color?: string; children: React.ReactNode }> = ({ t, at, color = "#B5451B", children }) => {
  const k = ease((t - at) / 0.27);
  return <span style={{ backgroundImage: `linear-gradient(${color}, ${color})`, backgroundRepeat: "no-repeat", backgroundPosition: "0 100%", backgroundSize: `${k * 100}% 10px`, paddingBottom: 6 }}>{children}</span>;
};

/** a fishing rod held by Clawd at (x, y) feet, size u, facing dir; the line runs from the tip to (lx, ly) with sag 0..1 */
export const Rod: React.FC<{ x: number; y: number; u: number; dy?: number; bend?: number; lx: number; ly: number; sag?: number; dir?: number }> = ({ x, y, u, dy = 0, bend = 0, lx, ly, sag = 0.3, dir = 1 }) => {
  const hx = x + dir * 11 * u, hy = y - 10 * u + dy * u;
  const tx = hx + dir * (14 * u - bend * 4 * u), ty = hy - 18 * u + bend * 6 * u;
  const mx = (tx + lx) / 2, my = Math.max(ty, ly) + sag * Math.abs(lx - tx) * 0.35;
  const minX = Math.min(hx, tx, lx) - 10, minY = Math.min(hy, ty, ly) - 10, maxX = Math.max(hx, tx, lx) + 10, maxY = Math.max(hy, ty, ly, my) + 10;
  return (
    <svg data-clawd="prop" width={maxX - minX} height={maxY - minY} style={{ position: "absolute", left: minX, top: minY, overflow: "visible" }}>
      <g transform={`translate(${-minX} ${-minY})`}>
        <path d={`M${hx} ${hy} Q${(hx + tx) / 2 + dir * bend * 2 * u} ${(hy + ty) / 2 - bend * 3 * u} ${tx} ${ty}`} stroke="#5E3B20" strokeWidth={u * 1.2} fill="none" strokeLinecap="square" />
        <rect x={hx - u * 1.2} y={hy - u * 1.2} width={u * 2.4} height={u * 2.4} fill="#2B3A40" />
        <path d={`M${tx} ${ty} Q${mx} ${my} ${lx} ${ly}`} stroke="#F5F7F6" strokeWidth={Math.max(2, u * 0.35)} fill="none" />
      </g>
    </svg>
  );
};

/** a pixel bobber centred at (x, y) */
export const Bobber: React.FC<{ x: number; y: number; u: number }> = ({ x, y, u }) => (
  <svg data-clawd="prop" width={6 * u} height={8 * u} viewBox="0 0 6 8" shapeRendering="crispEdges" style={{ position: "absolute", left: x - 3 * u, top: y - 4 * u }}>
    {R(2, 0, 2, 1, "#F5F7F6")}{R(1, 1, 4, 3, "#E2574C")}{R(1, 4, 4, 3, "#F5F7F6")}{R(2, 7, 2, 1, "#F5F7F6")}{R(1, 1, 1, 1, "#F08A80")}
  </svg>
);

/** a pixel fish (head left when dir 1), w x h px, body colour c, optional children drawn on a white tag on its body */
export const Fish: React.FC<{ x: number; y: number; w: number; h: number; c?: string; bony?: boolean; rot?: number; style?: React.CSSProperties; children?: React.ReactNode; tag?: [number, number, number, number] }> =
  ({ x, y, w, h, c = "#3F7E8B", bony = false, rot = 0, style, children, tag }) => {
  const d = "#0B1A20", lo = bony ? "#C9C2B8" : shade(c, -0.25), hi = bony ? "#F5F1EA" : shade(c, 0.25);
  const els: React.ReactNode[] = [];
  if (!bony) {
    els.push(R(4, 3, 22, 10, c, "b"), R(6, 2, 18, 1, c, "b2"), R(6, 13, 18, 1, c, "b3"), R(2, 5, 2, 6, c, "h"), R(26, 5, 1, 6, c, "t0"), R(27, 2, 3, 12, c, "t"), R(29, 1, 1, 14, lo, "t2"),
      R(6, 3, 16, 2, hi, "hl"), R(4, 11, 22, 2, lo, "bl"), R(5, 6, 2, 2, "#F5F7F6", "e"), R(5, 6, 1, 1, d, "ep"), R(2, 9, 2, 1, d, "m"), R(13, 1, 6, 1, lo, "fin"), R(14, 14, 4, 1, lo, "fin2"));
  } else {
    els.push(R(2, 5, 5, 6, hi, "sk"), R(4, 7, 1, 1, d, "eye"), R(7, 7, 19, 2, hi, "spine"), R(26, 3, 1, 10, hi, "t0"), R(27, 2, 2, 12, hi, "t"));
    for (let i = 0; i < 5; i++) els.push(R(9 + i * 3, 4, 1, 3, hi, "r" + i), R(9 + i * 3, 9, 1, 3, hi, "q" + i));
  }
  return (
    <div data-clawd="prop" style={{ position: "absolute", left: x, top: y, width: w, height: h, transform: `rotate(${rot}deg)`, ...style }}>
      <svg width={w} height={h} viewBox="0 0 30 16" preserveAspectRatio="none" shapeRendering="crispEdges" style={{ position: "absolute", left: 0, top: 0 }}>{els}</svg>
      {children && tag && <div style={{ position: "absolute", left: tag[0], top: tag[1], width: tag[2], height: tag[3], background: "#FFFFFF", borderRadius: 8, boxShadow: "0 3px 0 rgba(0,0,0,0.25)", display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 14px", boxSizing: "border-box" }}>{children}</div>}
    </div>
  );
};

export function shade(hex: string, k: number) {
  const n = parseInt(hex.slice(1), 16), r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  const f = (v: number) => Math.round(k >= 0 ? v + (255 - v) * k : v * (1 + k));
  return "#" + [f(r), f(g), f(b)].map((v) => v.toString(16).padStart(2, "0")).join("");
}

/** a pixel splash at (x, y) from `at`, lasting 0.35 s */
export const Splash: React.FC<{ t: number; at: number; x: number; y: number; u: number }> = ({ t, at, x, y, u }) => {
  const c = (t - at) / 0.35; if (c < 0 || c > 1) return null;
  const drops = [-3, -1.5, 0, 1.5, 3].map((d, i) => { const vx = d * 2.2 * u, vy = -(9 - Math.abs(d)) * u; const tt = c;
    return <rect key={i} x={x + vx * tt - u} y={y + vy * tt + 14 * u * tt * tt - u} width={2 * u} height={2 * u} fill="#CFE8EC" opacity={1 - c} />; });
  return <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, pointerEvents: "none" }} shapeRendering="crispEdges">
    <g data-clawd="prop">{drops}<ellipse cx={x} cy={y} rx={(4 + 14 * c) * u} ry={(1 + 3 * c) * u} fill="none" stroke="#CFE8EC" strokeWidth={u * 0.8} opacity={1 - c} /></g></svg>;   // fixpass1211: tag the drawing, not the frame-sized canvas
};

/** library date stamp (rubber stamp) that slams down at `at` showing `text` */
export const Stamp: React.FC<{ t: number; at: number; x: number; y: number; text: string; size?: number; color?: string; rot?: number }> = ({ t, at, x, y, text, size = 54, color = "#B5451B", rot = -8 }) => {
  if (t < at) return null;
  const k = clamp((t - at) / 0.1);
  return <div style={{ position: "absolute", left: x, top: y, ...H9, fontSize: size, color, border: `${size * 0.12}px solid ${color}`, borderRadius: size * 0.2, padding: `${size * 0.04}px ${size * 0.3}px`, transform: `translate(-50%, -50%) rotate(${rot}deg) scale(${1.6 - 0.6 * k})`, opacity: Math.min(1, k * 2.5), whiteSpace: "nowrap", background: "rgba(255,255,255,0.55)", textTransform: "uppercase" }}>{text}</div>;
};
