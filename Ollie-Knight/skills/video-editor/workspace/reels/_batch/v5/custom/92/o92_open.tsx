// o92_open (2026-12-11, clawd1211; variants v1 to v5 + screen mode): reel 92's OPEN (0 to 12.93 s), Clawd-led. Times are output
// seconds of the open (work/92/sample_v5/build/whisper_words.json). Mounted by work/92/sample_v5/src/Sample.tsx as <OpenScene t v/>
// (open92_looks.sh passes {"variant": k}); the default export is the same scene as a v5 custom beat for the bounds check.
// Ollie's picks (v1, re-staged in v4):
//  A  0.00 to 2.38  LOCKPICK BEFORE LAUNCH: hoodie Clawd picks the house's lock while PUBLISH counts down; lock pops on "even",
//                   the rocket fires on "publish" and lifts on "it".
//  A2 2.38 to 3.98  three skill badges pop on "three" / "skills"; hoodie Clawd presents them.
//  B  3.98 to 7.29  BLINKERS + BURGLAR: builder Clawd stacks a brick row on every word, roof on "would"; blinkers on "never"; a
//                   shadow burglar sneaks in behind on "checks", looms on "attacker's", eyes glint on "eyes".
//  C1 7.29 to 8.75  "1" on "First one"; zips into Claude Red on "Claude", fist pump + name on "Red".
//  C2 8.75 to 10.33 hooray on "gives"; teammates jump in on "red team"; goggles down on "mindset".
//  C3 10.33 to ...  PAID TO BREAK IN: boss hands a BREAK IN cheque on "pay"; dash on "break"; lasers on "into"; flip through on
//                   "their own"; vault on "systems". Continues in s3 (o92_attacker): eyes glow red on "attacker".
// v2 / v3 options: custom/92/o92_v2_scenes.tsx (heist, two glasses, abseil) and o92_v3_scenes.tsx (crash test, back door, mind swap).
// Screen mode (face dropped, x 35..1045, y 220..1470): OPEN_FACES[v] lists the ranges; scenes lay out from lay(F).
import React from "react";
import { CustomProps } from "../../src/Section";
import { Seg } from "../_shared/clawd";
import { Actor, PixelHouse, Rocket, Countdown, Medallion, Vault, Lasers, Cheque, Plaque, Ground, Floor, lay, pop, punch, clamp, easeOut, STEEL } from "./o92_world";
import { SceneHeist, SceneGlasses, SceneAbseil } from "./o92_v2_scenes";
import { SceneCrash, SceneBackDoor, SceneMindC2, ScenePlan } from "./o92_v3_scenes";

// ---------------------------------------------------------------- A: lockpick before launch (F screen, M mirrored, drop entrance)
const LOCK_TAPS = [0.42, 0.54, 0.66, 0.78, 0.9, 1.0, 1.08, 1.16, 1.24, 1.32, 1.4];
const SceneA: React.FC<{ t: number; F: boolean; M?: boolean; drop?: boolean }> = ({ t, F, M = false, drop = false }) => {
  const L = lay(F), G = L.G;
  const P = F ? { HX: 75, U: 15, cx: 440, cu: 13, bx: 380, by: 300, bk: 1.45, rx: 820, rU: 13, run: 150 }
              : { HX: 110, U: 11, cx: 395, cu: 9, bx: 500, by: 470, bk: 1, rx: 870, rU: 10, run: 195 };
  const X = (x: number) => (M ? 1080 - x : x), sg = M ? 1 : -1;   // sg: direction from Clawd to the house
  const hl = M ? 1080 - P.HX - 28 * P.U : P.HX, cx = X(P.cx), bl = M ? 1080 - P.bx - 230 * P.bk : P.bx;
  const tap = LOCK_TAPS.filter((a) => a <= t).pop();
  const wob = tap !== undefined && t < 1.44 ? Math.exp(-(t - tap) * 30) * Math.sin((t - tap) * 70) : 0;
  const lockOpen = clamp((t - 1.44) / 0.1), door = clamp((t - 1.5) / 0.2);
  const lift = t > 1.86 ? Math.pow((t - 1.86) / 0.45, 2) * (F ? 1300 : 700) : 0;
  const enter: Seg = drop ? { t0: 0, t1: 0.3, kind: "jump", from: [cx, G - 240], to: [cx, G], h: 10 }
                          : { t0: 0, t1: 0.36, kind: "run", from: [X(P.cx - P.run), G], to: [cx, G], dir: -sg };
  const track: Seg[] = [
    enter,
    { t0: drop ? 0.3 : 0.36, t1: 0.96, kind: "hold", pose: "type", to: [cx, G], taps: LOCK_TAPS, mood: "smug" },
    { t0: 0.96, t1: 1.44, kind: "hold", pose: "type", to: [cx, G], taps: LOCK_TAPS, mood: "worried", emote: "sweat" },
    { t0: 1.44, t1: 1.84, kind: "hold", pose: "hooray", to: [cx, G] },
    { t0: 1.44, t1: 1.74, kind: "fx", emote: "exclaim" },
    { t0: 1.84, t1: 2.4, kind: "hold", pose: "fistpump", to: [cx, G], dir: -sg, mood: "excited" },
  ];
  const lockX = hl + 14.5 * P.U, lockY = G - 28 * P.U + 21.4 * P.U;
  return (
    <>
      <Floor F={F} />
      <PixelHouse x={hl} y={G} U={P.U} door={door} lockOpen={lockOpen} lockWob={wob} plaque="YOUR APP" plaqueP={pop(t, 0.64, 300, 14)} plaquePunch={punch(t, 0.66)} id="app" />
      <div style={{ position: "absolute", left: bl, top: P.by, transform: `scale(${P.bk})`, transformOrigin: "0 0" }}>
        <Countdown x={0} y={0} w={230} t={t} steps={[[0, "5"], [0.42, "4"], [0.96, "3"], [1.28, "2"], [1.6, "1"]]} flashAt={1.6} />
      </div>
      <Rocket x={X(P.rx)} y={G} U={P.rU} t={t} lit={t >= 1.6 ? clamp((t - 1.6) / 0.15) : 0} lift={lift} tag={lift < 4} shake={t >= 1.6 && t < 1.86 ? 3 : 0} />
      <Actor t={t} track={track} u={P.cu} id="hacker" cos={{ kind: "hoodie" }} over={(p) => { if (t >= 0.3 && t < 1.44) p.lx = sg; }}>
        {() => t >= 0.3 && t < 1.5 ? (
          <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", pointerEvents: "none" }}>
            <line data-clawd="prop" data-clawd-id="pick" x1={cx + sg * 11 * P.cu} y1={G - 10 * P.cu + wob * 3} x2={lockX} y2={lockY + wob * 3} stroke={STEEL} strokeWidth={P.U * 0.55} strokeLinecap="round" />
          </svg>
        ) : null}
      </Actor>
    </>
  );
};

// ---------------------------------------------------------------- A2: three skills (out panel to y 1014, or screen)
export const SceneA2: React.FC<{ t: number; F: boolean }> = ({ t, F }) => {
  const P = F ? { D: 310, CY: 560, bu: 10, fo: 120, hu: 14, hG: 1320 } : { D: 270, CY: 480, bu: 8, fo: 100, hu: 10, hG: 990 };
  const { D, CY } = P, feet = D / 2 + P.fo;
  const badge = (cx: number, at: number, kind: string, n: string, track: Seg[]) => (
    <Medallion cx={cx} cy={CY} d={D} p={pop(t, at, 300, 12)} n={n} id={"badge-" + kind}>
      <Actor t={t} track={track} u={P.bu} id={"b-" + kind} cos={{ kind }} />
    </Medallion>
  );
  const hx = 540, hk: Seg[] = [
    { t0: 2.38, t1: 2.56, kind: "jump", from: [hx, P.hG], to: [hx, P.hG], h: 70 },
    { t0: 2.56, t1: 3.02, kind: "hold", pose: "hooray", to: [hx, P.hG] },
    { t0: 3.02, t1: 3.7, kind: "hold", pose: "fistpump", to: [hx, P.hG], dir: -1, mood: "excited" },
    { t0: 3.7, t1: 4.0, kind: "hold", pose: "fistpump", to: [hx, P.hG], dir: 1, mood: "excited", emote: "sparkles" },
  ];
  return (
    <>
      {F ? <Floor F /> : <Ground y={990} x0={48} x1={1032} y1={1014} color="rgba(5,14,18,0.35)" />}
      {badge(F ? 230 : 215, 2.56, "red", "1", [{ t0: 2.56, t1: 3.02, kind: "hold", pose: "fistpump", to: [D / 2, feet], dir: 1, mood: "excited" }, { t0: 3.02, t1: 4, kind: "hold", pose: "hooray", to: [D / 2, feet] }])}
      {badge(540, 2.66, "detective", "2", [{ t0: 2.66, t1: 3.02, kind: "hold", to: [D / 2, feet], mood: "smug" }, { t0: 3.02, t1: 4, kind: "hold", pose: "hooray", to: [D / 2, feet] }])}
      {badge(F ? 850 : 865, 2.77, "raptor", "3", [{ t0: 2.77, t1: 3.02, kind: "hold", pose: "stomp", to: [D / 2, feet] }, { t0: 3.02, t1: 4, kind: "hold", pose: "hooray", to: [D / 2, feet] }])}
      <Actor t={t} track={hk} u={P.hu} id="hacker" cos={{ kind: "hoodie" }} />
    </>
  );
};

// ---------------------------------------------------------------- B: blinkers + burglar
export const BRICK_BEATS = [4.26, 4.5, 4.68, 4.8, 4.98, 5.12, 5.24];
const LATE_SHOVES = [6.04, 6.4, 6.76, 7.12];
const SceneB: React.FC<{ t: number; F: boolean; M?: boolean }> = ({ t, F, M = false }) => {
  const L = lay(F), G = L.G;
  const P = F ? { HX: 70, U: 16, bx: 610, bu: 12, k0: 760, k1: 740, ku: 14 } : { HX: 110, U: 13, bx: 610, bu: 9, k0: 895, k1: 810, ku: 9 };
  const X = (x: number) => (M ? 1080 - x : x), sg = M ? 1 : -1;
  const n = BRICK_BEATS.filter((a) => a <= t).length, last = BRICK_BEATS[n - 1] ?? 0;
  const rows = 2 + n, rowDrop = n ? clamp((t - last) / 0.12) : 1;
  const roof = clamp((t - 5.46) / 0.14), blink = clamp((t - 5.84) / 0.1);
  const hl = M ? 1080 - P.HX - 28 * P.U : P.HX, bx = X(P.bx);
  const builder: Seg[] = [
    { t0: 3.98, t1: 5.46, kind: "hold", pose: "heave", to: [bx, G], shoves: BRICK_BEATS, mood: "happy" },
    { t0: 5.46, t1: 5.84, kind: "hold", pose: "hooray", to: [bx, G] },
    { t0: 5.84, t1: 7.3, kind: "hold", pose: "heave", to: [bx, G], shoves: LATE_SHOVES, mood: "happy" },
    { t0: 6.6, t1: 7.3, kind: "fx", emote: "hearts" },
  ];
  const burglar: Seg[] = [
    { t0: 6.0, t1: 6.42, kind: "run", from: [X(P.k0), G], to: [X(P.k1), G], dir: sg },
    { t0: 6.42, t1: 7.3, kind: "hold", to: [X(P.k1), G], mood: "smug" },
  ];
  const carrying = t < 5.46 || t >= 5.84;
  return (
    <>
      <Floor F={F} />
      <PixelHouse x={hl} y={G} U={P.U} rows={rows} rowDrop={rowDrop} roof={roof} plaque="YOUR APP" plaqueP={pop(t, 5.3, 300, 14)} id="app" />
      {F && t >= 6.5 && <Actor t={t} track={[{ t0: 6.5, t1: 7.3, kind: "hold", to: [560, G], mood: "smug" }]} u={24} id="bigshadow" shadowMan={1} opacity={0.42 * clamp((t - 6.5) / 0.12)}
        cos={[{ kind: "beanie" }, { kind: "none", glow: t >= 7.0 ? clamp((t - 7.0) / 0.06) : 0, glowC: "#FFFFFF" }]} over={(p) => { p.armL = "high"; p.armR = "high"; p.sy *= 0.9 + 0.1 * clamp((t - 6.5) / 0.2); }} />}
      {t >= 6.0 && <Actor t={t} track={burglar} u={P.ku} id="burglar" shadowMan={1} cos={[{ kind: "beanie" }, { kind: "none", glow: t >= 7.0 ? clamp((t - 7.0) / 0.06) : 0, glowC: "#FFFFFF" }]}
        opacity={clamp((t - 6.0) / 0.12)}
        over={(p) => { p.lx = sg; if (t >= 6.56) { p.armL = "high"; p.armR = "high"; p.dy = -1; p.sy *= 1.06; } }} />}
      <Actor t={t} track={builder} u={P.bu} id="builder" cos={{ kind: "builder", hat: clamp((t - 4.16) / 0.14), blinkers: blink }} over={(p) => { p.lx = sg; }}>
        {(x, y, p) => carrying ? (
          <div data-clawd="prop" data-clawd-id="brick" style={{ position: "absolute", left: x - 4.4 * P.bu, top: y - 22 * P.bu + p.dy * P.bu - 2 + (p.armLy ?? 0) * P.bu, width: 8.8 * P.bu, height: 3.8 * P.bu,
            background: "#C7643F", borderTop: `${P.bu * 0.66}px solid #D9784F`, boxSizing: "border-box" }} />
        ) : null}
      </Actor>
    </>
  );
};

// ---------------------------------------------------------------- C1 / C2: Claude Red
export const SceneC1: React.FC<{ t: number; alt?: boolean }> = ({ t, alt = false }) => {
  const G = 800, zip = clamp((t - 7.96) / 0.26);
  const hx = alt ? 330 : 540, hu = alt ? 15 : 13;
  const tr: Seg[] = [
    { t0: 7.29, t1: 7.58, kind: "hold", to: [hx, G] },
    { t0: 7.58, t1: 7.96, kind: "hold", pose: "fistpump", to: [hx, G], dir: -1 },
    { t0: 7.96, t1: 8.22, kind: "hold", to: [hx, G], mood: "wide" },
    { t0: 8.22, t1: 8.8, kind: "hold", pose: "fistpump", to: [hx, G], dir: 1, mood: "excited", emote: "sparkles" },
  ];
  return (
    <>
      <Ground y={G} />
      <Plaque x={alt ? 800 : 170} y={alt ? 380 : 340} text="1" size={alt ? 130 : 110} p={pop(t, 7.48, 320, 12)} id="one" bg="#B5451B" />
      <Plaque x={alt ? 755 : 640} y={alt ? 560 : 340} text="CLAUDE RED" size={alt ? 60 : 70} p={pop(t, 8.2, 320, 13)} punchS={punch(t, 8.24)} id="redname" bg="#C8262C" />
      <Actor t={t} track={tr} u={hu} id="red" cos={{ kind: "red", zip }} over={(p) => { if (zip > 0 && zip < 1) p.sy *= 1 + 0.05 * Math.sin(zip * 12); }} />
    </>
  );
};

const SceneC2: React.FC<{ t: number; F: boolean }> = ({ t, F }) => {
  const L = lay(F), G = L.G, gog = clamp((t - 9.82) / 0.14);
  const P = F ? { hx: 520, hG: 1130, hu: 15, mu: 11, ml: 190, mr: 790, py: 390, ps: 90 } : { hx: 540, hG: G, hu: 12, mu: 9, ml: 215, mr: 865, py: 320, ps: 70 };
  const hero: Seg[] = [
    { t0: 8.75, t1: 8.88, kind: "hold", to: [P.hx, P.hG], mood: "excited" },
    { t0: 8.88, t1: 9.44, kind: "hold", pose: "hooray", to: [P.hx, P.hG] },
    { t0: 9.44, t1: 9.82, kind: "hold", pose: "fistpump", to: [P.hx, P.hG], dir: 1, mood: "excited" },
    { t0: 9.82, t1: 10.4, kind: "hold", to: [P.hx, P.hG], mood: "smug" },
  ];
  const mate = (x: number, at: number): Seg[] => [
    { t0: at, t1: at + 0.24, kind: "jump", from: [x, G - (F ? 420 : 240)], to: [x, G], h: 20 },
    { t0: at + 0.24, t1: 9.82, kind: "hold", pose: "fistpump", to: [x, G], dir: x < 540 ? 1 : -1, mood: "excited" },
    { t0: 9.82, t1: 10.4, kind: "hold", to: [x, G], mood: "smug" },
  ];
  return (
    <>
      <Floor F={F} />
      {F && <div data-clawd="prop" data-clawd-id="podium" style={{ position: "absolute", left: P.hx - 170, top: P.hG, width: 340, height: G - P.hG, background: "#C8262C", borderTop: "10px solid #E0484D", boxSizing: "border-box" }} />}
      <Plaque x={540} y={P.py} text="RED TEAM" size={P.ps} p={pop(t, 9.44, 320, 13)} punchS={punch(t, 9.62)} id="redteam" bg="#C8262C" />
      {t >= 9.4 && <Actor t={t} track={mate(P.ml, 9.4)} u={P.mu} id="mateL" cos={{ kind: "red" }} goggles={gog} />}
      {t >= 9.48 && <Actor t={t} track={mate(P.mr, 9.48)} u={P.mu} id="mateR" cos={{ kind: "red" }} goggles={gog} />}
      <Actor t={t} track={hero} u={P.hu} id="red" cos={{ kind: "red" }} goggles={gog} />
    </>
  );
};

// ---------------------------------------------------------------- C3 + s3 first half: the firm, the cheque, the lasers, the vault
export const VaultScene: React.FC<{ t: number; F?: boolean; M?: boolean }> = ({ t, F = false, M = false }) => {
  const L = lay(F), G = L.G;
  const X = (x: number) => (M ? 1080 - x : x), sg = M ? -1 : 1;    // sg: direction Red travels (toward the vault)
  const P = F
    ? { firm: [380, 580, 560], vx: 660, vy: 980, vr: 220, sign: [560, 580, 64], lz: [300, 380, 1000], ru: 12, r0: 190, r1: 200, r2: 520, r3: 600, bx: 860, bG: 580, bu: 10 }
    : { firm: [600, 300, 420], vx: 820, vy: 600, vr: 150, sign: [820, 300, 52], lz: [530, 610, 560], ru: 10, r0: 400, r1: 455, r2: 655, r3: 760, bx: 195, bG: G, bu: 9 };
  const dialShoves = [12.98, 13.26, 13.46, 13.6, 13.8, 14.0];
  const dial = dialShoves.filter((a) => a <= t).length * 38 + (t > 12.98 ? Math.sin(t * 9) * 4 : 0);
  const open = clamp((t - 14.14) / 0.3), glow = clamp((t - 14.12) / 0.08);
  const r0 = X(P.r0), r1 = X(P.r1), r2 = X(P.r2), r3 = X(P.r3), bxx = X(P.bx);
  const red: Seg[] = [
    { t0: 10.33, t1: 10.46, kind: "hold", to: [r0, G] },
    { t0: 10.46, t1: 10.84, kind: "hold", pose: "fistpump", to: [r0, G], dir: -sg, mood: "excited" },
    { t0: 10.84, t1: 11.2, kind: "hold", to: [r0, G], mood: "wide" },
    { t0: 11.2, t1: 11.6, kind: "hold", pose: "hooray", to: [r0, G], emote: "hearts" },
    { t0: 11.6, t1: 11.82, kind: "run", from: [r0, G], to: [r1, G], dir: sg },
    { t0: 11.82, t1: 12.0, kind: "hold", to: [r1, G], mood: "wide", emote: "exclaim" },
    { t0: 12.0, t1: 12.32, kind: "jump", from: [r1, G], to: [r2, G], h: F ? 330 : 210 },
    { t0: 12.32, t1: 12.42, kind: "hold", to: [r2, G], mood: "smug" },
    { t0: 12.42, t1: 12.62, kind: "run", from: [r2, G], to: [r3, G], dir: sg },
    { t0: 12.62, t1: 14.12, kind: "hold", pose: "heave", to: [r3, G], shoves: dialShoves, mood: "smug" },
    { t0: 13.6, t1: 14.1, kind: "fx", emote: "dots" },
    { t0: 14.12, t1: 14.6, kind: "hold", to: [r3, G], mood: "smug", flush: 0.3 },
  ];
  const boss: Seg[] = [
    { t0: 10.33, t1: 11.18, kind: "hold", to: [bxx, P.bG], mood: "smug" },
    { t0: 11.18, t1: 11.84, kind: "hold", to: [bxx, P.bG], mood: "happy" },
    { t0: 11.84, t1: 12.36, kind: "hold", to: [bxx, P.bG], mood: "worried", emote: "sweat" },
    { t0: 12.36, t1: 14.14, kind: "hold", pose: "fistpump", to: [bxx, P.bG], dir: sg, mood: "excited" },
    { t0: 14.14, t1: 14.6, kind: "hold", to: [bxx, P.bG], mood: "wide", emote: "exclaim" },
  ];
  const cp = easeOut(clamp((t - 11.18) / 0.2));
  const chequeOn = t >= 11.1 && t < 11.66;
  const [fx0, fy0, fw] = P.firm, fl = M ? 1080 - fx0 - fw : fx0;
  const lz0 = M ? 1080 - P.lz[1] : P.lz[0], lz1 = M ? 1080 - P.lz[0] : P.lz[1];
  return (
    <>
      <Floor F={F} />
      <div data-clawd="prop" data-clawd-id="firm" style={{ position: "absolute", left: fl, top: fy0, width: fw, height: G - fy0, background: "linear-gradient(180deg, #2B3A42, #1E2A31)",
        borderTop: `8px solid ${STEEL}`, boxSizing: "border-box" }} />
      <Plaque x={X(P.sign[0])} y={P.sign[1]} text="BIG FIRM" size={P.sign[2]} p={pop(t, 10.8, 320, 13)} punchS={punch(t, 10.96)} id="bigfirm" />
      <Vault cx={X(P.vx)} cy={P.vy} r={P.vr} dial={dial} open={open} alarm={t >= 14.14 ? 0.6 + 0.4 * Math.sin((t - 14.14) * 30) : 0} />
      <Lasers x0={lz0} x1={lz1} y0={P.lz[2]} y1={G} on={clamp((t - 11.84) / 0.12)} t={t} />
      <Actor t={t} track={boss} u={P.bu} id="boss" grey={0.55} cos={{ kind: "boss" }} over={(p) => { p.lx = sg; }}>
        {() => chequeOn && t < 11.38 && !F ? <Cheque x={X(270) + sg * cp * 150} y={640 - cp * 30} s={0.5 + 0.2 * cp} rot={-8 + 10 * cp} /> : null}
      </Actor>
      <Actor t={t} track={red} u={P.ru} id="red" cos={[{ kind: "red" }, { kind: "none", glow }]} over={(p) => {
        if (t >= 12.0 && t < 12.32) p.rot = sg * 360 * clamp(((t - 12.0) / 0.32 - 0.15) / 0.7);
        if (t < 11.6) p.lx = -sg;
      }}>
        {(x, y) => chequeOn && t >= 11.38 ? <Cheque x={x - sg * 40} y={y - 230} s={0.7} rot={4 * Math.sin(t * 12)} /> : null}
      </Actor>
    </>
  );
};

// ---------------------------------------------------------------- variants
type FS = { t0: number; t1: number; mode: string; z: number };
const BASE: FS[] = [
  { t0: 0, t1: 2.06, mode: "split", z: 1.0 }, { t0: 2.06, t1: 3.98, mode: "out", z: 1 }, { t0: 3.98, t1: 5.76, mode: "split", z: 1.13 },
  { t0: 5.76, t1: 7.29, mode: "split", z: 1.0 }, { t0: 7.29, t1: 7.89, mode: "split", z: 1.0 }, { t0: 7.89, t1: 8.75, mode: "split", z: 1.16 },
  { t0: 8.75, t1: 10.33, mode: "split", z: 1.0 }, { t0: 10.33, t1: 13, mode: "split", z: 1.15 },
];
/** overlay screen ranges on the base face list (hard cuts at the range edges) */
const withScreen = (ranges: [number, number][]): FS[] => {
  const cuts = new Set<number>(); BASE.forEach((s) => { cuts.add(s.t0); cuts.add(s.t1); }); ranges.forEach(([a, b]) => { cuts.add(a); cuts.add(b); });
  const xs = [...cuts].sort((a, b) => a - b), out: FS[] = [];
  for (let i = 0; i < xs.length - 1; i++) {
    const a = xs[i], b = xs[i + 1], base = BASE.find((s) => a >= s.t0 && a < s.t1) ?? BASE[BASE.length - 1];
    const scr = ranges.some(([r0, r1]) => a >= r0 && a < r1);
    const seg = { t0: a, t1: b, mode: scr ? "screen" : base.mode, z: base.z };
    const prev = out[out.length - 1];
    if (prev && prev.mode === seg.mode && prev.z === seg.z) prev.t1 = b; else out.push(seg);
  }
  return out;
};
export const SCREEN_RANGES: Record<number, [number, number][]> = {
  1: [[1.44, 3.98], [11.6, 13]],          // the rocket launch + the badges; the laser vault break-in (continues in s3 to 14.55)
  2: [[5.86, 7.29], [10.82, 13]],         // attacker glasses reveal the weak spots; the tower abseil (continues in s3)
  3: [[0.4, 2.38], [10.33, 13]],          // the crash test; the burglar plan board
  4: [[5.84, 7.29], [8.75, 10.33]],       // the burglar looms (big); the red team on the podium
  5: [[0, 2.38], [9.44, 10.33]],          // the heist from frame 0; the mind flip on "red team mindset"
};
export const OPEN_FACES: Record<number, FS[]> = Object.fromEntries([1, 2, 3, 4, 5].map((v) => [v, withScreen(SCREEN_RANGES[v])]));
export const OPEN_FACE = OPEN_FACES[1];
export const isScreen = (v: number, t: number) => SCREEN_RANGES[v].some(([a, b]) => t >= a && t < b);

export const OpenScene: React.FC<{ t: number; v?: number }> = ({ t, v = 1 }) => {
  const F = isScreen(v, t);
  let s: React.ReactNode;
  if (t < 2.38) s = v === 1 ? <SceneA t={t} F={F} /> : v === 4 ? <SceneA t={t} F={F} M drop /> : v === 3 ? <SceneCrash t={t} F={F} /> : <SceneHeist t={t} F={F} />;
  else if (t < 3.98) s = <SceneA2 t={t} F={F} />;
  else if (t < 7.29) s = v === 1 || v === 4 ? <SceneB t={t} F={F} M={v === 4 && !F} /> : v === 2 ? <SceneGlasses t={t} F={F} /> : <SceneBackDoor t={t} F={F} />;
  else if (t < 8.75) s = <SceneC1 t={t} alt={v === 4 || v === 5} />;
  else if (t < 10.33) s = v === 3 || v === 5 ? <SceneMindC2 t={t} F={F} /> : <SceneC2 t={t} F={F} />;
  else s = v === 1 ? <VaultScene t={t} F={F} /> : v === 4 ? <VaultScene t={t} M /> : v === 2 ? <SceneAbseil t={t} F={F} /> : <ScenePlan t={t} F={F} />;
  const mode = OPEN_FACES[v].find((q) => t >= q.t0 && t < q.t1)?.mode ?? "split";
  const clip = mode === "screen" ? "inset(220px 35px 450px 35px)" : mode === "out" ? "inset(232px 0px 906px 0px)" : "inset(232px 0px 1090px 0px)";
  return <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, clipPath: clip }}>{s}</div>;
};

// sound on every Clawd action, per variant: [t, sfx (public/shared/sfx name), volume]
type S = [number, string, number];
const SFX_A1: S[] = [[0.0, "clawd-cloth", 0.35], [0.42, "lock-click-a", 0.35], [0.66, "pop-high", 0.35], [0.78, "lock-click-b", 0.3], [0.42, "blip-tick", 0.3],
  [0.96, "blip-tick", 0.45], [1.0, "lock-click-a", 0.3], [1.28, "blip-tick", 0.45], [1.32, "lock-click-b", 0.3],
  [1.44, "unlock-key", 0.5], [1.46, "clawd-yay", 0.3], [1.5, "clawd-creak", 0.35], [1.6, "blip-tick", 0.5], [1.62, "clawd-launch", 0.45], [1.86, "clawd-rumble", 0.45]];
const SFX_A2: S[] = [[2.38, "clawd-jump", 0.3], [2.56, "pop-chip-in", 0.4], [2.66, "pop-chip-in", 0.4], [2.77, "pop-chip-in", 0.4], [2.78, "clawd-grr", 0.22], [3.02, "clawd-yay", 0.3]];
const SFX_B1: S[] = [[4.16, "clawd-cloth", 0.35], ...BRICK_BEATS.map((a) => [a, "tick-wood", 0.4] as S), [5.46, "impact-heavy-soft", 0.4], [5.5, "clawd-yay", 0.25],
  [5.84, "clawd-creak", 0.45], [6.0, "swish-quick", 0.3], [6.56, "clawd-grr", 0.3], [7.0, "shimmer-sparkle-short", 0.4]];
const SFX_C1: S[] = [[7.48, "pop-high", 0.4], [7.58, "clawd-boing", 0.25], [7.96, "zip-enter-medium", 0.45], [8.2, "clawd-fanfare", 0.35]];
const SFX_C2: S[] = [[8.88, "clawd-yay", 0.3], [9.4, "clawd-jump", 0.3], [9.44, "pop-chip-in", 0.35], [9.48, "clawd-jump", 0.3], [9.64, "clawd-land", 0.3], [9.82, "clawd-cloth", 0.4]];
const SFX_C3: S[] = [[10.33, "swish-quick", 0.25], [10.46, "clawd-boing", 0.25], [10.8, "pop-high", 0.35], [11.18, "paper-slide-a", 0.45], [11.22, "clawd-yay", 0.3],
  [11.6, "swish-quick", 0.35], [11.84, "alarm-minimal", 0.25], [12.0, "clawd-jump", 0.35], [12.32, "clawd-land", 0.35], [12.62, "lock-click-a", 0.3]];
import { SFX_HEIST, SFX_GLASSES, SFX_ABSEIL } from "./o92_v2_scenes";
import { SFX_CRASH, SFX_BACKDOOR, SFX_MIND, SFX_PLAN } from "./o92_v3_scenes";
export const OPEN_SFX_V: Record<number, S[]> = {
  1: [...SFX_A1, ...SFX_A2, ...SFX_B1, ...SFX_C1, ...SFX_C2, ...SFX_C3],
  2: [...SFX_HEIST, ...SFX_A2, ...SFX_GLASSES, ...SFX_C1, ...SFX_C2, ...SFX_ABSEIL],
  3: [...SFX_CRASH, ...SFX_A2, ...SFX_BACKDOOR, ...SFX_C1, ...SFX_MIND, ...SFX_PLAN],
  4: [...SFX_A1.map(([a, n, vv]) => (a === 0 ? [0.28, "clawd-land", 0.35] as S : [a, n, vv] as S)), ...SFX_A2, ...SFX_B1, ...SFX_C1, ...SFX_C2, ...SFX_C3],
  5: [...SFX_HEIST, ...SFX_A2, ...SFX_BACKDOOR, ...SFX_C1, ...SFX_MIND, ...SFX_PLAN],
};
export const OPEN_SFX = OPEN_SFX_V[1];

const OpenBeat: React.FC<CustomProps> = ({ t, props }) => <OpenScene t={t} v={props.v ?? 1} />;
export default OpenBeat;
