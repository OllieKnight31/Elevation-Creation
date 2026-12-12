// r92_v5_site (2026-12-11, clawd1211, reel 92 v5 = fresh word-plays). `scene` picks the view.
//   probe  s6: Detective Clawd pokes a long probe pole into each hole; three thunk on the brick behind ("in?", "lead",
//          "nowhere"), the last one goes deep and yanks him in
//   xray   s8: Raptor Clawd scans each hole with x-ray goggles; three show a dead end, the fourth shows the monster
//          (EXPLOIT); he bricks it up and a blueprint "Fix ready" gets signed off
import React from "react";
import { CustomProps } from "../../src/Section";
import { BODY, HEAVY, INK, RUST, EMBER, PEN, TEAL, TEAL_D, popT } from "../../kit";
import { Wall, HoleShape, HeroView, placeHero, layOf, HH, HW, clamp, ease, kLin, GLOW, MORTAR } from "./r92_site";

const XC = "#7FE3F0";

const Thunk: React.FC<{ x: number; y: number; at: number; t: number; k: number }> = ({ x, y, at, t, k }) => {
  const c = (t - at) / 0.3; if (c < 0 || c >= 1) return null;
  return <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }} shapeRendering="crispEdges">
    {[0, 1, 2, 3, 4, 5].map((i) => { const a = i / 6 * Math.PI * 2 + 0.3, d = (18 + 80 * c) * k, z = (18 - 10 * c) * k;
      return <rect key={i} x={x + Math.cos(a) * d - z / 2} y={y + Math.sin(a) * d - z / 2} width={z} height={z} fill={i % 2 ? GLOW : "#E8DFD2"} opacity={1 - c} />; })}
  </svg>;
};

const ProbeScene: React.FC<{ t: number; p: any }> = ({ t, p }) => {
  const L = layOf(p), K = L.k, holes: any[] = p.holes, q = placeHero(p.hero, t);
  const u = q.u, hand = [q.x + 15 * u * q.pose.sx, q.y - 22 * u + q.pose.dy * u + (14 + q.pose.armRy + q.pose.seat) * u * q.pose.sy];
  const pokes: any[] = p.pokes ?? [];
  const on = p.poleFrom !== undefined && t >= p.poleFrom && !(p.poleUntil !== undefined && t >= p.poleUntil);
  let tip: number[] = [hand[0] + 150 * K, hand[1] - 70 * K];
  for (const pk of pokes) {
    const h = holes[pk.hole], tgt = [h.x, h.y], s0 = pk.at - 0.12;
    if (t >= s0 && t < pk.at) { const c = ease((t - s0) / 0.12); tip = [tip[0] + (tgt[0] - tip[0]) * c, tip[1] + (tgt[1] - tip[1]) * c]; }
    else if (t >= pk.at && t < pk.at + (pk.kind === "yank" ? 9 : 0.22)) tip = tgt;
  }
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
      <Wall L={L}>{holes.map((h, i) => <HoleShape key={i} cx={h.x} cy={h.y} s={t < h.at ? 0 : popT(t, h.at, 320, 13)} k={K} />)}</Wall>
      {on && q.visible && <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, opacity: kLin(p.hero.op, t, 1) }}>
        {/* fixpass1211: the bounds tag sits on the pole itself (it was on this full-frame svg wrapper) */}
        <g data-clawd="prop">
        <line x1={hand[0]} y1={hand[1]} x2={tip[0]} y2={tip[1]} stroke="#8A5A34" strokeWidth={10 * K * u / 13} strokeLinecap="square" />
        <line x1={hand[0]} y1={hand[1] - 3} x2={tip[0]} y2={tip[1] - 3} stroke="#A8744A" strokeWidth={3 * K} />
        <rect x={tip[0] - 9 * K} y={tip[1] - 9 * K} width={18 * K} height={18 * K} fill={RUST} />
        </g>
      </svg>}
      <HeroView h={p.hero} t={t} />
      {pokes.filter((pk) => pk.kind !== "yank").map((pk, i) => <Thunk key={i} x={holes[pk.hole].x} y={holes[pk.hole].y} at={pk.at} t={t} k={K} />)}
      {pokes.filter((pk) => pk.kind === "yank" && t >= pk.at).map((pk, i) => {
        const h = holes[pk.hole], c = clamp((t - pk.at) / 0.3);
        return <svg key={"y" + i} width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
          {[0, 1, 2].map((r) => <line key={r} x1={h.x - (70 + r * 30) * K} y1={h.y - (40 - r * 40) * K} x2={h.x - (130 + r * 40) * K * (1 - c)} y2={h.y - (40 - r * 40) * K} stroke={INK} strokeWidth={6 * K} opacity={1 - c} />)}
        </svg>;
      })}
    </div>
  );
};

// ---------------------------------------------------------------- xray
const XrayScene: React.FC<{ t: number; p: any }> = ({ t, p }) => {
  const L = layOf(p), K = L.k, holes: any[] = p.holes, q = placeHero(p.hero, t), u = q.u;
  const scan: [number, number][] = p.scan ?? [];
  let si = -1; for (const [s, i] of scan) if (t >= s) si = i;
  const scanOn = p.scanUntil === undefined || t < p.scanUntil;
  const eye = [q.x + 3 * u * q.pose.sx, q.y - 13 * u + q.pose.dy * u];
  const bp = p.blueprint, be = bp && t >= bp.at ? popT(t, bp.at, 300, 15) : 0;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
      <Wall L={L}>
        {holes.map((h, i) => {
          const patched = h.patchAt !== undefined && t >= h.patchAt;
          const seen = (h.seenAt !== undefined && t >= h.seenAt) && !patched;
          const w = HW * K * 0.86, hh = HH * K * 0.8;
          return <React.Fragment key={i}>
            <HoleShape cx={h.x} cy={h.y} s={1} k={K} />
            {seen && <svg width={w} height={hh} viewBox="0 0 40 30" style={{ position: "absolute", left: h.x - w / 2, top: h.y - hh / 2 }} shapeRendering="crispEdges">
              <rect x={0} y={0} width={40} height={30} fill="#0B2A33" />
              {h.real ? <g>
                {[0, 1, 2, 3].map((r) => <rect key={r} x={6 + r * 2} y={4 + r * 2} width={28 - r * 4} height={22 - r * 4} fill="none" stroke={XC} strokeWidth={0.6} opacity={0.6 - r * 0.12} />)}
                <rect x={13} y={7} width={14} height={9} fill={XC} /><rect x={15} y={10} width={3} height={3} fill={EMBER} /><rect x={22} y={10} width={3} height={3} fill={EMBER} />
                {[15, 18, 21, 24].map((x) => <rect key={x} x={x} y={16} width={2} height={3} fill={XC} />)}
                {[0, 1, 2].map((r) => <rect key={"r" + r} x={14} y={20 + r * 2} width={12} height={1} fill={XC} opacity={0.8} />)}
              </g> : <g>
                {[0, 1, 2, 3].map((r) => <rect key={r} x={8} y={6 + r * 5} width={24} height={1} fill={XC} opacity={0.5} />)}
                {[0, 1, 2].map((r) => <rect key={"v" + r} x={12 + r * 8 + (r % 2) * 2} y={6} width={1} height={16} fill={XC} opacity={0.5} />)}
                <rect x={8} y={6} width={24} height={16} fill="none" stroke={XC} strokeWidth={0.8} />
              </g>}
            </svg>}
            {h.failAt !== undefined && t >= h.failAt && !patched && (() => { const e = popT(t, h.failAt, 340, 13), z = 70 * K;
              return <svg width={z} height={z} viewBox="0 0 10 10" style={{ position: "absolute", left: h.x + w / 2 - z * 0.6, top: h.y - hh / 2 - z * 0.4, transform: `scale(${e})` }} shapeRendering="crispEdges">
                {[0, 1, 2, 3, 4, 5, 6, 7].map((j) => <g key={j}><rect x={1 + j} y={1 + j} width={2} height={2} fill={RUST} /><rect x={7 - j} y={1 + j} width={2} height={2} fill={RUST} /></g>)}</svg>; })()}
            {patched && <svg width={HW * K} height={HH * K} viewBox="0 0 34 31" style={{ position: "absolute", left: h.x - HW * K / 2, top: h.y - HH * K / 2, transform: `scale(${popT(t, h.patchAt, 360, 12)})` }} shapeRendering="crispEdges">
              {[[2, 3, 14], [18, 3, 14], [2, 11, 8], [12, 11, 14], [28, 11, 4], [2, 19, 14], [18, 19, 14]].map(([x, y, w2], j) => <g key={j}><rect x={x} y={y} width={w2} height={7} fill="#E8875A" /><rect x={x} y={y} width={w2} height={1.5} fill="#F2A57E" /></g>)}
              <rect x={0} y={0} width={34} height={31} fill="none" stroke={MORTAR} strokeWidth={1.2} /></svg>}
          </React.Fragment>;
        })}
      </Wall>
      {scanOn && si >= 0 && q.visible && (() => {
        const h = holes[si], w = HW * K * 0.5, hh = HH * K * 0.45, fl = 0.22 + 0.06 * Math.sin(t * 30);
        return <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
          <polygon points={`${eye[0]},${eye[1] - 6} ${h.x - w},${h.y - hh} ${h.x + w},${h.y - hh} ${h.x + w},${h.y + hh} ${h.x - w},${h.y + hh} ${eye[0]},${eye[1] + 6}`} fill={XC} opacity={fl} />
        </svg>;
      })()}
      {p.stamp && t >= p.stamp.at && !(p.stamp.until !== undefined && t >= p.stamp.until) && (() => {
        const st = p.stamp, c = clamp((t - st.at) / 0.12), sc = (2 - ease(c)) * (st.k ?? 1);
        return <div style={{ position: "absolute", left: st.x - 170, top: st.y - 52, width: 340, height: 104, border: `8px solid ${RUST}`, borderRadius: 12, boxSizing: "border-box", background: "rgba(245,247,246,0.94)",
          display: "flex", alignItems: "center", justifyContent: "center", ...HEAVY, fontSize: 60, letterSpacing: 2, color: RUST, transform: `rotate(-7deg) scale(${sc})`, opacity: clamp(c * 4) }}>EXPLOIT</div>;
      })()}
      <HeroView h={p.hero} t={t} />
      {bp && be > 0.01 && (
        <div data-clawd="prop" style={{ position: "absolute", left: bp.x, top: bp.y, width: bp.w, height: bp.h, transform: `translateY(${(1 - be) * 50}px) scale(${0.85 + 0.15 * be})`, transformOrigin: "50% 100%", opacity: clamp(be * 3) }}>
          <div style={{ position: "absolute", inset: 0, borderRadius: 10, background: "#1F4E8C", boxShadow: "0 14px 30px rgba(0,0,0,0.45)", overflow: "hidden", padding: "26px 30px", boxSizing: "border-box",
            backgroundImage: "linear-gradient(rgba(255,255,255,0.14) 2px, transparent 2px), linear-gradient(90deg, rgba(255,255,255,0.14) 2px, transparent 2px)", backgroundSize: "40px 40px" }}>
            <div style={{ position: "absolute", inset: 10, border: "3px solid rgba(255,255,255,0.75)", borderRadius: 6 }} />
            <div style={{ ...HEAVY, fontSize: 60, color: "#FFFFFF", lineHeight: 1, marginTop: 8 }}>FIX READY</div>
            <div style={{ ...BODY, fontWeight: 600, fontSize: 40, color: "#DCE8F7", marginTop: 20, whiteSpace: "nowrap" }}>{bp.line1}</div>
            <div style={{ ...BODY, fontWeight: 800, fontSize: 48, color: "#FFFFFF", marginTop: 4, whiteSpace: "nowrap" }}>{bp.line2}</div>
            <div style={{ position: "absolute", left: 30, right: 30, bottom: 34 }}>
              <div style={{ ...BODY, fontSize: 36, color: "#DCE8F7" }}>Sign off</div>
              <div style={{ height: 4, background: "#FFFFFF", marginTop: 60 }} />
            </div>
            <svg width={bp.w - 80} height={100} viewBox="0 0 400 100" style={{ position: "absolute", left: 40, bottom: 30, overflow: "visible" }}>
              {(() => { const d = "M 30 70 C 50 20, 70 20, 66 64 C 64 84, 90 40, 110 44 C 124 48, 108 76, 132 66 C 150 58, 160 30, 176 40 C 190 50, 178 74, 200 64 C 226 52, 236 36, 252 48 C 262 56, 250 72, 276 60 L 330 46";
                const Ln = 520, c = bp.signAt !== undefined ? clamp((t - bp.signAt) / 0.3) : 0;
                return <path d={d} fill="none" stroke="#FFFFFF" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={Ln} strokeDashoffset={Ln * (1 - c)} />; })()}
            </svg>
            {bp.tickAt !== undefined && t >= bp.tickAt && (
              <svg width={70} height={70} viewBox="0 0 20 20" style={{ position: "absolute", right: 26, bottom: 54, transform: `scale(${popT(t, bp.tickAt, 340, 13)})` }}>
                <circle cx={10} cy={10} r={9.5} fill={RUST} /><path d="M5.5 10.3 L8.6 13.2 L14.6 6.9" fill="none" stroke={INK} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" /></svg>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

const R92V5: React.FC<CustomProps> = ({ t, props }) => {
  const p = props ?? {};
  if (t < (p.at ?? 0) || (p.until !== undefined && t >= p.until)) return null;
  if (p.scene === "probe") return <ProbeScene t={t} p={p} />;
  if (p.scene === "xray") return <XrayScene t={t} p={p} />;
  return null;
};
export default R92V5;
