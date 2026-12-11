// Clawd (2026-12-09): the pixel Claude Code character (flat terracotta block body, two tall slit eyes, stub arms, four legs;
// design from reels/_batch/mascot/mascot_v2_pixel.js) as a Remotion component. Rect-built SVG with crispEdges, so he stays
// sharp at any scale. Everything is a pure function of t.
//
// He is NOT a free-floating mascot: a host component (e.g. custom/95/browser.tsx) places him inside what is on screen and
// gives him a TRACK of segments, each tied to an action of the real capture:
//   {t0, t1, kind: "hold" | "jump" | "run" | "follow", from?, to?, h?, pose?, taps?, shoves?, stomp?}
//   positions are [x, y, space]: space "page" = source px of the page under the camera, "card" = px in the host box.
//   hold   stands at `to` in `pose` ("idle" | "type" | "heave" | "press" | "cheer" | "carry"); taps / shoves are times.
//   jump   ballistic arc from `from` to `to` (h = apex height in px), with anticipation crouch before t0 and a
//          spring squash after t1 (bigger when stomp: true, the host draws the press ripple).
//   run    straight run with a run cycle.  follow: runs along a position function (the real mouse path).
// The host passes toBox(x, y, space) -> [px, py] (feet centre in its own px) and mouse(t) for "follow".
//
// 2026-12-10 personality pass (see custom/_shared/CLAWD.md): OPTIONAL extras, all off by default so every existing track
// renders exactly as before. On any segment: mood, emote, emoteAt, emoteDur, flush. New hold poses: stomp, hooray,
// facepalm, tapfoot, yawn, fistpump, shrug, fume, haul, sit, sleep, lean, dangle. Overlay segments {kind: "fx", t0, t1,
// mood?, emote?, flush?} set mood / emote over any span without touching the motion segments.
import React from "react";
import { staticFile } from "remotion";
import { SvgIconTile } from "./icon";
import { CustomProps } from "../../src/Section";

export type P = [number, number, ("page" | "card")?];
export type Seg = { t0: number; t1: number; kind: "hold" | "jump" | "run" | "follow" | "fx"; from?: P; to?: P; h?: number; pose?: string;
  taps?: number[]; shoves?: number[]; stomp?: boolean; ant?: number; dir?: number;
  mood?: Mood | "none"; emote?: Emote | "none"; emoteAt?: number; emoteDur?: number; flush?: number };
export type Mood = "neutral" | "happy" | "excited" | "wide" | "angry" | "strain" | "sleepy" | "closed" | "bored" | "smug" | "worried" | "dizzy";
export type Emote = "anger" | "steam" | "sweat" | "sparkles" | "zzz" | "exclaim" | "question" | "hearts" | "swear" | "dots";
export const MOODS: Mood[] = ["neutral", "happy", "excited", "wide", "angry", "strain", "sleepy", "closed", "bored", "smug", "worried", "dizzy"];
export const EMOTES: Emote[] = ["anger", "steam", "sweat", "sparkles", "zzz", "exclaim", "question", "hearts", "swear", "dots"];
export const ACTS = ["stomp", "hooray", "facepalm", "tapfoot", "yawn", "fistpump", "shrug", "fume", "haul", "sit", "sleep", "lean", "dangle"];

export const CLAWD = { body: "#D27A5E", shade: "#B9603F", light: "#E2967B", eye: "#141414", shadow: "rgba(20,16,14,0.26)" };
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
const smooth = (u: number) => u * u * (3 - 2 * u);
const hash = (n: number) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
// damped spring 1 -> 0 after an impulse at dt = 0
const spring = (dt: number, k = 26, w = 34) => (dt < 0 ? 0 : Math.exp(-k * dt * 0.5) * Math.cos(w * dt));

export type Pose = { sx: number; sy: number; dy: number; lean: number; lx: number; ly: number; blink: boolean;
  armL: string; armR: string; armLy: number; armRy: number; legs: number[]; seat: number; item: number;
  // personality extras (all optional; absent = the original look)
  mood?: Mood; mouth?: "smile" | "o" | "yawn" | "grit" | "flat" | "smirk" | "wavy"; mouthOpen?: number;
  emote?: Emote; emoteAge?: number; emoteDur?: number; flush?: number; rot?: number; dangle?: number };

// arms are 3 x 3 (side) or 2 x 4 (up / down) pixel stubs; the body is x -9..9, y -15..-3 (units), legs y -3..0
const ARM: Record<string, [number, number, number, number]> = {
  side: [-12, -9, 3, 3], up: [-12, -17, 3, 4], down: [-11, -6, 2, 4], fwd: [-12, -11, 3, 3], tap: [-10, -4, 2, 4],
  shrug: [-13, -13, 3, 3], palm: [-8, -12, 4, 4], high: [-11, -20, 3, 5], wave: [-13, -18, 3, 4],
};

// 2026-12-11 (clawdled1211) OPTIONAL extras, all off by default (existing hosts render exactly as before):
//   uniform  "perplexity" | "playwright" | "firecrawl" | "hyperframes" | "chrome" | "github": hat / vest / glasses in the tool's
//            colours on his 1 unit grid plus a 6 x 6 unit badge holding the tool's REAL logo file (see UNIFORMS)
//   uniformP 0..1 the uniform popping on (hat drops in), badgePop: extra scale on the badge (1 = rest)
//   held     a prop in his leading claw: "wheel" | "clapper" | "pen" | "magnifier" | "book" | "coil" | "plug"; heldOpen 0..1 (clapper)
//   goggles  0..1 goggles pulled down over his eyes; visor 0..1 (playwright helmet visor down)
//   grey     0..1 desaturated silhouette (lineups); id: data-clawd-id for the bounds check
export const ClawdSprite: React.FC<{ x: number; y: number; u: number; pose: Pose; gy?: number; air?: number; opacity?: number; shadow?: boolean;
  uniform?: string; uniformP?: number; badgePop?: number; held?: string; heldOpen?: number; goggles?: number; visor?: number; grey?: number; id?: string }> =
  ({ x, y, u, pose: p, gy, air = 0, opacity = 1, shadow = true, uniform, uniformP = 1, badgePop = 1, held, heldOpen = 0, goggles = 0, visor = 0, grey = 0, id }) => {
  const W = 30, H = 26;                       // sprite box in units, feet centre at (15, 22)
  const arm = (side: number, kind: string, dy: number, front = false) => {
    const [ax, ay, aw, ah] = ARM[kind] ?? ARM.side;
    const xx = side < 0 ? ax : -ax - aw;
    if (kind === "palm" && !front) return null;                   // drawn after the face (see below)
    if (kind === "palm") {   // hand over the eye on that side, joined to the body edge by a stub
      const ex = side < 0 ? 3 : 24;
      return <g><rect x={ex} y={10 + dy} width={3} height={3} fill={body} /><rect x={xx + 15} y={ay + dy + 22} width={aw} height={ah} fill={CLAWD.shade} />
        <rect x={xx + 15} y={ay + dy + 22} width={aw} height={1} fill={CLAWD.light} /><rect x={xx + 16} y={ay + dy + 23} width={1} height={3} fill={CLAWD.eye} opacity={0.35} /><rect x={xx + 18} y={ay + dy + 23} width={1} height={3} fill={CLAWD.eye} opacity={0.35} /></g>;
    }
    return <rect x={xx + 15} y={ay + dy + 22} width={aw} height={ah} fill={body} />;
  };
  const body = p.flush ? mix(CLAWD.body, "#B5451B", clamp(p.flush) * 0.55) : CLAWD.body;
  const legs = [[-8, -6], [-5, -3], [3, 5], [6, 8]];
  const eyeH = p.blink ? 0.6 : 3;
  const g = gy ?? y;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 0, height: 0, opacity, filter: grey ? `grayscale(${grey})` : undefined }}>
      {/* contact shadow on the surface under him: shrinks and fades as he rises */}
      {shadow && <div data-clawd="shadow" data-clawd-id={id} style={{ position: "absolute", left: x - (9.5 * u) * (1 - air * 0.45), top: g - 1.1 * u, width: 19 * u * (1 - air * 0.45), height: 2.2 * u,
        borderRadius: "50%", background: CLAWD.shadow, opacity: 1 - air * 0.6 }} />}
      <svg width={W * u} height={H * u} viewBox={`0 0 ${W} ${H}`} shapeRendering="crispEdges"
        style={{ position: "absolute", left: x - 15 * u, top: y - 22 * u + p.dy * u, overflow: "visible",
          transform: `scale(${p.sx}, ${p.sy}) skewX(${p.lean}deg)` + (p.rot ? ` rotate(${p.rot}deg)` : ""), transformOrigin: `${15 * u}px ${22 * u}px` }}>
        <g data-clawd="body" data-clawd-id={id}>
        {p.dangle === undefined
          ? legs.map(([a, b], i) => <rect key={i} x={a + 15} y={22 - 3 - (p.legs[i] ?? 0) + p.seat} width={b - a} height={3 - p.seat} fill={body} />)
          : legs.map(([a, b], i) => { const sw = Math.round(Math.sin(p.dangle! * 7 + (i < 2 ? 0 : Math.PI)) * 1.4);
              return <rect key={i} x={a + 15 + sw} y={22} width={b - a} height={3} fill={body} />; })}
        {arm(-1, p.armL, p.armLy)}
        {arm(1, p.armR, p.armRy)}
        <rect x={6} y={7 + p.seat} width={18} height={12} fill={body} />
        <rect x={6} y={18 + p.seat} width={18} height={1} fill={CLAWD.shade} />
        <rect x={7} y={7 + p.seat} width={5} height={1} fill={CLAWD.light} />
        {uniform && <UniformBody kind={uniform} seat={p.seat} pp={uniformP} />}
        {!p.mood || p.mood === "neutral"
          ? [-6, 5].map((ex, i) => <rect key={i} x={ex + 15 + p.lx} y={10 + p.seat + p.ly + (3 - eyeH) / 2} width={1} height={eyeH} fill={CLAWD.eye} />)
          : <MoodFace p={p} />}
        {p.mouth && <Mouth kind={p.mouth} y={15 + p.seat + Math.round(p.ly * 0.5)} x={Math.round(p.lx * 0.5)} open={p.mouthOpen ?? 1} />}
        {p.item > 0 && (
          <g transform={`translate(15 ${6 + p.seat - 6 * p.item})`}>
            <rect x={-5} y={-5} width={10} height={6} fill="#F5F1EA" />
            <rect x={-5} y={-5} width={10} height={1} fill={CLAWD.shade} />
            <rect x={-3} y={-3} width={6} height={1} fill="#9A9187" /><rect x={-3} y={-1.5} width={4} height={1} fill="#9A9187" />
          </g>
        )}
        {uniform && <UniformTop kind={uniform} seat={p.seat} pp={uniformP} bp={badgePop} visor={visor} sx={p.sx} sy={p.sy} lean={p.lean} />}
        {goggles > 0 && <Goggles seat={p.seat} p={goggles} />}
        {p.armL === "palm" && arm(-1, "palm", p.armLy, true)}
        {p.armR === "palm" && arm(1, "palm", p.armRy, true)}
        {held && <Held kind={held} open={heldOpen} y={p.armRy + p.seat} up={p.armR === "up" || p.armR === "high"} />}
        {p.emote && <EmoteFx kind={p.emote} a={p.emoteAge ?? 0} d={p.emoteDur ?? 99} seat={p.seat} />}
        </g>
      </svg>
    </div>
  );
};

const basePose = (t: number): Pose => {
  // idle: slow breath bob and a blink about every 1.7 s at a varied phase
  const k = Math.floor(t / 1.7), ph = t - k * 1.7 - 0.3 - hash(k) * 1.0;
  const breathe = Math.sin(t * 2 * Math.PI / 1.4);
  return { sx: 1 + 0.015 * breathe, sy: 1 - 0.015 * breathe, dy: 0, lean: 0, lx: 0, ly: 0, blink: ph > 0 && ph < 0.09,
    armL: "side", armR: "side", armLy: breathe > 0.5 ? -0.5 : 0, armRy: breathe > 0.5 ? -0.5 : 0, legs: [0, 0, 0, 0], seat: 0, item: 0 };
};

// a short "impact" from the nearest event time at or before t
const lastHit = (ts: number[] | undefined, t: number) => {
  let best = -1, idx = -1;
  (ts ?? []).forEach((x, i) => { if (x <= t && x > best) { best = x; idx = i; } });
  return { dt: idx < 0 ? 9 : t - best, i: idx };
};

export type Placed = { x: number; y: number; gy: number; air: number; pose: Pose; visible: boolean };

export function placeClawd(track: Seg[], t: number, toBox: (q: P) => [number, number], mouse?: (t: number) => [number, number]): Placed {
  const fx = track.some((q) => q.kind === "fx") ? track.filter((q) => q.kind === "fx") : null;
  if (fx) track = track.filter((q) => q.kind !== "fx");
  const r = placeCore(track, t, toBox, mouse);
  if (r.visible) applyFx(r.pose, track, fx, t);
  return r;
}

function placeCore(track: Seg[], t: number, toBox: (q: P) => [number, number], mouse?: (t: number) => [number, number]): Placed {
  const p = basePose(t);
  let i = track.findIndex((s) => t >= s.t0 && t < s.t1);
  if (i < 0) {
    if (!track.length || t < track[0].t0) return { x: 0, y: 0, gy: 0, air: 0, pose: p, visible: false };
    i = track.reduce((k, q, j) => (q.t0 <= t ? j : k), 0);   // between segments he stays in the last one begun
  }
  const s = track[i];
  const end = (q: Seg) => toBox(q.to ?? q.from ?? [0, 0, "card"]);
  let x = 0, y = 0, gy = 0, air = 0;
  if (s.kind === "jump") {
    const u = clamp((t - s.t0) / (s.t1 - s.t0));
    const a = toBox(s.from!), b = toBox(s.to!), h = s.h ?? 80;
    x = lerp(a[0], b[0], u); gy = lerp(a[1], b[1], u); y = gy - h * 4 * u * (1 - u);
    air = clamp(4 * u * (1 - u) * h / 140);
    const vy = (1 - 2 * u);                                      // + going up, - coming down
    p.sy = 1 + 0.16 * Math.abs(vy) * Math.min(1, h / 60); p.sx = 1 / p.sy;   // stretch along the flight
    p.armL = p.armR = vy > 0.1 ? "up" : "side"; p.armLy = p.armRy = vy > 0.1 ? 0 : -1;
    p.legs = [1, 1, 1, 1];                                       // tucked
    const dir = Math.sign(b[0] - a[0]);
    p.lx = dir; p.ly = vy > 0 ? -1 : 1; p.lean = -dir * 6 * Math.abs(vy);
    p.blink = false;
  } else if (s.kind === "run" || s.kind === "follow") {
    let a: [number, number], b: [number, number];
    if (s.kind === "follow" && mouse) {
      const m = mouse(t), m2 = mouse(Math.min(s.t1 - 0.001, t + 1 / 30));
      [x, y] = toBox([m[0], m[1], "page"]);
      a = [x, y]; b = toBox([m2[0], m2[1], "page"]);
    } else {
      const u = clamp((t - s.t0) / (s.t1 - s.t0));
      a = toBox(s.from!); b = toBox(s.to!); x = lerp(a[0], b[0], u); y = lerp(a[1], b[1], u);
    }
    gy = y;
    const dir = s.dir ?? (Math.sign(b[0] - a[0]) || 1), sp = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const ph = Math.floor((t - s.t0) * 16) % 2;                  // 8 strides a second, two leg pairs in turn
    const moving = s.kind === "run" || sp > 1.2;
    if (moving) {
      p.legs = ph ? [2, 0, 2, 0] : [0, 2, 0, 2]; p.dy = ph ? -1 : 0;
      p.armL = "side"; p.armR = "side"; p.armLy = ph ? -2 : 1; p.armRy = ph ? 1 : -2;
      p.lean = -dir * 10; p.lx = dir; p.ly = -0.5; p.blink = false; p.sx = 1.04; p.sy = 0.96;
    }
  } else {
    [x, y] = end(s); gy = y;
    const pose = s.pose ?? "idle";
    if (pose === "type") {
      // sits on the field's edge and taps it: one arm comes down on every letter, the body dips with it
      const { dt, i: k } = lastHit(s.taps, t);
      const hit = dt < 0.06 ? 1 - dt / 0.06 : 0;
      p.seat = 1; p.ly = 1; p.lx = 0;
      p.armL = k % 2 === 0 && hit > 0 ? "tap" : "fwd"; p.armR = k % 2 === 1 && hit > 0 ? "tap" : "fwd";
      p.armLy = p.armRy = 0; p.sy = 1 - 0.07 * hit; p.sx = 1 + 0.05 * hit;
    } else if (pose === "heave") {
      // arms up under the page, shoving it up on every beat
      const { dt } = lastHit(s.shoves, t);
      const hit = dt < 0.12 ? Math.sin(Math.PI * dt / 0.12) : 0;
      p.armL = p.armR = "up"; p.armLy = p.armRy = -1.5 * hit; p.ly = -1; p.lx = 0;
      p.sy = 0.9 + 0.16 * hit; p.sx = 1 / p.sy; p.legs = [0, 0, 0, 0];
    } else if (pose === "press") {
      p.armL = p.armR = "down"; p.ly = 1;
    } else if (pose === "cheer") {
      const c = t - s.t0, hop = Math.max(0, Math.sin(Math.PI * Math.min(1, c / 0.28)));
      const wave = Math.sin(c * 22);
      p.armL = p.armR = "up"; p.armLy = wave > 0 ? -1 : 0; p.armRy = wave > 0 ? 0 : -1;
      p.dy = -3 * (c < 0.28 ? hop : 0); p.blink = c > 0.3 && c < 0.42; p.lx = 0;
      if (c < 0.28) air = hop * 0.3;
    } else if (pose === "carry") {
      p.armL = p.armR = "up"; p.item = 1; p.ly = -1;
    } else if (ACTS.includes(pose)) {
      actPose(p, pose, t - s.t0, s.dir ?? 1, t);
    }
  }
  // anticipation: crouch into the next jump
  const nx = track[i + 1];
  const nextJump = s.kind === "jump" ? null : (nx && nx.kind === "jump" ? nx : null);
  if (nextJump) {
    const ant = nextJump.ant ?? 0.08, d = nextJump.t0 - t;
    if (d >= 0 && d < ant) {
      const c = smooth(1 - d / ant) * Math.min(1, (nextJump.h ?? 80) / 120 + 0.35);
      p.sy *= 1 - 0.22 * c; p.sx *= 1 + 0.16 * c; p.armL = p.armR = "down"; p.legs = [0, 0, 0, 0];
    }
  }
  // landing: a spring squash after the last jump that ended at or before t
  if (s.kind !== "jump") {
    for (let j = i; j >= 0; j--) {
      const q = track[j];
      if (q.kind === "jump" && q.t1 <= t + 1e-6) {
        const dt = t - q.t1, amp = q.stomp ? 0.34 : Math.min(0.26, 0.1 + (q.h ?? 80) / 900);
        if (dt < 0.4) { const sq = amp * spring(dt); p.sy *= 1 - sq; p.sx *= 1 + sq * 0.8; if (q.stomp && dt < 0.12) { p.armL = p.armR = "down"; p.blink = true; } }
        break;
      }
      if (q.kind === "jump") break;
    }
  }
  return { x, y, gy, air, pose: p, visible: true };
}

// dust: little square puffs kicked out sideways on every landing, and kicked back behind him while he runs (box px)
export const Dust: React.FC<{ track: Seg[]; t: number; toBox: (q: P) => [number, number]; u: number }> = ({ track, t, toBox, u }) => (
  <>
    {track.filter((q) => q.kind === "run" && t >= q.t0 && t < q.t1 + 0.2).map((q, k) => {
      const dir = q.dir ?? 1, out: React.ReactNode[] = [];
      for (let n = 0; n < 8; n++) {
        const born = q.t0 + n * 0.0625; if (born > q.t1 || born > t) continue;
        const c = (t - born) / 0.22; if (c >= 1) continue;
        const uu = Math.min(1, (born - q.t0) / (q.t1 - q.t0)), [a0, b0] = toBox(q.from!), [a1, b1] = toBox(q.to!);
        const x = a0 + (a1 - a0) * uu - dir * (8 + 14 * c) * u, y = b0 + (b1 - b0) * uu - (1 + 3 * c) * u, sz = Math.round(1.4 * u * (1 - c * 0.5));
        out.push(<div key={`r${k}-${n}`} style={{ position: "absolute", left: x - sz / 2, top: y - sz / 2, width: sz, height: sz, background: "#C9BBAF", opacity: (1 - c) * 0.85 }} />);
      }
      return out;
    })}
    {track.filter((q) => q.kind === "jump" && t >= q.t1 && t < q.t1 + 0.32).map((q, k) => {
      const [x, y] = toBox(q.to!), c = (t - q.t1) / 0.32, big = q.stomp || (q.h ?? 0) > 150 ? 1.4 : 1;
      return [0, 1, 2, 3, 4, 5].map((n) => {
        const side = n % 2 ? 1 : -1, row = n >> 1;
        const dx = side * (11 + (9 + row * 4) * c * big) * u, dy = -(1 + row * 1.6 + 3 * c) * u * (1 - c * 0.3);
        const sz = Math.round((1.6 - row * 0.3) * u * (1 - c * 0.5));
        return <div key={`${k}-${n}`} style={{ position: "absolute", left: x + dx - sz / 2, top: y + dy - sz / 2, width: sz, height: sz,
          background: "#C9BBAF", opacity: (1 - c) * 0.9 }} />;
      });
    })}
  </>
);

// standalone use (not used by reel 95, which draws him inside custom/95/browser.tsx): props {track, u}
const ClawdBeat: React.FC<CustomProps> = ({ t, props }) => {
  const toBox = (q: P): [number, number] => [q[0], q[1]];
  const c = placeClawd(props.track ?? [], t, toBox);
  return c.visible ? <ClawdSprite x={c.x} y={c.y} gy={c.gy} air={c.air} u={props.u ?? 6} pose={c.pose} /> : null;
};
export default ClawdBeat;

// ======================================================================================================================
// Personality (2026-12-10). Everything below only runs when a track or host sets a mood, emote or one of the new poses.
// ======================================================================================================================
const INK = "#F5F7F6", EMBER = "#F47C4A", PENC = "#D9531E", TEALD = "#0B1A20", RUSTC = "#B5451B";
const mix = (a: string, b: string, u: number) => {
  const h = (c: string, i: number) => parseInt(c.slice(1 + i * 2, 3 + i * 2), 16);
  const c = [0, 1, 2].map((i) => Math.round(h(a, i) + (h(b, i) - h(a, i)) * u).toString(16).padStart(2, "0"));
  return `#${c.join("")}`;
};
const backOut = (u: number) => { const c = 2.2; const x = clamp(u) - 1; return 1 + (c + 1) * x * x * x + c * x * x; };

// a fresh pose for hosts that draw him outside a track (entrances, demo sheets): the idle breath + blink at time t
export const makePose = (t: number, over: Partial<Pose> = {}): Pose => ({ ...basePose(t), ...over });

// body acting for the new hold poses; c = seconds since the segment began, dir = which side the cause is on (1 right)
export function actPose(p: Pose, name: string, c: number, dir = 1, t = c) {
  const side = dir >= 0 ? 1 : -1;
  p.blink = false;
  switch (name) {
    case "stomp": {                       // alternating angry stomps, 4 a second, squash on every hit
      const per = 0.24, k = Math.floor(c / per), ph = (c - k * per) / per;
      const up = ph < 0.5 ? Math.sin(Math.PI * ph) : 0, hit = ph >= 0.5 ? Math.max(0, spring((ph - 0.5) * per, 30, 40)) : 0;
      p.legs = k % 2 ? [0, 0, 2.5 * up, 2.5 * up] : [2.5 * up, 2.5 * up, 0, 0];
      p.armL = p.armR = "down"; p.armLy = p.armRy = up > 0.3 ? -1 : 0;
      p.sy = 1 + 0.05 * up - 0.13 * hit; p.sx = 1 / p.sy; p.dy = -1.5 * up; p.lean = (k % 2 ? 1 : -1) * 4 * up;
      p.lx = 0; p.ly = 1; p.mood = "angry"; p.emote = "anger"; p.flush = 0.55; break;
    }
    case "hooray": {                      // repeated joyful hops, arms up and waving
      const per = 0.42, k = Math.floor(c / per), ph = (c - k * per) / per;
      const hop = ph < 0.68 ? Math.sin(Math.PI * ph / 0.68) : 0, land = ph >= 0.68 ? Math.max(0, spring((ph - 0.68) * per, 28, 38)) : 0;
      const pre = ph > 0.9 ? (ph - 0.9) / 0.1 : 0;
      p.dy = -6 * hop; p.sy = 1 + 0.1 * hop - 0.14 * land - 0.08 * pre; p.sx = 1 / p.sy;
      p.armL = p.armR = hop > 0.15 ? "high" : "up"; p.armLy = Math.sin(c * 26) > 0 ? -1 : 0; p.armRy = Math.sin(c * 26) > 0 ? 0 : -1;
      p.legs = hop > 0.2 ? [1, 1, 1, 1] : [0, 0, 0, 0]; p.lx = 0; p.ly = -1; p.mood = "excited"; p.emote = "sparkles"; break;
    }
    case "facepalm": {                    // arm swings up to the face, body sags, slow head shake behind the hand
      const r = smooth(clamp(c / 0.18));
      if (side > 0) { p.armR = r > 0.6 ? "palm" : "up"; p.armL = "down"; } else { p.armL = r > 0.6 ? "palm" : "up"; p.armR = "down"; }
      p.sy = 1 - 0.06 * smooth(clamp((c - 0.1) / 0.3)) + (r > 0.6 && c < 0.3 ? -0.05 * spring(c - 0.18) : 0); p.sx = 1 / p.sy;
      p.lean = Math.sin(c * 7) * 2 * clamp((c - 0.25) / 0.2); p.ly = 1; p.mood = "closed"; p.mouth = "flat"; p.emote = "sweat"; break;
    }
    case "tapfoot": {                     // impatient: front foot taps, arms folded, eyes on the cause
      const tap = Math.sin(c * 2 * Math.PI * 4.2) > 0 ? 1.6 : 0;
      p.legs = side > 0 ? [0, 0, 0, tap] : [tap, 0, 0, 0]; p.armL = p.armR = "fwd"; p.armLy = p.armRy = 1.5;
      p.sy = 1 - 0.015 * tap; p.lx = side; p.ly = 0; p.mood = "bored"; p.mouth = "flat"; p.emote = "dots"; break;
    }
    case "yawn": {                        // squash, big stretch with the mouth wide, settle sleepy
      const k = c < 0.18 ? 0 : c < 1.0 ? Math.sin(Math.PI * (c - 0.18) / 0.82) : 0, pre = c < 0.18 ? Math.sin(Math.PI * c / 0.36) : 0;
      p.sy = 1 - 0.06 * pre + 0.1 * k; p.sx = 1 + 0.04 * pre - 0.06 * k; p.dy = -1.5 * k;
      p.armL = p.armR = k > 0.25 ? "high" : "side"; p.armLy = p.armRy = -k;
      p.mood = c < 1.05 && c > 0.12 ? "closed" : "sleepy"; if (k > 0.05) { p.mouth = "yawn"; p.mouthOpen = k; } p.lx = 0; p.ly = 0; break;
    }
    case "fistpump": {                    // three pumps on the cause side, then holds the fist up
      const per = 0.19, k = Math.min(3, Math.floor(c / per)), ph = k >= 3 ? 1 : (c - k * per) / per;
      const up = k >= 3 ? 1 : Math.sin(Math.PI * ph);
      const arm = up > 0.4 ? "high" : "fwd";
      if (side > 0) { p.armR = arm; p.armRy = -2 * up; p.armL = "fwd"; p.armLy = 1; } else { p.armL = arm; p.armLy = -2 * up; p.armR = "fwd"; p.armRy = 1; }
      p.dy = k < 3 ? -1.5 * up : 0; p.sy = 1 + 0.05 * up - (k < 3 && ph > 0.85 ? 0.05 : 0); p.sx = 1 / p.sy; p.lean = -side * 4 * up;
      p.lx = side; p.ly = -1; p.mood = "excited"; p.emote = "sparkles"; break;
    }
    case "shrug": {                       // shoulders up, palms out, a quick bounce
      const r = smooth(clamp(c / 0.14)), b = c > 0.14 ? 0.05 * spring(c - 0.14) : 0;
      p.armL = p.armR = r > 0.5 ? "shrug" : "side"; p.armLy = p.armRy = -r;
      p.sy = 1 - 0.05 * r + b; p.sx = 1 / p.sy; p.dy = -r; p.lx = Math.sin(c * 3) > 0 ? 1 : -1; p.ly = -1;
      p.mood = "bored"; p.mouth = "flat"; p.emote = "question"; break;
    }
    case "fume": {                        // trembling with rage, steaming, going redder
      const j = (hash(Math.floor(t * 30)) - 0.5);
      p.lean = j * 5; p.dy = Math.abs(j) > 0.3 ? -0.5 : 0; p.sy = 1 + 0.03 * Math.sin(c * 9); p.sx = 1 / p.sy;
      p.armL = p.armR = "down"; p.armLy = p.armRy = 0; p.ly = 1; p.lx = 0;
      p.mood = "angry"; p.flush = 0.45 + 0.35 * clamp(c / 1.2); p.emote = "steam"; break;
    }
    case "haul": {                        // dragging something heavy on the dir side: leans away, braced, straining
      const j = (hash(Math.floor(t * 20)) - 0.5), step = Math.floor(c * 3) % 2;
      p.lean = side * (14 + j * 3); p.armL = p.armR = "fwd"; p.armLy = p.armRy = 0.5;
      p.legs = step ? [1, 0, 0, 0] : [0, 0, 0, 1]; p.sy = 0.95; p.sx = 1.05; p.lx = side; p.ly = 0;
      p.mood = "strain"; p.flush = 0.3; p.emote = "sweat"; break;
    }
    case "sit": {                         // sat down, legs tucked
      p.seat = 2; p.armLy = p.armRy = 2 + p.armLy; p.legs = [0, 0, 0, 0]; p.blink = basePose(t).blink; break;
    }
    case "sleep": {                       // sat, eyes shut, slow deep breaths, Zzz
      const b = Math.sin(2 * Math.PI * c / 2.0);
      p.seat = 2; p.armL = p.armR = "side"; p.armLy = p.armRy = 2; p.sy = 1 + 0.035 * b; p.sx = 1 - 0.025 * b; p.rot = -side * 3;
      p.mood = "closed"; p.emote = "zzz"; p.lx = 0; p.ly = 0; break;
    }
    case "lean": {                        // shoulder on a wall on the dir side, one hand on it, legs crossed, cool
      p.rot = side * 11; if (side > 0) { p.armR = "up"; p.armRy = 1; p.armL = "fwd"; } else { p.armL = "up"; p.armLy = 1; p.armR = "fwd"; }
      p.legs = side > 0 ? [0, 0, 1, 0] : [0, 1, 0, 0]; p.lx = -side; p.mood = "smug"; p.blink = basePose(t).blink; break;
    }
    case "dangle": {                      // sat on an edge (the feet point is the edge), legs swinging below it
      p.seat = 3; p.armL = p.armR = "down"; p.armLy = p.armRy = 3; p.dangle = c; p.ly = 1; p.blink = basePose(t).blink; break;
    }
  }
  if (p.emote && p.emoteAge === undefined) { p.emoteAge = c; p.emoteDur = 99; }
}

// mood + emote: pose defaults < segment fields < "fx" overlays. "none" clears.
function applyFx(p: Pose, track: Seg[], fx: Seg[] | null, t: number) {
  let i = track.findIndex((s) => t >= s.t0 && t < s.t1);
  if (i < 0) i = track.reduce((k, q, j) => (q.t0 <= t ? j : k), 0);
  const s = track[i];
  const put = (q: Seg, base: number) => {
    if (q.mood) { p.mood = q.mood === "none" ? undefined : q.mood; if (q.mood === "angry" && q.flush === undefined && p.flush === undefined) p.flush = 0.3; }
    if (q.flush !== undefined) p.flush = q.flush;
    if (q.emote) {
      if (q.emote === "none") p.emote = undefined;
      else { const at = q.emoteAt ?? base; if (t >= at) { p.emote = q.emote; p.emoteAge = t - at; p.emoteDur = q.emoteDur ?? Math.max(0.3, q.t1 - at); } }
    }
  };
  if (p.emote && s) { p.emoteAge = t - s.t0; p.emoteDur = Math.max(0.3, s.t1 - s.t0); }
  if (s && (s.mood || s.emote || s.flush !== undefined)) put(s, s.t0);
  (fx ?? []).forEach((q) => { if (t >= q.t0 && t < q.t1) put(q, q.t0); });
}

// ---------- face ----------
const R = (x: number, y: number, w: number, h: number, f: string, k: string) => <rect key={k} x={x} y={y} width={w} height={h} fill={f} />;
const MoodFace: React.FC<{ p: Pose }> = ({ p }) => {
  const L = 8 + Math.round(p.lx), Rr = 20 + Math.round(p.lx), y = 10 + p.seat + Math.round(p.ly), E = CLAWD.eye, out: React.ReactNode[] = [];
  const both = (f: (x: number, s: number, k: string) => void) => { f(L, -1, "l"); f(Rr, 1, "r"); };
  switch (p.mood) {
    case "happy": case "excited":     // ^ ^ squint, plus blush
      both((x, s, k) => { out.push(R(x, y + 1, 1, 1, E, k + 1), R(x + 1, y, 1, 1, E, k + 2), R(x + 2, y + 1, 1, 1, E, k + 3)); });
      out.push(R(7, 14 + p.seat, 2, 1, CLAWD.light, "bl"), R(21, 14 + p.seat, 2, 1, CLAWD.light, "br"));
      if (p.mood === "excited" && !p.mouth) out.push(<Mouth key="m" kind="smile" y={15 + p.seat} x={0} open={1} />);
      break;
    case "wide":                      // shocked: tall 2 wide eyes with a highlight
      both((x, s, k) => { out.push(R(x, y - 1, 2, 4, E, k), R(x, y - 1, 1, 1, INK, k + "h")); });
      if (!p.mouth) out.push(<Mouth key="m" kind="o" y={15 + p.seat} x={0} open={1} />);
      break;
    case "angry":                     // low square eyes under brows slanting down to the middle
      out.push(R(L, y + 1, 2, 2, E, "le"), R(Rr, y + 1, 2, 2, E, "re"),
        R(L - 1, y - 1, 2, 1, E, "lb1"), R(L + 1, y, 2, 1, E, "lb2"), R(Rr - 1, y, 2, 1, E, "rb1"), R(Rr + 1, y - 1, 2, 1, E, "rb2"));
      if (!p.mouth) out.push(<Mouth key="m" kind="grit" y={15 + p.seat} x={0} open={1} />);
      break;
    case "strain":                    // > <
      out.push(R(L, y, 1, 1, E, "a"), R(L + 1, y + 1, 1, 1, E, "b"), R(L, y + 2, 1, 1, E, "c"),
        R(Rr + 1, y, 1, 1, E, "d"), R(Rr, y + 1, 1, 1, E, "e"), R(Rr + 1, y + 2, 1, 1, E, "f"));
      if (!p.mouth) out.push(<Mouth key="m" kind="grit" y={15 + p.seat} x={0} open={1} />);
      break;
    case "sleepy": case "bored": case "smug":   // half lidded: lid line over a short eye
      both((x, s, k) => { out.push(R(x, y + 1, 2, 1, CLAWD.shade, k + "l"), R(x, y + 2, 2, 1, E, k)); });
      if (p.mood === "bored" && !p.mouth) out.push(<Mouth key="m" kind="flat" y={15 + p.seat} x={Math.round(p.lx)} open={1} />);
      if (p.mood === "smug" && !p.mouth) out.push(<Mouth key="m" kind="smirk" y={15 + p.seat} x={0} open={1} />);
      break;
    case "closed":
      both((x, s, k) => { out.push(R(x, y + 2, 2, 1, E, k)); });
      break;
    case "worried":                   // eyes plus brows raised in the middle
      both((x, s, k) => { out.push(R(x + (s < 0 ? 1 : 0), y, 1, 3, E, k)); });
      out.push(R(L, y - 1, 1, 1, E, "lb1"), R(L + 1, y - 2, 1, 1, E, "lb2"), R(Rr + 1, y - 1, 1, 1, E, "rb1"), R(Rr, y - 2, 1, 1, E, "rb2"));
      if (!p.mouth) out.push(<Mouth key="m" kind="wavy" y={15 + p.seat} x={0} open={1} />);
      break;
    case "dizzy":                     // X X
      both((x, s, k) => { [[0, 0], [2, 0], [1, 1], [0, 2], [2, 2]].forEach(([a, b], n) => out.push(R(x + a, y + b, 1, 1, E, k + n))); });
      if (!p.mouth) out.push(<Mouth key="m" kind="wavy" y={15 + p.seat} x={0} open={1} />);
      break;
  }
  return <>{out}</>;
};
const Mouth: React.FC<{ kind: string; y: number; x: number; open: number }> = ({ kind, y, x, open }) => {
  const E = CLAWD.eye, X = 15 + x;
  switch (kind) {
    case "smile": return <>{R(X - 2, y, 4, 1, E, "a")}{R(X - 1, y + 1, 2, 1, RUSTC, "b")}{R(X - 2, y + 1, 1, 1, E, "c")}{R(X + 1, y + 1, 1, 1, E, "d")}</>;
    case "o": return <>{R(X - 1, y, 2, 2, E, "a")}</>;
    case "yawn": { const h = Math.max(1, Math.round(1 + 2 * open)); return <>{R(X - 2, y + 1 - h + 1, 4, h, E, "a")}{h > 2 ? R(X - 1, y + 1, 2, 1, RUSTC, "b") : null}</>; }
    case "grit": return <>{R(X - 3, y, 6, 2, E, "a")}{R(X - 2, y, 1, 1, INK, "b")}{R(X, y, 1, 1, INK, "c")}{R(X + 1, y + 1, 1, 1, INK, "d")}{R(X - 1, y + 1, 1, 1, INK, "e")}</>;
    case "flat": return <>{R(X - 2, y + 1, 4, 1, E, "a")}</>;
    case "smirk": return <>{R(X - 1, y + 1, 3, 1, E, "a")}{R(X + 2, y, 1, 1, E, "b")}</>;
    case "wavy": return <>{[0, 1, 2, 3, 4, 5].map((n) => R(X - 3 + n, y + (n % 2 ? 0 : 1), 1, 1, E, "w" + n))}</>;
  }
  return null;
};

// ---------- emote particles: 1 unit pixels on the body grid, outlined in the frame teal so they read on any page ----------
const BMP: Record<string, string[]> = {
  heart: [".##.##.", "#######", "#######", ".#####.", "..###..", "...#..."],
  z: ["####", "..#.", ".#..", "####"],
  bang: ["##", "##", "##", "##", "..", "##"],
  ques: [".###.", "#...#", "...#.", "..#..", ".....", "..#.."],
  spark: ["..#..", "..#..", "##.##", "..#..", "..#.."],
  spark2: [".#.", "#.#", ".#."],
  vein: ["##.##", "#...#", ".....", "#...#", "##.##"],
  drop: [".#.", ".#.", "###", "###", ".#."],
  g1: ["#.#", "###", "#.#", "###", "#.#"],    // #
  g2: ["###", "#.#", "#.#", "#..", "###"],    // @ ish
  g3: ["#.#", ".#.", "#.#"],                  // *
  g4: [".#", "#.", ".#", "#."],               // zigzag
  g5: ["#", "#", "#", ".", "#"],              // !
};
const Bmp: React.FC<{ b: string; x: number; y: number; c: string; o?: string; s?: number; op?: number; rot?: number }> = ({ b, x, y, c, o = TEALD, s = 1, op = 1, rot = 0 }) => {
  const rows = BMP[b], h = rows.length, w = rows[0].length, on = new Set<string>(), px: React.ReactNode[] = [], ol: React.ReactNode[] = [];
  rows.forEach((r, j) => [...r].forEach((ch, i) => { if (ch === "#") on.add(`${i},${j}`); }));
  const done = new Set<string>();
  on.forEach((k) => {
    const [i, j] = k.split(",").map(Number);
    px.push(<rect key={"p" + k} x={i} y={j} width={1} height={1} fill={c} />);
    if (o) for (let a = -1; a <= 1; a++) for (let bb = -1; bb <= 1; bb++) {
      const kk = `${i + a},${j + bb}`; if (on.has(kk) || done.has(kk)) continue; done.add(kk);
      ol.push(<rect key={"o" + kk} x={i + a} y={j + bb} width={1} height={1} fill={o} />);
    }
  });
  return <g transform={`translate(${x} ${y}) scale(${s}) rotate(${rot}) translate(${-w / 2} ${-h / 2})`} opacity={op}>{ol}{px}</g>;
};
const EmoteFx: React.FC<{ kind: Emote; a: number; d: number; seat: number }> = ({ kind, a, d, seat }) => {
  if (a < 0) return null;
  const pop = a < 0.2 ? backOut(a / 0.2) : 1, fade = clamp((d - a) / 0.15), hy = 2 + seat;   // hy = just above the head
  const loop = (per: number, n: number, f: (u: number, k: number) => React.ReactNode) => {
    const out: React.ReactNode[] = [];
    for (let k = 0; k < n; k++) { const b = k * per / n, u = ((a - b) % per + per) % per / per; if (a >= b) out.push(<React.Fragment key={k}>{f(u, k)}</React.Fragment>); }
    return out;
  };
  let g: React.ReactNode = null;
  switch (kind) {
    case "anger": g = <Bmp b="vein" x={23} y={hy - 1} c={PENC} s={pop * (1 + 0.14 * Math.abs(Math.sin(a * 11)))} />; break;
    case "exclaim": g = <Bmp b="bang" x={15 + (a < 0.35 ? Math.sin(a * 60) * 0.6 : 0)} y={hy - 5} c={EMBER} s={pop} />; break;
    case "question": g = <Bmp b="ques" x={15} y={hy - 5} c={INK} s={pop} rot={Math.sin(a * 5) * 10} />; break;
    case "sweat": g = loop(0.9, 1, (u) => <Bmp b="drop" x={22.5 + u * 0.8} y={hy + 2 + u * 7} c={INK} s={Math.min(pop, 1)} op={u < 0.75 ? 1 : (1 - u) * 4} />); break;
    case "zzz": g = loop(1.5, 3, (u, k) => <Bmp b="z" x={20 + u * 9} y={hy - 1 - u * 11 + Math.sin(u * 6) * 0.6} c={INK} s={0.55 + u * 0.6} op={u < 0.7 ? 1 : (1 - u) / 0.3} />); break;
    case "hearts": g = loop(1.2, 2, (u, k) => <Bmp b="heart" x={15 + (k ? 7 : -7) + Math.sin(u * 9) * 1.2} y={hy - 2 - u * 10} c={k ? PENC : EMBER} s={(0.6 + 0.4 * backOut(u * 4)) * 0.9} op={u < 0.7 ? 1 : (1 - u) / 0.3} />); break;
    case "sparkles": g = [[-10, -1, 0], [11, -4, 0.33], [1, -8, 0.66]].map(([dx, dy, ph], k) => {
      const tw = Math.max(0, Math.sin(2 * Math.PI * (a * 1.6 + ph)));
      return <Bmp key={k} b={k === 2 ? "spark2" : "spark"} x={15 + dx} y={hy + dy} c={k === 1 ? INK : EMBER} s={pop * (0.35 + 0.75 * tw)} />;
    }); break;
    case "steam": g = loop(0.55, 4, (u, k) => {
      const sd = k % 2 ? 1 : -1, sz = 2 + u * 2.2;
      return <rect x={15 + sd * (7 + u * 6) - sz / 2} y={hy + 3 - u * 9 - sz / 2} width={sz} height={sz} fill={INK} opacity={(1 - u) * 0.85} />;
    }); break;
    case "dots": g = [0, 1, 2].map((k) => { const on = Math.floor(a / 0.25) % 4 > k;
      return on ? <g key={k}><rect x={8.5 + k * 5} y={hy - 4} width={3} height={3} fill={TEALD} /><rect x={9 + k * 5} y={hy - 3.5} width={2} height={2} fill={INK} /></g> : null; }); break;
    case "swear": {                   // a dark scribble cloud with flickering symbols, never real words
      const j = (hash(Math.floor(a * 14)) - 0.5) * 0.8, f = Math.floor(a / 0.09);
      const glyphs = ["g1", "g2", "g3", "g4", "g5"], cols = [EMBER, INK, PENC, INK];
      g = <g transform={`translate(${15 + j} ${hy - 6}) scale(${pop}) translate(-11 -5)`}>
        <rect x={1} y={0} width={20} height={9} fill={TEALD} /><rect x={0} y={1} width={22} height={7} fill={TEALD} />
        <rect x={4} y={9} width={3} height={1} fill={TEALD} /><rect x={5} y={10} width={1} height={1} fill={TEALD} />
        {[0, 1, 2, 3].map((n) => <Bmp key={n} b={glyphs[(f + n * 2) % 5]} x={4 + n * 4.7} y={4.5} c={cols[(f + n) % 4]} o="" s={1} />)}
      </g>;
      break;
    }
  }
  return <g opacity={fade}>{g}</g>;
};

// ======================================================================================================================
// Uniforms, held props and pixel prop sets (2026-12-11, clawdled1211; GRAMMAR part 2). Tool colours appear on the uniform
// ONLY. Badges hold the tool's REAL logo file (shared/logos, reels/95/assets/*_icon.png); Chrome uses the real
// shared/logos/googlechrome.svg path filled #1070E0.
// ======================================================================================================================
const CHROME_PATH = "M12 0C8.21 0 4.831 1.757 2.632 4.501l3.953 6.848A5.454 5.454 0 0 1 12 6.545h10.691A12 12 0 0 0 12 0zM1.931 5.47A11.943 11.943 0 0 0 0 12c0 6.012 4.42 10.991 10.189 11.864l3.953-6.847a5.45 5.45 0 0 1-6.865-2.29zm13.342 2.166a5.446 5.446 0 0 1 1.45 7.09l.002.001h-.002l-5.344 9.257c.206.01.413.016.621.016 6.627 0 12-5.373 12-12 0-1.54-.29-3.011-.818-4.364zM12 16.364a4.364 4.364 0 1 1 0-8.728 4.364 4.364 0 0 1 0 8.728Z";
export const UNIFORMS: Record<string, { name: string; logo: string; vest?: string; hat?: string; hatC?: string; stripe?: string; band?: string; belt?: string; glasses?: boolean; chrome?: boolean }> = {
  perplexity: { name: "Perplexity", logo: "shared/logos/perplexity.icon.svg", vest: "#3F7E8B", glasses: true },
  playwright: { name: "Playwright", logo: "shared/logos/playwright.svg", vest: "#2D4552", hat: "helmet", hatC: "#2EAD33", stripe: "#E2574C" },
  firecrawl: { name: "Firecrawl", logo: "reels/95/assets/fc_icon.png", vest: "#0B1A20", band: "#F5F7F6", hat: "fire", hatC: "#F05010" },
  hyperframes: { name: "HyperFrames", logo: "reels/95/assets/hf_icon.png", vest: "#0B1A20", hat: "beret", hatC: "#F0A0F0", stripe: "#00E0F0" },
  chrome: { name: "Chrome MCP", logo: "shared/logos/googlechrome.svg", belt: "#0B1A20", hat: "hard", hatC: "#1070E0", chrome: true },
  github: { name: "GitHub", logo: "shared/logos/github.icon.svg", hat: "cap", hatC: "#161614" },
};
const RR = (x: number, y: number, w: number, h: number, f: string, k?: string, op?: number) => <rect key={k} x={x} y={y} width={w} height={h} fill={f} opacity={op} />;

// vest / coat / belt: open front so the mouth and blush stay visible; leaves the face and legs in body colour
const UniformBody: React.FC<{ kind: string; seat: number; pp: number }> = ({ kind, seat, pp }) => {
  const U = UNIFORMS[kind]; if (!U) return null;
  const s = seat, op = clamp(pp * 2);
  const out: React.ReactNode[] = [];
  if (U.vest) {
    out.push(RR(6, 14 + s, 5, 5, U.vest, "vl"), RR(19, 14 + s, 5, 5, U.vest, "vr"), RR(6, 17 + s, 18, 2, U.vest, "vb"));
    out.push(RR(11, 14 + s, 1, 3, mix(U.vest, "#000000", 0.25), "el"), RR(18, 14 + s, 1, 3, mix(U.vest, "#000000", 0.25), "er"));
    if (U.band) out.push(RR(6, 17 + s, 18, 1, U.band, "bd"));
    if (kind === "hyperframes") for (let i = 0; i < 9; i++) out.push(RR(6 + i * 2, 17 + s, 2, 1, i % 2 ? U.stripe! : U.hatC!, "st" + i));
  }
  if (U.belt) { out.push(RR(6, 17 + s, 18, 2, U.belt, "bt"), RR(14, 17 + s, 2, 2, "#C9A227", "bk"), RR(20, 16 + s, 2, 3, "#9AA3A6", "tool")); }
  return <g opacity={op}>{out}</g>;
};
// hat, glasses, visor and the REAL logo badge (pocket badge on his right chest, viewer's left, clear of the mouth)
const UniformTop: React.FC<{ kind: string; seat: number; pp: number; bp: number; visor: number; sx?: number; sy?: number; lean?: number }> = ({ kind, seat, pp, bp, visor, sx = 1, sy = 1, lean = 0 }) => {
  const U = UNIFORMS[kind]; if (!U) return null;
  const s = seat, drop = (1 - clamp(pp)) * -7, op = clamp(pp * 3);
  const hat: React.ReactNode[] = [];
  const c = U.hatC ?? "#000", hi = U.hatC ? mix(U.hatC, "#FFFFFF", 0.3) : "#fff", lo = U.hatC ? mix(U.hatC, "#000000", 0.25) : "#000";
  if (U.hat === "helmet") hat.push(RR(8, 2, 14, 1, c, "a"), RR(6, 3, 18, 4, c, "b"), RR(7, 3, 4, 1, hi, "c"), RR(14, 2, 2, 5, U.stripe!, "d"), RR(6, 6, 18, 1, lo, "e"));
  if (U.hat === "fire") hat.push(RR(9, 1, 12, 1, c, "a"), RR(7, 2, 16, 4, c, "b"), RR(4, 6, 22, 1, lo, "c"), RR(8, 2, 3, 1, hi, "d"), RR(13, 3, 4, 3, "#F5F7F6", "e"), RR(14, 4, 2, 1, c, "f"));
  if (U.hat === "beret") hat.push(RR(8, 4, 15, 1, c, "a"), RR(6, 5, 18, 2, c, "b"), RR(14, 3, 2, 1, lo, "c"), RR(8, 5, 4, 1, hi, "d"));
  if (U.hat === "hard") hat.push(RR(9, 2, 12, 1, c, "a"), RR(7, 3, 16, 3, c, "b"), RR(5, 6, 20, 1, lo, "c"), RR(14, 2, 2, 4, hi, "d"), RR(8, 3, 3, 1, hi, "e"));
  if (U.hat === "cap") hat.push(RR(8, 3, 14, 4, c, "a"), RR(18, 6, 9, 1, c, "b"), RR(14, 2, 2, 1, lo, "c"));
  const B = 6, bx = 6.5, by = 13 + s;
  return (
    <g>
      {U.glasses && <g opacity={op}>
        {[7, 18].map((gx, i) => <g key={i}>{RR(gx, 9 + s, 5, 1, "#F5F7F6")}{RR(gx, 13 + s, 5, 1, "#F5F7F6")}{RR(gx, 9 + s, 1, 5, "#F5F7F6")}{RR(gx + 4, 9 + s, 1, 5, "#F5F7F6")}</g>)}
        {RR(12, 10 + s, 6, 1, "#F5F7F6")}
      </g>}
      {hat.length > 0 && <g transform={`translate(0 ${drop + s})`} opacity={op}>{hat}</g>}
      {U.hat === "helmet" && visor > 0 && <g opacity={op}>{RR(7, 7 + s + (1 - visor) * -4, 16, 3, "#0B1A20", "v", 0.62)}{RR(8, 7 + s + (1 - visor) * -4, 5, 1, "#F5F7F6", "vh", 0.5)}</g>}
      {/* fix1211: one badge size for every uniform, the normalised glyph centred on its alpha box; the counter-transform
          undoes the sprite's breathing squash, lean and left/right facing, so the mark is never squashed or mirrored */}
      <g opacity={op} transform={`translate(${bx + B / 2} ${by + B / 2}) skewX(${-lean}) scale(${1 / sx} ${1 / sy}) scale(${bp * (0.4 + 0.6 * clamp(pp))}) translate(${-B / 2} ${-B / 2})`}>
        <SvgIconTile logo={U.logo} x={0} y={0} s={B} ring="#0B1A20" ringW={0.5} set="badge" />
      </g>
    </g>
  );
};
const Goggles: React.FC<{ seat: number; p: number }> = ({ seat, p }) => {
  const y = 9 + seat - (1 - clamp(p)) * 5;
  return <g>{RR(6, y + 1, 18, 1, "#2B3A40")}{RR(7, y, 6, 4, "#2B3A40")}{RR(17, y, 6, 4, "#2B3A40")}{RR(8, y + 1, 4, 2, "#F47C4A")}{RR(18, y + 1, 4, 2, "#F47C4A")}{RR(8, y + 1, 1, 1, "#F5F7F6")}{RR(18, y + 1, 1, 1, "#F5F7F6")}</g>;
};
// a prop in his right claw (viewer's right); y follows the arm
const Held: React.FC<{ kind: string; open: number; y: number; up: boolean }> = ({ kind, open, y, up }) => {
  const hx = 26, hy = (up ? 6 : 13) + y;
  const T = (els: React.ReactNode[], dx = 0, dy = 0) => <g transform={`translate(${hx + dx} ${hy + dy})`}>{els}</g>;
  switch (kind) {
    case "wheel": return T([RR(-1, -4, 7, 1, "#2B3A40", "a"), RR(-1, 2, 7, 1, "#2B3A40", "b"), RR(-2, -3, 1, 5, "#2B3A40", "c"), RR(6, -3, 1, 5, "#2B3A40", "d"), RR(2, -3, 1, 5, "#9AA3A6", "e"), RR(-1, -1, 7, 1, "#9AA3A6", "f"), RR(1, -2, 3, 3, "#2EAD33", "g")]);
    case "clapper": {
      const a = -28 * clamp(open);
      return T([<g key="top" transform={`rotate(${a} -1 -3)`}>{[0, 1, 2, 3].map((i) => RR(-1 + i * 2, -4, 2, 1, i % 2 ? "#F5F7F6" : "#0B1A20", "t" + i))}</g>,
        RR(-1, -3, 8, 1, "#F5F7F6", "m"), RR(-1, -2, 8, 4, "#0B1A20", "b"), RR(0, -1, 6, 1, "#F0A0F0", "c"), RR(0, 1, 4, 1, "#00E0F0", "d")]);
    }
    case "pen": return T([RR(0, -9, 2, 2, "#F5F7F6", "cap"), RR(0, -7, 2, 7, "#B5451B", "body"), RR(0, 0, 2, 1, "#F5F7F6", "rim"), RR(0.5, 1, 1, 2, "#0B1A20", "nib")]);
    case "magnifier": return T([RR(1, -6, 4, 1, "#F5F7F6", "a"), RR(1, -2, 4, 1, "#F5F7F6", "b"), RR(0, -5, 1, 3, "#F5F7F6", "c"), RR(5, -5, 1, 3, "#F5F7F6", "d"), RR(1, -5, 4, 3, "#9FD4DE", "g", 0.6), RR(-1, -1, 2, 2, "#7A5A3A", "h"), RR(-2, 1, 2, 2, "#7A5A3A", "i")]);
    case "book": return T([RR(-1, -4, 7, 6, "#3F7E8B", "a"), RR(-1, -4, 1, 6, "#0B1A20", "s"), RR(0, 1, 6, 1, "#F5F7F6", "p")]);
    case "coil": return T([RR(-1, -3, 6, 1, "#7A5A3A", "a"), RR(-1, 1, 6, 1, "#7A5A3A", "b"), RR(-2, -2, 1, 3, "#7A5A3A", "c"), RR(5, -2, 1, 3, "#7A5A3A", "d"), RR(4, 1, 3, 1, "#9AA3A6", "e")]);
    case "plug": return T([RR(0, -3, 5, 4, "#F5F7F6", "a"), RR(5, -2, 2, 1, "#9AA3A6", "b"), RR(5, 0, 2, 1, "#9AA3A6", "c"), RR(-3, -1, 3, 1, "#C9C2B8", "d")]);
  }
  return null;
};

// ---------- pixel prop sets (frame px host; anchor = bottom centre at x, y; u = px per unit) ----------
/** an svg on the unit grid, bottom-centre anchored, tagged for the bounds check */
export const PixelBox: React.FC<{ x: number; y: number; w: number; h: number; u: number; tag?: string; style?: React.CSSProperties; children: React.ReactNode }> = ({ x, y, w, h, u, tag = "prop", style, children }) => (
  <svg width={w * u} height={h * u} viewBox={`0 0 ${w} ${h}`} shapeRendering="crispEdges" style={{ position: "absolute", left: x - (w * u) / 2, top: y - h * u, overflow: "visible", ...style }}>
    <g data-clawd={tag}>{children}</g>
  </svg>
);

/** BOOK: a big pixel book (Perplexity teal cover with the real logo). open 0..1 opens it; tear 0..1 lifts the right page
 *  out (the page rises and tilts); torn: the page is gone. 40 x 18 units when open. */
export const Book: React.FC<{ x: number; y: number; u: number; open: number; tear?: number; torn?: boolean; logo?: string }> = ({ x, y, u, open, tear = 0, torn = false, logo = "shared/logos/perplexity.icon.svg" }) => {
  const o = clamp(open), W = 40, H = 22;
  const cover = "#3F7E8B", dark = "#244C55", page = "#F5F1EA", line = "#C9BBAF";
  const els: React.ReactNode[] = [];
  els.push(RR(2, 18, 36, 3, dark, "base"), RR(1, 21, 38, 1, "#0B1A20", "sh", 0.3));
  if (o < 0.5) {   // closed: a thick book lying flat, front cover up
    const k = 1 - o * 2;
    els.push(RR(4, 18 - 8 * k, 32, 8 * k, cover, "cv"), RR(4, 18 - 8 * k, 32, 1, mix(cover, "#FFFFFF", 0.25), "hl"), RR(5, 18 - 2, 30, 2, page, "pg"));
    if (k > 0.6) els.push(<image key="lg" href={staticFile(logo)} x={16} y={18 - 8 * k + 1.5} width={8} height={5} preserveAspectRatio="xMidYMid meet" />);
  } else {         // open flat: two pages, ruled lines, a spine
    els.push(RR(1, 14, 38, 4, cover, "cv"), RR(2, 12, 17, 6, page, "pl"), RR(21, 12, 17, 6, torn ? mix(page, "#000000", 0.08) : page, "pr"), RR(19, 11, 2, 7, dark, "sp"));
    for (let i = 0; i < 3; i++) els.push(RR(4, 13.5 + i * 1.4, 13, 0.5, line, "ll" + i));
    if (!torn) { for (let i = 0; i < 3; i++) els.push(RR(27, 13.5 + i * 1.4, 9, 0.5, line, "lr" + i)); els.push(<image key="lgp" href={staticFile(logo)} x={22.5} y={13} width={4} height={4} />); }
  }
  let page2: React.ReactNode = null;
  if (o >= 0.5 && tear > 0 && !torn) {   // the page being torn out: lifts, curls up and tilts toward camera
    const k = clamp(tear), lift = 10 * k, rot = -18 * k;
    page2 = <g transform={`translate(29.5 ${15 - lift}) rotate(${rot}) translate(-8.5 -3)`}>{RR(0, 0, 17, 6, page, "tp")}{[0, 1, 2].map((i) => RR(6, 1.5 + i * 1.4, 9, 0.5, line, "tl" + i))}{RR(0, 0, 1, 6, "#E3D9CC", "te")}<image href={staticFile(logo)} x={1.5} y={1} width={4} height={4} /></g>;
  }
  return <PixelBox x={x} y={y} w={W} h={H} u={u}>{els}{page2}</PixelBox>;
};

/** ENGINE: the research engine (teal machine, real badge, gear, chimney). on: seconds since it started (shudder + smoke) */
export const Engine: React.FC<{ x: number; y: number; u: number; rise?: number; on?: number; logo?: string; color?: string }> = ({ x, y, u, rise = 1, on = -1, logo = "shared/logos/perplexity.icon.svg", color = "#3F7E8B" }) => {
  const W = 30, H = 30, r = clamp(rise);
  const sh = on >= 0 ? Math.round(Math.sin(on * 70) * 0.6) : 0, lo = mix(color, "#000000", 0.3), hi = mix(color, "#FFFFFF", 0.25);
  const gearA = on >= 0 ? on * 400 : 0;
  const els: React.ReactNode[] = [
    RR(3, 12, 22, 14, color, "body"), RR(3, 12, 22, 1, hi, "top"), RR(3, 25, 22, 1, lo, "bt"), RR(2, 26, 24, 2, "#2B3A40", "feet"),
    RR(18, 3, 4, 9, "#2B3A40", "ch"), RR(17, 3, 6, 1, "#5A6A70", "chr"),
    RR(6, 15, 9, 9, "#F5F7F6", "badgebg"), <image key="lg" href={staticFile(logo)} x={7} y={16} width={7} height={7} preserveAspectRatio="xMidYMid meet" />,
    RR(17, 16, 6, 1, lo, "v1"), RR(17, 18, 6, 1, lo, "v2"), RR(17, 20, 6, 1, lo, "v3"),
    RR(17, 22, 2, 2, on >= 0 ? "#F47C4A" : "#5A6A70", "led"),
  ];
  const gear = <g key="gear" transform={`translate(26.5 18) rotate(${gearA})`}>{RR(-2, -2, 4, 4, "#9AA3A6")}{RR(-0.5, -3, 1, 6, "#9AA3A6")}{RR(-3, -0.5, 6, 1, "#9AA3A6")}{RR(-0.5, -0.5, 1, 1, "#2B3A40")}</g>;
  const smoke = on >= 0 ? [0, 1, 2].map((k) => {
    const per = 0.5, a = ((on - k * per / 3) % per + per) % per / per; if (on < k * per / 3) return null;
    const sz = 2 + a * 3;
    return <rect key={"s" + k} x={20 - sz / 2 + a * 3} y={2 - a * 9 - sz / 2} width={sz} height={sz} fill="#C9C2B8" opacity={(1 - a) * 0.9} />;
  }) : null;
  return (
    <PixelBox x={x + sh * u} y={y} w={W} h={H} u={u}>
      <g transform={`translate(0 ${(1 - r) * 28}) scale(1 ${Math.max(0.01, r)})`}>{els}{gear}</g>{r >= 1 && smoke}
    </PixelBox>
  );
};
