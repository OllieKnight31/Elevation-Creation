// Reel 94: two real photos in one card, B wipes in over A from left to right on a spoken word, an ember bar rides the edge.
// props: a, b {src, iw, ih, cx, cy, z} (centre in image px + zoom), at, dur, x, y, w, h, radius, push
import React from "react";
import { Img } from "remotion";
import { CustomProps } from "../../src/Section";
import { Card, asset, lin, EMBER } from "../../kit";

const Shot: React.FC<{ s: any; w: number; h: number; z: number }> = ({ s, w, h, z }) => {
  const zz = s.z * z;
  return <Img src={asset(s.src)} style={{ position: "absolute", left: w / 2 - s.cx * zz, top: h / 2 - s.cy * zz, width: s.iw * zz, height: s.ih * zz }} />;
};

export default (({ t, props }) => {
  const { a, b, at, dur = 0.35, x, y, w, h, radius = 22, push = 0.025, start = at - 1 } = props;
  const p0 = lin(t, at, at + dur, 0, 1); const p = 1 - Math.pow(1 - p0, 3);
  const z = 1 + push * Math.max(0, t - start);
  return (
    <Card x={x} y={y} w={w} h={h} radius={radius} bg="#000">
      <Shot s={a} w={w} h={h} z={z} />
      <div style={{ position: "absolute", inset: 0, clipPath: `inset(0 ${(1 - p) * 100}% 0 0)` }}><Shot s={b} w={w} h={h} z={z} /></div>
      {p > 0 && p < 1 && <div style={{ position: "absolute", top: 0, bottom: 0, left: p * w - 7, width: 14, background: EMBER }} />}
    </Card>
  );
}) as React.FC<CustomProps>;
