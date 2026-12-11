// h94_v2_hoover (2026-12-11, clawd1211, h94_ agent; reel 94 s1_hack v2): "People are using Claude to hack their smart TVs and
// wipe out all their built-in apps". HOOVER (option 2). The living room TV crammed with a promo banner and app tiles; Clawd
// stomps at it holding the wand of a pixel canister vacuum (frame 0); fist pump on "Claude" and the vacuum switches on; on
// "hack" he slams the nozzle onto the glass (glitch); "TVs" the apps start to wobble toward it; on "wipe" he marches the
// nozzle across the screen and every column is SUCKED off into the hose, filling the clear bin; on "apps" the screen is clean,
// the bin is full and he cheers. Lays out from panel (split or screen, see h94_kit roomLayout).
// props: at, until, claudeAt, jumpAt, hackAt, tvsAt, windAt, wipeAt, wipeEnd, appsAt
import React from "react";
import { CustomProps } from "../../src/Section";
import { popT, INK, RUST, EMBER, TEAL } from "../../kit";
import { ClawdSprite, Dust, placeClawd, P, Seg } from "../_shared/clawd";
import { roomLayout, Room, TV, Clutter, Glints, APPS, Tile, Strip, TILE, BAN, STRIP_W, tileXY, clamp, ease, rnd, claw } from "./h94_kit";

const H94V2Hoover: React.FC<CustomProps> = ({ t, props: p, panel }) => {
  const at = p.at ?? 0;
  if (t < at || (p.until !== undefined && t >= p.until)) return null;
  const { claudeAt, jumpAt, hackAt, tvsAt, windAt, wipeAt, wipeEnd, appsAt } = p;
  const L = roomLayout(panel, 9, 14);
  const { SCREEN: S, FEET, U, K } = L;
  const X0 = L.FULL ? 330 : 330, X1 = L.FULL ? 700 : 690;
  const BX0 = S.x + 40 * K, BX1 = S.x + S.w - 30 * K, NY = S.y + S.h * 0.6;
  const prog = (tt: number) => clamp((tt - wipeAt) / (wipeEnd - wipeAt));
  const nxAt = (tt: number) => BX0 + (BX1 - BX0) * ease(prog(tt));
  // when the nozzle reaches each column (piece centre x), inverted from the eased sweep
  const reach = (x: number) => { const q = clamp((x - BX0) / (BX1 - BX0)); let lo = 0, hi = 1; for (let i = 0; i < 20; i++) { const m = (lo + hi) / 2; if (ease(m) < q) lo = m; else hi = m; } return wipeAt + lo * (wipeEnd - wipeAt); };
  type Pc = { kind: "tile" | "strip"; i: number; cx: number; cy: number; k: number };
  const pcs: Pc[] = [];
  for (let c = 0; c < 6; c++) {
    const cx = S.x + (BAN.x + (c + 0.5) * STRIP_W) * K;
    pcs.push({ kind: "strip", i: c, cx, cy: S.y + (BAN.y + BAN.h / 2) * K, k: reach(cx) });
  }
  APPS.forEach((_, i) => { const xy = tileXY(i), cx = S.x + (xy.x + TILE.w / 2) * K; pcs.push({ kind: "tile", i, cx, cy: S.y + (xy.y + TILE.h / 2) * K, k: reach(cx) + (i >= 6 ? 0.04 : 0.02) }); });
  const gone = (kind: string, i: number) => { const q = pcs.find((z) => z.kind === kind && z.i === i)!; return t >= q.k; };
  const sucked = pcs.filter((q) => t >= q.k + 0.18).length;
  // ---- Clawd ----
  const track: Seg[] = [
    { t0: at, t1: claudeAt, kind: "hold", pose: "stomp", to: [X0, FEET], mood: "angry", emote: "anger" },
    { t0: claudeAt, t1: jumpAt, kind: "hold", pose: "fistpump", dir: -1, to: [X0, FEET], mood: "excited", emote: "sparkles" },
    { t0: jumpAt, t1: hackAt, kind: "hold", to: [X0, FEET], mood: "excited" },
    { t0: hackAt, t1: wipeAt, kind: "hold", to: [X0, FEET], mood: "smug" },
    { t0: tvsAt, t1: tvsAt + 0.3, kind: "fx", mood: "excited", emote: "exclaim" },
    { t0: windAt, t1: wipeAt, kind: "fx", mood: "strain" },
    { t0: wipeAt, t1: wipeEnd, kind: "run", from: [X0, FEET], to: [X1, FEET], dir: 1, mood: "strain" },
    { t0: wipeEnd, t1: appsAt, kind: "hold", to: [X1, FEET], mood: "wide" },
    { t0: appsAt, t1: appsAt + 2, kind: "hold", pose: "hooray", to: [X1, FEET], mood: "excited", emote: "sparkles" },
  ];
  const toBox = (q: P): [number, number] => [q[0], q[1]];
  const pl = placeClawd(track, t, toBox);
  const onGlass = t >= hackAt && t < wipeEnd + 0.1;
  if (t >= jumpAt && t < appsAt) { pl.pose.armR = "up"; pl.pose.armL = "fwd"; pl.pose.lx = -1; }
  const cl = claw(pl.x, pl.y, U, pl.pose.armR, pl.pose.dy);
  // nozzle: upright above his head, then on the glass from "hack", sweeping on "wipe", lifted after
  const rest: [number, number] = [cl[0] - 1 * U, cl[1] - 15 * U];
  const glass: [number, number] = [t >= wipeAt ? nxAt(t) : BX0, NY];
  const slam = ease((t - jumpAt) / (hackAt - jumpAt));
  let nz: [number, number] = t < jumpAt ? rest : t < hackAt ? [rest[0] + (glass[0] - rest[0]) * slam, rest[1] + (glass[1] - rest[1]) * slam] : glass;
  if (t >= wipeEnd + 0.1) { const b = ease((t - wipeEnd - 0.1) / 0.15); nz = [glass[0] + (rest[0] - glass[0]) * b, glass[1] + (rest[1] - glass[1]) * b]; }
  const on = t >= claudeAt;
  const hum = on ? Math.sin(t * 70) * 0.06 * U : 0;
  const CAN = { x: L.PANEL.x + 30 + (L.FULL ? 10 : 0), w: 13 * U, h: 9 * U };
  const canY = FEET - CAN.h;
  const hoseFrom: [number, number] = [CAN.x + CAN.w * 0.75, canY + 1 * U];
  const glitch = t >= hackAt && t < hackAt + 0.22 ? 1 - (t - hackAt) / 0.22 : 0;
  const wob = (i: number) => (t >= tvsAt && t < wipeEnd ? Math.sin(t * 40 + i) * 5 * clamp((t - tvsAt) / 0.3) : 0);
  const jit = (i: number) => (t >= tvsAt && t < wipeEnd ? Math.sin(t * 33 + i * 2) * 2 : 0);
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
      <Room L={L} />
      <TV L={L} punch={t >= hackAt && t < hackAt + 0.2 ? 1 + 0.02 * Math.sin(((t - hackAt) / 0.2) * Math.PI) : 1}
        screen={<>
          <Clutter hide={gone} wob={wob} jit={jit} clip={t >= wipeAt ? `inset(0 0 0 ${(nxAt(t) - S.x) / K}px)` : undefined} />
          {glitch > 0 && [0, 1, 2, 3].map((k) => <div key={k} style={{ position: "absolute", left: 0, top: 60 + k * 95 + ((t * 300) % 40), width: 760, height: 14, background: [EMBER, TEAL, RUST, "#3A5BA0"][k], opacity: 0.6 * glitch, mixBlendMode: "screen" }} />)}
        </>}
        over={t >= wipeAt ? <div style={{ position: "absolute", left: 0, top: 0, width: nxAt(t) - S.x, height: S.h, background: "linear-gradient(115deg, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0) 40%)" }} /> : undefined} />
      {t >= appsAt && <Glints L={L} t={t} at={appsAt + 0.04} />}
      {/* pieces being sucked into the nozzle */}
      {pcs.map((q, n) => {
        if (t < q.k || t >= q.k + 0.18) return null;
        const s = ease((t - q.k) / 0.18);
        const x = q.cx + (nz[0] - q.cx) * s, y = q.cy + (nz[1] - q.cy) * s, sc = K * (1 - 0.85 * s);
        return <div key={n} data-clawd="prop" data-clawd-id="piece" style={{ position: "absolute", left: x, top: y, width: 0, height: 0, transform: `scale(${sc}) rotate(${(rnd(n, 2) - 0.5) * 300 * s}deg)` }}>
          <div style={{ position: "absolute", left: q.kind === "tile" ? -TILE.w / 2 : -STRIP_W / 2, top: q.kind === "tile" ? -TILE.h / 2 : -BAN.h / 2 }}>{q.kind === "tile" ? <Tile i={q.i} /> : <Strip c={q.i} />}</div>
        </div>;
      })}
      {/* suction streaks into the nozzle mouth */}
      {t >= wipeAt && t < wipeEnd && [0, 1, 2, 3, 4, 5].map((k) => {
        const ph = (t * 4 + k / 6) % 1, a = (k / 6) * Math.PI * 2 + 0.4;
        const r = (1 - ph) * 9 * U;
        return <div key={"s" + k} style={{ position: "absolute", left: nz[0] + Math.cos(a) * r - 0.4 * U, top: nz[1] + Math.sin(a) * r - 0.15 * U, width: 1.6 * U, height: 0.3 * U, borderRadius: 2, background: "#FFFFFF", opacity: 0.7 * ph, transform: `rotate(${(a * 180) / Math.PI}deg)` }} />;
      })}
      {/* the canister vacuum: clear bin filling with what it sucks */}
      <div data-clawd="prop" data-clawd-id="canister" style={{ position: "absolute", left: CAN.x, top: canY + hum, width: CAN.w, height: CAN.h }}>
        <div style={{ position: "absolute", left: 0, top: 2 * U, width: CAN.w, height: CAN.h - 3 * U, borderRadius: 2 * U, background: RUST, boxShadow: "inset 0 -0.8em 0 rgba(0,0,0,0.18)" }} />
        <div style={{ position: "absolute", left: 1 * U, top: 0, width: 7 * U, height: 6 * U, borderRadius: `${2 * U}px ${2 * U}px ${0.6 * U}px ${0.6 * U}px`, background: "rgba(191,227,234,0.45)", border: `${0.35 * U}px solid #E8F4F6`, boxSizing: "border-box", overflow: "hidden" }}>
          {Array.from({ length: sucked }, (_, j) => <div key={j} style={{ position: "absolute", left: (j % 4) * 1.5 * U + 0.2 * U, bottom: Math.floor(j / 4) * 1.1 * U, width: 1.3 * U, height: 1 * U, borderRadius: 2, background: APPS[(j * 5) % 12].c }} />)}
        </div>
        <div style={{ position: "absolute", left: 9.5 * U, top: 3 * U, width: 1.6 * U, height: 1.6 * U, borderRadius: U, background: on ? "#7CF29A" : "#3B4A40", boxShadow: on ? "0 0 10px #7CF29A" : "none" }} />
        {[1.8, 10.2].map((wx, k) => <div key={k} style={{ position: "absolute", left: wx * U - 1.2 * U, top: CAN.h - 2.4 * U, width: 2.4 * U, height: 2.4 * U, borderRadius: 2 * U, background: "#141C20", border: `${0.4 * U}px solid #2B3A40`, boxSizing: "border-box" }} />)}
      </div>
      {/* hose (canister to his claw) and wand (claw to nozzle) */}
      <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        <path data-clawd="prop" data-clawd-id="hose" d={`M ${hoseFrom[0]} ${hoseFrom[1]} Q ${(hoseFrom[0] + cl[0]) / 2} ${Math.max(hoseFrom[1], cl[1]) + 5 * U} ${cl[0]} ${cl[1]}`} fill="none" stroke="#2B3A40" strokeWidth={1.5 * U} strokeLinecap="round" />
        <path d={`M ${hoseFrom[0]} ${hoseFrom[1]} Q ${(hoseFrom[0] + cl[0]) / 2} ${Math.max(hoseFrom[1], cl[1]) + 5 * U} ${cl[0]} ${cl[1]}`} fill="none" stroke="#3F5560" strokeWidth={0.5 * U} strokeDasharray={`${0.5 * U} ${0.9 * U}`} />
        <line data-clawd="prop" data-clawd-id="wand" x1={cl[0]} y1={cl[1]} x2={nz[0]} y2={nz[1]} stroke="#9AA3A6" strokeWidth={0.9 * U} strokeLinecap="round" />
      </svg>
      {/* nozzle head (vertical, flat on the glass) */}
      <div data-clawd="prop" data-clawd-id="nozzle" style={{ position: "absolute", left: nz[0] - 1.3 * U, top: nz[1] - 4.5 * U, width: 2.6 * U, height: 9 * U, borderRadius: 0.8 * U, background: "#22323A", boxShadow: `inset 0 0 0 ${0.4 * U}px #2B3A40` }}>
        <div style={{ position: "absolute", left: 0.9 * U, top: 1 * U, width: 0.8 * U, height: 7 * U, background: onGlass ? "#000" : "#22323A" }} />
      </div>
      <Dust track={track} t={t} toBox={toBox} u={U} />
      {pl.visible && <ClawdSprite x={pl.x} y={pl.y} gy={pl.gy} air={pl.air} u={U} pose={pl.pose} id="h94_v2_hoover" />}
    </div>
  );
};
export default H94V2Hoover;
