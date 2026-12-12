// Reel 95 v2, s06 row 20b (2026-12-11, fc_): "and firecrawl pulls everything off that page." THE TABLECLOTH TRICK.
// The REAL firecrawl.dev hero (whole, presentwin) lies on a pixel table like a tablecloth. On "firecrawl" its three real pieces
// (headline, button, nav links) stand up on it as little labelled cards, like plates. Firefighter Clawd grips the page's corner,
// and on "pulls" he YANKS the page out from under them: it whips off into his arms as a crumpled ball while the cards stay
// standing, wobbling. On "everything" they line up as a neat stack of big readable cards; on "page" he fist pumps.
// props: linkAt, andAt, fcAt, pullsAt, everyAt, pageAt, until, from, cw
import React from "react";
import { CustomProps } from "../../src/Section";
import { popT } from "../../kit";
import { PresentWinView, presentFit } from "../_shared/presentwin";
import { ClaudeWinView } from "../_shared/claudewin";
import { ClawdSprite, Dust, placeClawd, Seg, P } from "../_shared/clawd";
import { FC_PIECES, PieceCard, CARD_H, FC_ORANGE } from "./fc_hose";

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ioe = (p: number) => { p = clamp(p); return p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2; };
const F = 1 / 30;
const HERO = { src: "reels/95/assets/fc_site_hero.jpg", sw: 2560, sh: 1992 };
const BOX0 = [50, 240, 980, 590], BOX1 = [330, 244, 640, 516];
const TABLE = { x: 300, y: 764, w: 720 };
const U = 8, FEET = { x: 236, y: 818 };
const SC = 0.95, COLX = 470;

export default (({ t, props: p }) => {
  const { linkAt, andAt, fcAt, pullsAt, everyAt, pageAt } = p as Record<string, number>;
  if (t < linkAt || t >= p.until) return null;
  const m = ioe((t - andAt) / 0.22);
  const box = BOX0.map((v, i) => v + (BOX1[i] - v) * m);
  const G = presentFit(box, HERO.sw, HERO.sh, 56);
  const toScr = (sx: number, sy: number): [number, number] => [G.x + sx * G.z, G.y + G.bar + sy * G.z];
  const yank = ioe((t - pullsAt) / (4 * F));                       // 0 on the table .. 1 in his arms
  const track: Seg[] = [
    { t0: andAt, t1: andAt + 0.3, kind: "run", from: [80 + 9 * U, FEET.y, "card"], to: [FEET.x, FEET.y, "card"], dir: 1, mood: "excited" } as Seg,
    { t0: andAt + 0.3, t1: pullsAt, kind: "hold", to: [FEET.x, FEET.y, "card"], mood: "smug", dir: 1 } as Seg,
    { t0: pullsAt, t1: pullsAt + 6 * F, kind: "hold", pose: "haul", dir: 1, to: [FEET.x, FEET.y, "card"] } as Seg,
    { t0: pullsAt + 6 * F, t1: pageAt, kind: "hold", to: [FEET.x, FEET.y, "card"], mood: "wide", emote: "exclaim", emoteDur: 0.3 } as Seg,
    { t0: pageAt, t1: p.until + 0.3, kind: "hold", pose: "fistpump", dir: 1, to: [FEET.x, FEET.y, "card"] } as Seg,
  ];
  const tb = (q: P): [number, number] => [q[0], q[1]];
  const pl = placeClawd(track, t, tb);
  const hands: [number, number] = [pl.x + 6 * U, pl.y - 10 * U];
  // final neat stack positions
  const slotY: number[] = []; let yy = 252; CARD_H.forEach((h) => { slotY.push(yy); yy += h * SC + 8; });
  const pageOn = t < pullsAt + 4 * F;
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      {p.cw && t < linkAt + 5 * F && (() => { const f = ioe((t - linkAt) / (5 * F));
        return <div style={{ position: "absolute", inset: 0, opacity: 1 - f, transform: `scale(${1 - 0.08 * f})`, transformOrigin: "540px 535px" }}><ClaudeWinView t={t} p={p.cw} /></div>; })()}
      {/* the table */}
      {t >= andAt && <svg data-clawd="prop" width={TABLE.w} height={66} viewBox={`0 0 ${TABLE.w} 66`} shapeRendering="crispEdges" style={{ position: "absolute", left: TABLE.x, top: TABLE.y }}>
        <rect x={0} y={0} width={TABLE.w} height={18} fill="#A86F38" /><rect x={0} y={0} width={TABLE.w} height={4} fill="#C98B4E" /><rect x={0} y={16} width={TABLE.w} height={4} fill="#6E4520" />
        <rect x={30} y={20} width={22} height={46} fill="#7A4E24" /><rect x={TABLE.w - 52} y={20} width={22} height={46} fill="#7A4E24" />
      </svg>}
      {/* the page = the tablecloth: whole, then yanked off to the left into his arms */}
      {pageOn && (
        <div style={{ position: "absolute", inset: 0, transform: `translate(${(hands[0] - (G.x + G.w / 2)) * yank}px, ${(hands[1] - (G.y + G.h / 2)) * yank}px) scale(${1 - 0.85 * yank}) skewX(${12 * yank}deg)`, transformOrigin: `${G.x + G.w / 2}px ${G.y + G.h / 2}px`, opacity: 1 - clamp((yank - 0.8) / 0.2) }}>
          <PresentWinView t={t} p={{ at: linkAt, box, src: HERO.src, sw: HERO.sw, sh: HERO.sh, url: "firecrawl.dev", favicon: "firecrawl", enter: { from: p.from, dur: 5 * F } }} />
        </div>
      )}
      {/* the pieces: stand up on the cloth on "firecrawl", stay put (wobbling) when it is yanked, then line up on "everything" */}
      {t >= fcAt && FC_PIECES.map((pc, k) => {
        const [cx, cy] = toScr(pc.region[0] + pc.region[2] / 2, pc.region[1] + pc.region[3] / 2);
        const s0 = 0.42, up = popT(t, fcAt + k * 2 * F, 300, 14), line = ioe((t - everyAt - k * 2 * F) / (6 * F));
        const wob = t >= pullsAt && t < everyAt + 6 * F ? Math.sin((t - pullsAt) * 40 + k) * 7 * Math.exp(-(t - pullsAt) * 4) : 0;
        const w = 414, h = CARD_H[k];
        const x0 = cx - w / 2, y0 = cy - h / 2, x1 = COLX, y1 = slotY[k];
        const sc = (s0 + (SC - s0) * line) * up;
        return <PieceCard key={k} k={k} w={w} h={h} flash={line > 0 && line < 1 ? 1 : 0}
          style={{ left: x0 + (x1 - x0) * line, top: y0 + (y1 - y0) * line, transform: `scale(${sc}) rotate(${wob}deg)`, transformOrigin: line > 0 ? "0 0" : "50% 50%" }} />;
      })}
      {/* crumpled page ball in his arms after the yank */}
      {t >= pullsAt + 4 * F && t < pageAt && (
        <svg data-clawd="prop" width={90} height={80} viewBox="0 0 9 8" shapeRendering="crispEdges" style={{ position: "absolute", left: hands[0] - 45, top: hands[1] - 70 }}>
          <rect x={1} y={1} width={7} height={6} fill="#F4F4F4" /><rect x={0} y={2} width={9} height={4} fill="#F4F4F4" /><rect x={2} y={0} width={4} height={8} fill="#F4F4F4" />
          <rect x={2} y={2} width={3} height={1} fill={FC_ORANGE} /><rect x={5} y={4} width={2} height={1} fill="#C8CDD0" /><rect x={3} y={5} width={2} height={1} fill="#C8CDD0" />
        </svg>
      )}
      {pl.visible && t >= andAt && <>
        <Dust track={track} t={t} toBox={tb} u={U} />
        <ClawdSprite x={pl.x} y={pl.y} gy={pl.gy} air={pl.air} u={U} pose={pl.pose} uniform="firecrawl" id="fc" />
      </>}
    </div>
  );
}) as React.FC<CustomProps>;
