// Reel 92 explainer (idea: a standard scan floods you with warnings). Rows of plain warning marks drop in from the
// bottom up on the spoken words until the panel is full; on "noise" they all go grey and NOISE stamps across them.
// props: at, out, beats[] (one row per beat), noiseAt
import { CustomProps } from "../../src/Section";
import { React, Wrap, Svg, Txt, Pill, Burst, Badge, Tri, Brick, Crack, lin, popT, EMBER, INK, RUST, TEAL_D, DIM, HEAVY } from "./xkit";
const C = 8, R = 5;
export default (({ t, props: p }) => {
  const at: number = p.at; const beats: number[] = p.beats ?? [at];
  const noise = p.noiseAt !== undefined && t >= p.noiseAt;
  return (
    <Wrap t={t} at={at} out={p.out} zoom={p.zoom} oy={p.oy} kicks={p.noiseAt !== undefined ? [p.noiseAt] : []}>
      {Txt("WARNINGS", 540, 292, 70, popT(t, at), INK)}
      {Array.from({ length: C * R }).map((_, i) => { const c = i % C, r = Math.floor(i / C);
        const b = beats[Math.min(r, beats.length - 1)] + c * 0.022; if (t < b) return null;
        const g = lin(t, b, b + 0.16, 0, 1); const x = 150 + c * 108, y = 740 - r * 90 - (1 - g) * 120;
        return Tri(x, y, 76, 0.6 + 0.4 * g, noise ? "#3b5058" : (i * 5) % 3 ? RUST : EMBER, "f" + i, g); })}
      {noise && Pill("NOISE", 540, 560, 150, popT(t, p.noiseAt, 320, 12), RUST, INK, -8, `7px solid ${INK}`)}
    </Wrap>
  );
}) as React.FC<CustomProps>;
