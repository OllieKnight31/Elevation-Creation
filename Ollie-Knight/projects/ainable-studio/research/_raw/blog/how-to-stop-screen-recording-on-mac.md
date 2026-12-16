# How to Stop Screen Recording on Mac
> Press Control + Command + Esc to stop a Mac screen recording, or click Stop in the menu bar. Here's what to do if the recorder is stuck.
**Author:** Carly
**Published:** 2024-05-22
**Modified:** 2026-08-26
---
Press <kbd>Control + Command + Esc</kbd> to stop a screen recording on a Mac. This works for the Screenshot toolbar (<kbd>Shift + Command + 5</kbd>) and QuickTime on macOS Mojave and later. If the shortcut does nothing, click the **Stop** button in the menu bar — a square inside a circle, top right of the screen. Your clip saves automatically and a thumbnail appears in the bottom-right corner.

## The fastest ways to stop

| Method | When to use |
| --- | --- |
| <kbd>Control + Command + Esc</kbd> | Works for Screenshot toolbar and QuickTime on Mojave and later |
| Menu bar Stop button (square in a circle) | Always visible while recording; thumbnail appears bottom-right |
| <kbd>Esc</kbd> | Only dismisses the Screenshot toolbar if you never clicked Record |

### Keyboard shortcut

Press <kbd>Control + Command + Esc</kbd>. The recording ends immediately, the file saves, and a thumbnail appears in the bottom-right corner. Click the thumbnail to trim, share, or delete the recording.

![Press Control + Command + Esc to stop a screen recording on Mac](https://ucarecdn.com/04c1606e-dbb6-4586-8028-265b3333ad69/)

### Menu bar Stop button

While recording, a Stop icon (square inside a circle) appears in your menu bar at the top right of the screen. Click it. The recording saves to whatever location you set under Options.

![Click the Stop button in the Mac menu bar to end a screen recording](https://ucarecdn.com/2e1ef1b9-0890-463a-a2e8-e78c3b6c8543/)

### Esc key (toolbar still showing)

If you pressed <kbd>Shift + Command + 5</kbd> and the Screenshot toolbar is still up — meaning you never clicked Record — press <kbd>Esc</kbd> to close it. This does not stop an already-started recording.

## Screenshot toolbar vs QuickTime

On macOS Mojave (10.14) and later, choosing **File** → **New Screen Recording** in QuickTime opens the Screenshot toolbar. The **Screenshot app** does the actual recording, not QuickTime. This matters when things go wrong:

- Force quitting QuickTime Player will **not** end the recording, because QuickTime is not recording.
- Killing QuickTime in Activity Monitor will also not help.
- The correct stop methods are <kbd>Control + Command + Esc</kbd> or the menu bar Stop button.

On older macOS (High Sierra and earlier), QuickTime records directly. In that case, force quitting QuickTime can end a frozen recording — though the file may not save.

## If the recording will not stop

Try these in order:

1. Press <kbd>Control + Command + Esc</kbd> again.
2. Click the Stop button in the menu bar.
3. Press <kbd>Esc</kbd> — only works if the toolbar is still showing and recording never started.
4. **Older macOS only:** Open the Apple menu → Force Quit (or press <kbd>Option + Command + Esc</kbd>), select QuickTime Player, and click Force Quit.
5. **Last resort:** Open Activity Monitor (Applications → Utilities), search for **Screenshot** or **QuickTime Player**, select it, and click Quit. The recording may not save.

![Use Force Quit if a screen recording is stuck on older macOS](https://ucarecdn.com/d913f837-e079-4f24-9ee9-a95abf28fb3c/)

On current macOS, if none of the above works, the Screenshot process has likely crashed. Open Activity Monitor, find **Screenshot**, and force quit it. You will lose the recording.

## How to start a screen recording on Mac

If you have not started recording yet, here is the short version:

**Screenshot toolbar (the standard way):**

1. Press <kbd>Shift + Command + 5</kbd>.
2. Choose **Record Entire Screen** or **Record Selected Portion**.
3. Click **Options** to set your microphone — it defaults to None, which records no sound.
4. Click **Record**.

**QuickTime Player:**

1. Open QuickTime Player.
2. Choose **File** → **New Screen Recording** (this opens the Screenshot toolbar on Mojave and later).
3. Set **Options** → **Microphone** before recording if you want audio.
4. Click **Record**.

For a full walkthrough, see [how to screen record on Mac with QuickTime](/blog/how-to-screen-record-on-mac). If you need system audio or your recordings are coming back silent, there is a separate guide to [QuickTime screen recording with audio](/blog/quicktime-screen-recording-with-audio).

## FAQ

### What is the shortcut to stop screen recording on Mac?

Press <kbd>Control + Command + Esc</kbd>. This stops recordings started with the Screenshot toolbar (<kbd>Shift + Command + 5</kbd>) and QuickTime on macOS Mojave and later.

### How do I exit a screen recording on Mac?

Click the Stop button in the menu bar (a square inside a circle, top right of the screen) or press <kbd>Control + Command + Esc</kbd>.

### How do I stop a recording from the Screenshot toolbar?

Click the Stop button in the menu bar. If you opened the toolbar with <kbd>Shift + Command + 5</kbd> but never clicked Record, press <kbd>Esc</kbd> to dismiss it — Esc does not stop an already-started recording.

### Why won't my Mac screen recording stop?

On macOS Mojave and later, the Screenshot app handles the recording even when you started it from QuickTime. Force quitting QuickTime Player will not end the recording. Use the menu bar Stop button or press <kbd>Control + Command + Esc</kbd> instead.

### How do I stop a QuickTime screen recording?

On current macOS, QuickTime hands recording to the Screenshot app, so stop it with the menu bar Stop button or <kbd>Control + Command + Esc</kbd>. On older macOS where QuickTime records directly, click the Stop button in QuickTime's toolbar or force quit the app.

## Try Tella: screen + camera + audio in one recorder

If you record your screen often — walkthroughs, demos, tutorials — [Tella's Mac recorder](/mac) captures your screen, camera, and microphone together, then lets you trim, add captions, and share with a link. No juggling QuickTime settings or separate audio drivers.

For more on Mac recording options, see [how to screen record on Mac](/blog/how-to-screen-record-on-mac) and [how to record a video on Mac](/blog/how-to-record-a-video-on-mac).
