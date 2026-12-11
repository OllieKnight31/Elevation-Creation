// h94_v3_key (2026-12-11, clawd1211, h94_ agent; reel 94 s2_typed v3): "One guy on X typed a single thing into Claude Code, the
// model number of his parents' TV, and that's it". ONE GIANT KEY PRESS (option 3). The designed Claude Code window with a
// GIANT Enter key standing on it. Clawd poofs onto the key on "One"; on "typed" the composer fills with "My parents' TV:" and
// an illegible scribbled code (never a real number); he holds up one claw on "single", crouches on "thing", leaps on "into"
// and STOMPS the giant key on "Claude": shockwave, the message sends (the only one). Fist pump on "Code"; "model number"
// ringed; the little TV pops up on "parents'" and switches on on "TV"; he dusts his hands on "that's it".
// props: at, until, inAt, noteAt, writeAt, singleAt, thingAt, throwAt, landAt, codeAt, modelAt, frameAt, tvAt, dustAt, itAt
import React from "react";
import { interpolate } from "remotion";
import { CustomProps } from "../../src/Section";
import { popT, INK, RUST, EMBER, TEAL_D } from "../../kit";
import { ClawdSprite, Dust, placeClawd, P, Seg } from "../_shared/clawd";
import { ChatWin, chatGeo, MiniTV, Poof, DustOff, dustPose, Scribble, clamp, ease } from "./h94_kit";

const H94V3Key: React.FC<CustomProps> = ({ t, props: p, panel }) => {
  const at = p.at ?? 0;
  if (t < at || (p.until !== undefined && t >= p.until)) return null;
  const { inAt, writeAt, singleAt, thingAt, throwAt, landAt, codeAt, modelAt, frameAt, tvAt, dustAt, itAt } = p;
  const box = panel?.box ? { x: panel.box[0], y: panel.box[1], w: panel.box[2], h: panel.box[3] } : { x: 50, y: 240, w: 980, h: 590 };
  const G = chatGeo(box, 1.4);
  const U = 8;
  // the giant key, standing on the composer edge at the left
  const KEY = { x: 150, w: 240, h: 110 };
  const press = t >= landAt ? (t < landAt + 0.08 ? ease((t - landAt) / 0.08) : 1 - ease((t - landAt - 0.12) / 0.2)) : 0;
  const keyTop = G.FEET - KEY.h + 26 * press;
  const CX = KEY.x + KEY.w / 2, TOP = G.FEET - KEY.h;
  const track: Seg[] = [
    { t0: inAt, t1: writeAt, kind: "hold", to: [CX, TOP], mood: "happy" },
    { t0: writeAt, t1: singleAt, kind: "hold", to: [CX, TOP], mood: "smug" },
    { t0: singleAt, t1: thingAt, kind: "hold", to: [CX, TOP], mood: "excited", emote: "sparkles" },
    { t0: thingAt, t1: throwAt, kind: "hold", to: [CX, TOP], mood: "strain" },
    { t0: throwAt, t1: landAt, kind: "jump", from: [CX, TOP], to: [CX, TOP + 26], h: 120, stomp: true },
    { t0: landAt, t1: codeAt, kind: "hold", to: [CX, TOP + 26 * 0], mood: "wide", emote: "exclaim" },
    { t0: codeAt, t1: modelAt, kind: "hold", pose: "fistpump", dir: 1, to: [CX, TOP], mood: "excited", emote: "sparkles" },
    { t0: modelAt, t1: frameAt, kind: "hold", to: [CX, TOP], mood: "happy" },
    { t0: frameAt, t1: dustAt, kind: "hold", to: [CX, TOP], mood: "wide" },
    { t0: dustAt, t1: itAt, kind: "hold", to: [CX, TOP], mood: "smug" },
    { t0: itAt, t1: itAt + 1, kind: "hold", to: [CX, TOP], mood: "smug", emote: "sparkles" },
  ];
  const toBox = (q: P): [number, number] => [q[0], q[1]];
  const pl = placeClawd(track, t, toBox);
  if (t >= landAt && t < codeAt) { pl.y = keyTop; pl.gy = keyTop; }
  if (t >= singleAt && t < thingAt) { pl.pose.armR = "up"; pl.pose.armL = "side"; }
  if (t >= thingAt && t < throwAt) { pl.pose.dy = 1.5; pl.pose.sy = 0.88; pl.pose.armL = pl.pose.armR = "side"; }
  if (t >= throwAt && t < landAt) { pl.pose.armL = pl.pose.armR = "up"; }
  if (t >= modelAt && t < frameAt) { pl.pose.armR = "fwd"; pl.pose.lx = 1; }
  const dusting = t >= dustAt && t < itAt + 0.1;
  if (dusting) dustPose(pl.pose, t, dustAt);
  if (t >= itAt + 0.1) pl.pose.armL = pl.pose.armR = "down";
  const inP = t < inAt ? 0 : popT(t, inAt, 320, 13);
  // composer: typed on "typed", the code scribbled on after it, sent on the stomp
  const composer = { text: "My parents' TV:", t0: writeAt, rate: 40, sendAt: landAt, focusAt: writeAt };
  const scrib = clamp((t - singleAt + 0.1) / (thingAt - singleAt));
  const sent = t >= landAt + 1 / 30;
  const tvIn = t < frameAt ? 0 : popT(t, frameAt, 260, 10);
  const wave = t >= landAt && t < landAt + 0.35 ? (t - landAt) / 0.35 : -1;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
      <ChatWin t={t} G={G} at={at} landAt={landAt} modelAt={modelAt} composer={composer} />
      {t >= writeAt && !sent && (
        <div style={{ position: "absolute", left: G.box.x + (28 + 24 + 236) * G.Z, top: G.fy(G.compTop + 25), width: 200 * G.Z, height: 34 * G.Z }}>
          <Scribble w={200 * G.Z} h={34 * G.Z} p={scrib} color={RUST} />
        </div>
      )}
      {/* the parents' TV */}
      {t >= frameAt && <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: `scale(${interpolate(tvIn, [0, 1], [0.4, 1])})`, transformOrigin: "495px 470px", opacity: clamp(tvIn * 3) }}>
        <MiniTV x={410} y={338} w={150} t={t} onAt={tvAt} />
      </div>}
      {/* the giant Enter key */}
      <div data-clawd="prop" data-clawd-id="key" style={{ position: "absolute", left: KEY.x, top: keyTop, width: KEY.w, height: G.FEET - keyTop }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: KEY.w, height: "100%", borderRadius: 18, background: "#9AA3A6" }} />
        <div style={{ position: "absolute", left: 12, top: 6, width: KEY.w - 24, height: Math.max(20, KEY.h - 26 - 26 * press), borderRadius: 14, background: INK, boxShadow: "inset 0 -6px 0 #D0D9D8", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width={70} height={50} viewBox="0 0 28 20" style={{ opacity: 1 - 0.4 * press }}><path d="M24 2 V11 H6 M10 6 L5 11 L10 16" fill="none" stroke={TEAL_D} strokeWidth={3.4} strokeLinecap="square" /></svg>
        </div>
      </div>
      {wave >= 0 && [0, 1].map((k) => <div key={k} style={{ position: "absolute", left: CX - (50 + 100 * wave) * (1 + k * 0.4), top: G.FEET - 20 - (20 + 60 * wave) * (1 + k * 0.4), width: 2 * (50 + 100 * wave) * (1 + k * 0.4), height: 2 * (20 + 60 * wave) * (1 + k * 0.4), borderRadius: "50%", border: `6px solid ${EMBER}`, opacity: (1 - wave) * (1 - k * 0.4), boxSizing: "border-box" }} />)}
      <Poof t={t} at={inAt} x={CX} y={TOP - 80} s={0.9} />
      {dusting && <DustOff t={t} at={dustAt} x={pl.x} feet={TOP} u={U} />}
      <Dust track={track} t={t} toBox={toBox} u={U} />
      {pl.visible && t >= inAt && (
        <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: `scale(${inP})`, transformOrigin: `${CX}px ${TOP}px` }}>
          <ClawdSprite x={pl.x} y={pl.y} gy={pl.gy} air={pl.air} u={U} pose={pl.pose} id="h94_v3_key" />
        </div>
      )}
    </div>
  );
};
export default H94V3Key;
