// Reel 95 v2 rebuild (2026-12-10): "Comment MCP and I'll send it straight over to you in the DMs" as a FLAT explainer in
// kit tokens (not Instagram's own UI, no real capture of it exists): a comment card with MCP typed in, a DM window from
// @oliverknzght, and Clawd (custom/_shared/clawd.tsx) who picks up the guide (a thumbnail of the real guide page,
// reels/95/assets/guide_thumb.jpg), carries it over and drops it into the DM, where it lands as the guide message.
// props: at, commentAt, dmAt, msgAt, pickAt, dropAt, track (Clawd segments in frame px), u
import React from "react";
import { Img, interpolate } from "remotion";
import { CustomProps } from "../../src/Section";
import { Card, asset, lin, popT, EMBER, INK, TEAL_D, TEAL, RUST, HEAVY, BODY } from "../../kit";
import { ClawdSprite, Dust, placeClawd, P, Seg } from "../_shared/clawd";

const ease = (p: number) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);

// 2026-12-11 (clawdled1211), optional: cover true draws a DESIGNED guide cover (INK, "5 MCP SETUP GUIDE", the real Claude
// mark) instead of guide_thumb.jpg (no real guide page exists) and drops the "Open guide" line; uniform for Clawd; tags.
const Cover: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, background: INK, borderLeft: `${Math.round(w * 0.08)}px solid ${RUST}`, boxSizing: "border-box", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", gap: h * 0.04 }}>
    <Img src={asset("shared/logos/claude.icon.svg")} style={{ width: w * 0.22, height: w * 0.22 }} />
    <div style={{ ...HEAVY, color: TEAL_D, fontSize: w * 0.24, lineHeight: 0.95, textAlign: "center" }}>5 MCP</div>
    <div style={{ ...HEAVY, color: RUST, fontSize: w * 0.105, lineHeight: 1, textAlign: "center" }}>SETUP GUIDE</div>
  </div>
);

const XDm: React.FC<CustomProps> = ({ t, props: p }) => {
  const at: number = p.at;
  const cE = popT(t, p.commentAt ?? at, 300, 15);
  const dE = popT(t, p.dmAt ?? at, 280, 16);
  const mE = popT(t, p.msgAt, 300, 15);
  const gE = popT(t, p.dropAt, 320, 13);
  const typed = "MCP".slice(0, Math.max(0, Math.min(3, Math.floor((t - (p.typeAt ?? (p.commentAt ?? at) + 0.08)) / 0.07) + 1)));
  const U = p.u ?? 6;
  const toBox = (q: P): [number, number] => [q[0], q[1]];
  const cl = placeClawd(p.track as Seg[], t, toBox);
  // the guide: lying by the comment, then carried above his head, then into the DM slot
  const thumbW = 120, thumbH = 120;
  const floorDoc: [number, number] = p.docAt ?? [210, 770];
  let gx = floorDoc[0], gy = floorDoc[1] - thumbH, rot = -8, gs = 1;
  if (t >= p.pickAt) {
    const lift = ease(lin(t, p.pickAt, p.pickAt + 0.1, 0, 1));
    const hx = cl.x - thumbW / 2, hy = cl.y - 22 * U - thumbH + 4;
    gx = gx + (hx - gx) * lift; gy = gy + (hy - gy) * lift; rot = -8 + 8 * lift;
  }
  const slot = p.slot ?? [700, 560, 270, 150];
  if (t >= p.dropAt - 0.12) {
    const d = ease(lin(t, p.dropAt - 0.12, p.dropAt, 0, 1));
    const hx = cl.x - thumbW / 2, hy = cl.y - 22 * U - thumbH + 4;
    gx = hx + (slot[0] + 12 - hx) * d; gy = hy + (slot[1] + 12 - hy) * d; gs = 1;
  }
  const showLoose = t < p.dropAt;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
      {/* the comment */}
      <div style={{ position: "absolute", left: 70, top: 300, transform: `scale(${interpolate(cE, [0, 1], [0.6, 1])})`, opacity: Math.min(1, cE * 2), transformOrigin: "0% 50%" }}>
        <div style={{ ...HEAVY, color: "rgba(245,247,246,0.6)", fontSize: 26, marginBottom: 12, letterSpacing: 1 }}>COMMENTS</div>
        <Card x={0} y={44} w={440} h={170} radius={26} bg="#fff">
          <div style={{ position: "absolute", left: 24, top: 30, width: 64, height: 64, borderRadius: 32, background: TEAL, color: INK, ...HEAVY, fontSize: 32, display: "flex", alignItems: "center", justifyContent: "center" }}>Y</div>
          <div style={{ position: "absolute", left: 108, top: 26, ...BODY, fontSize: 24, color: "#4A5B61" }}>you <span style={{ color: "#9AA3A6" }}>· now</span></div>
          <div style={{ position: "absolute", left: 106, top: 60, ...HEAVY, fontSize: 72, color: TEAL_D, letterSpacing: 1 }}>{typed}<span style={{ opacity: t < (p.commentAt ?? at) + 0.4 ? (Math.floor(t * 4) % 2 ? 1 : 0) : 0, color: RUST }}>|</span></div>
          <svg width="40" height="40" viewBox="0 0 24 24" style={{ position: "absolute", right: 26, top: 64 }}><path d="M12 21 L4 13 A4.6 4.6 0 0 1 12 6.5 A4.6 4.6 0 0 1 20 13 Z" fill={t >= (p.likeAt ?? 99) ? RUST : "none"} stroke={t >= (p.likeAt ?? 99) ? RUST : "#9AA3A6"} strokeWidth="2" /></svg>
        </Card>
      </div>
      {/* the DM window */}
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: `translateX(${(1 - dE) * 260}px)`, opacity: Math.min(1, dE * 2) }}>
        <Card x={560} y={280} w={450} h={490} radius={26} bg="#16262C">
          <div style={{ position: "absolute", left: 0, top: 0, width: 450, height: 84, borderBottom: "2px solid rgba(245,247,246,0.1)", display: "flex", alignItems: "center", gap: 14, padding: "0 22px", boxSizing: "border-box" }}>
            <div style={{ width: 48, height: 48, borderRadius: 24, background: RUST, color: INK, ...HEAVY, fontSize: 24, display: "flex", alignItems: "center", justifyContent: "center" }}>O</div>
            <div><div style={{ ...HEAVY, color: INK, fontSize: 24 }}>oliverknzght</div><div style={{ ...BODY, color: "rgba(245,247,246,0.55)", fontSize: 18 }}>Direct message</div></div>
          </div>
          {t >= p.msgAt && (
            <div style={{ position: "absolute", right: 22, top: 112, maxWidth: 330, padding: "14px 20px", borderRadius: 22, background: RUST, color: INK, ...BODY, fontSize: 25, lineHeight: 1.25,
              transform: `scale(${interpolate(mE, [0, 1], [0.5, 1])})`, transformOrigin: "100% 0%", opacity: Math.min(1, mE * 2) }}>Here's your free MCP guide</div>
          )}
        </Card>
      </div>
      {/* the guide message, once it lands */}
      {t >= p.dropAt && (
        <div style={{ position: "absolute", left: slot[0], top: slot[1], width: slot[2], height: slot[3], borderRadius: 20, background: INK, transform: `scale(${interpolate(gE, [0, 1], [0.85, 1])})`, transformOrigin: "100% 50%" }}>
          {p.cover ? <div style={{ position: "absolute", left: 12, top: 12, borderRadius: 10, overflow: "hidden", border: "2px solid #C9C2B8" }}><Cover w={thumbW} h={slot[3] - 24} /></div>
            : <Img src={asset("reels/95/assets/guide_thumb.jpg")} style={{ position: "absolute", left: 12, top: 12, width: thumbW, height: slot[3] - 24, objectFit: "cover", objectPosition: "top", borderRadius: 10 }} />}
          <div style={{ position: "absolute", left: thumbW + 26, top: 26, right: 10, ...HEAVY, color: TEAL_D, fontSize: 25, lineHeight: 1.05 }}>5 MCP setup guide</div>
          {!p.cover && <div style={{ position: "absolute", left: thumbW + 26, bottom: 22, ...BODY, color: RUST, fontSize: 20 }}>Open guide</div>}
        </div>
      )}
      {t >= p.dropAt && t < p.dropAt + 0.3 && (() => {
        const c = (t - p.dropAt) / 0.3, R = 60 + 120 * (1 - Math.pow(1 - c, 3));
        return <div style={{ position: "absolute", left: slot[0] + slot[2] / 2 - R, top: slot[1] + slot[3] / 2 - R, width: 2 * R, height: 2 * R, borderRadius: "50%", border: `6px solid ${EMBER}`, opacity: 1 - c, boxSizing: "border-box" }} />;
      })()}
      {showLoose && t >= (p.docShowAt ?? at) && (
        <div data-clawd="prop" style={{ position: "absolute", left: gx, top: gy, width: thumbW, height: thumbH, transform: `rotate(${rot}deg) scale(${gs})`, borderRadius: 10, background: INK, boxShadow: "0 8px 18px rgba(0,0,0,0.35)", overflow: "hidden",
          opacity: Math.min(1, popT(t, p.docShowAt ?? at, 300, 15) * 2) }}>
          {p.cover ? <Cover w={thumbW} h={thumbH} /> : <Img src={asset("reels/95/assets/guide_thumb.jpg")} style={{ width: thumbW, height: thumbH, objectFit: "cover" }} />}
        </div>
      )}
      <Dust track={p.track} t={t} toBox={toBox} u={U} />
      {cl.visible && <ClawdSprite x={cl.x} y={cl.y} gy={cl.gy} air={cl.air} u={U} pose={{ ...cl.pose, item: 0, armL: t >= p.pickAt && t < p.dropAt ? "up" : cl.pose.armL, armR: t >= p.pickAt && t < p.dropAt ? "up" : cl.pose.armR }} uniform={p.uniform} id="xdm" />}
    </div>
  );
};
export default XDm;
