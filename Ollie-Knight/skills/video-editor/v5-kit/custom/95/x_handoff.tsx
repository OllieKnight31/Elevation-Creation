// Reel 95 explainer (idea: jobs you do by hand move off your plate to Claude). Two columns, YOU and Claude (real logo).
// Plain job tiles land in YOU on the spoken words, YOU punches on "hand", then the tiles arc across to Claude one by one
// on "take that off", and YOU gets an EMPTY tick on "plate". Tiles are plain bars, never a drawn app.
// props: at, jobs[3] (tiles land), handAt, move[3] (tiles cross), clearAt, out, v ("a" white tiles, "b" outlined, numbered,
//        "c" a round plate the tiles slide off into Claude's logo, "d" a to do list Claude's logo ticks off row by row)
import React from "react";
import { Img } from "remotion";
import { CustomProps } from "../../src/Section";
import { asset, lin, popT, punch, HEAVY, INK, EMBER, RUST, TEAL_D, DIM, TickCircle, BlockWord } from "../../kit";

const L = { x: 95, w: 380 }, R = { x: 605, w: 380 };
const ROWS = [430, 545, 660];

const JobTile: React.FC<{ x: number; y: number; w: number; s: number; n: number; v: string; done: boolean }> = ({ x, y, w, s, n, v, done }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: 92, borderRadius: 16, transform: `scale(${s})`,
    background: v === "b" ? TEAL_D : "#fff", border: v === "b" ? `5px solid ${done ? EMBER : INK}` : undefined,
    boxShadow: v === "b" ? undefined : "0 10px 22px rgba(0,0,0,0.3)", boxSizing: "border-box", padding: "0 22px", display: "flex", alignItems: "center", gap: 18 }}>
    <div style={{ width: 46, height: 46, borderRadius: 23, background: done ? RUST : v === "b" ? DIM : "#d9dcdb", color: INK, ...HEAVY, fontSize: 26,
      display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{v === "b" ? n : ""}</div>
    <div>
      <div style={{ height: 14, width: w * 0.5, borderRadius: 7, background: v === "b" ? "rgba(245,247,246,0.55)" : "#cfd3d2" }} />
      <div style={{ height: 11, width: w * 0.36, borderRadius: 6, background: v === "b" ? "rgba(245,247,246,0.3)" : "#e6e8e8", marginTop: 12 }} />
    </div>
  </div>
);

const AB = (({ t, props: p }) => {
  const v: string = p.v ?? "a";
  const at: number = p.at ?? 0;
  const jobs: number[] = p.jobs ?? [at, at + 0.2, at + 0.4];
  const move: number[] = p.move ?? [at + 1, at + 1.2, at + 1.4];
  const out: number = p.out ?? 1e9;
  const fade = 1 - lin(t, out - 0.12, out, 0, 1);
  const e = popT(t, at, 280, 16);
  const hp = punch(t, p.handAt, 1.18);
  const cleared = p.clearAt !== undefined && t >= p.clearAt;
  return (
    <div style={{ position: "absolute", inset: 0, opacity: fade, transform: `translateY(${p.dy ?? 0}px) scale(${p.scale ?? 1})`, transformOrigin: "540px 540px" }}>
      {/* column frames */}
      {[L, R].map((c, i) => (
        <div key={i} style={{ position: "absolute", left: c.x - 20, top: 290, width: c.w + 40, height: 500, borderRadius: 26,
          border: `5px ${i === 0 && cleared ? "solid" : "dashed"} ${i === 0 ? (cleared ? EMBER : DIM) : DIM}`, opacity: e, transform: `translateY(${(1 - e) * 40}px)` }} />
      ))}
      <div style={{ position: "absolute", left: L.x, width: L.w, top: 318, textAlign: "center", ...HEAVY, fontSize: 70, color: INK, opacity: e,
        transform: `scale(${hp})` }}>YOU</div>
      <div style={{ position: "absolute", left: R.x, width: R.w, top: 312, display: "flex", justifyContent: "center", alignItems: "center", gap: 16, opacity: e }}>
        <Img src={asset("shared/logos/claude.icon.svg")} style={{ width: 78, height: 78, transform: `rotate(${3 * Math.sin(t * 2)}deg)` }} />
        <div style={{ ...HEAVY, fontSize: 64, color: INK }}>CLAUDE</div>
      </div>
      {p.handLabel && p.handAt !== undefined && !cleared && <BlockWord text={p.handLabel} t={t} at={p.handAt} x={L.x + L.w / 2} y={802} size={42} rot={-3} />}
      {jobs.map((j, i) => {
        if (t < j) return null;
        const m = lin(t, move[i], move[i] + 0.3, 0, 1); const em = 1 - Math.pow(1 - m, 3);
        const x = L.x + (R.x - L.x) * em; const y = ROWS[i] - Math.sin(em * Math.PI) * 70;
        const s = popT(t, j) * (m > 0 && m < 1 ? 1.04 : 1);
        return <JobTile key={i} x={x} y={y} w={L.w} s={s} n={i + 1} v={v} done={m >= 1} />;
      })}
      {move.map((m, i) => (t >= m + 0.3 ? <TickCircle key={i} t={t} at={m + 0.3} x={R.x + R.w - 8} y={ROWS[i] + 46} d={62} /> : null))}
      {cleared && (
        <div style={{ position: "absolute", left: 540, top: 772, transform: `translate(-50%,-50%) rotate(-4deg) scale(${popT(t, p.clearAt, 420, 14)})`,
          ...HEAVY, fontSize: 56, color: INK, background: RUST, padding: "6px 24px", borderRadius: 14, border: `6px solid ${INK}`, whiteSpace: "nowrap" }}>{p.clearText ?? "CLEARED"}</div>
      )}
    </div>
  );
}) as React.FC<CustomProps>;

// v "c": a round PLATE holds the job tiles; on "take that off" each tile slides off the plate into Claude's logo, which
// bounces as it takes it, and the empty plate gets OFF YOUR PLATE.
const Plate: React.FC<{ t: number; p: any }> = ({ t, p }) => {
  const at: number = p.at ?? 0;
  const jobs: number[] = p.jobs ?? [at, at + 0.2, at + 0.4];
  const move: number[] = p.move ?? [at + 1, at + 1.2, at + 1.4];
  const out: number = p.out ?? 1e9;
  const fade = 1 - lin(t, out - 0.12, out, 0, 1);
  const e = popT(t, at, 280, 16);
  const hp = punch(t, p.handAt, 1.08);
  const cleared = p.clearAt !== undefined && t >= p.clearAt;
  const PX = 330, PY = 575, PR = 225, CX = 830, CY = 520;
  const bounce = move.reduce((s, m) => s * (t >= m + 0.3 ? punch(t, m + 0.3, 1.14) : 1), 1);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: fade, transform: `scale(${1 + 0.02 * Math.max(0, t - at)})`, transformOrigin: "540px 540px" }}>
      <div style={{ position: "absolute", left: PX - 250, width: 500, top: 262, textAlign: "center", ...HEAVY, fontSize: 58, color: INK, opacity: e }}>YOUR PLATE</div>
      <div style={{ position: "absolute", left: PX - PR, top: PY - PR, width: PR * 2, height: PR * 2, borderRadius: PR, border: `8px solid ${cleared ? EMBER : INK}`,
        transform: `scale(${e * hp})`, boxSizing: "border-box" }}>
        <div style={{ position: "absolute", inset: 30, borderRadius: PR, border: `4px dashed ${DIM}` }} />
      </div>
      <div style={{ position: "absolute", left: CX - 95, top: CY - 95, width: 190, height: 190, transform: `scale(${e * bounce})` }}>
        <Img src={asset("shared/logos/claude.icon.svg")} style={{ width: 190, height: 190, transform: `rotate(${3 * Math.sin(t * 2)}deg)` }} />
      </div>
      <div style={{ position: "absolute", left: CX - 200, width: 400, top: CY + 112, textAlign: "center", ...HEAVY, fontSize: 54, color: INK, opacity: e }}>CLAUDE</div>
      {move.map((m, i) => (t >= m + 0.3 ? <TickCircle key={i} t={t} at={m + 0.3} x={CX - 90 + i * 90} y={CY + 215} d={64} /> : null))}
      {jobs.map((j, i) => {
        if (t < j) return null;
        const m = lin(t, move[i], move[i] + 0.3, 0, 1); if (m >= 1) return null;
        const em = m * m * (3 - 2 * m);
        const x0 = PX - 135, y0 = PY - 115 + i * 82;
        const x = x0 + (CX - 135 - x0) * em, y = y0 + (CY - 30 - y0) * em - Math.sin(em * Math.PI) * 90;
        const s = popT(t, j) * (1 - 0.75 * em);
        return <div key={i} style={{ position: "absolute", left: x, top: y, width: 270, height: 62, borderRadius: 31, background: "#fff", transform: `rotate(${(i - 1) * 4}deg) scale(${s})`,
          boxShadow: "0 10px 22px rgba(0,0,0,0.3)", display: "flex", alignItems: "center", padding: "0 22px", gap: 14, boxSizing: "border-box" }}>
          <div style={{ width: 30, height: 30, borderRadius: 15, background: RUST, flexShrink: 0 }} />
          <div style={{ height: 13, width: 150 - i * 25, borderRadius: 7, background: "#cfd3d2" }} />
        </div>;
      })}
      {cleared && (
        <div style={{ position: "absolute", left: PX, top: PY, transform: `translate(-50%,-50%) rotate(-6deg) scale(${popT(t, p.clearAt, 420, 14)})`,
          ...HEAVY, fontSize: 50, color: INK, background: RUST, padding: "6px 22px", borderRadius: 14, border: `6px solid ${INK}`, whiteSpace: "nowrap" }}>{p.clearText ?? "CLEARED"}</div>
      )}
    </div>
  );
};

// v "d": a to do list. Three plain rows with empty boxes land on the spoken words, BY HAND stamps on "hand"; on "take
// that off" Claude's logo drops into each row's box in turn and a pen strike crosses the row out; OFF YOUR PLATE below.
const List: React.FC<{ t: number; p: any }> = ({ t, p }) => {
  const at: number = p.at ?? 0;
  const jobs: number[] = p.jobs ?? [at, at + 0.2, at + 0.4];
  const move: number[] = p.move ?? [at + 1, at + 1.2, at + 1.4];
  const out: number = p.out ?? 1e9;
  const fade = 1 - lin(t, out - 0.12, out, 0, 1);
  const cleared = p.clearAt !== undefined && t >= p.clearAt;
  const ROW = [300, 425, 550], X = 110, W = 860;
  return (
    <div style={{ position: "absolute", inset: 0, opacity: fade, transform: `translateY(${-8 * Math.max(0, t - at)}px)` }}>
      {jobs.map((j, i) => {
        if (t < j) return null;
        const e = popT(t, j, 300, 16); const y = ROW[i];
        const sp = lin(t, move[i] + 0.12, move[i] + 0.3, 0, 1);
        return <div key={i} style={{ position: "absolute", left: X, top: y, width: W, height: 100, opacity: Math.min(1, e * 2), transform: `translateX(${(1 - e) * -80}px)` }}>
          <div style={{ position: "absolute", left: 0, top: 10, width: 80, height: 80, borderRadius: 14, border: `6px solid ${INK}`, boxSizing: "border-box" }} />
          {t >= move[i] && <Img src={asset("shared/logos/claude.icon.svg")} style={{ position: "absolute", left: 6, top: 16, width: 68, height: 68, transform: `scale(${popT(t, move[i], 420, 13)})` }} />}
          <div style={{ position: "absolute", left: 120, top: 30, height: 18, width: 440 - i * 70, borderRadius: 9, background: t >= move[i] ? DIM : "rgba(245,247,246,0.7)" }} />
          <div style={{ position: "absolute", left: 120, top: 60, height: 12, width: 300 - i * 40, borderRadius: 6, background: DIM }} />
          <div style={{ position: "absolute", left: 105, top: 44, height: 12, width: (470 - i * 70) * sp, borderRadius: 6, background: EMBER, transform: "rotate(-2deg)" }} />
        </div>;
      })}
      {p.handAt !== undefined && t >= p.handAt && !cleared && <BlockWord text={p.handLabel ?? "BY HAND"} t={t} at={p.handAt} x={540} y={735} size={58} rot={-4} />}
      {cleared && (
        <div style={{ position: "absolute", left: 540, top: 740, transform: `translate(-50%,-50%) rotate(-4deg) scale(${popT(t, p.clearAt, 420, 14)})`,
          ...HEAVY, fontSize: 56, color: INK, background: RUST, padding: "6px 24px", borderRadius: 14, border: `6px solid ${INK}`, whiteSpace: "nowrap" }}>{p.clearText ?? "CLEARED"}</div>
      )}
    </div>
  );
};

export default ((all: CustomProps) => {
  if (all.props.v === "c") return <Plate t={all.t} p={all.props} />;
  if (all.props.v === "d") return <List t={all.t} p={all.props} />;
  return <AB {...all} />;
}) as React.FC<CustomProps>;
