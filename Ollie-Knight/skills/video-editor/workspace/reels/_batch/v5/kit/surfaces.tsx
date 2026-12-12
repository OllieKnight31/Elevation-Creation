// Surfaces: tilted Plane with slow push, white Card, marker Sweep, motion blur switch, Backdrop, Dim.
import React from "react";
import { AbsoluteFill } from "remotion";
import { CameraMotionBlur } from "@remotion/motion-blur";
import { TEAL, TEAL_D } from "./core";

/** tilted plane with perspective. Pass a growing `s` (e.g. 1 + 0.03 * (t - start)) for the slow linear push every held graphic needs. */
export const Plane: React.FC<{ rx?: number; ry?: number; rz?: number; s?: number; ox?: number; oy?: number; children: React.ReactNode }> = ({ rx = 12, ry = 0, rz = 0, s = 1, ox = 540, oy = 520, children }) => (
  <AbsoluteFill style={{ perspective: 1500, perspectiveOrigin: `${ox}px ${oy}px` }}>
    <AbsoluteFill style={{ transform: `rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg) scale(${s})`, transformOrigin: `${ox}px ${oy}px` }}>{children}</AbsoluteFill>
  </AbsoluteFill>
);

/** white page card with a deep soft shadow (no glow, no border). Children are positioned in card pixels. */
export const Card: React.FC<{ x: number; y: number; w: number; h: number; radius?: number; bg?: string; style?: React.CSSProperties; children?: React.ReactNode }> = ({ x, y, w, h, radius = 22, bg = "#fff", style, children }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: h, background: bg, borderRadius: radius, overflow: "hidden", boxShadow: "0 28px 60px rgba(0,0,0,0.45), 0 6px 14px rgba(0,0,0,0.25)", ...style }}>{children}</div>
);

/** translucent burnt orange marker behind words on a white page; p = 0..1 grows left to right */
export const Sweep: React.FC<{ x: number; y: number; w: number; h: number; p: number; color?: string }> = ({ x, y, w, h, p, color = "rgba(217,83,30,0.32)" }) =>
  p <= 0 ? null : <div style={{ position: "absolute", left: x, top: y, width: w * Math.min(1, p), height: h, background: color, borderRadius: 6, mixBlendMode: "multiply" }} />;

/** motion blur only while something moves fast (cheap elsewhere). Use with fastAfter(t, enterAt). */
export const MB: React.FC<{ on: boolean; children: React.ReactNode }> = ({ on, children }) =>
  on ? <CameraMotionBlur shutterAngle={200} samples={6}>{children}</CameraMotionBlur> : <>{children}</>;

/** living teal backdrop: two slow drifting radial lights (never fully still) */
export const LOOKS = ["teal", "ember", "rust", "night", "graphite"] as const;
/** version looks (2026-12-09): each of the 5 options of a reel gets its own colour world behind the beats, all dark so INK text reads */
export const Backdrop: React.FC<{ t: number; look?: string }> = ({ t, look = "teal" }) => {
  const x = 50 + 8 * Math.sin(t * 0.6); const y = 62 + 5 * Math.cos(t * 0.45);
  if (look === "ember") return (
    <AbsoluteFill style={{ background: `radial-gradient(110% 65% at ${x}% ${30 + 6 * Math.cos(t * 0.4)}%, #5A2208 0%, #2A1409 40%, #121010 80%)` }}>
      {[0, 1, 2, 3, 4].map((i) => (
        <AbsoluteFill key={i} style={{ background: `linear-gradient(${100 + i * 18 + 6 * Math.sin(t * 0.3 + i)}deg, rgba(255,138,61,0) 40%, rgba(255,138,61,${0.05 + 0.02 * i}) 50%, rgba(255,138,61,0) 60%)` }} />
      ))}
    </AbsoluteFill>);
  if (look === "rust") return (
    <AbsoluteFill style={{ background: `radial-gradient(120% 75% at ${x}% ${y - 20}%, #4E1B07 0%, #2B0F05 45%, #150803 85%)` }}>
      <AbsoluteFill style={{ backgroundImage: "repeating-linear-gradient(135deg, rgba(246,239,227,0.035) 0 18px, rgba(0,0,0,0) 18px 52px)", backgroundPosition: `${(t * 24) % 70}px 0` }} />
      <AbsoluteFill style={{ background: `radial-gradient(35% 20% at ${70 - 10 * Math.sin(t * 0.3)}% 18%, rgba(244,124,74,0.22), rgba(244,124,74,0) 70%)` }} />
    </AbsoluteFill>);
  if (look === "night") return (
    <AbsoluteFill style={{ background: `radial-gradient(120% 70% at ${x}% ${y - 25}%, #1B2A55 0%, #0E1633 45%, #070A18 85%)` }}>
      <AbsoluteFill style={{ backgroundImage: "radial-gradient(rgba(245,247,246,0.16) 1.6px, rgba(0,0,0,0) 2px)", backgroundSize: "36px 36px", backgroundPosition: `0 ${(t * 14) % 36}px`, opacity: 0.8 }} />
      <AbsoluteFill style={{ background: `radial-gradient(38% 22% at ${30 + 12 * Math.sin(t * 0.35)}% 22%, rgba(244,124,74,0.22), rgba(244,124,74,0) 70%)` }} />
    </AbsoluteFill>);
  if (look === "graphite") return (
    <AbsoluteFill style={{ background: `linear-gradient(180deg, #1C1C1E 0%, #111113 60%, #0A0A0B 100%)` }}>
      <AbsoluteFill style={{ backgroundImage: "linear-gradient(rgba(245,247,246,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(245,247,246,0.06) 1px, transparent 1px)", backgroundSize: "72px 72px", backgroundPosition: `${(t * 18) % 72}px ${(t * 9) % 72}px` }} />
      <AbsoluteFill style={{ background: `radial-gradient(45% 25% at ${x}% 24%, rgba(244,124,74,0.18), rgba(244,124,74,0) 70%)` }} />
    </AbsoluteFill>);
  return (
    <AbsoluteFill style={{ background: `radial-gradient(120% 70% at ${x}% ${y}%, ${TEAL} 0%, #0A3540 38%, ${TEAL_D} 78%)` }}>
      <AbsoluteFill style={{ background: `radial-gradient(40% 22% at ${30 + 10 * Math.sin(t * 0.35)}% 20%, rgba(181,69,27,0.20), rgba(181,69,27,0) 70%)` }} />
    </AbsoluteFill>
  );
};

/** darken a card or the frame (e.g. so a stamp reads on top). p = 0..1 */
export const Dim: React.FC<{ p: number; color?: string }> = ({ p, color = "rgba(11,26,32,0.55)" }) =>
  p <= 0 ? null : <div style={{ position: "absolute", inset: 0, background: color, opacity: p }} />;
