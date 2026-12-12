// u94_v2_rewind (2026-12-11, clawd1211 v2 to v5, reel 94 s10_undo): "And if you change your mind, a single command puts everything
// back how it was". One beat, three devices (props.device), all rewinding the TV the same way as u94_undo (design un-builds,
// removed apps fly back, the promo banner lands on "back"), in split or screen mode (panel.box):
//   "tape"   VHS REWIND TAPE: a giant cassette pops out on "single"; Clawd leaps onto it on "command" and winds it back with a
//            giant pencil in the reel (the old school rewind), reels spinning backwards, VHS noise on the screen;
//   "clock"  TIME MACHINE (screen mode): a big clock-dial machine rolls in on "single"; he runs to its lever and yanks it on
//            "command"; the hands spin backwards and a time swirl covers the screen; it dings on "back";
//   "button" the UNDO button again, mirrored (props.side = -1: button on the left, he starts on the right) for v4.
// props: at, device, side?, changeAt, mindAt, btnAt, jumpAt, pressAt, putsAt, everyAt, backAt, howAt
import React from "react";
import { interpolate } from "remotion";
import { CustomProps } from "../../src/Section";
import { popT, HEAVY, INK, RUST, EMBER, TEAL_D } from "../../kit";
import { ClawdSprite, Dust, placeClawd, P, Seg } from "../_shared/clawd";
import { TvScene, stageOf, AppTile, APPS, SCREEN, grid, lerpR, mixHex, ramp, easeOut, ease, clamp, R, PromoBanner } from "./u94_room";

const LIGHT = "#DCE6E6", DARK = "#0F1418";
const L0 = grid(12, 6, 100, 88, 20), L1 = grid(6, 3, 214, 160, 22);
const KEEP = [0, 1, 3, 4];
const BANNER: R = { x: 24, y: 18, w: 712, h: 132 };
const STOCK = grid(18, 6, 104, 74, 17, 24, 164);

const Rewind: React.FC<CustomProps> = ({ t, props: p, panel }) => {
  const st = stageOf(panel, 8, 13);
  const SCR = st.scr, U = st.u, FEET = st.feet, dev: string = p.device ?? "tape", side = p.side ?? 1;
  const L2 = grid(4, 2, 226, 176, 24, side > 0 ? 136 : 170);
  const en = popT(t, p.at, 300, 16);
  // ---- geometry per device and mode (frame px) ----
  // tape: cassette box and the feet line on its top; clock: dial centre / radius, lever pivot; button: dome top
  const TAPE = SCR ? { x: 436, y: 1180, w: 400, h: 140 } : { x: 716, y: 694, w: 222, h: 92 };   // fixpass1211: was x 520 / 790
  const CLK = { cx: 720, cy: 1120, r: 170, px: 520, py: 1236 };
  const BX = side > 0 ? (SCR ? 735 : 885) : (SCR ? 345 : 195), BTOP = SCR ? 1196 : 698, BS = SCR ? 1.4 : 1;
  const CX = dev === "button" && side < 0 ? (SCR ? 760 : 880) : (SCR ? 250 : 180);
  const spot: [number, number] = dev === "tape" ? [TAPE.x + TAPE.w * 0.5, TAPE.y] : dev === "clock" ? [CLK.px - 120, FEET] : [BX, BTOP];
  // ---- rewind progress (same as u94_undo) ----
  const rw = t >= p.pressAt && t < p.backAt + 0.1;
  const unFour = ease(ramp(t, p.pressAt + 0.04, 0.14)), unBig = ease(ramp(t, p.pressAt + 0.18, 0.14)), unDark = ramp(t, p.pressAt + 0.3, 0.08);
  const toStock = ease(ramp(t, p.putsAt, 0.16));
  const tiles = APPS.slice(0, 12).map((app, i) => {
    let r: R, o = 1, s = 1;
    if (i < 6) { const four = KEEP.includes(i) ? L2[KEEP.indexOf(i)] : L1[i]; r = lerpR(lerpR(four, L1[i], unFour), L0[i], unBig); if (!KEEP.includes(i)) { o = unFour; s = 0.6 + 0.4 * unFour; } }
    else { r = lerpR({ ...L0[i], y: L0[i].y + 460 }, L0[i], unBig); o = unBig; }
    return { app, r: lerpR(r, STOCK[i], toStock), o, s, label: clamp(1 - unBig * 1.6) };
  });
  const FLY = [12, 13, 14, 15, 16, 17].map((slot, k) => ({ slot, app: APPS[12 + k], at: p.everyAt + k / 30, from: [[-40, 120], [820, -120], [-60, 360], [840, 380], [200, -140], [600, 500]][k] }));
  const bannerAt = p.backAt - 0.14;
  // ---- Clawd ----
  const toBox = (q: P): [number, number] => [q[0], q[1]];
  const D = dev === "button" && side < 0 ? -1 : 1;
  const track: Seg[] = [
    { t0: p.at, t1: p.changeAt, kind: "hold", to: [CX, FEET], mood: "smug", dir: D },
    { t0: p.changeAt, t1: p.mindAt, kind: "hold", to: [CX, FEET], mood: "worried", emote: "question", dir: D },
    { t0: p.mindAt, t1: p.jumpAt, kind: "hold", to: [CX, FEET], pose: "shrug" },
    dev === "clock" ? { t0: p.jumpAt, t1: p.pressAt, kind: "run", from: [CX, FEET], to: spot, dir: 1 }
                    : { t0: p.jumpAt, t1: p.pressAt, kind: "jump", from: [CX, FEET], to: spot, h: 150, stomp: true },
    { t0: p.pressAt, t1: p.backAt, kind: "hold", to: spot, ...(dev === "clock" ? { pose: "haul", dir: 1 } : dev === "tape" ? { pose: "haul", dir: -1, mood: "strain", emote: "sweat" } : { pose: "press", mood: "dizzy" }) } as Seg,
    { t0: p.pressAt, t1: p.pressAt + 0.3, kind: "fx", emote: "exclaim" },
    { t0: p.backAt, t1: p.howAt, kind: "hold", to: spot, pose: "hooray" },
    { t0: p.howAt, t1: p.howAt + 2, kind: "hold", to: spot, pose: "shrug", mood: "smug", emote: "none" },
  ];
  const cl = placeClawd(track, t, toBox);
  const pose = { ...cl.pose };
  if (dev === "button" && t >= p.pressAt + 0.12 && t < p.backAt) { pose.lx = Math.sin(t * 40) > 0 ? 1 : -1; }
  if (dev === "clock" && t >= p.pressAt && t < p.backAt) { pose.armR = "down"; }
  // ---- device state ----
  const dE = popT(t, p.btnAt, 340, 13);
  const press = t >= p.pressAt && t < p.pressAt + 0.14 ? Math.sin(Math.PI * (t - p.pressAt) / 0.14) : 0;
  const spin = rw ? -(t - p.pressAt) * 1400 : 0;                          // reels / clock hands, degrees, backwards
  const lever = dev === "clock" ? (t < p.pressAt ? 0 : t < p.backAt ? 1 : 1 - ramp(t, p.backAt, 0.2)) : 0;
  const fr = Math.round(t * 30);
  const jit = rw && dev !== "clock" ? ((fr * 37) % 7 - 3) * 3 : 0;
  const band = rw ? ((t - p.pressAt) * 900) % 520 - 60 : -999;
  const playK = t >= p.backAt + 0.1 ? 1 - ramp(t, p.backAt + 0.4, 0.15) : 0;
  const pencil = dev === "tape" && t >= p.pressAt - 0.02 && t < p.backAt + 0.05;
  const reel = (cx: number, cy: number, r: number, key: string) => (
    <div key={key} style={{ position: "absolute", left: cx - r, top: cy - r, width: 2 * r, height: 2 * r, borderRadius: r, background: "#EDE7DC", transform: `rotate(${spin}deg)` }}>
      {[0, 60, 120, 180, 240, 300].map((a) => <div key={a} style={{ position: "absolute", left: r - r * 0.12, top: r * 0.18, width: r * 0.24, height: r * 0.34, background: "#16181D", transform: `rotate(${a}deg)`, transformOrigin: `50% ${r * 0.82}px` }} />)}
      <div style={{ position: "absolute", left: r * 0.62, top: r * 0.62, width: r * 0.76, height: r * 0.76, borderRadius: r, background: "#16181D" }} />
    </div>
  );
  const RR = TAPE.h * 0.3, r1: [number, number] = [TAPE.x + TAPE.w * 0.3, TAPE.y + TAPE.h * 0.5], r2: [number, number] = [TAPE.x + TAPE.w * 0.7, TAPE.y + TAPE.h * 0.5];
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, opacity: Math.min(1, en * 2.5) }}>
      <TvScene st={st} screenBg={mixHex(DARK, LIGHT, unDark)} glow={press}>
        <div style={{ position: "absolute", left: 0, top: 0, width: SCREEN.w, height: SCREEN.h, transform: `translateX(${jit}px)` }}>
          {t >= bannerAt && (() => { const k = easeOut(ramp(t, bannerAt, 0.14)); return <PromoBanner r={{ ...BANNER, y: BANNER.y - 260 * (1 - k) }} />; })()}
          {tiles.map((q, i) => (q.o > 0.01 ? <AppTile key={i} app={q.app} x={q.r.x} y={q.r.y} w={q.r.w} h={q.r.h} o={q.o} s={q.s} label={q.label} dark={1 - unDark} /> : null))}
          {FLY.map((f, k) => {
            if (t < f.at) return null;
            const kk = easeOut(ramp(t, f.at, 0.16)), d = STOCK[f.slot];
            return <AppTile key={`f${k}`} app={f.app} x={f.from[0] + (d.x - f.from[0]) * kk} y={f.from[1] + (d.y - f.from[1]) * kk} w={d.w} h={d.h} rot={(1 - kk) * (k % 2 ? 40 : -40)} />;
          })}
        </div>
        {rw && dev !== "clock" && (
          <>
            <div style={{ position: "absolute", inset: 0, background: "repeating-linear-gradient(0deg, rgba(0,0,0,0.22) 0px, rgba(0,0,0,0.22) 2px, transparent 2px, transparent 5px)" }} />
            <div style={{ position: "absolute", left: 0, top: band, width: SCREEN.w, height: 46, background: "rgba(255,255,255,0.32)", filter: "blur(3px)" }} />
            <svg width="150" height="80" viewBox="0 0 30 16" style={{ position: "absolute", right: 30, top: 24, opacity: fr % 10 < 7 ? 1 : 0.3 }} shapeRendering="crispEdges">
              <path d="M14 0 L0 8 L14 16 Z" fill={INK} /><path d="M29 0 L15 8 L29 16 Z" fill={INK} />
            </svg>
          </>
        )}
        {rw && dev === "clock" && (
          <div style={{ position: "absolute", left: SCREEN.w / 2 - 560, top: SCREEN.h / 2 - 560, width: 1120, height: 1120, borderRadius: "50%", opacity: 0.55 * (1 - ramp(t, p.backAt - 0.1, 0.2)),
            background: `repeating-conic-gradient(from ${spin}deg, rgba(244,124,74,0.75) 0deg 14deg, rgba(11,26,32,0.0) 14deg 30deg)` }} />
        )}
        {playK > 0 && (
          <svg width="90" height="90" viewBox="0 0 16 16" style={{ position: "absolute", right: 30, top: 24, opacity: playK }} shapeRendering="crispEdges"><path d="M2 0 L16 8 L2 16 Z" fill={INK} /></svg>
        )}
      </TvScene>
      {/* ---- the device ---- */}
      {t >= p.btnAt && dev === "tape" && (
        <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: `scale(${interpolate(dE, [0, 1], [0.2, 1])})`, transformOrigin: `${TAPE.x + TAPE.w / 2}px ${TAPE.y + TAPE.h}px` }}>
          <div data-clawd="prop" style={{ position: "absolute", left: TAPE.x, top: TAPE.y, width: TAPE.w, height: TAPE.h, borderRadius: 12, background: "#16181D", boxShadow: "0 10px 22px rgba(0,0,0,0.45)" }}>
            <div style={{ position: "absolute", left: TAPE.w * 0.12, top: TAPE.h * 0.16, width: TAPE.w * 0.76, height: TAPE.h * 0.68, borderRadius: 8, background: "#2B2F36" }} />
            <div style={{ position: "absolute", left: TAPE.w * 0.36, top: TAPE.h * 0.36, width: TAPE.w * 0.28, height: TAPE.h * 0.28, background: "#3B2A20" }} />
          </div>
          {reel(r1[0], r1[1], RR, "a")}{reel(r2[0], r2[1], RR, "b")}
        </div>
      )}
      {t >= p.btnAt && dev === "clock" && (
        <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: `scale(${interpolate(dE, [0, 1], [0.2, 1])})`, transformOrigin: `${CLK.cx}px ${CLK.cy + CLK.r}px` }}>
          <div data-clawd="prop" style={{ position: "absolute", left: CLK.cx - CLK.r - 20, top: CLK.cy - CLK.r - 20, width: 2 * CLK.r + 40, height: 2 * CLK.r + 40, borderRadius: "50%", background: "#8A6A3A", boxShadow: "0 12px 26px rgba(0,0,0,0.45)" }} />
          <div style={{ position: "absolute", left: CLK.cx - CLK.r, top: CLK.cy - CLK.r, width: 2 * CLK.r, height: 2 * CLK.r, borderRadius: "50%", background: "#F1EBDD" }}>
            {Array.from({ length: 12 }, (_, k) => <div key={k} style={{ position: "absolute", left: CLK.r - 5, top: 10, width: 10, height: 26, background: TEAL_D, transform: `rotate(${k * 30}deg)`, transformOrigin: `5px ${CLK.r - 10}px` }} />)}
            <div style={{ position: "absolute", left: CLK.r - 7, top: CLK.r * 0.35, width: 14, height: CLK.r * 0.65, background: TEAL_D, transform: `rotate(${spin / 12}deg)`, transformOrigin: `7px ${CLK.r * 0.65}px` }} />
            <div style={{ position: "absolute", left: CLK.r - 5, top: CLK.r * 0.15, width: 10, height: CLK.r * 0.85, background: RUST, transform: `rotate(${spin}deg)`, transformOrigin: `5px ${CLK.r * 0.85}px` }} />
            <div style={{ position: "absolute", left: CLK.r - 16, top: CLK.r - 16, width: 32, height: 32, borderRadius: 16, background: TEAL_D }} />
          </div>
          {/* lever on the left side: pivot, arm and red knob; pulled down on "command" */}
          {(() => { const a = (-125 + 95 * lever) * Math.PI / 180, Lh = 150, kx = CLK.px + Lh * Math.cos(a), ky = CLK.py + Lh * Math.sin(a);
            return <>
              <svg width="1" height="1" style={{ position: "absolute", left: 0, top: 0, overflow: "visible", pointerEvents: "none" }}><line x1={CLK.px} y1={CLK.py} x2={kx} y2={ky} stroke="#3B4049" strokeWidth={16} strokeLinecap="round" /></svg>
              <div style={{ position: "absolute", left: CLK.px - 22, top: CLK.py - 22, width: 44, height: 44, borderRadius: 22, background: "#22252B" }} />
              <div data-clawd="prop" style={{ position: "absolute", left: kx - 26, top: ky - 26, width: 52, height: 52, borderRadius: 26, background: RUST, border: `5px solid ${TEAL_D}`, boxSizing: "border-box" }} />
            </>; })()}
        </div>
      )}
      {t >= p.btnAt && dev === "button" && (
        <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: `scale(${BS})`, transformOrigin: `${BX}px ${BTOP}px` }}>
          <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: `scale(${interpolate(dE, [0, 1], [0.2, 1])})`, transformOrigin: `${BX}px ${BTOP + 98}px` }}>
            <div data-clawd="prop" style={{ position: "absolute", left: BX - 125, top: BTOP + 34, width: 250, height: 64, borderRadius: "14px 14px 8px 8px", background: TEAL_D, boxShadow: "0 10px 20px rgba(0,0,0,0.45)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <div style={{ ...HEAVY, fontSize: 52, color: INK, letterSpacing: 2, lineHeight: 1 }}>UNDO</div>
            </div>
            <div style={{ position: "absolute", left: BX - 92, top: BTOP + 26 * press, width: 184, height: 34 - 26 * press, borderRadius: "92px 92px 8px 8px", background: RUST, boxShadow: press > 0 ? `0 0 0 ${10 * press}px rgba(244,124,74,0.5)` : "inset 0 -6px 0 rgba(0,0,0,0.25)" }} />
            <div style={{ position: "absolute", left: BX - 104, top: BTOP + 28, width: 208, height: 8, background: "#22252B" }} />
          </div>
        </div>
      )}
      <Dust track={track} t={t} toBox={toBox} u={U} />
      {cl.visible && <ClawdSprite x={cl.x} y={cl.y} gy={cl.gy} air={cl.air} u={U} pose={pose} id="u94_rewind" shadow={!(t >= p.pressAt && dev !== "clock")} />}
      {/* the giant pencil, jammed into the left reel and wound round */}
      {pencil && (() => {
        // a long pencil standing in the left reel, leaning out to the left so it reads beside him, wobbling as it winds
        const len = RR * 4.6, w = RR * 0.55, ang = -28 + 10 * Math.sin(spin * Math.PI / 180);
        return <div data-clawd="prop" style={{ position: "absolute", left: r1[0] - w / 2, top: r1[1] - len, width: w, height: len, transform: `rotate(${ang}deg)`, transformOrigin: "50% 100%" }}>
          <div style={{ position: "absolute", left: 0, top: 0, width: w, height: w * 0.9, background: "#E59AA0", borderRadius: "6px 6px 0 0" }} />
          <div style={{ position: "absolute", left: 0, top: w * 0.9, width: w, height: w * 0.4, background: "#B8BEC4" }} />
          <div style={{ position: "absolute", left: 0, top: w * 1.3, width: w, height: len - w * 1.3, background: "#F2C14E", boxShadow: `inset ${w * 0.3}px 0 0 #E0A93A` }} />
        </div>;
      })()}
    </div>
  );
};
export default Rewind;
