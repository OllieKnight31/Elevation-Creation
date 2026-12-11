// Reel 94: real app tiles cut from a real photo (crops in IMAGE px), each its own little card in the frame.
// props: src, iw, ih, radius, tiles [{r:[x,y,w,h], x, y, w (frame px, height from crop aspect), in, fromX, fromY, rot,
//        off (greys out + ember cross), drop (falls away), out (shrinks away)}]
import React from "react";
import { Img, interpolate } from "remotion";
import { CustomProps } from "../../src/Section";
import { asset, popT, lin, linePath, EMBER } from "../../kit";
import { evolvePath } from "@remotion/paths";

const Stroke: React.FC<{ d: string; p: number; w: number; h: number }> = ({ d, p, w, h }) => {
  if (p <= 0) return null;
  const ev = evolvePath(Math.min(1, p), d);
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <path d={d} fill="none" stroke={EMBER} strokeWidth={12} strokeLinecap="round" strokeDasharray={ev.strokeDasharray} strokeDashoffset={ev.strokeDashoffset} />
    </svg>
  );
};

export default (({ t, props }) => {
  const { src, iw, ih, radius = 14, tiles = [] } = props;
  return (
    <>
      {tiles.map((k: any, i: number) => {
        if (t < k.in) return null;
        const [rx, ry, rw, rh] = k.r;
        const w = k.w; const h = (w * rh) / rw; const z = w / rw;
        const e = popT(t, k.in, 240, 16);
        let x = k.x, y = k.y, s = 1, op = 1, rot = (k.rot ?? 0) + 1.2 * Math.sin(t * 2.4 + i);
        if (k.fromX !== undefined || k.fromY !== undefined) {
          x = interpolate(e, [0, 1], [k.fromX ?? k.x, k.x]); y = interpolate(e, [0, 1], [k.fromY ?? k.y, k.y]);
        } else s = e;
        let grey = 0;
        if (k.off !== undefined) grey = lin(t, k.off, k.off + 0.12, 0, 1);
        if (k.drop !== undefined && t > k.drop) {
          const dt = t - k.drop; y += 2600 * dt * dt - 120 * dt; rot += (i % 2 ? 1 : -1) * 160 * dt; op = 1 - lin(t, k.drop + 0.35, k.drop + 0.6, 0, 1);
        }
        if (k.out !== undefined) s *= 1 - popT(t, k.out, 320, 22);
        if (k.off !== undefined && t >= k.off) s *= 1 - 0.14 * Math.min(1, popT(t, k.off, 300, 14));
        if (op <= 0 || s <= 0.001) return null;
        return (
          <div key={i} style={{ position: "absolute", left: x - w / 2, top: y - h / 2, width: w, height: h, transform: `rotate(${rot}deg) scale(${s})`, opacity: op }}>
            <div style={{ position: "absolute", inset: 0, borderRadius: radius, overflow: "hidden", boxShadow: "0 16px 34px rgba(0,0,0,0.45)", background: "#000",
              filter: `grayscale(${grey}) brightness(${1 - 0.6 * grey})` }}>
              <Img src={asset(src)} style={{ position: "absolute", left: -rx * z, top: -ry * z, width: iw * z, height: ih * z }} />
            </div>
            {k.off !== undefined && <>
              <Stroke d={linePath(w * 0.12, h * 0.15, w * 0.88, h * 0.85, 4)} p={lin(t, k.off, k.off + 0.12, 0, 1)} w={w} h={h} />
              <Stroke d={linePath(w * 0.88, h * 0.15, w * 0.12, h * 0.85, -4)} p={lin(t, k.off + 0.08, k.off + 0.2, 0, 1)} w={w} h={h} />
            </>}
          </div>
        );
      })}
    </>
  );
}) as React.FC<CustomProps>;
