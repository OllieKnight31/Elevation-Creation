// w94_v3_evict (2026-12-11, reel 94 s3_found v3, w94_ agent, OPTION 3 "25 apps evicted with suitcases"): "It switched off 25 apps
// nobody ever asked for". Screen framing: the TV big on top, the stock home's 30 app tiles; a front door on the left of the room.
// Landlord Clawd (bowler hat) points at the door on "switched"; the door swings open and the 25 unwanted apps climb out of the
// TV one after another, each with a little suitcase, hop down to the floor and march out of the door. Their slots on the TV go
// dark and the counter ticks to 25. On "apps" the TV punches (5 left). On "nobody" he waves them off, smug; on "asked" the door
// slams on the last one.
// props: at, runAt (first app leaves), runEnd (last app leaves), appsAt, nobodyAt, askedAt, full?, out? (Clawd gone from then: carry copy), until?
import React from "react";
import { CustomProps } from "../../src/Section";
import { HEAVY, INK, EMBER, RUST, popT, punch } from "../../kit";
import { ClawdSprite, placeClawd, P, Seg } from "../_shared/clawd";
import { Room, TV, AppGrid, DEAD, TILE_COL, clamp } from "./w94_room";
import { geo, isFull, Wear } from "./w94_vx";

const N = 25, WALK = 0.62;

export default (({ t, props: p, panel }: any) => {
  const at: number = p.at, runAt: number = p.runAt, runEnd: number = p.runEnd, appsAt: number = p.appsAt, nobodyAt: number = p.nobodyAt, askedAt: number = p.askedAt;
  if (t < at || (p.until !== undefined && t >= p.until)) return null;
  const full = isFull(p, panel), g = geo(full), S = full ? g.S : { x: 240, y: 258, w: 600, h: 338 }, GY = g.GY, U = full ? 13 : 8, k0 = S.w / 760;
  const DOOR = full ? { x: 60, y: GY - 330, w: 170, h: 330 } : { x: 60, y: GY - 200, w: 110, h: 200 };
  const CX = full ? 470 : 420;
  const outT = (k: number) => runAt + k * ((runEnd - runAt) / (N - 1));
  let count = 0; for (let k = 0; k < N; k++) if (t >= outT(k)) count++;
  const deadOf: Record<number, number> = {}; DEAD.forEach((ti, k) => { deadOf[ti] = k; });
  const track: Seg[] = [
    { t0: at, t1: nobodyAt, kind: "hold", to: [CX, GY], mood: "smug", dir: -1 },
    { t0: nobodyAt, t1: at + 9, kind: "hold", pose: "fistpump", dir: -1, to: [CX, GY], mood: "smug" },
    { t0: askedAt, t1: at + 9, kind: "fx", emote: "sparkles" },
  ];
  const tb = (q: P): [number, number] => [q[0], q[1]];
  const pl = placeClawd(track, t, tb);
  if (t < nobodyAt) { pl.pose.armL = t >= runAt - 0.04 ? "fwd" : "side"; pl.pose.armR = "fwd"; pl.pose.armRy = 1.5; pl.pose.lx = -1; pl.pose.emote = undefined; }
  const doorOpen = t < runAt - 0.04 ? 0 : t < askedAt ? clamp((t - runAt + 0.04) / 0.1) : 1 - clamp((t - askedAt) / 0.06);
  const slam = t >= askedAt && t < askedAt + 0.15 ? Math.sin(Math.PI * (t - askedAt) / 0.15) : 0;
  // the grid geometry of AppGrid (to start each walker on its tile)
  const padX = 34 * k0, top = 70 * k0, gap = 14 * k0, tw = (S.w - 2 * padX - 5 * gap) / 6, th = (S.h - top - 26 * k0 - 4 * gap) / 5;
  const walkers: React.ReactNode[] = [];
  for (let k = 0; k < N; k++) {
    const u = (t - outT(k)) / WALK; if (u < 0 || u >= 1) continue;
    const i = DEAD[k], r = Math.floor(i / 6), c = i % 6;
    const sx = S.x + padX + c * (tw + gap) + tw / 2, sy = S.y + top + r * (th + gap) + th / 2;
    const fx = (full ? 640 : 620) + (k % 4) * 50, w = tw * 0.62, h = th * 0.62;
    let x: number, y: number;
    if (u < 0.32) { const v = u / 0.32; x = sx + (fx - sx) * v; y = sy + (GY - h / 2 - 16 - sy) * v - 90 * Math.sin(Math.PI * v); }
    else { const v = (u - 0.32) / 0.68; x = fx + (DOOR.x + DOOR.w * 0.5 - fx) * v; y = GY - h / 2 - 16 - Math.abs(Math.sin(v * 18)) * 8; }
    const step = Math.floor(u * 20) % 2, vis = x > DOOR.x + DOOR.w * 0.55 ? 1 : 0;
    if (!vis) continue;
    walkers.push(<div key={k} style={{ position: "absolute", left: x - w / 2, top: y - h / 2, width: w, height: h }}>
      <div style={{ position: "absolute", left: w * 0.22, top: h - 2, width: w * 0.12, height: 16 + (step ? 0 : -4), background: "#1D2226" }} />
      <div style={{ position: "absolute", left: w * 0.62, top: h - 2, width: w * 0.12, height: 16 + (step ? -4 : 0), background: "#1D2226" }} />
      <div style={{ position: "absolute", inset: 0, borderRadius: 8, background: TILE_COL[i], boxShadow: "0 6px 12px rgba(0,0,0,0.35)" }} />
      <div style={{ position: "absolute", left: -w * 0.3, top: h * 0.45, width: w * 0.34, height: h * 0.42, borderRadius: 4, background: "#8A5A34", boxShadow: "inset 0 3px 0 #5E3B20" }} />
    </div>);
  }
  const tvP = punch(t, appsAt, 1.04), cE = t >= runAt ? popT(t, runAt, 300, 13) : 0;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
      <Room box={g.box} floorTop={g.ft}>
        <TV s={S} stand={false} style={{ transform: `scale(${tvP})`, transformOrigin: `${S.x + S.w / 2}px ${S.y + S.h / 2}px` }}>
          <AppGrid w={S.w} h={S.h} dead={(i) => { const k = deadOf[i]; return k === undefined ? 0 : clamp((t - outT(k)) / 0.05); }} />
        </TV>
        {/* the door: dark doorway, the door leaf swings open (narrows) and slams */}
        <div style={{ position: "absolute", left: DOOR.x - 10, top: DOOR.y - 10, width: DOOR.w + 20, height: DOOR.h + 10, background: "#D9D0C3", borderRadius: "8px 8px 0 0" }} />
        <div style={{ position: "absolute", left: DOOR.x, top: DOOR.y, width: DOOR.w, height: DOOR.h, background: "#0A1418" }} />
        <div style={{ position: "absolute", left: DOOR.x, top: DOOR.y, width: DOOR.w * (1 - 0.82 * doorOpen), height: DOOR.h, background: "#8E3514", boxShadow: "inset 0 0 0 6px #6E2810",
          transform: `translateX(${slam * 4}px)` }}>
          <div style={{ position: "absolute", right: 14, top: DOOR.h * 0.5, width: 14, height: 14, borderRadius: 7, background: "#E9C46A" }} />
        </div>
        {walkers}
        {t >= runAt && (
          <div style={full ? { position: "absolute", left: 0, width: 1080, top: 790, display: "flex", justifyContent: "center" } : { position: "absolute", left: 52, width: 176, top: 280, display: "flex", justifyContent: "center" }}>
            <div style={{ transform: `scale(${0.6 + 0.4 * cE}) scale(${punch(t, runEnd, 1.12)})`, background: RUST, borderRadius: 24, padding: full ? "6px 30px 10px" : "8px 12px 12px", display: "flex", flexDirection: full ? "row" : "column", alignItems: "center", gap: full ? 20 : 6, boxShadow: "0 10px 24px rgba(0,0,0,0.4)" }}>
              <div style={{ ...HEAVY, fontSize: full ? 112 : 72, color: INK, lineHeight: 1, minWidth: (full ? 112 : 72) * 1.25, textAlign: "center" }}>{count}</div>
              <div style={{ ...HEAVY, fontSize: full ? 52 : 38, color: INK }}>APPS</div>
              <div style={{ ...HEAVY, fontSize: full ? 52 : 38, color: EMBER, background: "#16181D", borderRadius: 10, padding: "0 14px 4px" }}>OFF</div>
            </div>
          </div>
        )}
      </Room>
      {pl.visible && !(p.out !== undefined && t >= p.out) && <>
        <ClawdSprite x={pl.x} y={pl.y} gy={pl.gy} air={pl.air} u={U} pose={pl.pose} id="landlord" />
        <Wear pl={pl} u={U} kind="landlord" id="landlord" />
      </>}
    </div>
  );
}) as React.FC<CustomProps>;
