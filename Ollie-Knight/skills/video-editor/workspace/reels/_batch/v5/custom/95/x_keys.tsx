// Reel 95 explainer (idea: Claude writes the animations). Claude's real logo writes three plain lines (bars, never code)
// on "writes"; on "animations" the lines lift off and become three shapes that move on a stage, while a playhead runs
// along a timeline under them and keyframe diamonds pop as it passes. Flat, kit tokens only.
// props: at, writeAt, animAt, out, v ("a" filled shapes on a white stage, "b" outlined shapes on the dark frame,
//        "c" no stage or cards: Claude's logo pens three tracks straight onto the frame, then a shape rides each track)
import React from "react";
import { Img, interpolate } from "remotion";
import { CustomProps } from "../../src/Section";
import { asset, lin, popT, draw, linePath, Pen, HEAVY, INK, EMBER, RUST, TEAL_D, DIM } from "../../kit";

const ST = { x: 330, y: 280, w: 650, h: 360 };        // stage
const TL = { x: 330, y: 700, w: 650 };                  // timeline track
const KEYS = [0.12, 0.38, 0.62, 0.86];

const AB = (({ t, props: p }) => {
  const v: string = p.v ?? "a";
  const at: number = p.at ?? 0;
  const writeAt: number = p.writeAt ?? at + 0.2;
  const animAt: number = p.animAt ?? at + 0.6;
  const out: number = p.out ?? 1e9;
  const fade = 1 - lin(t, out - 0.12, out, 0, 1);
  const ce = popT(t, at);
  const se = popT(t, writeAt - 0.05, 260, 16);
  const morph = lin(t, animAt, animAt + 0.25, 0, 1);
  const run = Math.max(0, t - animAt);                       // seconds the animation has played
  const ph = ((run * 0.9) % 1);                               // playhead 0..1, loops
  const line = (i: number) => lin(t, writeAt + i * 0.1, writeAt + i * 0.1 + 0.22, 0, 1);
  const fill = v === "b" ? "transparent" : undefined;
  const shapes = [
    { c: RUST, r: 0, x: 0.2 + 0.55 * Math.abs(Math.sin(run * 2.2)), y: 0.32, rot: run * 220, round: 16 },
    { c: EMBER, r: 1, x: 0.5, y: 0.3 + 0.4 * Math.abs(Math.sin(run * 3 + 1)), rot: 0, round: 999 },
    { c: INK, r: 2, x: 0.78 - 0.5 * Math.abs(Math.sin(run * 1.7 + 2)), y: 0.72, rot: -run * 120, round: 10 },
  ];
  return (
    <div style={{ position: "absolute", inset: 0, opacity: fade }}>
      {/* Claude, the writer */}
      <div style={{ position: "absolute", left: 80, top: 300, width: 190, height: 190, borderRadius: 42, background: v === "b" ? TEAL_D : "#fff",
        border: v === "b" ? `5px solid ${INK}` : undefined, transform: `scale(${ce})`, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: v === "b" ? undefined : "0 14px 30px rgba(0,0,0,0.35)" }}>
        <Img src={asset("shared/logos/claude.icon.svg")} style={{ width: 120, height: 120, transform: `rotate(${t >= writeAt && morph < 1 ? 8 * Math.sin(t * 18) : 0}deg)` }} />
      </div>
      {/* stage */}
      <div style={{ position: "absolute", left: ST.x, top: ST.y, width: ST.w, height: ST.h, borderRadius: 26, background: v === "b" ? "rgba(245,247,246,0.05)" : "#fff",
        border: v === "b" ? `5px dashed ${DIM}` : undefined, transform: `scale(${se})`, opacity: Math.min(1, se * 2), overflow: "hidden" }}>
        {/* written lines, then they turn into shapes */}
        {[0.78, 0.6, 0.7].map((w, i) => {
          const l = line(i); if (l <= 0) return null;
          const s = shapes[i]; const size = 110;
          const lx = 40, ly = 60 + i * 90, lw = (ST.w - 80) * w * l, lh = 30;
          const sx = s.x * (ST.w - size), sy = s.y * (ST.h - size);
          const x = interpolate(morph, [0, 1], [lx, sx]), y = interpolate(morph, [0, 1], [ly, sy]);
          const ww = interpolate(morph, [0, 1], [lw, size]), hh = interpolate(morph, [0, 1], [lh, size]);
          return <div key={i} style={{ position: "absolute", left: x, top: y, width: ww, height: hh, borderRadius: morph < 1 ? 15 : s.round,
            background: morph < 0.5 ? (v === "b" ? "rgba(245,247,246,0.5)" : "#d9dcdb") : (fill ?? (s.c === INK ? "#14191b" : s.c)),
            border: v === "b" && morph >= 0.5 ? `8px solid ${s.c}` : undefined, boxSizing: "border-box", transform: `rotate(${morph >= 1 ? s.rot : 0}deg)` }} />;
        })}
      </div>
      {/* timeline with keyframes and a running playhead */}
      {t >= animAt && (
        <div style={{ position: "absolute", left: 0, top: 0, opacity: Math.min(1, popT(t, animAt, 260, 16) * 2) }}>
          <div style={{ position: "absolute", left: TL.x, top: TL.y, width: TL.w, height: 12, borderRadius: 6, background: DIM }} />
          <div style={{ position: "absolute", left: TL.x, top: TL.y, width: TL.w * ph, height: 12, borderRadius: 6, background: EMBER }} />
          {KEYS.map((k, i) => {
            const hit = ph >= k || run > 1 / 0.9;
            const s = hit ? 1 + 0.25 * Math.max(0, 1 - Math.abs(ph - k) * 12) : 0.8;
            return <div key={i} style={{ position: "absolute", left: TL.x + TL.w * k - 20, top: TL.y - 14, width: 40, height: 40, background: hit ? RUST : TEAL_D,
              border: `5px solid ${INK}`, boxSizing: "border-box", transform: `rotate(45deg) scale(${s})` }} />;
          })}
          <div style={{ position: "absolute", left: TL.x + TL.w * ph - 4, top: TL.y - 44, width: 8, height: 100, borderRadius: 4, background: INK }} />
          <div style={{ position: "absolute", left: 80, top: TL.y - 24, ...HEAVY, fontSize: 48, color: INK }}>{p.tlLabel ?? "MOTION"}</div>
        </div>
      )}
    </div>
  );
}) as React.FC<CustomProps>;

// v "c": tracks only. Claude's real logo (no card behind it) draws three pen tracks across the frame on "writes", one
// after another; on "animations" a shape rides each track between keyframe diamonds and a playhead sweeps all three.
const TR = [{ y: 395, c: RUST, r: 12 }, { y: 545, c: EMBER, r: 999 }, { y: 695, c: INK, r: 6 }];
const TX0 = 300, TX1 = 1000;
const Tracks: React.FC<{ t: number; p: any }> = ({ t, p }) => {
  const at: number = p.at ?? 0;
  const writeAt: number = p.writeAt ?? at + 0.2;
  const animAt: number = p.animAt ?? at + 0.6;
  const out: number = p.out ?? 1e9;
  const fade = 1 - lin(t, out - 0.12, out, 0, 1);
  const ce = popT(t, at);
  const run = Math.max(0, t - animAt);
  const ph = (run * 0.85) % 1;
  const writing = t >= writeAt && t < animAt;
  return (
    <div style={{ position: "absolute", inset: 0, opacity: fade }}>
      <Img src={asset("shared/logos/claude.icon.svg")} style={{ position: "absolute", left: 85, top: 300, width: 170, height: 170,
        transform: `scale(${ce}) rotate(${writing ? 8 * Math.sin(t * 18) : 3 * Math.sin(t * 2)}deg)` }} />
      <div style={{ position: "absolute", left: 40, width: 260, top: 495, textAlign: "center", ...HEAVY, fontSize: 46, color: INK, opacity: ce }}>WRITES</div>
      {TR.map((r, i) => {
        const pw = draw(t, writeAt + i * 0.1, 0.22);
        return <Pen key={i} d={linePath(TX0, r.y, TX1, r.y, i % 2 ? -10 : 10)} p={pw} color={i === 1 ? "ember" : "ink"} w={10} />;
      })}
      {t >= animAt && TR.map((r, i) => {
        const e = popT(t, animAt + i * 0.05, 300, 14);
        const f = [Math.abs(Math.sin(run * 2.4)), Math.abs(Math.sin(run * 1.8 + 1)), Math.abs(Math.sin(run * 3 + 2))][i];
        const x = TX0 + 20 + f * (TX1 - TX0 - 120);
        return <React.Fragment key={i}>
          {[0.15, 0.5, 0.85].map((k, j) => {
            const hit = Math.abs(f - k) < 0.12;
            return <div key={j} style={{ position: "absolute", left: TX0 + 20 + k * (TX1 - TX0 - 120) + 30, top: r.y - 16, width: 32, height: 32, background: hit ? RUST : TEAL_D,
              border: `5px solid ${INK}`, boxSizing: "border-box", transform: `rotate(45deg) scale(${e * (hit ? 1.25 : 0.9)})` }} />;
          })}
          <div style={{ position: "absolute", left: x, top: r.y - 46, width: 92, height: 92, borderRadius: r.r, background: r.c === INK ? "#14191b" : r.c,
            border: r.c === INK ? `8px solid ${INK}` : undefined, boxSizing: "border-box", transform: `scale(${e}) rotate(${i === 0 ? run * 200 : i === 2 ? -run * 140 : 0}deg)` }} />
        </React.Fragment>;
      })}
      {t >= animAt && <div style={{ position: "absolute", left: TX0 + (TX1 - TX0) * ph - 4, top: TR[0].y - 80, width: 8, height: TR[2].y - TR[0].y + 160, borderRadius: 4, background: INK,
        opacity: Math.min(1, popT(t, animAt, 260, 16) * 2) }} />}
      {t >= animAt && <div style={{ position: "absolute", left: 40, width: 260, top: 640, textAlign: "center", ...HEAVY, fontSize: 46, color: EMBER, opacity: popT(t, animAt) }}>{p.tlLabel ?? "MOTION"}</div>}
    </div>
  );
};

export default ((all: CustomProps) => (all.props.v === "c" ? <Tracks t={all.t} p={all.props} /> : <AB {...all} />)) as React.FC<CustomProps>;
