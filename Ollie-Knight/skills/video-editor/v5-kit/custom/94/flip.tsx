// Reel 94: one card with a real photo on each side that turns over (3D) on a spoken word. props: a, b {src, iw, ih, cx, cy, z},
// at, x, y, w, h, radius, push, back (time it turns back to a, optional)
import React from "react";
import { Img } from "remotion";
import { CustomProps } from "../../src/Section";
import { asset, popT } from "../../kit";

const Face: React.FC<{ s: any; w: number; h: number; z: number; radius: number; flip?: boolean }> = ({ s, w, h, z, radius, flip }) => {
  const zz = s.z * z;
  return (
    <div style={{ position: "absolute", inset: 0, borderRadius: radius, overflow: "hidden", background: "#000", backfaceVisibility: "hidden",
      transform: flip ? "rotateY(180deg)" : undefined, boxShadow: "0 28px 60px rgba(0,0,0,0.45)" }}>
      <Img src={asset(s.src)} style={{ position: "absolute", left: w / 2 - s.cx * zz, top: h / 2 - s.cy * zz, width: s.iw * zz, height: s.ih * zz }} />
    </div>
  );
};

export default (({ t, props }) => {
  const { a, b, at, back, x, y, w, h, radius = 22, push = 0.025, start = at - 1 } = props;
  let p = popT(t, at, 110, 14);
  if (back !== undefined) p -= popT(t, back, 110, 14);
  const ang = 180 * p;
  const dip = 1 - 0.1 * Math.sin(Math.min(1, Math.max(0, p)) * Math.PI);
  const z = 1 + push * Math.max(0, t - start);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, perspective: 1800 }}>
      <div style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d", transform: `rotateY(${ang}deg) scale(${dip})` }}>
        <Face s={a} w={w} h={h} z={z} radius={radius} />
        <Face s={b} w={w} h={h} z={z} radius={radius} flip />
      </div>
    </div>
  );
}) as React.FC<CustomProps>;
