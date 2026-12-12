// px_board (2026-12-11, px fix1211, reel 95 s02_research rows 8c and 9): "with sources" + "today's facts".
// A detective's corkboard in the split panel. On "with" the Perplexity answer card is pinned on the left; on "sources"
// detective Clawd (Perplexity uniform + a deerstalker drawn here + magnifier) pins three source cards on the right, each
// tied to the answer with red string. On "So" source 1 lifts off the board and grows to the centre; Clawd hops onto it
// and underlines the dated words: "this week" on "today's", "Updated through the day" on "facts", then fist pumps.
// Text is the real run (seq_rb_px): aitop3 "New AI tools launched this week ... Updated through the day.", toolfitr
// "New AI tools this week", 10 sources in total (the third source's name is not legible in the capture, so card 3 is
// "+8 more sources").
// props (frame px): at, until?, withAt, pins [t, t, t], soAt, todayAt, factsAt, answer {title, text}, cards [{num, name, title}],
//   big {name, l1, l2, sub}, actor (Actor, frame px), hat [[t0, t1]] (deerstalker on while t0 <= t < t1)
import React from "react";
import { CustomProps } from "../../src/Section";
import { BODY, HEAVY, INK, RUST, TEAL_D, popT } from "../../kit";
import { IconTile } from "../_shared/icon";
import { ActorView, Actor, kLin } from "../_shared/actors";
import { placeClawd } from "../_shared/clawd";

const H9: React.CSSProperties = { ...HEAVY, textTransform: "none", letterSpacing: -0.5, fontVariationSettings: "'wght' 900, 'wdth' 100" };   // Perplexity sets its titles in sentence case
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ease = (p: number) => 1 - Math.pow(1 - clamp(p), 3);
const PX = "#20808D", INKP = "#13343B", STRING = "#C8102E";
// geometry (frame px), all overridable with props.geo for the screen box: box [x, y, w, h], floor, answer, cards, big, pin
// (answer pin, top right corner so the strings never cross its text), hand (where cards fly from), fa / fc (type scale of the
// answer card / the source cards)
export const BOARD = { box: [50, 240, 980, 590], floor: 792, answer: [72, 262, 372, 500], cards: [[582, 262, 428, 150], [582, 432, 428, 150], [582, 602, 428, 150]],
  big: [110, 268, 860, 384], pin: [414, 284], hand: [560, 690], fa: 1, fc: 1 };

const Pin: React.FC<{ x: number; y: number; e: number }> = ({ x, y, e }) => (
  <div style={{ position: "absolute", left: x - 11, top: y - 11, width: 22, height: 22, borderRadius: 11, background: "#D2232A", boxShadow: "inset -3px -3px 0 rgba(0,0,0,0.25), 2px 4px 4px rgba(0,0,0,0.35)", transform: `scale(${e})`, zIndex: 3 }}>
    <div style={{ position: "absolute", left: 5, top: 4, width: 6, height: 6, borderRadius: 3, background: "rgba(255,255,255,0.7)" }} />
  </div>
);

// deerstalker on his 30 x 26 unit grid, following the sprite's transform (data-clawd so the bounds check sees it)
const Hat: React.FC<{ x: number; y: number; u: number; pose: any }> = ({ x, y, u, pose }) => {
  const s = pose.seat ?? 0, R = (a: number, b: number, w: number, h: number, f: string, k: string) => <rect key={k} x={a} y={b + s} width={w} height={h} fill={f} />;
  const A = "#8A6A44", Bc = "#6E5233", L = "#A98458";
  const els = [R(9, 2, 12, 1, A, "t"), R(8, 3, 14, 4, A, "c"), R(14, 1, 2, 1, Bc, "b"),
    R(9, 3, 1, 4, Bc, "k1"), R(12, 3, 1, 4, Bc, "k2"), R(15, 3, 1, 4, Bc, "k3"), R(18, 3, 1, 4, Bc, "k4"), R(21, 3, 1, 4, Bc, "k5"), R(8, 5, 14, 1, Bc, "kh"),
    R(10, 3, 2, 1, L, "hl"), R(4, 6, 6, 1, A, "pf"), R(20, 6, 6, 1, A, "pb"), R(4, 7, 4, 1, Bc, "pf2"), R(22, 7, 4, 1, Bc, "pb2"), R(7, 7, 2, 2, Bc, "ef"), R(21, 7, 2, 2, Bc, "eb")];
  return (
    <svg width={30 * u} height={26 * u} viewBox="0 0 30 26" shapeRendering="crispEdges"
      style={{ position: "absolute", left: x - 15 * u, top: y - 22 * u + pose.dy * u, overflow: "visible", transform: `scale(${pose.sx}, ${pose.sy}) skewX(${pose.lean}deg)` + (pose.rot ? ` rotate(${pose.rot}deg)` : ""), transformOrigin: `${15 * u}px ${22 * u}px` }}>
      <g data-clawd="prop">{els}</g>
    </svg>
  );
};

const Marker: React.FC<{ t: number; at: number; children: React.ReactNode }> = ({ t, at, children }) => {
  const k = ease((t - at) / 0.27);
  return <span style={{ backgroundImage: `linear-gradient(${RUST}, ${RUST})`, backgroundRepeat: "no-repeat", backgroundPosition: "0 100%", backgroundSize: `${k * 100}% 10px`, paddingBottom: 6 }}>{children}</span>;
};

const Board: React.FC<CustomProps> = ({ t, props: p }) => {
  if (t < p.at || (p.until !== undefined && t >= p.until)) return null;
  const G: any = { ...BOARD, ...(p.geo ?? {}) };
  const [X0, Y0, W, H] = G.box, FLOOR = G.floor, ANS_PIN = G.pin, fa = G.fa, fc = G.fc;
  const cards: any[] = p.cards ?? [];
  const big = ease((t - p.soAt) / (6 / 30));
  const cork: React.ReactNode[] = [];
  for (let i = 0; i < 140; i++) { const a = Math.sin(i * 91.7) * 43758.5, b = Math.sin(i * 12.9) * 9183.1; cork.push(<rect key={i} x={X0 + 20 + (a - Math.floor(a)) * (W - 40)} y={Y0 + 20 + (b - Math.floor(b)) * (H - 70)} width={5} height={4} fill="#A87440" opacity={0.55} />); }
  const flyCard = (i: number) => {
    const [cx, cy, cw, ch] = G.cards[i];
    const e = ease((t - p.pins[i] + 4 / 30) / (4 / 30));            // flies from his hands, lands ON the pin time
    const [hx, hy] = G.hand;
    return { x: hx + (cx - hx) * e, y: hy + (cy - hy) * e, s: 0.25 + 0.75 * e, e, cx, cy, cw, ch };
  };
  // the actor and his hat
  const a: Actor = p.actor;
  const pl = placeClawd(a.track, t, (q: any) => [q[0], q[1]]);
  const hatOn = (p.hat ?? []).some(([h0, h1]: number[]) => t >= h0 && t < h1);
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
      {/* the board */}
      <div style={{ position: "absolute", left: X0, top: Y0, width: W, height: H, borderRadius: 22, overflow: "hidden", background: "#C38A52", boxShadow: "inset 0 0 0 14px #6B4426, inset 0 0 0 18px #4E3019, 0 10px 30px rgba(0,0,0,0.3)" }}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: -X0, top: -Y0 }} shapeRendering="crispEdges">{cork}</svg>
        <div style={{ position: "absolute", left: 0, top: FLOOR - Y0, width: W, height: H - (FLOOR - Y0), background: "#6B4426", borderTop: "4px solid #8A5A34" }} />
      </div>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, opacity: 1 - 0.55 * big }}>
        {/* answer card */}
        {(() => {
          const [x, y, w, h] = G.answer, e = popT(t, p.withAt, 300, 15);
          return (
            <div style={{ position: "absolute", left: x, top: y, width: w, height: h, background: "#FFFFFF", borderRadius: 10, boxShadow: "4px 8px 14px rgba(0,0,0,0.35)", padding: `${40 * fa}px ${24 * fa}px 20px`, boxSizing: "border-box", transform: `rotate(-1.5deg) scale(${0.85 + 0.15 * e})`, opacity: clamp(e * 3) }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <IconTile logo="perplexity" size={48 * fa} radius={12 * fa} bg="#FFFFFF" border="2px #E3E6E3" set="boardans" />
                <div style={{ ...H9, fontSize: 36 * fa, color: INKP }}>Answer</div>
              </div>
              <div style={{ ...BODY, fontWeight: 500, fontSize: 40 * fa, lineHeight: 1.25, color: INKP, marginTop: 22 * fa }}>{p.answer.text}</div>
            </div>);
        })()}
        <Pin x={ANS_PIN[0]} y={ANS_PIN[1]} e={popT(t, p.withAt + 1 / 30, 320, 14)} />
        {/* red string, behind the cards' pins */}
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, zIndex: 2 }}>
          {cards.map((_, i) => {
            if (t < p.pins[i]) return null;
            const [cx, cy] = G.cards[i], sx = cx + 26, sy = cy + 22, k = ease((t - p.pins[i]) / (5 / 30));
            const ex = ANS_PIN[0], ey = ANS_PIN[1], mx = (sx + ex) / 2, my = Math.max(sy, ey) + 40;
            const len = 600;
            return <path key={i} d={`M${sx} ${sy} Q${mx} ${my} ${ex + 0} ${ey}`} fill="none" stroke={STRING} strokeWidth={5} strokeLinecap="round" strokeDasharray={len} strokeDashoffset={len * (1 - k)} style={{ filter: "drop-shadow(2px 3px 1px rgba(0,0,0,0.3))" }} />;
          })}
        </svg>
        {/* source cards (card 1 hides here once it has lifted off) */}
        {cards.map((c, i) => {
          if (t < p.pins[i] - 4 / 30) return null;
          const f = flyCard(i);
          if (i === 0 && big > 0.02) return null;
          return (
            <React.Fragment key={i}>
              <div style={{ position: "absolute", left: f.x, top: f.y, width: f.cw, height: f.ch, background: "#FFFFFF", borderRadius: 10, boxShadow: "4px 8px 14px rgba(0,0,0,0.35)", transform: `rotate(${[1.2, -1, 0.8][i]}deg) scale(${f.s})`, transformOrigin: "0 0", padding: `${26 * fc}px 20px 0 ${52 * fc}px`, boxSizing: "border-box" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{ width: 40 * fc, height: 40 * fc, borderRadius: 20 * fc, background: c.num === "+" ? "#9AA7A3" : PX, color: "#FFFFFF", ...H9, fontSize: 24 * fc, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{c.num}</div>
                  <div style={{ ...H9, fontSize: 36 * fc, color: INKP, whiteSpace: "nowrap" }}>{c.name}</div>
                </div>
                <div style={{ ...BODY, fontWeight: 500, fontSize: 34 * fc, color: "#33464B", whiteSpace: "nowrap", marginTop: 10 * fc }}>{c.title}</div>
              </div>
              {f.e >= 1 && <Pin x={f.cx + 26} y={f.cy + 22} e={popT(t, p.pins[i], 320, 14)} />}
            </React.Fragment>);
        })}
      </div>
      {/* source 1 lifted to the centre: the dated headline */}
      {big > 0.01 && (() => {
        const [sx, sy, sw, sh] = G.cards[0], [bx, by, bw, bh] = G.big, [, , dw, dh] = BOARD.big;
        const x = sx + (bx - sx) * big, y = sy + (by - sy) * big, w = sw + (bw - sw) * big, h = sh + (bh - sh) * big;
        const B = p.big;
        return (
          <div style={{ position: "absolute", left: x, top: y, width: w, height: h, background: "#FFFFFF", borderRadius: 14, boxShadow: `0 ${10 + 14 * big}px ${20 + 24 * big}px rgba(0,0,0,0.4)`, overflow: "hidden" }}>
            <div style={{ position: "absolute", left: 0, top: 0, width: dw, height: dh, transform: `scale(${w / dw})`, transformOrigin: "0 0", padding: "34px 44px", boxSizing: "border-box" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <div style={{ width: 46, height: 46, borderRadius: 23, background: PX, color: "#FFFFFF", ...H9, fontSize: 28, display: "flex", alignItems: "center", justifyContent: "center" }}>1</div>
                <div style={{ ...BODY, fontSize: 36, color: "#5A6A70" }}>{B.name}</div>
              </div>
              <div style={{ ...H9, fontSize: 62, lineHeight: 1.12, color: INKP, marginTop: 16, letterSpacing: -0.5 }}>{B.l1}<br /><Marker t={t} at={p.todayAt}>{B.l2}</Marker></div>
              <div style={{ ...BODY, fontWeight: 500, fontSize: 42, color: "#33464B", marginTop: 26 }}><Marker t={t} at={p.factsAt}>{B.sub}</Marker></div>
            </div>
          </div>);
      })()}
      {/* detective Clawd (unclipped; tools/clawd_bounds.py checks him) */}
      <ActorView a={a} t={t} toBox={(q: any) => [q[0], q[1]]} />
      {hatOn && pl.visible && <Hat x={pl.x} y={pl.y} u={(a.u ?? 6) * kLin(a.sc, t, 1)} pose={pl.pose} />}
    </div>
  );
};
export default Board;
