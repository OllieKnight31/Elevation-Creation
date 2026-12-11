// Reel 95 explainer (idea: Claude works in the browser while you do something else). Two lanes running at the same
// time: Claude's lane (real logo) fills job by job on the spoken words, your lane appears on "you're" and fills on
// "doing", SOMETHING ELSE lands on "something", both tick on "else". A NOW line sweeps across both lanes.
// props: at, jobs[] (Claude lane segment ticks), youAt, youGo, elseAt, doneAt, out,
//        v ("a" solid bars, "b" segmented blocks that light up, "c" two upright columns side by side that fill from the bottom)
import React from "react";
import { Img } from "remotion";
import { CustomProps } from "../../src/Section";
import { asset, lin, popT, HEAVY, INK, EMBER, RUST, DIM, TickCircle, BlockWord } from "../../kit";

const X0 = 250, W = 700;
const LANE = [{ y: 400 }, { y: 610 }];

const Bar: React.FC<{ y: number; f: number; v: string; segs: number; t: number }> = ({ y, f, v, segs, t }) => (
  v === "b"
    ? <div style={{ position: "absolute", left: X0, top: y, width: W, height: 76, display: "flex", gap: 10 }}>
        {Array.from({ length: segs }).map((_, i) => <div key={i} style={{ flex: 1, borderRadius: 12, border: `5px solid ${INK}`, background: f * segs > i + 0.5 ? EMBER : "transparent", transform: `scale(${f * segs > i + 0.5 && f * segs < i + 1.5 ? 1 + 0.06 * Math.abs(Math.sin(t * 7)) : 1})` }} />)}
      </div>
    : <div style={{ position: "absolute", left: X0, top: y, width: W, height: 76, borderRadius: 38, border: `5px solid ${INK}`, background: DIM, overflow: "hidden" }}>
        <div style={{ width: `${f * 100}%`, height: "100%", background: `repeating-linear-gradient(-45deg, ${EMBER} 0 22px, #E2693A 22px 44px)`, backgroundSize: "62px 62px", backgroundPosition: `${(t * 90) % 62}px 0` }} />
      </div>
);

const AB = (({ t, props: p }) => {
  const v: string = p.v ?? "a";
  const at: number = p.at ?? 0;
  const jobs: number[] = p.jobs ?? [at + 0.3, at + 0.8];
  const out: number = p.out ?? 1e9;
  const doneAt: number = p.doneAt ?? 1e9;
  const fade = 1 - lin(t, out - 0.12, out, 0, 1);
  const e1 = popT(t, at, 260, 16);
  const e2 = p.youAt !== undefined ? popT(t, p.youAt, 260, 16) : 0;
  // Claude lane: steps up on each job word, creeps between them so it never sits still
  const cf = Math.min(1, jobs.reduce((s, j) => s + (t >= j ? popT(t, j, 300, 18) * 0.28 : 0), 0) + lin(t, at, doneAt, 0, 0.16));
  const yf = p.youGo !== undefined ? lin(t, p.youGo, doneAt, 0, 0.85) + (t >= doneAt ? 0.15 * popT(t, doneAt) : 0) : 0;
  const cfin = t >= doneAt ? cf + (1 - cf) * popT(t, doneAt) : cf;
  const nowX = X0 + W * lin(t, at, (p.out ?? at + 2.4), 0.05, 0.98);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: fade, transform: `scale(${1 + (p.push ?? 0.02) * Math.max(0, t - at)})`, transformOrigin: "540px 535px" }}>
      <div style={{ opacity: Math.min(1, e1 * 2), transform: `translateX(${(1 - e1) * -60}px)` }}>
        <Img src={asset("shared/logos/claude.icon.svg")} style={{ position: "absolute", left: 90, top: LANE[0].y - 18, width: 112, height: 112, transform: `rotate(${3 * Math.sin(t * 2)}deg)` }} />
        <div style={{ position: "absolute", left: X0, top: LANE[0].y - 82, ...HEAVY, fontSize: 52, color: INK }}>{p.claudeLabel ?? "BROWSER JOBS"}</div>
        <Bar y={LANE[0].y} f={cfin} v={v} segs={6} t={t} />
      </div>
      {t >= (p.youAt ?? 1e9) && (
        <div style={{ opacity: Math.min(1, e2 * 2), transform: `translateX(${(1 - e2) * -60}px)` }}>
          <div style={{ position: "absolute", left: 60, top: LANE[1].y + 8, width: 172, textAlign: "center", ...HEAVY, fontSize: 56, color: INK }}>YOU</div>
          <Bar y={LANE[1].y} f={Math.min(1, yf)} v={v} segs={6} t={t} />
          {p.elseAt !== undefined && <BlockWord text={p.elseText ?? "SOMETHING ELSE"} t={t} at={p.elseAt} x={X0 + W / 2} y={LANE[1].y + 150} size={52} rot={-2} />}
        </div>
      )}
      {/* NOW line across both lanes: the two jobs run at the same moment */}
      {e2 > 0 && <div style={{ position: "absolute", left: nowX - 4, top: LANE[0].y - 20, width: 8, height: LANE[1].y - LANE[0].y + 116, borderRadius: 4, background: RUST, opacity: e2 }} />}
      {t >= doneAt && <TickCircle t={t} at={doneAt} x={X0 + W + 8} y={LANE[0].y + 38} d={80} />}
      {t >= doneAt + 0.08 && <TickCircle t={t} at={doneAt + 0.08} x={X0 + W + 8} y={LANE[1].y + 38} d={80} />}
    </div>
  );
}) as React.FC<CustomProps>;

// v "c": two upright columns side by side, Claude's (real logo) and YOURS. Claude's column fills block by block on the job
// words, yours joins on "you're" and fills on "doing", SOMETHING ELSE lands under it, both get a tick on "else".
const Col: React.FC<{ x: number; f: number; t: number }> = ({ x, f, t }) => (
  <div style={{ position: "absolute", left: x, top: 390, width: 230, height: 360, borderRadius: 26, border: `6px solid ${INK}`, boxSizing: "border-box", padding: 12,
    display: "flex", flexDirection: "column-reverse", gap: 10 }}>
    {Array.from({ length: 5 }).map((_, i) => {
      const on = f * 5 > i + 0.5;
      return <div key={i} style={{ flex: 1, borderRadius: 10, background: on ? EMBER : DIM, transform: `scaleX(${on && f * 5 < i + 1.5 ? 1 + 0.05 * Math.abs(Math.sin(t * 7)) : 1})` }} />;
    })}
  </div>
);
const Cols: React.FC<{ t: number; p: any }> = ({ t, p }) => {
  const at: number = p.at ?? 0;
  const jobs: number[] = p.jobs ?? [at + 0.3, at + 0.8];
  const out: number = p.out ?? 1e9;
  const doneAt: number = p.doneAt ?? 1e9;
  const fade = 1 - lin(t, out - 0.12, out, 0, 1);
  const e1 = popT(t, at, 260, 16);
  const e2 = p.youAt !== undefined ? popT(t, p.youAt, 260, 16) : 0;
  const cf0 = Math.min(1, jobs.reduce((s, j) => s + (t >= j ? popT(t, j, 300, 18) * 0.3 : 0), 0) + lin(t, at, doneAt, 0, 0.18));
  const cf = t >= doneAt ? cf0 + (1 - cf0) * popT(t, doneAt) : cf0;
  const yf = p.youGo !== undefined ? lin(t, p.youGo, doneAt, 0, 0.8) + (t >= doneAt ? 0.2 * popT(t, doneAt) : 0) : 0;
  const LX = 170, RX = 680;
  return (
    <div style={{ position: "absolute", inset: 0, opacity: fade, transform: `scale(${1 + (p.push ?? 0.02) * Math.max(0, t - at)})`, transformOrigin: "540px 560px" }}>
      <div style={{ opacity: Math.min(1, e1 * 2), transform: `translateY(${(1 - e1) * 50}px)` }}>
        <Img src={asset("shared/logos/claude.icon.svg")} style={{ position: "absolute", left: LX + 55, top: 262, width: 110, height: 110, transform: `rotate(${3 * Math.sin(t * 2)}deg)` }} />
        <Col x={LX - 5} f={cf} t={t} />
      </div>
      {t >= (p.youAt ?? 1e9) && (
        <div style={{ opacity: Math.min(1, e2 * 2), transform: `translateY(${(1 - e2) * 50}px)` }}>
          <div style={{ position: "absolute", left: RX - 60, width: 340, top: 280, textAlign: "center", ...HEAVY, fontSize: 76, color: INK }}>YOU</div>
          <Col x={RX - 5} f={Math.min(1, yf)} t={t} />
          {p.elseAt !== undefined && <BlockWord text={p.elseText ?? "SOMETHING ELSE"} t={t} at={p.elseAt} x={540} y={800} size={44} rot={-3} />}
        </div>
      )}
      {e2 > 0 && <div style={{ position: "absolute", left: 455, top: 545, ...HEAVY, fontSize: 70, color: EMBER, opacity: e2, transform: `scale(${e2})` }}>+</div>}
      {t >= doneAt && <TickCircle t={t} at={doneAt} x={LX + 225} y={400} d={78} />}
      {t >= doneAt + 0.08 && <TickCircle t={t} at={doneAt + 0.08} x={RX + 225} y={400} d={78} />}
    </div>
  );
};

export default ((all: CustomProps) => (all.props.v === "c" ? <Cols t={all.t} p={all.props} /> : <AB {...all} />)) as React.FC<CustomProps>;
