# Reel 92 V5 assets (sections 12.93 s to end)

> Provenance record of an example reel, kept so every asset and sound has a traceable source. The captures, footage, backups and
> one off helper scripts it names (`caps/NN/`, `public/reels/NN/`, `*.bak-*`, `reels/NN/final1210/`, `capture_*/`) are the owner's working
> files and are not part of this kit.

Every image in public/reels/92/assets/ is a crop of a real capture: caps/92/real/ (originals untouched) or new captures taken
2026-12-04 with showcase/capture_web.mjs in Google Chrome (300 CSS px, 4x, logged out) into public/reels/92/assets/cap/
(png + json with URL, date and find boxes). No third party assets were downloaded. Logos come from shared/logos (claude.icon.svg, github.icon.svg, instagram.icon.svg).
Sounds and bed are the shared free set (public/shared/sfx, public/shared/bed).

| asset | crop of | shows |
|---|---|---|
| red_name.png, sa_name.png, rap_name.png | (made for the approved sample) caps/92/real repo headers | repo names |
| builders.jpg | (made for the approved sample) NIOSH photo, public domain | builders |
| red_about2.png | caps/92/real/n_red_about.png (20,0,1120,345) | Claude Red About, first two lines |
| cf_title.png | caps/92/real/m_cf_top.png (40,575,1130,845) | Cloudflare blog title, no author photos |
| cf_thousands.png | caps/92/real/m_cf_noise.png (40,262,1150,600) | "...filtering thousands of raw candidates..." |
| sa_about.png | caps/92/real/m_sa_top.png (20,780,1150,1140) | security-audit-skill About |
| sa_stars.png | caps/92/real/m_sa_top.png (20,1690,1150,1780) | 81.9k stars, 282 watching, 5.6k forks (captured 2026-12-04) |
| rap_stars.png | caps/92/real/m_rap_top.png (20,1900,1150,1990) | 4.1k stars, 26 watching, 628 forks (captured 2026-12-04) |
| rap_what.png | caps/92/real/n_rap_what.png (100,560,1150,1030) | "What is RAPTOR? Built by hackers, for hackers." |
| rap_kev.png | caps/92/real/n_rap_kev2.png (20,742,1100,1010) | finding: Remote code injection in Log4j (CVE-2021-44228) [KEV] |
| rap_sum.png | caps/92/real/rap_sum.png (0,770,620,895) | report summary: Captured findings 10, KEV matches 2 |
| rap_fix.png | caps/92/real/m_rap_fix.png (0,1386,640,1520) | fix plan: installed 2.14.1, target 2.25.4 (a proposal, not applied) |

Custom beat: custom/92/bars.tsx (plain grey lines standing for "your code", no code text).

New captures (public/reels/92/assets/cap/), 2026-12-04:
| capture | url | crops |
|---|---|---|
| sa_verify_big | https://github.com/cloudflare/security-audit-skill (README) | sa_verify2.png (150,680,1130,1080): phase 3 Candidate validation, fresh verifier, tries to disprove it |
| sa_hunt_big | https://github.com/cloudflare/security-audit-skill (README) | sa_hunt2.png (150,680,1130,990): phase 2 Coverage-led hunting, isolated hunters |
| rap_can_big | https://github.com/gadievron/raptor (README) | rap_canA.png (230,500,1180,690) "Take a codebase from first look to candidate fixes."; rap_canB.png (230,975,1180,1170) "findings, test exploitability, and generate PoCs and" |

Other new crop: cf_para2.png = caps/92/real/n_cf.png (40,1030,1180,1360) "we manage state controls, eliminate false positives, and coordinate end-to-end triage at".
Other new crop: rap_agent.png = caps/92/real/m_rap_top.png (10,978,862,1062) raptor About line 'AI offensive/defensive security agent.'

## v4 and v5 options (2026-12-06, reels/92/gen_specs_v45.py)
New crops (originals in caps/92/real untouched), no third party downloads:
| asset | crop of | shows |
|---|---|---|
| cf_logo.png | caps/92/real/m_cf_top.png (34,55,231,160) | Cloudflare logo from the real Cloudflare blog page header |
| cf_head.png | caps/92/real/m_cf_top.png (40,470,1150,850) | blog date JUNE 18, 2026 and title "Build your own vulnerability harness" |
| red_use.png | caps/92/real/n_red_use.png (110,690,1100,980) | Claude Red README "Use cases: authorized red team engagements, bug bounty triage, security research, CTF" |
| sa_conf.png | caps/92/real/n_sa_verdict.png (110,690,1150,1080) | security-audit-skill README "The verdicts are distinct: confirmed has a complete source trace and bounded observed result," |
| sa_rej.png | caps/92/real/n_sa_verdict.png (110,1260,1150,1480) | same README "... rejected records a disproved candidate." |
| sa_six.png | caps/92/real/m_sa_hunt.png (80,680,1000,810) | same README "The skill runs a structured audit in six phases:" |
| rap_kevlist.png | caps/92/real/m_rap_kev.png (whole) | Raptor report findings list F00002 to F00006 (Log4Shell test run), [KEV] on F00003 and F00006 |
| rap_adv2.png | caps/92/real/m_rap_top.png (30,1200,1150,1340) | raptor About "configure the agent for adversarial thinking, and perform research or attack/defense operations." |

New capture (public/reels/92/assets/cap/), 2026-12-06, showcase/capture_web.mjs in Google Chrome (300 CSS px, 4x, logged out):
| capture | url | crops |
|---|---|---|
| sa_p5_big | https://github.com/cloudflare/security-audit-skill (README, scrolled to phase 5) | sa_p5.png (180,600,1100,890): "5. Independent record verification -- fresh agents verify final source claims." |

Logos used: shared/logos/claude.icon.svg, shared/logos/instagram.icon.svg. Sounds: shared set only (click-1 added as cues).

## Idea explainers added 2026-12-09 (animation stage)
No new outside assets. 21 flat idea explainers in `custom/92/x_*.tsx` (helpers in `custom/92/xkit.ts`), kit tokens only, every spec item
marked `"explainer": true`, at most half of its section, nothing before 12.93 s. Shields, bricks, warning marks, dials, paper sheets, radar,
doors, locks, keys, pins, trays and the track are plain drawn shapes standing for ideas, not real or fake product screens; paper sheets carry
grey bars only, no readable text. Real things inside them: x_send uses red_name.png, sa_name.png, rap_name.png (listed above).
s6_holes v2 now shows the real rap_sum.png before its explainer. s9_secure v2 was rebuilt (it failed measure.py and was substituted by v1);
its entry was removed from out/v5_versions/_work/substitutes.json (backup substitutes.json.bak-anim92-1209).
Placement and edits: `reels/92/apply_anim.py` (reads `sections.bak-anim1209`), checks: `reels/92/check_anim.py`.

## Transitions and sound pass (2026-12-09)

Transitions: `tools/apply_transitions.py 92` (backup `sections.bak-trans1209`, log `reels/92/transitions_log.txt`). The opening (0 to 12.93 s,
rendered from work/92/sample_v5) is untouched: nothing in any spec starts before 12.93. New in the tool: when a reel's first section starts after 0,
its panel enters at 12.93 with the version's join family as a settle (opaque on frame 0) that lands at 13.10, the end of the first word "So".

Sound: music bed off and autoSfx off in all 40 specs; cues scored by `tools/apply_sfx.py 92` (backup `sections.bak-sfx1209`, log `reels/92/sfx_log.json`),
palette `tools/build_sfx_palette.py 92` (`reels/92/sfx_palette.json`): reel 95's 43 base sounds, reel 94's three quick transition sounds, and the 19
security sounds below, copied from the ai-video-editor library (`app/library/catalog/sfx.json`) into `public/shared/sfx/` as 48 kHz stereo wav,
loudness matched to -20 LUFS at their loudest 150 ms (peak capped at -1 dBFS). CC0-1.0 only. No existing file was overwritten.
Security sounds are signature sounds: at most 2 plays each per version.

| file | library id | licence | source | syncAt s |
|---|---|---|---|---|
| scan-sweep.wav | ux-soft-scanning | CC0-1.0 | uisfx (romainsimon/uisfx) | 0.052 |
| scan-digital.wav | wz-digital-scan-subtle | CC0-1.0 | Wyzowl SFX Kit | 0 |
| radar-sweep.wav | kn-digital-phaser-up-2 | CC0-1.0 | Kenney digital-audio | 0.002 |
| lock-click-a.wav | wz-mechanical-lock-light | CC0-1.0 | Wyzowl SFX Kit | 0.21 |
| lock-click-b.wav | ux-minimal-lock | CC0-1.0 | uisfx (romainsimon/uisfx) | 0.003 |
| latch-secure.wav | kn-rpg-metal-latch-1 | CC0-1.0 | Kenney rpg-audio | 0.032 |
| lock-heavy.wav | wz-mechanical-lock-heavy | CC0-1.0 | Wyzowl SFX Kit | 0.331 |
| unlock-key.wav | oga-key-open-1 | CC0-1.0 | OpenGameArt 100 CC0 SFX (rubberduck) | 0.087 |
| unlock-soft.wav | ux-soft-unlock | CC0-1.0 | uisfx (romainsimon/uisfx) | 0.008 |
| alert-ping.wav | wz-notification-alert-soft | CC0-1.0 | Wyzowl SFX Kit | 0 |
| alert-clear.wav | wz-notification-alert-clear | CC0-1.0 | Wyzowl SFX Kit | 0 |
| radar-blip.wav | wz-digital-blip-clear | CC0-1.0 | Wyzowl SFX Kit | 0.011 |
| radar-bong.wav | kn-interface-bong-1 | CC0-1.0 | Kenney interface-sounds | 0.001 |
| stamp-thump.wav | oga-wooden-2 | CC0-1.0 | OpenGameArt 100 CC0 SFX (rubberduck) | 0.002 |
| alarm-soft.wav | ux-soft-warning | CC0-1.0 | uisfx (romainsimon/uisfx) | 0.006 |
| alarm-minimal.wav | ux-minimal-warning | CC0-1.0 | uisfx (romainsimon/uisfx) | 0.002 |
| denied-soft.wav | ux-soft-blocked | CC0-1.0 | uisfx (romainsimon/uisfx) | 0.006 |
| denied-digital.wav | wz-digital-denied | CC0-1.0 | Wyzowl SFX Kit | 0 |
| breach-glitch.wav | wz-digital-breach | CC0-1.0 | Wyzowl SFX Kit | 0 |

## final1210 pass (2026-12-10)
Real captures: caps/92/real/claude_attacker, claude_audit, claude_raptor (real claude.ai, staged profile, typed never sent, name blurred) -> public/reels/92/assets/seq_cl_*.
Real run: caps/92/real/sa_run (Cloudflare security-audit skill on an owned demo app; out/ holds FINAL-REPORT.md, final.json, findings.json, summary.json). Raptor rows from the earlier real Raptor capture (EPSS scores).
Shared library sounds used by the new specs (public/shared/sfx, the kit's CC0 library, licences in its own index): clawd-cloth, clawd-creak, clawd-fall, clawd-fanfare, clawd-grr, clawd-jump, clawd-land, clawd-launch, clawd-poof, clawd-spring, clawd-yay, blip-tick, drop-chip, impact-heavy-soft, key-press-a, key-press-b, mouse-click-kenney, notify-in, paper-flip, paper-slide-a, paper-slide-b, ping-found, pluck-chip, pop-chip-bubble, pop-chip-in, pop-high, punch-thud, shimmer-sparkle-short, success-soft, swipe-wipe-fast, swipe-wipe-firm, swish-lift-medium, swish-quick, swish-slide-light, tick-kenney, tick-wood, whoosh-fast-airy, whoosh-push-soft.
