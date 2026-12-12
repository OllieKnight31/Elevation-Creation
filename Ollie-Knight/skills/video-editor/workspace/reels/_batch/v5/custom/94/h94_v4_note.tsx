// h94_v4_note (2026-12-11, clawd1211, h94_ agent; reel 94 s2_typed v4): "One guy on X typed a single thing into Claude Code, the
// model number of his parents' TV, and that's it". STICKY NOTE, re-staged GIANT. Full screen first: a sticky note as big as
// the wall reading "TV model no."; Clawd slides in on "One" with a marker taller than him, points at it on "guy", then on
// "typed" he runs along under it SCRIBBLING the (illegible) code in one long stroke, steps back with a fist pump on
// "single". Cut to split on "into": the note (now pocket sized) SURFS into the designed Claude Code window with Clawd riding
// it and docks as the only message on "Claude"; he hops down for a fist pump on "Code"; "model number" ringed; the little TV
// pops in on "parents'" and he clicks it on with a remote on "TV"; he dusts his hands on "that's it".
// props: at, until, inAt, noteAt, writeAt, singleAt, thingAt, throwAt, landAt, codeAt, modelAt, frameAt, tvAt, dustAt, itAt
import React from "react";
import { interpolate } from "remotion";
import { CustomProps } from "../../src/Section";
import { popT, BODY, INK, RUST, TEAL, TEAL_D } from "../../kit";
import { ClawdSprite, Dust, placeClawd, P, Seg } from "../_shared/clawd";
import { ChatWin, chatGeo, NoteCard, MiniTV, DustOff, dustPose, Scribble, clamp, ease } from "./h94_kit";

const H94V4Note: React.FC<CustomProps> = ({ t, props: p, panel }) => {
  const at = p.at ?? 0;
  if (t < at || (p.until !== undefined && t >= p.until)) return null;
  const { inAt, noteAt, writeAt, singleAt, thingAt, throwAt, landAt, codeAt, modelAt, frameAt, tvAt, dustAt, itAt } = p;
  const SCR = panel?.mode === "screen";
  if (SCR || t < throwAt) {
    // ================= the giant note (screen); the split fallback scales it down
    const k = SCR ? 1 : 0.47, OY = SCR ? 220 : 240;
    const U = 14, FEET = 1290;
    const N = { x: 120, y: 300, w: 840, h: 640 };
    const SC = { x: N.x + 70, y: N.y + 300, w: 700, h: 200 };
    const X0 = 230, X1 = 600;
    const track: Seg[] = [
      { t0: at, t1: inAt + 0.25, kind: "hold", to: [X0, FEET], mood: "happy" },   // fixpass1211: pops in on the spot (the run in from x 80 was cut off by the left edge)
      { t0: inAt + 0.25, t1: noteAt, kind: "hold", to: [X0, FEET], mood: "happy" },
      { t0: noteAt, t1: writeAt, kind: "hold", to: [X0, FEET], mood: "smug", emote: "dots" },
      { t0: writeAt, t1: singleAt, kind: "run", from: [X0, FEET], to: [X1, FEET], dir: 1, mood: "strain" },
      { t0: singleAt, t1: thingAt, kind: "hold", pose: "fistpump", dir: -1, to: [X1, FEET], mood: "excited", emote: "sparkles" },
      { t0: thingAt, t1: throwAt + 1, kind: "hold", to: [X1, FEET], mood: "smug" },
    ];
    const toBox = (q: P): [number, number] => [q[0], q[1]];
    const pl = placeClawd(track, t, toBox);
    const wr = clamp((t - writeAt) / (singleAt - writeAt));
    const writing = t >= writeAt && t < singleAt;
    // the marker: from his right claw up to the scribble's leading edge while writing, on his shoulder otherwise
    const cl: [number, number] = [pl.x + 10.5 * U, pl.y + (-15 + pl.pose.dy) * U];
    if (writing || t < singleAt) { pl.pose.armR = "up"; }
    const tip: [number, number] = writing ? [SC.x + SC.w * wr, SC.y + SC.h * (0.5 + 0.3 * Math.sin(wr * 40))] : t >= singleAt ? [cl[0] + 60, cl[1] - 250] : [cl[0] - 40, cl[1] - 260];
    const len = Math.hypot(tip[0] - cl[0], tip[1] - cl[1]), ang = (Math.atan2(tip[1] - cl[1], tip[0] - cl[0]) * 180) / Math.PI;
    const inN = popT(t, at, 300, 12);
    const inC = 1 - Math.pow(1 - clamp((t - at) / 0.2), 3);
    return (
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
        <div style={{ position: "absolute", left: SCR ? 35 : 48, top: OY, width: SCR ? 1010 : 984, height: SCR ? 1250 : 590, borderRadius: 24, overflow: "hidden", background: "#0E4652" }}>
          {Array.from({ length: 9 }, (_, i) => <div key={i} style={{ position: "absolute", left: i * 123 + 60, top: 0, width: 3, height: 2000, background: "#0B3843", opacity: 0.55 }} />)}
          <div style={{ position: "absolute", left: 0, top: (1150 - OY) * (SCR ? 1 : k) + (SCR ? 0 : 0), width: 1100, height: 400, background: "#7A4A2C" }} />
        </div>
        <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: SCR ? undefined : `scale(${k})`, transformOrigin: "540px 240px" }}>
          <div data-clawd="prop" data-clawd-id="note" style={{ position: "absolute", left: N.x, top: N.y, width: N.w, height: N.h, transform: `rotate(-2deg) scale(${0.7 + 0.3 * inN})`, transformOrigin: "50% 0%" }}>
            <div style={{ position: "absolute", inset: 0, borderRadius: 10, background: "#FBE3C4", boxShadow: "0 24px 40px rgba(0,0,0,0.35)" }} />
            <div style={{ position: "absolute", left: 0, top: 0, width: N.w, height: 80, background: "#F6CFA0", borderRadius: "10px 10px 0 0" }} />
            <div style={{ position: "absolute", left: 70, top: 130, ...BODY, fontSize: 96, color: TEAL, lineHeight: 1 }}>TV model no.</div>
          </div>
          <div style={{ position: "absolute", left: SC.x, top: SC.y, transform: "rotate(-2deg)" }}><Scribble w={SC.w} h={SC.h} p={wr} color={RUST} /></div>
          <Dust track={track} t={t} toBox={toBox} u={U} />
          <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: `scale(${inC})`, transformOrigin: `${X0}px ${FEET}px` }}>
          {pl.visible && <ClawdSprite x={pl.x} y={pl.y} gy={pl.gy} air={pl.air} u={U} pose={pl.pose} id="h94_v4_note" />}
          {/* the giant marker */}
          <div data-clawd="prop" data-clawd-id="marker" style={{ position: "absolute", left: cl[0], top: cl[1] - 18, width: len, height: 36, transform: `rotate(${ang}deg)`, transformOrigin: "0 50%" }}>
            <div style={{ position: "absolute", left: 0, top: 0, width: len - 50, height: 36, borderRadius: 8, background: RUST }} />
            <div style={{ position: "absolute", left: len - 110, top: -4, width: 60, height: 44, borderRadius: 6, background: INK }} />
            <div style={{ position: "absolute", left: len - 50, top: 8, width: 50, height: 20, borderRadius: "0 10px 10px 0", background: TEAL_D }} />
          </div>
          </div>
        </div>
      </div>
    );
  }
  // ================= split: the Claude Code window, Clawd surfs in on the note
  const box = panel?.box ? { x: panel.box[0], y: panel.box[1], w: panel.box[2], h: panel.box[3] } : { x: 50, y: 240, w: 980, h: 590 };
  const G = chatGeo(box, 1.4);
  const U = 8, CX = 232, FEET = G.FEET;
  const NW = 230, NH = 165;
  const fly = ease(clamp((t - throwAt) / (landAt - throwAt)));
  const n0 = { x: 90, y: 450 };
  const nx = n0.x + (G.BUB.x - n0.x) * fly, ny = n0.y + (G.BUB.y - n0.y) * fly - 60 * Math.sin(Math.PI * fly);
  const nw = NW + (G.BUB.w - NW) * fly, nh = NH + (G.BUB.h - NH) * fly;
  const ride: P = [nx + nw / 2, ny];
  const BT: P = [G.BUB.x + G.BUB.w / 2, G.BUB.y];
  const track: Seg[] = [
    { t0: at, t1: landAt, kind: "hold", to: BT, mood: "excited" },
    { t0: landAt, t1: codeAt, kind: "jump", from: BT, to: [CX, FEET], h: 50 },
    { t0: codeAt, t1: modelAt, kind: "hold", pose: "fistpump", dir: 1, to: [CX, FEET], mood: "excited", emote: "sparkles" },
    { t0: modelAt, t1: frameAt, kind: "hold", to: [CX, FEET], mood: "happy" },
    { t0: frameAt, t1: dustAt, kind: "hold", to: [CX, FEET], mood: "smug" },
    { t0: tvAt, t1: tvAt + 0.3, kind: "fx", mood: "excited", emote: "exclaim" },
    { t0: dustAt, t1: itAt, kind: "hold", to: [CX, FEET], mood: "smug" },
    { t0: itAt, t1: itAt + 1, kind: "hold", to: [CX, FEET], mood: "smug", emote: "sparkles" },
  ];
  const toBox = (q: P): [number, number] => [q[0], q[1]];
  const pl = placeClawd(track, t, toBox);
  const surfing = t < landAt;
  if (surfing) { pl.x = ride[0]; pl.y = ride[1]; pl.gy = ride[1]; pl.pose.armL = "side"; pl.pose.armR = "up"; pl.pose.lean = 8; }
  if (t >= modelAt && t < frameAt) { pl.pose.armR = "fwd"; pl.pose.lx = -1; }
  const clicking = t >= frameAt && t < dustAt;
  if (clicking) { pl.pose.armL = "fwd"; pl.pose.lx = -1; }
  const dusting = t >= dustAt && t < itAt + 0.1;
  if (dusting) dustPose(pl.pose, t, dustAt);
  if (t >= itAt + 0.1) pl.pose.armL = pl.pose.armR = "down";
  const tvIn = t < frameAt ? 0 : popT(t, frameAt, 260, 10);
  const remote: [number, number] = [pl.x - 10.5 * U - 14, pl.y + (-9.5 + pl.pose.dy) * U - 40];
  const clickP = t >= tvAt && t < tvAt + 0.1;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
      <ChatWin t={t} G={G} at={at} landAt={landAt} modelAt={modelAt} rise={false} />
      {t >= frameAt && <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: `scale(${interpolate(tvIn, [0, 1], [0.4, 1])})`, transformOrigin: "200px 450px", opacity: clamp(tvIn * 3) }}>
        <MiniTV x={86} y={345} w={200} t={t} onAt={tvAt} />
      </div>}
      {surfing && t >= throwAt && (
        <div data-clawd="prop" data-clawd-id="note" style={{ position: "absolute", left: nx, top: ny, width: nw, height: nh, transform: `rotate(${-6 * (1 - fly)}deg)` }}>
          <NoteCard w={nw} h={nh} scrib={1} s={nw / 336} />
        </div>
      )}
      {surfing && t >= throwAt && [0, 1, 2].map((k) => <div key={k} style={{ position: "absolute", left: nx - 30 - k * 40, top: ny + nh * (0.3 + k * 0.2), width: 26, height: 8, borderRadius: 4, background: INK, opacity: 0.5 }} />)}
      {clicking && <div data-clawd="prop" data-clawd-id="remote" style={{ position: "absolute", left: remote[0], top: remote[1] + (clickP ? 3 : 0), width: 22, height: 54, borderRadius: 6, background: "#22323A" }}>
        <div style={{ position: "absolute", left: 6, top: 6, width: 10, height: 10, borderRadius: 5, background: t >= tvAt ? "#D0342C" : "#7A2A24" }} />
      </div>}
      {t >= tvAt && t < tvAt + 0.25 && <div style={{ position: "absolute", left: remote[0] - 60, top: remote[1] - 30, width: 40, height: 6, background: "#FFF3B0", transform: "rotate(-20deg)", opacity: 1 - (t - tvAt) / 0.25 }} />}
      {dusting && <DustOff t={t} at={dustAt} x={pl.x} feet={FEET} u={U} />}
      {!surfing && <Dust track={track} t={t} toBox={toBox} u={U} />}
      {pl.visible && <ClawdSprite x={pl.x} y={pl.y} gy={pl.gy} air={pl.air} u={U} pose={pl.pose} id="h94_v4_note" shadow={!surfing} />}
    </div>
  );
};
export default H94V4Note;
