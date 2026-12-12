// w94_v4_sonar (2026-12-11, reel 94 s3_found v4, w94_ agent, Ollie's SONAR pick re-staged for the tall "screen" box):
// "Claude went out and found the TV on his WiFi". A three-storey cutaway house fills the screen: the study with the router at the
// top, the kitchen in the middle, the living room with the TV on the ground floor. Sonar Clawd (headphones, dish):
//   "Claude"  perks up (!) beside the router   "went out"  runs along the top floor and drops through the hatch to the kitchen
//   "found"   lands, aims the dish DOWN: a ping dives through the floor to the TV, which lights up
//   "TV"      lock-on brackets and a TV tag   "on"  he drops through the next hatch to the living room
//   "WiFi"    a WiFi badge pops on the TV, he hoorays (cause: found it)
// props: at, perkAt, runAt, dropAt, foundAt, tvAt, jumpAt, wifiAt, until?
import React from "react";
import { CustomProps } from "../../src/Section";
import { INK, EMBER, RUST, popT } from "../../kit";
import { ClawdSprite, Dust, placeClawd, P, Seg } from "../_shared/clawd";
import { Room, Costume, dishTip, clamp, easeOut, FULL } from "./w94_room";
import { Tag, WifiBadge } from "./w94_vx";

const U = 12;
const H = { x0: 70, x1: 1010 };
const FL = [630, 975, 1322];                              // floor lines (Clawd's feet) of the three storeys
const ROUTER = { x: 210, y: 520 };
const TVS = { x: 560, y: 1050, w: 330, h: 186 };
const HATCH = [{ x0: 610, x1: 770 }, { x0: 330, x1: 490 }];

export default (({ t, props: p }: any) => {
  const at: number = p.at, perkAt = p.perkAt, runAt = p.runAt, dropAt = p.dropAt, foundAt = p.foundAt, tvAt = p.tvAt, jumpAt = p.jumpAt, wifiAt = p.wifiAt;
  if (t < at || (p.until !== undefined && t >= p.until)) return null;
  const hx0 = (HATCH[0].x0 + HATCH[0].x1) / 2, hx1 = (HATCH[1].x0 + HATCH[1].x1) / 2;
  const track: Seg[] = [
    { t0: at, t1: perkAt, kind: "hold", to: [360, FL[0]], mood: "closed" },
    { t0: perkAt, t1: runAt, kind: "hold", to: [360, FL[0]], mood: "wide", emote: "exclaim" },
    { t0: runAt, t1: dropAt, kind: "run", from: [360, FL[0]], to: [hx0 - 40, FL[0]], dir: 1, mood: "excited" },
    { t0: dropAt, t1: foundAt, kind: "jump", from: [hx0 - 40, FL[0]], to: [hx0, FL[1]], h: 40 },
    { t0: foundAt, t1: jumpAt, kind: "hold", to: [hx0, FL[1]], mood: "wide", emote: "exclaim" },
    { t0: jumpAt, t1: jumpAt + 0.26, kind: "jump", from: [hx0, FL[1]], to: [hx1, FL[2]], h: 60 },
    { t0: jumpAt + 0.26, t1: wifiAt, kind: "hold", to: [hx1, FL[2]], mood: "excited" },
    { t0: wifiAt, t1: at + 9, kind: "hold", pose: "hooray", to: [hx1, FL[2]] },
  ];
  const tb = (q: P): [number, number] => [q[0], q[1]];
  const pl = placeClawd(track, t, tb);
  const aiming = t >= foundAt && t < jumpAt;
  if (aiming) { pl.pose.armR = "down"; pl.pose.ly = 1; }
  const tip = dishTip(pl, U);
  const tvC: [number, number] = [TVS.x + TVS.w / 2, TVS.y + TVS.h / 2];
  const pg = (t - foundAt) / 0.22, lit = clamp((t - foundAt - 0.2) / 0.08);
  const lock = t >= tvAt ? popT(t, tvAt, 320, 14) : 0, wifi = t >= wifiAt ? popT(t, wifiAt, 300, 12) : 0;
  const led = Math.floor(t * 8) % 2;
  const room = ["#1F5560", "#245E68", "#1A4C57"];
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
      <Room box={FULL} floorTop={1322}>
        <div style={{ position: "absolute", left: FULL.x, top: FULL.y, width: FULL.w, height: 1322 - FULL.y, background: "#0D2229" }} />
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
          <polygon points={`50,300 540,226 1030,300`} fill={RUST} />
          <rect x={50} y={294} width={980} height={14} fill="#8E3514" />
          <rect x={H.x0} y={308} width={H.x1 - H.x0} height={1322 - 308} fill="#D9D0C3" />
          {[0, 1, 2].map((i) => <rect key={i} x={H.x0 + 14} y={(i ? FL[i - 1] + 14 : 322)} width={H.x1 - H.x0 - 28} height={FL[i] - (i ? FL[i - 1] + 14 : 322)} fill={room[i]} />)}
          {[0, 1].map((i) => <rect key={"h" + i} x={HATCH[i].x0} y={FL[i]} width={HATCH[i].x1 - HATCH[i].x0} height={14} fill={room[i + 1]} />)}
          {[0, 1].map((i) => <rect key={"hl" + i} x={HATCH[i].x0 - 8} y={FL[i]} width={8} height={14} fill="#7A4A2A" />)}
          {[0, 1, 2].map((i) => <rect key={"f" + i} x={H.x0 + 14} y={FL[i] - 4} width={H.x1 - H.x0 - 28} height={8} fill="#7A4A2A" opacity={0.7} />)}
          <defs><clipPath id="w94v4house"><rect x={H.x0} y={308} width={H.x1 - H.x0} height={1322 - 308} /></clipPath></defs>
          <g clipPath="url(#w94v4house)">
            {[0, 1, 2, 3].map((i) => { const ph = ((t - at) / 1.1 + i / 4) % 1, r = 30 + ph * 1150;
              return <circle key={i} cx={ROUTER.x} cy={ROUTER.y} r={r} fill="none" stroke={EMBER} strokeWidth={7} opacity={0.5 * (1 - ph)} />; })}
          </g>
        </svg>
        {/* study: desk + router */}
        <div style={{ position: "absolute", left: 110, top: FL[0] - 90, width: 220, height: 14, background: "#8A5A34" }} />
        <div style={{ position: "absolute", left: 124, top: FL[0] - 76, width: 12, height: 76, background: "#6B4127" }} />
        <div style={{ position: "absolute", left: 304, top: FL[0] - 76, width: 12, height: 76, background: "#6B4127" }} />
        <div style={{ position: "absolute", left: ROUTER.x - 55, top: FL[0] - 128, width: 110, height: 38, borderRadius: 6, background: "#E8E4DC" }} />
        {[0, 1, 2].map((i) => <div key={i} style={{ position: "absolute", left: ROUTER.x - 36 + i * 26, top: FL[0] - 114, width: 12, height: 9, background: (led + i) % 2 ? EMBER : "#6B7A7E" }} />)}
        <div style={{ position: "absolute", left: ROUTER.x - 44, top: FL[0] - 172, width: 7, height: 46, background: "#C9C2B8", transform: "rotate(-12deg)" }} />
        <div style={{ position: "absolute", left: ROUTER.x + 36, top: FL[0] - 172, width: 7, height: 46, background: "#C9C2B8", transform: "rotate(12deg)" }} />
        {/* kitchen counter */}
        <div style={{ position: "absolute", left: 110, top: FL[1] - 110, width: 180, height: 110, background: "#3A6E77" }} />
        <div style={{ position: "absolute", left: 110, top: FL[1] - 118, width: 180, height: 12, background: "#C9C2B8" }} />
        <div style={{ position: "absolute", left: 140, top: FL[1] - 190, width: 50, height: 72, borderRadius: 12, background: "#2B3A40" }} />
        {/* living room: TV on the wall, sofa */}
        <div style={{ position: "absolute", left: TVS.x - 10, top: TVS.y - 10, width: TVS.w + 20, height: TVS.h + 20, borderRadius: 4, background: "#16181D",
          boxShadow: lit ? `0 0 ${60 * lit}px ${16 * lit}px rgba(244,170,90,0.45)` : undefined }} />
        <div style={{ position: "absolute", left: TVS.x, top: TVS.y, width: TVS.w, height: TVS.h, background: lit ? "linear-gradient(180deg, #24407A, #101B33)" : "#0A0D12", opacity: 0.4 + 0.6 * lit }} />
        {lit > 0 && [0, 1, 2, 3, 4, 5].map((i) => <div key={"tt" + i} style={{ position: "absolute", left: TVS.x + 22 + (i % 3) * 100, top: TVS.y + 40 + Math.floor(i / 3) * 66, width: 86, height: 50, borderRadius: 6,
          background: ["#2F6FE4", "#E5484D", "#F2F2F2", "#7C3AED", "#F08A24", "#12A150"][i], opacity: lit }} />)}
        <div style={{ position: "absolute", left: 560, top: FL[2] - 70, width: 330, height: 70, borderRadius: 14, background: "#8E3514" }} />
      </Room>
      {/* ping straight down from the dish to the TV */}
      {pg >= 0 && pg < 1.4 && (() => {
        const e = easeOut(Math.min(1, pg)), x = tip[0] + (tvC[0] - tip[0]) * e, y = tip[1] + (tvC[1] - tip[1]) * e, out = Math.max(0, pg - 1) / 0.4;
        return <>
          {pg < 1 && [0, 1, 2].map((i) => <div key={i} style={{ position: "absolute", left: x - (40 - i * 12), top: y - (40 - i * 12), width: 2 * (40 - i * 12), height: 2 * (40 - i * 12), borderRadius: "50%", border: `6px solid ${EMBER}`, opacity: 0.9 - i * 0.25, boxSizing: "border-box" }} />)}
          {pg >= 1 && <div style={{ position: "absolute", left: tvC[0] - 90 - 120 * out, top: tvC[1] - 90 - 120 * out, width: 2 * (90 + 120 * out), height: 2 * (90 + 120 * out), borderRadius: "50%", border: `7px solid ${EMBER}`, opacity: 1 - out, boxSizing: "border-box" }} />}
        </>;
      })()}
      {lock > 0 && (() => {
        const pad = 26 + 40 * (1 - lock), L = 40, x0 = TVS.x - pad, y0 = TVS.y - pad, x1 = TVS.x + TVS.w + pad, y1 = TVS.y + TVS.h + pad;
        const c = (x: number, y: number, dx: number, dy: number, k: string) => <g key={k}><rect x={dx > 0 ? x : x - L} y={y - 5} width={L} height={10} fill={EMBER} /><rect x={x - 5} y={dy > 0 ? y : y - L} width={10} height={L} fill={EMBER} /></g>;
        return <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, opacity: Math.min(1, lock * 1.5) }}>{c(x0, y0, 1, 1, "a")}{c(x1, y0, -1, 1, "b")}{c(x0, y1, 1, -1, "c")}{c(x1, y1, -1, -1, "d")}</svg>;
      })()}
      <Tag text="TV" x={TVS.x - 26} y={TVS.y - 104} s={lock} size={58} />
      <WifiBadge x={TVS.x + TVS.w - 30} y={TVS.y - 60} s={wifi} d={116} />
      {pl.visible && <>
        <Dust track={track} t={t} toBox={tb} u={U} />
        <ClawdSprite x={pl.x} y={pl.y} gy={pl.gy} air={pl.air} u={U} pose={pl.pose} id="sonar4" />
        <Costume pl={pl} u={U} kind="sonar" id="sonar4" dishAng={aiming ? 60 : 0} />
      </>}
    </div>
  );
}) as React.FC<CustomProps>;
