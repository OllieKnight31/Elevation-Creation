// Lists: tick circle, checklist (text rows ticked as spoken), unblur list (real images sharpen as named),
// big number header with bars ("3 SKILLS"), step progress ("1 OF 3").
import React from "react";
import { AbsoluteFill, Img, interpolate } from "remotion";
import { HEAVY, INK, RUST, EMBER, DIM, popT, lin, fastAfter, asset, col } from "./core";
import { Plane, Card, MB } from "./surfaces";

/** rust circle with a white tick drawn in; (x,y) centre */
export const TickCircle: React.FC<{ t: number; at: number; x: number; y: number; d?: number; bg?: string; cross?: boolean }> = ({ t, at, x, y, d = 76, bg = RUST, cross }) => {
  if (t < at) return null;
  const p = lin(t, at, at + 0.15, 0, 1);
  return (
    <div style={{ position: "absolute", left: x - d / 2, top: y - d / 2, width: d, height: d, borderRadius: d / 2, background: col(bg), border: `5px solid ${INK}`, transform: `scale(${popT(t, at, 420, 13)})`, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width={d * 0.53} height={d * 0.53} viewBox="0 0 40 40">
        <path d={cross ? "M10 10 L30 30 M30 10 L10 30" : "M8 21 L17 30 L33 11"} fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={60} strokeDashoffset={60 * (1 - p)} />
      </svg>
    </div>
  );
};

/** text checklist: each row appears dimmed at `show` (or all at `at`) and ticks + brightens on its spoken word `tick` */
export const Checklist: React.FC<{ t: number; at: number; x: number; y: number; rows: { text: string; tick: number; show?: number; cross?: boolean }[]; size?: number; gap?: number; width?: number }> = ({ t, at, x, y, rows, size = 64, gap = 120, width = 820 }) => {
  if (t < at) return null;
  return (
    <>
      {rows.map((r, i) => {
        const show = r.show ?? at; if (t < show) return null;
        const e = popT(t, show, 260, 18); const done = t >= r.tick;
        return (
          <div key={i} style={{ position: "absolute", left: x, top: y + i * gap, width, transform: `translateX(${(1 - e) * 60}px)`, opacity: Math.min(1, e * 1.5) }}>
            <TickCircle t={t} at={r.tick} x={38} y={size * 0.55} d={76} cross={r.cross} />
            {!done && <div style={{ position: "absolute", left: 0, top: size * 0.55 - 38, width: 76, height: 76, borderRadius: 38, border: `5px solid ${DIM}` }} />}
            <div style={{ position: "absolute", left: 110, top: 0, ...HEAVY, fontSize: size, lineHeight: 1.1, color: INK, opacity: done ? 1 : 0.45, whiteSpace: "nowrap" }}>{r.text}</div>
          </div>
        );
      })}
    </>
  );
};

/**
 * Real images (e.g. repo name crops) as white cards on a tilted plane: they fly in from the right staggered at `enterAt`,
 * blurred and dim, then sharpen with a tick on the spoken word `at`. Card rows are `h` tall, `gap` apart.
 */
export const UnblurList: React.FC<{ t: number; enterAt: number; rows: { src: string; at: number; imgLeft?: number; imgTop?: number; imgHeight?: number }[]; x?: number; y?: number; w?: number; h?: number; gap?: number; plane?: { rx?: number; ry?: number; rz?: number; push?: number; ox?: number; oy?: number }; tick?: boolean }> = ({ t, enterAt, rows, x = 150, y = 640, w = 700, h = 128, gap = 170, plane = {}, tick = true }) => {
  const lt = t - enterAt;
  return (
    <Plane rx={plane.rx ?? 14} ry={plane.ry ?? 0} rz={plane.rz ?? -3} s={1 + (plane.push ?? 0.03) * Math.max(0, lt)} ox={plane.ox ?? 540} oy={plane.oy ?? y + gap}>
      {rows.map((c, i) => {
        const at0 = enterAt + i * 0.06;
        const enter = popT(t, at0, 260, 18);
        const sharp = lin(t, c.at, c.at + 0.12, 0, 1);
        return (
          <MB key={i} on={fastAfter(t, at0)}>
            <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: `translateX(${(1 - enter) * 900}px)` }}>
              <Card x={x} y={y + i * gap} w={w} h={h} style={{ filter: `blur(${(1 - sharp) * 9}px)`, opacity: 0.55 + 0.45 * sharp }}>
                <Img src={asset(c.src)} style={{ position: "absolute", left: c.imgLeft ?? -24, top: c.imgTop ?? 4, height: c.imgHeight ?? h - 8 }} />
              </Card>
              {tick && <TickCircle t={t} at={c.at} x={x - 70 + 38} y={y + i * gap + h / 2} />}
            </div>
          </MB>
        );
      })}
    </Plane>
  );
};

/** "3 SKILLS" header: big ember number pops at `at`, label beside it, one bar per item filling on each `fills` time */
export const BigNumHeader: React.FC<{ t: number; at: number; num: string; label: string; fills?: number[]; y?: number; numSize?: number; labelSize?: number }> = ({ t, at, num, label, fills = [], y = 300, numSize = 300, labelSize = 110 }) => {
  if (t < at) return null;
  const big = popT(t, at, 300, 12);
  const n = fills.filter((f) => t >= f).length;
  return (
    <div style={{ position: "absolute", left: 0, width: 1080, top: y, display: "flex", justifyContent: "center", alignItems: "center", gap: 30 }}>
      <div style={{ ...HEAVY, fontSize: numSize, lineHeight: 0.9, color: EMBER, transform: `scale(${big})` }}>{num}</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 14, transform: `translateX(${(1 - Math.min(1, big)) * -40}px)` }}>
        <div style={{ ...HEAVY, fontSize: labelSize, lineHeight: 0.9, color: INK }}>{label}</div>
        {fills.length > 0 && (
          <div style={{ display: "flex", gap: 12 }}>
            {fills.map((f, i) => (
              <div key={i} style={{ width: 70, height: 16, borderRadius: 8, background: i < n ? EMBER : DIM, transform: `scaleY(${i < n ? interpolate(popT(t, f, 400, 14), [0, 1], [1.8, 1]) : 1})` }} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

/** "1 OF 3" step marker top left: rust square number + bars, the current bar fills on `at` */
export const StepProgress: React.FC<{ t: number; at: number; step: number; total: number; x?: number; y?: number; small?: boolean; label?: boolean }> = ({ t, at, step, total, x = 90, y = 280, small, label = true }) => {
  if (t < at) return null;
  const b = small ? 1 : popT(t, at, 320, 12); const k = small ? 0.55 : 1;
  const fill = lin(t, at + 0.1, at + 0.25, 0, 1);
  return (
    <div style={{ position: "absolute", left: x, top: y, display: "flex", alignItems: "center", gap: 22 * k, transform: `scale(${b})`, transformOrigin: "left center" }}>
      <div style={{ width: 120 * k, height: 120 * k, borderRadius: 18 * k, background: RUST, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ ...HEAVY, fontSize: 92 * k, color: INK, lineHeight: 1 }}>{step}</div>
      </div>
      <div style={{ display: "flex", gap: 12 * k }}>
        {Array.from({ length: total }).map((_, i) => (
          <div key={i} style={{ width: 90 * k, height: 18 * k, borderRadius: 9 * k, background: DIM, overflow: "hidden" }}>
            {i < step - 1 && <div style={{ width: "100%", height: "100%", background: EMBER }} />}
            {i === step - 1 && <div style={{ width: `${fill * 100}%`, height: "100%", background: EMBER }} />}
          </div>
        ))}
      </div>
      {!small && label && <div style={{ ...HEAVY, fontSize: 60, color: INK, opacity: lin(t, at + 0.1, at + 0.2, 0, 1) }}>OF {total}</div>}
    </div>
  );
};
export { AbsoluteFill };
