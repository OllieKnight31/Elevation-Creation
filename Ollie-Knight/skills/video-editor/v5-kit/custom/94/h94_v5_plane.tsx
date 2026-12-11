// h94_v5_plane (2026-12-11, clawd1211, h94_ agent; reel 94 s2_typed v5): "One guy on X typed a single thing into Claude Code, the
// model number of his parents' TV, and that's it". PAPER PLANE (fresh word play on sending one thing). The designed Claude
// Code window; Clawd poofs onto the composer on "One" with a note reading "TV model no."; on "typed" he scribbles the
// (illegible) code on it, holds up the single note on "single", FOLDS it into a paper plane on "thing" and launches it on
// "into": it loops over the chat and lands as the only message on "Claude" (unfolding into the bubble); fist pump on
// "Code"; "model number" ringed. Full screen on "parents'": the living room and the parents' TV, dark; it switches on on
// "TV" (Clawd points, amazed) and he dusts his hands, smug, on "that's it".
// props: at, until, inAt, noteAt, writeAt, singleAt, thingAt, throwAt, landAt, codeAt, modelAt, frameAt, tvAt, dustAt, itAt
import React from "react";
import { CustomProps } from "../../src/Section";
import { popT, INK, RUST, TEAL_D } from "../../kit";
import { ClawdSprite, Dust, placeClawd, P, Seg } from "../_shared/clawd";
import { roomLayout, Room, TV, Clutter, Glints, ChatWin, chatGeo, NoteCard, Poof, DustOff, dustPose, clamp, ease } from "./h94_kit";

const Plane: React.FC<{ s: number }> = ({ s }) => (
  <svg width={160 * s} height={90 * s} viewBox="0 0 160 90" style={{ position: "absolute", left: -80 * s, top: -45 * s, overflow: "visible" }}>
    <path d="M 0 40 L 160 10 L 60 54 Z" fill="#FBE3C4" stroke="#C98A4E" strokeWidth={3} />
    <path d="M 60 54 L 160 10 L 74 84 Z" fill="#F6CFA0" stroke="#C98A4E" strokeWidth={3} />
    <path d="M 0 40 L 60 54 L 50 64 Z" fill="#E8C49A" />
  </svg>
);

const H94V5Plane: React.FC<CustomProps> = ({ t, props: p, panel }) => {
  const at = p.at ?? 0;
  if (t < at || (p.until !== undefined && t >= p.until)) return null;
  const { inAt, noteAt, writeAt, singleAt, thingAt, throwAt, landAt, codeAt, modelAt, frameAt, tvAt, dustAt, itAt } = p;
  const SCR = panel?.mode === "screen";
  if (SCR || t >= frameAt) {
    // ================= the living room: the parents' TV switches on
    const L = roomLayout(panel, 9, 14);
    const { FEET, U } = L;
    const CX = L.FULL ? 300 : 230;
    const track: Seg[] = [
      { t0: frameAt, t1: tvAt, kind: "hold", to: [CX, FEET], mood: "smug" },
      { t0: tvAt, t1: dustAt, kind: "hold", to: [CX, FEET], mood: "wide", emote: "exclaim", emoteDur: 0.35 },
      { t0: dustAt, t1: itAt, kind: "hold", to: [CX, FEET], mood: "smug" },
      { t0: itAt, t1: itAt + 1, kind: "hold", to: [CX, FEET], mood: "smug", emote: "sparkles" },
    ];
    const toBox = (q: P): [number, number] => [q[0], q[1]];
    const pl = placeClawd(track, t, toBox);
    if (t >= tvAt && t < dustAt) { pl.pose.armR = "up"; pl.pose.lx = 1; pl.pose.ly = -1; }
    const dusting = t >= dustAt && t < itAt + 0.1;
    if (dusting) dustPose(pl.pose, t, dustAt);
    if (t >= itAt + 0.1) pl.pose.armL = pl.pose.armR = "down";
    const on = t >= tvAt;
    return (
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
        <Room L={L} />
        <TV L={L} glow={on ? clamp((t - tvAt) / 0.2) : 0} bg={on ? undefined : "#05090B"} back={!on}
          screen={on ? <Clutter /> : undefined}
          over={t >= tvAt && t < tvAt + 0.14 ? <div style={{ position: "absolute", inset: 0, background: "#FFFFFF", opacity: 0.85 * (1 - (t - tvAt) / 0.14) }} /> : undefined} />
        {dusting && <DustOff t={t} at={dustAt} x={pl.x} feet={FEET} u={U} />}
        <Dust track={track} t={t} toBox={toBox} u={U} />
        {pl.visible && <ClawdSprite x={pl.x} y={pl.y} gy={pl.gy} air={pl.air} u={U} pose={pl.pose} id="h94_v5_plane" />}
      </div>
    );
  }
  // ================= split: the Claude Code window
  const box = panel?.box ? { x: panel.box[0], y: panel.box[1], w: panel.box[2], h: panel.box[3] } : { x: 50, y: 240, w: 980, h: 590 };
  const G = chatGeo(box, 1.4);
  const U = 8, CX = 232, FEET = G.FEET;
  const track: Seg[] = [
    { t0: inAt, t1: noteAt, kind: "hold", to: [CX, FEET], mood: "happy" },
    { t0: noteAt, t1: writeAt, kind: "hold", to: [CX, FEET], mood: "smug" },
    { t0: writeAt, t1: singleAt, kind: "hold", to: [CX, FEET], mood: "strain" },
    { t0: singleAt, t1: thingAt, kind: "hold", to: [CX, FEET], mood: "excited", emote: "sparkles" },
    { t0: thingAt, t1: throwAt, kind: "hold", to: [CX, FEET], mood: "smug" },
    { t0: throwAt, t1: codeAt, kind: "hold", to: [CX, FEET], mood: "wide" },
    { t0: codeAt, t1: modelAt, kind: "hold", pose: "fistpump", dir: 1, to: [CX, FEET], mood: "excited", emote: "sparkles" },
    { t0: modelAt, t1: frameAt, kind: "hold", to: [CX, FEET], mood: "happy" },
  ];
  const toBox = (q: P): [number, number] => [q[0], q[1]];
  const pl = placeClawd(track, t, toBox);
  const holding = t >= noteAt && t < throwAt;
  if (holding) { pl.pose.armL = pl.pose.armR = "fwd"; pl.pose.lx = 1; }
  if (t >= writeAt && t < singleAt) { const k = Math.floor((t - writeAt) * 15) % 2; pl.pose.armRy = k ? -1 : 0.5; }
  if (t >= singleAt && t < thingAt) { pl.pose.armL = pl.pose.armR = "up"; }
  if (t >= throwAt && t < throwAt + 0.15) { pl.pose.armR = "up"; pl.pose.lean = 10; }
  if (t >= modelAt) { pl.pose.armR = "fwd"; pl.pose.lx = 1; }
  const inP = t < inAt ? 0 : popT(t, inAt, 320, 13);
  // note held in front, then folded into a plane on "thing"
  const NW = 300, NH = 214;
  const up = t >= singleAt ? -70 * popT(t, singleAt, 300, 12) : 0;
  const nx = CX + 70, ny = FEET - 9.5 * U - NH + 30 + up;
  const fold = clamp((t - thingAt) / 0.16);
  const scrib = clamp((t - writeAt) / (singleAt - writeAt - 0.04));
  const nIn = t < noteAt ? 0 : popT(t, noteAt, 320, 14);
  // plane flight: a loop over the chat, landing at the bubble
  const f = clamp((t - throwAt) / (landAt - throwAt));
  const p0: [number, number] = [nx + NW / 2, ny + NH / 2], p1: [number, number] = [G.BUB.x + G.BUB.w / 2, G.BUB.y + G.BUB.h / 2];
  const loopR = 70;
  const lx = p0[0] + (p1[0] - p0[0]) * f + Math.sin(f * Math.PI * 2) * loopR * (1 - f);
  const ly = p0[1] + (p1[1] - p0[1]) * f - Math.sin(f * Math.PI) * 120 - (1 - Math.cos(f * Math.PI * 2)) * loopR * 0.6 * (1 - f);
  const heading = Math.atan2(p1[1] - p0[1] - 120 * Math.PI * Math.cos(f * Math.PI) * 0.3 + Math.sin(f * Math.PI * 2) * 200 * (1 - f), p1[0] - p0[0] + Math.cos(f * Math.PI * 2) * 300 * (1 - f)) * 180 / Math.PI;
  const flying = t >= throwAt && t < landAt;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
      <ChatWin t={t} G={G} at={at} landAt={landAt} modelAt={modelAt} />
      {holding && t >= noteAt && (
        <div data-clawd="prop" data-clawd-id="note" style={{ position: "absolute", left: nx, top: ny, width: NW, height: NH, transform: `scale(${(0.3 + 0.7 * nIn) * (1 - 0.6 * fold)}, ${(0.3 + 0.7 * nIn) * (1 - 0.75 * fold)}) rotate(${-4}deg)`, transformOrigin: "50% 50%", opacity: fold < 1 ? 1 : 0 }}>
          <NoteCard w={NW} h={NH} scrib={scrib} s={NW / 336} />
        </div>
      )}
      {holding && fold >= 1 && <div data-clawd="prop" data-clawd-id="plane" style={{ position: "absolute", left: p0[0], top: p0[1], width: 0, height: 0, transform: "rotate(-14deg)" }}><Plane s={1} /></div>}
      {flying && <div data-clawd="prop" data-clawd-id="plane" style={{ position: "absolute", left: lx, top: ly, width: 0, height: 0, transform: `rotate(${heading}deg)` }}><Plane s={1 - 0.2 * f} /></div>}
      {flying && [1, 2, 3, 4].map((k) => { const ff = Math.max(0, f - k * 0.05); const x = p0[0] + (p1[0] - p0[0]) * ff + Math.sin(ff * Math.PI * 2) * loopR * (1 - ff), y = p0[1] + (p1[1] - p0[1]) * ff - Math.sin(ff * Math.PI) * 120 - (1 - Math.cos(ff * Math.PI * 2)) * loopR * 0.6 * (1 - ff);
        return <div key={k} style={{ position: "absolute", left: x - 5, top: y - 5, width: 10, height: 10, borderRadius: 5, background: INK, opacity: 0.5 - k * 0.1 }} />; })}
      <Poof t={t} at={inAt} x={CX} y={FEET - 80} s={0.9} />
      <Dust track={track} t={t} toBox={toBox} u={U} />
      {pl.visible && t >= inAt && (
        <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: `scale(${inP})`, transformOrigin: `${CX}px ${FEET}px` }}>
          <ClawdSprite x={pl.x} y={pl.y} gy={pl.gy} air={pl.air} u={U} pose={pl.pose} id="h94_v5_plane" held={t >= writeAt - 0.1 && t < singleAt ? "pen" : undefined} />
        </div>
      )}
    </div>
  );
};
export default H94V5Plane;
