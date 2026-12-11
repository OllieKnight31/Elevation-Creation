// cr_v4_restage (2026-12-11, cr1211, reel 95 v4: Ollie's picks re-staged). props.part "s09" | "s10".
//  s09 "It plugs Claude into your Chrome": the Chrome window hangs high with its socket under the bottom edge; Electrician
//      Clawd hauls a giant cable in from a spool (sweating), and on "plugs" jumps and rams the plug UP into it; CLAUDE CONNECTED.
//  s10 SCREEN "see the tabs you've opened / the work you're in the middle of": a tall window; below it he sweeps a brass
//      telescope across the tab strip (each tab lights as the beam lands), then down onto the half filled form.
//      Split "get on with jobs ... whilst you're doing something else": the form fills itself; a plain Clawd naps in a hammock
//      strung off the window's edge; on "else" Electrician slams a plunger box wired to the window: Received!
import React from "react";
import { CustomProps } from "../../src/Section";
import { HEAVY, INK, EMBER, TEAL_D, RUST } from "../../kit";
import { IconTile } from "../_shared/icon";
import { ClawdSprite, makePose, actPose, P, Seg, Pose } from "../_shared/clawd";
import { CrWin, easeK } from "./cr_win";
import { CR_TABS, Plug } from "./cr_plug";
import { Clawd, Px, StatusPill, RowsBody, FormBody, URL_GH, URL_FORM, URL_DONE, stageOf, clamp } from "./cr_kit";

const Spool: React.FC<{ x: number; y: number; u: number }> = ({ x, y, u }) => (
  <Px x={x - 8 * u} y={y - 14 * u} u={u} w={16} h={14} id="spool" rs={[[0, 0, 3, 14, "#7A5A3A"], [13, 0, 3, 14, "#7A5A3A"], [3, 2, 10, 10, "#2B3A40"], [3, 3, 10, 2, "#3C4C52"], [3, 7, 10, 2, "#3C4C52"], [3, 11, 10, 1, "#3C4C52"], [1, 0, 1, 14, "#9A7650"]]} />
);
const Plunger: React.FC<{ x: number; y: number; u: number; down: number }> = ({ x, y, u, down }) => (
  <Px x={x - 7 * u} y={y - 16 * u} u={u} w={14} h={16} id="plunger" rs={[[0, 8, 14, 8, RUST], [0, 8, 14, 1, "#D9531E"], [2, 11, 10, 2, "#7A2E10"], [6, 2 + down * 5, 2, 7 - down * 5, "#9AA3A6"], [2, 1 + down * 5, 10, 2, "#2B3A40"]]} />
);
const Telescope: React.FC<{ x: number; y: number; u: number; ang: number }> = ({ x, y, u, ang }) => (<>
  <Px x={x - 8 * u} y={y - 16 * u} u={u} w={16} h={16} id="tripod" rs={[[7, 0, 2, 4, "#2B3A40"], [6, 4, 2, 12, "#7A5A3A"], [8, 4, 2, 12, "#7A5A3A"], [2, 8, 2, 8, "#7A5A3A"], [12, 8, 2, 8, "#7A5A3A"], [4, 6, 2, 3, "#7A5A3A"], [10, 6, 2, 3, "#7A5A3A"]]} />
  <Px x={x - 4 * u} y={y - 21 * u} u={u} w={26} h={9} id="scope" rot={ang} origin={`${4 * u}px ${4.5 * u}px`}
    rs={[[0, 2, 5, 5, "#2B3A40"], [5, 1, 14, 7, "#E8C34A"], [19, 0, 7, 9, "#C9A227"], [6, 2, 12, 1, "#F5E6A8"], [25, 1, 1, 7, EMBER], [9, 1, 2, 7, "#C9A227"], [14, 1, 2, 7, "#C9A227"]]} />
</>);

const S09: React.FC<{ t: number; p: any }> = ({ t, p }) => {
  const { at, plugAt, conAt, chromeAt } = p;
  const X = 140, Y = 250, W = 800, H = 283, tabH = 64, bar = 60, U = 8, FL = 815;
  const SX = 640, SY = Y + H;                            // socket under the window's bottom edge (frame px); slot at SY + 34
  const track: Seg[] = [
    { t0: at, t1: plugAt - 0.12, kind: "hold", to: [SX - 40, FL], pose: "haul", dir: -1, mood: "strain" },
    { t0: plugAt - 0.12, t1: plugAt, kind: "run", from: [SX - 40, FL], to: [SX, FL], dir: 1, mood: "strain" },
    { t0: plugAt, t1: conAt, kind: "hold", to: [SX, FL], mood: "wide" },
    { t0: conAt, t1: conAt + 3, kind: "hold", to: [SX, FL], pose: "fistpump", dir: -1, mood: "excited" },
    { t0: conAt, t1: conAt + 0.4, kind: "fx", emote: "exclaim" },
  ];
  const tabLit = (k: number) => { const a = chromeAt + k * 3 / 30; return t >= a && t < a + 0.45 ? 1 - (t - a) / 0.45 : 0; };
  const push = easeK(t, plugAt - 0.08, 0.08);
  const seated = t >= plugAt;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
      <CrWin t={t} x={X} y={Y} w={W} h={H} at={at} enter="cut" tabs={CR_TABS} active={1} lit={tabLit} url={URL_GH} conAt={conAt} tabH={tabH} bar={bar} tabFont={28}>
        {(g) => (
          <div style={{ position: "absolute", left: 0, top: 0, width: g.w, height: g.bodyH, background: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center", gap: 24 }}>
            <IconTile logo="chrome" size={100} radius={22} bg="#F3EEE6" set="crends" />
            <StatusPill t={t} conAt={conAt} h={96} font={40} />
          </div>
        )}
      </CrWin>
      <div data-clawd="prop" data-clawd-id="socket" style={{ position: "absolute", left: SX - 50, top: SY, width: 100, height: 34, background: "#E9E4DC", border: "4px solid #2B3A40", borderTop: "none", borderRadius: "0 0 14px 14px", boxSizing: "border-box" }}>
        <div style={{ position: "absolute", right: 8, top: 6, width: 14, height: 14, borderRadius: 7, background: t >= conAt ? EMBER : "#9AA3A6" }} />
      </div>
      <Spool x={110} y={FL} u={6} />
      <Clawd t={t} track={track} u={U} uniform="chrome" id="elec" pose={(ps: Pose) => { if (t >= plugAt - 0.12 && t < conAt) { ps.armL = "up"; ps.armR = "up"; } }}>
        {(pl) => {
          const hauling = t < plugAt - 0.12;
          const px = seated ? SX : hauling ? pl.x - 10 * U : pl.x, py = seated ? SY + 34 : hauling ? pl.y - 9 * U : pl.y - 27 * U - push * 4 * U;
          const rot = hauling ? 0 : -90;
          const end: [number, number] = rot ? [px, py + 14 * U] : [px - 14 * U, py];
          const cable = `M ${110 + 30} ${FL - 40} C ${300} ${FL + 5}, ${end[0] - 120} ${FL + 5}, ${end[0]} ${end[1]}`;
          return (<>
            <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, pointerEvents: "none" }}>
              <path d={cable} fill="none" stroke="#2B3A40" strokeWidth={U * 1.6} strokeLinecap="round" /><path d={cable} fill="none" stroke={t >= conAt ? EMBER : "#C9C2B8"} strokeWidth={U} strokeLinecap="round" />
            </svg>
            <div style={{ position: "absolute", left: px, top: py, transform: `rotate(${rot}deg)`, transformOrigin: "0 0" }}><Plug x={0} y={0} glow={t >= conAt ? 1 : 0} U={U} /></div>
          </>);
        }}
      </Clawd>
    </div>
  );
};

const S10: React.FC<{ t: number; p: any; panel: any }> = ({ t, p, panel }) => {
  const { at, seeAt, tabAt, theAt, middleAt, andAt, typeAt, typeEnd, whilstAt, someAt, elseAt } = p;
  const st = stageOf(panel), big = st.mode === "screen";
  const done = elseAt + 1 / 30;
  const nodes: React.ReactNode[] = [];
  if (big) {
    const X = 55, Y = 240, W = 970, H = 640, tabH = 110, bar = 80, top = tabH + bar;
    const form = t >= theAt;
    let look = -1; tabAt.forEach((a: number, i: number) => { if (t >= a) look = i; });
    const lit = (k: number) => (!form && k === look ? 1 : !form && t >= tabAt[k] ? 0.5 : 0);
    nodes.push(<CrWin key="w" t={t} x={X} y={Y} w={W} h={H} at={at} enter="cut" tabs={CR_TABS} active={form ? 2 : 1} lit={lit} url={form ? URL_FORM : URL_GH} urlAt={form ? theAt : undefined} tabH={tabH} bar={bar} tabFont={44} hop={theAt}>
      {() => <div style={{ position: "absolute", inset: 0, background: "#fff" }}>
        {!form ? <RowsBody t={t} at={tabAt} w={880} k={1.15} lit={look} heading={false} />
          : <FormBody t={t} col={760} k={1.1} focusAt={middleAt} typeAt={typeAt} typeEnd={typeEnd} someAt={someAt} doneAt={done} btn={null} />}
      </div>}
    </CrWin>);
    // telescope below: beam onto the tab in view, then onto the form's message box
    const U = 12, gx = 300, gy = 1320, tx = 520, ty = 1320 - 20 * 10;
    const tabW = (W - 28 - 12) / 3, target: [number, number] = form ? [X + 300, Y + top + 230] : look >= 0 ? [X + 14 + look * (tabW + 6) + tabW / 2, Y + tabH / 2] : [X + 200, Y + tabH / 2];
    const ang = Math.atan2(target[1] - ty, target[0] - tx) * 180 / Math.PI;
    const scopeOn = t >= seeAt;
    nodes.push(<Telescope key="ts" x={tx} y={gy} u={10} ang={scopeOn ? ang : -20} />);
    if (scopeOn && (look >= 0 || form)) {
      const ex = tx + Math.cos(ang * Math.PI / 180) * 230, ey = ty + 30 + Math.sin(ang * Math.PI / 180) * 230;
      nodes.push(<svg key="beam" width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}><polygon points={`${ex},${ey - 14} ${ex},${ey + 14} ${target[0] + 80},${target[1]} ${target[0] - 80},${target[1]}`} fill={EMBER} opacity={0.18} /></svg>);
    }
    const track: Seg[] = [{ t0: at, t1: seeAt, kind: "hold", to: [gx, gy], mood: "happy", dir: 1 },
      { t0: seeAt, t1: middleAt, kind: "hold", to: [gx, gy], mood: "excited", dir: 1, emote: "none" },
      { t0: middleAt, t1: andAt + 1, kind: "hold", to: [gx, gy], mood: "wide", emote: "exclaim", dir: 1 }];
    nodes.push(<Clawd key="e" t={t} track={track} u={U} uniform="chrome" id="elec" pose={(ps) => { ps.armR = "fwd"; ps.lx = 1; ps.ly = -1; }} />);
    return <>{nodes}</>;
  }
  // split: the form fills itself; hammock off the window's right edge; plunger box wired to the window
  const X = 50, Y = 256, W = 650, H = 560;
  nodes.push(<CrWin key="w" t={t} x={X} y={Y} w={W} h={H} at={andAt} enter="cut" tabs={CR_TABS} active={2} url={t >= done ? URL_DONE : URL_FORM} urlAt={t >= done ? done : undefined} tabH={72} bar={60} tabFont={28} chip={{ at: andAt, text: "Claude" }}>
    {() => <div style={{ position: "absolute", inset: 0, background: "#fff" }}><FormBody t={t} col={586} k={1} typeAt={typeAt} typeEnd={typeEnd} someAt={someAt} doneAt={done} btn={null} doneW={600} /></div>}
  </CrWin>);
  const FL = 815, PX = 830;
  const down = easeK(t, elseAt - 0.04, 0.06);
  nodes.push(<svg key="wire" width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}><path d={`M ${PX - 30} ${FL - 20} C ${760} ${FL}, ${720} ${FL - 60}, ${X + W} ${Y + H - 40}`} fill="none" stroke={t >= elseAt ? EMBER : "#2B3A40"} strokeWidth={8} /></svg>);
  nodes.push(<Plunger key="pl" x={PX} y={FL} u={6} down={down} />);
  if (t >= whilstAt) {
    const e = easeK(t, whilstAt, 0.15), P1 = 705, P2 = 1010, AY = 430, sag = 70, sw = Math.sin((t - whilstAt) * 2.4) * 6;
    const pt = (s: number) => [P1 + (P2 - P1) * s + sw * 4 * s * (1 - s), AY + sag * e * 4 * s * (1 - s)];
    const segs: React.ReactNode[] = [];
    for (let i = 0; i < 20; i++) { const s = i / 19, [x, y] = pt(s), ww = (P2 - P1) / 20 + 1;
      segs.push(<rect key={"a" + i} x={x - ww / 2} y={y - 10} width={ww} height={20} fill={TEAL_D} />, <rect key={"b" + i} x={x - ww / 2} y={y - 5} width={ww} height={10} fill={i % 4 < 2 ? INK : RUST} />); }
    const [mx, my] = pt(0.5); const ps = makePose(t); actPose(ps, "sleep", t - whilstAt, 1, t); ps.rot = -18; ps.seat = 2; ps.emote = undefined;
    nodes.push(<div key="hm" style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, opacity: e }}>
      <svg data-clawd="prop" data-clawd-id="hammock" width={20} height={FL - AY + 10} style={{ position: "absolute", left: P2 - 10, top: AY - 10 }}><rect x={0} y={0} width={20} height={FL - AY + 10} fill="#7A5A3A" /><rect x={0} y={0} width={6} height={FL - AY + 10} fill="#9A7650" /></svg>
      <ClawdSprite x={mx} y={my + 4 * 8} u={8} pose={ps} shadow={false} id="sleeper" />
      <svg data-clawd="prop" data-clawd-id="hammock-net" width={P2 - P1 + 20} height={sag + 40} viewBox={`${P1 - 10} ${AY - 15} ${P2 - P1 + 20} ${sag + 40}`} shapeRendering="crispEdges" style={{ position: "absolute", left: P1 - 10, top: AY - 15 }}>{segs}</svg>
      {[0, 1, 2].map((i) => { const q = ((t - whilstAt) * 0.9 + i / 3) % 1;
        return <div key={i} data-clawd="prop" data-clawd-id="zzz" style={{ position: "absolute", left: mx - 40 + q * 40, top: AY - 80 - q * 70, ...HEAVY, fontSize: 40 + 14 * (2 - i), lineHeight: 1, color: INK, opacity: Math.min(1, (1 - q) * 2.2) * clamp(q * 6), textShadow: `3px 3px 0 ${TEAL_D}` }}>Z</div>; })}
    </div>);
  }
  const track: Seg[] = [{ t0: andAt, t1: elseAt - 0.2, kind: "hold", to: [PX + 90, FL], mood: "smug", dir: -1 },
    { t0: elseAt - 0.2, t1: elseAt, kind: "jump", from: [PX + 90, FL], to: [PX, FL - 86], h: 40 },
    { t0: elseAt, t1: elseAt + 0.12, kind: "hold", to: [PX, FL - 86], pose: "press" },
    { t0: elseAt + 0.12, t1: elseAt + 0.3, kind: "jump", from: [PX, FL - 86], to: [PX + 90, FL], h: 20 },
    { t0: elseAt + 0.3, t1: elseAt + 2, kind: "hold", to: [PX + 90, FL], pose: "fistpump", dir: -1, mood: "excited" }];
  nodes.push(<Clawd key="e" t={t} track={track} u={7} uniform="chrome" id="elec" />);
  return <>{nodes}</>;
};

const CrV4: React.FC<CustomProps> = ({ t, props: p, panel }) => (p.part === "s09" ? <S09 t={t} p={p} /> : <S10 t={t} p={p} panel={panel} />);
export default CrV4;
