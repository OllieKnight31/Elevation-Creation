// Reel 92 s9_secure v5 (clawd9294 c92_, 2026-12-11): remix, fresh word-play PNEUMATIC TUBE. Screen mode for the launch,
// split for the final DM words.
//   "Comment": full screen; the three skill Clawds wait packed in a glass mail capsule under a suction funnel; a clean comment
//   box sits low (clear of the button column). "secure": every typed letter is stamped onto the capsule's brass plate; the
//   send press clamps the end caps shut (secure). "and I'll": the funnel sucks, the capsule wobbles, lifts and THOOMPs up the
//   tube. "send": hard cut (0 f) to the split oliverknzght DM; the capsule shoots out of a pipe into the thread and lands on
//   the message bar on "you". "all": the caps pop off, the trio springs out and the skills message lands, chips light;
//   "three": they cheer.
// props: at, out, typeAt, letterDt, sendAt, suck [t0, t1], cutAt, drop [t0, t1], popAt, chips [3], cheerAt, bg?
import React from "react";
import { CustomProps } from "../../src/Section";
import { EMBER, HEAVY, INK } from "../../kit";
import { placeClawd, Seg } from "../_shared/clawd";
import { BRASS, BRASS_D, CommentBox, DmFrame, Ripple, SkillMsg, Trio, ease, lin, popT, typedOf, interpolate } from "./c92_kit";

const WORD = "SECURE";

const Capsule: React.FC<{ cx: number; cy: number; w: number; h: number; plate?: string; shut: number; flash?: number; open?: number; front?: boolean; rot?: number }> =
  ({ cx, cy, w, h, plate, shut, flash = 0, open = 0, front = false, rot = 0 }) => {
  const cap = h * 0.5;
  return (
    <div data-clawd="prop" style={{ position: "absolute", left: cx - w / 2, top: cy - h / 2, width: w, height: h, transform: `rotate(${rot}deg)` }}>
      {!front && <div style={{ position: "absolute", left: cap * 0.6, top: 0, width: w - cap * 1.2, height: h, background: "rgba(200,235,245,0.18)", borderTop: "4px solid rgba(255,255,255,0.55)", borderBottom: "4px solid rgba(255,255,255,0.35)" }} />}
      {front && (
        <>
          <div style={{ position: "absolute", left: cap * 0.6 + 20, top: 12, width: w * 0.35, height: 10, borderRadius: 5, background: "rgba(255,255,255,0.55)" }} />
          {[0, 1].map((s) => (
            <div key={s} style={{ position: "absolute", left: s ? w - cap + (1 - shut) * 30 + open * 140 : -(1 - shut) * 30 - open * 140, top: 0, width: cap, height: h,
              borderRadius: s ? `0 ${h / 2}px ${h / 2}px 0` : `${h / 2}px 0 0 ${h / 2}px`, background: `linear-gradient(180deg, ${BRASS}, ${BRASS_D})`,
              boxShadow: `inset 0 -8px 0 rgba(0,0,0,0.2), 0 0 0 ${10 * flash}px rgba(244,124,74,${0.6 * flash})`, opacity: 1 - open,
              transform: open ? `rotate(${(s ? 1 : -1) * 40 * open}deg)` : undefined }} />
          ))}
          {plate !== undefined && (
            <div style={{ position: "absolute", left: w / 2 - 170, top: -64, width: 340, height: 60, borderRadius: 10, background: `linear-gradient(180deg, ${BRASS}, ${BRASS_D})`, display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
              {Array.from({ length: 6 }, (_, i) => <div key={i} style={{ width: 44, height: 46, borderRadius: 6, background: "#2A2216", ...HEAVY, color: EMBER, fontSize: 40, lineHeight: "46px", textAlign: "center" }}>{plate[i] ?? ""}</div>)}
            </div>
          )}
        </>
      )}
    </div>
  );
};

const C92V5: React.FC<CustomProps> = ({ t, props: p }) => {
  const fade = 1 - lin(t, (p.out ?? 1e9) - 0.12, p.out ?? 1e9, 0, 1);
  const dm = t >= p.cutAt;
  const typed = typedOf(t, WORD, p.typeAt, p.letterDt);
  const shut = ease(lin(t, p.sendAt, p.sendAt + 0.06, 0, 1));
  const flash = t >= p.sendAt && t < p.sendAt + 0.25 ? 1 - (t - p.sendAt) / 0.25 : 0;
  // ---- screen scene geometry ----
  const U1 = 9, CAPW = 950, CAPH = 340, FUN_Y = 560, CY = 850;
  const suckP = ease(lin(t, p.suck[0] + 0.08, p.suck[1], 0, 1));
  const wob = t >= p.suck[0] && t < p.suck[0] + 0.1 ? Math.sin((t - p.suck[0]) * 90) * 4 : 0;
  const capCy = CY + (FUN_Y - CY) * suckP, capS = 1 - 0.55 * suckP;
  const xsIn = [345, 540, 735];
  // ---- DM geometry ----
  const BAR = 774, U2 = 8, CW2 = 760, CH2 = 240;
  const dropP = ease(lin(t, p.drop[0], p.drop[1], 0, 1));
  const capCy2 = 300 + (BAR - CH2 / 2 - 300) * dropP;
  const landSq = t >= p.drop[1] ? Math.max(0, Math.exp(-(t - p.drop[1]) * 14) * Math.cos((t - p.drop[1]) * 40)) : 0;
  const popped = t >= p.popAt;
  const openK = ease(lin(t, p.popAt, p.popAt + 0.1, 0, 1));
  const xsCap2 = [370, 540, 710], xsOut = [300, 540, 780];
  const tracks: Seg[][] = [0, 1, 2].map((i) => dm ? [
    { t0: p.cutAt, t1: p.popAt, kind: "hold", pose: "idle", to: [xsCap2[i], capCy2 + CH2 / 2 - 16], mood: "excited" },
    { t0: p.popAt, t1: p.popAt + 0.12, kind: "jump", from: [xsCap2[i], BAR - 16], to: [xsOut[i], BAR], h: 70 },
    { t0: p.popAt + 0.12, t1: p.cheerAt + i * 0.04, kind: "hold", pose: "idle", to: [xsOut[i], BAR], mood: "excited" },
    { t0: p.cheerAt + i * 0.04, t1: p.cheerAt + 3, kind: "hold", pose: "hooray", to: [xsOut[i], BAR] },
  ] : [
    { t0: p.at, t1: p.typeAt, kind: "hold", pose: "idle", to: [xsIn[i], CY + CAPH / 2 - 24], mood: "happy" },
    { t0: p.typeAt, t1: p.sendAt, kind: "hold", pose: "idle", to: [xsIn[i], CY + CAPH / 2 - 24], mood: "wide" },
    { t0: p.sendAt, t1: p.suck[0], kind: "hold", pose: "fistpump", to: [xsIn[i], CY + CAPH / 2 - 24], dir: i === 0 ? -1 : 1 },
    { t0: p.suck[0], t1: p.cutAt, kind: "hold", pose: "idle", to: [xsIn[i], CY + CAPH / 2 - 24], mood: "wide", emote: "sweat" },
  ] as Seg[]);
  const placed = tracks.map((tr) => placeClawd(tr, t, (q) => [q[0], q[1]]));
  if (!dm) placed.forEach((pl) => { pl.pose.lx = 0; pl.pose.ly = -1; });   // looking up at the plate / funnel
  if (dm && !popped) placed.forEach((pl) => { pl.y = capCy2 + CH2 / 2 - 16; pl.gy = pl.y; });

  const screen = (
    <>
      <div style={{ position: "absolute", left: 35, top: 220, width: 1010, height: 1250, background: "radial-gradient(circle at 50% 40%, #33393D, #1B1F22 80%)" }} />
      <div style={{ position: "absolute", left: 35, top: 1340, width: 1010, height: 130, background: "#121517", borderTop: "4px solid #3B4247" }} />
      {/* cradle */}
      <div style={{ position: "absolute", left: 200, top: CY + CAPH / 2 + 6, width: 680, height: 40, borderRadius: 10, background: "#3B4247" }} />
      {/* the suction tube and funnel */}
      <div style={{ position: "absolute", left: 450, top: 220, width: 180, height: FUN_Y - 220 - 40, background: "linear-gradient(90deg, #8C979B, #C9D0D3 45%, #6B777B)" }} />
      <div style={{ position: "absolute", left: 300, top: FUN_Y - 60, width: 480, height: 70, clipPath: "polygon(30% 0, 70% 0, 100% 100%, 0 100%)", background: "linear-gradient(90deg, #8C979B, #DDE3E5 45%, #6B777B)" }} />
      {t >= p.suck[0] && t < p.cutAt && [0, 1, 2, 3].map((k) => {
        const ph = ((t - p.suck[0]) * 5 + k / 4) % 1;
        return <div key={k} style={{ position: "absolute", left: 300 + 60 * ph, top: FUN_Y + 20 + 260 * (1 - ph), width: 480 - 120 * ph, height: 4, background: "rgba(255,255,255,0.35)" }} />;
      })}
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: `translateY(${capCy - CY}px) scale(${capS}) rotate(${wob}deg)`, transformOrigin: `540px ${CY}px` }}>
        <Capsule cx={540} cy={CY} w={CAPW} h={CAPH} shut={shut} />
        <Trio placed={placed} u={U1} id="c92v5" />
        <Capsule cx={540} cy={CY} w={CAPW} h={CAPH} shut={shut} flash={flash} front plate={typed} />
      </div>
      <CommentBox t={t} x={144} y={1170} w={720} k={1.1} typed={typed} focusAt={p.at + 0.02} sentAt={p.sendAt} op={1 - ease(lin(t, p.sendAt + 0.06, p.sendAt + 0.16, 0, 1))} />
    </>
  );
  const dmScene = (
    <>
      <DmFrame x={50} y={250} w={980} h={570} bar={BAR} />
      {/* pipe outlet at the top right of the thread */}
      <div style={{ position: "absolute", left: 750, top: 250, width: 100, height: 60, background: "linear-gradient(90deg, #8C979B, #C9D0D3 45%, #6B777B)", borderRadius: "0 0 10px 10px" }} />
      <SkillMsg t={t} x={142} y={346} w={760} at={p.popAt + 0.04} chips={p.chips} />
      <Ripple t={t} at={p.popAt} x={540} y={BAR - CH2 / 2} r0={60} r1={220} />
      {t < p.popAt + 0.1 && (
        <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920,
          transform: `translate(${(800 - 540) * (1 - dropP)}px, 0px) scale(${(0.4 + 0.6 * dropP) * (1 + 0.06 * landSq)}, ${(0.5 + 0.5 * dropP) * (1 - 0.1 * landSq)})`, transformOrigin: `540px ${capCy2 + CH2 / 2}px` }}>
          <Capsule cx={540} cy={capCy2} w={CW2} h={CH2} shut={1} open={openK} />
          {!popped && <Trio placed={placed} u={U2} id="c92v5d" />}
          <Capsule cx={540} cy={capCy2} w={CW2} h={CH2} shut={1} open={openK} front />
        </div>
      )}
      {popped && <Trio placed={placed} u={U2} id="c92v5d" />}
    </>
  );
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, opacity: fade }}>
      {!dm ? (
        <div style={{ position: "absolute", left: 35, top: 220, width: 1010, height: 1250, borderRadius: 24, overflow: "hidden" }}>
          <div style={{ position: "absolute", left: -35, top: -220, width: 1080, height: 1920 }}>{screen}</div>
        </div>
      ) : (
        <div style={{ position: "absolute", left: 48, top: 240, width: 984, height: 590, borderRadius: 24, overflow: "hidden", background: p.bg ?? "#23272A" }}>
          <div style={{ position: "absolute", left: -48, top: -240, width: 1080, height: 1920 }}>{dmScene}</div>
        </div>
      )}
    </div>
  );
};
export default C92V5;
