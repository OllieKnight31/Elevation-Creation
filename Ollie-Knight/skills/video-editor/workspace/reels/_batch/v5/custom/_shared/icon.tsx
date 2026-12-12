// Icon tiles (2026-12-11, fix1211). ONE way to put a brand mark in a box, so every tile in a set is the same size and every
// glyph is optically centred at the same visual weight. Logos come from public/shared/logo_norm/<key>.png, made by
// tools/logo_norm.py: trimmed to the real alpha bounding box, weight matched, glyph centre ON the canvas centre. So centring
// the canvas in the tile centres the glyph. Never put a raw logo file in a tile.
//
// Every tile is tagged for tools/icon_align_check.py: data-icontile="<set>" on the tile plate (the coloured box the glyph sits
// in) and data-icon on the glyph itself (hidden when spec.hideIcons, so the check can diff the glyph out of a still).
import React from "react";
import { Img, staticFile } from "remotion";

export const LOGO_KEYS = ["perplexity", "playwright", "firecrawl", "hyperframes", "chrome", "claude", "github", "googlechrome", "heygen"];
const BY_SRC: Record<string, string> = {
  "shared/logos/perplexity.icon.svg": "perplexity", "shared/logos/playwright.svg": "playwright", "reels/95/assets/fc_icon.png": "firecrawl",
  "reels/95/assets/hf_icon.png": "hyperframes", "reels/95/assets/cd_icon.png": "chrome", "shared/logos/googlechrome.svg": "chrome",
  "shared/logos/claude.icon.svg": "claude", "shared/logos/github.icon.svg": "github", "reels/95/assets/cd4_fav_gh.png": "github",
};
/** a logo key, or a known raw logo path, -> the normalised square PNG (public path) */
export const normLogo = (k: string) => {
  const key = LOGO_KEYS.includes(k) ? k : BY_SRC[k];
  return key ? `shared/logo_norm/${key}.png` : k;
};

/** glyph share of the tile's inner side. One constant for every tile, so all icons carry the same visual weight. */
export const GLYPH = 0.8;

export type TileProps = { logo: string; size: number; radius?: number; bg?: string; border?: string; set?: string; glyph?: number;
  style?: React.CSSProperties; shadow?: string; tag?: boolean };

/** a square tile (size x size, border inside) with the normalised glyph centred; position it with style */
export const IconTile: React.FC<TileProps> = ({ logo, size, radius = size * 0.22, bg = "#F5F7F6", border, set = "tile", glyph = GLYPH, style, shadow, tag = true }) => {
  const g = size * glyph;
  return (
    <div data-icontile={tag ? set : undefined} style={{ position: "relative", width: size, height: size, borderRadius: radius, background: bg, boxShadow: [border ? `inset 0 0 0 ${border}` : "", shadow ?? ""].filter(Boolean).join(", ") || undefined, flexShrink: 0, ...style }}>
      <Img data-icon="1" src={staticFile(normLogo(logo))} style={{ position: "absolute", left: (size - g) / 2, top: (size - g) / 2, width: g, height: g }} />
    </div>
  );
};

/** a bare glyph (no plate) of exactly `size`, centred on its own box: for marks that sit on a coloured header */
export const IconGlyph: React.FC<{ logo: string; size: number; style?: React.CSSProperties }> = ({ logo, size, style }) => (
  <Img data-icon="1" src={staticFile(normLogo(logo))} style={{ width: size, height: size, flexShrink: 0, ...style }} />
);

/** the same tile inside an SVG on a unit grid (Clawd badges, pixel props): plate rect + centred glyph image */
export const SvgIconTile: React.FC<{ logo: string; x: number; y: number; s: number; bg?: string; ring?: string; ringW?: number; set?: string; glyph?: number }> =
  ({ logo, x, y, s, bg = "#F5F7F6", ring, ringW = 0.5, set = "badge", glyph = GLYPH }) => {
  const g = s * glyph;
  return (
    <g>
      {ring && <rect x={x - ringW} y={y - ringW} width={s + 2 * ringW} height={s + 2 * ringW} fill={ring} />}
      <rect data-icontile={set} x={x} y={y} width={s} height={s} fill={bg} />
      <image data-icon="1" href={staticFile(normLogo(logo))} x={x + (s - g) / 2} y={y + (s - g) / 2} width={g} height={g} preserveAspectRatio="xMidYMid meet" style={{ shapeRendering: "auto" } as any} />
    </g>
  );
};
