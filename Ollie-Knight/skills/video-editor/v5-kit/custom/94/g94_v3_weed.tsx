// Reel 94 v3 s7_prompt second half (2026-12-11, clawd1211, g94_; VARIANTS option 3 "weeding"), SCREEN mode:
// "It strips out the bloat and makes things so slow". The TV screen fills the frame and has become an overgrown garden bed:
// six bloat apps (invented names, no real brands) sprout as weeds on stalks in two rows of soil. Clawd, in gardening mode,
// yanks one weed out on each beat word (strips, out, bloat, makes, things, slow), hopping along the rows; each flies off with
// its roots and a spray of dirt. On "slow" the last one goes, the bed is clear, and he fist pumps.
// props: at, until, pops [t x 6]
import React from "react";
import { CustomProps } from "../../src/Section";
import { INK, HEAVY } from "../../kit";
import { Seg } from "../_shared/clawd";
import { Hero, clamp, rnd } from "./g94_room";

const BX = { x: 35, y: 220, w: 1010, h: 1120 }, U = 12;
const ROWS = [760, 1090];
const WEEDS: [number, number, string, string][] = [[400, ROWS[0], "#E2574C", "AdHub"], [640, ROWS[0], "#E8B04A", "Shop"], [880, ROWS[0], "#7A5CC7", "Promo"],
  [400, ROWS[1], "#3DB36B", "Trends"], [640, ROWS[1], "#3F7E8B", "Games"], [880, ROWS[1], "#D9531E", "News"]];
const spot = (k: number): [number, number] => [WEEDS[k][0] - 125, WEEDS[k][1] + 70];

const G94V3Weed: React.FC<CustomProps> = ({ t, props: p }) => {
  const at: number = p.at, pops: number[] = p.pops;
  if (t < at || (p.until !== undefined && t >= p.until)) return null;
  const end = (p.until ?? pops[5] + 1) + 0.5;
  const track: Seg[] = [{ t0: at - 0.2, t1: pops[0] - 0.1, kind: "hold", to: spot(0), mood: "angry" }];
  for (let k = 0; k < 6; k++) {
    const a = k === 0 ? pops[0] - 0.1 : pops[k - 1] + 0.08;
    if (k > 0) track.push({ t0: a, t1: pops[k] - 0.06, kind: "jump", from: spot(k - 1), to: spot(k), h: k === 3 ? 60 : 40 });
    track.push({ t0: k === 0 ? a : pops[k] - 0.06, t1: k < 5 ? pops[k] + 0.08 : end, kind: "hold", to: spot(k), pose: k < 5 ? "haul" : "fistpump", dir: 1, mood: k < 5 ? "angry" : "excited" });
  }
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
      {/* the TV frame, its screen a garden */}
      <div style={{ position: "absolute", left: BX.x, top: BX.y, width: BX.w, height: BX.h, borderRadius: 30, background: "#16181D", boxShadow: "0 16px 30px rgba(0,0,0,0.45)" }}>
        <div style={{ position: "absolute", left: 20, top: 20, right: 20, bottom: 20, borderRadius: 14, overflow: "hidden", background: "linear-gradient(180deg, #7FC6D6 0%, #BEE3EA 35%, #6FB36A 36%, #4E9A4E 100%)" }}>
          {ROWS.map((y) => <div key={y} style={{ position: "absolute", left: 30, top: y - BX.y - 20 - 20, width: BX.w - 100, height: 70, borderRadius: 35, background: "#6A3E24", boxShadow: "inset 0 10px 0 #5A341E" }} />)}
        </div>
      </div>
      {WEEDS.map(([x, y, c, name], k) => {
        const d = t >= pops[k] ? (t - pops[k]) / 0.45 : -1;
        if (d >= 1) return null;
        const sway = d < 0 ? Math.sin(t * 5 + k) * 4 : 0;
        const tug = d < 0 && t >= pops[k] - 0.1 ? (t - (pops[k] - 0.1)) / 0.1 * 18 : 0;
        const fx = d < 0 ? 0 : (k % 3 === 2 ? -1 : 1) * 260 * d, fy = d < 0 ? -tug : -380 * d + 300 * d * d;
        return (
          <div key={k} style={{ position: "absolute", left: x - 110 + fx, top: y - 250 + fy, width: 220, height: 280, opacity: d < 0 ? 1 : 1 - d * d, transform: `rotate(${d < 0 ? sway : d * 220 * (k % 2 ? 1 : -1)}deg)`, transformOrigin: "50% 90%" }}>
            <div style={{ position: "absolute", left: 104, top: 96, width: 12, height: 150, background: "#3F7A2E" }} />
            <div style={{ position: "absolute", left: 40, top: 150, width: 64, height: 30, borderRadius: "30px 0 30px 0", background: "#4E9A4E" }} />
            <div style={{ position: "absolute", left: 116, top: 180, width: 64, height: 30, borderRadius: "0 30px 0 30px", background: "#4E9A4E" }} />
            {d >= 0 && [0, 1, 2].map((r) => <div key={r} style={{ position: "absolute", left: 96 + (r - 1) * 18, top: 240, width: 6, height: 40 + r * 8, background: "#C9A27A", transform: `rotate(${(r - 1) * 25}deg)` }} />)}
            <div style={{ position: "absolute", left: 0, top: 0, width: 220, height: 104, borderRadius: 24, background: c, boxShadow: "inset 0 -10px 0 rgba(0,0,0,0.2), 0 8px 12px rgba(0,0,0,0.3)", display: "flex", alignItems: "center", justifyContent: "center", ...HEAVY, fontSize: 42, color: INK }}>{name}</div>
          </div>
        );
      })}
      {/* dirt spray */}
      {pops.map((pp, k) => { const c = (t - pp) / 0.4; if (c < 0 || c >= 1) return null; const [x, y] = WEEDS[k];
        return [...Array(8)].map((_, i) => { const a = -Math.PI * (0.15 + 0.7 * rnd(i, k + 3)), d = 140 * c * (0.5 + rnd(i, k + 9));
          return <div key={k + "-" + i} style={{ position: "absolute", left: x + Math.cos(a) * d - 8, top: y - 10 + Math.sin(a) * d + 200 * c * c, width: 16, height: 16, background: "#5A341E", opacity: 1 - c }} />; }); })}
      <Hero t={t} track={track} u={U} id="g94v3wd" />
      {void clamp}
    </div>
  );
};
export default G94V3Weed;
