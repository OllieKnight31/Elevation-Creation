/* showcase/pro.js (2026-11-21): the "high production" layer on top of kit.js. Ollie: the reels "still look heavily done with AI...
   not super high production and looks kind of fake". Load after kit.js:
     <script src="../../../showcase/pro.js"></script>
   It loads the GSAP bonus plugins (assets/js/gsap-plugins, GSAP standard no-charge licence) and gives:
     PRO.finish()                    call LAST: film grain that changes every frame, a soft lens vignette, a faint light falloff.
     PRO.words(el, at, o)            kinetic words: each word rises out of a blur, staggered (SplitText). o.chars for letters.
     PRO.scramble(el, text, at, d)   text decodes into place (ScrambleText), for names, numbers and statuses.
     PRO.tilt(el, at, o)             3D entrance: the card swings up from a tilt with a growing shadow (real depth, not a fade).
     PRO.focusPull(back, front, at)  depth of field: the cards behind blur and dim while the one that matters comes forward.
     PRO.draw(path|svg, at, d)       hand drawn stroke on (DrawSVG), e.g. a circle round the thing he names.
     PRO.press(el, at, o)            a real button press: squash, release, ripple, and the uisfx press/release pair.
   Eases: "proCam" (a camera move that settles like a hand, a touch of overshoot), "proOut" (fast in, long soft settle).
   Sounds: uisfx CC0 pack (ux-<theme>-<name>, themes soft, glass, minimal, cinematic), e.g. ux-soft-press, ux-glass-success. */
(function () {
  const base = new URL("../assets/js/gsap-plugins/", (window.SC && SC._kitUrl) || location.href).href;
  for (const p of ["CustomEase", "SplitText", "ScrambleTextPlugin", "DrawSVGPlugin", "MotionPathPlugin"]) {
    const x = new XMLHttpRequest(); x.open("GET", base + p + ".min.js", false); x.send();
    if (!x.responseText) throw new Error("pro.js: no " + p);
    (0, eval)(x.responseText);
  }
  gsap.registerPlugin(CustomEase, SplitText, ScrambleTextPlugin, DrawSVGPlugin, MotionPathPlugin);
  CustomEase.create("proCam", "M0,0 C0.18,0 0.12,0.72 0.42,0.94 0.62,1.06 0.78,1.012 1,1");
  CustomEase.create("proOut", "M0,0 C0.08,0.62 0.2,0.92 0.42,0.98 0.62,1 0.8,1 1,1");
  const tl = SC.tl;
  // 2026-11-22 safe zone (Ollie's diagram): the status pill sits at the foot of the showcase's focus area (y 220 to 1150), above his
  // bubble (750, 1266) and the caption pill (y 1344 to 1448); nothing that matters goes below 1150 or right of 945 under 1160.
  { const st = document.createElement("style"); st.textContent = "#hud{top:1070px !important}"; document.head.appendChild(st); }
  // every camera move settles like a hand-held move unless the scene names its own ease
  const frame0 = SC.frame.bind(SC);
  SC.frame = (r, at, dur, o = {}) => frame0(r, at, dur, { ease: "proCam", ...o });
  const one = (e) => (typeof e === "string" ? document.querySelector(e) : e);

  window.PRO = {
    words(el, at, o = {}) {
      el = one(el);
      const sp = new SplitText(el, { type: o.chars ? "chars,words" : "words" });
      const parts = o.chars ? sp.chars : sp.words;
      gsap.set(el, { opacity: 1 });
      tl.fromTo(parts, { opacity: 0, y: o.y ?? 34, filter: "blur(10px)" },
        { opacity: 1, y: 0, filter: "blur(0px)", duration: o.dur ?? 0.42, ease: "proOut", stagger: o.stagger ?? (o.chars ? 0.018 : 0.06) }, at);
      if (o.sound !== false) SC.sfx(o.sound || "ux-soft-swipe", at, -12);
      return sp;
    },
    scramble(el, text, at, dur = 0.5, o = {}) {
      el = one(el);
      tl.to(el, { duration: dur, scrambleText: { text, chars: o.chars || "upperAndLowerCase", speed: 0.6, revealDelay: 0.15 }, ease: "none" }, at);
      if (o.sound !== false) SC.sfx(o.sound || "ux-minimal-processing", at, -13);
    },
    tilt(el, at, o = {}) {
      el = one(el);
      const par = el.parentElement; if (par && !par.style.perspective) par.style.perspective = "1600px";
      tl.fromTo(el, { opacity: 0, rotationX: o.rx ?? 26, y: o.y ?? 90, scale: 0.94, transformOrigin: "50% 100%", boxShadow: "0 0 0 rgba(0,0,0,0)" },
        { opacity: 1, rotationX: 0, y: 0, scale: 1, boxShadow: o.shadow || "0 40px 90px rgba(0,0,0,.55), 0 0 0 1px rgba(255,255,255,.08)", duration: o.dur ?? 0.6, ease: "proOut" }, at);
      if (o.sound !== false) SC.sfx(o.sound || "ux-soft-open", at, -10);
    },
    focusPull(back, front, at, dur = 0.35) {
      tl.to(back, { filter: "blur(7px) brightness(0.55)", scale: 0.97, duration: dur, ease: "power2.out" }, at);
      if (front) tl.to(front, { scale: 1.03, zIndex: 20, duration: dur, ease: "proOut" }, at);
    },
    draw(el, at, dur = 0.45, o = {}) {
      el = one(el);
      tl.fromTo(el, { drawSVG: "0%" }, { drawSVG: "100%", duration: dur, ease: o.ease || "power2.inOut" }, at);
      if (o.sound !== false) SC.sfx(o.sound || "wz-writing-marker-draw", at, -10);
    },
    press(el, at, o = {}) {
      el = one(el);
      tl.to(el, { scale: 0.95, duration: 0.07, ease: "power2.in" }, at).to(el, { scale: 1, duration: 0.3, ease: "elastic.out(1, 0.45)" }, at + 0.07);
      const r = document.createElement("div");
      Object.assign(r.style, { position: "absolute", left: "50%", top: "50%", width: "40px", height: "40px", margin: "-20px 0 0 -20px", borderRadius: "50%",
        background: o.ripple || "rgba(255,255,255,.35)", pointerEvents: "none", opacity: 0 });
      if (getComputedStyle(el).position === "static") el.style.position = "relative";
      el.style.overflow = "hidden"; el.appendChild(r);
      tl.fromTo(r, { opacity: 0.8, scale: 0 }, { opacity: 0, scale: 14, duration: 0.5, ease: "power2.out" }, at + 0.03);
      SC.sfx(o.down || "ux-soft-press", at, -8); SC.sfx(o.up || "ux-soft-release", at + 0.08, -10);
    },
    finish(o = {}) {
      const L = SC.duration() || 6;
      const top = document.createElement("div");
      Object.assign(top.style, { position: "fixed", inset: 0, pointerEvents: "none", zIndex: 9999 });
      // vignette and a faint top light, like a lens and a real room, so a flat UI does not look rendered
      top.innerHTML =
        `<div style="position:absolute;inset:0;background:radial-gradient(120% 85% at 50% 38%, rgba(0,0,0,0) 55%, rgba(0,0,0,${o.vignette ?? 0.32}) 100%)"></div>` +
        `<div style="position:absolute;inset:0;background:linear-gradient(180deg, rgba(255,244,230,${o.light ?? 0.05}) 0%, rgba(255,244,230,0) 35%);mix-blend-mode:screen"></div>` +
        `<svg width="1080" height="1920" style="position:absolute;inset:0;opacity:${o.grain ?? 0.09};mix-blend-mode:overlay">` +
        `<filter id="proGrain"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="1" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter>` +
        `<rect width="100%" height="100%" filter="url(#proGrain)"/></svg>`;
      document.body.appendChild(top);
      const turb = top.querySelector("feTurbulence");
      // a new grain every frame (render.mjs seeks frame by frame, so this is deterministic)
      tl.to({ v: 0 }, { v: 1, duration: L, ease: "none", onUpdate() { turb.setAttribute("seed", String(1 + Math.floor(tl.time() * 30))); } }, 0);
    },
  };
})();
