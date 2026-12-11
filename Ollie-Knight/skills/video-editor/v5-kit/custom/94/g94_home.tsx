// Reel 94 s8_apple (2026-12-11, clawd1211, g94_): "Then it gives you a clean, quick home screen in the style of Apple TV".
// The living room TV still shows the stripped home from s7 (six apps, dark). On "gives" Clawd clicks the remote and the
// screen rebuilds as a generic Apple TV STYLE home (drawn, no Apple logo, no real brands): a big top shelf artwork and a
// glassy dock of rounded app tiles. On "clean" a sparkle glint sweeps it. Before "quick" he drops a skateboard, hops on and
// on "quick" zooms across the room (speed lines) while the TV's focus ring races along the dock with him; on "home" he
// kickflips to a stop. On "style" the focused tile lifts with the parallax tilt and shine; on "Apple" he hoorays.
// props: at, givesAt, cleanAt, quickAt, homeAt, styleAt, appleAt, until
import React from "react";
import { CustomProps } from "../../src/Section";
import { RUST, EMBER, INK } from "../../kit";
import { ClawdSprite, Dust, placeClawd, Seg, P } from "../_shared/clawd";
import { Room, TV, SCR, APPS, Glyph, clamp, ease, ioe, geo, Geo } from "./g94_room";

const lay = (g: Geo, sprint = false, car = false) => ({ U: g.U, FEET: g.FEET, DECK: car ? g.FEET - 24 * g.k : sprint ? g.FEET : g.FEET - 26 * g.k, XA: g.full ? (sprint ? 260 : 230) : 210, XB: g.full ? (sprint || car ? 640 : 700) : 850, k: g.k });
const TW = 104, TH = 78, TG = 18, TX0 = SCR.x + (SCR.w - (6 * TW + 5 * TG)) / 2;
const oldTile = (i: number): [number, number] => [TX0 + i * (TW + TG), SCR.y + 150 + TH + 22];
const DW = 108, DH = 72, DG = 14, DX0 = SCR.x + (SCR.w - (6 * DW + 5 * DG)) / 2, DY = SCR.y + 250;
const dockTile = (i: number): [number, number] => [DX0 + i * (DW + DG), DY];

export const homeTrack = (p: any, g: Geo = geo(p)): Seg[] => {
  const { FEET, DECK, XA, XB } = lay(g, !!p.sprint, !!p.car);
  const { at, givesAt, quickAt, homeAt, appleAt } = p, end = (p.until ?? appleAt + 1) + 0.5;
  const on = quickAt - 0.14, go = quickAt - 1 / 30, stop = homeAt - 0.06;
  return [
    { t0: at - 0.2, t1: givesAt, kind: "hold", to: [XA, p.car ? DECK : FEET], mood: "smug" },
    { t0: givesAt, t1: on - 0.08, kind: "hold", to: [XA, p.car ? DECK : FEET], mood: "excited" },
    { t0: on - 0.08, t1: on, kind: "hold", to: [XA, p.car ? DECK : FEET], mood: "excited" },
    p.car ? { t0: on, t1: go, kind: "hold", to: [XA, DECK], mood: "angry" } : p.sprint ? { t0: on, t1: go, kind: "hold", to: [XA, FEET], mood: "angry" } : { t0: on, t1: go, kind: "jump", from: [XA, FEET], to: [XA, DECK], h: 36 },
    { t0: go, t1: stop, kind: "run", from: [XA, DECK], to: [XB, DECK] },
    p.car ? { t0: stop, t1: homeAt + 0.2, kind: "hold", to: [XB, DECK], mood: "excited" } : { t0: stop, t1: homeAt + 0.2, kind: "jump", from: [XB, DECK], to: [XB, DECK], h: 70 },
    { t0: homeAt + 0.2, t1: appleAt, kind: "hold", to: [XB, DECK], mood: "smug" },
    { t0: appleAt, t1: end, kind: "hold", pose: "hooray", to: [XB, DECK] },
    { t0: go, t1: stop, kind: "fx", mood: "excited" },
  ];
};

const G94Home: React.FC<CustomProps> = ({ t, props: p }) => {
  const { at, givesAt, cleanAt, quickAt, homeAt, styleAt, appleAt } = p;
  if (t < at || (p.until !== undefined && t >= p.until)) return null;
  const g = geo(p), car = !!p.car, sprint = !!p.sprint || car, { U, FEET, DECK, XA, XB, k: gk } = lay(g, !!p.sprint, car), sk = g.sk;
  const id = (q: P): [number, number] => [q[0], q[1]];
  const track = homeTrack(p, g);
  const pl = placeClawd(track, t, id);
  const on = quickAt - 0.14, go = quickAt - 1 / 30, stop = homeAt - 0.06;
  const skating = t >= go && t < stop, boardOn = t >= on;
  const pose: any = { ...pl.pose };
  if (car) { pose.legs = [0, 0, 0, 0]; if (t >= homeAt) { pose.armR = "up"; pose.armRy = 0; } }
  if (skating && car) { pose.lean = -8; pose.armR = "fwd"; pose.armRy = 0; }
  if (skating && sprint && !car) { pose.lean = -12; pose.armR = "up"; pose.armRy = 0; }
  if (skating && !sprint) { pose.legs = [0, 0, 0, 0]; pose.dy = 0; pose.sy = 0.9; pose.sx = 1.08; pose.lean = -14; pose.armL = "side"; pose.armR = "up"; pose.armLy = 0; pose.armRy = 0; }
  if (t < on - 0.1) { pose.armR = "fwd"; if (t >= givesAt - 2 / 30 && t < givesAt + 0.12) pose.armRy = 1; }
  const rb = ease((t - givesAt) / 0.3);                          // rebuild of the screen
  const glint = clamp((t - cleanAt) / 0.35);
  const runK = skating ? clamp((pl.x - XA) / (XB - XA)) : t >= stop ? 1 : 0;
  const focus = t < go ? -1 : t >= styleAt ? 2 : Math.round(runK * 5);
  const lift = t >= styleAt ? ease((t - styleAt) / 0.2) : 0;
  const shine = t >= appleAt ? clamp((t - appleAt) / 0.4) : -1;
  // board: under his feet once he hops on; kickflip spin on the stop jump
  const flip = t >= stop && t < homeAt + 0.2 ? ((t - stop) / (homeAt + 0.2 - stop)) * 360 : 0;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
      <Room g={g}>
        <TV g={g} glow={t >= homeAt ? 0.4 * clamp(1 - (t - homeAt) / 0.5) : 0}>
          {/* screen contents are laid out in split screen px and mapped onto this TV screen */}
          <div style={{ position: "absolute", left: g.SCR.x - SCR.x * sk, top: g.SCR.y - SCR.y * sk, width: 1080, height: 1920, transform: `scale(${sk})`, transformOrigin: "0 0" }}>
          {/* stripped screen (s7's end state) */}
          <div style={{ position: "absolute", left: SCR.x, top: SCR.y, width: SCR.w, height: SCR.h, background: "linear-gradient(160deg, #1A2A30, #0A1418)" }} />
          {/* the new home: top shelf artwork (drawn landscape, no text) */}
          <div style={{ position: "absolute", left: SCR.x, top: SCR.y, width: SCR.w, height: SCR.h, opacity: rb, background: "linear-gradient(180deg, #F4B860 0%, #F47C4A 38%, #7A3A5E 70%, #1B1F36 100%)" }}>
            <div style={{ position: "absolute", left: 470, top: 70 + 10 * (1 - rb), width: 150, height: 150, borderRadius: 75, background: "#FFE7B0", boxShadow: "0 0 60px #FFE7B0" }} />
            <svg width={SCR.w} height={SCR.h} style={{ position: "absolute", left: 0, top: 0 }}>
              <path d={`M0 250 L120 170 L230 230 L360 140 L500 235 L620 175 L760 240 V${SCR.h} H0 Z`} fill="#3B2A5C" />
              <path d={`M0 300 L150 230 L300 290 L450 220 L600 290 L760 250 V${SCR.h} H0 Z`} fill="#1B1F36" />
            </svg>
            <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 150, background: "linear-gradient(180deg, rgba(10,14,20,0) 0%, rgba(10,14,20,0.75) 100%)" }} />
            {/* glassy dock backdrop */}
            <div style={{ position: "absolute", left: DX0 - SCR.x - 16, top: DY - SCR.y - 14, width: 6 * DW + 5 * DG + 32, height: DH + 28, borderRadius: 22, background: "rgba(255,255,255,0.14)", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.35)" }} />
            {/* page dots */}
            <div style={{ position: "absolute", left: 0, right: 0, top: 22, display: "flex", justifyContent: "center", gap: 10 }}>{[0, 1, 2].map((i) => <div key={i} style={{ width: 12, height: 12, borderRadius: 6, background: INK, opacity: i === 0 ? 0.95 : 0.4 }} />)}</div>
          </div>
          {/* the six apps glide from the old grid into the dock */}
          {[...APPS.keys()].sort((a, b) => (a === focus ? 1 : 0) - (b === focus ? 1 : 0)).map((k) => { const a = APPS[k];
            const [ox, oy] = oldTile(k), [nx, ny] = dockTile(k), m = ioe((t - givesAt - k * 0.02) / 0.3);
            const x = ox + (nx - ox) * m, y = oy + (ny - oy) * m, w = TW + (DW - TW) * m, h = TH + (DH - TH) * m;
            const f = focus === k, fs = f ? 1.16 : 1, lf = f ? lift : 0;
            return (
              <div key={k} style={{ position: "absolute", left: x, top: y, width: w, height: h, borderRadius: 14, background: `linear-gradient(160deg, ${a.c}, ${a.c}CC)`, display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden",
                transform: `translateY(${-14 * lf}px) scale(${fs + 0.1 * lf}) perspective(400px) rotateX(${6 * lf}deg) rotateY(${-8 * lf}deg)`, boxShadow: f ? `0 0 0 4px ${INK}, 0 ${10 + 14 * lf}px ${18 + 16 * lf}px rgba(0,0,0,0.5)` : "0 4px 8px rgba(0,0,0,0.35)" }}>
                <Glyph g={a.g} s={40} />
                {f && shine >= 0 && <div style={{ position: "absolute", left: -60 + 220 * shine, top: -20, width: 40, height: 130, background: "rgba(255,255,255,0.45)", transform: "rotate(20deg)" }} />}
              </div>
            );
          })}
          {/* "clean" glint sweeping the screen */}
          {glint > 0 && glint < 1 && <div style={{ position: "absolute", left: SCR.x - 200 + (SCR.w + 300) * glint, top: SCR.y - 40, width: 90, height: SCR.h + 80, background: "linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,0.55), rgba(255,255,255,0))", transform: "rotate(14deg)" }} />}
          {glint > 0 && glint < 1 && [[260, 380], [520, 340], [800, 420], [380, 620], [700, 610]].map(([sx, sy], i) => { const c = clamp((glint - i * 0.12) / 0.5); if (c <= 0 || c >= 1) return null;
            const s = Math.sin(Math.PI * c) * 34;
            return <svg key={i} width={2 * s + 2} height={2 * s + 2} style={{ position: "absolute", left: sx - s, top: sy - s }}><path d={`M${s} 0 L${s * 1.15} ${s * 0.85} L${2 * s} ${s} L${s * 1.15} ${s * 1.15} L${s} ${2 * s} L${s * 0.85} ${s * 1.15} L0 ${s} L${s * 0.85} ${s * 0.85} Z`} fill={INK} /></svg>; })}
          </div>
        </TV>
        {/* speed lines behind him on "quick" */}
        {skating && [0, 1, 2, 3].map((i) => <div key={i} style={{ position: "absolute", left: pl.x - (260 + 88 * ((t * 7 + i * 0.27) % 1)) * gk, top: DECK - (40 + i * 34) * gk, width: 150 * gk, height: 7 * gk, borderRadius: 4, background: INK, opacity: 0.55 }} />)}
      </Room>
      <Dust track={track} t={t} toBox={id} u={U} />
      {pl.visible && <ClawdSprite x={pl.x} y={pl.y} gy={pl.gy} air={pl.air} u={U} pose={pose} id="g94home" held={car && t >= on && t < homeAt ? "wheel" : undefined} />}
      {/* remote until he steps on the board */}
      {pl.visible && t < on - 0.1 && (
        <svg data-clawd="prop" data-clawd-id="remote" width={4 * U} height={9 * U} viewBox="0 0 4 9" shapeRendering="crispEdges"
          style={{ position: "absolute", left: pl.x + 10 * U, top: pl.y - 15 * U + pose.armRy * U + pose.dy * U, transform: "rotate(-20deg)" }}>
          <rect x={0} y={0} width={4} height={9} fill="#1E2328" /><rect x={1} y={1} width={2} height={1.4} fill={t >= givesAt && t < givesAt + 0.25 ? EMBER : RUST} />
          <rect x={1} y={3.5} width={2} height={0.8} fill="#5B6670" /><rect x={1} y={5} width={2} height={0.8} fill="#5B6670" /><rect x={1} y={6.5} width={2} height={0.8} fill="#5B6670" />
        </svg>
      )}
      {/* skateboard: lies on the floor until he hops on, then rides under his feet */}
      {/* v2 stopwatch: held up from the start line, hand spins during the sprint, clicks to a stop on "home" */}
      {sprint && !car && pl.visible && t >= on - 0.1 && (() => {
        const S = 9 * U, cx = pl.x + 10.5 * U, cy = pl.y - 17 * U - S * 0.55 + pose.dy * U;
        const running = t >= go && t < homeAt, ang = t < go ? 0 : (Math.min(t, homeAt) - go) * 900;
        const click = t >= homeAt ? Math.max(0, 1 - (t - homeAt) / 0.15) : 0;
        return (
          <svg data-clawd="prop" data-clawd-id="stopwatch" width={S} height={S * 1.15} viewBox="0 0 100 115" style={{ position: "absolute", left: cx - S / 2, top: cy - S * 0.15, transform: `scale(${1 + 0.15 * click})` }}>
            <rect x={42} y={0} width={16} height={14} fill="#5B6670" /><rect x={36} y={0} width={28} height={7} rx={3} fill={running ? EMBER : RUST} />
            <circle cx={50} cy={64} r={46} fill="#E9E4DC" stroke="#16181D" strokeWidth={8} />
            {[...Array(12)].map((_, i) => <rect key={i} x={48} y={24} width={4} height={8} fill="#16181D" transform={`rotate(${i * 30} 50 64)`} />)}
            <rect x={47} y={28} width={6} height={38} fill={RUST} transform={`rotate(${ang} 50 64)`} /><circle cx={50} cy={64} r={6} fill="#16181D" />
          </svg>
        );
      })()}
      {car && pl.visible && (() => { const W = 30 * U, by = pl.y, sp = skating ? t * 40 : 0, skid = t >= stop && t < homeAt + 0.25 ? -6 : 0;
        return (
          <svg data-clawd="prop" data-clawd-id="racecar" width={W + 8 * U} height={13 * U} viewBox={`0 0 ${W + 8 * U} ${13 * U}`} style={{ position: "absolute", left: pl.x - W / 2 - 4 * U, top: by - 9 * U, transform: `rotate(${skid}deg)` }}>
            <rect x={W + 4 * U} y={3 * U} width={3 * U} height={4 * U} fill="#16181D" />
            <path d={`M${2 * U} ${9 * U} L${4 * U} ${3 * U} L${W - 2 * U} ${3 * U} L${W + 6 * U} ${6 * U} L${W + 7 * U} ${9 * U} Z`} fill={RUST} stroke="#16181D" strokeWidth={U * 0.5} />
            <rect x={4 * U} y={5 * U} width={W - 2 * U} height={U} fill={EMBER} />
            <circle cx={W / 2 + 4 * U} cy={6.5 * U} r={2 * U} fill={INK} /><text x={W / 2 + 4 * U} y={7.4 * U} textAnchor="middle" fontSize={2.6 * U} fontWeight={900} fill="#16181D">1</text>
            {[6 * U, W + 2 * U].map((cx) => <g key={cx} transform={`rotate(${sp * 57} ${cx} ${10 * U})`}><circle cx={cx} cy={10 * U} r={2.8 * U} fill="#16181D" /><rect x={cx - 0.5 * U} y={8 * U} width={U} height={4 * U} fill="#5B6670" /></g>)}
          </svg>); })()}
      {car && t >= homeAt && (() => { const c = clamp((t - homeAt) / 0.15), wave = Math.sin((t - homeAt) * 12) * 8; const fx = pl.x + 10.5 * U - 4 * gk, fy = pl.y - 17 * U + pose.dy * U - 150 * gk;
        return (
          <div style={{ position: "absolute", left: fx, top: fy, transform: `scale(${c}) rotate(${wave}deg)`, transformOrigin: "0 100%" }}>
            <div style={{ position: "absolute", left: 0, top: 0, width: 8 * gk, height: 170 * gk, background: "#C9D2D1" }} />
            <div style={{ position: "absolute", left: 8 * gk, top: 0, width: 96 * gk, height: 64 * gk, display: "grid", gridTemplateColumns: "repeat(6, 1fr)" }}>{[...Array(24)].map((_, i) => <div key={i} style={{ background: (i + Math.floor(i / 6)) % 2 ? "#16181D" : INK }} />)}</div>
          </div>); })()}
      {sprint && !car && t >= homeAt && t < homeAt + 0.5 && (() => { const c = (t - homeAt) / 0.5; return [...Array(8)].map((_, i) => { const a = (i / 8) * Math.PI * 2, d = (30 + 90 * c) * gk;
        return <div key={"cb" + i} style={{ position: "absolute", left: pl.x + 10.5 * U + Math.cos(a) * d - 6 * gk, top: pl.y - 17 * U - 4.5 * U + Math.sin(a) * d - 6 * gk, width: 12 * gk, height: 12 * gk, background: i % 2 ? EMBER : INK, opacity: 1 - c }} />; }); })()}
      {!sprint && pl.visible && t >= givesAt + 0.1 && (() => {
        const bx = boardOn ? pl.x : XA + 30, by = boardOn ? pl.y : FEET - 26 * gk, dropK = clamp((t - givesAt - 0.1) / 0.12);
        return (
          <svg data-clawd="prop" data-clawd-id="board" width={180 * gk} height={26 * gk} viewBox="0 0 30 4.3" shapeRendering="crispEdges"
            style={{ position: "absolute", left: bx - 90 * gk, top: by + (boardOn ? (flip ? -16 * gk : 0) : -16 * gk * (1 - dropK)), transform: `rotate(${flip}deg)`, transformOrigin: "50% 30%", opacity: dropK }}>
            <rect x={1} y={0} width={28} height={1.6} fill={RUST} /><rect x={0} y={0.4} width={1} height={1} fill={RUST} /><rect x={29} y={0.4} width={1} height={1} fill={RUST} />
            <rect x={1} y={0} width={28} height={0.4} fill={EMBER} />
            <rect x={6} y={1.6} width={2} height={0.6} fill="#5B6670" /><rect x={22} y={1.6} width={2} height={0.6} fill="#5B6670" />
            <rect x={5} y={2.2} width={2} height={2} fill="#E9E4DC" /><rect x={7.4} y={2.2} width={2} height={2} fill="#E9E4DC" />
            <rect x={20.6} y={2.2} width={2} height={2} fill="#E9E4DC" /><rect x={23} y={2.2} width={2} height={2} fill="#E9E4DC" />
          </svg>
        );
      })()}
    </div>
  );
};
export default G94Home;
