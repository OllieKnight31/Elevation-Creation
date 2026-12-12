// cr_kit (2026-12-11, cr1211 variants): shared pieces for the s09/s10 variation beats cr_v2..cr_v5 (Chrome MCP).
// Not a beat. Everything is rebuilt from the staged run's real values (selenium web form: "Sam Taylor" (neutral
// invented name), "Please quote 20 claw hammers for next week.", "Two", "Form submitted / Received!"; the three real tabs).
import React from "react";
import { interpolate } from "remotion";
import { BODY, HEAVY, INK, RUST, EMBER, TEAL_D, popT, punch } from "../../kit";
import { IconTile } from "../_shared/icon";
import { ClawdSprite, Dust, placeClawd, P, Seg, Pose } from "../_shared/clawd";
import { TabIcon, clamp, ease } from "./cr_win";

export { clamp, ease };
export const MSG = "Please quote 20 claw hammers for next week.";
export const ROWS = [{ title: "Model Context Protocol", icon: "wiki" }, { title: "heygen-com/hyperframes", icon: "github" }, { title: "Web form", icon: "globe" }];
export const URL_GH = "github.com/heygen-com/hyperframes", URL_FORM = "selenium.dev/selenium/web/web-form.html", URL_DONE = "selenium.dev/selenium/web/submitted-form.html";
export const SPLIT: [number, number, number, number] = [50, 240, 980, 590];
/** the panel box for this frame; in screen mode the action keeps to y <= 1340 (captions below) */
export const stageOf = (panel: any): { mode: string; x: number; y: number; w: number; h: number } => {
  const b = panel?.box ?? SPLIT, mode = panel?.mode === "screen" ? "screen" : "split";
  return mode === "screen" ? { mode, x: b[0], y: b[1], w: b[2], h: 1120 } : { mode, x: b[0], y: b[1], w: b[2], h: b[3] };
};

/** one Clawd: track in frame px unless toBox given */
export const Clawd: React.FC<{ t: number; track: Seg[]; u: number; toBox?: (q: P) => [number, number]; uniform?: string; id?: string; shadow?: boolean;
  pose?: (p: Pose) => void; children?: (pl: { x: number; y: number; pose: Pose }) => React.ReactNode }> = ({ t, track, u, toBox, uniform, id, shadow = true, pose, children }) => {
  const tb = toBox ?? ((q: P): [number, number] => [q[0], q[1]]);
  const pl = placeClawd(track, t, tb);
  if (!pl.visible) return null;
  if (pose) pose(pl.pose);
  return (<>
    {shadow && <Dust track={track} t={t} toBox={tb} u={u} />}
    <ClawdSprite x={pl.x} y={pl.y} gy={pl.gy} air={pl.air} u={u} pose={pl.pose} uniform={uniform} id={id} shadow={shadow} />
    {children && children({ x: pl.x, y: pl.y + pl.pose.dy * u, pose: pl.pose })}
  </>);
};

/** a pixel prop on a unit grid: rects [x, y, w, h, fill]; (x, y) = frame px of grid origin */
export const Px: React.FC<{ x: number; y: number; u: number; w: number; h: number; rs: (number | string)[][]; id?: string; rot?: number; origin?: string; op?: number }> = ({ x, y, u, w, h, rs, id, rot = 0, origin = "50% 100%", op = 1 }) => (
  <svg data-clawd="prop" data-clawd-id={id} width={w * u} height={h * u} viewBox={`0 0 ${w} ${h}`} shapeRendering="crispEdges"
    style={{ position: "absolute", left: x, top: y, transform: rot ? `rotate(${rot}deg)` : undefined, transformOrigin: origin, opacity: op }}>
    {rs.map((r, i) => <rect key={i} x={r[0] as number} y={r[1] as number} width={r[2] as number} height={r[3] as number} fill={r[4] as string} />)}
  </svg>
);

// ---------- pixel props ----------
export const DRINK = (glow = 0) => [[1, 3, 6, 8, "#9FD4DE"], [1, 3, 6, 1, "#F5F7F6"], [2, 5, 4, 5, "#F47C4A"], [1, 11, 6, 1, "#C9D2D1"], [3, 12, 2, 2, "#C9D2D1"], [1, 14, 6, 1, "#C9D2D1"],
  [5, 0, 1, 5, "#B5451B"], [5, 0, 3, 1, "#B5451B"], [0, 1, 4, 1, glow ? "#F5F7F6" : "#E8B04A"], [1, 0, 2, 1, "#E8B04A"]];          // 8 x 15, glass with straw and umbrella
export const BOARD = [[0, 1, 30, 3, INK], [1, 0, 27, 1, INK], [2, 4, 26, 1, "#C9C2B8"], [0, 2, 30, 1, RUST], [28, 1, 2, 2, EMBER]];       // 30 x 5 surfboard (side)
export const TRAY = [[0, 2, 26, 2, "#C9D2D1"], [1, 1, 24, 1, "#F5F7F6"], [0, 4, 26, 1, "#9AA3A6"], [11, 5, 4, 2, "#9AA3A6"]];             // 26 x 7 silver tray
export const CLOCHE = [[3, 6, 20, 2, "#C9D2D1"], [5, 3, 16, 3, "#C9D2D1"], [7, 1, 12, 2, "#C9D2D1"], [11, 0, 4, 1, "#9AA3A6"], [6, 3, 4, 1, "#F5F7F6"], [8, 1, 3, 1, "#F5F7F6"]]; // 26 x 8
export const BOWTIE = [[0, 0, 3, 3, "#0B1A20"], [5, 0, 3, 3, "#0B1A20"], [3, 1, 2, 1, "#2B3A40"]];                                         // 8 x 3

/** the status pill: NOT CONNECTED flips to CLAUDE CONNECTED at conAt */
export const StatusPill: React.FC<{ t: number; conAt: number; h: number; font: number }> = ({ t, conAt, h, font }) => {
  const con = t >= conAt, sE = con ? popT(t, conAt, 320, 13) : 0;
  return !con ? (
    <div style={{ height: h, borderRadius: h / 2, background: "#EEF2F1", display: "flex", alignItems: "center", gap: 20, padding: "0 40px" }}>
      <div style={{ width: h * 0.22, height: h * 0.22, borderRadius: h, background: "#9AA3A6" }} />
      <div style={{ ...HEAVY, fontSize: font, color: "#7D898D", whiteSpace: "nowrap" }}>NOT CONNECTED</div>
    </div>
  ) : (
    <div style={{ height: h, borderRadius: h / 2, background: RUST, display: "flex", alignItems: "center", gap: 18, padding: "0 34px 0 18px", transform: `scale(${interpolate(sE, [0, 1], [0.7, 1]) * punch(t, conAt, 1.08)})`,
      boxShadow: `0 0 0 ${8 * (1 - clamp((t - conAt) / 0.4))}px rgba(244,124,74,0.45)` }}>
      <IconTile logo="claude" size={h * 0.62} radius={h * 0.31} bg={INK} set="crstatus" />
      <div style={{ ...HEAVY, fontSize: font, color: INK, whiteSpace: "nowrap" }}>CLAUDE CONNECTED</div>
    </div>
  );
};

/** the tab rows ("Tabs you've opened"); row i appears at at[i]; lit = index in view */
export const RowsBody: React.FC<{ t: number; at: number[]; w: number; k?: number; lit?: number; heading?: boolean }> = ({ t, at, w, k = 1, lit = -1, heading = true }) => (
  <>
    {heading && <div style={{ position: "absolute", left: 32 * k, top: 20 * k, ...HEAVY, fontSize: 40 * k, color: TEAL_D }}>Tabs you've opened</div>}
    {ROWS.map((r, i) => {
      if (t < at[i]) return null;
      const e = popT(t, at[i], 320, 15);
      return (
        <div key={i} style={{ position: "absolute", left: 32 * k, top: (heading ? 86 : 30) * k + i * 110 * k, width: w, height: 96 * k, borderRadius: 18 * k, background: "#F3F6F5", display: "flex", alignItems: "center", gap: 16 * k, padding: `0 ${16 * k}px`, boxSizing: "border-box",
          transform: `translateX(${(1 - e) * 40}px)`, opacity: clamp(e * 2), boxShadow: i === lit ? `inset 0 0 0 ${3 * k}px ${EMBER}` : undefined }}>
          <div style={{ width: 66 * k, height: 66 * k, borderRadius: 33 * k, background: "#16262C", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><TabIcon icon={r.icon} s={48 * k} set="crrow" /></div>
          <div style={{ ...BODY, fontSize: 40 * k, color: TEAL_D, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{r.title}</div>
        </div>
      );
    })}
  </>
);

/** the selenium web form: name filled; message types typeAt..typeEnd; dropdown "Two" at someAt; submitted at doneAt.
 *  col = field column width; btn = {x, y} of the Submit button (body px) or null; k scales type and boxes */
export const FormBody: React.FC<{ t: number; col: number; k?: number; focusAt?: number; typeAt: number; typeEnd: number; someAt: number; doneAt: number; pressAt?: number;
  btn?: { x: number; y: number } | null; doneW?: number }> = ({ t, col, k = 1, focusAt, typeAt, typeEnd, someAt, doneAt, pressAt, btn, doneW }) => {
  const FS = 40 * k, PX = 32 * k;
  const n = t < typeAt ? 0 : Math.min(MSG.length, Math.floor((t - typeAt) / Math.max(0.05, typeEnd - typeAt) * MSG.length + 1e-6));
  const typing = t >= typeAt && n < MSG.length;
  const fAt = focusAt ?? typeAt;
  const msgFocus = t >= fAt && t < typeEnd + 0.15 ? 1 : 0, ddFocus = t >= someAt && t < doneAt ? 1 : 0;
  const pressed = pressAt !== undefined && t >= pressAt && t < pressAt + 3 / 30;
  if (t >= doneAt) {
    const rE = popT(t, doneAt, 340, 15);
    return (<>
      <div style={{ position: "absolute", left: PX, top: 60 * k, ...HEAVY, fontSize: 56 * k, color: TEAL_D, whiteSpace: "nowrap", opacity: clamp(rE * 2) }}>Form submitted</div>
      <div style={{ position: "absolute", left: PX, top: 150 * k, ...HEAVY, fontSize: 96 * k, color: RUST, whiteSpace: "nowrap", transform: `scale(${interpolate(rE, [0, 1], [1.9, 1])}) rotate(${-4 * rE}deg)`, transformOrigin: "30% 50%", opacity: clamp(rE * 3) }}>Received!</div>
      {t < doneAt + 0.4 && <div style={{ position: "absolute", left: PX - 20, top: 140 * k, width: (doneW ?? 640 * k) * ease(clamp((t - doneAt) / 0.25)), height: 130 * k, borderRadius: 65 * k, background: "rgba(244,124,74,0.18)", opacity: 1 - clamp((t - doneAt - 0.2) / 0.2) }} />}
    </>);
  }
  const F: React.FC<{ label: string; y: number; h?: number; focus?: number; children: React.ReactNode }> = ({ label, y, h = 66, focus = 0, children }) => (<>
    <div style={{ position: "absolute", left: PX, top: (y - 38) * k, ...BODY, fontSize: 30 * k, color: "#5A6A70" }}>{label}</div>
    <div style={{ position: "absolute", left: PX, top: y * k, width: col, height: h * k, borderRadius: 12 * k, boxSizing: "border-box", background: "#fff", padding: `0 ${18 * k}px`,
      border: `${2 * k}px solid ${focus ? EMBER : "#C9D2D1"}`, boxShadow: focus ? `0 0 0 ${5 * k}px rgba(244,124,74,0.3)` : undefined, display: "flex", alignItems: h > 66 ? "flex-start" : "center", paddingTop: h > 66 ? 10 * k : 0 }}>{children}</div>
  </>);
  return (<>
    <F label="Text input" y={54}><div style={{ ...BODY, fontSize: FS, color: TEAL_D }}>Sam Taylor</div></F>
    <F label="Textarea" y={166} h={116} focus={msgFocus}>
      <div style={{ ...BODY, fontSize: FS, lineHeight: 1.2, color: TEAL_D }}>{MSG.slice(0, n)}
        {(typing || (msgFocus > 0 && n === 0 && Math.floor(t * 4) % 2 === 0)) && <span style={{ display: "inline-block", width: 3 * k, height: 42 * k, marginLeft: 2, verticalAlign: `${-7 * k}px`, background: TEAL_D }} />}</div>
    </F>
    <F label="Dropdown (select)" y={336} focus={ddFocus}>
      <div style={{ ...BODY, fontSize: FS, color: t >= someAt ? TEAL_D : "#7D898D", flex: 1, minWidth: 0, whiteSpace: "nowrap" }}>{t >= someAt ? "Two" : "Open this select menu"}</div>
      <svg width={22 * k} height={14 * k} viewBox="0 0 22 14"><path d="M2 2 L11 11 L20 2" fill="none" stroke="#5A6A70" strokeWidth="3" /></svg>
    </F>
    {btn && <div style={{ position: "absolute", left: btn.x, top: btn.y, width: 200 * k, height: 66 * k, borderRadius: 14 * k, background: pressed ? "#8E3514" : RUST, display: "flex", alignItems: "center", justifyContent: "center",
      ...HEAVY, fontSize: 36 * k, color: INK, transform: `scaleY(${pressed ? 0.86 : 1})`, transformOrigin: "50% 100%", boxShadow: pressed ? undefined : `0 ${5 * k}px 0 #7A2E10` }}>Submit</div>}
  </>);
};
