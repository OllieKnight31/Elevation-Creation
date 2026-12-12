// Reel 95 s11_guide (2026-12-11, fix1211 gd_): "Comment MCP and I'll send it straight over to you in the DMs." rebuilt as ONE
// clean, centred Instagram-style window that fills the split panel (copied from x_dm.tsx, which is left untouched):
//   1. comments sheet: the reel's own caption row, a comment field with an EMBER focus ring, "MCP" types in on the word;
//   2. plain Clawd stands on the round send button and STOMPS it (button squashes), the comment posts as "you  MCP";
//   3. the same window turns into the DM thread (frame and send button stay put, so Clawd never floats), the guide pops
//      into his raised claws on "send", he hurls it on "straight over", it spins across and lands as a guide message on "DMs";
//   4. the five uniformed Clawds pop up on the message bar cheering (cause: delivered).
// No real capture of Instagram is used. Guide content is the cover title only.
// props: at, box? [x, y, w, h], commentAt, typeAt, pressAt, postAt, swapAt, pickAt, throwAt, landAt, u?, track (frame px),
//        cheer? [{uniform, x, at}] (feet on the message bar), caption?
import React from "react";
import { interpolate } from "remotion";
import { CustomProps } from "../../src/Section";
import { lin, popT, EMBER, INK, TEAL_D, TEAL, RUST, HEAVY, BODY } from "../../kit";
import { ClawdSprite, Dust, placeClawd, P, Seg } from "../_shared/clawd";

const ease = (p: number) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
const GREY = "#737D81", LINE = "#E3E6E7";
const NAME: React.CSSProperties = { ...HEAVY, textTransform: "none", letterSpacing: 0 };

const Cover: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, background: INK, borderLeft: `${Math.round(w * 0.1)}px solid ${RUST}`, boxSizing: "border-box", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", gap: h * 0.04 }}>
    <div style={{ ...HEAVY, color: TEAL_D, fontSize: w * 0.3, lineHeight: 0.95, textAlign: "center" }}>5 MCP</div>
    <div style={{ ...HEAVY, color: RUST, fontSize: w * 0.14, lineHeight: 1.05, textAlign: "center" }}>SETUP<br />GUIDE</div>
  </div>
);

const Avatar: React.FC<{ s: number; bg: string; ch: string }> = ({ s, bg, ch }) => (
  <div style={{ width: s, height: s, borderRadius: s / 2, background: bg, color: INK, ...HEAVY, fontSize: s * 0.48, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{ch}</div>
);

const GdDm: React.FC<CustomProps> = ({ t, props: p }) => {
  const [bx, by, bw, bh] = p.box ?? [140, 256, 800, 558];
  const U = p.u ?? 5;
  const cE = popT(t, p.commentAt, 300, 16);
  const toBox = (q: P): [number, number] => [q[0], q[1]];
  const cl = placeClawd(p.track as Seg[], t, toBox);
  // geometry (window px)
  const HEAD = 88, FOOT = 118, FY = bh - FOOT;
  const BTN_R = 40, BTN_X = bw - 70, BTN_Y = FY + FOOT / 2;
  const isDm = t >= p.swapAt;
  const sw = lin(t, p.swapAt, p.swapAt + 0.13, 0, 1);                 // content swap 0..1 (4 f)
  const nChars = Math.max(0, Math.min(3, Math.floor((t - p.typeAt) / 0.07) + 1));
  const typed = t < p.postAt ? "MCP".slice(0, t >= p.typeAt ? nChars : 0) : "";
  const focus = t >= p.commentAt + 0.03 && t < p.postAt;
  const press = t >= p.pressAt && t < p.pressAt + 0.12 ? 1 - Math.abs((t - p.pressAt) / 0.06 - 1) : 0;
  const posted = popT(t, p.postAt, 320, 14);
  const heart = t >= p.postAt + 0.2;
  const msg = popT(t, p.pickAt, 320, 15);
  const land = popT(t, p.landAt, 320, 13);
  // the guide: pops into his raised claws on "send", flies on "straight over", lands as the message card
  const GW = 96, GH = 110;
  const CARD = { x: 90, y: 184, w: 390, h: 128 };                       // guide message card (window px)
  const holdC: [number, number] = [cl.x, cl.y - 22 * U - GH / 2];
  const landC: [number, number] = [bx + CARD.x + 12 + GW / 2, by + CARD.y + (CARD.h - GH) / 2 + GH / 2];
  // delivery (gd_ variants): "throw" (v1, spins across), "plane" (folds into a paper plane that loops in), "envelope"
  // (slides into a FREE envelope that sails over and opens), "carry" (he runs it over himself; generator track), "bounce"
  // (drops onto the bar and bounces along, the last hop pops up into the thread)
  const DLV: string = p.delivery ?? "throw";
  const BAR = by + FY;
  const path = (tt: number): { c: [number, number]; r: number } => {
    const hc: [number, number] = [cl.x, cl.y - 22 * U - GH / 2];
    if (DLV === "carry") {
      const t1 = p.landAt - 0.14;
      if (tt < t1) return { c: hc, r: 0 };
      const f = ease(lin(tt, t1, p.landAt, 0, 1));
      return { c: [hc[0] + (landC[0] - hc[0]) * f, hc[1] + (landC[1] - hc[1]) * f - 50 * Math.sin(Math.PI * f)], r: -20 * Math.sin(Math.PI * f) };
    }
    if (tt < p.throwAt) return { c: hc, r: 0 };
    const f = lin(tt, p.throwAt, p.landAt, 0, 1);
    if (DLV === "plane") {
      const g = ease(f), L = Math.sin(Math.PI * Math.min(1, Math.max(0, (f - 0.25) / 0.5)));   // one loop in the middle
      const a = 2 * Math.PI * Math.min(1, Math.max(0, (f - 0.25) / 0.5));
      const x = hc[0] + (landC[0] - hc[0]) * g + Math.sin(a) * 70 * (L > 0 ? 1 : 0);
      const y = hc[1] + (landC[1] - hc[1]) * g - 90 * Math.sin(Math.PI * g) - (1 - Math.cos(a)) * 55;
      return { c: [x, y], r: -150 - (a * 180) / Math.PI };
    }
    if (DLV === "bounce") {
      const hops = 3, k = Math.min(hops - 1, Math.floor(f * hops)), u = f * hops - k;
      const x0 = hc[0] + (landC[0] - hc[0]) * (k / hops), x1 = hc[0] + (landC[0] - hc[0]) * ((k + 1) / hops);
      const ground = BAR - GH / 2;
      const y0 = k === 0 ? hc[1] : ground, y1 = k === hops - 1 ? landC[1] : ground;
      const H = [70, 60, 120][k];
      return { c: [x0 + (x1 - x0) * u, y0 + (y1 - y0) * u - H * Math.sin(Math.PI * u)], r: -120 * f };
    }
    const g = ease(f);
    return { c: [hc[0] + (landC[0] - hc[0]) * g, hc[1] + (landC[1] - hc[1]) * g - 60 * Math.sin(Math.PI * g)], r: DLV === "envelope" ? 8 * Math.sin(f * 14) : -360 * g };
  };
  const P0 = path(t);
  let gc = P0.c, rot = P0.r, gScale = t < p.throwAt ? Math.min(1, popT(t, p.pickAt, 340, 14)) : 1;
  const flying = t >= p.pickAt && t < p.landAt;
  const armsUp = t >= p.pickAt && (DLV === "carry" ? t < p.landAt - 0.14 : t < p.throwAt);
  const armsFwd = t >= p.throwAt && t < p.throwAt + 0.12;
  const wipe = (k: number) => ({ opacity: k, transform: `translateX(${(1 - k) * (isDm ? 40 : -40)}px)` });

  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
      {/* the window */}
      <div style={{ position: "absolute", left: bx, top: by, width: bw, height: bh, borderRadius: 30, background: "#fff", overflow: "hidden",
        boxShadow: `0 ${10 + 14 * cE}px ${30 + 20 * cE}px rgba(0,0,0,${0.25 + 0.15 * cE})`,
        transform: `translateY(${(1 - cE) * 36}px) scale(${interpolate(cE, [0, 1], [0.94, 1])})`, opacity: Math.min(1, cE * 2.5) }}>
        {/* header */}
        <div style={{ position: "absolute", left: 0, top: 0, width: bw, height: HEAD, borderBottom: `2px solid ${LINE}` }}>
          {!isDm && <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", ...NAME, color: TEAL_D, fontSize: 36, ...wipe(1 - sw) }}>Comments</div>}
          {isDm && (
            <div style={{ position: "absolute", left: 28, top: 0, height: HEAD, display: "flex", alignItems: "center", gap: 18, ...wipe(sw) }}>
              <Avatar s={54} bg={RUST} ch="O" />
              <div style={{ ...NAME, color: TEAL_D, fontSize: 36 }}>oliverknzght</div>
            </div>
          )}
        </div>
        {/* body: comments */}
        {!isDm && (
          <div style={{ position: "absolute", left: 0, top: HEAD, width: bw, height: FY - HEAD, ...wipe(1 - sw) }}>
            <div style={{ position: "absolute", left: 28, top: 30, display: "flex", gap: 20, alignItems: "flex-start" }}>
              <Avatar s={64} bg={RUST} ch="O" />
              <div>
                <div style={{ ...NAME, color: TEAL_D, fontSize: 34 }}>oliverknzght</div>
                <div style={{ ...BODY, color: "#33444A", fontSize: 36, marginTop: 6 }}>Comment <span style={{ ...HEAVY, color: RUST }}>MCP</span> for the free guide</div>
              </div>
            </div>
            {t >= p.postAt && (
              <div style={{ position: "absolute", left: 28, top: 170, width: bw - 56, display: "flex", gap: 20, alignItems: "center",
                transform: `translateY(${(1 - posted) * 120}px) scale(${interpolate(posted, [0, 1], [0.7, 1])})`, transformOrigin: "0% 50%", opacity: Math.min(1, posted * 2) }}>
                <Avatar s={64} bg={TEAL} ch="Y" />
                <div style={{ flex: 1 }}>
                  <div style={{ ...NAME, color: TEAL_D, fontSize: 34 }}>you <span style={{ ...BODY, color: GREY, fontSize: 34 }}>now</span></div>
                  <div style={{ ...HEAVY, color: TEAL_D, fontSize: 60, lineHeight: 1.05, letterSpacing: 1 }}>MCP</div>
                </div>
                <svg width="48" height="48" viewBox="0 0 24 24" style={{ transform: `scale(${heart ? interpolate(popT(t, p.postAt + 0.2, 360, 11), [0, 1], [0.6, 1]) : 1})` }}>
                  <path d="M12 21 L4 13 A4.6 4.6 0 0 1 12 6.5 A4.6 4.6 0 0 1 20 13 Z" fill={heart ? RUST : "none"} stroke={heart ? RUST : GREY} strokeWidth="2" />
                </svg>
              </div>
            )}
          </div>
        )}
        {/* body: DM thread */}
        {isDm && (
          <div style={{ position: "absolute", left: 0, top: HEAD, width: bw, height: FY - HEAD, ...wipe(sw) }}>
            {t >= p.pickAt && (
              <div style={{ position: "absolute", left: 28, top: 18, display: "flex", alignItems: "flex-end", gap: 14, transform: `scale(${interpolate(msg, [0, 1], [0.6, 1])})`, transformOrigin: "0% 100%", opacity: Math.min(1, msg * 2) }}>
                <Avatar s={44} bg={RUST} ch="O" />
                <div style={{ padding: "16px 26px", borderRadius: 30, background: "#EFF1F2", ...BODY, color: TEAL_D, fontSize: 36, lineHeight: 1.15 }}>Here's your free MCP guide</div>
              </div>
            )}
          </div>
        )}
        {/* the guide message, once it lands */}
        {t >= p.landAt && (
          <div style={{ position: "absolute", left: CARD.x, top: CARD.y, width: CARD.w, height: CARD.h, borderRadius: 24, background: "#EFF1F2", transform: `scale(${interpolate(land, [0, 1], [0.85, 1])})`, transformOrigin: "0% 50%" }}>
            <div style={{ position: "absolute", left: 12, top: (CARD.h - GH) / 2, borderRadius: 8, overflow: "hidden", boxShadow: "0 4px 10px rgba(0,0,0,0.18)" }}><Cover w={GW} h={GH} /></div>
            <div style={{ position: "absolute", left: GW + 36, top: 0, height: CARD.h, display: "flex", flexDirection: "column", justifyContent: "center", ...HEAVY, color: TEAL_D, fontSize: 36, lineHeight: 1.05 }}>
              <div>5 MCP</div><div style={{ color: RUST }}>SETUP GUIDE</div>
            </div>
          </div>
        )}
        {/* footer: field + send button (same in both views, so Clawd stays planted) */}
        <div style={{ position: "absolute", left: 0, top: FY, width: bw, height: FOOT, borderTop: `2px solid ${LINE}` }}>
          <div style={{ position: "absolute", left: 28, top: (FOOT - 60) / 2 }}><Avatar s={60} bg={TEAL} ch="Y" /></div>
          <div style={{ position: "absolute", left: 108, top: (FOOT - 76) / 2, width: BTN_X - BTN_R - 24 - 108, height: 76, borderRadius: 38, background: "#F4F5F6",
            boxShadow: focus ? `inset 0 0 0 3px ${EMBER}` : `inset 0 0 0 2px ${LINE}`, display: "flex", alignItems: "center", paddingLeft: 28, boxSizing: "border-box" }}>
            {typed ? (
              <span style={{ ...HEAVY, color: TEAL_D, fontSize: 48, letterSpacing: 1 }}>{typed}<span style={{ color: RUST }}>|</span></span>
            ) : (
              <span style={{ ...BODY, color: GREY, fontSize: 34 }}>{isDm ? "Message..." : "Add a comment..."}{focus && <span style={{ color: RUST, opacity: Math.floor(t * 4) % 2 ? 1 : 0 }}>|</span>}</span>
            )}
          </div>
        </div>
      </div>
      {/* the send button, drawn in frame px so the press squash lines up with his stomp */}
      <div style={{ position: "absolute", left: bx + BTN_X - BTN_R, top: by + BTN_Y - BTN_R, width: 2 * BTN_R, height: 2 * BTN_R, borderRadius: BTN_R, background: RUST,
        opacity: Math.min(1, cE * 2.5), transform: `translateY(${(1 - cE) * 36}px) scale(${1 - 0.12 * press}, ${1 - 0.22 * press})`, transformOrigin: "50% 100%",
        boxShadow: t >= p.pressAt && t < p.pressAt + 0.25 ? `0 0 0 ${8 * (1 - (t - p.pressAt) / 0.25)}px rgba(244,124,74,0.6)` : "none", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <svg width="44" height="44" viewBox="0 0 24 24"><path d="M3 11 L21 3 L13 21 L11 13 Z" fill={INK} /></svg>
      </div>
      {/* landing ripple */}
      {t >= p.landAt && t < p.landAt + 0.3 && (() => {
        const c = (t - p.landAt) / 0.3, R = 50 + 110 * (1 - Math.pow(1 - c, 3));
        return <div style={{ position: "absolute", left: landC[0] - R, top: landC[1] - R, width: 2 * R, height: 2 * R, borderRadius: "50%", border: `6px solid ${EMBER}`, opacity: 1 - c, boxSizing: "border-box" }} />;
      })()}
      {/* the flying guide (trail of two ghosts while in the air) */}
      {flying && t >= p.throwAt && DLV !== "carry" && [0.12, 0.06].map((lag, k) => {
        if (t - lag < p.throwAt) return null;
        const q = path(t - lag);
        return <div key={k} style={{ position: "absolute", left: q.c[0] - GW / 2, top: q.c[1] - GH / 2, width: GW, height: GH, borderRadius: 8, background: INK, opacity: 0.18 + 0.12 * k, transform: `rotate(${q.r}deg)` }} />;
      })}
      {flying && (() => {
        // what is in the air: the cover; the plane folds from it; the envelope swallows it
        const fold = DLV === "plane" ? lin(t, p.pickAt + 0.06, p.throwAt, 0, 1) : DLV === "envelope" ? lin(t, p.pickAt + 0.04, p.pickAt + 0.18, 0, 1) : 0;
        const open = DLV === "envelope" ? lin(t, p.landAt - 0.08, p.landAt, 0, 1) : 0;
        return (
          <div data-clawd="prop" style={{ position: "absolute", left: gc[0] - GW / 2, top: gc[1] - GH / 2, width: GW, height: GH, transform: `rotate(${rot}deg) scale(${gScale})` }}>
            {fold < 1 && <div style={{ position: "absolute", left: 0, top: (GH * fold) / 2, width: GW, height: GH * (1 - fold), borderRadius: 8, overflow: "hidden", boxShadow: "0 10px 20px rgba(0,0,0,0.35)", opacity: DLV === "plane" ? 1 - fold : 1 }}><Cover w={GW} h={GH} /></div>}
            {DLV === "plane" && fold > 0 && (
              <svg width={GW * 1.3} height={GH} viewBox="0 0 26 22" style={{ position: "absolute", left: -GW * 0.15, top: 0, opacity: fold }}>
                <path d="M1 11 L25 2 L14 21 L11 13 Z" fill={INK} stroke={TEAL_D} strokeWidth="1" /><path d="M11 13 L25 2" stroke={RUST} strokeWidth="1.2" /><path d="M11 13 L14 21 L13 14 Z" fill="#C9C2B8" />
              </svg>
            )}
            {DLV === "envelope" && fold > 0 && (
              <div style={{ position: "absolute", left: -GW * 0.2, top: GH * 0.15, width: GW * 1.4, height: GH * 0.8, background: INK, borderRadius: 8, border: `4px solid ${TEAL_D}`, boxSizing: "border-box", opacity: fold, overflow: "visible" }}>
                <svg width="100%" height="100%" viewBox="0 0 10 6" preserveAspectRatio="none" style={{ position: "absolute", left: 0, top: 0 }}><path d={`M0 0 L5 ${3.4 - 6.4 * open} L10 0`} fill="none" stroke={TEAL_D} strokeWidth="0.35" /></svg>
                <div style={{ position: "absolute", right: 6, top: 6, padding: "2px 6px", background: RUST, color: INK, ...HEAVY, fontSize: 18, borderRadius: 4 }}>FREE</div>
              </div>
            )}
          </div>
        );
      })()}
      {/* plain Clawd */}
      <Dust track={p.track} t={t} toBox={toBox} u={U} />
      {cl.visible && t >= p.commentAt && (
        <ClawdSprite x={cl.x} y={cl.y} gy={cl.gy} air={cl.air} u={U} id="gd_clawd"
          pose={{ ...cl.pose, item: 0, ...(armsUp ? { armL: "up", armR: "up" } : armsFwd ? { armL: "fwd", armR: "fwd" } : {}) }} />
      )}
      {/* the five, cheering on the message bar once it is delivered */}
      {(p.cheer ?? []).map((c: any, i: number) => {
        if (t < c.at) return null;
        const s = interpolate(popT(t, c.at, 360, 13), [0, 1], [0.3, 1]);
        const tr: Seg[] = [{ t0: c.at, t1: c.at + 3, kind: "hold", to: [c.x, by + FY], pose: "hooray", mood: "excited", emote: "none" }];
        const pc = placeClawd(tr, t, toBox);
        return (
          <div key={i} style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: `scale(${s})`, transformOrigin: `${c.x}px ${by + FY}px` }}>
            <ClawdSprite x={pc.x} y={pc.y} gy={pc.gy} air={pc.air} u={c.u ?? 4} pose={pc.pose} uniform={c.uniform} id={`gd_${c.uniform}`} />
          </div>
        );
      })}
    </div>
  );
};
export default GdDm;
