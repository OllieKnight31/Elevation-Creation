// Reel 92 final1210: a findings window that plays REAL scan results in plain words (no IDs, no CVE numbers, no code, no
// paths; Ollie's no-code rule). The look is rebuilt; the rows are real:
//   data "raptor" (default): Raptor's real run on its Log4Shell fixture (work/_remake/agents/92/report/report.md: 8 Log4j
//        advisories, 2 known exploited, EPSS exploit scores e) and its real fix plan (2.14.1 to 2.25.4, not LLM approved).
//   data "audit": the real Cloudflare security-audit run on our own demo app (caps/92/real/sa_run/out/summary.json):
//        every candidate the reviewer raised, and the second check's verdict (v: "confirmed" | "refuted" | ...), fix line f.
//   or props.rows: an explicit list [{s, txt, e?, v?, f?}].
// Phases (all optional, word-synced by the spec):
//   listAt/stagger   rows drop in             found[]   row i drops in at found[i] while the header shows AGENTS HUNTING
//   askAt            every status cell asks GET IN?           scaryAt  severity pills pulse, critical rows shake
//   nowhereAt        rows resolve to WAY IN e% / DEAD END e%  checks[] a scan bar resolves row i at checks[i]
//   knocks{}         {i: t} row i is knocked down (NOT REAL, struck)   surviveAt  the rest turn CONFIRMED; knocked rows fold away
//   worthAt          confirmed rows open a FIX line           fixAt / signAt / offAt  the drafted fix panel, SIGN OFF, APPROVED
// Camera [t, cx, cy, z, dur?] in content px (1000 wide). Clawd {track, u, until} in window px ("card") or content px ("page").
import React from "react";
import { Img, interpolate } from "remotion";
import { CustomProps } from "../../src/Section";
import { asset, lin, popT, HEAVY, BODY, INK, EMBER, RUST, TEAL_D } from "../../kit";
import { ClawdSprite, Dust, placeClawd, P } from "../_shared/clawd";

const ease = (q: number) => (q < 0.5 ? 4 * q * q * q : 1 - Math.pow(-2 * q + 2, 3) / 2);
const camAt = (cam: number[][], t: number): [number, number, number] => {
  if (t <= cam[0][0]) return [cam[0][1], cam[0][2], cam[0][3]];
  for (let i = 1; i < cam.length; i++) {
    const a = cam[i - 1], b = cam[i];
    if (t < b[0]) {
      const dur = b[4] ?? Math.min(0.45, b[0] - a[0]);
      const q = ease(lin(t, b[0] - dur, b[0], 0, 1));
      return [a[1] + (b[1] - a[1]) * q, a[2] + (b[2] - a[2]) * q, a[3] + (b[3] - a[3]) * q];
    }
  }
  const l = cam[cam.length - 1];
  return [l[1], l[2], l[3]];
};

type Row = { s: string; s2?: string; txt: string; e?: number; v?: string; f?: string };
// Raptor's real run, the eight Log4j findings in the report's order, plain words
export const RAPTOR: Row[] = [
  { s: "MEDIUM", txt: "Log events silently lost", e: 1 },
  { s: "MEDIUM", txt: "Secure link check ignored", e: 1 },
  { s: "CRITICAL", txt: "Earlier fix left a gap", e: 100 },
  { s: "MEDIUM", txt: "Bad input lets code in", e: 98 },
  { s: "MEDIUM", txt: "Log events lost in a bridge", e: 1 },
  { s: "CRITICAL", txt: "Remote code injection", e: 100 },
  { s: "HIGH", txt: "Endless loop crash", e: 100 },
  { s: "MEDIUM", txt: "Server identity not checked", e: 1 },
];
// AUDIT_ROWS_BEGIN (written by reels/92/final1210/audit_rows.py from the real run)
export const AUDIT: Row[] = [];
// AUDIT_ROWS_END
export const ROW_Y0 = 132, ROW_H = 74;
const SEV: Record<string, string> = { CRITICAL: "#C0281B", HIGH: "#E0621F", MEDIUM: "#C99A1C", LOW: "#5E8C6A", INFO: "#6B7A80" };

const Report: React.FC<CustomProps> = ({ t, props: p }) => {
  const at: number = p.at ?? 0, out: number = p.out ?? 1e9;
  const X = p.x ?? 40, Y = p.y ?? 250, W = p.w ?? 1000, H = p.h ?? 576, BAR = 70;
  const dark = !!p.dark;
  const fg = dark ? INK : "#15212A", sub = dark ? "rgba(245,247,246,0.62)" : "#5B6B73", line = dark ? "rgba(245,247,246,0.12)" : "#E4E9EC";
  const bodyBg = dark ? "#10252D" : "#FFFFFF";
  const all: Row[] = p.rowsData ?? (p.data === "audit" ? AUDIT : RAPTOR);
  const rows = all.slice(0, p.rows ?? all.length);
  const cam: number[][] = p.cam ?? [[at, 500, 300, 1]];
  const [cx, cy, z] = camAt(cam, t);
  const VW = W, VH = H - BAR;
  const toBox = (q: P): [number, number] => (q[2] === "page" ? [VW / 2 + (q[0] - cx) * z, BAR + VH / 2 + (q[1] - cy) * z] : [q[0], q[1]]);
  const e = p.pop === false ? 1 : popT(t, at, 300, 16);
  const fade = 1 - lin(t, out - 0.12, out, 0, 1);
  const checks: number[] = p.checks ?? [];
  const found: number[] | undefined = p.found;
  const knocks: Record<string, number> = p.knocks ?? {};
  const surv = p.surviveAt !== undefined && t >= p.surviveAt;
  const worth = p.worthAt !== undefined && t >= p.worthAt;
  type St = { kind: "none" | "ask" | "check" | "way" | "dead" | "knock" | "conf" | "found" | "holds"; at: number };
  const status = (i: number): St => {
    const r = rows[i];
    const k = knocks[String(i)];
    const refuted = (r.v ?? "confirmed") === "refuted";
    if (k !== undefined && t >= k && refuted) return { kind: "knock", at: k };
    if (surv && !refuted && t >= p.surviveAt + i * 0.05) return { kind: "conf", at: p.surviveAt + i * 0.05 };
    if (k !== undefined && !refuted && t >= k) return { kind: "holds", at: k };
    if (k !== undefined && !refuted && t >= k - 0.16 && t < k) return { kind: "check", at: k - 0.16 };
    if (checks.length) {
      const c = checks[i];
      if (c !== undefined && t >= c) return { kind: (r.e ?? 0) >= 50 ? "way" : "dead", at: c };
      if (c !== undefined && t >= c - 0.22) return { kind: "check", at: c - 0.22 };
    }
    if (p.nowhereAt !== undefined && t >= p.nowhereAt + i * 0.04) return { kind: (r.e ?? 0) >= 50 ? "way" : "dead", at: p.nowhereAt + i * 0.04 };
    if (p.askAt !== undefined && t >= p.askAt + i * 0.03) return { kind: "ask", at: p.askAt + i * 0.03 };
    if (found && found[i] !== undefined && p.foundTag) return { kind: "found", at: found[i] };
    return { kind: "none", at: 0 };
  };
  const enterAt = (i: number) => (found ? found[i] ?? 1e9 : (p.listAt ?? at) + i * (p.stagger ?? 0.07));
  const scary = p.scaryAt !== undefined && t >= p.scaryAt;
  const sts = rows.map((_, i) => status(i));
  const nWay = sts.filter((s) => s.kind === "way").length;
  const nDead = sts.filter((s) => s.kind === "dead").length;
  const nConf = sts.filter((s) => s.kind === "conf").length;
  const nFound = rows.filter((_, i) => t >= enterAt(i)).length;
  const kts = Object.values(knocks);
  const firstKnock = kts.length ? Math.min(...kts) - 0.3 : 1e9;
  const hunting = found && t < (p.surviveAt ?? 1e9) && t < firstKnock;
  const checking = p.checker && t >= firstKnock && t < (p.surviveAt ?? 1e9);
  let scanRow = -1;
  checks.forEach((c, i) => { if (t >= c - 0.22 && t < c + 0.12) scanRow = i; });
  // row heights: knocked rows fold away after the survivors are called, confirmed rows open a fix line on "worth"
  const FIXH = 50;
  const heights = rows.map((r, i) => {
    const s = sts[i];
    if (s.kind === "knock" && p.surviveAt !== undefined) return ROW_H * (1 - ease(lin(t, p.surviveAt + 0.05, p.surviveAt + 0.35, 0, 1)));
    if (s.kind === "conf" && worth && r.f) return ROW_H + FIXH * ease(lin(t, p.worthAt + i * 0.05, p.worthAt + i * 0.05 + 0.25, 0, 1));
    return ROW_H;
  });
  const ys: number[] = []; heights.reduce((acc, h, i) => { ys[i] = acc; return acc + h; }, ROW_Y0);
  const fx = p.fixAt !== undefined ? ease(lin(t, p.fixAt, p.fixAt + 0.3, 0, 1)) : 0;
  const FIX = p.fixText ?? "Upgrade Log4j from 2.14.1 to 2.25.4";
  const typed = p.fixAt !== undefined ? FIX.slice(0, Math.floor(FIX.length * lin(t, p.fixAt + 0.15, p.fixAt + (p.typeDur ?? 0.6), 0, 1))) : "";
  const signed = p.offAt !== undefined && t >= p.offAt;
  const press = p.signAt !== undefined && t >= p.signAt && t < p.signAt + 0.16;
  const C = p.clawd;
  const U = C?.u ?? 6;
  const cl = C && (C.until === undefined || t < C.until) ? placeClawd(C.track, t, toBox) : null;
  const sc = interpolate(e, [0, 1], [0.7, 1]);
  const chip = (s: St, r: Row) => {
    const map: Record<string, [string, string, string]> = {
      ask: ["GET IN?", TEAL_D, "#fff"], check: ["CHECKING", dark ? "#1d3640" : "#EEF2F4", fg], way: [`WAY IN ${r.e}%`, EMBER, "#fff"],
      dead: [`DEAD END ${r.e}%`, dark ? "#2B3D44" : "#DDE3E6", dark ? "rgba(245,247,246,0.75)" : "#3E4E56"], knock: ["NOT REAL", dark ? "#2B3D44" : "#DDE3E6", dark ? "rgba(245,247,246,0.75)" : "#3E4E56"],
      conf: ["CONFIRMED", EMBER, "#fff"], found: ["FOUND", TEAL_D, "#fff"], holds: ["STILL STANDS", TEAL_D, "#fff"] };
    return map[s.kind];
  };

  const rowEl = (r: Row, i: number) => {
    const ra = enterAt(i);
    if (t < ra || heights[i] < 1) return null;
    const g = popT(t, ra, 320, 18);
    const st = sts[i];
    const deadish = st.kind === "dead" || st.kind === "knock";
    const shake = scary && !deadish && r.s !== "MEDIUM" ? Math.sin(t * 60 + i) * 3 * Math.max(0.2, 1 - (t - p.scaryAt) * 1.5) : 0;
    const pulse = scary ? 1 + 0.12 * Math.max(0, 1 - (t - p.scaryAt - i * 0.03) * 3) : 1;
    const deadK = deadish ? lin(t, st.at, st.at + 0.2, 0, 1) : 0;
    const hot = st.kind === "way" || st.kind === "conf";
    const cellIn = st.kind !== "none" ? popT(t, st.at, 340, 16) : 0;
    const knockJolt = st.kind === "knock" || st.kind === "holds" ? Math.max(0, 1 - (t - st.at) * 4) * Math.cos((t - st.at) * 40) : 0;
    // the checker's knock: the row is pushed flat (tips back on its bottom edge) and springs back up if it still stands
    const ku = st.kind === "knock" || st.kind === "holds" ? t - st.at : -1;
    const tip = ku < 0 ? 0 : ku < 0.09 ? 78 * (ku / 0.09) : st.kind === "knock" ? 78 : 78 * Math.exp(-(ku - 0.09) * 9) * Math.cos((ku - 0.09) * 15);
    const sev = r.s2 && knocks[String(i)] !== undefined && t >= knocks[String(i)] ? r.s2 : r.s;
    const h = heights[i];
    const c = st.kind !== "none" ? chip(st, r) : null;
    return (
      <div key={i} style={{ position: "absolute", left: 16, top: ys[i] + (1 - g) * 40, width: VW - 32, height: Math.max(0, h - 10), borderRadius: 12, overflow: "hidden",
        background: hot ? (dark ? "rgba(244,124,74,0.16)" : "#FFF1EA") : dark ? "rgba(255,255,255,0.04)" : "#F6F8F9",
        border: `2px solid ${hot ? EMBER : line}`, opacity: Math.min(1, g * 1.5) * (1 - 0.55 * deadK) * Math.min(1, h / 30),
        transformOrigin: "50% 100%", transform: `perspective(900px) translateX(${shake + knockJolt * 18}px) rotateX(${tip}deg)` }}>
        <div style={{ position: "absolute", left: 14, top: (ROW_H - 10) / 2 - 20, width: 150, height: 40, borderRadius: 20, background: SEV[sev] ?? SEV.INFO,
          transform: `scale(${pulse})`, display: "flex", alignItems: "center", justifyContent: "center", ...HEAVY, fontSize: 22, letterSpacing: 0.5, color: "#fff",
          boxShadow: scary && r.s === "CRITICAL" ? `0 0 ${18 * pulse}px rgba(192,40,27,0.7)` : undefined }}>{sev}</div>
        <div style={{ position: "absolute", left: 182, top: 0, height: ROW_H - 10, display: "flex", alignItems: "center", ...BODY, fontWeight: 700, fontSize: 34, color: fg, whiteSpace: "nowrap" }}>{r.txt}</div>
        {deadish && <div style={{ position: "absolute", left: 178, top: (ROW_H - 10) / 2 - 2, height: 5, width: 440 * deadK, background: dark ? INK : "#15212A", borderRadius: 3 }} />}
        {c && (
          <div style={{ position: "absolute", right: 10, top: (ROW_H - 10) / 2 - 26, height: 52, minWidth: 236, borderRadius: 26, padding: "0 18px", boxSizing: "border-box",
            background: c[1], color: c[2], display: "flex", alignItems: "center", justifyContent: "center", gap: 10, ...HEAVY, fontSize: 29, letterSpacing: 0.3,
            transform: `scale(${interpolate(cellIn, [0, 1], [0.4, 1])})`, transformOrigin: "100% 50%" }}>
            {st.kind === "check" && <Spinner t={t} c={EMBER} />}{c[0]}
          </div>
        )}
        {r.f && h > ROW_H + 4 && (
          <div style={{ position: "absolute", left: 182, top: ROW_H - 12, ...BODY, fontWeight: 700, fontSize: 29, color: EMBER, whiteSpace: "nowrap" }}>Fix: <span style={{ color: fg }}>{r.f}</span></div>
        )}
      </div>
    );
  };

  const pill = (txt: string, bg: string, spin = false) => (
    <div style={{ display: "flex", alignItems: "center", gap: 10, ...HEAVY, fontSize: 25, color: "#fff", background: bg, borderRadius: 18, padding: "6px 14px", whiteSpace: "nowrap" }}>{spin && <Spinner t={t} c="#fff" />}{txt}</div>
  );
  let head: React.ReactNode;
  if (hunting) head = pill(`HUNTING · ${nFound} FOUND`, TEAL_D, true);
  else if (checking) head = pill("RE-CHECKING", TEAL_D, true);
  else if (nConf > 0) head = pill(`${nConf} CONFIRMED`, EMBER);
  else if (nWay > 0 || nDead > 0) head = pill(`${nWay} WAY IN`, EMBER);
  else head = pill(p.countText ?? `${rows.length} FOUND`, RUST);

  return (
    <div style={{ position: "absolute", inset: 0, opacity: fade }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: `scale(${sc})`, transformOrigin: `${X + W / 2}px ${Y + H / 2}px`, opacity: Math.min(1, e * 2) }}>
        <div style={{ position: "absolute", left: X, top: Y, width: W, height: H, borderRadius: p.radius ?? 20, overflow: "hidden", background: bodyBg,
          boxShadow: "0 28px 60px rgba(0,0,0,0.45), 0 6px 14px rgba(0,0,0,0.25)" }}>
          <div style={{ position: "absolute", left: 0, top: 0, width: W, height: BAR, background: "#16262C", display: "flex", alignItems: "center", padding: "0 22px", boxSizing: "border-box", gap: 14 }}>
            <div style={{ display: "flex", gap: 8 }}>{["#FF5F57", "#FEBC2E", "#28C840"].map((c) => <div key={c} style={{ width: 16, height: 16, borderRadius: 8, background: c }} />)}</div>
            {p.logo && <Img src={asset(p.logo)} style={{ height: 34, marginLeft: 6 }} />}
            <div style={{ ...HEAVY, color: INK, fontSize: 30, letterSpacing: 1, marginLeft: 4, whiteSpace: "nowrap" }}>{p.title ?? "RAPTOR"}</div>
            {p.sub !== "" && <div style={{ ...BODY, color: "rgba(245,247,246,0.6)", fontSize: 26, whiteSpace: "nowrap" }}>{p.sub ?? "Security report"}</div>}
            <div style={{ flex: 1 }} />
            {head}
          </div>
          <div style={{ position: "absolute", left: 0, top: BAR, width: VW, height: VH, overflow: "hidden" }}>
            <div style={{ position: "absolute", left: VW / 2 - cx * z, top: VH / 2 - cy * z, width: VW, height: 900, transform: `scale(${z})`, transformOrigin: "0 0" }}>
              <div style={{ position: "absolute", left: 24, top: 22, ...HEAVY, fontSize: 44, color: fg }}>{p.head ?? "Holes found in your app"}</div>
              <div style={{ position: "absolute", left: 26, top: 80, ...BODY, fontSize: 27, color: sub }}>{p.headSub ?? "Severity, what it is, can someone get in?"}</div>
              <div style={{ position: "absolute", left: 16, top: ROW_Y0 - 8, width: VW - 32, height: 2, background: line }} />
              {scanRow >= 0 && <div style={{ position: "absolute", left: 8, top: ys[scanRow] - 6, width: VW - 16, height: ROW_H + 2, borderRadius: 14,
                border: `4px solid ${EMBER}`, boxShadow: `0 0 24px rgba(244,124,74,0.55)` }} />}
              {rows.map(rowEl)}
              {hunting && (() => {
                const span = Math.max(ROW_H, ys[rows.length - 1] + ROW_H - ROW_Y0);
                const yy = ROW_Y0 + ((t - (found ? found[0] - 0.2 : at)) * 900) % span;
                return <>
                  <div style={{ position: "absolute", left: 8, top: yy - 3, width: VW - 16, height: 6, borderRadius: 3, background: EMBER, boxShadow: "0 0 22px rgba(244,124,74,0.9)" }} />
                  <div style={{ position: "absolute", left: 20, top: yy - 22, ...HEAVY, fontSize: 24, color: "#fff", background: EMBER, borderRadius: 14, padding: "4px 12px" }}>AGENT</div>
                </>;
              })()}
              {found && rows.map((_, i) => (t >= found[i] && t < found[i] + 0.3 ? (() => { const c = (t - found[i]) / 0.3, R = 30 + 60 * c;
                return <div key={"fp" + i} style={{ position: "absolute", left: 90 - R, top: ys[i] + 32 - R, width: 2 * R, height: 2 * R, borderRadius: "50%", border: `5px solid ${EMBER}`, opacity: 1 - c }} />; })() : null))}
              {Object.entries(knocks).map(([k, kt]) => (t >= kt && t < kt + 0.28 ? (() => { const i = Number(k), c = (t - kt) / 0.28, R = 30 + 80 * c;
                return <div key={"kp" + k} style={{ position: "absolute", left: 705 - R, top: ys[i] + 32 - R, width: 2 * R, height: 2 * R, borderRadius: "50%", border: `6px solid ${EMBER}`, background: "rgba(244,124,74,0.15)", opacity: 1 - c }} />; })() : null))}
            </div>
          </div>
          {fx > 0 && (
            <div style={{ position: "absolute", left: 0, top: H - fx * 300, width: W, height: 300, background: "#0F2C35", borderTop: `6px solid ${EMBER}`, boxShadow: "0 -18px 40px rgba(0,0,0,0.35)" }}>
              <div style={{ position: "absolute", left: 30, top: 24, ...HEAVY, fontSize: 30, letterSpacing: 1.5, color: signed ? "#7BE0A4" : EMBER,
                transform: `scale(${signed ? interpolate(popT(t, p.offAt, 320, 12), [0, 1], [1.6, 1]) : 1})`, transformOrigin: "0 50%" }}>{signed ? "APPROVED BY YOU" : "FIX DRAFTED"}</div>
              <div style={{ position: "absolute", left: 30, top: 70, width: 640, ...BODY, fontWeight: 800, fontSize: 46, lineHeight: 1.12, color: INK }}>
                {typed}{typed.length < FIX.length && Math.floor(t * 4) % 2 === 0 ? "|" : ""}
              </div>
              <div style={{ position: "absolute", left: 30, top: 204, ...BODY, fontSize: 29, color: "rgba(245,247,246,0.75)" }}>Nothing changes until you approve it</div>
              <div style={{ position: "absolute", right: 30, top: 96, width: 250, height: 104, borderRadius: 18, background: signed ? "#2E7D4F" : EMBER,
                transform: `scale(${press ? 0.9 : 1}) translateY(${press ? 4 : 0}px)`, display: "flex", alignItems: "center", justifyContent: "center", gap: 10, ...HEAVY, fontSize: 34, color: "#fff",
                boxShadow: press ? "none" : "0 8px 0 rgba(0,0,0,0.35)" }}>
                {signed ? <><svg width="34" height="34" viewBox="0 0 34 34"><path d="M6 18 L14 26 L28 9" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" /></svg>SIGNED</> : "SIGN OFF"}
              </div>
            </div>
          )}
          {(p.ripples ?? []).filter((r: any) => t >= r.at && t < r.at + 0.28).map((r: any, k: number) => {
            const c = (t - r.at) / 0.28, [rx, ry] = toBox([r.x, r.y, r.space ?? "card"]), RR = 70 * (0.15 + 0.85 * (1 - Math.pow(1 - c, 3)));
            return <div key={k} style={{ position: "absolute", left: rx - RR, top: ry - RR, width: 2 * RR, height: 2 * RR, borderRadius: "50%", border: `6px solid ${EMBER}`,
              background: "rgba(244,124,74,0.18)", opacity: 1 - c, boxSizing: "border-box" }} />;
          })}
        </div>
        {cl && cl.visible && (
          <div style={{ position: "absolute", left: 0, top: p.clipTop ?? 222, width: 1080, height: (p.clipBot ?? 830) - (p.clipTop ?? 222), overflow: "hidden" }}>
            <div style={{ position: "absolute", left: X, top: Y - (p.clipTop ?? 222), width: W, height: H }}>
              <Dust track={C.track} t={t} toBox={toBox} u={U} />
              <ClawdSprite x={cl.x} y={cl.y} gy={cl.gy} air={cl.air} u={U} pose={cl.pose} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const Spinner: React.FC<{ t: number; c: string }> = ({ t, c }) => (
  <svg width="26" height="26" viewBox="0 0 26 26" style={{ transform: `rotate(${t * 720}deg)` }}>
    <circle cx="13" cy="13" r="10" fill="none" stroke="rgba(0,0,0,0.15)" strokeWidth="4" />
    <path d="M13 3 A10 10 0 0 1 23 13" fill="none" stroke={c} strokeWidth="4" strokeLinecap="round" />
  </svg>
);

export default Report;
