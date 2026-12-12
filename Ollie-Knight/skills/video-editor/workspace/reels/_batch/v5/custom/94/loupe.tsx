// Reel 94: a real capture in a card with a burnt orange magnifier that glides between spots on spoken words and shows
// them enlarged. props: src, iw, ih, x, y, w, h, radius, bg, base {cx, cy, z} (card framing, image px), push,
// lens {d, at, out}, keys [{at, cx, cy, mag, lx, ly}] (spot in image px, mag = frame px per image px, lens centre in card px),
// dim (how dark the card gets while the lens is up, default 0.45)
import React from "react";
import { Img, interpolate } from "remotion";
import { CustomProps } from "../../src/Section";
import { Card, asset, popT, lin, EMBER } from "../../kit";

export default (({ t, props }) => {
  const { src, iw, ih, x, y, w, h, radius = 22, bg = "#fff", base, push = 0.02, lens, keys, dim = 0.45 } = props;
  const z0 = base.z * (1 + push * Math.max(0, t - (keys[0]?.at ?? 0) + 0.5));
  const bx = w / 2 - base.cx * z0, by = h / 2 - base.cy * z0;
  // lens target: springs from key to key
  let c = { ...keys[0], lx: keys[0].lx ?? bx + keys[0].cx * z0, ly: keys[0].ly ?? by + keys[0].cy * z0 };
  for (let i = 1; i < keys.length; i++) {
    const k = keys[i]; if (t < k.at) break;
    const p = popT(t, k.at, 200, 20);
    const lx = k.lx ?? bx + k.cx * z0, ly = k.ly ?? by + k.cy * z0;
    c = { at: k.at, cx: interpolate(p, [0, 1], [c.cx, k.cx]), cy: interpolate(p, [0, 1], [c.cy, k.cy]), mag: interpolate(p, [0, 1], [c.mag, k.mag]),
          lx: interpolate(p, [0, 1], [c.lx, lx]), ly: interpolate(p, [0, 1], [c.ly, ly]) };
  }
  const d = lens.d ?? 300;
  const show = popT(t, lens.at, 260, 15) * (lens.out !== undefined ? 1 - popT(t, lens.out, 320, 22) : 1);
  const dk = Math.min(1, show) * dim;
  const m = c.mag * (1 + 0.03 * Math.max(0, t - lens.at));
  return (
    <>
      <Card x={x} y={y} w={w} h={h} radius={radius} bg={bg}>
        <Img src={asset(src)} style={{ position: "absolute", left: bx, top: by, width: iw * z0, height: ih * z0 }} />
        <div style={{ position: "absolute", inset: 0, background: `rgba(11,26,32,${dk})` }} />
      </Card>
      {show > 0.01 && (
        <div style={{ position: "absolute", left: x + c.lx - d / 2, top: y + c.ly - d / 2, width: d, height: d, transform: `scale(${show})` }}>
          <div style={{ position: "absolute", left: d * 0.78, top: d * 0.78, width: d * 0.42, height: 30, background: EMBER, borderRadius: 15, transform: "rotate(45deg)", transformOrigin: "0 50%" }} />
          <div style={{ position: "absolute", inset: 0, borderRadius: "50%", overflow: "hidden", background: bg, border: `12px solid ${EMBER}`, boxShadow: "0 22px 50px rgba(0,0,0,0.55)" }}>
            <Img src={asset(src)} style={{ position: "absolute", left: d / 2 - 12 - c.cx * m, top: d / 2 - 12 - c.cy * m, width: iw * m, height: ih * m }} />
          </div>
        </div>
      )}
    </>
  );
}) as React.FC<CustomProps>;
