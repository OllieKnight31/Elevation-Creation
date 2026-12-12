// Reel 94 s7_prompt, second half (2026-12-11, clawd1211, g94_): "It strips out the bloat and makes things so slow".
// The living room TV with a cluttered home screen: an ad banner and six bloat tiles, each tied to a BIG inflated balloon
// (invented junk app names, no real brands) floating in front of the screen, and a loading ring spinning (the slowness).
// Clawd holds a big pin and bounces from balloon to balloon popping one on each beat word (strips, out, bloat, makes,
// things, slow); each pop bursts into shreds and its tile vanishes off the screen. On "slow" he pops the last one from the
// floor, the loading ring stops and he fist pumps.
// props: at, until, pops [t x 6] (pop frames, 0 to 3 f before their words)
import React from "react";
import { CustomProps } from "../../src/Section";
import { RUST, EMBER, INK, HEAVY } from "../../kit";
import { ClawdSprite, Dust, placeClawd, Seg, P } from "../_shared/clawd";
import { Room, TV, SCR, FEET as FEET0, APPS, BLOAT, Glyph, clamp, ease, rnd, geo, Geo } from "./g94_room";

const RX0 = 88, RY0 = 100;
// balloons (frame px centres) and the colour of each; Clawd's spot so the pin tip touches the balloon's underside
export const BALLOONS: [number, number, string][] = [[300, 372, "#E2574C"], [420, 548, "#E8B04A"], [540, 372, "#7A5CC7"], [660, 548, "#3DB36B"], [780, 372, "#3F7E8B"], [880, 548, "#D9531E"]];
const SHORT = ["AdHub", "Shop", "Promo", "Trends", "Games", "News"];
// screen mode: balloons keep their spacing (x pulled toward the middle so Clawd stays in the box), y mapped onto the big TV
const bal = (g: Geo, k: number): [number, number, string] => { const [bx, by, c] = BALLOONS[k]; return g.full ? [662 + (bx - 590) * 0.95 - (k === 5 ? 34 : 0), g.SCR.y + (by - SCR.y) * g.sk + 190, c] : [bx, by, c]; };
export const spotG = (k: number, g: Geo = geo({})): [number, number] => { const [bx, by] = bal(g, k); return [bx - 104 * g.k, Math.min(g.FEET, by + 266 * g.k)]; };
// screen tiles: 2 rows x 6; bloat tiles first row (popped ones vanish), real apps second row
const TW = 104, TH = 78, TG = 18, TX0 = SCR.x + (SCR.w - (6 * TW + 5 * TG)) / 2;
const tile = (i: number, row: number): [number, number] => [TX0 + i * (TW + TG), SCR.y + 150 + row * (TH + 22)];

export const popTrack = (p: any, g: Geo = geo(p)): Seg[] => {
  const pops: number[] = p.pops, end = (p.until ?? pops[5] + 1) + 0.5, FEET = g.FEET;
  const spot = (k: number) => spotG(k, g);
  const [x0] = spot(0);
  const tr: Seg[] = [{ t0: p.at - 0.2, t1: pops[0] - 3 / 30, kind: "hold", to: [x0, FEET], mood: "angry" },
    { t0: pops[0] - 3 / 30, t1: pops[0], kind: "jump", from: [x0, FEET], to: [spot(0)[0], spot(0)[1]], h: 30 }];
  for (let k = 0; k < 5; k++) tr.push({ t0: pops[k], t1: pops[k + 1], kind: "jump", from: [...spot(k)] as any, to: [...spot(k + 1)] as any, h: k === 4 ? 40 : 50 });
  tr.push({ t0: pops[5], t1: end, kind: "hold", pose: "fistpump", dir: 1, to: [...spot(5)] as any });
  tr.push({ t0: pops[0], t1: pops[5], kind: "fx", mood: "strain" });
  tr.push({ t0: pops[5], t1: end, kind: "fx", mood: "excited", emote: "sparkles" });
  return tr;
};

const G94Pop: React.FC<CustomProps> = ({ t, props: p }) => {
  const at: number = p.at, pops: number[] = p.pops;
  if (t < at || (p.until !== undefined && t >= p.until)) return null;
  const g = geo(p), U = g.U, k1 = g.k, RX = RX0 * (g.full ? 1.3 : 1), RY = RY0 * (g.full ? 1.3 : 1), sk = g.sk;
  const id = (q: P): [number, number] => [q[0], q[1]];
  const track = popTrack(p, g);
  const pl = placeClawd(track, t, id);
  const pose = { ...pl.pose, armR: "up", armRy: 0 };
  const popped = (k: number) => t >= pops[k];
  const allGone = t >= pops[5];
  const slowDim = allGone ? 0 : 0.35;
  const claw: [number, number] = [pl.x + 10.5 * U, pl.y - 17 * U + pose.dy * U];
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
      <Room g={g}>
        <TV g={g}>
          <div style={{ position: "absolute", left: g.SCR.x - SCR.x * sk, top: g.SCR.y - SCR.y * sk, width: 1080, height: 1920, transform: `scale(${sk})`, transformOrigin: "0 0" }}>
          <div style={{ position: "absolute", left: SCR.x, top: SCR.y, width: SCR.w, height: SCR.h, background: "linear-gradient(160deg, #1A2A30, #0A1418)" }}>
            {/* the ad banner: goes with the third pop ("bloat") */}
            {!popped(2) && <div style={{ position: "absolute", left: 24, top: 22, width: SCR.w - 48, height: 104, borderRadius: 14, background: "repeating-linear-gradient(135deg, #B5451B 0 26px, #C9562A 26px 52px)" }} />}
          </div>
          {/* bloat tiles (row 0) shrink away on their pops; clean apps (row 1) stay */}
          {SHORT.map((_, k) => { const [x, y] = tile(k, 0), g = popped(k) ? 1 - ease((t - pops[k]) / 0.12) : 1; if (g <= 0.01) return null;
            return <div key={k} style={{ position: "absolute", left: x, top: y, width: TW, height: TH, borderRadius: 14, background: BALLOONS[k][2], opacity: 0.9, transform: `scale(${g})` }} />; })}
          {APPS.map((a, k) => { const [x, y] = tile(k, 1);
            return <div key={"a" + k} style={{ position: "absolute", left: x, top: y, width: TW, height: TH, borderRadius: 14, background: a.c, display: "flex", alignItems: "center", justifyContent: "center" }}><Glyph g={a.g} s={44} /></div>; })}
          {/* slowness: dim screen and a loading ring until the last pop */}
          <div style={{ position: "absolute", left: SCR.x, top: SCR.y, width: SCR.w, height: SCR.h, background: "#000", opacity: slowDim, transition: "none" }} />
          {!allGone && (
            <svg width={90} height={90} viewBox="0 0 90 90" style={{ position: "absolute", left: SCR.x + SCR.w - 130, top: SCR.y + SCR.h - 120, transform: `rotate(${(t * 220) % 360}deg)` }}>
              <circle cx={45} cy={45} r={34} fill="none" stroke="#3A4A50" strokeWidth={10} />
              <path d="M45 11 A34 34 0 0 1 79 45" fill="none" stroke={INK} strokeWidth={10} strokeLinecap="round" />
            </svg>
          )}
          </div>
        </TV>
        {/* strings and balloons */}
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
          {BALLOONS.map((_b, k) => { if (popped(k)) return null; const [bx, by] = bal(g, k), [tx0, ty0] = tile(k, 0), tx = g.SCR.x + (tx0 - SCR.x) * sk, ty = g.SCR.y + (ty0 - SCR.y) * sk, sw = Math.sin(t * 3 + k) * 6;
            return <path key={k} d={`M ${bx + sw} ${by + RY + 10} Q ${bx + 20} ${(by + ty) / 2 + 60} ${tx + TW * sk / 2} ${ty + 10}`} fill="none" stroke="#E9E4DC" strokeWidth={3} opacity={0.9} />; })}
        </svg>
        {BALLOONS.map((_b, k) => { const [bx, by, c] = bal(g, k);
          const sw = Math.sin(t * 3 + k) * 6, bob = Math.sin(t * 2.4 + k * 1.7) * 5;
          if (popped(k)) {
            const q = (t - pops[k]) / 0.3; if (q >= 1) return null;
            return <React.Fragment key={k}>
              <div style={{ position: "absolute", left: bx - RX * (1 + q), top: by - RY * (1 + q), width: 2 * RX * (1 + q), height: 2 * RY * (1 + q), borderRadius: "50%", border: `8px solid ${EMBER}`, opacity: 1 - q, boxSizing: "border-box" }} />
              {[...Array(10)].map((_, i) => { const a = i * Math.PI / 5 + rnd(k, i), r = 40 + 150 * ease(q);
                return <div key={i} style={{ position: "absolute", left: bx + Math.cos(a) * r - 9, top: by + Math.sin(a) * r + 160 * q * q - 7, width: 22, height: 14, background: c, opacity: 1 - q, transform: `rotate(${a * 60 + q * 400}deg)` }} />; })}
            </React.Fragment>;
          }
          const wob = 1 + 0.015 * Math.sin(t * 9 + k);
          return (
            <div key={k} style={{ position: "absolute", left: bx - RX + sw, top: by - RY + bob, width: 2 * RX, height: 2 * RY, transform: `scale(${wob}, ${1 / wob})` }}>
              <div style={{ position: "absolute", inset: 0, borderRadius: "50% 50% 48% 48% / 55% 55% 45% 45%", background: `radial-gradient(circle at 34% 28%, rgba(255,255,255,0.55) 0 12%, ${c} 13% 70%, rgba(0,0,0,0.25) 100%), ${c}`, boxShadow: "0 8px 16px rgba(0,0,0,0.3)" }} />
              <div style={{ position: "absolute", left: RX - 10, top: 2 * RY - 6, width: 20, height: 16, background: c, clipPath: "polygon(50% 0, 100% 100%, 0 100%)" }} />
              <div style={{ position: "absolute", left: 0, right: 0, top: RY - 22, textAlign: "center", ...HEAVY, fontSize: 36 * (g.full ? 1.3 : 1), color: INK, textShadow: "0 3px 0 rgba(0,0,0,0.3)" }}>{SHORT[k]}</div>
            </div>
          );
        })}
      </Room>
      <Dust track={track} t={t} toBox={id} u={U} />
      {pl.visible && <ClawdSprite x={pl.x} y={pl.y} gy={pl.gy} air={pl.air} u={U} pose={pose as any} id="g94pop" />}
      {/* the pin, held point up */}
      {pl.visible && (
        <svg data-clawd="prop" data-clawd-id="pin" width={32 * k1} height={84 * k1} viewBox="0 0 32 84" style={{ position: "absolute", left: claw[0] - 16 * k1, top: claw[1] - 60 * k1, overflow: "visible" }}>
          <path d="M13 64 L13 8 L16 0 L19 8 L19 64 Z" fill="#E9EEF0" stroke="#0B1A20" strokeWidth={2.5} />
          <circle cx={16} cy={66} r={15} fill={RUST} stroke="#0B1A20" strokeWidth={3} /><circle cx={11} cy={61} r={4} fill={EMBER} />
        </svg>
      )}
    </div>
  );
};
export default G94Pop;
