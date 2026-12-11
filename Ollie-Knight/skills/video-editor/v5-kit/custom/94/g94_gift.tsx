// Reel 94 s5_github (2026-12-11, clawd1211, g94_): "That afternoon project is now free and it's on GitHub".
// Living room wall with a window. Clawd sits on the floor watching the sky; on "afternoon" the sun sets fast (gold to dusk,
// hearts). On "project" a big wrapped gift box thumps down (he startles). He hops over, on "free" the hanging tag flips to
// FREE (stamp) and he hauls on the ribbon; on "and" the ribbon gives, he tumbles back, the lid pops off and light spills out;
// on "on" the box opens flat and a REBUILT GitHub repo window (rebuiltwin, real values from gh_about.png:
// Gathin23 / cleanyourtv, the About line, topics, Fork 8.3k, Star 62.7k, 2026-12-03) grows out of it, filling the panel; on "GitHub" the repo name is underlined and he hoorays.
// props: at, aftAt, projAt, freeAt, andAt, onAt, ghAt, until
import React from "react";
import { CustomProps } from "../../src/Section";
import { RUST, EMBER, INK, HEAVY, BODY } from "../../kit";
import { RebuiltWinView } from "../_shared/rebuiltwin";
import { IconTile } from "../_shared/icon";
import { ClawdSprite, Dust, placeClawd, Seg, P } from "../_shared/clawd";
import { Room, FEET, clamp, ease, rnd , ioe } from "./g94_room";

const U = 8;
const BX = { cx: 560, w: 300, h: 220, bot: 800 };            // gift box (frame px)
const WIN = { x: 300, y: 268, w: 520, h: 300 };               // wall window
const mixc = (a: string, b: string, k: number) => {
  const p = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
  const A = p(a), B = p(b); return "#" + A.map((v, i) => Math.round(v + (B[i] - v) * clamp(k)).toString(16).padStart(2, "0")).join("");
};
// the REAL values from gh_about.png (github.com/Gathin23/cleanyourtv, captured 2026-12-03); no language bar is on that capture
const GH = { owner: "Gathin23", repo: "cleanyourtv", about: "Debloat any Android or Google TV over Wi-Fi and get an Apple TV-style home.",
  topics: ["claude-code", "debloat", "google-tv"], star: "62.7k", fork: "8.3k" };
const GH_INK = "#1F2328", GH_DIM = "#59636E", GH_BLUE = "#0969DA";
const Octi: React.FC<{ d: string; s: number }> = ({ d, s }) => <svg width={s} height={s} viewBox="0 0 16 16"><path d={d} fill={GH_DIM} /></svg>;
const STAR_D = "M8 .25a.75.75 0 0 1 .673.418l1.882 3.815 4.21.612a.75.75 0 0 1 .416 1.279l-3.046 2.97.719 4.192a.751.751 0 0 1-1.088.791L8 12.347l-3.766 1.98a.75.75 0 0 1-1.088-.79l.72-4.194L.818 6.374a.75.75 0 0 1 .416-1.28l4.21-.611L7.327.668A.75.75 0 0 1 8 .25Z";
const FORK_D = "M5 5.372v.878c0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75v-.878a2.25 2.25 0 1 1 1.5 0v.878a2.25 2.25 0 0 1-2.25 2.25h-1.5v2.128a2.251 2.251 0 1 1-1.5 0V8.5h-1.5A2.25 2.25 0 0 1 3.5 6.25v-.878a2.25 2.25 0 1 1 1.5 0Z";
export const RepoBody: React.FC<{ t: number; w: number; ghAt: number; h?: number; topicLeft?: number; btnTop?: number; btnRight?: number; topicTop?: number; maxTopics?: number; pill?: boolean }> = ({ t, w, ghAt, h = 526, topicLeft = 290, btnTop = 400, btnRight = 40, topicTop = 252, maxTopics = 9, pill = true }) => {
  const ul = clamp((t - ghAt) / 0.16);
  const btn = (d: string, label: string, n: string) => (
    <div style={{ height: 76, borderRadius: 14, border: "3px solid #D1D9E0", background: "#F6F8FA", display: "flex", alignItems: "center", gap: 14, padding: "0 20px", boxSizing: "border-box" }}>
      <Octi d={d} s={36} /><div style={{ ...BODY, fontSize: 36, color: GH_INK }}>{label}</div>
      <div style={{ ...BODY, fontSize: 34, color: GH_INK, background: "#E2E6EA", borderRadius: 20, padding: "2px 16px" }}>{n}</div>
    </div>);
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: w, height: h, background: "#FFFFFF" }}>
      <div style={{ position: "absolute", left: 40, top: 30, display: "flex", alignItems: "center", gap: 20 }}>
        <IconTile logo="github" size={64} radius={14} bg="#F6F8FA" border="2px #D1D9E0" set="g94ghrepo" />
        <div style={{ position: "relative", ...BODY, fontSize: 48, color: GH_DIM, whiteSpace: "nowrap" }}>{GH.owner} / <span style={{ ...BODY, fontWeight: 800, color: GH_INK }}>{GH.repo}</span>
          {ul > 0 && <div style={{ position: "absolute", right: 0, bottom: -10, width: 290 * ul, height: 8, borderRadius: 4, background: EMBER }} />}
        </div>
        {pill && <div style={{ ...BODY, fontSize: 30, color: GH_DIM, border: "3px solid #D1D9E0", borderRadius: 24, padding: "2px 16px" }}>Public</div>}
      </div>
      <div style={{ position: "absolute", left: 40, top: 128, width: w - 80, ...BODY, fontSize: 38, lineHeight: 1.3, color: GH_INK }}>{GH.about}</div>
      <div style={{ position: "absolute", left: topicLeft, top: topicTop, width: w - topicLeft - 40, display: "flex", flexWrap: "wrap", gap: 14 }}>
        {GH.topics.slice(0, maxTopics).map((x) => <div key={x} style={{ ...BODY, fontSize: 34, color: GH_BLUE, background: "#DDF4FF", borderRadius: 28, padding: "6px 22px" }}>{x}</div>)}
      </div>
      <div style={{ position: "absolute", right: btnRight, top: btnTop, display: "flex", gap: 18 }}>{btn(FORK_D, "Fork", GH.fork)}{btn(STAR_D, "Star", GH.star)}</div>
    </div>);
};

const G94Gift: React.FC<CustomProps> = ({ t, props: p }) => {
  const { at, aftAt, projAt, freeAt, andAt, onAt, ghAt } = p;
  if (t < at || (p.until !== undefined && t >= p.until)) return null;
  const sun = ease((t - aftAt + 0.03) / 0.4);                 // sunset progress
  const skyT = mixc(mixc("#8FCBE0", "#F4B860", clamp(sun * 1.6)), "#3B2A5C", clamp(sun * 1.6 - 0.6));
  const skyB = mixc("#F7E2A8", "#F47C4A", sun);
  const sunY = WIN.y + 70 + sun * 250, sunC = mixc("#FFF3C4", "#F47C4A", sun);
  // the box drops in 4 f before "project" and lands on the word
  const chute = !!p.chute, dropT0 = chute ? at : projAt - 4 / 30, dk = chute ? ioe((t - dropT0) / (projAt - dropT0)) : clamp((t - dropT0) / (4 / 30));
  const land = t >= projAt ? Math.exp(-(t - projAt) * 14) * Math.cos((t - projAt) * 40) : 0;
  const boxY = t < projAt ? (chute ? 420 + (BX.bot - 420) * dk : -260 + (BX.bot + 260) * dk * dk) : BX.bot;
  const chuteSway = chute && t < projAt ? Math.sin(t * 5) * 6 : 0;
  const sq = 1 - 0.12 * land;                                  // squash on landing
  const lidOff = t >= andAt, lidK = clamp((t - andAt) / 0.36);
  const flat = ease((t - (andAt + 0.1)) / 0.16);               // walls fall open
  const showBox = t >= dropT0 && t < onAt + 0.12;
  const tagFlip = t < freeAt ? 0 : clamp((t - freeAt) / (3 / 30));
  const tagS = t >= freeAt ? 1 + 0.5 * (1 - clamp((t - freeAt) / 0.12)) : 1;
  const glow = t >= andAt && t < onAt + 0.15 ? clamp((t - andAt) / 0.12) : 0;
  // Clawd
  const X0 = 210, X1 = 340, XB = 178;
  const track: Seg[] = [
    { t0: at, t1: projAt, kind: "hold", pose: "sit", to: [X0, FEET], mood: "happy" },
    { t0: aftAt, t1: projAt, kind: "fx", mood: "happy", emote: "hearts" },
    { t0: projAt, t1: projAt + 0.32, kind: "hold", to: [X0, FEET], mood: "wide", emote: "exclaim" },
    { t0: projAt + 0.32, t1: projAt + 0.52, kind: "jump", from: [X0, FEET], to: [X1, FEET], h: 70 },
    { t0: projAt + 0.52, t1: freeAt, kind: "hold", to: [X1, FEET], mood: "excited" },
    { t0: freeAt, t1: andAt, kind: "hold", pose: "haul", dir: 1, to: [X1, FEET] },
    { t0: andAt, t1: andAt + 0.26, kind: "jump", from: [X1, FEET], to: [XB, FEET], h: 60, mood: "wide" },
    { t0: andAt + 0.26, t1: onAt, kind: "hold", to: [XB, FEET], mood: "wide", emote: "exclaim" },
    { t0: onAt, t1: (p.until ?? onAt + 2) + 0.5, kind: "hold", pose: "hooray", to: [XB, FEET] },
  ];
  const id = (q: P): [number, number] => [q[0], q[1]];
  const pl = placeClawd(track, t, id);
  // ribbon end: in his leading claw while he hauls
  const bow: [number, number] = [BX.cx, BX.bot - BX.h - 44];
  const claw: [number, number] = [pl.x + 11 * U, pl.y - 11 * U];
  const win = { at: onAt, enter: { from: [BX.cx - BX.w / 2, BX.bot - BX.h, BX.w, BX.h], dur: 0.14 }, url: "github.com/Gathin23/cleanyourtv", favicon: "github" };
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
      <Room>
        {/* the window and the setting sun */}
        <div style={{ position: "absolute", left: WIN.x, top: WIN.y, width: WIN.w, height: WIN.h, overflow: "hidden", background: `linear-gradient(${skyT}, ${skyB})`, boxShadow: "0 0 0 14px #E9E4DC, 0 0 0 18px #C9C2B8" }}>
          <div style={{ position: "absolute", left: WIN.w / 2 - 60, top: sunY - WIN.y - 60, width: 120, height: 120, borderRadius: 60, background: sunC, boxShadow: `0 0 ${50 + 40 * sun}px ${sunC}` }} />
          <svg width={WIN.w} height={WIN.h} style={{ position: "absolute", left: 0, top: 0 }}>
            <path d={`M0 ${WIN.h - 70} Q 120 ${WIN.h - 130} 240 ${WIN.h - 80} T 520 ${WIN.h - 95} V ${WIN.h} H 0 Z`} fill={mixc("#2F6B5E", "#1B1F36", sun)} />
            <path d={`M0 ${WIN.h - 40} Q 180 ${WIN.h - 85} 330 ${WIN.h - 45} T 520 ${WIN.h - 50} V ${WIN.h} H 0 Z`} fill={mixc("#24584D", "#14172A", sun)} />
          </svg>
          <div style={{ position: "absolute", left: WIN.w / 2 - 7, top: 0, width: 14, height: WIN.h, background: "#E9E4DC" }} />
          <div style={{ position: "absolute", left: 0, top: WIN.h / 2 - 7, width: WIN.w, height: 14, background: "#E9E4DC" }} />
        </div>
        {/* light spilling out of the opened box */}
        {glow > 0 && (
          <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
            {[...Array(9)].map((_, i) => { const a = -Math.PI / 2 + (i - 4) * 0.22, L = 380 * glow;
              return <path key={i} d={`M ${BX.cx} ${BX.bot - BX.h + 20} L ${BX.cx + Math.cos(a - 0.05) * L} ${BX.bot - BX.h + Math.sin(a - 0.05) * L} L ${BX.cx + Math.cos(a + 0.05) * L} ${BX.bot - BX.h + Math.sin(a + 0.05) * L} Z`} fill={EMBER} opacity={0.35 * glow} />; })}
          </svg>
        )}
        {/* v4: the parachute the box floats down on (collapses on landing) */}
        {chute && t < projAt + 0.3 && (() => { const c = t < projAt ? 0 : (t - projAt) / 0.3, top = boxY - BX.h - 230;
          return (
            <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, opacity: 1 - c }}>
              <g transform={`rotate(${chuteSway} ${BX.cx} ${boxY - BX.h})`}>
                <path d={`M ${BX.cx - 200} ${top + 110 + 120 * c} Q ${BX.cx} ${top - 60 + 200 * c} ${BX.cx + 200} ${top + 110 + 120 * c} Z`} fill={INK} stroke="#0B1A20" strokeWidth={5} />
                {[-200, -100, 0, 100, 200].map((dx, i) => <path key={i} d={`M ${BX.cx + dx} ${top + 110 + 120 * c} Q ${BX.cx + dx * 0.9} ${top + 50} ${BX.cx + dx} ${top + 110 + 120 * c}`} fill={i % 2 ? RUST : INK} />)}
                {[-200, -100, 100, 200].map((dx) => <line key={dx} x1={BX.cx + dx} y1={top + 110 + 120 * c} x2={BX.cx + dx * 0.5} y2={boxY - BX.h} stroke="#E9E4DC" strokeWidth={3} />)}
              </g>
            </svg>); })()}
        {/* the gift box */}
        {showBox && (
          <div style={{ position: "absolute", left: BX.cx - BX.w / 2 + chuteSway, top: boxY - BX.h, width: BX.w, height: BX.h, transform: `scale(${1 / sq}, ${sq * (1 - 0.85 * flat)})`, transformOrigin: "50% 100%" }}>
            <div style={{ position: "absolute", inset: 0, background: RUST, borderRadius: 8, boxShadow: "inset 0 -14px 0 rgba(0,0,0,0.18), 0 10px 18px rgba(0,0,0,0.35)" }} />
            <div style={{ position: "absolute", left: BX.w / 2 - 22, top: 0, width: 44, height: BX.h, background: INK }} />
            {!lidOff && <div style={{ position: "absolute", left: 0, top: BX.h / 2 - 22, width: BX.w, height: 44, background: INK, opacity: t < freeAt ? 1 : 1 - clamp((t - freeAt) / (andAt - freeAt)) * 0.0 }} />}
          </div>
        )}
        {showBox && (() => {
          // lid with the bow: sits on the box until "and", then pops up and lands tilted on the floor at the right
          const lx = BX.cx + (880 - BX.cx) * lidK, ly0 = boxY - BX.h * sq * (1 - 0.85 * flat);
          const ly = lidOff ? (BX.bot - BX.h) + ((FEET - 30) - (BX.bot - BX.h)) * lidK - 230 * 4 * lidK * (1 - lidK) : ly0;
          const rot = lidOff ? 200 * lidK : 0;
          if (lidOff && t > onAt + 0.1) return null;
          return (
            <div style={{ position: "absolute", left: lx - BX.w / 2 - 14, top: ly - 50, width: BX.w + 28, height: 50, transform: `rotate(${rot}deg)`, transformOrigin: "50% 50%" }}>
              <div style={{ position: "absolute", inset: 0, background: "#C9562A", borderRadius: 8, boxShadow: "0 6px 10px rgba(0,0,0,0.3)" }} />
              <div style={{ position: "absolute", left: (BX.w + 28) / 2 - 22, top: 0, width: 44, height: 50, background: INK }} />
              {/* bow */}
              <svg width={160} height={70} viewBox="0 0 16 7" shapeRendering="crispEdges" style={{ position: "absolute", left: (BX.w + 28) / 2 - 80, top: -62 }}>
                <path d="M8 6 L1 0 L0 5 Z M8 6 L15 0 L16 5 Z" fill={INK} /><rect x={6.5} y={4} width={3} height={3} fill="#E3DDD3" />
              </svg>
            </div>
          );
        })()}
        {/* FREE tag on a string from the bow (blank kraft back until "free", then flips) */}
        {showBox && !lidOff && (() => {
          const ty = boxY - BX.h + 20, tx = BX.cx + 190, sw = Math.cos(t * 5) * 3;
          const back = tagFlip < 0.5;
          return (
            <>
              <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
                <path d={`M ${BX.cx + 10} ${boxY - BX.h - 30} Q ${tx - 60} ${ty - 40} ${tx - 70} ${ty + 30}`} fill="none" stroke={INK} strokeWidth={4} />
              </svg>
              <div style={{ position: "absolute", left: tx - 80, top: ty + 6, width: 200, height: 92, transform: `rotate(${8 + sw}deg) scale(${Math.abs(Math.cos(Math.PI * tagFlip)) * tagS}, ${tagS})`, transformOrigin: "10% 50%",
                background: back ? "#D9B98A" : INK, borderRadius: 10, clipPath: "polygon(16% 0, 100% 0, 100% 100%, 16% 100%, 0 50%)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 6px 12px rgba(0,0,0,0.3)" }}>
                {!back && <div style={{ ...HEAVY, fontSize: 60, color: RUST, marginLeft: 26, letterSpacing: 1 }}>FREE</div>}
              </div>
            </>
          );
        })()}
      </Room>
      {/* ribbon in his claw while he hauls */}
      {t >= freeAt && t < andAt && (
        <svg data-clawd="prop" data-clawd-id="ribbon" width={Math.abs(bow[0] - claw[0]) + 20} height={Math.abs(bow[1] - claw[1]) + 20} style={{ position: "absolute", left: Math.min(bow[0], claw[0]) - 10, top: Math.min(bow[1], claw[1]) - 10, overflow: "visible" }}>
          <path d={`M ${bow[0] - Math.min(bow[0], claw[0]) + 10} ${bow[1] - Math.min(bow[1], claw[1]) + 10} L ${claw[0] - Math.min(bow[0], claw[0]) + 10} ${claw[1] - Math.min(bow[1], claw[1]) + 10}`} stroke={INK} strokeWidth={14} strokeLinecap="round" />
        </svg>
      )}
      {/* the real repo grows out of the box, whole and centred */}
      {t >= onAt && <RebuiltWinView t={t} p={win}>{(g) => <RepoBody t={t} w={g.w} ghAt={ghAt} />}</RebuiltWinView>}
      {/* snapped ribbon confetti */}
      {t >= andAt && t < andAt + 0.4 && [...Array(10)].map((_, i) => {
        const c = (t - andAt) / 0.4, a = -Math.PI * rnd(i, 2), r = 40 + 200 * c * (0.5 + rnd(i, 3));
        return <div key={i} style={{ position: "absolute", left: BX.cx + Math.cos(a) * r, top: BX.bot - BX.h + Math.sin(a) * r * 0.8 + 120 * c * c, width: 14, height: 14, background: i % 2 ? INK : EMBER, opacity: 1 - c, transform: `rotate(${i * 40 + c * 300}deg)` }} />;
      })}
      <Dust track={track} t={t} toBox={id} u={U} />
      {pl.visible && <ClawdSprite x={pl.x} y={pl.y} gy={pl.gy} air={pl.air} u={U} pose={pl.pose} id="g94gift" />}
    </div>
  );
};
export default G94Gift;
