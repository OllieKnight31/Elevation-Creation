// Reel 92 s9_secure (2026-12-11, clawd9294 c92_): "Comment secure, and I'll send you all three." Ollie's pick VAULT OPENS.
// Ideas taken from custom/95/gd_dm.tsx (copied, that file is untouched):
//   1. a clean centred comment box under a round steel vault door; typing SECURE is the combination: every letter pops in the
//      dial centre and turns the dial (click per letter); the send press throws the bolts and the lock light glows;
//   2. the door swings open on "and I'll"; the three skill Clawds (Red in a red uniform, Detective in a trench coat with a
//      torch, Raptor in a green dino hood) march out carrying the three skills as one parcel;
//   3. the camera pans to a clean DM window (oliverknzght thread) on "send"; they hop onto the message bar on "you", heave the
//      parcel up, it lands as a message on "all" (three skill chips light in turn) and they cheer on "three".
// Costumes come from custom/92/costumes92.tsx (shared by every reel 92 section). No real
// Instagram capture is used.
// props: at, out, typeAt, letterDt, sendAt, openAt, openDur, emerge [t0, t1], pan [t0, t1], hop [t0, t1], heaveAt, throwAt,
//        landAt, chips [t, t, t], cheerAt, xs [x, x, x], u
import React from "react";
import { interpolate } from "remotion";
import { CustomProps } from "../../src/Section";
import { lin, popT, EMBER, INK, TEAL_D, TEAL, RUST, HEAVY, BODY } from "../../kit";
import { ClawdSprite, placeClawd, Seg } from "../_shared/clawd";
import { Costume92, COSTUME92 } from "./costumes92";

const ease = (p: number) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
const GREY = "#737D81", LINE = "#E3E6E7";
const NAME: React.CSSProperties = { ...HEAVY, textTransform: "none", letterSpacing: 0 };
const WORD = "SECURE";
const BOX = "#C89A5E", BOX_D = "#9C7440", TAPE = "#E8D3A8";
const SKILLS = [COSTUME92.red, COSTUME92.detective, COSTUME92.raptor].map((k) => ({ name: k.name, c: k.main }));


const Avatar: React.FC<{ s: number; bg: string; ch: string }> = ({ s, bg, ch }) => (
  <div style={{ width: s, height: s, borderRadius: s / 2, background: bg, color: INK, ...HEAVY, fontSize: s * 0.48, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{ch}</div>
);

// the parcel: three skills in one box (frame px, centre cx, bottom by)
const Parcel: React.FC<{ cx: number; by: number; w: number; h: number; rot?: number; sc?: number; op?: number; fs?: number }> = ({ cx, by, w, h, rot = 0, sc = 1, op = 1, fs = 40 }) => (
  <div data-clawd="prop" style={{ position: "absolute", left: cx - w / 2, top: by - h, width: w, height: h, background: BOX, borderRadius: 6, boxShadow: `inset 0 -8px 0 ${BOX_D}, 0 10px 18px rgba(0,0,0,0.3)`,
    transform: `rotate(${rot}deg) scale(${sc})`, opacity: op, display: "flex", alignItems: "center", justifyContent: "center" }}>
    <div style={{ position: "absolute", left: w / 2 - 14, top: 0, width: 28, height: h - 8, background: TAPE, opacity: 0.85 }} />
    <div style={{ position: "relative", padding: "4px 16px", background: INK, borderRadius: 6, ...HEAVY, color: TEAL_D, fontSize: fs, lineHeight: 1 }}>3 SKILLS</div>
  </div>
);

const C92Vault: React.FC<CustomProps> = ({ t, props: p }) => {
  // geometry: "screen" (face dropped, PANELS.screen 35..1045 x 220..1470) for the vault until cutAt, then a 0 f hard cut to
  // the split DM; otherwise split throughout with the pan
  const scr = p.vaultMode === "screen" && t < (p.cutAt ?? 1e9);
  const U = scr ? (p.uScreen ?? 12) : (p.u ?? 8);
  const out = p.out ?? 1e9;
  const fade = 1 - lin(t, out - 0.12, out, 0, 1);
  const xs: number[] = scr ? (p.xsScreen ?? [220, 510, 800]) : (p.xs ?? [330, 540, 750]);
  const FLOOR = scr ? 1300 : 800, BAR = 774;
  const KD = scr ? 1.85 : 1, DTY = scr ? 148 : 0;                 // door scale and drop
  const DOORT = `translate(0px, ${DTY}px) scale(${KD})`;
  const PANEL = scr ? [35, 220, 1010, 1250] : [48, 240, 984, 590];
  const CB = scr ? { y: 1040, k: 1.15 } : { y: 664, k: 1 };
  const FL = scr ? { y: 1286, x: 35, w: 1010, h: 184 } : { y: 786, x: 48, w: 984, h: 44 };
  // ---- vault geometry ----
  const VX = 540, VY = 452, RO = 192, RL = 166;
  const nTyped = Math.max(0, Math.min(6, Math.floor((t - p.typeAt) / p.letterDt + 1e-6) + 1));
  const letterTimes = WORD.split("").map((_, i) => p.typeAt + i * p.letterDt);
  const STEP = [52, -38, 64, -46, 40, -30];
  let dial = 0;
  letterTimes.forEach((lt, i) => { if (t >= lt) dial += STEP[i] * Math.min(1.08, popT(t, lt, 420, 14)); });
  const lastL = nTyped > 0 && t < p.sendAt + 0.1 ? WORD[nTyped - 1] : "";
  const lastPop = nTyped > 0 ? popT(t, letterTimes[nTyped - 1], 460, 13) : 0;
  const unlocked = t >= p.sendAt;
  const bolt = ease(lin(t, p.sendAt, p.sendAt + 0.1, 0, 1));
  const wheel = ease(lin(t, p.sendAt, p.openAt + 0.06, 0, 1)) * 180;
  const open = ease(lin(t, p.openAt, p.openAt + p.openDur, 0, 1));
  const press = t >= p.sendAt - 0.03 && t < p.sendAt + 0.09 ? 1 - Math.abs((t - p.sendAt + 0.03) / 0.06 - 1) : 0;
  const boxOut = ease(lin(t, p.sendAt + 0.04, p.sendAt + 0.16, 0, 1));
  // ---- camera pan (vault out left, DM in from the right) ----
  const pan = p.cutAt !== undefined ? (t >= p.cutAt ? 1 : 0) : ease(lin(t, p.pan[0], p.pan[1], 0, 1));
  const PAN = 1040;
  // ---- DM window ----
  const DX = 50, DY = 250, DW = 980, DH = 570, HEAD = 88, FOOT = DY + DH - BAR;
  const land = popT(t, p.landAt, 320, 13);
  const CARD = { x: DX + 92, y: DY + HEAD + 18, w: 860, h: 158 };
  // ---- the three: tracks built from the beat times ----
  const kinds = ["red", "detective", "raptor"];
  const tracks: Seg[][] = xs.map((_x, i) => [
    { t0: p.openAt, t1: p.emerge[0], kind: "hold", pose: "idle", to: [i, 0], mood: "wide" },
    { t0: p.emerge[0], t1: p.hop[0], kind: "run", from: [i, 0], to: [i, 0], dir: 1, mood: "excited" },
    { t0: p.hop[0], t1: p.hop[1], kind: "jump", from: [i, 0], to: [i, 1], h: 60 },
    { t0: p.hop[1], t1: p.throwAt, kind: "hold", pose: "heave", to: [i, 1], shoves: [p.heaveAt], mood: "strain" },
    { t0: p.throwAt, t1: p.cheerAt + i * 0.04, kind: "hold", pose: "idle", to: [i, 1], mood: "wide", emote: "exclaim", emoteAt: p.landAt, emoteDur: 0.2 },
    { t0: p.cheerAt + i * 0.04, t1: p.cheerAt + 3, kind: "hold", pose: "hooray", to: [i, 1] },
  ] as Seg[]);
  const placed = tracks.map((tr) => placeClawd(tr, t, (q) => [xs[q[0]], q[1] ? BAR : FLOOR]));
  const carrying = t < p.throwAt;
  placed.forEach((pl) => {
    if (!carrying) return;
    if (t >= p.hop[1]) return;                         // heave pose already has arms up
    pl.pose.armL = pl.pose.armR = "high"; pl.pose.armLy = pl.pose.armRy = 0;
  });
  // detective marches with the torch forward (right claw), the left claw on the parcel
  if (carrying && t < p.hop[0]) { placed[1].pose.armR = "fwd"; placed[1].pose.armRy = 0; }
  // the parcel rides on their raised claws (middle Clawd's bob), then is thrown up into the thread and lands as the card
  const mid = placed[1];
  const restBy = mid.y + mid.pose.dy * U - 20.5 * U;
  const PW = Math.max(460, xs[2] - xs[0] + 15 * U), PH = 12 * U;
  const cardC: [number, number] = [CARD.x + CARD.w / 2, CARD.y + CARD.h / 2];
  let pcx = (xs[0] + xs[2]) / 2, pby = restBy, prot = 0, psc = 1, pop = 1;
  if (t >= p.throwAt) {
    const f = ease(lin(t, p.throwAt, p.landAt, 0, 1));
    pcx = pcx + (cardC[0] - pcx) * f; pby = restBy + (cardC[1] + PH / 2 - restBy) * f - 70 * Math.sin(Math.PI * f);
    prot = -10 * Math.sin(Math.PI * f); psc = 1 - 0.25 * f; pop = 1;
  }
  const parcelOn = t >= p.openAt && t < p.landAt;
  // emergence: they walk out of the vault towards the camera (scale about a point inside the door)
  const em = ease(lin(t, p.emerge[0], p.emerge[1], 0, 1));
  const gsc = interpolate(em, [0, 1], [0.42, 1]);
  const OX = VX, OY = scr ? (p.oyScreen ?? 373) : 412;
  const inside = t < p.emerge[0] + 0.07;                 // drawn behind the door leaf until they step past it
  const visible3 = t >= p.openAt + 0.03;

  const three = (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: `scale(${gsc})`, transformOrigin: `${OX}px ${OY}px` }}>
      {parcelOn && t < p.throwAt && <Parcel cx={pcx} by={pby} w={PW} h={PH} fs={5 * U} />}
      {placed.map((pl, i) => pl.visible && (
        <React.Fragment key={i}>
          <ClawdSprite x={pl.x} y={pl.y} gy={pl.gy} air={pl.air} u={U} pose={pl.pose} id={`c92_${kinds[i]}`} />
          <Costume92 kind={kinds[i]} x={pl.x} y={pl.y} u={U} p={pl.pose} id={`c92_${kinds[i]}`} />
        </React.Fragment>
      ))}
    </div>
  );

  // ---- vault scene ----
  const ticks = Array.from({ length: 24 }, (_, i) => i);
  const vault = (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: `translateX(${-PAN * pan}px)` }}>
      {/* steel floor */}
      <div style={{ position: "absolute", left: FL.x, top: FL.y, width: FL.w, height: FL.h, background: "#08333C", borderTop: "4px solid #2E6E79" }} />
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: DOORT, transformOrigin: `${VX}px ${VY}px` }}>
      {/* frame ring with rivets and the lock light */}
      <div style={{ position: "absolute", left: VX - RO, top: VY - RO, width: 2 * RO, height: 2 * RO, borderRadius: "50%", background: "radial-gradient(circle at 40% 35%, #8C979B, #4E5A5F 70%, #3A4549)", boxShadow: "0 16px 30px rgba(0,0,0,0.4)" }} />
      {Array.from({ length: 16 }, (_, i) => {
        const a = (i / 16) * Math.PI * 2, r = (RO + RL) / 2 + 2;
        return <div key={i} style={{ position: "absolute", left: VX + r * Math.cos(a) - 6, top: VY + r * Math.sin(a) - 6, width: 12, height: 12, borderRadius: 6, background: "#B9C2C5", boxShadow: "inset -2px -2px 0 #6B777B" }} />;
      })}
      <div style={{ position: "absolute", left: VX - 13, top: VY - RO + 3, width: 26, height: 20, borderRadius: 10, background: unlocked ? EMBER : "#5A2A1C",
        boxShadow: unlocked ? `0 0 ${18 * Math.min(1, (t - p.sendAt) / 0.1)}px ${EMBER}` : "none" }} />
      {/* the hole behind the door: dark, warm glow once open */}
      <div style={{ position: "absolute", left: VX - RL, top: VY - RL, width: 2 * RL, height: 2 * RL, borderRadius: "50%", background: "#0A1215", overflow: "hidden", boxShadow: "inset 0 0 0 10px #2A3438" }}>
        <div style={{ position: "absolute", inset: 0, background: `radial-gradient(circle at 50% 62%, rgba(244,124,74,${0.55 * open}), rgba(244,124,74,0) 70%)` }} />
        {[0.38, 0.62].map((f, k) => <div key={k} style={{ position: "absolute", left: 30, top: 2 * RL * f, width: 2 * RL - 60, height: 6, background: "#1E2A2E" }} />)}
      </div>
      </div>
      {inside && visible3 && three}
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: DOORT, transformOrigin: `${VX}px ${VY}px` }}>
      {/* the door leaf: bolts, dial, spoke wheel; swings open on its left hinge */}
      <div style={{ position: "absolute", left: VX - RL - 30, top: VY - RL - 30, width: 2 * RL + 60, height: 2 * RL + 60, perspective: 1500, perspectiveOrigin: "0% 50%" }}>
        <div style={{ position: "absolute", left: 30, top: 30, width: 2 * RL, height: 2 * RL, transformOrigin: "0% 50%", transform: `rotateY(${open * 112}deg)`, transformStyle: "preserve-3d" }}>
          <div style={{ position: "absolute", inset: 0, borderRadius: "50%", background: open > 0.5 ? "radial-gradient(circle at 50% 50%, #6E7A7E, #4A5559)" : "radial-gradient(circle at 38% 32%, #E3E8EA, #A9B3B7 55%, #7F8A8E)",
            boxShadow: "inset 0 0 0 6px #6B777B, 0 8px 18px rgba(0,0,0,0.35)" }} />
          {open < 0.5 && (
            <>
              {Array.from({ length: 6 }, (_, i) => {
                const a = (i / 6) * 360 + 30;
                return <div key={i} style={{ position: "absolute", left: RL - 9, top: RL - 9, width: 18, height: 18, transform: `rotate(${a}deg) translateX(${RL - 6 - 22 * bolt}px)`, transformOrigin: "9px 9px" }}>
                  <div style={{ width: 34, height: 18, borderRadius: 4, background: "#D6DDE0", boxShadow: "inset 0 -4px 0 #8C979B" }} /></div>;
              })}
              <div style={{ position: "absolute", left: RL - 120, top: RL - 120, width: 240, height: 240, borderRadius: "50%", border: "6px solid #8C979B", boxSizing: "border-box" }} />
              {/* spoke wheel */}
              <div style={{ position: "absolute", left: RL - 128, top: RL - 128, width: 256, height: 256, transform: `rotate(${wheel + 30}deg)` }}>
                {[0, 120, 240].map((a) => (
                  <div key={a} style={{ position: "absolute", left: 128 - 7, top: 0, width: 14, height: 128, transform: `rotate(${a}deg)`, transformOrigin: "7px 128px" }}>
                    <div style={{ width: 14, height: 128, background: "#5E6A6E", borderRadius: 7 }} />
                    <div style={{ position: "absolute", left: -9, top: -10, width: 32, height: 32, borderRadius: 16, background: "#2C3438", boxShadow: "inset -3px -3px 0 #11181B" }} />
                  </div>
                ))}
              </div>
              {/* the combination dial: number ring turns one step per typed letter */}
              <div style={{ position: "absolute", left: RL - 74, top: RL - 74, width: 148, height: 148, borderRadius: "50%", background: "#26302F", boxShadow: "0 0 0 6px #11181B, 0 6px 12px rgba(0,0,0,0.4)", transform: `rotate(${dial}deg)` }}>
                {ticks.map((i) => (
                  <div key={i} style={{ position: "absolute", left: 72, top: 4, width: 4, height: i % 6 === 0 ? 18 : 10, background: i % 6 === 0 ? EMBER : INK, transform: `rotate(${i * 15}deg)`, transformOrigin: "2px 70px" }} />
                ))}
              </div>
              <div style={{ position: "absolute", left: RL - 46, top: RL - 46, width: 92, height: 92, borderRadius: "50%", background: "#11181B", display: "flex", alignItems: "center", justifyContent: "center",
                ...HEAVY, color: EMBER, fontSize: 64, lineHeight: 1 }}>
                <span style={{ transform: `scale(${interpolate(lastPop, [0, 1], [1.8, 1])})`, opacity: Math.min(1, lastPop * 3) }}>{lastL}</span>
              </div>
              {/* fixed pointer above the dial */}
              <div style={{ position: "absolute", left: RL - 14, top: RL - 104, width: 0, height: 0, borderLeft: "14px solid transparent", borderRight: "14px solid transparent", borderTop: `22px solid ${EMBER}` }} />
            </>
          )}
        </div>
      </div>
      </div>
      {/* the clean centred comment box: SECURE is the combination */}
      {boxOut < 1 && (() => {
        const BX = 150, BY = CB.y, BW = 780, BH = 100;
        const focus = t >= p.at + 0.02 && t < p.sendAt;
        const typed = WORD.slice(0, t >= p.typeAt ? nTyped : 0);
        return (
          <div style={{ position: "absolute", left: BX, top: BY, width: BW, height: BH, borderRadius: 26, background: "#fff", boxShadow: "0 12px 26px rgba(0,0,0,0.35)",
            transform: `translateY(${boxOut * 60}px) scale(${CB.k * (1 - 0.2 * boxOut)})`, opacity: 1 - boxOut }}>
            <div style={{ position: "absolute", left: 20, top: 20 }}><Avatar s={60} bg={TEAL} ch="Y" /></div>
            <div style={{ position: "absolute", left: 98, top: 12, width: BW - 98 - 110, height: 76, borderRadius: 38, background: "#F4F5F6", boxShadow: focus ? `inset 0 0 0 3px ${EMBER}` : `inset 0 0 0 2px ${LINE}`,
              display: "flex", alignItems: "center", paddingLeft: 28, boxSizing: "border-box" }}>
              {typed ? <span style={{ ...HEAVY, color: TEAL_D, fontSize: 52, letterSpacing: 2 }}>{typed}{t < p.sendAt && <span style={{ color: RUST }}>|</span>}</span>
                : <span style={{ ...BODY, color: GREY, fontSize: 36 }}>Add a comment...{focus && <span style={{ color: RUST, opacity: Math.floor(t * 4) % 2 ? 1 : 0 }}>|</span>}</span>}
            </div>
            <div style={{ position: "absolute", left: BW - 92, top: 10, width: 80, height: 80, borderRadius: 40, background: RUST, display: "flex", alignItems: "center", justifyContent: "center",
              transform: `scale(${1 - 0.14 * press})`, boxShadow: press > 0 ? `0 0 0 ${8 * press}px rgba(244,124,74,0.6)` : "none" }}>
              <svg width="42" height="42" viewBox="0 0 24 24"><path d="M3 11 L21 3 L13 21 L11 13 Z" fill={INK} /></svg>
            </div>
          </div>
        );
      })()}
    </div>
  );

  // ---- DM scene ----
  const dm = pan > 0 && (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: `translateX(${PAN * (1 - pan)}px)` }}>
      <div style={{ position: "absolute", left: DX, top: DY, width: DW, height: DH, borderRadius: 30, background: "#fff", overflow: "hidden", boxShadow: "0 16px 34px rgba(0,0,0,0.35)" }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: DW, height: HEAD, borderBottom: `2px solid ${LINE}`, display: "flex", alignItems: "center", gap: 18, paddingLeft: 28, boxSizing: "border-box" }}>
          <Avatar s={56} bg={RUST} ch="O" />
          <div style={{ ...NAME, color: TEAL_D, fontSize: 38 }}>oliverknzght</div>
        </div>
        {/* message bar the three stand on */}
        <div style={{ position: "absolute", left: 0, top: BAR - DY, width: DW, height: FOOT, borderTop: `2px solid ${LINE}` }}>
          <div style={{ position: "absolute", left: 28, top: (FOOT - 30) / 2, width: DW - 56, height: 30, borderRadius: 15, background: "#F4F5F6", boxShadow: `inset 0 0 0 2px ${LINE}` }} />
        </div>
      </div>
      {/* the delivered message: the parcel opened as three skills */}
      {t >= p.landAt && (
        <div style={{ position: "absolute", left: DX + 24, top: CARD.y + CARD.h - 56 }}><Avatar s={56} bg={RUST} ch="O" /></div>
      )}
      {t >= p.landAt && (
        <div style={{ position: "absolute", left: CARD.x, top: CARD.y, width: CARD.w, height: CARD.h, borderRadius: 28, background: "#EEF0F1", boxSizing: "border-box", padding: "18px 22px",
          transform: `scale(${interpolate(land, [0, 1], [0.6, 1])})`, transformOrigin: "0% 100%", opacity: Math.min(1, land * 3) }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ width: 46, height: 40, background: BOX, borderRadius: 4, boxShadow: `inset 0 -6px 0 ${BOX_D}`, position: "relative" }}><div style={{ position: "absolute", left: 18, top: 0, width: 10, height: 34, background: TAPE }} /></div>
            <div style={{ ...NAME, color: TEAL_D, fontSize: 38 }}>All three security skills</div>
          </div>
          <div style={{ display: "flex", gap: 12, marginTop: 16 }}>
            {SKILLS.map((s, i) => {
              const on = t >= p.chips[i];
              const k = on ? popT(t, p.chips[i], 380, 13) : 0;
              return (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, padding: "6px 16px", borderRadius: 26, background: on ? "#fff" : "rgba(255,255,255,0.5)",
                  boxShadow: on ? `inset 0 0 0 3px ${s.c}` : `inset 0 0 0 2px ${LINE}`, opacity: on ? 1 : 0.35, transform: `scale(${interpolate(k, [0, 1], [0.85, 1])})`, whiteSpace: "nowrap" }}>
                  <div style={{ width: 18, height: 18, borderRadius: 4, background: s.c }} />
                  <span style={{ ...BODY, color: TEAL_D, fontSize: 34 }}>{s.name}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}
      {/* landing ripple */}
      {t >= p.landAt && t < p.landAt + 0.3 && (() => {
        const c = (t - p.landAt) / 0.3, R = 50 + 110 * (1 - Math.pow(1 - c, 3));
        return <div style={{ position: "absolute", left: cardC[0] - R, top: cardC[1] - R, width: 2 * R, height: 2 * R, borderRadius: "50%", border: `6px solid ${EMBER}`, opacity: 1 - c, boxSizing: "border-box" }} />;
      })()}
    </div>
  );

  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, opacity: fade }}>
      {/* panel, clipped so the pan never leaves it */}
      <div style={{ position: "absolute", left: PANEL[0], top: PANEL[1], width: PANEL[2], height: PANEL[3], borderRadius: 24, overflow: "hidden", background: p.bg ?? TEAL }}>
        <div style={{ position: "absolute", left: -PANEL[0], top: -PANEL[1], width: 1080, height: 1920 }}>
          {pan < 1 && vault}
          {dm}
          {!inside && visible3 && three}
          {t >= p.throwAt && t < p.landAt && <Parcel cx={pcx} by={pby} w={PW} h={PH} rot={prot} sc={psc} op={pop} fs={5 * U} />}
        </div>
      </div>
    </div>
  );
};
export default C92Vault;
