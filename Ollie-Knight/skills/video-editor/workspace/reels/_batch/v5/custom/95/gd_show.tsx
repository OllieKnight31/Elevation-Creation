// gd_show (2026-12-11, gd_ variants): a pixel TALENT SHOW stage. Velvet curtains that part and close, a plank stage,
// numbered spots with spotlights that snap on and off, confetti. Reel 95 s01 v5 (the five MCPs take a bow, then the lights
// go out on "missing out") and s11 v5 (the guide gets its spotlight). Frame px from the generator.
// props: at, until?, box [x, y, w, h] (the stage card), floor (y of the stage boards), curtain: [[t, open 0..1]],
//   lights: [{x, on: [[t, v]], w?}], placards?: [{x, text, at}], confetti?: {at, dur?}, actors: Actor[], title?: {text, at}
import React from "react";
import { CustomProps } from "../../src/Section";
import { HEAVY, INK, RUST, EMBER, TEAL, TEAL_D, popT } from "../../kit";
import { Actors, Actor, kLin } from "../_shared/actors";

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const CONF = [EMBER, INK, "#2EAD33", "#1070E0", "#F0A0F0", "#F05010"];

const GdShow: React.FC<CustomProps> = ({ t, props: p }) => {
  const [x0, y0, w, h] = p.box;
  const F = p.floor;
  const open = clamp(kLin(p.curtain, t, 1));
  const cw = (w / 2) * (1 - 0.82 * open);
  const pleats = (side: number) => [...Array(6)].map((_, k) => (
    <div key={k} style={{ position: "absolute", top: 0, left: side < 0 ? (cw / 6) * k : undefined, right: side > 0 ? (cw / 6) * k : undefined, width: cw / 12, height: "100%", background: "rgba(0,0,0,0.18)" }} />
  ));
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
      <div style={{ position: "absolute", left: x0, top: y0, width: w, height: h, borderRadius: 22, overflow: "hidden", background: "#0E2229", boxShadow: "0 10px 30px rgba(0,0,0,0.3)" }}>
        {/* back wall + stage boards */}
        <div style={{ position: "absolute", left: 0, top: F - y0, width: w, height: h - (F - y0), background: "#8E3514" }}>
          {[...Array(Math.ceil(w / 120))].map((_, k) => <div key={k} style={{ position: "absolute", left: k * 120 + ((k % 2) * 60), top: 8, width: 5, height: h, background: "#6E2A10" }} />)}
          <div style={{ position: "absolute", left: 0, top: 0, width: w, height: 10, background: EMBER }} />
        </div>
        {/* spotlights (cones from the top) */}
        {(p.lights ?? []).map((L: any, i: number) => {
          const v = clamp(kLin(L.on, t, 0)); if (v <= 0.01) return null;
          const lw = L.w ?? 150, lx = L.x - x0;
          return (
            <React.Fragment key={i}>
              <div style={{ position: "absolute", left: 0, top: 0, width: w, height: h, clipPath: `polygon(${lx - 18}px 0, ${lx + 18}px 0, ${lx + lw / 2}px ${F - y0}px, ${lx - lw / 2}px ${F - y0}px)`, background: `linear-gradient(rgba(255,240,200,${0.05 * v}), rgba(255,240,200,${0.38 * v}))` }} />
              <div style={{ position: "absolute", left: lx - lw / 2, top: F - y0 - 12, width: lw, height: 26, borderRadius: "50%", background: `rgba(255,240,200,${0.55 * v})` }} />
            </React.Fragment>
          );
        })}
        {/* the title board */}
        {p.title && t >= p.title.at && (
          <div style={{ position: "absolute", left: 0, width: w, top: 26, textAlign: "center", ...HEAVY, color: EMBER, fontSize: p.title.size ?? 56, transform: `scale(${0.6 + 0.4 * popT(t, p.title.at, 320, 14)})` }}>{p.title.text}</div>
        )}
        {/* curtains */}
        <div style={{ position: "absolute", left: 0, top: 0, width: cw, height: h, background: RUST, boxShadow: "inset -10px 0 0 rgba(0,0,0,0.25)" }}>{pleats(-1)}</div>
        <div style={{ position: "absolute", right: 0, top: 0, width: cw, height: h, background: RUST, boxShadow: "inset 10px 0 0 rgba(0,0,0,0.25)" }}>{pleats(1)}</div>
        <div style={{ position: "absolute", left: 0, top: 0, width: w, height: 30, background: "#7A2E12" }} />
      </div>
      {/* numbered placards on the stage lip */}
      {(p.placards ?? []).map((q: any, i: number) => {
        if (t < q.at) return null;
        const e = popT(t, q.at, 340, 13);
        return <div key={i} style={{ position: "absolute", left: q.x - 30, top: F + 18, width: 60, height: 50, background: INK, borderRadius: 8, border: `4px solid ${TEAL_D}`, boxSizing: "border-box", ...HEAVY, color: TEAL_D, fontSize: 36, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${e})` }}>{q.text}</div>;
      })}
      <Actors actors={(p.actors ?? []) as Actor[]} t={t} />
      {/* confetti */}
      {p.confetti && t >= p.confetti.at && t < p.confetti.at + (p.confetti.dur ?? 0.9) && [...Array(36)].map((_, k) => {
        const c = (t - p.confetti.at) / (p.confetti.dur ?? 0.9);
        const sx = x0 + 40 + ((k * 97) % (w - 80)), sy = y0 + 40 + c * (h * 0.7) + ((k * 53) % 120) * c;
        return <div key={"cf" + k} style={{ position: "absolute", left: sx + Math.sin(c * 9 + k) * 14, top: sy, width: 14, height: 20, background: CONF[k % CONF.length], transform: `rotate(${k * 40 + c * 360}deg)`, opacity: 1 - c * 0.6 }} />;
      })}
    </div>
  );
};
export default GdShow;
