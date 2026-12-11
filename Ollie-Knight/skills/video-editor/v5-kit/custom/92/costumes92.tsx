// Reel 92 skill Clawd costumes (2026-12-11, clawd9294): the ONE shared drawing of the three skill Clawds, so every section matches.
// Usage (draw the plain sprite first, then the costume on top with the SAME x, y, u and pose):
//   import { Costume92, ClawdCostumed, COSTUME92 } from "./costumes92";
//   <ClawdSprite x={pl.x} y={pl.y} gy={pl.gy} air={pl.air} u={8} pose={pl.pose} id="red" />
//   <Costume92 kind="red" x={pl.x} y={pl.y} u={8} p={pl.pose} id="red" />
//   or both in one: <ClawdCostumed kind="raptor" placed={placeClawd(track, t, toBox)} u={8} id="raptor" />
// kind: "red" (Claude Red: red cap and red uniform with a chest badge), "detective" (fedora, khaki trench coat, torch in the
// right claw: forward when the arm is side/fwd/down, pointing up when the arm is up/high), "raptor" (green dino hood with
// spikes, eyes, teeth and a tail). "det" and "rap" are accepted aliases. Hats reach about 20 units above the feet (160 px at
// u 8). Everything is on Clawd's 30 x 26 unit grid with crispEdges and tagged data-clawd, so tools/clawd_bounds.py sees it.
// COSTUME92 holds the colours (use them for matching chips / labels: COSTUME92.red.main etc.).
import React from "react";
import { INK, TEAL_D } from "../../kit";
import { ClawdSprite, Placed, Pose } from "../_shared/clawd";

const RED = "#C8262C", RED_D = "#8E1A1E", KHAKI = "#B8925A", KHAKI_D = "#8F6D3F", HAT = "#4A3626", HAT_D = "#2A1E14",
  DINO = "#3E8E3E", DINO_D = "#2B6A2C", DINO_L = "#5FB05A";
export const COSTUME92 = { red: { main: RED, dark: RED_D, name: "Claude Red" }, detective: { main: KHAKI, dark: KHAKI_D, name: "Security Audit" },
  raptor: { main: DINO, dark: DINO_D, name: "Raptor" } };
export type Kind92 = "red" | "detective" | "raptor" | "det" | "rap";
const norm = (k: string) => (k === "det" ? "detective" : k === "rap" ? "raptor" : k);

// on the sprite's 30 x 26 unit grid (feet centre at 15, 22; body x 6..24, y 7..19)
export const Costume92: React.FC<{ kind: Kind92 | string; x: number; y: number; u: number; p: Pose; id?: string }> = ({ kind: k0, x, y, u, p, id }) => {
  const kind = norm(k0);
  const s = p.seat;
  const R = (k: string, a: number, b: number, w: number, h: number, f: string, o = 1) => <rect key={k} x={a} y={b + s} width={w} height={h} fill={f} opacity={o} />;
  const els: React.ReactNode[] = [];
  if (kind === "red") {
    els.push(R("v", 6, 14, 18, 5, RED), R("vb", 6, 18, 18, 1, RED_D), R("c1", 13, 14, 1, 1, INK), R("c2", 16, 14, 1, 1, INK), R("c3", 14, 15, 2, 1, INK),
      R("bd", 18, 15, 3, 3, INK), R("bd2", 19, 16, 1, 1, RED),
      R("cap", 7, 3, 16, 4, RED), R("cl", 8, 3, 5, 1, "#E0484D"), R("band", 7, 6, 16, 1, RED_D), R("brim", 17, 6, 10, 1, RED_D));
  } else if (kind === "detective") {
    els.push(R("coat", 6, 13, 18, 6, KHAKI), R("l1", 13, 13, 1, 2, KHAKI_D), R("l2", 16, 13, 1, 2, KHAKI_D), R("l3", 14, 15, 2, 1, KHAKI_D),
      R("belt", 6, 17, 18, 1, "#6E5230"), R("buck", 14, 17, 2, 1, "#E2C98F"), R("b1", 11, 15, 1, 1, "#6E5230"), R("b2", 18, 15, 1, 1, "#6E5230"),
      R("brim", 4, 6, 22, 1, HAT_D), R("crown", 8, 3, 14, 3, HAT), R("hb", 8, 5, 14, 1, HAT_D), R("dent", 13, 3, 4, 1, HAT_D));
    // torch in the right claw: forward while marching, straight up while cheering
    const up = p.armR === "high" || p.armR === "up";
    const ay = p.armRy + s;
    if (up) {
      els.push(<g key="torch"><polygon points={`23.5,${-1 + ay} 26.5,${-1 + ay} 28,${-6 + ay} 22,${-6 + ay}`} fill="#FFE9A8" opacity={0.55} />
        <rect x={23.5} y={-1 + ay} width={3} height={4} fill="#2C3338" /><rect x={23.5} y={-1 + ay} width={3} height={1} fill="#FFE9A8" /></g>);
    } else {
      const ty = (p.armR === "fwd" ? 11 : 13) + ay;
      els.push(<g key="torch"><polygon points={`30,${ty} 30,${ty + 2} 35,${ty + 4.5} 35,${ty - 2.5}`} fill="#FFE9A8" opacity={0.55} />
        <rect x={26} y={ty} width={4} height={2} fill="#2C3338" /><rect x={29} y={ty} width={1} height={2} fill="#FFE9A8" /></g>);
    }
  } else if (kind === "raptor") {
    els.push(R("top", 5, 4, 20, 4, DINO), R("hl", 6, 4, 8, 1, DINO_L), R("sl", 5, 8, 2, 6, DINO), R("sr", 23, 8, 2, 6, DINO),
      R("k1", 9, 2, 2, 2, DINO_D), R("k2", 14, 2, 2, 2, DINO_D), R("k3", 19, 2, 2, 2, DINO_D), R("k0", 10, 1, 1, 1, DINO_D), R("k4", 20, 1, 1, 1, DINO_D),
      R("e1", 8, 5, 2, 2, INK), R("e1p", 9, 5, 1, 1, TEAL_D), R("e2", 19, 5, 2, 2, INK), R("e2p", 20, 5, 1, 1, TEAL_D),
      ...[7, 9, 11, 13, 15, 17, 19, 21].map((tx) => R("t" + tx, tx, 8, 1, 1, INK)),
      R("tail", 24, 15, 3, 2, DINO), R("tail2", 26, 14, 2, 1, DINO_D));
  }
  return (
    <svg width={30 * u} height={26 * u} viewBox="0 0 30 26" shapeRendering="crispEdges"
      style={{ position: "absolute", left: x - 15 * u, top: y - 22 * u + p.dy * u, overflow: "visible",
        transform: `scale(${p.sx}, ${p.sy}) skewX(${p.lean}deg)` + (p.rot ? ` rotate(${p.rot}deg)` : ""), transformOrigin: `${15 * u}px ${22 * u}px` }}>
      <g data-clawd="body" data-clawd-id={id}>{els}</g>
    </svg>
  );
};

/** plain sprite plus costume in one call; pass a placeClawd result */
export const ClawdCostumed: React.FC<{ kind: Kind92 | string; placed: Placed; u: number; id?: string; shadow?: boolean; opacity?: number }> = ({ kind, placed: pl, u, id, shadow, opacity }) =>
  !pl.visible ? null : (
    <div style={{ position: "absolute", left: 0, top: 0, width: 0, height: 0, opacity }}>
      <ClawdSprite x={pl.x} y={pl.y} gy={pl.gy} air={pl.air} u={u} pose={pl.pose} id={id} shadow={shadow} />
      <Costume92 kind={kind} x={pl.x} y={pl.y} u={u} p={pl.pose} id={id} />
    </div>
  );
