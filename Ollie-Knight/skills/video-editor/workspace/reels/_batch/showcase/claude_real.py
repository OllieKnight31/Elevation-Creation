"""claude_real.py: record REAL claude.ai in Google Chrome for a reel (2026-12-03). Replaces the drawn claude.js window.

  python3 showcase/claude_real.py login                       # once: a Chrome window opens, Ollie logs in to claude.ai himself
  python3 showcase/claude_real.py check                       # prints LOGGED IN or LOGGED OUT
  python3 showcase/claude_real.py run --prompt "the exact words he says to type" --out caps/NN/real/claude_3
        [--desktop]          1440 x 900 landscape (the desktop look); default is a 1080 x 1920 portrait phone sized window
        [--reply-wait 120]   seconds to wait for the reply to finish
        [--cps 14]           typing speed, letters a second (real, visible typing)
        [--no-send]          type only (for "paste this into Claude" shots)
        [--url URL]          start somewhere else on claude.ai (a project, claude.ai/code) instead of a new chat

Writes <out>.mp4 (the whole real session), <out>.png (the finished reply), <out>.json (prompt, reply text, url, time, size,
blurred items). Chat history in the sidebar, his name, email and avatar are blurred in the page before recording starts.
The profile is a separate Chrome profile (reels/_batch/state/claude-profile, or CLAUDE_REAL_PROFILE), never his main Chrome, and no password is ever typed
by this script. The prompt is Ollie's own script line, never text taken from a stranger's repo.
"""
import argparse, json, os, shutil, subprocess, sys, tempfile, time
from pathlib import Path

HOME = Path.home()
_B = Path(__file__).resolve().parent.parent            # reels/_batch
# a separate Chrome profile kept inside the workspace (log in to claude.ai once with --login); override: CLAUDE_REAL_PROFILE
PROFILE = Path(os.environ.get("CLAUDE_REAL_PROFILE") or _B / "state/claude-profile")
# a Python that has playwright: CLAUDE_REAL_PY, else the pipeline Python (doctor.sh --fix installs playwright there)
VENV_PY = Path(os.environ.get("CLAUDE_REAL_PY") or _B / ".venv-upgrade/bin/python")
try:
    from playwright.sync_api import sync_playwright
except ImportError:  # this python has no playwright; rerun under the one that does
    if VENV_PY.exists() and Path(sys.executable).resolve() != VENV_PY.resolve():
        os.execv(str(VENV_PY), [str(VENV_PY), *sys.argv])
    raise SystemExit("playwright is missing: run ./doctor.sh --fix (installs it into the pipeline Python), or set CLAUDE_REAL_PY to a Python that has it")

BLUR_NAMES = [s for s in os.environ.get("CLAUDE_REAL_BLUR", "Oliver,Ollie,Knight,ollieknight").split(",") if s]
PRIVACY_JS = r"""
(names) => {
  const st = document.getElementById('__reel_privacy') || Object.assign(document.createElement('style'), {id: '__reel_privacy'});
  st.textContent = `
    nav a[href*="/chat/"], nav a[href*="/project/"], [data-testid*="recents"] a, [data-testid="user-menu-button"],
    [data-testid*="avatar"], img[alt*="avatar" i] { filter: blur(7px) !important; }
  `;
  document.head.appendChild(st);
  const hit = [];
  const re = new RegExp(names.map(n => n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + '|[\\w.+-]+@[\\w-]+\\.[\\w.]+', 'i');
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (w.nextNode()) {
    const n = w.currentNode;
    if (n.parentElement && re.test(n.textContent) && !n.parentElement.closest('[contenteditable]')) {
      n.parentElement.style.filter = 'blur(7px)'; hit.push(n.textContent.trim().slice(0, 40));
    }
  }
  return hit;
}
"""
INPUT = 'div[contenteditable="true"]'


def ctx_for(p, size, record_dir=None, headless=False):
    PROFILE.mkdir(parents=True, exist_ok=True)
    kw = dict(channel="chrome", headless=headless, viewport=size, device_scale_factor=2, locale="en-GB",
              timezone_id="Europe/London", color_scheme="light",
              # 2026-12-04: Cloudflare looped Ollie's login on the automation flags; launch it like a normal Chrome
              args=["--lang=en-GB", "--disable-blink-features=AutomationControlled"],
              ignore_default_args=["--enable-automation", "--no-sandbox"])
    if record_dir: kw.update(record_video_dir=str(record_dir), record_video_size=size)
    ctx = p.chromium.launch_persistent_context(str(PROFILE), **kw)
    ctx.add_init_script("Object.defineProperty(navigator,'webdriver',{get:()=>undefined})")
    return ctx


def logged_in(page):
    try: page.wait_for_selector(INPUT, timeout=20000); return True
    except Exception: return False


def login(_):
    with sync_playwright() as p:
        ctx = ctx_for(p, {"width": 1280, "height": 860})
        page = ctx.pages[0] if ctx.pages else ctx.new_page()
        page.goto("https://claude.ai/login")
        end = time.time() + 900
        while time.time() < end:
            if "/login" not in page.url and page.locator(INPUT).count(): break
            time.sleep(2)
        ok = page.locator(INPUT).count() > 0
        ctx.close()
    print("LOGGED IN" if ok else "timed out waiting for the claude.ai login")


def check(_):
    with sync_playwright() as p:
        ctx = ctx_for(p, {"width": 1280, "height": 860}, headless=False)
        page = ctx.pages[0] if ctx.pages else ctx.new_page()
        page.goto("https://claude.ai/new", wait_until="domcontentloaded")
        ok = logged_in(page)
        ctx.close()
    print("LOGGED IN" if ok else "LOGGED OUT: run  python3 showcase/claude_real.py login")
    sys.exit(0 if ok else 1)


def run(a):
    out = Path(a.out).resolve(); out.parent.mkdir(parents=True, exist_ok=True)
    full = {"width": 1440, "height": 900} if a.desktop else {"width": 1080, "height": 1920}
    size = {"width": full["width"] // 2, "height": full["height"] // 2} if not a.desktop else {"width": 1440, "height": 900}
    tmp = Path(tempfile.mkdtemp(dir=out.parent))
    info = {"prompt": a.prompt, "date": time.strftime("%Y-%m-%d %H:%M"), "source": "real claude.ai, recorded in Google Chrome",
            "size": full, "sent": not a.no_send}
    with sync_playwright() as p:
        ctx = ctx_for(p, size, record_dir=tmp)
        page = ctx.pages[0] if ctx.pages else ctx.new_page()
        page.goto(a.url or "https://claude.ai/new", wait_until="domcontentloaded")
        if not logged_in(page):
            ctx.close(); shutil.rmtree(tmp, ignore_errors=True)
            raise SystemExit("LOGGED OUT of claude.ai: run  python3 showcase/claude_real.py login  (Ollie logs in himself)")
        page.wait_for_timeout(1500)
        info["blurred"] = page.evaluate(PRIVACY_JS, BLUR_NAMES)
        box = page.locator(INPUT).first
        box.click(); page.wait_for_timeout(700)
        page.keyboard.type(a.prompt, delay=int(1000 / max(a.cps, 1)))
        page.wait_for_timeout(900)
        reply = ""
        if not a.no_send:
            page.keyboard.press("Enter")
            last, stable, end = "", 0, time.time() + a.reply_wait
            page.wait_for_timeout(2500)
            while time.time() < end:
                page.evaluate(PRIVACY_JS, BLUR_NAMES)
                txt = page.evaluate("() => { const m = [...document.querySelectorAll('.font-claude-response, [data-is-streaming], .font-claude-message')]; return m.length ? m[m.length-1].innerText : (document.querySelector('main')||document.body).innerText }")
                streaming = page.locator('[data-is-streaming="true"], button[aria-label*="Stop" i]').count() > 0
                stable = stable + 1 if (txt == last and not streaming) else 0
                last = txt
                if stable >= 4: break
                page.wait_for_timeout(1000)
            reply = last
            page.wait_for_timeout(1200)
        info["reply"] = reply[:6000]
        info["url"] = page.url.split("?")[0]
        page.screenshot(path=str(out) + ".png")
        ctx.close()
    vids = list(tmp.glob("*.webm"))
    if vids:
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(vids[0]), "-vf",
                        f"scale={full['width']}:{full['height']}:flags=lanczos", "-c:v", "libx264", "-crf", "16",
                        "-pix_fmt", "yuv420p", "-r", "30", "-movflags", "+faststart", str(out) + ".mp4"], check=True)
    shutil.rmtree(tmp, ignore_errors=True)
    (Path(str(out) + ".json")).write_text(json.dumps(info, indent=1))
    print(json.dumps({"mp4": str(out) + ".mp4" if vids else None, "png": str(out) + ".png", "reply_chars": len(reply)}))


if __name__ == "__main__":
    ap = argparse.ArgumentParser(); sp = ap.add_subparsers(dest="cmd", required=True)
    sp.add_parser("login"); sp.add_parser("check")
    r = sp.add_parser("run"); r.add_argument("--prompt", required=True); r.add_argument("--out", required=True)
    r.add_argument("--desktop", action="store_true"); r.add_argument("--reply-wait", type=int, default=120)
    r.add_argument("--cps", type=float, default=14); r.add_argument("--no-send", action="store_true"); r.add_argument("--url")
    a = ap.parse_args()
    {"login": login, "check": check, "run": run}[a.cmd](a)
