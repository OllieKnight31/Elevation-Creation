/* showcase/explain.js (2026-12-04): explainer shots. Ollie: "use real life examples when its needs and use animations to explain what
   we are talking about". Real shots show the things he names; an explainer shot shows HOW an idea works, as a flat diagram in the
   reel's brand palette, built piece by piece on the words that name each piece. EDITING-STANDARD.md section 5a is the bar.
   Load after kit.js, the reel's common.js and pro.js:
     <script src="../../../showcase/explain.js"></script>

   const X = shot("B"); cut(X, tB);                 // an ordinary shot from common.js
   const B = EX.board(X, { style: "b", t0: tB, t1: tC });   // flat brand board filling the panel, slow drift t0..t1
   B.title("How it checks", at)                    // small heading at the top (optional)
   B.node(x, y, "Fresh verifier", at, o)           // a label chip; o.active (ember fill), o.w, o.size
   B.node(x, y, { logo: "../../../showcase/logos/github.svg", label: "GitHub" }, at)   // a REAL logo as a node
   B.node(x, y, { img: "../real/x.png", crop: [x, y, w, h], w: 360, label: "Report" }, at) // a small REAL still as a node
   B.arrow(fromNode | [x, y], toNode | [x, y], at, o)   // drawn line + head (PRO.draw style), o.bend for a curve
   B.flow(["Bug", "Fix drafted", "You sign off"], [t1, t2, t3], o)  // nodes in a row (o.dir "col" for a column) joined by arrows
   B.pile(n, t0, t1, o)                            // n warning lines cascade into a page: "pages of warnings" (reads as skeleton UI: prefer B.grid)
   B.grid(n, t0, t1, { cols, label, tLabel })      // a heap of identical finding squares, then a label over them ("Real or noise?")
   B.filter({ items: 7, keep: [1, 4], tIn, tGate, tOut, gate: "Fresh verifier", out: "Real problems" })
   B.meter({ label: "Weekly limit", from: 1, to: 0.12, at, dur })   // a bar that drains or fills
   B.split({ left: { title: "Before", lines: [...] }, right: { title: "After", lines: [...] }, tLeft, tRight })
   B.stack(["Dead files", "Old rules", "Clashes"], [t1, t2, t3], { 0: tStrike0, 2: tStrike2 })  // list, struck through on a word
   B.steps(["Install", "Run it", "Read report"], [t1, t2, t3])           // numbered steps
   B.timeline([{ label: "Mon", t }, { label: "Fri", t }], tLine)
   B.tick(node, at)  B.cross(node, at)  B.light(node, at)  B.dim(el, at)   // verdict strokes and state changes on a node

   Rules it keeps for you: text 48 px or more (labels are sized up, never down), flat fills (no glow, no shadows except one soft drop
   under a real still), eases proOut / power2.inOut, no bounce or spin, deterministic, a soft sound on every piece that lands. */
window.EX = (function () {
  const kit = (window.SC && SC._kitUrl) || location.href;
  const FONT = new URL("../assets/fonts/", kit).href;
  const PAL = {
    b: { bg: "#0B1A20", surf: "#12262E", line: "rgba(191,227,224,0.34)", ink: "#F5F7F6", muted: "#8FA3A8", acc: "#F47C4A", accInk: "#0B1A20",
         chipBorder: "rgba(191,227,224,0.28)", soft: "#BFE3E0", title: "Archivo", sans: "Manrope", stretch: "112%" },
    a: { bg: "#F6EFE3", surf: "#EADFCB", line: "rgba(42,40,38,0.32)", ink: "#1C1917", muted: "#8A8176", acc: "#C45200", accInk: "#FFFFFF",
         chipBorder: "#D8C4A3", soft: "#2A2826", title: "Bricolage Grotesque", sans: "DM Sans", stretch: "100%" },
  };
  let fontsDone = false;
  function fonts() {
    if (fontsDone) return; fontsDone = true;
    const f = (fam, file, w, st = "normal", stretch = "") => `@font-face{font-family:"${fam}";font-style:${st};font-weight:${w};${stretch ? `font-stretch:${stretch};` : ""}font-display:block;src:url("${FONT}${file}") format("woff2")}`;
    const css = [
      `.ex-board{position:absolute;left:0;top:0;width:1080px;height:1920px}`,
      `.ex-wrap{position:absolute;left:0;top:0;width:1080px;height:1920px;transform-origin:540px 700px}`,
      `.ex-node{position:absolute;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;white-space:nowrap}`,
      `.ex-chip{border-radius:999px;padding:0 58px;height:140px;display:flex;align-items:center;justify-content:center;border-width:3px;border-style:solid}`,
      `.ex-lbl{line-height:1.02;letter-spacing:-0.01em}`,
      `.ex-svg{position:absolute;left:0;top:0;overflow:visible;pointer-events:none}`,
    ].join("\n");
    const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
    // load the brand fonts synchronously (sync XHR + FontFace from bytes) so every label is measured in its real font at build time
    for (const [fam, file, w, stretch] of [["Archivo", "archivo/archivo-normal-600_900-100_125-latin.woff2", "600 900", "100% 125%"],
      ["Manrope", "manrope/manrope-normal-600-latin.woff2", "600 800"], ["Bricolage Grotesque", "bricolage-grotesque/bricolage-grotesque-normal-700-100-latin.woff2", "700 800"],
      ["DM Sans", "dm-sans/dm-sans-normal-600-latin.woff2", "600 800"]]) {
      try {
        const x = new XMLHttpRequest(); x.open("GET", FONT + file, false); x.overrideMimeType("text/plain; charset=x-user-defined"); x.send();
        const t = x.responseText, b = new Uint8Array(t.length); for (let i = 0; i < t.length; i++) b[i] = t.charCodeAt(i) & 255;
        const ff = new FontFace(fam, b.buffer, { weight: w, ...(stretch ? { stretch } : {}) }); document.fonts.add(ff);
        if (ff.status !== "loaded") console.warn("EX: font not ready at build: " + fam + " " + ff.status);
      } catch (e) { console.warn("EX: font " + fam + " " + e); }
    }
  }
  const tl = () => SC.tl;
  const IN = "proOut", MOVE = "power2.inOut";
  const words = (s) => String(s).trim().split(/\s+/).length;

  function board(s, o = {}) {
    fonts();
    const P = PAL[o.style || "b"], t0 = o.t0 ?? 0, t1 = o.t1 ?? (t0 + 3);
    s.root.style.background = P.bg;
    const bg = document.createElement("div"); bg.className = "ex-board"; bg.style.background = P.bg; s.stage.appendChild(bg);
    const wrap = document.createElement("div"); wrap.className = "ex-wrap"; s.stage.appendChild(wrap);
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("class", "ex-svg"); svg.setAttribute("width", "1080"); svg.setAttribute("height", "1920"); svg.setAttribute("viewBox", "0 0 1080 1920");
    // the svg is a full size layer; panelize measures its drawn children through their own boxes (see B.box below)
    wrap.appendChild(svg);
    // slow drift so no frame is ever still (kit's freeze check), centred on the diagram
    tl().fromTo(wrap, { scale: 1 }, { scale: 1.028, duration: Math.max(0.5, t1 - t0 + 0.4), ease: "none" }, t0);
    // panelize frames what is drawn: aim the camera at the diagram box (stage coords); B.frame() can change it
    const B = { P, s, wrap, svg, t0, t1, nodes: [] };
    B.frame = (rect) => { use(s, rect || [60, 300, 960, 820]); return B; };
    B.frame(o.rect);

    const lbl = (text, size, weight, color, fam) => {
      if (words(text) > 3) console.warn("EX: label over 3 words: " + text);
      const d = document.createElement("div"); d.className = "ex-lbl"; d.textContent = text;
      Object.assign(d.style, { fontFamily: `"${fam || P.title}"`, fontWeight: weight || 800, fontSize: Math.max(48, size || 76) + "px", color: color || P.ink, fontStretch: P.stretch });
      return d;
    };
    const enter = (el, at, dy = 26) => {
      gsap.set(el, { opacity: 0, y: dy });
      tl().to(el, { opacity: 1, y: 0, duration: 0.55, ease: IN }, at);
    };
    const pathEl = (d, color, width, at, dur = 0.5, o2 = {}) => {
      const p = document.createElementNS("http://www.w3.org/2000/svg", "path");
      p.setAttribute("d", d); p.setAttribute("fill", "none"); p.setAttribute("stroke", color); p.setAttribute("stroke-width", width);
      p.setAttribute("stroke-linecap", "round"); p.setAttribute("stroke-linejoin", "round");
      svg.appendChild(p);
      const len = p.getTotalLength();
      p.style.strokeDasharray = len; gsap.set(p, { strokeDashoffset: len, opacity: 0 });   // hidden until it draws: no round-cap dot before
      tl().set(p, { opacity: 1 }, at); tl().to(p, { strokeDashoffset: 0, duration: dur, ease: o2.ease || MOVE }, at);
      return p;
    };
    B.path = pathEl;

    B.title = (text, at, o2 = {}) => {
      const n = document.createElement("div"); n.className = "ex-node";
      Object.assign(n.style, { left: "60px", top: (o2.y ?? 300) + "px", width: "960px" });
      const l = lbl(text, o2.size || 58, 700, P.muted, P.sans); l.style.letterSpacing = "0.01em"; n.appendChild(l);
      wrap.appendChild(n); enter(n, at, 14);
      // a short accent rule under it, drawn on
      pathEl(`M ${540 - 52} ${(o2.y ?? 300) + 92} L ${540 + 52} ${(o2.y ?? 300) + 92}`, P.acc, 8, at + 0.15, 0.45);
      return n;
    };

    /* a node centred at (x, y). content: "label" | {logo, label} | {img, crop, w, label}. */
    B.node = (x, y, content, at, o2 = {}) => {
      const n = document.createElement("div"); n.className = "ex-node";
      const c = typeof content === "string" ? { label: content } : content;
      let chip;
      if (c.logo || c.img) {
        const box = document.createElement("div");
        const w = c.w || (c.img ? 420 : 210), h = c.h || (c.img ? Math.round(w * 0.62) : 210);
        Object.assign(box.style, { width: w + "px", height: h + "px", borderRadius: (c.img ? 22 : 40) + "px", background: c.img ? "#fff" : "#FFFFFF",
          overflow: "hidden", position: "relative", boxShadow: "0 18px 40px rgba(0,0,0,0.22)", border: c.img ? "none" : `3px solid ${P.chipBorder}` });
        const im = document.createElement("img"); im.src = c.logo || c.img;
        if (typeof _waits !== "undefined") _waits.push(im.decode().catch(() => {}));
        if (c.logo) Object.assign(im.style, { position: "absolute", left: "22%", top: "22%", width: "56%", height: "56%", objectFit: "contain" });
        else if (c.crop) {
          const [cx, cy, cw, ch] = c.crop, k = w / cw;
          Object.assign(im.style, { position: "absolute", left: -cx * k + "px", top: -cy * k + "px", width: (c.iw || 1170) * k + "px" });
          box.style.height = Math.round(ch * k) + "px";
        } else Object.assign(im.style, { width: "100%", height: "100%", objectFit: "cover" });
        box.appendChild(im); n.appendChild(box); chip = box;
        if (c.label) { const l = lbl(c.label, o2.size || 66, 800); l.style.marginTop = "22px"; n.appendChild(l); }
      } else {
        chip = document.createElement("div"); chip.className = "ex-chip";
        Object.assign(chip.style, { background: o2.active ? P.acc : P.surf, borderColor: o2.active ? P.acc : P.chipBorder, minWidth: (o2.w || 0) + "px" });
        if (o2.h) chip.style.height = o2.h + "px";
        const l = lbl(c.label, o2.size || 76, 800, o2.active ? P.accInk : P.ink); chip.appendChild(l); chip._lbl = l;
        n.appendChild(chip);
      }
      wrap.appendChild(n);
      // centre on (x, y) once laid out
      const r = n.getBoundingClientRect(), k = gsap.getProperty(wrap, "scale") || 1;
      const w0 = r.width / k, h0 = r.height / k;
      Object.assign(n.style, { left: x - w0 / 2 + "px", top: y - h0 / 2 + "px" });
      const N = { el: n, chip, x, y, w: w0, h: h0, cw: chip.offsetWidth, ch: chip.offsetHeight,
        cy: y - h0 / 2 + chip.offsetTop + chip.offsetHeight / 2 };
      if (at != null) { enter(n, at); if (o2.sound !== false) SC.sfx(o2.sound || "ux-soft-drop", at, -6); }
      B.nodes.push(N);
      return N;
    };

    const pt = (a, toward) => {
      if (Array.isArray(a)) return a;
      // the point on the node's chip edge facing `toward`
      const [tx, ty] = Array.isArray(toward) ? toward : [toward.x, toward.y];
      const dx = tx - a.x, dy = ty - a.y, hw = a.w / 2 + 22, hh = a.h / 2 + 22;
      if (Math.abs(dx) * hh > Math.abs(dy) * hw) return [a.x + Math.sign(dx) * hw, a.cy + (ty - a.cy) * (hw / Math.abs(dx || 1))];
      return [a.x + dx * (hh / Math.abs(dy || 1)), a.y + Math.sign(dy) * hh];
    };
    /* a line drawn from a to b with an open arrow head */
    B.arrow = (a, b, at, o2 = {}) => {
      const A = pt(a, b), Z = pt(b, a);
      const col = o2.color || (o2.accent ? P.acc : P.soft), wdt = o2.width || 9;
      let d;
      if (o2.bend) { const mx = (A[0] + Z[0]) / 2 - (Z[1] - A[1]) * o2.bend, my = (A[1] + Z[1]) / 2 + (Z[0] - A[0]) * o2.bend; d = `M ${A[0]} ${A[1]} Q ${mx} ${my} ${Z[0]} ${Z[1]}`; }
      else d = `M ${A[0]} ${A[1]} L ${Z[0]} ${Z[1]}`;
      const dur = o2.dur || 0.45;
      const line = pathEl(d, col, wdt, at, dur);
      if (!o2.accent) line.setAttribute("stroke-opacity", "0.75");
      // head: direction at the end
      const L = line.getTotalLength(), p1 = line.getPointAtLength(L), p0 = line.getPointAtLength(Math.max(0, L - 4));
      const ang = Math.atan2(p1.y - p0.y, p1.x - p0.x), hs = 26;
      const h1 = [p1.x - hs * Math.cos(ang - 0.6), p1.y - hs * Math.sin(ang - 0.6)], h2 = [p1.x - hs * Math.cos(ang + 0.6), p1.y - hs * Math.sin(ang + 0.6)];
      const head = pathEl(`M ${h1[0]} ${h1[1]} L ${p1.x} ${p1.y} L ${h2[0]} ${h2[1]}`, col, wdt, at + dur - 0.05, 0.18);
      if (!o2.accent) head.setAttribute("stroke-opacity", "0.75");
      return { line, head };
    };

    /* nodes in a row or column joined by arrows; each node lands on its time, its arrow just before it */
    B.flow = (labels, times, o2 = {}) => {
      const col = o2.dir === "col", n = labels.length;
      const cx = o2.x ?? 540, cy = o2.y ?? 700, gap = o2.gap ?? (col ? 250 : Math.min(360, 940 / Math.max(1, n - 1)));
      const nodes = labels.map((lab, i) => {
        const x = col ? cx : cx + (i - (n - 1) / 2) * gap, y = col ? cy + (i - (n - 1) / 2) * gap : cy;
        return B.node(x, y, lab, times[i], { active: (o2.active || []).includes(i), size: o2.size, w: o2.w });
      });
      for (let i = 1; i < n; i++) B.arrow(nodes[i - 1], nodes[i], Math.max(times[i - 1] + 0.2, times[i] - 0.3), { accent: (o2.active || []).includes(i) });
      return nodes;
    };

    /* "pages of warnings": pages stack up behind each other, each filled edge to edge with warning lines that pour in; o.label lands
       on top at o.tLabel (e.g. "Mostly noise"). n = lines on the front page. */
    B.pile = (n, at0, at1, o2 = {}) => {
      const x = o2.x ?? 120, y = o2.y ?? 400, w = o2.w ?? 800, rowH = o2.row ?? 66, np = o2.pages ?? 3, off = 34;
      const h = n * rowH + 56, lens = [0.82, 0.64, 0.9, 0.55, 0.74, 0.86, 0.6, 0.78, 0.68, 0.88, 0.58, 0.72];
      const pages = [], rows = [];
      for (let p2 = np - 1; p2 >= 0; p2--) {     // back pages first, the front page (p2 = 0) on top
        const px = x + p2 * off, py = y - p2 * off;
        const page = document.createElement("div");
        Object.assign(page.style, { position: "absolute", left: px + "px", top: py + "px", width: w + "px", height: h + "px", borderRadius: "26px",
          background: P.surf, border: `3px solid ${P.chipBorder}`, overflow: "hidden" });
        wrap.appendChild(page); pages.push(page);
        const tp = at0 + (np - 1 - p2) * ((at1 - at0) / np);    // back page lands first, then the next on top of it
        gsap.set(page, { opacity: 0, y: 30 }); tl().to(page, { opacity: 1, y: 0, duration: 0.4, ease: IN }, tp);
        SC.sfx("ux-soft-drop", tp, -9);
        for (let i = 0; i < n; i++) {
          const r = document.createElement("div");
          Object.assign(r.style, { position: "absolute", left: "36px", top: 28 + i * rowH + "px", height: rowH - 24 + "px", width: w - 72 + "px" });
          const m = document.createElement("div");
          Object.assign(m.style, { position: "absolute", left: 0, top: 0, width: rowH - 24 + "px", height: rowH - 24 + "px", borderRadius: "8px", background: P.acc });
          const bar = document.createElement("div");
          Object.assign(bar.style, { position: "absolute", left: rowH + 4 + "px", top: (rowH - 24) * 0.3 + "px", height: (rowH - 24) * 0.4 + "px",
            width: Math.round((w - 72 - rowH) * lens[(i + p2 * 5) % lens.length]) + "px", borderRadius: "99px", background: P.muted, opacity: 0.6 });
          r.appendChild(m); r.appendChild(bar); page.appendChild(r);
          if (p2 === 0) {
            rows.push(r);
            const t = tp + 0.12 + i * Math.min(0.09, Math.max(0.02, (at1 - tp - 0.2) / n));
            gsap.set(r, { opacity: 0, x: -20 }); tl().to(r, { opacity: 1, x: 0, duration: 0.25, ease: IN }, t);
            if (i % 3 === 0) SC.sfx("kn-interface-tick-2", t, -13);
          }
        }
      }
      let label = null;
      if (o2.label) {
        const n2 = document.createElement("div"); n2.className = "ex-node";
        const chip = document.createElement("div"); chip.className = "ex-chip"; Object.assign(chip.style, { background: P.acc, borderColor: P.acc });
        chip.appendChild(lbl(o2.label, 76, 800, P.accInk)); n2.appendChild(chip); wrap.appendChild(n2);
        Object.assign(n2.style, { left: "0px", width: "1080px", top: y + h / 2 - 70 + "px" });
        enter(n2, o2.tLabel ?? at1, 20); SC.sfx("ux-soft-warning", o2.tLabel ?? at1, -8);
        if (o2.dimAt != null) rows.forEach((r) => tl().to(r, { opacity: 0.35, duration: 0.4, immediateRender: false }, Math.max(o2.dimAt, at1 + 0.15)));
        label = n2;
      }
      return { pages, rows, label, x, y, w, h };
    };

    /* a heap of findings: n squares (the same "finding" mark B.filter uses) pour into a grid; all look alike. o.label lands over them
       (e.g. "Real or noise?") at o.tLabel and the squares dim under it. */
    B.grid = (n, at0, at1, o2 = {}) => {
      const cols = o2.cols ?? 8, SZ = o2.size ?? 84, g = o2.gap ?? 26, rowsN = Math.ceil(n / cols);
      const W0 = cols * SZ + (cols - 1) * g, x0 = 540 - W0 / 2, y0 = o2.y ?? 420;
      const sq = [];
      for (let i = 0; i < n; i++) {
        const r = Math.floor(i / cols), c = i % cols, d = document.createElement("div");
        Object.assign(d.style, { position: "absolute", left: x0 + c * (SZ + g) + "px", top: y0 + r * (SZ + g) + "px", width: SZ + "px", height: SZ + "px",
          borderRadius: "20px", background: !o2.same && (i * 7) % 5 === 0 ? P.acc : P.muted });
        wrap.appendChild(d); sq.push(d);
        const t = at0 + (at1 - at0) * (i / Math.max(1, n - 1));
        gsap.set(d, { opacity: 0, y: -46 }); tl().to(d, { opacity: 1, y: 0, duration: 0.3, ease: IN }, t);
        if (i % 4 === 0) SC.sfx("kn-interface-tick-2", t, -13);
      }
      let label = null;
      if (o2.label) {
        const n2 = document.createElement("div"); n2.className = "ex-node";
        const chip = document.createElement("div"); chip.className = "ex-chip"; Object.assign(chip.style, { background: P.acc, borderColor: P.acc, height: "150px" });
        chip.appendChild(lbl(o2.label, 80, 800, P.accInk)); n2.appendChild(chip); wrap.appendChild(n2);
        Object.assign(n2.style, { left: "0px", width: "1080px", top: y0 + (rowsN * (SZ + g) - g) / 2 - 75 + "px" });
        const tL = o2.tLabel ?? at1 + 0.2;
        enter(n2, tL, 20); SC.sfx("ux-soft-warning", tL, -8);
        sq.forEach((d) => tl().to(d, { opacity: 0.3, duration: 0.4, immediateRender: false }, tL));
        label = n2;
      }
      return { squares: sq, label, y: y0, h: rowsN * (SZ + g) - g };
    };

    /* many in, few out: items drop through a gate; the gate rejects some (struck, faded), the keepers turn accent and land below */
    B.filter = (o2) => {
      const n = o2.items || 7, keep = [...new Set(o2.keep || [1, 4])].sort((p, q) => p - q);
      const top = o2.y ?? 330, rowY = top + (o2.from ? 200 : 40), gy = rowY + 250, outY = gy + 240, SZ = 92, step = Math.min(132, 960 / n);
      const x0 = 540 - ((n - 1) * step) / 2;
      const res = {};
      if (o2.from) res.from = B.node(540, top + 20, o2.from, o2.tFrom ?? o2.tIn - 0.4, { size: 70 });
      const items = [];
      for (let i = 0; i < n; i++) {
        const d = document.createElement("div");
        Object.assign(d.style, { position: "absolute", left: x0 + i * step - SZ / 2 + "px", top: rowY - SZ / 2 + "px", width: SZ + "px", height: SZ + "px",
          borderRadius: "22px", background: P.muted, zIndex: 3 });
        wrap.appendChild(d); items.push(d);
        const t = o2.tIn + i * 0.06; gsap.set(d, { opacity: 0, y: -40 }); tl().to(d, { opacity: 1, y: 0, duration: 0.42, ease: IN }, t);
      }
      SC.sfx("ux-soft-drop", o2.tIn, -8);
      // the gate: a wide bar across the panel with its name
      const gate = document.createElement("div");
      Object.assign(gate.style, { position: "absolute", left: "70px", top: gy - 70 + "px", width: "940px", height: "140px", borderRadius: "999px", display: "flex",
        alignItems: "center", justifyContent: "center", background: P.surf, border: `3px solid ${P.acc}`, zIndex: 4 });
      gate.appendChild(lbl(o2.gate || "Check", 72, 800)); wrap.appendChild(gate); enter(gate, o2.tGate, 20); SC.sfx("ux-soft-scanning", o2.tGate + 0.1, -10);
      res.gate = { el: gate, x: 540, y: gy, cy: gy, w: 940, h: 140, cw: 940, ch: 140 };
      const tJ = o2.tJudge ?? o2.tGate + 0.55, tO = o2.tOut ?? tJ + 0.6;
      items.forEach((d, i) => {
        const k = keep.indexOf(i);
        if (k >= 0) {
          tl().to(d, { backgroundColor: P.acc, duration: 0.3, ease: MOVE }, tJ + i * 0.04);
          const tx = 540 + (k - (keep.length - 1) / 2) * (SZ + 36) - (x0 + i * step);
          tl().to(d, { x: tx, y: outY - rowY, duration: 0.8, ease: MOVE }, tO);
        } else {
          tl().to(d, { opacity: 0.22, scale: 0.86, duration: 0.45, ease: MOVE }, tJ + i * 0.04);
        }
      });
      SC.sfx("ux-soft-select", tJ, -8);
      if (o2.out) {
        const n2 = document.createElement("div"); n2.className = "ex-node"; n2.appendChild(lbl(o2.out, 72, 800, P.acc));
        wrap.appendChild(n2); Object.assign(n2.style, { left: "0px", width: "1080px", top: outY + SZ / 2 + 34 + "px" });
        enter(n2, tO + 0.45, 16); SC.sfx("ux-soft-success", tO + 0.45, -6); res.out = n2;
      }
      res.items = items;
      return res;
    };

    /* a horizontal bar that drains or fills from `from` to `to` (0..1) */
    B.meter = (o2) => {
      const x = o2.x ?? 90, y = o2.y ?? 640, w = o2.w ?? 900, h = o2.h ?? 128;
      if (o2.label) { const n = document.createElement("div"); n.className = "ex-node"; Object.assign(n.style, { left: x + "px", top: y - 130 + "px" });
        n.appendChild(lbl(o2.label, 76, 800)); wrap.appendChild(n); enter(n, o2.at - 0.2, 14); }
      const track = document.createElement("div");
      Object.assign(track.style, { position: "absolute", left: x + "px", top: y + "px", width: w + "px", height: h + "px", borderRadius: h / 2 + "px", background: P.surf, border: `3px solid ${P.chipBorder}`, overflow: "hidden" });
      const fill = document.createElement("div");
      Object.assign(fill.style, { position: "absolute", left: 0, top: 0, height: "100%", width: w + "px", background: P.acc, transformOrigin: "0 50%" });
      track.appendChild(fill); wrap.appendChild(track); enter(track, o2.at - 0.2, 14);
      gsap.set(fill, { scaleX: o2.from ?? 1 });
      tl().to(fill, { scaleX: o2.to ?? 0.1, duration: o2.dur || 1.6, ease: MOVE }, o2.at);
      SC.sfx(o2.sound || "ux-soft-processing", o2.at, -10);
      return { track, fill };
    };

    /* before | after, two columns of short lines */
    B.split = (o2) => {
      const col = (side, d, at, x) => {
        const n = document.createElement("div"); n.className = "ex-node"; Object.assign(n.style, { left: x - 245 + "px", top: (o2.y ?? 360) + "px", width: "490px" });
        const t = lbl(d.title, 74, 800, side === "R" ? P.acc : P.muted); n.appendChild(t);
        (d.lines || []).forEach((s, i) => { const l = lbl(s, 64, 800, side === "R" ? P.ink : P.muted, P.sans); l.style.marginTop = i ? "30px" : "56px"; n.appendChild(l);
          gsap.set(l, { opacity: 0 }); tl().to(l, { opacity: 1, duration: 0.4, ease: IN }, at + 0.25 + i * 0.22); });
        wrap.appendChild(n); enter(n, at, 18); SC.sfx("ux-soft-drop", at, -8);
        return n;
      };
      const L = col("L", o2.left, o2.tLeft, 285, ), R = col("R", o2.right, o2.tRight, 795);
      pathEl(`M 540 ${(o2.y ?? 360) - 10} L 540 ${(o2.y ?? 360) + 140 + 94 * Math.max((o2.left.lines || []).length, (o2.right.lines || []).length)}`, P.line, 4, o2.tLeft, 0.5);
      return { L, R };
    };

    /* a list; any item can be struck through on a word (strikes: {index: time}) */
    B.stack = (labels, times, strikes = {}, o2 = {}) => {
      const y0 = o2.y ?? 380, gap = o2.gap ?? 170, x = o2.x ?? 110;
      return labels.map((s, i) => {
        const n = document.createElement("div"); n.className = "ex-node"; Object.assign(n.style, { left: x + "px", top: y0 + i * gap + "px", alignItems: "flex-start" });
        const row = document.createElement("div"); Object.assign(row.style, { display: "flex", alignItems: "center", gap: "34px" });
        const m = document.createElement("div"); Object.assign(m.style, { width: "26px", height: "26px", borderRadius: "50%", background: P.acc, flex: "none" });
        const l = lbl(s, o2.size || 78, 800); row.appendChild(m); row.appendChild(l); n.appendChild(row); wrap.appendChild(n);
        enter(n, times[i], 18); SC.sfx("ux-soft-drop", times[i], -8);
        if (strikes[i] != null) {
          const w = l.offsetWidth, yy = y0 + i * gap + n.offsetHeight / 2 + 4, xx = x + 60;
          pathEl(`M ${xx - 8} ${yy} L ${xx + w + 8} ${yy}`, P.acc, 9, strikes[i], 0.35);
          tl().to(l, { opacity: 0.38, duration: 0.3 }, strikes[i] + 0.25); SC.sfx("ux-soft-delete", strikes[i], -8);
        }
        return n;
      });
    };

    /* numbered steps down the panel */
    B.steps = (labels, times, o2 = {}) => {
      const y0 = o2.y ?? 360, gap = o2.gap ?? 210, x = o2.x ?? 170;
      return labels.map((s, i) => {
        const yy = y0 + i * gap;
        const n = document.createElement("div"); n.className = "ex-node"; Object.assign(n.style, { left: x - 60 + "px", top: yy + "px", flexDirection: "row", gap: "40px" });
        const num = document.createElement("div");
        Object.assign(num.style, { width: "140px", height: "140px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center",
          background: i <= (o2.activeUpTo ?? 99) ? P.acc : P.surf, color: P.accInk, fontFamily: `"${P.title}"`, fontWeight: 800, fontSize: "72px", fontStretch: P.stretch });
        num.textContent = String(i + 1);
        n.appendChild(num); n.appendChild(lbl(s, o2.size || 76, 800)); wrap.appendChild(n);
        enter(n, times[i], 18); SC.sfx("ux-soft-progress-step", times[i], -8);
        if (i > 0) pathEl(`M ${x + 10} ${yy - gap + 150} L ${x + 10} ${yy - 10}`, P.line, 5, times[i] - 0.25, 0.3);
        return n;
      });
    };

    /* a horizontal time line with labelled stops */
    B.timeline = (points, tLine, o2 = {}) => {
      const y = o2.y ?? 700, x0 = o2.x0 ?? 120, x1 = o2.x1 ?? 960;
      pathEl(`M ${x0} ${y} L ${x1} ${y}`, P.soft, 6, tLine, 0.7).setAttribute("stroke-opacity", "0.6");
      return points.map((p, i) => {
        const x = x0 + (x1 - x0) * (points.length === 1 ? 0.5 : i / (points.length - 1));
        const dot = document.createElement("div");
        Object.assign(dot.style, { position: "absolute", left: x - 22 + "px", top: y - 22 + "px", width: "44px", height: "44px", borderRadius: "50%", background: p.accent ? P.acc : P.ink });
        wrap.appendChild(dot); gsap.set(dot, { scale: 0, opacity: 0 }); tl().to(dot, { scale: 1, opacity: 1, duration: 0.35, ease: IN }, p.t);
        const n = document.createElement("div"); n.className = "ex-node"; n.appendChild(lbl(p.label, 68, 800, p.accent ? P.acc : P.ink));
        wrap.appendChild(n); const w = n.offsetWidth;
        Object.assign(n.style, { left: x - w / 2 + "px", top: (i % 2 ? y + 50 : y - 130) + "px" }); enter(n, p.t + 0.05, 14);
        SC.sfx("ux-soft-select", p.t, -8);
        return { dot, n };
      });
    };

    /* verdict strokes on a node: a drawn tick or cross to the right of its chip */
    const mark = (N, at, kind) => {
      const cx = N.x + N.cw / 2 + 74, cy = N.cy, r = 46;
      const ring = document.createElement("div");
      Object.assign(ring.style, { position: "absolute", left: cx - r + "px", top: cy - r + "px", width: 2 * r + "px", height: 2 * r + "px", borderRadius: "50%",
        background: kind === "tick" ? P.acc : P.surf, border: kind === "tick" ? "none" : `3px solid ${P.chipBorder}` });
      wrap.insertBefore(ring, svg); gsap.set(ring, { scale: 0.6, opacity: 0 }); tl().to(ring, { scale: 1, opacity: 1, duration: 0.3, ease: IN }, at);
      const c = kind === "tick" ? P.accInk : P.muted;
      if (kind === "tick") pathEl(`M ${cx - 20} ${cy + 2} L ${cx - 5} ${cy + 17} L ${cx + 22} ${cy - 16}`, c, 9, at + 0.12, 0.3);
      else { pathEl(`M ${cx - 16} ${cy - 16} L ${cx + 16} ${cy + 16}`, c, 9, at + 0.1, 0.2); pathEl(`M ${cx + 16} ${cy - 16} L ${cx - 16} ${cy + 16}`, c, 9, at + 0.22, 0.2); }
      SC.sfx(kind === "tick" ? "ux-soft-success" : "ux-soft-cancel", at, -6);
      return ring;
    };
    B.tick = (N, at) => mark(N, at, "tick");
    B.cross = (N, at) => mark(N, at, "cross");
    B.light = (N, at) => {
      if (N.chip && N.chip._lbl) { tl().to(N.chip, { backgroundColor: P.acc, borderColor: P.acc, duration: 0.35, ease: MOVE }, at); tl().to(N.chip._lbl, { color: P.accInk, duration: 0.35 }, at); }
      SC.sfx("ux-soft-select", at, -8);
    };
    B.dim = (el, at) => { tl().to(el.el || el, { opacity: 0.3, duration: 0.35, ease: MOVE }, at); };
    return B;
  }
  return { board, PAL };
})();
