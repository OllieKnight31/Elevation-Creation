// pw_trip (2026-12-11, reel 95 s04_playwright + s04_clicks, "Road trip", Ollie's idea). One beat file, `scene` picks the view.
// All positions are FRAME px in the split panel (x 50..1030, y 240..830) except the "site" scene, whose actors use the
// rebuiltwin "body" space. Every prop Clawd works with carries data-clawd so tools/clawd_bounds.py measures it.
//   road   the Playwright-green car (real Playwright badge via SvgIconTile) with a clean browser window hitched behind as a
//          trailer; the rig stays inside the panel and the world scrolls under it from driveAt (signs scroll past)
//   site   a clean rebuilt supplier site (RebuiltWinView): home with a big button, then a quote form that types in,
//          scrolls, sends ("Quote request sent")
//   hop    two road signs (supplier A ticked, supplier B); Clawd hops across them
//   chore  the hand-done chore: a person's hand writing a quote request on a clipboard, a paper pile, a clock racing
//   plate  a dinner plate piled with chore sticky notes, lifted off into a DONE tray, the plate sparkles
import React from "react";
import { interpolate } from "remotion";
import { CustomProps } from "../../src/Section";
import { BODY, HEAVY, INK, RUST, EMBER, PEN, TEAL, TEAL_D, popT } from "../../kit";
import { SvgIconTile } from "../_shared/icon";
import { Actors, Actor } from "../_shared/actors";
import { RebuiltWinView } from "../_shared/rebuiltwin";

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ease = (p: number) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
export const R = (x: number, y: number, w: number, h: number, f: string, k?: string | number, op?: number) =>
  <rect key={k ?? `${x}-${y}-${w}-${h}-${f}`} x={x} y={y} width={w} height={h} fill={f} opacity={op} />;
const PANEL = { x: 50, y: 240, w: 980, h: 590 };
export const PW = { g: "#2EAD33", d: "#1E7F24", l: "#5CC761" };    // Playwright green
const ASPH = "#22323A", SKIN = "#E7B48F", SKIN_D = "#C98E68";

/** the world scroll: 0 before driveAt, then eases up to `speed` px/s over 0.25 s */
export const scrollAt = (t: number, s?: { at: number; speed?: number }) => {
  if (!s) return 0; const dt = t - s.at, v = s.speed ?? 900, a = 0.25;
  return dt <= 0 ? 0 : dt < a ? v * dt * dt / (2 * a) : v * (dt - a / 2);
};

// ---------------------------------------------------------------- the road world (background, clipped to the panel card)
// fix1211c: geo "screen" lays the world out on the whole safe area (x 35..1045, y 220..1470): tall sky with clouds and a sun,
// big hills, a wide two lane road whose lower lane is the caption band; the rig is the split rig scaled 1.12x (see RIGT)
export const GEO = (scr: boolean) => scr
  ? { x: 35, y: 220, w: 1010, h: 1250, gy: 1150, k: 1.12, r: 0, rig: { k: 1.12, dx: -79, dy: 261 } }
  : { x: 50, y: 240, w: 980, h: 590, gy: 790, k: 1, r: 22, rig: { k: 1, dx: 0, dy: 0 } };
type Geo = ReturnType<typeof GEO>;

const Road: React.FC<{ t: number; p: any; G: Geo; children?: React.ReactNode }> = ({ t, p, G, children }) => {
  const s = scrollAt(t, p.scroll);
  const { x, y, w, h, gy: GY, k } = G;
  const hills: React.ReactNode[] = [], trees: React.ReactNode[] = [], dashes: React.ReactNode[] = [], clouds: React.ReactNode[] = [];
  const hs = s * 0.15, ts = s * 0.5, HW = 220 * k, TW = 150 * k;
  for (let i = -1; i < 8; i++) { const hx = x + i * HW - (hs % HW); hills.push(<polygon key={"h" + i} points={`${hx},${GY - 96 * k} ${hx + HW / 2},${GY - (200 + (i % 2 ? 30 : 0)) * k * (k > 1 ? 1.5 : 1)} ${hx + HW},${GY - 96 * k}`} fill="#0A4651" />); }
  for (let i = -1; i < 9; i++) { const tx = x + i * TW - (ts % TW) + 40; trees.push(<g key={"t" + i} transform={`translate(${tx} ${GY}) scale(${k})`}>{R(14, -120, 12, 26, "#0B2A30")}{R(0, -170, 40, 52, "#0E3A40")}{R(6, -186, 28, 16, "#0E3A40")}</g>); }
  for (let i = -1; i < 10; i++) { const dx = x + i * 120 * k - (s % (120 * k)); dashes.push(R(dx, GY + 14 * k, 60 * k, 8 * k, INK, "d" + i, 0.75)); if (k > 1) dashes.push(R(dx + 40, GY + 190, 60 * k, 8 * k, INK, "e" + i, 0.5)); }
  if (k > 1) for (let i = 0; i < 4; i++) { const cx = x + ((i * 330 + 80 - s * 0.08) % (w + 300) + w + 300) % (w + 300) - 150, cy = y + 150 + (i % 2) * 170 + i * 40;
    clouds.push(<g key={"c" + i} transform={`translate(${cx} ${cy}) scale(${8})`}>{R(2, 0, 10, 2, INK, "a", 0.85)}{R(0, 2, 18, 4, INK, "b", 0.85)}{R(4, -2, 6, 2, INK, "c", 0.85)}</g>); }
  const lines = s > 0 ? [0, 1, 2].map((q) => { const lx = x + w - ((s * 1.6 + q * 330) % (w + 200)); return R(lx, y + 90 * k + q * 70 * k + (k > 1 ? 380 : 0), 120 * k, 6 * k, INK, "sl" + q, 0.35); }) : [];
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, borderRadius: G.r, overflow: "hidden", boxShadow: G.r ? "0 10px 30px rgba(0,0,0,0.25)" : undefined }}>
      <svg width={1080} height={1920} style={{ position: "absolute", left: -x, top: -y }} shapeRendering="crispEdges">
        <rect x={x} y={y} width={w} height={h} fill={TEAL} />
        {k > 1 && <g transform={`translate(${x + 150} ${y + 150}) scale(10)`}>{R(2, 0, 6, 10, EMBER, "s1", 0.9)}{R(0, 2, 10, 6, EMBER, "s2", 0.9)}{R(1, 1, 8, 8, EMBER, "s3", 0.9)}{R(3, 2, 3, 2, "#F9A57F", "s4")}</g>}
        {clouds}{lines}{hills}{trees}
        <rect x={x} y={GY - 96 * k} width={w} height={8 * k} fill="#8E3514" />
        <rect x={x} y={GY - 88 * k} width={w} height={h} fill={ASPH} />
        <rect x={x} y={GY - 4} width={w} height={4} fill="#1A262B" />
        {dashes}
      </svg>
      <div style={{ position: "absolute", left: -x, top: -y, width: 1080, height: 1920 }}>
        {(p.signs ?? []).filter((g: any) => !g.static).map((g: any, q: number) => <Sign key={q} t={t} g={{ ...g, x: g.x - s, ground: g.ground ?? GY - 88 * k }} tag={false} />)}
        {children}
      </div>
    </div>
  );
};

/** a road sign: a post with a board (x = board centre, y = board top), text 36 px; tick pops at tickAt */
export const Sign: React.FC<{ t: number; g: any; tag?: boolean }> = ({ t, g, tag = true }) => {
  const bw = g.w ?? 300, bh = g.h ?? 104, wob = g.bumpAt !== undefined && t >= g.bumpAt ? Math.sin((t - g.bumpAt) * 40) * 3 * Math.max(0, 1 - (t - g.bumpAt) / 0.3) : 0;
  const tick = g.tickAt !== undefined && t >= g.tickAt ? popT(t, g.tickAt, 320, 14) : 0;
  return (
    <div data-clawd={tag ? "prop" : undefined} style={{ position: "absolute", left: g.x - bw / 2, top: g.y, width: bw, height: (g.ground ?? 790) - g.y, transform: `rotate(${wob}deg)`, transformOrigin: "50% 100%" }}>
      <div style={{ position: "absolute", left: bw / 2 - 9, top: bh - 4, width: 18, height: (g.ground ?? 790) - g.y - bh + 4, background: "#5A6A70" }} />
      <div style={{ position: "absolute", left: 0, top: 0, width: bw, height: bh, borderRadius: 12, background: g.bg ?? "#E8DFD2", border: `5px solid ${TEAL_D}`, boxSizing: "border-box", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", boxShadow: "0 6px 0 rgba(11,26,32,0.35)" }}>
        <div style={{ ...HEAVY, fontSize: g.size ?? 36, lineHeight: 1.02, color: TEAL_D, textAlign: "center", whiteSpace: "nowrap" }}>{g.text}</div>
        {g.sub && <div style={{ ...BODY, fontSize: g.subSize ?? 26, color: "#33464B" }}>{g.sub}</div>}
      </div>
      {tick > 0.01 && <svg width={64} height={64} viewBox="0 0 20 20" style={{ position: "absolute", left: bw - 24, top: -44, transform: `scale(${tick})` }}><circle cx={10} cy={10} r={9.5} fill={RUST} stroke={TEAL_D} strokeWidth={1} /><path d="M5.5 10.3 L8.6 13.2 L14.6 6.9" fill="none" stroke={INK} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" /></svg>}
    </div>
  );
};

// ---------------------------------------------------------------- the rig: car (u 6, 44 x 17 units) + hitched browser trailer
const CU = 10, CAR_W = 44, CAR_H = 17;
export const RIG = { carX: 540, gy: 790, seatX: 540 + 17 * CU, seatY: 790 - CAR_H * CU + 12 * CU, trailer: [110, 510, 400, 256] as number[] };   // fix1211b: 1.6x

export const Wheel: React.FC<{ cx: number; cy: number; r: number; ph: number }> = ({ cx, cy, r, ph }) => (
  <g>{R(cx - r, cy - r, 2 * r, 2 * r, "#1A262B")}{R(cx - r + 1, cy - r - 1, 2 * r - 2, 1, "#1A262B")}{R(cx - r + 1, cy + r, 2 * r - 2, 1, "#1A262B")}
    {R(cx - 1, cy - 1, 2, 2, "#9AA3A6")}{ph ? R(cx - r + 1, cy - 0.5, 2 * r - 2, 1, "#5A6A70") : R(cx - 0.5, cy - r + 1, 1, 2 * r - 2, "#5A6A70")}</g>
);

export const CarBack: React.FC<{ bob: number }> = ({ bob }) => (
  <svg width={CAR_W * CU} height={CAR_H * CU} viewBox={`0 0 ${CAR_W} ${CAR_H}`} shapeRendering="crispEdges"
    style={{ position: "absolute", left: RIG.carX, top: RIG.gy - CAR_H * CU + bob, overflow: "visible" }}>
    <g data-clawd="prop">{R(9, 2, 3, 6, PW.d)}{R(9, 2, 3, 1, PW.g)}</g>
  </svg>
);

export const CarFront: React.FC<{ t: number; bob: number; spin: number; badgePop: number }> = ({ t, bob, spin, badgePop }) => {
  const ph = Math.floor(spin * 12) % 2;
  return (
    <svg width={CAR_W * CU} height={CAR_H * CU} viewBox={`0 0 ${CAR_W} ${CAR_H}`} shapeRendering="crispEdges"
      style={{ position: "absolute", left: RIG.carX, top: RIG.gy - CAR_H * CU, overflow: "visible" }}>
      <g data-clawd="prop">
        <g transform={`translate(0 ${bob / CU})`}>
          {R(27, 1, 1, 6, TEAL_D)}{R(28, 1, 2, 6, "#9FD3DC", "ws", 0.75)}{R(28, 1, 2, 1, INK, "wsl", 0.8)}
          {R(0, 6, 30, 2, PW.l)}{R(30, 7, 12, 1, PW.l)}{R(0, 7, 44, 7, PW.g)}{R(0, 8, 44, 1, PW.l, "hl", 0.5)}
          {R(0, 13, 44, 1, PW.d)}{R(12, 8, 1, 5, PW.d)}{R(25, 8, 1, 5, PW.d)}
          {R(42, 8, 2, 2, "#F6E27A")}{R(0, 8, 1, 3, RUST)}{R(43, 11, 2, 3, "#9AA3A6")}{R(-1, 11, 2, 3, "#9AA3A6")}
          <g transform={`translate(18.5 ${10.6}) scale(${badgePop}) translate(-18.5 -10.6)`}><SvgIconTile logo="playwright" x={15.5} y={7.6} s={6} ring={TEAL_D} set="pwcar" /></g>
        </g>
        <Wheel cx={9} cy={14} r={3} ph={ph} /><Wheel cx={35} cy={14} r={3} ph={ph} />
      </g>
    </svg>
  );
};

/** the hitched browser window: dark bar + clean body, sat on a one wheel chassis; pops on at `at` */
export const Trailer: React.FC<{ t: number; at: number; bob: number; spin: number; title?: string }> = ({ t, at, bob, spin, title }) => {
  const [x, y, w, h] = RIG.trailer, e = t < at ? 0 : popT(t, at, 300, 15), ph = Math.floor(spin * 12) % 2;
  return (
    <>
      <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }} shapeRendering="crispEdges">
        <g data-clawd="prop">
          <rect x={x + 40} y={y + h + bob} width={w - 80} height={14} fill="#2B3A40" />
          <rect x={x + w - 2} y={y + h - 30 + bob} width={RIG.carX - (x + w) + 12} height={14} fill="#2B3A40" />
          <rect x={x + w / 2 - 6} y={y + h + 6} width={12} height={12} fill="#2B3A40" />
        </g>
        <g data-clawd="prop" transform={`translate(${x + w / 2 - 36} ${RIG.gy - 66}) scale(9)`}><Wheel cx={4} cy={4} r={3.6} ph={ph} /></g>
      </svg>
      {e > 0.01 && (
        <div data-clawd="prop" style={{ position: "absolute", left: x, top: y + bob, width: w, height: h, borderRadius: 14, overflow: "hidden", background: "#fff", border: `4px solid ${TEAL_D}`, boxSizing: "border-box",
          transform: `translateY(${(1 - e) * 40}px) scale(${interpolate(e, [0, 1], [0.6, 1])})`, transformOrigin: "50% 100%", opacity: clamp(e * 3), boxShadow: "0 8px 18px rgba(0,0,0,0.3)" }}>
          <div style={{ height: 54, background: "#16262C", display: "flex", alignItems: "center", gap: 8, padding: "0 14px" }}>
            {["#E2574C", "#E8B04A", "#3DB36B"].map((c) => <div key={c} style={{ width: 14, height: 14, borderRadius: 7, background: c }} />)}
            <div style={{ flex: 1, height: 32, marginLeft: 10, borderRadius: 16, background: TEAL_D }} />
          </div>
          <div style={{ padding: "26px 28px", display: "flex", flexDirection: "column", gap: 18 }}>
            {title ? <div style={{ ...HEAVY, fontSize: 34, color: TEAL_D, lineHeight: 1.05 }}>{title}</div> : null}
            <div style={{ width: "86%", height: 20, borderRadius: 10, background: "#DDE4E3" }} />
            <div style={{ width: "64%", height: 20, borderRadius: 10, background: "#DDE4E3" }} />
            <div style={{ width: 160, height: 52, borderRadius: 14, background: EMBER }} />
          </div>
        </div>
      )}
    </>
  );
};

export const RoadScene: React.FC<{ t: number; p: any; scr: boolean }> = ({ t, p, scr }) => {
  const G = { ...GEO(scr), ...(p.G ?? {}) }, T = { ...G.rig, ...(p.G?.rig ?? {}) };
  const rin = p.rigIn ? (1 - ease(clamp((t - p.rigIn.at) / (p.rigIn.dur ?? 0.3)))) * p.rigIn.from : 0;   // v4: the rig drives in from x offset `from`
  const s = p.scroll, moving = !!s && t >= s.at;
  const bob = moving ? Math.round(Math.sin(t * 34) * 1.5) : 0;
  const spin = moving ? scrollAt(t, s) / 60 : 0;
  const ext = moving ? [0, 1, 2].map((q) => { const c = ((t - s.at) * 3 + q / 3) % 1; return <div key={q} style={{ position: "absolute", left: RIG.carX - 10 - c * 90, top: RIG.gy - 40 - c * 30, width: 22 + 26 * c, height: 22 + 26 * c, borderRadius: "50%", background: "#C9C2B8", opacity: 0.7 * (1 - c) }} />; }) : null;
  const driver = (p.actors ?? []).filter((a: any) => a.driver), rest = (p.actors ?? []).filter((a: any) => !a.driver);
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
      <Road t={t} p={p} G={G} />
      {(p.signs ?? []).filter((g: any) => g.static).map((g: any, q: number) => <Sign key={q} t={t} g={g} />)}
      {p.rig !== false && (
        // the rig is drawn in split px and scaled as one piece in screen mode (actors too: give them split px and a local u)
        <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: `translate(${T.dx + rin}px, ${T.dy}px) scale(${T.k})`, transformOrigin: "0 0" }}>
          {ext}
          {!p.noTrailer && <Trailer t={t} at={p.trailerAt ?? 0} bob={bob} spin={spin} title={p.trailerTitle} />}
          <CarBack bob={bob} />
          <Actors actors={driver as Actor[]} t={t} />
          <CarFront t={t} bob={bob} spin={spin} badgePop={p.badgeAt !== undefined && t >= p.badgeAt ? 1 + 0.15 * Math.max(0, 1 - Math.abs(t - p.badgeAt - 0.05) / 0.08) : 1} />
        </div>
      )}
      <Actors actors={rest as Actor[]} t={t} />
    </div>
  );
};

// ---------------------------------------------------------------- a rebuilt supplier site
export const Mono: React.FC<{ b: any; size: number }> = ({ b, size }) => (
  <div style={{ width: size, height: size, borderRadius: size * 0.22, background: b.color, display: "flex", alignItems: "center", justifyContent: "center", ...HEAVY, fontSize: size * 0.6, color: INK, flexShrink: 0 }}>{b.mono}</div>
);

export const Field: React.FC<{ t: number; f: any; x: number; y: number; w: number }> = ({ t, f, x, y, w }) => {
  const v: string = f.value ?? "", pre = f.t0 === undefined;
  const n = pre ? v.length : Math.floor(v.length * clamp((t - f.t0) / Math.max(0.01, f.t1 - f.t0)) + 1e-6);
  const typing = !pre && t >= f.t0 && n < v.length, focus = !pre && t >= f.t0 - 0.05 && t < f.t1 + 0.12;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w }}>
      <div style={{ ...BODY, fontSize: 34, color: "#4A5A60", height: 44, lineHeight: "40px" }}>{f.label}</div>
      <div style={{ height: 84, borderRadius: 14, border: `3px solid ${focus ? EMBER : "#C9D2D1"}`, boxShadow: focus ? "0 0 0 4px rgba(244,124,74,0.25)" : undefined, background: "#fff",
        display: "flex", alignItems: "center", padding: "0 22px", boxSizing: "border-box", ...BODY, fontSize: 40, color: TEAL_D, whiteSpace: "nowrap", overflow: "hidden" }}>
        {v.slice(0, n)}{typing && <span style={{ display: "inline-block", width: 3, height: 42, marginLeft: 2, background: TEAL_D }} />}
      </div>
    </div>
  );
};

export const SiteBody: React.FC<{ t: number; p: any; w: number; h: number }> = ({ t, p, w, h }) => {
  const b = p.brand, home = p.home, form = p.form;
  if (home && t < home.until) {
    const pr = home.pressAt !== undefined && t >= home.pressAt && t < home.pressAt + 0.12;
    return (
      <div style={{ position: "absolute", left: 0, top: 0, width: w, height: h, background: "#F6F8F7" }}>
        <div style={{ position: "absolute", left: 40, top: 34, display: "flex", alignItems: "center", gap: 20 }}><Mono b={b} size={72} /><div style={{ ...HEAVY, fontSize: Math.min(50, Math.floor((w - 172) / (b.name.length * 0.8))), color: b.color, whiteSpace: "nowrap" }}>{b.name}</div></div>
        <div style={{ position: "absolute", left: 40, top: 124, ...BODY, fontSize: 36, color: "#33464B" }}>{home.sub}</div>
        <div style={{ position: "absolute", left: w / 2 - 290, top: 300, width: 580, height: 116, borderRadius: 20, background: pr ? "#1A2E4F" : b.color, display: "flex", alignItems: "center", justifyContent: "center",
          ...HEAVY, fontSize: 46, color: INK, whiteSpace: "nowrap", transform: `translateY(${pr ? 6 : 0}px)`, boxShadow: pr ? "0 2px 0 rgba(0,0,0,0.4)" : "0 8px 0 rgba(0,0,0,0.35)" }}>{home.btn}</div>
      </div>
    );
  }
  const sc = form.scroll ? form.scroll.by * ease(clamp((t - form.scroll.at) / form.scroll.dur)) : 0;
  const sent = form.sent !== undefined && t >= form.sent;
  const se = sent ? popT(t, form.sent, 320, 15) : 0;
  const pressed = form.pressAt !== undefined && t >= form.pressAt && t < form.pressAt + 0.1;
  const fx = 40, fw = Math.min(780, w - 80);
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: w, height: h, background: "#F6F8F7" }}>
      <div style={{ position: "absolute", left: 0, top: -sc, width: w, height: 1200 }}>
        <div style={{ position: "absolute", left: fx, top: 22, display: "flex", alignItems: "center", gap: 16 }}><Mono b={b} size={56} /><div style={{ ...HEAVY, fontSize: 46, color: b.color }}>Request a quote</div></div>
        {form.fields.map((f: any, k: number) => <Field key={k} t={t} f={f} x={fx} y={100 + k * 152} w={fw} />)}
        {(() => {
          const by = 100 + form.fields.length * 152 + 16;
          return (
            <div style={{ position: "absolute", left: fx, top: by, width: sent ? 700 : 560, height: 88, borderRadius: 16, background: sent ? "#E6F4E7" : b.color, border: sent ? "3px solid #3DB36B" : "none", boxSizing: "border-box",
              display: "flex", alignItems: "center", justifyContent: sent ? "flex-start" : "center", gap: 18, padding: sent ? "0 22px" : 0, ...HEAVY, fontSize: 40, whiteSpace: "nowrap", color: sent ? "#17602A" : INK,
              transform: `translateY(${pressed ? 5 : 0}px) scale(${sent ? interpolate(se, [0, 1], [0.92, 1]) : 1})`, transformOrigin: "0 50%" }}>
              {sent && <svg width={52} height={52} viewBox="0 0 20 20" style={{ flexShrink: 0 }}><circle cx={10} cy={10} r={9.5} fill="#3DB36B" /><path d="M5.5 10.3 L8.6 13.2 L14.6 6.9" fill="none" stroke={INK} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" /></svg>}
              {sent ? "Quote request sent" : "Send quote request"}
            </div>
          );
        })()}
      </div>
      {form.scroll && t >= form.scroll.at && <div style={{ position: "absolute", right: 10, top: 14 + sc * 0.6, width: 12, height: 160, borderRadius: 6, background: "#B9C4C3" }} />}
    </div>
  );
};

/** the scroll offset (body px, before zoom) of a site form at t */
export const siteScroll = (form: any, t: number) => (form?.scroll ? form.scroll.by * ease(clamp((t - form.scroll.at) / form.scroll.dur)) : 0);
/** body px (before zoom) -> frame px for a site window p (x, y, bar, zoom); scrolled = the point moves with the content */
export const siteToFrame = (p: any, t: number, bx: number, by: number, scrolled = true): [number, number] => {
  const z = p.zoom ?? 1, sc = scrolled && p.form ? siteScroll(p.form, t) : 0;
  return [(p.x ?? 50) + bx * z, (p.y ?? 240) + (p.bar ?? 64) + (by - sc) * z];
};
export const SiteScene: React.FC<{ t: number; p: any; children?: React.ReactNode }> = ({ t, p, children }) => {
  const z = p.zoom ?? 1;
  return (
    <>
      <RebuiltWinView t={t} p={p}>{(g) => (
        <div style={{ position: "absolute", left: 0, top: 0, width: g.w / z, height: g.bodyH / z, transform: `scale(${z})`, transformOrigin: "0 0" }}>
          <SiteBody t={t} p={p.alt && t >= p.alt.at ? { ...p, ...p.alt } : p} w={g.w / z} h={g.bodyH / z} />
        </div>
      )}</RebuiltWinView>
      {children}
    </>
  );
};

// ---------------------------------------------------------------- the hand-done chore
export const Hand: React.FC<{ x: number; y: number; shake: number; u?: number }> = ({ x, y, shake, u = 9 }) => {
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }} shapeRendering="crispEdges">
      <g transform={`translate(${x + shake} ${y}) scale(${u})`}>
        {R(0, -2, 2, 2, "#1A262B")}{R(1, -4, 2, 2, "#2B3A40")}{R(2, -6, 2, 2, RUST)}{R(3, -8, 2, 2, RUST)}{R(4, -10, 2, 2, RUST)}
        {R(3, -9, 10, 7, SKIN)}{R(3, -9, 10, 1, "#F0C8A8")}{R(3, -3, 10, 1, SKIN_D)}{R(5, -7, 1, 3, SKIN_D)}{R(8, -7, 1, 3, SKIN_D)}{R(1, -5, 4, 3, SKIN)}
        {R(13, -10, 40, 9, "#5A6A70")}{R(13, -10, 2, 9, "#4A585D")}{R(13, -10, 40, 1, "#76878C")}
      </g>
    </svg>
  );
};

const CL = {
  split: { x: 50, y: 240, w: 980, h: 590, r: 22, desk: 520, PX: 300, PY: 268, PWd: 560, PH: 540, clock: [890, 262, 120], pile: [64, 634, 264, 156], hu: 9, fs: 50, hs: 46, ruled: [180, 260, 340, 420], lift: 60 },
  screen: { x: 35, y: 220, w: 1010, h: 1250, r: 0, desk: 1060, PX: 380, PY: 330, PWd: 620, PH: 860, clock: [80, 300, 170], pile: [50, 1100, 330, 190], hu: 12, fs: 62, hs: 58, ruled: [230, 350, 470, 590, 710], lift: 76 },
};
export const ChoreScene: React.FC<{ t: number; p: any; scr?: boolean }> = ({ t, p, scr }) => {
  const L = scr ? CL.screen : CL.split;
  const { x, y, w, h } = L;
  const pop = popT(t, p.jobAt ?? p.at, 320, 14), punch = 1 + 0.06 * Math.max(0, 1 - Math.abs(t - (p.jobAt ?? -9) - 0.06) / 0.1);
  const lines: any[] = p.lines ?? [];
  const { PX, PY, PWd, PH } = L;
  let penX = PX + 50, penY = PY + 200;
  const rendered = lines.map((l, k) => {
    const c = clamp((t - l.t0) / (l.t1 - l.t0));
    if (t >= l.t0) { penX = PX + 44 + l.w * c; penY = PY + l.y + L.lift; }
    return <div key={k} style={{ position: "absolute", left: PX + 44, top: PY + l.y, width: l.w * c, overflow: "hidden", whiteSpace: "nowrap", ...BODY, fontStyle: "italic", fontSize: L.fs, color: PEN }}>{l.text}</div>;
  });
  const cramp = p.handAt !== undefined && t >= p.handAt ? Math.sin((t - p.handAt) * 70) * 4 : 0;
  const clockA = p.clockAt !== undefined && t >= p.clockAt ? (t - p.clockAt) * 900 : 0;
  const [cx, cy, cs] = L.clock, [px0, py0, pw0, ph0] = L.pile;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
      <div style={{ position: "absolute", left: x, top: y, width: w, height: h, borderRadius: L.r, overflow: "hidden", boxShadow: L.r ? "0 10px 30px rgba(0,0,0,0.25)" : undefined }}>
        <div style={{ position: "absolute", inset: 0, background: TEAL }} />
        <div style={{ position: "absolute", left: 0, top: L.desk, width: w, height: h - L.desk, background: RUST, borderTop: "8px solid #D0602F" }} />
        <div style={{ position: "absolute", left: -x, top: -y, width: 1080, height: 1920 }}>
          <svg width={cs} height={cs} viewBox="0 0 120 120" style={{ position: "absolute", left: cx, top: cy }}>
            <circle cx={60} cy={60} r={54} fill={INK} stroke={TEAL_D} strokeWidth={8} />
            {[0, 90, 180, 270].map((a) => <rect key={a} x={57} y={12} width={6} height={12} fill={TEAL_D} transform={`rotate(${a} 60 60)`} />)}
            <rect x={56} y={30} width={8} height={32} fill={TEAL_D} transform={`rotate(${clockA / 12} 60 60)`} />
            <rect x={57} y={18} width={6} height={44} fill={RUST} transform={`rotate(${clockA} 60 60)`} />
          </svg>
          <div style={{ position: "absolute", left: PX, top: PY, width: PWd, height: PH, transform: `scale(${interpolate(pop, [0, 1], [0.9, 1]) * punch})`, transformOrigin: "50% 100%" }}>
            <div style={{ position: "absolute", inset: 0, borderRadius: 18, background: "#8A5A34", boxShadow: "0 10px 20px rgba(0,0,0,0.35)" }} />
            <div style={{ position: "absolute", left: 22, top: 34, right: 22, bottom: 20, background: "#FBF8F2", borderRadius: 6 }}>
              {L.ruled.map((yy) => <div key={yy} style={{ position: "absolute", left: 20, right: 20, top: yy, height: 3, background: "#D8DEE0" }} />)}
              <div style={{ position: "absolute", left: 22, top: 30, ...HEAVY, fontSize: L.hs, color: TEAL_D, whiteSpace: "nowrap" }}>QUOTE REQUEST</div>
            </div>
            <div style={{ position: "absolute", left: PWd / 2 - 70, top: -14, width: 140, height: 44, borderRadius: 10, background: "#9AA3A6", border: "4px solid #5A6A70", boxSizing: "border-box" }} />
          </div>
        </div>
      </div>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>{rendered}</div>
      <svg data-clawd="prop" width={pw0} height={ph0} viewBox="0 0 220 130" preserveAspectRatio="none" style={{ position: "absolute", left: px0, top: py0 }} shapeRendering="crispEdges">
        {[0, 1, 2, 3, 4, 5].map((k) => <g key={k}><rect x={6 + (k % 2) * 8} y={k * 21} width={196} height={18} fill={k % 2 ? "#F5F1EA" : "#E8DFD2"} /><rect x={6 + (k % 2) * 8} y={k * 21 + 18} width={196} height={3} fill="#B9B1A5" /></g>)}
      </svg>
      <div style={{ position: "absolute", left: x, top: y, width: w, height: h, overflow: "hidden", borderRadius: L.r }}>
        <div style={{ position: "absolute", left: -x, top: -y, width: 1080, height: 1920 }}><Hand x={penX} y={penY} shake={cramp} u={L.hu} /></div>
      </div>
      {p.handAt !== undefined && t >= p.handAt && (
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
          {[0, 1].map((k) => { const c = ((t - p.handAt) * 2.5 + k * 0.5) % 1; return <path key={k} d={`M ${penX + 120 + k * 50} ${penY - 90 + c * 50} q 8 14 0 20 q -8 -6 0 -20`} fill="#9FD3DC" opacity={1 - c} />; })}
        </svg>
      )}
      <Actors actors={(p.actors ?? []) as Actor[]} t={t} />
    </div>
  );
};

// ---------------------------------------------------------------- the plate
export const Note: React.FC<{ text: string; x: number; y: number; rot: number; s?: number; op?: number; w?: number; h?: number; f?: number }> = ({ text, x, y, rot, s = 1, op = 1, w = 500, h = 110, f = 40 }) => (
  <div data-clawd="prop" style={{ position: "absolute", left: x - w / 2, top: y - h / 2, width: w, height: h, background: "#F6E27A", borderRadius: 6, boxShadow: "0 6px 12px rgba(0,0,0,0.3)",
    display: "flex", alignItems: "center", justifyContent: "center", ...HEAVY, fontSize: f, color: TEAL_D, transform: `rotate(${rot}deg) scale(${s})`, opacity: op, whiteSpace: "nowrap" }}>
    <div style={{ position: "absolute", left: 0, top: 0, right: 0, height: h * 0.11, background: "#E8CD4F", borderRadius: "6px 6px 0 0" }} />{text}
  </div>
);

// fix1211c: L.split is the split layout; L.screen fills the safe area (tray on a wall shelf top right, so the button column stays clear)
const PL = {
  split: { x: 50, y: 240, w: 980, h: 590, r: 22, table: 540, PLX: 312, PLY: 784, plateW: 500, nW: 500, nH: 110, nF: 40, step: 112, restOff: 76,
    TRX: 892, trayTop: 596, trayW: 240, trayH: 194, front: 72, trayF: 64, target: [892, 670], head: [560, 600], spark: 10, shelf: 0 },
  // screen raised 300 px on 2026-12-11 so the stack fills the upper box (the table now carries the caption band)
  screen: { x: 35, y: 220, w: 1010, h: 1250, r: 0, table: 784, PLX: 312, PLY: 1008, plateW: 540, nW: 540, nH: 140, nF: 48, step: 150, restOff: 96,
    TRX: 900, trayTop: 390, trayW: 250, trayH: 230, front: 92, trayF: 72, target: [900, 470], head: [470, 660], spark: 16, shelf: 620 },
};

export const PlateScene: React.FC<{ t: number; p: any; scr: boolean }> = ({ t, p, scr }) => {
  const L0 = scr ? PL.screen : PL.split, M = (v: number) => (p.mirror ? 1080 - v : v);   // v4: mirror swaps plate and tray sides
  const L = { ...L0, PLX: M(L0.PLX), TRX: M(L0.TRX), target: [M(L0.target[0]), L0.target[1]], head: [M(L0.head[0]), L0.head[1]] };
  const { x, y, w, h } = L;
  const notes: string[] = p.notes ?? [];
  const { PLX, PLY, TRX } = L, HEAD = p.headAt ?? L.head;
  const lift = ease(clamp((t - p.takeAt) / 0.1)), fly = ease(clamp((t - p.offAt) / 0.14)), inTray = t >= p.offAt + 0.14;
  const sp = p.plateAt !== undefined && t >= p.plateAt ? clamp((t - p.plateAt) / 0.45) : -1;
  const trayPop = inTray ? 1 + 0.12 * Math.max(0, 1 - (t - p.offAt - 0.14) / 0.12) : 1;
  const dots: React.ReactNode[] = [];
  if (scr) for (let yy = y + 60; yy < y + L.table - 40; yy += 110) for (let xx = x + 55; xx < x + w; xx += 110) dots.push(<div key={`${xx}-${yy}`} style={{ position: "absolute", left: xx - x, top: yy - y, width: 10, height: 10, background: TEAL_D, opacity: 0.35 }} />);
  const pw = L.plateW;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
      <div style={{ position: "absolute", left: x, top: y, width: w, height: h, borderRadius: L.r, overflow: "hidden", boxShadow: L.r ? "0 10px 30px rgba(0,0,0,0.25)" : undefined }}>
        <div style={{ position: "absolute", inset: 0, background: TEAL }} />
        {dots}
        <div style={{ position: "absolute", left: 0, top: L.table, width: w, height: h - L.table, background: RUST, borderTop: "8px solid #D0602F" }} />
        {L.shelf > 0 && <div style={{ position: "absolute", left: 740 - x, top: L.shelf - y, width: w, height: 22, background: "#8A5A34", borderBottom: "6px solid #5E3B20" }} />}
      </div>
      <svg data-clawd="prop" width={pw} height={pw * 0.168} viewBox="0 0 480 80" preserveAspectRatio="none" style={{ position: "absolute", left: PLX - pw / 2, top: PLY - pw * 0.104 }}>
        <ellipse cx={240} cy={44} rx={236} ry={30} fill={TEAL_D} /><ellipse cx={240} cy={40} rx={232} ry={28} fill={INK} /><ellipse cx={240} cy={40} rx={180} ry={18} fill="#E3E8E7" />
        <ellipse cx={240} cy={40} rx={232} ry={28} fill="none" stroke="#9FB7BC" strokeWidth={5} />
      </svg>
      <div data-clawd="prop" style={{ position: "absolute", left: TRX - L.trayW / 2, top: L.trayTop, width: L.trayW, height: L.trayH, transform: `scale(${trayPop})`, transformOrigin: "50% 100%" }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: L.trayW, height: L.trayH, background: "#2B3A40", borderRadius: 12 }} />
        {inTray && notes.map((n, k) => <div key={k} style={{ position: "absolute", left: 30 + k * 10, top: 14 + k * 8, width: L.trayW * 0.7, height: L.front * 0.62, background: "#F6E27A", borderRadius: 4, transform: `rotate(${k % 2 ? 3 : -3}deg)` }} />)}
        <div style={{ position: "absolute", left: 0, top: L.front, width: L.trayW, height: L.trayH - L.front, background: RUST, borderRadius: "0 0 12px 12px", borderTop: `8px solid ${EMBER}`, display: "flex", alignItems: "center", justifyContent: "center", gap: 10, ...HEAVY, fontSize: L.trayF, color: INK }}>
          DONE{inTray && <svg width={L.trayF * 0.8} height={L.trayF * 0.8} viewBox="0 0 20 20"><path d="M4 10.5 L8.4 14.6 L16 6" fill="none" stroke={INK} strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round" /></svg>}
        </div>
      </div>
      <Actors actors={(p.actors ?? []) as Actor[]} t={t} />
      {!inTray && notes.map((n, k) => {
        const rest: [number, number] = [PLX, PLY - L.restOff - k * L.step], held: [number, number] = [HEAD[0], HEAD[1] - k * L.step], tray = L.target;
        let px = rest[0] + (held[0] - rest[0]) * lift, py = rest[1] + (held[1] - rest[1]) * lift;
        const s = 1 - 0.65 * fly; px += (tray[0] - px) * fly; py += (tray[1] - py) * fly;
        const rot = [-3, 2, -2][k % 3] + (lift > 0 && fly === 0 ? Math.sin(t * 9 + k) * 1.5 : 0);
        return <Note key={k} text={n} x={px} y={py} rot={rot} s={s} w={L.nW} h={L.nH} f={L.nF} />;
      })}
      {sp >= 0 && sp < 1 && (
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }} shapeRendering="crispEdges">
          {[[PLX - pw * 0.24, PLY - 50, 1], [PLX + pw * 0.12, PLY - 80, 1.4], [PLX + pw * 0.32, PLY - 40, 0.9]].map(([sx, sy, q], i) => {
            const c = clamp(sp * 1.4 - i * 0.15), z = L.spark * q * Math.sin(Math.PI * c);
            return <g key={i} data-clawd="prop" transform={`translate(${sx} ${sy})`} opacity={c > 0 && c < 1 ? 1 : 0}>
              <rect x={-z / 4} y={-z * 2} width={z / 2} height={z * 4} fill={INK} /><rect x={-z * 2} y={-z / 4} width={z * 4} height={z / 2} fill={INK} /><rect x={-z / 2} y={-z / 2} width={z} height={z} fill={EMBER} /></g>;
          })}
        </svg>
      )}
    </div>
  );
};

const PwTrip: React.FC<CustomProps> = ({ t, props, panel }) => {
  const p = props ?? {};
  if (t < (p.at ?? 0) || (p.until !== undefined && t >= p.until)) return null;
  const scr = p.geo ? p.geo === "screen" : panel?.mode === "screen";
  switch (p.scene) {
    case "road": case "hop": return <RoadScene t={t} p={p} scr={scr} />;
    case "site": return <SiteScene t={t} p={p} />;
    case "chore": return <ChoreScene t={t} p={p} scr={scr} />;
    case "plate": return <PlateScene t={t} p={p} scr={scr} />;
  }
  return null;
};
export default PwTrip;
