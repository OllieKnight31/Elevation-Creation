// u94_v2_mailbox (2026-12-11, clawd1211 v2/v5, reel 94 s11_cta; split panel): "comment CLEAN and I'll DM you the full guide and the
// exact prompt to paste in, and follow me for more AI tips". MAILBOX. A comment card sits top left; CLEAN types into it on "clean".
// On "and" Clawd stomps, the card folds into an envelope and flies into the DMs mailbox on the right. On "DM" the mailbox flag
// flips up and a "DM from oliverknzght" tag pops over it. The mailbox door bangs open and THE FULL GUIDE lands on "guide", the
// EXACT PROMPT card on "prompt"; Copy turns to Copied on "paste". A Follow button drops in over him on "DM"; he jumps and
// head-bumps it on "follow" (it turns to Following) and hoorays.
// props: at, commentAt, typeAt, pressAt, swapAt, land [2], pasteAt, jumpAt, hitAt, jumpEnd
import React from "react";
import { interpolate } from "remotion";
import { CustomProps } from "../../src/Section";
import { popT, HEAVY, BODY, INK, RUST, EMBER, TEAL_D } from "../../kit";
import { ClawdSprite, Dust, placeClawd, P, Seg } from "../_shared/clawd";
import { Room, FEET, ramp, easeOut } from "./u94_room";

const U = 9, CX = 520;
const CARD = { x: 70, y: 262, w: 520, h: 116 };
const BOX = { x: 700, y: 452, w: 250, h: 170 };          // mailbox body; post below to the floor
const SLOT: [number, number] = [BOX.x + BOX.w / 2, BOX.y + 40];
const DEST = [{ x: 70, y: 420, w: 300, h: 160 }, { x: 70, y: 600, w: 300, h: 160 }];
const FOL = { x: CX - 115, y: 386, w: 230, h: 66 };

const U94Mailbox: React.FC<CustomProps> = ({ t, props: p }) => {
  const en = popT(t, p.at, 300, 16);
  const typed = "CLEAN".slice(0, Math.max(0, Math.min(5, Math.floor((t - p.typeAt) * 30) + 1)));
  const post = easeOut(ramp(t, p.pressAt + 0.04, 0.26));                 // card -> envelope -> slot
  const fold = ramp(t, p.pressAt, 0.08);
  const flag = easeOut(ramp(t, p.swapAt, 0.12));
  const tagE = popT(t, p.swapAt, 340, 13);
  const door = Math.max(ramp(t, p.land[0] - 0.2, 0.06) * (1 - ramp(t, p.land[0] + 0.1, 0.1)), ramp(t, p.land[1] - 0.2, 0.06) * (1 - ramp(t, p.land[1] + 0.1, 0.1)));
  const following = t >= p.hitAt;
  const fE = popT(t, p.swapAt + 0.1, 340, 13);
  const bump = t >= p.hitAt && t < p.hitAt + 0.15 ? Math.sin(Math.PI * (t - p.hitAt) / 0.15) : 0;
  const toBox = (q: P): [number, number] => [q[0], q[1]];
  const track: Seg[] = [
    { t0: p.at, t1: p.commentAt, kind: "hold", to: [CX, FEET], mood: "happy", dir: -1 },
    { t0: p.commentAt, t1: p.pressAt - 0.2, kind: "hold", to: [CX, FEET], mood: "excited", dir: -1 },
    { t0: p.pressAt - 0.2, t1: p.pressAt, kind: "jump", from: [CX, FEET], to: [CX, FEET], h: 90, stomp: true },
    { t0: p.pressAt, t1: p.swapAt, kind: "hold", to: [CX, FEET], mood: "excited", dir: 1 },
    { t0: p.swapAt, t1: p.land[0] - 0.2, kind: "hold", to: [CX, FEET], mood: "wide", emote: "exclaim", dir: 1 },
    { t0: p.land[0] - 0.2, t1: p.pasteAt, kind: "hold", to: [CX, FEET], pose: "fistpump", dir: -1 },
    { t0: p.pasteAt, t1: p.jumpAt, kind: "hold", to: [CX, FEET], mood: "happy", dir: -1 },
    { t0: p.jumpAt, t1: p.jumpEnd, kind: "jump", from: [CX, FEET], to: [CX, FEET], h: 200 },
    { t0: p.jumpEnd, t1: p.jumpEnd + 3, kind: "hold", to: [CX, FEET], pose: "hooray", emote: "hearts" },
  ];
  const cl = placeClawd(track, t, toBox);
  const pose = { ...cl.pose };
  if (t >= p.jumpAt && t < p.jumpEnd) { pose.armL = "up"; pose.armR = "up"; }
  // the comment card, then the envelope in flight
  const cx = CARD.x + CARD.w / 2 + (SLOT[0] - CARD.x - CARD.w / 2) * post, cy = CARD.y + CARD.h / 2 + (SLOT[1] - CARD.y - CARD.h / 2) * post - 160 * Math.sin(Math.PI * post);
  const cardS = 1 - 0.7 * fold - 0.15 * post;
  const Doc = (i: number) => {
    const at = p.land[i] - 0.17; if (t < at) return null;
    const d = DEST[i], k = easeOut(ramp(t, at, 0.17));
    const x0 = BOX.x + 20, y0 = BOX.y + 40;
    const x = x0 + (d.x - x0) * k, y = y0 + (d.y - y0) * k - 140 * Math.sin(Math.PI * k), s = 0.3 + 0.7 * k;
    const copied = t >= p.pasteAt;
    return (
      <div style={{ position: "absolute", left: x, top: y, width: d.w, height: d.h, borderRadius: 18, background: i === 0 ? RUST : INK, transform: `scale(${s}) rotate(${(1 - k) * -30}deg)`, transformOrigin: "0 0",
        boxShadow: "0 10px 22px rgba(0,0,0,0.4)", padding: "16px 20px", boxSizing: "border-box" }}>
        <div style={{ ...HEAVY, fontSize: 40, color: i === 0 ? INK : TEAL_D, lineHeight: 1.02, letterSpacing: 0 }}>{i === 0 ? <>THE FULL<br />GUIDE</> : <>EXACT<br />PROMPT</>}</div>
        {i === 0 ? (
          <div style={{ position: "absolute", right: 18, bottom: 16, width: 70, height: 10, borderRadius: 5, background: "rgba(255,255,255,0.55)", boxShadow: "0 -18px 0 rgba(255,255,255,0.4), 0 -36px 0 rgba(255,255,255,0.3)" }} />
        ) : (
          <div style={{ position: "absolute", right: 16, bottom: 16, height: 46, padding: "0 16px", borderRadius: 23, background: copied ? EMBER : TEAL_D, display: "flex", alignItems: "center",
            ...BODY, fontWeight: 800, fontSize: 28, color: INK, transform: `scale(${copied ? interpolate(popT(t, p.pasteAt, 360, 12), [0, 1], [1.3, 1]) : 1})` }}>{copied ? "Copied" : "Copy"}</div>
        )}
      </div>
    );
  };
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, opacity: Math.min(1, en * 2.5) }}>
      <Room />
      {/* mailbox: post, body, door, flag, DMs label */}
      <div style={{ position: "absolute", left: SLOT[0] - 14, top: BOX.y + BOX.h, width: 28, height: FEET - BOX.y - BOX.h - 30, background: "#5A341E" }} />
      <div style={{ position: "absolute", left: BOX.x, top: BOX.y, width: BOX.w, height: BOX.h, borderRadius: "90px 90px 12px 12px", background: TEAL_D, border: `6px solid ${INK}`, boxSizing: "border-box", boxShadow: "0 12px 24px rgba(0,0,0,0.45)" }}>
        <div style={{ position: "absolute", left: BOX.w / 2 - 70, top: 28, width: 140, height: 14, borderRadius: 7, background: "#05080A" }} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 78, textAlign: "center", ...BODY, fontWeight: 900, fontSize: 54, color: INK, lineHeight: 1 }}>DMs</div>
      </div>
      {door > 0 && <div style={{ position: "absolute", left: BOX.x - 6 - 60 * door, top: BOX.y + 40, width: 20 + 50 * door, height: BOX.h - 40, background: "#0B1A20", borderRadius: 8 }} />}
      <div style={{ position: "absolute", left: BOX.x + BOX.w - 4, top: BOX.y + 60, width: 1, height: 1, transform: `rotate(${-90 * flag}deg)`, transformOrigin: "0 0" }}>
        <div style={{ position: "absolute", left: 0, top: -6, width: 90, height: 12, background: "#2B2B2B" }} />
        <div style={{ position: "absolute", left: 60, top: -6, width: 34, height: 40, background: RUST }} />
      </div>
      {t >= p.swapAt && (
        <div style={{ position: "absolute", left: 640, top: 270, width: 370, height: 100, borderRadius: 20, background: INK, display: "flex", alignItems: "center", gap: 14, padding: "0 18px", boxSizing: "border-box",
          transform: `scale(${interpolate(tagE, [0, 1], [0.3, 1])})`, transformOrigin: "50% 100%", boxShadow: "0 10px 22px rgba(0,0,0,0.4)" }}>
          <div style={{ width: 60, height: 60, borderRadius: 30, background: RUST, display: "flex", alignItems: "center", justifyContent: "center", ...HEAVY, fontSize: 30, color: INK }}>O</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <div style={{ ...BODY, fontWeight: 700, fontSize: 24, color: "#5E6B6E", lineHeight: 1 }}>DM from</div>
            <div style={{ ...BODY, fontWeight: 800, fontSize: 34, color: TEAL_D, lineHeight: 1 }}>oliverknzght</div>
          </div>
        </div>
      )}
      {/* comment card / envelope */}
      {t < p.pressAt + 0.32 && (
        <div style={{ position: "absolute", left: cx - CARD.w / 2, top: cy - CARD.h / 2, width: CARD.w, height: CARD.h, borderRadius: 22, background: fold > 0.5 ? "#F1E6D2" : INK,
          transform: `scale(${cardS}) rotate(${-14 * post}deg)`, boxShadow: "0 10px 22px rgba(0,0,0,0.4)", display: "flex", alignItems: "center", gap: 16, padding: "0 20px", boxSizing: "border-box", overflow: "hidden" }}>
          {fold > 0.5 ? (
            <svg width={CARD.w} height={CARD.h} style={{ position: "absolute", left: 0, top: 0 }}><path d={`M0 0 L${CARD.w / 2} ${CARD.h * 0.62} L${CARD.w} 0`} fill="none" stroke="#B9A88A" strokeWidth={8} /></svg>
          ) : (
            <>
              <div style={{ width: 64, height: 64, borderRadius: 32, background: "#9AA6A4", flex: "0 0 auto" }} />
              <div style={{ flex: 1, height: 70, borderRadius: 35, border: "3px solid #C5CDCC", display: "flex", alignItems: "center", padding: "0 22px", ...HEAVY, fontSize: 46, color: TEAL_D, letterSpacing: 1 }}>
                {t >= p.typeAt ? typed : <span style={{ ...BODY, fontWeight: 600, fontSize: 30, color: "#8A9694" }}>Add a comment</span>}
              </div>
              <div style={{ ...BODY, fontWeight: 800, fontSize: 30, color: t >= p.typeAt + 0.15 ? RUST : "#A9B3B2" }}>Post</div>
            </>
          )}
        </div>
      )}
      {Doc(0)}{Doc(1)}
      {/* Follow button over his head */}
      {t >= p.swapAt + 0.1 && (
        <div style={{ position: "absolute", left: FOL.x, top: FOL.y - 18 * bump, width: FOL.w, height: FOL.h, borderRadius: 16, background: following ? INK : "#3F7DE0", border: following ? `4px solid ${TEAL_D}` : "none", boxSizing: "border-box",
          display: "flex", alignItems: "center", justifyContent: "center", ...BODY, fontWeight: 800, fontSize: 34, color: following ? TEAL_D : "#FFFFFF",
          transform: `scale(${interpolate(fE, [0, 1], [0.3, 1]) * (1 + 0.12 * bump)})`, boxShadow: "0 8px 18px rgba(0,0,0,0.4)" }}>{following ? "Following" : "Follow"}</div>
      )}
      <Dust track={track} t={t} toBox={toBox} u={U} />
      {cl.visible && <ClawdSprite x={cl.x} y={cl.y} gy={cl.gy} air={cl.air} u={U} pose={pose} id="u94_mailbox" />}
    </div>
  );
};
export default U94Mailbox;
