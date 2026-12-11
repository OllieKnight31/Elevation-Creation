// pw_v5_rc (2026-12-11, reel 95 s04 v5, VARIANTS_1211 remix, a fresh word play): "its own browser to drive" taken
// literally with a remote controlled car whose body IS a clean browser window. Clawd drives it with an RC remote.
//   track  13b SCREEN: on "browser" the browser car pops onto an oval race track; on "drive" Clawd pushes the stick and it
//          laps the track
//   site   14 to 15 split: on supplier A's rebuilt site the car rams the big button ("clicks"), then drives along each field
//          and the text appears in its tyre tracks ("types into forms")
//   jump   16 SCREEN: it wall rides up the page edge as the page scrolls, taps send, and on "hops" launches across the gap
//          into supplier B's site below, drives its fields and sends
//   hand   17 split: the by-hand way: a person's hand pushing the car along the desk, remote ignored
//   plate  18 split: the chore notes slide off the plate onto the car on "take"; it drives off into the DONE garage on "off"
import React from "react";
import { CustomProps } from "../../src/Section";
import { BODY, HEAVY, INK, RUST, EMBER, TEAL, TEAL_D, popT } from "../../kit";
import { Actors, Actor } from "../_shared/actors";
import { SiteScene } from "./pw_trip";
import { Card, RCCar, Remote, Plate, Sticky, Sparkle, FlatHand, path, kv, clamp, ease } from "./pw_bits";

const SPLIT = [50, 240, 980, 590], SCREEN = [35, 220, 1010, 1250];

/** the car on a keyframed path [[t, x, y]] with tilt [[t, deg]] and facing dir [[t, +-1]] */
const Car: React.FC<{ t: number; c: any }> = ({ t, c }) => {
  const [x, y] = path(c.path, t), pop = c.popAt !== undefined ? (t < c.popAt ? 0 : popT(t, c.popAt, 300, 15)) : 1;
  const dir = (c.dir ?? []).reduce((d: number, q: number[]) => (t >= q[0] ? q[1] : d), 1);
  const hop = (c.hops ?? []).reduce((m: number, h: number[]) => (t >= h[0] && t < h[1] ? Math.sin(Math.PI * (t - h[0]) / (h[1] - h[0])) * (h[2] ?? 80) : m), 0);
  return <RCCar x={x} y={y - hop} w={c.w} t={t} spin={t * 8} pop={pop} dir={dir} tilt={kv(c.tilt, t, 0)} title={c.title} />;
};

const Track: React.FC<{ t: number; p: any }> = ({ t, p }) => {
  const [cx, cy, rx, ry] = p.oval, th = (p.lap ?? []).length ? kv(p.lap, t, 90) : 90;
  const a = th * Math.PI / 180, x = cx + rx * Math.cos(a), y = cy + ry * Math.sin(a);
  const moving = p.lap && t >= p.lap[0][0] + 0.02;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
      <Card box={SCREEN} r={0} floorY={1250} dots>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
          <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="none" stroke="#22323A" strokeWidth={110} />
          <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="none" stroke={INK} strokeWidth={5} strokeDasharray="26 22" opacity={0.75} />
          <ellipse cx={cx} cy={cy} rx={rx - 70} ry={ry - 70} fill="#2E6B4F" />
          <rect x={cx - 6} y={cy + ry - 55} width={12} height={110} fill={INK} />
        </svg>
      </Card>
      <RCCar x={x} y={y + 40} w={p.carW} t={t} spin={moving ? t * 10 : 0} pop={t < p.browserAt ? 0 : popT(t, p.browserAt, 300, 15)} dir={Math.sin(a) >= 0 ? -1 : 1} title={p.title} />
      <Actors actors={(p.actors ?? []) as Actor[]} t={t} />
      <Remote x={p.remote[0]} y={p.remote[1]} u={p.remote[2]} stick={moving ? Math.sin(t * 20) : 0} />
    </div>
  );
};

const Site: React.FC<{ t: number; p: any }> = ({ t, p }) => (
  <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
    {p.box && <Card box={p.box} r={p.box[2] > 1000 ? 0 : 22} dots />}
    {p.ledge && <div data-clawd="prop" style={{ position: "absolute", left: p.ledge[0], top: p.ledge[1], width: p.ledge[2], height: 18, background: "#8A5A34", borderBottom: "6px solid #5E3B20" }} />}
    {(p.sites ?? [p.site]).map((s: any, k: number) => <SiteScene key={k} t={t} p={s} />)}
    <Car t={t} c={p.car} />
    <Actors actors={(p.actors ?? []) as Actor[]} t={t} />
    {p.remote && <Remote x={p.remote[0]} y={p.remote[1]} u={p.remote[2]} stick={Math.sin(t * 18)} />}
  </div>
);

const Hand: React.FC<{ t: number; p: any }> = ({ t, p }) => {
  const [x, y] = path(p.car.path, t), cramp = t >= p.handAt ? Math.sin((t - p.handAt) * 70) * 4 : 0;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
      <Card box={SPLIT} floorY={770}>
        {[0, 1, 2].map((k) => <div key={k} style={{ position: "absolute", left: x + p.car.w / 2 + 30 + k * 14, top: y - 150 + k * 40, width: 60 - k * 12, height: 8, background: INK, opacity: 0.5 }} />)}
        <RCCar x={x} y={y} w={p.car.w} t={t} spin={t * 3} dir={-1} title={p.car.title} />
        <FlatHand x={x + p.car.w / 2 - 6 + cramp} y={y - 70} u={10} />
      </Card>
      <Remote x={p.remote[0]} y={p.remote[1]} u={p.remote[2]} />
      <Actors actors={(p.actors ?? []) as Actor[]} t={t} />
    </div>
  );
};

const PlateRC: React.FC<{ t: number; p: any }> = ({ t, p }) => {
  const notes: string[] = p.notes, N = p.note, G = p.garage;
  const [cx, cy] = path(p.car.path, t);
  const slide = ease(clamp((t - p.takeAt) / 0.14)), door = clamp((t - p.doorAt) / 0.12);
  const carH = p.car.w * 0.62;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
      <Card box={SPLIT} floorY={790} dots />
      <div style={{ position: "absolute", left: G[0], top: G[1], width: G[2], height: G[3], background: "#1A262B" }} />
      <Plate x={p.plateX} y={p.plateY} w={p.plateW} />
      <RCCar x={cx} y={cy} w={p.car.w} t={t} spin={t >= p.offAt ? t * 12 : 0} dir={1} title={p.car.title} />
      {t < p.doorAt && notes.map((n, k) => {
        const sc = 1 - 0.42 * slide, rx = p.plateX, ry = p.plateY - N.h * 0.7 - k * (N.h * 0.9);
        const tx = cx, ty = cy - carH - 10 - N.h * sc * 0.5 - k * (N.h * sc * 0.9);
        return <Sticky key={k} text={n} x={rx + (tx - rx) * slide} y={ry + (ty - ry) * slide} w={N.w} h={N.h} f={N.f} rot={[-3, 2, -2][k % 3]} s={sc} />;
      })}
      {/* garage frame + rolling door (covers the car once inside) */}
      <div data-clawd="prop" style={{ position: "absolute", left: G[0] - 12, top: G[1] - 70, width: G[2] + 24, height: 70, background: RUST, borderBottom: `6px solid ${EMBER}`, display: "flex", alignItems: "center", justifyContent: "center", ...HEAVY, fontSize: 52, color: INK }}>DONE</div>
      <div style={{ position: "absolute", left: G[0] - 12, top: G[1], width: 12, height: G[3], background: "#5A6A70" }} />
      <div style={{ position: "absolute", left: G[0] + G[2], top: G[1], width: 12, height: G[3], background: "#5A6A70" }} />
      <div style={{ position: "absolute", left: G[0], top: G[1], width: G[2], height: G[3] * door, background: "repeating-linear-gradient(#9AA3A6 0 22px, #7D878A 22px 28px)" }} />
      <Actors actors={(p.actors ?? []) as Actor[]} t={t} />
      <Remote x={p.remote[0]} y={p.remote[1]} u={p.remote[2]} stick={t >= p.offAt && t < p.doorAt ? 1 : 0} />
      <Sparkle t={t} at={p.plateAt} x={p.plateX} y={p.plateY - 40} s={12} spread={140} />
    </div>
  );
};

const PwV5: React.FC<CustomProps> = ({ t, props }) => {
  const p = props ?? {};
  if (t < (p.at ?? 0) || (p.until !== undefined && t >= p.until)) return null;
  switch (p.scene) {
    case "track": return <Track t={t} p={p} />;
    case "site": case "jump": return <Site t={t} p={p} />;
    case "hand": return <Hand t={t} p={p} />;
    case "plate": return <PlateRC t={t} p={p} />;
  }
  return null;
};
export default PwV5;
