// w94_v3_unveil (2026-12-11, reel 94 s4_sponsored v3/v5, w94_ agent, OPTION 3 "unveiling sheet"): "Wrote him a whole new home
// screen". The TV is draped in a dust sheet. Clawd grips its corner:
//   "Wrote" he grabs the corner (the sheet twitches)      "whole new" he leans back, straining, the sheet stretching (drumroll)
//   "home"  he WHIPS it off: the sheet flies away and the new launcher (rebuilt from the real AFTER photo) is revealed
//   "screen" a glint sweeps the screen, he hoorays (cause: the reveal)
// Split or screen framing (props.full, else panel.mode === "screen").
// props: at, grabAt, pullAt, whipAt, screenAt, full?, until?
import React from "react";
import { CustomProps } from "../../src/Section";
import { ClawdSprite, placeClawd, P, Seg } from "../_shared/clawd";
import { Room, TV, NewHome, clamp, easeOut } from "./w94_room";
import { geo, isFull, Poof } from "./w94_vx";

const CLOTH = "#EFE7D8", CLOTH_D = "#CFC3AE";

export default (({ t, props: p, panel }: any) => {
  const at: number = p.at, grabAt = p.grabAt, pullAt = p.pullAt, whipAt = p.whipAt, screenAt = p.screenAt;
  if (t < at || (p.until !== undefined && t >= p.until)) return null;
  const full = isFull(p, panel), g = geo(full), S = g.S, GY = g.GY, U = full ? 13 : 9;
  const CX = full ? 670 : 880;
  const track: Seg[] = [
    { t0: at, t1: pullAt, kind: "hold", to: [CX, GY], mood: "excited", dir: -1 },
    { t0: pullAt, t1: whipAt, kind: "hold", pose: "haul", to: [CX, GY], dir: -1 },
    { t0: whipAt, t1: screenAt, kind: "hold", to: [CX, GY], mood: "wide", emote: "exclaim" },
    { t0: screenAt, t1: at + 9, kind: "hold", pose: "hooray", to: [CX, GY] },
  ];
  const tb = (q: P): [number, number] => [q[0], q[1]];
  const pl = placeClawd(track, t, tb);
  if (t < pullAt) { pl.pose.armL = "fwd"; pl.pose.lx = -1; }
  if (t >= whipAt && t < screenAt) { pl.pose.armR = "high"; pl.pose.armL = "up"; }
  const b = Math.round(14 * S.w / 760);
  const pull = t >= pullAt && t < whipAt ? (t - pullAt) / (whipAt - pullAt) : 0;
  const twitch = t >= grabAt && t < grabAt + 0.15 ? Math.sin(Math.PI * (t - grabAt) / 0.15) : 0;
  const w = clamp((t - whipAt) / 0.2), we = easeOut(w);
  const shake = pull > 0 ? Math.sin(t * 70) * 3 * pull : 0;
  const sheet = { x: S.x - b - 6, y: S.y - b - 2, w: S.w + 2 * b + 12, h: S.h + 2 * b + 40 };
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
      <Room box={g.box} floorTop={g.ft}>
        <TV s={S}><NewHome w={S.w} h={S.h} glint={t >= screenAt ? (t - screenAt) / 0.45 : -1} /></TV>
      </Room>
      {w < 1 && (
        <div data-clawd={w <= 0 ? "prop" : undefined} data-clawd-id="sheet" style={{ position: "absolute", left: sheet.x, top: sheet.y, width: sheet.w, height: sheet.h, borderRadius: "18px 18px 40px 30px",
          background: `repeating-linear-gradient(100deg, ${CLOTH} 0px, ${CLOTH} 70px, ${CLOTH_D} 90px, ${CLOTH} 120px)`, boxShadow: "0 18px 30px rgba(0,0,0,0.4)",
          transformOrigin: "100% 100%", transform: `translate(${shake + 24 * pull + 520 * we}px, ${twitch * 6 + 8 * pull - 380 * we}px) rotate(${30 * we}deg) scale(${1 - 0.03 * pull - 0.55 * we})`,
          opacity: 1 - w * 0.6 }} />
      )}
      <Poof x={Math.min(900, sheet.x + sheet.w - 80)} y={sheet.y + 120} k={(t - whipAt - 0.18) / 0.25} />
      {pl.visible && <ClawdSprite x={pl.x} y={pl.y} gy={pl.gy} air={pl.air} u={U} pose={pl.pose} id="unveil" />}
    </div>
  );
}) as React.FC<CustomProps>;
