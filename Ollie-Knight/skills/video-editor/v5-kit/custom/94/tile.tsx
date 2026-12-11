// Reel 94: a real logo on a white rounded tile that springs in on the word, wobbles gently, optional punch.
// props: src, x, y (centre), d (tile size), at, punchAt, color (svg tint via CSS filter not used: logos keep their colours), rot
import React from "react";
import { Img } from "remotion";
import { CustomProps } from "../../src/Section";
import { asset, popT, punch } from "../../kit";

export default (({ t, props }) => {
  const { src, x, y, d = 170, at, punchAt, rot = -4, pad = 0.18, bg = "#fff", outAt } = props;
  const s = popT(t, at, 300, 13) * punch(t, punchAt, 1.15) * (outAt !== undefined ? Math.max(0, 1 - popT(t, outAt, 400, 20)) : 1);
  const r = rot + 3 * Math.sin(t * 2.2);
  return (
    <div style={{ position: "absolute", left: x - d / 2, top: y - d / 2, width: d, height: d, borderRadius: d * 0.24, background: bg, transform: `rotate(${r}deg) scale(${s})`, boxShadow: "0 18px 40px rgba(0,0,0,0.4)", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <Img src={asset(src)} style={{ width: d * (1 - 2 * pad), height: d * (1 - 2 * pad), objectFit: "contain" }} />
    </div>
  );
}) as React.FC<CustomProps>;
