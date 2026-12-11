// u94_design (2026-12-11, clawd1211, reel 94 s8_design): "Or you just tell Claude what you want the design to look like in your
// own words". WORDS BECOME DESIGN. The living room TV shows a light, busy-ish home of 12 small apps. Clawd poofs in on "Or",
// and on "tell" a speech bubble types "dark, big tiles, just my 4 apps". Each phrase flies out of the bubble into the TV and
// becomes that exact change, piece by piece: "dark" lands on "design" (the screen goes dark), "big tiles" on "look" (six apps
// grow into a 3 x 2 grid of big labelled tiles, the rest slide away), "just my 4 apps" on "own" (two tiles poof, the four left
// reflow into a 2 x 2). On "words" the bubble is empty and he hoorays at his design (cause: it matches what he said).
// props: at, poofAt, tellAt, typeAt, fly [t, t, t] (throw times; each lands 0.12 s later), doneAt, cx?, u?
import React from "react";
import { interpolate } from "remotion";
import { CustomProps } from "../../src/Section";
import { popT, INK, RUST, EMBER, TEAL_D, BODY } from "../../kit";
import { ClawdSprite, Dust, placeClawd, P, Seg } from "../_shared/clawd";
import { Room, TV, AppTile, APPS, SCREEN, FEET, grid, lerpR, mixHex, ramp, easeOut, clamp, R } from "./u94_room";

const LIGHT = "#DCE6E6", DARK = "#0F1418";
const CHIPS = ["dark,", "big tiles,", "just my 4 apps"];
const FLY = 0.12;

const U94Design: React.FC<CustomProps> = ({ t, props: p }) => {
  const U = p.u ?? 8, CX = p.cx ?? 176;
  const fly: number[] = p.fly;
  const land = fly.map((f) => f + FLY);
  const en = popT(t, p.at, 300, 16);
  // ---- the screen states ----
  const kDark = ramp(t, land[0], 0.13);
  const kBig = easeOut(ramp(t, land[1], 0.2));
  const kFour = easeOut(ramp(t, land[2] + 0.06, 0.2));
  const L0 = grid(12, 6, 100, 88, 20);
  const L1 = grid(6, 3, 214, 160, 22);
  const L2 = grid(4, 2, 300, 176, 24, 760 - 624 - 34);
  const KEEP = [0, 1, 3, 4], DROP = [2, 5];                          // Films, Music / News, Kids stay; Sport and Games poof
  const tiles = APPS.slice(0, 12).map((app, i) => {
    let r: R = L0[i], o = 1, s = 1;
    if (i < 6) r = lerpR(L0[i], L1[i], kBig);
    else { r = { ...L0[i], y: L0[i].y + 460 * kBig }; o = 1 - kBig; }
    if (KEEP.includes(i)) r = lerpR(r, L2[KEEP.indexOf(i)], kFour);
    else if (DROP.includes(i)) { const k = ramp(t, land[2], 0.1); s = 1 + 0.25 * Math.sin(Math.PI * Math.min(1, k * 1.6)) - k; o = 1 - k; }
    const pulse = KEEP.includes(i) && t >= land[2] + 0.06 ? 1 + 0.04 * Math.max(0, 1 - (t - land[2] - 0.06) / 0.25) * Math.sin((t - land[2]) * 30) : 1;
    return { app, r, o, s: s * pulse, label: clamp(kBig * 1.4 - 0.3) };
  });
  // ---- the bubble ----
  const LH = 64, PADV = 24, BX = 66, BW = 470, BY = 300;
  const nChars = (k: number) => CHIPS.slice(0, k).reduce((a, c) => a + c.length + 1, 0);
  const typed = Math.max(0, Math.floor((t - p.typeAt) * 60));        // 2 chars per frame
  const gone = fly.map((f) => ramp(t, f, 0.1));
  const left = gone.reduce((a, g) => a + g, 0);
  const bE = popT(t, p.tellAt, 340, 14);
  const bubOut = ramp(t, fly[2] + 0.06, 0.1);
  const bTop = BY + left * LH, bBot = BY + 2 * PADV + 3 * LH;
  const bubbleOn = t >= p.tellAt && bubOut < 1;
  // ---- Clawd ----
  const toBox = (q: P): [number, number] => [q[0], q[1]];
  const track: Seg[] = [
    { t0: p.poofAt, t1: p.tellAt, kind: "hold", to: [CX, FEET], mood: "happy" },
    { t0: p.poofAt, t1: p.poofAt + 0.3, kind: "fx", emote: "exclaim" },
    { t0: p.tellAt, t1: p.doneAt, kind: "hold", to: [CX, FEET], mood: "excited" },
    { t0: p.doneAt, t1: p.doneAt + 2, kind: "hold", to: [CX, FEET], pose: "hooray", mood: "excited", emote: "sparkles" },
  ];
  const cl = placeClawd(track, t, toBox);
  const throwing = fly.findIndex((f) => t >= f - 0.04 && t < f + 0.14);
  const talking = t >= p.tellAt && t < fly[2] + 0.1;
  const pose = { ...cl.pose, lx: 1 };
  if (talking && throwing < 0) { const ph = Math.floor(t * 30 / 3) % 2; pose.mouth = ph ? "o" : "smile"; pose.mouthOpen = 1; pose.armR = "wave"; pose.armRy = ph ? -1 : 0; }
  if (throwing >= 0) { pose.armR = "fwd"; pose.armL = "up"; pose.lean = -6; pose.mouth = "o"; }
  const poofK = ramp(t, p.poofAt, 0.25);
  const cS = t < p.poofAt ? 0 : interpolate(popT(t, p.poofAt, 360, 13), [0, 1], [0.3, 1]);
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, opacity: Math.min(1, en * 2.5) }}>
      <Room />
      <TV screenBg={mixHex(LIGHT, DARK, kDark)} glow={kDark > 0 && kDark < 1 ? 1 - kDark : 0}>
        {/* a dark sweep from the landing point on "design" */}
        {kDark > 0 && kDark < 1 && <div style={{ position: "absolute", left: 380 - 600 * kDark, top: 214 - 600 * kDark, width: 1200 * kDark, height: 1200 * kDark, borderRadius: "50%", background: DARK }} />}
        {tiles.map((q, i) => (q.o > 0.01 ? <AppTile key={i} app={q.app} x={q.r.x} y={q.r.y} w={q.r.w} h={q.r.h} o={q.o} s={q.s} label={q.label} dark={kDark} /> : null))}
        {/* poof puffs where the two dropped apps were */}
        {DROP.map((i) => {
          const k = ramp(t, land[2], 0.3); if (k <= 0 || k >= 1) return null;
          const r = L1[i];
          return [0, 1, 2, 3, 4, 5].map((j) => {
            const a = j * Math.PI / 3, d = 30 + 70 * easeOut(k);
            return <div key={`${i}${j}`} style={{ position: "absolute", left: r.x + r.w / 2 + Math.cos(a) * d - 14, top: r.y + r.h / 2 + Math.sin(a) * d - 14, width: 28, height: 28, background: INK, opacity: 1 - k }} />;
          });
        })}
      </TV>
      {/* landing rings on the screen */}
      {land.map((l, i) => {
        const k = ramp(t, l, 0.22); if (k <= 0 || k >= 1) return null;
        const R0 = 40 + 160 * easeOut(k);
        return <div key={i} style={{ position: "absolute", left: 540 - R0, top: 514 - R0, width: 2 * R0, height: 2 * R0, borderRadius: "50%", border: `8px solid ${EMBER}`, opacity: 1 - k, boxSizing: "border-box" }} />;
      })}
      {/* the speech bubble */}
      {bubbleOn && (
        <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: `scale(${interpolate(bE, [0, 1], [0.4, 1]) * (1 - bubOut)})`, transformOrigin: `${CX + 40}px 610px`, opacity: Math.min(1, bE * 2) }}>
          <div style={{ position: "absolute", left: BX, top: bTop, width: BW, height: Math.max(0, bBot - bTop), borderRadius: 30, background: INK, boxShadow: "0 14px 30px rgba(0,0,0,0.4)" }} />
          <svg width="1080" height="1920" style={{ position: "absolute", left: 0, top: 0 }}>
            <path d={`M ${CX - 30} ${bBot - 2} L ${CX + 40} ${bBot - 2} L ${CX + 34} ${bBot + 58} Z`} fill={INK} />
          </svg>
          {CHIPS.map((c, i) => {
            if (gone[i] > 0) return null;
            const shown = c.slice(0, Math.max(0, Math.min(c.length, typed - nChars(i))));
            const caret = shown.length > 0 && shown.length < c.length;
            return (
              <div key={i} style={{ position: "absolute", left: BX + 30, top: BY + PADV + i * LH, height: LH, display: "flex", alignItems: "center", ...BODY, fontWeight: 800, fontSize: 48, color: TEAL_D, whiteSpace: "nowrap" }}>
                {shown}{caret && <span style={{ color: RUST }}>|</span>}
              </div>
            );
          })}
        </div>
      )}
      {/* the phrases in flight, bubble line -> screen centre */}
      {CHIPS.map((c, i) => {
        if (t < fly[i] || t >= land[i]) return null;
        const k = easeOut((t - fly[i]) / FLY);
        const x0 = BX + 30, y0 = BY + PADV + i * LH + LH / 2;
        const x = x0 + (420 - x0) * k, y = y0 + (514 - y0) * k - 80 * Math.sin(Math.PI * k);
        return (
          <div key={i} style={{ position: "absolute", left: x, top: y - 36, height: 72, padding: "0 22px", borderRadius: 36, background: RUST, display: "flex", alignItems: "center",
            ...BODY, fontWeight: 800, fontSize: 48, color: INK, whiteSpace: "nowrap", transform: `scale(${1 - 0.45 * k}) rotate(${-8 * k}deg)`, transformOrigin: "0% 50%", boxShadow: "0 10px 22px rgba(0,0,0,0.4)" }}>{c.replace(/,$/, "")}</div>
        );
      })}
      {/* Clawd: poofs in, talks, throws each phrase, hoorays */}
      {t >= p.poofAt && poofK < 1 && [0, 1, 2, 3, 4, 5].map((j) => {
        const a = j * Math.PI / 3, d = 30 + 66 * easeOut(poofK);
        return <div key={j} data-clawd="prop" style={{ position: "absolute", left: CX + Math.cos(a) * d - 16, top: FEET - 90 + Math.sin(a) * d * 0.7 - 16, width: 32, height: 32, background: INK, opacity: 1 - poofK }} />;
      })}
      <Dust track={track} t={t} toBox={toBox} u={U} />
      {cl.visible && t >= p.poofAt && (
        <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: `scale(${cS})`, transformOrigin: `${CX}px ${FEET}px` }}>
          <ClawdSprite x={cl.x} y={cl.y} gy={cl.gy} air={cl.air} u={U} pose={pose} id="u94_design" />
        </div>
      )}
    </div>
  );
};
export default U94Design;
