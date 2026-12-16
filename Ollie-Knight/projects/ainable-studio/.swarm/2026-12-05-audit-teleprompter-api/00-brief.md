# Brief: audit of the Ainable Studio teleprompter + local API (built 2026-12-05)

## The job
Audit the two features added today to Ainable Studio (Electron + React screen recorder, macOS).
Find real bugs, security holes and broken edge cases. Report them with evidence and a proposed fix
(a small code patch in the report). **Do not edit any source file.** The lead applies fixes after the swarm.

## Source (read freely)
Root: `/Users/oliverknight/Jarvis/clients/Ollie/tella-clone` (not a git repo).
New/changed today:
- `app/main/api.js` (NEW): local HTTP API, 127.0.0.1:4350, Bearer key `apiKey` in secrets.json. Routes: `GET /v1` overview, `POST /v1/<section>/<method>` (mapped from preload by regex), `POST /v1/call/<channel>`, `/v1/ui/*` (navigate, state, elements, click, fill, key, eval, screenshot, windows), `GET /v1/events` SSE.
- `app/main/index.js`: ipcMain.handle wrapper recording handlers (top of file); teleprompter window + `teleprompter:*` IPC (search "teleprompter"); `api:*`, `ui:navigate`, `window:control`, `app:info` handlers (search "IPC: local API"); hooks in startRecording/stopRecording/pauseRecording/resumeRecording/quickRecord; `dialogWindow` tolerates the API's fake sender.
- `app/preload/index.js`: new `teleprompter`, `api`, `app` sections; `record:paused` allowed.
- `app/renderer/views/Teleprompter.jsx` (NEW), `Recorder.jsx` (TeleprompterPanel at bottom + begin()), `Overlay.jsx` (record:paused sync), `App.jsx` (#teleprompter route, extended onNavigate), `Settings.jsx` (ApiTab at bottom), `app/renderer/app.css` (tail: .tp*, .api-*).
- `app/main/prefs.js`: `teleprompter` and `api` defaults + merge.
- `docs/API.md`.
Backup of the code before today: `backups/pre-teleprompter-api-20261205-1049.tgz` (diff against it if useful: extract to your own scratch dir, never into the project).

## Requirements being audited (the user's words)
1. "a teleprompter built into it so that when someone is recording ... the user can only see the teleprompter and not the viewer" = the teleprompter is visible to the person recording and NEVER appears in the recorded video.
2. "an API key for the entire application that access every single element of the app ... make sure that you can access every section".

Already verified by the lead: a real display recording had no teleprompter in the frame; all 30 read-only methods across sections returned 200; library/project create-rename-delete; pause/resume sync; navigate to library/recorder/editor/sharing/close.

## Rules
- Read-only on the source. Write only `units/<your-id>.md` in the run folder, and any scratch scripts under `/private/tmp/claude-501/s/500312963750/scratchpad/swarm-<your-id>-*`.
- Network: only the local API at 127.0.0.1:4350 and only the unit that owns live testing (`live-api`). No other unit calls it or launches the app.
- Never do outward-facing things: no Drive upload, share publish, cloud sign-in/codes, webhook send, database send, update download/install, shell open/openExternal, clipboard writes, recording start (permissions are off anyway), app relaunch.
- Never print the API key in a report.
- Severity per finding: `critical` (breaks a user requirement, data loss, security hole reachable without the key), `high` (real bug a user hits), `medium`, `low`. Each finding: file:line, what happens, how you know (code path or live repro), proposed patch.
- Rank findings most severe first. No padding: if an area is fine, say so in one line.
- No em or en dashes in reports.
