# Ainable Studio local API

One key reaches every part of the app. The API runs inside the app while it is open,
on this Mac only: `http://127.0.0.1:4350/v1` by default.

**Key:** Settings → API (Show / Copy / Make a new key). It is stored in
`~/Library/Application Support/Ainable Studio/secrets.json` (mode 600).
Send it on every request:

```
Authorization: Bearer ainable_sk_...
```
(`X-API-Key: ainable_sk_...` also works.) Anyone with the key can do anything in the app.

## Discover everything

```bash
curl -H "Authorization: Bearer $KEY" http://127.0.0.1:4350/v1
```
This returns the full live list: every section, every method, its parameters and the
channel behind it. It is built from the app itself, so it is never out of date.

## Call any action: `POST /v1/<section>/<method>`

Sections: `devices projects record exportVideo system prefs transcribe settings library
drive databases captions ai share cloud driveShare webhook templates updates overlay
teleprompter api app files shell`. That is every action the app's own screens use.

The body can be named parameters, an argument array, or a single value:

```bash
B=http://127.0.0.1:4350/v1; A="Authorization: Bearer $KEY"
curl -H "$A" -X POST $B/projects/list
curl -H "$A" -X POST $B/projects/load -d '{"id":"prj_..."}'
curl -H "$A" -X POST $B/library/renameFolder -d '{"args":["fld_...","New name"]}'
curl -H "$A" -X POST $B/record/start -d '{"cameraId":null,"systemAudio":false}'
curl -H "$A" -X POST $B/record/pause      # resume, stop, state
```

Any raw channel: `POST /v1/call/<channel>` with an argument array, e.g. `/v1/call/prefs:read`.

Replies are `{"ok": true, "channel": "...", "result": ...}` or `{"ok": false, "error": "..."}`.

## Teleprompter

```bash
curl -H "$A" -X POST $B/teleprompter/set -d '{"enabled":true,"script":"Hello...","speed":30,"fontSize":40}'
curl -H "$A" -X POST $B/teleprompter/show          # hide
curl -H "$A" -X POST $B/teleprompter/control -d '{"args":["play"]}'
```
Style fields for `teleprompter/set`: `textColor` and `bgColor` (#RRGGBB), `fontFamily`
(`system rounded serif georgia helvetica arial verdana mono dyslexic`), `fontWeight` (400 to 800),
`lineHeight` (1 to 2.2), `align` (`left|center`), `opacity` (0.3 to 1), `mirror`.

Control actions: `play pause toggle reset faster slower bigger smaller speed scrollBy scrollTo`.
`teleprompter/get` returns the settings plus `state` (visible, playing, position 0 to 1).

## Screens and controls: `/v1/ui/*`

Add `?window=main|overlay|teleprompter` (or `"window"` in the body); default `main`.

| Call | Does |
|---|---|
| `POST /v1/ui/navigate` | `{"view":"library"}`, `recorder` (+`projectId`), `editor` (+`projectId`), `settings` (+`tab`: account files drive databases share webhook captions recording api system updates), `sharing`, `share` (+`videoId`), `close` |
| `GET /v1/ui/state` | current screen, headings, visible text |
| `GET /v1/ui/elements` | every visible control (with a dialog open, only its controls): index, text, label, value, options, checked |
| `POST /v1/ui/click` | `{"index":4}`, `{"text":"Start recording"}`, `{"label":"Camera"}` or `{"selector":"..."}` |
| `POST /v1/ui/fill` | same targeting plus `"value"`; checkboxes take true/false, selects take the option value |
| `POST /v1/ui/key` | `{"key":"Escape"}`, `{"key":"s","modifiers":["meta"]}` |
| `POST /v1/ui/eval` | `{"code":"document.title"}` runs JavaScript in the window |
| `GET /v1/ui/screenshot` | PNG of the window |
| `GET /v1/ui/windows` | which windows exist, visible, where |

## Live events: `GET /v1/events`

Server-Sent Events. Every message the app sends to its windows (recording started,
progress, finalise steps, teleprompter state, uploads...) arrives as `event: <channel>`.

```bash
curl -N -H "$A" $B/events
```

## Settings

Settings → API: switch it off, change the port, make a new key. Or via the API itself:
`api/save {"port": 4351}`, `api/regenerate`.
