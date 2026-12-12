// cr_v3_butler (2026-12-11, cr1211, reel 95 v3, Chrome MCP option 3: BUTLER). props.part "s09" | "s10".
//  s09 "It plugs Claude into your Chrome": Butler Clawd (bow tie) carries a silver tray under a cloche; on "plugs" he lifts the
//      cloche: the Claude tile; on "Claude" it slides off the tray into the Chrome tile's slot: CLAUDE CONNECTED; he bows.
//  s10 split "see the tabs you've opened": he serves each open tab off his tray into the window, one per word.
//      SCREEN "the work you're in the middle of / get on with jobs": a big window, the half filled form fills itself while he
//      waits below with the tray (towel over his arm). Split "whilst you're doing something else": a plain Clawd reads the
//      paper in an armchair; on "else" the form submits and the butler serves "Received!" on the tray, cloche up.
import React from "react";
import { CustomProps } from "../../src/Section";
import { HEAVY, INK, RUST, EMBER, TEAL_D } from "../../kit";
import { IconTile } from "../_shared/icon";
import { P, Seg, Pose } from "../_shared/clawd";
import { CrWin, TabIcon, easeK } from "./cr_win";
import { CR_TABS } from "./cr_plug";
import { Clawd, Px, TRAY, CLOCHE, BOWTIE, StatusPill, RowsBody, FormBody, ROWS, URL_GH, URL_FORM, URL_DONE, stageOf, clamp } from "./cr_kit";

/** tray (+ optional cloche lifted by `lift` 0..1) held high in his right claw; returns the tray top centre */
const Tray: React.FC<{ pl: { x: number; y: number }; u: number; lift?: number; cloche?: boolean; children?: (c: [number, number]) => React.ReactNode }> = ({ pl, u, lift = 0, cloche = true, children }) => {
  const tu = u * 0.75, cx = pl.x + 13 * u, cy = pl.y - 19 * u;            // tray top centre
  return (<>
    <Px x={cx - 13 * tu} y={cy - 1 * tu} u={tu} w={26} h={7} rs={TRAY} id="tray" />
    {children && children([cx, cy])}
    {cloche && lift < 1 && <Px x={cx - 13 * tu} y={cy - 8 * tu - lift * 70} u={tu} w={26} h={8} rs={CLOCHE} id="cloche" op={1 - clamp((lift - 0.6) / 0.4)} />}
  </>);
};
const Tie: React.FC<{ pl: { x: number; y: number }; u: number }> = ({ pl, u }) => <Px x={pl.x - 4 * u} y={pl.y - 9.6 * u} u={u} w={8} h={3} rs={BOWTIE} id="bowtie" />;
const armUp = (ps: Pose) => { ps.armR = "up"; };

const S09: React.FC<{ t: number; p: any }> = ({ t, p }) => {
  const { at, plugAt, conAt, chromeAt } = p;
  const X = 120, Y = 262, W = 840, H = 520, tabH = 64, bar = 60, top = tabH + bar, U = 8, FLOOR = 362, TILE = 130;
  const toBox = (q: P): [number, number] => [X + q[0], Y + top + q[1]];
  const track: Seg[] = [
    { t0: at, t1: plugAt, kind: "run", from: [200, FLOOR], to: [330, FLOOR], dir: 1, mood: "smug" },
    { t0: plugAt, t1: conAt, kind: "hold", to: [330, FLOOR], mood: "smug", dir: 1 },
    { t0: conAt, t1: conAt + 3, kind: "hold", to: [330, FLOOR], pose: "press", mood: "happy", dir: 1 },
    { t0: conAt, t1: conAt + 0.4, kind: "fx", emote: "sparkles" },
  ];
  const lift = easeK(t, plugAt, 0.2);
  const fly = easeK(t, conAt - 0.12, 0.12);
  const tabLit = (k: number) => { const a = chromeAt + k * 3 / 30; return t >= a && t < a + 0.45 ? 1 - (t - a) / 0.45 : 0; };
  const chromeX = X + W - 50 - TILE, chromeY = Y + top + FLOOR - TILE;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
      <CrWin t={t} x={X} y={Y} w={W} h={H} at={at} enter="cut" tabs={CR_TABS} active={1} lit={tabLit} url={URL_GH} conAt={conAt} tabH={tabH} bar={bar} tabFont={28}>
        {(g) => (
          <div style={{ position: "absolute", left: 0, top: 0, width: g.w, height: g.bodyH, background: "#FFFFFF" }}>
            <div style={{ position: "absolute", left: 0, right: 0, top: 44, display: "flex", justifyContent: "center" }}><StatusPill t={t} conAt={conAt} h={100} font={42} /></div>
            <IconTile logo="chrome" size={TILE} radius={26} bg="#F3EEE6" set="crends" style={{ position: "absolute", left: W - 50 - TILE, top: FLOOR - TILE, boxShadow: t >= conAt ? `0 0 0 6px ${EMBER}` : "inset 0 0 0 2px #E3DDD3" }} />
            <div style={{ position: "absolute", left: W - 50 - TILE + 25, top: FLOOR - TILE - 16, width: TILE - 50, height: 12, borderRadius: 6, background: "#2B3A40" }} />
          </div>
        )}
      </CrWin>
      <Clawd t={t} track={track} u={U} toBox={toBox} id="butler" pose={armUp}>
        {(pl) => (<>
          <Tie pl={pl} u={U} />
          <Tray pl={pl} u={U} lift={lift}>
            {([cx, cy]) => t < conAt + 0.01 || fly < 1 ? (() => {
              const s = 76, x0 = cx - s / 2, y0 = cy - s, x1 = chromeX + TILE / 2 - s / 2, y1 = chromeY - 16 - s / 2;
              return <IconTile logo="claude" size={s} radius={18} bg={INK} set="crserve" style={{ position: "absolute", left: x0 + (x1 - x0) * fly, top: y0 + (y1 - y0) * fly, opacity: 1 - clamp((fly - 0.8) / 0.2) }} />;
            })() : null}
          </Tray>
        </>)}
      </Clawd>
    </div>
  );
};

const Armchair: React.FC<{ x: number; y: number; u: number }> = ({ x, y, u }) => (
  <Px x={x - 18 * u} y={y - 16 * u} u={u} w={36} h={17} id="armchair" rs={[[0, 2, 6, 13, "#7A3A20"], [30, 2, 6, 13, "#7A3A20"], [3, 0, 30, 8, "#9A4A28"], [4, 8, 28, 5, "#B5552E"], [1, 13, 34, 3, "#7A3A20"], [2, 16, 3, 1, "#2B3A40"], [31, 16, 3, 1, "#2B3A40"], [6, 1, 8, 1, "#B5552E"]]} />
);
const Paper: React.FC<{ x: number; y: number; u: number; down: number }> = ({ x, y, u, down }) => (
  <Px x={x - 11 * u} y={y - 20 * u + down * 7 * u} u={u} w={22} h={13} id="newspaper" rs={[[0, 0, 22, 13, "#EDE8DF"], [11, 0, 1, 13, "#C9C2B8"], [2, 2, 8, 2, "#2B3A40"], [2, 5, 8, 1, "#9A9187"], [2, 7, 8, 1, "#9A9187"], [2, 9, 6, 1, "#9A9187"], [13, 2, 7, 4, "#9A9187"], [13, 7, 7, 1, "#9A9187"], [13, 9, 7, 1, "#9A9187"]]} />
);

const S10: React.FC<{ t: number; p: any; panel: any }> = ({ t, p, panel }) => {
  const { at, seeAt, tabAt, theAt, middleAt, andAt, typeAt, typeEnd, whilstAt, someAt, elseAt } = p;
  const st = stageOf(panel), big = st.mode === "screen";
  const done = elseAt + 1 / 30;
  const nodes: React.ReactNode[] = [];
  if (t < theAt) {
    // split: rows served off the tray
    const X = 90, Y = 256, W = 900, H = 560, top = 132, U = 8;
    const gx = X + W - 160, gy = Y + top + 408;
    const lit = (() => { let l = -1; tabAt.forEach((a: number, i: number) => { if (t >= a) l = i; }); return l; })();
    nodes.push(<CrWin key="w" t={t} x={X} y={Y} w={W} h={H} at={at} enter="cut" tabs={CR_TABS} active={1} lit={(k) => (t >= tabAt[k] ? 0.7 : 0)} url={URL_GH} tabH={72} bar={60} tabFont={30}>
      {() => <div style={{ position: "absolute", inset: 0, background: "#fff" }}><RowsBody t={t} at={tabAt} w={560} lit={lit} /></div>}
    </CrWin>);
    const track: Seg[] = [{ t0: at, t1: seeAt, kind: "hold", to: [gx, gy], mood: "smug", dir: -1 }, { t0: seeAt, t1: theAt + 1, kind: "hold", to: [gx, gy], mood: "happy", dir: -1 }];
    nodes.push(<Clawd key="b" t={t} track={track} u={U} id="butler" pose={armUp}>
      {(pl) => (<><Tie pl={pl} u={U} /><Tray pl={pl} u={U} cloche={false}>
        {([cx, cy]) => tabAt.map((a: number, i: number) => {
          const f = easeK(t, a - 0.15, 0.15); if (t >= a + 0.02) return null;
          const x0 = cx - 40, y0 = cy - 64, x1 = X + 32 + 16, y1 = Y + top + 86 + i * 110 + 15;
          return <div key={i} style={{ position: "absolute", left: x0 + (x1 - x0) * f, top: y0 + (y1 - y0) * f, width: 80, height: 64, borderRadius: 12, background: "#16262C", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: `0 0 0 3px ${EMBER}` }}><TabIcon icon={ROWS[i].icon} s={44} set="crtray" /></div>;
        })}
      </Tray></>)}
    </Clawd>);
    return <>{nodes}</>;
  }
  if (big) {
    // SCREEN: big window, the form fills itself; the butler waits below
    const X = 55, Y = 240, W = 970, H = 800, k = 1.3;
    nodes.push(<CrWin key="w" t={t} x={X} y={Y} w={W} h={H} at={theAt} enter="cut" tabs={CR_TABS} active={2} url={URL_FORM} tabH={90} bar={76} tabFont={38} chip={{ at: andAt, text: "Claude" }}>
      {() => <div style={{ position: "absolute", inset: 0, background: "#fff" }}>
        <FormBody t={t} col={650} k={k} focusAt={middleAt} typeAt={typeAt} typeEnd={typeEnd} someAt={someAt} doneAt={done} btn={null} />
      </div>}
    </CrWin>);
    const U = 12, gx = 520, gy = 1320;
    const track: Seg[] = [{ t0: theAt, t1: middleAt, kind: "hold", to: [gx, gy], mood: "smug" },
      { t0: middleAt, t1: andAt, kind: "hold", to: [gx, gy], mood: "wide", emote: "exclaim", dir: -1 },
      { t0: andAt, t1: whilstAt + 1, kind: "hold", to: [gx, gy], pose: "tapfoot", mood: "smug", dir: -1 }];
    nodes.push(<Clawd key="b" t={t} track={track} u={U} id="butler" pose={armUp}>{(pl) => (<><Tie pl={pl} u={U} /><Tray pl={pl} u={U} /></>)}</Clawd>);
    return <>{nodes}</>;
  }
  // split: armchair reader, butler serves the result
  const X = 520, Y = 256, W = 500, H = 560, k = 0.72;
  nodes.push(<CrWin key="w" t={t} x={X} y={Y} w={W} h={H} at={whilstAt} enter="cut" tabs={CR_TABS} active={2} url={t >= done ? URL_DONE : URL_FORM} urlAt={t >= done ? done : undefined} tabH={72} bar={60} tabFont={26} chip={{ at: andAt, text: "Claude" }}>
    {() => <div style={{ position: "absolute", inset: 0, background: "#fff" }}>
      <FormBody t={t} col={444} k={k} typeAt={typeAt} typeEnd={typeEnd} someAt={someAt} doneAt={done} btn={null} doneW={460} />
    </div>}
  </CrWin>);
  const U = 8, chairX = 175, floor = 812;
  nodes.push(<Armchair key="ch" x={chairX} y={floor} u={6} />);
  const reader: Seg[] = [{ t0: whilstAt, t1: elseAt, kind: "hold", to: [chairX, floor - 40], pose: "sit", mood: "closed" },
    { t0: elseAt, t1: elseAt + 2, kind: "hold", to: [chairX, floor - 40], pose: "sit", mood: "happy" }];
  nodes.push(<Clawd key="r" t={t} track={reader} u={U} id="reader" shadow={false}>{(pl) => <Paper x={pl.x} y={pl.y} u={U} down={easeK(t, elseAt + 0.1, 0.15)} />}</Clawd>);
  const bt: Seg[] = [{ t0: whilstAt, t1: elseAt, kind: "hold", to: [400, floor], mood: "smug", dir: -1 },
    { t0: elseAt, t1: elseAt + 2, kind: "hold", to: [400, floor], mood: "happy", dir: -1 }, { t0: elseAt, t1: elseAt + 0.4, kind: "fx", emote: "sparkles" }];
  nodes.push(<Clawd key="b" t={t} track={bt} u={U} id="butler" pose={(ps) => { ps.armR = "up"; ps.lx = -1; }}>
    {(pl) => (<><Tie pl={pl} u={U} /><Tray pl={pl} u={U} lift={easeK(t, elseAt + 0.05, 0.2)}>
      {([cx, cy]) => t >= elseAt ? <div style={{ position: "absolute", left: cx - 80, top: cy - 58, width: 160, height: 56, borderRadius: 10, background: INK, display: "flex", alignItems: "center", justifyContent: "center", ...HEAVY, fontSize: 30, color: RUST, boxShadow: "0 4px 0 #C9C2B8" }}>Received!</div> : null}
    </Tray></>)}
  </Clawd>);
  return <>{nodes}</>;
};

const CrV3Butler: React.FC<CustomProps> = ({ t, props: p, panel }) => (p.part === "s09" ? <S09 t={t} p={p} /> : <S10 t={t} p={p} panel={panel} />);
export default CrV3Butler;
