// gd_stage (2026-12-11, gd_ variants): draws shared beats on a VIRTUAL stage and scales it up, so a scene built at split
// size (Workshop, Actors, the gd_ beats) fills the face-dropped "screen" box with Clawd at u 9 to 13 and nothing cropped.
// props: at, until?, k (scale), x, y (frame px of the virtual origin 0,0), layers: [{name: "workshop" | "actors" | "dm" |
//   "bus" | "show" | "sky", props}]. Every layer works in virtual px; tools/clawd_bounds.py measures the scaled result.
import React from "react";
import { CustomProps } from "../../src/Section";
import Workshop from "../_shared/workshop";
import ActorsBeat from "../_shared/actors";
import GdDm from "./gd_dm";
import GdBus from "./gd_bus";
import GdShow from "./gd_show";
import GdSky from "./gd_sky";
import GdGuide from "./gd_guide";

const MAP: Record<string, React.FC<CustomProps>> = { workshop: Workshop, actors: ActorsBeat, dm: GdDm, bus: GdBus, show: GdShow, sky: GdSky, guide: GdGuide };

const GdStage: React.FC<CustomProps> = (cp) => {
  const p = cp.props;
  const k = p.k ?? 1, x = p.x ?? 0, y = p.y ?? 0;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: `translate(${x}px, ${y}px) scale(${k})`, transformOrigin: "0 0" }}>
      {(p.layers ?? []).map((L: any, i: number) => {
        const C = MAP[L.name];
        return C ? <C key={i} {...cp} props={L.props} /> : null;
      })}
    </div>
  );
};
export default GdStage;
