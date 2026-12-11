// Reel 92 s9_secure v4 (clawd9294 c92_, 2026-12-11): Ollie's pick VAULT OPENS, re-staged from INSIDE the vault.
//   "Comment": the camera is inside the dark vault; the three skill Clawds sit on their own crates, locked in (tapfoot, dots);
//   the comment box glows on the wall above. "secure": every typed letter throws one of the door's six bolts back (clack),
//   heads snap round on the first. The send press spins the wheel; "and I'll": the door swings out into daylight, they
//   grab their crates and dash for the light. "send": hard cut (0 f) to the oliverknzght DM; they run in along the message
//   bar, one crate each. "all": each throws its crate into the thread in turn; every landing lights its skill chip.
//   "three": they cheer.
// props: at, out, typeAt, letterDt, sendAt, openAt, openDur, dash [t0, t1], cutAt, run [t0, t1], throws [3], cheerAt, bg?
import React from "react";
import { CustomProps } from "../../src/Section";
import { EMBER, INK } from "../../kit";
import { placeClawd, Seg } from "../_shared/clawd";
import { COSTUME92 } from "./costumes92";
import { CommentBox, Crate, DmFrame, Ripple, SkillMsg, Trio, ease, lin, typedOf } from "./c92_kit";

const WORD = "SECURE";
const COL = [COSTUME92.red.main, COSTUME92.detective.main, COSTUME92.raptor.main];

const C92V4: React.FC<CustomProps> = ({ t, props: p }) => {
  const U = 8;
  const fade = 1 - lin(t, (p.out ?? 1e9) - 0.12, p.out ?? 1e9, 0, 1);
  const dm = t >= p.cutAt;
  const typed = typedOf(t, WORD, p.typeAt, p.letterDt);
  const nT = typed.length;
  const FLOOR = 800, CRH = 70, CRW = 130;
  // inside: door on the right
  const DX = 760, DY = 560, DR = 205;
  const open = ease(lin(t, p.openAt, p.openAt + p.openDur, 0, 1));
  const wheel = ease(lin(t, p.sendAt, p.openAt + 0.05, 0, 1)) * 240;
  const XS_IN = [178, 362, 546];
  const BAR = 774, XS_DM = [300, 520, 740];
  const firstBolt = p.typeAt;
  const inTracks: Seg[][] = XS_IN.map((x, i) => [
    { t0: p.at, t1: firstBolt, kind: "hold", pose: "tapfoot", to: [x, FLOOR - CRH], dir: 1 },
    { t0: firstBolt, t1: p.sendAt, kind: "hold", pose: "idle", to: [x, FLOOR - CRH], mood: "wide", emote: i === 1 ? "exclaim" : "none", emoteAt: firstBolt, emoteDur: 0.2 },
    { t0: p.sendAt, t1: p.dash[0], kind: "hold", pose: "fistpump", to: [x, FLOOR - CRH], dir: 1 },
    { t0: p.dash[0], t1: p.dash[0] + 0.1, kind: "jump", from: [x, FLOOR - CRH], to: [x + 40, FLOOR], h: 30 },
    { t0: p.dash[0] + 0.1, t1: p.dash[1], kind: "run", from: [x + 40, FLOOR], to: [x + 150, FLOOR], mood: "excited" },
  ] as Seg[]);
  const dmTracks: Seg[][] = XS_DM.map((x, i) => [
    { t0: p.cutAt, t1: p.run[1], kind: "run", from: [x - 170, BAR], to: [x, BAR], mood: "excited" },
    { t0: p.run[1], t1: p.throws[i] - 0.06, kind: "hold", pose: "idle", to: [x, BAR], mood: "happy" },
    { t0: p.throws[i] - 0.06, t1: p.throws[i] + 0.04, kind: "hold", pose: "heave", to: [x, BAR], shoves: [p.throws[i] - 0.03], mood: "strain" },
    { t0: p.throws[i] + 0.04, t1: p.cheerAt + i * 0.04, kind: "hold", pose: "idle", to: [x, BAR], mood: "excited" },
    { t0: p.cheerAt + i * 0.04, t1: p.cheerAt + 3, kind: "hold", pose: "hooray", to: [x, BAR] },
  ] as Seg[]);
  const placed = (dm ? dmTracks : inTracks).map((tr) => placeClawd(tr, t, (q) => [q[0], q[1]]));
  // carried crates: on the floor under them until the dash, then overhead; in the DM overhead until each throw
  const crates = placed.map((pl, i) => {
    const overhead = dm ? t < p.throws[i] : t >= p.dash[0];
    if (overhead) {
      pl.pose.armL = pl.pose.armR = "high"; pl.pose.armLy = pl.pose.armRy = 0;
      return { cx: pl.x, by: pl.y + pl.pose.dy * U - 20.5 * U, show: true, fly: 0 };
    }
    if (!dm) return { cx: XS_IN[i], by: FLOOR, show: true, fly: 0 };
    const f = ease(lin(t, p.throws[i], p.throws[i] + 0.08, 0, 1));
    const sx = pl.x, sy = pl.y - 20.5 * U, tx = 330 + i * 250, ty = 470;
    return { cx: sx + (tx - sx) * f, by: sy + (ty - sy) * f - 60 * Math.sin(Math.PI * f), show: f < 1, fly: f };
  });
  const chips = p.throws.map((x: number) => x + 0.08);
  // dash: they shrink a little as they run into the light (away from camera)
  const dashS = dm ? 1 : 1 - 0.25 * ease(lin(t, p.dash[0] + 0.1, p.dash[1], 0, 1));

  const inside = (
    <>
      {/* vault interior: dark wall with shelves of gold, a floor */}
      <div style={{ position: "absolute", left: 48, top: 240, width: 984, height: 590, background: "radial-gradient(circle at 30% 40%, #1E2A3A, #0A1018 75%)" }} />
      {[340, 470].map((y, k) => (
        <div key={k} style={{ position: "absolute", left: 80, top: y, width: 460, height: 10, background: "#2A3546" }}>
          {Array.from({ length: 7 }, (_, j) => <div key={j} style={{ position: "absolute", left: 14 + j * 62, top: -26, width: 44, height: 26, background: "#D9A441", boxShadow: "inset 0 -5px 0 #9C7224" }} />)}
        </div>
      ))}
      <div style={{ position: "absolute", left: 48, top: FLOOR - 4, width: 984, height: 40, background: "#05080C", borderTop: "4px solid #2A3546" }} />
      {/* daylight through the opening */}
      <div style={{ position: "absolute", left: DX - DR, top: DY - DR, width: 2 * DR, height: 2 * DR, borderRadius: "50%", background: `radial-gradient(circle, #FFF3E4, ${EMBER} 80%)`, opacity: open,
        boxShadow: `0 0 ${80 * open}px ${40 * open}px rgba(255,220,180,${0.45 * open})` }} />
      <div style={{ position: "absolute", left: DX - DR - 14, top: DY - DR - 14, width: 2 * DR + 28, height: 2 * DR + 28, borderRadius: "50%", border: "14px solid #3A4656", boxSizing: "border-box" }} />
      {/* the door's back, swinging out on its right hinge */}
      <div style={{ position: "absolute", left: DX - DR, top: DY - DR, width: 2 * DR, height: 2 * DR, perspective: 1400, perspectiveOrigin: "100% 50%" }}>
        <div style={{ position: "absolute", inset: 0, transformOrigin: "100% 50%", transform: `rotateY(${-open * 100}deg)`, borderRadius: "50%",
          background: "radial-gradient(circle at 40% 35%, #9AA5AA, #5E6A6F 70%)", boxShadow: "inset 0 0 0 8px #4A555A" }}>
          {open < 0.55 && Array.from({ length: 6 }, (_, i) => {
            const a = (i / 6) * 360 + 30, back = i < nT ? 1 : 0;
            return <div key={i} style={{ position: "absolute", left: DR - 12, top: DR - 12, width: 24, height: 24, transform: `rotate(${a}deg) translateX(${DR - 60 - 50 * back}px)`, transformOrigin: "12px 12px" }}>
              <div style={{ width: 90, height: 24, borderRadius: 6, background: back ? EMBER : "#E3E8EA", boxShadow: "inset 0 -5px 0 #7F8A8E" }} /></div>;
          })}
          {open < 0.55 && (
            <div style={{ position: "absolute", left: DR - 90, top: DR - 90, width: 180, height: 180, transform: `rotate(${wheel}deg)` }}>
              {[0, 90].map((a) => <div key={a} style={{ position: "absolute", left: 0, top: 80, width: 180, height: 20, borderRadius: 10, background: "#2C3438", transform: `rotate(${a}deg)` }} />)}
              <div style={{ position: "absolute", left: 60, top: 60, width: 60, height: 60, borderRadius: 30, background: "#11181B" }} />
            </div>
          )}
        </div>
      </div>
      <CommentBox t={t} x={110} y={258} w={600} k={0.9} typed={typed} focusAt={p.at + 0.02} sentAt={p.sendAt} op={1 - ease(lin(t, p.sendAt + 0.06, p.sendAt + 0.16, 0, 1))} />
    </>
  );

  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, opacity: fade }}>
      <div style={{ position: "absolute", left: 48, top: 240, width: 984, height: 590, borderRadius: 24, overflow: "hidden", background: p.bg ?? "#0E1726" }}>
        <div style={{ position: "absolute", left: -48, top: -240, width: 1080, height: 1920 }}>
          {!dm && inside}
          {dm && <DmFrame x={50} y={250} w={980} h={570} bar={BAR} />}
          {dm && t >= chips[0] && <SkillMsg t={t} x={142} y={356} w={860} at={chips[0]} chips={chips} />}
          {dm && chips.map((c: number, i: number) => <Ripple key={i} t={t} at={c} x={330 + i * 250} y={440} r0={30} r1={110} />)}
          <Trio placed={placed} u={U} id="c92v4" scale={dashS} origin={[560, FLOOR]}
            pre={!dm ? crates.map((c, i) => !(t >= p.dash[0]) && <Crate key={i} cx={c.cx} by={c.by} w={CRW} h={CRH} color={COL[i]} />) : null}
            post={crates.map((c, i) => c.show && (dm || t >= p.dash[0]) && <Crate key={i} cx={c.cx} by={c.by} w={CRW} h={CRH} color={COL[i]} sc={1 - 0.4 * c.fly} />)} />
        </div>
      </div>
    </div>
  );
};
export default C92V4;
