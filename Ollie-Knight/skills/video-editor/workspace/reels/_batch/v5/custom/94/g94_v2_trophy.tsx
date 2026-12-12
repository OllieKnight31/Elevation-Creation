// Reel 94 v2 s5_github (2026-12-11, clawd1211, g94_; VARIANTS option 2 "trophy on a podium"), SCREEN mode (face dropped):
// "That afternoon project is now free and it's on GitHub". Living room wall, a winners' podium. On "afternoon" the wall clock
// spins round to the afternoon and the room warms (Clawd yawns). On "project" a gold trophy with a little TV on it slams onto
// the top step (he startles). On "free" he slaps a FREE rosette onto the podium (fist pump). On "on" the REBUILT GitHub repo
// window (real values from gh_about.png) rises out from behind the trophy; on "GitHub" confetti bursts and he hoorays.
// props: at, aftAt, projAt, freeAt, andAt, onAt, ghAt, until
import React from "react";
import { CustomProps } from "../../src/Section";
import { RUST, EMBER, INK, HEAVY } from "../../kit";
import { RebuiltWinView } from "../_shared/rebuiltwin";
import { Seg } from "../_shared/clawd";
import { Room, GEO_FULL, Hero, Confetti, clamp, ease } from "./g94_room";
import { RepoBody } from "./g94_gift";

const g = GEO_FULL, U = g.U;
const POD = { cx: 540, top: 1040, w: 320 }, LS = { x0: 160, x1: 380, top: 1120 }, RS = { x0: 700, x1: 920, top: 1150 };
const CX = 270, CY = LS.top;
const GOLD = "#E8B04A", GOLD_D = "#B8862E";

export const Trophy: React.FC<{ x: number; bot: number; s?: number; glow?: number; children?: React.ReactNode }> = ({ x, bot, s = 1, glow = 0, children }) => (
  <div style={{ position: "absolute", left: x - 130 * s, top: bot - 260 * s, width: 260 * s, height: 260 * s }}>
    <svg width={260 * s} height={260 * s} viewBox="0 0 260 260" style={{ overflow: "visible", filter: glow ? `drop-shadow(0 0 ${24 * glow}px ${GOLD})` : undefined }}>
      <path d="M40 40 C 0 40 0 110 60 120" fill="none" stroke={GOLD_D} strokeWidth={14} />
      <path d="M220 40 C 260 40 260 110 200 120" fill="none" stroke={GOLD_D} strokeWidth={14} />
      <path d="M40 20 H220 V70 C220 150 170 180 130 180 C90 180 40 150 40 70 Z" fill={GOLD} stroke="#0B1A20" strokeWidth={5} />
      <rect x={58} y={30} width={20} height={90} rx={8} fill="#FFF3C4" opacity={0.55} />
      <rect x={112} y={180} width={36} height={36} fill={GOLD_D} stroke="#0B1A20" strokeWidth={5} />
      <rect x={70} y={214} width={120} height={40} rx={6} fill={GOLD} stroke="#0B1A20" strokeWidth={5} />
      {/* the little TV on the cup */}
      <rect x={95} y={62} width={70} height={48} rx={6} fill="#16181D" /><rect x={101} y={68} width={58} height={36} rx={3} fill="#2F7D6D" />
      <rect x={124} y={110} width={12} height={8} fill="#16181D" />
    </svg>
    {children}
  </div>
);

export const Rosette: React.FC<{ x: number; y: number; s: number; text?: string }> = ({ x, y, s, text = "FREE" }) => (
  <div style={{ position: "absolute", left: x - 100 * s, top: y - 100 * s, width: 200 * s, height: 260 * s }}>
    <svg width={200 * s} height={260 * s} viewBox="0 0 200 260" style={{ position: "absolute", left: 0, top: 0 }}>
      <path d="M60 150 L35 255 L70 230 L95 255 L100 160 Z M140 150 L165 255 L130 230 L105 255 L100 160 Z" fill={RUST} stroke="#0B1A20" strokeWidth={4} />
      {[...Array(16)].map((_, i) => { const a = (i / 16) * Math.PI * 2; return <circle key={i} cx={100 + Math.cos(a) * 82} cy={100 + Math.sin(a) * 82} r={20} fill={EMBER} stroke="#0B1A20" strokeWidth={3} />; })}
      <circle cx={100} cy={100} r={80} fill={RUST} stroke="#0B1A20" strokeWidth={4} /><circle cx={100} cy={100} r={64} fill="none" stroke={INK} strokeWidth={4} />
    </svg>
    <div style={{ position: "absolute", left: 0, top: 0, width: 200 * s, height: 200 * s, display: "flex", alignItems: "center", justifyContent: "center", ...HEAVY, fontSize: 50 * s, color: INK }}>{text}</div>
  </div>
);

const Clock: React.FC<{ x: number; y: number; r: number; k: number }> = ({ x, y, r, k }) => {
  const hr = (2 + 2 * k) / 12 * 360, mn = (k * 2) * 360;   // spins from 2:00 round to 4:00
  return (
    <svg width={2 * r + 10} height={2 * r + 10} style={{ position: "absolute", left: x - r - 5, top: y - r - 5 }}>
      <circle cx={r + 5} cy={r + 5} r={r} fill={INK} stroke="#16181D" strokeWidth={10} />
      {[...Array(12)].map((_, i) => <rect key={i} x={r + 2} y={14} width={6} height={14} fill="#16181D" transform={`rotate(${i * 30} ${r + 5} ${r + 5})`} />)}
      <rect x={r + 1} y={r + 5 - r * 0.45} width={8} height={r * 0.45} fill="#16181D" transform={`rotate(${hr} ${r + 5} ${r + 5})`} />
      <rect x={r + 2} y={r + 5 - r * 0.72} width={6} height={r * 0.72} fill={RUST} transform={`rotate(${mn} ${r + 5} ${r + 5})`} />
      <circle cx={r + 5} cy={r + 5} r={8} fill="#16181D" />
    </svg>
  );
};

const G94V2Trophy: React.FC<CustomProps> = ({ t, props: p }) => {
  const { at, aftAt, projAt, freeAt, onAt, ghAt } = p;
  if (t < at || (p.until !== undefined && t >= p.until)) return null;
  const clk = ease((t - aftAt) / 0.4), warm = clk * 0.22;
  const dk = clamp((t - (projAt - 4 / 30)) / (4 / 30)), trBot = t < projAt ? -100 + (POD.top + 100) * dk * dk : POD.top;
  const land = t >= projAt ? Math.exp(-(t - projAt) * 14) * Math.cos((t - projAt) * 40) : 0;
  const end = (p.until ?? ghAt + 1) + 0.5;
  const track: Seg[] = [
    { t0: at, t1: aftAt, kind: "hold", to: [CX, CY], mood: "happy" },
    { t0: aftAt, t1: projAt, kind: "hold", pose: "yawn", to: [CX, CY] },
    { t0: projAt, t1: projAt + 0.3, kind: "hold", to: [CX, CY], mood: "wide", emote: "exclaim" },
    { t0: projAt + 0.3, t1: freeAt, kind: "hold", to: [CX, CY], mood: "excited" },
    { t0: freeAt, t1: onAt, kind: "hold", pose: "fistpump", dir: 1, to: [CX, CY] },
    { t0: onAt, t1: end, kind: "hold", pose: "hooray", to: [CX, CY] },
  ];
  const rosK = clamp((t - (freeAt - 3 / 30)) / (3 / 30));
  const rosStamp = t >= freeAt ? 1 + 0.5 * Math.max(0, 1 - (t - freeAt) / 0.12) : 1;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
      <Room g={g}>
        <Clock x={200} y={360} r={92} k={clk} />
        <div style={{ position: "absolute", left: g.PX.x, top: g.PX.y, width: g.PX.w, height: g.PX.h, background: EMBER, opacity: warm }} />
        {/* podium */}
        {[[LS.x0, LS.x1, LS.top], [POD.cx - POD.w / 2, POD.cx + POD.w / 2, POD.top], [RS.x0, RS.x1, RS.top]].map(([a, b, top], i) => (
          <div key={i} style={{ position: "absolute", left: a, top, width: b - a, height: g.FLOOR_Y + 30 - top, background: i === 1 ? "#E9E4DC" : "#C9C2B8", boxShadow: "inset 0 10px 0 #FFFFFF55, 0 10px 18px rgba(0,0,0,0.35)", borderRadius: "8px 8px 0 0" }} />
        ))}
        <Trophy x={POD.cx} bot={trBot} s={1.4 * (1 - 0.1 * land)} glow={t >= ghAt ? clamp(1 - (t - ghAt) / 0.6) : 0} />
      </Room>
      {/* the rosette: in his claw, then slapped on the podium front on "free" */}
      {t >= at && (() => {
        const hx = CX + 10.5 * U, hy = CY - 18 * U, px = POD.cx, py = POD.top + 110;
        const x = hx + (px - hx) * ease(rosK), y = hy + (py - hy) * ease(rosK), s = (0.45 + 0.55 * ease(rosK)) * rosStamp;
        return t < freeAt - 3 / 30 ? null : <Rosette x={x} y={y} s={s} />;
      })()}
      <Hero t={t} track={track} u={U} id="g94v2tr" over={(pose) => { if (t < freeAt - 3 / 30 && t >= projAt + 0.3) { pose.armR = "up"; } }}>
        {(pl) => t < freeAt - 3 / 30 && t >= projAt + 0.3 ? <Rosette x={pl.x + 10.5 * U} y={pl.y - 18 * U + pl.pose.dy * U} s={0.4} /> : null}
      </Hero>
      {t >= onAt && <RebuiltWinView t={t} p={{ at: onAt, x: 60, y: 250, w: 960, h: 520, url: "github.com/Gathin23/cleanyourtv", favicon: "github", enter: { from: [POD.cx - 100, 800, 200, 240], dur: 0.14 } }}>
        {(gg) => <RepoBody t={t} w={gg.w} h={gg.bodyH} ghAt={ghAt} topicLeft={40} btnTop={340} />}
      </RebuiltWinView>}
      <Confetti t={t} at={ghAt} x={POD.cx} y={820} n={26} r={420} dur={0.8} s={1.4} />
    </div>
  );
};
export default G94V2Trophy;
