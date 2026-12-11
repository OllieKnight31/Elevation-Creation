// Reel 92 s9_secure v3 (clawd9294 c92_, 2026-12-11): option 3, reel 95's comment-to-DM window (copied in idea from
// custom/95/gd_dm.tsx, which is untouched) with the three skill Clawds cheering.
//   "Comment": one clean window (comments sheet), plain Clawd hops onto the round send button. "secure": SECURE types into the
//   field; he STOMPS send (button squashes), the comment posts as "you SECURE" and gets a heart on "I'll".
//   "send": the same window turns into the oliverknzght DM (frame and button stay put); the parcel pops into his raised claws.
//   "you": he hurls it; "all": it lands as the skills message, the three skill Clawds pop up on the message bar one by one
//   (a countable crowd) as their chips light; "three": all four cheer.
// props: at, out, hopAt [t0, t1], typeAt, letterDt, pressAt, postAt, heartAt, swapAt, pickAt, throwAt, landAt, chips [3],
//        pops [3], cheerAt, bg?
import React from "react";
import { CustomProps } from "../../src/Section";
import { TEAL, TEAL_D, RUST, EMBER, INK, HEAVY, BODY } from "../../kit";
import { ClawdSprite, Dust, placeClawd, Seg } from "../_shared/clawd";
import { Avatar, Crate, GREY, LINE, NAME, Ripple, SkillMsg, Trio, ease, interpolate, lin, popT, typedOf } from "./c92_kit";

const WORD = "SECURE";

const C92V3: React.FC<CustomProps> = ({ t, props: p }) => {
  const fade = 1 - lin(t, (p.out ?? 1e9) - 0.12, p.out ?? 1e9, 0, 1);
  const [bx, by, bw, bh] = [50, 250, 980, 570];
  const HEAD = 88, FOOT = 100, FY = bh - FOOT, BAR = by + FY;
  const BTN_R = 38, BTN_CX = bx + bw - 150, BTN_CY = BAR + FOOT / 2;
  const isDm = t >= p.swapAt;
  const sw = lin(t, p.swapAt, p.swapAt + 0.13, 0, 1);
  const typed = t < p.postAt ? typedOf(t, WORD, p.typeAt, p.letterDt) : "";
  const focus = t >= p.at + 0.03 && t < p.postAt;
  const press = t >= p.pressAt && t < p.pressAt + 0.12 ? 1 - Math.abs((t - p.pressAt) / 0.06 - 1) : 0;
  const posted = popT(t, p.postAt, 320, 14);
  const heart = t >= p.heartAt;
  // plain Clawd: hops onto the send button, waits on the typing, stomps it, then throws from it
  const U = 8, TOP: [number, number] = [BTN_CX, BTN_CY - BTN_R];
  const track: Seg[] = [
    { t0: p.hopAt[0], t1: p.hopAt[1], kind: "jump", from: [BTN_CX - 260, BAR], to: TOP, h: 70 },
    { t0: p.hopAt[1], t1: p.pressAt - 0.1, kind: "hold", pose: "tapfoot", to: TOP, dir: -1 },
    { t0: p.pressAt - 0.1, t1: p.pressAt, kind: "jump", from: TOP, to: TOP, h: 40, stomp: true },
    { t0: p.pressAt, t1: p.pickAt, kind: "hold", pose: "fistpump", to: TOP, dir: -1 },
    { t0: p.pickAt, t1: p.landAt, kind: "hold", pose: "idle", to: TOP, mood: "excited" },
    { t0: p.landAt, t1: p.cheerAt, kind: "hold", pose: "idle", to: TOP, mood: "happy" },
    { t0: p.cheerAt, t1: p.cheerAt + 3, kind: "hold", pose: "hooray", to: TOP },
  ];
  const cl = placeClawd(track, t, (q) => [q[0], q[1]]);
  const showHero = t >= p.hopAt[0] - 0.08;
  const fromX = BTN_CX - 260;
  // before the hop he stands on the bar left of the button (on the word "Comment")
  const pre: Seg[] = [{ t0: p.at, t1: p.hopAt[0], kind: "hold", pose: "idle", to: [fromX, BAR], mood: "happy" }];
  const cl0 = t < p.hopAt[0] ? placeClawd(pre, t, (q) => [q[0], q[1]]) : cl;
  const armsUp = t >= p.pickAt && t < p.throwAt, armsFwd = t >= p.throwAt && t < p.throwAt + 0.12;
  // the parcel
  const GW = 150, GH = 96;
  const holdC: [number, number] = [cl.x, cl.y - 21 * U];
  const landC: [number, number] = [142 + 430, 346 + 80];
  let gc = holdC, rot = 0, gs = Math.min(1, popT(t, p.pickAt, 340, 14));
  if (t >= p.throwAt) {
    const f = ease(lin(t, p.throwAt, p.landAt, 0, 1));
    gc = [holdC[0] + (landC[0] - holdC[0]) * f, holdC[1] + (landC[1] - holdC[1]) * f - 70 * Math.sin(Math.PI * f)]; rot = -360 * f; gs = 1;
  }
  const flying = t >= p.pickAt && t < p.landAt;
  // the three skill Clawds pop up on the bar one by one
  const XS = [200, 400, 600];
  const trio = XS.map((x, i) => placeClawd([
    { t0: p.pops[i] - 0.1, t1: p.pops[i], kind: "jump", from: [x, BAR], to: [x, BAR], h: 50 },
    { t0: p.pops[i], t1: p.cheerAt + i * 0.03, kind: "hold", pose: "idle", to: [x, BAR], mood: "excited" },
    { t0: p.cheerAt + i * 0.03, t1: p.cheerAt + 3, kind: "hold", pose: "hooray", to: [x, BAR] },
  ] as Seg[], t, (q) => [q[0], q[1]]));
  const wipe = (k: number) => ({ opacity: k, transform: `translateX(${(1 - k) * (isDm ? 40 : -40)}px)` });

  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, opacity: fade }}>
      <div style={{ position: "absolute", left: 48, top: 240, width: 984, height: 590, borderRadius: 24, overflow: "hidden", background: p.bg ?? TEAL }} />
      <div style={{ position: "absolute", left: bx, top: by, width: bw, height: bh, borderRadius: 30, background: "#fff", overflow: "hidden", boxShadow: "0 16px 34px rgba(0,0,0,0.35)" }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: bw, height: HEAD, borderBottom: `2px solid ${LINE}` }}>
          {!isDm && <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", ...NAME, color: TEAL_D, fontSize: 38, ...wipe(1 - sw) }}>Comments</div>}
          {isDm && (
            <div style={{ position: "absolute", left: 28, top: 0, height: HEAD, display: "flex", alignItems: "center", gap: 18, ...wipe(sw) }}>
              <Avatar s={56} bg={RUST} ch="O" /><div style={{ ...NAME, color: TEAL_D, fontSize: 38 }}>oliverknzght</div>
            </div>
          )}
        </div>
        {!isDm && (
          <div style={{ position: "absolute", left: 0, top: HEAD, width: bw, height: FY - HEAD, ...wipe(1 - sw) }}>
            <div style={{ position: "absolute", left: 28, top: 26, display: "flex", gap: 20, alignItems: "flex-start" }}>
              <Avatar s={64} bg={RUST} ch="O" />
              <div>
                <div style={{ ...NAME, color: TEAL_D, fontSize: 34 }}>oliverknzght</div>
                <div style={{ ...BODY, color: "#33444A", fontSize: 36, marginTop: 6 }}>Comment <span style={{ ...HEAVY, color: RUST }}>SECURE</span> for all three skills</div>
              </div>
            </div>
            {t >= p.postAt && (
              <div style={{ position: "absolute", left: 28, top: 170, width: bw - 56, display: "flex", gap: 20, alignItems: "center",
                transform: `translateY(${(1 - posted) * 120}px) scale(${interpolate(posted, [0, 1], [0.7, 1])})`, transformOrigin: "0% 50%", opacity: Math.min(1, posted * 2) }}>
                <Avatar s={64} bg={TEAL} ch="Y" />
                <div style={{ flex: 1 }}>
                  <div style={{ ...NAME, color: TEAL_D, fontSize: 34 }}>you <span style={{ ...BODY, color: GREY, fontSize: 34 }}>now</span></div>
                  <div style={{ ...HEAVY, color: TEAL_D, fontSize: 60, lineHeight: 1.05, letterSpacing: 1 }}>SECURE</div>
                </div>
                <svg width="52" height="52" viewBox="0 0 24 24" style={{ transform: `scale(${heart ? interpolate(popT(t, p.heartAt, 360, 11), [0, 1], [0.6, 1]) : 1})` }}>
                  <path d="M12 21 L4 13 A4.6 4.6 0 0 1 12 6.5 A4.6 4.6 0 0 1 20 13 Z" fill={heart ? RUST : "none"} stroke={heart ? RUST : GREY} strokeWidth="2" />
                </svg>
              </div>
            )}
          </div>
        )}
        <div style={{ position: "absolute", left: 0, top: FY, width: bw, height: FOOT, borderTop: `2px solid ${LINE}` }}>
          <div style={{ position: "absolute", left: 28, top: (FOOT - 70) / 2, width: BTN_CX - bx - BTN_R - 24 - 28, height: 70, borderRadius: 35, background: "#F4F5F6",
            boxShadow: focus ? `inset 0 0 0 3px ${EMBER}` : `inset 0 0 0 2px ${LINE}`, display: "flex", alignItems: "center", paddingLeft: 28, boxSizing: "border-box" }}>
            {typed ? <span style={{ ...HEAVY, color: TEAL_D, fontSize: 48, letterSpacing: 1 }}>{typed}<span style={{ color: RUST }}>|</span></span>
              : <span style={{ ...BODY, color: GREY, fontSize: 34 }}>{isDm ? "Message..." : "Add a comment..."}{focus && <span style={{ color: RUST, opacity: Math.floor(t * 4) % 2 ? 1 : 0 }}>|</span>}</span>}
          </div>
        </div>
      </div>
      {isDm && <SkillMsg t={t} x={142} y={346} w={860} at={p.landAt} chips={p.chips} />}
      <Ripple t={t} at={p.landAt} x={landC[0]} y={landC[1]} />
      {/* send button in frame px so its squash lines up with the stomp */}
      <div style={{ position: "absolute", left: BTN_CX - BTN_R, top: BTN_CY - BTN_R, width: 2 * BTN_R, height: 2 * BTN_R, borderRadius: BTN_R, background: RUST,
        transform: `scale(${1 - 0.12 * press}, ${1 - 0.22 * press})`, transformOrigin: "50% 100%",
        boxShadow: t >= p.pressAt && t < p.pressAt + 0.25 ? `0 0 0 ${8 * (1 - (t - p.pressAt) / 0.25)}px rgba(244,124,74,0.6)` : "none", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <svg width="40" height="40" viewBox="0 0 24 24"><path d="M3 11 L21 3 L13 21 L11 13 Z" fill={INK} /></svg>
      </div>
      {flying && <Crate cx={gc[0]} by={gc[1] + GH / 2} w={GW} h={GH} rot={rot} sc={gs} label="3" fs={52} />}
      <Trio placed={trio.map((pl, i) => ({ ...pl, visible: t >= p.pops[i] - 0.1 }))} u={7} id="c92v3"
        scale={1} />
      {showHero || t < p.hopAt[0] ? (
        <>
          <Dust track={track} t={t} toBox={(q) => [q[0], q[1]]} u={U} />
          <ClawdSprite x={cl0.x} y={cl0.y} gy={cl0.gy} air={cl0.air} u={U} id="c92v3_hero"
            pose={{ ...cl0.pose, ...(armsUp ? { armL: "up", armR: "up" } : armsFwd ? { armL: "fwd", armR: "fwd" } : {}) }} />
        </>
      ) : null}
    </div>
  );
};
export default C92V3;
