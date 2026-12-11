// u94_cta (2026-12-11, clawd1211, reel 94 s11_cta): "comment CLEAN and I'll DM you the full guide plus the exact prompt you need
// to paste in, and follow me for more AI tips". DM DELIVERY, ideas copied from custom/95/gd_dm.tsx (left untouched). ONE clean
// Instagram-style window filling the split panel:
//   1. comments sheet: the reel's caption row and an empty comment box; CLEAN types in on "clean" (1 char a frame);
//   2. Clawd (u 8) stands on the round send button and STOMPS it on "and"; the comment posts as "you  CLEAN" with a heart;
//   3. on "DM" the same window turns into the DM thread with oliverknzght (frame and send button stay put, so he never floats);
//      the guide pops into his raised claws on "full", he hurls it and it lands as a FULL GUIDE message on "guide"; the prompt
//      card the same way, thrown on "exact", landing on "prompt"; on "paste" its Copy button flips to Copied;
//   4. on "follow" he jumps and head-bumps the Follow button in the header from below (a block bump): it pops up and turns to
//      Following; he lands on "me" and hoorays.
// No real capture of Instagram is used. props: at, commentAt, typeAt, pressAt, swapAt, pick [a, b], throw [a, b], land [a, b],
//   pasteAt, jumpAt, hitAt, jumpEnd, box? [x, y, w, h], u?
import React from "react";
import { interpolate } from "remotion";
import { CustomProps } from "../../src/Section";
import { lin, popT, EMBER, INK, TEAL_D, TEAL, RUST, HEAVY, BODY } from "../../kit";
import { ClawdSprite, Dust, placeClawd, P, Seg } from "../_shared/clawd";

const ease = (p: number) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
const GREY = "#737D81", LINE = "#E3E6E7";
const OTHERS = [{ n: "sam.taylor", bg: "#3A5BA0", ago: "2m" }, { n: "jordan_lee", bg: "#2F7D6D", ago: "1m" }, { n: "priya.k", bg: "#8A3B5C", ago: "now" }];
const NAME: React.CSSProperties = { ...HEAVY, textTransform: "none", letterSpacing: 0 };

const GuideCover: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, background: INK, borderLeft: `${Math.round(w * 0.12)}px solid ${RUST}`, boxSizing: "border-box", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", gap: h * 0.03 }}>
    <div style={{ ...HEAVY, color: TEAL_D, fontSize: w * 0.18, lineHeight: 0.95, textAlign: "center", letterSpacing: 0 }}>CLEAN</div>
    <div style={{ ...HEAVY, color: RUST, fontSize: w * 0.26, lineHeight: 1, textAlign: "center", letterSpacing: 0 }}>TV</div>
    <div style={{ width: w * 0.5, height: h * 0.05, background: "#C9D2D1", marginTop: h * 0.04 }} />
    <div style={{ width: w * 0.5, height: h * 0.05, background: "#C9D2D1" }} />
  </div>
);
const PromptCover: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, background: TEAL_D, borderRadius: 6, boxSizing: "border-box", padding: `${h * 0.14}px ${w * 0.14}px`, display: "flex", flexDirection: "column", gap: h * 0.08 }}>
    {[0.9, 0.7, 0.85, 0.55, 0.75].map((k, i) => <div key={i} style={{ width: `${k * 100}%`, height: h * 0.07, borderRadius: 2, background: i === 0 ? EMBER : INK, opacity: i === 0 ? 1 : 0.8 }} />)}
  </div>
);
const Avatar: React.FC<{ s: number; bg: string; ch: string }> = ({ s, bg, ch }) => (
  <div style={{ width: s, height: s, borderRadius: s / 2, background: bg, color: INK, ...HEAVY, fontSize: s * 0.48, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{ch}</div>
);

const U94Cta: React.FC<CustomProps> = ({ t, props: p }) => {
  const [bx, by, bw, bh] = p.box ?? [110, 252, 860, 570];
  const U = p.u ?? 9;
  const cE = popT(t, p.at, 300, 16);
  const HEAD = 88, FOOT = 118, FY = bh - FOOT;
  const BTN_R = 42, BTN_X = bw - 70, BTN_Y = FY + FOOT / 2;
  const SX = bx + BTN_X - 20, GY = by + FY;                                  // Clawd stands over the send button, feet on the footer line
  const isDm = t >= p.swapAt;
  const sw = lin(t, p.swapAt, p.swapAt + 0.13, 0, 1);
  const nChars = Math.max(0, Math.min(5, Math.floor((t - p.typeAt) * 30) + 1));
  const typed = t < p.pressAt ? "CLEAN".slice(0, t >= p.typeAt ? nChars : 0) : "";
  const focus = t >= p.commentAt && t < p.pressAt;
  const press = t >= p.pressAt && t < p.pressAt + 0.12 ? 1 - Math.abs((t - p.pressAt) / 0.06 - 1) : 0;
  const posted = popT(t, p.pressAt + 0.04, 320, 14);
  const heart = t >= p.pressAt + 0.25;
  const msg = popT(t, p.swapAt + 0.05, 320, 15);
  // Follow button in the header: bumped from below on hitAt
  const FB = { w: 224, h: 60 }, FBX = bw - FB.w - 22, FBC = bx + FBX + FB.w / 2, FBY = (HEAD - FB.h) / 2;
  const bump = t >= p.hitAt && t < p.hitAt + 0.25 ? Math.sin(Math.PI * (t - p.hitAt) / 0.25) : 0;
  const following = t >= p.hitAt;
  // the two thrown cards
  const GW = 96, GH = 112;
  const CARD = [{ x: 28, y: HEAD + 92, w: 545, h: 124 }, { x: 28, y: HEAD + 228, w: 545, h: 124 }];
  const toBox = (q: P): [number, number] => [q[0], q[1]];
  const track: Seg[] = [
    { t0: p.at, t1: p.commentAt, kind: "hold", to: [SX, GY], mood: "happy", dir: -1 },
    { t0: p.commentAt, t1: p.pressAt - 0.2, kind: "hold", to: [SX, GY], mood: "excited", dir: -1 },
    { t0: p.pressAt - 0.2, t1: p.pressAt, kind: "jump", from: [SX, GY], to: [SX, GY], h: 70, stomp: true },
    { t0: p.pressAt, t1: p.swapAt, kind: "hold", to: [SX, GY], mood: "happy", dir: -1 },
    { t0: p.swapAt, t1: p.land[1] + 0.1, kind: "hold", to: [SX, GY], mood: "excited", dir: -1 },
    { t0: p.land[1] + 0.1, t1: p.jumpAt, kind: "hold", to: [SX, GY], pose: "fistpump", dir: -1 },
    { t0: p.jumpAt, t1: p.jumpEnd, kind: "jump", from: [SX, GY], to: [2 * FBC - SX, GY], h: p.jumpH ?? 190 },
    { t0: p.jumpEnd, t1: p.jumpEnd + 2, kind: "hold", to: [2 * FBC - SX, GY], pose: "hooray" },
  ];
  const cl = placeClawd(track, t, toBox);
  const pose = { ...cl.pose };
  const flights = [0, 1].map((k) => {
    const holdC: [number, number] = [cl.x - 10, cl.y - 22 * U - GH / 2];
    const landC: [number, number] = [bx + CARD[k].x + 12 + GW / 2, by + CARD[k].y + CARD[k].h / 2];
    const fp = ease(lin(t, p.throw[k], p.land[k], 0, 1));
    let gc = holdC, rot = 0, sc = Math.min(1, popT(t, p.pick[k], 340, 14));
    if (t >= p.throw[k]) { gc = [holdC[0] + (landC[0] - holdC[0]) * fp, holdC[1] + (landC[1] - holdC[1]) * fp - 70 * Math.sin(Math.PI * fp)]; rot = -360 * fp; sc = 1; }
    return { k, gc, rot, sc, on: t >= p.pick[k] && t < p.land[k], landC };
  });
  if (flights.some((f) => f.on && t < p.throw[f.k])) { pose.armL = "up"; pose.armR = "up"; }
  if ([0, 1].some((k) => t >= p.throw[k] && t < p.throw[k] + 0.12)) { pose.armL = "fwd"; pose.armR = "fwd"; }
  if (t >= p.jumpAt && t < p.jumpEnd) { pose.armL = "high"; pose.armR = "high"; }
  const wipe = (k: number) => ({ opacity: k, transform: `translateX(${(1 - k) * (isDm ? 40 : -40)}px)` });
  const Card: React.FC<{ k: number }> = ({ k }) => {
    const c = CARD[k], ld = popT(t, p.land[k], 320, 13);
    const copied = k === 1 && t >= p.pasteAt;
    return (
      <div style={{ position: "absolute", left: c.x, top: c.y, width: c.w, height: c.h, borderRadius: 24, background: "#EFF1F2", transform: `scale(${interpolate(ld, [0, 1], [0.85, 1])})`, transformOrigin: "0% 50%" }}>
        <div style={{ position: "absolute", left: 12, top: (c.h - GH) / 2, borderRadius: 8, overflow: "hidden", boxShadow: "0 4px 10px rgba(0,0,0,0.18)" }}>{k === 0 ? <GuideCover w={GW} h={GH} /> : <PromptCover w={GW} h={GH} />}</div>
        <div style={{ position: "absolute", left: GW + 36, top: 0, height: c.h, display: "flex", flexDirection: "column", justifyContent: "center", ...HEAVY, color: TEAL_D, fontSize: 38, lineHeight: 1.05 }}>
          {k === 0 ? <><div>THE FULL</div><div style={{ color: RUST }}>GUIDE</div></> : <><div>EXACT</div><div style={{ color: RUST }}>PROMPT</div></>}
        </div>
        {k === 1 && (
          <div style={{ position: "absolute", right: 14, top: (c.h - 56) / 2, height: 56, padding: "0 16px", borderRadius: 28, background: copied ? RUST : TEAL_D, display: "flex", alignItems: "center",
            ...NAME, fontSize: 34, color: INK, transform: `scale(${copied ? interpolate(popT(t, p.pasteAt, 380, 12), [0, 1], [1.25, 1]) : 1})` }}>{copied ? "Copied" : "Copy"}</div>
        )}
      </div>
    );
  };
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
      <div style={{ position: "absolute", left: bx, top: by, width: bw, height: bh, borderRadius: 30, background: "#fff", overflow: "hidden",
        boxShadow: `0 ${10 + 14 * cE}px ${30 + 20 * cE}px rgba(0,0,0,${0.25 + 0.15 * cE})`,
        transform: `translateY(${(1 - cE) * 36}px) scale(${interpolate(cE, [0, 1], [0.94, 1])})`, opacity: Math.min(1, cE * 2.5) }}>
        {/* header */}
        <div style={{ position: "absolute", left: 0, top: 0, width: bw, height: HEAD, borderBottom: `2px solid ${LINE}` }}>
          {!isDm && <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", ...NAME, color: TEAL_D, fontSize: 38, ...wipe(1 - sw) }}>Comments</div>}
          {isDm && (
            <div style={{ position: "absolute", left: 28, top: 0, height: HEAD, display: "flex", alignItems: "center", gap: 18, ...wipe(sw) }}>
              <Avatar s={56} bg={RUST} ch="O" />
              <div style={{ ...NAME, color: TEAL_D, fontSize: 38 }}>oliverknzght</div>
            </div>
          )}
        </div>
        {/* body: comments */}
        {!isDm && (
          <div style={{ position: "absolute", left: 0, top: HEAD, width: bw, height: FY - HEAD, ...wipe(1 - sw) }}>
            <div style={{ position: "absolute", left: 28, top: 14, display: "flex", gap: 18, alignItems: "flex-start" }}>
              <Avatar s={56} bg={RUST} ch="O" />
              <div>
                <div style={{ ...NAME, color: TEAL_D, fontSize: 34 }}>oliverknzght</div>
                <div style={{ ...BODY, color: "#33444A", fontSize: 34, marginTop: 2 }}>Comment <span style={{ ...HEAVY, color: RUST }}>CLEAN</span> for the guide</div>
              </div>
            </div>
            {OTHERS.map((c, i) => (
              <div key={i} style={{ position: "absolute", left: 28, top: 112 + i * 54, display: "flex", gap: 16, alignItems: "center", opacity: Math.min(1, popT(t, p.at + 0.04 * i, 320, 14) * 2) }}>
                <Avatar s={44} bg={c.bg} ch={c.n[0].toUpperCase()} />
                <div style={{ ...NAME, color: TEAL_D, fontSize: 34 }}>{c.n}</div>
                <div style={{ ...HEAVY, color: TEAL_D, fontSize: 36, letterSpacing: 1 }}>CLEAN</div>
                <div style={{ ...BODY, color: GREY, fontSize: 34 }}>{c.ago}</div>
              </div>
            ))}
            {t >= p.pressAt + 0.04 && (
              <div style={{ position: "absolute", left: 20, top: 276, width: 600, height: 80, borderRadius: 16, background: "#FFF1EA", display: "flex", gap: 16, alignItems: "center", padding: "0 8px", boxSizing: "border-box",
                transform: `translateY(${(1 - posted) * 120}px) scale(${interpolate(posted, [0, 1], [0.7, 1])})`, transformOrigin: "0% 50%", opacity: Math.min(1, posted * 2) }}>
                <Avatar s={52} bg={TEAL} ch="Y" />
                <div style={{ ...NAME, color: TEAL_D, fontSize: 34 }}>you</div>
                <div style={{ ...HEAVY, color: RUST, fontSize: 52, lineHeight: 1, letterSpacing: 1 }}>CLEAN</div>
                <div style={{ ...BODY, color: GREY, fontSize: 34 }}>now</div>
                <svg width="46" height="46" viewBox="0 0 24 24" style={{ marginLeft: "auto", marginRight: 8, transform: `scale(${heart ? interpolate(popT(t, p.pressAt + 0.25, 360, 11), [0, 1], [0.6, 1]) : 1})` }}>
                  <path d="M12 21 L4 13 A4.6 4.6 0 0 1 12 6.5 A4.6 4.6 0 0 1 20 13 Z" fill={heart ? RUST : "none"} stroke={heart ? RUST : GREY} strokeWidth="2" />
                </svg>
              </div>
            )}
          </div>
        )}
        {/* body: DM thread */}
        {isDm && (
          <div style={{ position: "absolute", left: 0, top: 0, width: bw, height: FY, ...wipe(sw) }}>
            <div style={{ position: "absolute", left: 28, top: HEAD + 14, display: "flex", alignItems: "flex-end", gap: 14, transform: `scale(${interpolate(msg, [0, 1], [0.6, 1])})`, transformOrigin: "0% 100%", opacity: Math.min(1, msg * 2) }}>
              <Avatar s={44} bg={RUST} ch="O" />
              <div style={{ padding: "12px 24px", borderRadius: 30, background: "#EFF1F2", ...BODY, color: TEAL_D, fontSize: 36, lineHeight: 1.15 }}>Here you go</div>
            </div>
            {t >= p.land[0] && <Card k={0} />}
            {t >= p.land[1] && <Card k={1} />}
          </div>
        )}
        {/* footer */}
        <div style={{ position: "absolute", left: 0, top: FY, width: bw, height: FOOT, borderTop: `2px solid ${LINE}` }}>
          <div style={{ position: "absolute", left: 28, top: (FOOT - 60) / 2 }}><Avatar s={60} bg={TEAL} ch="Y" /></div>
          <div style={{ position: "absolute", left: 108, top: (FOOT - 76) / 2, width: BTN_X - BTN_R - 24 - 108, height: 76, borderRadius: 38, background: "#F4F5F6",
            boxShadow: focus ? `inset 0 0 0 3px ${EMBER}` : `inset 0 0 0 2px ${LINE}`, display: "flex", alignItems: "center", paddingLeft: 28, boxSizing: "border-box" }}>
            {typed ? (
              <span style={{ ...HEAVY, color: TEAL_D, fontSize: 50, letterSpacing: 1 }}>{typed}<span style={{ color: RUST }}>|</span></span>
            ) : (
              <span style={{ ...BODY, color: GREY, fontSize: 34 }}>{isDm ? "Message..." : "Add a comment..."}{focus && <span style={{ color: RUST, opacity: Math.floor(t * 4) % 2 ? 1 : 0 }}>|</span>}</span>
            )}
          </div>
        </div>
      </div>
      {/* the Follow button, drawn in frame px so the bump lines up with his head */}
      {isDm && (
        <div style={{ position: "absolute", left: bx + FBX, top: by + FBY - 14 * bump, width: FB.w, height: FB.h, borderRadius: 14, background: following ? "#EFF1F2" : RUST,
          opacity: sw, display: "flex", alignItems: "center", justifyContent: "center", ...NAME, fontSize: 34, color: following ? TEAL_D : INK,
          transform: `scale(${following ? interpolate(popT(t, p.hitAt, 380, 12), [0, 1], [1.2, 1]) : 1})`, boxShadow: bump > 0 ? `0 0 0 ${8 * bump}px rgba(244,124,74,0.5)` : "none" }}>
          {following ? "Following" : "Follow"}
        </div>
      )}
      {/* the send button */}
      <div style={{ position: "absolute", left: bx + BTN_X - BTN_R, top: by + BTN_Y - BTN_R, width: 2 * BTN_R, height: 2 * BTN_R, borderRadius: BTN_R, background: RUST,
        opacity: Math.min(1, cE * 2.5), transform: `translateY(${(1 - cE) * 36}px) scale(${1 - 0.12 * press}, ${1 - 0.22 * press})`, transformOrigin: "50% 100%",
        boxShadow: t >= p.pressAt && t < p.pressAt + 0.25 ? `0 0 0 ${8 * (1 - (t - p.pressAt) / 0.25)}px rgba(244,124,74,0.6)` : "none", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <svg width="44" height="44" viewBox="0 0 24 24"><path d="M3 11 L21 3 L13 21 L11 13 Z" fill={INK} /></svg>
      </div>
      {/* landing ripples */}
      {flights.map((f) => {
        const l = p.land[f.k]; if (t < l || t >= l + 0.3) return null;
        const c = (t - l) / 0.3, R = 50 + 110 * (1 - Math.pow(1 - c, 3));
        return <div key={`r${f.k}`} style={{ position: "absolute", left: f.landC[0] - R, top: f.landC[1] - R, width: 2 * R, height: 2 * R, borderRadius: "50%", border: `6px solid ${EMBER}`, opacity: 1 - c, boxSizing: "border-box" }} />;
      })}
      {/* the cards in flight */}
      {flights.map((f) => f.on ? (
        <div key={`g${f.k}`} data-clawd="prop" style={{ position: "absolute", left: f.gc[0] - GW / 2, top: f.gc[1] - GH / 2, width: GW, height: GH, borderRadius: 8, overflow: "hidden", boxShadow: "0 10px 20px rgba(0,0,0,0.35)",
          transform: `rotate(${f.rot}deg) scale(${f.sc})` }}>
          {f.k === 0 ? <GuideCover w={GW} h={GH} /> : <PromptCover w={GW} h={GH} />}
        </div>
      ) : null)}
      <Dust track={track} t={t} toBox={toBox} u={U} />
      {cl.visible && <ClawdSprite x={cl.x} y={cl.y} gy={cl.gy} air={cl.air} u={U} pose={pose} id="u94_cta" />}
    </div>
  );
};
export default U94Cta;
