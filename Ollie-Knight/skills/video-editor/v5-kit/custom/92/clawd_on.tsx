// Reel 92 final1210: Clawd acting on a flat explainer. The explainer beats (custom/92/x_*.tsx) draw in frame px, so his
// track here is in frame px too ("card" and "page" are the same space). He is clipped to the top panel (default 222 to 830)
// and hidden after `until`. Optional rope: {t0, t1, hook [x, y]} from his hands to a point (frame px).
// props: track, u (default 6), until, clip [top, bottom]
import React from "react";
import { CustomProps } from "../../src/Section";
import { ClawdSprite, Dust, placeClawd, P } from "../_shared/clawd";

const ClawdOn: React.FC<CustomProps> = ({ t, props: p }) => {
  if (p.until !== undefined && t >= p.until) return null;
  const toBox = (q: P): [number, number] => [q[0], q[1]];
  const U = p.u ?? 6;
  const cl = placeClawd(p.track ?? [], t, toBox);
  if (!cl.visible) return null;
  const [c0, c1] = p.clip ?? [222, 830];
  return (
    <div style={{ position: "absolute", left: 0, top: c0, width: 1080, height: c1 - c0, overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 0, top: -c0, width: 1080, height: 1920 }}>
        <Dust track={p.track} t={t} toBox={toBox} u={U} />
        <ClawdSprite x={cl.x} y={cl.y} gy={cl.gy} air={cl.air} u={U} pose={cl.pose} />
      </div>
    </div>
  );
};
export default ClawdOn;
