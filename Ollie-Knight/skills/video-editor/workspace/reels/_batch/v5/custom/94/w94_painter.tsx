// w94_painter (2026-12-11, reel 94 s4_sponsored, w94_ agent, Ollie's pick PAINTER): "Wrote him a whole new home screen".
// The big TV shows the old home (25 dead grey tiles left from the switchboard). Painter Clawd (white cap, overalls) pushes a
// giant upright paint roller as tall as the screen:
//   "Wrote"  he slaps the wet roller onto the left of the screen (splat), the first strip of the new home shows through
//   "whole"  braced, he rolls it right across the screen; behind the roller is the NEW home (rebuilt clean from the real AFTER
//            photo: GOOD AFTERNOON, 1:13 PM, the Netflix row) and the wet edge glistens
//   "home"   the roller reaches the right edge, the whole new home is on; the roller poofs
//   "screen" a glint sweeps the screen and he hoorays (cause: the finished screen)
// props: at, braceAt, rollAt, homeAt, screenAt, until?
import React from "react";
import { CustomProps } from "../../src/Section";
import { INK, EMBER } from "../../kit";
import { ClawdSprite, Dust, placeClawd, P, Seg } from "../_shared/clawd";
import { Room, TV, TV_FULL, FULL, AppGrid, NewHome, DEAD, Costume, clamp, ease, easeOut } from "./w94_room";

// split: the brief's TV, Clawd u 9. screen (props.full, else panel.mode === "screen"): the TV big on top and the roller on a tall
// pole down to Clawd (u 13) on the floor, his run kept left of the x 945 rail.
const SPLITP = { U: 9, GY: 812, S: TV_FULL, RX0: 330, RX1: 900, OFF: 155 };   // roller centre x (start, end); his feet OFF px left of it
const FULLP = { U: 13, GY: 1340, S: { x: 95, y: 250, w: 890, h: 501 }, RX0: 486, RX1: 958, OFF: 275 };   // fixpass1211: RX0 was 450 (his body sat 18 px left of the screen box)
const RED = "#B3101B", RED_L = "#E0303A", RED_D = "#7A0A12";

const Roller: React.FC<{ x: number; t: number; lift: number; hy: number; cx: number; S: { x: number; y: number; w: number; h: number } }> = ({ x, t, lift, hy, cx, S }) => {
  const y0 = S.y + 4 - lift, y1 = S.y + S.h - 4 - lift, bar = x - 46, yb = Math.max(y1 + 10, hy + 7);
  return (
    <div data-clawd="prop" data-clawd-id="roller" style={{ position: "absolute", left: 0, top: 0 }}>
      {/* frame: a bar beside the cylinder, two arms to its ends, a handle out to his claws */}
      <div data-clawd="prop" style={{ position: "absolute", left: bar - 5, top: y0 - 10, width: 10, height: yb - y0 + 10, background: "#9AA3A6" }} />
      <div data-clawd="prop" style={{ position: "absolute", left: bar - 5, top: y0 - 10, width: x - bar + 5, height: 10, background: "#9AA3A6" }} />
      <div data-clawd="prop" style={{ position: "absolute", left: bar - 5, top: y1, width: x - bar + 5, height: 10, background: "#9AA3A6" }} />
      <div data-clawd="prop" style={{ position: "absolute", left: cx, top: hy - 7, width: bar - cx, height: 14, borderRadius: 7, background: "#7A5A3A" }} />
      {/* the wet cylinder, rolling: stripes move with x */}
      <div data-clawd="prop" style={{ position: "absolute", left: x - 26, top: y0, width: 52, height: y1 - y0, borderRadius: 14, overflow: "hidden",
        background: `linear-gradient(90deg, ${RED_D} 0%, ${RED} 30%, ${RED_L} 55%, ${RED} 80%, ${RED_D} 100%)`, boxShadow: "0 10px 20px rgba(0,0,0,0.4)" }}>
        {[...Array(12)].map((_, i) => <div key={i} style={{ position: "absolute", left: 0, top: ((i * 44 + x * 1.2) % 520) - 40, width: 52, height: 8, background: RED_D, opacity: 0.45 }} />)}
      </div>
      {/* a drip or two off the bottom */}
      {[0, 1].map((i) => { const ph = ((t * 1.6 + i * 0.5) % 1); return <div key={"d" + i} style={{ position: "absolute", left: x - 10 + i * 16, top: y1 + 4 + ph * 18, width: 8, height: 12, borderRadius: 4, background: RED, opacity: 1 - ph }} />; })}
    </div>
  );
};

export default (({ t, props: p, panel }: any) => {
  const at: number = p.at, braceAt = p.braceAt, rollAt = p.rollAt, homeAt = p.homeAt, screenAt = p.screenAt;
  if (t < at || (p.until !== undefined && t >= p.until)) return null;
  const full = p.full ?? panel?.mode === "screen", PG = full ? FULLP : SPLITP, { U, GY, S, RX0, RX1, OFF } = PG;
  // roller x: slap in at "Wrote", hold while he braces, roll across from "whole" to "home"
  const rx = t < rollAt ? RX0 : RX0 + (RX1 - RX0) * ease((t - rollAt) / (homeAt - rollAt));
  const slap = clamp((t - at) / 0.1), lift = (1 - slap) * 40;
  const poofAt = homeAt + 0.06, rollerOn = t < poofAt;
  const reveal = Math.min(S.w, rx + 26 - S.x);           // new home visible left of the roller's far edge
  const done = t >= homeAt;
  const cx = rx - OFF;
  const track: Seg[] = [
    { t0: at, t1: braceAt, kind: "hold", to: [RX0 - OFF, GY], mood: "excited" },
    { t0: braceAt, t1: rollAt, kind: "hold", to: [RX0 - OFF, GY], mood: "strain", emote: "sweat" },
    { t0: rollAt, t1: homeAt, kind: "run", from: [RX0 - OFF, GY], to: [RX1 - OFF, GY], dir: 1, mood: "strain" },
    { t0: homeAt, t1: screenAt, kind: "hold", to: [RX1 - OFF, GY], mood: "wide", emote: "exclaim" },
    { t0: screenAt, t1: at + 9, kind: "hold", pose: "hooray", to: [RX1 - OFF, GY] },
  ];
  const tb = (q: P): [number, number] => [q[0], q[1]];
  const pl = placeClawd(track, t, tb);
  if (t < homeAt) { pl.pose.armL = pl.pose.armR = "fwd"; pl.pose.lx = 1; if (t >= braceAt) { pl.pose.lean = -8; } }
  if (t >= rollAt && t < homeAt) { pl.x = cx; pl.pose.lean = -14 + Math.sin(t * 40) * 2; }
  const hy = GY + (-11 + 1.5) * U;                       // his claws' height
  const splat = clamp((t - at) / 0.25);
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
      <Room box={full ? FULL : undefined} floorTop={full ? 1322 : undefined}>
        <TV s={S}>
          <AppGrid w={S.w} h={S.h} dead={(i) => (DEAD.includes(i) ? 1 : 0)} />
          <div style={{ position: "absolute", left: 0, top: 0, width: reveal, height: S.h, overflow: "hidden" }}>
            <NewHome w={S.w} h={S.h} glint={t >= screenAt ? (t - screenAt) / 0.45 : -1} />
          </div>
          {/* wet edge just behind the roller */}
          {!done && <div style={{ position: "absolute", left: reveal - 30, top: 0, width: 30, height: S.h, background: "linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,210,210,0.35) 100%)" }} />}
          {/* the first splat at the slap */}
          {splat > 0 && splat < 1 && [0, 1, 2, 3, 4].map((i) => <div key={i} style={{ position: "absolute", left: RX0 - S.x + 30 + i * 8 * easeOut(splat) * 4, top: 60 + i * 74, width: 18, height: 18, borderRadius: 9,
            background: RED, opacity: 1 - splat }} />)}
        </TV>
      </Room>
      {rollerOn && <Roller x={rx} t={t} lift={lift} hy={hy} cx={cx + 9 * U} S={S} />}
      {!rollerOn && t < poofAt + 0.25 && [0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
        const a = i * Math.PI / 4, k = (t - poofAt) / 0.25, r = 20 + 80 * easeOut(k);
        return <div key={i} style={{ position: "absolute", left: RX1 + Math.cos(a) * r - 10, top: S.y + S.h / 2 + Math.sin(a) * r * 2 - 10, width: 20, height: 20, background: i % 2 ? INK : "#C9BBAF", opacity: 1 - k }} />;
      })}
      {pl.visible && <>
        <Dust track={track} t={t} toBox={tb} u={U} />
        <ClawdSprite x={pl.x} y={pl.y} gy={pl.gy} air={pl.air} u={U} pose={pl.pose} id="painter" />
        <Costume pl={pl} u={U} kind="painter" id="painter" />
      </>}
    </div>
  );
}) as React.FC<CustomProps>;
