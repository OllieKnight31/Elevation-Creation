// a92_v5_tape (2026-12-11, clawd9294, reel 92 s4_scan v5): "Run a standard scan and you get pages of warning, and most of it's
// noise, and you have no idea which is right and wrong."  WARNING TAPE (fresh word-play on "warning").
// Clawd slaps the scanner's RUN button on "Run"; on "scan" its light sweeps; on "pages of warning" yellow WARNING tape shoots
// out of it, strand after strand, and wraps round him; on "noise" he is a tangled cocoon with only his eyes showing and a
// NOISE stamp lands; on "idea" he spins and the tape flies off; on "which" a "???" and a shrug between two warning signs
// (short scanner titles); on "right" a ticked RIGHT? lands on one sign, on "wrong" a crossed WRONG? on the other.
// Lays out from panel.box (split card or the tall screen area).
// props: at, runAt, scanAt, pagesAt, warnAt, noiseAt, ideaAt, whichAt, rightAt, wrongAt
import React from "react";
import { CustomProps } from "../../src/Section";
import { HEAVY, INK, RUST, EMBER, popT } from "../../kit";
import { ClawdSprite, Dust, placeClawd, P, Seg } from "../_shared/clawd";
import { Backdrop, CardClip, Mark, Qmarks, Sheet, WordPill, clamp, easeOut, hash, lay } from "./a92_kit";

const Tape: React.FC<{ x: number; y: number; w: number; h: number; rot: number; op?: number; label?: boolean }> = ({ x, y, w, h, rot, op = 1, label = true }) => (
  <div data-clawd="prop" style={{ position: "absolute", left: x - w / 2, top: y - h / 2, width: w, height: h, transform: `rotate(${rot}deg)`, opacity: op, border: `4px solid ${INK}`, boxSizing: "border-box",
    background: "repeating-linear-gradient(45deg, #F2C230 0 22px, #1A1A1A 22px 44px)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 6px 12px rgba(0,0,0,0.3)" }}>
    {label && <div style={{ ...HEAVY, fontSize: Math.max(34, h * 0.62), lineHeight: 1, color: "#1A1A1A", background: "#F2C230", padding: "2px 12px" }}>WARNING</div>}
  </div>
);

const TapeBeat: React.FC<CustomProps> = ({ t, props: p, panel }) => {
  const L = lay(panel), { G, u: U, S, box } = L;
  const runAt: number = p.runAt, scanAt: number = p.scanAt, pagesAt: number = p.pagesAt, noiseAt: number = p.noiseAt;
  const ideaAt: number = p.ideaAt, whichAt: number = p.whichAt, rightAt: number = p.rightAt, wrongAt: number = p.wrongAt;
  const CX = L.X(0.4), SCX = L.X(0.8), SCW = 26 * U, SCH = 18 * U;
  const track: Seg[] = [
    { t0: p.at, t1: runAt - 0.06, kind: "hold", to: [SCX - SCW / 2 - 9 * U, G], mood: "excited", dir: 1 },
    { t0: runAt - 0.06, t1: runAt + 0.16, kind: "hold", to: [SCX - SCW / 2 - 8 * U, G], mood: "excited", dir: 1 },
    { t0: runAt + 0.22, t1: runAt + 0.46, kind: "jump", from: [SCX - SCW / 2 - 8 * U, G], to: [CX, G], h: 60 * S },
    { t0: runAt + 0.46, t1: pagesAt - 0.02, kind: "hold", to: [CX, G], mood: "happy", dir: 1 },
    { t0: pagesAt - 0.02, t1: noiseAt - 0.02, kind: "hold", to: [CX, G], mood: "wide", emote: "exclaim", emoteDur: 0.35, dir: 1 },
    { t0: noiseAt - 0.02, t1: ideaAt, kind: "hold", to: [CX, G], mood: "strain", emote: "sweat" },
    { t0: ideaAt, t1: whichAt - 0.02, kind: "hold", to: [CX, G], mood: "dizzy" },
    { t0: whichAt - 0.02, t1: 99, kind: "hold", pose: "shrug", to: [CX, G], mood: "worried", emote: "none" },
  ];
  const tb = (q: P): [number, number] => [q[0], q[1]];
  const pl = placeClawd(track, t, tb);
  if (t >= runAt - 0.06 && t < runAt + 0.16) { pl.pose.armR = "fwd"; pl.pose.lx = 1; }
  if (t >= pagesAt && t < ideaAt) { pl.pose.armL = pl.pose.armR = "down"; pl.pose.sx = 0.96; }
  // fixpass1211: he spins on the spot about his own vertical axis (one turn, so it reads as a spin at 30 fps). The old pose.rot turned him about his feet,
  // which swung his whole body through the floor and out of the panel.
  if (t >= ideaAt && t < whichAt - 0.02) { const c = Math.cos(((t - ideaAt) / (whichAt - 0.02 - ideaAt)) * Math.PI * 2); pl.pose.sx = (c < 0 ? -1 : 1) * Math.max(0.12, Math.abs(c)); }
  if (t >= rightAt - 0.03) pl.pose.lx = -1;
  if (t >= wrongAt - 0.03) pl.pose.lx = 1;
  // tape strands: shoot from the scanner mouth and wrap round his body
  const N = 9, mouth: [number, number] = [SCX - SCW / 2, G - SCH * 0.6];
  const bodyY = (k: number) => G - (3 + (k % 5) * 3) * U;
  const strands: React.ReactNode[] = [];
  for (let k = 0; k < N; k++) {
    const at = pagesAt + 0.02 + (noiseAt - pagesAt) * Math.pow(k / (N - 1), 0.8), d = t - at;
    if (d < 0) continue;
    const ty = bodyY(k) - 1.5 * U, rot = (hash(k * 5) - 0.5) * 50, w = (24 + hash(k) * 8) * U, h = 4.2 * U;
    if (t >= ideaAt) {   // spun off
      const f = t - ideaAt - k * 0.03; if (f > 0.5) continue;
      const dir = k % 2 ? 1 : -1, ff = Math.max(0, f);
      // fixpass1211: the strands fly up and off but stay inside the panel (they used to shoot 450 px sideways, out of the left edge)
      const sh = 1 - 0.9 * clamp(ff / 0.5), reach = Math.min(CX - box[0], box[0] + box[2] - CX) - w * 0.5 - 20;
      strands.push(<Tape key={k} x={CX + dir * reach * easeOut(ff / 0.5)} y={Math.min(ty, G - w * 0.5 * sh - 24) - 560 * ff + 900 * ff * ff} w={w * sh} h={h * (0.5 + 0.5 * sh)} rot={rot + dir * 400 * ff} op={1 - clamp((ff - 0.35) / 0.15)} label={k % 2 === 0 && ff < 0.12} />);
      continue;
    }
    const c = easeOut(clamp(d / 0.18));
    const x = mouth[0] + (CX - mouth[0]) * c, y = mouth[1] + (ty - mouth[1]) * c;
    strands.push(<Tape key={k} x={x} y={y} w={w * (0.4 + 0.6 * c)} h={h} rot={rot * c} label={k % 2 === 0} />);
  }
  const pressed = t >= runAt && t < runAt + 0.12;
  const scanning = t >= scanAt && t < scanAt + 0.6;
  const signs: [number, number, string][] = [[L.X(0.13), G - (L.scr ? 330 : 230), "Weak cipher"], [L.X(L.scr ? 0.78 : 0.8), G - (L.scr ? 520 : 330), "Unused import"]];
  const signE = clamp((t - whichAt + 0.1) / 0.15);
  const qE = popT(t, whichAt - 0.02, 320, 12), rE = popT(t, rightAt - 0.03, 320, 12), wE = popT(t, wrongAt - 0.03, 320, 12);
  const noiseE = t >= noiseAt ? popT(t, noiseAt, 360, 13) * (1 - clamp((t - ideaAt) / 0.1)) : 0;
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <CardClip box={box}>
        <Backdrop g={G} box={box} />
        {/* the scanner: a pixel box with a mouth on its left side and a RUN button */}
        <div data-clawd="prop" style={{ position: "absolute", left: SCX - SCW / 2, top: G - SCH, width: SCW, height: SCH, background: "#D9DEDD", border: `${U * 0.6}px solid ${INK}`, boxSizing: "border-box" }}>
          <div style={{ position: "absolute", left: U * 2, top: U * 2, width: SCW - U * 5.2, height: U * 5, background: "#2B3A40" }}>
            {scanning && <div style={{ position: "absolute", left: (SCW - U * 7) * ((t - scanAt) / 0.6), top: 0, width: U * 1.5, height: "100%", background: EMBER }} />}
          </div>
          <div style={{ position: "absolute", left: -U * 0.6, top: SCH * 0.4 - U, width: U * 2, height: U * 3.6, background: "#101A1E" }} />
          <div style={{ position: "absolute", right: U * 2, top: SCH - U * 6.5, width: U * 4, height: pressed ? U * 1.4 : U * 2.6, background: RUST, border: `${U * 0.4}px solid ${INK}` }} />
        </div>
        {t >= whichAt - 0.1 && signs.map(([x, y], i) => <div key={i} style={{ position: "absolute", left: x - U * 0.6, top: y, width: U * 1.2, height: G - y, background: "#7C8A88", transform: `scaleY(${signE})`, transformOrigin: "50% 100%" }} />)}
      </CardClip>
      {pl.visible && <><Dust track={track} t={t} toBox={tb} u={U} /><ClawdSprite x={pl.x} y={pl.y} gy={pl.gy} air={pl.air} u={U} pose={pl.pose} id="tape" /></>}
      <CardClip box={box}>{strands}</CardClip>
      {t >= whichAt - 0.1 && signs.map(([x, y, s], i) => <Sheet key={i} x={x} y={y} rot={i ? 4 : -4} title={s} w={300} s={signE * (L.scr ? 1.1 : 0.85)} tag />)}
      {t >= runAt && t < scanAt + 0.6 && <WordPill text="RUN" x={SCX + SCW / 2 - 4 * U} y={G - SCH - 8 * U} s={popT(t, runAt, 340, 13) * (1 - clamp((t - scanAt - 0.4) / 0.15))} size={52 * S} rot={6} border={`5px solid ${INK}`} />}
      {noiseE > 0.01 && <WordPill text="NOISE" x={CX} y={G - 26 * U} s={noiseE} size={78 * S} rot={-8} border={`6px solid ${INK}`} />}
      <Qmarks x={CX} y={G - 16 * U - 100 * S} e={qE} t={t} s={S} />
      <Mark x={signs[0][0]} y={signs[0][1] - 120 * S} e={rE} ok word="RIGHT?" s={S * 0.85} />
      <Mark x={signs[1][0]} y={signs[1][1] - 120 * S} e={wE} ok={false} word="WRONG?" s={S * 0.85} />
    </div>
  );
};
export default TapeBeat;
