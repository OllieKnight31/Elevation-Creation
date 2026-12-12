#!/usr/bin/env node
/**
 * First run brand setup. Run once after copying the workspace:   node setup.mjs
 * Asks how your videos should look (shape, colours, fonts, editing style, animations, transitions, sounds, captions, CTA) and writes:
 *   brand.config.json                                         your answers (the single source)
 *   ai-video-editor/app/data/brands/<slug>/brand.json         the editor's brand kit
 *   ai-video-editor/app/data/brands/<slug>/library/prefs.json the creative library style for that brand
 *   reels/_batch/brand_styles.json                            the reel looks the reel pipeline draws with
 * (An "Edit setup" page for the same questions was built on an older branch of the editor app and is not in the current one,
 *  so this script is the way to set or change the brand.)
 * Run it again any time to change your style. No dependencies: plain Node 20+.
 * Non interactive: node setup.mjs --from brand.config.json   (rewrites the three generated files from a saved config)
 */
import { createInterface } from "node:readline/promises";
import { stdin, stdout, argv, exit } from "node:process";
import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { dirname, extname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = dirname(fileURLToPath(import.meta.url));
const APP = join(ROOT, "ai-video-editor", "app");
const CONFIG = join(ROOT, "brand.config.json");

// ---- ready made looks. "light" puts face scenes on a light backdrop, "dark" keeps everything dark.
const PRESETS = {
  ember: { label: "Ember: burnt orange on cream, charcoal demos (calm, premium)", brand: "#C45200", accent1: "#D8C4A3", accent2: "#2A2826", tone: "light",
    fonts: { title: "Bricolage Grotesque", serif: "Instrument Serif", sans: "DM Sans" }, motif: "stroke", look: "clean-commercial" },
  night: { label: "Ember night: deep rust on deep teal, dark all through (bold)", brand: "#B5451B", accent1: "#0B5563", accent2: "#BFE3E0", tone: "dark",
    fonts: { title: "Archivo", serif: "Playfair Display", sans: "Manrope" }, motif: "ember", look: "teal-orange" },
  mono: { label: "Monochrome: black, white and grey (minimal)", brand: "#F5F5F7", accent1: "#A8A8B0", accent2: "#1C1C1F", tone: "dark",
    fonts: { title: "Inter", serif: "Fraunces", sans: "Inter" }, motif: "ember", look: "clean-commercial" },
  electric: { label: "Electric: cobalt blue with lime (tech, energetic)", brand: "#2F5BFF", accent1: "#C6F432", accent2: "#0E1330", tone: "dark",
    fonts: { title: "Space Grotesk", serif: "DM Serif Display", sans: "Inter" }, motif: "ember", look: "clean-commercial" },
};
const FONT_PAIRS = {
  "1": { title: "Bricolage Grotesque", serif: "Instrument Serif", sans: "DM Sans", note: "friendly, modern" },
  "2": { title: "Archivo", serif: "Playfair Display", sans: "Manrope", note: "bold, editorial" },
  "3": { title: "Space Grotesk", serif: "DM Serif Display", sans: "Inter", note: "tech, clean" },
  "4": { title: "Inter", serif: "Fraunces", sans: "Inter", note: "minimal, neutral" },
  "5": { title: "Montserrat", serif: "Lora", sans: "Montserrat", note: "classic, safe" },
};
const EDIT_STYLES = { "1": "punchy", "2": "documentary", "3": "clean", "4": "meme" };
const ASPECTS = { "1": "9:16", "2": "1:1", "3": "16:9", "4": "4:5" };
const LAYOUTS = { "1": "both", "2": "split", "3": "full" };
const TRANSITIONS = { "1": "cuts", "2": "smooth", "3": "bold" };
const SFX = { "1": "none", "2": "subtle", "3": "full" };
const TEXT = { "1": "captions", "2": "subtle", "3": "kinetic" };
const BROLL = { "1": "none", "2": "own", "3": "stock" };
const CAPTIONS = { "1": "karaoke", "2": "pop", "3": "clean", "4": "bold-box", "5": "minimal-lower", "6": "cinematic" };

// ---- colour helpers
const HEX = /^#?[0-9a-f]{6}$/i;
const norm = (h) => "#" + h.replace("#", "").toUpperCase();
const rgb = (h) => [1, 3, 5].map((i) => parseInt(norm(h).slice(i, i + 2), 16));
const lum = (h) => { const [r, g, b] = rgb(h).map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const contrast = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
const mix = (a, b, t) => norm(rgb(a).map((v, i) => Math.round(v + (rgb(b)[i] - v) * t).toString(16).padStart(2, "0")).join(""));
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "my-brand";

// ---- prompts
// a line queue, so answers typed ahead or piped in are never lost
const rl = argv.includes("--from") || argv.includes("--options") ? null : createInterface({ input: stdin, terminal: stdin.isTTY });
const lines = [], waiting = [];
let closed = false;
rl?.on("line", (l) => (waiting.length ? waiting.shift()(l) : lines.push(l)));
rl?.on("close", () => { closed = true; while (waiting.length) waiting.shift()(null); });
async function ask(q, def = "") {
  stdout.write(`${q}${def ? ` [${def}]` : ""}: `);
  const l = lines.length ? lines.shift() : closed ? null : await new Promise((r) => waiting.push(r));
  if (l === null) { console.error("\nInput ended before setup finished. Nothing was saved."); exit(1); }
  if (!stdin.isTTY) stdout.write(l + "\n");
  return l.trim() || def;
}
async function choose(q, opts, def) {
  console.log(`\n${q}`);
  for (const [k, v] of Object.entries(opts)) console.log(`  ${k}) ${typeof v === "string" ? v : v.label ?? `${v.title} / ${v.serif} / ${v.sans} (${v.note})`}`);
  for (;;) { const a = await ask("Pick one", def); if (opts[a]) return a; console.log("  Please type one of the numbers above."); }
}
async function colour(q, def) {
  for (;;) { const a = await ask(q, def); if (HEX.test(a)) return norm(a); console.log("  Please give a hex colour like #C45200."); }
}
async function yes(q, def = "y") { return (await ask(`${q} (y/n)`, def)).toLowerCase().startsWith("y"); }

async function interview() {
  const prev = existsSync(CONFIG) ? JSON.parse(readFileSync(CONFIG, "utf8")) : null;
  console.log("\nVideo editor brand setup. Press Enter to keep the value in [brackets].\n");
  const name = await ask("1. Brand or creator name (shown on the brand kit)", prev?.name ?? "");
  const handle = await ask("2. Social handle, e.g. @yourname (optional)", prev?.handle ?? "");

  const presetKeys = Object.keys(PRESETS);
  const pk = await choose("3. Start from a look (you can change the colours next):",
    { ...Object.fromEntries(presetKeys.map((k, i) => [String(i + 1), PRESETS[k].label])), [String(presetKeys.length + 1)]: "Custom: pick my own colours and fonts" }, "1");
  const base = PRESETS[presetKeys[Number(pk) - 1]] ?? PRESETS.ember;
  const custom = Number(pk) === presetKeys.length + 1;

  const brand = await colour("4. Main brand colour (titles, highlights, card borders)", prev?.colors?.brand ?? base.brand);
  const accent1 = await colour("5. First accent colour (labels, panels)", prev?.colors?.accent1 ?? base.accent1);
  const accent2 = await colour("6. Second accent colour (deep tone or soft highlight)", prev?.colors?.accent2 ?? base.accent2);
  const tone = (await choose("7. Face scenes on a light or a dark backdrop?", { "1": "Light (cream or white, airy)", "2": "Dark all the way through (moody)" },
    (prev?.tone ?? base.tone) === "light" ? "1" : "2")) === "1" ? "light" : "dark";

  let fonts = base.fonts;
  if (custom || (await yes("8. Change the fonts?", "n"))) {
    const f = await choose("   Font trio (title / italic key words / captions), all free Google Fonts:", FONT_PAIRS, "1");
    fonts = { title: FONT_PAIRS[f].title, serif: FONT_PAIRS[f].serif, sans: FONT_PAIRS[f].sans };
  }

  const edit = EDIT_STYLES[await choose("9. Editing style (sounds, transitions, pace):",
    { "1": "punchy: fast, lots of pops and impacts", "2": "documentary: cinematic, calm, story led", "3": "clean: modern, minimal sounds, polished", "4": "meme: loud, playful" },
    String(Object.values(EDIT_STYLES).indexOf(prev?.editStyle ?? "clean") + 1))];
  const captions = CAPTIONS[await choose("10. Caption style:",
    { "1": "karaoke: word by word, active word in your colour", "2": "pop: 1 to 3 big words that bounce", "3": "clean: white phrases, subtle shadow",
      "4": "bold-box: key word in a colour box", "5": "minimal-lower: small lower third phrases", "6": "cinematic: serif, letter spaced" },
    String(Object.values(CAPTIONS).indexOf(prev?.captions ?? "karaoke") + 1))];
  const numbers = await yes("11. Show big number pops when you say a number (e.g. \"3 leads\")?", prev?.numbersOnScreen === false ? "n" : "y");
  const emojis = (await choose("12. Emojis in captions?", { "1": "never", "2": "sometimes", "3": "yes" }, "1")) === "1" ? "never" : "sometimes";
  const music = await ask("13. Music mood: none, subtle, energetic, cinematic or trending", prev?.musicMood ?? "subtle");
  const ctaWord = await ask("14. Default CTA keyword people comment (e.g. GUIDE, optional)", prev?.cta?.keyword ?? "");
  const rotate = await yes("15. Rotate between two looks across reels (your look plus a second preset)?", prev?.rotate ? "y" : "n");
  let second = null;
  if (rotate) {
    const sk = await choose("   Second look:", Object.fromEntries(presetKeys.map((k, i) => [String(i + 1), PRESETS[k].label])), "2");
    second = presetKeys[Number(sk) - 1];
  }
  const logoPath = await ask("    Logo file, full path (optional, Enter to skip)", prev?.logo?.path ?? "");
  const logoPlace = logoPath ? (await choose("    Where does the logo show?", { "1": "end", "2": "always", "3": "never" }, "1")) : "3";
  const avoid = await ask("16. Anything to avoid (words, visuals, topics)? (optional)", prev?.avoid ?? "");
  const pa = prev?.animations ?? {}, pf = prev?.format ?? {};
  const aspect = ASPECTS[await choose("17. Shape of most of your videos (you can pick another for any single video):",
    { "1": "9:16 vertical (Reels, TikTok, Shorts)", "2": "1:1 square (feed posts)", "3": "16:9 wide (YouTube, website)", "4": "4:5 tall feed post" },
    String(Object.values(ASPECTS).indexOf(pf.aspect ?? "9:16") + 1))];
  const layout = LAYOUTS[await choose("    Where do animations appear in a talking video?",
    { "1": "both: some scenes split screen, some full screen, chosen from what you say", "2": "split: animation on top, you cut out below",
      "3": "full: the edit cuts from you to a full animated screen and back" }, String(Object.values(LAYOUTS).indexOf(pa.layout ?? "both") + 1))];
  const level = Number(await choose("18. How much animation?",
    { "1": "almost none: clean cuts and captions", "2": "light: a few gentle moves", "3": "balanced: zooms, titles and soft transitions",
      "4": "lively: frequent motion and graphics", "5": "maximum: something moves every few seconds" }, String(pa.level ?? 3)));
  const transitions = TRANSITIONS[await choose("19. Transitions between scenes:",
    { "1": "cuts: straight cuts only", "2": "smooth: soft dissolves and gentle moves", "3": "bold: whips, wipes, glitches, light leaks and shapes" },
    String(Object.values(TRANSITIONS).indexOf(pa.transitions ?? "smooth") + 1))];
  const sfx = SFX[await choose("20. Sound effects:", { "1": "none", "2": "subtle: a few quiet whooshes and clicks", "3": "full: pops, hits and risers on every move" },
    String(Object.values(SFX).indexOf(pa.sfx ?? "subtle") + 1))];
  const text = TEXT[await choose("21. Text and graphics on screen:",
    { "1": "captions: captions only", "2": "subtle: captions plus a few titles and labels", "3": "kinetic: animated titles, number pops, callouts and lists" },
    String(Object.values(TEXT).indexOf(pa.text ?? "subtle") + 1))];
  const zooms = await yes("22. Zoom in on key lines?", pa.zooms === false ? "n" : "y");
  const broll = BROLL[await choose("23. Cutaway footage (B-roll):", { "1": "none: stay on me", "2": "own: only clips I give you", "3": "stock: my clips plus free stock footage" },
    String(Object.values(BROLL).indexOf(pa.broll ?? "own") + 1))];
  rl.close();
  return {
    version: 1, name: name || "My Brand", slug: slug(name || "my-brand"), handle,
    colors: { brand, accent1, accent2 }, tone, fonts, motif: tone === "light" ? "stroke" : "ember", look: base.look,
    editStyle: edit, captions, numbersOnScreen: numbers, emojis, musicMood: music,
    cta: { keyword: ctaWord.toUpperCase() }, rotate, second, avoid,
    logo: { path: logoPath, placement: { "1": "end", "2": "always", "3": "never" }[logoPlace] }, deliverTo: prev?.deliverTo ?? "~/Desktop/Finished videos",
    format: { aspect, kind: pf.kind ?? "short" }, animations: { layout, level, transitions, sfx, text, zooms, broll }, updatedAt: new Date().toISOString(),
  };
}

// ---- writers
const LOGO_EXT = /\.(png|jpe?g|svg|webp)$/i;
const readJsonOr = (file, fallback) => { try { return JSON.parse(readFileSync(file, "utf8")); } catch { return fallback; } };

/**
 * Checks a saved config before anything is written, so a hand edited or half finished file gives a clear message
 * and never a half written brand. Missing optional answers get the same defaults the questions use.
 */
function checked(c) {
  const bad = (msg) => { console.error(`brand.config.json: ${msg}. Nothing was changed.`); exit(1); };
  if (!c || typeof c !== "object" || Array.isArray(c)) bad("the file must hold one JSON object");
  const name = String(c.name ?? "").trim() || "My Brand";
  const s = c.slug === undefined || c.slug === "" ? slug(name) : c.slug;
  if (typeof s !== "string" || !/^[a-z0-9][a-z0-9-]{0,63}$/.test(s)) bad('"slug" may only hold small letters, numbers and dashes');
  for (const k of ["brand", "accent1", "accent2"]) if (typeof c.colors?.[k] !== "string" || !HEX.test(c.colors[k])) bad(`"colors.${k}" must be a hex colour like #C45200`);
  if (c.rotate && c.second && !PRESETS[c.second]) bad(`"second" must be one of: ${Object.keys(PRESETS).join(", ")}`);
  const tone = c.tone === "light" ? "light" : "dark";
  const f = c.fonts ?? {};
  return {
    ...c, name, slug: s, handle: String(c.handle ?? ""), tone,
    colors: { brand: norm(c.colors.brand), accent1: norm(c.colors.accent1), accent2: norm(c.colors.accent2) },
    fonts: { title: f.title || "Inter", serif: f.serif || "Fraunces", sans: f.sans || "Inter" },
    motif: c.motif || (tone === "light" ? "stroke" : "ember"), look: c.look || "clean-commercial",
    editStyle: c.editStyle || "clean", captions: c.captions || "karaoke", emojis: c.emojis || "never", musicMood: c.musicMood || "subtle",
    numbersOnScreen: c.numbersOnScreen !== false, cta: { keyword: String(c.cta?.keyword ?? "") }, avoid: String(c.avoid ?? ""),
    logo: { path: String(c.logo?.path ?? ""), placement: c.logo?.placement ?? "never" },
    rotate: Boolean(c.rotate && c.second), second: c.rotate && c.second ? c.second : null,
    updatedAt: c.updatedAt || new Date().toISOString(),
  };
}

/**
 * Saving the setup again must not wipe what was added to the brand kit elsewhere in the editor
 * (audience, proof, lower third title, link, feel words, references, feature data): those are carried over.
 */
function keepKitExtras(before, made) {
  if (!before || typeof before !== "object") return made;
  const out = {
    ...before, ...made,
    createdAt: before.createdAt ?? made.createdAt,
    audience: before.audience ?? made.audience,
    proof: before.proof ?? made.proof,
    lowerThird: { ...made.lowerThird, title: before.lowerThird?.title ?? "" },
    cta: { ...made.cta, url: before.cta?.url ?? "" },
    style: { ...before.style, ...made.style, feelWords: before.style?.feelWords ?? [], references: before.style?.references ?? [], antiReferences: before.style?.antiReferences ?? [] },
  };
  if (!made.logoPath) delete out.logoPath; // the logo was removed in the setup
  return out;
}
function brandKit(c) {
  const dark = c.tone === "dark" ? mix(c.colors.accent2, "#000000", 0.6) : "#121212";
  return {
    slug: c.slug, name: c.name, createdAt: c.updatedAt,
    colors: { primary: c.colors.brand, secondary: c.colors.accent1, accent: c.colors.brand, bgDark: dark, bgLight: mix(c.colors.accent1, "#FFFFFF", 0.8),
      textOnDark: "#FFFFFF", textOnLight: "#111111", positive: c.colors.brand, negative: c.colors.accent1 },
    fonts: { heading: c.fonts.title, body: c.fonts.sans, caption: c.fonts.sans },
    ...logoFields(c),
    audience: { market: "B2C", offer: "", pricePoint: "2k-25k", buyer: "", ageRange: "25-44", awareness: "problem-aware", sophistication: 3, niche: "business-coaching", compliance: "" },
    style: { feelWords: [], ...(c.animations?.level ? { intensityShort: c.animations.level, intensityLong: Math.max(1, c.animations.level - 1) } : {}), captionPreset: c.captions, emojis: c.emojis, memeSfx: c.editStyle === "meme", musicMood: c.musicMood, references: [], antiReferences: [] },
    cta: { text: c.cta.keyword ? `Comment "${c.cta.keyword}"` : "", url: "", handle: c.handle },
    proof: "", avoid: c.avoid, lowerThird: { name: c.name, title: "" },
  };
}
/** Copies the logo named in brand.config.json ("logo": {"path", "placement"}) into the brand folder. */
function logoFields(c) {
  const src = (c.logo?.path || "").replace(/^~(?=[\\/])/, homedir());
  // only picture files are copied: the brand folder is served by the editor, so nothing else may land in it
  if (!src || !LOGO_EXT.test(src) || !existsSync(src)) return { logoPlacement: "never" };
  const name = "logo" + extname(src).toLowerCase();
  mkdirSync(join(APP, "data", "brands", c.slug), { recursive: true });
  copyFileSync(src, join(APP, "data", "brands", c.slug, name));
  return { logoPath: name, logoPlacement: ["always", "end", "never"].includes(c.logo.placement) ? c.logo.placement : "end" };
}
function libPrefs(c) {
  return { version: 1, style: c.editStyle, allowAttribution: false, previewSafeOnly: false,
    allow: { ids: [], licenses: [], attribution: false, nonRedistributable: false },
    ban: { ids: [], sources: [], categories: [], tags: [], licenses: [], aiGenerated: false }, favourite: { ids: [] } };
}
/** The reel looks: "custom" is the user's own; with rotation on, "custom2" is the second preset. styles.py reads this file. */
function reelStyles(c) {
  const one = (colors, tone, fonts, motif, look) => ({ colors, tone, fonts, motif, look,
    keyOnLight: contrast(colors.brand, "#F6EFE3") >= 3 ? colors.brand : mix(colors.brand, "#000000", 0.25),
    keyOnDark: contrast(colors.brand, "#101010") >= 4.5 ? colors.brand : mix(colors.brand, "#FFFFFF", 0.35) });
  const out = { version: 1, numbersOnScreen: c.numbersOnScreen, ctaKeyword: c.cta.keyword,
    styles: { custom: one(c.colors, c.tone, c.fonts, c.motif, c.look) }, rotation: ["custom"] };
  if (c.rotate && c.second) {
    const p = PRESETS[c.second];
    out.styles.custom2 = one({ brand: p.brand, accent1: p.accent1, accent2: p.accent2 }, p.tone, p.fonts, p.motif, p.look);
    out.rotation.push("custom2");
  }
  return out;
}
function write(c) {
  const bdir = join(APP, "data", "brands", c.slug);
  mkdirSync(join(bdir, "library"), { recursive: true });
  writeFileSync(CONFIG, JSON.stringify(c, null, 2) + "\n");
  const kit = keepKitExtras(readJsonOr(join(bdir, "brand.json"), null), brandKit(c));
  writeFileSync(join(bdir, "brand.json"), JSON.stringify(kit, null, 2) + "\n");
  // favourites, bans and allowances picked in the library are kept; only the editing style follows the setup
  const prefs = readJsonOr(join(bdir, "library", "prefs.json"), null);
  writeFileSync(join(bdir, "library", "prefs.json"), JSON.stringify(prefs && typeof prefs === "object" ? { ...libPrefs(c), ...prefs, style: c.editStyle } : libPrefs(c), null, 2) + "\n");
  writeFileSync(join(ROOT, "reels", "_batch", "brand_styles.json"), JSON.stringify(reelStyles(c), null, 2) + "\n");
  const warn = [];
  if (contrast(c.colors.brand, "#FFFFFF") < 3 && contrast(c.colors.brand, "#000000") < 3) warn.push("your main colour has low contrast on both white and black; titles may be hard to read");
  if (contrast(c.colors.brand, c.colors.accent1) < 1.5) warn.push("main colour and first accent are very close; they will blur together");
  console.log(`\nSaved. Brand "${c.name}" (${c.slug}):
  ${CONFIG}
  ${join(bdir, "brand.json")}
  ${join(bdir, "library", "prefs.json")}
  ${join(ROOT, "reels", "_batch", "brand_styles.json")}
${warn.map((w) => "  Note: " + w).join("\n")}
In the editor, pick the brand "${c.name}" when you start a new edit. Run node setup.mjs again to change anything.`);
}

const i = argv.indexOf("--from");
if (argv.includes("--options")) {
  // the choices, as data: the editor's setup page draws its questions from this so both always match
  console.log(JSON.stringify({ presets: PRESETS, fontPairs: Object.values(FONT_PAIRS), editStyles: Object.values(EDIT_STYLES), aspects: Object.values(ASPECTS),
    layouts: Object.values(LAYOUTS), transitions: Object.values(TRANSITIONS), sfx: Object.values(SFX), text: Object.values(TEXT), broll: Object.values(BROLL), captions: Object.values(CAPTIONS) }));
} else if (i > -1) {
  const p = argv[i + 1];
  if (!p || !existsSync(p)) { console.error("Usage: node setup.mjs --from brand.config.json"); exit(1); }
  let saved;
  try { saved = JSON.parse(readFileSync(p, "utf8")); } catch (e) { console.error(`${p} is not valid JSON (${e.message}). Nothing was changed.`); exit(1); }
  write(checked(saved));
} else {
  write(await interview());
}
