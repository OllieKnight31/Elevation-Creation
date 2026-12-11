// r92_v3_site (2026-12-11, clawd1211, reel 92 v3 = OPTION 3 sets). `scene` picks the view.
//   maze  s6 "maze": a top-down map under the wall; four tunnels lead in from the holes, Detective Clawd's torch lights each
//         one as it is dug out; three end in a dead end (X) on "lead nowhere", one reaches the vault (round steel door)
//   hunt  s8 "hunt": Raptor Clawd nets each bug in turn; three harmless ones fly off, the fourth is the dangerous one
//         (EXPLOIT); he builds a cage round it (the fix) and a "Fix ready / Sign here" tag gets signed
import React from "react";
import { CustomProps } from "../../src/Section";
import { BODY, HEAVY, INK, RUST, EMBER, PEN, TEAL, TEAL_D, popT } from "../../kit";
import { Wall, HoleShape, HeroView, Hero, placeHero, layOf, clamp, ease, kLin, GLOW, STEEL, STEEL_D, torchTip } from "./r92_site";

// ---------------------------------------------------------------- maze
const along = (pts: number[][], c: number) => {           // point at fraction c of a polyline, plus the drawn sub-polyline
  const seg = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1])); const L = seg.reduce((a, b) => a + b, 0);
  let d = c * L; const out = [pts[0]];
  for (let i = 0; i < seg.length; i++) {
    if (d <= seg[i]) { const u = seg[i] ? d / seg[i] : 0; const q = [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * u, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * u]; out.push(q); return { head: q, drawn: out }; }
    d -= seg[i]; out.push(pts[i + 1]);
  }
  return { head: pts[pts.length - 1], drawn: out };
};

const MazeScene: React.FC<{ t: number; p: any }> = ({ t, p }) => {
  const L = layOf(p), [bx, by, bw, bh] = L.box, m = p.maze, cs = m.cell;
  const cx = (c: number) => m.x0 + c * cs + cs / 2, cy = (r: number) => m.y0 + r * cs + cs / 2;
  const paths: any[] = p.paths;
  const carved = new Set<string>();
  paths.forEach((pa) => { for (let i = 1; i < pa.cells.length; i++) { const [c0, r0] = pa.cells[i - 1], [c1, r1] = pa.cells[i];
    for (let c = Math.min(c0, c1); c <= Math.max(c0, c1); c++) for (let r = Math.min(r0, r1); r <= Math.max(r0, r1); r++) carved.add(`${c},${r}`); } });
  (m.decoys ?? []).forEach((d: number[]) => carved.add(`${d[0]},${d[1]}`));
  const q = placeHero(p.hero, t);
  const active = paths.find((pa) => t >= pa.t0 && t < pa.t1 + 0.05) ?? null;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
      <div style={{ position: "absolute", left: bx, top: by, width: bw, height: bh, borderRadius: 22, overflow: "hidden", boxShadow: "0 10px 30px rgba(0,0,0,0.25)" }}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: -bx, top: -by }} shapeRendering="crispEdges">
          <rect x={bx} y={by} width={bw} height={bh} fill="#4A3428" />
          {Array.from({ length: m.cols * m.rows }).map((_, i) => {
            const c = i % m.cols, r = Math.floor(i / m.cols), x = m.x0 + c * cs, y = m.y0 + r * cs;
            if (carved.has(`${c},${r}`)) return <rect key={i} x={x} y={y} width={cs} height={cs} fill="#1A1410" />;
            return <g key={i}><rect x={x + 2} y={y + 2} width={cs - 4} height={cs - 4} fill="#B5451B" /><rect x={x + 2} y={y + 2} width={cs - 4} height={6} fill="#C9603A" /><rect x={x + 2} y={y + cs - 8} width={cs - 4} height={6} fill="#8E3514" /></g>;
          })}
          <rect x={bx} y={p.groundY} width={bw} height={by + bh - p.groundY} fill="#3A2A22" />
          <rect x={bx} y={p.groundY} width={bw} height={8} fill="#5E4433" />
        </svg>
        {/* the tunnels being dug and lit */}
        <svg width={1080} height={1920} style={{ position: "absolute", left: -bx, top: -by }}>
          {paths.map((pa, i) => {
            if (t < pa.t0) return null;
            const pts = pa.cells.map((c: number[]) => [cx(c[0]), cy(c[1])]); pts.unshift([cx(pa.cells[0][0]), m.y0 + m.rows * cs + cs * 0.4]);
            const { head, drawn } = along(pts, ease(clamp((t - pa.t0) / (pa.t1 - pa.t0))));
            const d = drawn.map((q: number[], k: number) => `${k ? "L" : "M"} ${q[0]} ${q[1]}`).join(" ");
            return <g key={i}>
              <path d={d} fill="none" stroke="#E8DFD2" strokeOpacity={0.28} strokeWidth={cs * 0.62} strokeLinejoin="round" strokeLinecap="round" />
              <path d={d} fill="none" stroke={pa.end === "vault" ? GLOW : EMBER} strokeWidth={12} strokeLinejoin="round" strokeLinecap="round" />
              {t < pa.t1 && <circle cx={head[0]} cy={head[1]} r={cs * 0.3} fill={GLOW} opacity={0.85} />}
            </g>;
          })}
        </svg>
        {/* entrances = the holes along the bottom of the map */}
        <div style={{ position: "absolute", left: -bx, top: -by, width: 1080, height: 1920 }}>
          {paths.map((pa, i) => <HoleShape key={i} cx={cx(pa.cells[0][0])} cy={m.y0 + m.rows * cs + cs * 0.55} s={1} k={0.75} />)}
        </div>
      </div>
      {/* dead ends and the vault */}
      {paths.map((pa, i) => {
        const [c, r] = pa.cells[pa.cells.length - 1], x = cx(c), y = cy(r);
        if (pa.end === "x") {
          if (t < pa.t1) return null; const e = popT(t, pa.t1, 340, 13);
          return <svg key={i} width={cs * 1.1} height={cs * 1.1} viewBox="0 0 10 10" style={{ position: "absolute", left: x - cs * 0.55, top: y - cs * 0.55, transform: `scale(${e})` }} shapeRendering="crispEdges">
            {[0, 1, 2, 3, 4, 5, 6, 7].map((j) => <g key={j}><rect x={1 + j} y={1 + j} width={2} height={2} fill={RUST} /><rect x={7 - j} y={1 + j} width={2} height={2} fill={RUST} /></g>)}
          </svg>;
        }
        return null;
      })}
      {(() => {
        const v = p.vault, x = cx(v.c), y = cy(v.r), R0 = v.r0 ?? cs * 1.05;
        const open = v.openAt !== undefined && t >= v.openAt ? ease(clamp((t - v.openAt) / 0.2)) : 0, glow = open > 0 ? 0.6 + 0.4 * Math.sin(t * 20) : 0;
        return <svg width={R0 * 3} height={R0 * 3} viewBox={`${-R0 * 1.5} ${-R0 * 1.5} ${R0 * 3} ${R0 * 3}`} style={{ position: "absolute", left: x - R0 * 1.5, top: y - R0 * 1.5, overflow: "visible" }}>
          {open > 0 && <circle cx={0} cy={0} r={R0 * (1.1 + 0.3 * glow)} fill={GLOW} opacity={0.35} />}
          <circle cx={0} cy={0} r={R0} fill="#5A6A70" stroke="#2B3A40" strokeWidth={10} />
          <circle cx={0} cy={0} r={R0 * 0.72} fill={open > 0 ? "#1A1410" : "#9AA3A6"} />
          <g transform={`translate(${R0 * 1.3 * open} 0) rotate(${180 * open})`} opacity={1 - open * 0.3}>
            <circle cx={0} cy={0} r={R0 * 0.7} fill="#C0C7C9" stroke="#5A6A70" strokeWidth={6} />
            {[0, 60, 120].map((a) => <rect key={a} x={-R0 * 0.55} y={-5} width={R0 * 1.1} height={10} fill="#5A6A70" transform={`rotate(${a})`} />)}
            <circle cx={0} cy={0} r={R0 * 0.16} fill="#2B3A40" />
          </g>
          {[0, 1, 2, 3, 4, 5, 6, 7].map((k) => <circle key={k} cx={Math.cos(k / 8 * Math.PI * 2) * R0 * 0.86} cy={Math.sin(k / 8 * Math.PI * 2) * R0 * 0.86} r={6} fill="#2B3A40" />)}
        </svg>;
      })()}
      {/* torch beam from Detective Clawd to the tunnel head */}
      {active && q.visible && (() => {
        const pts = active.cells.map((c: number[]) => [cx(c[0]), cy(c[1])]); pts.unshift([cx(active.cells[0][0]), m.y0 + m.rows * cs + cs * 0.4]);
        const { head } = along(pts, ease(clamp((t - active.t0) / (active.t1 - active.t0)))); const [tx, ty] = torchTip(q.x, q.y, q.u, q.pose);
        return <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}><polygon points={`${tx},${ty - 10} ${head[0] - cs * 0.4},${head[1]} ${head[0] + cs * 0.4},${head[1]} ${tx},${ty + 10}`} fill={GLOW} opacity={0.28} /></svg>;
      })()}
      <HeroView h={p.hero} t={t} />
    </div>
  );
};

// ---------------------------------------------------------------- hunt
const BugSprite: React.FC<{ x: number; y: number; s: number; t: number; bad?: boolean; wings?: boolean; op?: number }> = ({ x, y, s, t, bad, wings, op = 1 }) => {
  const w = Math.floor(t * 12) % 2;
  return <svg width={16 * s} height={12 * s} viewBox="0 0 16 12" shapeRendering="crispEdges" style={{ position: "absolute", left: x - 8 * s, top: y - 12 * s, opacity: op, overflow: "visible" }} data-clawd="prop">
    {wings && <g opacity={0.8}><rect x={3} y={w ? -3 : -1} width={4} height={3} fill={INK} /><rect x={9} y={w ? -3 : -1} width={4} height={3} fill={INK} /></g>}
    {bad && <g>{[2, 5, 8, 11].map((sx) => <rect key={sx} x={sx} y={0} width={2} height={2} fill={RUST} />)}</g>}
    <rect x={3} y={2} width={10} height={7} fill={bad ? "#3A0E04" : "#1A262B"} /><rect x={5} y={1} width={6} height={1} fill={bad ? "#3A0E04" : "#1A262B"} />
    {!bad && <rect x={7.5} y={2} width={1} height={7} fill="#3E5058" />}
    {[0, 1, 2].map((i) => <g key={i}><rect x={0 + (w && i === 1 ? 1 : 0)} y={4 + i * 2} width={3} height={1} fill="#1A262B" /><rect x={13 - (w && i === 1 ? 1 : 0)} y={4 + i * 2} width={3} height={1} fill="#1A262B" /></g>)}
    <rect x={5} y={3} width={2} height={2} fill={bad ? EMBER : INK} /><rect x={9} y={3} width={2} height={2} fill={bad ? EMBER : INK} />
    {bad && <g><rect x={5} y={7} width={6} height={1} fill={INK} />{[5, 7, 9].map((tx) => <rect key={tx} x={tx} y={8} width={1} height={1} fill={INK} />)}</g>}
  </svg>;
};

const HuntScene: React.FC<{ t: number; p: any }> = ({ t, p }) => {
  const L = layOf(p), K = L.k, gy = L.gy, bugs: any[] = p.bugs, q = placeHero(p.hero, t);
  const u = q.u, hy = 13 + q.pose.armRy + q.pose.seat;
  const hoop = [q.x + (37.5 - 15) * u * q.pose.sx, q.y - 22 * u + q.pose.dy * u + (hy - 1.5) * u * q.pose.sy];
  const cage = p.cage, tag = p.tag;
  const tagE = tag && t >= tag.at ? popT(t, tag.at, 300, 15) : 0;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
      <Wall L={L} />
      {bugs.map((b, i) => {
        const caught = b.caughtAt !== undefined && t >= b.caughtAt, rel = b.releaseAt !== undefined && t >= b.releaseAt, drop = b.dropAt !== undefined && t >= b.dropAt;
        const s = (b.s ?? 5) * K;
        if (rel) { const c = (t - b.releaseAt) / 0.5; if (c >= 1) return null;
          return <BugSprite key={i} x={hoop[0] + 60 * K * c} y={hoop[1] - 200 * K * c} s={s * (1 - 0.3 * c)} t={t} wings op={1 - c} />; }
        if (drop) { const c = ease(clamp((t - b.dropAt) / 0.12)); const tx = cage.x, ty = gy;
          const shake = cage.lockAt !== undefined && t >= cage.lockAt ? 0 : Math.sin(t * 50) * 3 * K;
          return <BugSprite key={i} x={hoop[0] + (tx - hoop[0]) * c + shake} y={hoop[1] + 6 * s + (ty - hoop[1] - 6 * s) * c} s={s} t={t} bad={b.bad} />; }
        if (caught) return <BugSprite key={i} x={hoop[0] + Math.sin(t * 40) * 3} y={hoop[1] + 6 * s} s={s * 0.8} t={t} bad={b.bad} />;
        const scut = Math.sin(t * 5 + i * 2) * 18 * K;
        return <BugSprite key={i} x={b.x + scut} y={gy} s={s} t={t} bad={b.bad} />;
      })}
      {cage && t >= cage.at && (() => {
        const c = ease(clamp((t - cage.at) / 0.16)), W0 = cage.w, H0 = cage.h, x0 = cage.x - W0 / 2, top = gy - H0;
        const lock = cage.lockAt !== undefined && t >= cage.lockAt ? popT(t, cage.lockAt, 340, 13) : 0;
        return <svg data-clawd="prop" width={W0 + 40} height={H0 + 40} viewBox={`-20 -20 ${W0 + 40} ${H0 + 40}`} style={{ position: "absolute", left: x0 - 20, top: top - 20, overflow: "visible" }} shapeRendering="crispEdges">
          <g transform={`translate(0 ${-(1 - c) * H0 * 1.2})`} opacity={clamp(c * 3)}>
            <rect x={-10} y={0} width={W0 + 20} height={14 * K} fill={STEEL_D} />
            {Array.from({ length: 6 }).map((_, i) => <rect key={i} x={i * (W0 - 10 * K) / 5} y={0} width={10 * K} height={H0} fill={STEEL} />)}
            <rect x={-10} y={H0 - 12 * K} width={W0 + 20} height={12 * K} fill={STEEL_D} />
          </g>
          {lock > 0 && <g transform={`translate(${W0 / 2} ${H0 * 0.55}) scale(${lock * K})`}><rect x={-14} y={-6} width={28} height={24} fill={GLOW} /><rect x={-8} y={-18} width={4} height={14} fill={STEEL_D} /><rect x={4} y={-18} width={4} height={14} fill={STEEL_D} /><rect x={-8} y={-18} width={16} height={4} fill={STEEL_D} /><rect x={-3} y={2} width={6} height={8} fill={TEAL_D} /></g>}
        </svg>;
      })()}
      {p.stamp && t >= p.stamp.at && !(p.stamp.until !== undefined && t >= p.stamp.until) && (() => {
        const st = p.stamp, c = clamp((t - st.at) / 0.12), sc = (2 - ease(c)) * (st.k ?? 1);
        return <div style={{ position: "absolute", left: st.x - 170, top: st.y - 52, width: 340, height: 104, border: `8px solid ${RUST}`, borderRadius: 12, boxSizing: "border-box", background: "rgba(245,247,246,0.94)",
          display: "flex", alignItems: "center", justifyContent: "center", ...HEAVY, fontSize: 60, letterSpacing: 2, color: RUST, transform: `rotate(-7deg) scale(${sc})`, opacity: clamp(c * 4) }}>EXPLOIT</div>;
      })()}
      <HeroView h={p.hero} t={t} />
      {tag && tagE > 0.01 && (
        <div data-clawd="prop" style={{ position: "absolute", left: tag.x, top: tag.y, width: tag.w, height: tag.h, transform: `rotate(${-4 + Math.sin(t * 3) * 1.5}deg) scale(${0.7 + 0.3 * tagE})`, transformOrigin: "50% 0%", opacity: clamp(tagE * 3) }}>
          <div style={{ position: "absolute", left: tag.w / 2 - 3, top: -40, width: 6, height: 44, background: STEEL_D }} />
          <div style={{ position: "absolute", inset: 0, borderRadius: 16, background: "#F5EBD8", border: `6px solid #8A5A34`, boxSizing: "border-box", boxShadow: "0 12px 26px rgba(0,0,0,0.4)", padding: "22px 28px" }}>
            <div style={{ position: "absolute", left: tag.w / 2 - 12, top: 10, width: 24, height: 24, borderRadius: 12, background: "#8A5A34" }} />
            <div style={{ ...HEAVY, fontSize: 54, color: TEAL_D, marginTop: 26, lineHeight: 1 }}>FIX READY</div>
            <div style={{ ...BODY, fontWeight: 800, fontSize: 40, color: TEAL_D, marginTop: 12, whiteSpace: "nowrap" }}>{tag.line}</div>
            <div style={{ position: "absolute", left: 28, right: 28, bottom: 30 }}>
              <div style={{ ...BODY, fontSize: 36, color: "#4A5A60" }}>Sign here</div>
              <div style={{ height: 4, background: TEAL_D, marginTop: 58 }} />
            </div>
            <svg width={tag.w - 60} height={100} viewBox="0 0 400 100" style={{ position: "absolute", left: 40, bottom: 24, overflow: "visible" }}>
              {(() => { const d = "M 30 70 C 50 20, 70 20, 66 64 C 64 84, 90 40, 110 44 C 124 48, 108 76, 132 66 C 150 58, 160 30, 176 40 C 190 50, 178 74, 200 64 C 226 52, 236 36, 252 48 C 262 56, 250 72, 276 60 L 330 46";
                const Ln = 520, c = tag.signAt !== undefined ? clamp((t - tag.signAt) / 0.3) : 0;
                return <path d={d} fill="none" stroke={PEN} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={Ln} strokeDashoffset={Ln * (1 - c)} />; })()}
            </svg>
            {tag.tickAt !== undefined && t >= tag.tickAt && (
              <svg width={70} height={70} viewBox="0 0 20 20" style={{ position: "absolute", right: 22, bottom: 50, transform: `scale(${popT(t, tag.tickAt, 340, 13)})` }}>
                <circle cx={10} cy={10} r={9.5} fill={RUST} /><path d="M5.5 10.3 L8.6 13.2 L14.6 6.9" fill="none" stroke={INK} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" /></svg>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

const R92V3: React.FC<CustomProps> = ({ t, props }) => {
  const p = props ?? {};
  if (t < (p.at ?? 0) || (p.until !== undefined && t >= p.until)) return null;
  if (p.scene === "maze") return <MazeScene t={t} p={p} />;
  if (p.scene === "hunt") return <HuntScene t={t} p={p} />;
  return null;
};
export default R92V3;
