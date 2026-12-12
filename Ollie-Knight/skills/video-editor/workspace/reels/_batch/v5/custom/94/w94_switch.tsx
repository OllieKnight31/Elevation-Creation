// w94_switch (2026-12-11, reel 94 s3_found, w94_ agent, Ollie's pick SWITCHBOARD): "It switched off 25 apps nobody ever asked for".
// The living room: the TV (stock home, 30 generic app tiles) on the wall, a long switchboard of 25 switches under it, each
// labelled by a lamp in its app's colour. On "switched" Clawd sprints along under the board slapping every switch down with a
// raised claw; each lamp dies and that app's tile on the TV greys out on the same frame, while the counter ticks 1 to 25.
// On "apps" the TV punches (25 dead tiles, 5 left). On "nobody" he turns to the dead tiles and shrugs; "?" on "asked".
// props: at, runAt, runEnd, appsAt, nobodyAt, askedAt, until?, out? (from out Clawd is gone: the carry copy in s4 pushes the room
// out of the panel, and he never crosses a panel edge)
import React from "react";
import { CustomProps } from "../../src/Section";
import { HEAVY, INK, EMBER, RUST, popT, punch } from "../../kit";
import { ClawdSprite, Dust, placeClawd, P, Seg } from "../_shared/clawd";
import { Room, TV, AppGrid, DEAD, TILE_COL, FULL, clamp } from "./w94_room";

const N = 25;
// split: TV on the wall, board under it, counter on the left wall. full (props.full, the x 35..1045 / y 220..1470 box): the TV big
// on top, the counter under it, the board big below that, Clawd u 12 on the floor (feet y 1340, above the caption band); his run
// stays left of the x 945 rail. full = props.full, else panel.mode === "screen" (CLAWD.md screen mode).
const SPLIT = { U: 8, GY: 812, SCR: { x: 240, y: 258, w: 600, h: 338 }, BOARD: { x0: 236, x1: 1000, y0: 612, y1: 700 }, SW0: 262, SW1: 974, X0: 186, X1: 900,
  sw: { w: 22, h: 50, lamp: 16, top: 8 }, cnt: { x: 66, y: 300, w: 150, n: 104, l: 38, row: false } };
const FULLG = { U: 12, GY: 1340, SCR: { x: 95, y: 250, w: 890, h: 501 }, BOARD: { x0: 70, x1: 1010, y0: 922, y1: 1088 }, SW0: 110, SW1: 970, X0: 200, X1: 740,
  sw: { w: 28, h: 92, lamp: 24, top: 14 }, cnt: { x: 540, y: 780, w: 0, n: 112, l: 52, row: true } };

export default (({ t, props: p, panel }: any) => {
  const at: number = p.at, runAt: number = p.runAt, runEnd: number = p.runEnd, appsAt: number = p.appsAt, nobodyAt: number = p.nobodyAt, askedAt: number = p.askedAt;
  if (t < at || (p.until !== undefined && t >= p.until)) return null;
  const full = p.full ?? panel?.mode === "screen", G = full ? FULLG : SPLIT, { U, GY, SCR, BOARD, SW0, SW1, X0, X1 } = G, PITCH = (SW1 - SW0) / (N - 1), SWG = G.sw;
  const flipT = (k: number) => runAt + 0.04 + k * ((runEnd - runAt - 0.04) / (N - 1));
  const off = (k: number) => t >= flipT(k);
  let count = 0; for (let k = 0; k < N; k++) if (off(k)) count++;
  const deadOf: Record<number, number> = {}; DEAD.forEach((ti, k) => { deadOf[ti] = k; });
  const track: Seg[] = [
    { t0: at, t1: runAt, kind: "hold", to: [X0, GY], mood: "excited", dir: 1 },
    { t0: runAt, t1: runEnd, kind: "run", from: [X0, GY], to: [X1, GY], dir: 1, mood: "excited" },
    { t0: runEnd, t1: nobodyAt, kind: "hold", to: [X1, GY], mood: "happy" },
    { t0: nobodyAt, t1: at + 9, kind: "hold", pose: "shrug", to: [X1, GY], dir: -1 },
    { t0: nobodyAt, t1: askedAt, kind: "fx", emote: "none" },
    { t0: askedAt, t1: at + 9, kind: "fx", emote: "question" },
  ];
  const tb = (q: P): [number, number] => [q[0], q[1]];
  const pl = placeClawd(track, t, tb);
  if (t >= runAt && t < runEnd) {            // slapping: right claw high on every switch, left arm pumping
    const k = Math.floor((t - runAt) * 30) % 2;
    pl.pose.armR = "high"; pl.pose.armRy = k ? -1 : 0; pl.pose.armL = "up"; pl.pose.ly = -1;
  }
  if (t < runAt) { pl.pose.armR = "up"; pl.pose.lx = 1; pl.pose.ly = -1; }
  if (t >= runEnd && t < nobodyAt) { pl.pose.lx = -1; pl.pose.ly = -1; }
  const tvP = punch(t, appsAt, 1.05);
  const cE = t >= runAt ? popT(t, runAt + 0.04, 300, 13) : 0;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
      <Room box={full ? FULL : undefined} floorTop={full ? 1322 : undefined}>
        <TV s={SCR} stand={false} style={{ transform: `scale(${tvP})`, transformOrigin: `${SCR.x + SCR.w / 2}px ${SCR.y + SCR.h / 2}px` }}>
          <AppGrid w={SCR.w} h={SCR.h} dead={(i) => { const k = deadOf[i]; return k === undefined ? 0 : clamp((t - flipT(k)) / 0.08); }}
            pop={(i) => { const k = deadOf[i]; if (k === undefined) return 1; const d = t - flipT(k); return d >= 0 && d < 0.12 ? 1 - 0.12 * Math.sin(Math.PI * d / 0.12) : 1; }} />
        </TV>
        {/* the switchboard */}
        <div style={{ position: "absolute", left: BOARD.x0, top: BOARD.y0, width: BOARD.x1 - BOARD.x0, height: BOARD.y1 - BOARD.y0, borderRadius: 12, background: "#16181D",
          boxShadow: "0 8px 18px rgba(0,0,0,0.35), inset 0 0 0 3px #2A2E33" }} />
        {[...Array(N)].map((_, k) => {
          const x = SW0 + k * PITCH, o = off(k), d = t - flipT(k), col = TILE_COL[DEAD[k]];
          const kick = o && d < 0.1 ? Math.sin(Math.PI * d / 0.1) : 0;
          return (
            <div key={k} style={{ position: "absolute", left: x - SWG.w / 2, top: BOARD.y0 + SWG.top, width: SWG.w, height: SWG.h + SWG.lamp + 14 }}>
              <div style={{ position: "absolute", left: (SWG.w - SWG.lamp) / 2, top: 0, width: SWG.lamp, height: SWG.lamp, borderRadius: SWG.lamp / 2, background: o ? "#3A4246" : col,
                boxShadow: o ? undefined : `0 0 ${SWG.lamp * 0.6}px 2px ${col}` }} />
              <div style={{ position: "absolute", left: 0, top: SWG.lamp + 8, width: SWG.w, height: SWG.h, borderRadius: 5, background: "#2B3036", boxShadow: "inset 0 0 0 2px #3A4048" }} />
              <div style={{ position: "absolute", left: SWG.w * 0.18, top: SWG.lamp + 8 + (o ? SWG.h * 0.52 + 2 * kick : SWG.h * 0.08), width: SWG.w * 0.64, height: SWG.h * 0.4, borderRadius: 3, background: o ? "#7D898D" : INK }} />
            </div>
          );
        })}
        {/* the counter on the wall */}
        {t >= runAt && (G.cnt.row ? (
          <div style={{ position: "absolute", left: 0, width: 1080, top: G.cnt.y, display: "flex", justifyContent: "center" }}>
            <div style={{ transform: `scale(${0.6 + 0.4 * cE}) scale(${punch(t, runEnd, 1.12)})`, transformOrigin: "50% 50%", background: RUST, borderRadius: 24, padding: "6px 34px 12px",
              display: "flex", alignItems: "center", gap: 24, boxShadow: "0 10px 24px rgba(0,0,0,0.4)" }}>
              <div style={{ ...HEAVY, fontSize: G.cnt.n, color: INK, lineHeight: 1, minWidth: G.cnt.n * 1.25, textAlign: "center" }}>{count}</div>
              <div style={{ ...HEAVY, fontSize: G.cnt.l, color: INK, lineHeight: 1.1 }}>APPS</div>
              <div style={{ ...HEAVY, fontSize: G.cnt.l, color: EMBER, lineHeight: 1.1, background: "#16181D", borderRadius: 10, padding: "0 14px 4px" }}>OFF</div>
            </div>
          </div>
        ) : (
          <div style={{ position: "absolute", left: G.cnt.x, top: G.cnt.y, width: G.cnt.w, transform: `scale(${0.6 + 0.4 * cE}) scale(${punch(t, runEnd, 1.12)})`, transformOrigin: "50% 0",
            background: RUST, borderRadius: 18, padding: "10px 0 14px", display: "flex", flexDirection: "column", alignItems: "center", boxShadow: "0 10px 24px rgba(0,0,0,0.4)" }}>
            <div style={{ ...HEAVY, fontSize: G.cnt.n, color: INK, lineHeight: 1 }}>{count}</div>
            <div style={{ ...HEAVY, fontSize: G.cnt.l, color: INK, lineHeight: 1.1 }}>APPS</div>
            <div style={{ ...HEAVY, fontSize: G.cnt.l, color: EMBER, lineHeight: 1.1, background: "#16181D", borderRadius: 8, padding: "0 10px", marginTop: 4 }}>OFF</div>
          </div>
        ))}
        {/* a floor lamp on the right, part of the room (split framing only) */}
        {!full && <>
        <div style={{ position: "absolute", left: 952, top: 420, width: 8, height: 330, background: "#2B3036" }} />
        <div style={{ position: "absolute", left: 916, top: 370, width: 80, height: 56, background: "#E9D9B8", clipPath: "polygon(20% 0, 80% 0, 100% 100%, 0 100%)", boxShadow: "0 0 40px rgba(244,200,140,0.5)" }} />
        <div style={{ position: "absolute", left: 930, top: 744, width: 52, height: 8, background: "#2B3036" }} />
        </>}
      </Room>
      {pl.visible && !(p.out !== undefined && t >= p.out) && <>
        <Dust track={track} t={t} toBox={tb} u={U} />
        <ClawdSprite x={pl.x} y={pl.y} gy={pl.gy} air={pl.air} u={U} pose={pl.pose} id="switch" />
      </>}
    </div>
  );
}) as React.FC<CustomProps>;
