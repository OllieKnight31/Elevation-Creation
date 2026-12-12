// a92_v3_hay (2026-12-11, clawd9294, reel 92 s4_scan v3): "Run a standard scan and you get pages of warning, and most of it's
// noise, and you have no idea which is right and wrong."  HAYSTACK (Scan option 3).
// Clawd slaps the RUN button on "Run"; on "scan" a scan beam sweeps down the chute; on "pages of warning" straw pours out of
// the chute and a haystack grows, warning tags (short scanner titles) sticking out of it; on "noise" it is a mountain and a
// NOISE stamp lands on it; on "idea" he dives in and digs, straw flying out behind him; on "which" he pops out of the top
// with a "???" and a shrug, no needle; on "right" a ticked RIGHT? lands on one tag, on "wrong" a crossed WRONG? on another.
// Lays out from panel.box (split card or the tall screen area).
// props: at, runAt, scanAt, pagesAt, warnAt, noiseAt, ideaAt, whichAt, rightAt, wrongAt
import React from "react";
import { CustomProps } from "../../src/Section";
import { INK, RUST, popT } from "../../kit";
import { ClawdSprite, Dust, placeClawd, P, Seg } from "../_shared/clawd";
import { Backdrop, CardClip, Mark, Qmarks, Sheet, WordPill, clamp, easeOut, hash, lay } from "./a92_kit";

const HAY = "#D9B44A", HAY_D = "#A9852C", HAY_L = "#F0D27A";
const TAGS = ["Outdated package", "Missing header", "Weak cipher", "Unused import", "No rate limit", "Magic number"];

const Hay: React.FC<CustomProps> = ({ t, props: p, panel }) => {
  const L = lay(panel), { G, u: U, S, box } = L;
  const runAt: number = p.runAt, scanAt: number = p.scanAt, pagesAt: number = p.pagesAt, noiseAt: number = p.noiseAt;
  const ideaAt: number = p.ideaAt, whichAt: number = p.whichAt, rightAt: number = p.rightAt, wrongAt: number = p.wrongAt;
  const HX = L.X(0.58), HW = box[2] * (L.scr ? 0.4 : 0.36), HMAX = L.scr ? 600 : 300;
  const grow = clamp((t - pagesAt) / (noiseAt - pagesAt));
  const hh = HMAX * Math.pow(grow, 0.7) * (t >= noiseAt ? 1 : 1);
  const hw = HW * (0.45 + 0.55 * Math.pow(grow, 0.5));
  const chuteX = HX, chuteY = box[1] + (L.scr ? 30 : 10), chuteB = chuteY + (L.scr ? 120 : 80);
  const BTN = L.X(0.1);
  const topY = G - hh;
  const digX = HX - hw * 0.25;
  const track: Seg[] = [
    { t0: p.at, t1: runAt - 0.06, kind: "hold", to: [BTN + 6 * U + 30, G], mood: "excited", dir: -1 },
    { t0: runAt - 0.06, t1: runAt + 0.16, kind: "hold", to: [BTN + 6 * U + 24, G], mood: "excited", dir: -1 },
    { t0: runAt + 0.2, t1: runAt + 0.4, kind: "run", from: [BTN + 6 * U + 24, G], to: [L.X(0.27), G], dir: 1 },
    { t0: runAt + 0.4, t1: pagesAt - 0.02, kind: "hold", to: [L.X(0.27), G], mood: "happy", dir: 1 },
    { t0: pagesAt - 0.02, t1: noiseAt - 0.02, kind: "hold", to: [L.X(0.27), G], mood: "wide", emote: "exclaim", emoteDur: 0.35, dir: 1 },
    { t0: noiseAt - 0.02, t1: ideaAt - 0.2, kind: "hold", pose: "facepalm", to: [L.X(0.27), G], dir: 1 },
    { t0: ideaAt - 0.2, t1: ideaAt + 0.04, kind: "jump", from: [L.X(0.27), G], to: [digX, G - HMAX * 0.35], h: 90 * S, mood: "angry" },
  ];
  const popAt = whichAt - 0.16, POPY = G - HMAX + 30;
  track.push({ t0: popAt, t1: popAt + 0.14, kind: "jump", from: [HX, POPY + 120], to: [HX, POPY], h: 60 * S, mood: "wide" });
  track.push({ t0: popAt + 0.14, t1: 99, kind: "hold", pose: "shrug", to: [HX, POPY], mood: "worried", emote: "none" });
  const tb = (q: P): [number, number] => [q[0], q[1]];
  const pl = placeClawd(track, t, tb);
  const hidden = t >= ideaAt + 0.04 && t < popAt;
  if (t >= runAt - 0.06 && t < runAt + 0.16) { pl.pose.armL = "fwd"; pl.pose.lx = -1; }
  if (t >= pagesAt - 0.02 && t < noiseAt) { pl.pose.ly = -1; pl.pose.lx = 1; }
  if (t >= rightAt - 0.03) { pl.pose.lx = -1; }
  if (t >= wrongAt - 0.03) { pl.pose.lx = 1; }
  // falling straw from the chute
  const straws: React.ReactNode[] = [];
  if (t >= pagesAt && t < noiseAt + 0.2) for (let k = 0; k < 26; k++) {
    const ph = ((t - pagesAt) * 2.4 + hash(k)) % 1, x = chuteX + (hash(k * 3) - 0.5) * 70 * S, y = chuteB + (topY - chuteB) * ph;
    straws.push(<div key={"s" + k} style={{ position: "absolute", left: x, top: y, width: 6 * S, height: 34 * S, background: k % 3 ? HAY : HAY_L, transform: `rotate(${(hash(k * 5) - 0.5) * 120}deg)`, border: `2px solid ${HAY_D}` }} />);
  }
  // digging: straw thrown out
  if (t >= ideaAt && t < popAt + 0.1) for (let k = 0; k < 18; k++) {
    const st = ideaAt + k * 0.05, d = t - st; if (d < 0 || d > 0.45) continue;
    const dir = k % 2 ? 1 : -1, x = digX + dir * (260 * d) * S, y = G - HMAX * 0.5 - 500 * d + 1400 * d * d;
    straws.push(<div key={"d" + k} style={{ position: "absolute", left: x, top: y, width: 6 * S, height: 34 * S, background: HAY_L, transform: `rotate(${d * 900 * dir}deg)`, border: `2px solid ${HAY_D}` }} />);
  }
  // the haystack mound with straw texture, warning tags sticking out
  const mound = hh > 2 ? (
    <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      {/* fixpass1211: the bounds tag sits on the mound itself (it was on this full-frame svg wrapper) */}
      <path data-clawd="prop" d={`M ${HX - hw} ${G} Q ${HX - hw * 0.8} ${G - hh * 0.9} ${HX} ${G - hh} Q ${HX + hw * 0.8} ${G - hh * 0.9} ${HX + hw} ${G} Z`} fill={HAY} stroke={INK} strokeWidth={6} />
      {Array.from({ length: 40 }, (_, k) => {
        const fx = (hash(k * 11) - 0.5) * 1.6, fy = hash(k * 13) * 0.85, x = HX + fx * hw * (1 - fy) , y = G - fy * hh - 6;
        return <line key={k} x1={x} y1={y} x2={x + (hash(k) - 0.5) * 40} y2={y - 26} stroke={k % 2 ? HAY_D : HAY_L} strokeWidth={4} />;
      })}
    </svg>
  ) : null;
  const tagPos: [number, number, number][] = [[-0.55, 0.2, -12], [0.5, 0.25, 10], [-0.2, 0.55, 6], [0.3, 0.6, -8], [-0.45, 0.08, 4], [0.15, 0.82, -5]];
  const tags = tagPos.map(([fx, fy, r], i) => {
    const showAt = pagesAt + (noiseAt - pagesAt) * (0.2 + 0.13 * i); if (t < showAt || hh < 40) return null;
    const x = HX + fx * hw * (1 - fy * 0.6), y = G - fy * hh - 20;
    const pop = clamp((t - showAt) / 0.1);
    const jig = t >= ideaAt && t < popAt ? Math.sin(t * 50 + i) * 4 : 0;
    return <Sheet key={i} x={x + jig} y={y} rot={r} title={TAGS[i]} w={300} s={(0.6 + 0.4 * pop) * (L.scr ? 1.15 : 0.9)} />;
  });
  const tp = (i: number): [number, number] => { const [fx, fy] = tagPos[i]; return [HX + fx * HMAX * 0 + fx * HW * (1 - fy * 0.6), G - fy * HMAX - 20]; };
  const pressed = t >= runAt && t < runAt + 0.12;
  const noiseE = t >= noiseAt ? popT(t, noiseAt, 360, 13) * (1 - clamp((t - ideaAt) / 0.1)) : 0;
  const qE = popT(t, whichAt - 0.02, 320, 12), rE = popT(t, rightAt - 0.03, 320, 12), wE = popT(t, wrongAt - 0.03, 320, 12);
  const [rx, ry] = tp(0), [wx, wy] = tp(1);
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <CardClip box={box}>
        <Backdrop g={G} box={box} />
        {/* the chute */}
        <div style={{ position: "absolute", opacity: 1 - clamp((t - ideaAt + 0.2) / 0.2), left: chuteX - 60 * S, top: box[1] - 10, width: 120 * S, height: chuteB - box[1] + 10, background: "#7C8A88", border: `6px solid ${INK}`, borderTop: "none", boxSizing: "border-box",
          clipPath: "polygon(0 0, 100% 0, 80% 100%, 20% 100%)" }} />
        {t >= scanAt && t < scanAt + 0.5 && <div style={{ position: "absolute", left: chuteX - 70 * S, top: box[1] + (chuteB - box[1]) * ((t - scanAt) / 0.5), width: 140 * S, height: 10, background: "#FFE9A8", boxShadow: "0 0 24px 10px rgba(255,233,168,0.6)" }} />}
        {straws}
        {/* RUN button */}
        <div data-clawd="prop" style={{ position: "absolute", left: BTN - 4 * U, top: G - 9 * U, width: 8 * U, height: 9 * U, background: "#7C8A88", border: `${U * 0.6}px solid ${INK}`, boxSizing: "border-box" }} />
        <div data-clawd="prop" style={{ position: "absolute", left: BTN - 3.5 * U, top: G - 9 * U - (pressed ? 1 : 2.5) * U, width: 7 * U, height: (pressed ? 1.5 : 3) * U, background: RUST, border: `${U * 0.5}px solid ${INK}`, boxSizing: "border-box" }} />
      </CardClip>
      {pl.visible && !hidden && t < popAt && <><Dust track={track} t={t} toBox={tb} u={U} /><ClawdSprite x={pl.x} y={pl.y} gy={pl.gy} air={pl.air} u={U} pose={pl.pose} id="hay" /></>}
      <CardClip box={box}>{mound}{tags}</CardClip>
      {pl.visible && t >= popAt && <ClawdSprite x={pl.x} y={pl.y} gy={pl.gy} air={pl.air} u={U} pose={pl.pose} shadow={false} id="hay" />}
      {t >= runAt && t < scanAt + 0.6 && <WordPill text="RUN" x={BTN} y={G - 15 * U} s={popT(t, runAt, 340, 13) * (1 - clamp((t - scanAt - 0.4) / 0.15))} size={52 * S} rot={-6} border={`5px solid ${INK}`} />}
      {noiseE > 0.01 && <WordPill text="NOISE" x={HX} y={G - HMAX * 0.55} s={noiseE} size={78 * S} rot={-8} border={`6px solid ${INK}`} />}
      <Qmarks x={HX} y={POPY - 16 * U - 100 * S} e={qE} t={t} s={S} />
      <Mark x={L.X(0.12)} y={G - 300 * S} e={rE} ok word="RIGHT?" s={S * 0.9} />
      <Mark x={L.X(0.9)} y={G - 360 * S} e={wE} ok={false} word="WRONG?" s={S * 0.9} />
    </div>
  );
};
export default Hay;
