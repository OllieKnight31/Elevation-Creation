// w94_v2_unplug (2026-12-11, reel 94 s3_found v2/v5, w94_ agent, OPTION 2 "25 app lights unplugged"): "It switched off 25 apps
// nobody ever asked for". The TV on the wall shows the stock home; 25 cables run from it down to a long power strip on the
// skirting, one per unwanted app, each plug glowing in its app's colour. On "switched" Clawd sprints along the strip yanking
// every plug out with a spark: the plug flies up and dangles, its app tile on the TV goes dark on the same frame and the counter
// ticks to 25. On "apps" the TV punches. On "nobody" he holds up the last plug and shrugs; "?" on "asked".
// Split or screen framing (props.full, else panel.mode === "screen").
// props: at, runAt, runEnd, appsAt, nobodyAt, askedAt, full?, out?, until?
import React from "react";
import { CustomProps } from "../../src/Section";
import { HEAVY, INK, EMBER, RUST, popT, punch } from "../../kit";
import { ClawdSprite, Dust, placeClawd, P, Seg } from "../_shared/clawd";
import { Room, TV, AppGrid, DEAD, TILE_COL, clamp } from "./w94_room";
import { geo, isFull } from "./w94_vx";

const N = 25;
const SPLIT = { U: 8, SCR: { x: 240, y: 258, w: 600, h: 338 }, strip: { x0: 232, x1: 1000, y0: 690, y1: 728 }, P0: 262, P1: 974, X0: 186, X1: 900, plug: { w: 18, h: 30 }, lift: 92,
  cnt: { row: false, x: 66, y: 300, w: 150, n: 104, l: 38 } };
const FULLG = { U: 12, SCR: { x: 95, y: 250, w: 890, h: 501 }, strip: { x0: 70, x1: 1010, y0: 1060, y1: 1112 }, P0: 110, P1: 970, X0: 200, X1: 740, plug: { w: 26, h: 44 }, lift: 150,
  cnt: { row: true, x: 540, y: 780, w: 0, n: 112, l: 52 } };

export default (({ t, props: p, panel }: any) => {
  const at: number = p.at, runAt: number = p.runAt, runEnd: number = p.runEnd, appsAt: number = p.appsAt, nobodyAt: number = p.nobodyAt, askedAt: number = p.askedAt;
  if (t < at || (p.until !== undefined && t >= p.until)) return null;
  const full = isFull(p, panel), g = geo(full), G = full ? FULLG : SPLIT, { U, SCR } = G, GY = g.GY;
  const PITCH = (G.P1 - G.P0) / (N - 1);
  const outT = (k: number) => runAt + 0.04 + k * ((runEnd - runAt - 0.04) / (N - 1));
  let count = 0; for (let k = 0; k < N; k++) if (t >= outT(k)) count++;
  const deadOf: Record<number, number> = {}; DEAD.forEach((ti, k) => { deadOf[ti] = k; });
  const track: Seg[] = [
    { t0: at, t1: runAt, kind: "hold", to: [G.X0, GY], mood: "excited", dir: 1 },
    { t0: runAt, t1: runEnd, kind: "run", from: [G.X0, GY], to: [G.X1, GY], dir: 1, mood: "strain" },
    { t0: runEnd, t1: nobodyAt, kind: "hold", to: [G.X1, GY], mood: "happy" },
    { t0: nobodyAt, t1: at + 9, kind: "hold", pose: "shrug", to: [G.X1, GY], dir: -1 },
    { t0: nobodyAt, t1: askedAt, kind: "fx", emote: "none" },
    { t0: askedAt, t1: at + 9, kind: "fx", emote: "question" },
  ];
  const tb = (q: P): [number, number] => [q[0], q[1]];
  const pl = placeClawd(track, t, tb);
  if (t >= runAt && t < runEnd) { const k = Math.floor((t - runAt) * 30) % 2; pl.pose.armR = k ? "up" : "high"; pl.pose.armL = k ? "high" : "up"; pl.pose.ly = -1; }
  if (t < runAt) { pl.pose.armR = "fwd"; pl.pose.lx = 1; }
  if (t >= runEnd && t < nobodyAt) { pl.pose.lx = -1; pl.pose.ly = -1; }
  const tvP = punch(t, appsAt, 1.05), cE = t >= runAt ? popT(t, runAt + 0.04, 300, 13) : 0;
  const tvB = SCR.y + SCR.h + Math.round(14 * SCR.w / 760);
  const cables: React.ReactNode[] = [], plugs: React.ReactNode[] = [];
  for (let k = 0; k < N; k++) {
    const px = G.P0 + k * PITCH, tx = SCR.x + 30 + (k + 0.5) * ((SCR.w - 60) / N), out = t >= outT(k), d = t - outT(k);
    const fly = out ? Math.min(1, d / 0.12) : 0, sw = out ? Math.sin(d * 9) * 10 * Math.exp(-d * 3) : 0;
    const py = G.strip.y0 - G.plug.h * 0.6 - G.lift * fly, pxx = px + sw * fly;
    const col = TILE_COL[DEAD[k]];
    cables.push(<path key={k} d={`M ${tx} ${tvB} C ${tx} ${tvB + 60}, ${pxx} ${py - 70 + 40 * fly}, ${pxx} ${py}`} fill="none" stroke="#1D2226" strokeWidth={full ? 6 : 4} />);
    plugs.push(<div key={k} style={{ position: "absolute", left: pxx - G.plug.w / 2, top: py, width: G.plug.w, height: G.plug.h, borderRadius: 4,
      background: out ? "#4A5258" : col, boxShadow: out ? undefined : `0 0 10px 2px ${col}`, transform: `rotate(${sw * 2}deg)` }}>
      <div style={{ position: "absolute", left: G.plug.w * 0.2, top: G.plug.h, width: G.plug.w * 0.15, height: G.plug.h * 0.3, background: "#9AA3A6" }} />
      <div style={{ position: "absolute", left: G.plug.w * 0.65, top: G.plug.h, width: G.plug.w * 0.15, height: G.plug.h * 0.3, background: "#9AA3A6" }} />
    </div>);
    if (out && d < 0.16) {
      const e = d / 0.16;
      plugs.push(<div key={"s" + k} style={{ position: "absolute", left: px - 26 - 20 * e, top: G.strip.y0 - 26 - 20 * e, width: 52 + 40 * e, height: 52 + 40 * e, borderRadius: "50%", border: `5px solid ${EMBER}`, opacity: 1 - e, boxSizing: "border-box" }} />);
    }
  }
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
      <Room box={g.box} floorTop={g.ft}>
        <TV s={SCR} stand={false} style={{ transform: `scale(${tvP})`, transformOrigin: `${SCR.x + SCR.w / 2}px ${SCR.y + SCR.h / 2}px` }}>
          <AppGrid w={SCR.w} h={SCR.h} dead={(i) => { const k = deadOf[i]; return k === undefined ? 0 : clamp((t - outT(k)) / 0.06); }} />
        </TV>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>{cables}</svg>
        <div style={{ position: "absolute", left: G.strip.x0, top: G.strip.y0, width: G.strip.x1 - G.strip.x0, height: G.strip.y1 - G.strip.y0, borderRadius: 10, background: "#E7E2D9",
          boxShadow: "0 8px 16px rgba(0,0,0,0.35), inset 0 -6px 0 #C9C2B8" }} />
        {[...Array(N)].map((_, k) => <div key={"o" + k} style={{ position: "absolute", left: G.P0 + k * PITCH - G.plug.w * 0.35, top: G.strip.y0 + 8, width: G.plug.w * 0.7, height: (G.strip.y1 - G.strip.y0) * 0.45, borderRadius: 3, background: "#2B3036" }} />)}
        {plugs}
        {t >= runAt && (G.cnt.row ? (
          <div style={{ position: "absolute", left: 0, width: 1080, top: G.cnt.y, display: "flex", justifyContent: "center" }}>
            <div style={{ transform: `scale(${0.6 + 0.4 * cE}) scale(${punch(t, runEnd, 1.12)})`, background: RUST, borderRadius: 24, padding: "6px 34px 12px", display: "flex", alignItems: "center", gap: 24, boxShadow: "0 10px 24px rgba(0,0,0,0.4)" }}>
              <div style={{ ...HEAVY, fontSize: G.cnt.n, color: INK, lineHeight: 1, minWidth: G.cnt.n * 1.25, textAlign: "center" }}>{count}</div>
              <div style={{ ...HEAVY, fontSize: G.cnt.l, color: INK }}>APPS</div>
              <div style={{ ...HEAVY, fontSize: G.cnt.l, color: EMBER, background: "#16181D", borderRadius: 10, padding: "0 14px 4px" }}>OFF</div>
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
      </Room>
      {pl.visible && !(p.out !== undefined && t >= p.out) && <>
        <Dust track={track} t={t} toBox={tb} u={U} />
        <ClawdSprite x={pl.x} y={pl.y} gy={pl.gy} air={pl.air} u={U} pose={pl.pose} id="unplug" />
      </>}
    </div>
  );
}) as React.FC<CustomProps>;
