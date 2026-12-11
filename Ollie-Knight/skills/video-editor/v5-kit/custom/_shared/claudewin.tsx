// ClaudeWin (2026-12-11, clawdled1211; GRAMMAR part 3): the DESIGNED Claude chat window in Ollie's panel style. It replaces
// every claude.ai capture. Never a copy of claude.ai: a #16262C header with the real Claude mark, the job as the title and the
// MCP chips of the tools connected in this beat; an INK body where messages stack bottom-up (newest at the bottom, the stack
// scrolls up as each one grows in); a composer with a RUST send button. Clawd works ON it (actors in window px).
//
// props: x, y, w, h (split: 50, 240, 980, 590; face out: 50, 232, 980, 782), at, rise? (3 f rise), title, chips [{logo, name, at}],
//   msgs: [{id, kind, at, ...}] kinds:
//     user {text, lines?, from? ("composer": lifts out of the composer)}
//     assistant {text, lines?, mood?, words? (seconds per word, default 2 f)}
//     tool {logo, text ("Used X: ..."), doneAt}
//     plan {steps [{text, doneAt?}], bar [[t, pct]]}
//     attach {name, icon?} (an attachment chip; in: "composer" draws it inside the composer)
//     result {src, crop [x, y, w, h], sw, sh, w?, h?, build? (s)}
//     table {cols [..], rows [[..]], stampAt?, stamp?}
//     timeline {n, writeAt, step?}
//   composer: {text, t0, rate? (chars/s), sendAt?, linkAt?, focusAt?}, punch? {at, to, back?}, props? (Workshop props, frame px),
//   actors: Actor[] in window px; points may be anchored: [dx, dy, "comp"] composer top-left, [dx, dy, "send"] send button
//   centre, [dx, dy, "m:<id>"] a message's top-left (follows the scroll), [dx, dy, "logo:<id>"] a tool row's logo centre.
import React from "react";
import { Img, interpolate, staticFile } from "remotion";
import { CustomProps } from "../../src/Section";
import { BODY, HEAVY, INK, RUST, EMBER, TEAL, TEAL_D, popT } from "../../kit";
import { ClawdSprite, makePose } from "./clawd";
import { Actors, Actor, kLin } from "./actors";
import { WsProp } from "./workshop";
import { IconTile, IconGlyph } from "./icon";

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ease = (p: number) => 1 - Math.pow(1 - clamp(p), 3);
const GAP = 14, PADX = 28;

export const msgHeight = (m: any, W: number) => {
  switch (m.kind) {
    case "user": return 36 + 37.5 * (m.lines ?? Math.max(1, Math.ceil(m.text.length / Math.floor((Math.min(680, W - 96) - 48) / 15.5))));
    case "assistant": return Math.max(56, 8 + 37.5 * (m.lines ?? Math.max(1, Math.ceil(m.text.length / Math.floor((W - 160) / 15.5)))));
    case "tool": return 44;
    case "plan": return m.steps.length * 46 + 30;
    case "attach": return m.in === "composer" ? 0 : 64;
    case "result": return m.h ?? 300;
    case "table": return 50 + m.rows.length * 50;
    case "timeline": return 76;
  }
  return 40;
};

const Tick: React.FC<{ size: number; p: number }> = ({ size, p }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" style={{ flexShrink: 0 }}>
    <circle cx={10} cy={10} r={9.5} fill={RUST} />
    <path d="M5.5 10.3 L8.6 13.2 L14.6 6.9" fill="none" stroke={INK} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={14} strokeDashoffset={14 * (1 - clamp(p))} />
  </svg>
);
// rotating pixel asterisk (3 f per step)
const Spinner: React.FC<{ size: number; t: number }> = ({ size, t }) => {
  const step = Math.floor(t * 10) % 2;
  return (
    <svg width={size} height={size} viewBox="0 0 9 9" shapeRendering="crispEdges" style={{ flexShrink: 0 }}>
      {step === 0 ? <><rect x={4} y={0} width={1} height={9} fill={EMBER} /><rect x={0} y={4} width={9} height={1} fill={EMBER} /><rect x={3} y={3} width={3} height={3} fill={EMBER} /></>
        : <>{[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => <rect key={i} x={i} y={i} width={1} height={1} fill={EMBER} />)}{[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => <rect key={"b" + i} x={8 - i} y={i} width={1} height={1} fill={EMBER} />)}<rect x={3} y={3} width={3} height={3} fill={EMBER} /></>}
    </svg>
  );
};

const Avatar: React.FC<{ t: number; mood?: string }> = ({ t, mood }) => (
  <div style={{ position: "absolute", left: 0, top: 0, width: 56, height: 56, borderRadius: 28, border: `3px solid ${TEAL_D}`, background: INK, overflow: "hidden", boxSizing: "border-box" }}>
    <ClawdSprite x={25} y={66} u={2.6} pose={makePose(t, { mood: (mood as any) ?? "happy" })} shadow={false} />
  </div>
);

const Streamed: React.FC<{ text: string; t: number; at: number; per: number }> = ({ text, t, at, per }) => {
  const ws = text.split(" "), n = Math.floor((t - at) / per) + 1;
  return <>{ws.slice(0, Math.max(0, n)).map((w, i) => <span key={i} style={{ color: i === n - 1 && t - at - i * per < 2 / 30 ? "#9A978F" : TEAL_D }}>{w}{i < ws.length - 1 ? " " : ""}</span>)}</>;
};

export const ClaudeWinView: React.FC<{ t: number; p: any }> = ({ t, p }) => {
  // zoom (optional): the window is laid out at (w, h) / zoom and drawn zoom x bigger, so type and Clawd read on a phone
  const Z = p.zoom ?? 1;
  const X = p.x ?? 50, Y = p.y ?? 240, W = (p.w ?? 980) / Z, H = (p.h ?? 590) / Z;
  const tall = (p.h ?? 590) > 650;
  const compTop = p.compTop ?? (tall ? H - 100 : H - 144), compH = 84;
  const compR = p.compRight ?? (tall ? 850 : W - PADX);
  const sendX = compR - 14 - 56, sendY = compTop + 14;
  const at = p.at ?? 0;
  const rise = p.rise ? ease((t - at) / 0.1) : 1;
  const pu = p.punch ? 1 + ((p.punch.to ?? 1.12) - 1) * (t < p.punch.at ? 0 : ease((t - p.punch.at) / 0.18)) * (p.punch.back !== undefined ? 1 - ease((t - p.punch.back) / 0.2) : 1) : 1;
  // ---- stack messages bottom-up; each grows in over ~12 f, pushing the older ones up ----
  const msgs: any[] = (p.msgs ?? []).filter((m: any) => m.kind !== "attach" || m.in !== "composer");
  const bottom = compTop - 18;
  const placed: { m: any; top: number; h: number; e: number }[] = [];
  let acc = 0;
  for (let i = msgs.length - 1; i >= 0; i--) {
    const m = msgs[i]; if (t < m.at && !(m.pre)) continue;
    const e = m.pre ? 1 : ease((t - m.at) / (m.scroll ?? 0.4));
    const h = msgHeight(m, W);
    placed.push({ m, top: bottom - acc - h, h, e });
    acc += (h + GAP) * e;
  }
  const mpos: Record<string, [number, number, number]> = {};
  placed.forEach((q) => { mpos[q.m.id ?? ""] = [q.m.kind === "user" ? W - PADX - (q.m.w ?? Math.min(680, W - 2 * PADX - 40)) : 100, q.top + (1 - q.e) * 26, q.h]; });
  const toBox = (q: any): [number, number] => {
    const sp: string = q[2] ?? "card";
    if (sp === "comp") return [PADX + q[0], compTop + q[1]];
    if (sp === "send") return [sendX + 28 + q[0], sendY + 28 + q[1]];
    if (sp.startsWith("m:")) { const r = mpos[sp.slice(2)] ?? [0, 0, 0]; return [r[0] + q[0], r[1] + q[1]]; }
    if (sp.startsWith("logo:")) { const r = mpos[sp.slice(5)] ?? [0, 0, 0]; return [100 + 26 + q[0], r[1] + 22 + q[1]]; }
    return [q[0], q[1]];
  };
  // ---- composer ----
  const C = p.composer;
  let typed = "", typing = false, sent = false, focus = false, link = false;
  if (C) {
    const rate = C.rate ?? 60;
    const n = Math.floor((t - C.t0) * rate + 1e-6);
    typed = t >= C.t0 ? C.text.slice(0, clamp(n, 0, C.text.length)) : "";
    typing = t >= C.t0 && n < C.text.length;
    sent = C.sendAt !== undefined && t >= C.sendAt + 1 / 30;
    focus = t >= (C.focusAt ?? C.t0) && !sent;
    link = C.linkAt !== undefined && t >= C.linkAt;
  }
  const press = C?.sendAt !== undefined && t >= C.sendAt && t < C.sendAt + 2 / 30 ? 0.88 : 1;
  const chips: any[] = (p.chips ?? []).filter((c: any) => t >= c.at);
  const compAttach = (p.msgs ?? []).find((m: any) => m.kind === "attach" && m.in === "composer" && t >= m.at);
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: `translateY(${(1 - rise) * 30}px) scale(${pu})`, transformOrigin: `${X + W / 2}px ${Y + H / 2}px`, opacity: rise }}>
      <div style={{ position: "absolute", left: X, top: Y, width: W, height: H, borderRadius: 22, overflow: "hidden", background: INK, boxShadow: "0 10px 30px rgba(0,0,0,0.25)", transform: `scale(${Z})`, transformOrigin: "0 0" }}>
        {/* header */}
        <div style={{ position: "absolute", left: 0, top: 0, width: W, height: 64, background: "#16262C", display: "flex", alignItems: "center", padding: "0 18px 0 23px", boxSizing: "border-box", gap: 14 }}>
          <IconGlyph logo="claude" size={36} />
          <div style={{ ...BODY, color: INK, fontSize: 26, whiteSpace: "nowrap", flex: 1, overflow: "hidden" }}>{p.title ?? ""}</div>
          {chips.map((c: any, k: number) => {
            const e = clamp((t - c.at) / 0.1), s = e < 0.66 ? 1.1 * e / 0.66 : 1.1 - 0.1 * (e - 0.66) / 0.34;
            return (
              <div key={k} style={{ height: 34, borderRadius: 17, background: TEAL_D, display: "flex", alignItems: "center", gap: 8, padding: "0 14px 0 8px", transform: `scale(${s})`, flexShrink: 0 }}>
                <IconTile logo={c.logo} size={26} radius={6} bg={INK} set="chip" />
                <div style={{ ...BODY, color: INK, fontSize: 20 }}>{c.name}</div>
              </div>
            );
          })}
        </div>
        {/* messages */}
        <div style={{ position: "absolute", left: 0, top: 64, width: W, height: compTop - 64 - 4, overflow: "hidden" }}>
          <div style={{ position: "absolute", left: 0, top: -64, width: W, height: H }}>
            {placed.map(({ m, top, h, e }, k) => {
              const y = top + (1 - e) * 26, op = clamp(e * 1.6);
              const base: React.CSSProperties = { position: "absolute", top: y, opacity: op };
              switch (m.kind) {
                case "user": {
                  const lift = m.from === "composer" ? 1 - ease((t - m.at) / (5 / 30)) : 0;
                  const sc = 0.96 + 0.04 * (1 - lift);
                  return <div key={k} style={{ ...base, right: PADX, maxWidth: m.w ?? Math.min(680, W - 2 * PADX - 40), background: TEAL_D, color: INK, ...BODY, fontSize: 30, lineHeight: 1.25, borderRadius: "22px 22px 6px 22px", padding: "18px 24px", boxSizing: "border-box",
                    transform: `translateY(${lift * (compTop - y)}px) scale(${sc})`, transformOrigin: "100% 100%", opacity: 1 }}>{m.text}</div>;
                }
                case "assistant": return (
                  <div key={k} style={{ ...base, left: PADX, width: W - 2 * PADX, height: h }}>
                    <Avatar t={t} mood={m.mood} />
                    <div style={{ position: "absolute", left: 72, top: 8, right: 0, ...BODY, fontSize: 30, lineHeight: 1.25, color: TEAL_D }}><Streamed text={m.text} t={t} at={m.at} per={m.per ?? 2 / 30} /></div>
                  </div>);
                case "tool": {
                  const done = m.doneAt !== undefined && t >= m.doneAt;
                  return (
                    <div key={k} style={{ ...base, left: 100, height: 44, borderRadius: 12, background: "#E7ECEB", display: "flex", alignItems: "center", gap: 12, padding: "0 16px 0 14px" }}>
                      <IconTile logo={m.logo} size={30} radius={7} bg={INK} border="2px #D0D9D8" set="toolrow" />
                      <div style={{ ...BODY, fontSize: 22, color: TEAL, whiteSpace: "nowrap" }}>{m.text}</div>
                      {done ? <Tick size={26} p={(t - m.doneAt) / (4 / 30)} /> : <Spinner size={22} t={t} />}
                    </div>);
                }
                case "plan": {
                  const pct = kLin(m.bar, t, 0);
                  return (
                    <div key={k} style={{ ...base, left: 100, width: W - 100 - PADX - 20, height: h }}>
                      {m.steps.map((s: any, j: number) => {
                        const d = s.doneAt !== undefined && t >= s.doneAt;
                        return (
                          <div key={j} style={{ position: "absolute", left: 0, top: j * 46, height: 40, display: "flex", alignItems: "center", gap: 14 }}>
                            {d ? <Tick size={30} p={(t - s.doneAt) / (4 / 30)} /> : <div style={{ width: 30, height: 30, borderRadius: 15, border: `3px solid ${TEAL}`, boxSizing: "border-box", flexShrink: 0 }} />}
                            <div style={{ ...BODY, fontSize: 27, color: TEAL_D, opacity: d ? 1 : 0.8 }}>{s.text}</div>
                          </div>);
                      })}
                      <div style={{ position: "absolute", left: 0, top: m.steps.length * 46 + 8, width: "100%", height: 14, borderRadius: 7, background: "#D5DDDC" }}>
                        <div style={{ width: `${pct}%`, height: 14, borderRadius: 7, background: RUST }} />
                      </div>
                    </div>);
                }
                case "attach": return (
                  <div key={k} style={{ ...base, right: PADX, height: 64, borderRadius: 14, background: INK, border: `2px solid ${TEAL}`, display: "flex", alignItems: "center", gap: 12, padding: "0 18px", boxSizing: "border-box" }}>
                    <PageIcon /><div style={{ ...BODY, fontSize: 24, color: TEAL_D }}>{m.name}</div>
                  </div>);
                case "result": {
                  const [kx, ky, kw, kh] = m.crop ?? [0, 0, m.sw ?? 2560, m.sh ?? 1600], rw = m.w ?? 480, rh = m.h ?? 300, sc = Math.max(rw / kw, rh / kh);
                  const b = ease((t - m.at) / (m.build ?? 0.33));
                  return (
                    <div key={k} style={{ ...base, left: 100, width: rw, height: rh, borderRadius: 14, overflow: "hidden", background: "#fff", boxShadow: "0 0 0 2px #D0D9D8", clipPath: `inset(0 0 ${(1 - b) * 100}% 0 round 14px)`, opacity: 1 }}>
                      <Img src={staticFile(m.src)} style={{ position: "absolute", left: -kx * sc + (rw - kw * sc) / 2, top: -ky * sc + (rh - kh * sc) / 2, width: (m.sw ?? 2560) * sc, height: (m.sh ?? 1600) * sc }} />
                    </div>);
                }
                case "table": {
                  const cw = (W - 100 - PADX - 10) / m.cols.length;
                  const st = m.stampAt !== undefined && t >= m.stampAt ? clamp((t - m.stampAt) / 0.1) : -1;
                  return (
                    <div key={k} style={{ ...base, left: 100, width: W - 100 - PADX - 10, height: h, borderRadius: 14, background: "#fff", boxShadow: "0 0 0 2px #D0D9D8", overflow: "visible" }}>
                      {[m.cols, ...m.rows].map((r: string[], j: number) => (
                        <div key={j} style={{ position: "absolute", left: 0, top: j === 0 ? 0 : 50 * j, height: 50, width: "100%", display: "flex", alignItems: "center", background: j === 0 ? "#E7ECEB" : "transparent", borderRadius: j === 0 ? "14px 14px 0 0" : 0, borderTop: j > 1 ? "1px solid #E3E8E7" : "none",
                          opacity: j === 0 ? 1 : clamp((t - m.at - j * 0.13) / 0.1) }}>
                          {r.map((c, q) => <div key={q} style={{ width: cw, paddingLeft: 18, boxSizing: "border-box", ...BODY, fontSize: j === 0 ? 21 : 26, color: j === 0 ? TEAL : TEAL_D, whiteSpace: "nowrap" }}>{c}</div>)}
                        </div>))}
                      {st >= 0 && <div style={{ position: "absolute", ...(m.stampLeft !== undefined ? { left: m.stampLeft } : m.stampTop !== undefined ? { left: "50%" } : { right: 24 }), top: m.stampTop ?? -74, ...HEAVY, fontSize: m.stampSize ?? 52, color: RUST, border: `7px solid ${RUST}`, borderRadius: 12, padding: "2px 18px 6px", background: "rgba(245,247,246,0.88)", whiteSpace: "nowrap",
                        transform: m.stampTop !== undefined ? `translateX(${m.stampLeft !== undefined ? 0 : -50}%) rotate(-6deg) scale(${1.4 - 0.4 * st})` : `rotate(-6deg) scale(${2 - st})`, opacity: Math.min(1, st * 3) }}>{m.stamp ?? ""}</div>}
                    </div>);
                }
                case "timeline": {
                  const n = m.n ?? 8, step = m.step ?? 0.1, wd = W - 100 - PADX - 30;
                  const shown = t < m.writeAt ? 0 : Math.min(n, Math.floor((t - m.writeAt) / step) + 1);
                  return (
                    <div key={k} style={{ ...base, left: 100, width: wd, height: 76 }}>
                      <svg width={wd} height={76} shapeRendering="crispEdges">
                        <rect x={0} y={34} width={wd} height={8} fill={TEAL_D} />
                        {[...Array(11)].map((_, i) => <rect key={i} x={i * (wd - 4) / 10} y={26} width={4} height={24} fill={TEAL} />)}
                        {[...Array(shown)].map((_, i) => { const cx = 30 + i * (wd - 60) / (n - 1); const pp = clamp((t - m.writeAt - i * step) / 0.07);
                          return <rect key={"d" + i} x={cx - 14} y={24} width={28} height={28} fill={i % 2 ? EMBER : RUST} style={{ transformOrigin: `${cx}px 38px`, transform: `rotate(45deg) scale(${pp})` }} />; })}
                      </svg>
                    </div>);
                }
              }
              return null;
            })}
          </div>
        </div>
        {/* composer */}
        <div style={{ position: "absolute", left: PADX, top: compTop, width: compR - PADX, height: compH, borderRadius: 20, background: "#fff", border: "2px solid #C9D2D1", boxSizing: "border-box",
          boxShadow: focus ? `0 0 0 3px ${EMBER}` : "none" }}>
          {compAttach && (() => { const e = clamp((t - compAttach.at) / (4 / 30)); const ov = e < 1 ? -6 * Math.sin(Math.PI * e) : 0;
            return <div style={{ position: "absolute", left: 12, top: 9 + ov - (1 - e) * 40, height: 62, borderRadius: 14, background: INK, border: `2px solid ${TEAL}`, display: "flex", alignItems: "center", gap: 12, padding: "0 18px", boxSizing: "border-box", opacity: e }}>
              <PageIcon /><div style={{ ...BODY, fontSize: 24, color: TEAL_D, whiteSpace: "nowrap" }}>{compAttach.name}</div></div>; })()}
          {!compAttach && (typed && !sent
            ? <div style={{ position: "absolute", left: 24, top: 0, height: compH - 4, display: "flex", alignItems: "center", ...BODY, fontSize: 28, color: link ? RUST : TEAL_D, textDecoration: link ? "underline" : "none", whiteSpace: "nowrap" }}>
                {link && <span style={{ display: "inline-block", width: 22, height: 22, marginRight: 10, borderRadius: 5, border: `3px solid ${RUST}`, boxSizing: "border-box" }} />}
                {typed}{typing && <span style={{ display: "inline-block", width: 2, height: 32, marginLeft: 2, background: TEAL_D, opacity: Math.floor(t * 2) % 2 ? 0 : 1 }} />}
              </div>
            : <div style={{ position: "absolute", left: 24, top: 0, height: compH - 4, display: "flex", alignItems: "center", ...BODY, fontSize: 26, color: "#8A9694" }}>Reply to Claude</div>)}
          <div style={{ position: "absolute", left: sendX - PADX, top: 12, width: 56, height: 56, borderRadius: 14, background: RUST, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${press})` }}>
            <svg width={26} height={26} viewBox="0 0 24 24"><path d="M12 19 V5 M5.5 11.5 L12 5 L18.5 11.5" fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" /></svg>
          </div>
        </div>
      </div>
      {(p.props ?? []).map((q: any, k: number) => <WsProp key={k} q={q} t={t} />)}
      {/* Clawd and friends, in window px (not clipped: tools/clawd_bounds.py proves they stay inside the panel) */}
      <div style={{ position: "absolute", left: X, top: Y, width: 0, height: 0, transform: `scale(${Z})`, transformOrigin: "0 0" }}>
        <Actors actors={(p.actors ?? []) as Actor[]} t={t} toBox={toBox as any} />
      </div>
    </div>
  );
};

const PageIcon = () => (
  <svg width={26} height={32} viewBox="0 0 13 16" shapeRendering="crispEdges" style={{ flexShrink: 0 }}>
    <rect x={0} y={0} width={10} height={16} fill={TEAL} /><rect x={10} y={3} width={3} height={13} fill={TEAL} /><rect x={1} y={1} width={8} height={14} fill={INK} /><rect x={9} y={4} width={3} height={11} fill={INK} />
    <rect x={2} y={5} width={8} height={1} fill={TEAL} /><rect x={2} y={8} width={8} height={1} fill={TEAL} /><rect x={2} y={11} width={6} height={1} fill={TEAL} />
  </svg>
);

const ClaudeWin: React.FC<CustomProps> = ({ t, props }) => <ClaudeWinView t={t} p={props} />;
export default ClaudeWin;
