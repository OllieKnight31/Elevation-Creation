// Reel 92 s9_secure v2 (clawd9294 c92_, 2026-12-11): option 2, PADLOCKED PARCEL. "Comment secure, and I'll send you all three."
//   "Comment": a clean centred comment box over a big parcel with a brass padlock; Detective shines his torch on the lock,
//   Red watches, Raptor sits on the lid. "secure": each typed letter drops into the padlock's combination windows;
//   the send press snaps the shackle shut (flash) and the three fist-pump. "and I'll": they jump in under the parcel and lift it.
//   "send": hard cut (0 f) to the oliverknzght DM; they march in carrying it. "you": they heave it up into the thread.
//   "all": the padlock pops open and the parcel bursts into the message, the three skill chips light; "three": they cheer.
// props: at, out, typeAt, letterDt, sendAt, liftAt [t0, t1], cutAt, march [t0, t1], throwAt, landAt, openAt, chips [3], cheerAt, bg?
import React from "react";
import { CustomProps } from "../../src/Section";
import { TEAL } from "../../kit";
import { placeClawd, Seg } from "../_shared/clawd";
import { CommentBox, Crate, DmFrame, Ripple, SkillMsg, Trio, ease, lin, popT, typedOf } from "./c92_kit";

const WORD = "SECURE";

const C92V2: React.FC<CustomProps> = ({ t, props: p }) => {
  const U = 8;
  const fade = 1 - lin(t, (p.out ?? 1e9) - 0.12, p.out ?? 1e9, 0, 1);
  const dm = t >= p.cutAt;
  const typed = typedOf(t, WORD, p.typeAt, p.letterDt);
  const nT = typed.length;
  // ---- scene A: parcel on the floor ----
  const FLOOR = 790, CW = 470, CH = 250, CX = 540;
  const A_X = [180, 540, 900], A_Y = [FLOOR, FLOOR - CH, FLOOR];         // Detective left (torch on the lock), Raptor on the lid, Red right
  const B_X = [750, 330, 540];                                           // under the parcel
  // order in the Trio is [red, detective, raptor]
  const startX = [A_X[2], A_X[0], A_X[1]], startY = [A_Y[2], A_Y[0], A_Y[1]];
  const BAR = 774;
  const M0 = [200, 390, 580], M1 = [330, 540, 750];
  const tracks: Seg[][] = [0, 1, 2].map((i) => [
    { t0: p.at, t1: p.sendAt + 0.02, kind: "hold", pose: i === 2 ? "sit" : "idle", to: [startX[i], startY[i]], mood: i === 1 ? "smug" : "wide", dir: -1 },
    { t0: p.sendAt + 0.02, t1: p.liftAt[0] - 0.08, kind: "hold", pose: "fistpump", to: [startX[i], startY[i]], dir: i === 0 ? -1 : 1 },
    { t0: p.liftAt[0] - 0.08, t1: p.liftAt[0] + 0.06, kind: "jump", from: [startX[i], startY[i]], to: [B_X[i], FLOOR], h: i === 2 ? 40 : 60 },
    { t0: p.liftAt[0] + 0.06, t1: p.cutAt, kind: "hold", pose: "heave", to: [B_X[i], FLOOR], shoves: [p.liftAt[0] + 0.1], mood: "strain" },
  ] as Seg[]);
  const dmTracks: Seg[][] = [0, 1, 2].map((i) => [
    { t0: p.cutAt, t1: p.march[1], kind: "run", from: [M0[i], BAR], to: [M1[i], BAR], mood: "excited" },
    { t0: p.march[1], t1: p.throwAt, kind: "hold", pose: "heave", to: [M1[i], BAR], shoves: [p.throwAt - 0.04], mood: "strain" },
    { t0: p.throwAt, t1: p.cheerAt + i * 0.04, kind: "hold", pose: "idle", to: [M1[i], BAR], mood: "wide", emote: "exclaim", emoteAt: p.openAt, emoteDur: 0.18 },
    { t0: p.cheerAt + i * 0.04, t1: p.cheerAt + 3, kind: "hold", pose: "hooray", to: [M1[i], BAR] },
  ] as Seg[]);
  const placed = (dm ? dmTracks : tracks).map((tr) => placeClawd(tr, t, (q) => [q[0], q[1]]));
  if (!dm && t < p.sendAt + 0.02) { placed[1].pose.armR = "fwd"; placed[0].pose.lx = -1; }   // torch on the lock, Red looks at it
  if (dm && t < p.march[1]) placed.forEach((pl) => { pl.pose.armL = pl.pose.armR = "high"; pl.pose.armLy = pl.pose.armRy = 0; });
  // padlock state: open (shackle up) until the send press, then snapped shut; pops open again on "all"
  const shut = ease(lin(t, p.sendAt, p.sendAt + 0.06, 0, 1));
  const reopen = ease(lin(t, p.openAt, p.openAt + 0.08, 0, 1));
  const lockOpen = Math.max(0.45 * (1 - shut), reopen);
  const flash = t >= p.sendAt && t < p.sendAt + 0.25 ? 1 - (t - p.sendAt) / 0.25 : 0;
  const lift = ease(lin(t, p.liftAt[0] + 0.06, p.liftAt[1], 0, 1));
  // crate position
  let cx = CX, by = FLOOR, w = CW, h = CH, ls = 0.9, rot = 0, sc = 1;
  if (!dm) {
    const mid = placed[1];
    const carryBy = FLOOR - 20.5 * U + (mid.pose.dy ?? 0) * U;
    by = FLOOR + (carryBy - FLOOR) * lift;
  } else {
    w = 380; h = 200; ls = 0.7;
    const mid = placed[1];
    const carryBy = mid.y + mid.pose.dy * U - 20.5 * U;
    cx = (placed[0].x + placed[2].x) / 2; by = carryBy;
    if (t >= p.throwAt) {
      const f = ease(lin(t, p.throwAt, p.landAt, 0, 1));
      const tx = 300, ty = 520;
      cx = cx + (tx - cx) * f; by = carryBy + (ty - carryBy) * f - 80 * Math.sin(Math.PI * f); sc = 1 - 0.45 * f; rot = -8 * Math.sin(Math.PI * f);
    }
  }
  const burst = t >= p.openAt + 0.06;
  const boxOut = ease(lin(t, p.sendAt + 0.06, p.sendAt + 0.18, 0, 1));
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, opacity: fade }}>
      <div style={{ position: "absolute", left: 48, top: 240, width: 984, height: 590, borderRadius: 24, overflow: "hidden", background: p.bg ?? TEAL }}>
        <div style={{ position: "absolute", left: -48, top: -240, width: 1080, height: 1920 }}>
          {!dm && <div style={{ position: "absolute", left: 48, top: FLOOR - 4, width: 984, height: 44, background: "rgba(0,0,0,0.28)", borderTop: "4px solid rgba(255,255,255,0.18)" }} />}
          {dm && <DmFrame x={50} y={250} w={980} h={570} bar={BAR} />}
          {dm && <SkillMsg t={t} x={142} y={356} w={860} at={p.openAt + 0.06} chips={p.chips} />}
          {dm && <Ripple t={t} at={p.openAt + 0.06} x={572} y={435} />}
          {!burst && <Crate cx={cx} by={by} w={w} h={h} rot={rot} sc={sc} lock={{ slots: typed, open: lockOpen, flash, s: ls }} />}
          <Trio placed={placed} u={U} id="c92v2" />
          {!dm && boxOut < 1 && (
            <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: `translateY(${-boxOut * 40}px)`, opacity: 1 - boxOut }}>
              <CommentBox t={t} x={150} y={262} w={780} typed={typed} focusAt={p.at + 0.02} sentAt={p.sendAt} />
            </div>
          )}
          {/* each typed letter pops as it lands in its window */}
          {!dm && nT > 0 && t < p.sendAt + 0.1 && (() => {
            const lt = p.typeAt + (nT - 1) * p.letterDt, k = popT(t, lt, 460, 13);
            return k < 0.98 ? <Ripple t={t} at={lt} x={540 - 2.5 * 34 * 0.9 + (nT - 1) * 34 * 0.9} y={FLOOR - CH * 0.44} r0={10} r1={50} /> : null;
          })()}
        </div>
      </div>
    </div>
  );
};
export default C92V2;
