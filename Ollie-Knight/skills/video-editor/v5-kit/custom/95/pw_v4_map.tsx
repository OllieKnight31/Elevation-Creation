// pw_v4_map (2026-12-11, reel 95 s04 v4, VARIANTS_1211 "Ollie's pick re-staged"): extra scenes for the road trip v4.
//   tarp  13b split overlay: a canvas tarp over the rig; on "own" Clawd (on the bonnet) yanks it off and it crumples into a
//         heap at the left (the reveal of "its own" car)
//   stop  14 to 15 SCREEN: the trailer window has become supplier A's big site at the top; the car is parked on the road
//         strip below; Clawd leaps from the road up onto the big button on "clicks" and rides the fields as they type
//   map   16b split: a top down road map; the car hops pin to pin (Brambleworth to Tidewell) on "hops between"; on "sites"
//         Tidewell's pin pops "Quote request sent"
import React from "react";
import { CustomProps } from "../../src/Section";
import { BODY, HEAVY, INK, RUST, EMBER, TEAL, TEAL_D, popT } from "../../kit";
import { Actors, Actor } from "../_shared/actors";
import { RoadScene, SiteScene, PW } from "./pw_trip";
import { Card, path, clamp, ease } from "./pw_bits";

const Tarp: React.FC<{ t: number; p: any }> = ({ t, p }) => {
  const [x, y, w, h] = p.box, k = ease(clamp((t - p.pullAt) / (p.dur ?? 0.3)));
  const hx = p.heap[0], hy = p.heap[1];
  const L = x + (hx - 90 - x) * k, T = y + (hy - 80 - y) * k, Wd = w + (180 - w) * k, Hd = h + (80 - h) * k;
  return (
    <svg data-clawd="prop" width={Wd} height={Hd} viewBox="0 0 100 60" preserveAspectRatio="none" style={{ position: "absolute", left: L, top: T }}>
      <path d={k < 0.95 ? "M0 60 L0 14 Q2 2 14 2 L86 2 Q98 2 100 14 L100 60 Z" : "M0 60 Q8 20 30 12 Q50 0 70 14 Q92 24 100 60 Z"} fill="#6B7F86" stroke={TEAL_D} strokeWidth={2.2} vectorEffect="non-scaling-stroke" />
      {[20, 42, 64, 84].map((q) => <path key={q} d={`M${q} 6 Q${q + 4} 30 ${q - 2} 58`} fill="none" stroke="#4E6168" strokeWidth={2} vectorEffect="non-scaling-stroke" />)}
    </svg>
  );
};

const Stop: React.FC<{ t: number; p: any }> = ({ t, p }) => (
  <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
    <div style={{ position: "absolute", left: 35, top: 220, width: 1010, height: 1250, background: TEAL }} />
    <RoadScene t={t} scr={false} p={{ scene: "road", noTrailer: true, G: p.G, signs: [], actors: [] }} />
    <SiteScene t={t} p={p.site} />
    <Actors actors={(p.actors ?? []) as Actor[]} t={t} />
  </div>
);

/** a small top down car (Playwright green), centre (x, y) */
const MiniCar: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <svg data-clawd="prop" width={120 * s} height={60 * s} viewBox="0 0 24 12" shapeRendering="crispEdges" style={{ position: "absolute", left: x - 60 * s, top: y - 30 * s, transform: `rotate(${rot}deg)` }}>
    <rect x={2} y={0} width={4} height={2} fill="#1A262B" /><rect x={17} y={0} width={4} height={2} fill="#1A262B" /><rect x={2} y={10} width={4} height={2} fill="#1A262B" /><rect x={17} y={10} width={4} height={2} fill="#1A262B" />
    <rect x={0} y={2} width={24} height={8} fill={PW.g} /><rect x={0} y={2} width={24} height={1} fill={PW.l} /><rect x={14} y={3} width={4} height={6} fill="#9FD3DC" /><rect x={22} y={3} width={2} height={2} fill="#F6E27A" /><rect x={22} y={7} width={2} height={2} fill="#F6E27A" />
  </svg>
);

const Pin: React.FC<{ t: number; x: number; y: number; label: string; sentAt?: number; tickAt?: number }> = ({ t, x, y, label, sentAt, tickAt }) => {
  const se = sentAt !== undefined && t >= sentAt ? popT(t, sentAt, 320, 15) : 0, tk = tickAt !== undefined && t >= tickAt;
  return (
    <>
      <svg width={60} height={80} viewBox="0 0 12 16" shapeRendering="crispEdges" style={{ position: "absolute", left: x - 30, top: y - 80 }}>
        <rect x={3} y={0} width={6} height={1} fill={TEAL_D} /><rect x={1} y={1} width={10} height={8} fill={RUST} /><rect x={2} y={9} width={8} height={2} fill={RUST} /><rect x={4} y={11} width={4} height={2} fill={RUST} /><rect x={5} y={13} width={2} height={3} fill={RUST} />
        <rect x={4} y={3} width={4} height={4} fill={INK} />
      </svg>
      <div style={{ position: "absolute", left: x - 200, top: y - 170, width: 400, height: 74, borderRadius: 14, background: INK, border: `4px solid ${TEAL_D}`, boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", gap: 10, ...HEAVY, fontSize: 34, color: TEAL_D, whiteSpace: "nowrap" }}>
        {label}{tk && <svg width={40} height={40} viewBox="0 0 20 20"><circle cx={10} cy={10} r={9.5} fill={RUST} /><path d="M5.5 10.3 L8.6 13.2 L14.6 6.9" fill="none" stroke={INK} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" /></svg>}
      </div>
      {se > 0.01 && <div style={{ position: "absolute", left: x - 210, top: y - 260, width: 420, height: 70, borderRadius: 14, background: "#E6F4E7", border: "3px solid #3DB36B", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", ...HEAVY, fontSize: 36, color: "#17602A", transform: `scale(${se})` }}>Quote request sent</div>}
    </>
  );
};

const MapScene: React.FC<{ t: number; p: any }> = ({ t, p }) => {
  const [cx, cy] = path(p.car, t);
  const hop = (p.hops ?? []).reduce((m: number, h: number[]) => (t >= h[0] && t < h[1] ? Math.sin(Math.PI * (t - h[0]) / (h[1] - h[0])) : m), 0);
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
      <Card box={[50, 240, 980, 590]}>
        <div style={{ position: "absolute", left: 50, top: 240, width: 980, height: 590, background: "#2E6B4F" }} />
        {[[120, 300, 260, 150], [640, 620, 300, 180], [430, 700, 140, 110]].map(([x, y, w, h], k) => <div key={k} style={{ position: "absolute", left: x, top: y, width: w, height: h, borderRadius: 30, background: "#3A7E5E" }} />)}
        <div style={{ position: "absolute", left: 50, top: 770, width: 980, height: 60, background: TEAL }} />
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
          <path d={p.road} fill="none" stroke="#22323A" strokeWidth={46} strokeLinecap="round" />
          <path d={p.road} fill="none" stroke={INK} strokeWidth={5} strokeDasharray="22 18" opacity={0.8} />
        </svg>
      </Card>
      {p.pins.map((q: any, k: number) => <Pin key={k} t={t} {...q} />)}
      <MiniCar x={cx} y={cy - hop * 90} s={1.1} rot={-8 * hop} />
      <Actors actors={(p.actors ?? []) as Actor[]} t={t} />
    </div>
  );
};

const PwV4: React.FC<CustomProps> = ({ t, props }) => {
  const p = props ?? {};
  if (t < (p.at ?? 0) || (p.until !== undefined && t >= p.until)) return null;
  switch (p.scene) {
    case "tarp": return <Tarp t={t} p={p} />;
    case "stop": return <Stop t={t} p={p} />;
    case "map": return <MapScene t={t} p={p} />;
  }
  return null;
};
export default PwV4;
