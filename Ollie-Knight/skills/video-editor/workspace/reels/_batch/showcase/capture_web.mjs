/**
 * showcase/capture_web.mjs: capture a real web page in GOOGLE CHROME (never Safari) for an opusjake top-panel card (2026-11-25).
 *
 * usage: node showcase/capture_web.mjs <url> <out-prefix> [options]
 *   --aspect 900x436     output aspect (default: the opusjake band card, read from styles.py OPUS_STACK["panel"])
 *   --width 1440         CSS viewport width (height follows the aspect); --dpr 2 (image = width x dpr)
 *   --dark               keep the site's dark theme (default asks for light, like his white cards)
 *   --mobile             390 px wide phone viewport at dpr 3 (aspect still applies)
 *   --find "text"        text to locate (repeatable): its tight box goes into the JSON for the camera push and the marker ellipse
 *   --find-re "regex"    same with a regular expression (case-insensitive)
 *   --sel "css"          element boxes to record (repeatable)
 *   --scroll-to "text"   scroll so this text sits about a third of the way down before the shot
 *   --github             GitHub repo: ONLY the repo header (owner/name, Public, Star/Fork), centred on the page colour (1012 px wide
 *                        viewport so the row is tight and large)
 *   --clip-sel "css"     same treatment for any element (header-only crops)
 *   --blur "css"         extra elements to blur (repeatable); --blur-text "Name" (repeatable) blurs that text wherever it appears
 *   --profile            logged-in capture through Ollie's own Chrome via CDP (--cdp http://127.0.0.1:9222). Names, DMs and
 *                        account menus are blurred more aggressively in this mode
 *   --keep-avatar NAME   leave this account's avatar sharp (repeatable). Automatic for github.com/OllieKnight31/... (his own avatar)
 *   --keep-faces         skip the face pass (only for a logo-only page that trips it)
 *   --force              capture again even when <out>.png is less than 7 days old
 *   --wait 1200          extra settle time in ms after load
 *   --locale gb          UK by default: Accept-Language en-GB, Chrome --lang=en-GB, timezone Europe/London, and the site's UK page where
 *                        one is known (stripe.com/pricing -> stripe.com/gb/pricing, see UK_PATHS; falls back to the URL given when the UK
 *                        page fails). --locale us keeps the URL as given with en-US. Prices that follow the IP address stay as this
 *                        machine's location (UK). The JSON records locale, the URL asked for and the URL used.
 * Writes <out>.png and <out>.json: url, date, viewport, image size, every --find / --sel box in image pixels and 0..1, and what was
 * blurred (emails, phones, avatars, DMs, custom, faces). Privacy: emails, phone numbers, person avatars (round images, avatar-user),
 * DM / chat panes, account menus and password/email inputs are blurred in the page; then showcase/face_blur.py blurs any face left.
 * Runs Chrome through the editor app's puppeteer-core (the same Chrome render.mjs uses); nothing here is needed at render time.
 */
import { createRequire } from "node:module";
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const APP = resolve(HERE, "../../../ai-video-editor/app");
const require = createRequire(APP + "/package.json");
const puppeteer = require("puppeteer-core");
const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const VENV_PY = resolve(APP, "pipeline/.venv/bin/python");
// UK first (Ollie's rule): known sites with a UK page. Each entry: host regex, path test, rewrite. Tested live: Stripe (2026-11-25).
const UK_PATHS = [
  [/(^|\.)stripe\.com$/, (p) => !/^\/(gb|us|[a-z]{2}(-[a-z]{2})?)(\/|$)/i.test(p), (p) => "/gb" + (p === "/" ? "" : p)],
  [/(^|\.)apple\.com$/, (p) => !/^\/(uk|[a-z]{2}(-[a-z]{2})?)(\/|$)/i.test(p), (p) => "/uk" + p],
  [/(^|\.)shopify\.com$/, (p) => !/^\/(uk|[a-z]{2}(-[a-z]{2})?)(\/|$)/i.test(p), (p) => "/uk" + p],
  [/(^|\.)hubspot\.com$/, (p) => !/^\/(uk|[a-z]{2}(-[a-z]{2})?)(\/|$)/i.test(p), (p) => "/uk" + p],
];
const LOCALE = (process.argv.includes("--locale") ? process.argv[process.argv.indexOf("--locale") + 1] : "gb").toLowerCase();
function ukUrl(u) {
  if (LOCALE !== "gb") return u;
  try {
    const x = new URL(u);
    for (const [host, test, fix] of UK_PATHS) if (host.test(x.hostname) && test(x.pathname)) { x.pathname = fix(x.pathname); return x.toString(); }
  } catch { /* not a URL: leave it */ }
  return u;
}
const LANG = LOCALE === "gb" ? "en-GB" : LOCALE === "us" ? "en-US" : LOCALE;
const UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";

const argv = process.argv.slice(2);
const [url, outPrefix] = argv;
if (!url || !outPrefix || url.startsWith("--")) { console.error("usage: node showcase/capture_web.mjs <url> <out-prefix> [--find text] [--github] ..."); process.exit(2); }
const all = (k) => argv.flatMap((a, i) => (a === k && argv[i + 1] !== undefined ? [argv[i + 1]] : []));
const one = (k, d) => (argv.includes(k) ? argv[argv.indexOf(k) + 1] : d);
const flag = (k) => argv.includes(k);
// default aspect = the opusjake band card from styles.py OPUS_STACK["panel"] (900 x 436 on 2026-11-25), read live so it follows the spec
const panelAspect = () => { try { const v = execFileSync("python3", ["-c", "import styles as S; l,t,r,b = S.OPUS_STACK['panel']; print(f'{r-l}x{b-t}')"],
  { cwd: resolve(HERE, ".."), encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim().split("\n").pop(); return /^\d+x\d+$/.test(v) ? v : "900x436"; } catch { return "900x436"; } };
const [aw, ah] = one("--aspect", null) ? one("--aspect").split("x").map(Number) : panelAspect().split("x").map(Number);
const mobile = flag("--mobile");
const VW = +one("--width", mobile ? 390 : flag("--github") ? 1012 : 1440), DPR = +one("--dpr", mobile || flag("--github") ? 3 : 2), VH = Math.round((VW * ah) / aw);
const github = flag("--github");
const clipSel = github ? "#repository-container-header" : one("--clip-sel", null);   // github: falls back to the title + Star/Fork row
const profile = flag("--profile");
const OWN = ["OllieKnight31", "oliverknzght"];   // Ollie's own accounts: his own avatar is not a privacy problem
const KEEP = [...all("--keep-avatar"), ...OWN.filter((o) => new RegExp(`(github\\.com|instagram\\.com)/${o}(/|$)`, "i").test(url))];
const out = resolve(outPrefix);
mkdirSync(dirname(out), { recursive: true });
if (!flag("--force") && existsSync(out + ".png") && existsSync(out + ".json") && Date.now() - statSync(out + ".png").mtimeMs < 7 * 864e5) {
  console.log(`${out}.png is under 7 days old: kept (--force to capture again)`); process.exit(0);
}

// ------------------------------------------------------------------ in-page helpers (serialised into the page)
function pageHide() {
  const st = document.createElement("style");
  st.textContent = "*,*::before,*::after{animation-delay:0s!important;animation-duration:.001s!important;transition-duration:0s!important;transition-delay:0s!important;caret-color:transparent!important}html{scroll-behavior:auto!important}::-webkit-scrollbar{display:none}";
  document.head.appendChild(st);
  // consent banners: press the accept button inside anything that talks about cookies, then hide what is left floating
  const words = /cookie|consent|privacy choices|gdpr|tracking/i;
  const ok = /^(accept( all)?( cookies)?|allow( all)?( cookies)?|i agree|agree|got it|ok(ay)?|reject( all)?( non-essential)?)$/i;
  let clicked = 0;
  for (const b of document.querySelectorAll("button,[role=button],a")) {
    const t = (b.innerText || "").trim();
    if (t && ok.test(t)) {
      let p = b, near = false;
      for (let i = 0; i < 8 && p; i++, p = p.parentElement) if (words.test(p.innerText || "")) { near = true; break; }
      if (near) { try { b.click(); clicked++; } catch (e) {} }
    }
  }
  let hidden = 0;
  for (const el of document.querySelectorAll("body *")) {
    const cs = getComputedStyle(el);
    if ((cs.position === "fixed" || cs.position === "sticky") && words.test(el.innerText || "") && el.getBoundingClientRect().height < innerHeight * 0.7 && !/^(header|nav)$/i.test(el.tagName)) {
      el.style.setProperty("display", "none", "important"); hidden++;
    }
  }
  for (const s of ["#onetrust-banner-sdk", "#onetrust-consent-sdk", "#CybotCookiebotDialog", ".cc-window", "#cookie-banner", "[id*=cookie-consent]", "[class*=CookieBanner]", "#usercentrics-root", "#didomi-host"])
    for (const el of document.querySelectorAll(s)) { el.style.setProperty("display", "none", "important"); hidden++; }
  return { clicked, hidden };
}

function pageBlur(o) {
  const done = { emails: 0, phones: 0, avatars: 0, dms: 0, account: 0, custom: 0, inputs: 0, texts: 0, rects: [] };
  const BLUR = "blur(9px)";
  const mark = (el, kind) => {
    if (!el || el.dataset.pv) return;
    el.dataset.pv = kind; el.style.setProperty("filter", BLUR, "important");
    const r = el.getBoundingClientRect(); if (r.width && r.height) done.rects.push({ kind, x: r.x + scrollX, y: r.y + scrollY, w: r.width, h: r.height });
  };
  // 1. text: emails, phone numbers, and any --blur-text names, wrapped in a blurred span
  const res = [["emails", /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi], ["phones", /(?<![\w%£$€.])\+?\d(?:[\s().-]?\d){9,13}(?![\w%])/g]];
  for (const t of o.texts) res.push(["texts", new RegExp(t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "gi")]);
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, { acceptNode: (n) => n.nodeValue.trim() && !/^(SCRIPT|STYLE|NOSCRIPT)$/.test(n.parentElement?.tagName) ? 1 : 2 });
  const nodes = []; while (walker.nextNode()) nodes.push(walker.currentNode);
  for (const n of nodes) {
    for (const [kind, re] of res) {
      re.lastIndex = 0;
      const m = re.exec(n.nodeValue); if (!m) continue;
      const r = document.createRange(); r.setStart(n, m.index); r.setEnd(n, m.index + m[0].length);
      const sp = document.createElement("span"); sp.style.display = "inline-block";
      try { r.surroundContents(sp); mark(sp, kind); done[kind]++; } catch (e) {}
      break;   // one per node is enough to stop a re-scan loop; the rest of the node is rare and still covered by the face/dm passes
    }
  }
  // 2. person avatars: round images, GitHub avatar-user, anything named avatar/profile/headshot (square org logos stay)
  for (const img of document.querySelectorAll("img,[style*=background-image]")) {
    const r = img.getBoundingClientRect(); if (r.width < 12 || r.height < 12) continue;
    const cs = getComputedStyle(img), rad = parseFloat(cs.borderTopLeftRadius) || 0;
    const name = `${img.className} ${img.getAttribute("alt") || ""} ${img.getAttribute("src") || ""}`.toLowerCase();
    const round = rad >= Math.min(r.width, r.height) * 0.4 || /avatar-user|rounded-full|circle/.test(name);
    const person = /headshot|profile[ _-]?(photo|pic|image)|user[ _-]?avatar|avatar-user|gravatar|profile_images|scontent|licdn\.com\/dms\/image/.test(name);
    const own = o.keep.some((k) => new RegExp(`(^|[^a-z0-9-])@?${k.toLowerCase()}([^a-z0-9-]|$)`).test(`${img.getAttribute("alt") || ""} ${img.getAttribute("src") || ""}`.toLowerCase()));
    if (own) continue;   // Ollie's own avatar (his own repo or account) stays sharp
    if ((round && Math.abs(r.width - r.height) < 4) || person) { mark(img, "avatars"); done.avatars++; }
  }
  // 3. DMs, chats, inboxes, account menus (all modes; more in --profile), password / email inputs
  const dm = ['[role=log]', '[aria-label*="message" i][role=list]', '[aria-label*="conversation" i]', '[aria-label*="chats" i]', '[aria-label*="inbox" i]',
    '[data-testid*="conversation" i]', '[data-testid*="dm" i]', '.msg-overlay-list-bubble', '.msg-conversations-container', '[data-pagelet*="Messenger"]'];
  for (const s of dm) for (const el of document.querySelectorAll(s)) { mark(el, "dms"); done.dms++; }
  const acct = o.profile ? ['[aria-label*="account" i]', '[aria-label*="profile" i]', '[data-testid*="avatar" i]', '[data-testid*="user" i]', 'header img', 'nav img',
    '.global-nav__me', '[aria-label*="your profile" i]', '[data-testid="AppTabBar_Profile_Link"]'] : [];
  for (const s of acct) for (const el of document.querySelectorAll(s)) { mark(el, "account"); done.account++; }
  for (const el of document.querySelectorAll('input[type=email],input[type=tel],input[type=password],input[autocomplete*=email]')) if (el.value) { mark(el, "inputs"); done.inputs++; }
  for (const s of o.css) for (const el of document.querySelectorAll(s)) { mark(el, "custom"); done.custom++; }
  return done;
}

function pageFind(o) {
  const outF = [];
  const textRects = (test) => {
    const hits = [];
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (w.nextNode() && hits.length < 6) {
      const n = w.currentNode, v = n.nodeValue; if (!v.trim()) continue;
      const m = test(v); if (!m) continue;
      const r = document.createRange(); r.setStart(n, m[0]); r.setEnd(n, m[1]);
      const b = r.getBoundingClientRect(); const cs = getComputedStyle(n.parentElement);
      if (b.width < 2 || b.height < 2 || cs.visibility === "hidden" || +cs.opacity === 0) continue;
      hits.push({ x: b.x + scrollX, y: b.y + scrollY, w: b.width, h: b.height, text: v.slice(m[0], m[1]) });
    }
    return hits;
  };
  for (const f of o.finds) {
    const q = f.toLowerCase();
    outF.push({ query: f, kind: "text", hits: textRects((v) => { const i = v.toLowerCase().indexOf(q); return i < 0 ? null : [i, i + f.length]; }) });
  }
  for (const f of o.res) {
    const re = new RegExp(f, "i");
    outF.push({ query: f, kind: "regex", hits: textRects((v) => { const m = re.exec(v); return m ? [m.index, m.index + m[0].length] : null; }) });
  }
  for (const s of o.sels) outF.push({ query: s, kind: "selector", hits: [...document.querySelectorAll(s)].slice(0, 6).map((el) => {
    const b = el.getBoundingClientRect(); return { x: b.x + scrollX, y: b.y + scrollY, w: b.width, h: b.height, text: (el.innerText || "").trim().slice(0, 80) }; }).filter((h) => h.w > 1 && h.h > 1) });
  return outF;
}

// ------------------------------------------------------------------ capture
const browser = profile
  ? await puppeteer.connect({ browserURL: one("--cdp", "http://127.0.0.1:9222"), defaultViewport: null }).catch((e) => {
      console.error(`--profile needs Ollie's Chrome with remote debugging on (${one("--cdp", "http://127.0.0.1:9222")}): ${e.message}\n` +
        `Start it with: open -na "Google Chrome" --args --remote-debugging-port=9222 --user-data-dir="$HOME/Library/Application Support/Google/Chrome-CDP"` +
        ` (Chrome 136+ refuses CDP on the default profile folder, so log in once inside that CDP profile; -n starts it beside your normal Chrome). See OPUS-ASSETS.md section 2b.`);
      process.exit(3);
    })
  : await puppeteer.launch({ executablePath: CHROME, headless: true, args: ["--hide-scrollbars", "--force-color-profile=srgb", "--disable-blink-features=AutomationControlled", `--lang=${LANG}`] });
const page = await browser.newPage();
const rec = { url, captured: new Date().toISOString(), browser: "Google Chrome", mode: profile ? "logged-in (Ollie's Chrome via CDP)" : "public, logged out",
  locale: LOCALE, timezone: LOCALE === "gb" ? "Europe/London" : null,
  viewport: { w: VW, h: VH, dpr: DPR, mobile }, aspect: [aw, ah] };
try {
  if (!profile) await page.setUserAgent(mobile ? UA.replace("Macintosh; Intel Mac OS X 10_15_7", "iPhone; CPU iPhone OS 18_0 like Mac OS X").replace("Safari/537.36", "Mobile Safari/537.36") : UA);
  await page.setExtraHTTPHeaders({ "Accept-Language": `${LANG},en;q=0.9` });
  if (LOCALE === "gb") await page.emulateTimezone("Europe/London").catch(() => {});
  await page.setViewport({ width: VW, height: VH, deviceScaleFactor: DPR, isMobile: mobile, hasTouch: mobile });
  await page.emulateMediaFeatures([{ name: "prefers-color-scheme", value: flag("--dark") ? "dark" : "light" }]);   // light first, like his cards
  const go = (u) => page.goto(u, { waitUntil: "networkidle2", timeout: 60000 }).catch(async (e) => { console.error("load: " + e.message + " (continuing with what loaded)"); return null; });
  const uk = ukUrl(url);
  let resp = await go(uk);
  if (uk !== url && (!resp || resp.status() >= 400)) { console.error(`UK page ${uk} failed (${resp ? resp.status() : "no response"}): using ${url}`); resp = await go(url); rec.urlUsed = url; }
  else rec.urlUsed = uk;
  rec.status = resp ? resp.status() : null;
  await page.evaluate(() => document.fonts && document.fonts.ready);
  await new Promise((r) => setTimeout(r, +one("--wait", 1200)));
  rec.consent = await page.evaluate(pageHide);
  await new Promise((r) => setTimeout(r, 400));
  rec.finalUrl = page.url(); rec.title = await page.title();
  if (/just a moment|attention required|access denied|captcha|verify you are human/i.test(rec.title)) rec.warning = `bot wall: "${rec.title}" (try --profile)`;
  const scrollTo = one("--scroll-to", null);
  if (scrollTo) await page.evaluate((q) => {
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (w.nextNode()) if (w.currentNode.nodeValue.toLowerCase().includes(q.toLowerCase())) {
      const r = document.createRange(); r.selectNodeContents(w.currentNode); const b = r.getBoundingClientRect();
      if (b.height) { scrollTo(0, Math.max(0, b.y + scrollY - innerHeight * 0.33)); return; }
    }
  }, scrollTo);
  await new Promise((r) => setTimeout(r, 500));
  rec.blurred = await page.evaluate(pageBlur, { texts: all("--blur-text"), css: all("--blur"), profile, keep: KEEP });
  await new Promise((r) => setTimeout(r, 150));
  let finds = await page.evaluate(pageFind, { finds: all("--find"), res: all("--find-re"), sels: all("--sel") });

  // the frame: the viewport as it is, or a header-only crop centred on the page colour at the panel aspect
  const scroll = await page.evaluate(() => ({ x: scrollX, y: scrollY }));
  let map;   // page CSS px (document coords) -> output image px
  let png;
  if (clipSel) {
    await page.evaluate(() => scrollTo(0, 0));
    const box = await page.evaluate((s, gh) => {
      let el = document.querySelector(s);
      if (!el && gh) {   // GitHub's 2025+ layout has no header wrapper: climb from the repo title to the row that also holds Star / Fork
        el = document.querySelector("#repo-title-component");
        for (let i = 0; el && i < 6 && !/\bstar/i.test(el.innerText || ""); i++) el = el.parentElement;
      }
      if (!el) return null; const b = el.getBoundingClientRect(); let box = { x: b.x + scrollX, y: b.y + scrollY, w: b.width, h: b.height };
      if (gh) {   // grow upwards to the "owner / repo" breadcrumb so the owner reads (still header only: no tabs content, files or README)
        const [, owner, repo] = location.pathname.split("/");
        const crumb = [...document.querySelectorAll(`a[href="/${owner}"]`)].map((a) => a.getBoundingClientRect()).filter((r) => r.height && r.bottom <= b.top + 1 && r.top > 40).sort((p, q) => q.top - p.top)[0];
        if (crumb) {   // start just under the black site header (no dark sliver at the top of the crop)
          const hdr = [...document.querySelectorAll("header")].map((h) => h.getBoundingClientRect()).filter((r) => r.height && r.bottom <= crumb.top + 1).reduce((m, r) => Math.max(m, r.bottom), 0);
          const x0 = Math.min(box.x, crumb.x + scrollX), y0 = Math.max(hdr + scrollY + 17, crumb.y + scrollY - 12);
          box = { x: x0, y: y0, w: box.x + box.w - x0, h: box.y + box.h - y0 };
        }
      }
      return box; }, clipSel, github);
    if (!box) throw new Error(`no element for ${clipSel} (page changed or bot wall)`);
    const bg = await page.evaluate(() => { const c = getComputedStyle(document.body).backgroundColor; return c && c !== "rgba(0, 0, 0, 0)" ? c : "#ffffff"; });
    const pad = 16, clip = { x: Math.max(0, box.x - pad), y: Math.max(0, box.y - pad), width: Math.min(VW, box.w + 2 * pad), height: box.h + 2 * pad };
    const part = await page.screenshot({ clip, captureBeyondViewport: true });
    // place it on a page coloured canvas at the output aspect, 6 % side margin, centred
    const W = VW, H = VH, sc = Math.min((W * 0.88) / clip.width, (H * 0.8) / clip.height), dw = clip.width * sc, dh = clip.height * sc, ox = (W - dw) / 2, oy = (H - dh) / 2;
    const p2 = await browser.newPage();
    await p2.setViewport({ width: W, height: H, deviceScaleFactor: DPR });
    await p2.setContent(`<html><body style="margin:0;background:${bg};overflow:hidden"><img src="data:image/png;base64,${Buffer.from(part).toString("base64")}" style="position:absolute;left:${ox}px;top:${oy}px;width:${dw}px;height:${dh}px"></body></html>`);
    await p2.evaluate(() => new Promise((r) => { const i = document.images[0]; i.complete ? r() : (i.onload = r); }));
    png = await p2.screenshot({ type: "png" });
    await p2.close();
    map = (r) => ({ x: (ox + (r.x - clip.x) * sc) * DPR, y: (oy + (r.y - clip.y) * sc) * DPR, w: r.w * sc * DPR, h: r.h * sc * DPR });
    rec.crop = { selector: clipSel, pageRect: clip, scale: +sc.toFixed(4), placed: { x: ox, y: oy, w: dw, h: dh }, background: bg };
    finds = finds.map((f) => ({ ...f, hits: f.hits.filter((h) => h.x >= clip.x - 1 && h.y >= clip.y - 1 && h.x + h.w <= clip.x + clip.width + 1 && h.y + h.h <= clip.y + clip.height + 1) }));
  } else {
    png = await page.screenshot({ type: "png" });
    map = (r) => ({ x: (r.x - scroll.x) * DPR, y: (r.y - scroll.y) * DPR, w: r.w * DPR, h: r.h * DPR });
    rec.scroll = scroll;
  }
  const IW = VW * DPR, IH = VH * DPR;
  rec.image = { file: out + ".png", w: IW, h: IH };
  const conv = (h) => { const m = map(h); const r = { x: Math.round(m.x), y: Math.round(m.y), w: Math.round(m.w), h: Math.round(m.h) };
    return { text: h.text, rect: r, norm: { x: +(r.x / IW).toFixed(4), y: +(r.y / IH).toFixed(4), w: +(r.w / IW).toFixed(4), h: +(r.h / IH).toFixed(4) },
      inFrame: r.x >= 0 && r.y >= 0 && r.x + r.w <= IW && r.y + r.h <= IH }; };
  rec.finds = finds.map((f) => ({ query: f.query, kind: f.kind, hits: f.hits.map(conv).sort((p, q) => q.inFrame - p.inFrame) }));
  rec.blurred.rects = rec.blurred.rects.map((r) => ({ kind: r.kind, ...conv(r).rect })).filter((r) => r.x + r.w > 0 && r.y + r.h > 0 && r.x < IW && r.y < IH);
  writeFileSync(out + ".png", png);
} finally {
  if (profile) await page.close().catch(() => {}); else await browser.close();
}

// faces left in photos or posters: blur with YuNet (offline model in the app)
if (!flag("--keep-faces")) {
  try { rec.blurred.faces = JSON.parse(execFileSync(VENV_PY, [resolve(HERE, "face_blur.py"), out + ".png"], { encoding: "utf8" }).trim().split("\n").pop()); }
  catch (e) { rec.blurred.faces = null; rec.warning = (rec.warning ? rec.warning + "; " : "") + "face pass failed: " + e.message.slice(0, 160); }
}
writeFileSync(out + ".json", JSON.stringify(rec, null, 1) + "\n");
const missing = rec.finds.filter((f) => !f.hits.some((h) => h.inFrame)).map((f) => f.query);
const b = rec.blurred;
console.log(`${out}.png  ${rec.image.w}x${rec.image.h}  "${rec.title}"  finds ${rec.finds.length - missing.length}/${rec.finds.length}` +
  `  blurred: ${b.emails} emails, ${b.phones} phones, ${b.avatars} avatars, ${b.dms} dm panes, ${b.account} account, ${b.custom + b.texts} custom, ${(b.faces || []).length} faces` +
  (missing.length ? `\n  not in frame: ${missing.join(", ")}` : "") + (rec.warning ? `\n  WARNING ${rec.warning}` : ""));
