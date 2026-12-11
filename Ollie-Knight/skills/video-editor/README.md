# Video editor skill (v5, mascot-led)

A Claude Code skill that edits talking-head footage into animated 9:16 reels.

**It asks before it builds.** The skill first runs a design interview (format, colours, fonts, layout, captions, sound,
cover, mascot, safe area), then proposes three animation ideas for every section of the script as multiple choice. Nothing
is rendered until those answers are in, and one preview is approved before the full set is made.

## Install

Copy this folder to `~/.claude/skills/video-editor/`, then type `/video-editor` in Claude Code.

## What is inside

- `SKILL.md`: the skill, start here
- `references/`: the editing standard, mascot guide, pipeline steps and quality gate
- `v5-kit/`: the Remotion kit (layout, captions, mascot, windows, icon tiles), render and check tools, and three finished
  reels as worked examples (`custom/92`, `custom/94`, `custom/95` with their specs in `example-specs/`)

## What is not inside

Footage, logos, sound files and `node_modules`. `v5-kit/package.reference.json` lists the packages the kit was built
against (Remotion 4). Some tools hold paths from the machine they were written on; set them to your own folders.
