// h94_v2_sticker (2026-12-11, clawd1211, h94_ agent; reel 94 s2_typed v2): "One guy on X typed a single thing into Claude Code,
// the model number of his parents' TV, and that's it". MODEL STICKER (option 2). Full screen first: the BACK of the parents'
// TV, its model sticker ("TV model no." over an illegible scribble and a barcode). Clawd poofs in on "One", points at the
// sticker on "guy", digs a claw under its corner and PEELS it on "typed", holds the single sticker up on "single", winds up
// on "thing"; cut to split on "into": the designed Claude Code window, the sticker flies in and SLAPS into place on "Claude"
// as the only message; fist pump on "Code"; "model number" ringed; the little TV pops in back first on "parents'" and spins
// round and switches on on "TV"; he dusts his hands on "that's it". The model number is never shown (scribble only).
// props: at, until, inAt, noteAt, writeAt, singleAt, thingAt, throwAt, landAt, codeAt, modelAt, frameAt, tvAt, dustAt, itAt
import React from "react";
import { interpolate } from "remotion";
import { CustomProps } from "../../src/Section";
import { popT, INK, RUST, TEAL_D } from "../../kit";
import { ClawdSprite, Dust, placeClawd, P, Seg } from "../_shared/clawd";
import { roomLayout, Room, ChatWin, chatGeo, NoteCard, MiniTV, Poof, DustOff, dustPose, clamp, ease } from "./h94_kit";

const H94V2Sticker: React.FC<CustomProps> = ({ t, props: p, panel }) => {
  const at = p.at ?? 0;
  if (t < at || (p.until !== undefined && t >= p.until)) return null;
  const { inAt, noteAt, writeAt, singleAt, thingAt, throwAt, landAt, codeAt, modelAt, frameAt, tvAt, dustAt, itAt } = p;
  const SCR = panel?.mode === "screen";
  if (SCR || t < throwAt) {
    // ================= the back of the TV (screen layout when full, the split room otherwise)
    const L = roomLayout(panel, 9, 14);
    const { FEET, U } = L;
    const K = L.FULL ? 1 : 0.55;
    const TB = L.FULL ? { x: 110, y: 300, w: 860, h: 800 } : { x: 300, y: 262, w: 640, h: 470 };
    const SW = 360 * K, SH = 270 * K;
    const ST = { x: TB.x + TB.w - SW - 60 * K, y: TB.y + TB.h - SH - (L.FULL ? 110 : 50) * K };   // fixpass1211: higher in screen mode
    const CX = L.FULL ? 430 : 230;
    const track: Seg[] = [
      { t0: inAt, t1: noteAt, kind: "hold", to: [CX, FEET], mood: "happy" },
      { t0: noteAt, t1: writeAt, kind: "hold", pose: "fistpump", dir: 1, to: [CX, FEET], mood: "excited", emote: "exclaim" },
      { t0: writeAt, t1: writeAt + 0.2, kind: "run", from: [CX, FEET], to: [CX + 90 * K, FEET], dir: 1 },
      { t0: writeAt + 0.2, t1: singleAt, kind: "hold", to: [CX + 90 * K, FEET], mood: "strain" },
      { t0: singleAt, t1: thingAt, kind: "hold", to: [CX + 90 * K, FEET], mood: "excited", emote: "sparkles" },
      { t0: thingAt, t1: throwAt + 1, kind: "hold", to: [CX + 90 * K, FEET], mood: "smug" },
    ];
    const toBox = (q: P): [number, number] => [q[0], q[1]];
    const pl = placeClawd(track, t, toBox);
    const peel = clamp((t - writeAt - 0.2) / (singleAt - writeAt - 0.2));
    const pulling = t >= writeAt + 0.2 && t < singleAt;
    if (pulling) { pl.pose.armR = "up"; pl.pose.armL = "fwd"; pl.pose.lean = -6 * peel; }
    if (t >= singleAt) { pl.pose.armR = "up"; pl.pose.armL = "side"; }
    if (t >= thingAt) { pl.pose.lean = -10; }
    const clR: [number, number] = [pl.x + 10.5 * U, pl.y + (-15 + pl.pose.dy) * U];
    // sticker: hinged on its top right corner while peeling, then held over his head
    const off = t >= singleAt;
    const upP = off ? popT(t, singleAt, 300, 12) : 0;
    const sx = off ? clR[0] - SW / 2 : ST.x, sy = off ? clR[1] - SH - 10 - 20 * upP : ST.y;
    const rot = off ? -6 + 3 * Math.sin((t - singleAt) * 16) * Math.max(0, 1 - (t - singleAt) / 0.5) : -(L.FULL ? 24 : 34) * ease(peel);
    const inP = t < inAt ? 0 : popT(t, inAt, 320, 13);
    return (
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
        <Room L={L} />
        {/* the TV, from behind: plastic back, vents, screws, stand */}
        <div data-clawd="prop" data-clawd-id="tvback" style={{ position: "absolute", left: TB.x, top: TB.y, width: TB.w, height: TB.h, borderRadius: 18 * K + 6, background: "#2A2F36", boxShadow: "0 20px 40px rgba(0,0,0,0.4), inset 0 0 0 6px #22262C" }}>
          {Array.from({ length: 7 }, (_, i) => <div key={i} style={{ position: "absolute", left: TB.w * 0.12, top: TB.h * 0.12 + i * 34 * K, width: TB.w * 0.42, height: 14 * K, borderRadius: 7, background: "#1B1F24" }} />)}
          {[[0.06, 0.06], [0.94, 0.06], [0.06, 0.94], [0.94, 0.94]].map(([a, b], i) => <div key={i} style={{ position: "absolute", left: TB.w * a - 9, top: TB.h * b - 9, width: 18, height: 18, borderRadius: 9, background: "#4A525C" }} />)}
          <div style={{ position: "absolute", left: TB.w * 0.62, top: TB.h * 0.14, width: TB.w * 0.22, height: TB.h * 0.2, borderRadius: 10, background: "#1F2329" }} />
          {/* the patch the sticker leaves behind */}
          <div style={{ position: "absolute", left: ST.x - TB.x, top: ST.y - TB.y, width: SW, height: SH, borderRadius: 8, border: "3px dashed #4A525C", boxSizing: "border-box" }} />
        </div>
        <div data-clawd="prop" data-clawd-id="sticker" style={{ position: "absolute", left: sx, top: sy, width: SW, height: SH, transformOrigin: off ? "50% 100%" : "100% 0%",
          transform: `rotate(${rot}deg) scale(${1 + 0.06 * upP * (1 - clamp((t - singleAt - 0.2) / 0.2))})` }}>
          <NoteCard w={SW} h={SH} scrib={1} kind="sticker" s={K} />
          {!off && peel > 0 && <div style={{ position: "absolute", left: 0, bottom: 0, width: 80 * K * (0.4 + peel), height: 80 * K * (0.4 + peel), background: "linear-gradient(45deg, #D6D0C4 50%, transparent 50%)" }} />}
        </div>
        <Poof t={t} at={inAt} x={CX} y={FEET - 10 * U} s={U / 8} />
        <Dust track={track} t={t} toBox={toBox} u={U} />
        {pl.visible && t >= inAt && (
          <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: `scale(${inP})`, transformOrigin: `${CX}px ${FEET}px` }}>
            <ClawdSprite x={pl.x} y={pl.y} gy={pl.gy} air={pl.air} u={U} pose={pl.pose} id="h94_v2_sticker" />
          </div>
        )}
      </div>
    );
  }
  // ================= split: the Claude Code window
  const box = panel?.box ? { x: panel.box[0], y: panel.box[1], w: panel.box[2], h: panel.box[3] } : { x: 50, y: 240, w: 980, h: 590 };
  const G = chatGeo(box, 1.4);
  const U = 8, CX = 232, FEET = G.FEET;
  const track: Seg[] = [
    { t0: at, t1: landAt, kind: "hold", to: [CX, FEET], mood: "excited" },
    { t0: landAt, t1: codeAt, kind: "hold", to: [CX, FEET], mood: "wide" },
    { t0: codeAt, t1: modelAt, kind: "hold", pose: "fistpump", dir: -1, to: [CX, FEET], mood: "excited", emote: "sparkles" },
    { t0: modelAt, t1: frameAt, kind: "hold", to: [CX, FEET], mood: "happy" },
    { t0: frameAt, t1: dustAt, kind: "hold", to: [CX, FEET], mood: "wide", emote: "exclaim", emoteDur: 0.3 },
    { t0: dustAt, t1: itAt, kind: "hold", to: [CX, FEET], mood: "smug" },
    { t0: itAt, t1: itAt + 1, kind: "hold", to: [CX, FEET], mood: "smug", emote: "sparkles" },
  ];
  const toBox = (q: P): [number, number] => [q[0], q[1]];
  const pl = placeClawd(track, t, toBox);
  if (t < landAt) { pl.pose.armR = t < throwAt + 0.08 ? "up" : "fwd"; pl.pose.lean = t < throwAt + 0.08 ? -8 : 6; }
  if (t >= modelAt && t < frameAt) { pl.pose.armR = "fwd"; pl.pose.lx = 1; }
  const dusting = t >= dustAt && t < itAt + 0.1;
  if (dusting) dustPose(pl.pose, t, dustAt);
  if (t >= itAt + 0.1) pl.pose.armL = pl.pose.armR = "down";
  // sticker flight: from over his head into the bubble slot, slapping flat (it becomes the message)
  const SW = 230, SH = 172;
  const held = { x: CX + 10 - SW / 2 + 84, y: FEET - 15 * U - SH - 10 };
  const fly = ease(clamp((t - throwAt) / (landAt - throwAt)));
  const morph = clamp((t - landAt + 0.06) / 0.12);
  const sx = held.x + (G.BUB.x - held.x) * fly, sy = held.y + (G.BUB.y - held.y) * fly - 80 * Math.sin(Math.PI * fly);
  const sw = SW + (G.BUB.w - SW) * fly, sh = SH + (G.BUB.h - SH) * fly;
  const slap = t >= landAt && t < landAt + 0.2 ? 1 - (t - landAt) / 0.2 : 0;
  // the parents' TV: pops in back first on "parents'", spins round and switches on on "TV"
  const tvIn = t < frameAt ? 0 : popT(t, frameAt, 260, 10);
  const spin = t < tvAt - 0.12 ? 0 : clamp((t - tvAt + 0.12) / 0.12);
  const flipX = Math.abs(Math.cos(spin * Math.PI));
  const front = spin >= 0.5;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
      <ChatWin t={t} G={G} at={at} landAt={landAt} modelAt={modelAt} rise={false} />
      {t >= frameAt && (
        <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: `scale(${interpolate(tvIn, [0, 1], [0.4, 1])}) scaleX(${flipX})`, transformOrigin: "230px 440px", opacity: clamp(tvIn * 3) }}>
          {front ? <MiniTV x={110} y={345} w={240} t={t} onAt={tvAt} /> : (
            <div data-clawd="prop" data-clawd-id="minitv" style={{ position: "absolute", left: 110, top: 345, width: 260, height: 155, borderRadius: 8, background: "#2A2F36" }}>
              <div style={{ position: "absolute", left: 160, top: 90, width: 70, height: 50, borderRadius: 4, border: "2px dashed #4A525C" }} />
            </div>
          )}
        </div>
      )}
      {t >= throwAt && t < landAt + 0.12 && (
        <div data-clawd="prop" data-clawd-id="sticker" style={{ position: "absolute", left: sx, top: sy, width: sw, height: sh, transform: `rotate(${-8 * (1 - fly) + 10 * Math.sin(Math.PI * fly)}deg)`, opacity: 1 - morph }}>
          <NoteCard w={sw} h={sh} scrib={1} kind="sticker" s={sw / 360} />
        </div>
      )}
      {slap > 0 && [0, 1, 2, 3, 4, 5, 6, 7].map((k) => {
        const a = (k / 8) * Math.PI * 2, r = 30 + 90 * (1 - slap);
        return <div key={k} style={{ position: "absolute", left: G.BUB.x + G.BUB.w / 2 + Math.cos(a) * (G.BUB.w / 2 + r) - 8, top: G.BUB.y + G.BUB.h / 2 + Math.sin(a) * (G.BUB.h / 2 + r * 0.6) - 8, width: 16, height: 16, background: RUST, opacity: slap }} />;
      })}
      {dusting && <DustOff t={t} at={dustAt} x={pl.x} feet={FEET} u={U} />}
      <Dust track={track} t={t} toBox={toBox} u={U} />
      {pl.visible && <ClawdSprite x={pl.x} y={pl.y} gy={pl.gy} air={pl.air} u={U} pose={pl.pose} id="h94_v2_sticker" />}
    </div>
  );
};
export default H94V2Sticker;
