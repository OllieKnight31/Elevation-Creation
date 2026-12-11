// Sound: voice, quiet music bed, and SFX cues (a click/pop/whoosh on every visible action).
// Files: public/shared/sfx/<name>.wav (free: owned/procedural, Kenney CC0, Wyzowl CC0), beds public/shared/bed/*.mp3 (HoliznaCC0).
import React from "react";
import { Audio, Sequence, interpolate } from "remotion";
import { F, FPS, asset } from "./core";

export type Cue = [number, string, number?];   // [output seconds, sfx name, volume 0..1]

/** default sound per action, so every beat gets one without thinking about it */
export const SFX_FOR: Record<string, [string, number]> = {
  punch: ["pop-large-in", 0.55], pop: ["pop-high", 0.45], underline: ["marker-draw-short", 0.5], strike: ["marker-draw-short", 0.55],
  circle: ["marker-circle", 0.45], arrow: ["marker-draw-short", 0.5], sweep: ["marker-draw-short", 0.45], stamp: ["punch-thud", 0.7],
  enter: ["whoosh-fast-medium", 0.5], swap: ["whoosh-fast-airy", 0.45], number: ["data-number-land", 0.6], count: ["count-up-1s", 0.4],
  tick: ["click-1", 0.6], step: ["tick-1", 0.6], key: ["keyboard-letter-soft", 0.5], hit: ["cinematic-hit", 0.55], error: ["error-2", 0.45],
  ok: ["confirmation-1", 0.45], shutter: ["shutter-soft", 0.5], flip: ["paper-flip", 0.45],
};
/** cue helper: cue("stamp", 1.95) -> [1.95, "punch-thud", 0.7] */
export const cue = (kind: string, at: number, vol?: number): Cue => {
  const d = SFX_FOR[kind] ?? [kind, 0.5];
  return [at, d[0], vol ?? d[1]];
};
/** keyboard clicks every `step` s between a and b (type-on) */
export const typeCues = (a: number, b: number, step = 0.12, vol = 0.5): Cue[] => {
  const out: Cue[] = []; for (let x = a + 0.02; x < b; x += step) out.push([Math.round(x * 100) / 100, "keyboard-letter-soft", vol]); return out;
};

/** cues are absolute output seconds; t0 = section start. Cues before t0 - 0.05 are dropped. */
export const SfxTrack: React.FC<{ cues: Cue[]; t0: number; t1: number }> = ({ cues, t0, t1 }) => (
  <>
    {cues.filter(([at]) => at >= t0 - 0.05 && at < t1).map(([at, name, v], k) => (
      <Sequence key={k} from={Math.max(0, F(at) - Math.round(t0 * FPS))} layout="none">
        <Audio src={asset(`shared/sfx/${name}.wav`)} volume={v ?? 0.5} />
      </Sequence>
    ))}
  </>
);

/** the cut voice for this reel, trimmed to the section */
export const Voice: React.FC<{ src: string; t0: number; volume?: number }> = ({ src, t0, volume = 1 }) =>
  <Audio src={asset(src)} trimBefore={Math.round(t0 * FPS)} volume={volume} />;

/** quiet bed under the whole reel: the track plays from reel 0 s, so a section starts at t0 into it. Fades in at reel start. */
export const Bed: React.FC<{ t0: number; track?: string; volume?: number; fadeIn?: number }> = ({ t0, track = "shared/bed/holizna-dear-mr-super-computer.mp3", volume = 0.2, fadeIn = 0.15 }) =>
  <Audio src={asset(track)} trimBefore={Math.round(t0 * FPS)} volume={(f) => volume * interpolate(t0 + f / FPS, [0, fadeIn], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} />;
