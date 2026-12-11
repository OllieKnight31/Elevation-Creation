// Reel 95 s06 row 21 (2026-12-11, fix1211, fc_): "Then it drops into whatever you're building."
// Hard swap to ClaudeWin. Firefighter Clawd stands on the composer's right end holding the three labelled cards he just
// pulled off firecrawl.dev over his head. On "drops" he hops and slams them into the composer (attachment chip
// "firecrawl.dev page"); Claude answers, and on "building" the result builds top-down out of those same three pieces
// (links row, headline, button, each with the card's orange flash), and he hoorays at it.
// props: at, until, dropsAt, replyAt, buildAt
import React from "react";
import { CustomProps } from "../../src/Section";
import { BODY, INK, TEAL_D, RUST } from "../../kit";
import { ClaudeWinView } from "../_shared/claudewin";
import { ClawdSprite, Dust, placeClawd, Seg, P } from "../_shared/clawd";
import { PieceCard, FC_PIECES, FC_ORANGE, CARD_H } from "./fc_hose";

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ease = (p: number) => 1 - Math.pow(1 - clamp(p), 3);
const ioe = (p: number) => { p = clamp(p); return p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2; };
// geometry per panel: "split" (980 x 590 window at zoom 1.2) or "screen" (face dropped: 1010 x 1120 window at zoom 1.5)
const GEO = {
  split: { X: 50, Y: 240, w: 980, h: 590, Z: 1.2, RW: 520, U: 5, fx: 870 },
  screen: { X: 35, Y: 220, w: 1010, h: 1120, Z: 1.5, RW: 430, U: 8, fx: 880 },
};
// carry: "stack" (cards over his head), "tray" (a silver tray), "bag" (the vacuum bag, emptied out), "magnet" (he rides a crane
// magnet with the cards stuck under it and releases them on "drops")

export default (({ t, props: p }) => {
  const g = (GEO as any)[p.geo ?? "split"], carry: string = p.carry ?? "stack";
  const Z = g.Z, X = g.X, Y = g.Y, W = g.w / Z, H = g.h / Z, COMP = H - 144, RW = g.RW, RH = 196, U = g.U;
  const MAG = carry === "magnet";
  const FEET: [number, number] = MAG ? [g.fx - 60, Y + 250 + 20 * U] : [g.fx, Y + COMP * Z];
  const at: number = p.at, dropsAt: number = p.dropsAt, buildAt: number = p.buildAt, replyAt: number = p.replyAt;
  if (t < at || t >= p.until) return null;
  const msgs = [
    { id: "att", kind: "attach", in: "composer", at: dropsAt + 3 / 30, name: "firecrawl.dev page" },
    { id: "a", kind: "assistant", at: replyAt, text: "Got the page. Building your landing page.", mood: "happy" },
    { id: "res", kind: "result", at: buildAt, src: "reels/95/assets/fc_blank.png", sw: 8, sh: 8, w: RW, h: RH, build: 0.3 },
  ];
  const cw = { x: X, y: Y, w: g.w, h: g.h, zoom: Z, compTop: COMP, compRight: W - 28, at, title: "Landing page", msgs, chips: [{ logo: "firecrawl", name: "Firecrawl", at: 0 }] };
  // Clawd: holds the cards over his head, hops and slams them down on "drops", then hoorays on "building"
  const track: Seg[] = [
    { t0: at, t1: dropsAt - 0.14, kind: "hold", to: [FEET[0], FEET[1], "card"], mood: MAG ? "excited" : "strain" } as Seg,
    { t0: dropsAt - 0.14, t1: dropsAt, kind: "jump", from: [FEET[0], FEET[1], "card"], to: [FEET[0], FEET[1], "card"], h: 46 } as Seg,
    { t0: dropsAt, t1: dropsAt + 0.12, kind: "hold", pose: "press", to: [FEET[0], FEET[1], "card"] } as Seg,
    { t0: dropsAt + 0.12, t1: buildAt, kind: "hold", to: [FEET[0], FEET[1], "card"], mood: "happy", dir: -1 } as Seg,
    { t0: buildAt, t1: p.until + 0.3, kind: "hold", pose: "hooray", to: [FEET[0], FEET[1], "card"] } as Seg,
  ];
  const tb = (q: P): [number, number] => [q[0], q[1]];
  const pl = placeClawd(track, t, tb);
  const carrying = t < dropsAt && !MAG;
  const pose = carrying ? { ...pl.pose, armL: "up", armR: "up" } : pl.pose;
  // the magnet hangs from a cable at the top; he rides on it
  const mag: [number, number] = [FEET[0], FEET[1] + 8];
  // the carried stack: above his head, then thrown into the composer's attachment slot
  const head: [number, number] = MAG ? [mag[0], mag[1] + 225] : carry === "bag" ? [pl.x - 30, pl.y - 14 * U] : [pl.x, pl.y - 24 * U + pose.dy * U];
  const chip: [number, number] = [X + (28 + 12 + 110) * Z, Y + (COMP + 40) * Z];
  const fly = ioe((t - dropsAt) / (3 / 30));
  const sx = head[0] + (chip[0] - head[0]) * fly, sy = head[1] + (chip[1] - head[1]) * fly, ss = (g.Z / 1.2) * 0.6 * (1 - 0.75 * fly);
  // the result card position (same stacking maths as ClaudeWin: the newest message sits on the composer)
  const e = ease((t - buildAt) / 0.4), b = ease((t - buildAt) / 0.3);
  const ry = COMP - 18 - RH + (1 - e) * 26;
  const piece = (k: number, d: number) => clamp((t - buildAt - d) / (3 / 30));
  const flash = (k: number, d: number) => clamp(1 - (t - buildAt - d - 3 / 30) / 0.25) * (t >= buildAt + d ? 1 : 0);
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <ClaudeWinView t={t} p={cw} />
      {t >= buildAt && (
        <div style={{ position: "absolute", left: X, top: Y, width: W, height: H, transform: `scale(${Z})`, transformOrigin: "0 0" }}>
          <div style={{ position: "absolute", left: 0, top: 64, width: W, height: COMP - 68, overflow: "hidden" }}>
            <div style={{ position: "absolute", left: 100, top: ry - 64, width: RW, height: RH, borderRadius: 14, background: "#fff", boxShadow: "0 0 0 2px #D0D9D8", clipPath: `inset(0 0 ${(1 - b) * 100}% 0 round 14px)`, opacity: clamp(e * 1.6), overflow: "hidden" }}>
              <div style={{ position: "absolute", left: 0, top: 0, width: RW, height: 40, background: "#F3F6F5", display: "flex", alignItems: "center", gap: 18, padding: "0 18px", boxSizing: "border-box", opacity: piece(2, 0),
                boxShadow: `inset 0 0 0 ${3 * flash(2, 0)}px ${FC_ORANGE}` }}>
                <svg width={20} height={24} viewBox="0 0 10 12" shapeRendering="crispEdges"><rect x={4} y={0} width={2} height={2} fill={FC_ORANGE} /><rect x={2} y={2} width={6} height={4} fill={FC_ORANGE} /><rect x={1} y={6} width={8} height={5} fill={FC_ORANGE} /><rect x={3} y={8} width={4} height={3} fill="#FFC9A8" /></svg>
                <div style={{ flex: 1 }} />
                {["Pricing", "Docs", "Blog", "Playground"].map((l) => <div key={l} style={{ ...BODY, fontSize: g.Z > 1.3 ? 17 : 21, color: TEAL_D }}>{l}</div>)}
              </div>
              <div style={{ position: "absolute", left: 22, top: 52, width: RW - 44, ...BODY, fontWeight: 800, fontSize: 31, lineHeight: 1.12, color: TEAL_D, opacity: piece(0, 3 / 30),
                outline: `${3 * flash(0, 3 / 30)}px solid ${FC_ORANGE}`, outlineOffset: 4, borderRadius: 4 }}>
                Knowledge infrastructure to make your agents <span style={{ color: FC_ORANGE }}>smarter</span>
              </div>
              <div style={{ position: "absolute", left: 22, top: 134, height: 46, borderRadius: 10, background: FC_ORANGE, color: "#fff", ...BODY, fontSize: 28, display: "flex", alignItems: "center", padding: "0 20px",
                opacity: piece(1, 6 / 30), transform: `scale(${0.8 + 0.2 * piece(1, 6 / 30)})`, transformOrigin: "0 50%", boxShadow: `0 0 0 ${4 * flash(1, 6 / 30)}px rgba(250,93,25,0.4)` }}>Start for free</div>
            </div>
          </div>
        </div>
      )}
      {MAG && <svg data-clawd="prop" width={120} height={mag[1] - Y + 70} style={{ position: "absolute", left: mag[0] - 60, top: Y + 2, overflow: "visible" }}>
        <rect x={57} y={0} width={6} height={mag[1] - Y - 4} fill="#2A3A40" />
        <path d={`M 10 ${mag[1] - Y} h 100 v 60 h -30 v -30 h -40 v 30 h -30 Z`} fill="#C9461A" stroke={TEAL_D} strokeWidth={4} />
        <rect x={10} y={mag[1] - Y + 46} width={30} height={14} fill="#D9D9D9" /><rect x={80} y={mag[1] - Y + 46} width={30} height={14} fill="#D9D9D9" />
      </svg>}
      {carry === "tray" && t < dropsAt && <div data-clawd="prop" style={{ position: "absolute", left: head[0] - 140, top: head[1] - 2, width: 280, height: 16, borderRadius: 8, background: "linear-gradient(#F2F4F5, #9AA5AA)", boxShadow: "0 4px 0 #6C777C" }} />}
      {carry === "bag" && t < dropsAt + 4 / 30 && (() => { const o = clamp((t - dropsAt) / (4 / 30)); return (
        <svg data-clawd="prop" width={170} height={170} viewBox="0 0 17 17" shapeRendering="crispEdges" style={{ position: "absolute", left: head[0] - 85, top: head[1] - 120, transform: `rotate(${-50 * o}deg)`, transformOrigin: "85px 150px" }}>
          <rect x={6} y={0} width={5} height={3} fill={TEAL_D} /><rect x={2} y={3} width={13} height={13} fill="#7A8C92" /><rect x={3} y={4} width={11} height={11} fill="#9FB1B6" />
          <rect x={4} y={6} width={9} height={6} fill="#FFFFFF" /><rect x={5} y={7} width={7} height={1} fill={FC_ORANGE} /><rect x={5} y={9} width={5} height={1} fill={FC_ORANGE} /></svg>); })()}
      {/* the stack of pulled cards */}
      {t < dropsAt + 3 / 30 && (carry !== "bag" || t >= dropsAt) && FC_PIECES.map((_, k) => (
        <PieceCard key={k} k={k} w={414} h={CARD_H[k]} style={{ left: sx - 207 + (k - 1) * 10 - 20, top: sy - CARD_H[k] - (2 - k) * 0, transform: `scale(${ss}) rotate(${(k - 1) * 4}deg)`, transformOrigin: "50% 100%", opacity: 1 - clamp((fly - 0.8) / 0.2) }} />
      )).reverse()}
      {pl.visible && <>
        <Dust track={track} t={t} toBox={tb} u={U} />
        <ClawdSprite x={pl.x} y={pl.y} gy={pl.gy} air={pl.air} u={U} pose={pose} uniform="firecrawl" id="fc" shadow={!MAG} />
      </>}
    </div>
  );
}) as React.FC<CustomProps>;
