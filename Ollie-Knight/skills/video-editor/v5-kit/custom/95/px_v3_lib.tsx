// px_v3_lib (2026-12-11, px agent, reel 95 v3 "library run"): one beat, four scenes picked by props.scene.
//  run     (5b, screen) Perplexity Clawd sprints down the library on "look", pulls the glowing Perplexity book off the shelf
//          on "things" and holds it up; on "up" it opens (the rebuilt Perplexity window grows out of it next).
//  stack   (8c, split) the answer stands on the reading table; on "sources" three glowing books (aitop3, toolfitr, 8 more)
//          fly off the shelf and stack beside it, then a glow links the stack to the answer.
//  stamp   (9, split) the aitop3 book lies open: "this week" is underlined and a TODAY date stamp lands on "today's";
//          "Updated through the day" is underlined on "facts".
//  returns (10, split) he holds a dusty 2025 book, posts it into the RETURNS slot on "year's"; a new 2026 book glows on.
// props: scene, at, until?, box [x, y, w, h], floor, T {..} (seconds), actor (frame px), per scene data.
import React from "react";
import { CustomProps } from "../../src/Section";
import { ActorView, Actor } from "../_shared/actors";
import { placeClawd } from "../_shared/clawd";
import { IconTile } from "../_shared/icon";
import { R, H9, B6, PX, INKP, clamp, ease, easeIO, lerp, Marker, Stamp } from "./px_parts";

const WALL = "#0B5563", WOOD = "#7A5A3A", WOOD_D = "#5E3B20", COLS = ["#B5451B", "#3F7E8B", "#D9A441", "#8E3514", "#2D4552", "#C9BBAF", "#6E8B3D", "#D27A5E"];
const hash = (n: number) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

const Room: React.FC<{ box: number[]; floor: number; cases: [number, number, number][]; skip?: (ci: number, si: number, x: number) => boolean }> = ({ box, floor, cases, skip }) => {
  const [x0, y0, w, h] = box;
  const els: React.ReactNode[] = [];
  cases.forEach(([cx0, cx1, top], ci) => {
    els.push(R(cx0, top, cx1 - cx0, floor - top, WOOD_D, `c${ci}`), R(cx0, top, cx1 - cx0, 12, WOOD, `ct${ci}`));
    const rows = Math.floor((floor - top - 12) / 160);
    for (let si = 0; si < rows; si++) {
      const sy = top + 12 + si * 160;
      els.push(R(cx0 + 10, sy, cx1 - cx0 - 20, 150, "#3B2614", `b${ci}-${si}`), R(cx0, sy + 150, cx1 - cx0, 10, WOOD, `s${ci}-${si}`));
      let x = cx0 + 16, n = 0;
      while (x < cx1 - 40) {
        const bw = 26 + Math.floor(hash(ci * 97 + si * 13 + n) * 26), bh = 96 + Math.floor(hash(ci * 31 + si * 7 + n * 3) * 46);
        if (!(skip && skip(ci, si, x))) els.push(R(x, sy + 150 - bh, bw, bh, COLS[(ci * 5 + si * 3 + n) % COLS.length], `k${ci}-${si}-${n}`), R(x + 4, sy + 150 - bh + 14, bw - 8, 4, "rgba(255,255,255,0.35)", `l${ci}-${si}-${n}`));
        x += bw + 4; n++;
      }
    }
  });
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }} shapeRendering="crispEdges">
      <defs><clipPath id="pxv3clip"><rect x={x0} y={y0} width={w} height={h} rx={22} /></clipPath></defs>
      <g clipPath="url(#pxv3clip)">
        <rect x={x0} y={y0} width={w} height={h} fill={WALL} />
        {Array.from({ length: Math.ceil(w / 90) }).map((_, i) => <rect key={"d" + i} x={x0 + 45 + i * 90} y={y0 + 30} width={8} height={8} fill="#0A4651" />)}
        {els}
        <rect x={x0} y={floor} width={w} height={y0 + h - floor} fill="#8E3514" />
        <rect x={x0} y={floor} width={w} height={6} fill="#D0602F" />
      </g>
    </svg>
  );
};

/** a glowing book. spine: standing (w x h); flat: lying, spine towards us with a label */
const Book: React.FC<{ x: number; y: number; w: number; h: number; c?: string; glow?: number; label?: React.ReactNode; logo?: boolean; rot?: number; s?: number; dusty?: boolean }> =
  ({ x, y, w, h, c = PX, glow = 0, label, logo, rot = 0, s = 1, dusty }) => (
  <div data-clawd="prop" style={{ position: "absolute", left: x, top: y, width: w, height: h, background: c, borderRadius: 6, transform: `rotate(${rot}deg) scale(${s})`,
    boxShadow: `inset 0 -6px 0 rgba(0,0,0,0.25), inset 0 6px 0 rgba(255,255,255,0.2)${glow > 0 ? `, 0 0 ${30 * glow}px ${12 * glow}px rgba(255,214,120,${0.75 * glow})` : ""}`,
    display: "flex", alignItems: "center", justifyContent: "center", gap: 10, filter: dusty ? "grayscale(0.7) brightness(0.85)" : undefined }}>
    {logo && <IconTile logo="perplexity" size={Math.min(w, h) * 0.6} radius={8} bg="#FFFFFF" set="v3book" />}
    {label}
    {dusty && <svg width={w} height={h} style={{ position: "absolute", left: 0, top: 0 }}><path d={`M0 0 L${w * 0.35} ${h * 0.45} M${w * 0.12} 0 L${w * 0.2} ${h * 0.3} M0 ${h * 0.2} L${w * 0.3} ${h * 0.25}`} stroke="#E8E2DA" strokeWidth={2} opacity={0.8} /></svg>}
  </div>
);

const Run: React.FC<{ t: number; p: any }> = ({ t, p }) => {
  const { T } = p; const a: Actor = p.actor; const pl = placeClawd(a.track, t, (q: any) => [q[0], q[1]]); const u = a.u ?? 12;
  const [bx, by, bw, bh] = p.book;                            // the glowing book on its shelf
  const [ox, oy, ow, oh] = p.held;                            // held up over his head (the window grows from here)
  const k = easeIO((t - T.things) / 0.15), out = t >= T.things;
  const x = out ? lerp(bx, ox, k) : bx, y = out ? lerp(by, oy, k) : by, w = out ? lerp(bw, ow, k) : bw, h = out ? lerp(bh, oh, k) : bh;
  const glow = 0.6 + 0.4 * Math.sin(t * 9);
  return (
    <>
      <Room box={p.box} floor={p.floor} cases={p.cases} skip={(ci, si, xx) => ci === p.bookCase[0] && si === p.bookCase[1] && xx > bx - 40 && xx < bx + bw + 10} />
      <ActorView a={a} t={t} toBox={(q: any) => [q[0], q[1]]} />
      <Book x={x} y={y} w={w} h={h} glow={glow} logo rot={out ? (1 - k) * 0 : 0} />
    </>
  );
};

const Stack: React.FC<{ t: number; p: any }> = ({ t, p }) => {
  const { T } = p; const a: Actor = p.actor; const pl = placeClawd(a.track, t, (q: any) => [q[0], q[1]]);
  const [tx0, tx1, ty] = p.table;
  const [ax, ay, aw, ah] = p.answer;
  const done = t >= p.pins[2] + 0.15;
  const beam = ease((t - p.pins[2] - 0.12) / 0.2);
  return (
    <>
      <Room box={p.box} floor={p.floor} cases={p.cases} />
      {/* table */}
      <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }} shapeRendering="crispEdges">
        <rect x={tx0} y={ty} width={tx1 - tx0} height={22} fill={WOOD} /><rect x={tx0} y={ty} width={tx1 - tx0} height={5} fill="#A07850" />
        <rect x={tx0 + 30} y={ty + 22} width={20} height={p.floor - ty - 22} fill={WOOD_D} /><rect x={tx1 - 50} y={ty + 22} width={20} height={p.floor - ty - 22} fill={WOOD_D} />
      </svg>
      {/* the answer stands on the table */}
      <div style={{ position: "absolute", left: ax, top: ay, width: aw, height: ah, background: "#FFFFFF", borderRadius: 10, padding: "24px 22px", boxSizing: "border-box", boxShadow: `0 8px 0 rgba(0,0,0,0.25)${beam > 0 ? `, 0 0 ${40 * beam}px ${10 * beam}px rgba(255,214,120,0.7)` : ""}`,
        transform: `scale(${0.85 + 0.15 * ease((t - T.with) / 0.12)})`, opacity: clamp((t - T.with) / 0.05 + 0.01) }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}><IconTile logo="perplexity" size={48} radius={12} bg="#FFFFFF" border="2px #E3E6E3" set="v3ans" /><div style={{ ...H9, fontSize: 36, color: INKP }}>Answer</div></div>
        <div style={{ ...B6, fontWeight: 500, fontSize: 36, lineHeight: 1.25, color: INKP, marginTop: 14 }}>{p.answerText}</div>
      </div>
      {/* glow beam from the stack to the answer */}
      {beam > 0 && <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
        <path d={`M${p.stackX} ${ty - 3 * p.bookH} Q${(p.stackX + ax + aw) / 2} ${ay - 40} ${ax + aw - 20} ${ay + 40}`} fill="none" stroke="rgba(255,214,120,0.9)" strokeWidth={10} strokeLinecap="round"
          strokeDasharray={900} strokeDashoffset={900 * (1 - beam)} style={{ filter: "drop-shadow(0 0 10px rgba(255,214,120,0.9))" }} /></svg>}
      {/* three books fly from his claws to the stack */}
      {p.books.map((b: any, i: number) => {
        const at = p.pins[i]; if (t < at - 4 / 30) return null;
        const k = ease((t - at + 4 / 30) / (4 / 30));
        const sx = pl.x, sy = pl.y - 16 * (a.u ?? 6), tx = p.stackX, tyy = ty - (i + 1) * p.bookH;
        const x = lerp(sx, tx, k), y = lerp(sy, tyy + p.bookH / 2, k) - Math.sin(Math.PI * k) * 80;
        const g = done ? 0.5 + 0.3 * Math.sin(t * 9) : 0.8;
        return <Book key={i} x={x - p.bookW / 2} y={y - p.bookH / 2} w={p.bookW} h={p.bookH} c={b.c} glow={g} rot={k < 1 ? (1 - k) * 30 : [-2, 1.5, -1][i]} s={lerp(0.4, 1, k)}
          label={<div style={{ ...H9, fontSize: 34, color: "#FFFFFF", whiteSpace: "nowrap" }}>{b.name}</div>} />;
      })}
      <ActorView a={a} t={t} toBox={(q: any) => [q[0], q[1]]} />
    </>
  );
};

const StampScene: React.FC<{ t: number; p: any }> = ({ t, p }) => {
  const { T } = p; const a: Actor = p.actor; const B = p.big;
  const [x0, y0, w, h] = p.open;
  const op = ease((t - T.so) / 0.18);
  return (
    <>
      <Room box={p.box} floor={p.floor} cases={p.cases} />
      <div style={{ position: "absolute", left: x0, top: y0, width: w, height: h, transform: `scaleX(${0.2 + 0.8 * op})`, opacity: clamp(op * 3) }}>
        <div style={{ position: "absolute", left: -14, top: -10, width: w + 28, height: h + 24, background: PX, borderRadius: 14 }} />
        <div style={{ position: "absolute", left: 0, top: 0, width: w / 2 - 4, height: h, background: "#F5F1EA", borderRadius: "10px 2px 2px 10px", padding: "30px 30px", boxSizing: "border-box" }}>
          <div style={{ ...B6, fontSize: 34, color: "#5A6A70" }}>{B.name}</div>
          <div style={{ ...H9, fontSize: 56, lineHeight: 1.1, color: INKP, marginTop: 10 }}>{B.l1a}<br />{B.l1b}<br /><Marker t={t} at={T.today}>{B.l2}</Marker></div>
        </div>
        <div style={{ position: "absolute", left: w / 2 + 4, top: 0, width: w / 2 - 4, height: h, background: "#F5F1EA", borderRadius: "2px 10px 10px 2px", padding: "40px 30px", boxSizing: "border-box" }}>
          <div style={{ ...B6, fontWeight: 500, fontSize: 42, lineHeight: 1.25, color: "#33464B" }}><Marker t={t} at={T.facts}>{B.sub}</Marker></div>
        </div>
        <div style={{ position: "absolute", left: w / 2 - 6, top: 0, width: 12, height: h, background: "linear-gradient(90deg, rgba(0,0,0,0.05), rgba(0,0,0,0.25), rgba(0,0,0,0.05))" }} />
      </div>
      <Stamp t={t} at={T.today} x={p.stampXY[0]} y={p.stampXY[1]} text="TODAY" size={58} rot={-8} />
      <ActorView a={a} t={t} toBox={(q: any) => [q[0], q[1]]} />
    </>
  );
};

const Returns: React.FC<{ t: number; p: any }> = ({ t, p }) => {
  const { T } = p; const a: Actor = p.actor; const pl = placeClawd(a.track, t, (q: any) => [q[0], q[1]]); const u = a.u ?? 7;
  const [sx, sy, sw, sh] = p.slot;
  const head = [pl.x, pl.y - 20 * u + pl.pose.dy * u];
  const k = easeIO((t - T.years) / 0.2), thrown = t >= T.years;
  const bx = thrown ? lerp(head[0], sx + sw / 2, k) : head[0], by = thrown ? lerp(head[1], sy + sh / 2, k) - Math.sin(Math.PI * k) * 120 : head[1];
  const nb = ease((t - T.years - 0.3) / 0.12);
  return (
    <>
      <Room box={p.box} floor={p.floor} cases={p.cases} />
      <div style={{ position: "absolute", left: sx - 20, top: sy - 70, width: sw + 40, height: sh + 90, background: "#C9A227", borderRadius: 10, boxShadow: "0 6px 0 #8A6D12" }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 8, textAlign: "center", ...H9, fontSize: 36, color: INKP, textTransform: "uppercase" }}>Returns</div>
        <div style={{ position: "absolute", left: 20, top: 70, width: sw, height: sh, background: "#0B1A20", borderRadius: 6 }} />
      </div>
      {(!thrown || k < 1) && <Book x={bx - 90} y={by - 34} w={180} h={68} c="#8A8F8C" dusty rot={thrown ? k * 90 : Math.sin(t * 5) * 3} s={thrown ? 1 - 0.5 * k : 1}
        label={<div style={{ ...H9, fontSize: 32, color: "#FFFFFF" }}>2025</div>} />}
      {thrown && k >= 1 && t < T.years + 0.45 && <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>{[0, 1, 2, 3].map((i) => { const c = (t - T.years - 0.2) / 0.25;
        return <rect key={i} x={sx + sw / 2 + (i - 1.5) * 30 * (1 + c)} y={sy - 10 - c * 40 - (i % 2) * 14} width={14} height={14} fill="#C9C2B8" opacity={1 - c} />; })}</svg>}
      {nb > 0 && <Book x={p.newBook[0]} y={p.newBook[1]} w={180} h={68} c={PX} glow={0.6 + 0.3 * Math.sin(t * 9)} s={0.4 + 0.6 * nb} label={<div style={{ ...H9, fontSize: 32, color: "#FFFFFF" }}>2026</div>} />}
      <ActorView a={a} t={t} toBox={(q: any) => [q[0], q[1]]} />
    </>
  );
};

const PxV3Lib: React.FC<CustomProps> = ({ t, props: p }) => {
  if (t < p.at || (p.until !== undefined && t >= p.until)) return null;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
      {p.scene === "run" && <Run t={t} p={p} />}
      {p.scene === "stack" && <Stack t={t} p={p} />}
      {p.scene === "stamp" && <StampScene t={t} p={p} />}
      {p.scene === "returns" && <Returns t={t} p={p} />}
    </div>
  );
};
export default PxV3Lib;
