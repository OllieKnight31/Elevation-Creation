// Roll-call (2026-12-11, clawdled1211; GRAMMAR rule 20): the 5-Clawd lineup on the Workshop shelf returns at each
// "First / Second / Third...". The called Clawd hops forward and DOWN to the floor (a 60 px arc, 8 f), the others dim to 25%,
// finished ones carry a tick badge. Optional name card: on name.at he grows to u 7 on the floor, his badge punches
// 100 -> 115 -> 100 and the tool name lands above him (<= 1.5 s, the spoken name only).
// props: at, until?, members: string[] (uniform keys, in slot order), active (1-based), done?: number[] (1-based),
//   hopAt, name?: {text, at}, act?: Seg[] (extra segments for the called Clawd after he lands), activeExtra?: Partial<Actor>,
//   plugged? (default true: sockets filled with the real logos, cables to each Clawd), box?
import React from "react";
import { CustomProps } from "../../src/Section";
import { WorkshopView, wsGeom, WS } from "./workshop";
import { UNIFORMS, Seg } from "./clawd";
import { Actor } from "./actors";

export const rollcallProps = (p: any) => {
  const g = wsGeom(p.box ?? WS.split);
  const members: string[] = p.members ?? [];
  const act = (p.active ?? 1) - 1, done: number[] = (p.done ?? []).map((d: number) => d - 1);
  const at = p.at ?? 0, hop = p.hopAt ?? at + 0.15, hopEnd = hop + 8 / 30;
  const fx = p.floorX ?? 540;
  const actors: Actor[] = members.map((m, i) => {
    const x = WS.slots[i];
    if (i !== act) return {
      id: `lineup${i + 1}`, u: p.u ?? 6, uniform: m, shadow: true, tick: done.includes(i) ? at : undefined,
      op: [[hop, 1], [hop + 0.1, 0.25]],
      track: [{ t0: at, t1: (p.until ?? at + 3), kind: "hold", to: [x, g.shelfY, "card"] }] as Seg[],
    };
    const tr: Seg[] = [
      { t0: at, t1: hop, kind: "hold", to: [x, g.shelfY, "card"], mood: "excited" },
      { t0: hop, t1: hopEnd, kind: "jump", from: [x, g.shelfY, "card"], to: [fx, g.ground, "card"], h: 60 },
      ...((p.act as Seg[]) ?? [{ t0: hopEnd, t1: p.until ?? hopEnd + 2, kind: "hold", to: [fx, g.ground, "card"], mood: "excited" }]),
    ];
    const a: Actor = { id: `called${i + 1}`, u: p.u ?? 6, uniform: m, track: tr, tick: done.includes(i) ? at : undefined };
    if (p.name) { a.sc = [[p.name.at, 1], [p.name.at + 4 / 30, 1.6]]; a.badge = [p.name.at + 4 / 30]; }
    return { ...a, ...(p.activeExtra ?? {}) };
  });
  const props: any[] = [];
  if (p.name) props.push({ kind: "label", text: p.name.text, x: 540, y: g.y0 + 318, size: p.name.size ?? 76, at: p.name.at, until: p.until });
  return {
    ...p, actors: [...actors.filter((_, i) => i !== act), ...actors.filter((_, i) => i === act)],
    sockets: p.plugged === false ? [] : members.map((m, i) => ({ logo: UNIFORMS[m]?.logo, fill: [[0, 1]], plug: { at: -1, y: g.shelfY - 6 * (p.u ?? 6) - 76 }, dim: i === act ? [] : [[hop, 0], [hop + 0.1, 0.5]] })),
    props: [...props, ...(p.props ?? [])],
  };
};

const RollCall: React.FC<CustomProps> = ({ t, props }) => <WorkshopView t={t} p={rollcallProps(props)} />;
export default RollCall;
