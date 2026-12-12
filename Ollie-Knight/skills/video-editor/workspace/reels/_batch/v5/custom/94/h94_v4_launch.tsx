// h94_v4_launch (2026-12-11, clawd1211, h94_ agent; reel 94 s2_views v4): "And the post that actually started this has over 8.8
// million views". ROCKET VIEWS, re-staged as a LAUNCH PAD. The real post (card, ASSETS.md) on the left, the view counter
// rocket on its pad on the right. Clawd PARACHUTES in on "And" and lands by the launch console on "post" (points at it),
// the line is highlighted on "actually", he stomps the big red button on "started" (countdown lamps light), runs to the
// rocket on "has" and grabs its fin as it ignites on "over"; LIFT OFF on "8" with him clinging on, the camera follows it up
// (post and pad drop away, stars stream past) while the counter races to 8.8M on "million"; VIEWS slams on "views" and he
// kicks his legs. Split panel throughout (scales 1.6x into the box in screen mode).
// props: at, until, andAt, postAt, hiAt, strikeAt, thisAt, hopAt, igniteAt, launchAt, pointAt, millionAt, viewsAt
import React from "react";
import { CustomProps } from "../../src/Section";
import { popT, INK, RUST, EMBER, TEAL, TEAL_D } from "../../kit";
import { ClawdSprite, Dust, placeClawd, P, Seg } from "../_shared/clawd";
import { XPostCard, clamp, ease, eOut, rnd } from "./h94_kit";
import { Rocket, fmt } from "./h94_rocket";

const H94V4Launch: React.FC<CustomProps> = ({ t, props: p, panel }) => {
  const at = p.at ?? 0;
  if (t < at || (p.until !== undefined && t >= p.until)) return null;
  const { andAt, postAt, hiAt, strikeAt, thisAt, hopAt, igniteAt, launchAt, millionAt, viewsAt } = p;
  const SCR = panel?.mode === "screen";
  const SC = SCR ? 1.6 : 1, OX = 540, OY = SCR ? 236 : 240;
  const U = 8, PAD = 790;
  // altitude after lift off (world px) and the camera that follows it once it passes 230 px
  const dt = Math.max(0, t - launchAt);
  const alt = t < launchAt ? 0 : 900 * dt * dt + 140 * dt;
  const cam = Math.max(0, alt - 230);
  // fixpass1211: the ground (post, console, tower) no longer slides out under the panel edge: it sinks 24 px and fades as the
  // camera leaves it, so every prop stays inside the panel on every frame (the bounds probe ignores clip paths)
  const leave = clamp(cam / 200), sink = 24 * leave;
  const shake = t >= igniteAt ? Math.sin(t * 90) * (t < launchAt ? 3 : 1.5) : 0;
  const RCX = 720 + shake, RBY = PAD - alt + cam;
  const s = clamp((t - launchAt) / (millionAt - launchAt));
  const val = t < launchAt ? 0 : 8.8e6 * (Math.pow(10, 3.2 * s) - 1) / (Math.pow(10, 3.2) - 1);
  const num = t >= millionAt ? 1 + 0.25 * (1 - clamp((t - millionAt) / 0.25)) : 1;
  const views = t >= viewsAt ? 1 + clamp((t - viewsAt) / 0.2) : 0;
  const flame = t < igniteAt ? 0 : t < launchAt ? 0.5 : 1;
  // ---- Clawd: parachute in, console, run to the rocket, cling to its fin ----
  const BTN = { x: 500, y: PAD - 58 };
  const FIN: [number, number] = [RCX - 150, RBY - 18];
  const track: Seg[] = [
    { t0: at, t1: postAt, kind: "hold", to: [440, PAD], mood: "happy" },
    { t0: postAt, t1: hiAt, kind: "hold", pose: "fistpump", dir: -1, to: [440, PAD], mood: "excited", emote: "sparkles" },
    { t0: hiAt, t1: strikeAt - 0.2, kind: "hold", to: [440, PAD], mood: "smug" },
    { t0: strikeAt - 0.2, t1: strikeAt, kind: "jump", from: [440, PAD], to: [BTN.x, BTN.y], h: 60, stomp: true },
    { t0: strikeAt, t1: hopAt, kind: "hold", pose: "stomp", to: [BTN.x, BTN.y], mood: "excited" },
    { t0: hopAt, t1: igniteAt, kind: "jump", from: [BTN.x, BTN.y], to: [RCX - 150, PAD], h: 40 },
    { t0: igniteAt, t1: millionAt, kind: "hold", pose: "dangle", to: [RCX - 150, PAD], mood: "strain", emote: "sweat" },
    { t0: millionAt, t1: millionAt + 2, kind: "hold", pose: "dangle", to: [RCX - 150, PAD], mood: "excited", emote: "sparkles" },
  ];
  const toBox = (q: P): [number, number] => [q[0], q[1]];
  const pl = placeClawd(track, t, toBox);
  // parachute descent before "post"
  const chute = t < postAt;
  if (chute) { const c = clamp((t - at) / (postAt - at)); pl.y = 560 + (PAD - 560) * ease(c); pl.gy = PAD; pl.pose.armL = pl.pose.armR = "up"; }
  const clinging = t >= igniteAt;
  if (clinging) { pl.x = FIN[0]; pl.y = Math.min(PAD, FIN[1] + 15 * U); pl.gy = pl.y; pl.pose.armL = pl.pose.armR = "up";
    if (t >= viewsAt) pl.pose.legs = pl.pose.legs.map((l: number, i: number) => l + Math.sin(t * 30 + i) * 0.8); }
  const cardIn = popT(t, Math.max(at, postAt - 0.12), 300, 12);
  const lamps = [strikeAt, thisAt, hopAt].map((a) => t >= a);
  const btnDown = t >= strikeAt && t < strikeAt + 0.15 ? 6 : 0;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
      <div style={{ position: "absolute", left: SCR ? 35 : 48, top: SCR ? 220 : 240, width: SCR ? 1010 : 984, height: SCR ? 1250 : 590, borderRadius: 24, overflow: "hidden", background: `linear-gradient(180deg, ${TEAL_D} 0%, #0E3440 55%, ${TEAL} 100%)` }}>
        {Array.from({ length: 40 }, (_, i) => { const y = ((rnd(i, 3) * 1300 + cam * 0.6) % 1300); return <div key={i} style={{ position: "absolute", left: rnd(i, 1) * 1000, top: y - 20, width: 5, height: 5 + Math.min(60, cam > 0 ? 30 : 0), background: INK, opacity: 0.5 }} />; })}
      </div>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: `scale(${SC})`, transformOrigin: `${OX}px ${OY}px`, clipPath: SCR ? undefined : "inset(240px 48px 1090px 48px round 24px)" }}>
        {/* the world below (drops away as the camera follows the rocket) */}
        {leave < 1 && <div style={{ position: "absolute", left: 0, top: sink, width: 1080, height: 1920, opacity: 1 - leave }}>
          <div style={{ position: "absolute", left: 48, top: PAD, width: 984, height: 60, background: "#2B3A40" }} />
          <div data-clawd="prop" data-clawd-id="post" style={{ position: "absolute", left: 70, top: 300, width: 336, height: 438, transform: `scale(${(0.6 + 0.4 * cardIn) * 336 / 360})`, transformOrigin: "0 100%", opacity: clamp(cardIn * 3) }}>
            <XPostCard hi={clamp((t - hiAt) / 0.3)} />
          </div>
          {/* console + big red button + countdown lamps */}
          <div data-clawd="prop" data-clawd-id="console" style={{ position: "absolute", left: BTN.x - 60, top: BTN.y, width: 120, height: PAD - BTN.y, borderRadius: "10px 10px 0 0", background: "#3F4E55" }}>
            <div style={{ position: "absolute", left: 30, top: -18 + btnDown, width: 60, height: 22, borderRadius: "30px 30px 4px 4px", background: "#D0342C" }} />
            {lamps.map((on, k) => <div key={k} style={{ position: "absolute", left: 18 + k * 32, top: 22, width: 20, height: 20, borderRadius: 10, background: on ? EMBER : "#22323A", boxShadow: on ? `0 0 12px ${EMBER}` : "none" }} />)}
          </div>
          {/* launch tower */}
          <div style={{ position: "absolute", left: 900, top: PAD - 330, width: 40, height: 330, background: "repeating-linear-gradient(45deg, #7D888C 0 8px, transparent 8px 22px)", borderLeft: "6px solid #7D888C", borderRight: "6px solid #7D888C", boxSizing: "border-box" }} />
        </div>}
        {/* smoke at ignition / lift off */}
        {t >= igniteAt && [0, 1, 2, 3, 4, 5].map((k) => {
          const c = clamp((t - igniteAt - k * 0.05) / 0.7), side = k % 2 ? 1 : -1;
          return <div key={"sm" + k} style={{ position: "absolute", left: 720 + side * (50 + 120 * c) - 30 - 20 * c, top: PAD + cam - 40 - 30 * c, width: 60 + 40 * c, height: 60 + 40 * c, borderRadius: "50%", background: INK, opacity: 0.4 * (1 - c) }} />;
        })}
        <Rocket cx={RCX} by={RBY} label={fmt(val)} num={num} views={views} flame={flame} t={t} />
        {t >= millionAt && t < millionAt + 0.35 && (() => { const c = (t - millionAt) / 0.35, R = 60 + 150 * eOut(c);
          return <div style={{ position: "absolute", left: RCX - R, top: RBY - 135 - R, width: 2 * R, height: 2 * R, borderRadius: "50%", border: `8px solid ${EMBER}`, opacity: 1 - c, boxSizing: "border-box" }} />; })()}
        {/* parachute */}
        {chute && t >= at && <svg data-clawd="prop" data-clawd-id="chute" width={160} height={116} viewBox="0 25 200 145" style={{ position: "absolute", left: pl.x - 80, top: pl.y - 22 * U - 116, overflow: "visible" }}>
          <path d="M 10 90 Q 100 -30 190 90 Z" fill={RUST} stroke={TEAL_D} strokeWidth={5} />
          <path d="M 70 90 Q 100 10 130 90" fill={EMBER} />
          {[10, 70, 130, 190].map((x, k) => <line key={k} x1={x} y1={90} x2={100 + (k < 2 ? -40 : 40)} y2={170} stroke="#C9B8A6" strokeWidth={3} />)}
        </svg>}
        {!chute && <Dust track={track} t={t} toBox={toBox} u={U} />}
        {pl.visible && <ClawdSprite x={pl.x} y={pl.y} gy={clinging || chute ? pl.y : pl.gy} air={clinging || chute ? 0 : pl.air} u={U} pose={pl.pose} id="h94_v4_launch" shadow={!clinging && !chute} />}
      </div>
    </div>
  );
};
export default H94V4Launch;
