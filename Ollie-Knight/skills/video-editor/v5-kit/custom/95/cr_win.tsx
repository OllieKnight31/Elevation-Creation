// cr_win (2026-12-11, fix1211, s09/s10 agent): a clean REBUILT Chrome window for reel 95 rows 33 to 39 (Ollie's rule (b):
// never a zoomed crop or a pan across a real page). Drawn in kit tokens with a tab strip (the staged run's real tabs:
// Wikipedia, GitHub, the selenium Web form) and an address bar, then a body slot the beat fills. Not a beat by itself:
// imported by custom/95/cr_plug.tsx (s09) and custom/95/cr_tabs.tsx (s10).
import React from "react";
import { interpolate } from "remotion";
import { BODY, HEAVY, INK, RUST, EMBER, TEAL_D, popT } from "../../kit";
import { IconTile } from "../_shared/icon";
import { presentAt } from "../_shared/rebuiltwin";

export const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const ease = (p: number) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
export const easeK = (t: number, a: number, d: number) => ease(clamp((t - a) / d));
export type CrGeo = { x: number; y: number; w: number; h: number; top: number; bodyH: number };
export type CrTab = { title: string; icon: "github" | "wiki" | "globe" };

const Globe: React.FC<{ s: number }> = ({ s }) => (
  <svg width={s} height={s} viewBox="0 0 20 20" style={{ flexShrink: 0 }}><circle cx="10" cy="10" r="8" fill="none" stroke="rgba(245,247,246,0.8)" strokeWidth="1.8" />
    <ellipse cx="10" cy="10" rx="3.6" ry="8" fill="none" stroke="rgba(245,247,246,0.8)" strokeWidth="1.5" /><path d="M2 10 H18" stroke="rgba(245,247,246,0.8)" strokeWidth="1.5" /></svg>
);
// Wikipedia's favicon is a serif W on white: drawn as type (not a logo file), so it never enters an icon tile set
const WikiW: React.FC<{ s: number }> = ({ s }) => (
  <div style={{ width: s, height: s, borderRadius: s / 2, background: INK, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
    fontFamily: "Georgia, 'Times New Roman', serif", fontSize: s * 0.72, color: "#141414", lineHeight: 1 }}>W</div>
);
export const TabIcon: React.FC<{ icon: string; s: number; set?: string }> = ({ icon, s, set = "crtab" }) =>
  icon === "github" ? <IconTile logo="github" size={s} radius={s / 2} bg={INK} set={set} /> : icon === "wiki" ? <WikiW s={s} /> : <Globe s={s} />;

/** the window. lit(k) 0..1 glows tab k (EMBER ring + lift); conAt: orange top line sweep + active tab marker turns EMBER */
export const CrWin: React.FC<{ t: number; x: number; y: number; w: number; h: number; at: number; enter?: any; tabs: CrTab[]; active: number;
  lit?: (k: number) => number; url: string; urlAt?: number; conAt?: number; tabH?: number; bar?: number; tabFont?: number; chip?: { at: number; text: string };
  hop?: number; children: (g: CrGeo) => React.ReactNode }> = ({ t, x, y, w, h, at, enter, tabs, active, lit, url, urlAt, conAt, tabH = 64, bar = 60, tabFont = 26, chip, hop, children }) => {
  if (t < at) return null;
  const en = presentAt(t, at, enter, { x, y, w, h });
  const top = tabH + bar, bodyH = h - top;
  const con = conAt !== undefined && t >= conAt;
  const uIn = urlAt !== undefined ? easeK(t, urlAt, 0.18) : 1;
  const host = url.split("/")[0], path = url.includes("/") ? "/" + url.split("/").slice(1).join("/") : "";
  const tabW = (w - 28 - 6 * (tabs.length - 1)) / tabs.length;
  const cE = chip ? popT(t, chip.at, 320, 14) : 0;
  // hop: the body slides out left and the next page slides in from the right
  let hopX = 0;
  if (hop !== undefined) { const u = (t - hop) / 0.24; if (u >= 0 && u < 1) hopX = (u < 0.5 ? -ease(u * 2) : 1 - ease((u - 0.5) * 2)) * w; }
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: en.tr, transformOrigin: en.origin, opacity: en.op }}>
      <div style={{ position: "absolute", left: x, top: y, width: w, height: h, borderRadius: 22, overflow: "hidden", background: "#FFFFFF",
        boxShadow: `0 ${10 + 18 * en.sh}px ${30 + 30 * en.sh}px rgba(0,0,0,${0.22 + 0.2 * en.sh}), 0 6px 14px rgba(0,0,0,0.2)` }}>
        {/* tab strip: the staged run's three real tabs */}
        <div style={{ position: "absolute", left: 0, top: 0, width: w, height: tabH, background: "#0E1D23", display: "flex", alignItems: "flex-end", gap: 6, padding: "0 14px", boxSizing: "border-box" }}>
          {tabs.map((tb, k) => {
            const on = k === active, L = lit ? lit(k) : 0;
            return (
              <div key={k} style={{ position: "relative", width: tabW, height: tabH - 10, borderRadius: "14px 14px 0 0", background: on ? "#16262C" : L > 0.01 ? `rgba(244,124,74,${0.22 * L})` : "transparent",
                display: "flex", alignItems: "center", gap: 12, padding: "0 16px", boxSizing: "border-box", transform: `translateY(${-6 * L}px)`,
                boxShadow: L > 0.01 ? `inset 0 0 0 3px rgba(244,124,74,${L})` : undefined }}>
                {on && <div style={{ position: "absolute", left: 12, right: 12, top: 0, height: 5, borderRadius: 3, background: con ? EMBER : "rgba(245,247,246,0.3)" }} />}
                <TabIcon icon={tb.icon} s={tabFont + 8} />
                <div style={{ ...BODY, color: on || L > 0.5 ? INK : "rgba(245,247,246,0.66)", fontSize: tabFont, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{tb.title}</div>
              </div>
            );
          })}
        </div>
        {/* address bar */}
        <div style={{ position: "absolute", left: 0, top: tabH, width: w, height: bar, background: "#16262C", display: "flex", alignItems: "center", gap: 12, padding: "0 12px", boxSizing: "border-box" }}>
          <div style={{ flex: 1, minWidth: 0, height: bar - 16, borderRadius: (bar - 16) / 2, background: TEAL_D, display: "flex", alignItems: "center", padding: "0 18px", overflow: "hidden" }}>
            <svg width="16" height="20" viewBox="0 0 16 20" style={{ marginRight: 12, flexShrink: 0 }}><rect x="1" y="8" width="14" height="11" rx="2.5" fill="rgba(245,247,246,0.7)" /><path d="M4 8 V5.5 a4 4 0 0 1 8 0 V8" fill="none" stroke="rgba(245,247,246,0.7)" strokeWidth="2.2" /></svg>
            <div style={{ ...BODY, color: INK, fontSize: 25, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", transform: `translateY(${(1 - uIn) * 26}px)`, opacity: uIn }}>
              {host}<span style={{ color: "rgba(245,247,246,0.55)" }}>{path}</span>
            </div>
          </div>
          {chip && cE > 0.01 && (
            <div style={{ height: bar - 16, borderRadius: (bar - 16) / 2, background: RUST, display: "flex", alignItems: "center", gap: 10, padding: "0 18px 0 6px", flexShrink: 0,
              transform: `scale(${interpolate(cE, [0, 1], [0.5, 1])})`, transformOrigin: "100% 50%" }}>
              <IconTile logo="claude" size={bar - 26} radius={(bar - 26) / 2} bg={INK} set="crchip" />
              <div style={{ ...HEAVY, color: INK, fontSize: 22, whiteSpace: "nowrap" }}>{chip.text}</div>
            </div>
          )}
        </div>
        <div style={{ position: "absolute", left: hopX, top, width: w, height: bodyH, overflow: "hidden" }}>{children({ x, y, w, h, top, bodyH })}</div>
        {conAt !== undefined && t >= conAt && t < conAt + 0.5 && (
          <div style={{ position: "absolute", left: 0, top: 0, width: w * easeK(t, conAt, 0.35), height: 6, background: EMBER, opacity: 1 - clamp((t - conAt - 0.3) / 0.2) }} />
        )}
      </div>
    </div>
  );
};
