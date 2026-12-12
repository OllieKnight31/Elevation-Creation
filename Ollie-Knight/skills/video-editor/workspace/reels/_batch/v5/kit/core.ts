// V5 kit core: timing, springs, brand tokens, safe zones. Every kit component takes `t` = OUTPUT seconds of the final cut
// (the same clock as public/reels/NN/words.json), so a beat written "at 2.6" lands on the word spoken at 2.6 s.
import React from "react";
import { interpolate, spring, staticFile } from "remotion";
import { loadFont } from "@remotion/fonts";

export const FPS = 30;
export const F = (s: number) => Math.round(s * FPS);
export const fr = (t: number) => Math.round(t * FPS);

// ---- brand (style B "Ember night", burnt orange on deep teal; same values as the approved sample) ----
export const RUST = "#B5451B";    // keyword block, stamps, tick circles
export const EMBER = "#F47C4A";   // pen on dark, big numbers, progress fill
export const PEN = "#D9531E";     // pen on white pages
export const TEAL_D = "#0B1A20";  // frame background
export const TEAL = "#0B5563";
export const INK = "#F5F7F6";     // text on dark
export const DIM = "rgba(245,247,246,0.22)";
export const COLORS: Record<string, string> = { rust: RUST, ember: EMBER, pen: PEN, teal: TEAL, tealD: TEAL_D, ink: INK, dim: DIM, white: "#fff" };
export const col = (c?: string, d = INK) => (c ? COLORS[c] ?? c : d);

let fontsLoaded = false;
export const loadKitFonts = () => {
  if (fontsLoaded) return;
  fontsLoaded = true;
  loadFont({ family: "Archivo", url: staticFile("shared/fonts/archivo.woff2"), weight: "600 900" });
};
loadKitFonts();

export const HEAVY: React.CSSProperties = {
  fontFamily: "Archivo", fontWeight: 900, fontVariationSettings: "'wght' 900, 'wdth' 112", textTransform: "uppercase", letterSpacing: -1,
};
export const BODY: React.CSSProperties = { fontFamily: "Archivo", fontWeight: 600 };

// ---- safe zones (brand/safe_zones.json "union", 1080x1920 frame). Keep every graphic inside SAFE and off the rails. ----
export const SAFE = { x0: 48, y0: 240, x1: 1032, y1: 1470, rails: [{ x: 900, y: 780 }, { x: 850, y: 1130 }] };
// split layout: graphics panel above the face. The face plate top edge sits at y 840 (face fills 840..1920, behind the UI bands).
export const LAYOUT = { panelTop: 240, panelBottom: 830, faceTopSplit: 840, faceTopFull: 400, faceScaleFull: 1.75, capY: { split: 925, out: 1330, full: 1385, screen: 1405 } };
// panel box per face mode [x, y, w, h] (2026-12-11, fix1211). "screen" = the face is dropped and the animation fills the
// Instagram safe area (x 35..1045, y 220..1470); nothing important at x > BUTTON_COL.x below BUTTON_COL.y. Captions sit
// centred on capY.screen (band ~1358..1452), so keep the main action above y ~1340. "full" (face fills the frame) has no panel.
export const PANELS: Record<string, [number, number, number, number] | null> = { split: [50, 240, 980, 590], out: [50, 232, 980, 782], screen: [35, 220, 1010, 1250], full: null };
export const BUTTON_COL = { x: 945, y: 1160 };

// ---- phone layout (2026-12-12): reels shot on a phone in 9:16 (tools/prep_phone.py: 1080x1920 alpha plate, head top on row 300).
// He fills far more of the frame, so the split panel is shorter and higher: panel y 220..600, caption band centred on 655,
// head top at y 705 (chin about y 1465). Applied per render by applyLayout(spec) in Section; every other reel keeps the defaults.
// Switched on by a spec field: spec.layout === "phone" (the render tools set it when the reel's meta.json has "phone", which
// tools/prep_phone.py writes), or spec.meta.phone. spec.layout === "default" switches it off. With no field at all, the reels in
// PHONE_REELS (the first phone reels, made before the field existed) still get it, so their old specs render unchanged.
const _DEF = { layout: JSON.parse(JSON.stringify(LAYOUT)), panels: JSON.parse(JSON.stringify(PANELS)) };
export const FACE: { phone: boolean; headRow: number; split: { headTop: number; scale: number }; full: { headTop: number; scale: number } } =
  { phone: false, headRow: 300, split: { headTop: 705, scale: 0.84 }, full: { headTop: 410, scale: 1.08 } };
export const PHONE_REELS = ["99", "100", "101", "102", "103"];
export type LayoutSpec = { reel?: string | number; layout?: string; meta?: { phone?: unknown } };
export const isPhone = (spec: LayoutSpec | string | number): boolean => {
  if (typeof spec !== "object" || spec === null) return PHONE_REELS.includes(String(spec));
  if (spec.layout != null) return spec.layout === "phone";
  return !!spec.meta?.phone || PHONE_REELS.includes(String(spec.reel));
};
export const applyLayout = (spec: LayoutSpec | string | number) => {
  const phone = isPhone(spec);
  FACE.phone = phone;
  Object.assign(LAYOUT, _DEF.layout, { capY: { ..._DEF.layout.capY } }); Object.assign(PANELS, _DEF.panels);
  if (phone) {
    Object.assign(LAYOUT, { panelTop: 220, panelBottom: 600, faceTopSplit: 705, capY: { split: 655, out: 1330, full: 325, screen: 1405 } });
    PANELS.split = [50, 220, 980, 380];
  }
};

// ---- motion ----
/** spring pop with one small overshoot, settles in about 8 frames. `at` in seconds. */
export const pop = (frame: number, at: number, stiff = 260, damp = 13) =>
  spring({ frame: frame - F(at), fps: FPS, config: { damping: damp, stiffness: stiff, mass: 0.55 } });
export const popT = (t: number, at: number, stiff = 260, damp = 13) => pop(fr(t), at, stiff, damp);
/** clamped linear ramp of t from [a,b] to [v0,v1] */
export const lin = (t: number, a: number, b: number, v0: number, v1: number) =>
  interpolate(t, [a, b], [v0, v1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
/** 0..1 progress of a pen stroke drawn over `dur` seconds */
export const draw = (t: number, at: number, dur = 0.27) => lin(t, at, at + dur, 0, 1);
/** punch scale: 1 before `at`, springs to `to` */
export const punch = (t: number, at: number | undefined, to = 1.1, stiff = 300, damp = 11) =>
  at === undefined ? 1 : interpolate(popT(t, at, stiff, damp), [0, 1], [1, to]);
/** true for the first `frames` frames after `at` (use to switch motion blur on only while something flies in) */
export const fastAfter = (t: number, at: number, frames = 8) => fr(t) >= F(at) && fr(t) - F(at) < frames;
export const rand = (i: number, seed: number) => { const x = Math.sin(i * 12.9898 + seed * 78.233) * 43758.5453; return x - Math.floor(x); };

/** resolve an asset: "shared/..." or "reels/NN/..." in v5/public; http(s) passes through */
export const asset = (src: string) => (/^https?:/.test(src) ? src : staticFile(src.replace(/^\//, "")));
