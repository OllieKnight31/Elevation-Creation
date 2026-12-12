// hf_v2_premiere (2026-12-11, variants): reel 95 HyperFrames, OPTION 2 "the movie premiere". Director Clawd (beret, real
// HyperFrames badge) gets the red carpet treatment. Beats (props.beat), each lays itself out for the current panel
// (split box or the full "screen" safe area, read from `panel`):
//   "marquee"   row 27: a cinema marquee lights bulb by bulb: "HyperFrames", then "from HeyGen"; Clawd walks the red carpet
//               and strikes a pose as the camera flashes pop on "HeyGen"            props: at, line2At, flashAt, until
//   "vip"       row 28a: the five queue at a velvet rope; HyperFrames flashes a golden ticket, the rope drops and he walks in
//               first                                                            props: at, ticketAt, take, land, until
//   "filmstrip" row 28b: Claude writes the animations: a giant pen fills 5 frames of a film strip (1 per 3 f), then the
//               strip runs                                                       props: at, claudeAt, writeAt, playAt, until
//   "cinema"    rows 29 + 30 (screen): curtains open on "get" and the 5 MCP graphic plays on the big screen; on "that"
//               HeyGen's film plays (credit line); the audience in 3D glasses gasps on "look" and stands to applaud on
//               "After Effects"                                  props: at, getAt, thatAt, lookAt, afterAt, until, seq, prog
//   "cinedroste" row 31: in the cinema, Clawd points out at the viewer; on "watching" the big screen shows the cinema itself
//               (frame in frame)                                                 props: at, revealAt, until
import React from "react";
import { Img, staticFile } from "remotion";
import { CustomProps } from "../../src/Section";
import { popT, INK, RUST, EMBER, TEAL, TEAL_D, HEAVY, BODY } from "../../kit";
import { ClawdSprite, Dust, placeClawd, makePose, actPose, P, Seg, Pose } from "../_shared/clawd";
import { IconTile } from "../_shared/icon";
import { Preview, GiantPen, FILM, frameOf, MCPS, backOut } from "./hf_studio";

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ease = (p: number) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
const id: (q: P) => [number, number] = (q) => [q[0], q[1]];
const isScr = (panel: any) => panel?.mode === "screen";
const GOLD = "#E8C25A", VELVET = "#8E1F2A", VELVET_D = "#5E121B";
const lerpK = (k: number[][], t: number) => {
  if (t <= k[0][0]) return k[0][1];
  for (let i = 1; i < k.length; i++) if (t < k[i][0]) return k[i - 1][1] + (k[i][1] - k[i - 1][1]) * (t - k[i - 1][0]) / (k[i][0] - k[i - 1][0]);
  return k[k.length - 1][1];
};
const Frame: React.FC<{ children?: React.ReactNode }> = ({ children }) => <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>{children}</div>;

// camera flash: white burst that fades in 0.14 s
const Flash: React.FC<{ t: number; at: number; x: number; y: number; r: number }> = ({ t, at, x, y, r }) => {
  const c = (t - at) / 0.14; if (c < 0 || c >= 1) return null;
  return <div style={{ position: "absolute", left: x - r, top: y - r, width: 2 * r, height: 2 * r, borderRadius: "50%", opacity: 1 - c,
    background: "radial-gradient(circle, #FFFFFF 0%, rgba(255,255,255,0.85) 30%, rgba(255,255,255,0) 70%)", transform: `scale(${0.6 + 0.6 * c})` }} />;
};

// ================================================================= marquee (row 27)
const Marquee: React.FC<{ t: number; p: any; panel: any }> = ({ t, p, panel }) => {
  const scr = isScr(panel);
  const S = scr ? { x: 70, y: 262, w: 940, h: 500, k: 1.5, floor: 1300, u: 12, walk: [210, 470], cTop: 790 }
                : { x: 110, y: 256, w: 860, h: 262, k: 1, floor: 796, u: 6, walk: [200, 540], cTop: 540 };
  const k = S.k, B = 34 * k;                              // bulb pitch
  const nx = Math.round(S.w / B), ny = Math.round(S.h / B), lit = clamp((t - p.at) / 0.3) * 2 * (nx + ny);
  const bulbs: [number, number][] = [];
  for (let i = 0; i < nx; i++) bulbs.push([S.x + (i + 0.5) * S.w / nx, S.y]);
  for (let i = 0; i < ny; i++) bulbs.push([S.x + S.w, S.y + (i + 0.5) * S.h / ny]);
  for (let i = nx - 1; i >= 0; i--) bulbs.push([S.x + (i + 0.5) * S.w / nx, S.y + S.h]);
  for (let i = ny - 1; i >= 0; i--) bulbs.push([S.x, S.y + (i + 0.5) * S.h / ny]);
  const chase = Math.floor(t * 12);
  const e1 = popT(t, p.at + 0.08, 300, 16), e2 = popT(t, p.line2At, 300, 16);
  const cx = 540;
  const track: Seg[] = [
    { t0: p.at, t1: p.flashAt - 0.04, kind: "run", from: [S.walk[0], S.floor, "card"], to: [S.walk[1], S.floor, "card"], dir: 1 } as Seg,
    { t0: p.flashAt - 0.04, t1: p.flashAt, kind: "hold", to: [S.walk[1], S.floor, "card"], mood: "excited" } as Seg,
    { t0: p.flashAt, t1: p.until ?? p.flashAt + 1, kind: "hold", to: [S.walk[1], S.floor, "card"], pose: "fistpump", dir: 1 } as Seg,
  ];
  const pl = placeClawd(track, t, id);
  const sweep = Math.sin(t * 2.4) * 14;
  const flashes = [[-1.4, -1.6, 0], [1.6, -2.2, 0.05], [-2.2, -0.6, 0.1], [2.0, -0.4, 0.16], [0.2, -2.6, 0.22]];
  return (
    <Frame>
      {/* spotlights */}
      {[-1, 1].map((sd) => <div key={sd} style={{ position: "absolute", left: sd < 0 ? 60 : 1020, top: S.floor - 40, width: 0, height: 0,
        borderLeft: `${160 * k}px solid transparent`, borderRight: `${160 * k}px solid transparent`, borderBottom: `${(S.floor - 240) * 1.05}px solid rgba(255,244,214,0.10)`,
        transform: `translateX(-50%) rotate(${sd * (-28 + sweep * sd)}deg)`, transformOrigin: "50% 100%", marginTop: -(S.floor - 240) * 1.05 }} />)}
      {/* red carpet */}
      <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
        <polygon points={`${cx - 70 * k},${S.cTop} ${cx + 70 * k},${S.cTop} ${cx + 300 * k},${S.floor + 24} ${cx - 300 * k},${S.floor + 24}`} fill={VELVET} />
        <polygon points={`${cx - 70 * k},${S.cTop} ${cx - 62 * k},${S.cTop} ${cx - 286 * k},${S.floor + 24} ${cx - 300 * k},${S.floor + 24}`} fill={GOLD} />
        <polygon points={`${cx + 62 * k},${S.cTop} ${cx + 70 * k},${S.cTop} ${cx + 300 * k},${S.floor + 24} ${cx + 286 * k},${S.floor + 24}`} fill={GOLD} />
      </svg>
      {/* marquee */}
      <div style={{ position: "absolute", left: S.x, top: S.y, width: S.w, height: S.h, background: "#16262C", borderRadius: 16 * k, border: `${8 * k}px solid ${GOLD}`, boxSizing: "border-box", boxShadow: "0 0 60px rgba(232,194,90,0.25)" }}>
        {scr ? (
          <div style={{ position: "absolute", left: 0, right: 0, top: 54, display: "flex", flexDirection: "column", alignItems: "center", gap: 20, opacity: clamp(e1 * 2), transform: `scale(${0.8 + 0.2 * e1})` }}>
            <IconTile logo="hyperframes" size={124} radius={26} set="hf_mq" />
            <div style={{ ...HEAVY, fontSize: 88, lineHeight: 1, color: INK, whiteSpace: "nowrap", textShadow: `0 0 24px ${GOLD}` }}>HyperFrames</div>
          </div>
        ) : (
          <div style={{ position: "absolute", left: 0, right: 0, top: 44, display: "flex", justifyContent: "center", alignItems: "center", gap: 22, opacity: clamp(e1 * 2), transform: `scale(${0.8 + 0.2 * e1})` }}>
            <IconTile logo="hyperframes" size={86} radius={18} set="hf_mq" />
            <div style={{ ...HEAVY, fontSize: 70, lineHeight: 1, color: INK, whiteSpace: "nowrap", textShadow: `0 0 18px ${GOLD}` }}>HyperFrames</div>
          </div>
        )}
        <div style={{ position: "absolute", left: 0, right: 0, top: scr ? 320 : 160, display: "flex", justifyContent: "center", alignItems: "center", gap: 16 * k,
          opacity: t >= p.line2At ? clamp(e2 * 2) : 0, transform: `translateY(${(1 - e2) * 14}px)` }}>
          <div style={{ ...BODY, fontSize: 42 * k, color: "rgba(245,247,246,0.8)" }}>from</div>
          <IconTile logo="heygen" size={50 * k} radius={12 * k} set="hf_mq_hg" />
          <div style={{ ...HEAVY, fontSize: 46 * k, color: INK }}>HeyGen</div>
        </div>
      </div>
      {bulbs.map(([x, y], i) => { const on = i < lit && (i + chase) % 3 !== 0; const r = 7 * k;
        return <div key={i} style={{ position: "absolute", left: x - r, top: y - r, width: 2 * r, height: 2 * r, borderRadius: "50%", background: on ? "#FFF3C4" : "#6B5A2E", boxShadow: on ? `0 0 ${10 * k}px #FFE08A` : undefined }} />; })}
      {pl.visible && <>
        <Dust track={track} t={t} toBox={id} u={S.u} />
        <ClawdSprite x={pl.x} y={pl.y} gy={pl.gy} air={pl.air} u={S.u} pose={pl.pose} uniform="hyperframes" id="dir" />
      </>}
      {flashes.map(([fx, fy, d], i) => <Flash key={i} t={t} at={p.flashAt + d} x={S.walk[1] + fx * 22 * S.u} y={S.floor + fy * 9 * S.u} r={46 * k} />)}
    </Frame>
  );
};

// ================================================================= vip (row 28a, split)
const VIP: React.FC<{ t: number; p: any }> = ({ t, p }) => {
  const floor = 796, u = 6, xs = [410, 540, 670, 800, 930], HF = 3;
  const take = p.take, land = p.land, front = 330;
  const open = t < take ? 0 : ease(clamp((t - take) / 0.15));
  const draw = (who: string, i: number) => {
    let track: Seg[];
    if (i === HF) track = [
      { t0: p.at, t1: take, kind: "hold", to: [xs[i], floor, "card"], mood: "smug" } as Seg,
      { t0: take, t1: land, kind: "run", from: [xs[i], floor, "card"], to: [front, floor, "card"], dir: -1 } as Seg,
      { t0: land, t1: p.until ?? land + 2, kind: "hold", to: [front, floor, "card"], pose: "hooray" } as Seg];
    else track = [
      { t0: p.at, t1: take, kind: "hold", to: [xs[i], floor, "card"], mood: "happy" } as Seg,
      { t0: take, t1: p.until ?? take + 2, kind: "hold", to: [xs[i], floor, "card"], mood: "wide", emote: i === 2 ? "exclaim" : "none", dir: -1 } as Seg];
    const pl = placeClawd(track, t, id);
    if (!pl.visible) return null;
    const pose: Pose = { ...pl.pose };
    if (i === HF && t >= p.ticketAt && t < land) { pose.armL = "high"; pose.armR = "high"; }
    if (i !== HF) pose.lx = t >= take ? -1 : 0;
    const tk = i === HF && t >= p.ticketAt;
    const te = tk ? popT(t, p.ticketAt, 320, 14) : 0;
    return <React.Fragment key={who}>
      <Dust track={track} t={t} toBox={id} u={u} />
      <ClawdSprite x={pl.x} y={pl.y} gy={pl.gy} air={pl.air} u={u} pose={pose} uniform={who} id={i === HF ? "dir" : who} />
      {tk && <div data-clawd="prop" style={{ position: "absolute", left: pl.x - 52, top: pl.y + pose.dy * u - 186, width: 104, height: 62, borderRadius: 8, background: GOLD, border: `3px solid ${TEAL_D}`,
        boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", gap: 6, transform: `scale(${te}) rotate(${Math.sin(t * 10) * 4}deg)` }}>
        <IconTile logo="hyperframes" size={40} radius={9} set="hf_ticket" /><div style={{ ...HEAVY, fontSize: 26, color: TEAL_D }}>VIP</div></div>}
    </React.Fragment>;
  };
  const ropeEnd = open < 1 ? [300 + 0 * open, 0] : [0, 0];
  return (
    <Frame>
      {/* cinema doorway with curtains */}
      <div style={{ position: "absolute", left: 70, top: 470, width: 170, height: 330, background: "#0E0A0A", border: `6px solid ${GOLD}`, borderBottom: "none", borderRadius: "80px 80px 0 0", boxSizing: "border-box", overflow: "hidden" }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: 50, height: 330, background: VELVET }} /><div style={{ position: "absolute", right: 0, top: 0, width: 50, height: 330, background: VELVET }} />
      </div>
      <div style={{ position: "absolute", left: 50, top: 800, width: 980, height: 10, background: "rgba(0,0,0,0.25)" }} />
      {/* posts and rope */}
      {[262, 372].map((x) => <React.Fragment key={x}><div style={{ position: "absolute", left: x - 7, top: 690, width: 14, height: 106, background: GOLD }} />
        <div style={{ position: "absolute", left: x - 14, top: 682, width: 28, height: 16, borderRadius: 8, background: GOLD }} />
        <div style={{ position: "absolute", left: x - 22, top: 790, width: 44, height: 10, borderRadius: 5, background: GOLD }} /></React.Fragment>)}
      <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
        {open < 1
          ? <path d={`M262 694 Q317 ${744 + 30 * open} ${372 - 100 * open} ${694 + 90 * open}`} stroke={VELVET} strokeWidth={14} fill="none" strokeLinecap="round" />
          : <path d="M262 694 Q256 750 268 790" stroke={VELVET} strokeWidth={14} fill="none" strokeLinecap="round" />}
      </svg>
      {MCPS.map((m, i) => i !== HF ? draw(m, i) : null)}
      {draw("hyperframes", HF)}
    </Frame>
  );
};

// ================================================================= filmstrip (row 28b, split or screen)
const FilmStrip: React.FC<{ t: number; p: any; panel: any }> = ({ t, p, panel }) => {
  const scr = isScr(panel);
  const L = scr ? { sy: 960, sh: 300, x0: 300, fw: 120, gap: 8, u: 12, nibDx: 160, tile: 84, pen: 1.8 }
                : { sy: 470, sh: 220, x0: 150, fw: 160, gap: 16, u: 6, nibDx: 80, tile: 96, pen: 1 };
  const pitch = L.fw + L.gap, cxs = [0, 1, 2, 3, 4].map((k) => L.x0 + k * pitch + L.fw / 2), mid = L.sy + L.sh / 2;
  const keyAt = (k: number) => p.writeAt + k * 0.1;
  const xs = cxs.map((c) => c - L.nibDx);
  const track: Seg[] = [
    { t0: p.at, t1: p.writeAt, kind: "hold", to: [xs[0], L.sy, "card"], mood: "excited", dir: 1 } as Seg,
    { t0: p.writeAt, t1: keyAt(4), kind: "run", from: [xs[0], L.sy, "card"], to: [xs[4], L.sy, "card"], dir: 1 } as Seg,
    { t0: keyAt(4), t1: p.until ?? p.playAt + 2, kind: "hold", to: [xs[4], L.sy, "card"], pose: "fistpump", dir: 1 } as Seg,
  ];
  const pl = placeClawd(track, t, id);
  const run = t >= p.playAt ? (t - p.playAt) * 900 : 0;
  const ce = popT(t, p.claudeAt ?? p.at, 300, 16);
  const q = t < p.playAt ? 0 : clamp((t - p.playAt) / 0.5);
  const holes = (y: number) => Array.from({ length: 40 }, (_, i) => {
    const x = 40 + ((i * 32 - run) % 1280 + 1280) % 1280 - 100;
    return <div key={y + "h" + i} style={{ position: "absolute", left: x, top: y, width: 16, height: 12 * (scr ? 1.4 : 1), borderRadius: 3, background: "#F4F6F5", opacity: 0.85 }} />;
  });
  const hh = scr ? 34 : 26;
  return (
    <Frame>
      {/* Claude pill: Claude is the one writing */}
      <div style={{ position: "absolute", left: 70, top: scr ? 236 : 262, display: "flex", alignItems: "center", gap: 12, padding: "8px 22px 8px 10px", borderRadius: 40, background: "#16262C",
        opacity: clamp(ce * 2), transform: `scale(${0.6 + 0.4 * ce})`, transformOrigin: "0 50%" }}>
        <IconTile logo="claude" size={scr ? 60 : 48} radius={12} set="hf_fs_claude" /><div style={{ ...HEAVY, fontSize: scr ? 44 : 34, color: INK }}>Claude</div></div>
      {scr && <div style={{ position: "absolute", left: 400, top: 290, width: 620, height: 340, transform: "scale(1)", transformOrigin: "0 0", borderRadius: 16, overflow: "hidden", boxShadow: "0 10px 30px rgba(0,0,0,0.35)" }}>
        <Preview q={q} depth={0} /></div>}
      {/* the strip */}
      <div style={{ position: "absolute", left: 40, top: L.sy, width: 1000, height: L.sh, background: "#16262C", overflow: "hidden", borderRadius: 6 }}>
        {holes(hh / 2 - 6)}{holes(L.sh - hh / 2 - 8)}
        {(run > 0 ? [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9] : [0, 1, 2, 3, 4]).map((j) => {
          const k = ((j % 5) + 5) % 5, off = run % (5 * pitch), x = L.x0 - 40 + j * pitch - off;
          if (x < -pitch || x > 1000) return null;
          const shown = t >= keyAt(k);
          return <div key={j} style={{ position: "absolute", left: x, top: hh, width: L.fw, height: L.sh - 2 * hh, background: shown ? "#F4F6F5" : "#2A3B42", borderRadius: 4,
            display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
            {shown && <div style={{ transform: `scale(${run > 0 ? 1 : popT(t, keyAt(k), 420, 14)})`, display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
              <IconTile logo={MCPS[k]} size={L.tile} radius={L.tile * 0.22} bg="#FFFFFF" set="hf_fs_frames" />
              <div style={{ ...HEAVY, fontSize: 30, color: RUST }}>{k + 1}</div></div>}
          </div>;
        })}
      </div>
      {pl.visible && <>
        <Dust track={track} t={t} toBox={id} u={L.u} />
        <ClawdSprite x={pl.x} y={pl.y} gy={pl.gy} air={pl.air} u={L.u} pose={{ ...pl.pose, armR: "fwd" }} uniform="hyperframes" id="dir" />
        {t < p.playAt + 0.05 && <GiantPen x0={pl.x + 4 * L.u} y0={pl.y + pl.pose.dy * L.u - 12 * L.u} x1={pl.x + L.nibDx} y1={mid} s={L.pen} />}
      </>}
    </Frame>
  );
};

// ================================================================= cinema (rows 29 + 30, screen)
const SEATS = [150, 310, 470, 630, 790], AUD = ["perplexity", "playwright", "hyperframes", "firecrawl", "chrome"];
const Cinema: React.FC<{ t: number; p: any }> = ({ t, p }) => {
  const SX = 40, SY = 250, SW = 1000, SH = 562;
  const op = t < p.getAt ? 0 : ease(clamp((t - p.getAt) / 0.3));
  const film = t >= p.thatAt;
  const [cx0, cy0, cw] = FILM.crop, fs = SW / cw;
  const q = lerpK(p.prog, t);
  const ce = film ? popT(t, p.thatAt + 0.08, 300, 16) : 0;
  const u = 8, feet = 1262;
  const flick = 0.06 + 0.02 * Math.sin(t * 37);
  return (
    <Frame>
      <div style={{ position: "absolute", left: 35, top: 220, width: 1010, height: 1250, background: "rgba(6,10,12,0.55)" }} />
      <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
        {op > 0 && <polygon points={`540,1330 ${SX},${SY + SH} ${SX + SW},${SY + SH}`} fill={`rgba(255,248,226,${flick * op})`} />}
      </svg>
      <div style={{ position: "absolute", left: SX, top: SY, width: SW, height: SH, background: "#000", overflow: "hidden", borderRadius: 8, boxShadow: "0 0 50px rgba(255,248,226,0.18)" }}>
        {!film && <div style={{ position: "absolute", left: 0, top: (SH - 340 * SW / 620) / 2, width: 620, height: 340, transform: `scale(${SW / 620})`, transformOrigin: "0 0" }}><Preview q={q} depth={0} /></div>}
        {film && <Img src={staticFile(frameOf(p.seq, t))} style={{ position: "absolute", left: -cx0 * fs, top: -cy0 * fs, width: FILM.sw * fs, height: FILM.sh * fs }} />}
      </div>
      {/* curtains open on "get" */}
      {[-1, 1].map((sd) => { const w = 60 + (SW / 2 - 60 + 30) * (1 - op);
        return <div key={sd} style={{ position: "absolute", left: sd < 0 ? SX - 30 : SX + SW + 30 - w, top: SY - 30, width: w, height: SH + 40,
          background: `repeating-linear-gradient(90deg, ${VELVET} 0px, ${VELVET} 22px, ${VELVET_D} 22px, ${VELVET_D} 30px)`, borderRadius: 6 }} />; })}
      <div style={{ position: "absolute", left: SX - 30, top: SY - 40, width: SW + 60, height: 46, background: VELVET_D, borderBottom: `6px solid ${GOLD}` }} />
      {film && <div style={{ position: "absolute", left: 35, width: 1010, top: SY + SH + 22, textAlign: "center", ...BODY, fontSize: 38, color: INK, opacity: clamp(ce * 2) }}>
        Film by HeyGen, playing in its own GitHub README</div>}
      {/* audience */}
      {AUD.map((m, i) => {
        const x = SEATS[i], ps = makePose(t);   // fixpass1211: was t + i * 0.37; out-of-phase breathing moved the badges 1 to 2 px off their even spacing
        actPose(ps, "sit", t - p.at, 1, t); ps.ly = -1; ps.lx = 0;
        if (m === "hyperframes" && t >= p.getAt && t < p.thatAt) actPose(ps, "fistpump", t - p.getAt, 1, t);
        if (t >= p.lookAt && t < p.afterAt) { ps.mood = "wide"; ps.emote = "exclaim"; ps.emoteAge = t - p.lookAt; ps.emoteDur = 0.6; ps.ly = -1; }
        if (t >= p.afterAt) { actPose(ps, "hooray", t - p.afterAt + i * 0.07, 1, t); }
        else if (t >= p.getAt && m !== "hyperframes") { ps.mood = "happy"; }
        const g = film && t < p.afterAt + 0.3 ? 1 : 0;
        return <ClawdSprite key={m} x={x} y={feet} u={u} pose={ps} uniform={m} shadow={false} goggles={g} id={m === "hyperframes" ? "dir" : m} />;
      })}
      {SEATS.map((x) => <div key={x} style={{ position: "absolute", left: x - 76, top: 1212, width: 152, height: 118, borderRadius: "26px 26px 6px 6px", background: VELVET, borderTop: `8px solid ${VELVET_D}`, boxSizing: "border-box" }} />)}
    </Frame>
  );
};

// ================================================================= cinedroste (row 31, split)
const CineScene: React.FC<{ t: number; p: any; depth: number }> = ({ t, p, depth }) => {
  // drawn in a 980 x 590 local box
  const SX = 150, SY = 18, SW = 680, SH = 382;
  const rv = p.revealAt, re = t >= rv ? popT(t, rv, 260, 15) : 0;
  const top = depth === 2;
  const ps = makePose(t);
  let rings = false;
  if (t < rv) { const k = ease(clamp((t - p.at - 0.06) / 0.14)); ps.armR = ps.armL = k > 0.4 ? "fwd" : "side"; ps.armRy = ps.armLy = -1; ps.mood = "excited"; ps.ly = 1; ps.blink = false; rings = k > 0.5;
    if (k > 0.5) { ps.emote = "exclaim"; ps.emoteAge = t - p.at - 0.2; ps.emoteDur = 9; } }
  else { const c = t - rv; ps.lx = -1; ps.ly = -1; ps.armL = "high"; ps.armR = "fwd"; ps.mood = "excited"; ps.dy = -3 * Math.max(0, Math.sin(c * 12)); ps.emote = "sparkles"; ps.emoteAge = c; ps.emoteDur = 99; }
  const ns = SH / 590;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 980, height: 590, background: "#0B0D0E", overflow: top ? "visible" : "hidden" }}>
      <svg width={980} height={590} style={{ position: "absolute", left: 0, top: 0 }}><polygon points={`490,600 ${SX},${SY + SH} ${SX + SW},${SY + SH}`} fill="rgba(255,248,226,0.07)" /></svg>
      <div style={{ position: "absolute", left: SX, top: SY, width: SW, height: SH, background: "#000", overflow: "hidden", borderRadius: 6 }}>
        {(re < 1 || depth === 0) && <div style={{ position: "absolute", left: 0, top: (SH - 340 * SW / 620) / 2, width: 620, height: 340, transform: `scale(${SW / 620})`, transformOrigin: "0 0" }}><Preview q={1} depth={0} /></div>}
        {depth > 0 && re > 0 && <div style={{ position: "absolute", left: (SW - 980 * ns) / 2, top: 0, width: 980, height: 590, transform: `scale(${ns * (0.4 + 0.6 * re)})`, transformOrigin: "0 0", opacity: clamp(re * 3), boxShadow: `0 0 0 ${4 / ns}px ${EMBER}` }}>
          <CineScene t={t} p={p} depth={depth - 1} /></div>}
      </div>
      {[-1, 1].map((sd) => <div key={sd} style={{ position: "absolute", left: sd < 0 ? SX - 40 : SX + SW - 20, top: SY - 10, width: 60, height: SH + 20, background: `repeating-linear-gradient(90deg, ${VELVET} 0px, ${VELVET} 16px, ${VELVET_D} 16px, ${VELVET_D} 22px)`, borderRadius: 4 }} />)}
      {/* audience row (backs of the four other MCP Clawds) */}
      {["perplexity", "playwright", "firecrawl", "chrome"].map((m, i) => { const q2 = makePose(t); actPose(q2, "sit", 1, 1, t); q2.ly = -1;
        return <ClawdSprite key={m} x={130 + i * 170} y={566} u={5} pose={q2} uniform={top ? m : undefined} shadow={false} />; })}
      {[0, 1, 2, 3].map((i) => <div key={i} style={{ position: "absolute", left: 130 + i * 170 - 62, top: 520, width: 124, height: 70, borderRadius: "20px 20px 0 0", background: VELVET, borderTop: `6px solid ${VELVET_D}`, boxSizing: "border-box" }} />)}
      {rings && top && [0, 1].map((k) => { const c0 = t - p.at - 0.2 - k * 0.18; if (c0 < 0) return null; const c = (c0 % 0.36) / 0.36, r = 50 + 70 * c;
        return <div key={k} style={{ position: "absolute", left: 880 - r, top: 490 - r, width: 2 * r, height: 2 * r, borderRadius: "50%", border: `7px solid ${EMBER}`, opacity: 1 - c, boxSizing: "border-box" }} />; })}
      <ClawdSprite x={880} y={560} u={6} pose={ps} uniform={top ? "hyperframes" : undefined} id={top ? "dir" : undefined} />
    </div>
  );
};
const CineDroste: React.FC<{ t: number; p: any; panel: any }> = ({ t, p, panel }) => {
  const [bx, by] = panel?.box ?? [50, 240];
  return <Frame><div style={{ position: "absolute", left: bx, top: by, width: 980, height: 590, borderRadius: 22, overflow: "hidden" }}><CineScene t={t} p={p} depth={2} /></div></Frame>;
};

const HfPremiere: React.FC<CustomProps> = ({ t, props: p, panel }) => {
  if (t < (p.at ?? 0) || (p.until !== undefined && t >= p.until)) return null;
  if (p.beat === "marquee") return <Marquee t={t} p={p} panel={panel} />;
  if (p.beat === "vip") return <VIP t={t} p={p} />;
  if (p.beat === "filmstrip") return <FilmStrip t={t} p={p} panel={panel} />;
  if (p.beat === "cinema") return <Cinema t={t} p={p} />;
  if (p.beat === "cinedroste") return <CineDroste t={t} p={p} panel={panel} />;
  return null;
};
export default HfPremiere;
