// cr_tabs (2026-12-11, fix1211, s10 agent): rows 36 to 39, "So it can see the tabs you've opened, the work you're in the
// middle of and get on with jobs in the browser whilst you're doing something else." All in the split panel.
// A rebuilt Chrome window (custom/95/cr_win.tsx) with the staged run's real tabs and real form values (selenium web form:
// a demo name, the claw hammers message, "Two", then "Form submitted / Received!").
//  36  Electrician Clawd raises binoculars on "see"; each tab lights up as his gaze reaches it and lands in the body as a row.
//  37  On "the" the Web form tab opens: the half filled form (name done, message empty). He hops onto Submit; on "middle"
//      the empty message box rings and he gasps (!).
//  38  On "and" the Claude chip appears in the address bar and the message types itself; he watches, smug.
//  39  On "whilst" the window glides right and a plain Clawd is asleep in a hammock (Zzz). The dropdown picks "Two" on
//      "something"; on "else" Electrician stomps Submit and "Received!" lands. The sleeper sleeps through it.
// props: at, seeAt, tabAt [3], theAt, middleAt, andAt, typeAt, typeEnd, whilstAt, someAt, elseAt
import React from "react";
import { interpolate } from "remotion";
import { CustomProps } from "../../src/Section";
import { BODY, HEAVY, INK, RUST, EMBER, TEAL_D, popT } from "../../kit";
import { ClawdSprite, Dust, placeClawd, makePose, actPose, P, Seg } from "../_shared/clawd";
import { presentAt } from "../_shared/rebuiltwin";
import { CrWin, TabIcon, clamp, easeK, ease } from "./cr_win";
import { CR_TABS } from "./cr_plug";

const U = 8;   // fix: 1.6x Electrician
const Y = 256, H = 560, TABH = 72, BAR = 60, TOP = TABH + BAR, BODYH = H - TOP;   // body 428 tall
const PADX = 32;
const WX0 = 90, WW = 900, SD = 0.64, RIGHT_D = 1010;   // window A to C; on "whilst" it shrinks to SD against the right
const FS = 40;                                         // form text
const BTN = { w: 200, h: 66, r: 28, y: 336 };                                       // Submit, right anchored
const FLOOR = 408;
const COL = WW - PADX - BTN.r - BTN.w - 24;   // 616
const MSG = "Please quote 20 claw hammers for next week.";
const ROWS = ["Model Context Protocol", "heygen-com/hyperframes", "Web form"];

const Field: React.FC<{ label: string; y: number; h?: number; focus?: number; children: React.ReactNode }> = ({ label, y, h = 66, focus = 0, children }) => (
  <>
    <div style={{ position: "absolute", left: PADX, top: y - 38, ...BODY, fontSize: 30, color: "#5A6A70" }}>{label}</div>
    <div style={{ position: "absolute", left: PADX, top: y, width: COL, height: h, borderRadius: 12, boxSizing: "border-box", background: "#fff", padding: "0 18px",
      border: `2px solid ${focus > 0.01 ? EMBER : "#C9D2D1"}`, boxShadow: focus > 0.01 ? `0 0 0 ${5 * focus}px rgba(244,124,74,0.3)` : undefined, display: "flex", alignItems: h > 66 ? "flex-start" : "center", paddingTop: h > 66 ? 10 : 0 }}>
      {children}
    </div>
  </>
);

// binoculars over his eyes, drawn on his 1 unit grid (sprite box top-left = x - 15U, y - 22U + dy U)
const Binocs: React.FC<{ x: number; y: number; up: number }> = ({ x, y, up }) => {
  const lift = (1 - up) * 8;
  return (
    <svg data-clawd="prop" data-clawd-id="binocs" width={20 * U} height={8 * U} viewBox={`5 ${7 + lift} 20 8`} shapeRendering="crispEdges"
      style={{ position: "absolute", left: x - 10 * U, top: y - 15 * U + lift * U, opacity: clamp(up * 3) }}>
      <g transform={`translate(0 ${lift})`}>
        <rect x="5" y="7" width="8" height="7" fill="#2B3A40" /><rect x="17" y="7" width="8" height="7" fill="#2B3A40" />
        <rect x="13" y="8" width="4" height="3" fill="#1A262B" />
        <rect x="6" y="8" width="6" height="5" fill={EMBER} /><rect x="18" y="8" width="6" height="5" fill={EMBER} />
        <rect x="7" y="9" width="2" height="2" fill={INK} /><rect x="19" y="9" width="2" height="2" fill={INK} />
        <rect x="5" y="13" width="8" height="1" fill="#1A262B" /><rect x="17" y="13" width="8" height="1" fill="#1A262B" />
      </g>
    </svg>
  );
};

// a plain Clawd asleep in a hammock between two posts (drawing adapted from the shared hammock entrance: sleep only, no flip)
const Hammock: React.FC<{ t: number; at: number; big?: boolean }> = ({ t, at, big }) => {
  if (t < at) return null;
  // split: left of the shrunk window; screen (full1211): a big hammock under the window, in y 860..1336
  const e = popT(t, at, 260, 15), G = big ? 1336 : 816, P1 = big ? 150 : 90, P2 = big ? 790 : 400, AY = big ? 940 : 470, sag = big ? 150 : 110, HU = big ? 14 : 8;
  const sw = Math.sin((t - at) * 2.4) * 10;
  const pt = (s: number) => [P1 + (P2 - P1) * s + sw * 4 * s * (1 - s), AY + sag * 4 * s * (1 - s)];
  const N = 22, segs: React.ReactNode[] = [];
  for (let i = 0; i < N; i++) {
    const s = i / (N - 1), [x, y] = pt(s), ww = (P2 - P1) / N + 1;
    segs.push(<rect key={"a" + i} x={x - ww / 2} y={y - 15} width={ww} height={30} fill={TEAL_D} />);
    segs.push(<rect key={"b" + i} x={x - ww / 2} y={y - 8} width={ww} height={16} fill={i % 4 < 2 ? INK : RUST} />);
  }
  const [mx, my] = pt(0.5);
  const p = makePose(t); actPose(p, "sleep", t - at, 1, t); p.rot = -18 + Math.sin((t - at) * 2.4) * 3; p.seat = 2; p.emote = undefined;
  const sc = Math.min(1, interpolate(e, [0, 1], [0.4, 1]));
  const BX = P1 - 20, BY = AY - 44, BW = P2 - P1 + 40, BH = G - AY + 44;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: `scale(${sc})`, transformOrigin: `${(P1 + P2) / 2}px ${G}px`, opacity: clamp(e * 3) }}>
      <svg data-clawd="prop" data-clawd-id="hammock" width={BW} height={BH} viewBox={`${BX} ${BY} ${BW} ${BH}`} shapeRendering="crispEdges" style={{ position: "absolute", left: BX, top: BY }}>
        {[P1, P2].map((px, k) => <g key={k}><rect x={px - 14} y={AY - 30} width={28} height={G - AY + 30} fill="#7A5A3A" /><rect x={px - 14} y={AY - 30} width={9} height={G - AY + 30} fill="#9A7650" /><rect x={px - 20} y={AY - 44} width={40} height={16} fill="#5E3B20" /></g>)}
        <rect x={P1 - 20} y={G - 10} width={P2 - P1 + 40} height={10} fill="#2B3A40" opacity={0.5} />
      </svg>
      <ClawdSprite x={mx} y={my + 4 * HU} u={HU} pose={p} shadow={false} id="sleeper" />
      {/* a big readable Zzz rising off the sleeper */}
      {[0, 1, 2].map((i) => {
        const q = ((t - at) * 0.9 + i / 3) % 1, sz = (40 + 16 * (2 - i)) * HU / 8;
        return <div key={"z" + i} data-clawd="prop" data-clawd-id="zzz" style={{ position: "absolute", left: big ? mx + 90 + q * 140 + i * 10 : mx + 10 + q * 50 + i * 6, top: big ? AY - 20 - q * 50 : AY - 40 - q * 90, ...HEAVY, fontSize: sz, lineHeight: 1, color: INK, opacity: Math.min(1, (1 - q) * 2.2) * clamp(q * 6),
          textShadow: `3px 3px 0 ${TEAL_D}, -2px -2px 0 ${TEAL_D}, 2px -2px 0 ${TEAL_D}, -2px 2px 0 ${TEAL_D}` }}>Z</div>;
      })}
      <svg data-clawd="prop" data-clawd-id="hammock-net" width={BW} height={BH} viewBox={`${BX} ${BY} ${BW} ${BH}`} shapeRendering="crispEdges" style={{ position: "absolute", left: BX, top: BY }}>
        <g>{segs}</g>
      </svg>
    </div>
  );
};

const CrTabs: React.FC<CustomProps> = ({ t, props: p }) => {
  const big = !!p.screenD;   // full1211: from "whilst" the face drops (screen mode): the window stays, the hammock hangs big below it
  const at: number = p.at, seeAt: number = p.seeAt, tabAt: number[] = p.tabAt, theAt: number = p.theAt, middleAt: number = p.middleAt, andAt: number = p.andAt;
  const typeAt: number = p.typeAt, typeEnd: number = p.typeEnd, whilstAt: number = p.whilstAt, someAt: number = p.someAt, elseAt: number = p.elseAt;
  // window: centred, then on "whilst" it glides right to make room for the hammock
  const k = big ? 0 : easeK(t, whilstAt, 0.28);
  const S = 1 - (1 - SD) * k, DX = (RIGHT_D - (WX0 + WW)) * k, WX = WX0;
  const fr = (x: number, y: number): [number, number] => [WX0 + WW + DX + (x - WX0 - WW) * S, Y + (y - Y) * S];   // window px -> frame px
  const form = t >= theAt + 0.12;                     // the hop swaps the body halfway
  const done = t >= elseAt + 1 / 30;
  const active = t >= theAt ? 2 : 1;
  const lit = (i: number) => { const a = tabAt[i]; if (t < a) return 0; if (t >= theAt) return 0; return t < a + 0.12 ? (t - a) / 0.12 : 0.65 + 0.35 * Math.max(0, 1 - (t - a - 0.12) / 0.3); };
  const url = done ? "selenium.dev/selenium/web/submitted-form.html" : t >= theAt ? "selenium.dev/selenium/web/web-form.html" : "github.com/heygen-com/hyperframes";
  const urlAt = done ? elseAt + 1 / 30 : t >= theAt ? theAt : undefined;
  // Electrician: points are [x from the body's RIGHT edge, y in body px]
  const bx = -(BTN.r + BTN.w / 2), GX = RIGHT_D - (BTN.r + BTN.w / 2) * SD - 22, GY = 802;   // D: the panel floor under Submit
  const track: Seg[] = [
    { t0: at, t1: seeAt, kind: "hold", to: [bx, FLOOR], mood: "happy", dir: -1 },
    { t0: seeAt, t1: theAt, kind: "hold", to: [bx, FLOOR], mood: "neutral" },
    { t0: theAt, t1: theAt + 0.2, kind: "jump", from: [bx, FLOOR], to: [bx, BTN.y], h: 40 },
    { t0: theAt + 0.2, t1: middleAt, kind: "hold", to: [bx, BTN.y], mood: "happy", dir: -1 },
    { t0: middleAt, t1: andAt, kind: "hold", to: [bx, BTN.y], mood: "wide", emote: "exclaim", dir: -1 },
    { t0: andAt, t1: whilstAt, kind: "hold", to: [bx, BTN.y], mood: "smug", dir: -1 },
    ...(big ? [
      { t0: whilstAt, t1: elseAt - 0.22, kind: "hold", to: [bx, BTN.y], mood: "happy", dir: -1 },
      { t0: elseAt - 0.22, t1: elseAt, kind: "jump", from: [bx, BTN.y], to: [bx, BTN.y], h: 46, stomp: true, ant: 0.04 },
      { t0: elseAt, t1: elseAt + 0.07, kind: "hold", to: [bx, BTN.y], pose: "press" },
      { t0: elseAt + 0.07, t1: elseAt + 0.27, kind: "jump", from: [bx, BTN.y], to: [bx, FLOOR], h: 24 },
      { t0: elseAt + 0.27, t1: elseAt + 3, kind: "hold", to: [bx, FLOOR], pose: "hooray", mood: "excited" },
    ] as Seg[] : [
      { t0: whilstAt, t1: whilstAt + 0.3, kind: "jump", from: [bx, BTN.y], to: [GX, GY, "page"], h: 30 },
      { t0: whilstAt + 0.3, t1: elseAt - 0.2, kind: "hold", to: [GX, GY, "page"], mood: "happy", dir: -1 },
      { t0: elseAt - 0.2, t1: elseAt, kind: "jump", from: [GX, GY, "page"], to: [GX, GY, "page"], h: 46, ant: 0.04 },
      { t0: elseAt, t1: elseAt + 3, kind: "hold", to: [GX, GY, "page"], pose: "hooray", mood: "excited" },
      { t0: elseAt - 0.02, t1: elseAt + 0.3, kind: "fx", emote: "exclaim" },
    ] as Seg[]),
  ];
  const toBox = (q: P): [number, number] => (q[2] === "page" ? [q[0], q[1]] : fr(WX + WW + q[0], Y + TOP + q[1]));
  const pl = placeClawd(track, t, toBox);
  // the binoculars: up on "see" until the form opens; his eyes follow the tab being looked at
  const bUp = t >= seeAt && t < theAt ? easeK(t, seeAt, 0.1) : 0;
  if (bUp > 0) {
    pl.pose.armL = "fwd"; pl.pose.armR = "fwd"; pl.pose.mood = "neutral";
    let look = -1; tabAt.forEach((a, i) => { if (t >= a) look = i; });
    pl.pose.lean = look === 2 ? -2 : look >= 0 ? 4 : 0;
  }
  if (t >= middleAt && t < andAt) pl.pose.lx = -1;
  // the sight cone from the binoculars to the tab in view (drawn in body px, under the rows)
  let looking = -1; tabAt.forEach((a, i) => { if (t >= a && t < theAt) looking = i; });
  const tabW = (WW - 28 - 12) / 3, tabCx = (i: number) => 14 + i * (tabW + 6) + tabW / 2;
  const n = t < typeAt ? 0 : Math.min(MSG.length, Math.floor((t - typeAt) / Math.max(0.05, typeEnd - typeAt) * MSG.length + 1e-6));
  const typing = t >= typeAt && n < MSG.length;
  const msgFocus = t >= middleAt && t < typeEnd + 0.15 ? (t < middleAt + 0.08 ? (t - middleAt) / 0.08 : 1) : 0;
  const ddFocus = t >= someAt && t < elseAt ? 1 : 0;
  const pressed = t >= elseAt && t < elseAt + 3 / 30;
  const rE = done ? popT(t, elseAt + 1 / 30, 340, 15) : 0;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
      <Hammock t={t} at={big ? whilstAt : whilstAt + 0.06} big={big} />
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: `translateX(${DX}px) scale(${S})`, transformOrigin: `${WX0 + WW}px ${Y}px` }}>
      <CrWin t={t} x={WX} y={Y} w={WW} h={H} at={at} enter="cut" tabs={CR_TABS} active={active} lit={lit} url={url} urlAt={urlAt} conAt={-1} tabH={TABH} bar={BAR} tabFont={30}
        chip={{ at: andAt, text: "Claude" }} hop={theAt}>
        {(g) => (
          <div style={{ position: "absolute", left: 0, top: 0, width: g.w, height: g.bodyH, background: "#FFFFFF" }}>
            {!form && (
              <>
                {looking >= 0 && (() => {
                  const ex = g.w + bx, ey = FLOOR - 16 * U, tx = tabCx(looking), a = clamp((t - tabAt[looking]) / 0.1);
                  return <svg width={g.w} height={g.bodyH} style={{ position: "absolute", left: 0, top: 0 }}><polygon points={`${ex - 18},${ey} ${ex + 18},${ey} ${tx + 70},0 ${tx - 70},0`} fill={EMBER} opacity={0.16 * a} /></svg>;
                })()}
                <div style={{ position: "absolute", left: PADX, top: 20, ...HEAVY, fontSize: 40, color: TEAL_D }}>Tabs you've opened</div>
                {ROWS.map((r, i) => {
                  const e = popT(t, tabAt[i], 320, 15); if (t < tabAt[i]) return null;
                  return (
                    <div key={i} style={{ position: "absolute", left: PADX, top: 86 + i * 110, width: COL - 4, height: 96, borderRadius: 18, background: "#F3F6F5", display: "flex", alignItems: "center", gap: 16, padding: "0 16px", boxSizing: "border-box",
                      transform: `translateX(${(1 - e) * 40}px)`, opacity: clamp(e * 2), boxShadow: i === looking ? `inset 0 0 0 3px ${EMBER}` : undefined }}>
                      <div style={{ width: 66, height: 66, borderRadius: 33, background: "#16262C", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><TabIcon icon={CR_TABS[i].icon} s={48} set="crrow" /></div>
                      <div style={{ ...BODY, fontSize: 40, color: TEAL_D, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{r}</div>
                    </div>
                  );
                })}
              </>
            )}
            {form && !done && (
              <>
                <Field label="Text input" y={54}><div style={{ ...BODY, fontSize: FS, color: TEAL_D }}>Sam Taylor</div></Field>
                <Field label="Textarea" y={166} h={116} focus={msgFocus}>
                  <div style={{ ...BODY, fontSize: FS, lineHeight: 1.2, color: TEAL_D }}>{MSG.slice(0, n)}
                    {(typing || (msgFocus > 0 && n === 0 && Math.floor(t * 4) % 2 === 0)) && <span style={{ display: "inline-block", width: 3, height: 42, marginLeft: 2, verticalAlign: "-7px", background: TEAL_D }} />}</div>
                </Field>
                <Field label="Dropdown (select)" y={BTN.y} focus={ddFocus}>
                  <div style={{ ...BODY, fontSize: FS, color: t >= someAt ? TEAL_D : "#7D898D", flex: 1, minWidth: 0, whiteSpace: "nowrap", transform: `scale(${t >= someAt && t < someAt + 0.12 ? 1.06 : 1})`, transformOrigin: "0 50%" }}>{t >= someAt ? "Two" : "Open this select menu"}</div>
                  <svg width="22" height="14" viewBox="0 0 22 14"><path d="M2 2 L11 11 L20 2" fill="none" stroke="#5A6A70" strokeWidth="3" /></svg>
                </Field>
                <div style={{ position: "absolute", left: g.w - BTN.r - BTN.w, top: BTN.y, width: BTN.w, height: BTN.h, borderRadius: 14, background: pressed ? "#8E3514" : RUST, display: "flex", alignItems: "center", justifyContent: "center",
                  ...HEAVY, fontSize: 36, color: INK, transform: `scaleY(${pressed ? 0.86 : 1})`, transformOrigin: "50% 100%", boxShadow: pressed ? undefined : "0 5px 0 #7A2E10" }}>Submit</div>
                {msgFocus > 0 && t < middleAt + 0.3 && (() => {
                  const c = (t - middleAt) / 0.3, R = 40 + 60 * (1 - Math.pow(1 - c, 3));
                  return <div style={{ position: "absolute", left: PADX + COL / 2 - R * 2.4, top: 224 - R, width: R * 4.8, height: 2 * R, borderRadius: "50%", border: `6px solid ${EMBER}`, opacity: 1 - c, boxSizing: "border-box" }} />;
                })()}
              </>
            )}
            {done && (
              <>
                <div style={{ position: "absolute", left: PADX, top: 60, ...HEAVY, fontSize: 56, color: TEAL_D, opacity: clamp(rE * 2) }}>Form submitted</div>
                <div style={{ position: "absolute", left: PADX, top: 150, ...HEAVY, fontSize: 96, color: RUST, transform: `scale(${interpolate(rE, [0, 1], [1.9, 1])}) rotate(${-4 * rE}deg)`, transformOrigin: "30% 50%", opacity: clamp(rE * 3) }}>Received!</div>
                {t < elseAt + 0.4 && <div style={{ position: "absolute", left: PADX - 20, top: 140, width: 640 * ease(clamp((t - elseAt) / 0.25)), height: 130, borderRadius: 65, background: "rgba(244,124,74,0.18)", opacity: 1 - clamp((t - elseAt - 0.2) / 0.2) }} />}
              </>
            )}
          </div>
        )}
      </CrWin>
      </div>
      {/* Electrician over the window, unclipped (tools/clawd_bounds.py keeps him inside the panel) */}
      {pl.visible && (
        <>
          <Dust track={track} t={t} toBox={toBox} u={U} />
          <ClawdSprite x={pl.x} y={pl.y} gy={pl.gy} air={pl.air} u={U} pose={pl.pose} uniform="chrome" id="elec" />
          {bUp > 0 && <Binocs x={pl.x} y={pl.y + pl.pose.dy * U} up={bUp} />}
        </>
      )}
    </div>
  );
};
export default CrTabs;
