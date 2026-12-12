// Reel 92 explainer (idea: pages and pages of warnings). Plain paper sheets slap onto a pile one per spoken word, each
// with grey lines and small warning marks (no readable text); on "noise" a pen strike crosses the pile and NOISE stamps.
// props: at, out, slaps[], noiseAt, spread (sheets land all over the panel instead of one pile, so it fills)
import { CustomProps } from "../../src/Section";
import { React, Wrap, Svg, Txt, Pill, Burst, Badge, Tri, Brick, Crack, lin, popT, EMBER, INK, RUST, TEAL_D, DIM, HEAVY } from "./xkit";
const ROT = [-6, 4, -2, 7, -4, 3, -7];
export default (({ t, props: p }) => {
  const at: number = p.at; const slaps: number[] = p.slaps ?? [at];
  const noise = p.noiseAt !== undefined && t >= p.noiseAt;
  return (
    <Wrap t={t} at={at} out={p.out} zoom={p.zoom} oy={p.oy} kicks={p.noiseAt !== undefined ? [p.noiseAt] : []}>
      {Txt("PAGES", 540, 290, 80, popT(t, at))}
      {slaps.map((sa, i) => { if (t < sa) return null; const g = lin(t, sa, sa + 0.12, 0, 1);
        const sc = 1.35 - 0.35 * g; const SP = [[0, 0], [-250, 40], [250, -30], [-200, -60], [230, 60], [-30, 70], [270, 20], [-270, -10], [60, -70], [-120, 50]];
        const dx = p.spread ? SP[i % SP.length][0] : ((i * 37) % 60) - 30, dy = p.spread ? SP[i % SP.length][1] : ((i * 23) % 30) - 15;
        return (
          <div key={i} style={{ position: "absolute", left: 540 - 250 + dx, top: 560 - 210 + dy, width: 500, height: 420, background: "#F2EEE6", borderRadius: 6,
            boxShadow: "0 14px 30px rgba(0,0,0,0.45)", opacity: g, transform: `rotate(${ROT[i % ROT.length]}deg) scale(${sc})`, filter: noise ? "brightness(0.6)" : undefined }}>
            <div style={{ position: "absolute", right: 0, top: 0, width: 0, height: 0, borderLeft: "56px solid #d7d0c3", borderBottom: "56px solid transparent" }} />
            {[0, 1, 2, 3, 4].map((r) => (
              <React.Fragment key={r}>
                {Tri(64, 80 + r * 70, 38, 1, RUST, "w" + r)}
                <div style={{ position: "absolute", left: 100, top: 70 + r * 70, height: 20, width: 330 - ((r * 53 + i * 31) % 140), borderRadius: 10, background: "#cfc8bb" }} />
              </React.Fragment>
            ))}
          </div>
        ); })}
      <Svg>{p.noiseAt !== undefined && <line x1={150} y1={690} x2={150 + 780 * lin(t, p.noiseAt - 0.12, p.noiseAt + 0.06, 0, 1)} y2={690 - 300 * lin(t, p.noiseAt - 0.12, p.noiseAt + 0.06, 0, 1)}
        stroke={EMBER} strokeWidth={16} strokeLinecap="round" opacity={t >= p.noiseAt - 0.12 ? 1 : 0} />}</Svg>
      {noise && Pill("NOISE", 540, 560, 140, popT(t, p.noiseAt + 0.06, 320, 12), RUST, INK, -8, `7px solid ${INK}`)}
    </Wrap>
  );
}) as React.FC<CustomProps>;
