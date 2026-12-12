// cr_v5_console (2026-12-11, cr1211, reel 95 v5: a fresh word-play, RETRO CONSOLE). props.part "s09" | "s10".
//  s09 "It plugs Claude into your Chrome": a Chrome console deck sits in the window; Gamer Clawd (hard hat, Chrome MCP badge)
//      blows into a Claude cartridge, and on "plugs" slams it into the slot; on "Claude" the screen boots: CLAUDE CONNECTED.
//  s10 split "see the tabs you've opened": the open tabs are save slots; a pixel cursor jumps to each as he presses the pad.
//      SCREEN "the work you're in the middle of ... something else": a big window shows the half filled form; on "and" he
//      drops the controller (auto play: the Claude chip) and reads a comic on his beanbag while the form fills and submits
//      itself; on "else" Received! lands and he looks up, thrilled.
import React from "react";
import { CustomProps } from "../../src/Section";
import { INK, EMBER, TEAL_D } from "../../kit";
import { IconTile } from "../_shared/icon";
import { P, Seg, Pose } from "../_shared/clawd";
import { CrWin, easeK } from "./cr_win";
import { CR_TABS } from "./cr_plug";
import { Clawd, Px, StatusPill, RowsBody, FormBody, URL_GH, URL_FORM, URL_DONE, stageOf, clamp } from "./cr_kit";

const PAD = [[1, 1, 14, 5, "#3C4C52"], [0, 2, 16, 3, "#3C4C52"], [3, 2, 1, 3, INK], [2, 3, 3, 1, INK], [11, 2, 2, 2, "#B5451B"], [13, 3, 2, 2, "#F47C4A"], [7, 3, 2, 1, "#9AA3A6"]];   // 16 x 7
const COMIC = [[0, 0, 9, 12, "#E8B04A"], [9, 0, 9, 12, "#F5F7F6"], [8, 0, 2, 12, "#C9C2B8"], [1, 1, 7, 4, "#B5451B"], [1, 6, 7, 2, "#2B3A40"], [10, 1, 7, 3, "#0B5563"], [10, 5, 7, 1, "#9A9187"], [10, 7, 7, 1, "#9A9187"], [10, 9, 5, 1, "#9A9187"]];  // 18 x 12
const Cart: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => (
  <div data-clawd="prop" data-clawd-id="cartridge" style={{ position: "absolute", left: x - 8 * s, top: y - 18 * s, width: 16 * s, height: 18 * s }}>
    <Px x={0} y={0} u={s} w={16} h={18} rs={[[0, 0, 16, 18, "#9AA3A6"], [0, 0, 16, 2, "#C9D2D1"], [1, 15, 14, 3, "#7D898D"], [2, 16, 1, 2, "#C9A227"], [5, 16, 1, 2, "#C9A227"], [8, 16, 1, 2, "#C9A227"], [11, 16, 1, 2, "#C9A227"], [2, 3, 12, 10, INK]]} />
    <IconTile logo="claude" size={9 * s} radius={2 * s} bg={INK} set="crcart" style={{ position: "absolute", left: 3.5 * s, top: 3.5 * s }} />
  </div>
);

const S09: React.FC<{ t: number; p: any }> = ({ t, p }) => {
  const { at, plugAt, conAt, chromeAt } = p;
  const X = 120, Y = 262, W = 840, H = 520, tabH = 64, bar = 60, top = tabH + bar, U = 8, FLOOR = 362;
  const D = { x: 470, w: 300, y: 250 };                              // the console deck (body px)
  const SLOT = D.x + D.w / 2 - 50;
  const toBox = (q: P): [number, number] => [X + q[0], Y + top + q[1]];
  const track: Seg[] = [
    { t0: at, t1: plugAt - 0.15, kind: "hold", to: [260, FLOOR], mood: "excited", dir: 1 },
    { t0: plugAt - 0.15, t1: plugAt, kind: "jump", from: [260, FLOOR], to: [330, FLOOR], h: 40 },
    { t0: plugAt, t1: conAt, kind: "hold", to: [330, FLOOR], pose: "press", mood: "wide" },
    { t0: conAt, t1: conAt + 3, kind: "hold", to: [330, FLOOR], pose: "fistpump", dir: 1, mood: "excited" },
    { t0: conAt, t1: conAt + 0.4, kind: "fx", emote: "exclaim" },
  ];
  const tabLit = (k: number) => { const a = chromeAt + k * 3 / 30; return t >= a && t < a + 0.45 ? 1 - (t - a) / 0.45 : 0; };
  const boot = t >= conAt && t < conAt + 0.25 ? 1 - (t - conAt) / 0.25 : 0;
  const slam = easeK(t, plugAt - 0.08, 0.08);
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
      <CrWin t={t} x={X} y={Y} w={W} h={H} at={at} enter="cut" tabs={CR_TABS} active={1} lit={tabLit} url={URL_GH} conAt={conAt} tabH={tabH} bar={bar} tabFont={28}>
        {(g) => (
          <div style={{ position: "absolute", left: 0, top: 0, width: g.w, height: g.bodyH, background: "#FFFFFF" }}>
            <div style={{ position: "absolute", left: 0, right: 0, top: 44, display: "flex", justifyContent: "center" }}><StatusPill t={t} conAt={conAt} h={100} font={42} /></div>
            {/* the console deck: Chrome badge on its face, cartridge slot on top */}
            <div style={{ position: "absolute", left: D.x, top: D.y, width: D.w, height: FLOOR - D.y, background: "#2B3A40", borderRadius: "18px 18px 6px 6px", boxShadow: "inset 0 6px 0 #3C4C52" }}>
              <IconTile logo="chrome" size={72} radius={16} bg="#F3EEE6" set="crdeck" style={{ position: "absolute", left: D.w - 96, top: 24 }} />
              <div style={{ position: "absolute", left: 24, top: 44, width: 28, height: 28, borderRadius: 14, background: t >= conAt ? EMBER : "#7D898D" }} />
            </div>
            <div style={{ position: "absolute", left: SLOT - 4, top: D.y - 6, width: 108, height: 14, borderRadius: 4, background: "#0B1A20" }} />
            {boot > 0 && <div style={{ position: "absolute", inset: 0, background: `repeating-linear-gradient(0deg, rgba(244,124,74,${0.25 * boot}) 0 4px, transparent 4px 10px)` }} />}
          </div>
        )}
      </CrWin>
      <Clawd t={t} track={track} u={U} toBox={toBox} uniform="chrome" id="gamer" pose={(ps: Pose) => { if (t < plugAt) { ps.armL = "fwd"; ps.armR = "fwd"; } }}>
        {(pl) => {
          const held: [number, number] = [pl.x + 13 * U, pl.y - 8 * U];
          const slot: [number, number] = [X + SLOT + 50, Y + top + D.y + 40];
          const [cx, cy] = t < plugAt - 0.08 ? held : [held[0] + (slot[0] - held[0]) * slam, held[1] + (slot[1] - held[1]) * slam];
          const c = t >= plugAt ? slot : [cx, cy];
          const blow = t < plugAt - 0.1 ? [0, 1, 2].map((i) => { const q = ((t - at) * 3 + i / 3) % 1; return <div key={i} style={{ position: "absolute", left: pl.x + 8 * U + q * 40, top: pl.y - 13 * U - q * 20, width: 10, height: 10, background: INK, opacity: 1 - q }} />; }) : null;
          return (<>{blow}<Cart x={c[0]} y={c[1]} s={5} /></>);
        }}
      </Clawd>
    </div>
  );
};

const S10: React.FC<{ t: number; p: any; panel: any }> = ({ t, p, panel }) => {
  const { at, seeAt, tabAt, theAt, middleAt, andAt, typeAt, typeEnd, someAt, elseAt } = p;
  const st = stageOf(panel), big = st.mode === "screen";
  const done = elseAt + 1 / 30;
  const nodes: React.ReactNode[] = [];
  if (!big) {
    const X = 90, Y = 256, W = 900, H = 560, top = 132, U = 8;
    let cur = -1; tabAt.forEach((a: number, i: number) => { if (t >= a) cur = i; });
    nodes.push(<CrWin key="w" t={t} x={X} y={Y} w={W} h={H} at={at} enter="cut" tabs={CR_TABS} active={cur < 0 ? 1 : cur} lit={(k) => (k === cur ? 1 : 0)} url={URL_GH} tabH={72} bar={60} tabFont={30}>
      {() => <div style={{ position: "absolute", inset: 0, background: "#fff" }}>
        <RowsBody t={t} at={[at, at, at]} w={520} lit={cur} />
        {cur >= 0 && <svg width={30} height={36} viewBox="0 0 10 12" shapeRendering="crispEdges" style={{ position: "absolute", left: 560, top: 86 + cur * 110 + 30 }}><path d="M0 0 H2 V2 H4 V4 H6 V6 H8 V6 H6 V8 H4 V10 H2 V12 H0 Z" fill={EMBER} /></svg>}
      </div>}
    </CrWin>);
    const gx = X + W - 130, gy = Y + top + 408;
    const track: Seg[] = [{ t0: at, t1: seeAt, kind: "hold", to: [gx, gy], mood: "happy" },
      { t0: seeAt, t1: theAt + 1, kind: "hold", to: [gx, gy], pose: "type", taps: tabAt, mood: "excited" }];
    nodes.push(<Clawd key="g" t={t} track={track} u={U} uniform="chrome" id="gamer">{(pl) => <Px x={pl.x - 8 * U * 0.8} y={pl.y - 10 * U} u={U * 0.8} w={16} h={7} rs={PAD} id="pad" />}</Clawd>);
    return <>{nodes}</>;
  }
  const X = 55, Y = 240, W = 970, H = 700;
  nodes.push(<CrWin key="w" t={t} x={X} y={Y} w={W} h={H} at={theAt} enter="cut" tabs={CR_TABS} active={2} url={t >= done ? URL_DONE : URL_FORM} urlAt={t >= done ? done : undefined} tabH={90} bar={76} tabFont={38} chip={{ at: andAt, text: "Claude" }}>
    {() => <div style={{ position: "absolute", inset: 0, background: "#fff" }}><FormBody t={t} col={650} k={1.3} focusAt={middleAt} typeAt={typeAt} typeEnd={typeEnd} someAt={someAt} doneAt={done} btn={null} doneW={900} /></div>}
  </CrWin>);
  // the beanbag corner below the window
  const U = 12, gx = 400, gy = 1300;
  nodes.push(<Px key="bb" x={gx - 20 * 8} y={gy - 10 * 8} u={8} w={40} h={12} id="beanbag" rs={[[4, 0, 32, 2, "#B5552E"], [1, 2, 38, 8, "#9A4A28"], [0, 5, 40, 5, "#9A4A28"], [3, 10, 34, 2, "#7A3A20"], [8, 2, 10, 2, "#C8693F"]]} />);
  const reading = t >= andAt;
  const track: Seg[] = [{ t0: theAt, t1: middleAt, kind: "hold", to: [gx, gy - 40], pose: "sit", mood: "happy" },
    { t0: middleAt, t1: andAt, kind: "hold", to: [gx, gy - 40], pose: "sit", mood: "wide", emote: "exclaim" },
    { t0: andAt, t1: elseAt, kind: "hold", to: [gx, gy - 40], pose: "sit", mood: "smug" },
    { t0: elseAt, t1: elseAt + 2, kind: "hold", to: [gx, gy - 40], pose: "sit", mood: "excited", emote: "sparkles" }];
  const drop = easeK(t, andAt, 0.2);
  nodes.push(<Clawd key="g" t={t} track={track} u={U} uniform="chrome" id="gamer" shadow={false}>
    {(pl) => (<>
      {!reading || drop < 1 ? <Px x={pl.x - 8 * U * 0.8 + drop * 140} y={pl.y - 10 * U + drop * 100} u={U * 0.8} w={16} h={7} rs={PAD} id="pad" rot={drop * 30} /> : <Px x={pl.x + 140 - 8 * U * 0.8} y={pl.y} u={U * 0.8} w={16} h={7} rs={PAD} id="pad" rot={30} />}
      {reading && <Px x={pl.x - 9 * 9} y={pl.y - 17 * U + (t >= elseAt ? easeK(t, elseAt, 0.12) * 50 : 0)} u={9} w={18} h={12} rs={COMIC} id="comic" />}
    </>)}
  </Clawd>);
  return <>{nodes}</>;
};

const CrV5: React.FC<CustomProps> = ({ t, props: p, panel }) => (p.part === "s09" ? <S09 t={t} p={p} /> : <S10 t={t} p={p} panel={panel} />);
export default CrV5;
