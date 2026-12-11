// hf_studio (2026-12-11, fix1211, s08_hyperframes + s08_motion): Director Clawd's HyperFrames beats for reel 95.
// Ollie's rule: no crops of the real studio and no pans; the real studio is only ever shown WHOLE (presentwin, or here the
// whole window with a nested copy for the frame-in-frame) and the timeline is a clean REBUILT strip.
// props.beat:
//   "slate"    row 27 pre-snap: a giant clapperboard chalked "HyperFrames" then "from HeyGen"; Clawd jumps on the stick
//              and slams it shut on "HeyGen" (props: at, line2At, jump [t0, t1], snap)
//   "timeline" row 28b: RebuiltWin of the HyperFrames timeline; Clawd carries a giant pen and writes 5 keyframes along the
//              Cards lane (1 per 3 f from `writeAt`); on `playAt` the playhead runs and the preview builds the 5 cards
//   "chair"    row 30: Clawd in a director's chair with popcorn beside HeyGen's film (impressed at `wowAt`, burst at
//              `burstAt`), credit line under the film
//   "droste"   row 31: the WHOLE real studio window presents itself; Clawd points out at the viewer, then on `revealAt`
//              the preview shows the studio itself (frame in frame, 2 levels) and he points at it
import React from "react";
import { Img, staticFile, interpolate } from "remotion";
import { CustomProps } from "../../src/Section";
import { popT, INK, RUST, EMBER, TEAL, TEAL_D, HEAVY, BODY } from "../../kit";
import { ClawdSprite, Dust, placeClawd, makePose, actPose, P, Seg } from "../_shared/clawd";
import { IconTile } from "../_shared/icon";
import { RebuiltWinView, AddressBar, presentAt, PANEL } from "../_shared/rebuiltwin";

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ease = (p: number) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
const id: (q: P) => [number, number] = (q) => [q[0], q[1]];
const LOGO_HF = "hyperframes", LOGO_HG = "heygen";
export const MCPS = ["perplexity", "playwright", "firecrawl", "hyperframes", "chrome"];

// ================================================================= slate
const Slate: React.FC<{ t: number; p: any; panel?: any }> = ({ t, p, panel }) => {
  const at = p.at, snap = p.snap, l2 = p.line2At;
  const scr = panel?.mode === "screen";
  // split: board left, Clawd on the ground right; screen (fix1211 variants): a tall board right, Clawd starts low left
  const L = scr ? { BX: 300, BW: 640, BY: 800, BH: 420, SH: 80, k: 1.45, u: 12, g0: [196, 1300], land: [800, 720], h: 260 }
                : { BX: 84, BW: 580, BY: 560, BH: 230, SH: 50, k: 1, u: p.u ?? 9.6, g0: p.drop ? [880, 520] : [860, 790], land: [564, 510], h: p.drop ? 40 : 150 };
  const { BX, BW, BY, BH, SH, k } = L;
  const open = t < snap - 0.1 ? 1 : t < snap ? 1 - ease((t - (snap - 0.1)) / 0.1) : 0;
  const shake = t >= snap && t < snap + 0.2 ? Math.sin((t - snap) * 90) * 5 * k * (1 - (t - snap) / 0.2) : 0;
  const e1 = popT(t, at, 300, 16), e2 = popT(t, l2, 300, 16);
  const track: Seg[] = [
    { t0: at, t1: p.jump[0], kind: "hold", to: [L.g0[0], L.g0[1], "card"], mood: "excited", dir: scr ? 1 : -1 } as Seg,
    { t0: p.jump[0], t1: p.jump[1], kind: "jump", from: [L.g0[0], L.g0[1], "card"], to: [L.land[0], L.land[1], "card"], h: L.h, stomp: true } as Seg,
    { t0: p.jump[1], t1: p.until ?? snap + 1, kind: "hold", to: [L.land[0], L.land[1], "card"], pose: "press", mood: "excited", emote: "sparkles" } as Seg,
  ];
  const pl = placeClawd(track, t, id);
  const stripes = (n: number, w: number, h: number, off: number) => Array.from({ length: n }, (_, i) =>
    <path key={i} d={`M${i * w * 2 + off} ${h} L${i * w * 2 + w + off} 0 L${i * w * 2 + 2 * w + off} 0 L${i * w * 2 + w + off} ${h} Z`} fill={INK} />);
  const SB = 34 * k;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: `translateY(${shake}px)` }}>
      <div style={{ position: "absolute", left: BX - 10, top: BY + BH - 8, width: BW + 20, height: 22 * k, borderRadius: "50%", background: "rgba(0,0,0,0.28)" }} />
      <div data-clawd="prop" style={{ position: "absolute", left: BX, top: BY, width: BW, height: BH, background: "#16262C", borderRadius: 10 * k, border: `${5 * k}px solid ${INK}`, boxSizing: "border-box", overflow: "hidden" }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: BW, height: SB, background: TEAL_D, overflow: "hidden" }}>
          <svg width={BW} height={SB} style={{ position: "absolute", left: 0, top: 0 }}>{stripes(10, 26 * k, SB, -10)}</svg>
        </div>
        {scr ? <>
          <div style={{ position: "absolute", left: 0, right: 0, top: 86, display: "flex", flexDirection: "column", alignItems: "center", gap: 22, opacity: clamp(e1 * 2), transform: `translateY(${(1 - e1) * 18}px)` }}>
            <IconTile logo={LOGO_HF} size={112} radius={24} set="hf_slate" />
            <div style={{ ...HEAVY, fontSize: 64, color: INK, lineHeight: 1, whiteSpace: "nowrap" }}>HyperFrames</div>
          </div>
          <div style={{ position: "absolute", left: 0, right: 0, top: 316, display: "flex", justifyContent: "center", alignItems: "center", gap: 18, opacity: t >= l2 ? clamp(e2 * 2) : 0, transform: `translateY(${(1 - e2) * 18}px)` }}>
            <div style={{ ...BODY, fontSize: 52, color: "rgba(245,247,246,0.75)" }}>from</div>
            <IconTile logo={LOGO_HG} size={64} radius={16} set="hf_slate_hg" />
            <div style={{ ...HEAVY, fontSize: 56, color: INK }}>HeyGen</div>
          </div>
        </> : <>
          <div style={{ position: "absolute", left: 28, top: 56, display: "flex", alignItems: "center", gap: 22, opacity: clamp(e1 * 2), transform: `translateY(${(1 - e1) * 14}px)` }}>
            <IconTile logo={LOGO_HF} size={72} radius={16} set="hf_slate" />
            <div style={{ ...HEAVY, fontSize: 46, color: INK, lineHeight: 1, whiteSpace: "nowrap" }}>HyperFrames</div>
          </div>
          <div style={{ position: "absolute", left: 28, top: 160, display: "flex", alignItems: "center", gap: 16, opacity: t >= l2 ? clamp(e2 * 2) : 0, transform: `translateY(${(1 - e2) * 14}px)` }}>
            <div style={{ ...BODY, fontSize: 40, color: "rgba(245,247,246,0.75)" }}>from</div>
            <IconTile logo={LOGO_HG} size={48} radius={12} set="hf_slate_hg" />
            <div style={{ ...HEAVY, fontSize: 44, color: INK }}>HeyGen</div>
          </div>
        </>}
      </div>
      <div data-clawd="prop" style={{ position: "absolute", left: BX, top: BY - SH, width: BW, height: SH, transformOrigin: `0px ${SH}px`, transform: `rotate(${-22 * open}deg)`,
        background: TEAL_D, border: `${5 * k}px solid ${INK}`, boxSizing: "border-box", borderRadius: 8 * k, overflow: "hidden" }}>
        <svg width={BW} height={SH} style={{ position: "absolute", left: 0, top: 0 }}>{stripes(10, 26 * k, SH, 6)}</svg>
      </div>
      {t >= snap && t < snap + 0.2 && [0, 1, 2, 3, 4].map((q) => {
        const c = (t - snap) / 0.2, a = (-150 + q * 30) * Math.PI / 180, r0 = (40 + 50 * c) * k, r1 = r0 + 40 * k;
        const cx = BX + BW - 20 * k, cy = BY - SH / 2;
        return <div key={q} style={{ position: "absolute", left: cx + Math.cos(a) * r0, top: cy + Math.sin(a) * r0 - 4 * k, width: r1 - r0, height: 8 * k, borderRadius: 4 * k, background: EMBER,
          transform: `rotate(${a * 180 / Math.PI}deg)`, transformOrigin: "0 50%", opacity: 1 - c }} />;
      })}
      {pl.visible && <>
        <Dust track={track} t={t} toBox={id} u={L.u} />
        <ClawdSprite x={pl.x} y={pl.y} gy={pl.gy} air={pl.air} u={L.u} pose={pl.pose} uniform="hyperframes" id="dir" />
      </>}
    </div>
  );
};

// ================================================================= timeline (rebuilt)
const TL = { lane0: 250, lane1: 930, ruleY: 236, titleY: 286, cardsY: 392, laneH: 92 };
const secX = (s: number) => TL.lane0 + (s / 10) * (TL.lane1 - TL.lane0);
const KEYS = [0, 1, 2, 3, 4].map((k) => 360 + k * 100);         // keyframe x on the Cards lane (body px)

const Diamond: React.FC<{ x: number; y: number; s: number; e: number; on?: boolean }> = ({ x, y, s, e, on }) => (
  <div style={{ position: "absolute", left: x - s / 2, top: y - s / 2, width: s, height: s, transform: `rotate(45deg) scale(${e})`,
    background: on ? EMBER : "#C9D2D1", border: `3px solid ${TEAL_D}`, boxSizing: "border-box" }} />
);

export const GiantPen: React.FC<{ x0: number; y0: number; x1: number; y1: number; s?: number }> = ({ x0, y0, x1, y1, s = 1 }) => {
  const L = Math.hypot(x1 - x0, y1 - y0), a = Math.atan2(y1 - y0, x1 - x0) * 180 / Math.PI, W = 22 * s, b = 3 * s;
  return (
    <div data-clawd="prop" style={{ position: "absolute", left: x0, top: y0 - W / 2, width: L, height: W, transformOrigin: `0px ${W / 2}px`, transform: `rotate(${a}deg)` }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 26 * s, height: W, background: INK, border: `${b}px solid ${TEAL_D}`, boxSizing: "border-box" }} />
      <div style={{ position: "absolute", left: 23 * s, top: 0, width: L - 62 * s, height: W, background: RUST, border: `${b}px solid ${TEAL_D}`, boxSizing: "border-box" }} />
      <div style={{ position: "absolute", left: L - 42 * s, top: 2 * s, width: 0, height: 0, borderTop: `${W / 2 - 2 * s}px solid transparent`, borderBottom: `${W / 2 - 2 * s}px solid transparent`, borderLeft: `${40 * s}px solid ${INK}` }} />
      <div style={{ position: "absolute", left: L - 14 * s, top: W / 2 - 4 * s, width: 14 * s, height: 8 * s, background: TEAL_D }} />
    </div>
  );
};

const TimelineBody: React.FC<{ t: number; w: number; h: number; p: any }> = ({ t, w, h, p }) => {
  const wr = p.writeAt, play = p.playAt, step = 0.1;
  const keyAt = (k: number) => wr + k * step;
  // Clawd walks on the Title lane floor carrying the pen; nib = (cx + 118, Cards lane centre)
  const nibDx = 118, feet = TL.cardsY - 6, nibY = TL.cardsY + TL.laneH / 2;
  const x0 = KEYS[0] - nibDx, xs = KEYS.map((k) => k - nibDx);
  const track: Seg[] = [
    { t0: p.at, t1: wr - 0.08, kind: "hold", to: [x0, feet, "card"], mood: "excited", dir: 1 } as Seg,
    { t0: wr - 0.08, t1: wr, kind: "run", from: [x0, feet, "card"], to: [xs[0], feet, "card"], dir: 1 } as Seg,
    { t0: wr, t1: keyAt(4), kind: "run", from: [xs[0], feet, "card"], to: [xs[4], feet, "card"], dir: 1 } as Seg,
    { t0: keyAt(4), t1: (p.until ?? play + 2), kind: "hold", to: [xs[4], feet, "card"], pose: "fistpump", dir: 1 } as Seg,
  ];
  const pl = placeClawd(track, t, id);
  // the playhead: from 0 s at playAt to the last key over 0.45 s
  const ph = t < play ? -1 : clamp((t - play) / 0.45);
  const phX = TL.lane0 + ph * (KEYS[4] + 30 - TL.lane0);
  const passed = (x: number) => ph >= 0 && phX >= x;
  const wob = Math.sin(t * 40) * 1.5;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: w, height: h, background: "#F4F6F5" }}>
      {/* preview: the composition the keys animate */}
      <div style={{ position: "absolute", left: 190, top: 16, width: 600, height: 204, borderRadius: 14, background: "#10262E", overflow: "hidden",
        backgroundImage: "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)", backgroundSize: "24px 24px" }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 20, textAlign: "center", ...HEAVY, fontSize: 34, color: INK, lineHeight: 1, whiteSpace: "nowrap" }}>
          Plug these into <span style={{ color: EMBER }}>Claude</span></div>
        {MCPS.map((m, k) => {
          const on = passed(KEYS[k]), e = on ? popT(t, play + ((KEYS[k] - TL.lane0) / (KEYS[4] + 30 - TL.lane0)) * 0.45, 320, 14) : 0;
          return <div key={m} style={{ position: "absolute", left: 64 + k * 100, top: 86, width: 80, height: 96, borderRadius: 10, background: INK,
            display: "flex", alignItems: "center", justifyContent: "center", transform: `translateY(${(1 - e) * 30}px) scale(${0.6 + 0.4 * e})`, opacity: clamp(e * 2) }}>
            <IconTile logo={m} size={56} radius={12} bg="#FFFFFF" set="hf_tl_cards" />
          </div>;
        })}
      </div>
      {/* ruler */}
      <div style={{ position: "absolute", left: 24, top: TL.ruleY - 6, ...BODY, fontSize: 34, color: TEAL_D }}>Timeline</div>
      {[0, 2, 4, 6, 8].map((s) => <div key={s} style={{ position: "absolute", left: secX(s) - 2, top: TL.ruleY + 2, ...BODY, fontSize: 30, color: "#5A6A70" }}>
        <div style={{ position: "absolute", left: 0, top: 6, width: 2, height: 30, background: "#9AA3A6" }} /><span style={{ marginLeft: 10 }}>{`00:0${s}`}</span></div>)}
      {/* lanes */}
      {[["Title", TL.titleY], ["Cards", TL.cardsY]].map(([n, y]) => <React.Fragment key={n as string}>
        <div style={{ position: "absolute", left: 0, top: (y as number), width: w, height: TL.laneH, borderTop: "2px solid #DDE3E2" }} />
        <div style={{ position: "absolute", left: 24, top: (y as number) + TL.laneH / 2 - 22, ...BODY, fontSize: 36, color: TEAL_D }}>{n}</div>
      </React.Fragment>)}
      {/* the Title clip (already there) and the Cards clip (fills as the keys play) */}
      <div style={{ position: "absolute", left: secX(0), top: TL.titleY + 20, width: secX(2.6) - secX(0), height: TL.laneH - 40, borderRadius: 12, background: "#1C2E35" }} />
      <Diamond x={secX(1.9)} y={TL.titleY + TL.laneH / 2} s={26} e={1} on />
      <Diamond x={secX(2.3)} y={TL.titleY + TL.laneH / 2} s={26} e={1} on />
      {ph >= 0 && <div style={{ position: "absolute", left: KEYS[0] - 20, top: TL.cardsY + 20, width: Math.max(0, phX - (KEYS[0] - 20)), height: TL.laneH - 40, borderRadius: 12, background: TEAL, opacity: 0.85 }} />}
      {KEYS.map((x, k) => t >= keyAt(k) ? <Diamond key={k} x={x} y={nibY} s={34} e={popT(t, keyAt(k), 420, 14)} on /> : null)}
      {/* ink trail behind the nib while writing */}
      {t >= wr && <div style={{ position: "absolute", left: KEYS[0], top: nibY - 2, width: clamp((pl.x + nibDx - KEYS[0]) / (KEYS[4] - KEYS[0]), 0, 1) * (KEYS[4] - KEYS[0]), height: 4, background: EMBER, opacity: 0.6 }} />}
      {/* playhead */}
      {ph >= 0 && <div style={{ position: "absolute", left: phX - 2, top: TL.ruleY, width: 4, height: h - TL.ruleY, background: "#21B573" }}>
        <div style={{ position: "absolute", left: -9, top: -6, width: 22, height: 22, transform: "rotate(45deg)", background: "#21B573" }} /></div>}
      {/* Clawd + giant pen (pen from his claw down to the nib) */}
      {pl.visible && <>
        <ClawdSprite x={pl.x} y={pl.y} gy={pl.gy} air={pl.air} u={5} pose={{ ...pl.pose, armR: "fwd" }} uniform="hyperframes" id="dir" />
        <GiantPen x0={pl.x + 20} y0={pl.y + pl.pose.dy * 5 - 150 + wob} x1={pl.x + nibDx} y1={nibY} />
      </>}
    </div>
  );
};

const Timeline: React.FC<{ t: number; p: any }> = ({ t, p }) => (
  <RebuiltWinView t={t} p={p}>{(g) => <TimelineBody t={t} w={g.w} h={g.bodyH} p={p} />}</RebuiltWinView>
);

// ================================================================= film (HeyGen's film in a clean player) + director's chair
// the player shows ONLY the film (the README's video embed, source rect [50, 150, 800, 450] of seq_hfgh2), filling the window
export const FILM = { sw: 900, sh: 604, crop: [50, 150, 800, 450] };
export const frameOf = (S: any, t: number) => {
  const m: number[][] = S.map; let i = m[m.length - 1][1];
  if (t <= m[0][0]) i = m[0][1];
  else for (let k = 1; k < m.length; k++) if (t < m[k][0]) { i = Math.floor(m[k - 1][1] + (m[k][1] - m[k - 1][1]) * (t - m[k - 1][0]) / (m[k][0] - m[k - 1][0])); break; }
  i = Math.max(0, Math.min(S.n - 1, i));
  return `${S.dir}/f${String(i + 1).padStart(3, "0")}.jpg`;
};

const Film: React.FC<{ t: number; p: any; panel?: any }> = ({ t, p: p0, panel }) => {
  // screen mode (fix1211 variants): the player fills the top, the director's chair sits big and centred below it
  const scr = panel?.mode === "screen";
  const p = scr ? { ...p0, x: 90, y: 236, w: 900, cx: 520, gy: 1300, k: 2.0, creditY: 236 + Math.round(450 * 900 / 800) + 64 + 18 } : p0;
  const W = p.w ?? 660, bar = 64, [cx0, cy0, cw, ch] = FILM.crop, sc = W / cw, H = Math.round(ch * sc) + bar;
  const q = clamp((t - p.at) / ((p.until ?? p.at + 2) - p.at));
  const win = { ...p, x: p.x ?? 50, y: p.y ?? 244, w: W, h: H, bar };
  return (
    <>
      <RebuiltWinView t={t} p={win}>{(g) => (
        <div style={{ position: "absolute", left: 0, top: 0, width: g.w, height: g.bodyH, overflow: "hidden", background: "#000" }}>
          <Img src={staticFile(frameOf(p.seq, t))} style={{ position: "absolute", left: -cx0 * sc, top: -cy0 * sc, width: FILM.sw * sc, height: FILM.sh * sc }} />
          <div style={{ position: "absolute", left: 0, bottom: 0, width: g.w, height: 8, background: "rgba(11,26,32,0.35)" }} />
          <div style={{ position: "absolute", left: 0, bottom: 0, width: g.w * q, height: 8, background: EMBER }} />
        </div>)}
      </RebuiltWinView>
      <Chair t={t} p={p} />
    </>
  );
};

export const Chair: React.FC<{ t: number; p: any }> = ({ t, p }) => {
  const k = p.k ?? 1.6, cx = p.cx ?? 872, gy = p.gy ?? 690, u = 6 * k, goggles = p.treat === "goggles";
  const seatY = gy - 74 * k, wow = p.wowAt, burst = p.burstAt;
  const pose = makePose(t);
  actPose(pose, "sit", t - p.at, -1, t);
  pose.lx = -1; pose.ly = 0;
  pose.armR = pose.armL = "fwd";
  pose.mood = t < wow ? "happy" : t < burst ? "wide" : "excited";
  if (t >= burst) { pose.emote = "hearts"; pose.emoteAge = t - burst; pose.emoteDur = 99; pose.armL = pose.armR = "high"; pose.dy = -2 * Math.max(0, Math.sin((t - burst) * 14)); }
  else if (t >= wow) { pose.emote = "exclaim"; pose.emoteAge = t - wow; pose.emoteDur = burst - wow; }
  else if (!goggles) { const m = Math.sin((t - p.at) * 12); if (m > 0.4) { pose.armR = "up"; pose.mouth = "o"; } }
  // goggles treat (v4): 3D glasses on, pushed up on "After Effects" so he can stare
  const gog = goggles ? (t < burst ? 1 : 1 - clamp((t - burst) / 0.12)) : 0;
  const ce = popT(t, p.creditAt ?? p.at, 300, 16);
  const BW = 50 * k, BH = 38 * k, bx = cx - BW / 2, by = seatY - 22 * k;     // bucket on his lap
  const kernels = Array.from({ length: 8 }, (_, i) => {
    const x0 = bx + 12 + ((i * 37) % (BW - 24)), y0 = by - 6 - ((i * 13) % 10);
    if (t < burst) return [x0, y0, 1];
    const c = t - burst, vx = ((i * 53) % 9 - 4) * 26, vy = -420 - ((i * 29) % 5) * 50;
    return [x0 + vx * c, y0 + vy * c + 1000 * c * c, clamp(1 - (c - 0.5) / 0.2)];
  });
  const W = 150 * k;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
      <div data-clawd="prop" style={{ position: "absolute", left: cx - W / 2, top: seatY - 140 * k, width: 12 * k, height: 140 * k, background: "#7A5A3A" }} />
      <div data-clawd="prop" style={{ position: "absolute", left: cx + W / 2 - 12 * k, top: seatY - 140 * k, width: 12 * k, height: 140 * k, background: "#7A5A3A" }} />
      <div data-clawd="prop" style={{ position: "absolute", left: cx - W / 2, top: seatY - 136 * k, width: W, height: 44 * k, background: RUST, borderTop: `${6 * k}px solid #D9662F`, boxSizing: "border-box" }} />
      <ClawdSprite x={cx} y={seatY} u={u} pose={pose} uniform="hyperframes" shadow={false} id="dir" goggles={gog} />
      <svg data-clawd="prop" width={W + 24 * k} height={gy - seatY + 6} viewBox={`0 0 ${W + 24 * k} ${gy - seatY + 6}`} style={{ position: "absolute", left: cx - W / 2 - 12 * k, top: seatY - 6 }}>
        <rect x={0} y={0} width={W + 24 * k} height={14 * k} fill={RUST} /><rect x={0} y={0} width={W + 24 * k} height={4 * k} fill="#D9662F" />
        <line x1={20 * k} y1={14 * k} x2={W + 4 * k} y2={gy - seatY + 6} stroke="#7A5A3A" strokeWidth={10 * k} />
        <line x1={W + 4 * k} y1={14 * k} x2={20 * k} y2={gy - seatY + 6} stroke="#7A5A3A" strokeWidth={10 * k} />
      </svg>
      {!goggles && kernels.map(([x, y, o], i) => o > 0.02 && <div key={i} data-clawd="prop" style={{ position: "absolute", left: x - 5.5 * k, top: y - 5.5 * k, width: 11 * k, height: 11 * k, borderRadius: 4 * k, opacity: o, background: "#FFF6D8", border: "3px solid #E8C25A", boxSizing: "border-box" }} />)}
      {!goggles && <svg data-clawd="prop" width={BW} height={BH} viewBox="0 0 12 9" preserveAspectRatio="none" shapeRendering="crispEdges" style={{ position: "absolute", left: bx, top: by }}>
        {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={i * 2} y={0} width={2} height={9} fill={i % 2 ? INK : "#C8352A"} />)}
        <rect x={0} y={0} width={12} height={1} fill={TEAL_D} /><rect x={0} y={8} width={12} height={1} fill={TEAL_D} />
      </svg>}
      <div style={{ position: "absolute", left: 50, width: 980, top: p.creditY ?? 712, textAlign: "center", ...BODY, fontSize: 34, color: INK, opacity: clamp(ce * 2), transform: `translateY(${(1 - ce) * 12}px)` }}>
        Film by HeyGen, playing in its own GitHub README</div>
    </div>
  );
};

// ================================================================= studio (rebuilt HyperFrames Studio)
// Window 940 x 590 in the split panel. Body: a BIG preview (the 5 MCP motion graphic plays by `prog` [[t, 0..1]]), Director
// Clawd beside it (u 8), a clean 3 lane timeline with a moving playhead. revealAt: the preview shows the studio itself
// (frame in frame, 2 levels). mode: "pump" (fist pump with the clapper), "clap" (snaps the clapper on `clapAt`, then
// hooray), "point" (points out at the viewer, then at the preview on revealAt).
const SW = { w: 940, h: 590, bar: 64 };
const PV = { x: 24, y: 18, w: 620, h: 340 };
const LANES = { x: 170, x1: 916, y: 378, h: 44, gap: 4 };
export const backOut = (u: number) => { const c = 1.8, x = clamp(u) - 1; return 1 + (c + 1) * x * x * x + c * x * x; };

export const Preview: React.FC<{ q: number; depth: number }> = ({ q, depth }) => {
  const tE = clamp(q / 0.06), tOut = clamp((q - 0.2) / 0.05), hE = clamp((q - 0.25) / 0.05);
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: PV.w, height: PV.h, overflow: "hidden", background: "#10262E",
      backgroundImage: "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)", backgroundSize: "28px 28px" }}>
      {tOut < 1 && <div style={{ position: "absolute", left: 0, right: 0, top: 92, textAlign: "center", opacity: tE * (1 - tOut), transform: `scale(${0.8 + 0.2 * backOut(tE)})` }}>
        <div style={{ ...HEAVY, fontSize: 104, lineHeight: 1, color: INK }}><span style={{ color: EMBER }}>5</span> MCPs</div>
        <div style={{ width: 300, height: 8, background: EMBER, margin: "14px auto" }} />
        <div style={{ ...HEAVY, fontSize: 34, color: INK }}>Every Claude user needs</div>
      </div>}
      {hE > 0 && <div style={{ position: "absolute", left: 0, right: 0, top: 26, textAlign: "center", ...HEAVY, fontSize: 36, lineHeight: 1, color: INK, opacity: hE, transform: `translateY(${(1 - hE) * 16}px)`, whiteSpace: "nowrap" }}>
        Plug these into <span style={{ color: EMBER }}>Claude</span></div>}
      {MCPS.map((m, k) => {
        const e = clamp((q - (0.35 + 0.1 * k)) / 0.05); if (e <= 0) return null;
        const b = backOut(e);
        return <div key={m} style={{ position: "absolute", left: 26 + k * 116, top: 104, width: 104, height: 196, borderRadius: 14, background: INK, opacity: clamp(e * 2),
          transform: `translateY(${(1 - b) * 40}px) scale(${0.7 + 0.3 * b})`, display: "flex", flexDirection: "column", alignItems: "center", paddingTop: 16, boxSizing: "border-box", gap: 18 }}>
          <div style={{ width: 40, height: 40, borderRadius: 20, background: RUST, color: INK, ...HEAVY, fontSize: 28, display: "flex", alignItems: "center", justifyContent: "center" }}>{k + 1}</div>
          <IconTile logo={m} size={72} radius={16} bg="#FFFFFF" set="hf_pv_cards" />
          <svg width={34} height={34} viewBox="0 0 20 20"><circle cx={10} cy={10} r={9.5} fill={EMBER} /><path d="M5.5 10.3 L8.6 13.2 L14.6 6.9" fill="none" stroke={INK} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" /></svg>
        </div>;
      })}
    </div>
  );
};

// a giant Play button pad under Director Clawd (v4): squashes when he lands on it
const padH = (u: number, t: number, at: number) => 4 * u * (t >= at && t < at + 0.12 ? 0.55 : 1);
const PlayPad: React.FC<{ x: number; y: number; u: number; t: number; at: number }> = ({ x, y, u, t, at }) => {
  const h = padH(u, t, at), w = 26 * u, lit = t >= at;
  return <div data-clawd="prop" style={{ position: "absolute", left: x - w / 2, top: y - h, width: w, height: h + u, borderRadius: h, background: lit ? EMBER : RUST, border: `${u * 0.6}px solid ${TEAL_D}`, boxSizing: "border-box",
    display: "flex", alignItems: "center", justifyContent: "center" }}>
    <div style={{ width: 0, height: 0, borderTop: `${h * 0.28}px solid transparent`, borderBottom: `${h * 0.28}px solid transparent`, borderLeft: `${h * 0.45}px solid ${INK}` }} /></div>;
};

const Studio: React.FC<{ t: number; p: any; panel?: any }> = ({ t, p, panel }) => {
  const X = p.x ?? 70, Y = p.y ?? 240;
  const scr = panel?.mode === "screen";
  const pp = scr ? { ...p, clawdOut: true } : p;
  const win = { ...pp, x: X, y: Y, w: SW.w, h: SW.h, bar: SW.bar, title: p.title ?? "HyperFrames Studio", url: p.url ?? "mcp-launch", favicon: "hyperframes" };
  const body = <RebuiltWinView t={t} p={win}>{(g) => <StudioBody t={t} p={pp} depth={2} />}</RebuiltWinView>;
  if (!scr) return body;
  // screen (variants): the studio window fills the width at the top; Director Clawd stands big under it (u 12)
  const S = 1010 / SW.w, { ps, held, open, rings } = studioClawd(t, p);
  const fx = 470, fy = 1290, u = 12;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: `translate(${35 - X * S}px, ${236 - Y * S}px) scale(${S})`, transformOrigin: "0 0" }}>{body}</div>
      {rings && [0, 1].map((k) => { const c0 = t - p.at - 0.2 - k * 0.18; if (c0 < 0) return null; const c = (c0 % 0.36) / 0.36, r = 80 + 110 * c;
        return <div key={k} style={{ position: "absolute", left: fx - r, top: fy - 110 - r, width: 2 * r, height: 2 * r, borderRadius: "50%", border: `10px solid ${EMBER}`, opacity: 1 - c, boxSizing: "border-box" }} />; })}
      {p.mode === "play" && <PlayPad x={fx} y={fy} u={u} t={t} at={p.clapAt} />}
      <ClawdSprite x={fx} y={fy - (p.mode === "play" ? padH(u, t, p.clapAt) : 0)} u={u} pose={ps} uniform="hyperframes" held={held} heldOpen={open} id="dir" />
    </div>
  );
};

export const studioClawd = (t: number, p: any) => {
  const rv = p.revealAt;
  const ps = makePose(t);
  let held: string | undefined, open = 0, rings = false;
  if (p.mode === "pump") { actPose(ps, "fistpump", t - p.at, -1, t); held = "clapper"; }
  else if (p.mode === "clap") {
    held = "clapper"; open = t < p.clapAt - 0.1 ? 1 : t < p.clapAt ? 1 - (t - (p.clapAt - 0.1)) / 0.1 : 0;
    if (t < p.clapAt) { ps.mood = "excited"; ps.lx = -1; ps.armR = "up"; }
    else if (t < p.clapAt + 0.12) { ps.armR = "fwd"; ps.sy = 0.9; ps.sx = 1.1; ps.mood = "excited"; }
    else actPose(ps, "hooray", t - p.clapAt - 0.12, -1, t);
  } else if (p.mode === "play") {   // v4: stomps a giant Play button on clapAt
    if (t < p.clapAt - 0.1) { ps.mood = "excited"; ps.lx = -1; ps.armL = ps.armR = "up"; }
    else if (t < p.clapAt) { const c = (t - (p.clapAt - 0.1)) / 0.1; ps.dy = -5 * Math.sin(Math.PI * c); ps.legs = [1, 1, 1, 1]; ps.mood = "excited"; }
    else if (t < p.clapAt + 0.12) { ps.sy = 0.86; ps.sx = 1.14; ps.mood = "excited"; }
    else actPose(ps, "hooray", t - p.clapAt - 0.12, -1, t);
  } else if (p.mode === "point") {
    if (rv === undefined || t < rv) {
      const k = ease(clamp((t - p.at - 0.06) / 0.14));
      ps.armR = ps.armL = k > 0.4 ? "fwd" : "side"; ps.armRy = ps.armLy = -1; ps.lx = 0; ps.ly = 1; ps.mood = "excited"; ps.blink = false;
      ps.sy = 1 + 0.05 * k; ps.sx = 1 / ps.sy; rings = k > 0.5;
      if (k > 0.5) { ps.emote = "exclaim"; ps.emoteAge = t - p.at - 0.2; ps.emoteDur = 9; }
    } else {
      const c = t - rv; ps.lx = -1; ps.ly = -1; ps.armL = "high"; ps.armR = "fwd"; ps.mood = "excited"; ps.lean = 4;
      ps.dy = -3 * Math.max(0, Math.sin(c * 12)); ps.emote = "sparkles"; ps.emoteAge = c; ps.emoteDur = 99;
    }
  }
  return { ps, held, open, rings };
};

const StudioBody: React.FC<{ t: number; p: any; depth: number }> = ({ t, p, depth }) => {
  const prog: number[][] = p.prog ?? [[0, 1]];
  let q = prog[prog.length - 1][1];
  if (t <= prog[0][0]) q = prog[0][1];
  else for (let k = 1; k < prog.length; k++) if (t < prog[k][0]) { q = prog[k - 1][1] + (prog[k][1] - prog[k - 1][1]) * (t - prog[k - 1][0]) / (prog[k][0] - prog[k - 1][0]); break; }
  const rv = p.revealAt, re = rv !== undefined && t >= rv ? popT(t, rv, 260, 15) : 0;
  const top = depth === 2;
  // nested studio inside the preview, fitted by height
  const ns = PV.h / SW.h, nw = SW.w * ns;
  // Director Clawd beside the preview
  const fx = 790, fy = 350, u = 8;
  const { ps, held, open, rings } = studioClawd(t, p);
  const phX = LANES.x + q * (LANES.x1 - LANES.x);
  const clip = (lane: number, a: number, b: number, c: string, label: string) => (
    <div style={{ position: "absolute", left: LANES.x + a * (LANES.x1 - LANES.x), top: LANES.y + lane * (LANES.h + LANES.gap) + 4, width: (b - a) * (LANES.x1 - LANES.x), height: LANES.h - 8,
      borderRadius: 8, background: c, color: INK, ...BODY, fontSize: 22, lineHeight: `${LANES.h - 8}px`, paddingLeft: 12, boxSizing: "border-box", overflow: "hidden", whiteSpace: "nowrap" }}>{label}</div>);
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: SW.w, height: SW.h - SW.bar, background: "#F4F6F5", overflow: "hidden" }}>
      <div style={{ position: "absolute", left: PV.x, top: PV.y, width: PV.w, height: PV.h, borderRadius: 16, overflow: "hidden", boxShadow: "0 6px 16px rgba(0,0,0,0.18)" }}>
        {re < 1 && <Preview q={q} depth={depth} />}
        {depth > 0 && re > 0 && (
          <div style={{ position: "absolute", left: 0, top: 0, width: PV.w, height: PV.h, background: "#10262E", opacity: clamp(re * 3) }}>
            <div style={{ position: "absolute", left: (PV.w - nw) / 2, top: 0, width: SW.w, height: SW.h, transform: `scale(${ns * (0.4 + 0.6 * re)})`, transformOrigin: "0 0", borderRadius: 18, overflow: "hidden", boxShadow: `0 0 0 ${4 / ns}px ${EMBER}` }}>
              <div style={{ position: "absolute", left: 0, top: 0, width: SW.w, height: SW.bar, background: "#16262C" }}>
                {[0, 1, 2].map((i) => <div key={i} style={{ position: "absolute", left: 22 + i * 24, top: 25, width: 14, height: 14, borderRadius: 7, background: ["#E2574C", "#E8B04A", "#3DB36B"][i] }} />)}
                <div style={{ position: "absolute", left: 110, top: 16, ...BODY, fontSize: 26, color: INK }}>HyperFrames Studio <span style={{ opacity: 0.4 }}>|</span> mcp-launch</div>
              </div>
              <div style={{ position: "absolute", left: 0, top: SW.bar, width: SW.w, height: SW.h - SW.bar }}><StudioBody t={t} p={p} depth={depth - 1} /></div>
            </div>
          </div>
        )}
      </div>
      {/* timeline */}
      {["Title", "Cards", "Claude"].map((n, i) => <div key={n} style={{ position: "absolute", left: 24, top: LANES.y + i * (LANES.h + LANES.gap) + 4, ...BODY, fontSize: 30, lineHeight: `${LANES.h - 8}px`, color: TEAL_D }}>{n}</div>)}
      <div style={{ position: "absolute", left: LANES.x, top: LANES.y, width: LANES.x1 - LANES.x, height: 3 * LANES.h + 2 * LANES.gap, borderRadius: 10, background: "#E6EBEA" }} />
      {clip(0, 0, 0.3, "#1C2E35", "5 MCPs")}
      {clip(1, 0.3, 1, TEAL, "")}
      {clip(2, 0, 1, RUST, "")}
      {[0, 1, 2, 3, 4].map((k) => <div key={k} style={{ position: "absolute", left: LANES.x + (0.35 + 0.1 * k) * (LANES.x1 - LANES.x) - 9, top: LANES.y + (LANES.h + LANES.gap) + LANES.h / 2 - 9, width: 18, height: 18, transform: "rotate(45deg)", background: EMBER, border: `2px solid ${TEAL_D}`, boxSizing: "border-box" }} />)}
      <div style={{ position: "absolute", left: phX - 2, top: LANES.y - 12, width: 4, height: 3 * LANES.h + 2 * LANES.gap + 16, background: "#21B573" }}>
        <div style={{ position: "absolute", left: -8, top: -8, width: 20, height: 20, transform: "rotate(45deg)", background: "#21B573" }} /></div>
      {/* Director Clawd beside the preview, never over it */}
      {rings && !(top && p.clawdOut) && [0, 1].map((k) => { const c0 = t - p.at - 0.2 - k * 0.18; if (c0 < 0) return null; const c = (c0 % 0.36) / 0.36, r = 50 + 70 * c;
        return <div key={k} style={{ position: "absolute", left: fx - r, top: fy - 70 - r, width: 2 * r, height: 2 * r, borderRadius: "50%", border: `7px solid ${EMBER}`, opacity: 1 - c, boxSizing: "border-box" }} />; })}
      {p.mode === "play" && <PlayPad x={fx} y={fy} u={u} t={t} at={p.clapAt} />}
      {!(top && p.clawdOut) && <ClawdSprite x={fx} y={fy - (p.mode === "play" ? padH(u, t, p.clapAt) : 0)} u={u} pose={ps} uniform={top ? "hyperframes" : undefined} held={held} heldOpen={open} id={top ? "dir" : undefined} />}
    </div>
  );
};


// ================================================================= spring (v4 row 28a): a springboard under HyperFrames in the
// lineup; it squashes before `take` and boings him over the others (props: x, y (ground), at, take, until)
const Spring: React.FC<{ t: number; p: any }> = ({ t, p }) => {
  const c = t < p.take - 0.12 ? 0 : t < p.take ? (t - (p.take - 0.12)) / 0.12 : 0;
  const after = t >= p.take ? Math.exp(-(t - p.take) * 8) * Math.cos((t - p.take) * 40) : 0;
  const h = 34 * (1 - 0.5 * c + 0.4 * after), w = 110;
  return <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
    <svg data-clawd="prop" width={w} height={h + 12} viewBox={`0 0 ${w} ${h + 12}`} style={{ position: "absolute", left: p.x - w / 2, top: p.y - h - 6 }}>
      <rect x={0} y={0} width={w} height={8} rx={3} fill={EMBER} stroke={TEAL_D} strokeWidth={2} />
      <polyline points={[0, 1, 2, 3, 4, 5].map((i) => `${i % 2 ? 80 : 30},${8 + (i * (h - 6)) / 5}`).join(" ")} fill="none" stroke="#9AA3A6" strokeWidth={6} />
      <rect x={10} y={h + 2} width={w - 20} height={8} rx={3} fill="#2B3A40" />
    </svg></div>;
};

const HfStudio: React.FC<CustomProps> = ({ t, props, panel }) => {
  const p = props;
  if (t < (p.at ?? 0) || (p.until !== undefined && t >= p.until)) return null;
  if (p.beat === "slate") return <Slate t={t} p={p} panel={panel} />;
  if (p.beat === "timeline") return <Timeline t={t} p={p} />;
  if (p.beat === "film") return <Film t={t} p={p} panel={panel} />;
  if (p.beat === "spring") return <Spring t={t} p={p} />;
  if (p.beat === "studio") return <Studio t={t} p={p} panel={panel} />;
  return null;
};
export default HfStudio;
