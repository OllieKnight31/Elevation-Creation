// a92_paper (2026-12-11, clawd9294, reel 92 s4_scan): "Run a standard scan and you get pages of warning, and most of it's noise,
// and you have no idea which is right and wrong."  BURIED IN PAPER (Ollie's pick).
// Building site card. Clawd (u 9) slaps the big pixel printer's RUN button on "Run"; on "scan" the scan light sweeps and the
// printer shudders; on "pages" warning sheets (short realistic scanner titles, 34 px, readable) shoot out of the slot and pile
// up on him, faster and faster; on "warning" he heaves against the pile, sweating; on "noise" the last sheet buries him and a
// NOISE stamp lands on the mountain. The pile wriggles, and on "idea" he bursts out of the top (the top sheets fly off) holding
// one sheet; on "which" he shrugs under a "???"; on "right" a ticked RIGHT? pops on his left and he looks at it, on "wrong" a
// crossed WRONG? pops on his right and he looks at that.
// props: at, runAt, scanAt, pagesAt, warnAt, noiseAt, ideaAt, whichAt, rightAt, wrongAt
import React from "react";
import { CustomProps } from "../../src/Section";
import { HEAVY, INK, RUST, EMBER, TEAL_D, popT } from "../../kit";
import { ClawdSprite, Dust, placeClawd, P, Seg } from "../_shared/clawd";
import { Backdrop, CardClip, G, isScreen, Sheet, SHEET, WordPill, clamp, ease, easeOut, hash } from "./a92_kit";

export const TITLES = ["Outdated package", "Unused variable", "Missing header", "Weak cipher", "Long function", "Deprecated call", "Magic number",
  "Debug code left", "Unpinned version", "Missing alt text", "Line too long", "No rate limit", "Possible XSS", "Weak password", "Unused import"];
type Lay = { U: number; CX: number; POPY: number; G: number; PR: { x: number; u: number; w: number; h: number; bottom: number }; S: number;
  PILE: [number, number, number][]; marks: [number, number, number, number]; noiseY: number; scan: [number, number]; press: number; box: number[] };
// split (Ollie's approved v1 layout) and screen (the tall safe area: printer up on a scaffold, a mountain of sheets to y ~470)
const SPLIT: Lay = { U: 10, CX: 360, POPY: 630, G, PR: { x: 650, u: 10, w: 34, h: 26, bottom: G }, S: 1,
  PILE: [
    [200, 765, -4], [440, 768, 3], [600, 762, -3], [150, 725, 6], [330, 728, -2], [520, 722, 5], [230, 685, -7], [420, 688, 3], [590, 680, -5],
    [170, 645, 8], [350, 648, -3], [520, 642, 6],
    [260, 610, -6], [440, 606, 4], [190, 570, 7], [370, 568, -4], [530, 572, 5], [290, 530, -5], [450, 532, 6], [360, 490, -3],
  ], marks: [150, 392, 895, 338], noiseY: 580, scan: [820, 420], press: 560, box: [50, 240, 980, 590] };
const SG = 1310;
const screenPile = (): [number, number, number][] => {
  const out: [number, number, number][] = [];
  const rows = [[190, 450, 660], [120, 330, 540], [230, 450, 640], [140, 350, 560], [250, 470], [160, 380, 580], [270, 490], [190, 410], [300, 520], [230, 450], [360]];
  rows.forEach((xs, r) => xs.forEach((x, k) => out.push([x, SG - 50 - r * 68, ((r * 7 + k * 11) % 15) - 7])));
  return out;
};
const SCREEN: Lay = { U: 15, CX: 370, POPY: 660, G: SG, PR: { x: 600, u: 12.5, w: 34, h: 26, bottom: 800 }, S: 1.2, PILE: screenPile(),
  marks: [150, 520, 870, 470], noiseY: 950, scan: [820, 300], press: 0, box: [35, 220, 1010, 1250] };
const FLY = 0.24;

const Printer: React.FC<{ t: number; scanAt: number; printOn: boolean; pressAt: number; PR: Lay["PR"] }> = ({ t, scanAt, printOn, pressAt, PR }) => {
  const PTOP = PR.bottom - PR.h * PR.u;
  const u = PR.u, shake = printOn ? Math.round(Math.sin(t * 95) * 2) : 0;
  const scanning = t >= scanAt && t < scanAt + 0.6, sx = scanning ? 4 + 24 * ((t - scanAt) / 0.6) : -9;
  const pressed = t >= pressAt && t < pressAt + 0.12;
  const R = (x: number, y: number, w: number, h: number, f: string, k: string) => <rect key={k} x={x} y={y} width={w} height={h} fill={f} />;
  return (
    <svg data-clawd="prop" width={(PR.w + 2) * u} height={PR.h * u} viewBox={`-2 0 ${PR.w + 2} ${PR.h}`} shapeRendering="crispEdges"
      style={{ position: "absolute", left: PR.x - 2 * u + shake, top: PTOP, overflow: "visible" }}>
      {R(-0.5, 1.5, PR.w + 1, 23, TEAL_D, "ol")}
      {R(0, 6, PR.w, 17, "#D9DEDD", "body")}{R(0, 6, PR.w, 1, "#F1F4F3", "hl")}{R(0, 21, PR.w, 2, "#A9B3B2", "sh")}
      {R(2, 2, 30, 4, "#C4CCCB", "lid")}{R(4, 3, 26, 2, "#2B3A40", "glass")}
      {scanning && R(sx, 3, 2, 2, EMBER, "scan")}
      {R(0, 11, 5, 3, "#2B3A40", "slot")}{R(0, 12, 5, 1, "#101A1E", "slot2")}
      {/* RUN button on the left face */}
      {R(pressed ? -0.5 : -1.5, 16, pressed ? 1.5 : 2.5, 3, RUST, "btn")}{R(pressed ? -0.5 : -1.5, 16, 1, 1, "#E0684A", "btnh")}
      {R(8, 9, 22, 9, "#C9D0CF", "panel")}{R(10, 11, 12, 1, "#9AA3A6", "p1")}{R(10, 13, 9, 1, "#9AA3A6", "p2")}{R(10, 15, 14, 1, "#9AA3A6", "p3")}
      {R(26, 10, 2, 2, printOn ? EMBER : "#7C8A88", "led")}
      {R(3, 23, 28, 2, "#8D9796", "tray")}{R(2, 25, 3, 1, TEAL_D, "f1")}{R(29, 25, 3, 1, TEAL_D, "f2")}
    </svg>
  );
};

const Paper: React.FC<CustomProps> = ({ t, props: p, panel }) => {
  const L = isScreen(panel) ? SCREEN : SPLIT, BOXY = L.box[1];
  const { U, CX, POPY, PR, PILE, S } = L, G = L.G;
  const PTOP = PR.bottom - PR.h * PR.u, SLOT: [number, number] = [PR.x + 4, PTOP + 12.5 * PR.u];
  const runAt: number = p.runAt, scanAt: number = p.scanAt, pagesAt: number = p.pagesAt, warnAt: number = p.warnAt, noiseAt: number = p.noiseAt;
  const ideaAt: number = p.ideaAt, whichAt: number = p.whichAt, rightAt: number = p.rightAt, wrongAt: number = p.wrongAt;
  const n = PILE.length;
  // landing times: accelerating from "pages" to "noise"
  const land = PILE.map((_, i) => pagesAt + 0.02 + (noiseAt - pagesAt - 0.02) * Math.pow(i / (n - 1), 0.8));
  const buryAt = noiseAt, popAt = ideaAt - 0.04;
  const track: Seg[] = [
    ...(p.jumpPress && !L.press ? [
    { t0: p.at, t1: Math.max(p.at + 0.001, runAt - 0.22), kind: "hold", to: [PR.x - 9 * U, G], mood: "excited", dir: 1 },
    { t0: Math.max(p.at + 0.001, runAt - 0.22), t1: runAt + 0.22, kind: "jump", from: [PR.x - 9 * U, G], to: [PR.x - 9 * U, G], h: G - (PTOP + 17.5 * PR.u + 11 * U), mood: "excited", dir: 1 },
    { t0: runAt + 0.24, t1: runAt + 0.5, kind: "run", from: [PR.x - 9 * U, G], to: [CX, G], dir: -1 }] as Seg[]
    : L.press ? [
    { t0: p.at, t1: runAt - 0.04, kind: "hold", to: [L.press, G], mood: "excited", dir: 1 },
    { t0: runAt - 0.04, t1: runAt + 0.16, kind: "hold", to: [L.press + 6, G], mood: "excited", dir: 1 },
    { t0: runAt + 0.2, t1: runAt + 0.42, kind: "jump", from: [L.press + 6, G], to: [CX, G], h: 70 }] as Seg[]
    : [{ t0: p.at, t1: runAt + 0.42, kind: "hold", to: [CX, G], mood: "excited", dir: 1 }] as Seg[]),
    { t0: runAt + 0.42, t1: pagesAt - 0.02, kind: "hold", to: [CX, G], mood: "happy" },
    { t0: pagesAt - 0.02, t1: warnAt - 0.02, kind: "hold", to: [CX, G], mood: "wide", emote: "exclaim", emoteDur: 0.35 },
    { t0: warnAt - 0.02, t1: buryAt, kind: "hold", pose: "heave", shoves: land.filter((x) => x >= warnAt), to: [CX, G], mood: "strain", emote: "sweat", flush: 0.25 },
    { t0: popAt, t1: popAt + 0.12, kind: "jump", from: [CX, POPY + 90], to: [CX, POPY], h: 50 },
    { t0: popAt + 0.12, t1: whichAt - 0.02, kind: "hold", to: [CX, POPY], mood: "wide" },
    { t0: whichAt - 0.02, t1: p.until ?? 99, kind: "hold", pose: "shrug", to: [CX, POPY], mood: "worried", emote: "none" },
  ];
  const tb = (q: P): [number, number] => [q[0], q[1]];
  const pl = placeClawd(track, t, tb);
  const hidden = t >= buryAt && t < popAt;
  const onPile = t >= popAt;
  if ((L.press && t >= runAt - 0.04 && t < runAt + 0.16) || (p.jumpPress && !L.press && t >= runAt - 0.08 && t < runAt + 0.08)) { pl.pose.armR = "fwd"; pl.pose.lx = 1; }
  if (t >= runAt + 0.42 && t < warnAt) pl.pose.lx = 1;
  if (onPile && t < whichAt - 0.02) { pl.pose.armR = "up"; }
  if (t >= rightAt - 0.03) pl.pose.lx = -1;
  if (t >= wrongAt - 0.03) pl.pose.lx = 1;
  const printOn = t >= scanAt && t < noiseAt + 0.4;
  // right claw (frame px) for the held sheet
  const ARMR: Record<string, [number, number]> = { up: [25.5, 7], shrug: [26.5, 10.5], side: [25.5, 14.5], fwd: [25.5, 12.5] };
  const [cgx, cgy] = ARMR[pl.pose.armR] ?? ARMR.side;
  const claw: [number, number] = [pl.x + (cgx - 15) * U, pl.y + (cgy - 22 + pl.pose.armRy + pl.pose.dy) * U];
  // the pile: settled sheets, flying sheets, the top sheets flung off when he bursts out, a wriggle before that
  const wig = (i: number) => (t >= ideaAt - 0.42 && t < popAt && PILE[i][1] < POPY - 10 ? Math.sin(t * 60 + i) * 4 : 0);
  const sheets: React.ReactNode[] = [];
  PILE.forEach(([x, y, r], i) => {
    const L = land[i]; if (t < L - FLY) return;
    const title = TITLES[i % TITLES.length];
    if (t < L) {   // flying out of the slot in an arc
      const u = (t - (L - FLY)) / FLY, e = easeOut(u);
      const sx0 = p.rain ? x + (hash(i * 3) - 0.5) * 240 : SLOT[0], sy0 = p.rain ? BOXY - 80 : SLOT[1];
      const fx = sx0 + (x - sx0) * e, fy = sy0 + (y - sy0) * (p.rain ? u * u : e) - (p.rain ? 0 : 150 * Math.sin(Math.PI * u));
      sheets.push(<Sheet key={i} x={fx} y={fy} rot={r - 160 * (1 - u)} s={(0.55 + 0.45 * u) * S} title={title} />);
      return;
    }
    if (y < POPY - 10 && t >= popAt) {   // flung off the top when he bursts out
      const c = (t - popAt) / 0.45; if (c >= 1) return;
      const dir = x < CX ? -1 : 1, fx = x + dir * (180 + hash(i) * 120) * c, fy = y - 260 * c + 300 * c * c;
      sheets.push(<Sheet key={i} x={fx} y={fy} rot={r + dir * 200 * c} op={1 - c} s={S} title={title} />);
      return;
    }
    const sq = clamp((t - L) / 0.08);
    sheets.push(<Sheet key={i} x={x + wig(i)} y={y - 6 * (1 - sq)} rot={r} s={S} title={title} />);
  });
  // the held sheet: out of the pile with him
  const held = onPile ? <Sheet x={claw[0] + (160 - 34) * S} y={claw[1] - 26 * S} rot={-6} title="Weak cipher" w={320} s={(clamp((t - popAt) / 0.08) * 0.1 + 0.9) * S} tag /> : null;
  const qE = popT(t, whichAt - 0.02, 320, 12), rE = popT(t, rightAt - 0.03, 320, 12), wE = popT(t, wrongAt - 0.03, 320, 12);
  const noiseE = t >= noiseAt && t < popAt + 0.1 ? popT(t, noiseAt, 360, 13) * (1 - clamp((t - popAt) / 0.1)) : 0;
  const sh = t >= noiseAt - 0.05 && t < noiseAt + 0.15 ? Math.sin((t - noiseAt) * 120) * 6 * (1 - clamp((t - noiseAt) / 0.15)) : 0;
  const Mark = ({ x, y, e, ok, word }: { x: number; y: number; e: number; ok: boolean; word: string }) => e <= 0.01 ? null : (
    <div style={{ position: "absolute", left: x - 60, top: y - 60, width: 120, transform: `scale(${e * S})`, transformOrigin: "60px 60px" }}>
      <svg width={120} height={120} viewBox="-60 -60 120 120">
        <circle r={54} fill={ok ? RUST : TEAL_D} stroke={INK} strokeWidth={7} />
        {ok ? <path d="M -26 0 L -8 20 L 28 -20" fill="none" stroke={INK} strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" />
          : <path d="M -22 -22 L 22 22 M 22 -22 L -22 22" fill="none" stroke={EMBER} strokeWidth={13} strokeLinecap="round" />}
      </svg>
      <div style={{ position: "absolute", left: 60, top: 136, transform: "translate(-50%, -50%)", ...HEAVY, fontSize: 42, color: INK, whiteSpace: "nowrap", textShadow: `0 4px 0 ${TEAL_D}` }}>{word}</div>
    </div>
  );
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${sh}px)` }}>
      <CardClip box={L.box}>
        <Backdrop g={G} box={L.box} />
        {PR.bottom < G && <div style={{ position: "absolute", left: PR.x + 30, top: PR.bottom - 4, width: PR.w * PR.u - 60, height: G - PR.bottom + 4,
          background: `repeating-linear-gradient(45deg, transparent 0 46px, #5A6A70 46px 58px), repeating-linear-gradient(-45deg, transparent 0 46px, #5A6A70 46px 58px)`,
          borderLeft: "14px solid #7C8A88", borderRight: "14px solid #7C8A88", boxSizing: "border-box" }} />}
        <Printer t={t} scanAt={scanAt} printOn={printOn} pressAt={runAt} PR={PR} />
      </CardClip>
      {pl.visible && !hidden && <>
        <Dust track={track} t={t} toBox={tb} u={U} />
        <ClawdSprite x={pl.x} y={pl.y} gy={pl.gy} air={pl.air} u={U} pose={pl.pose} shadow={!onPile} id="paper" />
      </>}
      <CardClip box={L.box}>
        {sheets}
        {noiseE > 0.01 && <WordPill text="NOISE" x={CX} y={L.noiseY} s={noiseE} size={78 * S} rot={-8} border={`6px solid ${INK}`} />}
      </CardClip>
      {held}
      {t >= scanAt && t < pagesAt + 0.25 && <WordPill text="SCAN" x={L.scan[0]} y={L.scan[1]} s={popT(t, scanAt, 340, 13) * (1 - clamp((t - pagesAt - 0.1) / 0.15))} size={80 * S} rot={-6} border={`6px solid ${INK}`} />}
      {qE > 0.01 && <div data-clawd="prop" style={{ position: "absolute", left: CX - 60, top: POPY - 15 * U - 100 * S, width: 120, textAlign: "center", ...HEAVY, fontSize: 74 * S, color: EMBER, letterSpacing: 2,
        WebkitTextStroke: `3px ${TEAL_D}`, transform: `scale(${qE}) translateY(${Math.sin(t * 9) * 4}px)`, transformOrigin: "60px 60px" }}>???</div>}
      <Mark x={L.marks[0]} y={L.marks[1]} e={rE} ok word="RIGHT?" />
      <Mark x={L.marks[2]} y={L.marks[3]} e={wE} ok={false} word="WRONG?" />
    </div>
  );
};
export default Paper;
