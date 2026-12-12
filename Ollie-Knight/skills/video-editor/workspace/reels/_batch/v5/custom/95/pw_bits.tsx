// pw_bits (2026-12-11, reel 95 s04 variations v2 to v5): shared pixel props for the Playwright beats. Frame px throughout.
// Not a beat itself (default export renders nothing). Everything Clawd works with carries data-clawd="prop" so
// tools/clawd_bounds.py measures it; pass tag={false} for scenery that is meant to run behind the panel edge.
import React from "react";
import { interpolate } from "remotion";
import { CustomProps } from "../../src/Section";
import { BODY, HEAVY, INK, RUST, EMBER, TEAL, TEAL_D, popT } from "../../kit";
import { Wheel, R } from "./pw_trip";

export const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const ease = (p: number) => { p = clamp(p); return p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2; };
export const WOOD = "#8A5A34", WOOD_D = "#5E3B20", STEEL = "#9AA3A6", STEEL_D = "#5A6A70", SKIN = "#E7B48F", SKIN_D = "#C98E68";

/** eased keyframe path [[t, x, y], ...] (each leg eases in and out) */
export const path = (k: number[][] | undefined, t: number): [number, number] => {
  if (!k || !k.length) return [0, 0];
  if (t <= k[0][0]) return [k[0][1], k[0][2]];
  for (let i = 1; i < k.length; i++) if (t < k[i][0]) { const a = k[i - 1], b = k[i], u = ease((t - a[0]) / Math.max(1e-6, b[0] - a[0])); return [a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u]; }
  const l = k[k.length - 1]; return [l[1], l[2]];
};
/** eased scalar keyframes [[t, v]] */
export const kv = (k: number[][] | undefined, t: number, d = 0): number => {
  if (!k || !k.length) return d;
  if (t <= k[0][0]) return k[0][1];
  for (let i = 1; i < k.length; i++) if (t < k[i][0]) { const a = k[i - 1], b = k[i]; return a[1] + (b[1] - a[1]) * ease((t - a[0]) / Math.max(1e-6, b[0] - a[0])); }
  return k[k.length - 1][1];
};
/** 1 just after any of the press times (0.1 s), else 0 */
export const pressed = (ts: number[] | undefined, t: number, d = 0.1) => ((ts ?? []).some((a) => t >= a && t < a + d) ? 1 : 0);

/** a panel card background (teal wall, optional floor band at floorY) */
export const Card: React.FC<{ box: number[]; floorY?: number; floor?: string; r?: number; dots?: boolean; children?: React.ReactNode }> = ({ box, floorY, floor = RUST, r = 22, dots, children }) => {
  const [x, y, w, h] = box, d: React.ReactNode[] = [];
  if (dots) for (let yy = y + 50; yy < (floorY ?? y + h) - 30; yy += 100) for (let xx = x + 50; xx < x + w; xx += 100) d.push(<div key={`${xx}-${yy}`} style={{ position: "absolute", left: xx - x - 4, top: yy - y - 4, width: 9, height: 9, background: TEAL_D, opacity: 0.35 }} />);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, borderRadius: r, overflow: "hidden", boxShadow: r ? "0 10px 30px rgba(0,0,0,0.25)" : undefined }}>
      <div style={{ position: "absolute", inset: 0, background: TEAL }} />{d}
      {floorY !== undefined && <div style={{ position: "absolute", left: 0, top: floorY - y, width: w, height: y + h - floorY, background: floor, borderTop: "8px solid #D0602F" }} />}
      <div style={{ position: "absolute", left: -x, top: -y, width: 1080, height: 1920 }}>{children}</div>
    </div>
  );
};

/** a wooden beam across x0..x1 with its top at y (Clawd stands on it), hung from two ropes to the box top */
export const Beam: React.FC<{ x0: number; x1: number; y: number; top: number; th?: number }> = ({ x0, x1, y, top, th = 22 }) => (
  <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }} shapeRendering="crispEdges">
    <rect x={x0 + 60} y={top} width={6} height={y - top} fill="#C9C2B8" /><rect x={x1 - 66} y={top} width={6} height={y - top} fill="#C9C2B8" />
    <g data-clawd="prop"><rect x={x0} y={y} width={x1 - x0} height={th} fill={WOOD} /><rect x={x0} y={y} width={x1 - x0} height={4} fill="#A8744A" /><rect x={x0} y={y + th - 4} width={x1 - x0} height={4} fill={WOOD_D} /></g>
  </svg>
);

/** the puppet control: a wooden cross at (cx, cy), half length L, tilted `deg`; returns its two string ends too */
export const barEnds = (cx: number, cy: number, L: number, deg: number): [[number, number], [number, number]] => {
  const a = deg * Math.PI / 180; return [[cx - L * Math.cos(a), cy - L * Math.sin(a)], [cx + L * Math.cos(a), cy + L * Math.sin(a)]];
};
export const Crossbar: React.FC<{ cx: number; cy: number; L: number; deg: number; strings: [number, number][][] }> = ({ cx, cy, L, deg, strings }) => (
  <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
    {strings.map(([a, b], k) => <line key={k} data-clawd="prop" x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke="#EDE6DA" strokeWidth={3} opacity={0.95} />)}
    <g data-clawd="prop" transform={`translate(${cx} ${cy}) rotate(${deg})`}>
      <rect x={-L} y={-8} width={2 * L} height={16} rx={4} fill={WOOD} stroke={WOOD_D} strokeWidth={3} />
      <rect x={-8} y={-L * 0.45} width={16} height={L * 0.9} rx={4} fill={WOOD} stroke={WOOD_D} strokeWidth={3} />
    </g>
  </svg>
);

/** a big mouse cursor (arrow) with its tip at (x, y); u = size unit (about 10 x 16 u); press squashes it */
export const Cursor: React.FC<{ x: number; y: number; u?: number; press?: number }> = ({ x, y, u = 6, press = 0 }) => (
  <svg data-clawd="prop" width={11 * u} height={17 * u} viewBox="-1 -1 11 17" style={{ position: "absolute", left: x - u, top: y - u, transform: `scale(${1 - 0.12 * press})`, transformOrigin: `${u}px ${u}px` }}>
    <polygon points="0,0 0,13 3.2,10 5.6,15.2 7.8,14.2 5.4,9.2 9.6,9.2" fill={INK} stroke={TEAL_D} strokeWidth={1.1} strokeLinejoin="round" />
  </svg>
);

/** a pixel computer mouse, centre bottom at (x, y), u px per unit (11 x 16 units); click darkens the left button */
export const PixelMouse: React.FC<{ x: number; y: number; u?: number; click?: number; tag?: boolean }> = ({ x, y, u = 9, click = 0, tag = true }) => (
  <svg data-clawd={tag ? "prop" : undefined} width={11 * u} height={16 * u} viewBox="0 0 11 16" shapeRendering="crispEdges" style={{ position: "absolute", left: x - 5.5 * u, top: y - 16 * u + click * u * 0.4 }}>
    {R(2, 0, 7, 1, TEAL_D)}{R(1, 1, 9, 1, TEAL_D)}{R(0, 2, 11, 12, TEAL_D)}{R(1, 14, 9, 1, TEAL_D)}{R(2, 15, 7, 1, TEAL_D)}
    {R(2, 1, 3, 1, click ? "#C9C2B8" : INK)}{R(1, 2, 4, 5, click ? "#C9C2B8" : INK)}{R(6, 1, 3, 1, INK)}{R(6, 2, 4, 5, INK)}{R(5, 1, 1, 6, TEAL_D)}{R(5, 2, 1, 3, STEEL_D)}
    {R(1, 7, 9, 7, "#E3E8E7")}{R(2, 14, 7, 1, "#E3E8E7")}
  </svg>
);

/** a pixel keyboard, centre bottom at (x, y), w px wide; keys in `down` (indices) are pressed */
export const PixelKeyboard: React.FC<{ x: number; y: number; w?: number; down?: number[]; tag?: boolean }> = ({ x, y, w = 300, down = [], tag = true }) => {
  const u = w / 30, keys: React.ReactNode[] = [];
  let i = 0;
  for (let r = 0; r < 3; r++) for (let c = 0; c < 9; c++, i++) keys.push(<rect key={i} x={1.5 + c * 3 + (r % 2) * 0.8} y={1.5 + r * 2.6 + (down.includes(i) ? 0.5 : 0)} width={2.3} height={2} fill={down.includes(i) ? EMBER : INK} />);
  return (
    <svg data-clawd={tag ? "prop" : undefined} width={w} height={10 * u} viewBox="0 0 30 10" shapeRendering="crispEdges" style={{ position: "absolute", left: x - w / 2, top: y - 10 * u }}>
      <rect x={0} y={0} width={30} height={10} fill={TEAL_D} /><rect x={0.6} y={0.6} width={28.8} height={8.8} fill="#2B3A40" />{keys}
      <rect x={8} y={8.1} width={14} height={1.2} fill={INK} />
    </svg>
  );
};

/** a small clean browser window (bar + skeleton page + orange button), box [x, y, w, h]; pop 0..1; cursor? [x, y] frame */
export const MiniWin: React.FC<{ box: number[]; pop?: number; url?: string; urlN?: number; title?: string; tag?: boolean; children?: React.ReactNode }> = ({ box, pop = 1, url, urlN, title, tag = true, children }) => {
  const [x, y, w, h] = box, bar = Math.max(44, h * 0.16);
  if (pop <= 0.01) return null;
  const shown = url !== undefined ? url.slice(0, urlN ?? url.length) : "";
  return (
    <div data-clawd={tag ? "prop" : undefined} style={{ position: "absolute", left: x, top: y, width: w, height: h, borderRadius: 16, overflow: "hidden", background: "#fff", border: `4px solid ${TEAL_D}`, boxSizing: "border-box",
      transform: `translateY(${(1 - pop) * 40}px) scale(${interpolate(clamp(pop, 0, 1.2), [0, 1], [0.6, 1])})`, transformOrigin: "50% 100%", opacity: clamp(pop * 3), boxShadow: "0 8px 18px rgba(0,0,0,0.3)" }}>
      <div style={{ height: bar, background: "#16262C", display: "flex", alignItems: "center", gap: 8, padding: "0 14px" }}>
        {["#E2574C", "#E8B04A", "#3DB36B"].map((c) => <div key={c} style={{ width: 14, height: 14, borderRadius: 7, background: c, flexShrink: 0 }} />)}
        <div style={{ flex: 1, height: bar * 0.62, marginLeft: 10, borderRadius: bar * 0.31, background: TEAL_D, display: "flex", alignItems: "center", padding: "0 14px", ...BODY, fontSize: Math.min(34, bar * 0.5), color: INK, whiteSpace: "nowrap", overflow: "hidden" }}>
          {shown}{url !== undefined && urlN !== undefined && urlN < url.length && <span style={{ width: 3, height: bar * 0.4, background: INK, marginLeft: 2 }} />}
        </div>
      </div>
      <div style={{ padding: "22px 24px", display: "flex", flexDirection: "column", gap: 16 }}>
        {/* fixpass1211: the heading was a fixed 36 px and was cut off by a narrow window ("BRAMBLEWOR"): it now shrinks to fit */}
        {title && <div style={{ ...HEAVY, fontSize: Math.min(36, (w - 60) / (title.length * 0.82)), color: TEAL_D, lineHeight: 1.05, whiteSpace: "nowrap" }}>{title}</div>}
        <div style={{ width: "86%", height: 18, borderRadius: 9, background: "#DDE4E3" }} />
        <div style={{ width: "64%", height: 18, borderRadius: 9, background: "#DDE4E3" }} />
        <div style={{ width: w * 0.36, height: h * 0.16, borderRadius: 12, background: EMBER }} />
      </div>
      {children}
    </div>
  );
};

/** a dinner plate, centre (x), bottom (y), w wide */
export const Plate: React.FC<{ x: number; y: number; w: number }> = ({ x, y, w }) => (
  <svg data-clawd="prop" width={w} height={w * 0.168} viewBox="0 0 480 80" preserveAspectRatio="none" style={{ position: "absolute", left: x - w / 2, top: y - w * 0.168 }}>
    <ellipse cx={240} cy={44} rx={236} ry={30} fill={TEAL_D} /><ellipse cx={240} cy={40} rx={232} ry={28} fill={INK} /><ellipse cx={240} cy={40} rx={180} ry={18} fill="#E3E8E7" />
    <ellipse cx={240} cy={40} rx={232} ry={28} fill="none" stroke="#9FB7BC" strokeWidth={5} />
  </svg>
);

/** a sticky note centred at (x, y) */
export const Sticky: React.FC<{ text: string; x: number; y: number; w: number; h: number; f: number; rot?: number; s?: number; op?: number }> = ({ text, x, y, w, h, f, rot = 0, s = 1, op = 1 }) => (
  <div data-clawd="prop" style={{ position: "absolute", left: x - w / 2, top: y - h / 2, width: w, height: h, background: "#F6E27A", borderRadius: 6, boxShadow: "0 6px 12px rgba(0,0,0,0.3)",
    display: "flex", alignItems: "center", justifyContent: "center", ...HEAVY, fontSize: f, color: TEAL_D, transform: `rotate(${rot}deg) scale(${s})`, opacity: op, whiteSpace: "nowrap" }}>
    <div style={{ position: "absolute", left: 0, top: 0, right: 0, height: h * 0.11, background: "#E8CD4F", borderRadius: "6px 6px 0 0" }} />{text}
  </div>
);

/** a four point pixel sparkle burst (3 stars) around (x, y), starts at `at`, lasts 0.45 s */
export const Sparkle: React.FC<{ t: number; at?: number; x: number; y: number; s?: number; spread?: number }> = ({ t, at, x, y, s = 10, spread = 120 }) => {
  if (at === undefined || t < at) return null;
  const sp = clamp((t - at) / 0.45); if (sp >= 1) return null;
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }} shapeRendering="crispEdges">
      {[[x - spread, y, 1], [x + spread * 0.3, y - 30, 1.4], [x + spread, y + 10, 0.9]].map(([sx, sy, q], i) => {
        const c = clamp(sp * 1.4 - i * 0.15), z = s * q * Math.sin(Math.PI * c);
        return <g key={i} data-clawd="prop" transform={`translate(${sx} ${sy})`} opacity={c > 0 && c < 1 ? 1 : 0}>
          <rect x={-z / 4} y={-z * 2} width={z / 2} height={z * 4} fill={INK} /><rect x={-z * 2} y={-z / 4} width={z * 4} height={z / 2} fill={INK} /><rect x={-z / 2} y={-z / 2} width={z} height={z} fill={EMBER} /></g>;
      })}
    </svg>
  );
};

/** a DONE bin / basket: box [x, y, w, h] (top left), label size f; filled shows notes peeking; pop at popAt */
export const DoneBin: React.FC<{ t: number; box: number[]; f: number; filled?: boolean; popAt?: number; hang?: number }> = ({ t, box, f, filled, popAt, hang }) => {
  const [x, y, w, h] = box, pp = popAt !== undefined && t >= popAt ? 1 + 0.12 * Math.max(0, 1 - (t - popAt) / 0.12) : 1, front = h * 0.38;
  return (
    <>
      {hang !== undefined && <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}><line x1={x + w * 0.2} y1={hang} x2={x + w * 0.2} y2={y + 6} stroke="#C9C2B8" strokeWidth={5} /><line x1={x + w * 0.8} y1={hang} x2={x + w * 0.8} y2={y + 6} stroke="#C9C2B8" strokeWidth={5} /></svg>}
      <div data-clawd="prop" style={{ position: "absolute", left: x, top: y, width: w, height: h, transform: `scale(${pp})`, transformOrigin: "50% 100%" }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: w, height: h, background: "#2B3A40", borderRadius: 12 }} />
        {filled && [0, 1, 2].map((k) => <div key={k} style={{ position: "absolute", left: w * 0.12 + k * 10, top: 12 + k * 8, width: w * 0.7, height: front * 0.6, background: "#F6E27A", borderRadius: 4, transform: `rotate(${k % 2 ? 3 : -3}deg)` }} />)}
        <div style={{ position: "absolute", left: 0, top: front, width: w, height: h - front, background: RUST, borderRadius: "0 0 12px 12px", borderTop: `8px solid ${EMBER}`, display: "flex", alignItems: "center", justifyContent: "center", gap: 10, ...HEAVY, fontSize: f, color: INK }}>
          DONE{filled && <svg width={f * 0.8} height={f * 0.8} viewBox="0 0 20 20"><path d="M4 10.5 L8.4 14.6 L16 6" fill="none" stroke={INK} strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round" /></svg>}
        </div>
      </div>
    </>
  );
};

/** a person's hand reaching in from the right holding nothing (palm down), fingertips at (x, y), u px */
export const FlatHand: React.FC<{ x: number; y: number; u?: number; dir?: number }> = ({ x, y, u = 9, dir = 1 }) => (
  <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }} shapeRendering="crispEdges">
    <g transform={`translate(${x} ${y}) scale(${u * dir} ${u})`}>
      {R(0, -6, 3, 5, SKIN)}{R(0, -6, 3, 1, "#F0C8A8")}{R(3, -8, 9, 8, SKIN)}{R(3, -8, 9, 1, "#F0C8A8")}{R(3, -1, 9, 1, SKIN_D)}{R(6, -6, 1, 4, SKIN_D)}
      {R(12, -9, 40, 9, "#5A6A70")}{R(12, -9, 2, 9, "#4A585D")}{R(12, -9, 40, 1, "#76878C")}
    </g>
  </svg>
);

// ---------------------------------------------------------------- the robot arm (v3)
/** two link IK: shoulder S, lengths L1, L2, target T, elbow up (bend -1) or down (1); returns elbow point */
export const ik = (S: [number, number], T: [number, number], L1: number, L2: number, bend = -1): [number, number] => {
  const dx = T[0] - S[0], dy = T[1] - S[1], d = Math.max(1, Math.min(L1 + L2 - 1, Math.hypot(dx, dy)));
  const a = Math.atan2(dy, dx), c = Math.acos(clamp((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d), -1, 1));
  const s = a + bend * c; return [S[0] + L1 * Math.cos(s), S[1] + L1 * Math.sin(s)];
};
const Seg: React.FC<{ a: [number, number]; b: [number, number]; th: number; col: string }> = ({ a, b, th, col }) => {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), ang = Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI;
  return (
    <div data-clawd="prop" style={{ position: "absolute", left: a[0], top: a[1] - th / 2, width: L, height: th, transform: `rotate(${ang}deg)`, transformOrigin: `0 ${th / 2}px`, background: col, borderRadius: th / 2, border: `4px solid ${TEAL_D}`, boxSizing: "border-box" }}>
      <div style={{ position: "absolute", left: th * 0.6, right: th * 0.6, top: th * 0.3, height: th * 0.16, background: "rgba(255,255,255,0.35)", borderRadius: 4 }} />
    </div>
  );
};
const Joint: React.FC<{ p: [number, number]; r: number }> = ({ p, r }) => (
  <div data-clawd="prop" style={{ position: "absolute", left: p[0] - r, top: p[1] - r, width: 2 * r, height: 2 * r, borderRadius: "50%", background: STEEL, border: `4px solid ${TEAL_D}`, boxSizing: "border-box" }}>
    <div style={{ position: "absolute", left: r - 6, top: r - 6, width: 12, height: 12, borderRadius: 6, background: TEAL_D }} />
  </div>
);
/** the arm from shoulder S to tip T; tool "finger" (pointer) or "claw" (open 0..1); th = thickness */
export const Arm: React.FC<{ S: [number, number]; T: [number, number]; L1: number; L2: number; bend?: number; th?: number; tool?: "finger" | "claw"; open?: number; press?: number }> =
  ({ S, T, L1, L2, bend = -1, th = 40, tool = "finger", open = 1, press = 0 }) => {
  const E = ik(S, T, L1, L2, bend);
  const d = Math.hypot(T[0] - E[0], T[1] - E[1]), W: [number, number] = d > L2 ? [E[0] + (T[0] - E[0]) * L2 / d, E[1] + (T[1] - E[1]) * L2 / d] : T;
  const ang = Math.atan2(W[1] - E[1], W[0] - E[0]) * 180 / Math.PI;
  const u = th / 6;
  return (
    <>
      <Seg a={S} b={E} th={th} col={RUST} /><Seg a={E} b={W} th={th * 0.85} col={EMBER} />
      <Joint p={S} r={th * 0.62} /><Joint p={E} r={th * 0.55} />
      <svg data-clawd="prop" width={14 * u} height={14 * u} viewBox="-7 -7 14 14" shapeRendering="crispEdges" style={{ position: "absolute", left: W[0] - 7 * u, top: W[1] - 7 * u, overflow: "visible" }}>
        <g transform={`rotate(${ang})`}>
          {tool === "finger" ? (
            <g transform={`translate(${press * 1.2} 0)`}>{R(-2, -2.5, 4, 5, STEEL)}{R(2, -1, 4, 2, STEEL)}{R(5, -1, 1, 2, TEAL_D)}{R(-2, -2.5, 4, 1, "#C3CACC")}{R(-3, -3, 1, 6, TEAL_D)}</g>
          ) : (
            <g>{R(-2, -2.5, 3, 5, STEEL)}{R(1, -1.5 - 2.5 * open, 5, 1.4, STEEL)}{R(5, -1.5 - 2.5 * open, 1.4, 2.4, STEEL)}{R(1, 0.1 + 2.5 * open, 5, 1.4, STEEL)}{R(5, -0.8 + 2.5 * open, 1.4, 2.4, STEEL)}{R(-3, -3, 1, 6, TEAL_D)}</g>
          )}
        </g>
      </svg>
    </>
  );
};
/** the arm's cab: an open driver's box (Clawd sits behind its front panel), centre x, ground y, s = px per unit (24 x 12 units) */
export const CabBack: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => (
  <svg data-clawd="prop" width={24 * s} height={14 * s} viewBox="0 0 24 14" shapeRendering="crispEdges" style={{ position: "absolute", left: x - 12 * s, top: y - 14 * s }}>
    {R(2, 0, 3, 7, WOOD_D)}{R(16, 1, 6, 2, STEEL_D)}
  </svg>
);
export const CabFront: React.FC<{ x: number; y: number; s: number; lever?: number }> = ({ x, y, s, lever = 0 }) => (
  <svg data-clawd="prop" width={24 * s} height={14 * s} viewBox="0 0 24 14" shapeRendering="crispEdges" style={{ position: "absolute", left: x - 12 * s, top: y - 14 * s, overflow: "visible" }}>
    <g transform={`rotate(${-20 + 40 * lever} 19 7)`}>{R(18.5, 2, 1, 5, TEAL_D)}{R(18, 1, 2, 2, EMBER)}</g>
    {R(0, 6, 24, 6, "#D9A441")}{R(0, 6, 24, 1, "#F0C25C")}{R(0, 11, 24, 1, "#A87A22")}{R(1, 8, 4, 2, TEAL_D)}{R(19, 8, 4, 2, TEAL_D)}
    {[3, 9, 15, 21].map((k) => <g key={k}>{R(k - 2, 11, 4, 3, "#1A262B")}{R(k - 1, 12, 2, 1, STEEL_D)}</g>)}
  </svg>
);

// ---------------------------------------------------------------- the RC car (v5): a browser window on wheels with an antenna
export const RCCar: React.FC<{ x: number; y: number; w: number; t: number; spin?: number; pop?: number; dir?: number; title?: string; children?: React.ReactNode; tilt?: number }> =
  ({ x, y, w, t, spin = 0, pop = 1, dir = 1, title, children, tilt = 0 }) => {
  if (pop <= 0.01) return null;
  const h = w * 0.62, wr = w * 0.11, ph = Math.floor(spin * 10) % 2;
  return (
    <div data-clawd="prop" style={{ position: "absolute", left: x - w / 2, top: y - h - wr, width: w, height: h + wr, transform: `scaleX(${dir}) rotate(${tilt}deg) scale(${interpolate(clamp(pop, 0, 1.2), [0, 1], [0.5, 1])})`, transformOrigin: "50% 100%" }}>
      <svg width={w} height={h + wr} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        <line x1={w * 0.85} y1={4} x2={w * 0.95} y2={-h * 0.35} stroke={TEAL_D} strokeWidth={4} /><circle cx={w * 0.95} cy={-h * 0.35} r={7} fill={EMBER} />
      </svg>
      <div style={{ position: "absolute", left: 0, top: 0, width: w, height: h, transform: `scaleX(${dir})` }}><MiniWin box={[0, 0, w, h - wr * 0.4]} tag={false} title={title}>{children}</MiniWin></div>
      <svg width={w} height={wr * 2.2} viewBox={`0 0 ${w} ${wr * 2.2}`} style={{ position: "absolute", left: 0, top: h - wr * 1.2 }}>
        {[w * 0.2, w * 0.8].map((cx, k) => <g key={k} transform={`translate(${cx - wr} 0) scale(${wr / 4})`}><Wheel cx={4} cy={4} r={3.6} ph={ph} /></g>)}
      </svg>
    </div>
  );
};

/** the RC remote: centre (x), bottom (y), u px */
export const Remote: React.FC<{ x: number; y: number; u?: number; stick?: number }> = ({ x, y, u = 6, stick = 0 }) => (
  <svg data-clawd="prop" width={14 * u} height={20 * u} viewBox="0 0 14 20" shapeRendering="crispEdges" style={{ position: "absolute", left: x - 7 * u, top: y - 20 * u, overflow: "visible" }}>
    {R(10, 0, 1, 9, TEAL_D)}{R(9.5, -1, 2, 2, EMBER)}{R(0, 8, 14, 12, "#2B3A40")}{R(0, 8, 14, 1, STEEL_D)}
    <g transform={`rotate(${stick * 25} 4 13)`}>{R(3.5, 10, 1, 3, STEEL)}{R(3, 9.5, 2, 1.5, EMBER)}</g>{R(9, 12, 3, 3, "#E8B04A")}
  </svg>
);

const PwBits: React.FC<CustomProps> = () => null;
export default PwBits;
