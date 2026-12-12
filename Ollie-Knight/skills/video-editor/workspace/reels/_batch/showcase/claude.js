/* showcase/claude.js: the Claude window for every "type this into Claude" moment (2026-11-24, Ollie: "whenever a video mentions typing a
   command ... show an example of Claude inside the desktop app or on the website typing it in, accompanied by a typing sound effect.
   Present the command clearly there. Make this the standard foundation whenever any prompt or command is mentioned").
   Load after kit.js (and pro.js if used). Plain DOM plus SC.tl, so it works inside any scene's stage and the panel camera frames it.

   const cw = CLAUDE.window(stage, { x: 40, y: 120, w: 1000, h: 760, mode: "desktop" | "web", greet: "How can I help you today?" });
   const end = cw.type("/seo audit example.com", at, { cps: 14 });   // letters land with the keyboard sound, the caret blinks while typing
   cw.send(end + 0.25);                                               // the send button presses, the message moves up as a sent bubble
   cw.reply("Running the audit...", at2, { working: true });          // optional: Claude's reply line (spinning spark while working)
   Returns { root, input, send, sendBtn } with the methods above. Command text is shown in a mono face so it reads as exactly what to type. */
(function () {
  const SPARK = '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><g fill="#D97757">' +
    Array.from({ length: 12 }, (_, i) => `<rect x="46" y="6" width="8" height="40" rx="4" transform="rotate(${i * 30} 50 50) ${i % 2 ? "translate(0 7) scale(1 .82)" : ""}"/>`).join("") +
    "</g></svg>";
  const css = `
.cw{position:absolute;border-radius:30px;background:#FAF9F5;box-shadow:0 30px 70px rgba(31,30,29,.18),0 0 0 2px #E8E4DA;overflow:hidden;font-family:-apple-system,"Helvetica Neue",sans-serif}
.cw .bar{height:74px;display:flex;align-items:center;gap:14px;padding:0 28px;background:#F0EEE6;border-bottom:2px solid #E6E2D8}
.cw .bar i{width:22px;height:22px;border-radius:50%;display:block}
.cw .bar .ttl{flex:1;text-align:center;margin-right:96px;font:600 32px/1 -apple-system,sans-serif;color:#6F6B62}
.cw .url{flex:1;margin:0 10px 0 18px;height:46px;border-radius:23px;background:#fff;display:flex;align-items:center;padding:0 22px;font:500 28px/1 -apple-system,sans-serif;color:#6F6B62}
.cw .greet{position:absolute;left:0;right:0;display:flex;align-items:center;justify-content:center;gap:22px;font:400 60px/1.1 Georgia,"Times New Roman",serif;color:#2B2A27}
.cw .greet .sp{width:70px;height:70px;flex:none}
.cw .box{position:absolute;left:40px;right:40px;border-radius:30px;background:#fff;box-shadow:0 0 0 2px #E3DFD5,0 10px 28px rgba(31,30,29,.07);padding:34px 38px 0}
.cw .in{min-height:120px;font:600 54px/1.25 "SF Mono","JetBrains Mono",Menlo,monospace;color:#1F1E1D;word-break:break-word}
.cw .in .ph{color:#A8A398;font:500 48px/1.25 -apple-system,sans-serif}
.cw .in .car{display:inline-block;width:5px;height:58px;background:#D97757;vertical-align:-8px;margin-left:4px}
.cw .row{height:110px;display:flex;align-items:center;gap:18px}
.cw .row .plus{width:66px;height:66px;border-radius:18px;box-shadow:0 0 0 2px #E3DFD5;display:flex;align-items:center;justify-content:center;font:300 52px/1 -apple-system,sans-serif;color:#6F6B62}
.cw .row .mdl{margin-left:auto;font:600 32px/1 -apple-system,sans-serif;color:#6F6B62}
.cw .row .go{width:78px;height:78px;border-radius:20px;background:#D97757;display:flex;align-items:center;justify-content:center;opacity:.45}
.cw .msg{position:absolute;right:40px;max-width:800px;padding:26px 34px;border-radius:28px;background:#F0EEE6;font:600 50px/1.25 "SF Mono","JetBrains Mono",Menlo,monospace;color:#1F1E1D;opacity:0}
.cw .rep{position:absolute;left:40px;right:40px;display:flex;align-items:flex-start;gap:22px;font:500 46px/1.3 -apple-system,sans-serif;color:#2B2A27;opacity:0}
.cw .rep .sp{width:60px;height:60px;flex:none}`;
  const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
  const mk = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };

  window.CLAUDE = {
    SPARK,
    window(parent, o = {}) {
      const x = o.x ?? 40, y = o.y ?? 120, w = o.w ?? 1000, h = o.h ?? 760, web = o.mode === "web";
      const root = mk("div", "cw"); Object.assign(root.style, { left: x + "px", top: y + "px", width: w + "px", height: h + "px" });
      const bar = mk("div", "bar", '<i style="background:#FF5F57"></i><i style="background:#FEBC2E"></i><i style="background:#28C840"></i>' +
        (web ? '<div class="url">claude.ai/new</div>' : `<div class="ttl">${o.title ?? "Claude"}</div>`));
      const greet = mk("div", "greet", `<span class="sp">${SPARK}</span><span>${o.greet ?? "How can I help you today?"}</span>`);
      greet.style.top = Math.round(h * 0.22) + "px";
      const box = mk("div", "box"); box.style.top = Math.round(h * 0.42) + "px";
      const input = mk("div", "in", `<span class="ph">${o.placeholder ?? "Type / for commands"}</span><span class="t"></span><span class="car"></span>`);
      const row = mk("div", "row", `<div class="plus">+</div><div class="mdl">${o.model ?? "Claude"}</div>`);
      const go = mk("div", "go", '<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg>');
      row.appendChild(go); box.append(input, row);
      const msg = mk("div", "msg"); const rep = mk("div", "rep", `<span class="sp">${SPARK}</span><span class="rt"></span>`);
      root.append(bar, greet, box, msg, rep); parent.appendChild(root);
      const car = input.querySelector(".car"), ph = input.querySelector(".ph"), t = input.querySelector(".t");
      SC.tl.to(car, { opacity: 0, duration: 0.14, repeat: 40, yoyo: true, ease: "steps(1)" }, 0);
      let typed = "";
      const api = {
        root, input, sendBtn: go,
        /* type the command letter by letter with the keyboard sound; returns the time typing ends */
        type(text, at, k = {}) {
          typed += text;
          SC.tl.set(ph, { display: "none" }, at);
          SC.tl.to(go, { opacity: 1, duration: 0.2 }, at + 0.1);
          const part = document.createElement("span"); t.appendChild(part);    // each call types on after the last one
          return SC.type(part, text, at, k.cps ?? 16);
        },
        /* press send: the button squashes with a click, the text moves up into a sent bubble, the box empties */
        send(at) {
          SC.tl.to(go, { scale: 0.86, duration: 0.07 }, at).to(go, { scale: 1, duration: 0.25, ease: "back.out(3)" }, at + 0.07);
          SC.sfx("ux-soft-press", at, -8); SC.sfx("ux-soft-release", at + 0.08, -10); SC.sfx("wz-whoosh-medium-soft", at + 0.1, -12);
          msg.textContent = typed;
          SC.tl.set(msg, { top: Math.round(h * 0.15) + "px" }, at);
          SC.tl.to(greet, { opacity: 0, duration: 0.12 }, at);
          SC.tl.set(t, { display: "none" }, at + 0.04); SC.tl.set(ph, { display: "inline" }, at + 0.04); SC.tl.to(go, { opacity: 0.45, duration: 0.2 }, at + 0.04);
          SC.tl.fromTo(msg, { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: 0.4, ease: "power3.out", immediateRender: false }, at + 0.06);
          return at + 0.55;
        },
        /* Claude's reply line under the sent message; working: true spins the spark like Claude thinking */
        reply(text, at, k = {}) {
          rep.querySelector(".rt").textContent = text;
          rep.style.top = Math.round(h * 0.42) + 40 + "px";
          SC.tl.fromTo(rep, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.35, ease: "power2.out", immediateRender: false }, at);
          if (k.working) SC.tl.to(rep.querySelector(".sp"), { rotation: 360, duration: 1.6, repeat: 3, ease: "none", transformOrigin: "50% 50%" }, at);
          return at + 0.35;
        },
      };
      return api;
    },
  };
})();
