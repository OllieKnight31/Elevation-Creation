// Captions: 1 to 2 words, heavy caps, the keyword on a burnt orange block, pop on every change.
// Position follows the face mode: split 925 (between panel and face), out 1330, full 1385 (all above the 1470 UI band).
import React from "react";
import { interpolate } from "remotion";
import { HEAVY, INK, RUST, LAYOUT, popT } from "./core";
import { FaceSeg, faceSegAt } from "./face";

export type SpokenWord = { w: string; s: number; e: number };
export type Cap = [number, string];          // [start seconds, "TEXT *KEYWORD"]  (* marks the keyword block)

const clean = (w: string) => w.replace(/[^A-Za-z0-9'%$£&+.-]/g, "").replace(/\.$/, "").toUpperCase();
const TAIL = new Set(["it", "is", "up", "in", "on", "out", "off", "now"]);   // words that may follow a keyword in its chunk
const SMALL = new Set(["a", "an", "the", "it", "to", "of", "in", "on", "and", "or", "is", "my", "your", "for", "big", "so", "you", "i", "we", "its", "it's"]);

/**
 * Words -> caption list. Max 2 words and ~13 letters a chunk, breaks after punctuation, keywords get the block and lead
 * their chunk (a small word before a keyword may share it: "A *BUILDER"). Gaps over `gap` s blank the caption.
 * fix: whisper corrections, e.g. {"free": "three"} (keys lower case, no punctuation).
 */
export const autoCaptions = (words: SpokenWord[], t0: number, t1: number, keywords: string[] = [], fix: Record<string, string> = {}, gap = 0.28): { caps: Cap[]; gaps: [number, number][] } => {
  const ws = words.filter((w) => w.s >= t0 - 0.05 && w.s < t1);
  const kw = new Set(keywords.map((k) => k.toLowerCase()));
  const caps: Cap[] = []; const gaps: [number, number][] = [];
  let cur: string[] = []; let curAt = 0; let curLen = 0;
  const flush = () => { if (cur.length) caps.push([curAt, cur.join(" ")]); cur = []; curLen = 0; };
  ws.forEach((w, i) => {
    const raw = w.w.toLowerCase().replace(/[^a-z0-9'%$£&+-]/g, "");
    const txt = clean(fix[raw] ?? w.w); const isKey = kw.has(raw) || kw.has((fix[raw] ?? "").toLowerCase());
    const prev = ws[i - 1];
    if (prev && w.s - prev.e > gap) { flush(); gaps.push([prev.e + 0.05, w.s]); }
    const keyJoin = isKey && cur.length === 1 && SMALL.has(cur[0].toLowerCase()) && !cur[0].startsWith("*");
    if (cur.length >= 2 || (cur.length && curLen + txt.length > 13) || (isKey && cur.length && !keyJoin) || (cur.length && cur[cur.length - 1].startsWith("*") && !TAIL.has(raw))) flush();
    if (!cur.length) curAt = Math.max(t0, w.s);
    cur.push(isKey ? "*" + txt : txt); curLen += txt.length;
    if (/[.,!?;:]$/.test(w.w)) flush();
  });
  flush();
  const last = ws[ws.length - 1];
  if (last && last.e + 0.05 < t1) gaps.push([last.e + 0.05, t1 + 1]);
  return { caps, gaps };
};

// snap (2026-12-11, optional): 0 frame swaps on the word, no pop (Jake's timing); default off = the original pop
export const Captions: React.FC<{ t: number; caps: Cap[]; gaps?: [number, number][]; face?: FaceSeg[]; size?: number; y?: number; snap?: boolean }> = ({ t, caps, gaps = [], face = [], size = 84, y, snap }) => {
  let i = -1; for (let k = 0; k < caps.length; k++) if (t >= caps[k][0]) i = k;
  if (i < 0) return null;
  if (gaps.some(([a, b]) => t >= a && t < b)) return null;
  const [at, text] = caps[i];
  const s = faceSegAt(face, t);
  const yy = y ?? LAYOUT.capY[s.mode];
  const sc = snap ? 1 : interpolate(popT(t, at, 420, 15), [0, 1], [0.82, 1]);
  return (
    <div style={{ position: "absolute", left: 540, top: yy, transform: `translate(-50%,-50%) scale(${sc})`, display: "flex", gap: 18, alignItems: "center", whiteSpace: "nowrap" }}>
      {text.split(" ").map((w, k) => {
        const key = w.startsWith("*"); const word = key ? w.slice(1) : w;
        return <div key={k} style={{ ...HEAVY, fontSize: size, lineHeight: 1.05, color: INK, padding: key ? "2px 18px 6px" : 0, background: key ? RUST : "transparent", borderRadius: 12, textShadow: key ? "none" : "0 4px 18px rgba(0,0,0,0.55)" }}>{word}</div>;
      })}
    </div>
  );
};
