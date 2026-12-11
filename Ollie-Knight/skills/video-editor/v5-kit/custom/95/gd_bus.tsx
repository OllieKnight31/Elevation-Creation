// gd_bus (2026-12-11, gd_ variants, reel 95 s01 v2): "...these five MCPs installed, you're generally missing out" as
// MISSING THE BUS. Plain Clawd waits at a Claude bus stop; the MCP bus pulls in, the five uniformed Clawds pop up in its
// windows, badges punch on "MCPs", the door opens on "installed"; he runs for it, the door shuts in his face on "missing",
// the bus speeds off (windows streak) and he is left in the dust on "out". Everything is in frame px from the generator.
// props: at, until?, ground, road? {x0, x1}, stop? {x, h, logo}, bus {w, h, x: [[t, x]], stopAt?, door: [[t, 0|1]],
//   seats: [{uniform, popAt, badgeAt}], u, label, streak?: [[t, v]]}, actors: Actor[] (hero), dust?: [{at, x, y}]
import React from "react";
import { interpolate } from "remotion";
import { CustomProps } from "../../src/Section";
import { HEAVY, INK, RUST, EMBER, TEAL, TEAL_D, popT } from "../../kit";
import { ClawdSprite, makePose } from "../_shared/clawd";
import { Actors, Actor, kLin, kStep } from "../_shared/actors";
import { IconTile } from "../_shared/icon";

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));

export const Dusts: React.FC<{ t: number; list?: { at: number; x: number; y: number; s?: number }[] }> = ({ t, list }) => (
  <>
    {(list ?? []).map((d, i) => {
      const c = (t - d.at) / 0.5; if (c < 0 || c > 1) return null;
      const s = d.s ?? 1;
      return [0, 1, 2, 3, 4].map((k) => {
        const a = (k / 4) * Math.PI - Math.PI, R = (30 + 90 * c) * s, r = (26 - 14 * c) * s;
        return <div key={i + "-" + k} style={{ position: "absolute", left: d.x + Math.cos(a) * R - r, top: d.y + Math.sin(a) * R * 0.5 - r, width: 2 * r, height: 2 * r, background: "#C9C2B8", opacity: 0.8 * (1 - c), borderRadius: 4 }} />;
      });
    })}
  </>
);

const GdBus: React.FC<CustomProps> = ({ t, props: p }) => {
  const G = p.ground;
  const b = p.bus;
  const S = b.w / 900, H = b.h;
  const bx = kLin(b.x, t, b.x[0][1]);
  const sq = b.stopAt !== undefined && t >= b.stopAt ? Math.exp(-(t - b.stopAt) * 9) * Math.sin((t - b.stopAt) * 30) : 0;
  const door = kLin((b.door ?? []).map((d: number[]) => [d[0], d[1]]), t, 0);
  const streak = kLin(b.streak, t, 0);
  const by = G - 40 * S - H;                                   // bus body top (wheels below)
  const W = b.win ?? { x0: 230, step: 130, w: 112, y: 60, h: 150 };
  const wins = [0, 1, 2, 3, 4].map((i) => ({ x: (W.x0 + i * W.step) * S, y: W.y * S, w: W.w * S, h: W.h * S }));
  const DX = (b.doorX ?? 116) * S;
  const stop = p.stop;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
      {p.card && (
        <div style={{ position: "absolute", left: p.card[0], top: p.card[1], width: p.card[2], height: p.card[3], borderRadius: 22, overflow: "hidden", background: TEAL, boxShadow: "0 10px 30px rgba(0,0,0,0.25)" }}>
          {[0, 1, 2, 3, 4, 5, 6, 7].map((k) => { const bw = p.card[2] / 8, bh = 120 + ((k * 73) % 5) * 45; return <div key={k} style={{ position: "absolute", left: k * bw + 6, top: G - p.card[1] - bh, width: bw - 12, height: bh, background: "#0E3F49" }}>{[0, 1, 2].map((r) => <div key={r} style={{ position: "absolute", left: bw * 0.2, top: 20 + r * 40, width: bw * 0.18, height: 18, background: "#1D6573" }} />)}</div>; })}
        </div>
      )}
      {/* road */}
      {p.road && <div style={{ position: "absolute", left: p.road.x0, top: G, width: p.road.x1 - p.road.x0, height: 36 * S, background: "#2B3A40", borderTop: `6px solid ${TEAL_D}` }}>
        {[0, 1, 2, 3, 4, 5, 6].map((k) => <div key={k} style={{ position: "absolute", left: 30 + k * 150 * S, top: 14 * S, width: 70 * S, height: 8 * S, background: INK, opacity: 0.6 }} />)}
      </div>}
      {/* bus stop */}
      {stop && <div style={{ position: "absolute", left: stop.x - 6 * S, top: G - stop.h, width: 12 * S, height: stop.h, background: TEAL_D }}>
        <div style={{ position: "absolute", left: -44 * S, top: -10 * S, width: 100 * S, height: 100 * S, borderRadius: 50 * S, background: INK, border: `${8 * S}px solid ${RUST}`, boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <IconTile logo={stop.logo ?? "claude"} size={56 * S} radius={10 * S} bg={INK} set="busstop" />
        </div>
      </div>}
      {/* the bus */}
      <div style={{ position: "absolute", left: bx, top: by, width: b.w, height: H + 40 * S, transform: `scale(${1 + 0.03 * sq}, ${1 - 0.05 * sq})`, transformOrigin: "50% 100%" }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: b.w, height: H, background: EMBER, borderRadius: `${46 * S}px ${30 * S}px ${12 * S}px ${12 * S}px`, boxShadow: `inset 0 ${-26 * S}px 0 ${RUST}, 0 ${10 * S}px 0 rgba(0,0,0,0.25)`, border: `${6 * S}px solid ${TEAL_D}`, boxSizing: "border-box" }} />
        {/* destination board */}
        <div style={{ position: "absolute", left: 230 * S, top: -64 * S, width: 380 * S, height: 70 * S, background: TEAL_D, borderRadius: 10 * S, display: "flex", alignItems: "center", justifyContent: "center", ...HEAVY, color: EMBER, fontSize: 46 * S }}>{b.label}</div>
        {/* windscreen + door at the front (left) */}
        <div style={{ position: "absolute", left: 22 * S, top: 50 * S, width: 80 * S, height: 190 * S, background: "#BFE3EA", borderRadius: `${24 * S}px ${6 * S}px ${6 * S}px ${6 * S}px`, border: `${5 * S}px solid ${TEAL_D}`, boxSizing: "border-box" }} />
        <div style={{ position: "absolute", left: DX, top: 50 * S, width: 96 * S, height: H - 70 * S, background: TEAL_D, borderRadius: 6 * S, overflow: "hidden" }}>
          <div style={{ position: "absolute", left: 0, top: 0, width: 48 * S * (1 - door), height: "100%", background: "#BFE3EA", borderRight: `${4 * S}px solid ${TEAL_D}`, boxSizing: "border-box" }} />
          <div style={{ position: "absolute", right: 0, top: 0, width: 48 * S * (1 - door), height: "100%", background: "#BFE3EA", borderLeft: `${4 * S}px solid ${TEAL_D}`, boxSizing: "border-box" }} />
        </div>
        {/* windows with the five */}
        {wins.map((w, i) => {
          const s = b.seats?.[i];
          const on = !b.roof && s && t >= s.popAt && streak < 0.5;
          const e = on ? popT(t, s.popAt, 340, 13) : 0;
          const bp = s && s.badgeAt !== undefined && t >= s.badgeAt ? 1 + 0.25 * Math.max(0, 1 - (t - s.badgeAt) / 0.15) : 1;
          const u = b.u ?? 6;
          const fx = bx + w.x + w.w / 2, fy = by + w.y + w.h + 40 * S * (1 - e) + 18 * S;    // feet below the sill: lower body hidden
          return (
            <React.Fragment key={i}>
              <div style={{ position: "absolute", left: w.x, top: w.y, width: w.w, height: w.h, background: "#BFE3EA", border: `${5 * S}px solid ${TEAL_D}`, boxSizing: "border-box", borderRadius: 8 * S, overflow: "hidden" }}>
                {on && (
                  <div style={{ position: "absolute", left: -(bx + w.x), top: -(by + w.y), width: 1080, height: 1920 }}>
                    <ClawdSprite x={fx} y={fy} u={u} pose={makePose(t, { mood: "excited" } as any)} uniform={s.uniform} badgePop={bp} shadow={false} id={`bus_${i}`} />
                  </div>
                )}
                {streak > 0 && [0, 1, 2].map((k) => <div key={k} style={{ position: "absolute", left: -20, top: (20 + k * 45) * S, width: w.w + 40, height: 12 * S, background: INK, opacity: streak * 0.9 }} />)}
              </div>
            </React.Fragment>
          );
        })}
        {b.roof && (b.seats ?? []).map((s: any, i: number) => {
          if (t < s.popAt || (s.hideAt !== undefined && t >= s.hideAt + 0.1)) return null;
          const e = popT(t, s.popAt, 340, 13), u = b.u ?? 8;
          const hd = s.hideAt !== undefined && t >= s.hideAt ? (t - s.hideAt) / 0.1 : 0;
          const bp = s.badgeAt !== undefined && t >= s.badgeAt ? 1 + 0.25 * Math.max(0, 1 - (t - s.badgeAt) / 0.15) : 1;
          const fx = bx + (b.roof.x0 + i * b.roof.step) * S, fy = by + 4;
          const pose = makePose(t, (t >= (b.cheerAt ?? 99) ? { armL: "up", armR: "up", mood: "excited", dy: -2 * Math.abs(Math.sin((t - b.cheerAt) * 14)) } : { mood: "happy" }) as any);
          return (
            <div key={"r" + i} style={{ position: "absolute", left: -bx, top: -by, width: 1080, height: 1920, transform: `translateY(${hd * 70}px) scale(${0.3 + 0.7 * e})`, transformOrigin: `${fx}px ${fy}px`, opacity: 1 - hd }}>
              <ClawdSprite x={fx} y={fy} u={u} pose={pose} uniform={s.uniform} badgePop={bp} shadow={false} id={`bus_${i}`} />
            </div>
          );
        })}
        {b.roof && <div style={{ position: "absolute", left: 200 * S, top: -10 * S, width: b.w - 230 * S, height: 10 * S, background: TEAL_D }} />}
        {/* wheels */}
        {[170, 740].map((wx) => (
          <div key={wx} style={{ position: "absolute", left: wx * S - 56 * S, top: H - 50 * S, width: 112 * S, height: 112 * S, borderRadius: 56 * S, background: TEAL_D, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ width: 44 * S, height: 44 * S, borderRadius: 22 * S, background: INK, transform: `rotate(${bx * 2}deg)` }}><div style={{ width: 8 * S, height: 22 * S, marginLeft: 18 * S, background: TEAL_D }} /></div>
          </div>
        ))}
        {streak > 0 && [0, 1, 2, 3].map((k) => <div key={"sl" + k} style={{ position: "absolute", left: b.w + 20 * S, top: (60 + k * 60) * S, width: 160 * S * streak, height: 10 * S, background: INK, opacity: 0.7 * streak }} />)}
      </div>
      <Dusts t={t} list={p.dust} />
      <Actors actors={(p.actors ?? []) as Actor[]} t={t} />
    </div>
  );
};
export default GdBus;
