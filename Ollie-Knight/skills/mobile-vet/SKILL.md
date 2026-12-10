---
name: mobile-vet
description: "Vets whether a website, web app, dashboard, funnel or tool is properly optimised for mobile. Opens every page and every opened state (menus, modals, drawers, wizards) in Google Chrome as an iPhone SE, iPhone 15, Pixel 7, a 320px Android, an iPad Mini and a phone on its side. Measures sideways scrolling, content hidden past the screen edge, tap targets, iPhone input zoom, crushed text, stretched logos, wide tables, small text and covered buttons, screenshots everything, then has Claude look at the screenshots, fix what it finds and re-run until nothing fails. Use when: checking mobile, after building any page or tool, before shipping or sending a link, or when someone says the mobile view is bad. Aliases: /mobile-vet, mobile check, mobile audit, responsive check. Triggers: is this mobile optimised, check it on mobile, mobile view is broken, make it work on phones, vet mobile, responsive QA, does this work on iPhone."
---

# Mobile Vet

Its one job: prove a platform or tool works on a phone, or show exactly where it doesn't, then fix it.
A passing tool run is not enough on its own. The tool measures; Claude must also **look**.

## Rules
- Google Chrome only (the tool launches `channel: 'chrome'`). Never Safari.
- Never create accounts, reset passwords or post on a live system to test. Sign in with a local demo
  copy or a test login the user gives. If a page needs a login you don't have, vet what you can and say so.
- Report the **full** pass/fail list per page and device. Don't summarise it away.
- No em or en dashes in anything written for the user.

## Procedure

1. **List every screen.** Read the router (or sitemap, or nav links) and list every route.
   Then list every *opened state* a phone user hits: slide-out menu, modals, drawers or detail panels,
   filters opened, setup wizards, the chat or comment box. Each becomes a step (see `--steps`).
2. **Get it running.** Prefer a local dev server with demo data. Live URLs are fine for public pages.
3. **Write the helpers** (in the scratchpad, not the project):
   - `login.mjs`: `export default async (page, base) => { ... }` signs in once; its cookies are reused.
   - `steps.mjs`: `export default [{ name, route, run: async (page) => { click to open the state } }]`
4. **Run it.**
   ```bash
   node ~/.claude/skills/mobile-vet/scripts/vet.mjs --url http://localhost:5173 \
     --routes "/,/tasks,/settings" --login login.mjs --steps steps.mjs \
     --devices small,se,iphone,pixel,ipad,land --out <scratchpad>/mv/run1
   ```
   Devices: `small` 320 Android, `se` iPhone SE 375, `iphone` iPhone 15 393, `max` 430, `pixel` Pixel 7 412,
   `ipad` iPad Mini 768, `land` iPhone 15 on its side. Add `--dark` for dark mode and `--strict` to treat
   anything under 44x44 as a warning. Exit code 1 means something FAILs.
5. **Look at the screenshots. Always.** The tool cannot judge looks. Build contact sheets and read them:
   ```bash
   python3 ~/.claude/skills/mobile-vet/scripts/sheet.py <out>/shots se   # one sheet per 6 shots
   ```
   Go through `references/eye-checks.md` for every sheet. Anything wrong there is a fail even if the tool passed.
6. **Fix** using `references/fixes.md` (proven patterns: bottom tab bar, filters behind one button,
   rows that stack, bottom-sheet modals, Details/Chat tabs, 16px inputs, safe areas).
7. **Re-run** steps 4 and 5 until there are 0 FAILs and the screenshots look right on every device.
8. **Report**: verdict first, then the full page by device pass/fail table from `report.md`,
   what was fixed, and the warnings left with a reason for each.

## What the tool checks (FAIL unless noted)
| Check | Fails when |
|---|---|
| viewport-meta | No `width=device-width` viewport tag (WARN if it blocks pinch zoom) |
| no-sideways-scroll | The page is wider than the screen |
| element-off-screen | A visible element sticks out past the screen edge |
| cut-off-content | Buttons or text run past the edge inside a hidden-overflow box, so nobody can reach them |
| tap-target | A control is under 24x24 (WARN under 44x44) |
| input-zoom | A field's font is under 16px, so iPhone zooms the page when it's tapped |
| squeezed-text | Text is crushed into a thin column (a sibling is taking the room) |
| stretched-box | A logo, icon, avatar or image is pulled out of shape |
| image-width / table-width | An image or table is wider than the screen with no scroll box |
| covered-target (WARN) | Something sits on top of a control (fixed bars and open panels are ignored) |
| small-text (WARN) | Text under 12px |
| clipped-text (WARN) | Text cut off with no ellipsis |
| fixed-bars (WARN) | Fixed or sticky bars take over 30% of the screen height |
| console-errors (WARN) | The page logs errors |

## Self-test
`~/.claude/skills/mobile-vet/scripts/selftest/run.sh`: every check must fire on the broken pages and the
clean page must pass. Run it after changing `vet.mjs`.

## Known limits
- It measures layout, not feel: speed, scroll smoothness and gestures need a real phone.
- It emulates Chrome. Real iOS Safari quirks (address bar height, rubber-band scroll) still need a
  quick check on a real iPhone; say so in the report.
- Hover-only features can't be detected automatically: look for them in the eye checks.
