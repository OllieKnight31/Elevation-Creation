// u94_owntv (2026-12-11, clawd1211, reel 94 s11_cta, first clause): "If you want this running on your own TV". The living room
// TV is off; on "this" it powers on (a bright line opens into the picture) showing Clawd's clean four-tile design; on "running"
// Clawd literally RUNS across the floor in front of it; on "own" a YOUR TV tag swings onto the TV's corner; on "TV" he hoorays
// with hearts (cause: it is yours now).
// Variants (VARIANTS 2026-12-11): props.plug = he holds the TV's plug and plugs it in on "this" (spark), props.rev = he runs right
// to left; in screen mode (panel.box) the TV stands 1.17x on a sideboard and he is u 13.
// props: at, thisAt, runAt, runEnd, ownAt, tvAt, plug?, rev?, tag?
import React from "react";
import { interpolate } from "remotion";
import { CustomProps } from "../../src/Section";
import { popT, HEAVY, INK, RUST, EMBER, TEAL_D } from "../../kit";
import { ClawdSprite, Dust, placeClawd, P, Seg } from "../_shared/clawd";
import { TvScene, stageOf, AppTile, APPS, SCREEN, grid, ramp, easeOut, TK } from "./u94_room";

const L2 = grid(4, 2, 300, 176, 24, 760 - 624 - 34);
const KEEP = [0, 1, 3, 4];

const U94OwnTv: React.FC<CustomProps> = ({ t, props: p, panel }) => {
  const st = stageOf(panel, 8, 13);
  const U = st.u, FEET = st.feet;
  const XA = st.scr ? 250 : 170, XB = st.scr ? 700 : 880;
  const [X0, X1] = p.rev ? [XB, XA] : [XA, XB];
  const D = p.rev ? -1 : 1;
  const en = popT(t, p.at, 300, 16);
  const on = ramp(t, p.thisAt, 0.12);
  const lineH = on < 0.5 ? 6 : SCREEN.h * easeOut((on - 0.5) * 2);
  const lineW = on < 0.5 ? SCREEN.w * on * 2 : SCREEN.w;
  const tagE = popT(t, p.ownAt, 220, 7);
  const swing = t >= p.ownAt ? 18 * Math.exp(-(t - p.ownAt) * 5) * Math.cos((t - p.ownAt) * 14) : 0;
  const toBox = (q: P): [number, number] => [q[0], q[1]];
  const track: Seg[] = [
    { t0: p.at, t1: p.thisAt, kind: "hold", to: [X0, FEET], mood: p.plug ? "strain" : "neutral", dir: D, ...(p.plug ? { pose: "press" } : {}) },
    { t0: p.thisAt, t1: p.runAt, kind: "hold", to: [X0, FEET], mood: "wide", emote: "exclaim", dir: D },
    { t0: p.runAt, t1: p.runEnd, kind: "run", from: [X0, FEET], to: [X1, FEET], dir: D },
    { t0: p.runEnd, t1: p.tvAt, kind: "hold", to: [X1, FEET], mood: "happy", dir: -D },
    { t0: p.tvAt, t1: p.tvAt + 2, kind: "hold", to: [X1, FEET], pose: "hooray", emote: "hearts" },
  ];
  const cl = placeClawd(track, t, toBox);
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, opacity: Math.min(1, en * 2.5) }}>
      <TvScene st={st} screenBg="#05080A" glow={on > 0 && on < 1 ? 1 : 0}>
        {on > 0 && (
          <div style={{ position: "absolute", left: (SCREEN.w - lineW) / 2, top: (SCREEN.h - lineH) / 2, width: lineW, height: lineH, overflow: "hidden", background: on < 0.5 ? "#FFFFFF" : "#0F1418" }}>
            {on >= 0.5 && (
              <div style={{ position: "absolute", left: -(SCREEN.w - lineW) / 2, top: -(SCREEN.h - lineH) / 2, width: SCREEN.w, height: SCREEN.h }}>
                {KEEP.map((a, i) => <AppTile key={i} app={APPS[a]} {...L2[i]} label={1} dark={1} />)}
              </div>
            )}
          </div>
        )}
      </TvScene>
      {/* the YOUR TV tag, hung on the TV's top left corner */}
      {t >= p.ownAt && (
        <div style={{ position: "absolute", left: st.M(120, 268)[0], top: st.M(120, 268)[1], width: 1, height: 1, transform: `rotate(${swing - 8}deg) scale(${interpolate(tagE, [0, 1], [0.3, 1]) * (st.scr ? TK : 1)})`, transformOrigin: "0px 0px" }}>
          <svg width="80" height="70" style={{ position: "absolute", left: -10, top: -6 }}><path d="M10 6 L40 52" stroke={INK} strokeWidth="4" /></svg>
          <div style={{ position: "absolute", left: 0, top: 44, padding: "14px 26px", borderRadius: 14, background: RUST, ...HEAVY, fontSize: 52, color: INK, whiteSpace: "nowrap",
            boxShadow: "0 10px 22px rgba(0,0,0,0.45)", border: `4px solid ${TEAL_D}` }}>YOUR TV</div>
        </div>
      )}
      <Dust track={track} t={t} toBox={toBox} u={U} />
      {cl.visible && <ClawdSprite x={cl.x} y={cl.y} gy={cl.gy} air={cl.air} u={U} pose={cl.pose} id="u94_owntv" held={p.plug && t < p.thisAt ? "plug" : undefined} />}
      {p.plug && t >= p.thisAt && t < p.thisAt + 0.3 && (() => { const c = (t - p.thisAt) / 0.3, R0 = 20 + 90 * easeOut(c), hx = X0 + D * 12 * U, hy = FEET - 8 * U;
        return <div style={{ position: "absolute", left: hx - R0, top: hy - R0, width: 2 * R0, height: 2 * R0, borderRadius: "50%", border: `7px solid ${EMBER}`, opacity: 1 - c, boxSizing: "border-box" }} />; })()}
    </div>
  );
};
export default U94OwnTv;
