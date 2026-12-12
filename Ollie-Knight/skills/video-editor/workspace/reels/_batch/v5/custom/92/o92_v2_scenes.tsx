// o92_v2_scenes (2026-12-11, clawd1211): reel 92 OPTION 2 word-plays (v2; heist and the stamp come back in v5).
//  SceneHeist    0.00 to 2.38  HEIST CREW: balaclava Clawd drops in on a rope, cuts a circle in the app's glass case on "hack",
//                sweats as PUBLISH counts down, the glass disc pops on "even", he lifts the app out before "publish" (the case alarm
//                flashes), hooray on "it"; a balaclava lookout taps his foot, then cheers.
//  SceneGlasses  3.98 to 7.29  TWO PAIRS OF GLASSES: builder Clawd in builder glasses stacks the app's bricks on every word; on
//                "checks it" a pair of red attacker glasses lowers on a string, on "attacker's" he puts them on and three weak
//                spots glow red on the house; on "eyes" he is shocked (!).
//  SceneAbseil   10.33 to 14.55  ABSEIL THE TOWER: the red crew fist pumps on "the crew"; BIG FIRM tower on "big firms"; the boss
//                tosses a BREAK IN cheque on "pay"; they abseil down on "break", the hero kicks a window in on "into", swings in on
//                "systems"; peeks in while "thinking"; eyes glow red on "attacker" (s3, o92_attacker part "vault").
//  SceneStamp    14.55 to 16.563  (s3) THE TESTED STAMP: Red carries a big TESTED rubber stamp along the code wall on "has
//                anything"; YOUR CODE on "your code"; on "actually" he lifts it to stamp and a cloud of dust puffs off; on "tested?"
//                he holds it out: covered in cobwebs, never used; question.
import React from "react";
import { Seg } from "../_shared/clawd";
import { Actor, PixelHouse, Countdown, GlassCase, Tower, Cheque, Plaque, Floor, BrickWall, Stamp, lay, pop, punch, clamp, easeOut, INK, STEEL, GLOW } from "./o92_world";

type S = [number, string, number];

// ---------------------------------------------------------------- heist
export const SceneHeist: React.FC<{ t: number; F: boolean }> = ({ t, F }) => {
  const L = lay(F), G = L.G;
  const P = F ? { cx: 320, w: 440, h: 340, ped: 170, U: 10, bx: 600, by: 280, bk: 1.45, cu: 13, kx: 650, look: false, lx: 0 }
              : { cx: 330, w: 300, h: 230, ped: 130, U: 7, bx: 760, by: 258, bk: 1, cu: 9, kx: 560, look: true, lx: 905 };
  const gy = G - P.ped - P.h, cut = clamp((t - 0.42) / 0.5), popped = clamp((t - 1.44) / 0.26);
  const lift = easeOut(clamp((t - 1.5) / 0.3));
  const kx = P.kx;
  const track: Seg[] = [
    { t0: 0, t1: 0.3, kind: "jump", from: [kx, G - (F ? 360 : 230)], to: [kx, G], h: 8 },
    { t0: 0.3, t1: 0.96, kind: "hold", to: [kx, G], mood: "smug" },
    { t0: 0.96, t1: 1.44, kind: "hold", to: [kx, G], mood: "worried", emote: "sweat" },
    { t0: 1.44, t1: 1.86, kind: "hold", pose: "carry", to: [kx, G], mood: "excited" },
    { t0: 1.86, t1: 2.4, kind: "hold", pose: "hooray", to: [kx, G] },
  ];
  const look: Seg[] = [
    { t0: 0, t1: 1.86, kind: "hold", pose: "tapfoot", to: [P.lx, G], dir: -1 },
    { t0: 1.86, t1: 2.4, kind: "hold", pose: "fistpump", to: [P.lx, G], dir: -1, mood: "excited" },
  ];
  // the app: in the case until "even", then rising into his claws
  const hW = 28 * P.U, hx0 = P.cx - hW / 2, hy0 = G - P.ped - 8;
  const hx = hx0 + (kx - hW / 2 - hx0) * lift, hy = hy0 + (G - 22 * P.cu - 8 - hy0) * lift;
  const ropeOn = t < 0.5;
  return (
    <>
      <Floor F={F} />
      <GlassCase cx={P.cx} G={G} w={P.w} h={P.h} ped={P.ped} cut={cut} popped={popped} alarm={t >= 1.62 ? 0.5 + 0.5 * Math.sin((t - 1.62) * 30) : 0}>
        {lift <= 0 && <PixelHouse x={hx0} y={hy0} U={P.U} id="app" />}
      </GlassCase>
      <div style={{ position: "absolute", left: P.bx, top: P.by, transform: `scale(${P.bk})`, transformOrigin: "0 0" }}>
        <Countdown x={0} y={0} w={230} t={t} steps={[[0, "5"], [0.42, "4"], [0.96, "3"], [1.28, "2"], [1.6, "1"]]} flashAt={1.6} />
      </div>
      {P.look && <Actor t={t} track={look} u={8} id="lookout" cos={{ kind: "balaclava" }} />}
      {ropeOn && <div style={{ position: "absolute", left: kx - 3, top: L.top, width: 6, height: Math.max(0, G - 22 * P.cu - L.top - (t < 0.3 ? (1 - t / 0.3) * (F ? 360 : 230) : 0)), background: "#C9BBAF" }} />}
      <Actor t={t} track={track} u={P.cu} id="crew" cos={{ kind: "balaclava" }} over={(p) => { if (t >= 0.3 && t < 1.44) { p.lx = -1; p.armL = "fwd"; p.armLy = Math.sin(t * 40) * 0.6; } }} />
      {lift > 0 && <PixelHouse x={hx} y={hy} U={P.U * (1 - 0.25 * lift)} id="app" />}
      {t >= 0.42 && t < 0.95 && (() => { const r = Math.min(P.w, P.h) * 0.3, a = cut * Math.PI * 2 - Math.PI / 2, ccx = P.cx + P.w * 0.18, ccy = gy + P.h * 0.5;
        return <div style={{ position: "absolute", left: ccx + Math.cos(a) * r - 7, top: ccy + Math.sin(a) * r - 7, width: 14, height: 14, borderRadius: 7, background: INK, boxShadow: `0 0 14px ${INK}` }} />; })()}
    </>
  );
};
export const SFX_HEIST: S[] = [[0, "clawd-jump", 0.3], [0.3, "clawd-land", 0.3], [0.42, "blip-tick", 0.3], [0.42, "pen-highlighter", 0.4], [0.66, "pop-high", 0.3],
  [0.96, "blip-tick", 0.45], [1.28, "blip-tick", 0.45], [1.44, "pop-chip-bubble", 0.45], [1.5, "swish-lift-medium", 0.35], [1.6, "blip-tick", 0.5],
  [1.62, "alarm-minimal", 0.3], [1.86, "clawd-yay", 0.35]];

// ---------------------------------------------------------------- two pairs of glasses
const BEATS = [4.26, 4.5, 4.68, 4.8, 4.98, 5.12, 5.24];
export const SceneGlasses: React.FC<{ t: number; F: boolean }> = ({ t, F }) => {
  const L = lay(F), G = L.G;
  const P = F ? { HX: 80, U: 19, bx: 760, bu: 13 } : { HX: 110, U: 13, bx: 610, bu: 9 };
  const n = BEATS.filter((a) => a <= t).length, last = BEATS[n - 1] ?? 0;
  const rows = 2 + n, rowDrop = n ? clamp((t - last) / 0.12) : 1, roof = clamp((t - 5.46) / 0.14);
  const red = t >= 6.58;
  const track: Seg[] = [
    { t0: 3.98, t1: 5.46, kind: "hold", pose: "heave", to: [P.bx, G], shoves: BEATS, mood: "happy" },
    { t0: 5.46, t1: 6.04, kind: "hold", pose: "hooray", to: [P.bx, G] },
    { t0: 6.04, t1: 6.58, kind: "hold", to: [P.bx, G], mood: "neutral", emote: "question" },
    { t0: 6.58, t1: 7.02, kind: "hold", to: [P.bx, G], mood: "wide" },
    { t0: 7.02, t1: 7.3, kind: "hold", pose: "facepalm", to: [P.bx, G], dir: -1, emote: "exclaim" },
  ];
  // the red glasses on a string: lower from the top on "checks it", reach his eyes on "attacker's"
  const gp = easeOut(clamp((t - 6.04) / 0.52)), eyeY = G - 11.5 * P.bu, gY = L.top + 20 + (eyeY - L.top - 20) * gp;
  const spots = [[5, 6, 6.6], [22, 13, 6.74], [14.5, 6.6, 6.88]].map(([ux, uy, at]) => ({ x: P.HX + ux * P.U, y: G - uy * P.U, at }));
  return (
    <>
      <Floor F={F} />
      <PixelHouse x={P.HX} y={G} U={P.U} rows={rows} rowDrop={rowDrop} roof={roof} plaque="YOUR APP" plaqueP={pop(t, 5.3, 300, 14)} id="app" />
      {spots.filter((s) => t >= s.at).map((s, i) => {
        const k = pop(t, s.at, 380, 12), pulse = 0.6 + 0.4 * Math.sin((t - s.at) * 14), sz = 3.2 * P.U * k;
        return <div key={i} data-clawd="prop" data-clawd-id={"spot" + i} style={{ position: "absolute", left: s.x - sz / 2, top: s.y - sz / 2, width: sz, height: sz, border: `${P.U * 0.45}px solid ${GLOW}`, borderRadius: 6,
          boxShadow: `0 0 ${24 * pulse}px ${GLOW}, inset 0 0 ${16 * pulse}px ${GLOW}`, boxSizing: "border-box", background: "rgba(255,59,36,0.18)" }} />;
      })}
      <Actor t={t} track={track} u={P.bu} id="builder" cos={[{ kind: "builder", hat: clamp((t - 4.16) / 0.14) }, { kind: red ? "redspecs" : "specs" }]} over={(p) => { p.lx = -1; }} />
      {t >= 6.04 && !red && (
        <div style={{ position: "absolute", left: 0, top: 0 }}>
          <div style={{ position: "absolute", left: P.bx - 2, top: L.top, width: 4, height: gY - L.top, background: "#C9BBAF" }} />
          <svg width={16 * P.bu} height={5 * P.bu} viewBox="0 0 16 5" shapeRendering="crispEdges" style={{ position: "absolute", left: P.bx - 8 * P.bu, top: gY }}>
            <g data-clawd="prop" data-clawd-id="redglasses">
              {[0, 11].map((x0) => <g key={x0}><rect x={x0} y={0} width={5} height={5} fill="#7E1912" /><rect x={x0 + 1} y={1} width={3} height={3} fill="#FF3B24" opacity={0.85} /></g>)}
              <rect x={5} y={1} width={6} height={1} fill="#7E1912" />
            </g>
          </svg>
        </div>
      )}
    </>
  );
};
export const SFX_GLASSES: S[] = [[4.16, "clawd-cloth", 0.35], ...BEATS.map((a) => [a, "tick-wood", 0.4] as S), [5.46, "impact-heavy-soft", 0.4], [5.5, "clawd-yay", 0.25],
  [6.04, "swish-slide-light", 0.35], [6.58, "clawd-cloth", 0.4], [6.6, "alert-ping", 0.35], [6.74, "alert-ping", 0.3], [6.88, "alert-ping", 0.3], [7.02, "clawd-grr", 0.3]];

// ---------------------------------------------------------------- abseil the tower (10.33 to 14.55)
export const SceneAbseil: React.FC<{ t: number; F: boolean }> = ({ t, F }) => {
  const L = lay(F), G = L.G;
  if (!F) {   // 10.33 to 10.82 split: the crew on the roof edge, fist pumps on "the crew"
    const xs = [300, 540, 780];
    return (
      <>
        <Floor F={false} />
        {xs.map((x, i) => <Actor key={i} t={t} u={i === 1 ? 11 : 9} id={"crew" + i} cos={{ kind: "red" }}
          track={[{ t0: 10.33, t1: 10.46 + i * 0.06, kind: "hold", to: [x, G], mood: "smug" }, { t0: 10.46 + i * 0.06, t1: 11, kind: "hold", pose: "fistpump", to: [x, G], dir: x < 540 ? 1 : -1, mood: "excited" }]} />)}
      </>
    );
  }
  const roof = 500, tx0 = 330, tx1 = 930;
  const crew = [{ x: 430, y1: 1000, u: 11, id: "hero" }, { x: 650, y1: 880, u: 9, id: "mate1" }, { x: 840, y1: 820, u: 9, id: "mate2" }];
  const drop = (c: typeof crew[0], i: number): Seg[] => [
    { t0: 10.33, t1: 11.66 + i * 0.05, kind: "hold", to: [c.x, roof], mood: i === 0 && t >= 11.2 && t < 11.66 ? "excited" : "smug" },
    { t0: 11.66 + i * 0.05, t1: 11.86 + i * 0.05, kind: "run", from: [c.x, roof], to: [c.x, c.y1], dir: 1 },
    { t0: 11.86 + i * 0.05, t1: 14.6, kind: "hold", to: [c.x, c.y1], mood: "smug" },
  ];
  const swing = (i: number) => (t >= 12.04 && t < 12.6 ? Math.sin((t - 12.04 - i * 0.05) * 11) * 8 * (1 - (t - 12.04) / 0.56) : 0);
  const heroIn = easeOut(clamp((t - 12.3) / 0.25));
  const boss: Seg[] = [
    { t0: 10.33, t1: 11.18, kind: "hold", to: [190, G], mood: "smug" },
    { t0: 11.18, t1: 11.84, kind: "hold", to: [190, G], mood: "happy" },
    { t0: 11.84, t1: 12.36, kind: "hold", to: [190, G], mood: "worried", emote: "sweat" },
    { t0: 12.36, t1: 14.14, kind: "hold", pose: "fistpump", to: [190, G], dir: 1, mood: "excited" },
    { t0: 14.14, t1: 14.6, kind: "hold", to: [190, G], mood: "wide", emote: "exclaim" },
  ];
  const cq = easeOut(clamp((t - 11.18) / 0.25));
  const glow = clamp((t - 14.12) / 0.08);
  // the hero's window: row 3, col 1 of a 6 x 4 grid
  return (
    <>
      <Floor F />
      <Tower x0={tx0} x1={tx1} top={roof} G={G} rows={6} cols={4} broken={13} brokeP={clamp((t - 11.86) / 0.3)} lit={t >= 14.14 ? [13] : []} />
      <Plaque x={630} y={roof - 2} text="BIG FIRM" size={60} p={pop(t, 10.8, 320, 13)} punchS={punch(t, 10.96)} id="bigfirm" />
      {crew.map((c, i) => {
        const pl = t >= 11.66 + i * 0.05;
        return pl ? <div key={"r" + i} style={{ position: "absolute", left: c.x - 3 + swing(i) * 0, top: roof - 6, width: 6, height: Math.max(0, (t < 11.86 + i * 0.05 ? roof + (c.y1 - roof) * clamp((t - 11.66 - i * 0.05) / 0.2) : c.y1) - roof - 20 * c.u), background: "#C9BBAF" }} /> : null;
      })}
      <Actor t={t} track={boss} u={10} id="boss" grey={0.55} cos={{ kind: "boss" }} over={(p) => { p.lx = 1; }}>
        {() => t >= 11.1 && t < 11.66 ? <Cheque x={250 + cq * 180} y={1000 - cq * 700} s={0.55 + 0.15 * cq} rot={-10 + 14 * cq} /> : null}
      </Actor>
      {crew.map((c, i) => (
        <Actor key={c.id} t={t} track={drop(c, i)} u={c.u} id={c.id} noShadow={t >= 11.66} cos={i === 0 ? [{ kind: "red" }, { kind: "none", glow }] : { kind: "red" }}
          over={(p, x) => { p.rot = swing(i); if (i === 0 && heroIn > 0) { p.lean = -10 * heroIn; p.lx = 1; } if (t >= 13.6 && t < 14.12 && i === 0) p.lx = 1; }} />
      ))}
      {t >= 13.6 && t < 14.12 && null}
    </>
  );
};
export const SFX_ABSEIL: S[] = [[10.46, "clawd-boing", 0.25], [10.52, "clawd-boing", 0.2], [10.8, "pop-high", 0.35], [11.18, "paper-slide-a", 0.45], [11.22, "clawd-yay", 0.3],
  [11.66, "whoosh-fast-medium", 0.35], [11.86, "impact-heavy-soft", 0.4], [11.88, "shutter-soft", 0.35], [12.04, "swish-quick", 0.3], [12.34, "clawd-land", 0.3]];

// ---------------------------------------------------------------- the TESTED stamp (s3, 14.55 to 16.563)
export const SceneStamp: React.FC<{ t: number; F: boolean }> = ({ t, F }) => {
  const L = lay(F), G = L.G;
  const P = F ? { wall: { x0: 40, x1: 940, rows: 15, bh: 46, bw: 150 }, u: 14, r0: 200, r1: 340, py: 600, ps: 80, sk: 1.2 }
              : { wall: { x0: 70, x1: 1010, rows: 10, bh: 46, bw: 136 }, u: 11, r0: 220, r1: 400, py: 300, ps: 60, sk: 0.85 };
  const track: Seg[] = [
    { t0: 14.55, t1: 14.62, kind: "hold", to: [P.r0, G], mood: "smug" },
    { t0: 14.62, t1: 15.0, kind: "run", from: [P.r0, G], to: [P.r1, G], dir: 1 },
    { t0: 15.0, t1: 15.52, kind: "hold", to: [P.r1, G], mood: "smug" },
    { t0: 15.52, t1: 16.06, kind: "hold", pose: "carry", to: [P.r1, G], mood: "strain" },
    { t0: 15.86, t1: 16.06, kind: "fx", emote: "sweat" },
    { t0: 16.06, t1: 16.7, kind: "hold", to: [P.r1, G], mood: "worried", emote: "question" },
  ];
  const raise = easeOut(clamp((t - 15.52) / 0.2)), show = easeOut(clamp((t - 16.06) / 0.14));
  const dust = clamp((t - 15.8) / 0.4);
  return (
    <>
      <Floor F={F} />
      <BrickWall {...P.wall} yb={G} t={t} c="#5A3B33" cl="#6E4A40" m="#24160F" />
      <Plaque x={(P.wall.x0 + P.wall.x1) / 2} y={P.py} text="YOUR CODE" size={P.ps} p={pop(t, 15.24, 320, 13)} punchS={punch(t, 15.34)} id="yourcode" />
      <Actor t={t} track={track} u={P.u} id="red" cos={[{ kind: "red" }, { kind: "none", glow: 1 }]} over={(p) => { if (t < 15.52) { p.armR = "fwd"; p.lx = 1; } }}>
        {(x, y) => {
          const U = P.u, k = P.sk * (1 + 0.45 * show), h = 230 * k;
          const p0 = [x + 13 * U, y - 5 * U - h], p1 = [x, y - 24 * U - h], p2 = [x + 15 * U, y - 10 * U - h];
          const sx = show > 0 ? p1[0] + (p2[0] - p1[0]) * show : p0[0] + (p1[0] - p0[0]) * raise;
          const sy = show > 0 ? p1[1] + (p2[1] - p1[1]) * show : p0[1] + (p1[1] - p0[1]) * raise;
          return <>
            <Stamp x={sx} y={sy} k={k} rot={show ? -6 : 0} web={1} />
            {dust > 0 && dust < 1 && [0, 1, 2, 3, 4].map((q) => <div key={q} style={{ position: "absolute", left: sx - 90 + q * 45 + dust * (q - 2) * 30, top: sy + h * 0.5 - dust * 50 - (q % 2) * 20,
              width: 30 * (1 - dust * 0.4), height: 30 * (1 - dust * 0.4), borderRadius: 15, background: "#C9BBAF", opacity: (1 - dust) * 0.8 }} />)}
          </>;
        }}
      </Actor>
    </>
  );
};
export const SFX_STAMP: S[] = [[14.62, "swish-quick", 0.25], [14.66, "clawd-jump", 0.2], [15.24, "pop-chip-in", 0.35], [15.52, "swish-lift-medium", 0.35],
  [15.8, "clawd-poof", 0.4], [15.86, "clawd-grr", 0.2], [16.06, "paper-flip", 0.3], [16.1, "clawd-boing", 0.3]];
