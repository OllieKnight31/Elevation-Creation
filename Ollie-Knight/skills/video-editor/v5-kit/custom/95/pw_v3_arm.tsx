// pw_v3_arm (2026-12-11, reel 95 s04 v3, VARIANTS_1211 Playwright option 3 "robot arm"): Clawd drives a big pixel arm from
// its cab; the arm's steel finger clicks and types, then the arm swings to the next site. Scenes (props.scene):
//   stage  13b split: the cab, a clean browser pops on "browser" as he jumps in; on "drive" he throws the lever and the
//          arm unfolds and types the supplier's address into the bar
//   site   14 to 15 split: supplier A's rebuilt site; the finger presses the big button, then taps each field as it types
//   swing  16 SCREEN: supplier A (top) scrolls under a finger swipe and sends; on "hops" supplier B (below) pops and the
//          arm swings down to it, types, sends
//   chore  17 SCREEN: the by-hand job: a conveyor of quote requests, a person's hand stamping them one at a time; Clawd waits
//          on the cab roof, the arm parked, and facepalms on "hand"
//   plate  18 split: the claw grabs the stack of chore notes off the plate on "take", drops it in the DONE bin on "off"
// Arm props: arm {S: [x, y], L1, L2, bend?, th?, tool, tip: [[t, x, y]], press?: [t], open?: [[t, v]]}, cab {x, y, s, lever?: [[t, v]]}
import React from "react";
import { CustomProps } from "../../src/Section";
import { BODY, HEAVY, INK, RUST, EMBER, TEAL, TEAL_D } from "../../kit";
import { Actors, Actor } from "../_shared/actors";
import { SiteScene, R } from "./pw_trip";
import { Card, Arm, CabBack, CabFront, MiniWin, Plate, Sticky, Sparkle, DoneBin, path, kv, pressed, clamp, ease, SKIN, SKIN_D } from "./pw_bits";

const SPLIT = [50, 240, 980, 590], SCREEN = [35, 220, 1010, 1250];

const Rig: React.FC<{ t: number; p: any; children?: React.ReactNode }> = ({ t, p, children }) => {
  const a = p.arm, c = p.cab, [tx, ty] = path(a.tip, t), pr = pressed(a.press, t, 0.09);
  return (
    <>
      <CabBack x={c.x} y={c.y} s={c.s} />
      <Actors actors={(p.actors ?? []).filter((q: any) => q.inCab) as Actor[]} t={t} />
      <CabFront x={c.x} y={c.y} s={c.s} lever={kv(c.lever, t, 0)} />
      {children}
      <Arm S={a.S} T={[tx + pr * 8, ty + pr * 8]} L1={a.L1} L2={a.L2} bend={a.bend ?? -1} th={a.th ?? 40} tool={a.tool ?? "finger"} open={kv(a.open, t, 1)} press={pr} />
      <Actors actors={(p.actors ?? []).filter((q: any) => !q.inCab) as Actor[]} t={t} />
    </>
  );
};

const Stage: React.FC<{ t: number; p: any }> = ({ t, p }) => {
  const pop = p.browserAt !== undefined && t >= p.browserAt ? clamp((t - p.browserAt) / 0.2) * 1.0 : 0;
  const urlN = t < p.typeAt ? 0 : Math.floor((t - p.typeAt) * p.rate);
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
      <Card box={SPLIT} floorY={p.floorY} dots />
      <MiniWin box={p.win} pop={ease(pop)} url={p.url} urlN={Math.min(urlN, p.url.length)} title={urlN >= p.url.length ? p.winTitle : undefined} />
      <Rig t={t} p={p} />
    </div>
  );
};

const Site: React.FC<{ t: number; p: any }> = ({ t, p }) => (
  <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
    <Card box={SPLIT} floorY={p.floorY} dots />
    <SiteScene t={t} p={p.site} />
    <Rig t={t} p={p} />
  </div>
);

const Swing: React.FC<{ t: number; p: any }> = ({ t, p }) => (
  <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
    <Card box={SCREEN} r={0} floorY={1340} dots />
    <div style={{ position: "absolute", left: 35, top: p.cab.y, width: 230, height: 22, background: "#8A5A34", borderBottom: "6px solid #5E3B20" }} />
    <SiteScene t={t} p={p.site1} />
    <SiteScene t={t} p={p.site2} />
    <Rig t={t} p={p} />
  </div>
);

/** a quote request sheet on the belt: centre x, bottom y; stamped shows SENT */
const Sheet: React.FC<{ x: number; y: number; stamped: number; n: number }> = ({ x, y, stamped, n }) => (
  <div style={{ position: "absolute", left: x - 115, top: y - 290, width: 230, height: 290, transform: "scale(1.45)", transformOrigin: "50% 100%", background: "#FBF8F2", borderRadius: 8, boxShadow: "0 6px 12px rgba(0,0,0,0.3)", padding: "18px 18px", boxSizing: "border-box" }}>
    <div style={{ ...HEAVY, fontSize: 36, color: TEAL_D, lineHeight: 1 }}>QUOTE</div>
    <div style={{ ...BODY, fontSize: 34, color: "#4A5A60" }}>No. {n}</div>
    {[0, 1, 2].map((k) => <div key={k} style={{ height: 8, borderRadius: 4, background: "#D8DEE0", marginTop: 18, width: `${90 - k * 15}%` }} />)}
    {stamped > 0 && <div style={{ position: "absolute", left: 30, top: 150, transform: `rotate(-12deg) scale(${1 + 0.4 * Math.max(0, 1 - stamped)})`, border: `6px solid ${RUST}`, borderRadius: 10, padding: "2px 14px", ...HEAVY, fontSize: 48, color: RUST }}>SENT</div>}
  </div>
);

const Chore: React.FC<{ t: number; p: any }> = ({ t, p }) => {
  const SX = 560, beltY = p.beltY, v = p.speed;
  const stamps: number[] = p.stamps;                  // stamp down times
  const last = stamps.filter((s) => t >= s).pop();
  const down = last !== undefined && t - last < 0.12 ? 1 - Math.abs((t - last) - 0.06) / 0.06 : 0;
  const handY = beltY - 420 - 40 + down * 40;
  const cramp = t >= p.handAt ? Math.sin((t - p.handAt) * 70) * 5 : 0;
  const sheets = [0, 1, 2, 3, 4, 5].map((i) => {
    const x = p.x0 + i * 420 - v * Math.max(0, t - p.at);
    const st = stamps.filter((s) => t >= s && Math.abs((p.x0 + i * 420 - v * Math.max(0, s - p.at)) - SX) < 150);
    return { x, i, stamped: st.length ? clamp((t - st[0]) / 0.1) + (t - st[0] > 0.1 ? 1 : 0) : 0 };
  });
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
      <Card box={SCREEN} r={0} floorY={1300} dots>
        {/* belt */}
        <div style={{ position: "absolute", left: 35, top: beltY, width: 1010, height: 50, background: "#2B3A40", borderTop: "6px solid #5A6A70" }} />
        {[...Array(12)].map((_, k) => <div key={k} style={{ position: "absolute", left: 35 + ((k * 90 - v * 0.5 * Math.max(0, t - p.at)) % 1080 + 1080) % 1080, top: beltY + 14, width: 30, height: 30, borderRadius: 15, background: "#5A6A70" }} />)}
        <div style={{ position: "absolute", left: 120, top: beltY + 50, width: 30, height: 1300 - beltY - 50, background: "#2B3A40" }} />
        <div style={{ position: "absolute", left: 930, top: beltY + 50, width: 30, height: 1300 - beltY - 50, background: "#2B3A40" }} />
        {sheets.map((s) => <Sheet key={s.i} x={s.x} y={beltY} stamped={s.stamped} n={s.i + 1} />)}
        {/* the hand with the rubber stamp, from the top */}
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }} shapeRendering="crispEdges">
          <g transform={`translate(${SX + cramp} ${handY}) scale(13)`}>
            {R(-5, -2, 10, 3, RUST)}{R(-4, -1, 8, 1, "#8E3514")}{R(-1, -7, 2, 5, "#8A5A34")}{R(-3, -11, 6, 4, "#8A5A34")}
            {R(-4, -16, 8, 6, SKIN)}{R(-4, -16, 8, 1, "#F0C8A8")}{R(-4, -11, 8, 1, SKIN_D)}{R(-3, -60, 6, 44, "#5A6A70")}{R(-3, -60, 1, 44, "#76878C")}
          </g>
        </svg>
      </Card>
      <Rig t={t} p={p} />
    </div>
  );
};

const PlateA: React.FC<{ t: number; p: any }> = ({ t, p }) => {
  const notes: string[] = p.notes, N = p.note;
  const [tx, ty] = path(p.arm.tip, t);
  const held = t >= p.takeAt && t < p.offAt, dropped = t >= p.offAt, fall = clamp((t - p.offAt) / 0.14), inBin = t >= p.offAt + 0.14;
  const bin = p.bin;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
      <Card box={SPLIT} floorY={800} dots />
      <DoneBin t={t} box={bin} f={p.binF} filled={inBin} popAt={inBin ? p.offAt + 0.14 : undefined} />
      <Plate x={p.plateX} y={p.plateY} w={p.plateW} />
      {!inBin && notes.map((n, k) => {
        const j = notes.length - 1 - k;                    // 0 = top note
        let x = p.plateX, y = p.plateY - N.h * 0.7 - k * (N.h * 0.9);
        if (held || dropped) { x = tx; y = ty + N.h * 0.55 + j * (N.h * 0.9); }
        let s = 1;
        if (dropped) { const bx = bin[0] + bin[2] / 2, by = bin[1] + bin[3] * 0.3; x += (bx - x) * ease(fall); y += (by - y) * ease(fall); s = 1 - 0.65 * ease(fall); }
        return <Sticky key={k} text={n} x={x} y={y} w={N.w} h={N.h} f={N.f} rot={[-3, 2, -2][k % 3]} s={s} />;
      })}
      <Rig t={t} p={p} />
      <Sparkle t={t} at={p.plateAt} x={p.plateX} y={p.plateY - 40} s={12} spread={140} />
    </div>
  );
};

const PwV3: React.FC<CustomProps> = ({ t, props }) => {
  const p = props ?? {};
  if (t < (p.at ?? 0) || (p.until !== undefined && t >= p.until)) return null;
  switch (p.scene) {
    case "stage": return <Stage t={t} p={p} />;
    case "site": return <Site t={t} p={p} />;
    case "swing": return <Swing t={t} p={p} />;
    case "chore": return <Chore t={t} p={p} />;
    case "plate": return <PlateA t={t} p={p} />;
  }
  return null;
};
export default PwV3;
