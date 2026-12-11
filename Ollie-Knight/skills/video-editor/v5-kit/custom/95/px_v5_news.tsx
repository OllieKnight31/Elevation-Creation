// px_v5_news (2026-12-11, px agent, reel 95 v5 "breaking news", own word-play): one beat, four scenes (props.scene).
//  studio   (5b, screen) anchor Clawd with a microphone in a news studio; BREAKING slides in on "look", the wall screen
//           switches on to Perplexity on "things"; on "up" the rebuilt Perplexity window grows out of the wall screen.
//  panel    (8c) the answer is the main feed; on "sources" three correspondent feeds (aitop3, toolfitr, 8 more) cut in,
//           each linked to the answer; an optional ticker runs the answer's names.
//  paper    (9, screen) today's paper: the aitop3 headline; "this week" is underlined on "today's", "Updated through
//           the day" on "facts".
//  oldpaper (10, screen) a yellowed DEC 2025 paper; he grabs it on "last", screws it up and bins it on "year's"; the
//           DEC 2026 edition slides in.
// props: scene, at, until?, box [x, y, w, h], floor, T {..} (seconds), actor (frame px), per scene data.
import React from "react";
import { CustomProps } from "../../src/Section";
import { ActorView, Actor } from "../_shared/actors";
import { placeClawd } from "../_shared/clawd";
import { IconTile } from "../_shared/icon";
import { R, H9, B6, PX, INKP, clamp, ease, easeIO, lerp, Marker } from "./px_parts";

const BG = "#16262C", BG2 = "#0B1A20", RED = "#D2232A";

const Studio: React.FC<{ box: number[]; floor: number; t: number }> = ({ box, floor, t }) => {
  const [x0, y0, w, h] = box;
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }} shapeRendering="crispEdges">
      <defs><clipPath id="pxv5clip"><rect x={x0} y={y0} width={w} height={h} rx={22} /></clipPath></defs>
      <g clipPath="url(#pxv5clip)">
        <rect x={x0} y={y0} width={w} height={h} fill={BG} />
        {Array.from({ length: Math.ceil(w / 60) }).map((_, i) => <rect key={i} x={x0 + i * 60} y={y0} width={2} height={floor - y0} fill="#1E333A" />)}
        <rect x={x0} y={floor} width={w} height={y0 + h - floor} fill={BG2} />
        <rect x={x0} y={floor} width={w} height={6} fill="#B5451B" />
      </g>
    </svg>
  );
};

/** hand mic in his leading claw */
const Mic: React.FC<{ a: Actor; t: number }> = ({ a, t }) => {
  const pl = placeClawd(a.track, t, (q: any) => [q[0], q[1]]); const u = a.u ?? 12;
  const x = pl.x + 11 * u, y = pl.y - 7 * u + pl.pose.dy * u;
  return <svg data-clawd="prop" width={6 * u} height={10 * u} viewBox="0 0 6 10" shapeRendering="crispEdges" style={{ position: "absolute", left: x - 3 * u, top: y - 8 * u }}>
    {R(1, 0, 4, 4, "#2B3A40")}{R(1, 0, 4, 1, "#5A6A70")}{R(2, 4, 2, 6, "#0B1A20")}{R(1, 4, 4, 1, RED)}</svg>;
};

const StudioScene: React.FC<{ t: number; p: any }> = ({ t, p }) => {
  const { T } = p; const a: Actor = p.actor;
  const [sx, sy, sw, sh] = p.screen;
  const on = t >= T.things, br = ease((t - T.look) / 0.12);
  const flick = on && t < T.things + 0.08 ? (Math.floor(t * 60) % 2 ? 0.3 : 1) : 1;
  return (
    <>
      <Studio box={p.box} floor={p.floor} t={t} />
      <div style={{ position: "absolute", left: sx - 16, top: sy - 16, width: sw + 32, height: sh + 32, background: "#2B3A40", borderRadius: 18, boxShadow: "0 10px 0 #0B1A20" }} />
      <div style={{ position: "absolute", left: sx, top: sy, width: sw, height: sh, background: on ? "#FCFCF9" : "#0B1A20", borderRadius: 8, overflow: "hidden", opacity: flick }}>
        {on && <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", gap: 22 }}>
          <IconTile logo="perplexity" size={110} radius={26} bg="#FFFFFF" border="2px #E3E6E3" set="v5wall" /><div style={{ ...H9, fontSize: 92, color: INKP }}>perplexity</div></div>}
      </div>
      {br > 0 && <div style={{ position: "absolute", left: sx - 16, top: sy + sh - 30, height: 92, width: (sw + 32) * br, background: RED, borderRadius: 10, overflow: "hidden", display: "flex", alignItems: "center", paddingLeft: 28, boxSizing: "border-box", boxShadow: "0 6px 0 #7A1015" }}>
        <div style={{ ...H9, fontSize: 60, color: "#FFFFFF", textTransform: "uppercase", letterSpacing: 2, whiteSpace: "nowrap" }}>Breaking</div></div>}
      {/* the desk */}
      <div style={{ position: "absolute", left: p.desk[0], top: p.desk[1], width: p.desk[2], height: p.floor - p.desk[1], background: "#B5451B", borderRadius: "14px 14px 0 0", boxShadow: "inset 0 10px 0 #D0602F", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <IconTile logo="perplexity" size={96} radius={22} bg="#FFFFFF" set="v5desk" />
      </div>
      <ActorView a={a} t={t} toBox={(q: any) => [q[0], q[1]]} />
      <Mic a={a} t={t} />
    </>
  );
};

const Panel: React.FC<{ t: number; p: any }> = ({ t, p }) => {
  const { T } = p; const a: Actor = p.actor; const fs = p.fs ?? 1;
  const [mx, my, mw, mh] = p.main;
  const me = ease((t - T.with) / 0.12);
  return (
    <>
      <Studio box={p.box} floor={p.floor} t={t} />
      <div style={{ position: "absolute", left: mx, top: my, width: mw, height: mh, background: "#FFFFFF", borderRadius: 12, overflow: "hidden", boxShadow: "0 0 0 6px #2B3A40", transform: `scale(${0.9 + 0.1 * me})`, opacity: clamp(me * 3) }}>
        <div style={{ padding: `${26 * fs}px ${24 * fs}px` }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}><IconTile logo="perplexity" size={48 * fs} radius={12 * fs} bg="#FFFFFF" border="2px #E3E6E3" set="v5ans" /><div style={{ ...H9, fontSize: 36 * fs, color: INKP }}>Answer</div></div>
          <div style={{ ...B6, fontWeight: 500, fontSize: 36 * fs, lineHeight: 1.25, color: INKP, marginTop: 14 * fs }}>{p.answerText}</div>
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 52 * fs, background: RED, display: "flex", alignItems: "center", paddingLeft: 20, ...H9, fontSize: 30 * fs, color: "#FFFFFF", textTransform: "uppercase" }}>Live</div>
      </div>
      <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
        {p.feeds.map((fd: any, i: number) => { const at = p.pins[i]; if (t < at) return null; const k = ease((t - at) / (5 / 30)); const [x, y, , h] = fd.box;
          return <path key={i} d={`M${x} ${y + h / 2} L${lerp(x, mx + mw, k)} ${lerp(y + h / 2, my + mh / 2, k)}`} stroke="#F47C4A" strokeWidth={5} strokeDasharray="14 10" />; })}
      </svg>
      {p.feeds.map((fd: any, i: number) => {
        const at = p.pins[i]; if (t < at - 2 / 30) return null;
        const k = ease((t - at + 2 / 30) / (3 / 30)); const [x, y, w, h] = fd.box;
        return <div key={i} style={{ position: "absolute", left: x, top: y, width: w, height: h, background: "#20323A", borderRadius: 10, overflow: "hidden", boxShadow: "0 0 0 5px #2B3A40", transform: `scaleY(${k})`, opacity: k }}>
          <div style={{ position: "absolute", left: 18, top: 14, display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ width: 44 * fs, height: 44 * fs, borderRadius: 22 * fs, background: fd.num === "+" ? "#9AA7A3" : PX, color: "#FFFFFF", ...H9, fontSize: 26 * fs, display: "flex", alignItems: "center", justifyContent: "center" }}>{fd.num}</div>
            <div style={{ ...H9, fontSize: 38 * fs, color: "#FFFFFF", whiteSpace: "nowrap" }}>{fd.name}</div>
          </div>
          <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 50 * fs, background: "#F5F7F6", display: "flex", alignItems: "center", paddingLeft: 18, ...B6, fontSize: 34 * fs, color: INKP, whiteSpace: "nowrap" }}>{fd.title}</div>
        </div>;
      })}
      {p.ticker && t >= p.pins[2] && <div style={{ position: "absolute", left: p.ticker[0], top: p.ticker[1], width: p.ticker[2], height: 64, background: "#F5F7F6", overflow: "hidden", borderRadius: 8 }}>
        <div style={{ position: "absolute", left: p.ticker[2] - (t - p.pins[2]) * 900, top: 8, ...H9, fontSize: 40, color: INKP, whiteSpace: "nowrap" }}>{p.tickerText}</div></div>}
      <ActorView a={a} t={t} toBox={(q: any) => [q[0], q[1]]} />
      <Mic a={a} t={t} />
    </>
  );
};

const Paper: React.FC<{ t: number; p: any }> = ({ t, p }) => {
  const { T } = p; const a: Actor = p.actor; const B = p.big;
  const [x, y, w, h] = p.paper;
  const e = ease((t - T.so) / 0.18);
  return (
    <>
      <Studio box={p.box} floor={p.floor} t={t} />
      <div style={{ position: "absolute", left: x, top: y, width: w, height: h, background: "#F5F1EA", borderRadius: 6, boxShadow: "0 14px 30px rgba(0,0,0,0.45)", padding: "30px 40px", boxSizing: "border-box",
        transform: `translateY(${(1 - e) * 400}px) rotate(${(1 - e) * 8 - 1}deg)`, opacity: clamp(e * 3) }}>
        <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", borderBottom: "6px solid #13343B", paddingBottom: 10 }}>
          <div style={{ fontFamily: "Georgia, serif", fontWeight: 700, fontSize: 70, color: INKP }}>{B.name}</div>
        </div>
        <div style={{ ...H9, fontSize: 74, lineHeight: 1.08, color: INKP, marginTop: 26 }}>{B.l1}<br /><Marker t={t} at={T.today}>{B.l2}</Marker></div>
        <div style={{ ...B6, fontWeight: 500, fontSize: 46, color: "#33464B", marginTop: 26 }}><Marker t={t} at={T.facts}>{B.sub}</Marker></div>
        <div style={{ display: "flex", gap: 30, marginTop: 40 }}>{[0, 1, 2].map((c) => <div key={c} style={{ flex: 1 }}>{[0, 1, 2, 3, 4, 5, 6].map((r) => <div key={r} style={{ height: 12, background: "#C9C2B8", borderRadius: 6, marginBottom: 18, width: `${90 - ((r * 7 + c * 13) % 30)}%` }} />)}</div>)}</div>
      </div>
      <ActorView a={a} t={t} toBox={(q: any) => [q[0], q[1]]} />
    </>
  );
};

const OldPaper: React.FC<{ t: number; p: any }> = ({ t, p }) => {
  const { T } = p; const a: Actor = p.actor; const pl = placeClawd(a.track, t, (q: any) => [q[0], q[1]]); const u = a.u ?? 12;
  const [ox, oy, ow, oh] = p.old;
  const grab = ease((t - T.last) / 0.15);
  const hand = [pl.x + 6 * u, pl.y - 21 * u];
  const crump = ease((t - T.years) / 0.12), fly = easeIO((t - T.years - 0.12) / 0.2);
  const [bx, by] = p.bin;
  let cx = lerp(ox + ow / 2, hand[0], grab), cy = lerp(oy + oh / 2, hand[1], grab);
  if (t >= T.years + 0.12) { cx = lerp(hand[0], bx, fly); cy = lerp(hand[1], by - 60, fly) - Math.sin(Math.PI * fly) * 220; }
  const sc = lerp(lerp(1, 0.55, grab), 0.16, crump);
  const ne = ease((t - T.years - 0.3) / 0.15);
  const [nx, ny, nw, nh] = p.fresh;
  const paper = (yellow: boolean, date: string, glow = 0) => (
    <div style={{ width: ow, height: oh, background: yellow ? "#D8C9A3" : "#F5F1EA", borderRadius: 6, padding: "26px 30px", boxSizing: "border-box", boxShadow: `0 12px 24px rgba(0,0,0,0.4)${glow ? `, 0 0 40px 10px rgba(255,214,120,${glow})` : ""}`, filter: yellow ? "sepia(0.4)" : undefined }}>
      <div style={{ fontFamily: "Georgia, serif", fontWeight: 700, fontSize: 56, color: INKP, borderBottom: "5px solid #13343B", paddingBottom: 8 }}>The news</div>
      <div style={{ ...H9, fontSize: 96, color: yellow ? "#5A6A70" : "#B5451B", marginTop: 30, lineHeight: 1 }}>{date}</div>
      {[0, 1, 2, 3, 4, 5].map((r) => <div key={r} style={{ height: 12, background: yellow ? "#B5A783" : "#C9C2B8", borderRadius: 6, marginTop: 20, width: `${88 - ((r * 11) % 30)}%` }} />)}
    </div>);
  return (
    <>
      <Studio box={p.box} floor={p.floor} t={t} />
      {ne > 0 && <div style={{ position: "absolute", left: nx, top: ny, transform: `translateX(${(1 - ne) * -500}px) rotate(${2 * (1 - ne)}deg)` }}>{paper(false, "DEC 2026", 0.5 + 0.3 * Math.sin(t * 9))}</div>}
      {!(t >= T.years + 0.32) && <div data-clawd="prop" style={{ position: "absolute", left: cx - ow / 2, top: cy - oh / 2, width: ow, height: oh, transform: `scale(${sc}) rotate(${crump * 200 - 4}deg)`, borderRadius: crump > 0.5 ? "40%" : 6, overflow: "hidden" }}>
        {crump < 0.6 ? paper(true, "DEC 2025") : <div style={{ width: ow, height: oh, background: "#D8C9A3", borderRadius: "40%", boxShadow: "inset -40px -40px 0 rgba(0,0,0,0.2)" }} />}</div>}
      <svg data-clawd="prop" width={150} height={170} viewBox="0 0 15 17" shapeRendering="crispEdges" style={{ position: "absolute", left: bx - 75, top: by - 170 }}>
        {R(0, 0, 15, 2, "#5A6A70")}{R(1, 2, 13, 15, "#2B3A40")}{[3, 6, 9, 12].map((x) => R(x, 4, 1, 11, "#1C2A30", x))}</svg>
      {t >= T.years + 0.32 && t < T.years + 0.6 && <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>{[0, 1, 2, 3, 4].map((i) => { const c = (t - T.years - 0.32) / 0.28;
        return <rect key={i} x={bx + (i - 2) * 34 * (1 + c)} y={by - 190 - c * 60 - (i % 2) * 20} width={18} height={18} fill="#C9C2B8" opacity={1 - c} />; })}</svg>}
      <ActorView a={a} t={t} toBox={(q: any) => [q[0], q[1]]} />
    </>
  );
};

const PxV5News: React.FC<CustomProps> = ({ t, props: p }) => {
  if (t < p.at || (p.until !== undefined && t >= p.until)) return null;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
      {p.scene === "studio" && <StudioScene t={t} p={p} />}
      {p.scene === "panel" && <Panel t={t} p={p} />}
      {p.scene === "paper" && <Paper t={t} p={p} />}
      {p.scene === "oldpaper" && <OldPaper t={t} p={p} />}
    </div>
  );
};
export default PxV5News;
