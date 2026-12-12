// Reel 92 explainer (idea: an attacker pokes at your code). A plain brick wall stands for YOUR CODE (no text, no code);
// an ember pointer taps brick after brick on the spoken words, each tap rings; SEEN BY AN ATTACKER? then NEVER stamps.
// props: at, out, labelAt, taps[], askAt, neverAt
import { CustomProps } from "../../src/Section";
import { React, Wrap, Svg, Txt, Pill, Burst, Badge, Tri, Brick, Crack, lin, popT, EMBER, INK, RUST, TEAL_D, DIM, HEAVY } from "./xkit";
const COLS = 5, ROWS = 4, BW = 150, BH = 70, GX = 162, GY = 84, X0 = 135, Y0 = 355;
const pos = (i: number) => { const r = Math.floor(i / COLS), c = i % COLS; return { x: X0 + c * GX + (r % 2 ? 40 : 0), y: Y0 + r * GY }; };
const TARGET = [7, 12, 3, 16, 9];
export default (({ t, props: p }) => {
  const at: number = p.at; const taps: number[] = p.taps ?? [];
  let cur = { x: 160, y: 740 }; let idx = -1;
  taps.forEach((tp, i) => { const b = pos(TARGET[i % TARGET.length]); const dest = { x: b.x + BW / 2, y: b.y + BH / 2 };
    const g = lin(t, tp - 0.16, tp, 0, 1); const e = 1 - Math.pow(1 - g, 3);
    if (t >= tp - 0.16) { cur = { x: cur.x + (dest.x - cur.x) * e, y: cur.y + (dest.y - cur.y) * e }; if (t >= tp) idx = i; } });
  const hit = new Set(taps.filter((tp) => t >= tp).map((_, i) => TARGET[i % TARGET.length]));
  return (
    <Wrap t={t} at={at} out={p.out} zoom={p.zoom} oy={p.oy} kicks={p.neverAt !== undefined ? [p.neverAt] : []}>
      {Array.from({ length: COLS * ROWS }).map((_, i) => { const b = pos(i); if (b.x + BW > 1000) return null;
        const last = idx >= 0 && TARGET[idx % TARGET.length] === i ? Math.max(0, 1 - (t - taps[idx]) * 5) : 0;
        return Brick(b.x, b.y, BW, BH, popT(t, at + i * 0.02, 260, 16) * (1 + 0.08 * last), hit.has(i) ? "#24434e" : "#1d3640", hit.has(i) ? EMBER : "rgba(245,247,246,0.35)", "b" + i,
          { transform: `scale(${popT(t, at + i * 0.02, 260, 16)}) translateX(${Math.sin(t * 60) * 6 * last}px)` }); })}
      <Svg>
        {taps.map((tp, i) => { const b = pos(TARGET[i % TARGET.length]); return Burst(t, tp, b.x + BW / 2, b.y + BH / 2, 40, "tb" + i); })}
        {t >= at + 0.15 && <path d="M0 0 L0 64 L17 49 L30 76 L43 70 L30 44 L52 44 Z" fill={EMBER} stroke={INK} strokeWidth={5} strokeLinejoin="round" transform={`translate(${cur.x} ${cur.y})`} />}
      </Svg>
      {p.labelAt !== undefined && t >= p.labelAt && Pill("YOUR CODE", 540, 292, 54, popT(t, p.labelAt), TEAL_D, INK, -2, `5px solid ${INK}`)}
      {p.askAt !== undefined && t >= p.askAt && Pill("SEEN BY AN ATTACKER?", 540, 760, 50, popT(t, p.askAt), RUST, INK, 2)}
      {p.neverAt !== undefined && t >= p.neverAt && Pill("NEVER", 540, 520, 130, popT(t, p.neverAt, 320, 12), RUST, INK, -8, `6px solid ${INK}`)}
    </Wrap>
  );
}) as React.FC<CustomProps>;
