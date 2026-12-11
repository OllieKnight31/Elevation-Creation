// Reel 94: plays a real recorded image sequence (the cleanyour.tv before/after slider dragged with a real mouse)
// between `at` and `end` (eased), inside a card with a slow push. props: dir, frames [file names], at, end, x, y, w, h,
// radius, push, reverse (play back to front), crop {left, top, width} of the frame image inside the card.
import React from "react";
import { Img } from "remotion";
import { CustomProps } from "../../src/Section";
import { Card, asset, lin } from "../../kit";

export default (({ t, props }) => {
  const { dir, frames, at, end, x, y, w, h, radius = 22, push = 0.02, reverse = false, crop = {}, showFrom } = props;
  const p0 = lin(t, at, end, 0, 1); const p = p0 < 0.5 ? 2 * p0 * p0 : 1 - Math.pow(-2 * p0 + 2, 2) / 2;
  let i = Math.round(p * (frames.length - 1)); if (reverse) i = frames.length - 1 - i;
  const z = 1 + push * Math.max(0, t - (showFrom ?? at));
  return (
    <Card x={x} y={y} w={w} h={h} radius={radius} bg="#000">
      <div style={{ position: "absolute", inset: 0, transform: `scale(${z})`, transformOrigin: "50% 50%" }}>
        {frames.map((f: string, k: number) => (
          <Img key={k} src={asset(`${dir}/${f}`)} style={{ position: "absolute", left: crop.left ?? 0, top: crop.top ?? 0, width: crop.width ?? w, opacity: k === i ? 1 : 0 }} />
        ))}
      </div>
    </Card>
  );
}) as React.FC<CustomProps>;
