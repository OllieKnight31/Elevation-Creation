// Generic V5 section: renders [t0, t1] (OUTPUT seconds of the final cut) of reel NN with the real face, real voice,
// captions, bed and SFX, plus the timed beats described in the spec JSON. Variants differ only in the spec (and assets).
// Spec format: see v5/V5-STANDARD.md ("Spec reference"). All item times are output seconds, all positions frame px (1080x1920)
// except children of a "card", which are card px.
import React from "react";
import { AbsoluteFill, Img, useCurrentFrame, interpolate } from "remotion";
import {
  FPS, INK, EMBER, PEN, applyLayout, asset, popT, lin, punch as punchK, fastAfter, col,
  Pen, PenCircle, PenUnderline, PenStrike, PenArrow, Plane, Card, Sweep, MB, Backdrop, Dim,
  Stamp, Word, BlockWord, TypeOn, CountUp, Label, TickCircle, Checklist, UnblurList, BigNumHeader, StepProgress, HookImageWord,
  FacePlate, FaceSeg, autoFace, faceSegAt, panelAt, Captions, autoCaptions, Cap, SpokenWord, SfxTrack, Voice, Bed, Cue, cue, typeCues,
} from "../kit";

export type Item = { type: string; at?: number; until?: number; out?: { at: number; dur?: number; dx?: number; dy?: number }; sfx?: false | string | [string, number]; items?: Item[]; [k: string]: any };
export type Spec = {
  reel: string; t0: number; t1: number; id?: string; name?: string; description?: string;
  layout?: "phone" | "default"; meta?: { phone?: unknown };   // "phone": 9:16 phone footage (tools/prep_phone.py), set by the render tools from meta.json
  face?: "auto" | FaceSeg[]; faceZoom?: number;
  captions?: { mode?: "auto" | "list" | "off"; keywords?: string[]; fix?: Record<string, string>; list?: Cap[]; gaps?: [number, number][]; snap?: boolean };
  bounds?: boolean;
  iconprobe?: boolean;
  hideIcons?: boolean;
  sfx?: Cue[]; autoSfx?: boolean; bed?: { track?: string; volume?: number } | false; voiceVolume?: number;
  items: Item[]; safe?: boolean; look?: string;
};
export type SectionProps = { spec: Spec; words: SpokenWord[]; cuts: number[] };

// ---------- custom beats: drop a .tsx in v5/custom/NN/ exporting default React.FC<CustomProps>, use {type:"custom", name:"NN/file"} ----------
// panel (fix1211): the current face mode and its panel box [x, y, w, h] (kit PANELS: split, out, screen; null on a full face
// frame). Beats that size themselves to it work in every mode; beats that ignore it render exactly as before.
export type CustomProps = { t: number; t0: number; t1: number; spec: Spec; props: any; panel?: { mode: string; box: [number, number, number, number] | null } };
declare const require: any;
const CUSTOM: Record<string, React.FC<CustomProps>> = {};
try {
  const ctx = require.context("../custom", true, /\.tsx$/);
  ctx.keys().forEach((k: string) => { CUSTOM[k.replace(/^\.\//, "").replace(/\.tsx$/, "")] = ctx(k).default; });
} catch (e) { /* no custom folder */ }

// an item shows from its first moment (showAt, else logoAt / enterAt / at) until `until`
const visible = (it: Item, t: number) => {
  const from = it.showAt ?? (it.type === "typeon" && it.logoAt !== undefined ? Math.min(it.logoAt, it.at ?? 1e9) : it.enterAt ?? it.at);
  return (from === undefined || t >= from) && (it.until === undefined || t < it.until);
};

// ---------- the item renderer ----------
const Group: React.FC<{ it: Item; t: number; ctx: Ctx }> = ({ it, t, ctx }) => {
  if (it.at !== undefined && t < it.at) return null;
  const [ox, oy] = it.origin ?? [540, 520];
  const startT = it.at ?? ctx.t0;
  let s = 1 + (it.drift ?? 0) * (t - (it.driftFrom ?? it.at ?? 0));
  let ty = 0, tx = 0, op = 1;
  if (it.grow) { const g = popT(t, it.grow.at, 300, 20); s *= interpolate(g, [0, 1], [1, it.grow.scale ?? 1.12]); ty += interpolate(g, [0, 1], [0, it.grow.dy ?? 0]); }
  if (it.punch) s *= punchK(t, it.punch.at, it.punch.to ?? 1.15, 260, 16);
  if (it.enter) {
    const e = popT(t, it.enter.at ?? startT, it.enter.stiff ?? 240, it.enter.damp ?? 18); const d = it.enter.dist ?? 1000;
    const from = it.enter.from ?? "right";
    if (from === "right") tx += (1 - e) * d; if (from === "left") tx -= (1 - e) * d; if (from === "top") ty -= (1 - e) * d; if (from === "bottom") ty += (1 - e) * d;
    if (from === "fade") op *= Math.min(1, e * 2);
  }
  if (it.out) { const o = lin(t, it.out.at, it.out.at + (it.out.dur ?? 0.1), 0, 1); op *= 1 - o; ty += (it.out.dy ?? 0) * o; tx += (it.out.dx ?? 0) * o; }
  let body: React.ReactNode = <Items items={it.items ?? []} t={t} ctx={ctx} />;
  const mbAt = it.enter ? (it.enter.at ?? startT) : undefined;
  if (it.plane) {
    const p = it.plane; const ps = (1 + (p.push ?? 0.03) * Math.max(0, t - (p.pushFrom ?? startT)));
    body = <Plane rx={p.rx ?? 12} ry={p.ry ?? 0} rz={p.rz ?? 0} s={ps} ox={p.ox ?? 540} oy={p.oy ?? 520}>{body}</Plane>;
  }
  const inner = (
    <AbsoluteFill style={{ opacity: op, transform: `translate(${tx}px, ${ty}px) scale(${s})`, transformOrigin: `${ox}px ${oy}px` }}>{body}</AbsoluteFill>
  );
  return <MB on={mbAt !== undefined && it.mb !== false && fastAfter(t, mbAt)}>{inner}</MB>;
};

const CardItem: React.FC<{ it: Item; t: number; ctx: Ctx }> = ({ it, t, ctx }) => {
  if (it.at !== undefined && t < it.at) return null;
  const im = it.img ?? {};
  const lt = Math.max(0, t - (it.at ?? ctx.t0));
  const sharp = it.blur ? lin(t, it.blur.until, it.blur.until + 0.12, 0, 1) : 1;
  const style: React.CSSProperties = it.blur ? { filter: `blur(${(1 - sharp) * (it.blur.px ?? 9)}px)`, opacity: 0.55 + 0.45 * sharp } : {};
  return (
    <Card x={it.x} y={it.y} w={it.w} h={it.h} radius={it.radius ?? 22} bg={it.bg ?? "#fff"} style={style}>
      {it.src && (
        <Img src={asset(it.src)} style={{ position: "absolute", left: im.left ?? 0, top: (im.top ?? 0) - (im.panY ?? 0) * lt, width: im.width !== undefined ? im.width * (1 + (im.zoom ?? 0) * lt) : undefined, height: im.height, objectFit: "cover", filter: im.blur ? `blur(${im.blur}px)` : undefined, opacity: im.opacity ?? 1 }} />
      )}
      <Items items={it.items ?? []} t={t} ctx={{ ...ctx, vw: it.w, vh: it.h }} />
    </Card>
  );
};

type Ctx = { t0: number; t1: number; spec: Spec; vw?: number; vh?: number; face?: FaceSeg[] };

const One: React.FC<{ it: Item; t: number; ctx: Ctx }> = ({ it, t, ctx }) => {
  const vw = ctx.vw ?? 1080, vh = ctx.vh ?? 1920;
  switch (it.type) {
    case "group": return <Group it={it} t={t} ctx={ctx} />;
    case "card": return <CardItem it={it} t={t} ctx={ctx} />;
    case "img": {
      if (it.at !== undefined && t < it.at) return null;
      const sc = (it.pop ? popT(t, it.at ?? 0) : 1) * (it.wobble ? 1 + 0.03 * Math.sin(t * 3) : 1) * punchK(t, it.punchAt, it.punchTo ?? 1.1);
      const rot = it.wobble ? 4 * Math.sin(t * 2.2) : it.rot ?? 0;
      return <Img src={asset(it.src)} style={{ position: "absolute", left: it.x, top: it.y, width: it.w, height: it.h, objectFit: it.fit ?? "contain", borderRadius: it.radius ?? 0, transform: `rotate(${rot}deg) scale(${sc})`, opacity: it.opacity ?? 1, boxShadow: it.shadow ? "0 28px 60px rgba(0,0,0,0.45)" : undefined }} />;
    }
    case "word": return <Word {...(it as any)} t={t} />;
    case "block": return <BlockWord {...(it as any)} t={t} />;
    case "stamp": return <Stamp {...(it as any)} t={t} />;
    case "typeon": return <TypeOn {...(it as any)} t={t} />;
    case "count": return <CountUp {...(it as any)} t={t} />;
    case "label": return (it.at === undefined || t >= it.at) ? <Label {...(it as any)} opacity={it.fadeAt !== undefined ? lin(t, it.fadeAt, it.fadeAt + 0.2, 0, 1) : it.opacity ?? 1} /> : null;
    case "tick": return <TickCircle {...(it as any)} t={t} />;
    case "checklist": return <Checklist {...(it as any)} t={t} />;
    case "unblurlist": return <UnblurList {...(it as any)} t={t} />;
    case "bignum": return <BigNumHeader {...(it as any)} t={t} />;
    case "step": return <StepProgress {...(it as any)} t={t} />;
    case "hookword": return <HookImageWord {...(it as any)} t={t} />;
    case "underline": return <PenUnderline {...(it as any)} t={t} vw={vw} vh={vh} />;
    case "strike": return <PenStrike {...(it as any)} t={t} vw={vw} vh={vh} />;
    case "circle": return <PenCircle {...(it as any)} t={t} vw={vw} vh={vh} />;
    case "arrow": return <PenArrow {...(it as any)} t={t} vw={vw} vh={vh} />;
    case "path": return <Pen d={it.d} p={lin(t, it.at ?? 0, (it.at ?? 0) + (it.dur ?? 0.27), 0, 1)} color={it.color ?? PEN} w={it.w ?? 9} vw={vw} vh={vh} />;
    case "sweep": return <Sweep x={it.x} y={it.y} w={it.w} h={it.h} p={lin(t, it.at ?? 0, (it.at ?? 0) + (it.dur ?? 0.16), 0, 1)} />;
    case "dim": return <Dim p={lin(t, it.at ?? 0, (it.at ?? 0) + (it.dur ?? 0.15), 0, it.to ?? 1)} color={it.color} />;
    case "custom": {
      const C = CUSTOM[it.name];
      if (!C) return <Label text={`missing custom ${it.name}`} x={60} y={300} color={EMBER} heavy size={40} />;
      return (it.at === undefined || t >= it.at) ? <C t={t} t0={ctx.t0} t1={ctx.t1} spec={ctx.spec} props={it.props ?? {}} panel={panelAt(ctx.face ?? [], t) as any} /> : null;
    }
    default: return <Label text={`unknown item ${it.type}`} x={60} y={300} color={EMBER} heavy size={40} />;
  }
};

// ---------- transitions (opt in, 2026-12-09): "tin" / "tout" on any item, {kind, at, dur, dir, cx, cy, line} ----------
// Pair an outgoing "tout" with an incoming "tin" of the same kind, at and dur so the two move as one:
//   slide: travel left/right (dir = way the content moves, default "left"), lift: travel up/down (default "up"),
//   wipe: mask edge sweeps right/down (dir "right" | "down"), line: true rides a pen line on the edge,
//   push: scale push through (out grows and clears, in settles from 0.9), iris: circle opens at cx, cy, line = pen ring.
// clip: true keeps both beats inside the split panel (y < 838) while they move, so nothing passes over the face.
export type Tx = { kind: "slide" | "lift" | "wipe" | "push" | "iris"; at: number; dur?: number; dir?: string; cx?: number; cy?: number; line?: boolean; clip?: boolean; p0?: number };
const easeIO = (p: number) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
const txState = (x: Tx, t: number, inn: boolean) => {
  const p0 = x.p0 ?? 0;                                               // p0 > 0: start part way (a settle, opaque on frame 0)
  const p = p0 + (1 - p0) * easeIO(lin(t, x.at, x.at + (x.dur ?? 0.3), 0, 1));
  const moving = t >= x.at && t < x.at + (x.dur ?? 0.3);
  const st: React.CSSProperties = {}; let edge: React.ReactNode = null;
  const PB = 838;                                                     // panel bottom (face starts at 840)
  const k = x.kind; const dir = x.dir ?? (k === "lift" ? "up" : k === "wipe" ? "right" : "left");
  if (k === "slide" || k === "lift") {
    const D = k === "slide" ? 1120 : 640; const sg = dir === "left" || dir === "up" ? -1 : 1;
    const off = inn ? -sg * D * (1 - p) : sg * D * p;
    st.transform = k === "slide" ? `translateX(${off}px)` : `translateY(${off}px)`;
  } else if (k === "wipe") {
    if (dir === "down") {
      const e = 200 + (PB - 200) * p;
      st.clipPath = inn ? `inset(0px 0px ${1920 - e}px 0px)` : `inset(${e}px 0px 0px 0px)`;
      if (inn && x.line && moving) edge = <div style={{ position: "absolute", left: 60, width: 960, top: e - 5, height: 10, borderRadius: 5, background: EMBER }} />;
    } else {
      const e = -20 + 1120 * p;
      st.clipPath = inn ? `inset(0px ${1080 - e}px 0px 0px)` : `inset(0px 0px 0px ${e}px)`;
      if (inn && x.line && moving) edge = <div style={{ position: "absolute", left: e - 5, width: 10, top: 250, height: 570, borderRadius: 5, background: EMBER }} />;
    }
  } else if (k === "push") {
    const s = inn ? 0.9 + 0.1 * p : 1 + 0.14 * p;
    st.transform = `scale(${s})`; st.transformOrigin = `${x.cx ?? 540}px ${x.cy ?? 535}px`; st.opacity = inn ? Math.min(1, p * 1.6) : 1 - p;
  } else if (k === "iris") {
    const r = 1300 * p; const cx = x.cx ?? 540, cy = x.cy ?? 535;
    if (inn) st.clipPath = `circle(${r}px at ${cx}px ${cy}px)`;
    else { const m = `radial-gradient(circle at ${cx}px ${cy}px, transparent ${r}px, #000 ${r + 1}px)`; st.WebkitMaskImage = m; st.maskImage = m; }
    if (inn && x.line && moving) edge = (
      <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, clipPath: `inset(0px 0px ${1920 - PB}px 0px)` }}>
        <circle cx={cx} cy={cy} r={r} fill="none" stroke={EMBER} strokeWidth={10} />
      </svg>);
  }
  if (!moving && (inn ? t >= x.at + (x.dur ?? 0.3) : t < x.at)) return { st: {}, edge: null, clip: undefined };
  // clip: true keeps the move inside the split panel (applied on an untransformed layer so it does not travel with the beat)
  return { st, edge, clip: moving && x.clip ? `inset(0px 0px ${1920 - PB}px 0px)` : undefined };
};
const TxWrap: React.FC<{ it: Item; t: number; children: React.ReactNode }> = ({ it, t, children }) => {
  const none = { st: {} as React.CSSProperties, edge: null as React.ReactNode, clip: undefined as string | undefined };
  const a = it.tin ? txState(it.tin, t, true) : none;
  const b = it.tout && t >= it.tout.at ? txState(it.tout, t, false) : none;
  const clip = a.clip ?? b.clip;
  if (!a.edge && !b.edge && !clip && Object.keys(a.st).length === 0 && Object.keys(b.st).length === 0) return <>{children}</>;
  return (<>
    <AbsoluteFill style={clip ? { clipPath: clip } : {}}><AbsoluteFill style={b.st}><AbsoluteFill style={a.st}>{children}</AbsoluteFill></AbsoluteFill></AbsoluteFill>
    {a.edge}
  </>);
};

const Items: React.FC<{ items: Item[]; t: number; ctx: Ctx }> = ({ items, t, ctx }) => (
  <>{items.filter((it) => visible(it, t)).map((it, k) => (it.tin || it.tout)
    ? <TxWrap key={k} it={it} t={t}><One it={it} t={t} ctx={ctx} /></TxWrap>
    : <One key={k} it={it} t={t} ctx={ctx} />)}</>
);

// ---------- automatic SFX: one sound per visible action, unless the item says sfx:false ----------
export const autoCues = (items: Item[], face: FaceSeg[], t0: number, t1: number): Cue[] => {
  const out: Cue[] = [];
  const add = (it: Item, kind: string, at: number | undefined) => {
    if (at === undefined || it.sfx === false) return;
    if (typeof it.sfx === "string") out.push([at, it.sfx, 0.5]);
    else if (Array.isArray(it.sfx)) out.push([at, it.sfx[0], it.sfx[1]]);
    else out.push(cue(kind, at));
  };
  const walk = (list: Item[]) => list.forEach((it) => {
    if (it.carry) return;                       // a copy of the previous section's last beat, only there to move out: no sounds
    switch (it.type) {
      case "group": if (it.enter) add(it, "enter", (it.enter.at ?? it.at ?? t0) - 0.02); if (it.grow) add(it, "swap", it.grow.at); break;
      case "card": if (it.enterSfx) add(it, "enter", it.at); break;
      case "img": if (it.pop) add(it, "pop", it.at); if (it.punchAt !== undefined) add(it, "punch", it.punchAt); break;
      case "word": if (it.punchAt !== undefined) add(it, "punch", it.punchAt); if (it.enter === "pop" || it.enter === "slam") add(it, "enter", it.at - 0.02); break;
      case "block": add(it, "pop", it.at); break;
      case "stamp": add(it, "stamp", it.at); break;
      case "underline": add(it, "underline", it.at); break;
      case "strike": add(it, "strike", it.at); break;
      case "circle": add(it, "circle", it.at); break;
      case "arrow": add(it, "arrow", it.at); break;
      case "sweep": add(it, "sweep", it.at); break;
      case "typeon": if (it.logo) add(it, "pop", it.logoAt ?? it.at); if (it.sfx !== false) out.push(...typeCues(it.at, it.end)); break;
      case "count": add(it, "count", it.at); add(it, "number", it.at + (it.dur ?? 0.6)); break;
      case "tick": add(it, "tick", it.at); break;
      case "checklist": (it.rows ?? []).forEach((r: any) => add(it, "tick", r.tick)); break;
      case "unblurlist": add(it, "enter", it.enterAt); (it.rows ?? []).forEach((r: any) => add(it, "tick", r.at)); break;
      case "bignum": add(it, "number", it.at); (it.fills ?? []).forEach((f: number) => add(it, "tick", f)); break;
      case "step": add(it, "pop", it.at); add(it, "step", it.at + 0.1); break;
      case "hookword": if (it.punchAt !== undefined) add(it, "punch", it.punchAt); if (it.underlineAt !== undefined) add(it, "underline", it.underlineAt + 0.02); if (it.subAt !== undefined) add(it, "pop", it.subAt); break;
    }
    if (it.cues) out.push(...it.cues);
    if (it.items) walk(it.items);
  });
  walk(items);
  for (let i = 1; i < face.length; i++) if (face[i].mode !== face[i - 1].mode) out.push(cue("swap", face[i].t0));
  return out.filter(([a]) => a >= t0 - 0.05 && a < t1).sort((a, b) => a[0] - b[0])
    .filter((c, i, arr) => !arr.slice(0, i).some((d) => d[1] === c[1] && Math.abs(d[0] - c[0]) < 0.05));
};

// bounds probe (2026-12-11, only when spec.bounds; tools/clawd_bounds.py): logs the UNCLIPPED screen box of every element
// tagged data-clawd (Clawd, his uniform, props, rides, cables) on every frame, for the machine bounds check.
const BoundsProbe: React.FC<{ frame: number; t: number }> = ({ frame, t }) => {
  React.useLayoutEffect(() => {
    const out: (string | number | null)[][] = [];
    document.querySelectorAll("[data-clawd]").forEach((e) => {
      const r = e.getBoundingClientRect();
      // parked off stage (placeClawd parks a hidden Clawd at -1e6) or fully transparent: not drawn, not measured
      let op = 1; for (let n: Element | null = e; n; n = n.parentElement) op *= parseFloat(getComputedStyle(n).opacity || "1");
      if (Math.abs(r.top) > 50000 || Math.abs(r.left) > 50000 || op < 0.02) return;
      if (r.width > 0.5 && r.height > 0.5) out.push([e.getAttribute("data-clawd"), Math.round(r.left), Math.round(r.top), Math.round(r.right), Math.round(r.bottom), e.getAttribute("data-clawd-id")]);
    });
    console.log("CLAWDBOX " + JSON.stringify({ f: frame, t: Math.round(t * 1000) / 1000, b: out }));
  });
  return null;
};

// icon probe (2026-12-11, fix1211; tools/icon_align_check.py): logs the screen box of every icon tile plate (data-icontile)
// with its set, its opacity and its glyph box, on every frame, when spec.iconprobe. spec.hideIcons hides every glyph
// (data-icon) so the check can diff the glyph out of a still. Both are off in normal renders.
const IconProbe: React.FC<{ frame: number; t: number }> = ({ frame, t }) => {
  React.useLayoutEffect(() => {
    const out: (string | number | null)[][] = [];
    document.querySelectorAll("[data-icontile]").forEach((e) => {
      const r = e.getBoundingClientRect();
      let op = 1; for (let n: Element | null = e; n; n = n.parentElement) op *= parseFloat(getComputedStyle(n).opacity || "1");
      if (r.width < 4 || r.height < 4 || op < 0.02 || r.right < 0 || r.bottom < 0 || r.left > 1080 || r.top > 1920) return;
      const gEl = e.querySelector("[data-icon]") ?? (e.nextElementSibling?.hasAttribute("data-icon") ? e.nextElementSibling : null);
      const g = gEl ? gEl.getBoundingClientRect() : null;
      const rr = (v: number) => Math.round(v * 100) / 100;
      out.push([e.getAttribute("data-icontile"), rr(r.left), rr(r.top), rr(r.width), rr(r.height), rr(op), g ? rr(g.left + g.width / 2) : null, g ? rr(g.top + g.height / 2) : null]);
    });
    console.log("ICONTILE " + JSON.stringify({ f: frame, t: Math.round(t * 1000) / 1000, b: out }));
  });
  return null;
};

export const Section: React.FC<SectionProps> = ({ spec, words, cuts }) => {
  applyLayout(spec);   // phone 9:16 layout when spec.layout === "phone" (or spec.meta.phone); see kit/core.ts
  const frame = useCurrentFrame();
  const { t0, t1 } = spec;
  const t = t0 + frame / FPS;
  const face: FaceSeg[] = !spec.face || spec.face === "auto" ? autoFace(cuts, t0, t1, spec.faceZoom ?? 1.13) : spec.face;
  const cm = spec.captions?.mode ?? (spec.captions?.list ? "list" : "auto");
  const cap = cm === "list" ? { caps: spec.captions!.list!, gaps: spec.captions?.gaps ?? [] }
    : cm === "auto" ? autoCaptions(words, t0, t1, spec.captions?.keywords ?? [], spec.captions?.fix ?? {}) : { caps: [], gaps: [] };
  const cues = [...(spec.autoSfx === false ? [] : autoCues(spec.items, face, t0, t1)), ...(spec.sfx ?? [])];
  const rd = `reels/${spec.reel}`;
  return (
    <AbsoluteFill style={{ backgroundColor: "#0B1A20" }}>
      <Backdrop t={t} look={spec.look} />
      {!spec.bounds && <FacePlate t={t} t0={t0} segs={face} src={`${rd}/face.webm`} />}
      <Items items={spec.items} t={t} ctx={{ t0, t1, spec, face }} />
      {cm !== "off" && <Captions t={t} caps={cap.caps} gaps={cap.gaps} face={face} snap={spec.captions?.snap} />}
      {!spec.bounds && <Voice src={`${rd}/voice.wav`} t0={t0} volume={spec.voiceVolume ?? 1} />}
      {!spec.bounds && spec.bed !== false && <Bed t0={t0} track={spec.bed?.track} volume={spec.bed?.volume ?? 0.2} />}
      {!spec.bounds && <SfxTrack cues={cues} t0={t0} t1={t1} />}
      {spec.bounds && <BoundsProbe frame={frame} t={t} />}
      {spec.iconprobe && <IconProbe frame={frame} t={t} />}
      {spec.hideIcons && <style>{"[data-icon]{visibility:hidden !important}"}</style>}
      {spec.safe && <Img src={asset("shared/safe_union.png")} style={{ position: "absolute", inset: 0, width: 1080, height: 1920, opacity: 0.5 }} />}
    </AbsoluteFill>
  );
};
