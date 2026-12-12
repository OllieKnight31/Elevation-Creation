// Reel 92 s9_secure shared pieces for the v2 to v5 CTA beats (clawd9294 c92_, 2026-12-11). Not a beat (no default export
// used by specs). Pieces: Avatar, CommentBox (clean centred comment field that types a word), DmFrame (oliverknzght thread
// window with a message bar), SkillMsg (the delivered message: three skill chips lighting in turn), Ripple, Crate, Trio
// (the three skill Clawds with their costumes from costumes92.tsx), padlock.
import React from "react";
import { interpolate } from "remotion";
import { lin, popT, EMBER, INK, TEAL_D, TEAL, RUST, HEAVY, BODY } from "../../kit";
import { ClawdSprite, Placed } from "../_shared/clawd";
import { Costume92, COSTUME92 } from "./costumes92";

export const ease = (p: number) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
export const GREY = "#737D81", LINE = "#E3E6E7", BOX = "#C89A5E", BOX_D = "#9C7440", TAPE = "#E8D3A8", BRASS = "#D9A441", BRASS_D = "#9C7224";
export const NAME: React.CSSProperties = { ...HEAVY, textTransform: "none", letterSpacing: 0 };
export const KINDS = ["red", "detective", "raptor"];
export const SKILLS = [COSTUME92.red, COSTUME92.detective, COSTUME92.raptor].map((k) => ({ name: k.name, c: k.main }));
export const typedOf = (t: number, word: string, at: number, dt: number) => word.slice(0, t < at ? 0 : Math.min(word.length, Math.floor((t - at) / dt + 1e-6) + 1));

export const Avatar: React.FC<{ s: number; bg: string; ch: string }> = ({ s, bg, ch }) => (
  <div style={{ width: s, height: s, borderRadius: s / 2, background: bg, color: INK, ...HEAVY, fontSize: s * 0.48, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{ch}</div>
);

/** clean comment field: x, y, w (h 100 * k), the typed text, focus ring until sentAt, send button pressed at sentAt */
export const CommentBox: React.FC<{ t: number; x: number; y: number; w: number; k?: number; typed: string; focusAt: number; sentAt: number; op?: number }> =
  ({ t, x, y, w, k = 1, typed, focusAt, sentAt, op = 1 }) => {
  const H = 100 * k, focus = t >= focusAt && t < sentAt;
  const press = t >= sentAt - 0.03 && t < sentAt + 0.09 ? 1 - Math.abs((t - sentAt + 0.03) / 0.06 - 1) : 0;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: H, borderRadius: 26 * k, background: "#fff", boxShadow: "0 12px 26px rgba(0,0,0,0.35)", opacity: op }}>
      <div style={{ position: "absolute", left: 20 * k, top: 20 * k }}><Avatar s={60 * k} bg={TEAL} ch="Y" /></div>
      <div style={{ position: "absolute", left: 98 * k, top: 12 * k, width: w - 98 * k - 110 * k, height: 76 * k, borderRadius: 38 * k, background: "#F4F5F6", boxShadow: focus ? `inset 0 0 0 3px ${EMBER}` : `inset 0 0 0 2px ${LINE}`,
        display: "flex", alignItems: "center", paddingLeft: 28 * k, boxSizing: "border-box" }}>
        {typed ? <span style={{ ...HEAVY, color: TEAL_D, fontSize: 52 * k, letterSpacing: 2 }}>{typed}{t < sentAt && <span style={{ color: RUST }}>|</span>}</span>
          : <span style={{ ...BODY, color: GREY, fontSize: 36 * k }}>Add a comment...{focus && <span style={{ color: RUST, opacity: Math.floor(t * 4) % 2 ? 1 : 0 }}>|</span>}</span>}
      </div>
      <div style={{ position: "absolute", left: w - 92 * k, top: 10 * k, width: 80 * k, height: 80 * k, borderRadius: 40 * k, background: RUST, display: "flex", alignItems: "center", justifyContent: "center",
        transform: `scale(${1 - 0.14 * press})`, boxShadow: press > 0 ? `0 0 0 ${8 * press}px rgba(244,124,74,0.6)` : "none" }}>
        <svg width={42 * k} height={42 * k} viewBox="0 0 24 24"><path d="M3 11 L21 3 L13 21 L11 13 Z" fill={INK} /></svg>
      </div>
    </div>
  );
};

/** DM window: header avatar + oliverknzght, message bar whose top line is `bar` (frame px) */
export const DmFrame: React.FC<{ x: number; y: number; w: number; h: number; bar: number; enter?: number }> = ({ x, y, w, h, bar, enter = 1 }) => {
  const HEAD = 88, FOOT = y + h - bar;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, borderRadius: 30, background: "#fff", overflow: "hidden", boxShadow: "0 16px 34px rgba(0,0,0,0.35)",
      transform: `translateY(${(1 - enter) * 30}px) scale(${interpolate(enter, [0, 1], [0.95, 1])})`, opacity: Math.min(1, enter * 3) }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: w, height: HEAD, borderBottom: `2px solid ${LINE}`, display: "flex", alignItems: "center", gap: 18, paddingLeft: 28, boxSizing: "border-box" }}>
        <Avatar s={56} bg={RUST} ch="O" />
        <div style={{ ...NAME, color: TEAL_D, fontSize: 38 }}>oliverknzght</div>
      </div>
      <div style={{ position: "absolute", left: 0, top: bar - y, width: w, height: FOOT, borderTop: `2px solid ${LINE}` }}>
        <div style={{ position: "absolute", left: 28, top: (FOOT - 30) / 2, width: w - 56, height: 30, borderRadius: 15, background: "#F4F5F6", boxShadow: `inset 0 0 0 2px ${LINE}` }} />
      </div>
    </div>
  );
};

/** the delivered message: avatar + bubble "All three security skills" + three chips lit at chips[i] */
export const SkillMsg: React.FC<{ t: number; x: number; y: number; w: number; at: number; chips: number[]; title?: string; icon?: React.ReactNode }> = ({ t, x, y, w, at, chips, title = "All three security skills", icon }) => {
  if (t < at) return null;
  const land = popT(t, at, 320, 13), H = 158;
  return (
    <>
      <div style={{ position: "absolute", left: x - 72, top: y + H - 56 }}><Avatar s={56} bg={RUST} ch="O" /></div>
      <div style={{ position: "absolute", left: x, top: y, width: w, height: H, borderRadius: 28, background: "#EEF0F1", boxSizing: "border-box", padding: "18px 22px",
        transform: `scale(${interpolate(land, [0, 1], [0.6, 1])})`, transformOrigin: "0% 100%", opacity: Math.min(1, land * 3) }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          {icon ?? <div style={{ width: 46, height: 40, background: BOX, borderRadius: 4, boxShadow: `inset 0 -6px 0 ${BOX_D}`, position: "relative" }}><div style={{ position: "absolute", left: 18, top: 0, width: 10, height: 34, background: TAPE }} /></div>}
          <div style={{ ...NAME, color: TEAL_D, fontSize: 38 }}>{title}</div>
        </div>
        <div style={{ display: "flex", gap: 12, marginTop: 16 }}>
          {SKILLS.map((s, i) => {
            const on = t >= chips[i];
            const k = on ? popT(t, chips[i], 380, 13) : 0;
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
    </>
  );
};

export const Ripple: React.FC<{ t: number; at: number; x: number; y: number; r0?: number; r1?: number }> = ({ t, at, x, y, r0 = 50, r1 = 160 }) => {
  if (t < at || t >= at + 0.3) return null;
  const c = (t - at) / 0.3, R = r0 + (r1 - r0) * (1 - Math.pow(1 - c, 3));
  return <div style={{ position: "absolute", left: x - R, top: y - R, width: 2 * R, height: 2 * R, borderRadius: "50%", border: `6px solid ${EMBER}`, opacity: 1 - c, boxSizing: "border-box" }} />;
};

/** a cardboard crate / parcel (frame px: centre cx, bottom by); optional label and brass padlock on the front */
export const Crate: React.FC<{ cx: number; by: number; w: number; h: number; label?: string; fs?: number; rot?: number; sc?: number; color?: string;
  lock?: { slots?: string; open?: number; flash?: number; s?: number } }> = ({ cx, by, w, h, label, fs = 40, rot = 0, sc = 1, color, lock }) => (
  <div data-clawd="prop" style={{ position: "absolute", left: cx - w / 2, top: by - h, width: w, height: h, background: BOX, borderRadius: 6, boxShadow: `inset 0 -8px 0 ${BOX_D}, 0 10px 18px rgba(0,0,0,0.3)`,
    transform: `rotate(${rot}deg) scale(${sc})`, transformOrigin: "50% 100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <div style={{ position: "absolute", left: w / 2 - 14, top: 0, width: 28, height: h - 8, background: TAPE, opacity: 0.85 }} />
    {color && <div style={{ position: "absolute", left: 0, top: 0, width: w, height: 10, background: color, borderRadius: "6px 6px 0 0" }} />}
    {label && <div style={{ position: "relative", padding: "4px 14px", background: INK, borderRadius: 6, ...HEAVY, color: TEAL_D, fontSize: fs, lineHeight: 1, whiteSpace: "nowrap" }}>{label}</div>}
    {lock && <Padlock cx={w / 2} cy={h * 0.56} s={lock.s ?? 1} slots={lock.slots ?? ""} open={lock.open ?? 0} flash={lock.flash ?? 0} />}
  </div>
);

/** brass padlock (local px, centre of the body at cx, cy); `slots` letters fill its 6 combination windows; open 0..1 lifts the shackle */
export const Padlock: React.FC<{ cx: number; cy: number; s?: number; slots: string; open: number; flash?: number }> = ({ cx, cy, s = 1, slots, open, flash = 0 }) => {
  const BW = 250 * s, BH = 170 * s, SW = 150 * s, ST = 26 * s;
  return (
    <div style={{ position: "absolute", left: cx - BW / 2, top: cy - BH / 2, width: BW, height: BH }}>
      <div style={{ position: "absolute", left: (BW - SW) / 2, top: -SW * 0.62 - open * 46 * s, width: SW, height: SW, borderRadius: SW / 2, border: `${ST}px solid #A9B3B7`, boxSizing: "border-box",
        clipPath: "inset(0 0 45% 0)", transform: open > 0 ? `rotate(${-14 * open}deg)` : undefined, transformOrigin: "0% 100%" }} />
      <div style={{ position: "absolute", left: 0, top: 0, width: BW, height: BH, borderRadius: 22 * s, background: `linear-gradient(180deg, ${BRASS}, ${BRASS_D})`,
        boxShadow: `inset 0 -8px 0 rgba(0,0,0,0.18), 0 0 0 ${10 * flash}px rgba(244,124,74,${0.6 * flash})`, display: "flex", alignItems: "center", justifyContent: "center", gap: 6 * s }}>
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} style={{ width: 32 * s, height: 50 * s, borderRadius: 6 * s, background: "#2A2216", display: "flex", alignItems: "center", justifyContent: "center", ...HEAVY, color: EMBER, fontSize: 36 * s, lineHeight: 1 }}>{slots[i] ?? ""}</div>
        ))}
      </div>
    </div>
  );
};

/** the three skill Clawds (placed in frame px) with costumes; optional wrapper scale about an origin */
export const Trio: React.FC<{ placed: Placed[]; u: number; scale?: number; origin?: [number, number]; only?: number[]; pre?: React.ReactNode; post?: React.ReactNode; id?: string }> =
  ({ placed, u, scale = 1, origin = [540, 540], only, pre, post, id = "c92" }) => (
  <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: `scale(${scale})`, transformOrigin: `${origin[0]}px ${origin[1]}px` }}>
    {pre}
    {placed.map((pl, i) => pl.visible && (!only || only.includes(i)) && (
      <React.Fragment key={i}>
        <ClawdSprite x={pl.x} y={pl.y} gy={pl.gy} air={pl.air} u={u} pose={pl.pose} id={`${id}_${KINDS[i]}`} />
        <Costume92 kind={KINDS[i]} x={pl.x} y={pl.y} u={u} p={pl.pose} id={`${id}_${KINDS[i]}`} />
      </React.Fragment>
    ))}
    {post}
  </div>
);

export { lin, popT, interpolate };
