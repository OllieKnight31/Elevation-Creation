// u94_v3_paint (2026-12-11, clawd1211 v3, reel 94 s8_design; SCREEN mode only): "Or you just tell Claude what you want the design to
// look like in your own words". PAINT BY WORDS. The big TV shows a paint-by-numbers template where every region is labelled with
// a WORD instead of a number: the background says "dark", the four tile outlines say "big tile", the icon spots say "my app".
// Clawd grabs a long paint roller from the tray on "tell", loads it on "Claude", rolls the background dark on "design", rolls
// the four big tiles in colour on "look", dabs the four app icons and names in on "own", and raises the roller with a hooray
// on "words". props: at, tellAt, loadAt, darkAt, tilesAt, appsAt, doneAt
import React from "react";
import { CustomProps } from "../../src/Section";
import { popT, INK, TEAL_D, HEAVY, BODY } from "../../kit";
import { ClawdSprite, Dust, placeClawd, P, Seg } from "../_shared/clawd";
import { TvScene, stageOf, AppTile, APPS, Glyph, FOUR, L2W, TK, TDX, TDY, ramp, easeOut, ease } from "./u94_room";

const DARK = "#0F1418", PAPER = "#E9EEEC";
const SW = 0.3;                                   // one roller sweep across the screen

const U94Paint: React.FC<CustomProps> = ({ t, props: p, panel }) => {
  const st = stageOf(panel, 8, 12);
  const U = st.u, CX = 230, FEET = st.feet;
  const en = popT(t, p.at, 300, 16);
  // roller head position in SCREEN px (0..760 x 0..428), or null when it is in the tray
  const sweep = (a: number, y: number) => ({ x: -40 + 840 * ease(ramp(t, a, SW)), y });
  let head: { x: number; y: number } | null = null;
  if (t >= p.darkAt - 0.12 && t < p.darkAt + SW) head = t < p.darkAt ? { x: -40, y: 214 + 200 * (1 - ramp(t, p.darkAt - 0.12, 0.12)) } : sweep(p.darkAt, 214);
  else if (t >= p.darkAt + SW && t < p.tilesAt + SW) head = t < p.tilesAt ? { x: -40 + 840 * (1 - ramp(t, p.darkAt + SW, p.tilesAt - p.darkAt - SW)), y: 214 } : sweep(p.tilesAt, 214);
  else if (t >= p.tilesAt + SW && t < p.doneAt) {
    const k = Math.min(3, Math.floor((t - p.appsAt) / 0.06)); const r = L2W[FOUR[Math.max(0, k)] === undefined ? 0 : Math.max(0, k)];
    head = t < p.appsAt ? { x: 800, y: 214 } : { x: r.x + r.w / 2, y: r.y + r.h / 2 - 20 };
  }
  const darkX = t < p.darkAt ? -100 : sweep(p.darkAt, 0).x;
  const tileX = t < p.tilesAt ? -100 : sweep(p.tilesAt, 0).x;
  const toFrame = (x: number, y: number): [number, number] => [(160 + x) * TK + TDX, (300 + y) * TK + TDY];
  // ---- Clawd ----
  const toBox = (q: P): [number, number] => [q[0], q[1]];
  const track: Seg[] = [
    { t0: p.at, t1: p.tellAt, kind: "hold", to: [CX, FEET], mood: "happy", dir: 1 },
    { t0: p.tellAt, t1: p.tellAt + 0.3, kind: "fx", emote: "exclaim" },
    { t0: p.tellAt, t1: p.darkAt, kind: "hold", to: [CX, FEET], pose: "press", mood: "excited" },
    { t0: p.darkAt, t1: p.doneAt, kind: "hold", to: [CX, FEET], mood: "strain", emote: "sweat" },
    { t0: p.doneAt, t1: p.doneAt + 2, kind: "hold", to: [CX, FEET], pose: "hooray" },
  ];
  const cl = placeClawd(track, t, toBox);
  const pose = { ...cl.pose, lx: 1 };
  const held = t >= p.tellAt;
  if (held && t < p.doneAt) { pose.armR = "up"; pose.armL = "fwd"; }
  const hand: [number, number] = [cl.x + 11 * U, cl.y - 16 * U];
  const TRAY = { x: 470, y: 1250, w: 300, h: 64 };
  const trayHead: [number, number] = [TRAY.x + TRAY.w / 2, TRAY.y + 8];
  let hf: [number, number] = head ? toFrame(head.x, head.y + 34) : trayHead;
  if (t >= p.doneAt) hf = [hand[0] + 160, hand[1] - 330];
  const dip = t >= p.loadAt && t < p.darkAt - 0.12 ? Math.abs(Math.sin((t - p.loadAt) * 20)) * 10 : 0;
  hf = [Math.max(125, Math.min(955, hf[0])), hf[1] + dip];   // fixpass1211: the 150 px head never leaves the box
  const RW = 150, RH = 40;
  const loaded = t >= p.loadAt;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, opacity: Math.min(1, en * 2.5) }}>
      <TvScene st={st} screenBg={PAPER}>
        {/* template: dashed outlines and word labels */}
        <div style={{ position: "absolute", left: 18, top: 12, ...BODY, fontWeight: 800, fontSize: 34, color: "#8A9694" }}>dark</div>
        {L2W.map((r, i) => (
          <div key={i} style={{ position: "absolute", left: r.x, top: r.y, width: r.w, height: r.h, borderRadius: 26, border: "4px dashed #9AA6A4", boxSizing: "border-box",
            display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 6 }}>
            <div style={{ width: 64, height: 64, borderRadius: 32, border: "4px dashed #9AA6A4" }} />
            <div style={{ ...BODY, fontWeight: 800, fontSize: 30, color: "#8A9694" }}>{i === 0 ? "big tile" : "my app"}</div>
          </div>
        ))}
        {/* the dark coat, revealed behind the roller */}
        <div style={{ position: "absolute", left: 0, top: 0, width: Math.max(0, darkX), height: 428, background: DARK }} />
        {/* the four big tiles, rolled in colour */}
        {L2W.map((r, i) => {
          const vis = Math.max(0, Math.min(r.w, tileX - r.x));
          if (vis <= 0) return null;
          const app = APPS[FOUR[i]];
          const ic = popT(t, p.appsAt + i * 0.06, 360, 12);
          return (
            <div key={i} style={{ position: "absolute", left: r.x, top: r.y, width: vis, height: r.h, overflow: "hidden", borderRadius: 26 }}>
              <div style={{ position: "absolute", left: 0, top: 0, width: r.w, height: r.h, background: app.c, borderRadius: 26 }}>
                {t >= p.appsAt + i * 0.06 && (
                  <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 8, transform: `scale(${0.4 + 0.6 * ic})` }}>
                    <Glyph g={app.g} s={70} />
                    <div style={{ ...HEAVY, color: INK, fontSize: 40, lineHeight: 1, letterSpacing: 0 }}>{app.name}</div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </TvScene>
      {/* paint tray on the floor */}
      <div style={{ position: "absolute", left: TRAY.x, top: TRAY.y, width: TRAY.w, height: TRAY.h, borderRadius: "8px 8px 18px 18px", background: "#9AA3A6", boxShadow: "0 8px 16px rgba(0,0,0,0.35)" }}>
        <div style={{ position: "absolute", left: 14, top: 8, width: TRAY.w - 28, height: 26, borderRadius: 8, background: DARK }} />
      </div>
      {/* the roller: pole from his claw to the head */}
      {held && (() => {
        const x0 = Math.min(hand[0], hf[0]) - 10, y0 = Math.min(hand[1], hf[1]) - 10;
        return <svg data-clawd="prop" width={Math.abs(hf[0] - hand[0]) + 20} height={Math.abs(hf[1] - hand[1]) + 20} style={{ position: "absolute", left: x0, top: y0, overflow: "visible" }}>
          <line x1={hand[0] - x0} y1={hand[1] - y0} x2={hf[0] - x0} y2={hf[1] - y0} stroke="#3E2414" strokeWidth={14} strokeLinecap="round" /></svg>;
      })()}
      <div data-clawd={held ? "prop" : undefined} style={{ position: "absolute", left: hf[0] - RW / 2, top: hf[1] - RH, width: RW, height: RH, borderRadius: 14,
        background: loaded ? DARK : "#E6E1D8", border: "5px solid #2B3A40", boxSizing: "border-box" }} />
      <Dust track={track} t={t} toBox={toBox} u={U} />
      {cl.visible && <ClawdSprite x={cl.x} y={cl.y} gy={cl.gy} air={cl.air} u={U} pose={pose} id="u94_paint" />}
    </div>
  );
};
export default U94Paint;
