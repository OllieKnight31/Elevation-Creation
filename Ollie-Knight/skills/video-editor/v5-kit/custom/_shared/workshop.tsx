// The Workshop (2026-12-11, clawdled1211; GRAMMAR part 2, World A): Clawd's pixel home for ideas and casting. A card in the
// panel box (split: x 50, y 240, 980 x 590) with a TEAL pegboard wall, a socket rail of 5 numbered sockets, a TEAL_D shelf
// for the lineup, a door at the left (the only way in or out) and RUST plank floor. Everything is drawn in FRAME px so the
// actor tracks (custom/_shared/actors.tsx) are frame px too. All of it is a pure function of t.
//
// props: at, until?, box [x, y, w, h] (default split), sign? {at?, until?} (the real Claude mark + CLAUDE),
//   sockets?: [{logo, fill?: [[t, 0|1]], dim?: [[t, v]], plug?: {id, at, until?}}] (5), numbersAt? (numbers pen-tick in, 2 f apart),
//   shelf?: bool (default true), door?: [[t, 0|1]] (opens / shuts over 3 f), actors: Actor[], props: Prop[], rise? (window rises 3 f),
//   punch? {at, to} (whole card punch-in), dimWall? [[t, v]]
// Prop kinds (frame px, anchored bottom centre unless noted): keyboard {x, y, taps[]}, globe {x, y}, crane {x, top, reach [[t, v]],
//   hand [[t, 0|1]] (closed), crate? {until}}, crate {x, y, at, openAt?, until?}, engine {x, y, riseAt, onAt, logo}, calendar {x, y,
//   from, to, tearAt, gone?}, bin {x, y, lidAt?}, booklet {x, y, at, openAt?, closeAt?, title, pages [[t]], sticker? {at, text}},
//   plate {x, y, card {src, crop, sw, sh, w}, liftAt?}, tray {x, y, shutAt?}, sparkle {x, y, at}, poof {x, y, at}, label {x, y, text, at, size}
import React from "react";
import { Img, interpolate, staticFile } from "remotion";
import { CustomProps } from "../../src/Section";
import { HEAVY, INK, RUST, EMBER, TEAL, TEAL_D, popT, lin } from "../../kit";
import { Book, Engine, PixelBox } from "./clawd";
import { Actors, Actor, kLin, kStep } from "./actors";
import { IconTile, SvgIconTile, IconGlyph } from "./icon";

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ease = (p: number) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
export const WS = { split: [50, 240, 980, 590] as [number, number, number, number], slots: [160, 330, 500, 670, 840] };
export const wsGeom = (box = WS.split) => {
  const [x0, y0, w, h] = box;
  return { x0, y0, w, h, ground: y0 + h - 44, socketY: y0 + 90, shelfY: y0 + 280, door: [x0 + 12, y0 + 320, x0 + 102, y0 + h - 44] as number[] };
};

// ---------- the room ----------
const Room: React.FC<{ t: number; p: any; g: ReturnType<typeof wsGeom> }> = ({ t, p, g }) => {
  const { x0, y0, w, h, ground } = g;
  const dots: React.ReactNode[] = [];
  for (let yy = y0 + 45; yy < ground - 10; yy += 90) for (let xx = x0 + 45; xx < x0 + w; xx += 90) dots.push(<rect key={`${xx}-${yy}`} x={xx - 4} y={yy - 4} width={8} height={8} fill={TEAL_D} opacity={0.35} />);
  const planks: React.ReactNode[] = [];
  for (let i = 0, xx = x0; xx < x0 + w; i++, xx += 140) planks.push(<rect key={"pk" + i} x={xx + (i % 2 ? 70 : 0)} y={ground + 6} width={6} height={38} fill="#8E3514" />);
  const dw = kLin(p.dimWall, t, 0);
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }} shapeRendering="crispEdges">
      <rect x={x0} y={y0} width={w} height={h} fill={TEAL} />
      {dots}
      <rect x={x0} y={ground - 14} width={w} height={14} fill="#0A4651" />
      <rect x={x0} y={ground} width={w} height={44} fill={RUST} />
      <rect x={x0} y={ground} width={w} height={6} fill="#D0602F" />
      <rect x={x0} y={ground + 24} width={w} height={4} fill="#8E3514" />
      {planks}
      {dw > 0 && <rect x={x0} y={y0} width={w} height={h} fill={TEAL_D} opacity={dw} />}
    </svg>
  );
};

const SK = 80, PL = 62;   // socket and plate size (fix1211: one size for every socket)
const Sockets: React.FC<{ t: number; p: any; g: ReturnType<typeof wsGeom> }> = ({ t, p, g }) => {
  const S: any[] = p.sockets ?? [];
  if (!S.length) return null;
  const xs: number[] = p.slots ?? WS.slots;
  return (
    <>
      {S.map((s, i) => {
        const x = xs[i], y = g.socketY, fill = kStep(s.fill, t, 0), dim = kLin(s.dim, t, 0);
        const nAt = p.numbersAt !== undefined ? p.numbersAt + i * 2 / 30 : undefined;
        const nE = nAt === undefined ? 1 : t < nAt ? 0 : clamp((t - nAt) / 0.07);
        const onAt = (s.fill ?? []).filter((k: number[]) => k[1] && t >= k[0]).reduce((m: number, k: number[]) => Math.max(m, k[0]), -9);
        const fE = fill ? (onAt < -1 ? 1 : popT(t, onAt, 320, 14)) : 0;
        return (
          // fix1211: every socket is SK x SK on the same rail; the plate is an IconTile (normalised glyph, centred on its alpha box)
          <div key={i} style={{ position: "absolute", left: x - SK / 2, top: y - SK / 2, width: SK, height: SK }}>
            <div style={{ position: "absolute", inset: 0, background: TEAL_D, borderRadius: 12, border: fill ? `3px solid ${INK}` : `3px dashed rgba(245,247,246,0.45)`, boxSizing: "border-box", opacity: 1 - dim * 0.6 }}>
              {!fill && <><div style={{ position: "absolute", left: SK / 2 - 13 - 3, top: SK / 2 - 9 - 3, width: 6, height: 18, background: "rgba(245,247,246,0.35)" }} /><div style={{ position: "absolute", left: SK / 2 + 7 - 3, top: SK / 2 - 9 - 3, width: 6, height: 18, background: "rgba(245,247,246,0.35)" }} /></>}
            </div>
            {fill ? <IconTile logo={s.logo} size={PL} radius={9} bg={INK} set="socket" style={{ position: "absolute", left: (SK - PL) / 2, top: (SK - PL) / 2, transform: `scale(${interpolate(fE, [0, 1], [0.4, 1])})`, opacity: 1 - dim * 0.7 }} /> : null}
            {nE > 0 && <div style={{ position: "absolute", left: 0, width: SK, top: -46, textAlign: "center", ...HEAVY, fontSize: 36, lineHeight: "40px", color: INK, opacity: nE, transform: `scale(${0.6 + 0.4 * nE})` }}>{i + 1}</div>}
          </div>
        );
      })}
    </>
  );
};

const Shelf: React.FC<{ g: ReturnType<typeof wsGeom> }> = ({ g }) => (
  <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }} shapeRendering="crispEdges">
    <rect x={90} y={g.shelfY} width={820} height={8} fill={TEAL_D} />
    <rect x={90} y={g.shelfY + 8} width={820} height={4} fill="#07252C" opacity={0.6} />
    {[130, 870].map((xx) => <rect key={xx} x={xx - 4} y={g.shelfY + 8} width={8} height={26} fill={TEAL_D} />)}
  </svg>
);

const Door: React.FC<{ t: number; p: any; g: ReturnType<typeof wsGeom> }> = ({ t, p, g }) => {
  const [a, b, c, d] = g.door;
  // openness: step keys eased over 0.1 s
  const ks: [number, number][] = p.door ?? [[0, 0]];
  let o = ks[0][1];
  for (let i = 0; i < ks.length; i++) if (t >= ks[i][0]) { const prev = i ? ks[i - 1][1] : ks[0][1]; o = prev + (ks[i][1] - prev) * ease(clamp((t - ks[i][0]) / 0.1)); }
  const W = c - a, H = d - b;
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }} shapeRendering="crispEdges">
      <rect x={a - 6} y={b - 6} width={W + 12} height={H + 6} fill={TEAL_D} />
      <rect x={a} y={b} width={W} height={H} fill="#06151A" />
      {/* the door leaf swings open toward the room: its width shrinks to a thin edge */}
      <rect x={a} y={b} width={Math.max(8, W * (1 - o))} height={H} fill="#7A4A2A" />
      {o < 0.7 && <><rect x={a + 10} y={b + 14} width={Math.max(0, W * (1 - o) - 20)} height={H * 0.38} fill="#8E5A34" /><rect x={a + 10} y={b + H * 0.5} width={Math.max(0, W * (1 - o) - 20)} height={H * 0.38} fill="#8E5A34" />
        <rect x={a + W * (1 - o) - 18} y={b + H * 0.48} width={8} height={10} fill="#C9A227" /></>}
    </svg>
  );
};

const Sign: React.FC<{ t: number; s: any }> = ({ t, s }) => {
  if ((s.at !== undefined && t < s.at) || (s.until !== undefined && t >= s.until)) return null;
  const x = s.x ?? 540, y = s.y ?? 560;
  return (
    <div style={{ position: "absolute", left: x - 150, top: y - 34, width: 300, height: 68, background: TEAL_D, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", gap: 14, boxShadow: "0 6px 0 #07252C" }}>
      <IconGlyph logo="claude" size={44} />
      <div style={{ ...HEAVY, color: INK, fontSize: 38, letterSpacing: 1 }}>CLAUDE</div>
    </div>
  );
};

// ---------- props ----------
const R = (x: number, y: number, w: number, h: number, f: string, k?: string, op?: number) => <rect key={k} x={x} y={y} width={w} height={h} fill={f} opacity={op} />;
export const WsProp: React.FC<{ q: any; t: number }> = ({ q, t }) => {
  if ((q.at !== undefined && t < q.at) || (q.until !== undefined && t >= q.until)) return null;
  const u = q.u ?? 6;
  switch (q.kind) {
    case "book": return <Book x={q.x} y={q.y} u={u} open={kLin(q.open, t, 0)} tear={kLin(q.tear, t, 0)} torn={q.tornAt !== undefined && t >= q.tornAt} logo={q.logo} />;
    case "engine": return <Engine x={q.x} y={q.y} u={u} rise={q.riseAt === undefined ? 1 : ease(clamp((t - q.riseAt) / (q.riseDur ?? 0.3)))} on={q.onAt !== undefined && t >= q.onAt ? t - q.onAt : -1} logo={q.logo} />;
    case "keyboard": {
      const hit = (q.taps ?? []).reduce((m: number, a: number) => (t >= a && t < a + 0.08 ? Math.floor(a * 97) % 6 : m), -1);
      const bob = Math.sin(t * 5) * 0.4;
      return <PixelBox x={q.x} y={q.y + bob * u} w={24} h={7} u={u}>{R(0, 0, 24, 7, "#2B3A40")}{R(0, 6, 24, 1, "#1A262B")}
        {[0, 1, 2, 3, 4, 5].map((i) => R(1 + i * 4, 1, 3, 2, hit === i ? EMBER : INK, "k" + i))}{[0, 1, 2, 3, 4].map((i) => R(3 + i * 4, 4, 3, 2, INK, "j" + i))}</PixelBox>;
    }
    case "globe": return <PixelBox x={q.x} y={q.y} w={8} h={9} u={u}>{R(2, 0, 4, 1, "#2E9AD0")}{R(1, 1, 6, 5, "#2E9AD0")}{R(2, 6, 4, 1, "#2E9AD0")}{R(2, 2, 2, 2, "#4CB050")}{R(4, 4, 2, 1, "#4CB050")}{R(3, 7, 2, 1, "#5A6A70")}{R(1, 8, 6, 1, "#5A6A70")}</PixelBox>;
    case "crane": {
      // a pixel crane arm lowered from a socket (top = socket bottom), a giant hand at its end holding the crate until `crate.until`
      const reach = kLin(q.reach, t, 0), len = (q.len ?? 260) * reach, x = q.x, top = q.top;
      const closed = kStep(q.hand, t, 1), holding = q.crate && t < q.crate.until;
      return (
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", pointerEvents: "none" }} shapeRendering="crispEdges"><g data-clawd="prop">
          <rect x={x - 6} y={top} width={12} height={len} fill="#9AA3A6" />
          {[...Array(Math.max(0, Math.floor(len / 24)))].map((_, i) => <rect key={i} x={x - 6} y={top + i * 24 + 10} width={12} height={4} fill="#5A6A70" />)}
          <g transform={`translate(${x} ${top + len})`}>
            <rect x={-34} y={0} width={68} height={22} fill={INK} /><rect x={-34} y={18} width={68} height={4} fill="#C9C2B8" />
            <rect x={-40} y={20} width={14} height={closed ? 30 : 18} fill={INK} /><rect x={26} y={20} width={14} height={closed ? 30 : 18} fill={INK} />
            <SvgIconTile logo={q.logo ?? "perplexity"} x={-8} y={2} s={16} set="crane" />
            {holding && <g transform="translate(-40 34)">{R(0, 0, 80, 56, "#8A5A34")}{R(0, 0, 80, 4, "#A8744A")}{R(0, 18, 80, 4, "#5E3B20")}{R(0, 38, 80, 4, "#5E3B20")}{R(8, 4, 4, 52, "#5E3B20")}{R(68, 4, 4, 52, "#5E3B20")}</g>}
          </g></g>
        </svg>
      );
    }
    case "crate": {
      const o = q.openAt !== undefined ? clamp((t - q.openAt) / 0.2) : 0;
      return <PixelBox x={q.x} y={q.y} w={20} h={16} u={u}>
        {R(0, 2, 20, 14, "#8A5A34")}{R(0, 6, 20, 1, "#5E3B20")}{R(0, 11, 20, 1, "#5E3B20")}{R(2, 2, 1, 14, "#5E3B20")}{R(17, 2, 1, 14, "#5E3B20")}
        <g transform={`translate(0 ${2 - 9 * o}) rotate(${-50 * o} 0 0)`}>{R(0, -2, 20, 2, "#A8744A")}</g>
      </PixelBox>;
    }
    case "calendar": {
      // a tear-off wall calendar: the top sheet (`from`) is torn off at tearAt, revealing `to`; 22 x 22 units
      const torn = q.tearAt !== undefined && t >= q.tearAt, lift = q.tearAt !== undefined ? clamp((t - (q.tearAt - 0.12)) / 0.12) : 0;
      const sheet = (txt: string, dy: number, rot: number, k: string) => (
        <g key={k} transform={`translate(0 ${dy}) rotate(${rot} 2 4)`}>{R(1, 3, 20, 18, "#F5F1EA")}{R(1, 3, 20, 5, RUST)}
          <text x={11} y={16.5} textAnchor="middle" style={{ ...HEAVY, fontSize: 6.2 }} fill={TEAL_D}>{txt.split(" ")[0]}</text>
          <text x={11} y={20.3} textAnchor="middle" style={{ ...HEAVY, fontSize: 3.6 }} fill={TEAL_D}>{txt.split(" ")[1] ?? ""}</text></g>);
      return <PixelBox x={q.x} y={q.y} w={22} h={22} u={u}>
        {R(0, 2, 22, 20, "#2B3A40")}{R(5, 0, 2, 4, "#9AA3A6")}{R(15, 0, 2, 4, "#9AA3A6")}
        {sheet(q.to, 0, 0, "under")}
        {!torn && sheet(q.from, -2 * lift, -8 * lift, "top")}
      </PixelBox>;
    }
    case "bin": {
      const hit = q.hitAt !== undefined && t >= q.hitAt && t < q.hitAt + 0.2 ? Math.sin((t - q.hitAt) * 60) * 0.6 : 0;
      return <PixelBox x={q.x + hit * u} y={q.y} w={14} h={16} u={u}>{R(0, 0, 14, 2, "#5A6A70")}{R(1, 2, 12, 14, "#2B3A40")}{[3, 6, 9].map((xx) => R(xx + 1, 4, 1, 10, "#1A262B", "s" + xx))}</PixelBox>;
    }
    case "booklet": {
      const o = q.openAt !== undefined ? clamp((t - q.openAt) / 0.12) : 1;
      const shut = q.closeAt !== undefined ? clamp((t - q.closeAt) / 0.1) : 0;
      const pages = (q.pages ?? []).filter((a: number) => t >= a).length;
      const st = q.sticker && t >= q.sticker.at ? q.sticker : null;
      const sp = st ? clamp((t - st.at) / 0.034) : 0;
      const W = q.w ?? 300, H = q.h ?? 190, x = q.x - W / 2, y = q.y - H;
      const spread = 1 - shut;   // open: two pages side by side; closed: the cover alone
      return (
        <div data-clawd="prop" style={{ position: "absolute", left: x, top: y, width: W, height: H, transform: `scale(${0.6 + 0.4 * o})`, transformOrigin: "50% 100%", opacity: o }}>
          {spread > 0.02 && <div style={{ position: "absolute", left: W / 2 - (W / 2) * spread, top: 20, width: W * spread, height: H - 20, background: "#F5F1EA", borderRadius: 6, boxShadow: "0 8px 0 #8E3514", overflow: "hidden" }}>
            {[...Array(Math.min(5, pages))].map((_, k) => <div key={k} style={{ position: "absolute", left: 10 + k * 7, top: 14 + k * 5, width: W * spread * 0.42, height: H - 60, background: "#FFFFFF", border: "2px solid #C9BBAF", borderRadius: 4 }} />)}
            <div style={{ position: "absolute", left: "50%", top: 0, width: 4, height: "100%", background: "#C9BBAF" }} />
          </div>}
          {shut > 0 && <div style={{ position: "absolute", left: W * 0.2, top: 0, width: W * 0.6, height: H, background: INK, borderRadius: 8, borderLeft: `14px solid ${RUST}`, boxShadow: "0 8px 0 #07252C", transform: `scaleX(${shut})`, transformOrigin: "50% 50%", display: "flex", alignItems: "center", justifyContent: "center", padding: 12, boxSizing: "border-box" }}>
            <div style={{ ...HEAVY, fontSize: q.titleSize ?? 34, lineHeight: 0.98, color: TEAL_D, textAlign: "center" }}>{q.title ?? ""}</div>
          </div>}
          {st && <div style={{ position: "absolute", left: W - 70, top: -40, ...HEAVY, fontSize: 54, color: INK, background: RUST, padding: "4px 18px 8px", borderRadius: 12, transform: `rotate(-8deg) scale(${sp < 1 ? 1.1 * sp : 1})`, boxShadow: "0 6px 0 #7A2E12" }}>{st.text}</div>}
        </div>
      );
    }
    case "plate": {
      // a big pixel dinner plate (INK with a TEAL rim) holding a card cut from a REAL frame until liftAt
      const c = q.card, on = q.liftAt === undefined || t < q.liftAt;
      const W = q.w ?? 420;
      return (
        <>
          <svg data-clawd="prop" width={W} height={70} viewBox={`0 0 ${W} 70`} style={{ position: "absolute", left: q.x - W / 2, top: q.y - 70 }}>
            <ellipse cx={W / 2} cy={40} rx={W / 2 - 4} ry={26} fill={TEAL} /><ellipse cx={W / 2} cy={38} rx={W / 2 - 30} ry={17} fill={INK} /><ellipse cx={W / 2} cy={62} rx={W / 2 - 40} ry={6} fill="#000" opacity={0.25} />
          </svg>
          {on && c && (() => { const [kx, ky, kw, kh] = c.crop, sc = c.w / kw; return (
            <div data-clawd="prop" style={{ position: "absolute", left: q.x - c.w / 2, top: q.y - 46 - kh * sc, width: c.w, height: kh * sc, overflow: "hidden", borderRadius: 8, background: "#fff", border: `3px solid ${EMBER}`, boxShadow: "0 10px 20px rgba(0,0,0,0.35)" }}>
              <Img src={staticFile(c.src)} style={{ position: "absolute", left: -kx * sc, top: -ky * sc, width: (c.sw ?? 2560) * sc, height: (c.sh ?? 1600) * sc }} />
            </div>); })()}
        </>
      );
    }
    case "tray": {
      const s = q.shutAt !== undefined ? clamp((t - q.shutAt) / 0.12) : 0;
      return <PixelBox x={q.x} y={q.y} w={24} h={16} u={u}>{R(0, 6, 24, 10, "#2B3A40")}{R(1, 7, 22, 3, "#1A262B")}{R(2, 11, 20, 1, "#5A6A70")}
        <g transform={`translate(0 ${-6 + 6 * s})`}>{R(-1, 6, 26 * s, 2, "#9AA3A6")}</g>{s >= 1 && R(9, 12, 6, 2, EMBER)}</PixelBox>;
    }
    case "sparkle": {
      const c = (t - q.at) / 0.4; if (c > 1) return null;
      return <PixelBox x={q.x} y={q.y} w={9} h={9} u={u}>{[[4, 0, 1, 9], [0, 4, 9, 1], [2, 2, 1, 1], [6, 2, 1, 1], [2, 6, 1, 1], [6, 6, 1, 1]].map(([a, b, cc, d], k) => R(a, b, cc, d, k < 2 ? INK : EMBER, "s" + k, 1 - c))}</PixelBox>;
    }
    case "poof": {
      const c = (t - q.at) / 0.3; if (c > 1 || c < 0) return null;
      return <PixelBox x={q.x} y={q.y} w={12} h={12} u={u}>{[0, 1, 2, 3, 4, 5].map((k) => { const a = k * Math.PI / 3, r = 1 + 4 * c, sz = 2.5 * (1 - c * 0.6);
        return R(6 + Math.cos(a) * r - sz / 2, 6 + Math.sin(a) * r - sz / 2, sz, sz, "#C9C2B8", "p" + k, 1 - c); })}</PixelBox>;
    }
    case "label": {
      const e = popT(t, q.at ?? 0, 320, 15);
      return <div style={{ position: "absolute", left: q.x, top: q.y, transform: `translate(-50%,-50%) scale(${interpolate(e, [0, 1], [0.6, 1]) * (q.punchAt !== undefined && t >= q.punchAt ? 1 + 0.12 * Math.max(0, 1 - (t - q.punchAt) / 0.15) : 1)})`, ...HEAVY, fontSize: q.size ?? 84, color: INK, whiteSpace: "nowrap", textShadow: "0 6px 0 rgba(11,26,32,0.6)" }}>{q.text}</div>;
    }
  }
  return null;
};

export const WorkshopView: React.FC<{ t: number; p: any; extra?: React.ReactNode }> = ({ t, p, extra }) => {
  const g = wsGeom(p.box ?? WS.split);
  const rise = p.rise ? ease(clamp((t - (p.at ?? 0)) / 0.1)) : 1;
  const pu = p.punch ? 1 + ((p.punch.to ?? 1.1) - 1) * ease(clamp((t - p.punch.at) / 0.18)) : 1;
  const props: any[] = p.props ?? [];
  const back = props.filter((q) => q.layer === "back"), front = props.filter((q) => q.layer !== "back");
  // cables from filled sockets to the actor wearing that socket's uniform
  const S: any[] = p.sockets || [];
  const xs: number[] = p.slots ?? WS.slots;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: `translateY(${(1 - rise) * 40}px) scale(${pu})`, transformOrigin: `${g.x0 + g.w / 2}px ${g.y0 + g.h / 2}px`, opacity: rise }}>
      <div style={{ position: "absolute", left: g.x0, top: g.y0, width: g.w, height: g.h, borderRadius: 22, overflow: "hidden", boxShadow: "0 10px 30px rgba(0,0,0,0.25)" }}>
        <div style={{ position: "absolute", left: -g.x0, top: -g.y0, width: 1080, height: 1920 }}>
          <Room t={t} p={p} g={g} />
          {p.sign && <Sign t={t} s={p.sign} />}
          {p.sockets !== false && <Sockets t={t} p={p} g={g} />}
          {p.shelf !== false && <Shelf g={g} />}
          {p.door !== false && <Door t={t} p={p} g={g} />}
          {S.map((s, i) => {
            const pl = s.plug; if (!pl || t < pl.at || (pl.until !== undefined && t >= pl.until)) return null;
            const k = clamp((t - pl.at) / 0.1), x = xs[i], y0 = g.socketY + 35, y1 = pl.y ?? g.shelfY - 60;
            return <svg key={"c" + i} width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}><path data-clawd="prop" d={`M ${x} ${y0} L ${x} ${y0 + (y1 - y0) * k}`} stroke="#2B3A40" strokeWidth={8} fill="none" /></svg>;
          })}
          {back.map((q, k) => <WsProp key={"b" + k} q={q} t={t} />)}
        </div>
      </div>
      {/* actors and front props are NOT clipped by the card: tools/clawd_bounds.py proves they stay inside it */}
      {front.map((q, k) => <WsProp key={"f" + k} q={q} t={t} />)}
      <Actors actors={(p.actors ?? []) as Actor[]} t={t} />
      {extra}
    </div>
  );
};

const Workshop: React.FC<CustomProps> = ({ t, props }) => <WorkshopView t={t} p={props} />;
export default Workshop;
