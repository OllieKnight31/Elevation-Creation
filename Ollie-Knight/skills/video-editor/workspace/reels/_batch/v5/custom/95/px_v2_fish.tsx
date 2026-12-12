// px_v2_fish (2026-12-11, px agent, reel 95 v2 "fishing for answers"): one beat, four scenes picked by props.scene.
//  cast      (5b, screen) Perplexity Clawd on the pier casts into a sea of pages on "look"; the bobber dips on "things"; he
//            heaves and a page is reeled up out of the water on "up" (the rebuilt Perplexity window grows from it next).
//  stringer  (8c, split) a drying pole: the Perplexity answer hangs on the left; on "sources" he hangs three caught fish,
//            each tagged with a real source (aitop3, toolfitr, 8 more).
//  bigfish   (9, screen) he hauls up the aitop3 fish; its tag is the real headline; "this week" is underlined on "today's",
//            "Updated through the day" on "facts".
//  throwback (10, split) he holds a bony old fish tagged DEC 2025, throws it back on "year's" (splash); a fresh DEC 2026
//            fish leaps out onto the deck.
// props: scene, at, until?, box [x, y, w, h] (frame px), times {...} (seconds), actor (Clawd, frame px), plus per scene data.
import React from "react";
import { CustomProps } from "../../src/Section";
import { ActorView, Actor } from "../_shared/actors";
import { placeClawd } from "../_shared/clawd";
import { IconTile } from "../_shared/icon";
import { R, H9, B6, PX, INKP, clamp, ease, easeIO, lerp, Rod, Bobber, Fish, Splash, Marker } from "./px_parts";

const SKY = "#0B5563", SEA = "#0A4651", WAVE = "#1F6B78", PLANK = "#B5451B", PLANK_D = "#8E3514";

const Backdrop: React.FC<{ box: number[]; seaY: number; deck: [number, number, number]; t: number }> = ({ box, seaY, deck, t }) => {
  const [x0, y0, w, h] = box;
  const waves: React.ReactNode[] = [];
  for (let j = 0; j < 7; j++) for (let i = 0; i < 9; i++) {
    const wx = x0 + ((i * 130 + j * 61 + t * 40 * (j % 2 ? 1 : -1)) % (w + 120)) - 60, wy = seaY + 26 + j * ((y0 + h - seaY) / 7);
    if (wy < y0 + h - 8) waves.push(<rect key={`${i}-${j}`} x={wx} y={wy} width={46} height={6} fill={WAVE} />);
  }
  const [dx0, dx1, dy] = deck;
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }} shapeRendering="crispEdges">
      <defs><clipPath id="pxv2clip"><rect x={x0} y={y0} width={w} height={h} rx={22} /></clipPath></defs>
      <g clipPath="url(#pxv2clip)">
        <rect x={x0} y={y0} width={w} height={h} fill={SKY} />
        {[0, 1, 2].map((i) => <rect key={"c" + i} x={x0 + 120 + i * 320 + ((t * 12) % 60)} y={y0 + 60 + (i % 2) * 50} width={150} height={22} fill="#2E7180" />)}
        <rect x={x0} y={seaY} width={w} height={y0 + h - seaY} fill={SEA} />
        <rect x={x0} y={seaY} width={w} height={6} fill="#3F8E9B" />
        {waves}
        {dx1 > dx0 && <>
          {[0, 1, 2, 3].map((i) => <rect key={"p" + i} x={dx0 + 30 + i * ((dx1 - dx0 - 60) / 3) - 10} y={dy} width={20} height={y0 + h - dy} fill={PLANK_D} />)}
          <rect x={dx0} y={dy} width={dx1 - dx0} height={26} fill={PLANK} />
          <rect x={dx0} y={dy} width={dx1 - dx0} height={5} fill="#D0602F" />
          {Array.from({ length: Math.floor((dx1 - dx0) / 70) }).map((_, i) => <rect key={"k" + i} x={dx0 + 70 * i + 34} y={dy + 5} width={4} height={21} fill={PLANK_D} />)}
        </>}
      </g>
    </svg>
  );
};

const Pages: React.FC<{ t: number; xs: [number, number]; ys: [number, number]; n: number; u: number }> = ({ t, xs, ys, n, u }) => (
  <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }} shapeRendering="crispEdges">
    {Array.from({ length: n }).map((_, i) => {
      const a = Math.sin(i * 12.9898) * 43758.5453, b = Math.sin(i * 78.233) * 12345.678;
      const x = lerp(xs[0], xs[1], a - Math.floor(a)), y = lerp(ys[0], ys[1], b - Math.floor(b)) + Math.sin(t * 3 + i) * u * 1.2;
      return <g key={i} transform={`translate(${x} ${y}) rotate(${(i % 5 - 2) * 6})`} opacity={0.92}>
        {R(-7 * u, -5 * u, 14 * u, 10 * u, "#F5F1EA")}{R(-7 * u, 4 * u, 14 * u, u, "#C9BBAF")}{R(-5 * u, -3 * u, 10 * u, u * 0.7, "#C9BBAF")}{R(-5 * u, -1 * u, 8 * u, u * 0.7, "#C9BBAF")}{R(-5 * u, 1 * u, 9 * u, u * 0.7, "#C9BBAF")}
      </g>;
    })}
  </svg>
);

const useClawd = (a: Actor, t: number) => placeClawd(a.track, t, (q: any) => [q[0], q[1]]);

const Cast: React.FC<{ t: number; p: any }> = ({ t, p }) => {
  const { box, T } = p; const [x0, y0, w, h] = box; const seaY = p.seaY, deck: [number, number, number] = p.deck;
  const a: Actor = p.actor; const pl = useClawd(a, t); const u = a.u ?? 12;
  const [bx, by] = p.bob;                                   // where the bobber lands
  const tip = [pl.x + 25 * u, pl.y - 28 * u];
  const castK = easeIO((t - T.look) / 0.17);
  let lx = lerp(tip[0], bx, castK), ly = lerp(tip[1], by, castK) - Math.sin(Math.PI * castK) * 160;
  if (t >= T.things) ly = by + 4 * (t < T.things + 0.1 ? Math.sin((t - T.things) * 60) * 3 : 3);
  const [px0, py0, pw, ph] = p.page;                         // the hooked page's final rect
  const rise = easeIO((t - T.things - 0.04) / (T.up - 3 / 30 - T.things - 0.04));
  const pageOn = t >= T.things + 0.04;
  const pcx = lerp(bx, px0 + pw / 2, rise), pcy = lerp(by, py0 + ph / 2, rise), ps = lerp(0.35, 1, rise);
  if (pageOn) { lx = pcx; ly = pcy - ph * ps / 2; }
  return (
    <>
      <Backdrop box={box} seaY={seaY} deck={deck} t={t} />
      <Pages t={t} xs={[x0 + 420, x0 + w - 90]} ys={[seaY + 40, y0 + h - 70]} n={12} u={5} />
      <Splash t={t} at={T.look + 0.17} x={bx} y={by + 10} u={5} />
      <Splash t={t} at={T.things} x={bx} y={by + 10} u={6} />
      {t >= T.look && !pageOn && <Bobber x={lx} y={ly} u={5} />}
      {pageOn && <div data-clawd="prop" style={{ position: "absolute", left: pcx - pw / 2, top: pcy - ph / 2, width: pw, height: ph, background: "#F5F1EA", borderRadius: 6, transform: `scale(${ps}) rotate(${(1 - rise) * -14}deg)`, boxShadow: "0 8px 0 rgba(0,0,0,0.25)", overflow: "hidden" }}>
        <div style={{ position: "absolute", left: 14, top: 14, display: "flex", alignItems: "center", gap: 10 }}><IconTile logo="perplexity" size={40} radius={10} bg="#FFFFFF" set="v2page" /><div style={{ ...H9, fontSize: 30, color: INKP }}>perplexity</div></div>
        {[0, 1, 2].map((i) => <div key={i} style={{ position: "absolute", left: 14, top: 72 + i * 20, width: pw - 28 - i * 30, height: 8, background: "#C9BBAF", borderRadius: 4 }} />)}
      </div>}
      <ActorView a={a} t={t} toBox={(q: any) => [q[0], q[1]]} />
      {t >= T.look - 0.2 && <Rod x={pl.x} y={pl.y} u={u} dy={pl.pose.dy} lx={lx} ly={ly} sag={t < T.things ? 0.5 : 0} bend={t >= T.things ? 0.8 : 0} />}
    </>
  );
};

const Stringer: React.FC<{ t: number; p: any }> = ({ t, p }) => {
  const { box, T } = p; const a: Actor = p.actor; const pl = useClawd(a, t);
  const poleY = p.poleY, fish: any[] = p.fish;
  return (
    <>
      <Backdrop box={box} seaY={p.seaY} deck={p.deck} t={t} />
      {/* the pole and its posts */}
      <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }} shapeRendering="crispEdges">
        <rect x={p.poleX[0]} y={poleY - 8} width={p.poleX[1] - p.poleX[0]} height={16} fill="#7A5A3A" />
        <rect x={p.poleX[0]} y={poleY - 8} width={p.poleX[1] - p.poleX[0]} height={4} fill="#A07850" />
        {[p.poleX[0] + 10, p.poleX[1] - 26].map((x, i) => <rect key={i} x={x} y={poleY} width={16} height={p.deck[2] - poleY} fill="#5E3B20" />)}
      </svg>
      {/* the answer, hanging from the pole */}
      {(() => { const [x, y, w, h] = p.answer, e = ease((t - T.with) / 0.15);
        return <>
          <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}><path d={`M${x + 40} ${poleY} L${x + 40} ${y + 10} M${x + w - 40} ${poleY} L${x + w - 40} ${y + 10}`} stroke="#E8DFD2" strokeWidth={4} /></svg>
          <div style={{ position: "absolute", left: x, top: y, width: w, height: h, background: "#FFFFFF", borderRadius: 12, boxShadow: "0 8px 0 rgba(0,0,0,0.25)", padding: "26px 24px", boxSizing: "border-box", transform: `rotate(${Math.sin(t * 2.2) * 1.2}deg) translateY(${(1 - e) * -60}px)`, opacity: clamp(e * 3), transformOrigin: "50% 0" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}><IconTile logo="perplexity" size={48} radius={12} bg="#FFFFFF" border="2px #E3E6E3" set="v2ans" /><div style={{ ...H9, fontSize: 36, color: INKP }}>Answer</div></div>
            <div style={{ ...B6, fontWeight: 500, fontSize: 36, lineHeight: 1.25, color: INKP, marginTop: 16 }}>{p.answerText}</div>
          </div>
        </>; })()}
      {/* the caught fish: each flies up from his claws and hangs on its pin time */}
      {fish.map((fi, i) => {
        const at = p.pins[i]; if (t < at - 4 / 30) return null;
        const k = ease((t - at + 4 / 30) / (4 / 30));
        const [cx, top] = fi.hang, fw = p.fishW, fh = p.fishH;            // fish hangs head down: fw wide, fh tall on screen
        const hx = pl.x, hy = pl.y - 16 * (a.u ?? 6);
        const x = lerp(hx, cx, k), y = lerp(hy, top + fh / 2, k), s = lerp(0.3, 1, k), sw = k >= 1 ? Math.sin((t - at) * 7) * 4 * Math.exp(-(t - at) * 2) : 0;
        return <React.Fragment key={i}>
          {k >= 1 && <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}><path d={`M${cx} ${poleY} L${cx} ${top + 6}`} stroke="#E8DFD2" strokeWidth={4} /></svg>}
          <div style={{ position: "absolute", left: x - fw / 2, top: y - fh / 2, width: fw, height: fh, transform: `scale(${s}) rotate(${sw}deg)`, transformOrigin: "50% 0" }}>
            <div style={{ position: "absolute", left: (fw - fh) / 2, top: (fh - fw) / 2, width: fh, height: fw, transform: "rotate(-90deg)" }}>
              <Fish x={0} y={0} w={fh} h={fw} c={fi.c} />
            </div>
            <div style={{ position: "absolute", left: 8, right: 8, top: fh * 0.36, height: 92, background: "#FFFFFF", borderRadius: 10, boxShadow: "0 4px 0 rgba(0,0,0,0.25)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
              <div style={{ width: 34, height: 34, borderRadius: 17, background: fi.num === "+" ? "#9AA7A3" : PX, color: "#FFFFFF", ...H9, fontSize: 22, display: "flex", alignItems: "center", justifyContent: "center" }}>{fi.num}</div>
              <div style={{ ...H9, fontSize: 34, color: INKP, whiteSpace: "nowrap" }}>{fi.name}</div>
            </div>
          </div>
        </React.Fragment>;
      })}
      <ActorView a={a} t={t} toBox={(q: any) => [q[0], q[1]]} />
    </>
  );
};

const BigFish: React.FC<{ t: number; p: any }> = ({ t, p }) => {
  const { box, T } = p; const a: Actor = p.actor; const pl = useClawd(a, t); const B = p.big;
  const [fx, fy, fw, fh] = p.fish;
  const up = ease((t - T.so) / 0.2);
  const bob = Math.sin(t * 4) * 6;
  return (
    <>
      <Backdrop box={box} seaY={p.seaY} deck={p.deck} t={t} />
      <Fish x={fx} y={fy + (1 - up) * 190 + bob} w={fw} h={fh} c="#3F7E8B" rot={-3} tag={p.tag}>
        <div style={{ ...B6, fontSize: 38, color: "#5A6A70" }}>{B.name}</div>
        <div style={{ ...H9, fontSize: 60, lineHeight: 1.1, color: INKP, marginTop: 6 }}>{B.l1}<br /><Marker t={t} at={T.today}>{B.l2}</Marker></div>
        <div style={{ ...B6, fontWeight: 500, fontSize: 42, color: "#33464B", marginTop: 18 }}><Marker t={t} at={T.facts}>{B.sub}</Marker></div>
      </Fish>
      <ActorView a={a} t={t} toBox={(q: any) => [q[0], q[1]]} />
    </>
  );
};

const Throwback: React.FC<{ t: number; p: any }> = ({ t, p }) => {
  const { box, T } = p; const a: Actor = p.actor; const pl = useClawd(a, t); const u = a.u ?? 7;
  const head = [pl.x, pl.y - 20 * u + pl.pose.dy * u];
  const thrown = t >= T.years;
  const k = easeIO((t - T.years) / 0.2);
  const [sx, sy] = p.splash;
  const ox = thrown ? lerp(head[0], sx, k) : head[0], oy = thrown ? lerp(head[1], sy, k) - Math.sin(Math.PI * k) * 160 : head[1];
  const fresh = (t - T.years - 0.22) / 0.26;
  const [lx, ly] = p.land;
  const fxp = lerp(sx, lx, easeIO(fresh)), fyp = lerp(sy, ly, easeIO(fresh)) - Math.sin(Math.PI * clamp(fresh)) * 180;
  const FW = 280, FH = 150;
  const tag = (txt: string, c: string) => <div style={{ position: "absolute", left: 40, top: 30, width: 200, height: 90, background: "#FFFFFF", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", ...H9, fontSize: 36, color: c, lineHeight: 1, textAlign: "center", boxShadow: "0 3px 0 rgba(0,0,0,0.25)" }}>{txt}</div>;
  return (
    <>
      <Backdrop box={box} seaY={p.seaY} deck={p.deck} t={t} />
      {(!thrown || k < 1) && <div data-clawd="prop" style={{ position: "absolute", left: ox - FW / 2, top: oy - FH / 2, width: FW, height: FH, transform: `rotate(${thrown ? k * 220 : Math.sin(t * 6) * 4}deg) scale(${thrown ? 1 - 0.6 * k * k : 1})` }}>
        <Fish x={0} y={0} w={FW} h={FH} bony />{tag("DEC 2025", "#5A6A70")}</div>}
      <Splash t={t} at={T.years + 0.2} x={sx} y={sy + 10} u={6} />
      {fresh > 0 && <div data-clawd="prop" style={{ position: "absolute", left: fxp - FW / 2, top: fyp - FH / 2, width: FW, height: FH, transform: `rotate(${fresh < 1 ? -20 + 20 * clamp(fresh) : Math.sin(t * 14) * 5}deg)` }}>
        <Fish x={0} y={0} w={FW} h={FH} c="#D9531E" />{tag("DEC 2026", "#B5451B")}</div>}
      <ActorView a={a} t={t} toBox={(q: any) => [q[0], q[1]]} />
    </>
  );
};

const PxV2Fish: React.FC<CustomProps> = ({ t, props: p }) => {
  if (t < p.at || (p.until !== undefined && t >= p.until)) return null;
  const S = p.scene;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
      {S === "cast" && <Cast t={t} p={p} />}
      {S === "stringer" && <Stringer t={t} p={p} />}
      {S === "bigfish" && <BigFish t={t} p={p} />}
      {S === "throwback" && <Throwback t={t} p={p} />}
    </div>
  );
};
export default PxV2Fish;
