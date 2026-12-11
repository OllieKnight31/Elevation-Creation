// u94_undo (2026-12-11, clawd1211, reel 94 s10_undo): "And if you change your mind, a single command puts everything back how it
// was". UNDO. The TV still shows Clawd's dark four-tile design from s8_design. On "change" he looks at it unsure (worried, ?),
// shrugs on "mind". A big UNDO button pops up on the floor on "a single"; he leaps and SLAMS it on "command". The screen goes
// VHS: scanlines, tracking noise, a rewind mark, the picture jitters; the design un-builds in reverse (four tiles back to six,
// back to twelve small ones, dark back to light), he spins dizzy on the button; on "puts" the old tiles slide into the stock
// layout and on "everything" the removed apps fly back onto the TV from around the room, the promo banner last, landing on
// "back". The rewind clears to a play mark, he hoorays, and gives a smug shrug on "how".
// props: at, changeAt, mindAt, btnAt, jumpAt, pressAt, putsAt, everyAt, backAt, howAt, u?
import React from "react";
import { interpolate } from "remotion";
import { CustomProps } from "../../src/Section";
import { popT, HEAVY, INK, RUST, EMBER, TEAL_D } from "../../kit";
import { ClawdSprite, Dust, placeClawd, P, Seg } from "../_shared/clawd";
import { Room, FULLBOX, TV, AppTile, APPS, PANEL, SCREEN, FEET, grid, lerpR, mixHex, ramp, easeOut, ease, clamp, R, PromoBanner } from "./u94_room";

const LIGHT = "#DCE6E6", DARK = "#0F1418";
const L0 = grid(12, 6, 100, 88, 20), L1 = grid(6, 3, 214, 160, 22), L2 = grid(4, 2, 226, 176, 24, 136);   // fix1: narrower 2 x 2 between Clawd's floor spot and the button
const KEEP = [0, 1, 3, 4];
const BANNER: R = { x: 24, y: 18, w: 712, h: 132 };
const STOCK = grid(18, 6, 104, 74, 17, 24, 164);                       // 3 rows of six small apps under the banner
const BX0 = 885, BTOP0 = 698, PW = 250;   // fix1: a bigger button on the floor in front of the TV's right corner                                            // the UNDO button: centre x, dome top (feet line when on it)

const U94Undo: React.FC<CustomProps> = ({ t, props: p, panel }) => {
  // screen mode (VARIANTS 2026-12-11): the room fills the tall box, the TV scales up 1.17x on a sideboard, Clawd u 13, button 1.4x
  const SCR = panel?.mode === "screen";
  const U = SCR ? 13 : 8, BX = SCR ? 735 : BX0, BTOP = SCR ? 1196 : BTOP0, BS = SCR ? 1.4 : 1, FEET_ = SCR ? 1300 : FEET;
  const TK = 1.17, TDX = 95 - 160 * TK, TDY = 400 - 300 * TK;
  const en = popT(t, p.at, 300, 16);
  // ---- rewind progress ----
  const rw = t >= p.pressAt && t < p.backAt + 0.1;                     // VHS on
  const unFour = ease(ramp(t, p.pressAt + 0.04, 0.14));               // 4 -> 6
  const unBig = ease(ramp(t, p.pressAt + 0.18, 0.14));                // 6 -> 12 small
  const unDark = ramp(t, p.pressAt + 0.3, 0.08);                      // dark -> light
  const toStock = ease(ramp(t, p.putsAt, 0.16));                      // 12 small -> stock slots
  const tiles = APPS.slice(0, 12).map((app, i) => {
    let r: R, o = 1, s = 1;
    if (i < 6) {
      const four = KEEP.includes(i) ? L2[KEEP.indexOf(i)] : L1[i];       // s8's end: KEEP in the 2 x 2, Sport and Games gone
      r = lerpR(lerpR(four, L1[i], unFour), L0[i], unBig);
      if (!KEEP.includes(i)) { o = unFour; s = 0.6 + 0.4 * unFour; }
    } else { r = lerpR({ ...L0[i], y: L0[i].y + 460 }, L0[i], unBig); o = unBig; }
    return { app, r: lerpR(r, STOCK[i], toStock), o, s, label: clamp(1 - unBig * 1.6) };
  });
  const FLY = [12, 13, 14, 15, 16, 17].map((slot, k) => ({ slot, app: APPS[12 + k], at: p.everyAt + k / 30, from: [[-40, 120], [820, -120], [-60, 360], [840, 380], [200, -140], [600, 500]][k] }));
  const bannerAt = p.backAt - 0.14;
  // ---- Clawd ----
  const toBox = (q: P): [number, number] => [q[0], q[1]];
  const CX = SCR ? 250 : 180;
  const track: Seg[] = [
    { t0: p.at, t1: p.changeAt, kind: "hold", to: [CX, FEET_], mood: "smug", dir: 1 },
    { t0: p.changeAt, t1: p.mindAt, kind: "hold", to: [CX, FEET_], mood: "worried", emote: "question", dir: 1 },
    { t0: p.mindAt, t1: p.jumpAt, kind: "hold", to: [CX, FEET_], pose: "shrug" },
    { t0: p.jumpAt, t1: p.pressAt, kind: "jump", from: [CX, FEET_], to: [BX, BTOP], h: 150, stomp: true },
    { t0: p.pressAt, t1: p.backAt, kind: "hold", to: [BX, BTOP], mood: "dizzy", pose: "press" },
    { t0: p.pressAt, t1: p.pressAt + 0.3, kind: "fx", emote: "exclaim" },
    { t0: p.backAt, t1: p.howAt, kind: "hold", to: [BX, BTOP], pose: "hooray" },
    { t0: p.howAt, t1: p.howAt + 2, kind: "hold", to: [BX, BTOP], pose: "shrug", mood: "smug", emote: "none" },
  ];
  const cl = placeClawd(track, t, toBox);
  const pose = { ...cl.pose };
  if (t >= p.pressAt + 0.12 && t < p.backAt) { pose.lx = Math.sin(t * 40) > 0 ? 1 : -1; pose.lean = Math.sin(t * 40) * 6; }   // spun round by the rewind
  // ---- button ----
  const bE = popT(t, p.btnAt, 340, 13);
  const press = t >= p.pressAt && t < p.pressAt + 0.14 ? Math.sin(Math.PI * (t - p.pressAt) / 0.14) : 0;
  // ---- VHS ----
  const fr = Math.round(t * 30);
  const jit = rw ? ((fr * 37) % 7 - 3) * 3 : 0;
  const band = rw ? ((t - p.pressAt) * 900) % 520 - 60 : -999;
  const playK = t >= p.backAt + 0.1 ? 1 - ramp(t, p.backAt + 0.4, 0.15) : 0;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, opacity: Math.min(1, en * 2.5) }}>
      <Room box={SCR ? FULLBOX : undefined} floorY={SCR ? 1150 : undefined} />
      {SCR && (
        <div style={{ position: "absolute", left: 190, top: 948, width: 700, height: 204, borderRadius: "10px 10px 0 0", background: "#5A341E", boxShadow: "0 -4px 0 #6A3E24 inset" }}>
          {[0, 1, 2].map((k) => <div key={k} style={{ position: "absolute", left: 20 + k * 225, top: 22, width: 210, height: 160, borderRadius: 8, background: "#6A3E24" }}>
            <div style={{ position: "absolute", left: 95, top: 70, width: 20, height: 8, borderRadius: 4, background: "#3E2414" }} /></div>)}
        </div>
      )}
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: SCR ? `translate(${TDX}px, ${TDY}px) scale(${TK})` : undefined, transformOrigin: "0 0" }}>
      <TV screenBg={mixHex(DARK, LIGHT, unDark)} glow={press}>
        <div style={{ position: "absolute", left: 0, top: 0, width: SCREEN.w, height: SCREEN.h, transform: `translateX(${jit}px)` }}>
          {/* the promo banner, flying back last */}
          {t >= bannerAt && (() => {
            const k = easeOut(ramp(t, bannerAt, 0.14));
            const r = { ...BANNER, y: BANNER.y - 260 * (1 - k) };
            return <PromoBanner r={r} />;
          })()}
          {tiles.map((q, i) => (q.o > 0.01 ? <AppTile key={i} app={q.app} x={q.r.x} y={q.r.y} w={q.r.w} h={q.r.h} o={q.o} s={q.s} label={q.label} dark={1 - unDark} /> : null))}
          {FLY.map((f, k) => {
            if (t < f.at) return null;
            const kk = easeOut(ramp(t, f.at, 0.16)), d = STOCK[f.slot];
            const x = f.from[0] + (d.x - f.from[0]) * kk, y = f.from[1] + (d.y - f.from[1]) * kk;
            return <AppTile key={`f${k}`} app={f.app} x={x} y={y} w={d.w} h={d.h} rot={(1 - kk) * (k % 2 ? 40 : -40)} />;
          })}
        </div>
        {/* VHS overlay */}
        {rw && (
          <>
            <div style={{ position: "absolute", inset: 0, background: "repeating-linear-gradient(0deg, rgba(0,0,0,0.22) 0px, rgba(0,0,0,0.22) 2px, transparent 2px, transparent 5px)" }} />
            <div style={{ position: "absolute", left: 0, top: band, width: SCREEN.w, height: 46, background: "rgba(255,255,255,0.32)", filter: "blur(3px)" }} />
            <div style={{ position: "absolute", left: 0, top: (band + 230) % 470, width: SCREEN.w, height: 14, background: "rgba(244,124,74,0.35)" }} />
            <svg width="150" height="80" viewBox="0 0 30 16" style={{ position: "absolute", right: 30, top: 24, opacity: fr % 10 < 7 ? 1 : 0.3 }} shapeRendering="crispEdges">
              <path d="M14 0 L0 8 L14 16 Z" fill={INK} /><path d="M29 0 L15 8 L29 16 Z" fill={INK} />
            </svg>
          </>
        )}
        {playK > 0 && (
          <svg width="90" height="90" viewBox="0 0 16 16" style={{ position: "absolute", right: 30, top: 24, opacity: playK }} shapeRendering="crispEdges">
            <path d="M2 0 L16 8 L2 16 Z" fill={INK} />
          </svg>
        )}
      </TV>
      </div>
      {/* press ring */}
      {t >= p.pressAt && t < p.pressAt + 0.3 && (() => {
        const c = (t - p.pressAt) / 0.3, R0 = 60 + 80 * easeOut(c);
        return <div style={{ position: "absolute", left: BX - R0, top: BTOP + 14 - R0 * 0.22, width: 2 * R0, height: R0 * 0.44, borderRadius: "50%", border: `8px solid ${EMBER}`, opacity: 1 - c, boxSizing: "border-box" }} />;
      })()}
      {/* the UNDO button */}
      {t >= p.btnAt && (
        <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: `scale(${BS})`, transformOrigin: `${BX}px ${BTOP}px` }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: `scale(${interpolate(bE, [0, 1], [0.2, 1])})`, transformOrigin: `${BX}px ${BTOP + 98}px` }}>
          <div data-clawd="prop" style={{ position: "absolute", left: BX - PW / 2, top: BTOP + 34, width: PW, height: 64, borderRadius: "14px 14px 8px 8px", background: TEAL_D,
            boxShadow: "0 10px 20px rgba(0,0,0,0.45)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ ...HEAVY, fontSize: 52, color: INK, letterSpacing: 2, lineHeight: 1 }}>UNDO</div>
          </div>
          <div style={{ position: "absolute", left: BX - 92, top: BTOP + 26 * press, width: 184, height: 34 - 26 * press, borderRadius: "92px 92px 8px 8px", background: RUST,
            boxShadow: press > 0 ? `0 0 0 ${10 * press}px rgba(244,124,74,0.5)` : "inset 0 -6px 0 rgba(0,0,0,0.25)" }} />
          <div style={{ position: "absolute", left: BX - 104, top: BTOP + 28, width: 208, height: 8, background: "#22252B" }} />
        </div>
        </div>
      )}
      <Dust track={track} t={t} toBox={toBox} u={U} />
      {cl.visible && <ClawdSprite x={cl.x} y={cl.y} gy={cl.gy} air={cl.air} u={U} pose={pose} id="u94_undo" shadow={!(t >= p.pressAt)} />}
    </div>
  );
};
export default U94Undo;
