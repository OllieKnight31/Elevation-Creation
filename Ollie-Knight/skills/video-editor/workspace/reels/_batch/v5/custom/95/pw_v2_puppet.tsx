// pw_v2_puppet (2026-12-11, reel 95 s04 v2, VARIANTS_1211 Playwright option 2 "puppet master"): Clawd works the browser
// with puppet strings. Scenes (props.scene):
//   stage   13b split: Clawd on a beam with the puppet cross; strings to a pixel mouse and keyboard; a clean browser pops on
//           "browser"; on "drive" he works the cross: the mouse slides, keys jiggle, the cursor in the browser moves
//   site    14 to 16 SCREEN: a big rebuilt supplier site under a beam; the strings work a giant cursor puppet that clicks,
//           types, drags the scroll bar, and on "hops" swings across to supplier 2 (the page slides) while Clawd hops along
//   clicker 17 split: a person's hand clicking a mouse over and over, a click counter racing up, the form crawling in
//   plate   18 split: the strings drop onto the chore notes on the plate, lift them off on "take", swing them into the
//           hanging DONE basket on "off"; the plate sparkles on "plate"
import React from "react";
import { CustomProps } from "../../src/Section";
import { BODY, HEAVY, INK, RUST, EMBER, TEAL, TEAL_D, popT } from "../../kit";
import { Actors, Actor } from "../_shared/actors";
import { SiteScene } from "./pw_trip";
import { Card, Beam, Crossbar, barEnds, Cursor, PixelMouse, PixelKeyboard, MiniWin, Plate, Sticky, Sparkle, DoneBin, FlatHand, path, kv, pressed, clamp, ease } from "./pw_bits";

const SPLIT = [50, 240, 980, 590];

/** the puppet cross + strings for a beam scene: bar {x: [[t, x]], y, L, tilt: [[t, deg]]}, targets [[x, y], [x, y]] */
const Puppet: React.FC<{ t: number; bar: any; targets: [number, number][] }> = ({ t, bar, targets }) => {
  const cx = kv(bar.x, t, 540), deg = kv(bar.tilt, t, 0) + Math.sin(t * 7) * 1.5;
  const [a, b] = barEnds(cx, bar.y, bar.L, deg);
  const strings: [number, number][][] = targets.length === 1 ? [[a, targets[0]], [b, targets[0]]] : [[a, targets[0]], [b, targets[1]]];
  return <Crossbar cx={cx} cy={bar.y} L={bar.L} deg={deg} strings={strings} />;
};

const Stage: React.FC<{ t: number; p: any }> = ({ t, p }) => {
  const [mx, my] = path(p.mouse, t), wp = p.browserAt !== undefined && t >= p.browserAt ? popT(t, p.browserAt, 300, 15) : 0;
  const down = (p.taps ?? []).map((a: number, k: number) => (t >= a && t < a + 0.08 ? (k * 7) % 27 : -1)).filter((k: number) => k >= 0);
  const [cx, cy] = path(p.winCursor, t);
  const kb = p.keyboard;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
      <Card box={SPLIT} floorY={p.floorY} />
      <Beam x0={60} x1={1020} y={p.beam.y} top={250} />
      <MiniWin box={p.win} pop={wp} url={p.url} title={p.winTitle}>
        {wp > 0.5 && <div style={{ position: "absolute", left: cx - p.win[0], top: cy - p.win[1] }}><Cursor x={0} y={0} u={4} press={pressed(p.clicks, t)} /></div>}
      </MiniWin>
      <PixelMouse x={mx} y={my} u={9} click={pressed(p.clicks, t)} />
      <PixelKeyboard x={kb.x} y={kb.y} w={kb.w} down={down} />
      <Actors actors={(p.actors ?? []) as Actor[]} t={t} />
      <Puppet t={t} bar={p.bar} targets={[[mx, my - 140], [kb.x, kb.y - kb.w / 3]]} />
    </div>
  );
};

const Site: React.FC<{ t: number; p: any }> = ({ t, p }) => {
  const [x, y] = path(p.cursor.path, t), U = p.cursor.u ?? 9;
  const pr = pressed(p.cursor.press, t, 0.1);
  const [bx, by, bw, bh] = p.box;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
      <Card box={[bx, by, bw, bh]} r={0} dots />
      <Beam x0={bx + 20} x1={bx + bw - 20} y={p.beam.y} top={by} th={26} />
      <SiteScene t={t} p={p.site} />
      <Actors actors={(p.actors ?? []) as Actor[]} t={t} />
      <Cursor x={x} y={y + pr * 10} u={U} press={pr} />
      <Puppet t={t} bar={p.bar} targets={[[x, y + pr * 10], [x + 7.5 * U, y + 13 * U + pr * 10]]} />
    </div>
  );
};

const Clicker: React.FC<{ t: number; p: any }> = ({ t, p }) => {
  const rate = p.rate ?? 9, n = t < p.clickAt ? 0 : Math.floor((t - p.clickAt) * rate) + 1;
  const click = t >= p.clickAt && ((t - p.clickAt) * rate) % 1 < 0.45 ? 1 : 0;
  const count = t < p.clickAt ? 0 : Math.round(p.max * clamp((t - p.clickAt) / (p.handAt - p.clickAt)) ** 1.4);
  const typed = (p.text as string).slice(0, Math.min(p.text.length, Math.floor(n / 3)));
  const cramp = t >= p.handAt ? Math.sin((t - p.handAt) * 70) * 4 : 0;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
      <Card box={SPLIT} floorY={770}>
        {/* monitor */}
        <div style={{ position: "absolute", left: 280, top: 270, width: 470, height: 400, borderRadius: 18, background: TEAL_D, padding: 18, boxSizing: "border-box" }}>
          <div style={{ width: "100%", height: "100%", background: "#F6F8F7", borderRadius: 8, padding: "24px 26px", boxSizing: "border-box" }}>
            <div style={{ ...HEAVY, fontSize: 40, color: "#24406B" }}>REQUEST A QUOTE</div>
            <div style={{ ...BODY, fontSize: 34, color: "#4A5A60", marginTop: 18 }}>Supplier</div>
            <div style={{ height: 78, borderRadius: 12, border: `3px solid ${EMBER}`, background: "#fff", display: "flex", alignItems: "center", padding: "0 18px", ...BODY, fontSize: 38, color: TEAL_D }}>
              {typed}<span style={{ display: "inline-block", width: 3, height: 40, marginLeft: 2, background: TEAL_D, opacity: Math.floor(t * 4) % 2 }} />
            </div>
          </div>
        </div>
        <div style={{ position: "absolute", left: 480, top: 670, width: 70, height: 100, background: "#2B3A40" }} />
        {/* click counter */}
        <div style={{ position: "absolute", left: 780, top: 270, width: 230, height: 150, borderRadius: 16, background: TEAL_D, border: `4px solid ${EMBER}`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
          <div style={{ ...HEAVY, fontSize: 34, color: EMBER }}>CLICKS</div>
          <div style={{ ...HEAVY, fontSize: 60, color: INK, lineHeight: 1 }}>{count.toLocaleString("en-GB")}</div>
        </div>
        <PixelMouse x={880 + cramp} y={770} u={10} click={click} tag={false} />
        <FlatHand x={830 + cramp} y={640 + click * 4} u={10} />
      </Card>
      <Actors actors={(p.actors ?? []) as Actor[]} t={t} />
    </div>
  );
};

const PPlate: React.FC<{ t: number; p: any }> = ({ t, p }) => {
  const notes: string[] = p.notes, N = p.note;
  const lift = ease(clamp((t - p.takeAt) / 0.12)), fly = ease(clamp((t - p.offAt) / 0.16)), inBin = t >= p.offAt + 0.16;
  const bin = p.bin;
  const pos = notes.map((_, k) => {
    const rest: [number, number] = [p.plateX, p.plateY - N.h * 0.7 - k * (N.h * 0.9)];
    let px = rest[0], py = rest[1] - 70 * lift;
    const tx = bin[0] + bin[2] / 2, ty = bin[1] + bin[3] * 0.3;
    px += (tx - px) * fly; py += (ty - py) * fly;
    return [px, py, 1 - 0.65 * fly] as [number, number, number];
  });
  const top = pos[notes.length - 1];
  const strDrop = clamp((t - (p.takeAt - 0.15)) / 0.12);
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
      <Card box={SPLIT} floorY={790} />
      <Beam x0={60} x1={1020} y={p.beam.y} top={250} />
      <DoneBin t={t} box={bin} f={p.binF} filled={inBin} popAt={inBin ? p.offAt + 0.16 : undefined} hang={p.beam.y + 22} />
      <Plate x={p.plateX} y={p.plateY} w={p.plateW} />
      <Actors actors={(p.actors ?? []) as Actor[]} t={t} />
      {!inBin && notes.map((n, k) => <Sticky key={k} text={n} x={pos[k][0]} y={pos[k][1]} w={N.w} h={N.h} f={N.f} rot={[-3, 2, -2][k % 3]} s={pos[k][2]} />)}
      {!inBin ? <Puppet t={t} bar={p.bar} targets={strDrop > 0 ? [[top[0] - N.w * 0.4 * top[2], top[1] - N.h / 2 - (1 - strDrop) * 120], [top[0] + N.w * 0.4 * top[2], top[1] - N.h / 2 - (1 - strDrop) * 120]] : [[p.bar.restL[0], p.bar.restL[1]], [p.bar.restR[0], p.bar.restR[1]]]} />
        : <Puppet t={t} bar={p.bar} targets={[[p.bar.restL[0], p.bar.restL[1]], [p.bar.restR[0], p.bar.restR[1]]]} />}
      <Sparkle t={t} at={p.plateAt} x={p.plateX} y={p.plateY - 40} s={12} spread={150} />
    </div>
  );
};

const PwV2: React.FC<CustomProps> = ({ t, props }) => {
  const p = props ?? {};
  if (t < (p.at ?? 0) || (p.until !== undefined && t >= p.until)) return null;
  switch (p.scene) {
    case "stage": return <Stage t={t} p={p} />;
    case "site": return <Site t={t} p={p} />;
    case "clicker": return <Clicker t={t} p={p} />;
    case "plate": return <PPlate t={t} p={p} />;
  }
  return null;
};
export default PwV2;
