/* showcase/kit.js: the camera, cursor, typing and highlight helpers for full screen showcase scenes. Load gsap first.
   Coordinates are stage pixels: the stage is the page as built (1080 wide, any height); #cam holds it and is moved by the camera.
   Every move is put on one paused timeline (SC.tl) so render.mjs can seek frame by frame. */
window.SC = (function () {
  const __kit = document.currentScript && document.currentScript.src;
  const tl = gsap.timeline({ paused: true });
  let cam = null, end = 0, bounds = null, minZoom = 0, last = null;
  const cues = [];                // sound cues [{t, id, gain}] written next to the video by render.mjs (caps/<NN>/f<k>.sfx.json)
  const snd = (id, t, gain) => { if (t != null && t >= 0) cues.push({ t: +t.toFixed(3), id, ...(gain != null ? { gain } : {}) }); };
  const FOCUS_Y = 660;            // a framed rect's centre lands here: the action stays above the caption pill (SHOW_BOTTOM 1340)
  const api = {
    _kitUrl: __kit,
    tl,
    duration: () => Math.max(end, tl.duration()),
    cues: () => cues.slice().sort((a, b) => a.t - b.t),
    sfx(id, at, gain) { snd(id, at, gain); return api; },
    /* edge to edge: the camera never shows past this stage rect, and never zooms out below minZoom (so the content always fills the frame) */
    bounds(rect, mz = 0) { bounds = rect; minZoom = mz; return api; },
    seek: (t) => tl.seek(t, false),
    length(s) { end = s; },
    cam(el) {
      cam = typeof el === "string" ? document.querySelector(el) : el; gsap.set(cam, { transformOrigin: "0 0" });
      // motion blur on fast camera moves, from the move between two rendered frames (render.mjs seeks frame by frame)
      tl.eventCallback("onUpdate", () => {
        const now = { x: gsap.getProperty(cam, "x"), y: gsap.getProperty(cam, "y"), s: gsap.getProperty(cam, "scale"), t: tl.time() };
        if (last && Math.abs(now.t - last.t) < 0.05 && now.t !== last.t) {
          const v = (Math.hypot(now.x - last.x, now.y - last.y) + 900 * Math.abs(now.s - last.s)) / (Math.abs(now.t - last.t) * 30);
          cam.style.filter = v > 14 ? `blur(${Math.min(5, (v - 14) * 0.09).toFixed(2)}px)` : "none";
        } else cam.style.filter = "none";
        last = now;
      });
      return api;
    },
    /* frame a stage rect [x, y, w, h] so it fills the show area (about 1000 x 1060), centred at FOCUS_Y */
    frame(rect, at, dur = 0.8, o = {}) {
      const [x, y, w, h] = rect, P = window.SC_PANEL;
      let s, v, bottom = 1920;
      if (P) {   // split screen (2026-11-23, Ollie: "you cut off the border"): recorded now, framed by SC.panelize() once the page is built
        (api._pf = api._pf || []).push({ rect, at, dur, o, cam });
        return api;
      } else {
        const mw = o.maxW || 1040, mh = o.maxH || 1200;
        s = Math.max(minZoom, Math.min(mw / w, mh / h, o.maxZoom || 3));
        v = { scale: s, x: 540 - (x + w / 2) * s, y: (o.fy || FOCUS_Y) - (y + h / 2) * s };
      }
      if (bounds && !P) {      // clamp (not in the panel: there the rect is always centred in the safe box, the page colour runs on past its edges) so the frame never shows past the content: edge to edge on every frame
        const [bx, by, bw, bh] = bounds;
        const cl = (lo, hi, a) => (lo > hi ? (P ? a : hi) : Math.min(hi, Math.max(lo, a)));   // panel: a page smaller than the panel stays centred
        v.x = cl(1080 - (bx + bw) * s, -bx * s, v.x);
        v.y = cl(bottom - (by + bh) * s, -by * s, v.y);
      }
      if (dur <= 0) gsap.set(cam, v), tl.set(cam, v, at);
      else {
        const prev = api._v || v;
        tl.to(cam, { ...v, duration: dur, ease: o.ease || "power3.inOut" }, at);
        const big = Math.abs(Math.log(v.scale / prev.scale)) > 0.22 || Math.hypot(v.x - prev.x, v.y - prev.y) > 420;
        if (o.sound !== false && (o.sound || big)) snd(o.sound || (dur > 0.9 ? "wz-whoosh-slow-soft" : "wz-whoosh-medium-soft"), at, -8);
      }
      api._v = v;
      return api;
    },
    /* split screen: frame every recorded shot round what is really on screen in it (the visible text, cards, icons and pictures whose
       centre is inside the shot's rect, from when the move lands to the next shot), fitted inside the top panel's safe box SC_PANEL
       [l, t, r, b] and centred, never bigger than the full screen design showed it, never cut at an edge. Moves take 0.75 s at least
       with a gentle ease (Ollie: "it jumps through frames really quickly"). render.mjs calls this once the page is built. */
    panelize() {
      const P = window.SC_PANEL; if (!P || !api._pf) return 0;
      const [l, t, r, b] = P, PW = r - l, PH = b - t, PAD = 26;
      const fr = api._pf.slice().sort((p, q) => p.at - q.at), D = api.duration();
      const leaf = (e) => {
        if (e.closest("#hud, #sc-cursor")) return false;
        const svg = e.closest("svg"); if (svg && svg !== e) return false;
        if (/^(IMG|svg|CANVAS|VIDEO|INPUT)$/.test(e.tagName)) return true;
        return e.children.length === 0 || [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
      };
      const els = [...document.querySelectorAll("body *")].filter(leaf);
      const seen = (e) => { let o = 1; for (let n = e; n && n !== document.body; n = n.parentElement) { const cs = getComputedStyle(n);
        if (cs.display === "none" || cs.visibility === "hidden") return 0; o *= +cs.opacity; if (o < 0.05) return 0; } return o; };
      const at = (e, c) => { const k = gsap.getProperty(c, "scale") || 1, cr = c.getBoundingClientRect(), q = e.getBoundingClientRect();
        return [(q.left - cr.left) / k, (q.top - cr.top) / k, q.width / k, q.height / k]; };
      const prevBy = new Map();
      fr.forEach((f, i) => {
        const nx = fr.slice(i + 1).find((g) => g.cam === f.cam);
        const t0 = f.at + Math.max(0, f.dur), t1 = Math.max(t0 + 0.05, nx ? nx.at : D);
        let U = null;
        const n = Math.min(14, Math.max(3, Math.ceil((t1 - t0) / 0.25)));
        for (let j = 0; j < n; j++) {
          const ts = t0 + (t1 - 0.03 - t0) * (n === 1 ? 0 : j / (n - 1));
          tl.seek(ts, false);
          for (const e of els) {
            if (!f.cam.contains(e)) continue;
            const [x, y, w, h] = at(e, f.cam);
            if (w < 3 || h < 3 || (w >= 1000 && h >= 900)) continue;
            // in the shot: at least 40 % of it inside the rect; then all of it is framed, so a line of text is never cut at an edge
            const [rx, ry, rw, rh] = f.rect, ix = Math.max(0, Math.min(x + w, rx + rw) - Math.max(x, rx)), iy = Math.max(0, Math.min(y + h, ry + rh) - Math.max(y, ry));
            if (ix * iy < 0.4 * w * h || !seen(e)) continue;
            U = U ? [Math.min(U[0], x), Math.min(U[1], y), Math.max(U[2], x + w), Math.max(U[3], y + h)] : [x, y, x + w, y + h];
          }
        }
        const s0 = Math.min((f.o.maxW || 1040) / f.rect[2], (f.o.maxH || 1200) / f.rect[3], f.o.maxZoom || 3);
        let x, y, w, h, s;
        if (U) { [x, y, w, h] = [U[0] - PAD, U[1] - PAD, U[2] - U[0] + 2 * PAD, U[3] - U[1] + 2 * PAD]; s = Math.min(PW / w, PH / h, Math.max(s0, 1), PW / 1080); }   // never past the page width: nothing is cut at the sides
        else { [x, y, w, h] = f.rect; s = PW / 1080; }   // no content to measure (a film or a full bleed canvas): the page fills the panel width, never zoomed out past its edges
        const v = { scale: s, x: (l + r) / 2 - (x + w / 2) * s, y: (t + b) / 2 - (y + h / 2) * s };
        v.x = Math.min(l, Math.max(r - 1080 * s, v.x));     // the page's own width stays inside the safe box (it fits at this scale)
        if (1080 * s < r - l) v.x = (l + r) / 2 - 540 * s;   // zoomed out for tall content: the page sits centred, never against one side
        f.v = v; f.u = U;
      });
      tl.seek(0, false);
      fr.forEach((f) => {
        const v = f.v;
        if (f.dur <= 0) { gsap.set(f.cam, v); tl.set(f.cam, v, f.at); }
        else {
          const prev = prevBy.get(f.cam) || v, dur = Math.max(f.dur, 0.75);
          tl.to(f.cam, { ...v, duration: dur, ease: "sine.inOut" }, f.at);
          const big = Math.abs(Math.log(v.scale / prev.scale)) > 0.22 || Math.hypot(v.x - prev.x, v.y - prev.y) > 420;
          if (f.o.sound !== false && (f.o.sound || big)) snd(f.o.sound || (dur > 0.9 ? "wz-whoosh-slow-soft" : "wz-whoosh-medium-soft"), f.at, -8);
        }
        prevBy.set(f.cam, v);
      });
      tl.seek(0, false);
      return fr.map((f) => ({ at: f.at, rect: f.rect, content: f.u && f.u.map(Math.round), scale: +f.v.scale.toFixed(3) }));
    },
    /* type text into an element, characters per second cps (a caret blinks while typing when caret: true) */
    type(el, text, at, cps = 28, o = {}) {
      el = typeof el === "string" ? document.querySelector(el) : el;
      const p = { n: 0 }, d = text.length / cps;
      el.textContent = o.keep ? el.textContent : "";
      const base = o.keep ? el.textContent : "";
      tl.to(p, { n: text.length, duration: d, ease: "none", onUpdate: () => { el.textContent = base + text.slice(0, Math.round(p.n)); } }, at);
      if (!o.silent) { const keys = ["wz-keyboard-letter-soft", "wz-keyboard-letter-medium"]; for (let i = 0, k = 0; i < text.length; i += Math.max(1, Math.round(cps / 11)), k++) snd(keys[k % 2], at + i / cps, -10); }
      return at + d;
    },
    /* lines appear one by one (terminal output) */
    lines(sel, at, every = 0.08) {
      const els = typeof sel === "string" ? document.querySelectorAll(sel) : sel;
      els.forEach((e, i) => { gsap.set(e, { opacity: 0 }); tl.set(e, { opacity: 1 }, at + i * every); });
      return at + els.length * every;
    },
    /* a highlight box that draws in round a stage rect and holds until `until` */
    mark(rect, at, until, o = {}) {
      const [x, y, w, h] = rect, pad = o.pad ?? 10;
      const m = document.createElement("div");
      m.className = "sc-mark" + (o.cls ? " " + o.cls : "");
      Object.assign(m.style, { left: x - pad + "px", top: y - pad + "px", width: w + 2 * pad + "px", height: h + 2 * pad + "px" });
      (o.parent || document.querySelector("#stage")).appendChild(m);
      gsap.set(m, { opacity: 0, scale: 1.08 });
      tl.to(m, { opacity: 1, scale: 1, duration: 0.28, ease: "back.out(2)" }, at);
      if (o.sound) snd(o.sound, at, -8);
      if (until != null) tl.to(m, { opacity: 0, duration: 0.2 }, until);
      return m;
    },
    /* a tag that pops beside a mark */
    tag(text, x, y, at, until, o = {}) {
      const t = document.createElement("div");
      t.className = "sc-tag" + (o.cls ? " " + o.cls : ""); t.textContent = text;
      Object.assign(t.style, { left: x + "px", top: y + "px" });
      (o.parent || document.querySelector("#stage")).appendChild(t);
      gsap.set(t, { opacity: 0, y: 8 });
      tl.to(t, { opacity: 1, y: 0, duration: 0.22, ease: "power2.out" }, at);
      if (o.sound) snd(o.sound, at, -9);
      if (until != null) tl.to(t, { opacity: 0, duration: 0.18 }, until);
      return t;
    },
    /* the mouse pointer: glide to a stage point, optionally click (press and a ring) */
    cursor() {
      let c = document.querySelector("#sc-cursor");
      if (!c) {
        c = document.createElement("div"); c.id = "sc-cursor";
        c.innerHTML = '<svg width="34" height="46" viewBox="0 0 17 23"><path d="M1 1 L1 18 L5.2 14.2 L8 21 L11 19.8 L8.3 13.2 L14 13.2 Z" fill="#111" stroke="#fff" stroke-width="1.3" stroke-linejoin="round"/></svg><div class="ring"></div>';
        document.querySelector("#stage").appendChild(c);
        gsap.set(c, { x: 1200, y: 900 });
      }
      return c;
    },
    /* an animated line icon from the skill's library (assets/imported/lucide_animated/svg), inlined so it can be drawn and recoloured */
    icon(name, size = 64, colour = "currentColor", width = 2) {
      const base = (document.currentScript && document.currentScript.src) || location.href;
      const url = new URL("../assets/imported/lucide_animated/svg/" + name + ".svg", api._kitUrl || base).href;
      const x = new XMLHttpRequest(); x.open("GET", url, false); x.send();
      if (!x.responseText) throw new Error("no icon " + name);
      const w = document.createElement("span"); w.className = "sc-icon"; w.innerHTML = x.responseText;
      const svg = w.querySelector("svg");
      Object.assign(svg.style, { width: size + "px", height: size + "px", display: "block" });
      svg.setAttribute("fill", "none"); svg.setAttribute("stroke", colour); svg.setAttribute("stroke-width", width);
      svg.setAttribute("stroke-linecap", "round"); svg.setAttribute("stroke-linejoin", "round");
      return w;
    },
    /* draw an icon's strokes on, the way the library's animated icons move */
    drawIcon(el, at, dur = 0.5) {
      el.querySelectorAll("path,circle,rect,line,polyline,polygon,ellipse").forEach((p) => {
        let L = 100; try { L = p.getTotalLength(); } catch (e) {}
        gsap.set(p, { strokeDasharray: L, strokeDashoffset: L });
        tl.to(p, { strokeDashoffset: 0, duration: dur, ease: "power2.out" }, at);
      });
      return at + dur;
    },
    move(x, y, at, dur = 0.6) { tl.to(api.cursor(), { x, y, duration: dur, ease: "power2.inOut" }, at); return at + dur; },
    click(at) {
      const c = api.cursor(), r = c.querySelector(".ring"), s = c.querySelector("svg");
      tl.to(s, { scale: 0.82, duration: 0.08, transformOrigin: "0 0" }, at).to(s, { scale: 1, duration: 0.12 }, at + 0.1);
      tl.fromTo(r, { opacity: 0.85, scale: 0.3 }, { opacity: 0, scale: 1.6, duration: 0.5, ease: "power2.out" }, at);
      snd("wz-click-mouse-soft", at, -6);
      return at + 0.2;
    },
  };
  return api;
})();
