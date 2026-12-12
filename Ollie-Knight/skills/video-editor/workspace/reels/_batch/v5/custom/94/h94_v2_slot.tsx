// h94_v2_slot (2026-12-11, clawd1211, h94_ agent; reel 94 s2_views v2): "And the post that actually started this has over
// 8.8 million views". SLOT LEVER (option 2). Left: the real post rebuilt as a card (ASSETS.md). Right: a pixel slot machine
// whose three reels are the view count. Clawd poofs in on "And", points at the post on "post", the line is highlighted on
// "actually", he leaps and grabs the lever ball on "started", YANKS it down on "has", the reels spin on "over", and stop one by
// one on "8", ".8" and "million" (8 / .8 / M), jackpot: bulbs flash and coins burst out; VIEWS lights up on "views" and he
// cheers. Split panel; in screen mode the whole scene scales up 1.6x into the tall box.
// props: at, until, andAt, postAt, hiAt, strikeAt, hopAt, igniteAt, launchAt, pointAt, millionAt, viewsAt
import React from "react";
import { CustomProps } from "../../src/Section";
import { popT, HEAVY, INK, RUST, EMBER, TEAL, TEAL_D } from "../../kit";
import { ClawdSprite, Dust, placeClawd, P, Seg } from "../_shared/clawd";
import { XPostCard, Poof, clamp, ease, eOut, rnd } from "./h94_kit";

const GOLD = "#E3B23C";
const SYM = ["7", "3", "8", "K", "0", "5", "M", "2"];

const Reel: React.FC<{ t: number; spinAt: number; stopAt: number; final: string; w: number; h: number }> = ({ t, spinAt, stopAt, final, w, h }) => {
  const spinning = t >= spinAt && t < stopAt;
  const settle = t >= stopAt ? Math.sin(clamp((t - stopAt) / 0.18) * Math.PI) * (1 - clamp((t - stopAt) / 0.18)) * 18 : 0;
  const off = spinning ? ((t - spinAt) * 1900) % (h * SYM.length) : 0;
  const glow = t >= stopAt ? popT(t, stopAt, 300, 12) : 0;
  return (
    <div style={{ position: "relative", width: w, height: h, overflow: "hidden", borderRadius: 10, background: "#FFF8EC", boxShadow: "inset 0 10px 14px rgba(0,0,0,0.25), inset 0 -10px 14px rgba(0,0,0,0.25)" }}>
      {spinning ? (
        <div style={{ position: "absolute", left: 0, top: -off, width: w, filter: "blur(2px)" }}>
          {[...SYM, ...SYM].map((c, i) => <div key={i} style={{ height: h, display: "flex", alignItems: "center", justifyContent: "center", ...HEAVY, fontSize: h * 0.62, color: "#7D888C" }}>{c}</div>)}
        </div>
      ) : (
        <div style={{ position: "absolute", left: 0, top: settle, width: w, height: h, display: "flex", alignItems: "center", justifyContent: "center", ...HEAVY, fontSize: h * 0.62, color: t >= stopAt ? RUST : "#B9C2C5", transform: `scale(${t >= stopAt ? 1 + 0.12 * glow * (1 - clamp((t - stopAt - 0.15) / 0.2)) : 1})` }}>
          {t >= stopAt ? final : "?"}
        </div>
      )}
    </div>
  );
};

const H94V2Slot: React.FC<CustomProps> = ({ t, props: p, panel }) => {
  const at = p.at ?? 0;
  if (t < at || (p.until !== undefined && t >= p.until)) return null;
  const { andAt, postAt, hiAt, strikeAt, hopAt, igniteAt, launchAt, pointAt, millionAt, viewsAt } = p;
  const SCR = panel?.mode === "screen";
  // scene is designed in the split box (48, 240, 984 x 590); screen mode scales it 1.6x about the box's top centre
  const SC = SCR ? 1.6 : 1, OX = 540, OY = SCR ? 236 : 240;
  const U = 8, FEET = 786, FLOOR = 752;
  // ---- slot machine geometry (split px) ----
  const M = { x: 452, y: 330, w: 340, h: 440 };
  const PIV = { x: 832, y: 600 }, LEV = 190;
  const yank = t < hopAt ? 0 : t < hopAt + 0.12 ? ease((t - hopAt) / 0.12) : 1 - ease((t - hopAt - 0.35) / 0.3);
  // fixpass1211: the throw stops where his feet reach the floor (was 0.92 pi: he hung 118 px below the panel)
  const ball = { x: PIV.x, y: PIV.y - LEV * Math.cos(yank * Math.PI * 0.6) };
  const RW = 92, RH = 140;
  // ---- Clawd ----
  const CX = 888, HANG = (by: number): P => [ball.x + 2, by + 15 * U];
  const track: Seg[] = [
    { t0: at, t1: postAt, kind: "hold", to: [CX, FEET], mood: "happy" },
    { t0: postAt, t1: strikeAt, kind: "hold", pose: "fistpump", dir: -1, to: [CX, FEET], mood: "excited", emote: "sparkles" },
    { t0: hiAt, t1: hiAt + 0.25, kind: "fx", mood: "smug" },
    { t0: strikeAt, t1: strikeAt + 0.22, kind: "jump", from: [CX, FEET], to: HANG(PIV.y - LEV), h: 60 },
    { t0: strikeAt + 0.22, t1: hopAt, kind: "hold", pose: "dangle", to: HANG(PIV.y - LEV), mood: "excited" },
    { t0: hopAt, t1: igniteAt, kind: "hold", pose: "dangle", to: HANG(PIV.y - LEV), mood: "strain", emote: "exclaim" },
    { t0: igniteAt, t1: igniteAt + 0.15, kind: "jump", from: [PIV.x + 2, FEET - 8], to: [CX, FEET], h: 10, stomp: true },
    { t0: igniteAt + 0.15, t1: launchAt, kind: "hold", to: [CX, FEET], mood: "wide" },
    { t0: launchAt, t1: pointAt, kind: "hold", pose: "fistpump", dir: -1, to: [CX, FEET], mood: "excited" },
    { t0: pointAt, t1: millionAt, kind: "hold", pose: "fistpump", dir: -1, to: [CX, FEET], mood: "excited" },
    { t0: millionAt, t1: millionAt + 3, kind: "hold", pose: "hooray", to: [CX, FEET], mood: "excited", emote: "sparkles" },
  ];
  const toBox = (q: P): [number, number] => [q[0], q[1]];
  const pl = placeClawd(track, t, toBox);
  const hanging = t >= strikeAt + 0.22 && t < igniteAt;
  if (hanging) { pl.x = ball.x + 2; pl.y = Math.min(FEET - 8, ball.y + 15 * U); pl.gy = pl.y; pl.pose.armL = pl.pose.armR = "up"; }
  const inP = t < andAt ? 0 : popT(t, andAt, 320, 13);
  // ---- post card ----
  const cardIn = t < at ? 0 : popT(t, Math.max(at, postAt - 0.12), 300, 12);
  const hi = clamp((t - hiAt) / 0.3);
  const lights = t >= millionAt;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
      {/* backdrop: the box, a casino carpet */}
      <div style={{ position: "absolute", left: SCR ? 35 : 48, top: SCR ? 220 : 240, width: SCR ? 1010 : 984, height: SCR ? 1250 : 590, borderRadius: 24, overflow: "hidden", background: `radial-gradient(120% 90% at 50% 20%, #12505C 0%, ${TEAL} 45%, #08323B 100%)` }}>
        <div style={{ position: "absolute", left: 0, top: OY + (FLOOR - OY) * SC - (SCR ? 220 : 240), width: "100%", height: 1300, background: "#5A1F2E" }}>
          {Array.from({ length: 60 }, (_, i) => <div key={i} style={{ position: "absolute", left: (i % 12) * 90 + (Math.floor(i / 12) % 2) * 45, top: Math.floor(i / 12) * 44 + 12, width: 18, height: 18, transform: "rotate(45deg)", background: "#7A3040" }} />)}
        </div>
      </div>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: `scale(${SC})`, transformOrigin: `${OX}px ${OY}px` }}>
        {/* the post */}
        <div data-clawd="prop" data-clawd-id="post" style={{ position: "absolute", left: 66, top: 288, width: 360, height: 470, transform: `scale(${0.6 + 0.4 * cardIn}) rotate(${-2 * (1 - cardIn)}deg)`, opacity: clamp(cardIn * 3), transformOrigin: "50% 100%" }}>
          <XPostCard hi={hi} />
        </div>
        {/* slot machine */}
        <div data-clawd="prop" data-clawd-id="slot" style={{ position: "absolute", left: M.x, top: M.y, width: M.w, height: M.h }}>
          <div style={{ position: "absolute", left: 0, top: 70, width: M.w, height: M.h - 70, borderRadius: 26, background: RUST, boxShadow: "inset 0 -18px 0 rgba(0,0,0,0.22), 0 16px 30px rgba(0,0,0,0.35)" }} />
          {/* marquee: VIEWS */}
          <div style={{ position: "absolute", left: 20, top: 0, width: M.w - 40, height: 84, borderRadius: "22px 22px 8px 8px", background: TEAL_D, border: `5px solid ${GOLD}`, boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ ...HEAVY, fontSize: 48, letterSpacing: 2, color: t >= viewsAt ? EMBER : "#3B4A50", textShadow: t >= viewsAt ? `0 0 18px ${EMBER}` : "none", transform: `scale(${t >= viewsAt ? 1 + 0.18 * (1 - clamp((t - viewsAt) / 0.25)) : 1})` }}>VIEWS</div>
            {Array.from({ length: 10 }, (_, i) => <div key={i} style={{ position: "absolute", left: 8 + i * 28.5, top: -14, width: 12, height: 12, borderRadius: 6, background: lights && (Math.floor(t * 12) + i) % 2 ? "#FFF3B0" : "#8C6A1E" }} />)}
          </div>
          {/* reel window */}
          <div style={{ position: "absolute", left: 22, top: 118, width: M.w - 44, height: RH + 28, borderRadius: 16, background: TEAL_D, display: "flex", gap: 8, padding: 14, boxSizing: "border-box" }}>
            <Reel t={t} spinAt={igniteAt} stopAt={launchAt} final="8" w={RW} h={RH} />
            <Reel t={t} spinAt={igniteAt} stopAt={pointAt} final=".8" w={RW} h={RH} />
            <Reel t={t} spinAt={igniteAt} stopAt={millionAt} final="M" w={RW} h={RH} />
          </div>
          {lights && <div style={{ position: "absolute", left: 22, top: 118, width: M.w - 44, height: RH + 28, borderRadius: 16, boxShadow: `0 0 0 6px ${(Math.floor(t * 10) % 2) ? GOLD : EMBER}` }} />}
          {/* coin tray */}
          <div style={{ position: "absolute", left: 60, top: M.h - 90, width: M.w - 120, height: 44, borderRadius: 12, background: "#5E220C", boxShadow: "inset 0 10px 0 rgba(0,0,0,0.3)" }} />
          {/* lever pivot */}
          <div style={{ position: "absolute", left: M.w - 4, top: PIV.y - M.y - 26, width: 34, height: 52, borderRadius: 10, background: "#7D888C" }} />
        </div>
        {/* lever rod + ball (foreshortened pull toward us) */}
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          <line data-clawd="prop" data-clawd-id="lever" x1={PIV.x} y1={PIV.y} x2={ball.x} y2={ball.y} stroke="#C9D2D1" strokeWidth={12} strokeLinecap="round" />
          <circle cx={ball.x} cy={ball.y} r={26} fill={EMBER} stroke="#8C3A14" strokeWidth={5} />
        </svg>
        {/* coins burst on "million" */}
        {t >= millionAt && Array.from({ length: 16 }, (_, i) => {
          const c = t - millionAt - i * 0.02; if (c < 0) return null;
          const vx = (rnd(i, 1) - 0.5) * 700, vy = -500 - rnd(i, 2) * 450;
          const x = M.x + M.w / 2 + vx * c, y = Math.min(M.y + M.h - 70 + vy * c + 1500 * c * c, FEET - 6 - (i % 3) * 8);
          return <div key={i} style={{ position: "absolute", left: x - 14, top: y - 14, width: 28, height: 28, borderRadius: 14, background: GOLD, border: "4px solid #A87A14", boxSizing: "border-box", transform: `scaleX(${Math.abs(Math.cos(c * 14 + i))})` }} />;
        })}
        <Poof t={t} at={andAt} x={CX} y={FEET - 80} s={0.8} />
        <Dust track={track} t={t} toBox={toBox} u={U} />
        {pl.visible && t >= andAt && (
          <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: `scale(${inP})`, transformOrigin: `${CX}px ${FEET}px` }}>
            <ClawdSprite x={pl.x} y={pl.y} gy={hanging ? pl.y : pl.gy} air={hanging ? 0 : pl.air} u={U} pose={pl.pose} id="h94_v2_slot" shadow={!hanging} />
          </div>
        )}
      </div>
    </div>
  );
};
export default H94V2Slot;
