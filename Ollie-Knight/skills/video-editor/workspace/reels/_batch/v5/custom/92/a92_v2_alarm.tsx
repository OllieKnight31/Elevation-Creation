// a92_v2_alarm (2026-12-11, clawd9294, reel 92 s4_scan v2): "Run a standard scan and you get pages of warning, and most of it's
// noise, and you have no idea which is right and wrong."  ALARM CHAOS (Scan option 2).
// Clawd slaps a big RUN button on "Run"; on "scan" a scan beam sweeps the wall of alarm bells; on "pages of warning" the bells
// switch on one after another, faster and faster, while an ALERTS counter climbs to 50; on "noise" every bell rings, sound
// rings pour out and he clamps his claws over his ears; on "idea" he spins looking from bell to bell; on "which" a "???" and a
// shrug; on "right" one bell gets a ticked RIGHT?, on "wrong" another a crossed WRONG?, his eyes following each.
// Lays out from panel.box (split card or the tall screen area).
// props: at, runAt, scanAt, pagesAt, warnAt, noiseAt, ideaAt, whichAt, rightAt, wrongAt
import React from "react";
import { CustomProps } from "../../src/Section";
import { HEAVY, INK, RUST, EMBER, TEAL_D, popT } from "../../kit";
import { ClawdSprite, Dust, placeClawd, P, Seg } from "../_shared/clawd";
import { Backdrop, CardClip, Mark, Qmarks, WordPill, clamp, hash, lay } from "./a92_kit";

const Bell: React.FC<{ x: number; y: number; a: number; on: number; ring: number; t: number; k: number }> = ({ x, y, a, on, ring, t, k }) => {
  // pixel alarm bell on a wall bracket: 12 x 12 units, (x, y) = centre of the dome
  const rot = ring > 0 ? Math.sin(t * 48 + k) * 14 * ring : 0;
  const flash = on > 0 && Math.sin(t * 22 + k * 1.7) > 0;
  const dome = on > 0 ? (flash ? "#E8452E" : "#B8281C") : "#6F4A44";
  const R = (rx: number, ry: number, w: number, h: number, f: string, key: string) => <rect key={key} x={rx} y={ry} width={w} height={h} fill={f} />;
  return (
    <svg width={12 * a} height={12 * a} viewBox="-6 -6 12 12" shapeRendering="crispEdges"
      style={{ position: "absolute", left: x - 6 * a, top: y - 6 * a, overflow: "visible", transform: `rotate(${rot}deg)`, transformOrigin: "50% 15%" }}>
      {R(-1, -6, 2, 2, "#3A4A50", "br")}
      {R(-4, -4, 8, 1, INK, "o1")}{R(-5, -3, 10, 6, INK, "o2")}{R(-6, 3, 12, 2, INK, "o3")}
      {R(-3, -3, 6, 1, dome, "d1")}{R(-4, -2, 8, 5, dome, "d2")}{R(-5, 3, 10, 1, "#D9A441", "rim")}
      {R(-3, -2, 1, 3, on > 0 ? "#FFB0A0" : "#8A6660", "hl")}
      {R(-1, 5, 2, 1, "#2B3A40", "cl")}
      {on > 0 && flash && <g opacity={0.9}>{R(-8, -1, 2, 1, "#FFE9A8", "r1")}{R(6, -1, 2, 1, "#FFE9A8", "r2")}{R(-7, -5, 1, 2, "#FFE9A8", "r3")}{R(6, -5, 1, 2, "#FFE9A8", "r4")}</g>}
    </svg>
  );
};

const Alarm: React.FC<CustomProps> = ({ t, props: p, panel }) => {
  const L = lay(panel), { G, u: U, S, box } = L;
  const runAt: number = p.runAt, scanAt: number = p.scanAt, pagesAt: number = p.pagesAt, warnAt: number = p.warnAt, noiseAt: number = p.noiseAt;
  const ideaAt: number = p.ideaAt, whichAt: number = p.whichAt, rightAt: number = p.rightAt, wrongAt: number = p.wrongAt;
  // the bell wall
  const cols = L.scr ? 6 : 8, rows = L.scr ? 6 : 3, a = L.scr ? 11 : 7.5;
  const x0 = box[0] + 90 * S, x1 = box[0] + box[2] - 90 * S, y0 = box[1] + (L.scr ? 150 : 70), y1 = L.scr ? 900 : 560;
  const bells: { x: number; y: number; on: number }[] = [];
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const k = r * cols + c, off = r % 2 ? 0.5 : 0;
    const x = x0 + (x1 - x0) * ((c + off * (c < cols - 1 ? 1 : 0)) / (cols - 1)), y = y0 + (rows > 1 ? (y1 - y0) * r / (rows - 1) : 0);
    bells.push({ x, y, on: 0 });
  }
  const n = bells.length;
  const order = bells.map((_, i) => i).sort((i, j) => hash(i * 7 + 3) - hash(j * 7 + 3));
  const onAt: number[] = new Array(n);
  order.forEach((i, j) => { onAt[i] = pagesAt + 0.04 + (noiseAt - 0.1 - pagesAt) * Math.pow(j / (n - 1), 0.75); });
  const CX = L.X(0.5) - (L.scr ? 40 : 0);
  // Clawd: RUN button on the left, then centre stage
  const BTN = [L.X(0.14), G];
  const track: Seg[] = [
    { t0: p.at, t1: runAt - 0.06, kind: "hold", to: [BTN[0] + 6 * U + 30, G], mood: "excited", dir: -1 },
    { t0: runAt - 0.06, t1: runAt + 0.16, kind: "hold", to: [BTN[0] + 6 * U + 24, G], mood: "excited", dir: -1 },
    { t0: runAt + 0.22, t1: runAt + 0.46, kind: "jump", from: [BTN[0] + 6 * U + 24, G], to: [CX, G], h: 60 * S },
    { t0: runAt + 0.46, t1: pagesAt - 0.02, kind: "hold", to: [CX, G], mood: "happy" },
    { t0: pagesAt - 0.02, t1: noiseAt - 0.04, kind: "hold", to: [CX, G], mood: "wide", emote: "exclaim", emoteDur: 0.35 },
    { t0: noiseAt - 0.04, t1: ideaAt - 0.05, kind: "hold", to: [CX, G], mood: "strain", emote: "anger", flush: 0.4 },
    { t0: ideaAt - 0.05, t1: whichAt - 0.02, kind: "hold", to: [CX, G], mood: "dizzy" },
    { t0: whichAt - 0.02, t1: p.until ?? 99, kind: "hold", pose: "shrug", to: [CX, G], mood: "worried", emote: "none" },
  ];
  const tb = (q: P): [number, number] => [q[0], q[1]];
  const pl = placeClawd(track, t, tb);
  if (t >= runAt - 0.06 && t < runAt + 0.16) { pl.pose.armL = "fwd"; pl.pose.lx = -1; }
  if (t >= pagesAt && t < noiseAt - 0.04) { pl.pose.lx = Math.sin(t * 9) > 0 ? 1 : -1; pl.pose.ly = -1; }
  if (t >= noiseAt - 0.04 && t < ideaAt - 0.05) { pl.pose.armL = "up"; pl.pose.armR = "up"; pl.pose.armLy = pl.pose.armRy = 2; pl.x += Math.sin(t * 70) * 3; }
  if (t >= ideaAt - 0.05 && t < whichAt - 0.02) { pl.pose.lx = Math.sin((t - ideaAt) * 14) > 0 ? 1 : -1; pl.pose.ly = -1; }
  if (t >= rightAt - 0.03) { pl.pose.lx = -1; pl.pose.ly = -1; }
  if (t >= wrongAt - 0.03) { pl.pose.lx = 1; pl.pose.ly = -1; }
  const ringAll = t >= noiseAt ? 1 : 0;
  const count = t < pagesAt ? 0 : Math.min(50, Math.round(50 * clamp((t - pagesAt) / (noiseAt - pagesAt)) ** 0.8));
  const pressed = t >= runAt && t < runAt + 0.12;
  // marks on two bells
  const bR = bells[L.scr ? 13 : 9], bW = bells[L.scr ? 16 : 13];
  const rE = popT(t, rightAt - 0.03, 320, 12), wE = popT(t, wrongAt - 0.03, 320, 12), qE = popT(t, whichAt - 0.02, 320, 12);
  const noiseE = t >= noiseAt ? popT(t, noiseAt, 360, 13) * (1 - clamp((t - ideaAt + 0.1) / 0.1)) : 0;
  const sh = t >= noiseAt && t < ideaAt ? Math.sin(t * 90) * 4 : 0;
  const waves = t >= noiseAt && t < whichAt ? bells.filter((_, i) => i % 3 === 0) : [];
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${sh}px)` }}>
      <CardClip box={box}>
        <Backdrop g={G} box={box} />
        {/* scan beam */}
        {t >= scanAt && t < scanAt + 0.6 && <div style={{ position: "absolute", left: x0 - 60 + (x1 - x0 + 120) * ((t - scanAt) / 0.6), top: y0 - 70, width: 16, height: y1 - y0 + 140,
          background: "#FFE9A8", opacity: 0.7, boxShadow: "0 0 30px 12px rgba(255,233,168,0.6)" }} />}
        {waves.map((b, i) => { const c = ((t - noiseAt) * 2.2 + i * 0.13) % 1; return <div key={"w" + i} style={{ position: "absolute", left: b.x - 40 * a * c, top: b.y - 40 * a * c * 0.8,
          width: 80 * a * c, height: 64 * a * c, borderRadius: "50%", border: `${Math.max(2, 6 * (1 - c))}px solid rgba(255,233,168,${0.7 * (1 - c)})` }} />; })}
        {bells.map((b, i) => <Bell key={i} x={b.x} y={b.y} a={a} k={i} t={t} on={t >= onAt[i] ? 1 : 0} ring={ringAll ? 1 : t >= onAt[i] && t < onAt[i] + 0.3 ? 1 - (t - onAt[i]) / 0.3 : 0} />)}
        {/* RUN button on a post */}
        <div data-clawd="prop" style={{ position: "absolute", left: BTN[0] - 4 * U, top: G - 9 * U, width: 8 * U, height: 9 * U, background: "#7C8A88", border: `${U * 0.6}px solid ${INK}`, boxSizing: "border-box" }} />
        <div data-clawd="prop" style={{ position: "absolute", left: BTN[0] - 3.5 * U, top: G - 9 * U - (pressed ? 1 : 2.5) * U, width: 7 * U, height: (pressed ? 1.5 : 3) * U, background: RUST, border: `${U * 0.5}px solid ${INK}`, boxSizing: "border-box" }} />
      </CardClip>
      {pl.visible && <>
        <Dust track={track} t={t} toBox={tb} u={U} />
        <ClawdSprite x={pl.x} y={pl.y} gy={pl.gy} air={pl.air} u={U} pose={pl.pose} id="alarm" />
      </>}
      {t >= runAt && t < scanAt + 0.7 && <WordPill text="RUN" x={BTN[0]} y={G - 15 * U} s={popT(t, runAt, 340, 13) * (1 - clamp((t - scanAt - 0.5) / 0.15))} size={52 * S} rot={-6} border={`5px solid ${INK}`} />}
      {t >= pagesAt && t < whichAt && <div data-clawd="prop" style={{ position: "absolute", left: L.X(0.5), top: L.scr ? box[1] + 40 : box[1] + 8, transform: `translateX(-50%) scale(${popT(t, pagesAt, 340, 13)})`, display: "flex", gap: 14, alignItems: "center",
        background: INK, borderRadius: 14, padding: "8px 18px", border: `5px solid ${TEAL_D}` }}>
        <div style={{ ...HEAVY, fontSize: 38 * S, color: TEAL_D }}>ALERTS</div>
        <div style={{ ...HEAVY, fontSize: 46 * S, color: "#C0281B", minWidth: 60 * S, textAlign: "right" }}>{count}</div>
      </div>}
      {noiseE > 0.01 && <WordPill text="NOISE" x={CX} y={G - 22 * U - 60 * S} s={noiseE} size={78 * S} rot={-8} border={`6px solid ${INK}`} />}
      <Qmarks x={CX} y={G - 16 * U - 100 * S} e={qE} t={t} s={S} />
      <Mark x={bR.x} y={bR.y} e={rE} ok word="RIGHT?" s={S} />
      <Mark x={bW.x} y={bW.y} e={wE} ok={false} word="WRONG?" s={S} />
    </div>
  );
};
export default Alarm;
