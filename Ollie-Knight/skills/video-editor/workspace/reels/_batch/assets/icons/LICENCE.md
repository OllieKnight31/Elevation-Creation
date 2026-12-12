# assets/icons (ui-*.svg)

Generic UI icons (tick, clock, bell, chat, search, lock, heart, repeat, reply, arrow, calendar, pound, cross, cursor) drawn
from scratch for Ainable on 2026-11-18 by the dataui unit. Licence: Original (Ainable). No third-party logos or trademarks
(Ollie, brief "Later answers": tool cards show the tool name in brand fonts only).

All are 24x24 line icons using `currentColor`, so templates recolour them to a brand token when they inline them
(`anims/data/_ui.py icon()`). Nothing is loaded at render time: the SVG text is inlined into the overlay.
