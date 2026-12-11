// r92_v2_site (2026-12-11, clawd1211, reel 92 v2 = OPTION 2 sets). `scene` picks the view.
//   dives  s6 "dead-end dives": the holes grow teeth and chomp on "scary"; Detective Clawd dives head first into the holes,
//          bonks the brick behind (star burst, dizzy) on "in", "lead", "nowhere"; the last hole goes right through (light)
//   lab    s8 "lab test": a rack of 4 test tubes, one bug in each; Raptor Clawd drips reagent into each, three settle,
//          the fourth bubbles over (EXPLOIT); he writes a prescription pad (the real Raptor fix plan) and holds it out;
//          a signature scribbles in
// Shared pieces (wall, holes, hero with costumes) come from r92_site.tsx. Layout via props.layout {box, gy, k}.
import React from "react";
import { CustomProps } from "../../src/Section";
import { BODY, HEAVY, INK, RUST, EMBER, PEN, TEAL, TEAL_D, popT } from "../../kit";
import { Wall, HoleShape, HeroView, Hero, layOf, HH, HW, clamp, ease, kLin, GLOW, MORTAR } from "./r92_site";

// teeth round a hole: closed = 0 (open mouth), 1 = bitten shut (the teeth meet in the middle)
const Teeth: React.FC<{ cx: number; cy: number; k: number; bite: number; op: number }> = ({ cx, cy, k, bite, op }) => {
  const w = HW * k, h = HH * k, n = 6, tw = w / n, th = 26 * k, d = bite * (h / 2 - th) ;
  const top = [], bot = [];
  for (let i = 0; i < n; i++) {
    const x0 = cx - w / 2 + i * tw;
    top.push(<polygon key={"t" + i} points={`${x0 + 3},${cy - h / 2 + d} ${x0 + tw - 3},${cy - h / 2 + d} ${x0 + tw / 2},${cy - h / 2 + d + th}`} fill={INK} />);
    bot.push(<polygon key={"b" + i} points={`${x0 + 3},${cy + h / 2 - d} ${x0 + tw - 3},${cy + h / 2 - d} ${x0 + tw / 2},${cy + h / 2 - d - th}`} fill={INK} />);
  }
  return <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, opacity: op }}>{top}{bot}
    {[-1, 1].map((sx) => <rect key={sx} x={cx + sx * w * 0.18 - 10 * k} y={cy - h / 2 - 22 * k} width={20 * k} height={14 * k} fill={EMBER} />)}</svg>;
};

const Burst: React.FC<{ x: number; y: number; at: number; t: number; k: number }> = ({ x, y, at, t, k }) => {
  const c = (t - at) / 0.3; if (c < 0 || c >= 1) return null;
  return <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }} shapeRendering="crispEdges">
    {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const a = i / 8 * Math.PI * 2, d = (20 + 90 * c) * k, z = (22 - 12 * c) * k;
      return <rect key={i} x={x + Math.cos(a) * d - z / 2} y={y + Math.sin(a) * d - z / 2} width={z} height={z} fill={i % 2 ? GLOW : INK} opacity={1 - c} />; })}
    <rect x={x - 30 * k * (1 - c)} y={y - 30 * k * (1 - c)} width={60 * k * (1 - c)} height={60 * k * (1 - c)} fill={GLOW} opacity={0.8 * (1 - c)} transform={`rotate(45 ${x} ${y})`} />
  </svg>;
};

const DivesScene: React.FC<{ t: number; p: any }> = ({ t, p }) => {
  const L = layOf(p), K = L.k, holes: any[] = p.holes;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
      <Wall L={L}>
        {holes.map((h, i) => {
          const s = t < h.at ? 0 : popT(t, h.at, 320, 13);
          const lit = h.throughAt !== undefined && t >= h.throughAt ? 1 : 0;
          return <React.Fragment key={i}>
            <HoleShape cx={h.x} cy={h.y} s={s} k={K} lit={lit} />
            {lit > 0 && <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
              {[0, 1, 2, 3, 4].map((r) => { const a = -0.9 + r * 0.45 + Math.sin(t * 6 + r) * 0.05, L2 = (160 + 60 * Math.sin(t * 9 + r)) * K;
                return <polygon key={r} points={`${h.x},${h.y} ${h.x + Math.cos(a - 0.08) * L2},${h.y + Math.sin(a - 0.08) * L2 * 0.6 - 60 * K} ${h.x + Math.cos(a + 0.08) * L2},${h.y + Math.sin(a + 0.08) * L2 * 0.6 - 60 * K}`} fill={GLOW} opacity={0.35 * popT(t, h.throughAt, 300, 14)} />; })}
            </svg>}
            {p.teethAt !== undefined && t >= p.teethAt + i * 0.07 && !(h.throughAt !== undefined && t >= h.throughAt) && (() => {
              const e = popT(t, p.teethAt + i * 0.07, 320, 13);
              const chomp = p.chompAt !== undefined && t >= p.chompAt ? Math.max(0, Math.sin((t - p.chompAt) * 22)) * Math.max(0, 1 - (t - p.chompAt) / 0.5) : 0;
              const shut = (h.bonks ?? []).some((b: number) => t >= b && t < b + 0.1) ? 0.6 : 0;
              return <Teeth cx={h.x} cy={h.y} k={K * (0.6 + 0.4 * e)} bite={Math.max(chomp, shut)} op={clamp(e * 2)} />;
            })()}
          </React.Fragment>;
        })}
      </Wall>
      <HeroView h={p.hero} t={t} />
      {holes.flatMap((h, i) => (h.bonks ?? []).map((b: number, j: number) => <Burst key={`${i}-${j}`} x={h.x} y={h.y} at={b} t={t} k={K} />))}
    </div>
  );
};

// ---------------------------------------------------------------- lab: bench, rack, tubes, foam, prescription pad
const Bug: React.FC<{ x: number; y: number; s: number; t: number; mood?: string }> = ({ x, y, s, t, mood }) => {
  const w = Math.floor(t * 10) % 2;
  return <svg width={12 * s} height={9 * s} viewBox="0 0 12 9" shapeRendering="crispEdges" style={{ position: "absolute", left: x - 6 * s, top: y - 4.5 * s }}>
    <rect x={3} y={2} width={6} height={5} fill={TEAL_D} /><rect x={4} y={1} width={4} height={1} fill={TEAL_D} />
    {[0, 1, 2].map((i) => <g key={i}><rect x={1 + (w && i === 1 ? 1 : 0)} y={3 + i * 1.5} width={2} height={1} fill={TEAL_D} /><rect x={9 - (w && i === 1 ? 1 : 0)} y={3 + i * 1.5} width={2} height={1} fill={TEAL_D} /></g>)}
    <rect x={4} y={3} width={1} height={1} fill={mood === "bad" ? EMBER : INK} /><rect x={7} y={3} width={1} height={1} fill={mood === "bad" ? EMBER : INK} />
  </svg>;
};

const LabScene: React.FC<{ t: number; p: any }> = ({ t, p }) => {
  const L = layOf(p), K = L.k, [bx, by, bw, bh] = L.box, gy = L.gy;
  const tubes: any[] = p.tubes;
  const TW = 70 * K, TH = (p.th ?? 150) * K;
  const pad = p.pad;
  const pe = pad && t >= pad.at ? popT(t, pad.at, 300, 15) : 0;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
      <div style={{ position: "absolute", left: bx, top: by, width: bw, height: bh, borderRadius: 22, overflow: "hidden", boxShadow: "0 10px 30px rgba(0,0,0,0.25)" }}>
        {/* lab tiles */}
        <svg width={bw} height={bh} shapeRendering="crispEdges">
          <rect x={0} y={0} width={bw} height={bh} fill="#D9E4E2" />
          {Array.from({ length: Math.ceil(bw / (60 * K)) + 1 }).map((_, i) => <rect key={"v" + i} x={i * 60 * K} y={0} width={3} height={gy - by} fill="#B9C7C4" />)}
          {Array.from({ length: Math.ceil((gy - by) / (60 * K)) + 1 }).map((_, i) => <rect key={"h" + i} x={0} y={i * 60 * K} width={bw} height={3} fill="#B9C7C4" />)}
          {/* bench */}
          <rect x={0} y={gy - by} width={bw} height={bh - (gy - by)} fill="#2B3A40" />
          <rect x={0} y={gy - by} width={bw} height={14 * K} fill="#5A6A70" />
          <rect x={0} y={gy - by + 14 * K} width={bw} height={6 * K} fill="#1A262B" />
        </svg>
      </div>
      {/* rack */}
      <div style={{ position: "absolute", left: p.rack.x0, top: gy - 70 * K, width: p.rack.x1 - p.rack.x0, height: 70 * K, background: "#8A5A34", borderTop: `${8 * K}px solid #A8744A`, boxSizing: "border-box" }} />
      {tubes.map((tb, i) => {
        const x = tb.x, top = gy - 40 * K - TH;
        const drop = tb.dripAt !== undefined && t >= tb.dripAt && t < tb.dripAt + 0.15 ? (t - tb.dripAt) / 0.15 : -1;
        const fizz = tb.dripAt !== undefined && t >= tb.dripAt + 0.12 ? Math.max(0, 1 - (t - tb.dripAt - 0.12) / 0.45) : 0;
        const boil = tb.boilAt !== undefined && t >= tb.boilAt ? clamp((t - tb.boilAt) / 0.25) : 0;
        const level = 0.55 + 0.45 * boil, liq = tb.boilAt !== undefined && t >= tb.boilAt ? EMBER : (fizz > 0 || (tb.dripAt !== undefined && t > tb.dripAt) ? "#6FC7B0" : "#9FD3DC");
        return <React.Fragment key={i}>
          <div data-clawd="prop" style={{ position: "absolute", left: x - TW / 2, top, width: TW, height: TH, borderRadius: `0 0 ${TW / 2}px ${TW / 2}px`, border: `${5 * K}px solid #F5F7F6`, boxSizing: "border-box",
            background: "rgba(245,247,246,0.35)", overflow: "hidden", transform: boil > 0 ? `translateX(${Math.sin(t * 70) * 3 * K}px)` : undefined }}>
            <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: `${level * 100}%`, background: liq }} />
            {(fizz > 0 || boil > 0) && [0, 1, 2, 3, 4].map((b) => { const c = ((t * (boil ? 3 : 1.6)) + b * 0.21) % 1; return <div key={b} style={{ position: "absolute", left: TW * (0.2 + 0.15 * b) - 6 * K, bottom: c * TH * level, width: 12 * K, height: 12 * K, borderRadius: "50%", background: INK, opacity: (boil || fizz) * (1 - c) }} />; })}
            <div style={{ position: "absolute", left: TW / 2, top: TH * (1 - level * 0.55) }}><Bug x={0} y={0} s={4 * K} t={t} mood={tb.bad && t >= (tb.boilAt ?? 1e9) ? "bad" : ""} /></div>
          </div>
          {drop >= 0 && <div style={{ position: "absolute", left: x - 7 * K, top: top - 40 * K + drop * (TH * 0.45 + 40 * K), width: 14 * K, height: 18 * K, borderRadius: "50% 50% 50% 50% / 60% 60% 40% 40%", background: "#6FD08C" }} />}
          {boil > 0 && [0, 1, 2, 3, 4, 5].map((f) => { const c = ((t - tb.boilAt) * 1.8 + f / 6) % 1, sp = (f % 2 ? 1 : -1) * (20 + f * 10) * K;
            return <div key={"f" + f} style={{ position: "absolute", left: x + sp * c - 22 * K, top: top - 10 * K - 140 * K * Math.sin(Math.PI * c * 0.8) + 80 * K * c * c, width: 44 * K * (1 - 0.4 * c), height: 40 * K * (1 - 0.4 * c), borderRadius: "50%", background: f % 3 ? "#F7A27E" : INK, opacity: 0.95 * (1 - c * 0.6) }} />; })}
        </React.Fragment>;
      })}
      {p.stamp && t >= p.stamp.at && !(p.stamp.until !== undefined && t >= p.stamp.until) && (() => {
        const st = p.stamp, c = clamp((t - st.at) / 0.12), sc = (2 - ease(c)) * (st.k ?? 1);
        return <div style={{ position: "absolute", left: st.x - 170, top: st.y - 52, width: 340, height: 104, border: `8px solid ${RUST}`, borderRadius: 12, boxSizing: "border-box", background: "rgba(245,247,246,0.94)",
          display: "flex", alignItems: "center", justifyContent: "center", ...HEAVY, fontSize: 60, letterSpacing: 2, color: RUST, transform: `rotate(-7deg) scale(${sc})`, opacity: clamp(c * 4) }}>EXPLOIT</div>;
      })()}
      <HeroView h={p.hero} t={t} />
      {pad && pe > 0.01 && (
        <div data-clawd="prop" style={{ position: "absolute", left: pad.x, top: pad.y, width: pad.w, height: pad.h, transform: `translateY(${(1 - pe) * 50}px) scale(${0.85 + 0.13 * pe}) rotate(${2 * pe}deg)`, transformOrigin: "50% 100%", opacity: clamp(pe * 3) }}>
          <div style={{ position: "absolute", inset: 0, borderRadius: 14, background: "#FBF8F2", boxShadow: "0 14px 30px rgba(0,0,0,0.45)", borderTop: `${26 * (pad.k ?? 1)}px solid ${TEAL}`, boxSizing: "border-box", padding: `${24 * (pad.k ?? 1)}px ${30 * (pad.k ?? 1)}px` }}>
            <div style={{ display: "flex", alignItems: "baseline", gap: 18 * (pad.k ?? 1) }}>
              <div style={{ fontFamily: "Georgia, serif", fontStyle: "italic", fontWeight: 700, fontSize: 84 * (pad.k ?? 1), color: TEAL, lineHeight: 1 }}>Rx</div>
              <div style={{ ...HEAVY, fontSize: 50 * (pad.k ?? 1), color: TEAL_D, lineHeight: 1 }}>FIX READY</div>
            </div>
            {[pad.line1, pad.line2].map((ln: string, i: number) => {
              const w0 = pad.writeAt + i * (pad.writeDur ?? 0.3) / 2, c = clamp((t - w0) / ((pad.writeDur ?? 0.3) / 2));
              return <div key={i} style={{ ...BODY, fontWeight: i ? 800 : 600, fontSize: (i ? 46 : 40) * (pad.k ?? 1), color: i ? TEAL_D : "#33464B", marginTop: (i ? 4 : 22) * (pad.k ?? 1), whiteSpace: "nowrap", overflow: "hidden", width: `${c * 100}%` }}>{ln}</div>;
            })}
            <div style={{ position: "absolute", left: 30 * (pad.k ?? 1), right: 30 * (pad.k ?? 1), bottom: 30 * (pad.k ?? 1) }}>
              <div style={{ ...BODY, fontSize: 34 * (pad.k ?? 1), color: "#4A5A60" }}>Sign off</div>
              <div style={{ height: 4, background: TEAL_D, marginTop: 60 * (pad.k ?? 1) }} />
            </div>
            <svg width={pad.w - 60} height={110 * (pad.k ?? 1)} viewBox="0 0 400 100" style={{ position: "absolute", left: 60 * (pad.k ?? 1), bottom: 26 * (pad.k ?? 1), overflow: "visible" }}>
              {(() => { const d = "M 30 70 C 50 20, 70 20, 66 64 C 64 84, 90 40, 110 44 C 124 48, 108 76, 132 66 C 150 58, 160 30, 176 40 C 190 50, 178 74, 200 64 C 226 52, 236 36, 252 48 C 262 56, 250 72, 276 60 L 330 46";
                const Ln = 520, c = pad.signAt !== undefined ? clamp((t - pad.signAt) / (pad.signDur ?? 0.3)) : 0;
                return <path d={d} fill="none" stroke={PEN} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={Ln} strokeDashoffset={Ln * (1 - c)} />; })()}
            </svg>
            {pad.tickAt !== undefined && t >= pad.tickAt && (
              <svg width={70 * (pad.k ?? 1)} height={70 * (pad.k ?? 1)} viewBox="0 0 20 20" style={{ position: "absolute", right: 26, bottom: 50 * (pad.k ?? 1), transform: `scale(${popT(t, pad.tickAt, 340, 13)})` }}>
                <circle cx={10} cy={10} r={9.5} fill={RUST} /><path d="M5.5 10.3 L8.6 13.2 L14.6 6.9" fill="none" stroke={INK} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" /></svg>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

const R92V2: React.FC<CustomProps> = ({ t, props }) => {
  const p = props ?? {};
  if (t < (p.at ?? 0) || (p.until !== undefined && t >= p.until)) return null;
  if (p.scene === "dives") return <DivesScene t={t} p={p} />;
  if (p.scene === "lab") return <LabScene t={t} p={p} />;
  return null;
};
export default R92V2;
