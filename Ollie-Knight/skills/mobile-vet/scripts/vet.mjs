#!/usr/bin/env node
// mobile-vet: opens every page of a site or app on real phone and tablet profiles in Google Chrome,
// measures what breaks on a small touch screen, screenshots it, and writes a pass/fail report.
//
//   node vet.mjs --url http://localhost:5173 --routes /,/tasks,/settings [--login login.mjs]
//               [--steps steps.mjs] [--devices se,iphone,pixel,ipad] [--out ./mobile-vet-report]
//               [--dark] [--wait 1200] [--strict]
//
// --login  ES module exporting  default async (page, base) => {}  that signs in once (its cookies are reused).
// --steps  ES module exporting  default [{ name, route, run: async (page) => {} }]  to audit opened states
//          (a menu, a modal, a drawer) after the page loads. Each step is audited like a page.
// Exit code: 0 when nothing FAILs, 1 when anything FAILs (2 = the tool itself broke).

import { chromium, devices as PW } from 'playwright-core';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const args = Object.fromEntries(process.argv.slice(2).reduce((acc, a, i, all) => {
  if (a.startsWith('--')) acc.push([a.slice(2), all[i + 1] && !all[i + 1].startsWith('--') ? all[i + 1] : true]);
  return acc;
}, []));
if (!args.url) { console.error('Need --url'); process.exit(2); }
const base = String(args.url).replace(/\/$/, '');
const routes = String(args.routes || '/').split(',').map((r) => r.trim()).filter(Boolean);
const out = path.resolve(String(args.out || 'mobile-vet-report'));
const wait = Number(args.wait || 1200);
const PROFILES = {
  se: { label: 'iPhone SE (375)', d: PW['iPhone SE'] },
  iphone: { label: 'iPhone 15 (393)', d: PW['iPhone 15'] },
  max: { label: 'iPhone 15 Pro Max (430)', d: PW['iPhone 15 Pro Max'] },
  pixel: { label: 'Pixel 7 (412)', d: PW['Pixel 7'] },
  small: { label: 'Galaxy S9+ (320)', d: { ...PW['Galaxy S9+'], viewport: { width: 320, height: 658 } } },
  ipad: { label: 'iPad Mini (768)', d: PW['iPad Mini'] },
  land: { label: 'iPhone 15 landscape', d: PW['iPhone 15 landscape'] },
};
const picked = String(args.devices || 'se,iphone,pixel,ipad').split(',').map((k) => k.trim());
fs.mkdirSync(path.join(out, 'shots'), { recursive: true });

// ---------- the in-page audit ----------
function audit(opts) {
  // phone Chrome zooms out to fit a too-wide page, which makes innerWidth lie: measure against the real screen width
  const vw = opts.vw || window.innerWidth, vh = opts.vh || window.innerHeight;
  const R = [];
  const add = (level, check, msg, el) => R.push({ level, check, msg, el: el ? desc(el) : '' });
  function desc(el) {
    if (!el || !el.tagName) return '';
    let s = el.tagName.toLowerCase();
    if (el.id) s += '#' + el.id;
    const cls = typeof el.className === 'string' ? el.className.trim().split(/\s+/).slice(0, 3).join('.') : '';
    if (cls) s += '.' + cls;
    const t = (el.getAttribute('aria-label') || el.innerText || el.value || el.placeholder || '').trim().replace(/\s+/g, ' ').slice(0, 40);
    return t ? `${s} "${t}"` : s;
  }
  const visible = (el) => {
    const r = el.getBoundingClientRect();
    if (r.width < 1 || r.height < 1) return false;
    const cs = getComputedStyle(el);
    if (cs.visibility === 'hidden' || cs.display === 'none' || Number(cs.opacity) === 0) return false;
    if (el.closest('[aria-hidden="true"]')) return false;
    return true;
  };
  // a deliberate sideways scroll box (auto/scroll) is fine; a hidden/clip box that is itself wider
  // than the screen just hides the problem, so it does not count.
  const scrollerX = (el) => {
    for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) {
      const o = getComputedStyle(p).overflowX;
      if (o === 'auto' || o === 'scroll') return p;
      if ((o === 'hidden' || o === 'clip') && p.getBoundingClientRect().right <= vw + 1 && p.getBoundingClientRect().left >= -1) return { clipped: p };
    }
    return null;
  };

  // 1. viewport meta
  const vm = document.querySelector('meta[name=viewport]');
  const vmc = vm ? vm.content.replace(/\s/g, '') : '';
  if (!vm || !/width=device-width/.test(vmc)) add('FAIL', 'viewport-meta', 'No <meta name="viewport" content="width=device-width, initial-scale=1">: phones render it as a shrunken desktop page');
  else if (/user-scalable=(no|0)|maximum-scale=1(\.0)?(,|$)/.test(vmc)) add('WARN', 'viewport-meta', 'Viewport blocks pinch zoom (user-scalable=no or maximum-scale=1): an accessibility fail');
  else add('PASS', 'viewport-meta', 'Viewport meta is correct');

  // 2. horizontal overflow of the page itself
  const docW = Math.max(document.documentElement.scrollWidth, document.body.scrollWidth);
  const culprits = [], cut = [];
  for (const el of document.body.querySelectorAll('*')) {
    if (!visible(el)) continue;
    const r = el.getBoundingClientRect();
    if (r.right > vw + 1 || r.left < -1) {
      const sx = scrollerX(el);
      if (sx && !sx.clipped) continue; // inside a deliberate sideways scroll box
      if (sx && sx.clipped) { // hidden by a parent: the user can never reach it
        if (el.matches('a[href],button,input,select,textarea,[role=button],[role=tab]') || (el.children.length === 0 && (el.innerText || '').trim())) cut.push(el);
        continue;
      }
      if (getComputedStyle(el).position === 'fixed' && r.left >= vw) continue; // off-canvas drawer parked off screen
      culprits.push(el);
    }
  }
  const top = culprits.filter((el) => !culprits.some((o) => o !== el && o.contains(el)));
  if (docW > vw + 1) add('FAIL', 'no-sideways-scroll', `Page is ${docW}px wide on a ${vw}px screen: it scrolls sideways`, top[0]);
  else add('PASS', 'no-sideways-scroll', 'No sideways scroll');
  const cutTop = cut.filter((el) => !cut.some((o) => o !== el && o.contains(el)));
  if (cutTop.length) add('FAIL', 'cut-off-content', `${cutTop.length} controls or text pieces run past the screen edge and are hidden (no way to scroll to them)`, cutTop[0]);
  else add('PASS', 'cut-off-content', 'Nothing is hidden past the screen edge');
  cutTop.slice(0, 6).forEach((el) => { const r = el.getBoundingClientRect(); add('FAIL', 'cut-off-content', `Hidden past the edge (${Math.round(r.left)} to ${Math.round(r.right)}px)`, el); el.setAttribute('data-mv-bad', '1'); });
  top.slice(0, 8).forEach((el) => { const r = el.getBoundingClientRect(); add(docW > vw + 1 ? 'FAIL' : 'WARN', 'element-off-screen', `Sticks out of the screen (${Math.round(r.left)} to ${Math.round(r.right)}px)`, el); el.setAttribute('data-mv-bad', '1'); });

  // 3. touch targets
  const tapSel = 'a[href], button, input:not([type=hidden]), select, textarea, summary, [role=button], [role=tab], [role=menuitem], [role=checkbox], [role=switch], [tabindex]:not([tabindex="-1"])';
  let small = 0, tiny = 0, checked = 0;
  const seen = new Set();
  for (const el of document.querySelectorAll(tapSel)) {
    if (!visible(el) || seen.has(el)) continue;
    seen.add(el);
    // inline links inside a sentence are exempt (WCAG 2.5.8 inline exception)
    if (el.tagName === 'A' && getComputedStyle(el).display === 'inline' && el.parentElement && /P|LI|SPAN|TD/.test(el.parentElement.tagName) && (el.parentElement.innerText || '').length > (el.innerText || '').length + 20) continue;
    // a checkbox or radio wrapped in a label uses the label as its target
    let box = el.getBoundingClientRect();
    if ((el.type === 'checkbox' || el.type === 'radio') && el.closest('label')) box = el.closest('label').getBoundingClientRect();
    checked++;
    const w = Math.round(box.width), h = Math.round(box.height);
    if (w < 24 || h < 24) { tiny++; if (tiny <= 10) add('FAIL', 'tap-target', `Too small to tap: ${w}x${h}px (minimum 24, aim for 44)`, el); el.setAttribute('data-mv-bad', '1'); }
    else if (opts.strict && (w < 44 || h < 44)) { small++; if (small <= 10) add('WARN', 'tap-target', `Below the 44x44 comfortable size: ${w}x${h}px`, el); }
    else if (w < 44 && h < 44) { small++; if (small <= 6) add('WARN', 'tap-target', `Below 44x44 on both sides: ${w}x${h}px`, el); }
  }
  if (tiny > 10) add('FAIL', 'tap-target', `...and ${tiny - 10} more targets under 24px`);
  if (!tiny) add('PASS', 'tap-target', `All ${checked} tap targets are at least 24x24 (${small} under 44x44)`);

  // 4. tap targets covered by something else
  let covered = 0;
  for (const el of seen) {
    const r = el.getBoundingClientRect();
    const x = r.left + r.width / 2, y = r.top + r.height / 2;
    if (x < 0 || y < 0 || x > vw || y > vh) continue;
    const hit = document.elementFromPoint(x, y);
    if (hit && hit !== el && !el.contains(hit) && !hit.contains(el) && !(el.labels && [...el.labels].some((l) => l.contains(hit)))) {
      if (getComputedStyle(hit).pointerEvents === 'none') continue;
      // content scrolling under a fixed header or tab bar, or the page behind an open modal or drawer, is normal
      const fixedAnc = (n) => { for (let q = n; q && q !== document.body; q = q.parentElement) { const ps = getComputedStyle(q).position; if (ps === 'fixed' || ps === 'sticky') return q; } return null; };
      const hf = fixedAnc(hit);
      if (hf && hf !== fixedAnc(el)) continue;
      covered++; if (covered <= 5) add('WARN', 'covered-target', `Something else sits on top of it: ${desc(hit)}`, el);
    }
  }
  if (!covered) add('PASS', 'covered-target', 'No visible control is covered by another element');

  // 5. inputs that make iPhone zoom in on focus
  let zoomers = 0;
  for (const el of document.querySelectorAll('input:not([type=checkbox]):not([type=radio]):not([type=range]):not([type=hidden]):not([type=file]), select, textarea, [contenteditable=true]')) {
    if (!visible(el)) continue;
    const fs = parseFloat(getComputedStyle(el).fontSize);
    if (fs < 16) { zoomers++; if (zoomers <= 5) add('FAIL', 'input-zoom', `Font ${fs}px: iPhone zooms the page in when this is tapped (needs 16px)`, el); }
  }
  if (zoomers > 5) add('FAIL', 'input-zoom', `...and ${zoomers - 5} more inputs under 16px`);
  if (!zoomers) add('PASS', 'input-zoom', 'Every input is 16px or more, so iPhone will not zoom on tap');

  // 6. small text
  let smallText = 0; const sizes = {};
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let n = walker.nextNode(); n; n = walker.nextNode()) {
    if (!n.nodeValue.trim() || !n.parentElement || !visible(n.parentElement)) continue;
    const f = parseFloat(getComputedStyle(n.parentElement).fontSize);
    if (f < 12) { smallText++; sizes[f] = (sizes[f] || 0) + 1; if (smallText <= 4) add('WARN', 'small-text', `${f}px text is hard to read on a phone`, n.parentElement); }
  }
  if (smallText) add('WARN', 'small-text', `${smallText} text pieces under 12px (${Object.entries(sizes).map(([k, v]) => k + 'px x' + v).join(', ')})`);
  else add('PASS', 'small-text', 'No text under 12px');

  // 7. text cut off
  let clipped = 0;
  for (const el of document.body.querySelectorAll('*')) {
    if (!visible(el) || el.children.length > 3) continue;
    const cs = getComputedStyle(el);
    if (!(cs.overflowX === 'hidden' || cs.overflow === 'hidden' || cs.overflowX === 'clip')) continue;
    if (el.scrollWidth > el.clientWidth + 2 && cs.textOverflow !== 'ellipsis' && (el.innerText || '').trim().length > 2 && !/INPUT|TEXTAREA|SELECT/.test(el.tagName)) {
      clipped++; if (clipped <= 4) add('WARN', 'clipped-text', 'Text is cut off with no ellipsis', el);
    }
  }
  if (!clipped) add('PASS', 'clipped-text', 'No text is silently cut off');

  // 7b. text crushed into a thin column (one or two words per line)
  let squeezed = 0;
  for (const el of document.body.querySelectorAll('*')) {
    if (!visible(el)) continue;
    const own = [...el.childNodes].filter((n) => n.nodeType === 3).map((n) => n.nodeValue).join('').trim();
    if (own.length < 18 || own.split(/\s+/).length < 3) continue;
    const r = el.getBoundingClientRect();
    const lh = parseFloat(getComputedStyle(el).lineHeight) || parseFloat(getComputedStyle(el).fontSize) * 1.3;
    if (r.width < Math.min(110, vw * 0.3) && r.height > lh * 3.2) { squeezed++; if (squeezed <= 5) add('FAIL', 'squeezed-text', `Text crushed into a ${Math.round(r.width)}px column (${Math.round(r.height / lh)} lines): a sibling is taking the room`, el); el.setAttribute('data-mv-bad', '1'); }
  }
  if (!squeezed) add('PASS', 'squeezed-text', 'No text is crushed into a thin column');

  // 7c. a box (logo, icon, avatar) stretched far out of shape
  let stretched = 0;
  for (const el of document.body.querySelectorAll('[class*=logo], [class*=icon], [class*=avatar], .av, img')) {
    if (!visible(el)) continue;
    const r = el.getBoundingClientRect();
    if (el.tagName === 'IMG') { // an image is only stretched if its shape differs from the file's own shape
      if (!el.naturalWidth || !el.naturalHeight || /contain|cover|scale-down/.test(getComputedStyle(el).objectFit)) continue;
      const k = (r.width / r.height) / (el.naturalWidth / el.naturalHeight);
      if (k > 1.25 || k < 0.8) { stretched++; if (stretched <= 3) add('FAIL', 'stretched-box', `Image squashed or stretched (${Math.round(r.width)}x${Math.round(r.height)}px vs a ${el.naturalWidth}x${el.naturalHeight} file)`, el); el.setAttribute('data-mv-bad', '1'); }
      continue;
    }
    if (r.width > 60 && r.height > 8 && r.width / r.height > 4 && el.children.length <= 1 && (el.innerText || '').trim().length <= 3) { stretched++; if (stretched <= 3) add('FAIL', 'stretched-box', `Stretched to ${Math.round(r.width)}x${Math.round(r.height)}px: it should be a small fixed box`, el); el.setAttribute('data-mv-bad', '1'); }
  }
  if (!stretched) add('PASS', 'stretched-box', 'Logos, icons and avatars keep their shape');

  // 8. fixed or sticky bars eating the screen
  let barH = 0; const bars = [];
  for (const el of document.body.querySelectorAll('*')) {
    const cs = getComputedStyle(el);
    if ((cs.position === 'fixed' || cs.position === 'sticky') && visible(el)) {
      const r = el.getBoundingClientRect();
      if (r.width > vw * 0.8 && r.height < vh * 0.9 && (r.top <= 1 || r.bottom >= vh - 1)) { barH += r.height; bars.push(el); }
    }
  }
  if (barH > vh * 0.3) add('WARN', 'fixed-bars', `Fixed or sticky bars take ${Math.round((barH / vh) * 100)}% of the screen height`, bars[0]);
  else add('PASS', 'fixed-bars', 'Fixed bars leave most of the screen for content');

  // 9. images
  let blownImg = 0;
  for (const img of document.images) {
    if (!visible(img)) continue;
    if (img.naturalWidth > 0 && img.getBoundingClientRect().width > vw + 1 && !(scrollerX(img) && !scrollerX(img).clipped)) { blownImg++; add('FAIL', 'image-width', 'Image is wider than the screen', img); }
  }
  if (!blownImg) add('PASS', 'image-width', 'Images fit the screen');

  // 10. tables wider than the screen with no scroll wrapper
  let badTables = 0;
  for (const t of document.querySelectorAll('table')) {
    if (!visible(t)) continue;
    if (t.getBoundingClientRect().width > vw + 1 && !(scrollerX(t) && !scrollerX(t).clipped)) { badTables++; add('FAIL', 'table-width', 'Table is wider than the screen and has no scroll box', t); }
  }
  if (!badTables) add('PASS', 'table-width', 'Tables fit or scroll inside their own box');

  return { results: R, vw, vh, docW, title: document.title };
}

// ---------- run ----------
const browser = await chromium.launch({ channel: 'chrome', headless: true }).catch((e) => { console.error('Could not start Google Chrome: ' + e.message); process.exit(2); });
let storage;
if (args.login) {
  const ctx = await browser.newContext({ ...PROFILES.iphone.d });
  const page = await ctx.newPage();
  const mod = await import(pathToFileURL(path.resolve(String(args.login))).href);
  await mod.default(page, base);
  storage = await ctx.storageState();
  await ctx.close();
}
const steps = args.steps ? (await import(pathToFileURL(path.resolve(String(args.steps))).href)).default : [];
const targets = [...routes.map((r) => ({ name: r, route: r })), ...steps];
const report = [];
for (const key of picked) {
  const prof = PROFILES[key]; if (!prof) { console.error('Unknown device ' + key + '. Use: ' + Object.keys(PROFILES).join(',')); continue; }
  const ctx = await browser.newContext({ ...prof.d, storageState: storage, colorScheme: args.dark ? 'dark' : 'light' });
  for (const t of targets) {
    const page = await ctx.newPage();
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
    let res;
    try {
      await page.goto(base + t.route, { waitUntil: 'networkidle', timeout: 30000 }).catch(() => page.goto(base + t.route, { waitUntil: 'load', timeout: 30000 }));
      await page.waitForTimeout(wait);
      if (t.run) { await t.run(page); await page.waitForTimeout(500); }
      res = await page.evaluate(audit, { strict: !!args.strict, vw: prof.d.viewport.width, vh: prof.d.viewport.height });
      if (errors.length) res.results.push({ level: 'WARN', check: 'console-errors', msg: errors.slice(0, 3).join(' | ').slice(0, 300), el: '' });
      await page.addStyleTag({ content: '[data-mv-bad]{outline:2px solid #e00 !important;outline-offset:-1px}' });
      const file = `${key}-${t.name.replace(/[^a-z0-9]+/gi, '_').replace(/^_|_$/g, '') || 'home'}.png`;
      await page.screenshot({ path: path.join(out, 'shots', file), fullPage: false });
      res.shot = 'shots/' + file;
    } catch (e) {
      res = { results: [{ level: 'FAIL', check: 'load', msg: 'Page did not load: ' + e.message.split('\n')[0], el: '' }] };
    }
    report.push({ device: prof.label, key, page: t.name, route: t.route, ...res });
    await page.close();
  }
  await ctx.close();
}
await browser.close();

// ---------- write report ----------
const fails = report.flatMap((p) => p.results.filter((r) => r.level === 'FAIL').map((r) => ({ ...r, device: p.device, page: p.page })));
const warns = report.flatMap((p) => p.results.filter((r) => r.level === 'WARN').map((r) => ({ ...r, device: p.device, page: p.page })));
fs.writeFileSync(path.join(out, 'report.json'), JSON.stringify(report, null, 2));
let md = `# Mobile vet: ${base}\n\n${new Date().toISOString()}\n\n**Verdict: ${fails.length ? 'NOT mobile ready' : 'Mobile ready'}**: ${fails.length} fail, ${warns.length} warn, across ${report.length} page checks on ${picked.length} devices.\n\n`;
md += '| Page | Device | Result | Fails | Warns |\n|---|---|---|---|---|\n';
for (const p of report) { const f = p.results.filter((r) => r.level === 'FAIL').length, w = p.results.filter((r) => r.level === 'WARN').length; md += `| ${p.page} | ${p.device} | ${f ? 'FAIL' : 'PASS'} | ${f} | ${w} |\n`; }
md += '\n## Every check\n';
for (const p of report) {
  md += `\n### ${p.page} on ${p.device}${p.shot ? ` ([screenshot](${p.shot}))` : ''}\n`;
  for (const r of p.results) md += `- ${r.level} · ${r.check} · ${r.msg}${r.el ? ` · \`${r.el}\`` : ''}\n`;
}
fs.writeFileSync(path.join(out, 'report.md'), md);
const html = `<!doctype html><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><title>Mobile vet</title><style>body{font:14px/1.45 -apple-system,Inter,sans-serif;margin:24px;color:#111}h1{font-size:22px}.grid{display:flex;flex-wrap:wrap;gap:18px}.c{width:260px}.c img{width:100%;border:1px solid #ddd;border-radius:10px}.f{color:#b00;font-weight:600}.p{color:#555}li{font-size:12px}</style><h1>Mobile vet: ${base}</h1><p><b>${fails.length ? 'NOT mobile ready' : 'Mobile ready'}</b>: ${fails.length} fail, ${warns.length} warn</p><div class=grid>${report.map((p) => `<div class=c><div class=${p.results.some((r) => r.level === 'FAIL') ? 'f' : 'p'}>${p.page} · ${p.device}</div>${p.shot ? `<a href="${p.shot}"><img src="${p.shot}"></a>` : ''}<ul>${p.results.filter((r) => r.level !== 'PASS').slice(0, 8).map((r) => `<li>${r.level} ${r.check}: ${r.msg.replace(/</g, '&lt;')}</li>`).join('')}</ul></div>`).join('')}</div>`;
fs.writeFileSync(path.join(out, 'index.html'), html);
console.log(`${fails.length ? 'NOT MOBILE READY' : 'MOBILE READY'}: ${fails.length} fail, ${warns.length} warn, ${report.length} page checks`);
const byCheck = {}; for (const f of fails) { const k = f.check + ' · ' + f.page; byCheck[k] = byCheck[k] || { n: 0, devices: new Set(), ex: f }; byCheck[k].n++; byCheck[k].devices.add(f.device.split(' (')[0]); }
for (const [k, v] of Object.entries(byCheck)) console.log(`FAIL ${k} x${v.n} [${[...v.devices].join(', ')}] ${v.ex.msg}${v.ex.el ? ' · ' + v.ex.el : ''}`);
console.log('Report: ' + path.join(out, 'report.md') + '\nGallery: ' + path.join(out, 'index.html'));
process.exit(fails.length ? 1 : 0);
