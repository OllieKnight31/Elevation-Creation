// cr_plug (2026-12-11, fix1211, s09 agent): row 33 to 34, "It plugs Claude into your Chrome you already use".
// A clean, CENTRED rebuilt Chrome window (custom/95/cr_win.tsx, the staged run's three real tabs). In its body: the Claude
// tile, a cable, a socket and the Chrome tile. Electrician Clawd (hard hat, Chrome DevTools MCP badge) holds the plug, shoves
// it into the socket on "plugs"; on "Claude" sparks fly, power runs along the cable and the status flips NOT CONNECTED to
// CLAUDE CONNECTED (he fistpumps: the cause). On "Chrome" the tabs pulse one by one; on "use" he hoorays.
// props: at, plugAt, conAt, chromeAt, useAt, x?, y?, w?, h?
import React from "react";
import { interpolate } from "remotion";
import { CustomProps } from "../../src/Section";
import { HEAVY, INK, RUST, EMBER, TEAL_D, popT, punch } from "../../kit";
import { IconTile } from "../_shared/icon";
import { presentAt } from "../_shared/rebuiltwin";
import { ClawdSprite, Dust, placeClawd, P, Seg } from "../_shared/clawd";
import { CrWin, CrTab, clamp, easeK } from "./cr_win";

export const CR_TABS: CrTab[] = [{ title: "Wikipedia", icon: "wiki" }, { title: "GitHub", icon: "github" }, { title: "Web form", icon: "globe" }];
// geometry per layout: "split" (the split panel) or "screen" (fix full1211: the face drops out and the scene fills the
// whole safe area, Clawd at u 14, nothing important at x > 945 below y 1160)
export const plugGeo = (layout: string) => {
  if (layout === "screen") {
    const U = 14, W = 880, FLOOR = 860, TILE = 230, SW = 200, SH = 240;
    const SOCK = { x: W - 50 - TILE + 15, w: SW, y: FLOOR - SH, h: SH };
    return { U, X: 60, Y: 236, W, H: 1100, tabH: 96, bar: 84, tabFont: 40, FLOOR, TILE, claude: [50, 260], chrome: [W - 50 - TILE, 260], SOCK, SLOT_Y: SOCK.y + SH / 2,
      pill: { top: 60, h: 120, font: 44, tile: 74 }, IN: 40, wireDown: true };
  }
  const U = 8, W = 840, FLOOR = 362, TILE = 130;
  const SOCK = { x: W - 50 - TILE - 16 - 130, w: 130, y: FLOOR - 150, h: 150 };
  return { U, X: 120, Y: 262, W, H: 520, tabH: 64, bar: 60, tabFont: 28, FLOOR, TILE, claude: [50, FLOOR - TILE], chrome: [W - 50 - TILE, FLOOR - TILE], SOCK, SLOT_Y: SOCK.y + 75,
    pill: { top: 44, h: 100, font: 42, tile: 60 }, IN: 30, wireDown: false };
};

// the plug, side on: block body with a cord stub on the left and two prongs pointing right; (x, y) = prong tips centre
export const Plug: React.FC<{ x: number; y: number; glow: number; U: number }> = ({ x, y, glow, U }) => (
  <svg data-clawd="prop" data-clawd-id="plug" width={14 * U} height={10 * U} viewBox="0 0 14 10" shapeRendering="crispEdges"
    style={{ position: "absolute", left: x - 14 * U, top: y - 5 * U, overflow: "visible" }}>
    <rect x="0" y="4" width="3" height="2" fill="#2B3A40" />
    <rect x="3" y="1" width="7" height="8" fill={INK} /><rect x="3" y="1" width="7" height="1" fill="#FFFFFF" /><rect x="3" y="8" width="7" height="1" fill="#C9C2B8" />
    <rect x="5" y="3" width="3" height="4" fill={glow > 0 ? EMBER : "#C9C2B8"} opacity={glow > 0 ? 0.5 + 0.5 * glow : 1} />
    <rect x="10" y="2.5" width="4" height="1.5" fill="#9AA3A6" /><rect x="10" y="6" width="4" height="1.5" fill="#9AA3A6" />
  </svg>
);

const CrPlug: React.FC<CustomProps> = ({ t, props: p, panel }) => {
  const at: number = p.at, plugAt: number = p.plugAt, conAt: number = p.conAt, chromeAt: number = p.chromeAt, useAt: number = p.useAt;
  const G = plugGeo(p.layout ?? (panel?.mode === "screen" ? "screen" : "split"));
  const { U, X, Y, W, H, tabH, bar, FLOOR, TILE, SOCK, SLOT_Y, IN } = G, top = tabH + bar;
  const con = t >= conAt;
  const en = presentAt(t, at, undefined, { x: X, y: Y, w: W, h: H });
  // Clawd: feet in body px; the plug sits in his right claw, prong tips HAND px right of his feet centre
  const HAND = 23.2 * U;
  const xA = SOCK.x + IN - HAND - 50, xB = SOCK.x + IN - HAND;
  const track: Seg[] = [
    { t0: at, t1: plugAt - 0.13, kind: "hold", to: [xA, FLOOR], mood: "strain", emote: "sweat" },
    { t0: plugAt - 0.13, t1: plugAt, kind: "run", from: [xA, FLOOR], to: [xB, FLOOR], dir: 1, mood: "strain" },
    { t0: plugAt, t1: conAt, kind: "hold", to: [xB, FLOOR], pose: "press", mood: "wide" },
    { t0: conAt, t1: useAt, kind: "hold", to: [xB, FLOOR], pose: "fistpump", dir: 1, mood: "excited" },
    { t0: useAt, t1: useAt + 2, kind: "hold", to: [xB, FLOOR], pose: "fistpump", dir: -1, mood: "excited", emote: "sparkles" },
    { t0: conAt, t1: conAt + 0.4, kind: "fx", emote: "exclaim" },
  ];
  const toBox = (q: P): [number, number] => [X + q[0], Y + top + q[1]];
  const pl = placeClawd(track, t, toBox);
  if (t < plugAt) { pl.pose.armL = "fwd"; pl.pose.armR = "fwd"; }
  // the plug: in his claw until it seats, then stays in the socket
  const seated = t >= plugAt;
  const plugTipX = seated ? SOCK.x + IN : pl.x - X + HAND, plugY = SLOT_Y;
  const glow = con ? 0.5 + 0.5 * Math.abs(Math.sin((t - conAt) * 7)) : 0;
  // cable from the Claude tile's right edge, sagging to the floor, into the back of the plug
  const px = plugTipX - 14 * U;
  const cable = G.wireDown
    ? `M ${G.claude[0] + TILE / 2} ${G.claude[1] + TILE} C ${G.claude[0] + TILE / 2} ${FLOOR - 120}, ${px - 200} ${FLOOR + 10}, ${px} ${plugY}`
    : `M ${G.claude[0] + TILE} ${G.claude[1] + TILE / 2} C ${G.claude[0] + TILE + 60} ${G.claude[1] + TILE / 2 + 70}, ${px - 90} ${FLOOR + 4}, ${px} ${plugY}`;
  const pulse = con ? (t - conAt) / 0.35 : -1;
  const sE = con ? popT(t, conAt, 320, 13) : 0;
  const spark = clamp((t - plugAt) / 0.3);
  const tabLit = (k: number) => { const a = chromeAt + k * 3 / 30; return t >= a && t < a + 0.45 ? 1 - (t - a) / 0.45 : 0; };
  const bounce = t >= useAt ? 1 + 0.03 * Math.max(0, 1 - (t - useAt) / 0.3) * Math.sin((t - useAt) * 30) : 1;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
      <CrWin t={t} x={X} y={Y} w={W} h={H} at={at} tabs={CR_TABS} active={1} lit={tabLit} url="github.com/heygen-com/hyperframes" conAt={conAt} tabH={tabH} bar={bar} tabFont={G.tabFont}>
        {(g) => (
          <div style={{ position: "absolute", left: 0, top: 0, width: g.w, height: g.bodyH, background: "#FFFFFF" }}>
            {/* the status: NOT CONNECTED flips to CLAUDE CONNECTED on "Claude" */}
            <div style={{ position: "absolute", left: 0, right: 0, top: G.pill.top, display: "flex", justifyContent: "center" }}>
              {!con ? (
                <div style={{ height: G.pill.h, borderRadius: G.pill.h / 2, background: "#EEF2F1", display: "flex", alignItems: "center", gap: 20, padding: "0 40px" }}>
                  <div style={{ width: 22, height: 22, borderRadius: 11, background: "#9AA3A6" }} />
                  <div style={{ ...HEAVY, fontSize: G.pill.font, color: "#7D898D", letterSpacing: 0.5 }}>NOT CONNECTED</div>
                </div>
              ) : (
                <div style={{ height: G.pill.h, borderRadius: G.pill.h / 2, background: RUST, display: "flex", alignItems: "center", gap: 18, padding: "0 34px 0 18px",
                  transform: `scale(${interpolate(sE, [0, 1], [0.7, 1]) * punch(t, conAt, 1.08) * bounce})`, boxShadow: `0 0 0 ${8 * (1 - clamp((t - conAt) / 0.4))}px rgba(244,124,74,0.45)` }}>
                  <IconTile logo="claude" size={G.pill.tile} radius={G.pill.tile / 2} bg={INK} set="crstatus" />
                  <div style={{ ...HEAVY, fontSize: G.pill.font, color: INK, letterSpacing: 0.5, whiteSpace: "nowrap" }}>CLAUDE CONNECTED</div>
                </div>
              )}
            </div>
            {/* Claude tile, cable, socket, Chrome tile on one floor line */}
            <IconTile logo="claude" size={TILE} radius={26} bg="#F3EEE6" set="crends" style={{ position: "absolute", left: G.claude[0], top: G.claude[1], boxShadow: con ? `0 0 0 ${4 + 3 * glow}px ${EMBER}` : "inset 0 0 0 2px #E3DDD3" }} />
            <IconTile logo="chrome" size={TILE} radius={26} bg="#F3EEE6" set="crends" style={{ position: "absolute", left: G.chrome[0], top: G.chrome[1], boxShadow: con ? `0 0 0 ${4 + 3 * glow}px ${EMBER}` : "inset 0 0 0 2px #E3DDD3" }} />
            <svg width={g.w} height={g.bodyH} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
              <path d={cable} fill="none" stroke="#2B3A40" strokeWidth={U * 1.6} strokeLinecap="round" />
              <path d={cable} fill="none" stroke={con ? EMBER : "#C9C2B8"} strokeWidth={U} strokeLinecap="round" />
              {pulse >= 0 && [0, 0.33, 0.66].map((o, k) => {
                const ph = (pulse + o) % 1;
                return <path key={k} d={cable} pathLength={100} fill="none" stroke="#FFF3E8" strokeWidth={U} strokeLinecap="round" strokeDasharray="6 94" strokeDashoffset={-ph * 100} />;
              })}
              {/* socket: a plate with two slots on its left face, wired to the Chrome tile */}
              {G.wireDown
                ? <rect x={SOCK.x + SOCK.w / 2 - U * 0.8} y={G.chrome[1] + TILE} width={U * 1.6} height={SOCK.y - G.chrome[1] - TILE} fill="#2B3A40" />
                : <rect x={SOCK.x + SOCK.w} y={SLOT_Y - 6} width={G.chrome[0] - SOCK.x - SOCK.w} height={12} fill="#2B3A40" />}
              <rect x={SOCK.x} y={SOCK.y} width={SOCK.w} height={SOCK.h} rx={16} fill="#E9E4DC" stroke="#2B3A40" strokeWidth={4} />
              <rect x={SOCK.x - 2} y={SLOT_Y - 2.6 * U} width={IN + 10} height={1.8 * U} fill="#2B3A40" /><rect x={SOCK.x - 2} y={SLOT_Y + 0.8 * U} width={IN + 10} height={1.8 * U} fill="#2B3A40" />
              <circle cx={SOCK.x + SOCK.w - 3 * U} cy={SOCK.y + 3.2 * U} r={1.5 * U} fill={con ? EMBER : "#9AA3A6"} />
            </svg>
          </div>
        )}
      </CrWin>
      {/* actors over the window, unclipped (tools/clawd_bounds.py keeps them inside the panel) */}
      {t >= at && (
        <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: en.tr, transformOrigin: en.origin, opacity: en.op }}>
          <Plug x={X + plugTipX} y={Y + top + plugY} glow={glow} U={U} />
          {spark > 0 && spark < 1 && (() => {
            const R = 4 * U + 14 * U * (1 - Math.pow(1 - spark, 3)), sx = X + SOCK.x + 10, sy = Y + top + SLOT_Y;
            return <div style={{ position: "absolute", left: sx - R, top: sy - R, width: 2 * R, height: 2 * R, borderRadius: "50%", border: `7px solid ${EMBER}`, background: "rgba(244,124,74,0.18)", opacity: 1 - spark, boxSizing: "border-box" }} />;
          })()}
          <Dust track={track} t={t} toBox={toBox} u={U} />
          {pl.visible && <ClawdSprite x={pl.x} y={pl.y} gy={pl.gy} air={pl.air} u={U} pose={pl.pose} uniform="chrome" id="elec" />}
        </div>
      )}
    </div>
  );
};
export default CrPlug;
