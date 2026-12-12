// cr_v2_surf (2026-12-11, cr1211, reel 95 v2, Chrome MCP option 2: TAB SURFER). props.part "s09" | "s10".
//  s09 "It plugs Claude into your Chrome": Surfer Clawd (hard hat, Chrome MCP badge) rides a wave into the Chrome window
//      and on "plugs" leaps off and plants his Claude board in the socket; on "Claude" CLAUDE CONNECTED; tabs pulse on "Chrome".
//  s10 SCREEN "see the tabs you've opened": the three real tabs float on the sea as big cards; he surfs in and hops card to
//      card, each lights as he lands. Split "the work you're in the middle of": the half filled form; he points.
//      SCREEN "get on with jobs in the browser": a big window fills the form itself while he lounges on his board with a drink.
//      Split "whilst you're doing something else": still sipping; the form submits itself on "else": Received!; cheers.
import React from "react";
import { CustomProps } from "../../src/Section";
import { HEAVY, INK, RUST, EMBER, TEAL, TEAL_D, popT } from "../../kit";
import { IconTile } from "../_shared/icon";
import { P, Seg, Pose } from "../_shared/clawd";
import { CrWin, TabIcon, easeK } from "./cr_win";
import { CR_TABS } from "./cr_plug";
import { Clawd, Px, BOARD, DRINK, StatusPill, FormBody, ROWS, URL_GH, URL_FORM, URL_DONE, stageOf, clamp } from "./cr_kit";

const Wave: React.FC<{ x: number; y: number; w: number; u: number; t: number; id?: string }> = ({ x, y, w, u, t, id }) => {
  const n = Math.ceil(w / u), rs: (number | string)[][] = [];
  for (let i = 0; i < n; i++) { const hgt = 3 + Math.round(1.6 * Math.sin(i * 0.45 + t * 7)); rs.push([i, 6 - hgt, 1, hgt + 2, TEAL]); if (i % 3 === 0) rs.push([i, 6 - hgt, 1, 1, INK]); }
  return <Px x={x} y={y - 6 * u} u={u} w={n} h={8} rs={rs} id={id} />;
};
const drinkAt = (pl: { x: number; y: number }, u: number, t: number, sipEvery = 0.9) => {
  const sip = (t % sipEvery) < 0.3;
  return { x: pl.x + (sip ? 4 : 11) * u, y: pl.y - (sip ? 19 : 13) * u, sip };
};

const S09: React.FC<{ t: number; p: any }> = ({ t, p }) => {
  const { at, plugAt, conAt, chromeAt } = p;
  const X = 120, Y = 262, W = 840, H = 520, tabH = 64, bar = 60, top = tabH + bar, U = 8, FLOOR = 362, TILE = 130;
  const SL = { x: 520, w: 70 };                         // the board socket on the body floor
  const toBox = (q: P): [number, number] => [X + q[0], Y + top + q[1]];
  const ride = (tt: number) => 120 + 240 * clamp((tt - at) / Math.max(0.05, plugAt - 0.12 - at));
  const track: Seg[] = [
    { t0: at, t1: plugAt - 0.12, kind: "run", from: [120, FLOOR - 40], to: [360, FLOOR - 40], dir: 1, mood: "excited" },
    { t0: plugAt - 0.12, t1: plugAt + 0.1, kind: "jump", from: [360, FLOOR - 40], to: [360, FLOOR], h: 50 },
    { t0: plugAt + 0.1, t1: conAt, kind: "hold", to: [360, FLOOR], pose: "press", dir: 1, mood: "wide" },
    { t0: conAt, t1: conAt + 3, kind: "hold", to: [360, FLOOR], pose: "fistpump", dir: 1, mood: "excited" },
    { t0: conAt, t1: conAt + 0.4, kind: "fx", emote: "exclaim" },
  ];
  // the board: under his feet while riding; on "plugs" it flips nose down into the socket and stands upright
  const planted = t >= plugAt;
  const flip = easeK(t, plugAt - 0.12, 0.12);
  const bx = planted ? SL.x + SL.w / 2 : ride(t);
  const tabLit = (k: number) => { const a = chromeAt + k * 3 / 30; return t >= a && t < a + 0.45 ? 1 - (t - a) / 0.45 : 0; };
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
      <CrWin t={t} x={X} y={Y} w={W} h={H} at={at} enter="cut" tabs={CR_TABS} active={1} lit={tabLit} url={URL_GH} conAt={conAt} tabH={tabH} bar={bar} tabFont={28}>
        {(g) => (
          <div style={{ position: "absolute", left: 0, top: 0, width: g.w, height: g.bodyH, background: "#FFFFFF" }}>
            <div style={{ position: "absolute", left: 0, right: 0, top: 44, display: "flex", justifyContent: "center" }}><StatusPill t={t} conAt={conAt} h={100} font={42} /></div>
            <IconTile logo="chrome" size={TILE} radius={26} bg="#F3EEE6" set="crends" style={{ position: "absolute", left: W - 50 - TILE, top: FLOOR - TILE, boxShadow: t >= conAt ? `0 0 0 6px ${EMBER}` : "inset 0 0 0 2px #E3DDD3" }} />
            <div style={{ position: "absolute", left: SL.x, top: FLOOR - 8, width: SL.w, height: 30, background: "#2B3A40", borderRadius: 6 }} />
            <div style={{ position: "absolute", left: SL.x + SL.w, top: FLOOR + 4, width: W - 50 - TILE - SL.x - SL.w, height: 10, background: t >= conAt ? EMBER : "#2B3A40" }} />
          </div>
        )}
      </CrWin>
      {t < plugAt + 0.05 && <Wave x={X + 20} y={Y + top + FLOOR + 6} w={Math.max(10, ride(t) + 80)} u={U} t={t} id="wave" />}
      {/* the board: decal = the real Claude mark */}
      <div data-clawd="prop" data-clawd-id="board" style={{ position: "absolute", left: X + bx - 15 * U, top: Y + top + (planted ? FLOOR - 15 * U + 30 : FLOOR - 40 - 3 * U), width: 30 * U, height: 5 * U,
        transform: `rotate(${planted ? -90 : -90 * flip}deg)`, transformOrigin: "50% 50%" }}>
        <Px x={0} y={0} u={U} w={30} h={5} rs={BOARD} />
        <IconTile logo="claude" size={4 * U} radius={U} bg={INK} set="crboard" style={{ position: "absolute", left: 13 * U, top: 0.5 * U, transform: `rotate(${planted ? 90 : 90 * flip}deg)` }} />
      </div>
      {planted && t < plugAt + 0.3 && (() => { const c = (t - plugAt) / 0.3, R = 40 + 120 * (1 - Math.pow(1 - c, 3));
        return <div style={{ position: "absolute", left: X + SL.x + SL.w / 2 - R, top: Y + top + FLOOR - R, width: 2 * R, height: 2 * R, borderRadius: "50%", border: `7px solid ${EMBER}`, opacity: 1 - c, boxSizing: "border-box" }} />; })()}
      <Clawd t={t} track={track} u={U} toBox={toBox} uniform="chrome" id="surfer" />
    </div>
  );
};

const S10: React.FC<{ t: number; p: any; panel: any }> = ({ t, p, panel }) => {
  const { seeAt, tabAt, theAt, middleAt, andAt, typeAt, typeEnd, whilstAt, someAt, elseAt } = p;
  const st = stageOf(panel);
  const nodes: React.ReactNode[] = [];
  if (t < theAt) {
    // SCREEN: the sea of tabs
    const sea = 1200, U = 12;
    const cards = [[50, 1060], [230, 900], [410, 740]];
    const CW = 560, CH = 150;
    const land = (i: number) => [cards[i][0] + CW / 2, cards[i][1]];
    const track: Seg[] = [
      // fixpass1211: he glided in at x 210 to 300, in front of the Wikipedia tab (its icon and name were covered): he now rides in clear of the tabs, right of them
      { t0: p.at, t1: seeAt, kind: "jump", from: [730, sea], to: [760, sea], h: 0, mood: "happy" },
      { t0: seeAt, t1: tabAt[0] - 0.15, kind: "hold", to: [760, sea], mood: "wide", emote: "exclaim", dir: -1 },
      { t0: tabAt[0] - 0.15, t1: tabAt[0], kind: "jump", from: [760, sea], to: [land(0)[0], land(0)[1]], h: 80 },
      { t0: tabAt[0], t1: tabAt[1] - 0.14, kind: "hold", to: [land(0)[0], land(0)[1]], mood: "excited" },
      { t0: tabAt[1] - 0.14, t1: tabAt[1], kind: "jump", from: [land(0)[0], land(0)[1]], to: [land(1)[0], land(1)[1]], h: 80 },
      { t0: tabAt[1], t1: tabAt[2] - 0.14, kind: "hold", to: [land(1)[0], land(1)[1]], mood: "excited" },
      { t0: tabAt[2] - 0.14, t1: tabAt[2], kind: "jump", from: [land(1)[0], land(1)[1]], to: [land(2)[0], land(2)[1]], h: 30 },
      { t0: tabAt[2], t1: theAt + 1, kind: "hold", to: [land(2)[0], land(2)[1]], pose: "fistpump", dir: -1, mood: "excited" },
    ];
    nodes.push(
      <div key="sea" style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
        <div style={{ position: "absolute", left: st.x + 20, top: st.y + 30, ...HEAVY, fontSize: 64, color: INK }}>Tabs you've opened</div>
        <div style={{ position: "absolute", left: 0, top: sea, width: 1080, height: 1470 - sea, background: `linear-gradient(${TEAL}, #083E48)` }} />
        <Wave x={35} y={sea + 6} w={910} u={10} t={t} id="sea-crest" />
        {cards.map(([cx, cy], i) => {
          const on = t >= tabAt[i], bob = Math.sin(t * 3 + i) * 6;
          return (
            <div key={i} style={{ position: "absolute", left: cx, top: cy + bob, width: CW, height: CH, borderRadius: 22, background: on ? "#16262C" : "#0E1D23", display: "flex", alignItems: "center", gap: 18, padding: "0 24px", boxSizing: "border-box",
              boxShadow: on ? `0 0 0 6px ${EMBER}, 0 14px 30px rgba(0,0,0,0.4)` : "0 14px 30px rgba(0,0,0,0.4)", transform: `scale(${on && t < tabAt[i] + 0.15 ? 1.06 : 1})` }}>
              <TabIcon icon={ROWS[i].icon} s={76} set="crsea" />
              <div style={{ ...HEAVY, fontSize: 54, color: on ? INK : "rgba(245,247,246,0.55)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{["Wikipedia", "GitHub", "Web form"][i]}</div>
            </div>
          );
        })}
        {t < tabAt[0] && <div data-clawd="prop" data-clawd-id="board" style={{ position: "absolute", left: (t < seeAt ? 730 + 30 * clamp((t - p.at) / (seeAt - p.at)) : 760) - 15 * U, top: sea - 3 * U }}><Px x={0} y={0} u={U} w={30} h={5} rs={BOARD} /></div>}
        <Clawd t={t} track={track} u={U} uniform="chrome" id="surfer" />
      </div>);
    return <>{nodes}</>;
  }
  // window scenes
  const big = st.mode === "screen";
  const done = elseAt + 1 / 30;
  const url = t >= done ? URL_DONE : URL_FORM;
  const W = big ? 970 : t >= whilstAt ? 700 : 900, X = big ? 55 : t >= whilstAt ? 50 : 90, Y = big ? 240 : 256, H = big ? 800 : 560, k = big ? 1.3 : 1;
  const tabH = big ? 90 : 72, bar = big ? 76 : 60, top = tabH + bar;
  const col = t >= whilstAt ? W - 64 : big ? 650 : 616;
  const btn = null;   // v2: the form submits itself
  nodes.push(
    <CrWin key="w" t={t} x={X} y={Y} w={W} h={H} at={theAt} enter="cut" tabs={CR_TABS} active={2} url={url} urlAt={t >= done ? done : undefined} tabH={tabH} bar={bar} tabFont={big ? 38 : 30} chip={{ at: andAt, text: "Claude" }}>
      {() => <div style={{ position: "absolute", inset: 0, background: "#FFFFFF" }}>
        <FormBody t={t} col={col} k={k} focusAt={middleAt} typeAt={typeAt} typeEnd={typeEnd} someAt={someAt} doneAt={done} btn={btn} doneW={W - 60} />
        {t >= middleAt && t < middleAt + 0.3 && (() => { const c = (t - middleAt) / 0.3, R = 40 + 60 * (1 - Math.pow(1 - c, 3));
          return <div style={{ position: "absolute", left: 32 + col / 2 - R * 2.4, top: 224 - R, width: R * 4.8, height: 2 * R, borderRadius: "50%", border: `6px solid ${EMBER}`, opacity: 1 - c, boxSizing: "border-box" }} />; })()}
      </div>}
    </CrWin>);
  // the surfer: split = on his board at the body's right (A) or right of the window (D); screen = lounging below the window
  let track: Seg[], U: number, board: [number, number], drink = false;
  if (big) {
    U = 12; const gx = 300, gy = 1260; board = [gx, gy];
    track = [{ t0: andAt, t1: whilstAt + 1, kind: "hold", to: [gx, gy], pose: "sit", mood: "happy" }]; drink = true;
  } else if (t < whilstAt) {
    U = 8; const gx = X + W - 128, gy = Y + top + 336; board = [gx, gy + 1];
    track = [{ t0: theAt, t1: middleAt, kind: "hold", to: [gx, gy], mood: "happy", dir: -1 },
      { t0: middleAt, t1: andAt + 1, kind: "hold", to: [gx, gy], mood: "wide", emote: "exclaim", dir: -1 }];
  } else {
    U = 8; const gx = 880, gy = 770; board = [gx, gy]; drink = true;
    track = [{ t0: whilstAt, t1: elseAt, kind: "hold", to: [gx, gy], pose: "sit", mood: "happy" },
      { t0: elseAt, t1: elseAt + 2, kind: "hold", to: [gx, gy], pose: "fistpump", dir: 1, mood: "excited", emote: "sparkles" }];
  }
  if (big) nodes.push(<div key="sea2" style={{ position: "absolute", left: 0, top: 1290, width: 1080, height: 180, background: `linear-gradient(${TEAL}, #083E48)` }} />,
    <Wave key="crest" x={35} y={1296} w={910} u={10} t={t} id="sea-crest" />);
  nodes.push(<div key="board" data-clawd="prop" data-clawd-id="board" style={{ position: "absolute", left: board[0] - 15 * U, top: board[1] - 1 * U }}><Px x={0} y={0} u={U} w={30} h={5} rs={BOARD} /></div>);
  nodes.push(<Clawd key="c" t={t} track={track} u={U} uniform="chrome" id="surfer" shadow={false} pose={(ps: Pose) => { if (t < middleAt && !big) ps.lx = -1; }}>
    {(pl) => drink ? (() => { const d = drinkAt(pl, U, t); return <Px x={d.x - 4 * U} y={d.y - 15 * U} u={U} w={8} h={15} rs={DRINK()} id="drink" />; })() : null}
  </Clawd>);
  return <>{nodes}</>;
};

const CrV2Surf: React.FC<CustomProps> = ({ t, props: p, panel }) => (p.part === "s09" ? <S09 t={t} p={p} /> : <S10 t={t} p={p} panel={panel} />);
export default CrV2Surf;
