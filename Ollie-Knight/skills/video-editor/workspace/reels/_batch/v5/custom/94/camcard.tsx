// Reel 94: a real capture on a card with a camera that glides between key framings on spoken words, plus pen marks
// drawn in IMAGE pixels so they ride with the camera. props:
//   src, iw, ih            asset and its natural size
//   x, y, w, h, radius, bg card box in frame px
//   keys [{at, cx, cy, z}] camera centre (image px) and zoom (frame px per image px); springs from one key to the next
//   push                   extra zoom per second (default 0.025) so the shot never sits still
//   marks [{k: circle|underline|strike|sweep|dim, at, dur, r:[x,y,w,h] image px, color, w}]
//   blurUntil              card starts blurred and sharpens at this time
import React from "react";
import { Img, interpolate } from "remotion";
import { CustomProps } from "../../src/Section";
import { Card, asset, popT, lin, circlePath, linePath, PEN, EMBER, col } from "../../kit";
import { evolvePath } from "@remotion/paths";

type Key = { at: number; cx: number; cy: number; z: number };
const camAt = (keys: Key[], t: number) => {
  let c = { cx: keys[0].cx, cy: keys[0].cy, z: keys[0].z };
  for (let i = 1; i < keys.length; i++) {
    const k = keys[i]; if (t < k.at) break;
    const p = popT(t, k.at, 170, 22);
    c = { cx: interpolate(p, [0, 1], [c.cx, k.cx]), cy: interpolate(p, [0, 1], [c.cy, k.cy]), z: interpolate(p, [0, 1], [c.z, k.z]) };
  }
  return c;
};

const Stroke: React.FC<{ d: string; p: number; color: string; w: number }> = ({ d, p, color, w }) => {
  if (p <= 0) return null;
  const ev = evolvePath(Math.min(1, p), d);
  return <path d={d} fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={ev.strokeDasharray} strokeDashoffset={ev.strokeDashoffset} />;
};

export default (({ t, props }) => {
  const { src, iw, ih, x, y, w, h, radius = 22, bg = "#fff", keys, push = 0.025, marks = [], blurUntil } = props;
  const start = keys[0].at ?? 0;
  const c = camAt(keys, t);
  const z = c.z * (1 + push * Math.max(0, t - start));
  const tx = w / 2 - c.cx * z, ty = h / 2 - c.cy * z;
  const sharp = blurUntil !== undefined ? lin(t, blurUntil, blurUntil + 0.12, 0, 1) : 1;
  return (
    <Card x={x} y={y} w={w} h={h} radius={radius} bg={bg} style={blurUntil !== undefined ? { filter: `blur(${(1 - sharp) * 10}px)`, opacity: 0.55 + 0.45 * sharp } : {}}>
      <div style={{ position: "absolute", left: 0, top: 0, width: iw, height: ih, transformOrigin: "0 0", transform: `translate(${tx}px, ${ty}px) scale(${z})` }}>
        <Img src={asset(src)} style={{ position: "absolute", left: 0, top: 0, width: iw, height: ih }} />
        {marks.filter((m: any) => m.k === "sweep" || m.k === "dim").map((m: any, i: number) => {
          const p = lin(t, m.at, m.at + (m.dur ?? 0.18), 0, 1); if (p <= 0) return null;
          const [mx, my, mw, mh] = m.r;
          return m.k === "sweep"
            ? <div key={"s" + i} style={{ position: "absolute", left: mx, top: my, width: mw * p, height: mh, background: m.color ?? "rgba(217,83,30,0.38)", borderRadius: 6, mixBlendMode: bg === "#fff" ? "multiply" : "normal" }} />
            : <div key={"d" + i} style={{ position: "absolute", left: mx, top: my, width: mw, height: mh, background: "rgba(11,26,32,0.78)", opacity: p, borderRadius: 10 }} />;
        })}
        <svg width={iw} height={ih} viewBox={`0 0 ${iw} ${ih}`} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {marks.filter((m: any) => m.k !== "sweep" && m.k !== "dim").map((m: any, i: number) => {
            const [mx, my, mw, mh] = m.r; const p = lin(t, m.at, m.at + (m.dur ?? (m.k === "strike" ? 0.18 : 0.28)), 0, 1);
            const sw = (m.w ?? (m.k === "strike" ? 16 : 10)) / c.z;
            const color = col(m.color, m.k === "strike" ? EMBER : PEN);
            let d = "";
            if (m.k === "circle") d = circlePath(mx + mw / 2, my + mh / 2, mw / 2 + 14 / c.z + mw * 0.06, mh / 2 + 12 / c.z + mh * 0.12, m.seed ?? 2);
            if (m.k === "underline") d = linePath(mx - 4, my + mh + 8 / c.z, mx + mw + 4, my + mh + 4 / c.z, 6 / c.z);
            if (m.k === "strike") d = linePath(mx - 10, my + mh * 0.62, mx + mw + 10, my + mh * 0.38, -6 / c.z);
            return <Stroke key={i} d={d} p={p} color={color} w={sw} />;
          })}
        </svg>
      </div>
    </Card>
  );
}) as React.FC<CustomProps>;
