// h94_note (2026-12-11, clawd1211, h94_ agent; reel 94 s2_typed): "One guy on X typed a single thing into Claude Code, the model
// number of his parents' TV, and that's it". STICKY NOTE. A designed ClaudeWin ("Claude Code", empty chat, zoom 1.2 so the type
// reads at 36 px). Clawd poofs in on the composer edge with a big sticky note and a pen; on "typed" he writes the TV's model
// number on it; on "single" he holds up the one note; on "into" he flings it into the chat, where it morphs into the user bubble
// on "Claude" (the ONLY message); "model number" is ringed; on "parents'" a framed photo of the living room TV swings in on a
// nail and its screen flicks on on "TV"; on "that's it" Clawd dusts his hands, smug.
// The model number is NEVER a real one (his parents' exact model is unknown): the note says "TV model no." over an illegible
// pixel scribble, and the chat message is "My parents' TV:" over the same scribble, so it reads as "just the model number".
// (was: the old s2_typed example MiTV-MOOQ0; removed 2026-12-11 on review)
// the post never names his parents' exact model).
// props: at, until?, inAt, noteAt, writeAt, singleAt, throwAt, landAt, codeAt, turnAt, modelAt, frameAt, tvAt, windAt, dustAt, itAt,
//        text (bubble), lines (note lines)
import React from "react";
import { interpolate } from "remotion";
import { CustomProps } from "../../src/Section";
import { popT, BODY, HEAVY, INK, RUST, EMBER, TEAL, TEAL_D } from "../../kit";
import { ClaudeWinView } from "../_shared/claudewin";
import { ClawdSprite, Dust, placeClawd, P, Seg } from "../_shared/clawd";

const U = 8, Z = 1.4, BW = 420, SCW = 240, BWC = SCW + 48;   // BWC: the bubble's content width (the scribble line is its widest)
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ease = (p: number) => { p = clamp(p); return p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2; };
const eOut = (p: number) => 1 - Math.pow(1 - clamp(p), 3);
const NOTE_BG = "#FBE3C4", NOTE_TOP = "#F6CFA0";
const TILE_C = [RUST, "#2F7D6D", "#3A5BA0", "#5B4B8A", "#C9902A", "#8A3B5C", "#4E7A2E", "#9C5A2B", "#B23A3A", "#2B6F8F", "#6B6B2A", "#7A4E3A"];


// an illegible handwritten code: pixel squiggles on a 4 px grid (crispEdges), revealed left to right by p (0..1)
const Scribble: React.FC<{ w: number; h: number; p: number; color: string }> = ({ w, h, p, color }) => {
  const G = 4, cols = Math.floor(w / G), rows = Math.floor(h / G), mid = rows / 2;
  const cells: React.ReactNode[] = [];
  for (let i = 0; i < cols * clamp(p); i++) {
    const gap = (i % 13) === 12;                                   // little breaks between "characters"
    if (gap) continue;
    const a = Math.sin(i * 0.55) * 0.55 + Math.sin(i * 1.7 + 1) * 0.3 + Math.sin(i * 0.23) * 0.15;
    const y = Math.round(mid + a * (rows / 2 - 1.5));
    cells.push(<rect key={i} x={i * G} y={y * G} width={G} height={G * 2} fill={color} />);
    if (i % 5 === 2) cells.push(<rect key={"l" + i} x={i * G} y={(y - 3) * G} width={G} height={G * 3} fill={color} />);  // loops up
  }
  return <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} shapeRendering="crispEdges" style={{ display: "block", overflow: "visible" }}>{cells}</svg>;
};

const H94Note: React.FC<CustomProps> = ({ t, props: p }) => {
  const at = p.at ?? 0;
  if (t < at || (p.until !== undefined && t >= p.until)) return null;
  const { inAt, noteAt, writeAt, singleAt, throwAt, landAt, codeAt, turnAt, modelAt, frameAt, tvAt, windAt, dustAt, itAt } = p;
  const label: string = p.label ?? "TV model no.";
  const msgHead: string = p.msgHead ?? "My parents' TV:";
  // ClaudeWin geometry (window units -> frame px)
  const X = 50, Y = 240, W = 980 / Z, H = 590 / Z, compTop = H - 144;
  const fy = (wy: number) => Y + wy * Z;
  const FEET = fy(compTop);                       // Clawd stands on the composer's top edge
  const CX = 232;
  // bubble rect (frame px) as ClaudeWin lays it out: right aligned at W - 28, bottom at compTop - 18, one line
  const bh = 36 + 37.5 * 2;
  const BUB = { x: X + (W - 28 - BWC) * Z, y: fy(compTop - 18 - bh), w: BWC * Z, h: bh * Z };
  const RIGHT = X + (W - 28) * Z;
  // the message: the model number never breaks across lines
  const msgText = <>{msgHead}<br /><span style={{ display: "inline-block", verticalAlign: "middle" }}><Scribble w={SCW} h={34} p={1} color={INK} /></span></>;
  // ---- Clawd ----
  const track: Seg[] = [
    { t0: inAt, t1: noteAt, kind: "hold", to: [CX, FEET], mood: "happy" },
    { t0: noteAt, t1: writeAt, kind: "hold", to: [CX, FEET], mood: "smug" },
    { t0: writeAt, t1: singleAt, kind: "hold", to: [CX, FEET], mood: "strain" },
    { t0: singleAt, t1: throwAt, kind: "hold", pose: "fistpump", dir: -1, to: [CX, FEET], mood: "excited", emote: "sparkles" },
    { t0: throwAt, t1: codeAt, kind: "hold", to: [CX, FEET], mood: "wide" },
    { t0: codeAt, t1: turnAt, kind: "hold", pose: "fistpump", dir: -1, to: [CX, FEET], mood: "excited" },
    { t0: turnAt, t1: frameAt, kind: "hold", to: [CX, FEET], mood: "happy" },
    { t0: frameAt, t1: windAt, kind: "hold", to: [CX, FEET], mood: "wide", emote: "exclaim", emoteDur: 0.3 },
    { t0: windAt, t1: itAt, kind: "hold", to: [CX, FEET], mood: "smug" },
    { t0: itAt, t1: itAt + 1, kind: "hold", to: [CX, FEET], mood: "smug", emote: "sparkles" },
  ];
  const toBox = (q: P): [number, number] => [q[0], q[1]];
  const pl = placeClawd(track, t, toBox);
  const holding = t >= noteAt && t < throwAt;
  if (holding && t < singleAt) { pl.pose.armL = "fwd"; pl.pose.armR = "fwd"; pl.pose.lx = 1; }
  if (t >= writeAt && t < singleAt) { const k = Math.floor((t - writeAt) * 15) % 2; pl.pose.armRy = k ? -1 : 0.5; pl.pose.armLy = 0; }
  if (t >= throwAt && t < throwAt + 0.12) { pl.pose.armL = pl.pose.armR = "fwd"; pl.pose.lean = -8; pl.pose.lx = 1; }
  if (t >= turnAt && t < windAt) { pl.pose.lx = 1; pl.pose.armR = t >= modelAt ? "fwd" : "side"; if (t >= frameAt) { pl.pose.lx = 0; pl.pose.ly = -1; } }
  // dusting his hands on "that's it": claws rub in front of him, dust puffs off them
  const dusting = t >= dustAt && t < itAt + 0.1;
  if (dusting) { const k = Math.floor((t - dustAt) * 14) % 2; pl.pose.armL = pl.pose.armR = "fwd"; pl.pose.armLy = k ? -1.5 : 0.5; pl.pose.armRy = k ? 0.5 : -1.5; pl.pose.lx = 0; }
  if (t >= windAt && t < dustAt) { pl.pose.armL = pl.pose.armR = "fwd"; pl.pose.lx = 0; }
  if (t >= itAt + 0.1) { pl.pose.armL = pl.pose.armR = "down"; }
  // poof in
  const inP = t < inAt ? 0 : popT(t, inAt, 320, 13);
  // ---- the note ----
  const NW = 336, NH = 240;
  const held = { x: CX + 92, y: FEET - 255 };                       // note top-left while held
  const up = t >= singleAt ? -26 * popT(t, singleAt, 300, 12) : 0;
  const nIn = t < noteAt ? 0 : popT(t, noteAt, 320, 14);
  const fly = clamp((t - throwAt) / (landAt - throwAt));
  const fE = ease(fly);
  let nx = held.x, ny = held.y + up, nw = NW, nh = NH, rot = -4 + (t >= singleAt && t < throwAt ? 3 * Math.sin((t - singleAt) * 18) * Math.max(0, 1 - (t - singleAt) / 0.4) : 0);
  if (t >= throwAt) {
    nx = held.x + (BUB.x - held.x) * fE; ny = held.y + up + (BUB.y - held.y - up) * fE - 90 * Math.sin(Math.PI * fE);
    nw = NW + (BUB.w - NW) * fE; nh = NH + (BUB.h - NH) * fE; rot = -4 + 4 * fE + 14 * Math.sin(Math.PI * fE);
  }
  const morph = clamp((fly - 0.55) / 0.45);
  // the label is pre-printed on the note; on "typed" the pen scribbles the code under it, left to right
  const scrib = clamp((t - writeAt) / (singleAt - writeAt - 0.04));
  const noteOn = t >= noteAt && t < landAt;
  // ---- ClaudeWin ----
  const win = {
    x: X, y: Y, w: 980, h: 590, zoom: Z, at, rise: true, title: "Claude Code",
    msgs: [{ id: "u", kind: "user", at: landAt, text: msgText, lines: 2, w: BW, scroll: 0.1 }],
  };
  // ring around the model number on "model" (the scribble line of the bubble)
  const ringP = clamp((t - modelAt) / (5 / 30));
  const ring = { cx: RIGHT - (24 + SCW / 2) * Z, cy: BUB.y + (21 + 37.5 * 1.5) * Z, rx: (SCW / 2 + 16) * Z, ry: 21 * Z };
  // ---- framed photo of the living room TV, on a nail, top left of the chat ----
  const FR = { x: 86, y: 356, w: 300, h: 132 };
  const frE = t < frameAt ? 0 : popT(t, frameAt, 260, 10);
  const swing = t >= frameAt ? 9 * Math.exp(-(t - frameAt) * 5) * Math.cos((t - frameAt) * 16) : 0;
  const tvOn = t >= tvAt ? clamp((t - tvAt) / 0.08) : 0;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
      <ClaudeWinView t={t} p={win} />
      {/* the framed photo */}
      {t >= frameAt && (
        <div data-clawd="prop" data-clawd-id="photo" style={{ position: "absolute", left: FR.x, top: FR.y, width: FR.w, height: FR.h, transformOrigin: `${FR.w / 2}px -14px`,
          transform: `rotate(${swing}deg) scale(${interpolate(frE, [0, 1], [0.4, 1])})`, opacity: clamp(frE * 3) }}>
          <svg width={FR.w} height={30} style={{ position: "absolute", left: 0, top: -24, overflow: "visible" }}>
            <path d={`M 40 26 L ${FR.w / 2} 4 L ${FR.w - 40} 26`} fill="none" stroke="#7D888C" strokeWidth={3} />
            <circle cx={FR.w / 2} cy={4} r={6} fill="#7D888C" />
          </svg>
          <div style={{ position: "absolute", inset: 0, borderRadius: 6, background: "#7A4A2C", boxShadow: "0 8px 18px rgba(0,0,0,0.3)", padding: 10, boxSizing: "border-box" }}>
            <div style={{ position: "relative", width: "100%", height: "100%", background: "#0E4652", overflow: "hidden" }}>
              {/* the living room TV in miniature */}
              <div style={{ position: "absolute", left: 50, top: 12, width: 180, height: 100, borderRadius: 4, background: "#16181D", padding: 5, boxSizing: "border-box" }}>
                <div style={{ position: "relative", width: "100%", height: "100%", background: tvOn > 0 ? "#0F1418" : "#05090B", overflow: "hidden" }}>
                  {tvOn > 0 && <>
                    <div style={{ position: "absolute", left: 6, top: 5, width: 158, height: 30, borderRadius: 4, background: `linear-gradient(100deg, ${RUST}, #8A3B5C 55%, #3A5BA0)`, opacity: tvOn }} />
                    {TILE_C.map((c, i) => <div key={i} style={{ position: "absolute", left: 6 + (i % 6) * 26.5, top: 40 + Math.floor(i / 6) * 22, width: 22, height: 18, borderRadius: 4, background: c, opacity: tvOn }} />)}
                  </>}
                  {t >= tvAt && t < tvAt + 0.12 && <div style={{ position: "absolute", inset: 0, background: INK, opacity: 1 - (t - tvAt) / 0.12 }} />}
                </div>
              </div>
              <div style={{ position: "absolute", left: 120, top: 112, width: 40, height: 6, background: "#16181D" }} />
              <div style={{ position: "absolute", left: 0, top: 118, width: "100%", height: 20, background: "#7A4A2C" }} />
            </div>
          </div>
        </div>
      )}
      {/* model number ring */}
      {t >= modelAt && (
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          <ellipse cx={ring.cx} cy={ring.cy} rx={ring.rx} ry={ring.ry} fill="none" stroke={EMBER} strokeWidth={6} strokeLinecap="round" pathLength={1}
            strokeDasharray={1} strokeDashoffset={1 - 0.96 * ringP} transform={`rotate(-3 ${ring.cx} ${ring.cy})`} />
        </svg>
      )}
      {/* the sticky note: held, written on, flung into the chat where it becomes the message */}
      {noteOn && (
        <div data-clawd="prop" data-clawd-id="note" style={{ position: "absolute", left: nx, top: ny, width: nw, height: nh, transform: `rotate(${rot}deg) scale(${interpolate(nIn, [0, 1], [0.3, 1]) * (t >= singleAt && t < throwAt ? 1 + 0.06 * Math.max(0, 1 - (t - singleAt) / 0.3) : 1)})`,
          transformOrigin: "0% 100%", borderRadius: 6 + 16 * morph, background: morph > 0 ? `color-mix(in srgb, ${TEAL_D} ${morph * 100}%, ${NOTE_BG})` : NOTE_BG, boxShadow: "0 12px 22px rgba(0,0,0,0.28)", overflow: "hidden" }}>
          <div style={{ position: "absolute", left: 0, top: 0, width: "100%", height: 34 * (1 - morph), background: NOTE_TOP }} />
          <div style={{ position: "absolute", left: 22, top: 44, right: 10, opacity: 1 - morph * 2 }}>
            <div style={{ ...BODY, fontSize: 38, color: TEAL, lineHeight: 1.1, transform: "rotate(-2deg)", transformOrigin: "0 50%" }}>{label}</div>
            <div style={{ marginTop: 26 }}><Scribble w={280} h={70} p={scrib} color={RUST} /></div>
          </div>
        </div>
      )}
      {/* poof as he arrives */}
      {t >= inAt && t < inAt + 0.3 && [0, 1, 2, 3, 4, 5].map((k) => {
        const c = (t - inAt) / 0.3, a = (k / 6) * Math.PI * 2;
        return <div key={"pf" + k} style={{ position: "absolute", left: CX + Math.cos(a) * (60 + 70 * c) - 14, top: FEET - 80 + Math.sin(a) * (40 + 50 * c) - 14, width: 28, height: 28, borderRadius: 14, background: INK, opacity: 0.7 * (1 - c) }} />;
      })}
      {/* dust off his claws */}
      {dusting && [0, 1, 2, 3, 4, 5].map((k) => {
        const c = ((t - dustAt) * 3 + k / 6) % 1, side = k % 2 ? 1 : -1;
        return <div key={"d" + k} style={{ position: "absolute", left: CX + side * (90 + 40 * c) - 7, top: FEET - 9.5 * U - 30 * c - 7, width: 14, height: 14, background: "#C9B8A6", opacity: 0.85 * (1 - c) }} />;
      })}
      <Dust track={track} t={t} toBox={toBox} u={U} />
      {pl.visible && t >= inAt && (
        <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: `scale(${inP})`, transformOrigin: `${CX}px ${FEET}px` }}>
          <ClawdSprite x={pl.x} y={pl.y} gy={pl.gy} air={pl.air} u={U} pose={pl.pose} id="h94_note" held={t >= writeAt - 0.1 && t < singleAt ? "pen" : undefined} />
        </div>
      )}
    </div>
  );
};
export default H94Note;
