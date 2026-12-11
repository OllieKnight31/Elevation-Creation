// o92_attacker (2026-12-11, clawd1211; variants + screen mode): reel 92 s3_attacker (12.93 to 16.563). Times from public/reels/92/words.json.
// props {part: "vault" | "wall", v: 1..5}; lays out from panel.mode ("screen" = face dropped, x 35..1045, y 220..1470).
// part "vault" (12.93 to 14.55) continues the open's last scene: v1 the vault (VaultScene), v2 the tower abseil, v3/v5 the burglar
//   plan, v4 the vault mirrored. Every version: thinking on "thinking", eyes glow red on "attacker" (14.16).
// part "wall" (14.55 to 16.563), "Has anything in your code actually been tested?": v1/v4 the loose brick (pick: knocks on "Has" /
//   "anything", YOUR CODE, hauls a brick on "actually", it flips to TESTED? with an empty box on "tested?", shrug); v2/v5 the
//   cobwebbed TESTED stamp (o92_v2_scenes SceneStamp); v3 the jelly wall (o92_v3_scenes SceneJelly).
import React from "react";
import { CustomProps } from "../../src/Section";
import { Seg } from "../_shared/clawd";
import { VaultScene } from "./o92_open";
import { SceneAbseil, SceneStamp } from "./o92_v2_scenes";
import { ScenePlan, SceneJelly } from "./o92_v3_scenes";
import { Actor, BrickWall, Floor, Plaque, LooseBrick, lay, pop, punch, clamp, easeOut, HEAVY, INK, RUST, TEAL_D } from "./o92_world";

const KNOCKS = [14.62, 14.74, 14.96];

const WallScene: React.FC<{ t: number; F: boolean }> = ({ t, F }) => {
  const L = lay(F), G = L.G;
  const P = F ? { W: { x0: 40, x1: 940, rows: 15, bh: 46, bw: 150 }, PULL: { r: 3, i: 3 }, u: 14, rx: 330, py: 600, ps: 80, tk: 1.25, tx: 300, ty: 430 }
              : { W: { x0: 70, x1: 1010, rows: 10, bh: 46, bw: 136 }, PULL: { r: 2, i: 4 }, u: 11, rx: 470, py: 300, ps: 60, tk: 1, tx: 260, ty: 300 };
  const { W, PULL } = P;
  const off = PULL.r % 2 ? W.bw / 2 : 0;
  const bx = W.x0 + PULL.i * W.bw + off + W.bw / 2, by = G - (PULL.r + 0.5) * W.bh;
  const out = easeOut(clamp((t - 15.56) / 0.4)), flip = clamp((t - 16.06) / 0.12);
  const rx = P.rx;
  const track: Seg[] = [
    { t0: 14.55, t1: 14.62, kind: "hold", to: [rx - 120, G], mood: "smug" },
    { t0: 14.62, t1: 14.86, kind: "run", from: [rx - 120, G], to: [rx, G], dir: 1 },
    { t0: 14.86, t1: 15.3, kind: "hold", to: [rx, G], mood: "smug" },
    { t0: 15.3, t1: 15.52, kind: "hold", pose: "fistpump", to: [rx, G], dir: 1, mood: "smug" },
    { t0: 15.52, t1: 16.06, kind: "hold", pose: "haul", to: [rx, G], dir: 1 },
    { t0: 16.06, t1: 16.7, kind: "hold", pose: "shrug", to: [rx, G], mood: "worried", emote: "question" },
  ];
  const kn = KNOCKS.filter((a) => a <= t).pop(), jab = kn !== undefined && t - kn < 0.1;
  const px = bx + (rx + P.tx - bx) * out, py = by + (G - P.ty - by) * out;
  return (
    <>
      <Floor F={F} />
      <BrickWall {...W} yb={G} t={t} c="#5A3B33" cl="#6E4A40" m="#24160F"
        knock={[{ r: PULL.r, i: PULL.i - 2, a: 14.74 }, { r: PULL.r + 1, i: PULL.i - 1, a: 14.96 }, { r: PULL.r, i: PULL.i, a: 15.36 }]}
        loose={t >= 15.56 ? { ...PULL, out } : undefined} />
      <Plaque x={(W.x0 + W.x1) / 2} y={P.py} text="YOUR CODE" size={P.ps} p={pop(t, 15.24, 320, 13)} punchS={punch(t, 15.34)} id="yourcode" />
      <Actor t={t} track={track} u={P.u} id="red" cos={[{ kind: "red" }, { kind: "none", glow: 1 }]}
        over={(p) => { if (t >= 14.86 && t < 15.3) { p.armR = jab ? "fwd" : "side"; p.lx = 1; } }} />
      {t >= 15.56 && (flip < 0.5
        ? <LooseBrick x={px} y={py} bw={W.bw - 6} bh={W.bh - 6} rot={-8 * out} c="#5A3B33" cl="#6E4A40" />
        : (
          <div data-clawd="prop" data-clawd-id="tag" style={{ position: "absolute", left: px - 185, top: py - 70, width: 370, height: 140, transform: `scale(${(0.6 + 0.4 * pop(t, 16.1, 380, 13)) * P.tk}) rotate(-4deg)`,
            background: "#F3EEE2", border: `6px solid ${TEAL_D}`, borderRadius: 14, boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", gap: 16,
            boxShadow: "0 14px 28px rgba(0,0,0,0.45)" }}>
            <div style={{ width: 56, height: 56, flexShrink: 0, border: `7px solid ${TEAL_D}`, borderRadius: 8, boxSizing: "border-box", background: "#FFFFFF" }} />
            <div style={{ ...HEAVY, fontSize: 54, color: RUST, whiteSpace: "nowrap" }}>TESTED?</div>
          </div>
        ))}
    </>
  );
};

const O92Attacker: React.FC<CustomProps & { panel?: { mode: string; box: number[] | null } }> = ({ t, props, panel }) => {
  const v: number = props.v ?? 1, F = panel?.mode === "screen";
  let s: React.ReactNode;
  if (props.part === "wall") s = v === 2 || v === 5 ? <SceneStamp t={t} F={F} /> : v === 3 ? <SceneJelly t={t} F={F} /> : <WallScene t={t} F={F} />;
  else s = v === 2 ? <SceneAbseil t={t} F={F} /> : v === 3 || v === 5 ? <ScenePlan t={t} F={F} /> : <VaultScene t={t} F={F} M={v === 4} />;
  const clip = F ? "inset(220px 35px 450px 35px)" : "inset(232px 0px 1090px 0px)";
  return <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, clipPath: clip }}>{s}</div>;
};
export default O92Attacker;
