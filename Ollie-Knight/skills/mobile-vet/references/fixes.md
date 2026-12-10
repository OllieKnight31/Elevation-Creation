# Proven mobile fixes

Patterns that fixed real fails (first used on Ainable Hub, 2026-12-10). Put them in one
`@media (max-width: 860px)` block so desktop is untouched.

## Inputs zoom the page on iPhone
```css
input, select, textarea, .input { font-size: 16px !important; }
.input, select { height: 44px; }
```

## Tap targets
```css
.btn { min-height: 44px; } .btn.icon { width: 44px; }
.btn.sm { min-height: 40px; }
input[type=checkbox], input[type=radio] { width: 20px; height: 20px; }   /* 24px inside list rows */
.small-link { display: inline-block; padding: 8px 6px; margin: -8px -6px; } /* bigger hit area, same look */
```

## Navigation: bottom tab bar + slide-out menu with a scrim
- 4 or 5 tabs: the most used sections plus "More" that opens the full menu.
- `position: fixed; bottom: 0; padding-bottom: env(safe-area-inset-bottom)` and give the page
  `padding-bottom: calc(96px + env(safe-area-inset-bottom))` so nothing hides under it.
- Add `viewport-fit=cover` to the viewport tag so safe areas work.
- Menu: fixed panel `width: min(320px, 86vw)` and a scrim behind it that closes on tap.
- Landscape phone (`max-height: 500px` and `orientation: landscape`): hide the tab bar and make the top bar static.

## Filter bars that eat the first screen
Search box plus one **Filters** button; every other select folds into a panel that opens below as a
two-column grid. On desktop the panel is `display: contents` so nothing changes.

## Rows that lose their title
List rows built as a many-column grid: on phones use `28px 28px minmax(0,1fr) auto`, let the title
wrap (`white-space: normal`, `flex: 1 1 100%` on the title text) and put chips under it. Hide columns
that only matter on desktop (ID numbers, secondary people). Rows with **inline** grid styles need
their own class and `!important` overrides, and generic `nth-child` rules must exclude them.

## Two-column page layouts set inline
```css
.grid[style*='grid-template-columns'] { grid-template-columns: minmax(0, 1fr) !important; }
```

## Header actions and tabs running off the edge
```css
.page-head .row { flex-wrap: wrap; }
.seg, .tabs { max-width: 100%; overflow-x: auto; scrollbar-width: none; }
.seg button { flex: none; }
```

## Modals become bottom sheets
```css
.modal-wrap { align-items: flex-end; padding: 0; }
.modal { width: 100%; max-height: 92dvh; overflow-y: auto; border-radius: 18px 18px 0 0;
  padding-bottom: calc(16px + env(safe-area-inset-bottom)); }
.modal-foot { position: sticky; bottom: 0; background: var(--card); }
```

## Side-by-side panels (details and chat, list and preview)
Full screen panel with a two-button switch at the top; show one side at a time.

## Boards
Columns `flex: 0 0 min(300px, 84vw)` with `scroll-snap-type: x mandatory` so they swipe one at a time.

## Tables
Wrap in a box with `overflow-x: auto`, keep cells `white-space: nowrap`, or turn rows into cards.

## Logos stretched into bars
A flex rule like `header > div { flex: 1 }` also hits the logo box: give the logo `flex: none` and a
fixed width, and target the text column with `:not(.logo)`.

## Small labels
Raise mono or uppercase labels to 12px on phones: `font-size: max(12px, 1em) !important`.
