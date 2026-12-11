// h94_rocket (2026-12-11, clawd1211, h94_ agent; reel 94 s2_views): "And the post that actually started this has over 8.8 million
// views". ROCKET VIEWS. A clean rebuilt X post window (x.com, the real post's author line, handle, first line and date, from the
// logged out capture reels/94/assets/xpost.png; the author photo is a plain neutral disc). A pixel rocket stands on the post's
// right; its view counter is painted on its side. Clawd hops in with a giant match on "post", the first line is highlighted on
// "actually", he strikes the match and lights the fuse on "started", jumps onto the rocket's nose on "has", it ignites on "over"
// and LAUNCHES on "8": the window falls away, speed lines stream past, the counter races up and lands on 8.8M on "million"; he
// fist pumps and VIEWS slams on "views".
// props: at, until?, postAt, hiAt, strikeAt, hopAt, igniteAt, launchAt, millionAt, viewsAt
import React from "react";
import { interpolate } from "remotion";
import { CustomProps } from "../../src/Section";
import { popT, BODY, HEAVY, INK, RUST, EMBER, PEN, TEAL, TEAL_D } from "../../kit";
import { RebuiltWinView } from "../_shared/rebuiltwin";
import { ClawdSprite, Dust, placeClawd, P, Seg } from "../_shared/clawd";

const U = 8;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const eIn = (p: number) => Math.pow(clamp(p), 3);
const eOut = (p: number) => 1 - Math.pow(1 - clamp(p), 3);
const ease = (p: number) => { p = clamp(p); return p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2; };
const rnd = (i: number, k = 1) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };
const XINK = "#0F1419", XGREY = "#536471", XBLUE = "#1D9BF0";
const NAME: React.CSSProperties = { ...BODY, fontWeight: 800, color: XINK, letterSpacing: 0 };

export const fmt = (v: number) => {
  if (v >= 1e6) return (Math.floor(v / 1e5) / 10).toFixed(1) + "M";
  if (v >= 1e4) return Math.floor(v / 1e3) + "K";
  if (v >= 1e3) return (Math.floor(v / 1e2) / 10).toFixed(1) + "K";
  return String(Math.floor(v));
};

// the rocket, centred on cx with its base (fin bottoms) at by, frame px
export const Rocket: React.FC<{ cx: number; by: number; label: string; num: number; views: number; flame: number; t: number }> = ({ cx, by, label, num, views, flame, t }) => {
  const fl = flame > 0 ? 0.8 + 0.2 * Math.sin(t * 60) : 0;
  return (
    <div data-clawd="prop" data-clawd-id="rocket" style={{ position: "absolute", left: cx - 160, top: by - 300, width: 320, height: 300 + 18 * flame }}>
      <svg width={320} height={318} viewBox="0 0 320 318" style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        {flame > 0 && <>
          <path d={`M 108 300 Q 160 ${300 + 30 * flame * fl} 212 300 Z`} fill={EMBER} />
          <path d={`M 130 300 Q 160 ${300 + 18 * flame * fl} 190 300 Z`} fill={INK} />
        </>}
        {/* fins */}
        <path d="M 42 190 L 4 268 L 4 300 L 42 262 Z" fill={RUST} stroke={TEAL_D} strokeWidth={6} strokeLinejoin="round" />
        <path d="M 278 190 L 316 268 L 316 300 L 278 262 Z" fill={RUST} stroke={TEAL_D} strokeWidth={6} strokeLinejoin="round" />
        {/* nozzle */}
        <path d="M 112 270 L 208 270 L 222 300 L 98 300 Z" fill="#2B3A40" stroke={TEAL_D} strokeWidth={6} strokeLinejoin="round" />
        {/* body */}
        <rect x={40} y={90} width={240} height={184} rx={18} fill={INK} stroke={TEAL_D} strokeWidth={6} />
        <rect x={43} y={236} width={234} height={16} fill={RUST} />
        {/* nose: a rounded cone with a flat top for a rider */}
        <path d="M 40 96 Q 64 24 130 4 L 190 4 Q 256 24 280 96 Z" fill={RUST} stroke={TEAL_D} strokeWidth={6} strokeLinejoin="round" />
      </svg>
      {/* the counter painted on its side */}
      <div style={{ position: "absolute", left: 40, top: 100, width: 240, height: 130, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        <div style={{ ...HEAVY, fontSize: 64, lineHeight: 1, color: RUST, whiteSpace: "nowrap", transform: `scale(${num})` }}>{label}</div>
        <div style={{ ...HEAVY, fontSize: 36, lineHeight: 1, marginTop: 8, color: views > 0 ? TEAL_D : "#7D888C", transform: `scale(${1 + 0.25 * views * (1 - clamp((views - 1) * 4))})` }}>VIEWS</div>
      </div>
    </div>
  );
};

const H94Rocket: React.FC<CustomProps> = ({ t, props: p, panel }) => {
  const at = p.at ?? 0;
  if (t < at || (p.until !== undefined && t >= p.until)) return null;
  const { postAt, hiAt, strikeAt, hopAt, igniteAt, launchAt, millionAt, viewsAt } = p;
  const W = { x: 50, y: 240, w: 980, h: 590 };
  // ---- rocket: on the post (right), then lifted off and centred while the world streams past ----
  // screen mode (face dropped, from lift off): the sky fills the safe area, the rocket is 1.8x and the rider u 14
  const SCR = panel?.mode === "screen" && !!panel.box;
  const SB = SCR ? panel!.box! : [48, 240, 984, 590];
  const S = SCR ? 1.8 : 1, UR = SCR ? 14 : U;
  const R0 = { cx: 852, by: 800 }, R1 = { cx: 540, by: 782 };
  const lift = ease((t - launchAt) / 0.38);
  const shake = t >= igniteAt ? (rnd(Math.floor(t * 30), 2) - 0.5) * (t < launchAt ? 5 : 3) : 0;
  const rcx = R0.cx + (R1.cx - R0.cx) * lift + shake, rby = R0.by + (R1.by - R0.by) * lift - 26 * Math.sin(Math.PI * clamp((t - launchAt) / 0.38)) + Math.sin(t * 9) * 4 * clamp((t - launchAt) / 0.4);
  let rdx = rcx - R0.cx, rdy = rby - R0.by;
  let rcxS = rcx, rbyS = rby;
  if (SCR) {   // lifts from the bottom of the safe area to its resting height, bobbing, centred
    rcxS = 540 + shake * 1.5;
    rbyS = 1330 + (1220 - 1330) * lift - 40 * Math.sin(Math.PI * clamp((t - launchAt) / 0.38)) + Math.sin(t * 9) * 6 * clamp((t - launchAt) / 0.4);
  }
  // counter: 0 until launch, races up (exponential, like a rocket speeding up) and lands on 8.8M on "million"
  const s = clamp((t - launchAt) / (millionAt - launchAt));
  const val = t < launchAt ? 0 : s >= 1 ? 8.8e6 : 8.8e6 * (Math.pow(10, 3.2 * s) - 1) / (Math.pow(10, 3.2) - 1);
  const num = t >= millionAt ? interpolate(popT(t, millionAt, 340, 11), [0, 1], [1.35, 1]) : 1;
  const views = t >= viewsAt ? 1 + clamp((t - viewsAt) / 0.25) : 0;
  const flame = t >= igniteAt ? Math.min(1, (t - igniteAt) / 0.08) * (t < launchAt ? 0.6 : 1) : 0;
  // ---- window: presents, then drops away on launch ----
  const drop = eIn((t - launchAt) / 0.3);
  const winOn = drop < 1 && !SCR;   // screen mode cuts straight to the sky
  // ---- Clawd: hops in with the match, lights the fuse, rides the rocket ----
  const NOSE: [number, number] = [R0.cx, R0.by - 300];
  const ST: [number, number] = [610, 786];
  const track: Seg[] = [
    { t0: at, t1: postAt, kind: "jump", from: [430, 786], to: ST, h: 70 },
    { t0: postAt, t1: hiAt, kind: "hold", pose: "fistpump", dir: -1, to: ST, mood: "happy" },
    { t0: hiAt, t1: strikeAt, kind: "hold", to: ST, mood: "smug" },
    { t0: strikeAt, t1: hopAt, kind: "hold", to: ST, mood: "wide", emote: "exclaim", emoteDur: 0.3 },
    { t0: hopAt, t1: igniteAt, kind: "jump", from: ST, to: NOSE, h: 90 },
    { t0: igniteAt, t1: launchAt, kind: "hold", pose: "sit", to: NOSE, mood: "wide", emote: "sweat" },
    { t0: launchAt, t1: millionAt, kind: "hold", pose: "sit", to: NOSE, mood: "excited" },
    { t0: millionAt, t1: millionAt + 3, kind: "hold", pose: "sit", to: NOSE, mood: "excited", emote: "sparkles" },
  ];
  const toBox = (q: P): [number, number] => (t >= igniteAt && q[0] === NOSE[0] && q[1] === NOSE[1] ? [q[0] + rdx, q[1] + rdy] : [q[0], q[1]]);
  const pl = placeClawd(track, t, toBox);
  if (SCR) { pl.x = rcxS; pl.y = rbyS - 300 * S; pl.gy = pl.y; }
  const riding = t >= igniteAt;
  if (t >= hiAt && t < hopAt) { pl.pose.armR = "fwd"; pl.pose.lx = 1; }
  if (riding) {
    pl.pose.armL = pl.pose.armR = "fwd";
    if (t >= millionAt) { const w = Math.sin((t - millionAt) * 24) > 0; pl.pose.armR = "high"; pl.pose.armL = t >= viewsAt ? (w ? "high" : "up") : "fwd"; pl.pose.armRy = w ? -1 : 0; }
  }
  // the match: in his right claw until he jumps; lit on "started"
  const lit = t >= strikeAt;
  const holdMatch = t < hopAt;
  const claw: [number, number] = [pl.x + 10.5 * U, pl.y + (pl.pose.armR === "up" || pl.pose.armR === "high" ? -15 : pl.pose.armR === "fwd" ? -9.5 : -7.5) * U + pl.pose.dy * U];
  // fuse: from the nozzle's left foot along the post bottom; the spark runs it from "started" to "has"
  const fuseA: [number, number] = [R0.cx - 50, R0.by - 4], fuseB: [number, number] = [ST[0] + 120, ST[1] + 8];
  const burn = clamp((t - strikeAt) / (hopAt - strikeAt));
  const sparkP: [number, number] = [fuseB[0] + (fuseA[0] - fuseB[0]) * burn, fuseB[1] + (fuseA[1] - fuseB[1]) * burn - 10 * Math.sin(Math.PI * burn)];
  const hi = clamp((t - hiAt) / 0.25);
  const pE = (k: number) => popT(t, postAt + k * 2 / 30, 300, 16);
  const blk = (k: number): React.CSSProperties => ({ opacity: clamp(pE(k) * 2), transform: `translateY(${(1 - pE(k)) * 14}px)` });
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
      {/* sky behind the post: revealed when the window falls away */}
      <div style={{ position: "absolute", left: SB[0], top: SB[1], width: SB[2], height: SB[3], borderRadius: 24, overflow: "hidden", background: `linear-gradient(180deg, ${TEAL_D} 0%, #0E3440 55%, ${TEAL} 100%)`, opacity: t >= launchAt ? 1 : 0 }}>
        {Array.from({ length: 26 }, (_, i) => {
          const x = rnd(i, 1) * SB[2], sp = t >= launchAt ? (t - launchAt) * (500 + 300 * rnd(i, 2)) * S : 0, y = ((rnd(i, 3) * SB[3] + sp) % (SB[3] + 30)) - 10;
          return <div key={"st" + i} style={{ position: "absolute", left: x, top: y, width: 6, height: 6, background: INK, opacity: 0.5 }} />;
        })}
        {Array.from({ length: 12 }, (_, i) => {
          const x = 40 + rnd(i, 5) * (SB[2] - 80), L = (90 + rnd(i, 6) * 120) * S, sp = t >= launchAt ? (t - launchAt) * 2400 * S : 0, y = ((rnd(i, 7) * (SB[3] + 110) + sp) % (SB[3] + 230)) - 200;
          return Math.abs(x - (rcxS - SB[0])) < 190 * S ? null : <div key={"sl" + i} style={{ position: "absolute", left: x, top: y, width: 5, height: L, borderRadius: 3, background: INK, opacity: 0.35 }} />;
        })}
        {/* a cloud bank rushing past on lift off */}
        {[0, 1, 2].map((k) => {
          const y = SB[3] - 120 * S + (t - launchAt) * 1500 * S - k * 40;
          return t >= launchAt && y < SB[3] + 110 ? <div key={"c" + k} style={{ position: "absolute", left: 60 + k * 330, top: y, width: 300 * S, height: 90 * S, borderRadius: 45 * S, background: INK, opacity: 0.18 }} /> : null;
        })}
      </div>
      {/* the rebuilt X post */}
      {winOn && (
        <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: `translateY(${drop * 640}px) rotate(${drop * 4}deg)`, transformOrigin: "540px 830px", opacity: 1 - drop * 0.6 }}>
          <RebuiltWinView t={t} p={{ ...W, at, url: "x.com/gathint/status", title: "Post", enter: "present" }}>
            {() => (
              <div style={{ position: "absolute", left: 0, top: 0, width: W.w, height: W.h - 64, background: "#FFFFFF" }}>
                <div style={{ position: "absolute", left: 40, top: 26, display: "flex", gap: 22, alignItems: "center", ...blk(0) }}>
                  <div style={{ width: 84, height: 84, borderRadius: 42, background: "#CFD9DE" }} />
                  <div>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <div style={{ ...NAME, fontSize: 38 }}>Gathin | AI × Robotics</div>
                      <svg width={36} height={36} viewBox="0 0 24 24"><path d="M12 1.5 L14.6 3.6 L17.9 3.2 L18.9 6.4 L21.8 8 L20.9 11.2 L22.5 14.1 L19.9 16.2 L19.6 19.5 L16.3 19.9 L14.4 22.6 L12 20.9 L9.6 22.6 L7.7 19.9 L4.4 19.5 L4.1 16.2 L1.5 14.1 L3.1 11.2 L2.2 8 L5.1 6.4 L6.1 3.2 L9.4 3.6 Z" fill={XBLUE} /><path d="M7.5 12.2 L10.6 15.2 L16.6 8.9" fill="none" stroke="#fff" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" /></svg>
                    </div>
                    <div style={{ ...BODY, fontSize: 34, color: XGREY, marginTop: 2 }}>@gathint</div>
                  </div>
                </div>
                <div style={{ position: "absolute", left: 40, top: 150, width: 470, ...BODY, fontWeight: 500, fontSize: 48, lineHeight: 1.18, color: XINK, ...blk(1) }}>
                  <span style={{ backgroundImage: `linear-gradient(rgba(244,124,74,0.45), rgba(244,124,74,0.45))`, backgroundRepeat: "no-repeat", backgroundSize: `${hi * 100}% 100%`,
                    boxDecorationBreak: "clone", WebkitBoxDecorationBreak: "clone", padding: "0 4px" } as any}>Vibe coded my parents' TV this afternoon!</span>
                </div>
                <div style={{ position: "absolute", left: 40, top: 362, ...BODY, fontWeight: 500, fontSize: 34, color: XGREY, ...blk(2) }}>9:51 · 17 Oct 2026</div>
                <div style={{ position: "absolute", left: 40, top: 430, display: "flex", gap: 30, ...BODY, fontWeight: 500, fontSize: 34, color: XGREY, ...blk(3) }}>
                  {[["M4 5 H20 V16 H11 L6 20 V16 H4 Z", "972"], ["M3 14 L12 5 L21 14 M12 5 V20", "35k"]].map(([d, n], k) => (
                    <div key={k} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <svg width={34} height={34} viewBox="0 0 24 24"><path d={k === 1 ? "M12 20 L4.5 12.5 A4.2 4.2 0 0 1 12 7 A4.2 4.2 0 0 1 19.5 12.5 Z" : d} fill="none" stroke={XGREY} strokeWidth={2} strokeLinejoin="round" /></svg>{n}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </RebuiltWinView>
        </div>
      )}
      {/* fuse and its spark (on the post, before lift off) */}
      {t < launchAt && t >= postAt && (
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", opacity: clamp(pE(3) * 2) }}>
          <path d={`M ${fuseB[0]} ${fuseB[1]} Q ${(fuseA[0] + fuseB[0]) / 2} ${fuseB[1] + 16} ${fuseA[0]} ${fuseA[1]}`} fill="none" stroke="#2B3A40" strokeWidth={7} strokeLinecap="round" data-clawd="prop" data-clawd-id="fuse"
            pathLength={1} strokeDasharray={1} strokeDashoffset={-burn} />
          {t >= strikeAt && t < hopAt + 0.15 && [0, 1, 2, 3, 4, 5].map((k) => {
            const a = (k / 6) * Math.PI * 2 + t * 20, r = 10 + 8 * rnd(k, Math.floor(t * 30));
            return <rect key={k} x={sparkP[0] + Math.cos(a) * r - 3} y={sparkP[1] + Math.sin(a) * r - 3} width={6} height={6} fill={k % 2 ? EMBER : INK} />;
          })}
        </svg>
      )}
      {/* the rocket (rides above the falling window) */}
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: SCR ? `translate(${rcxS - rcx}px, ${rbyS - rby}px) scale(${S})` : undefined, transformOrigin: `${rcx}px ${rby}px` }}>
        <Rocket cx={rcx} by={rby} label={fmt(val)} num={num} views={views} flame={flame} t={t} />
      </div>
      {/* smoke puffs at ignition */}
      {t >= igniteAt && t < launchAt + 0.5 && [0, 1, 2, 3].map((k) => {
        const c = ((t - igniteAt) * 2.2 + k * 0.25) % 1, side = k % 2 ? 1 : -1;
        return <div key={"sm" + k} style={{ position: "absolute", left: rcxS + side * (60 + 90 * c) * S - 24 * S, top: Math.min(rbyS - (30 + 40 * c) * S, SCR ? 1330 : 770), width: (48 + 30 * c) * S, height: (48 + 30 * c) * S, borderRadius: "50%", background: INK, opacity: 0.45 * (1 - c) }} />;
      })}
      {/* counter landing burst on "million" */}
      {t >= millionAt && t < millionAt + 0.35 && (() => {
        const c = (t - millionAt) / 0.35, R = (60 + 140 * eOut(c)) * S;
        return <div style={{ position: "absolute", left: rcxS - R, top: rbyS - 135 * S - R, width: 2 * R, height: 2 * R, borderRadius: "50%", border: `8px solid ${EMBER}`, opacity: 1 - c, boxSizing: "border-box" }} />;
      })()}
      {/* Clawd */}
      {!SCR && <Dust track={track} t={t} toBox={toBox} u={U} />}
      {pl.visible && <ClawdSprite x={pl.x} y={pl.y} gy={pl.gy} air={pl.air} u={UR} pose={pl.pose} id="h94_rider" shadow={!riding} />}
      {/* his giant match */}
      {holdMatch && t >= at && (
        <div data-clawd="prop" data-clawd-id="match" style={{ position: "absolute", left: claw[0] - 6, top: claw[1] - 86, width: 12, height: 96 }}>
          <div style={{ position: "absolute", left: 0, top: 18, width: 12, height: 78, background: "#E9D3A8", borderRadius: 3 }} />
          <div style={{ position: "absolute", left: -4, top: 0, width: 20, height: 24, borderRadius: 10, background: lit ? "#2B3A40" : RUST }} />
          {lit && <svg width={40} height={56} viewBox="0 0 40 56" style={{ position: "absolute", left: -14, top: -44, overflow: "visible" }}>
            <path d={`M 20 ${4 + 3 * Math.sin(t * 40)} Q 36 30 20 52 Q 4 30 20 ${4 + 3 * Math.sin(t * 40)} Z`} fill={EMBER} />
            <path d="M 20 24 Q 28 38 20 50 Q 12 38 20 24 Z" fill={INK} />
          </svg>}
        </div>
      )}
    </div>
  );
};
export default H94Rocket;
