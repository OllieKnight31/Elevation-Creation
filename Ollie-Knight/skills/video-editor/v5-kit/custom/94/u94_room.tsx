// u94_room (2026-12-11, clawd1211, reel 94 sections s8_design to s11_cta): the shared "living room" world for the u94_ beats.
// Dark teal wall filling the split panel (x 48..1032, y 240..830), an 80 px wood floor strip at the panel bottom, one BIG TV
// centred (bezel #16181D, 14 px; screen x 160..920, y 300..728 in frame px) on a small stand, and a home screen of rounded app
// tiles with invented, generic apps (simple drawn glyphs, no real brand marks). Helper only: the default export renders nothing.
import React from "react";
import { HEAVY, INK, RUST, EMBER, TEAL, TEAL_D } from "../../kit";

export const PANEL = { x: 48, y: 240, w: 984, h: 590 };
export const SCREEN = { x: 160, y: 300, w: 760, h: 428 };
export const BEZEL = 14, TV_INK = "#16181D";
export const FLOOR_Y = 750;                      // top of the wood strip (panel bottom 830)
export const FEET = 786;                         // Clawd's ground line on the floor strip (u 8: 32 px under the feet fits)
export const WALL = "#0E4652", WALL_D = "#0B3843";
export const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const ease = (p: number) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
export const easeOut = (p: number) => 1 - Math.pow(1 - clamp(p), 3);
export const ramp = (t: number, a: number, d: number) => clamp((t - a) / d);

/** the wall + floor, clipped to the panel's rounded box. box = [x, y, w, h] (default the split panel), floorY = top of the wood */
export const FULLBOX: [number, number, number, number] = [35, 220, 1010, 1250];
export const Room: React.FC<{ children?: React.ReactNode; floor?: boolean; box?: [number, number, number, number]; floorY?: number }> = ({ children, floor = true, box, floorY = FLOOR_Y }) => {
  const [X, Y, W, H] = box ?? [PANEL.x, PANEL.y, PANEL.w, PANEL.h];
  const fh = Y + H - floorY, rows = Math.max(3, Math.round((fh - 6) / 25));
  return (
    <div style={{ position: "absolute", left: X, top: Y, width: W, height: H, borderRadius: 24, overflow: "hidden", background: WALL }}>
      {Array.from({ length: Math.ceil(W / 123) }, (_, i) => (
        <div key={i} style={{ position: "absolute", left: i * 123 + 60, top: 0, width: 3, height: floorY - Y, background: WALL_D, opacity: 0.55 }} />
      ))}
      {floor && (
        <div style={{ position: "absolute", left: 0, top: floorY - Y, width: W, height: fh, background: "#7A4A2C" }}>
          <div style={{ position: "absolute", left: 0, top: 0, width: W, height: 6, background: "#5A341E" }} />
          {Array.from({ length: rows }, (_, r) => (
            <div key={r} style={{ position: "absolute", left: 0, top: 6 + r * 25, width: W, height: 25, borderBottom: "2px solid #6A3E24" }}>
              {Array.from({ length: 7 }, (_, k) => (
                <div key={k} style={{ position: "absolute", left: k * 160 + (r % 2) * 80, top: 0, width: 2, height: 25, background: "#6A3E24" }} />
              ))}
            </div>
          ))}
        </div>
      )}
      {children}
    </div>
  );
};

/** the TV (bezel, stand, power led); children draw inside the screen box (screen px, 0..760 x 0..428), clipped */
export const TV: React.FC<{ children?: React.ReactNode; screenBg?: string; shake?: number; glow?: number }> = ({ children, screenBg = "#0F1418", shake = 0, glow = 0 }) => (
  <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: `translate(${shake}px, 0)` }}>
    {/* stand */}
    <div style={{ position: "absolute", left: 512, top: SCREEN.y + SCREEN.h + BEZEL - 2, width: 56, height: 22, background: "#22252B" }} />
    <div style={{ position: "absolute", left: 420, top: SCREEN.y + SCREEN.h + BEZEL + 18, width: 240, height: 10, borderRadius: 5, background: "#22252B" }} />
    {/* bezel */}
    <div style={{ position: "absolute", left: SCREEN.x - BEZEL, top: SCREEN.y - BEZEL, width: SCREEN.w + 2 * BEZEL, height: SCREEN.h + 2 * BEZEL, borderRadius: 14, background: TV_INK,
      boxShadow: `0 18px 40px rgba(0,0,0,0.45)${glow > 0 ? `, 0 0 ${30 * glow}px rgba(244,124,74,${0.5 * glow})` : ""}` }} />
    <div style={{ position: "absolute", left: 534, top: SCREEN.y + SCREEN.h + 4, width: 12, height: 4, borderRadius: 2, background: EMBER, opacity: 0.85 }} />
    {/* screen */}
    <div style={{ position: "absolute", left: SCREEN.x, top: SCREEN.y, width: SCREEN.w, height: SCREEN.h, background: screenBg, overflow: "hidden", borderRadius: 4 }}>
      {children}
    </div>
  </div>
);

// ---- generic apps: invented, coloured tiles with a simple drawn glyph (no real logos) ----
export type App = { name: string; c: string; g: string };
export const APPS: App[] = [
  { name: "Films", c: RUST, g: "play" }, { name: "Music", c: "#2F7D6D", g: "note" }, { name: "Sport", c: "#3A5BA0", g: "ball" }, { name: "News", c: "#5B4B8A", g: "lines" },
  { name: "Kids", c: "#C9902A", g: "star" }, { name: "Games", c: "#8A3B5C", g: "pad" }, { name: "Radio", c: "#4E7A2E", g: "wave" }, { name: "Shop", c: "#9C5A2B", g: "bag" },
  { name: "Live", c: "#B23A3A", g: "dot" }, { name: "Pics", c: "#2B6F8F", g: "sun" }, { name: "Fit", c: "#6B6B2A", g: "bolt" }, { name: "Chef", c: "#7A4E3A", g: "heart" },
  { name: "Quiz", c: "#3E6E5A", g: "q" }, { name: "Trips", c: "#455D7A", g: "plane" }, { name: "Docs", c: "#6E4A7E", g: "lines" }, { name: "Store", c: "#A0522D", g: "bag" },
  { name: "Pods", c: "#2E6B6B", g: "wave" }, { name: "Clips", c: "#8B3A2E", g: "play" },
];

export const Glyph: React.FC<{ g: string; s: number; color?: string }> = ({ g, s, color = "#FFFFFF" }) => {
  const c = color;
  const body = (() => {
    switch (g) {
      case "play": return <path d="M8 5 L19 12 L8 19 Z" fill={c} />;
      case "note": return <><rect x="13" y="4" width="2.4" height="12" fill={c} /><circle cx="10.5" cy="16.5" r="3.4" fill={c} /><path d="M13 4 L19 6 L19 9 L13 7 Z" fill={c} /></>;
      case "ball": return <><circle cx="12" cy="12" r="7.5" fill="none" stroke={c} strokeWidth="2.4" /><path d="M12 7.5 L15.5 10 L14.2 14 L9.8 14 L8.5 10 Z" fill={c} /></>;
      case "lines": return <><rect x="5" y="6" width="14" height="2.6" rx="1" fill={c} /><rect x="5" y="10.7" width="14" height="2.6" rx="1" fill={c} /><rect x="5" y="15.4" width="9" height="2.6" rx="1" fill={c} /></>;
      case "star": return <path d="M12 3.5 L14.4 9 L20.3 9.4 L15.8 13.2 L17.2 19 L12 15.9 L6.8 19 L8.2 13.2 L3.7 9.4 L9.6 9 Z" fill={c} />;
      case "pad": return <><rect x="3.5" y="8" width="17" height="9" rx="4.5" fill={c} /><rect x="6.5" y="11.6" width="5" height="1.8" fill="#00000055" /><rect x="8.1" y="10" width="1.8" height="5" fill="#00000055" /><circle cx="16.5" cy="12.5" r="1.4" fill="#00000055" /></>;
      case "wave": return <path d="M3 12 Q6 5 9 12 T15 12 T21 12" fill="none" stroke={c} strokeWidth="2.6" strokeLinecap="round" />;
      case "bag": return <><rect x="5" y="9" width="14" height="11" rx="2" fill={c} /><path d="M9 9 Q9 4 12 4 Q15 4 15 9" fill="none" stroke={c} strokeWidth="2.2" /></>;
      case "dot": return <><circle cx="12" cy="12" r="4" fill={c} /><circle cx="12" cy="12" r="8" fill="none" stroke={c} strokeWidth="2" /></>;
      case "sun": return <><circle cx="12" cy="12" r="4.4" fill={c} />{[0, 45, 90, 135, 180, 225, 270, 315].map((a) => <rect key={a} x="11" y="3" width="2" height="3.2" fill={c} transform={`rotate(${a} 12 12)`} />)}</>;
      case "bolt": return <path d="M13.5 3 L6 13.5 L11 13.5 L9.5 21 L18 9.8 L12.8 9.8 Z" fill={c} />;
      case "heart": return <path d="M12 20 L4.5 12.5 A4.2 4.2 0 0 1 12 7 A4.2 4.2 0 0 1 19.5 12.5 Z" fill={c} />;
      case "q": return <><circle cx="12" cy="11" r="6.5" fill="none" stroke={c} strokeWidth="2.6" /><path d="M14.5 14.5 L18.5 19" stroke={c} strokeWidth="2.8" strokeLinecap="round" /></>;
      case "plane": return <path d="M3 13 L21 6 L17 18 L12.5 14.5 L10 19 L9.5 14 Z" fill={c} />;
      default: return <rect x="7" y="7" width="10" height="10" fill={c} />;
    }
  })();
  return <svg width={s} height={s} viewBox="0 0 24 24" style={{ display: "block" }}>{body}</svg>;
};

/** one app tile at (x, y, w, h) in screen px; label shown when the tile is big enough (font >= 34 px) */
export const AppTile: React.FC<{ app: App; x: number; y: number; w: number; h: number; s?: number; o?: number; rot?: number; label?: number; dark?: number; ring?: number }> =
  ({ app, x, y, w, h, s = 1, o = 1, rot = 0, label = 0, dark = 0, ring = 0 }) => {
  const r = Math.min(w, h) * 0.16;
  const gs = Math.min(w, h) * (label > 0 ? 0.42 : 0.56);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, borderRadius: r, background: app.c, opacity: o,
      transform: `rotate(${rot}deg) scale(${s})`, boxShadow: `${ring > 0 ? `0 0 0 ${5 * ring}px ${EMBER}, ` : ""}0 ${4 + 6 * dark}px ${10 + 10 * dark}px rgba(0,0,0,${0.25 + 0.25 * dark})`,
      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: h * 0.05, overflow: "hidden" }}>
      <Glyph g={app.g} s={gs} />
      {label > 0 && <div style={{ ...HEAVY, color: INK, fontSize: Math.max(34, Math.min(46, w * 0.16)), lineHeight: 1, opacity: label, letterSpacing: 0 }}>{app.name}</div>}
    </div>
  );
};

/** grid of n tiles in screen px: cols, tile w/h, gap, top-left origin; returns rects */
export const grid = (n: number, cols: number, w: number, h: number, gap: number, x0?: number, y0?: number) => {
  const rows = Math.ceil(n / cols);
  const gw = cols * w + (cols - 1) * gap, gh = rows * h + (rows - 1) * gap;
  const ox = x0 ?? (SCREEN.w - gw) / 2, oy = y0 ?? (SCREEN.h - gh) / 2;
  return Array.from({ length: n }, (_, i) => ({ x: ox + (i % cols) * (w + gap), y: oy + Math.floor(i / cols) * (h + gap), w, h }));
};
export type R = { x: number; y: number; w: number; h: number };
export const lerpR = (a: R, b: R, k: number): R => ({ x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k, w: a.w + (b.w - a.w) * k, h: a.h + (b.h - a.h) * k });
export const mixHex = (a: string, b: string, k: number) => {
  const p = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const A = p(a), B = p(b);
  return "#" + A.map((v, i) => Math.round(v + (B[i] - v) * clamp(k)).toString(16).padStart(2, "0")).join("");
};

/** the busy stock home ("how it was"): a big promo banner, then two rows of six small apps */
export const STOCK_BANNER: R = { x: 24, y: 20, w: 712, h: 150 };
export const STOCK_TILES = grid(12, 6, 104, 98, 17, 24, 190);
export const PromoBanner: React.FC<{ r: R; o?: number; s?: number }> = ({ r, o = 1, s = 1 }) => (
  <div style={{ position: "absolute", left: r.x, top: r.y, width: r.w, height: r.h, borderRadius: 14, opacity: o, transform: `scale(${s})`,
    background: `linear-gradient(100deg, ${RUST} 0%, #8A3B5C 55%, #3A5BA0 100%)`, overflow: "hidden" }}>
    <div style={{ position: "absolute", left: 30, top: 30, width: 260, height: 26, borderRadius: 8, background: "rgba(255,255,255,0.85)" }} />
    <div style={{ position: "absolute", left: 30, top: 70, width: 180, height: 18, borderRadius: 6, background: "rgba(255,255,255,0.55)" }} />
    <div style={{ position: "absolute", left: 30, top: 104, width: 120, height: 30, borderRadius: 15, background: INK }} />
    <div style={{ position: "absolute", right: 40, top: 20, width: 220, height: 110, borderRadius: 10, background: "rgba(0,0,0,0.22)" }} />
  </div>
);

export { TEAL, TEAL_D };

// ---- screen mode staging (VARIANTS 2026-12-11): the same TV, 1.17x, on a sideboard in the tall box; floor 1150, feet 1300 ----
export const TK = 1.17, TDX = 95 - 160 * TK, TDY = 400 - 300 * TK;
export type Stage = { scr: boolean; u: number; feet: number; floorY: number; box?: [number, number, number, number];
  M: (x: number, y: number) => [number, number] };          // M maps a split-frame point on the TV to the current frame
export const stageOf = (panel: any, uSplit = 8, uScr = 13): Stage => {
  const scr = panel?.mode === "screen";
  return scr ? { scr, u: uScr, feet: 1300, floorY: 1150, box: FULLBOX, M: (x, y) => [x * TK + TDX, y * TK + TDY] }
             : { scr, u: uSplit, feet: FEET, floorY: FLOOR_Y, M: (x, y) => [x, y] };
};
/** Room + (screen mode) sideboard + the TV, scaled in screen mode; children are the screen content (screen px) */
export const TvScene: React.FC<{ st: Stage; children?: React.ReactNode; screenBg?: string; glow?: number; shake?: number; over?: React.ReactNode }> = ({ st, children, screenBg, glow, shake, over }) => (
  <>
    <Room box={st.box} floorY={st.floorY} />
    {st.scr && (
      <div style={{ position: "absolute", left: 190, top: 948, width: 700, height: 204, borderRadius: "10px 10px 0 0", background: "#5A341E" }}>
        {[0, 1, 2].map((k) => <div key={k} style={{ position: "absolute", left: 20 + k * 225, top: 22, width: 210, height: 160, borderRadius: 8, background: "#6A3E24" }}>
          <div style={{ position: "absolute", left: 95, top: 70, width: 20, height: 8, borderRadius: 4, background: "#3E2414" }} /></div>)}
      </div>
    )}
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: st.scr ? `translate(${TDX}px, ${TDY}px) scale(${TK})` : undefined, transformOrigin: "0 0" }}>
      <TV screenBg={screenBg} glow={glow} shake={shake}>{children}</TV>
      {over}
    </div>
  </>
);
/** the dark four-tile design from s8 (KEEP Films, Music, News, Kids) */
export const FOUR = [0, 1, 3, 4];
export const L2W = grid(4, 2, 226, 176, 24, 136);
const Nothing: React.FC = () => null;
export default Nothing;
