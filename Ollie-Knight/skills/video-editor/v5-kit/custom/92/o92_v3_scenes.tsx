// o92_v3_scenes (2026-12-11, clawd1211): reel 92 OPTION 3 word-plays (v3; back door, mind swap and the plan return in v5).
//  SceneCrash     0.00 to 2.38  CRASH TEST: helmet Clawd revs a go-kart on the test track; on "hack" he rams the app, bricks
//                 fly and three cracks glow; YOUR APP on "your app"; the PUBLISH gate counts 3 2 1 from "before"; the gate flashes
//                 on "publish" and the barrier lifts on "it" (fist pump).
//  SceneBackDoor  3.98 to 7.29  OPEN BACK DOOR: builder Clawd bolts a padlock onto the front door on every word (5 locks) and
//                 cheers on "would"; on "never" the house spins round: the back door is wide open; it creaks on "checks it",
//                 red eyes appear in the dark doorway on "attacker's" and blink on "eyes"; the builder stays happy.
//  SceneMindC2    8.75 to 10.33  MIND SWAP: a thought bubble pops on "gives" with the firm's blueprint; RED TEAM on "red team";
//                 on "mindset" the bubble flips to a burglar plan and red Xs land.
//  ScenePlan      10.33 to 14.55  THE BURGLAR PLAN: the red crew joins on "the crew", BIG FIRM on "big firms", the BREAK IN
//                 cheque is pinned on "pay", Xs on "break" and "into", the route draws on "their own", X on the vault on "systems";
//                 (s3) he taps the plan on "so now Claude is", thinks, and on "attacker" his eyes and every X glow red.
//  SceneJelly     14.55 to 16.563 (s3) THE JELLY WALL: he knocks on "has anything", YOUR CODE on "your code", shoves the wall on
//                 "actually" and the whole code wall wobbles like jelly; question tags pop on every brick on "tested?"; shrug.
import React from "react";
import { Seg } from "../_shared/clawd";
import { Actor, PixelHouse, Gate, Kart, Plan, Plaque, Floor, BrickWall, Cheque, lay, pop, punch, clamp, easeOut, INK, RUST, TEAL_D, GLOW, STEEL, STEEL_D } from "./o92_world";

type S = [number, string, number];

// ---------------------------------------------------------------- crash test
export const SceneCrash: React.FC<{ t: number; F: boolean }> = ({ t, F }) => {
  const L = lay(F), G = L.G;
  const P = F ? { HX: 370, U: 12, ku: 10, k0: 255, gx: 860, gh: 760, gk: 1.25, cu: 13, dx: 560, dy: 504, ds: 90 } : { HX: 400, U: 8, ku: 6, k0: 210, gx: 880, gh: 330, gk: 1, cu: 9, dx: 690, dy: 430, ds: 60 };
  const hit = 0.44, ram = clamp((t - 0.4) / 0.06);
  const kx = P.k0 + ram * 40 * P.ku / 6 - (t >= hit ? Math.min(30, (t - hit) * 200) * P.ku / 6 : 0) + (t < 0.4 ? Math.sin(t * 80) * 2 : 0);
  const jolt = t >= hit ? Math.exp(-(t - hit) * 8) * Math.sin((t - hit) * 30) * 2.5 * P.U : 0;
  const seatY = G - 7 * P.ku;
  const mood = t < hit ? "smug" : t < 0.98 ? "excited" : t < 1.86 ? "worried" : "excited";
  const track: Seg[] = [
    { t0: 0, t1: 1.86, kind: "hold", pose: "sit", to: [kx - 4 * P.ku, seatY], mood, emote: t >= 0.98 && t < 1.86 ? "sweat" : undefined },
    { t0: 1.86, t1: 2.4, kind: "hold", pose: "fistpump", to: [kx - 4 * P.ku, seatY], dir: 1, mood: "excited", emote: "sparkles" },
  ];
  const digit = t >= 1.6 ? "1" : t >= 1.28 ? "2" : t >= 0.96 ? "3" : "";
  const dAt = t >= 1.6 ? 1.6 : t >= 1.28 ? 1.28 : 0.96;
  const deb = clamp((t - hit) / 0.5);
  const cracks = [[3, 6], [20, 11], [9, 15]].map(([ux, uy], i) => ({ x: P.HX + ux * P.U, y: G - uy * P.U, at: hit + 0.04 * i }));
  return (
    <>
      <Floor F={F} />
      {/* track stripes */}
      <div style={{ position: "absolute", left: L.x0, top: G + 10, width: L.x1 - L.x0, height: 12, background: `repeating-linear-gradient(90deg, ${INK} 0 40px, rgba(0,0,0,0) 40px 80px)`, opacity: 0.35 }} />
      <Gate arm={F ? 110 : 150} x={P.gx} G={G} h={P.gh} up={easeOut(clamp((t - 1.86) / 0.25))} flash={t >= 1.6 && Math.floor(t * 8) % 2 === 0 ? 1 : 0} k={P.gk} />
      {digit && <Plaque x={P.dx} y={P.dy} text={digit} size={P.ds} p={pop(t, dAt, 420, 13)} id="gate-digit" bg={RUST} />}
      <div style={{ position: "absolute", left: jolt, top: 0 }}>
        <PixelHouse x={P.HX} y={G - 2 * P.U} U={P.U} plaque="YOUR APP" plaqueP={pop(t, 0.64, 300, 14)} plaquePunch={punch(t, 0.68)} id="app" />
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          <g data-clawd="prop" data-clawd-id="trolley">
            <rect x={P.HX - P.U} y={G - 2 * P.U} width={30 * P.U} height={P.U} fill={STEEL_D} />
            {[P.HX + 2 * P.U, P.HX + 26 * P.U].map((wx) => <rect key={wx} x={wx - P.U} y={G - P.U} width={2 * P.U} height={P.U} fill="#15191C" />)}
          </g>
        </svg>
        {cracks.filter((c) => t >= c.at).map((c, i) => <div key={i} data-clawd="prop" data-clawd-id={"crack" + i} style={{ position: "absolute", left: c.x - 1.6 * P.U, top: c.y - 1.6 * P.U, width: 3.2 * P.U, height: 3.2 * P.U,
          border: `${P.U * 0.4}px solid ${GLOW}`, borderRadius: 6, boxSizing: "border-box", boxShadow: `0 0 18px ${GLOW}`, transform: `scale(${pop(t, c.at, 380, 12)})` }} />)}
      </div>
      {deb > 0 && deb < 1 && [0, 1, 2, 3, 4, 5].map((q) => <div key={q} style={{ position: "absolute", left: P.HX + (q % 3) * 1.5 * P.U - deb * (40 + q * 25), top: G - (8 + q * 2) * P.U - Math.sin(deb * Math.PI) * (60 + q * 18) + deb * 60,
        width: 2.6 * P.U, height: 1.3 * P.U, background: "#C7643F", transform: `rotate(${deb * (q % 2 ? 200 : -160)}deg)`, opacity: 1 - deb }} />)}
      <Kart x={kx} G={G} u={P.ku} t={t} moving={t < 0.5} />
      <Actor t={t} track={track} u={P.cu} id="crash" noShadow cos={{ kind: "helmet" }} over={(p) => { p.lx = 1; if (t >= hit && t < hit + 0.15) { p.lean = 12; p.sy *= 0.9; } }} />
    </>
  );
};
export const SFX_CRASH: S[] = [[0, "riser-1s", 0.25], [0.4, "whoosh-push-fast", 0.35], [0.44, "punch-thud", 0.55], [0.46, "impact-heavy-soft", 0.4], [0.5, "alert-ping", 0.3],
  [0.66, "pop-high", 0.3], [0.96, "count-tick", 0.45], [1.28, "count-tick", 0.45], [1.6, "count-tick", 0.5], [1.62, "alarm-minimal", 0.25], [1.86, "latch-secure", 0.4], [1.88, "clawd-yay", 0.3]];

// ---------------------------------------------------------------- open back door
const LOCKS = [4.26, 4.5, 4.68, 4.8, 4.98];
export const SceneBackDoor: React.FC<{ t: number; F: boolean }> = ({ t, F }) => {
  const L = lay(F), G = L.G;
  const P = F ? { HX: 40, U: 17, bx: 680, bu: 13 } : { HX: 110, U: 13, bx: 610, bu: 9 };
  const flip = clamp((t - 5.84) / 0.2), back = flip >= 0.5, sx = Math.max(0.03, Math.abs(Math.cos(flip * Math.PI)));
  const doorFlap = t >= 6.06 ? 0.82 + 0.18 * Math.abs(Math.sin((t - 6.06) * 5)) : 1;
  const track: Seg[] = [
    { t0: 3.98, t1: 5.46, kind: "hold", pose: "heave", to: [P.bx, G], shoves: [...LOCKS, 5.12, 5.24], mood: "happy" },
    { t0: 5.46, t1: 5.84, kind: "hold", pose: "hooray", to: [P.bx, G] },
    { t0: 5.84, t1: 7.3, kind: "hold", pose: "fistpump", to: [P.bx, G], dir: -1, mood: "happy" },
    { t0: 6.6, t1: 7.3, kind: "fx", emote: "hearts" },
  ];
  const cx = P.HX + 14 * P.U, doorX = P.HX + 11 * P.U, doorY = G - 10 * P.U;
  const n = LOCKS.filter((a) => a <= t).length;
  const eyes = t >= 6.58, blink = t >= 7.02 && t < 7.1;
  return (
    <>
      <Floor F={F} />
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: `scaleX(${sx})`, transformOrigin: `${cx}px ${G}px` }}>
        <PixelHouse x={P.HX} y={G} U={P.U} door={back ? doorFlap : 0} plaque={back ? undefined : "YOUR APP"} id="app" />
        {!back && Array.from({ length: n }, (_, i) => {
          const at = LOCKS[i], k = pop(t, at, 400, 12), ly = doorY + 1.2 * P.U + i * 1.75 * P.U;
          return <svg key={i} width={4 * P.U} height={3 * P.U} viewBox="0 0 8 6" shapeRendering="crispEdges" style={{ position: "absolute", left: doorX + 1 * P.U, top: ly, transform: `scale(${k})`, overflow: "visible" }}>
            <g data-clawd="prop" data-clawd-id={"lock" + i}><rect x={2} y={0} width={1} height={3} fill={STEEL} /><rect x={5} y={0} width={1} height={3} fill={STEEL} /><rect x={2} y={0} width={4} height={1} fill={STEEL} />
              <rect x={1} y={2} width={6} height={4} fill="#E9B44C" /><rect x={3.5} y={3} width={1} height={2} fill={TEAL_D} /></g>
          </svg>;
        })}
        {back && eyes && [0, 1].map((e) => <div key={e} style={{ position: "absolute", left: doorX + (1.8 + e * 2.6) * P.U, top: doorY + 3 * P.U, width: 0.9 * P.U, height: blink ? 0.2 * P.U : 1.8 * P.U,
          background: GLOW, boxShadow: `0 0 16px ${GLOW}`, transform: `scale(${pop(t, 6.58, 380, 12)})` }} />)}
      </div>
      <Actor t={t} track={track} u={P.bu} id="builder" cos={{ kind: "builder", hat: clamp((t - 4.16) / 0.14) }} over={(p) => { p.lx = -1; }} />
    </>
  );
};
export const SFX_BACKDOOR: S[] = [[4.16, "clawd-cloth", 0.35], ...LOCKS.map((a) => [a, "lock-click-a", 0.4] as S), [5.12, "latch-secure", 0.35], [5.46, "clawd-yay", 0.3],
  [5.84, "whoosh-cam-medium", 0.35], [6.06, "clawd-creak", 0.5], [6.58, "breach-glitch", 0.3], [7.02, "clawd-grr", 0.25]];

// ---------------------------------------------------------------- mind swap (C2)
export const SceneMindC2: React.FC<{ t: number; F: boolean }> = ({ t, F }) => {
  const L = lay(F), G = L.G;
  const P = F ? { hx: 280, hu: 15, bx: 130, by: 250, bw: 860, bh: 580, tx: 640, ty: 1010, ts: 80 } : { hx: 300, hu: 12, bx: 470, by: 262, bw: 540, bh: 360, tx: 290, ty: 330, ts: 56 };
  const flip = clamp((t - 9.82) / 0.2);
  const hero: Seg[] = [
    { t0: 8.75, t1: 8.88, kind: "hold", to: [P.hx, G] },
    { t0: 8.88, t1: 9.82, kind: "hold", to: [P.hx, G], mood: "happy" },
    { t0: 9.82, t1: 10.4, kind: "hold", to: [P.hx, G], mood: "smug", flush: 0.25 },
    { t0: 9.82, t1: 10.1, kind: "fx", emote: "exclaim" },
  ];
  return (
    <>
      <Floor F={F} />
      {t >= 8.88 && <div style={{ position: "absolute", left: 0, top: 0, transform: `scale(${pop(t, 8.88, 300, 13)})`, transformOrigin: `${P.bx + P.bw * 0.2}px ${P.by + P.bh}px` }}>
        <Plan x={P.bx} y={P.by} w={P.bw} h={P.bh} flip={flip} t={t} bubble xs={[{ x: 0.3, y: 0.5, at: 10.0 }, { x: 0.12, y: 0.88, at: 10.08 }, { x: 0.8, y: 0.32, at: 10.16 }]} path={clamp((t - 10.0) / 0.3)} />
      </div>}
      <Plaque x={P.tx} y={P.ty} text="RED TEAM" size={P.ts} p={pop(t, 9.44, 320, 13)} punchS={punch(t, 9.62)} id="redteam" bg="#C8262C" />
      <Actor t={t} track={hero} u={P.hu} id="red" cos={[{ kind: "red" }, { kind: "none", glow: flip >= 0.5 ? 0.5 : 0 }]} over={(p) => { p.lx = 1; p.ly = -1; }} />
    </>
  );
};
export const SFX_MIND: S[] = [[8.88, "pop-large-in", 0.4], [9.44, "pop-chip-in", 0.35], [9.82, "appear-flip-quick", 0.45], [10.0, "marker-draw-short", 0.35], [10.08, "pen-tick-marker", 0.3], [10.16, "pen-tick-marker", 0.3]];

// ---------------------------------------------------------------- the burglar plan (C3 + s3 first half)
export const ScenePlan: React.FC<{ t: number; F: boolean }> = ({ t, F }) => {
  const L = lay(F), G = L.G;
  const P = F ? { bx: 60, by: 290, bw: 950, bh: 600, rx: 230, ru: 13, m: [530, 760], mu: 10, sy: 290, ss: 64, cq: [880, 360] }
              : { bx: 380, by: 262, bw: 630, bh: 420, rx: 200, ru: 10, m: [470, 640], mu: 7, sy: 292, ss: 48, cq: [940, 340] };
  const xs = [{ x: 0.3, y: 0.5, at: 11.64 }, { x: 0.12, y: 0.88, at: 11.84 }, { x: 0.8, y: 0.32, at: 12.32 }];
  const glow = clamp((t - 14.12) / 0.08), taps = [12.98, 13.26, 13.46];
  const tap = taps.filter((a) => a <= t).pop(), jab = tap !== undefined && t - tap < 0.12;
  const red: Seg[] = [
    { t0: 10.33, t1: 11.2, kind: "hold", to: [P.rx, G], mood: "smug" },
    { t0: 11.2, t1: 11.62, kind: "hold", pose: "fistpump", to: [P.rx, G], dir: 1, mood: "excited" },
    { t0: 11.62, t1: 13.6, kind: "hold", to: [P.rx, G], mood: "smug" },
    { t0: 13.6, t1: 14.12, kind: "hold", to: [P.rx, G], mood: "neutral", emote: "dots" },
    { t0: 14.12, t1: 14.6, kind: "hold", to: [P.rx, G], mood: "smug", flush: 0.3 },
  ];
  const mate = (x: number, at: number): Seg[] => [{ t0: at, t1: at + 0.22, kind: "jump", from: [x, G - 160], to: [x, G], h: 20 }, { t0: at + 0.22, t1: 14.6, kind: "hold", to: [x, G], mood: t >= 14.14 ? "wide" : "excited" }];
  const pulse = glow > 0 ? 0.5 + 0.5 * Math.sin((t - 14.12) * 16) : 0;
  return (
    <>
      <Floor F={F} />
      <div style={{ position: "absolute", left: 0, top: 0, filter: pulse ? `drop-shadow(0 0 ${18 * pulse}px ${GLOW})` : undefined }}>
        <Plan x={P.bx} y={P.by} w={P.bw} h={P.bh} flip={1} t={t} xs={xs} path={clamp((t - 12.02) / 0.32)} id="board" />
      </div>
      <Plaque x={P.bx + P.bw / 2} y={P.sy} text="BIG FIRM" size={P.ss} p={pop(t, 10.8, 320, 13)} punchS={punch(t, 10.96)} id="bigfirm" />
      {t >= 11.18 && <Cheque x={P.cq[0] - 60} y={P.cq[1] + 40} s={0.55 * pop(t, 11.18, 300, 13)} rot={8} />}
      {t >= 10.46 && <Actor t={t} track={mate(P.m[0], 10.44)} u={P.mu} id="mate1" cos={{ kind: "red" }} over={(p) => { p.lx = 1; p.ly = -1; }} />}
      {t >= 10.52 && <Actor t={t} track={mate(P.m[1], 10.5)} u={P.mu} id="mate2" cos={{ kind: "red" }} over={(p) => { p.lx = 1; p.ly = -1; }} />}
      <Actor t={t} track={red} u={P.ru} id="red" cos={[{ kind: "red" }, { kind: "none", glow }]} over={(p) => { p.lx = 1; if (jab || (t >= 11.62 && t < 12.5)) p.armR = "up"; }}>
        {(x, y, p) => <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", pointerEvents: "none" }}>
          <line data-clawd="prop" data-clawd-id="pointer" x1={x + 11 * P.ru} y1={y - (p.armR === "up" ? 17 : 10) * P.ru} x2={x + (p.armR === "up" ? 19 : 17) * P.ru} y2={y - (p.armR === "up" ? 26 : 14) * P.ru} stroke="#8C5A34" strokeWidth={P.ru * 0.7} strokeLinecap="round" />
        </svg>}
      </Actor>
    </>
  );
};
export const SFX_PLAN: S[] = [[10.33, "swish-quick", 0.25], [10.44, "clawd-jump", 0.25], [10.5, "clawd-jump", 0.25], [10.8, "pop-high", 0.35], [11.18, "paper-slide-a", 0.4], [11.2, "clawd-yay", 0.25],
  [11.64, "pen-tick-marker", 0.4], [11.84, "pen-tick-marker", 0.4], [12.02, "marker-draw-short", 0.35], [12.32, "marker-circle", 0.4]];

// ---------------------------------------------------------------- the jelly wall (s3)
export const SceneJelly: React.FC<{ t: number; F: boolean }> = ({ t, F }) => {
  const L = lay(F), G = L.G;
  const P = F ? { wall: { x0: 80, x1: 880, rows: 15, bh: 46, bw: 150 }, u: 14, r0: 220, r1: 340, py: 600, ps: 80 }
              : { wall: { x0: 70, x1: 1010, rows: 10, bh: 46, bw: 136 }, u: 11, r0: 260, r1: 420, py: 300, ps: 60 };
  const knocks = [14.74, 14.96];
  const kn = knocks.filter((a) => a <= t).pop(), jab = kn !== undefined && t - kn < 0.1;
  const w = t >= 15.52 ? Math.sin((t - 15.52) * 16) * (F ? 3.2 : 6) * Math.exp(-(t - 15.52) * 1.6) : 0;
  const track: Seg[] = [
    { t0: 14.55, t1: 14.62, kind: "hold", to: [P.r0, G], mood: "smug" },
    { t0: 14.62, t1: 14.72, kind: "run", from: [P.r0, G], to: [P.r1, G], dir: 1 },
    { t0: 14.72, t1: 15.5, kind: "hold", to: [P.r1, G], mood: "smug" },
    { t0: 15.5, t1: 16.06, kind: "hold", pose: "heave", to: [P.r1, G], shoves: [15.52], mood: "wide" },
    { t0: 16.06, t1: 16.7, kind: "hold", pose: "shrug", to: [P.r1, G], mood: "worried", emote: "question" },
  ];
  const tags = [[1, 2], [3, 5], [5, 1], [6, 4], [2, 7]].filter(([c, r]) => r < P.wall.rows && (c + 1) * P.wall.bw <= P.wall.x1 - P.wall.x0);
  return (
    <>
      <Floor F={F} />
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: `skewX(${w}deg) scaleY(${1 - Math.abs(w) * 0.006})`, transformOrigin: `540px ${G}px` }}>
        <BrickWall {...P.wall} yb={G} t={t} c="#5A3B33" cl="#6E4A40" m="#24160F" />
        {tags.map(([c, r], i) => {
          const at = 16.04 + i * 0.04; if (t < at) return null;
          const x = P.wall.x0 + c * P.wall.bw + P.wall.bw / 2, y = G - (r + 0.5) * P.wall.bh, k = pop(t, at, 420, 12);
          return <div key={i} data-clawd="prop" data-clawd-id={"q" + i} style={{ position: "absolute", left: x - 30, top: y - 30, width: 60, height: 60, borderRadius: 30, background: INK, border: `5px solid ${TEAL_D}`, boxSizing: "border-box",
            transform: `scale(${k})`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Archivo", fontWeight: 900, fontSize: 40, color: RUST }}>?</div>;
        })}
      </div>
      <Plaque x={(P.wall.x0 + P.wall.x1) / 2} y={P.py} text="YOUR CODE" size={P.ps} p={pop(t, 15.24, 320, 13)} punchS={punch(t, 15.34)} id="yourcode" />
      <Actor t={t} track={track} u={P.u} id="red" cos={[{ kind: "red" }, { kind: "none", glow: 1 }]} over={(p) => { if (t >= 14.72 && t < 15.5) { p.armR = jab ? "fwd" : "side"; p.lx = 1; } }} />
    </>
  );
};
export const SFX_JELLY: S[] = [[14.62, "swish-quick", 0.25], [14.74, "tick-wood", 0.45], [14.96, "tick-wood", 0.45], [15.24, "pop-chip-in", 0.35], [15.52, "clawd-boing", 0.45],
  [15.56, "clawd-spring", 0.3], [16.04, "pop-chip-bubble", 0.3], [16.12, "pop-chip-bubble", 0.25], [16.1, "clawd-grr", 0.15]];
