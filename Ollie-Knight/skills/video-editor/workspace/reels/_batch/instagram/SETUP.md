# Instagram connection setup (agent runbook)

Goal: connect Ollie's Instagram professional account to a Meta app so `ig.py` can publish and schedule reels.
The agent drives Google Chrome with the browser MCP (`mcp__browser__browser_navigate`, `browser_snapshot`, `browser_click`, `browser_type`, `browser_wait_for`). Never Safari. If a step needs a plain shell open, use `open -a "Google Chrome" <url>`, never a bare `open`.

Docs checked on 2026-11-18 (Graph API v27.0 is the latest version they show):
- Content publishing: https://developers.facebook.com/docs/instagram-platform/content-publishing
- Resumable uploads: https://developers.facebook.com/documentation/instagram-platform/content-publishing/resumable-uploads
- IG User media (REELS parameters, cover_url, thumb_offset, video specs): https://developers.facebook.com/documentation/instagram-platform/instagram-graph-api/reference/ig-user/media
- Instagram Login tokens: https://developers.facebook.com/docs/instagram-platform/instagram-api-with-instagram-login/business-login
- Instagram token refresh: https://developers.facebook.com/docs/instagram-platform/reference/refresh_access_token
- Facebook long-lived tokens and Page tokens: https://developers.facebook.com/docs/facebook-login/guides/access-tokens/get-long-lived

Re-check these pages each time you run the setup. Limits, hosts and token rules change often.

## Hard rules for the agent

1. **You never type a password, a 2FA code, or a security answer.** When any login, "re-enter your password" or "confirm it's you" screen appears, stop. Tell the user: "Please log in in the Chrome window, then tell me when you're done." Wait for their reply, take a fresh snapshot, then continue.
2. **Tokens and secrets never go through the chat.** Ask the user to click Meta's Copy button, then run `pbpaste | python3 ig.py ...` yourself. Do not read token fields with snapshot or evaluate, and never echo them.
3. Do not publish anything as a test unless the user says so. `ig.py check` is read-only.
4. Do not switch the app to Live, start App Review or Business Verification unless the user asks. Publishing to the user's own account works with the app in Development mode because the user has a role on the app.

## Which path

| | A. Facebook Login for Business (recommended) | B. Instagram API with Instagram Login |
|---|---|---|
| Account needed | Instagram Business or Creator account linked to a Facebook Page | Instagram Business or Creator account, no Page needed |
| Hosts | graph.facebook.com + rupload.facebook.com | graph.instagram.com |
| Permissions | instagram_basic, instagram_content_publish, pages_show_list, pages_read_engagement (Meta's table also lists ads_management and ads_read if the user has a Business Manager role on the Page) | instagram_business_basic, instagram_business_content_publish |
| Upload from a local file | **Yes.** Resumable upload is documented only for this path ("available only for apps that have implemented Facebook Login for Business") | Not documented. `ig.py` tries it anyway; if Meta refuses, you must pass `--video-url` with a public https URL |
| Token life | Page token made from a long-lived user token has no expiry | 60 days; refresh at least every 60 days (token must be 24 h old). `ig.py refresh` |

**Recommend A.** The reels are local files and A is the only path where Meta documents uploading them without hosting them first, and its Page token does not expire. An account that already appears in Meta Business Suite is usually linked to a Page; confirm in step A3.

Existing Meta app: "AI Enable Inbox" (app dashboard id 991636639856452, Instagram app id 4630712010580782), built for the DM setter, already Live and using path B. Prefer adding path A to that same app (one app, fewer secrets). Creating a new Business app is fine if the user prefers to keep publishing separate.

## Path A: Facebook Login for Business (recommended)

**A1. Open the developer dashboard**
- `browser_navigate` to `https://developers.facebook.com/apps/`.
- `browser_snapshot`. If you see a login form, apply rule 1.

**A2. Create or select the app**
- To reuse: click "AI Enable Inbox". To create: click "Create app", choose the use case "Other", then app type **Business**, name it (e.g. "Ainable Publisher"), pick the Business portfolio if asked, then Create. Meta may ask for the password again (rule 1).
- Note the App ID shown at the top of the dashboard. It is not secret, so you may read it from the snapshot:
  `echo <APP_ID> | python3 ig.py save META_APP_ID`
- Go to App settings, then Basic. Next to App secret, click "Show". Meta asks for the Facebook password (rule 1). Then ask the user to click the copy icon next to the secret, and run:
  `pbpaste | python3 ig.py save META_APP_SECRET`
  then clear the clipboard: `pbcopy < /dev/null`.

**A3. Check the Instagram account is linked to a Page**
- `browser_navigate` to `https://business.facebook.com/latest/settings/instagram_account` (or in the Instagram app: Settings, Account type and tools, check it is Professional, then Sharing to other apps, Facebook Page).
- If no Page is linked, ask the user to link one; you do not do it for them.

**A4. Add the products**
- In the app dashboard left menu, "Add product" (or "Use cases", then "Customise"): add **Facebook Login for Business** and **Instagram** (the "Instagram API" product, then choose "API setup with Facebook login").
- In the use case permissions list, add: `instagram_basic`, `instagram_content_publish`, `pages_show_list`, `pages_read_engagement` (and `business_management` if the Page sits in a Business portfolio and the Pages list later comes back empty).

**A5. Get a user token with Graph API Explorer**
- `browser_navigate` to `https://developers.facebook.com/tools/explorer/`.
- Meta App dropdown: pick the app from A2. "User or Page": **Get User Access Token**.
- Permissions: add the four from A4.
- Click **Generate Access Token**. A Facebook popup opens: the user chooses the Page and the Instagram account and clicks Continue or Save (rule 1 if it asks for a login).
- Ask the user to click the copy icon next to the Access Token field. Then:
  `pbpaste | python3 ig.py exchange --login facebook` and `pbcopy < /dev/null`
- `exchange` swaps it for a 60 day user token (`GET graph.facebook.com/v27.0/oauth/access_token?grant_type=fb_exchange_token`), lists `/me/accounts`, takes the Page that has an `instagram_business_account`, and saves that Page token (no expiry) and the IG user id. If several Pages qualify it lists them; re-run with `--page "<name>"`.

**A6. Verify**
- `python3 ig.py check` must end `RESULT : OK` and show the account, scopes, expiry "never" and the publishing quota.

## Path B: Instagram API with Instagram Login

Use when the account has no Page, or to reuse the DM setter's Instagram token flow.

**B1.** Steps A1 and A2 as above (for "AI Enable Inbox" the Instagram app id and Instagram app secret are under Instagram, then API setup with Instagram business login, not under App settings Basic; revealing the secret needs the Facebook password, rule 1). Save them with `ig.py save META_APP_ID` / `META_APP_SECRET` (Instagram app id and secret for this path).

**B2.** Add the **Instagram** product and choose "API setup with Instagram business login". Permissions: `instagram_business_basic`, `instagram_business_content_publish`. (The old `business_*` scope names were deprecated on 27 January 2025.)

**B3.** Under "Generate access tokens", click "Add account". An Instagram login window opens (rule 1). Add the Instagram account you post from as an Instagram tester first if asked (App roles, Roles, Instagram testers; the user accepts the invite in Instagram, Settings, Apps and websites, Tester invites).

**B4.** Click "Generate token" next to the account, tick the agreement, ask the user to click Copy, then:
`pbpaste | python3 ig.py exchange --login instagram` and `pbcopy < /dev/null`
(`GET graph.instagram.com/access_token?grant_type=ig_exchange_token`. If Meta says the token is already long-lived, use `pbpaste | python3 ig.py save META_IG_ACCESS_TOKEN`, `echo instagram | python3 ig.py save META_IG_LOGIN`, then `ig.py check` prints the user id to save as META_IG_USER_ID.)

**B5.** `python3 ig.py check`. Then add a weekly refresh: `ig.py refresh` (`GET graph.instagram.com/refresh_access_token?grant_type=ig_refresh_token`). The scheduler does not refresh by itself; `check` prints the expiry date.

## Where the keys end up

`exchange` and `save` write the keys to `reels/_batch/instagram/.env` (copy `.env.example` to start; keep it out of git; the file is backed up once as `.bak-1118` and set to mode 600).
If you keep one shared env file for several tools, set `VEDIT_HOME_ENV` to its full path and the same keys are written there too. There is no default shared file.

Keys: `META_IG_ACCESS_TOKEN`, `META_IG_USER_ID`, `META_APP_ID`, `META_APP_SECRET`, plus `META_IG_LOGIN` (facebook or instagram) and `META_IG_TOKEN_SAVED`.
Any `INSTAGRAM_*` entries in an env file are ignored; only the `META_*` keys above are read.

## Facts worth knowing (from the docs above, 2026-11-18)

- Publishing limit: 100 API-published posts per account in a moving 24 hours (the carousel section of the same page still says 50). `GET /<IG_ID>/content_publishing_limit` shows usage; `ig.py` checks it before every publish.
- No scheduled publishing in the API. Meta says apps that schedule must enforce the limit themselves. `ig.py schedule` is our own queue.
- Containers expire after 24 hours if not published. Status values: IN_PROGRESS, FINISHED, ERROR, EXPIRED, PUBLISHED. Meta suggests polling about once a minute for up to 5 minutes; `ig.py` polls every 10 s for up to 15 minutes.
- Reels specs: MP4 or MOV, moov atom first (faststart), H.264 or HEVC, 23 to 60 fps, at most 1920 px wide, 9:16 recommended, AAC up to 48 kHz, 3 s to 15 min, 300 MB max. Caption: 2,200 characters, 30 hashtags, 20 mentions. `ig.py` checks the video with ffprobe first.
- Cover: `cover_url` must be a public JPEG URL (8 MB max, 9:16). A local PNG cannot be sent, so `ig.py` falls back to `thumb_offset` (ms). `cover_styled.sh` already puts the cover in the opening frames, so offset 0 shows it.
