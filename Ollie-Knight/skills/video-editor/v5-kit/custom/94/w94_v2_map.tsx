// w94_v2_map (2026-12-11, reel 94 s3_found v2/v5, w94_ agent, OPTION 2 "treasure map"): "Claude went out and found the TV on
// his WiFi". A big parchment treasure map of the parents' flat (ink floor plan, the router in the study, a compass rose).
// Explorer Clawd (pith helmet) stands in front of it:
//   "Claude"  he unrolls his plan: the map's X starts to glow faintly   "went out"  he marches off; the red dashed trail draws
//             across the map from the router in step with him
//   "found"   the trail reaches the X; he stops and points up at it (!)   "TV"  the X flips into a TV with a TV tag
//   "WiFi"    WiFi ripples roll out of the router over the map to the TV and a WiFi seal stamps on it; he hoorays
// Built for the screen framing (props.full, else panel.mode === "screen"); the split framing squeezes the same map.
// props: at, perkAt, runAt, foundAt, tvAt, wifiAt, full?, until?
import React from "react";
import { CustomProps } from "../../src/Section";
import { EMBER, RUST, popT } from "../../kit";
import { ClawdSprite, Dust, placeClawd, P, Seg } from "../_shared/clawd";
import { Room, clamp, easeOut } from "./w94_room";
import { geo, isFull, Wear, Tag, WifiBadge } from "./w94_vx";

const INKB = "#5A3A1E", PAPER = "#EAD9AF", PAPER_D = "#CDB582";

export default (({ t, props: p, panel }: any) => {
  const at: number = p.at, perkAt = p.perkAt, runAt = p.runAt, foundAt = p.foundAt, tvAt = p.tvAt, wifiAt = p.wifiAt;
  if (t < at || (p.until !== undefined && t >= p.until)) return null;
  const full = isFull(p, panel), G = geo(full), U = full ? 13 : 8;
  // map rect and a 0..1 plan inside it
  const M = full ? { x: 70, y: 245, w: 940, h: 830 } : { x: 70, y: 250, w: 940, h: 400 };
  const m = (u: number, v: number): [number, number] => [M.x + u * M.w, M.y + v * M.h];
  const router = m(0.17, 0.2), X = m(0.76, 0.74);
  const trail: [number, number][] = [router, m(0.17, 0.55), m(0.5, 0.55), m(0.5, 0.74), X];
    const prog = clamp((t - runAt) / (foundAt - runAt));
  const d = trail.map((q, i) => (i ? "L" : "M") + ` ${q[0]} ${q[1]}`).join(" ");
  const xA = full ? 230 : 200, xB = full ? Math.min(X[0], 760) : Math.min(X[0], 860);
  const track: Seg[] = [
    { t0: at, t1: perkAt, kind: "hold", to: [xA, G.GY], mood: "neutral" },
    { t0: perkAt, t1: runAt, kind: "hold", to: [xA, G.GY], mood: "excited", emote: "exclaim" },
    { t0: runAt, t1: foundAt - 0.03, kind: "run", from: [xA, G.GY], to: [xB, G.GY], dir: 1, mood: "excited" },
    { t0: foundAt - 0.03, t1: wifiAt, kind: "hold", to: [xB, G.GY], mood: "wide", emote: "exclaim", emoteAt: foundAt },
    { t0: wifiAt, t1: at + 9, kind: "hold", pose: "hooray", to: [xB, G.GY] },
  ];
  const tb = (q: P): [number, number] => [q[0], q[1]];
  const pl = placeClawd(track, t, tb);
  if (t >= foundAt - 0.03 && t < wifiAt) { pl.pose.armR = "high"; pl.pose.ly = -1; pl.pose.lx = 1; }
  const xGlow = t >= foundAt ? popT(t, foundAt, 300, 12) : 0.25 * clamp((t - perkAt) / 0.2);
  const tv = t >= tvAt ? popT(t, tvAt, 280, 13) : 0, wifi = t >= wifiAt ? popT(t, wifiAt, 300, 12) : 0;
  const tvW = full ? 250 : 170, tvH = tvW * 0.58;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
      <Room box={G.box} floorTop={G.ft}>
        {/* the parchment */}
        <div style={{ position: "absolute", left: M.x, top: M.y, width: M.w, height: M.h, background: PAPER, borderRadius: 10,
          boxShadow: `inset 0 0 60px ${PAPER_D}, 0 16px 34px rgba(0,0,0,0.45)`, transform: "rotate(-0.8deg)" }} />
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
          {/* ink floor plan: four rooms, furniture */}
          <g stroke={INKB} strokeWidth={8} fill="none" strokeLinecap="square">
            <rect x={m(0.06, 0)[0]} y={m(0, 0.07)[1]} width={M.w * 0.88} height={M.h * 0.86} />
            <line x1={m(0.4, 0)[0]} y1={m(0, 0.07)[1]} x2={m(0.4, 0)[0]} y2={m(0, 0.4)[1]} />
            <line x1={m(0.06, 0)[0]} y1={m(0, 0.42)[1]} x2={m(0.33, 0)[0]} y2={m(0, 0.42)[1]} />
            <line x1={m(0.6, 0)[0]} y1={m(0, 0.42)[1]} x2={m(0.94, 0)[0]} y2={m(0, 0.42)[1]} />
            <line x1={m(0.6, 0)[0]} y1={m(0, 0.42)[1]} x2={m(0.6, 0)[0]} y2={m(0, 0.6)[1]} />
          </g>
          <g fill={INKB} opacity={0.75}>
            <rect x={m(0.68, 0)[0]} y={m(0, 0.86)[1]} width={M.w * 0.2} height={M.h * 0.05} rx={8} />
            <rect x={m(0.5, 0)[0]} y={m(0, 0.16)[1]} width={M.w * 0.3} height={M.h * 0.08} rx={6} />
            <rect x={m(0.1, 0)[0]} y={m(0, 0.25)[1]} width={M.w * 0.18} height={M.h * 0.05} rx={4} />
          </g>
          {/* compass rose */}
          <g transform={`translate(${m(0.9, 0.16)[0]} ${m(0.9, 0.16)[1]})`} fill={RUST}>
            <polygon points="0,-46 10,0 0,46 -10,0" /><polygon points="-46,0 0,-10 46,0 0,10" opacity={0.6} />
          </g>
          {/* router: a little ink box with antennae */}
          <rect x={router[0] - 34} y={router[1] - 16} width={68} height={32} rx={6} fill={INKB} />
          <line x1={router[0] - 22} y1={router[1] - 16} x2={router[0] - 30} y2={router[1] - 46} stroke={INKB} strokeWidth={6} />
          <line x1={router[0] + 22} y1={router[1] - 16} x2={router[0] + 30} y2={router[1] - 46} stroke={INKB} strokeWidth={6} />
          {/* the trail draws in step with him */}
          <path d={d} fill="none" stroke={RUST} strokeWidth={12} strokeDasharray="26 18" />
          {/* cover the undrawn part of the trail with paper-coloured overdraw (keeps the dashes steady) */}
          <path d={d} fill="none" stroke={PAPER} strokeWidth={18} pathLength={1000} strokeDasharray={`0 ${1000 * prog} ${1000 * (1 - prog) + 1}`} />
          {/* WiFi ripples on "WiFi" */}
          {wifi > 0 && [0, 1, 2].map((i) => { const u = clamp((t - wifiAt) / 0.5 - i * 0.18); const r = 40 + u * Math.hypot(X[0] - router[0], X[1] - router[1]);
            return <circle key={i} cx={router[0]} cy={router[1]} r={r} fill="none" stroke={EMBER} strokeWidth={7} opacity={0.8 * (1 - u)} />; })}
          {/* the X */}
          {tv < 0.5 && <g transform={`translate(${X[0]} ${X[1]}) scale(${1 + 0.35 * xGlow})`} opacity={1 - tv * 2}>
            <line x1={-40} y1={-40} x2={40} y2={40} stroke={RUST} strokeWidth={16} strokeLinecap="round" />
            <line x1={40} y1={-40} x2={-40} y2={40} stroke={RUST} strokeWidth={16} strokeLinecap="round" />
            {xGlow > 0 && <circle r={64} fill="none" stroke={EMBER} strokeWidth={6} opacity={0.4 + 0.5 * xGlow} />}
          </g>}
        </svg>
        {/* the X becomes the TV */}
        {tv > 0 && <div style={{ position: "absolute", left: X[0] - tvW / 2, top: X[1] - tvH / 2, width: tvW, height: tvH, transform: `scale(${tv})`, background: "#16181D", borderRadius: 6, padding: 8, boxSizing: "border-box",
          boxShadow: `0 0 40px 8px rgba(244,170,90,0.45)` }}>
          <div style={{ width: "100%", height: "100%", background: "linear-gradient(180deg, #24407A, #101B33)", display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 6, padding: 8, boxSizing: "border-box" }}>
            {["#2F6FE4", "#E5484D", "#F2F2F2", "#7C3AED", "#F08A24", "#12A150"].map((c, i) => <div key={i} style={{ background: c, borderRadius: 4 }} />)}
          </div>
        </div>}
        <Tag text="TV" x={X[0] - tvW / 2 - 10} y={X[1] - tvH / 2 - 78} s={tv} size={full ? 56 : 44} />
        <WifiBadge x={X[0] + tvW / 2 + 10} y={X[1] - tvH / 2 - 20} s={wifi} d={full ? 116 : 90} />
      </Room>
      {pl.visible && <>
        <Dust track={track} t={t} toBox={tb} u={U} />
        <ClawdSprite x={pl.x} y={pl.y} gy={pl.gy} air={pl.air} u={U} pose={pl.pose} id="explorer" />
        <Wear pl={pl} u={U} kind="explorer" id="explorer" />
      </>}
    </div>
  );
}) as React.FC<CustomProps>;
