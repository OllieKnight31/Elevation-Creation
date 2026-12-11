// w94_v3_hound (2026-12-11, reel 94 s3_found v3/v5, w94_ agent, OPTION 3 "bloodhound sniff"): "Claude went out and found the TV
// on his WiFi". The same cutaway house as SONAR (study with the router, kitchen, living room with the TV). The router breathes out
// a WiFi scent: wavy EMBER wisps drifting through the rooms. Bloodhound Clawd (floppy ears, a twitching nose):
//   "Claude"  sniffs the router (nose twitch, wisps curl into his nose)   "went out"  nose down, he tracks the scent out of the study
//   "found"   stops dead in the kitchen, ears shoot up, POINTS at the living room like a pointer dog (!)
//   "TV"      the scent trail lights up all the way to the TV, lock-on brackets and a TV tag   "on"  he bounds into the living room
//   "WiFi"    a WiFi badge pops on the TV; he wags and hoorays (cause: found it)
// props: at, perkAt, runAt, foundAt, tvAt, jumpAt, wifiAt, until?
import React from "react";
import { CustomProps } from "../../src/Section";
import { HEAVY, INK, EMBER, RUST, TEAL_D, popT } from "../../kit";
import { ClawdSprite, Dust, placeClawd, P, Seg } from "../_shared/clawd";
import { clamp, easeOut } from "./w94_room";
import { Wear } from "./w94_vx";

const U = 8, GY = 776;                               // Clawd size and the house floor line (frame px)
const HOUSE = { x0: 80, x1: 1000, y0: 372, y1: 792 };
const ROOMS = [{ x0: 96, x1: 356, c: "#1F5560" }, { x0: 372, x1: 652, c: "#245E68" }, { x0: 668, x1: 984, c: "#1A4C57" }];
const ROUTER = { x: 168, y: 668 };                   // ring origin
const TVS = { x: 742, y: 452, w: 220, h: 124 };      // the living-room TV screen (frame px)
const XA = 270, XB = 520, XC = 760;                  // Clawd stops: study, kitchen, living room

const Wifi: React.FC<{ s: number; c: string }> = ({ s, c }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" style={{ display: "block" }}>
    {[9, 6, 3].map((r, i) => <path key={i} d={`M ${12 - r * 1.5} ${19 - r * 1.05} A ${r * 1.8} ${r * 1.8} 0 0 1 ${12 + r * 1.5} ${19 - r * 1.05}`} fill="none" stroke={c} strokeWidth={2.6} strokeLinecap="round" />)}
    <circle cx={12} cy={19.5} r={2} fill={c} />
  </svg>
);

export default (({ t, props: p }) => {
  const at: number = p.at, perkAt = p.perkAt, runAt = p.runAt, foundAt = p.foundAt, tvAt = p.tvAt, jumpAt = p.jumpAt, wifiAt = p.wifiAt;
  if (t < at || (p.until !== undefined && t >= p.until)) return null;
  const track: Seg[] = [
    { t0: at, t1: perkAt, kind: "hold", to: [XA, GY], mood: "closed" },
    { t0: perkAt, t1: runAt, kind: "hold", to: [XA, GY], mood: "wide", emote: "exclaim" },
    { t0: runAt, t1: foundAt - 0.04, kind: "run", from: [XA, GY], to: [XB, GY], dir: 1, mood: "excited" },
    { t0: foundAt - 0.04, t1: jumpAt, kind: "hold", to: [XB, GY], mood: "wide", emote: "exclaim", emoteAt: foundAt },
    { t0: jumpAt, t1: jumpAt + 0.24, kind: "jump", from: [XB, GY], to: [XC, GY], h: 90 },
    { t0: jumpAt + 0.24, t1: wifiAt, kind: "hold", to: [XC, GY], mood: "excited" },
    { t0: wifiAt, t1: at + 9, kind: "hold", pose: "hooray", to: [XC, GY] },
  ];
  const tb = (q: P): [number, number] => [q[0], q[1]];
  const pl = placeClawd(track, t, tb);
  if (t < perkAt || (t >= runAt && t < foundAt - 0.04)) { pl.pose.ly = 1; pl.pose.lean = (t >= runAt ? -14 : -6); pl.pose.sy *= 0.94; }   // nose down, sniffing
  if (t >= foundAt - 0.04 && t < jumpAt) { pl.pose.armR = "fwd"; pl.pose.armL = "side"; pl.pose.lx = 1; pl.pose.legs = [0, 0, 2.5, 0]; pl.pose.lean = -4; }   // pointer stance
  const tip: [number, number] = [pl.x + 2 * U, pl.y - 9 * U];
  const tvC: [number, number] = [TVS.x + TVS.w / 2, TVS.y + TVS.h / 2];
  // ping: a pulse from the dish to the TV, 0.24 s
    const lit = clamp((t - tvAt + 0.02) / 0.1);
  const lock = t >= tvAt ? popT(t, tvAt, 320, 14) : 0;
  const wifi = t >= wifiAt ? popT(t, wifiAt, 300, 12) : 0;
  const link = clamp((t - wifiAt) / 0.2);
  const led = Math.floor(t * 8) % 2;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
      <div style={{ position: "absolute", left: 48, top: 240, width: 984, height: 590, borderRadius: 22, overflow: "hidden", background: "#0D2229", boxShadow: "0 10px 30px rgba(0,0,0,0.25)" }}>
        <div style={{ position: "absolute", left: -48, top: -240, width: 1080, height: 1920 }}>
          {/* night sky dots, ground */}
          {[...Array(9)].map((_, i) => <div key={i} style={{ position: "absolute", left: 90 + i * 107, top: 262 + (i * 37) % 70, width: 6, height: 6, background: INK, opacity: 0.35 }} />)}
          <div style={{ position: "absolute", left: 48, top: 792, width: 984, height: 40, background: "#1C3B33" }} />
          <div style={{ position: "absolute", left: 48, top: 792, width: 984, height: 6, background: "#2E5A4C" }} />
          {/* roof */}
          <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
            <polygon points="56,380 540,258 1024,380" fill={RUST} />
            <polygon points="56,380 540,258 1024,380 1024,392 56,392" fill="#8E3514" opacity={0.0} />
            <rect x={56} y={372} width={968} height={16} fill="#8E3514" />
          </svg>
          {/* house body: outer wall + three rooms with doorways */}
          <div style={{ position: "absolute", left: HOUSE.x0, top: HOUSE.y0 + 16, width: HOUSE.x1 - HOUSE.x0, height: HOUSE.y1 - HOUSE.y0 - 16, background: "#D9D0C3" }} />
          {ROOMS.map((r, i) => <div key={i} style={{ position: "absolute", left: r.x0, top: 404, width: r.x1 - r.x0, height: GY - 404, background: r.c }} />)}
          {ROOMS.map((r, i) => <div key={"f" + i} style={{ position: "absolute", left: r.x0, top: GY - 2, width: r.x1 - r.x0, height: 16, background: "#7A4A2A" }} />)}
          {[356, 652].map((x, i) => <div key={"d" + i} style={{ position: "absolute", left: x, top: 590, width: 16, height: GY - 590, background: ROOMS[i + 1].c, opacity: 0.85 }} />)}
          {/* study: desk + router, LEDs blinking */}
          <div style={{ position: "absolute", left: 110, top: 690, width: 140, height: 12, background: "#8A5A34" }} />
          <div style={{ position: "absolute", left: 120, top: 702, width: 10, height: GY - 702, background: "#6B4127" }} />
          <div style={{ position: "absolute", left: 230, top: 702, width: 10, height: GY - 702, background: "#6B4127" }} />
          <div style={{ position: "absolute", left: 132, top: 664, width: 76, height: 26, borderRadius: 5, background: "#E8E4DC" }} />
          {[0, 1, 2].map((i) => <div key={i} style={{ position: "absolute", left: 144 + i * 16, top: 674, width: 8, height: 6, background: (led + i) % 2 ? EMBER : "#6B7A7E" }} />)}
          <div style={{ position: "absolute", left: 140, top: 636, width: 5, height: 30, background: "#C9C2B8", transform: "rotate(-12deg)" }} />
          <div style={{ position: "absolute", left: 196, top: 636, width: 5, height: 30, background: "#C9C2B8", transform: "rotate(12deg)" }} />
          {/* kitchen: counter with a speaker, a laptop and a phone (the other devices on the WiFi) */}
          <div style={{ position: "absolute", left: 384, top: 700, width: 256, height: GY - 700, background: "#3A6E77" }} />
          <div style={{ position: "absolute", left: 384, top: 694, width: 256, height: 10, background: "#C9C2B8" }} />
          <div style={{ position: "absolute", left: 400, top: 640, width: 36, height: 54, borderRadius: 10, background: "#2B3A40" }} />
          <div style={{ position: "absolute", left: 470, top: 652, width: 70, height: 42, background: "#9AA3A6", transform: "skewX(-8deg)" }} />
          <div style={{ position: "absolute", left: 592, top: 666, width: 20, height: 28, borderRadius: 4, background: "#2B3A40" }} />
          {/* living room: the TV on the wall, a sofa */}
          <div style={{ position: "absolute", left: TVS.x - 8, top: TVS.y - 8, width: TVS.w + 16, height: TVS.h + 16, borderRadius: 4, background: "#16181D",
            boxShadow: lit ? `0 0 ${50 * lit}px ${12 * lit}px rgba(244,170,90,0.45)` : undefined }} />
          <div style={{ position: "absolute", left: TVS.x, top: TVS.y, width: TVS.w, height: TVS.h, background: lit ? `linear-gradient(180deg, #24407A, #101B33)` : "#0A0D12", opacity: 0.4 + 0.6 * lit }} />
          {lit > 0 && [0, 1, 2, 3, 4, 5].map((i) => <div key={"tt" + i} style={{ position: "absolute", left: TVS.x + 16 + (i % 3) * 66, top: TVS.y + 30 + Math.floor(i / 3) * 44, width: 56, height: 34, borderRadius: 5,
            background: ["#2F6FE4", "#E5484D", "#F2F2F2", "#7C3AED", "#F08A24", "#12A150"][i], opacity: lit }} />)}
          <div style={{ position: "absolute", left: 690, top: 700, width: 280, height: 60, borderRadius: 14, background: "#8E3514" }} />
          <div style={{ position: "absolute", left: 690, top: 672, width: 40, height: 104, borderRadius: 12, background: "#A8441C" }} />
          <div style={{ position: "absolute", left: 930, top: 672, width: 40, height: 104, borderRadius: 12, background: "#A8441C" }} />
          {/* WiFi rings: always pulsing out of the router, clipped to the house */}
          <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
            <defs><clipPath id="w94househ"><rect x={HOUSE.x0} y={HOUSE.y0} width={HOUSE.x1 - HOUSE.x0} height={HOUSE.y1 - HOUSE.y0} /></clipPath></defs>
            <g clipPath="url(#w94househ)">
              {[0, 1, 2, 3].map((i) => {
                const ph = ((t - at) / 1.1 + i / 4) % 1, r = 30 + ph * 900;
                return <circle key={i} cx={ROUTER.x} cy={ROUTER.y} r={r} fill="none" stroke={EMBER} strokeWidth={4} opacity={0.18 * (1 - ph)} />;
              })}
              {link > 0 && <line x1={ROUTER.x} y1={ROUTER.y - 30} x2={ROUTER.x + (tvC[0] - ROUTER.x) * link} y2={ROUTER.y - 30 + (TVS.y + TVS.h + 10 - ROUTER.y + 30) * link}
                stroke={INK} strokeWidth={6} strokeDasharray="16 12" strokeDashoffset={-(t - wifiAt) * 120} />}
            </g>
          </svg>
        </div>
      </div>
      {/* the WiFi scent: wavy wisps drifting from the router; on "TV" the trail to the TV lights up */}
      <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const ph = ((t - at) * 0.9 + i / 6) % 1, x0 = ROUTER.x + 20 + ph * (tvC[0] - ROUTER.x - 40), y0 = ROUTER.y - 60 + Math.sin(ph * 9 + i) * 26 - ph * 60;
          const d = `M ${x0 - 40} ${y0} q 13 -16 26 0 t 26 0 t 26 0`;
          return <path key={i} d={d} fill="none" stroke={EMBER} strokeWidth={6} strokeLinecap="round" opacity={0.55 * Math.sin(Math.PI * ph)} />;
        })}
        {t < perkAt + 0.2 && [0, 1].map((i) => { const ph = ((t - at) * 3 + i * 0.5) % 1; const x = ROUTER.x + 60 + (tip[0] - ROUTER.x - 60) * ph, y = ROUTER.y - 40 + (tip[1] - ROUTER.y + 40) * ph;
          return <circle key={"n" + i} cx={x} cy={y} r={7} fill={EMBER} opacity={0.8 * (1 - ph)} />; })}
        {t >= tvAt - 0.02 && (() => { const u = clamp((t - tvAt + 0.02) / 0.15);
          const d = `M ${tip[0]} ${tip[1]} C ${tip[0] + 80} ${tip[1] - 120}, ${tvC[0] - 160} ${tvC[1] + 60}, ${tvC[0]} ${tvC[1] + 40}`;
          return <path d={d} fill="none" stroke={EMBER} strokeWidth={8} strokeDasharray="14 12" pathLength={100} style={{ strokeDasharray: `${100 * u} 100` }} />; })()}
      </svg>
      {/* lock-on brackets and the TV tag */}
      {lock > 0 && (() => {
        const pad = 22 + 40 * (1 - lock), L = 34, x0 = TVS.x - pad, y0 = TVS.y - pad, x1 = TVS.x + TVS.w + pad, y1 = TVS.y + TVS.h + pad;
        const c = (x: number, y: number, dx: number, dy: number, k: string) => <g key={k}><rect x={dx > 0 ? x : x - L} y={y - 4} width={L} height={8} fill={EMBER} /><rect x={x - 4} y={dy > 0 ? y : y - L} width={8} height={L} fill={EMBER} /></g>;
        return <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, opacity: Math.min(1, lock * 1.5) }}>
          {c(x0, y0, 1, 1, "a")}{c(x1, y0, -1, 1, "b")}{c(x0, y1, 1, -1, "c")}{c(x1, y1, -1, -1, "d")}
        </svg>;
      })()}
      {lock > 0 && <div style={{ position: "absolute", left: TVS.x - 22, top: TVS.y - 92, transform: `scale(${lock})`, transformOrigin: "0 100%", background: RUST, borderRadius: 12, padding: "2px 18px 4px",
        ...HEAVY, fontSize: 50, color: INK, lineHeight: 1.1, boxShadow: "0 8px 18px rgba(0,0,0,0.35)" }}>TV</div>}
      {wifi > 0 && <div style={{ position: "absolute", left: TVS.x + TVS.w - 60, top: TVS.y - 104, width: 104, height: 104, borderRadius: 52, background: INK, display: "flex", alignItems: "center", justifyContent: "center",
        transform: `scale(${wifi})`, boxShadow: `0 0 0 6px ${TEAL_D}, 0 10px 22px rgba(0,0,0,0.4)` }}><Wifi s={76} c={RUST} /></div>}
      {/* Clawd */}
      {pl.visible && <>
        <Dust track={track} t={t} toBox={tb} u={U} />
        <ClawdSprite x={pl.x} y={pl.y} gy={pl.gy} air={pl.air} u={U} pose={pl.pose} id="hound" />
        <Wear pl={pl} u={U} kind="hound" id="hound" sniff={t < perkAt || (t >= runAt && t < foundAt) ? t : 0} ears={t >= foundAt ? clamp((t - foundAt) / 0.06) : 0} />
      </>}
    </div>
  );
}) as React.FC<CustomProps>;
