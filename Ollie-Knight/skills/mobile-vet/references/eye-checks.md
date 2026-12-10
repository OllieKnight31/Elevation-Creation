# Eye checks (do these on every contact sheet)

The tool measures boxes. These are the things only looking catches. Each one found is a fail.

1. **First screen earns its space.** Can you see real content (tasks, numbers, the form) without
   scrolling, or is the first screen all headers, buttons and filters?
2. **The main thing on each row is readable.** Task titles, names, prices: not truncated to two letters,
   not pushed under chips, not centred when the rest is left aligned.
3. **Nothing reads one word per line.** Text in a column so thin it stacks word by word.
4. **Logos and icons keep their shape.** No black bars where a square logo should be.
5. **Buttons line up.** Action rows wrap neatly; primary action is obvious; no orphan button on its own line
   unless it is meant to be full width.
6. **Navigation is reachable with a thumb.** Main sections one tap away (bottom bar or clear menu);
   the menu closes by tapping outside.
7. **Modals and panels fit.** They fill the screen or sit as a bottom sheet, their close button is visible,
   their main button is visible without hunting, and the keyboard won't hide the field being typed in.
8. **Two-panel layouts become tabs or a stack** (details and chat, list and preview), never two thin columns.
9. **Tables:** either scroll inside their own box with the first column readable, or turn into cards.
10. **Chips, badges and status pills** wrap cleanly and don't spill out of their outline.
11. **Landscape phone:** fixed top and bottom bars don't eat the screen.
12. **iPad:** layouts use the width (two columns where useful) and nothing looks stretched or centred oddly.
13. **Dark mode** (if the app has it): run with `--dark` and repeat 1 to 12.
14. **Hover-only features:** anything that only shows on mouse hover (row actions, tooltips with key info)
    needs a tap alternative.
