#!/usr/bin/env python3
"""Instagram Reels publisher and local scheduler for the video-editor skill.

Stdlib only. Two login paths (see SETUP.md):
  facebook  : Facebook Login for Business. Page-linked IG professional account.
              graph.facebook.com + rupload.facebook.com. Local file upload works (resumable).
  instagram : Instagram API with Instagram Login (Business Login for Instagram).
              graph.instagram.com. Meta only documents resumable upload for the facebook path,
              so this path tries it and, if Meta refuses, needs --video-url (a public https URL).

Commands
  ig.py check                         read-only: token, scopes, account, publishing limit
  ig.py refresh                       refresh the long-lived token and save it
  ig.py exchange [--login facebook|instagram] [--page NAME]
                                      read a short-lived token on stdin, make it long-lived, save everything
  ig.py save KEY                      read one value on stdin (e.g. pbpaste) and save it to the env files
  ig.py post <mp4> --caption-file f [--cover jpg|url] [--thumb-offset ms] [--at "YYYY-MM-DD HH:MM"] [--dry-run]
  ig.py schedule add <mp4> --caption-file f --at "YYYY-MM-DD HH:MM" [--cover ...]
  ig.py schedule list | remove <id> | retry <id> | run [--dry-run]

Settings (env, then instagram/.env, then the optional shared env file named by VEDIT_HOME_ENV):
  META_IG_ACCESS_TOKEN, META_IG_USER_ID, META_APP_ID, META_APP_SECRET,
  META_IG_LOGIN (facebook|instagram, default: guessed from token prefix EAA / IG),
  META_GRAPH_VERSION (default v27.0), IG_SCHEDULER_ENABLED (1/0, default 1),
  IG_QUEUE (path, default instagram/queue.json), IG_LOG_DIR (default ~/Library/Logs/ig-scheduler)
Tokens are never printed.
"""
from __future__ import annotations

import argparse
import datetime as dt
import fcntl
import json
import os
import re
import shutil
import subprocess
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
import uuid
from pathlib import Path

HERE = Path(__file__).resolve().parent
HOME_ENV = Path(os.environ.get("VEDIT_HOME_ENV") or HERE / ".no-shared-env")   # optional shared env file; default is instagram/.env only
REPO_ENV = HERE / ".env"
KEYS = ("META_IG_ACCESS_TOKEN", "META_IG_USER_ID", "META_APP_ID", "META_APP_SECRET")
PLACEHOLDER = re.compile(r"(?i)your|xxx|placeholder|todo|changeme|<")
RETRY_MINUTES = [5, 15, 45, 120]          # waits between attempts; then the post is marked failed
LATE_LIMIT = dt.timedelta(hours=6)        # due longer ago than this (Mac asleep) = "missed", never auto posted


# ---------------------------------------------------------------- settings
def _read_env_file(p: Path) -> dict:
    out = {}
    if not p.exists():
        return out
    for line in p.read_text().splitlines():
        m = re.match(r"^\s*(?:export\s+)?([A-Z0-9_]+)\s*=\s*(.*)$", line)
        if m:
            out[m.group(1)] = m.group(2).strip().strip("'\"")
    return out


def settings() -> dict:
    s = {}
    for src in (_read_env_file(HOME_ENV), _read_env_file(REPO_ENV), dict(os.environ)):
        for k, v in src.items():
            if v and not PLACEHOLDER.search(v):
                s[k] = v
    s.setdefault("META_GRAPH_VERSION", "v27.0")
    tok = s.get("META_IG_ACCESS_TOKEN", "")
    if "META_IG_LOGIN" not in s:
        s["META_IG_LOGIN"] = "instagram" if tok.startswith("IG") else "facebook"
    return s


def write_env(updates: dict, target: Path | None = None) -> list[Path]:
    """Upsert KEY=value lines. Writes to the shared env file (VEDIT_HOME_ENV) when it exists, always to instagram/.env too."""
    targets = [target] if target else [p for p in (HOME_ENV,) if p.exists()] + [REPO_ENV]
    for p in targets:
        lines = p.read_text().splitlines() if p.exists() else []
        if p.exists():
            bak = p.with_name(p.name + ".bak-1118")
            if not bak.exists():
                shutil.copy2(p, bak)
        seen = set()
        for i, line in enumerate(lines):
            m = re.match(r"^\s*(?:export\s+)?([A-Z0-9_]+)\s*=", line)
            if m and m.group(1) in updates:
                lines[i] = f"{m.group(1)}={updates[m.group(1)]}"
                seen.add(m.group(1))
        missing = [k for k in updates if k not in seen]
        if missing:
            if lines and lines[-1].strip():
                lines.append("")
            if p == HOME_ENV and not any("Instagram publishing (ig.py)" in l for l in lines):
                lines.append("# Instagram publishing (ig.py, reels/_batch/instagram)")
            lines += [f"{k}={updates[k]}" for k in missing]
        tmp = p.with_name(p.name + ".tmp")
        tmp.write_text("\n".join(lines) + "\n")
        os.chmod(tmp, 0o600)
        tmp.replace(p)
    return targets


# ---------------------------------------------------------------- logging
def log_dir(s: dict) -> Path:
    d = Path(s.get("IG_LOG_DIR", Path.home() / "Library/Logs/ig-scheduler"))
    d.mkdir(parents=True, exist_ok=True)
    return d


def log(s: dict, *msg):
    line = f"{dt.datetime.now().astimezone().isoformat(timespec='seconds')} " + " ".join(str(m) for m in msg)
    print(line, flush=True)
    try:
        with open(log_dir(s) / "ig.log", "a") as f:
            f.write(line + "\n")
    except OSError:
        pass


# ---------------------------------------------------------------- Graph client
class GraphError(Exception):
    def __init__(self, msg, code=None, retriable=None, payload=None):
        super().__init__(msg)
        self.code, self.retriable, self.payload = code, retriable, payload


class Graph:
    def __init__(self, s: dict):
        self.s = s
        self.login = s["META_IG_LOGIN"]
        self.ver = s["META_GRAPH_VERSION"]
        self.token = s.get("META_IG_ACCESS_TOKEN", "")
        self.ig_id = s.get("META_IG_USER_ID", "")
        host = "graph.instagram.com" if self.login == "instagram" else "graph.facebook.com"
        self.base = f"https://{host}/{self.ver}"

    def _req(self, method, url, params=None, data=None, headers=None, timeout=120):
        params = dict(params or {})
        if url.startswith(self.base) and "access_token" not in params and not (headers or {}).get("Authorization"):
            params["access_token"] = self.token
        if params:
            url += ("&" if "?" in url else "?") + urllib.parse.urlencode(params)
        req = urllib.request.Request(url, data=data, method=method, headers=headers or {})
        try:
            with urllib.request.urlopen(req, timeout=timeout) as r:
                return json.loads(r.read() or b"{}")
        except urllib.error.HTTPError as e:
            body = e.read().decode(errors="replace")
            try:
                err = json.loads(body)
            except ValueError:
                err = {"raw": body[:300]}
            inner = err.get("error") or err.get("debug_info") or err
            msg = inner.get("message") or inner.get("error_user_msg") or str(inner)[:300]
            transient = e.code >= 500 or inner.get("is_transient") or inner.get("retriable") or inner.get("code") in (1, 2, 4, 17, 32, 613)
            raise GraphError(f"HTTP {e.code}: {msg}", code=inner.get("code"), retriable=bool(transient), payload=err) from None
        except (urllib.error.URLError, TimeoutError) as e:
            raise GraphError(f"network: {e}", retriable=True) from None

    def get(self, path, **params):
        return self._req("GET", f"{self.base}/{path.lstrip('/')}", params)

    def post(self, path, **params):
        return self._req("POST", f"{self.base}/{path.lstrip('/')}", params, data=b"")

    # ---- publishing primitives (the queue only ever calls these through publish_reel)
    def create_reel_container(self, caption, video_url=None, cover_url=None, thumb_offset=None, share_to_feed=True, trial=None):
        p = {"media_type": "REELS", "caption": caption, "share_to_feed": "true" if share_to_feed else "false"}
        if trial:  # trial reel: shown to non-followers first; MANUAL = Ollie graduates it in the app, SS_PERFORMANCE = Instagram does
            p["trial_params"] = json.dumps({"graduation_strategy": trial})
        if video_url:
            p["video_url"] = video_url
        else:
            p["upload_type"] = "resumable"
        if cover_url:
            p["cover_url"] = cover_url
        elif thumb_offset is not None:
            p["thumb_offset"] = str(int(thumb_offset))
        return self.post(f"{self.ig_id}/media", **p)  # {"id", "uri"?}

    def upload_file(self, container_id, uri, mp4: Path):
        url = uri or f"https://rupload.facebook.com/ig-api-upload/{self.ver}/{container_id}"
        size = mp4.stat().st_size
        with open(mp4, "rb") as f:
            res = self._req("POST", url, data=f, timeout=900, headers={
                "Authorization": f"OAuth {self.token}", "offset": "0", "file_size": str(size),
                "Content-Length": str(size), "Content-Type": "application/octet-stream"})
        if not res.get("success"):
            raise GraphError(f"upload refused: {res}", retriable=True)
        return res

    def container_status(self, container_id):
        return self.get(container_id, fields="status_code,status")

    def publish(self, container_id):
        return self.post(f"{self.ig_id}/media_publish", creation_id=container_id)

    def publishing_limit(self):
        r = self.get(f"{self.ig_id}/content_publishing_limit", fields="config,quota_usage")
        d = (r.get("data") or [{}])[0]
        return int(d.get("quota_usage", 0)), int((d.get("config") or {}).get("quota_total", 100))

    def permalink(self, media_id):
        try:
            return self.get(media_id, fields="permalink").get("permalink")
        except GraphError:
            return None


# ---------------------------------------------------------------- video checks
def probe(mp4: Path) -> list[str]:
    """Problems against Meta's Reels specs. Empty list = fine."""
    probs = []
    if not mp4.exists():
        return [f"file not found: {mp4}"]
    if mp4.stat().st_size > 300 * 1024 * 1024:
        probs.append("larger than 300 MB")
    try:
        out = subprocess.run(["ffprobe", "-v", "error", "-show_entries",
                              "format=duration:stream=codec_type,codec_name,width,height,r_frame_rate,sample_rate",
                              "-of", "json", str(mp4)], capture_output=True, text=True, timeout=60).stdout
        info = json.loads(out)
        dur = float(info["format"]["duration"])
        if not 3 <= dur <= 900:
            probs.append(f"duration {dur:.1f}s is outside 3s to 15 min")
        for st in info.get("streams", []):
            if st["codec_type"] == "video":
                if st["codec_name"] not in ("h264", "hevc"):
                    probs.append(f"video codec {st['codec_name']} (needs h264 or hevc)")
                if int(st.get("width", 0)) > 1920:
                    probs.append("wider than 1920 px")
                n, d = (st.get("r_frame_rate") or "30/1").split("/")
                fps = float(n) / float(d or 1)
                if not 23 <= fps <= 60.5:
                    probs.append(f"frame rate {fps:.2f} outside 23 to 60")
            if st["codec_type"] == "audio":
                if st["codec_name"] != "aac":
                    probs.append(f"audio codec {st['codec_name']} (needs aac)")
                if int(st.get("sample_rate", 0)) > 48000:
                    probs.append("audio sample rate above 48 kHz")
    except Exception:  # ffprobe missing or odd output: do not block, Meta validates too
        pass
    # moov atom must come before mdat (faststart)
    try:
        with open(mp4, "rb") as f:
            order = []
            while len(order) < 8:
                hdr = f.read(8)
                if len(hdr) < 8:
                    break
                size, typ = int.from_bytes(hdr[:4], "big"), hdr[4:].decode("latin1")
                order.append(typ)
                if size == 1:
                    size = int.from_bytes(f.read(8), "big") - 8
                if size < 8:
                    break
                f.seek(size - 8, 1)
            if "mdat" in order and "moov" in order and order.index("mdat") < order.index("moov"):
                probs.append("moov atom after mdat (fix: ffmpeg -i in.mp4 -c copy -movflags +faststart out.mp4)")
    except OSError:
        pass
    return probs


# ---------------------------------------------------------------- publish flow
def publish_reel(g, mp4: Path, caption: str, cover=None, thumb_offset=None, video_url=None, trial=None,
                 state: dict | None = None, poll_every=10, poll_max=900, sleep=time.sleep, say=print):
    """Create container, upload, poll, publish. `state` (a queue item) records progress so a retry
    reuses a container that already finished uploading instead of uploading twice. Returns media id."""
    state = state if state is not None else {}
    cover_url = cover if cover and str(cover).startswith("http") else None
    if cover and not cover_url:
        say("cover is a local file: the Graph API only takes cover_url (public URL). Using thumb_offset instead; "
            "cover_styled.sh already puts the cover in the first frames, so offset 0 shows it.")
        thumb_offset = 0 if thumb_offset is None else thumb_offset
    cid = state.get("container_id")
    if cid and state.get("container_created") and \
            time.time() - state["container_created"] > 23 * 3600:
        cid = None  # containers expire after 24 h
    if cid:
        st = g.container_status(cid).get("status_code")
        if st in ("ERROR", "EXPIRED"):
            cid = None
        elif st == "PUBLISHED":
            raise GraphError("container already PUBLISHED; check Instagram before posting again", retriable=False)
    if not cid:
        c = g.create_reel_container(caption, video_url=video_url, cover_url=cover_url, thumb_offset=thumb_offset, trial=trial)
        cid = c["id"]
        state.update(container_id=cid, container_created=time.time(), uploaded=False)
        say(f"container {cid} created")
        if not video_url:
            g.upload_file(cid, c.get("uri"), mp4)
            state["uploaded"] = True
            say("upload done")
    waited = 0
    while True:
        st = g.container_status(cid)
        code = st.get("status_code")
        if code == "FINISHED":
            break
        if code in ("ERROR", "EXPIRED"):
            state.pop("container_id", None)
            raise GraphError(f"container {code}: {st.get('status', '')}", retriable=code == "EXPIRED")
        if waited >= poll_max:
            raise GraphError(f"container still {code} after {poll_max}s", retriable=True)
        sleep(poll_every)
        waited += poll_every
    used, total = g.publishing_limit()
    if used >= total:
        raise GraphError(f"publishing limit reached ({used}/{total} in 24 h)", retriable=True)
    media_id = g.publish(cid)["id"]
    state["media_id"] = media_id
    return media_id


# ---------------------------------------------------------------- queue
def tz():
    """Posting times are UK time by default. This Mac's clock is set to Asia/Hong_Kong (checked
    2026-11-18), so never rely on the system zone. Override with IG_TZ."""
    from zoneinfo import ZoneInfo
    return ZoneInfo(os.environ.get("IG_TZ") or _read_env_file(REPO_ENV).get("IG_TZ") or "Europe/London")


def parse_at(text: str) -> dt.datetime:
    t = dt.datetime.strptime(text.strip(), "%Y-%m-%d %H:%M")
    return t.replace(tzinfo=tz())  # stored with offset; comparisons are zone safe


class Queue:
    def __init__(self, path: Path):
        self.path = Path(path)
        self.lock_path = self.path.with_suffix(".lock")

    def load(self) -> list:
        try:
            return json.loads(self.path.read_text())
        except (FileNotFoundError, ValueError):
            return []

    def save(self, items):
        tmp = self.path.with_suffix(".tmp")
        tmp.write_text(json.dumps(items, indent=2))
        tmp.replace(self.path)

    def add(self, mp4, caption_file, at: dt.datetime, cover=None, thumb_offset=None, video_url=None) -> dict:
        items = self.load()
        item = {"id": uuid.uuid4().hex[:8], "mp4": str(Path(mp4).resolve()),
                "caption_file": str(Path(caption_file).resolve()), "cover": cover,
                "thumb_offset": thumb_offset, "video_url": video_url, "at": at.isoformat(),
                "status": "pending", "attempts": 0, "next_try": None, "last_error": None,
                "created": dt.datetime.now().astimezone().isoformat(timespec="seconds")}
        items.append(item)
        self.save(items)
        return item


def tick(queue: Queue, publisher, now: dt.datetime | None = None, say=print) -> list:
    """One scheduler pass. `publisher(item) -> media_id` raises GraphError on failure.
    Returns the ids it tried. Holds a file lock so two ticks never overlap."""
    now = now or dt.datetime.now().astimezone()
    tried = []
    with open(queue.lock_path, "w") as lf:
        try:
            fcntl.flock(lf, fcntl.LOCK_EX | fcntl.LOCK_NB)
        except BlockingIOError:
            say("another tick is running; skipping")
            return tried
        items = queue.load()
        for it in items:  # a crash mid publish: never resend blindly
            if it["status"] == "publishing":
                it["status"] = "failed"
                it["last_error"] = "scheduler stopped while publishing; check Instagram, then `schedule retry`"
        queue.save(items)
        for it in sorted(items, key=lambda x: x["at"]):
            if it["status"] != "pending":
                continue
            at = dt.datetime.fromisoformat(it["at"])
            if at > now:
                continue
            if it["next_try"] and dt.datetime.fromisoformat(it["next_try"]) > now:
                continue
            if it["attempts"] == 0 and now - at > LATE_LIMIT:
                it["status"] = "missed"
                it["last_error"] = f"due {it['at']} but the Mac was off or asleep; use `schedule retry {it['id']}`"
                queue.save(items)
                say(f"[{it['id']}] missed")
                continue
            it["status"] = "publishing"
            it["attempts"] += 1
            queue.save(items)
            tried.append(it["id"])
            try:
                media_id = publisher(it)
                it.update(status="done", media_id=media_id, last_error=None,
                          published=now.isoformat(timespec="seconds"))
                say(f"[{it['id']}] published media {media_id}")
            except Exception as e:  # noqa: BLE001
                retriable = getattr(e, "retriable", True) is not False
                if retriable and it["attempts"] <= len(RETRY_MINUTES):
                    wait = RETRY_MINUTES[it["attempts"] - 1]
                    it.update(status="pending", last_error=str(e),
                              next_try=(now + dt.timedelta(minutes=wait)).isoformat(timespec="seconds"))
                    say(f"[{it['id']}] attempt {it['attempts']} failed, retry in {wait} min: {e}")
                else:
                    it.update(status="failed", last_error=str(e))
                    say(f"[{it['id']}] FAILED after {it['attempts']} attempts: {e}")
            queue.save(items)
    return tried


# ---------------------------------------------------------------- commands
def need(s, *keys):
    miss = [k for k in keys if not s.get(k)]
    if miss:
        sys.exit(f"missing settings: {', '.join(miss)}. Run the setup in instagram/SETUP.md.")


def cmd_check(s, a):
    need(s, "META_IG_ACCESS_TOKEN")
    g = Graph(s)
    ok = True
    print(f"login path : {g.login} ({g.base})")
    if g.login == "facebook" and s.get("META_APP_ID") and s.get("META_APP_SECRET"):
        d = g._req("GET", f"https://graph.facebook.com/{g.ver}/debug_token",
                   {"input_token": g.token, "access_token": f"{s['META_APP_ID']}|{s['META_APP_SECRET']}"}).get("data", {})
        exp = d.get("expires_at") or 0
        print(f"token      : valid={d.get('is_valid')} type={d.get('type')} app={d.get('application')}")
        print(f"expires    : {'never' if not exp else dt.datetime.fromtimestamp(exp).isoformat()}")
        scopes = set(d.get("scopes", []))
        print(f"scopes     : {', '.join(sorted(scopes)) or '(none)'}")
        want = {"instagram_basic", "instagram_content_publish", "pages_show_list", "pages_read_engagement"}
        if want - scopes:
            ok = False
            print(f"MISSING    : {', '.join(sorted(want - scopes))}")
        ok = ok and bool(d.get("is_valid"))
    if g.login == "instagram":
        me = g.get("me", fields="user_id,username,account_type")
        print(f"token      : valid (me = @{me.get('username')}, {me.get('account_type')})")
        print("scopes     : not exposed by graph.instagram.com; publishing calls will fail loudly if "
              "instagram_business_content_publish is missing")
        issued = s.get("META_IG_TOKEN_SAVED")
        if issued:
            exp = dt.datetime.fromisoformat(issued) + dt.timedelta(days=60)
            print(f"expires    : about {exp.date()} (60 days from last save; run `ig.py refresh` weekly)")
        if not s.get("META_IG_USER_ID"):
            print(f"note       : META_IG_USER_ID not set; this account's id is {me.get('user_id')}")
    if s.get("META_IG_USER_ID"):
        acc = g.get(s["META_IG_USER_ID"], fields="username,name,media_count")
        print(f"account    : @{acc.get('username')} ({acc.get('media_count')} posts)")
        used, total = g.publishing_limit()
        print(f"publishing : {used}/{total} API posts used in the last 24 h")
    else:
        ok = False
        print("account    : META_IG_USER_ID not set")
    print("RESULT     :", "OK" if ok else "NOT READY")
    return 0 if ok else 1


def cmd_refresh(s, a):
    need(s, "META_IG_ACCESS_TOKEN")
    g = Graph(s)
    now = dt.datetime.now().astimezone().isoformat(timespec="seconds")
    if g.login == "instagram":
        r = g._req("GET", "https://graph.instagram.com/refresh_access_token",
                   {"grant_type": "ig_refresh_token", "access_token": g.token})
        write_env({"META_IG_ACCESS_TOKEN": r["access_token"], "META_IG_TOKEN_SAVED": now})
        log(s, f"token refreshed, valid {int(r.get('expires_in', 0)) // 86400} days")
        return 0
    need(s, "META_APP_ID", "META_APP_SECRET")
    d = g._req("GET", f"https://graph.facebook.com/{g.ver}/debug_token",
               {"input_token": g.token, "access_token": f"{s['META_APP_ID']}|{s['META_APP_SECRET']}"}).get("data", {})
    if d.get("type") == "PAGE" and not d.get("expires_at"):
        print("Page token does not expire; nothing to refresh.")
        return 0
    r = g._req("GET", f"https://graph.facebook.com/{g.ver}/oauth/access_token",
               {"grant_type": "fb_exchange_token", "client_id": s["META_APP_ID"],
                "client_secret": s["META_APP_SECRET"], "fb_exchange_token": g.token})
    write_env({"META_IG_ACCESS_TOKEN": r["access_token"], "META_IG_TOKEN_SAVED": now})
    log(s, "token re-exchanged (facebook path)")
    return 0


def cmd_exchange(s, a):
    """Setup helper: short-lived token on stdin -> long-lived token, IG user id, saved to env files."""
    tok = sys.stdin.readline().strip()
    if not tok:
        sys.exit("paste the short-lived token on stdin")
    login = a.login or ("instagram" if tok.startswith("IG") else "facebook")
    ver = s["META_GRAPH_VERSION"]
    g = Graph({**s, "META_IG_LOGIN": login, "META_IG_ACCESS_TOKEN": tok})
    now = dt.datetime.now().astimezone().isoformat(timespec="seconds")
    need(s, "META_APP_SECRET")
    if login == "instagram":
        r = g._req("GET", "https://graph.instagram.com/access_token",
                   {"grant_type": "ig_exchange_token", "client_secret": s["META_APP_SECRET"], "access_token": tok})
        long_tok = r["access_token"]
        me = g._req("GET", f"https://graph.instagram.com/{ver}/me",
                    {"fields": "user_id,username", "access_token": long_tok})
        ig_id, who = me["user_id"], me.get("username")
    else:
        need(s, "META_APP_ID")
        r = g._req("GET", f"https://graph.facebook.com/{ver}/oauth/access_token",
                   {"grant_type": "fb_exchange_token", "client_id": s["META_APP_ID"],
                    "client_secret": s["META_APP_SECRET"], "fb_exchange_token": tok})
        user_tok = r["access_token"]
        pages = g._req("GET", f"https://graph.facebook.com/{ver}/me/accounts",
                       {"fields": "name,access_token,instagram_business_account{id,username}",
                        "access_token": user_tok}).get("data", [])
        pages = [p for p in pages if p.get("instagram_business_account")]
        if a.page:
            pages = [p for p in pages if a.page.lower() in p["name"].lower()]
        if len(pages) != 1:
            names = [f"{p['name']} -> @{p['instagram_business_account'].get('username')}" for p in pages]
            sys.exit(f"found {len(pages)} Pages with a linked Instagram account: {names}. Re-run with --page NAME.")
        long_tok = pages[0]["access_token"]  # Page token from a long-lived user token: no expiry
        ig_id = pages[0]["instagram_business_account"]["id"]
        who = pages[0]["instagram_business_account"].get("username")
    upd = {"META_IG_ACCESS_TOKEN": long_tok, "META_IG_USER_ID": ig_id, "META_IG_LOGIN": login,
           "META_IG_TOKEN_SAVED": now}
    for k in ("META_APP_ID", "META_APP_SECRET"):
        if s.get(k):
            upd[k] = s[k]
    paths = write_env(upd)
    print(f"saved token for @{who} (IG user id {ig_id}) to: {', '.join(str(p) for p in paths)}")
    return 0


def cmd_save(s, a):
    """Setup helper: `pbpaste | ig.py save META_APP_SECRET` so secrets never pass through chat."""
    if a.key not in KEYS + ("META_IG_LOGIN",):
        sys.exit(f"only {', '.join(KEYS)} or META_IG_LOGIN")
    val = sys.stdin.readline().strip()
    if not val or PLACEHOLDER.search(val):
        sys.exit("nothing usable on stdin")
    paths = write_env({a.key: val})
    print(f"saved {a.key} ({len(val)} chars) to: {', '.join(str(p) for p in paths)}")
    return 0


def caption_text(path) -> str:
    t = Path(path).read_text().strip()
    t = t.replace("—", ",").replace("–", ",")
    if len(t) > 2200:
        sys.exit(f"caption is {len(t)} characters; Instagram allows 2,200")
    if t.count("#") > 30:
        sys.exit("caption has more than 30 hashtags")
    return t


def _publisher(s):
    def run(item):
        s2 = settings()  # re-read: refresh may have changed the token
        mp4 = Path(item["mp4"])
        probs = [p for p in probe(mp4) if p]
        if probs:
            raise GraphError("video fails Reels specs: " + "; ".join(probs), retriable=False)
        return publish_reel(Graph(s2), mp4, caption_text(item["caption_file"]), cover=item.get("cover"),
                            thumb_offset=item.get("thumb_offset"), video_url=item.get("video_url"),
                            state=item, say=lambda *m: log(s2, f"[{item['id']}]", *m))
    return run


def queue_path(s) -> Path:
    return Path(s.get("IG_QUEUE", HERE / "queue.json"))


def cmd_post(s, a):
    mp4 = Path(a.mp4)
    probs = [p for p in probe(mp4) if p]
    if probs:
        sys.exit("video fails Reels specs:\n  " + "\n  ".join(probs))
    cap = caption_text(a.caption_file)
    if a.at:
        it = Queue(queue_path(s)).add(mp4, a.caption_file, parse_at(a.at), a.cover, a.thumb_offset, a.video_url)
        print(f"queued {it['id']} for {it['at']}")
        return 0
    if a.dry_run:
        print(f"dry run: {mp4.name} passes checks; caption {len(cap)} chars; would post as {s.get('META_IG_LOGIN')}")
        return 0
    need(s, "META_IG_ACCESS_TOKEN", "META_IG_USER_ID")
    item = {"id": "now"}
    mid = publish_reel(Graph(s), mp4, cap, cover=a.cover, thumb_offset=a.thumb_offset, video_url=a.video_url, trial=getattr(a, "trial", None),
                       state=item, say=lambda *m: log(s, *m))
    log(s, f"published {mp4.name} as media {mid} {Graph(s).permalink(mid) or ''}")
    return 0


def cmd_schedule(s, a):
    q = Queue(queue_path(s))
    if a.action == "add":
        if not (a.mp4 and a.caption_file and a.at):
            sys.exit("schedule add <mp4> --caption-file f --at 'YYYY-MM-DD HH:MM'")
        probs = [p for p in probe(Path(a.mp4)) if p]
        if probs:
            sys.exit("video fails Reels specs:\n  " + "\n  ".join(probs))
        caption_text(a.caption_file)
        it = q.add(a.mp4, a.caption_file, parse_at(a.at), a.cover, a.thumb_offset, a.video_url)
        print(f"queued {it['id']} for {it['at']}")
    elif a.action == "list":
        for it in sorted(q.load(), key=lambda x: x["at"]):
            when = dt.datetime.fromisoformat(it["at"]).astimezone(tz()).strftime("%Y-%m-%d %H:%M %Z")
            print(f"{it['id']}  {when}  {it['status']:<10} tries={it['attempts']}  "
                  f"{Path(it['mp4']).name}  {it.get('last_error') or ''}")
    elif a.action in ("remove", "retry"):
        items = q.load()
        hit = [i for i in items if i["id"] == a.mp4]
        if not hit:
            sys.exit(f"no queue item {a.mp4}")
        if a.action == "remove":
            items = [i for i in items if i["id"] != a.mp4]
        else:
            hit[0].update(status="pending", attempts=0, next_try=None,
                          at=dt.datetime.now().astimezone().isoformat(timespec="seconds"))
        q.save(items)
        print(f"{a.action}d {a.mp4}")
    elif a.action == "run":
        if s.get("IG_SCHEDULER_ENABLED", "1") == "0":
            log(s, "IG_SCHEDULER_ENABLED=0, skipping")
            return 0
        pub = (lambda it: f"dry-{it['id']}") if a.dry_run else _publisher(s)
        tick(q, pub, say=lambda *m: log(s, *m))
    return 0


def main(argv=None):
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = p.add_subparsers(dest="cmd", required=True)
    sub.add_parser("check")
    sub.add_parser("refresh")
    e = sub.add_parser("exchange")
    e.add_argument("--login", choices=["facebook", "instagram"])
    e.add_argument("--page", help="Facebook Page name when several are linked")
    sv = sub.add_parser("save")
    sv.add_argument("key")
    for name in ("post", "schedule"):
        sp = sub.add_parser(name)
        if name == "schedule":
            sp.add_argument("action", choices=["add", "list", "remove", "retry", "run"])
            sp.add_argument("mp4", nargs="?", help="mp4 for add, queue id for remove/retry")
        else:
            sp.add_argument("mp4")
        sp.add_argument("--caption-file")
        sp.add_argument("--cover", help="https URL (cover_url) or a local file (falls back to thumb_offset)")
        sp.add_argument("--thumb-offset", type=int, help="cover frame in ms")
        sp.add_argument("--video-url", help="public https URL instead of uploading the file")
        sp.add_argument("--trial", choices=["MANUAL", "SS_PERFORMANCE"], help="post as a trial reel (non-followers first)")
        sp.add_argument("--at", help='local time "YYYY-MM-DD HH:MM"')
        sp.add_argument("--dry-run", action="store_true")
    a = p.parse_args(argv)
    s = settings()
    if a.cmd == "post" and not a.caption_file:
        p.error("--caption-file is required")
    try:
        return {"check": cmd_check, "refresh": cmd_refresh, "exchange": cmd_exchange, "save": cmd_save,
                "post": cmd_post, "schedule": cmd_schedule}[a.cmd](s, a)
    except GraphError as err:
        print(f"Meta API error: {err}", file=sys.stderr)
        return 2


if __name__ == "__main__":
    sys.exit(main())
