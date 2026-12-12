// hf_v3_flip (2026-12-11, variants): reel 95 HyperFrames, OPTION 3 "the animator's desk". Director Clawd works a flipbook
// like a stop-motion animator. Beats (props.beat) lay themselves out for the current panel (split or "screen"):
//   "stamp"     row 27 (split): the desk lamp clicks on over a big flipbook chalked "HyperFrames"; on "HeyGen" Clawd
//               swings a giant rubber stamp: FROM HEYGEN                                  props: at, liftAt, slamAt, until
//   "stack"     row 28a (screen): five flipbooks stacked; Clawd yanks HyperFrames out of the pile and it lands on top
//               ("first"), a #1 rosette pops                                              props: at, take, land, until
//   "flipdraw"  row 28b (screen): the HyperFrames flipbook open; Claude draws a card on each page with a giant pen, a page
//               flips every 3 f; on "animations" the right page shows them all          props: at, claudeAt, writeAt, playAt, until
//   "riffle"    row 29 (screen or split): Clawd riffles the flipbook with his thumb and the 5 MCP motion graphic plays
//                                                                                          props: at, getAt, until, prog
//   "projector" row 30 (split or screen): Clawd the projectionist cranks a film projector; HeyGen's film plays on the
//               screen with its credit; jaw drop on "look", reels spin and hearts on "After Effects"
//                                                                                          props: at, lookAt, afterAt, until, seq
//   "flipdroste" row 31 (split): Clawd holds the flipbook up to us and points out at the viewer; on "watching" its page
//               shows this very scene (frame in frame)                                    props: at, revealAt, until
import React from "react";
import { Img, staticFile } from "remotion";
import { CustomProps } from "../../src/Section";
import { popT, INK, RUST, EMBER, TEAL, TEAL_D, HEAVY, BODY } from "../../kit";
import { ClawdSprite, Dust, placeClawd, makePose, actPose, P, Seg, Pose } from "../_shared/clawd";
import { IconTile } from "../_shared/icon";
import { Preview, GiantPen, FILM, frameOf, MCPS } from "./hf_studio";

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ease = (p: number) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
const id: (q: P) => [number, number] = (q) => [q[0], q[1]];
const isScr = (panel: any) => panel?.mode === "screen";
const WOOD = "#7A5A3A", WOOD_L = "#9A7450", PAPER = "#F4EFE4", COVER = "#16262C";
const NAMES: Record<string, string> = { perplexity: "Perplexity", playwright: "Playwright", firecrawl: "Firecrawl", hyperframes: "HyperFrames", chrome: "Chrome MCP" };
const SPINE: Record<string, string> = { perplexity: "#3F7E8B", playwright: "#2D4552", firecrawl: "#C2410C", hyperframes: "#16262C", chrome: "#1A5FB4" };
const lerpK = (k: number[][], t: number) => {
  if (t <= k[0][0]) return k[0][1];
  for (let i = 1; i < k.length; i++) if (t < k[i][0]) return k[i - 1][1] + (k[i][1] - k[i - 1][1]) * (t - k[i - 1][0]) / (k[i][0] - k[i - 1][0]);
  return k[k.length - 1][1];
};
const Frame: React.FC<{ children?: React.ReactNode }> = ({ children }) => <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>{children}</div>;
const Card: React.FC<{ m: string; n: number; s: number; set: string }> = ({ m, n, s, set }) => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 * s }}>
    <div style={{ width: 44 * s, height: 44 * s, borderRadius: 22 * s, background: RUST, color: INK, ...HEAVY, fontSize: 30 * s, display: "flex", alignItems: "center", justifyContent: "center" }}>{n}</div>
    <IconTile logo={m} size={120 * s} radius={26 * s} bg="#FFFFFF" set={set} />
    <div style={{ ...HEAVY, fontSize: 34 * s, color: TEAL_D, whiteSpace: "nowrap" }}>{NAMES[m]}</div>
  </div>
);

// ================================================================= stamp (row 27, split)
const Stamp: React.FC<{ t: number; p: any }> = ({ t, p }) => {
  const lamp = t >= p.at ? 1 : 0, e1 = popT(t, p.at + 0.06, 300, 16);
  const floor = 796, cx = 880, u = 7;
  // stamp handle pivots at his claw: up (-115 deg) until liftAt, raised higher, then slams to 180 deg (pointing left) on slamAt
  const ang = t < p.liftAt ? -95 : t < p.slamAt - 0.1 ? -95 - 30 * ease(clamp((t - p.liftAt) / 0.15)) : t < p.slamAt ? -125 - 55 * ease((t - (p.slamAt - 0.1)) / 0.1) : t < p.slamAt + 0.1 ? -180 : -180 + 75 * ease(clamp((t - p.slamAt - 0.1) / 0.15));
  const piv = [cx - 30, floor - 90], L = 330;
  const hx = piv[0] + L * Math.cos(ang * Math.PI / 180), hy = piv[1] + L * Math.sin(ang * Math.PI / 180);
  const inked = t >= p.slamAt, ie = inked ? popT(t, p.slamAt, 500, 18) : 0;
  const shake = t >= p.slamAt && t < p.slamAt + 0.18 ? Math.sin((t - p.slamAt) * 90) * 4 : 0;
  const ps = makePose(t);
  ps.armL = "up"; ps.lx = -1; ps.mood = "excited";
  if (t >= p.slamAt) { ps.armL = "fwd"; ps.sy = t < p.slamAt + 0.1 ? 0.9 : 1; ps.sx = 1 / ps.sy; ps.emote = "sparkles"; ps.emoteAge = t - p.slamAt; ps.emoteDur = 9; }
  return (
    <Frame>
      <div style={{ position: "absolute", left: 50, top: 780, width: 980, height: 50, background: WOOD, borderTop: `8px solid ${WOOD_L}`, boxSizing: "border-box" }} />
      {/* lamp */}
      <div style={{ position: "absolute", left: 92, top: 300, width: 16, height: 480, background: "#2B3A40" }} />
      <div style={{ position: "absolute", left: 60, top: 760, width: 80, height: 22, borderRadius: 8, background: "#2B3A40" }} />
      <div style={{ position: "absolute", left: 60, top: 262, width: 120, height: 64, borderRadius: "64px 64px 10px 10px", background: RUST, transform: "rotate(18deg)" }} />
      {lamp > 0 && <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}><polygon points="180,330 240,318 760,780 230,780" fill="rgba(255,236,170,0.16)" /></svg>}
      {/* the flipbook (closed, cover facing us) */}
      <div style={{ position: "absolute", left: 200, top: 300 + shake, width: 560, height: 480, background: COVER, borderRadius: "10px 18px 18px 10px", borderLeft: `18px solid ${RUST}`, boxSizing: "border-box",
        boxShadow: "10px 10px 0 #E8E1D2, 14px 14px 0 #C9C2B8" }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 70, display: "flex", flexDirection: "column", alignItems: "center", gap: 18, opacity: clamp(e1 * 2), transform: `scale(${0.85 + 0.15 * e1})` }}>
          <IconTile logo="hyperframes" size={110} radius={24} set="hf_fb_cover" />
          <div style={{ ...HEAVY, fontSize: 56, color: INK, whiteSpace: "nowrap" }}>HyperFrames</div>
        </div>
        {inked && <div style={{ position: "absolute", left: 70, top: 330, display: "flex", alignItems: "center", gap: 12, padding: "10px 20px", border: `5px solid ${EMBER}`, borderRadius: 12,
          transform: `rotate(-7deg) scale(${1.4 - 0.4 * ie})`, opacity: clamp(ie * 3) }}>
          <div style={{ ...HEAVY, fontSize: 40, color: EMBER }}>From</div>
          <IconTile logo="heygen" size={50} radius={12} set="hf_fb_stamp" />
          <div style={{ ...HEAVY, fontSize: 40, color: EMBER }}>HeyGen</div></div>}
      </div>
      {/* the giant rubber stamp on a long handle */}
      <div data-clawd="prop" style={{ position: "absolute", left: piv[0], top: piv[1] - 9, width: L - 30, height: 18, background: WOOD_L, border: `3px solid ${TEAL_D}`, boxSizing: "border-box", transformOrigin: "0 50%", transform: `rotate(${ang}deg)`, borderRadius: 9 }} />
      <div data-clawd="prop" style={{ position: "absolute", left: hx - 50, top: hy - 34, width: 100, height: 68, transform: `rotate(${ang + 90}deg)`, borderRadius: 10, background: RUST, border: `4px solid ${TEAL_D}`, boxSizing: "border-box" }}>
        <div style={{ position: "absolute", left: 6, right: 6, bottom: -2, height: 14, background: EMBER }} /></div>
      <ClawdSprite x={cx} y={floor} u={u} pose={ps} uniform="hyperframes" id="dir" />
    </Frame>
  );
};

// ================================================================= stack (row 28a, screen)
const Stack: React.FC<{ t: number; p: any }> = ({ t, p }) => {
  const BX = 60, BW = 520, BH = 130, base = 1300, HFI = 3;           // HF is 4th from the top
  const order = ["perplexity", "playwright", "firecrawl", "hyperframes", "chrome"];
  const yank = t < p.take ? 0 : clamp((t - p.take) / (p.land - p.take));
  const fall = t < p.take + 0.08 ? 0 : ease(clamp((t - p.take - 0.08) / 0.15));
  const u = 12, cx = 760;
  const ps = makePose(t);
  ps.lx = -1; ps.mood = "excited";
  if (t >= p.take - 0.12 && t < p.take) { ps.armL = "fwd"; ps.lean = 8; ps.mood = "strain"; }
  else if (t >= p.take && t < p.land) { ps.armL = "high"; ps.armR = "high"; ps.lean = -8; ps.mood = "excited"; }
  else if (t >= p.land) actPose(ps, "hooray", t - p.land, -1, t);
  const books = order.map((m, i) => {
    // top of the stack is index 0; y of book i (bottom edge = base)
    let y = base - (order.length - i) * BH, x = BX, rot = 0;
    if (i < HFI) y += BH * fall;                                   // the three above fall down one slot
    if (i === HFI && t >= p.take) {                                 // HF arcs out to the right and up, then lands on top
      const a = yank, sx = BX, sy = base - 2 * BH, ex = BX, ey = base - 5 * BH;
      x = sx + Math.sin(Math.PI * a) * 300; y = sy + (ey - sy) * a - Math.sin(Math.PI * a) * 220; rot = Math.sin(Math.PI * a) * -22;
    }
    return { m, x, y, rot };
  });
  const medal = t >= p.land ? popT(t, p.land, 320, 12) : 0;
  return (
    <Frame>
      <div style={{ position: "absolute", left: 35, top: base, width: 1010, height: 40, background: WOOD, borderTop: `10px solid ${WOOD_L}`, boxSizing: "border-box" }} />
      {books.map(({ m, x, y, rot }) => (
        <div key={m} style={{ position: "absolute", left: x, top: y, width: BW, height: BH - 8, background: SPINE[m], borderRadius: 12, transform: `rotate(${rot}deg)`,
          border: `5px solid ${m === "hyperframes" ? EMBER : TEAL_D}`, boxSizing: "border-box", display: "flex", alignItems: "center", gap: 22, paddingLeft: 26 }}>
          <IconTile logo={m} size={80} radius={18} bg="#FFFFFF" set="hf_stack" />
          <div style={{ ...HEAVY, fontSize: 40, color: INK, whiteSpace: "nowrap" }}>{NAMES[m]}</div>
        </div>))}
      {medal > 0 && <div style={{ position: "absolute", left: BX + BW - 50, top: base - 5 * BH - 96, width: 120, height: 120, borderRadius: 60, background: EMBER, border: `8px solid ${INK}`, boxSizing: "border-box",
        display: "flex", alignItems: "center", justifyContent: "center", ...HEAVY, fontSize: 54, color: INK, transform: `scale(${medal}) rotate(${(1 - medal) * -30}deg)` }}>#1</div>}
      <ClawdSprite x={cx} y={base} u={u} pose={ps} uniform="hyperframes" id="dir" />
    </Frame>
  );
};

// ================================================================= flipdraw (row 28b, screen)
const FlipDraw: React.FC<{ t: number; p: any }> = ({ t, p }) => {
  const L = { x: 60, y: 300, pw: 470, ph: 700 }, spine = L.x + L.pw;
  const keyAt = (k: number) => p.writeAt + k * 0.1;
  const drawn = [0, 1, 2, 3, 4].filter((k) => t >= keyAt(k));
  const cur = drawn.length ? drawn[drawn.length - 1] : -1;
  // after card k is drawn on the right page it flips over to the left over 0.08 s, starting 0.04 s after it was drawn
  const flipK = cur >= 0 && t < p.playAt ? clamp((t - keyAt(cur) - 0.04) / 0.06) : 0;
  const ce = popT(t, p.claudeAt ?? p.at, 300, 16);
  const u = 12, feet = 1300;
  const nib: [number, number] = [spine + L.pw / 2, L.y + L.ph / 2 + 40];
  const CX0 = 768;   // fixpass1211: was 820, his box reached x 992 inside the Instagram button column
  const cx = CX0 - (cur >= 0 && t < p.playAt ? Math.sin((t - keyAt(cur)) * 60) * 10 : 0);
  const ps = makePose(t); ps.armL = "high"; ps.lx = -1; ps.ly = -1; ps.mood = "excited";
  if (t >= p.playAt) actPose(ps, "fistpump", t - p.playAt, -1, t);
  const play = t >= p.playAt;
  const cardS = 1.3;
  return (
    <Frame>
      <div style={{ position: "absolute", left: 70, top: 236, display: "flex", alignItems: "center", gap: 12, padding: "8px 22px 8px 10px", borderRadius: 40, background: "#16262C",
        opacity: clamp(ce * 2), transform: `scale(${0.6 + 0.4 * ce})`, transformOrigin: "0 50%", zIndex: 3 }}>
        <IconTile logo="claude" size={56} radius={12} set="hf_fd_claude" /><div style={{ ...HEAVY, fontSize: 42, color: INK }}>Claude</div></div>
      {/* open book: two pages and the cover behind */}
      <div style={{ position: "absolute", left: L.x - 16, top: L.y - 14, width: 2 * L.pw + 32, height: L.ph + 30, background: COVER, borderRadius: 18 }} />
      <div style={{ position: "absolute", left: L.x, top: L.y, width: L.pw, height: L.ph, background: PAPER, borderRadius: "12px 0 0 12px", display: "flex", alignItems: "center", justifyContent: "center" }}>
        {cur >= 0 && !play && (flipK >= 0.5 ? <Card m={MCPS[cur]} n={cur + 1} s={cardS} set="hf_fd_card" /> : cur >= 1 ? <Card m={MCPS[cur - 1]} n={cur} s={cardS} set="hf_fd_card" /> : null)}
        {play && <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 20 }}>
          <IconTile logo="hyperframes" size={130} radius={28} set="hf_fd_logo" /><div style={{ ...HEAVY, fontSize: 50, color: TEAL_D }}>HyperFrames</div></div>}
      </div>
      <div style={{ position: "absolute", left: spine, top: L.y, width: L.pw, height: L.ph, background: PAPER, borderRadius: "0 12px 12px 0", overflow: "hidden" }}>
        {play && <div style={{ position: "absolute", left: 0, top: 0, width: L.pw, height: L.ph }}>
          <div style={{ position: "absolute", left: 0, right: 0, top: 30, textAlign: "center", ...HEAVY, fontSize: 40, color: TEAL_D, lineHeight: 1.1 }}>Plug these into<br /><span style={{ color: EMBER }}>Claude</span></div>
          {MCPS.map((m, k) => { const e = popT(t, p.playAt + k * 0.07, 380, 14);
            return <div key={m} style={{ position: "absolute", left: k % 2 === 0 ? 60 + (k === 4 ? 115 : 0) : 260, top: 170 + Math.floor(k / 2) * 170, transform: `scale(${e})`, opacity: clamp(e * 2) }}>
              <IconTile logo={m} size={130} radius={28} bg="#FFFFFF" set="hf_fd_play" /></div>; })}
        </div>}
        {!play && cur >= 0 && flipK < 0.5 && <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}><Card m={MCPS[cur]} n={cur + 1} s={cardS} set="hf_fd_card" /></div>}
      </div>
      {/* the turning page */}
      {!play && cur >= 0 && flipK > 0 && flipK < 1 && <div style={{ position: "absolute", left: spine, top: L.y, width: L.pw, height: L.ph, background: "#E9E2D2", transformOrigin: "0 50%",
        transform: `scaleX(${Math.cos(Math.PI * flipK)})`, borderRadius: 12, boxShadow: "0 0 20px rgba(0,0,0,0.25)" }} />}
      <div style={{ position: "absolute", left: spine - 3, top: L.y, width: 6, height: L.ph, background: "rgba(0,0,0,0.18)" }} />
      <div style={{ position: "absolute", left: 35, top: feet, width: 1010, height: 40, background: WOOD, borderTop: `10px solid ${WOOD_L}`, boxSizing: "border-box" }} />
      <ClawdSprite x={cx} y={feet} u={u} pose={ps} uniform="hyperframes" id="dir" />
      {!play && <GiantPen x0={cx - 8 * u} y0={feet - 19 * u} x1={nib[0] + (cx - CX0)} y1={nib[1]} s={2} />}
    </Frame>
  );
};

// ================================================================= riffle (row 29, screen or split)
const Riffle: React.FC<{ t: number; p: any; panel: any }> = ({ t, p, panel }) => {
  const scr = isScr(panel);
  const L = scr ? { px: 60, py: 250, ps: 960 / 620, cx: 330, feet: 1300, u: 12, bx: 470, by: 1050, bw: 360, bh: 230 }
                : { px: 60, py: 252, ps: 1, cx: 880, feet: 796, u: 7, bx: 690, by: 640, bw: 130, bh: 120 };
  const q = lerpK(p.prog, t);
  const riff = t >= p.getAt && q < 0.99;
  const ps = makePose(t);
  ps.mood = "excited"; ps.armR = "fwd"; ps.armL = "fwd"; ps.lx = scr ? 1 : -1;
  if (riff) { ps.armR = Math.sin(t * 60) > 0 ? "fwd" : "side"; }
  if (t >= p.getAt && t < p.getAt + 0.12) { ps.sy = 0.9; ps.sx = 1.1; }
  return (
    <Frame>
      <div style={{ position: "absolute", left: L.px, top: L.py, width: 620, height: 340, transform: `scale(${L.ps})`, transformOrigin: "0 0", borderRadius: 16, overflow: "hidden", boxShadow: "0 10px 30px rgba(0,0,0,0.35)" }}>
        <Preview q={q} depth={0} /></div>
      {/* the flipbook, pages fanning while he riffles */}
      <div style={{ position: "absolute", left: L.bx, top: L.by, width: L.bw, height: L.bh, background: COVER, borderRadius: 10 }} />
      {Array.from({ length: 9 }, (_, i) => {
        const a = riff ? ((t * 14 + i / 9) % 1) * -70 : -2 * i;
        return <div key={i} style={{ position: "absolute", left: L.bx + 8, top: L.by + 6, width: L.bw - 16, height: L.bh - 16, background: i % 2 ? PAPER : "#EAE3D4", borderRadius: 6,
          transformOrigin: "0% 100%", transform: `rotate(${a}deg)`, opacity: 0.95 }} />;
      })}
      {scr && <div style={{ position: "absolute", left: 35, top: L.feet, width: 1010, height: 40, background: WOOD, borderTop: `10px solid ${WOOD_L}`, boxSizing: "border-box" }} />}
      <ClawdSprite x={L.cx} y={L.feet} u={L.u} pose={ps} uniform="hyperframes" id="dir" />
    </Frame>
  );
};

// ================================================================= projector (row 30, split or screen)
const Projector: React.FC<{ t: number; p: any; panel: any }> = ({ t, p, panel }) => {
  const scr = isScr(panel);
  const L = scr ? { sx: 60, sy: 250, sw: 960, cy: 822, cs: 38, px: 560, py: 1060, pk: 1.7, cx: 330, feet: 1300, u: 12, lens: [560, 1150] }
                : { sx: 230, sy: 298, sw: 660, cy: 250, cs: 34, px: 720, py: 700, pk: 0.85, cx: 940, feet: 796, u: 6, lens: [700, 750] };
  const [cx0, cy0, cw, ch] = FILM.crop, fs = L.sw / cw, SH = ch * fs;
  const ce = popT(t, p.at + 0.1, 300, 16);
  const spin = (t - p.at) * (t >= p.afterAt ? 20 : 8);
  const k = L.pk;
  const ps = makePose(t);
  actPose(ps, "sit", 0, 1, t); ps.seat = 0;
  ps.armR = Math.sin(spin * 1.2) > 0 ? "up" : "fwd"; ps.lx = scr ? 1 : -1; ps.ly = -1; ps.mood = "happy";
  if (t >= p.lookAt && t < p.afterAt) { ps.mood = "wide"; ps.emote = "exclaim"; ps.emoteAge = t - p.lookAt; ps.emoteDur = p.afterAt - p.lookAt; }
  if (t >= p.afterAt) { ps.mood = "excited"; ps.emote = "hearts"; ps.emoteAge = t - p.afterAt; ps.emoteDur = 99; ps.lean = -6; ps.armL = "high"; }
  const flick = 0.07 + 0.03 * Math.sin(t * 41);
  const reel = (x: number, y: number, r: number) => (
    <div data-clawd="prop" style={{ position: "absolute", left: x - r, top: y - r, width: 2 * r, height: 2 * r, borderRadius: "50%", background: "#2B3A40", border: `${4 * k}px solid ${TEAL_D}`, boxSizing: "border-box", transform: `rotate(${spin * 57}deg)` }}>
      {[0, 1, 2].map((i) => <div key={i} style={{ position: "absolute", left: "50%", top: "50%", width: r * 0.5, height: r * 0.5, marginLeft: -r * 0.25, marginTop: -r * 0.25, borderRadius: "50%", background: "#9AA3A6",
        transform: `rotate(${i * 120}deg) translateY(${-r * 0.48}px)` }} />)}</div>);
  return (
    <Frame>
      <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
        <polygon points={`${L.lens[0]},${L.lens[1]} ${L.sx},${L.sy + SH} ${L.sx + L.sw},${L.sy + SH}`} fill={`rgba(255,248,226,${flick})`} />
      </svg>
      <div style={{ position: "absolute", left: L.sx, top: L.sy, width: L.sw, height: SH, background: "#000", overflow: "hidden", borderRadius: 8, boxShadow: "0 0 40px rgba(255,248,226,0.2)" }}>
        <Img src={staticFile(frameOf(p.seq, t))} style={{ position: "absolute", left: -cx0 * fs, top: -cy0 * fs, width: FILM.sw * fs, height: FILM.sh * fs }} />
      </div>
      <div style={{ position: "absolute", left: 50, width: 980, top: L.cy, textAlign: "center", ...BODY, fontSize: L.cs, color: INK, opacity: clamp(ce * 2) }}>Film by HeyGen, playing in its own GitHub README</div>
      {/* projector: body, lens, two reels on top, crank */}
      <div data-clawd="prop" style={{ position: "absolute", left: L.px, top: L.py + 40 * k, width: 190 * k, height: 110 * k, borderRadius: 14 * k, background: "#3A4A50", border: `${4 * k}px solid ${TEAL_D}`, boxSizing: "border-box" }} />
      <div data-clawd="prop" style={{ position: "absolute", left: L.px - 30 * k, top: L.py + 70 * k, width: 40 * k, height: 40 * k, borderRadius: 8 * k, background: "#2B3A40", border: `${4 * k}px solid ${TEAL_D}`, boxSizing: "border-box" }} />
      {reel(L.px + 50 * k, L.py + 10 * k, 38 * k)}{reel(L.px + 140 * k, L.py + 10 * k, 38 * k)}
      <ClawdSprite x={L.cx} y={L.feet} u={L.u} pose={ps} uniform="hyperframes" id="dir" />
    </Frame>
  );
};

// ================================================================= flipdroste (row 31, split)
const FlipScene: React.FC<{ t: number; p: any; depth: number }> = ({ t, p, depth }) => {
  // local 980 x 590 box: the flipbook held open, page = preview (then this very scene), Clawd on the right
  const BX = 150, BY = 40, PW = 600, PH = 400;
  const rv = p.revealAt, re = t >= rv ? popT(t, rv, 260, 15) : 0;
  const top = depth === 2;
  const ps = makePose(t);
  let rings = false;
  if (t < rv) { const k = ease(clamp((t - p.at - 0.06) / 0.14)); ps.armR = ps.armL = k > 0.4 ? "fwd" : "side"; ps.armRy = ps.armLy = -1; ps.mood = "excited"; ps.ly = 1; ps.blink = false; rings = k > 0.5;
    if (k > 0.5) { ps.emote = "exclaim"; ps.emoteAge = t - p.at - 0.2; ps.emoteDur = 9; } }
  else { const c = t - rv; ps.lx = -1; ps.ly = -1; ps.armL = "high"; ps.armR = "fwd"; ps.mood = "excited"; ps.dy = -3 * Math.max(0, Math.sin(c * 12)); ps.emote = "sparkles"; ps.emoteAge = c; ps.emoteDur = 99; }
  const ns = (PH - 40) / 590, nw = 980 * ns;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 980, height: 590, background: "#1E2A2E", overflow: top ? "visible" : "hidden" }}>
      <div style={{ position: "absolute", left: 0, top: 540, width: 980, height: 50, background: WOOD, borderTop: `8px solid ${WOOD_L}`, boxSizing: "border-box" }} />
      <div style={{ position: "absolute", left: BX - 14, top: BY - 12, width: PW + 28, height: PH + 24, background: COVER, borderRadius: 14 }} />
      <div style={{ position: "absolute", left: BX, top: BY, width: PW, height: PH, background: PAPER, borderRadius: 8, overflow: "hidden" }}>
        {(re < 1 || depth === 0) && <div style={{ position: "absolute", left: (PW - 560) / 2, top: 20, width: 620, height: 340, transform: `scale(${560 / 620})`, transformOrigin: "0 0", borderRadius: 12, overflow: "hidden" }}><Preview q={1} depth={0} /></div>}
        {depth > 0 && re > 0 && <div style={{ position: "absolute", left: (PW - nw) / 2, top: 20, width: 980, height: 590, transform: `scale(${ns * (0.4 + 0.6 * re)})`, transformOrigin: "0 0", opacity: clamp(re * 3), boxShadow: `0 0 0 ${4 / ns}px ${EMBER}` }}>
          <FlipScene t={t} p={p} depth={depth - 1} /></div>}
      </div>
      {rings && top && [0, 1].map((k) => { const c0 = t - p.at - 0.2 - k * 0.18; if (c0 < 0) return null; const c = (c0 % 0.36) / 0.36, r = 50 + 70 * c;
        return <div key={k} style={{ position: "absolute", left: 870 - r, top: 470 - r, width: 2 * r, height: 2 * r, borderRadius: "50%", border: `7px solid ${EMBER}`, opacity: 1 - c, boxSizing: "border-box" }} />; })}
      <ClawdSprite x={870} y={540} u={6} pose={ps} uniform={top ? "hyperframes" : undefined} id={top ? "dir" : undefined} />
    </div>
  );
};
const FlipDroste: React.FC<{ t: number; p: any; panel: any }> = ({ t, p, panel }) => {
  const [bx, by] = panel?.box ?? [50, 240];
  return <Frame><div style={{ position: "absolute", left: bx, top: by, width: 980, height: 590, borderRadius: 22, overflow: "hidden" }}><FlipScene t={t} p={p} depth={2} /></div></Frame>;
};

const HfFlip: React.FC<CustomProps> = ({ t, props: p, panel }) => {
  if (t < (p.at ?? 0) || (p.until !== undefined && t >= p.until)) return null;
  if (p.beat === "stamp") return <Stamp t={t} p={p} />;
  if (p.beat === "stack") return <Stack t={t} p={p} />;
  if (p.beat === "flipdraw") return <FlipDraw t={t} p={p} />;
  if (p.beat === "riffle") return <Riffle t={t} p={p} panel={panel} />;
  if (p.beat === "projector") return <Projector t={t} p={p} panel={panel} />;
  if (p.beat === "flipdroste") return <FlipDroste t={t} p={p} panel={panel} />;
  return null;
};
export default HfFlip;
