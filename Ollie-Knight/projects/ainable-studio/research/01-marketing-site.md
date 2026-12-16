# Tella.com — Marketing Site, Verbatim Documentation

Captured **2026-09-07** from the live site. Method: `curl` of the server-rendered HTML plus a structure-preserving DOM walk (headings, buttons, links, images, video sources, list items all retained in document order). `/switch` is client-side rendered and was captured with headless Google Chrome `--dump-dom`.

**Companion file:** `00-sitemap-urls.md` — all 1,327 sitemap URLs plus off-sitemap discoveries.

## How to read this file

| Notation | Meaning |
|---|---|
| `#` `##` `###` `####` | the actual `<h1>`–`<h6>` element on the page |
| `[BUTTON] label` | a `<button>` element — usually a tab, an accordion/FAQ trigger, or a mock product-UI control |
| `[LINK] label  ->  href` | an `<a>` element: its label, then its destination |
| `[MEDIA] [img alt=... src=...]` | an image — i.e. a product screenshot, logo, or avatar |
| `[MEDIA] [video src=... poster=...]` | a video element — the product demo clips |
| bare line | body copy, list item, or caption, verbatim |

Mock product-UI text baked into the marketing illustrations **is included verbatim** — it exposes real UI panel names, button labels and copy (e.g. the editor tool rail, the Auto Cut panel, the analytics tiles, the playlist sidebar). This is the most valuable material for a clone.

The global header and global footer are byte-identical on every page. They are documented **once** immediately below and stripped from the per-page dumps to avoid ~50 lines of repetition per page. Nothing else has been removed, summarised, or paraphrased.

---

## Global chrome (identical on every marketing page)

### Global header / top nav

```
META title: Tella | All-in-One Screen Recorder for Mac, Windows & Chrome
META description: Tella is screen recording software for Mac, Windows, and the web. Record your screen, camera, microphone, and system audio, edit with AI, then share or export in up to 4K.
META og:title: Tella | All-in-One Screen Recorder for Mac, Windows & Chrome
META og:description: Tella is screen recording software for Mac, Windows, and the web. Record your screen, camera, microphone, and system audio, edit with AI, then share or export in up to 4K.

$ /$
$ /$ &
[BUTTON] Features
[LINK] Teams  ->  /teams
[LINK] Pricing  ->  /pricing
[LINK] Log in  ->  https://www.tella.tv/api/login
[LINK] Sign up  ->  https://www.tella.tv/api/signup
```

`[BUTTON] Features` is a JavaScript mega-menu trigger. Its contents mirror the `/features` hub page (Core / Apps / Record / Edit / Share groupings), documented in full below.

### Global footer

```
Features
[LINK] Recorder  ->  /recorder
[LINK] Editor  ->  /editor
[LINK] Sharing  ->  /sharing
[LINK] Analytics  ->  /video-analytics
[LINK] MCP  ->  /mcp
[LINK] See all  ->  /features
Apps
[LINK] macOS app  ->  /mac
[LINK] Windows app  ->  /windows
[LINK] Chrome extension  ->  /chrome
Tella for
[LINK] Teams  ->  /teams
[LINK] Enterprise  ->  /enterprise
[LINK] Education  ->  /for-education
[LINK] Nonprofit  ->  /for-nonprofit
[LINK] Designers  ->  /solutions/designers
[LINK] Founders  ->  /solutions/founders
[LINK] Course creators  ->  /solutions/course-creator
[LINK] YouTubers  ->  /solutions/youtubers
[LINK] L&D  ->  /solutions/learning-and-development
[LINK] Communities  ->  /solutions/online-communities
[LINK] See all  ->  /solutions
Resources
[LINK] Help Center  ->  https://www.tella.com/help/introduction/welcome
[LINK] Developers  ->  /developers
[LINK] Changelog  ->  https://www.tella.com/docs/changelog
[LINK] Blog  ->  /blog
[LINK] Community  ->  https://community.tella.tv/
[LINK] Claude Code skills  ->  /skills
[LINK] Switch from Loom  ->  /switch
[LINK] See all  ->  /resources
Company
[LINK] Jobs  ->  /careers
[LINK] Affiliates  ->  /affiliate-program
[LINK] Contact  ->  /contact
[LINK] Status  ->  https://status.tella.com/
© Tella HQ Inc. 2026
[LINK] Terms  ->  /legal/terms-of-service
[LINK] Privacy Policy  ->  /legal/privacy-policy
[LINK] DPA  ->  /legal/data-processing-agreement
[LINK] LLMs  ->  /llms.txt
[LINK] Trust Center  ->  https://trust.tella.com/
[MEDIA] [img alt='SOC 2' src='/_next/image?url=https%3A%2F%2Fimagedelivery.net%2FaMzOL2BTX2KWwvYdF6NLpA%2F90bc07a5-db3a-4a26-f471-e35cf25d6600%2Fpubli'] -> https://trust.tella.com/
/&
```

---

## Homepage

**URL:** https://www.tella.com/

```
META title: Tella | All-in-One Screen Recorder for Mac, Windows & Chrome
META description: Tella is screen recording software for Mac, Windows, and the web. Record your screen, camera, microphone, and system audio, edit with AI, then share or export in up to 4K.
META og:title: Tella | All-in-One Screen Recorder for Mac, Windows & Chrome
META og:description: Tella is screen recording software for Mac, Windows, and the web. Record your screen, camera, microphone, and system audio, edit with AI, then share or export in up to 4K.
```

```
&
# Team updates in the morning YouTube videos in the afternoon
Tella is the all-in-one screen recorder. Record, edit and share every video your business needs.
[LINK] Start for free  ->  https://www.tella.tv/api/signup
[BUTTON] Messages Video messages
[BUTTON] Demos Product demos
[BUTTON] Long-form Long-form
[BUTTON] Edit
[BUTTON] Download
[BUTTON] Share
[MEDIA] [img alt='' src='/marketing-site/viewpage-wallpaper-bg.webp']
[MEDIA] [img alt='' src='/marketing-site/editor-screen-poster.webp']
[MEDIA] [img alt='' src='/marketing-site/hero-camera-layer-poster.webp']
[BUTTON] 🔥
[BUTTON] ✅
[BUTTON] 🙏
[BUTTON] 👍
[BUTTON] 💜
[BUTTON] 👀
[BUTTON] 😂
Help Center Walkthru
[MEDIA] [img alt='' src='/marketing-site/michiel_avatar.webp']
Michiel Westerbeek
created a few seconds ago
Overview of new changes to the Help Center
[BUTTON] Learn more
Chapters
0:00 Introduction
Quick overview of the Help Center and what we'll cover.
1:15 Creating an article
How to start a new article and choose the right category.
3:02 Writing and formatting
Using the editor to add headings, images, and code blocks.
5:30 Adding media
Embedding Tella videos and screenshots into your article.
7:45 Review and publish
Previewing your article and making it live for customers.
9:20 Wrap up
Tips for keeping your Help Center organized and up to date.
[BUTTON] 🔥
[BUTTON] ✅
[BUTTON] 🙏
[BUTTON] 👍
[BUTTON] 💜
[BUTTON] 👀
[BUTTON] 😂
Link copied!
[MEDIA] [video src='https://ucarecdn.com/5de1e733-7143-4e1b-bf8c-30f9c80569fc/' poster='/marketing-site/tutorial_demo_poster.webp']
[MEDIA] [video src='https://ucarecdn.com/617a5556-5303-4f83-9e23-97e2d42dd1b2/' poster='/marketing-site/hero-longform-demo-poster.webp']
Share as a link or embed in Email Slack .
[MEDIA] [img alt='Raf Gaito' src='/marketing-site/Raf_Gaito.jpg']
Raf Gaito YouTuber If I'm growing quickly on YouTube, I owe it also to Tella Mar 12, 2026
[MEDIA] [img alt='Antoine Sudan' src='/marketing-site/Antoine_Sudan.jpeg']
Antoine Sudan Founder of WEDO Tella has transformed how we sell. Feb 28, 2026
[MEDIA] [img alt='Josh Hayman' src='/marketing-site/Josh_Hayman.jpeg']
Josh Hayman Co-founder of Interact We're super happy to have found Tella Jan 15, 2026
[MEDIA] [img alt='Mani Yadla' src='/marketing-site/Mani_Yadla.jpg']
Mani Yadla Engineer at Fairblock It's simple, does exactly what you need, and feels really well made. Dec 3, 2025
[MEDIA] [img alt='Mike Futia' src='/marketing-site/Mike_Futia.jpg']
Mike Futia Founder of AI Automation Made Easy Best new tool for recording is Tella Nov 19, 2025
[MEDIA] [img alt='Steven Tey' src='/marketing-site/Steven_Tey.jpeg']
Steven Tey Founder of Dub Signed up for it earlier this year and never looked back. Oct 7, 2025
[MEDIA] [img alt='TG' src='/marketing-site/TG.jpg']
TG Partnerships at Ship 30 for 30 I love Tella Sep 22, 2025
[MEDIA] [img alt='Elizabeth Lin' src='/marketing-site/Elizabeth_Lin.jpeg']
Elizabeth Lin Founder of Design Is a Party Highly recommend checking it out Aug 14, 2025
[MEDIA] [img alt='David Paffenholz' src='/marketing-site/David_Paffenholz.jpeg']
David Paffenholz Co-founder of Juicebox Tella is awesome! Jul 30, 2025
[MEDIA] [img alt='Raf Gaito' src='/marketing-site/Raf_Gaito.jpg']
Raf Gaito YouTuber If I'm growing quickly on YouTube, I owe it also to Tella Mar 12, 2026
[MEDIA] [img alt='Antoine Sudan' src='/marketing-site/Antoine_Sudan.jpeg']
Antoine Sudan Founder of WEDO Tella has transformed how we sell. Feb 28, 2026
[MEDIA] [img alt='Josh Hayman' src='/marketing-site/Josh_Hayman.jpeg']
Josh Hayman Co-founder of Interact We're super happy to have found Tella Jan 15, 2026
[MEDIA] [img alt='Mani Yadla' src='/marketing-site/Mani_Yadla.jpg']
Mani Yadla Engineer at Fairblock It's simple, does exactly what you need, and feels really well made. Dec 3, 2025
[MEDIA] [img alt='Mike Futia' src='/marketing-site/Mike_Futia.jpg']
Mike Futia Founder of AI Automation Made Easy Best new tool for recording is Tella Nov 19, 2025
[MEDIA] [img alt='Steven Tey' src='/marketing-site/Steven_Tey.jpeg']
Steven Tey Founder of Dub Signed up for it earlier this year and never looked back. Oct 7, 2025
[MEDIA] [img alt='TG' src='/marketing-site/TG.jpg']
TG Partnerships at Ship 30 for 30 I love Tella Sep 22, 2025
[MEDIA] [img alt='Elizabeth Lin' src='/marketing-site/Elizabeth_Lin.jpeg']
Elizabeth Lin Founder of Design Is a Party Highly recommend checking it out Aug 14, 2025
[MEDIA] [img alt='David Paffenholz' src='/marketing-site/David_Paffenholz.jpeg']
David Paffenholz Co-founder of Juicebox Tella is awesome! Jul 30, 2025
## Record the way you want
[LINK] Learn more  ->  /recorder
[MEDIA] [img alt='' src='/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fmacos-original-icon.0n5s0sp6nwvr2.png&w=128&q=75&dpl=production-34080623326-1']
Projects
[MEDIA] [img alt='' src='/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fmacos-original-icon.0n5s0sp6nwvr2.png&w=128&q=75&dpl=production-34080623326-1']
Documents
[MEDIA] [img alt='' src='/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fmacos-original-icon.0n5s0sp6nwvr2.png&w=128&q=75&dpl=production-34080623326-1']
Downloads
gridbook.app
Q2 video metrics
File Edit View Insert Format Data Tools Help
Share
M
B8
fx
=SUM(B2:B7)
A
B
C
D
E
1
Campaign
Views
Avg. watch
CTR
Status
2
Onboarding series
1,284
64%
3.2%
Live
3
Product demo — AI editor
2,156
71%
4.8%
Live
4
Webinar replay (Apr)
842
38%
1.6%
Needs edit
5
Customer story — Arc
617
55%
2.4%
In review
6
Changelog walkthrough
1,902
47%
2.1%
Live
7
Sales enablement
433
29%
0.9%
Draft
8
Total
7,234
9
10
11
12
13
14
15
16
17
18
19
20
21
22
23
24
25
26
27
28
Q2 2026
Q1 2026
Raw data
[MEDIA] [video src='https://ucarecdn.com/837883b0-a5c5-4d9e-8755-6a9a00eff5f9/' poster='']
00:00
Cancel
Pause
Restart
Finder
[MEDIA] [img alt='Finder' src='/_next/image?url=%2F_next%2Fstatic%2Fmedia%2FFinder_app_icon.2_wnmtlddr0wd.png&w=96&q=75&dpl=production-34080623326-1']
Tella
[MEDIA] [img alt='Tella' src='/_next/image?url=%2F_next%2Fstatic%2Fmedia%2FTella_app_icon.1lar7zzvs-vm0.png&w=96&q=75&dpl=production-34080623326-1']
Browser
[MEDIA] [img alt='Browser' src='/_next/image?url=%2F_next%2Fstatic%2Fmedia%2FBrowser_app_icon.14bg9044ji5tq.png&w=96&q=75&dpl=production-34080623326-1']
[BUTTON] Both Screen & camera
[BUTTON] Screen Screen only
[BUTTON] Camera Camera only
Perfect for speaker notes :) Resize and customise to your liking. Invisible in your videos
### Teleprompter
Stay on topic with our invisible teleprompter. No one will know you're reading from a script.
[MEDIA] [img alt='Invisible recorder — final' src='/_next/image?url=%2F_next%2Fstatic%2Fmedia%2FClean-feed.2cjy541vt0ts2.webp&w=3840&q=75&dpl=production-34080623326-1']
[MEDIA] [img alt='Invisible recorder — recording' src='/_next/image?url=%2F_next%2Fstatic%2Fmedia%2FClean-feed-2.0rmq-905p_468.webp&w=3840&q=75&dpl=production-34080623326-1']
While recording
Final video
### Invisible recorder
Tella's macOS recorder is completely invisible in your videos. Record at ease knowing you always get a clean feed.
### Record system audio
High quality system audio capture. Perfect for screen recording videos, music and other audio.
### Instant upload
Your video is uploaded while you record. So when you're done it's ready to edit or share.
[MEDIA] [img alt='' src='/_next/static/media/Chrome_logo.26efjjd553x53.svg?dpl=production-34080623326-1']
[MEDIA] [img alt='' src='/_next/static/media/Finder_logo.2bas2zs2jje8z.svg?dpl=production-34080623326-1']
[MEDIA] [img alt='' src='/_next/static/media/Windows_logo.1qtueg9eshvhd.svg?dpl=production-34080623326-1']
### Web, Chrome, macOS & Windows
Tella has a native macOS recorder, a native Windows recorder, a web app and a Chrome extension.
[LINK] Learn more  ->  /editor
## Videos that look great, naturally. With complete control, when you need it.
## With complete control , when you need it.
tella.com
[BUTTON] Download
[BUTTON] Preview
[BUTTON] Share
[MEDIA] [img alt='' src='/editor-icon-setup.webp']
Setup
[MEDIA] [img alt='' src='/editor-icon-cut.webp']
Cut
[MEDIA] [img alt='' src='/editor-icon-layout.webp']
Layout
[MEDIA] [img alt='' src='/editor-icon-zoom.webp']
Zoom
[MEDIA] [img alt='' src='/editor-icon-effects.webp']
Effects
[MEDIA] [img alt='' src='/editor-icon-style.webp']
Style
[MEDIA] [img alt='' src='/editor-icon-subs.webp']
Subs
[MEDIA] [img alt='' src='/editor-icon-audio.webp']
Audio
Cut
Mistakes
Find and cut mistakes in your clip.
[BUTTON] Remove mistakes
Silences
1 silence found. Remove to save 0.8 sec.
[BUTTON] Remove 1 silences
Filler words
2 filler words found. Remove to save 0.5 seconds.
[BUTTON] Remove 2 filler words
[MEDIA] [img alt='' src='/marketing-site/editor-bg-lake.jpg']
[MEDIA] [video src='https://ucarecdn.com/761eb60c-f363-4a39-951a-8957732af1f1/' poster='']
[MEDIA] [video src='https://ucarecdn.com/837883b0-a5c5-4d9e-8755-6a9a00eff5f9/' poster='']
Script
×
Okay so here is a roughly end to end uh, walkthrough on how to publish a new article on the Tella help— sorry, on the Tella um, Help Center.
1.0x 00:00 / 00:00
Delete Split
Script
0:00
here
is
a
quick
walkthrough
on
how
publish
a
new
article
on
Tella
center
and
share
it
with
your
team
## Editing tools designed for regular people, not video nerds
[MEDIA] [video src='https://ucarecdn.com/63dc6662-4f69-4037-8999-b9e4671751fc/' poster='']
### Dynamic layouts
Switch between layouts on the fly. Side-by-side, picture-in-picture, full screen and more.
Dive right in
### Edit with text
Time's up for the timeline. The transcript era is here. Edit your video just like a document.
[MEDIA] [video src='https://ucarecdn.com/76d28b97-b842-4ed9-a28c-8c45c91c6bf9/' poster='']
### Audio enhancement
Studio-quality sound in one click. Remove background noise, normalize levels and more.
“So basically um what we're going to do today is walk you through the, uh, the new dashboard. I think it's— sorry, let me restart. The new dashboard lets you ... see all your analytics in one place. And like the coolest part is the um real-time engagement tracking.”
### Remove filler words
You can um and ah all you like, no one will ever know. Cut every filler word with just a click.
[MEDIA] [video src='https://ucarecdn.com/df86ca75-b7ce-4fe9-adf8-3534297fe004/' poster='']
### Automatic zoom effects
Tella automatically adds smooth zoom effects to your screen recordings to highlight clicks.
Email
Password
### Blur sensitive info
Blur out passwords, emails, or anything sensitive with a click.
## Share everywhere
[LINK] Learn more  ->  /sharing
tella.com
[BUTTON] Edit
[BUTTON] Download
[BUTTON] Share
[MEDIA] [video src='https://ucarecdn.com/368c18a3-86b6-49bf-989d-a3dc7f01fc72/' poster='']
Uploading...
[BUTTON] 🔥
[BUTTON] ✅
[BUTTON] 🙏
[BUTTON] 👍
[BUTTON] 💜
[BUTTON] 👀
[BUTTON] 😂
Help Center Walkthru
[MEDIA] [img alt='' src='/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fgrant_avatar.00gbb7u4jmsjj.jpeg&w=32&q=75&dpl=production-34080623326-1']
Grant Shaddick
created a few seconds ago
Overview of new changes to the Help Center
[BUTTON] Learn more
Chapters
0:00 Introduction
Quick overview of the Help Center and what we'll cover.
1:15 Creating an article
How to start a new article and choose the right category.
3:02 Writing and formatting
Using the editor to add headings, images, and code blocks.
5:30 Adding media
Embedding Tella videos and screenshots into your article.
7:45 Review and publish
Previewing your article and making it live for customers.
9:20 Wrap up
Tips for keeping your Help Center organized and up to date.
[BUTTON] 🔥
[BUTTON] ✅
[BUTTON] 🙏
[BUTTON] 👍
[BUTTON] 💜
[BUTTON] 👀
[BUTTON] 😂
### Instant link sharing
Every video gets a shareable link instantly. No uploading, no waiting — just share.
[MEDIA] [img alt='' src='/_next/static/media/Rainbow.33j0r5niqvdzw.svg?dpl=production-34080623326-1']
Download video
[MEDIA] [img alt='' src='/marketing-site/editor_example_thumb.jpg']
Help Center Walkthru
10:19
Size
HD
4K
FPS
30
60
[BUTTON] Download
### 4K + 60 FPS export
Download your videos in stunning 4K at up to 60 FPS for crisp, smooth playback.
intellagence.ai/docs
Docs
[BUTTON] Account
[MEDIA] [video src='https://ucarecdn.com/368c18a3-86b6-49bf-989d-a3dc7f01fc72/' poster='']
### Embeddable player
Add your videos anywhere with a simple embed code. Blogs, docs, help centers — it all works.
[BUTTON] Instant link sharing Record in up to 4K resolution with our web app, Chrome extension, native macOS app or native Windows app.
[BUTTON] 4K + 60 FPS export Everything is uploaded in the background while you record. Ready to edit and share as soon as you're done recording.
[BUTTON] Embeddable player Stay on script with a built-in teleprompter. Jot down speaker notes or play back your script to read line-by-line.
## The unexamined video is not worth making
[BUTTON] Track views Track how many people watch your videos, where they come from, and when they watch.
[BUTTON] Monitor engagement See exactly where viewers drop off, rewatch, or skip ahead in your video.
[BUTTON] Analyze funnels Measure the journey from play to CTA click and understand your conversion rate.
### Total views
12,847
### Average viewed
67%
100 %
52 %
25 %
Video plays
Video completions
CTA clicks
Invite people
[BUTTON] Grant Shaddick Editor
[BUTTON] Michiel Westerbeek Editor
[BUTTON] Johnny Lin Viewer
[BUTTON] John Soutar Editor
[BUTTON] Jaap Frolich Editor
[BUTTON] Louise de Sadeleer Viewer
[BUTTON] Kent de Bruin Editor
Playlists Personal 💬 Video messages 9
🐛 Bugs 14
📝 Drafts 4
💡 Ideas 6
Shared 📋 Project updates 7
🚶 Walkthrus 5
📣 Social demos 3
🤝 Customer calls 12
🎯 Sprint reviews 8
Workspace ✨ New features 11
🛟 Help Center 17
📈 Marketing 8
🚀 Project Warpspeed 6
👋 Onboarding 9
📚 Training 13
Playlists Personal 🏗️ WIP 5
Workspace ▶️ YouTube channel 42
🌍 Community Tutorials 18
📚 Course #1 12
📚 Course #2 8
👋 Community Onboarding 3
❓ FAQ 7
🎤 Webinars 5
📣 Social 9
Playlists Personal 🎬 Demos 8
📝 Drafts 3
💬 Video messages 14
Shared 🤝 Customer Demos 6
💰 Proposals 4
Workspace 📖 SOPs 11
🛟 Help Center 17
🚀 Warpspeed 9
[MEDIA] [img alt='Slack' src='/marketing-site/Slack_icon.svg']
[MEDIA] [img alt='Notion' src='/marketing-site/Notion_icon.svg']
[MEDIA] [img alt='Linear' src='/marketing-site/Linear_icon.svg']
[MEDIA] [img alt='Zapier' src='/marketing-site/Zapier_icon.svg']
[MEDIA] [img alt='Drive' src='/marketing-site/Drive_icon.svg']
[MEDIA] [img alt='Relay' src='/marketing-site/Relay_icon.svg']
[MEDIA] [img alt='MCP' src='/marketing-site/MCP_icon.svg']
## From our team to yours
[BUTTON] Collaborate Add teammates as editors or viewers and control access to every video.
[BUTTON] Stay organised Group videos into playlists by team, project, or topic to keep everything easy to find.
[BUTTON] Integrate with your workflow Connect Tella to Slack, Notion, Linear, and the tools your team already uses.
## More videos. Less subscriptions.
Swap four tools your team use occasionally with one your team uses every day.
Video messaging
Long-form editing
Product demos
Video hosting
Video messaging
Long-form editing
Product demos
Video hosting
[MEDIA] [img alt='' src='/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Floom_comp.0nz47ob7uv8wt.png&w=128&q=75&dpl=production-34080623326-1']
[MEDIA] [img alt='' src='/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fvimeo_comp.31-562jk13yes.png&w=128&q=75&dpl=production-34080623326-1']
[MEDIA] [img alt='' src='/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fdescript_comp.0t6rt8tzoifqb.png&w=128&q=75&dpl=production-34080623326-1']
[MEDIA] [img alt='' src='/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fss_comp.3f29pqbia4h1x.png&w=128&q=75&dpl=production-34080623326-1']
[MEDIA] [img alt='' src='/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fwistia_comp.267zd54j7ysxc.png&w=128&q=75&dpl=production-34080623326-1']
[MEDIA] [img alt='' src='/_next/static/media/grandient_icon_glow.1obhpa_kl9mju.webp?dpl=production-34080623326-1']
[MEDIA] [img alt='Tella' src='/_next/static/media/Tella Gradient Icon.1dsz42ve46x5-.webp?dpl=production-34080623326-1']
## Made with Tella
Beautiful, professional videos.
No matter what you record.
[MEDIA] [video src='' poster='/marketing-site/jay_clouse_testimonial_v2_poster.webp']
Jay Clouse Founder of Creator Science
[MEDIA] [video src='' poster='/marketing-site/willem_wijnans_testimonial_poster.webp']
Willem Wijnans GTM at Ashby
[MEDIA] [video src='' poster='/marketing-site/kim_hacker_testimonial_v2_poster.webp']
Kim Hacker COO at Arrows
[MEDIA] [video src='https://ucarecdn.com/9c865da3-2947-4310-ac49-35e66baccf2d/' poster='/marketing-site/customer_testimonial_poster.webp']
Shubham Sharma 300K subscribers on YouTube
[MEDIA] [video src='https://ucarecdn.com/9b8ae5a7-8430-49f8-840b-fa15d311641b/' poster='/marketing-site/ian_white_testimonial_poster.webp']
Ian White Founder & CEO at ChartHop
[MEDIA] [video src='https://ucarecdn.com/613e5fa9-4107-41ed-911d-2e470dbba8ab/' poster='/marketing-site/sandra_djajic_testimonial_poster.webp']
Sandra Đajić Growth at Chatbase
[MEDIA] [video src='https://ucarecdn.com/78049bb8-2cac-4764-ba58-b7eae31ea359/' poster='/marketing-site/alex_finn_testimonial_poster.webp']
Alex Finn OpenClaw Masterclass
[MEDIA] [video src='https://ucarecdn.com/4ea4201a-058b-4a2f-9c22-dc6f265f8034/' poster='/marketing-site/louise_desadeleer_testimonial_poster.webp']
Louise de Sadeleer Queen of LinkedIn
[MEDIA] [video src='https://ucarecdn.com/f05177c6-8dfe-400e-82f8-33afb56f8b0d/' poster='/marketing-site/max_musing_testimonial_poster.webp']
Max Musing Founder of Basedash
[MEDIA] [video src='https://ucarecdn.com/9111e565-8dce-4667-8982-6f06b4db7f06/' poster='/marketing-site/elizabeth_lin_testimonial_poster.webp']
Elizabeth Lin Design Program Manager at Ramp
[MEDIA] [video src='' poster='/marketing-site/gusten_sun_testimonial_poster.webp']
Gusten Sun 40K subscribers on YouTube
[MEDIA] [video src='' poster='/marketing-site/andrew_verrilli_testimonial_poster.webp']
Andrew Verrilli GTM at Replit
[MEDIA] [video src='' poster='/marketing-site/william_sayer_testimonial_poster.webp']
William Sayer Customer Enablement at Bolt.new
[MEDIA] [video src='' poster='/marketing-site/george_efremidze_testimonial_poster.webp']
George Efremidze Account Executive at AssemblyAI
## FAQ
[BUTTON] What is Tella?
Tella records your screen, camera, and audio, and comes with a full editor: trim the rambling, add zooms, change layouts, clean up the sound. Share the video with a link or export in up to 4K. Runs on
[LINK] Mac  ->  /mac
,
[LINK] Windows  ->  /windows
, and in the browser.
[BUTTON] Can I record my screen online without downloading anything?
Yes, the web recorder runs entirely in your browser. There's also a
[LINK] Chrome extension  ->  /chrome
, and
[LINK] Mac  ->  /mac
and
[LINK] Windows  ->  /windows
apps.
[BUTTON] Does Tella record audio with the screen?
Yes — your microphone and your computer's audio.
[LINK] Studio Voice  ->  /studio-voice
can fix rough mic audio in the editor.
[BUTTON] Can I record my screen and webcam at the same time?
Yes, as separate tracks. Arrange them however you like — side by side, camera bubble, full-screen camera — or let
[LINK] Auto Layouts  ->  /auto-layouts
pick for you.
[BUTTON] Does Tella work on Mac and Windows?
Yes, native apps for both
[LINK] Mac  ->  /mac
and
[LINK] Windows  ->  /windows
. Chromebooks and Linux can use the web recorder.
[BUTTON] Is there a time limit on recordings?
Clips can be up to 6 hours long, and you can combine as many as you need. Recordings go up to 4K, and videos never expire.
[BUTTON] Is Tella free?
Every account starts with a 7-day free trial of the full Pro plan — no credit card. After that,
[LINK] paid plans  ->  /pricing
start at $13/month.
[BUTTON] Does Tella add a watermark to my videos?
No, never on the video itself. Trial accounts show a small “Made with Tella” badge on the share page; on paid plans it's gone.
[BUTTON] How is Tella different from Loom?
Recording is just as quick, but Tella adds a real editor, so a stumble doesn't mean re-recording. There's a
[LINK] migration tool  ->  /switch
for your Loom library, and a
[LINK] roundup  ->  /blog/best-screen-recording-software
comparing the ten most popular recorders.
## Record better videos, faster
[LINK] Start now  ->  https://www.tella.tv/api/signup
$ /$ /&
```

---

## Pricing (headline capture — a dedicated pricing doc goes deeper)

**URL:** https://www.tella.com/pricing

```
META title: Pricing | Tella
META description: Simple per-user pricing. Record, edit, and share polished videos with Tella.
META og:title: Pricing | Tella
META og:description: Your all-in-one screen recorder, to create incredible product demos, tutorials, courses, for Mac & Windows.
```

```
& &
# Pricing
Monthly Annual 50% off
Users:
### Pro
$ 0 1 2 3 4 5 6 7 8 9 0 1 2 3 4 5 6 7 8 9 per user/month
Everything you need to create and share professional videos.
Unlimited videos
106 languages
Export in 4K
Team collaboration
Track analytics
[LINK] Buy now  ->  https://www.tella.tv/api/signup?redirectTo=/settings/billing
### Premium
$ 0 1 2 3 4 5 6 7 8 9 0 1 2 3 4 5 6 7 8 9 per user/month
Advanced features for teams who need more control.
Everything in Pro
Add a custom domain
Domain restriction
Remove Tella branding
Export at 60 FPS
Advanced analytics
[LINK] Buy now  ->  https://www.tella.tv/api/signup?redirectTo=/settings/billing
### Enterprise
Custom
Custom solutions for teams with specific requirements.
Everything in Premium
SSO & SCIM
Shared Slack channel
Personalized onboarding
Volume discounts
[LINK] Contact sales  ->  /enterprise
[MEDIA] [img alt='Raf Gaito' src='/marketing-site/Raf_Gaito.jpg']
Raf Gaito YouTuber If I'm growing quickly on YouTube, I owe it also to Tella Mar 12, 2026
[MEDIA] [img alt='Antoine Sudan' src='/marketing-site/Antoine_Sudan.jpeg']
Antoine Sudan Founder of WEDO Tella has transformed how we sell. Feb 28, 2026
[MEDIA] [img alt='Josh Hayman' src='/marketing-site/Josh_Hayman.jpeg']
Josh Hayman Co-founder of Interact We're super happy to have found Tella Jan 15, 2026
[MEDIA] [img alt='Mani Yadla' src='/marketing-site/Mani_Yadla.jpg']
Mani Yadla Engineer at Fairblock It's simple, does exactly what you need, and feels really well made. Dec 3, 2025
[MEDIA] [img alt='Mike Futia' src='/marketing-site/Mike_Futia.jpg']
Mike Futia Founder of AI Automation Made Easy Best new tool for recording is Tella Nov 19, 2025
[MEDIA] [img alt='Steven Tey' src='/marketing-site/Steven_Tey.jpeg']
Steven Tey Founder of Dub Signed up for it earlier this year and never looked back. Oct 7, 2025
[MEDIA] [img alt='TG' src='/marketing-site/TG.jpg']
TG Partnerships at Ship 30 for 30 I love Tella Sep 22, 2025
[MEDIA] [img alt='Elizabeth Lin' src='/marketing-site/Elizabeth_Lin.jpeg']
Elizabeth Lin Founder of Design Is a Party Highly recommend checking it out Aug 14, 2025
[MEDIA] [img alt='David Paffenholz' src='/marketing-site/David_Paffenholz.jpeg']
David Paffenholz Co-founder of Juicebox Tella is awesome! Jul 30, 2025
[MEDIA] [img alt='Raf Gaito' src='/marketing-site/Raf_Gaito.jpg']
Raf Gaito YouTuber If I'm growing quickly on YouTube, I owe it also to Tella Mar 12, 2026
[MEDIA] [img alt='Antoine Sudan' src='/marketing-site/Antoine_Sudan.jpeg']
Antoine Sudan Founder of WEDO Tella has transformed how we sell. Feb 28, 2026
[MEDIA] [img alt='Josh Hayman' src='/marketing-site/Josh_Hayman.jpeg']
Josh Hayman Co-founder of Interact We're super happy to have found Tella Jan 15, 2026
[MEDIA] [img alt='Mani Yadla' src='/marketing-site/Mani_Yadla.jpg']
Mani Yadla Engineer at Fairblock It's simple, does exactly what you need, and feels really well made. Dec 3, 2025
[MEDIA] [img alt='Mike Futia' src='/marketing-site/Mike_Futia.jpg']
Mike Futia Founder of AI Automation Made Easy Best new tool for recording is Tella Nov 19, 2025
[MEDIA] [img alt='Steven Tey' src='/marketing-site/Steven_Tey.jpeg']
Steven Tey Founder of Dub Signed up for it earlier this year and never looked back. Oct 7, 2025
[MEDIA] [img alt='TG' src='/marketing-site/TG.jpg']
TG Partnerships at Ship 30 for 30 I love Tella Sep 22, 2025
[MEDIA] [img alt='Elizabeth Lin' src='/marketing-site/Elizabeth_Lin.jpeg']
Elizabeth Lin Founder of Design Is a Party Highly recommend checking it out Aug 14, 2025
[MEDIA] [img alt='David Paffenholz' src='/marketing-site/David_Paffenholz.jpeg']
David Paffenholz Co-founder of Juicebox Tella is awesome! Jul 30, 2025
## Compare plans
Pro $ 13 / month
[LINK] Buy now  ->  https://www.tella.tv/api/signup?redirectTo=/settings/billing
Premium $ 19 / month
[LINK] Buy now  ->  https://www.tella.tv/api/signup?redirectTo=/settings/billing
Enterprise Custom pricing
[LINK] Contact sales  ->  /enterprise
[BUTTON] Pro
Recording
Screen recording
Webcam recording
Microphone recording
System audio recording
Teleprompter
Recording resolution Up to 4K
Up to 4K
Recording length Limit for one clip. Combine multiple clips for longer. 6 hours
6 hours
Transcription 106 languages
106 languages
Editing
Timeline editing
Transcript editing
AI mistakes finder
Buffer removal
Silence removal
Filler word removal
Layout editing
Auto Layouts
Zoom effects
Auto Zoom
Blur
Highlight
Backgrounds
Borders
Subtitle editing
Subtitle styling
Screen cropping
Camera reframing
Audio level editing
AI audio enhancement
Background music
Adjust canvas size
Logo overlay
Sharing & storage
Video expiry Unlimited
Unlimited
Video hosting
Embedded player
Custom branding
Custom domain
Password protection
Domain restriction Restricts which domains embedded videos can be accessed on.
White-label Remove Tella branding from video pages.
Title & description AI generated, manually editable
Video chapters AI generated, manually editable
Comments
Reactions
Call-to-action buttons
Playback speed control
AI document generation Create docs from your videos.
Download
Video export
Audio export
Separate clips export
Raw recordings export
Thumbnail export
Subtitles export
Playback speed & timelapse
4K
60 FPS Up to 5 mins
Up to 5 mins
Analytics
Total views
Unique viewers
Watch time
Engagement
Conversion funnels
Individual viewers Last 5
Last 5
Traffic sources Top 5
Top 5
Viewer locations Top 5
Top 5
History Up to 30 days
All time
Up to 30 days
Organization & collaboration
User management
Personal playlists
Shared playlists
Team playlists
Public playlists
Apps & integrations
Native macOS recorder
Native Windows recorder
Chrome extension
Slack integration
Notion integration
Linear integration
Support & security
Email support
Priority support
Shared Slack channel
SSO / SAML
SCIM
Loom migration tool
Batch import tool
## FAQ
[BUTTON] Should I upgrade to Pro or Premium?
If you are planning to share lots of videos with your audience — users, customers, followers — you should upgrade to Tella Premium. If not, Tella Pro should be enough. You can also change plans any time.
[BUTTON] Do you offer SSO and/or SCIM?
Yes, SSO and SCIM are available as add-ons on any paid plan, and included with Enterprise. Learn more on our
[LINK] Enterprise page  ->  /enterprise
.
[BUTTON] Do you offer any education discounts?
Yes, check out our
[LINK] Tella for Education  ->  /for-education
program.
[BUTTON] Do you offer any nonprofit discounts?
Yes, check out our
[LINK] Tella for Good  ->  /for-nonprofit
program.
[BUTTON] Can I cancel at any time?
Yes, you can cancel at any time. Your subscription will stop at the end of that billing period. So if you're on a monthly subscription and you cancel in March, you won't be charged for April onwards.
## Record better videos, faster
[LINK] Start now  ->  https://www.tella.tv/api/signup
$ /$ /& /&
```

---

## Features hub

**URL:** https://www.tella.com/features

```
META title: Features | Tella
META description: Explore all of Tella's features for recording, editing, and sharing videos.
META og:title: Features | Tella
META og:description: Your all-in-one screen recorder, to create incredible product demos, tutorials, courses, for Mac & Windows.
```

```
& &
# Features
Everything you need to record, edit, and share beautiful videos.
[BUTTON] Core
[BUTTON] Apps
[BUTTON] Record
[BUTTON] Edit
[BUTTON] Share
## Core
[LINK] Recorder Capture your screen, camera, or both with a single click.  ->  /recorder
[LINK] Editor Trim, crop, and polish your videos in a powerful web editor.  ->  /editor
[LINK] Sharing Share instantly with a link — embed, download, or present.  ->  /sharing
[LINK] Analytics Track who watched, how long, and where they dropped off.  ->  /video-analytics
[LINK] MCP Connect AI agents to edit, export, and organise your videos.  ->  /mcp
## Apps
[LINK] macOS App Record 4K videos natively on your Mac.  ->  /mac
[LINK] Windows App Record and edit videos on Windows.  ->  /windows
[LINK] Chrome Extension Record videos from wherever you browse.  ->  /chrome
[LINK] Slack App Record and share videos directly in Slack.  ->  /slack
## Record
[LINK] Chrome Extension Record videos from wherever you browse with Tella.  ->  /features/chrome-extension-recorder
[LINK] Mac App Record 4K videos on your Mac.  ->  /features/mac-app
[LINK] Speaker Notes Show your talking points while recording your video.  ->  /features/speaker-notes
[LINK] Video Clips Record multiple clips instead of one long take.  ->  /features/clips
[LINK] Video Uploads Upload videos, then edit and share them with Tella.  ->  /features/video-upload
[LINK] Web Recorder Record screen & camera in your favorite browser.  ->  /features/online-video-recorder
## Edit
[LINK] AI Editing Remove filler words & silences instantly. Trim your video by editing the transcript.  ->  /features/ai-editing
[LINK] AI Video Title Automatically generate a catchy title for your video.  ->  /features/ai-video-title
[LINK] Automated Subtitles Transcripts generated instantly + editable in Tella.  ->  /features/automated-subtitles
[LINK] Cropping Easily remove the unwanted parts of your screen.  ->  /features/video-cropping
[LINK] Custom Backgrounds Add a fancy background to your video recordings.  ->  /features/custom-backgrounds
[LINK] Multi-Layouts Change camera & screen positions on the fly.  ->  /features/multi-layouts
[LINK] Reusable Video Clips Reuse your favorite intro in your next video.  ->  /features/reuse-video-clips
[LINK] Splitting Quickly remove mistakes or unwanted parts.  ->  /features/video-splitting
[LINK] Transitions Add smooth layout changes to your videos.  ->  /features/transitions
[LINK] Trimming Effortlessly trim your video recordings in Tella.  ->  /features/video-trimming
[LINK] Zoom Effects Add dynamism to your videos.  ->  /features/zoom
[LINK] Media Layouts Add images, video, and b-roll with layouts arranged automatically.  ->  /media
[LINK] Overlays Add text, images, videos, and sound effects over your recordings.  ->  /overlays
## Share
[LINK] 4K Exports Export high-quality, professional videos with Tella.  ->  /features/4k-export
[LINK] Call-To-Action Buttons Add a button next to your video in Tella.  ->  /features/call-to-action-button
[LINK] Custom Branding Add your logo, colors, and call to action.  ->  /features/custom-branding
[LINK] Custom Domain Feature your videos on your website.  ->  /features/custom-domain
[LINK] Embeddable Video Player Embed your video on any website with Tella.  ->  /features/embeddable-video-player
[LINK] GIF Thumbnail Generate an animated GIF from any video in Tella.  ->  /features/gif-thumbnails-generator
[LINK] Link Sharing Share your video as a link in 1-click.  ->  /features/share-link
[LINK] Public Playlists Create and share your own video playlists.  ->  /features/public-playlists
[LINK] Video Indexing Get your video listed in Google Search Results.  ->  /features/video-indexing
[LINK] Viewer Comments Get reactions and feedback on your videos.  ->  /features/viewer-comment
[LINK] Viewer Downloads No more large file uploads on WeTransfer.  ->  /features/viewer-download
## Record better videos, faster
[LINK] Start now  ->  https://www.tella.tv/api/signup
$ /$ /& /&
```

---

## Recorder (core product pillar)

**URL:** https://www.tella.com/recorder

```
META title: Online Screen Recorder | Tella
META description: Tella is an online screen recorder that captures your screen, camera, microphone, and system audio right in your browser — no downloads. Record, edit with AI, and share with a link.
META og:title: Online Screen Recorder | Tella
META og:description: Your all-in-one screen recorder, to create incredible product demos, tutorials, courses, for Mac & Windows.
```

```
& &
# Record anything, from anywhere
Screen, camera, or both — Tella's recorder captures everything you need in one take. No installs, no complexity.
[LINK] Start recording  ->  https://www.tella.tv/api/signup
[MEDIA] [img alt='' src='/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fmacos-original-icon.0n5s0sp6nwvr2.png&w=128&q=75&dpl=production-34080623326-1']
Projects
[MEDIA] [img alt='' src='/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fmacos-original-icon.0n5s0sp6nwvr2.png&w=128&q=75&dpl=production-34080623326-1']
Documents
[MEDIA] [img alt='' src='/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fmacos-original-icon.0n5s0sp6nwvr2.png&w=128&q=75&dpl=production-34080623326-1']
Downloads
gridbook.app
Q2 video metrics
File Edit View Insert Format Data Tools Help
Share
M
B8
fx
=SUM(B2:B7)
A
B
C
D
E
1
Campaign
Views
Avg. watch
CTR
Status
2
Onboarding series
1,284
64%
3.2%
Live
3
Product demo — AI editor
2,156
71%
4.8%
Live
4
Webinar replay (Apr)
842
38%
1.6%
Needs edit
5
Customer story — Arc
617
55%
2.4%
In review
6
Changelog walkthrough
1,902
47%
2.1%
Live
7
Sales enablement
433
29%
0.9%
Draft
8
Total
7,234
9
10
11
12
13
14
15
16
17
18
19
20
21
22
23
24
25
26
27
28
Q2 2026
Q1 2026
Raw data
[MEDIA] [video src='https://ucarecdn.com/837883b0-a5c5-4d9e-8755-6a9a00eff5f9/' poster='']
00:00
Cancel
Pause
Restart
Finder
[MEDIA] [img alt='Finder' src='/_next/image?url=%2F_next%2Fstatic%2Fmedia%2FFinder_app_icon.2_wnmtlddr0wd.png&w=96&q=75&dpl=production-34080623326-1']
Tella
[MEDIA] [img alt='Tella' src='/_next/image?url=%2F_next%2Fstatic%2Fmedia%2FTella_app_icon.1lar7zzvs-vm0.png&w=96&q=75&dpl=production-34080623326-1']
Browser
[MEDIA] [img alt='Browser' src='/_next/image?url=%2F_next%2Fstatic%2Fmedia%2FBrowser_app_icon.14bg9044ji5tq.png&w=96&q=75&dpl=production-34080623326-1']
[BUTTON] Both Screen & camera
[BUTTON] Screen Screen only
[BUTTON] Camera Camera only
[MEDIA] [img alt='Raf Gaito' src='/marketing-site/Raf_Gaito.jpg']
Raf Gaito YouTuber If I'm growing quickly on YouTube, I owe it also to Tella Mar 12, 2026
[MEDIA] [img alt='Antoine Sudan' src='/marketing-site/Antoine_Sudan.jpeg']
Antoine Sudan Founder of WEDO Tella has transformed how we sell. Feb 28, 2026
[MEDIA] [img alt='Josh Hayman' src='/marketing-site/Josh_Hayman.jpeg']
Josh Hayman Co-founder of Interact We're super happy to have found Tella Jan 15, 2026
[MEDIA] [img alt='Mani Yadla' src='/marketing-site/Mani_Yadla.jpg']
Mani Yadla Engineer at Fairblock It's simple, does exactly what you need, and feels really well made. Dec 3, 2025
[MEDIA] [img alt='Mike Futia' src='/marketing-site/Mike_Futia.jpg']
Mike Futia Founder of AI Automation Made Easy Best new tool for recording is Tella Nov 19, 2025
[MEDIA] [img alt='Steven Tey' src='/marketing-site/Steven_Tey.jpeg']
Steven Tey Founder of Dub Signed up for it earlier this year and never looked back. Oct 7, 2025
[MEDIA] [img alt='TG' src='/marketing-site/TG.jpg']
TG Partnerships at Ship 30 for 30 I love Tella Sep 22, 2025
[MEDIA] [img alt='Elizabeth Lin' src='/marketing-site/Elizabeth_Lin.jpeg']
Elizabeth Lin Founder of Design Is a Party Highly recommend checking it out Aug 14, 2025
[MEDIA] [img alt='David Paffenholz' src='/marketing-site/David_Paffenholz.jpeg']
David Paffenholz Co-founder of Juicebox Tella is awesome! Jul 30, 2025
[MEDIA] [img alt='Raf Gaito' src='/marketing-site/Raf_Gaito.jpg']
Raf Gaito YouTuber If I'm growing quickly on YouTube, I owe it also to Tella Mar 12, 2026
[MEDIA] [img alt='Antoine Sudan' src='/marketing-site/Antoine_Sudan.jpeg']
Antoine Sudan Founder of WEDO Tella has transformed how we sell. Feb 28, 2026
[MEDIA] [img alt='Josh Hayman' src='/marketing-site/Josh_Hayman.jpeg']
Josh Hayman Co-founder of Interact We're super happy to have found Tella Jan 15, 2026
[MEDIA] [img alt='Mani Yadla' src='/marketing-site/Mani_Yadla.jpg']
Mani Yadla Engineer at Fairblock It's simple, does exactly what you need, and feels really well made. Dec 3, 2025
[MEDIA] [img alt='Mike Futia' src='/marketing-site/Mike_Futia.jpg']
Mike Futia Founder of AI Automation Made Easy Best new tool for recording is Tella Nov 19, 2025
[MEDIA] [img alt='Steven Tey' src='/marketing-site/Steven_Tey.jpeg']
Steven Tey Founder of Dub Signed up for it earlier this year and never looked back. Oct 7, 2025
[MEDIA] [img alt='TG' src='/marketing-site/TG.jpg']
TG Partnerships at Ship 30 for 30 I love Tella Sep 22, 2025
[MEDIA] [img alt='Elizabeth Lin' src='/marketing-site/Elizabeth_Lin.jpeg']
Elizabeth Lin Founder of Design Is a Party Highly recommend checking it out Aug 14, 2025
[MEDIA] [img alt='David Paffenholz' src='/marketing-site/David_Paffenholz.jpeg']
David Paffenholz Co-founder of Juicebox Tella is awesome! Jul 30, 2025
## Everything you need to record like a pro
Perfect for speaker notes :) Resize and customise to your liking. Invisible in your videos
### Teleprompter
Stay on topic with our invisible teleprompter. No one will know you're reading from a script.
[MEDIA] [video src='https://ucarecdn.com/837883b0-a5c5-4d9e-8755-6a9a00eff5f9/' poster='']
00:00
Cancel
Pause
Restart
### See yourself
Monitor your camera preview while you record so you never worry about how you look on camera.
### Instant upload
Your video is uploaded while you record. So when you're done it's ready to edit or share.
### Pause
Pause your recording at any time and pick up right where you left off. Gather your thoughts without breaking the flow.
### Record system audio
High quality system audio capture. Perfect for screen recording videos, music and other audio.
[MEDIA] [img alt='Intro' src='/marketing-site/clip-thumb-intro.webp']
Intro 01:12
[MEDIA] [img alt='Demo' src='/marketing-site/clip-thumb-demo.webp']
Demo 02:30
[MEDIA] [img alt='Outro' src='/marketing-site/clip-thumb-outro.webp']
Outro 00:52
### Record in clips
Record your video in smaller clips that are automatically combined. Re-do, re-arrange or remove clips after recording.
[LINK] Native macOS app Capture your screen and camera in 4K with high quality system audio and native performance and ergonomics.  ->  /mac
[LINK] Native Windows app 4K screen and camera recording with system audio capture, designed for Windows.  ->  /windows
### Web recorder
Start recording right inside your browser. Capture your screen, camera and mic without downloading or installing anything.
[LINK] Chrome extension Launch the Tella Chrome extension from wherever you're working or browsing. Start recording your screen and camera in a couple clicks.  ->  /chrome
## FAQ
[BUTTON] Do I need to install anything to record?
No, Tella works entirely in your web browser. Just sign into your account on the web and you can record, edit and share. There are also native recording apps for Mac and Windows, as well as a browser extension.
[BUTTON] Can I record my screen and camera at the same time?
Yes, you can record your screen and camera at the same time. Your screen and camera will be recorded as separate streams that you can edit afterwards. You can also record screen-only or camera-only.
[BUTTON] What resolution can I record in?
Tella records in up to 4K resolution. The final output quality depends on your screen resolution and export settings.
[BUTTON] Is there a time limit on recordings?
Each clip can be up to 6 hours long. You can record multiple clips and combine them for longer videos.
[BUTTON] Can I blur my camera background while recording?
Yes, Tella's web recorder has a background blur feature. To blur your camera background when recording with the Tella Mac app you can use the native macOS camera blur feature: Portrait mode.
[BUTTON] How does Tella compare to other online screen recorders?
Most online screen recorders stop at capture — you still need somewhere to edit and host the video. Tella's web recorder feeds the full Tella editor with AI cuts, zooms, and subtitles, then hosts the result on a shareable page with analytics. We compared the ten most popular tools, including
[LINK] Loom  ->  /alternatives/loom
and ScreenPal, in our
[LINK] best screen recording software roundup  ->  /blog/best-screen-recording-software
.
## Record better videos, faster
[LINK] Start now  ->  https://www.tella.tv/api/signup
$ /$ /& /&
```

---

## Editor (core product pillar)

**URL:** https://www.tella.com/editor

```
META title: Editor | Tella
META description: Edit videos with Tella's timeline editor and AI-powered tools. Trim, crop, add effects, and polish your videos in minutes.
META og:title: Editor | Tella
META og:description: Your all-in-one screen recorder, to create incredible product demos, tutorials, courses, for Mac & Windows.
```

```
& &
# Edit with speed and precision
A timeline editor built for speed. Trim, rearrange, and polish your videos with AI-powered tools that handle the tedious work for you.
[LINK] Try the editor  ->  https://www.tella.tv/api/signup
tella.com
[BUTTON] Download
[BUTTON] Preview
[BUTTON] Share
[MEDIA] [img alt='' src='/editor-icon-setup.webp']
Setup
[MEDIA] [img alt='' src='/editor-icon-cut.webp']
Cut
[MEDIA] [img alt='' src='/editor-icon-layout.webp']
Layout
[MEDIA] [img alt='' src='/editor-icon-zoom.webp']
Zoom
[MEDIA] [img alt='' src='/editor-icon-effects.webp']
Effects
[MEDIA] [img alt='' src='/editor-icon-style.webp']
Style
[MEDIA] [img alt='' src='/editor-icon-subs.webp']
Subs
[MEDIA] [img alt='' src='/editor-icon-audio.webp']
Audio
Cut
Mistakes
Find and cut mistakes in your clip.
[BUTTON] Remove mistakes
Silences
1 silence found. Remove to save 0.8 sec.
[BUTTON] Remove 1 silences
Filler words
2 filler words found. Remove to save 0.5 seconds.
[BUTTON] Remove 2 filler words
[MEDIA] [img alt='' src='/marketing-site/editor-bg-lake.jpg']
[MEDIA] [video src='https://ucarecdn.com/761eb60c-f363-4a39-951a-8957732af1f1/' poster='']
[MEDIA] [video src='https://ucarecdn.com/837883b0-a5c5-4d9e-8755-6a9a00eff5f9/' poster='']
Script
×
Okay so here is a roughly end to end uh, walkthrough on how to publish a new article on the Tella help— sorry, on the Tella um, Help Center.
1.0x 00:00 / 00:00
Delete Split
Script
0:00
here
is
a
quick
walkthrough
on
how
publish
a
new
article
on
Tella
center
and
share
it
with
your
team
[MEDIA] [img alt='Raf Gaito' src='/marketing-site/Raf_Gaito.jpg']
Raf Gaito YouTuber If I'm growing quickly on YouTube, I owe it also to Tella Mar 12, 2026
[MEDIA] [img alt='Antoine Sudan' src='/marketing-site/Antoine_Sudan.jpeg']
Antoine Sudan Founder of WEDO Tella has transformed how we sell. Feb 28, 2026
[MEDIA] [img alt='Josh Hayman' src='/marketing-site/Josh_Hayman.jpeg']
Josh Hayman Co-founder of Interact We're super happy to have found Tella Jan 15, 2026
[MEDIA] [img alt='Mani Yadla' src='/marketing-site/Mani_Yadla.jpg']
Mani Yadla Engineer at Fairblock It's simple, does exactly what you need, and feels really well made. Dec 3, 2025
[MEDIA] [img alt='Mike Futia' src='/marketing-site/Mike_Futia.jpg']
Mike Futia Founder of AI Automation Made Easy Best new tool for recording is Tella Nov 19, 2025
[MEDIA] [img alt='Steven Tey' src='/marketing-site/Steven_Tey.jpeg']
Steven Tey Founder of Dub Signed up for it earlier this year and never looked back. Oct 7, 2025
[MEDIA] [img alt='TG' src='/marketing-site/TG.jpg']
TG Partnerships at Ship 30 for 30 I love Tella Sep 22, 2025
[MEDIA] [img alt='Elizabeth Lin' src='/marketing-site/Elizabeth_Lin.jpeg']
Elizabeth Lin Founder of Design Is a Party Highly recommend checking it out Aug 14, 2025
[MEDIA] [img alt='David Paffenholz' src='/marketing-site/David_Paffenholz.jpeg']
David Paffenholz Co-founder of Juicebox Tella is awesome! Jul 30, 2025
[MEDIA] [img alt='Raf Gaito' src='/marketing-site/Raf_Gaito.jpg']
Raf Gaito YouTuber If I'm growing quickly on YouTube, I owe it also to Tella Mar 12, 2026
[MEDIA] [img alt='Antoine Sudan' src='/marketing-site/Antoine_Sudan.jpeg']
Antoine Sudan Founder of WEDO Tella has transformed how we sell. Feb 28, 2026
[MEDIA] [img alt='Josh Hayman' src='/marketing-site/Josh_Hayman.jpeg']
Josh Hayman Co-founder of Interact We're super happy to have found Tella Jan 15, 2026
[MEDIA] [img alt='Mani Yadla' src='/marketing-site/Mani_Yadla.jpg']
Mani Yadla Engineer at Fairblock It's simple, does exactly what you need, and feels really well made. Dec 3, 2025
[MEDIA] [img alt='Mike Futia' src='/marketing-site/Mike_Futia.jpg']
Mike Futia Founder of AI Automation Made Easy Best new tool for recording is Tella Nov 19, 2025
[MEDIA] [img alt='Steven Tey' src='/marketing-site/Steven_Tey.jpeg']
Steven Tey Founder of Dub Signed up for it earlier this year and never looked back. Oct 7, 2025
[MEDIA] [img alt='TG' src='/marketing-site/TG.jpg']
TG Partnerships at Ship 30 for 30 I love Tella Sep 22, 2025
[MEDIA] [img alt='Elizabeth Lin' src='/marketing-site/Elizabeth_Lin.jpeg']
Elizabeth Lin Founder of Design Is a Party Highly recommend checking it out Aug 14, 2025
[MEDIA] [img alt='David Paffenholz' src='/marketing-site/David_Paffenholz.jpeg']
David Paffenholz Co-founder of Juicebox Tella is awesome! Jul 30, 2025
## Editing tools designed for regular people, not video nerds
[MEDIA] [video src='https://ucarecdn.com/63dc6662-4f69-4037-8999-b9e4671751fc/' poster='']
### Dynamic layouts
Switch between layouts on the fly. Side-by-side, picture-in-picture, full screen and more.
Dive right in
### Edit with text
Time's up for the timeline. The transcript era is here. Edit your video just like a document.
[MEDIA] [video src='https://ucarecdn.com/76d28b97-b842-4ed9-a28c-8c45c91c6bf9/' poster='']
### Audio enhancement
Studio-quality sound in one click. Remove background noise, normalize levels and more.
“So basically um what we're going to do today is walk you through the, uh, the new dashboard. I think it's— sorry, let me restart. The new dashboard lets you ... see all your analytics in one place. And like the coolest part is the um real-time engagement tracking.”
### Remove filler words
You can um and ah all you like, no one will ever know. Cut every filler word with just a click.
[MEDIA] [video src='https://ucarecdn.com/df86ca75-b7ce-4fe9-adf8-3534297fe004/' poster='']
### Automatic zoom effects
Tella automatically adds smooth zoom effects to your screen recordings to highlight clicks.
Email
Password
### Blur sensitive info
Blur out passwords, emails, or anything sensitive with a click.
[MEDIA] [video src='https://ucarecdn.com/4fc59041-1b6f-418b-bb58-4e5439d7b4b7/' poster='']
## Effects & style
[BUTTON] Beautiful wallpapers Transform your screen recording into an eye-catching video with one of our wallpapers. There are 1000s to choose from or you can upload your own.
[BUTTON] Background music Give your video the ultimate professional feel with a background track. Choose from the Tella library or upload your own. Tella subtly loops it so it always fits the length of your video.
[BUTTON] Borders, branding and more Add your brand logo as a floating watermark, pick fun borders that make your video stand out and more.
### Beginner friendly
If you've never edited a video before, you'll find Tella's editor approachable and easy to understand.
### Advanced control
Experienced editors will find powerful tools that make advanced edits faster and easier to do.
### Designed for speed
Keyboard shortcuts for everything, remembered settings, and low-res proxies for performant editing.
### AI powered edits
Turn on auto-pilot with AI editing features like Auto-Layouts, Auto-Cut, Auto-Zoom and more.
## FAQ
[BUTTON] Do I need video editing experience?
No. Tella's editor is designed to be intuitive from the start. Drag clips on the timeline, trim with a click, and let AI handle the cleanup — no learning curve required.
[BUTTON] What can the AI editing tools do?
Tella's AI automatically removes filler words, awkward silences, and mistakes. It can also generate captions and suggest cuts to tighten your video.
[BUTTON] Can I combine multiple recordings into one video?
Yes. Drop multiple clips onto the timeline, rearrange them, and Tella handles the transitions. You can mix screen recordings, camera clips, and imported media.
[BUTTON] What effects and transitions are available?
Tella includes zoom effects, auto layouts that adapt to your content, smooth transitions between scenes, and blur and highlight tools to focus attention.
[BUTTON] Can I add text, captions, or annotations?
Yes. Add text overlays, auto-generated captions, and annotations directly in the editor. Style them to match your brand.
## Record better videos, faster
[LINK] Start now  ->  https://www.tella.tv/api/signup
$ /$ /& /&
```

---

## Sharing (core product pillar)

**URL:** https://www.tella.com/sharing

```
META title: Sharing | Tella
META description: Share videos instantly with a link, embed them anywhere, or export in up to 4K. Track views and engagement with built-in analytics.
META og:title: Sharing | Tella
META og:description: Your all-in-one screen recorder, to create incredible product demos, tutorials, courses, for Mac & Windows.
```

```
& &
# Share, embed, and export
Get your videos in front of the right people. Share with a link, embed on any site, or export in up to 4K — with analytics to see who's watching.
[LINK] Get started  ->  https://www.tella.tv/api/signup
tella.com
[BUTTON] Edit
[BUTTON] Download
[BUTTON] Share
[MEDIA] [video src='https://ucarecdn.com/368c18a3-86b6-49bf-989d-a3dc7f01fc72/' poster='']
Uploading...
[BUTTON] 🔥
[BUTTON] ✅
[BUTTON] 🙏
[BUTTON] 👍
[BUTTON] 💜
[BUTTON] 👀
[BUTTON] 😂
Help Center Walkthru
[MEDIA] [img alt='' src='/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fgrant_avatar.00gbb7u4jmsjj.jpeg&w=32&q=75&dpl=production-34080623326-1']
Grant Shaddick
created a few seconds ago
Overview of new changes to the Help Center
[BUTTON] Learn more
Chapters
0:00 Introduction
Quick overview of the Help Center and what we'll cover.
1:15 Creating an article
How to start a new article and choose the right category.
3:02 Writing and formatting
Using the editor to add headings, images, and code blocks.
5:30 Adding media
Embedding Tella videos and screenshots into your article.
7:45 Review and publish
Previewing your article and making it live for customers.
9:20 Wrap up
Tips for keeping your Help Center organized and up to date.
[BUTTON] 🔥
[BUTTON] ✅
[BUTTON] 🙏
[BUTTON] 👍
[BUTTON] 💜
[BUTTON] 👀
[BUTTON] 😂
[MEDIA] [img alt='Raf Gaito' src='/marketing-site/Raf_Gaito.jpg']
Raf Gaito YouTuber If I'm growing quickly on YouTube, I owe it also to Tella Mar 12, 2026
[MEDIA] [img alt='Antoine Sudan' src='/marketing-site/Antoine_Sudan.jpeg']
Antoine Sudan Founder of WEDO Tella has transformed how we sell. Feb 28, 2026
[MEDIA] [img alt='Josh Hayman' src='/marketing-site/Josh_Hayman.jpeg']
Josh Hayman Co-founder of Interact We're super happy to have found Tella Jan 15, 2026
[MEDIA] [img alt='Mani Yadla' src='/marketing-site/Mani_Yadla.jpg']
Mani Yadla Engineer at Fairblock It's simple, does exactly what you need, and feels really well made. Dec 3, 2025
[MEDIA] [img alt='Mike Futia' src='/marketing-site/Mike_Futia.jpg']
Mike Futia Founder of AI Automation Made Easy Best new tool for recording is Tella Nov 19, 2025
[MEDIA] [img alt='Steven Tey' src='/marketing-site/Steven_Tey.jpeg']
Steven Tey Founder of Dub Signed up for it earlier this year and never looked back. Oct 7, 2025
[MEDIA] [img alt='TG' src='/marketing-site/TG.jpg']
TG Partnerships at Ship 30 for 30 I love Tella Sep 22, 2025
[MEDIA] [img alt='Elizabeth Lin' src='/marketing-site/Elizabeth_Lin.jpeg']
Elizabeth Lin Founder of Design Is a Party Highly recommend checking it out Aug 14, 2025
[MEDIA] [img alt='David Paffenholz' src='/marketing-site/David_Paffenholz.jpeg']
David Paffenholz Co-founder of Juicebox Tella is awesome! Jul 30, 2025
[MEDIA] [img alt='Raf Gaito' src='/marketing-site/Raf_Gaito.jpg']
Raf Gaito YouTuber If I'm growing quickly on YouTube, I owe it also to Tella Mar 12, 2026
[MEDIA] [img alt='Antoine Sudan' src='/marketing-site/Antoine_Sudan.jpeg']
Antoine Sudan Founder of WEDO Tella has transformed how we sell. Feb 28, 2026
[MEDIA] [img alt='Josh Hayman' src='/marketing-site/Josh_Hayman.jpeg']
Josh Hayman Co-founder of Interact We're super happy to have found Tella Jan 15, 2026
[MEDIA] [img alt='Mani Yadla' src='/marketing-site/Mani_Yadla.jpg']
Mani Yadla Engineer at Fairblock It's simple, does exactly what you need, and feels really well made. Dec 3, 2025
[MEDIA] [img alt='Mike Futia' src='/marketing-site/Mike_Futia.jpg']
Mike Futia Founder of AI Automation Made Easy Best new tool for recording is Tella Nov 19, 2025
[MEDIA] [img alt='Steven Tey' src='/marketing-site/Steven_Tey.jpeg']
Steven Tey Founder of Dub Signed up for it earlier this year and never looked back. Oct 7, 2025
[MEDIA] [img alt='TG' src='/marketing-site/TG.jpg']
TG Partnerships at Ship 30 for 30 I love Tella Sep 22, 2025
[MEDIA] [img alt='Elizabeth Lin' src='/marketing-site/Elizabeth_Lin.jpeg']
Elizabeth Lin Founder of Design Is a Party Highly recommend checking it out Aug 14, 2025
[MEDIA] [img alt='David Paffenholz' src='/marketing-site/David_Paffenholz.jpeg']
David Paffenholz Co-founder of Juicebox Tella is awesome! Jul 30, 2025
## Share as a link
[BUTTON] Ready to share instantly As soon as you're done recording or editing your video is ready to share.
[BUTTON] Video chapters Give your viewers an interactive playback experience with video chapters.
[BUTTON] Call-to-action buttons Add up to two CTA buttons on your video pages. You can also set default CTA buttons that apply to all your videos.
[MEDIA] [video src='https://ucarecdn.com/d6c17f72-32ad-485b-8aeb-c6df60907849/' poster='']
[MEDIA] [video src='https://ucarecdn.com/d27f8c85-8e95-4153-819c-74ae55b67857/' poster='']
## Download your video
[BUTTON] Export in 4K and 60 FPS Publish your video to YouTube, LinkedIn, X and more in ultra-high quality 4K resolution at 60 frames per second.
[BUTTON] Timelapse exports Download your video with a faster playback speed or as a full timelapse.
[BUTTON] Advanced export settings Download separate clips, original recording files, subtitle files, or export image and GIF thumbnails.
## Embed on the web
Our clean and minimal video player looks great embedded on landing pages, docs, communities and more. Restrict playback to specific domains and customise the player's appearance.
Docs
[BUTTON] Account
[MEDIA] [video src='https://ucarecdn.com/368c18a3-86b6-49bf-989d-a3dc7f01fc72/' poster='']
### Password protection
Restrict access to your videos with a password. Only people with the password can watch.
### Display controls
Control playback speed, captions, download permissions, and what information viewers see.
### Custom branding
Add your logo, brand colours, and custom domain to make every video feel like yours.
## FAQ
[BUTTON] How do I share a video?
Every video gets its own link the moment you finish recording or editing. Copy the link and share it anywhere — no uploading or waiting required.
[BUTTON] Can I embed videos on my website?
Yes. Tella provides an embed code you can drop into any website, docs page, or help center. The player is responsive and fast-loading.
[BUTTON] What export formats and resolutions are supported?
Export as MP4 in up to 4K resolution. Choose the quality that fits your use case — from lightweight files for quick sharing to full-resolution exports for YouTube or presentations.
[BUTTON] Can I track who watches my videos?
Yes. Tella includes built-in analytics that show views, watch time, and engagement. See exactly who watched and how much they saw.
[BUTTON] Is there a file size limit for sharing?
No. Tella hosts your videos — there are no file size limits or upload steps. Share a link and your viewer streams the video instantly.
## Record better videos, faster
[LINK] Start now  ->  https://www.tella.tv/api/signup
$ /$ /& /&
```

---

## Video Analytics (core product pillar)

**URL:** https://www.tella.com/video-analytics

```
META title: Video Analytics | Tella
META description: Track views, watch time, and engagement for every video. See who's watching and how they interact with your content.
META og:title: Video Analytics | Tella
META og:description: Your all-in-one screen recorder, to create incredible product demos, tutorials, courses, for Mac & Windows.
```

```
& &
# Know who's watching and what lands
Built-in analytics for every video. Track views, watch time, and engagement — so you can see what's working and follow up at the right moment.
[LINK] Get started  ->  https://www.tella.tv/api/signup
[MEDIA] [img alt='Tella video analytics dashboard showing views, engagement funnel, and viewer timeline' src='/marketing-site/Tella_analytics.jpg']
[MEDIA] [img alt='Raf Gaito' src='/marketing-site/Raf_Gaito.jpg']
Raf Gaito YouTuber If I'm growing quickly on YouTube, I owe it also to Tella Mar 12, 2026
[MEDIA] [img alt='Antoine Sudan' src='/marketing-site/Antoine_Sudan.jpeg']
Antoine Sudan Founder of WEDO Tella has transformed how we sell. Feb 28, 2026
[MEDIA] [img alt='Josh Hayman' src='/marketing-site/Josh_Hayman.jpeg']
Josh Hayman Co-founder of Interact We're super happy to have found Tella Jan 15, 2026
[MEDIA] [img alt='Mani Yadla' src='/marketing-site/Mani_Yadla.jpg']
Mani Yadla Engineer at Fairblock It's simple, does exactly what you need, and feels really well made. Dec 3, 2025
[MEDIA] [img alt='Mike Futia' src='/marketing-site/Mike_Futia.jpg']
Mike Futia Founder of AI Automation Made Easy Best new tool for recording is Tella Nov 19, 2025
[MEDIA] [img alt='Steven Tey' src='/marketing-site/Steven_Tey.jpeg']
Steven Tey Founder of Dub Signed up for it earlier this year and never looked back. Oct 7, 2025
[MEDIA] [img alt='TG' src='/marketing-site/TG.jpg']
TG Partnerships at Ship 30 for 30 I love Tella Sep 22, 2025
[MEDIA] [img alt='Elizabeth Lin' src='/marketing-site/Elizabeth_Lin.jpeg']
Elizabeth Lin Founder of Design Is a Party Highly recommend checking it out Aug 14, 2025
[MEDIA] [img alt='David Paffenholz' src='/marketing-site/David_Paffenholz.jpeg']
David Paffenholz Co-founder of Juicebox Tella is awesome! Jul 30, 2025
[MEDIA] [img alt='Raf Gaito' src='/marketing-site/Raf_Gaito.jpg']
Raf Gaito YouTuber If I'm growing quickly on YouTube, I owe it also to Tella Mar 12, 2026
[MEDIA] [img alt='Antoine Sudan' src='/marketing-site/Antoine_Sudan.jpeg']
Antoine Sudan Founder of WEDO Tella has transformed how we sell. Feb 28, 2026
[MEDIA] [img alt='Josh Hayman' src='/marketing-site/Josh_Hayman.jpeg']
Josh Hayman Co-founder of Interact We're super happy to have found Tella Jan 15, 2026
[MEDIA] [img alt='Mani Yadla' src='/marketing-site/Mani_Yadla.jpg']
Mani Yadla Engineer at Fairblock It's simple, does exactly what you need, and feels really well made. Dec 3, 2025
[MEDIA] [img alt='Mike Futia' src='/marketing-site/Mike_Futia.jpg']
Mike Futia Founder of AI Automation Made Easy Best new tool for recording is Tella Nov 19, 2025
[MEDIA] [img alt='Steven Tey' src='/marketing-site/Steven_Tey.jpeg']
Steven Tey Founder of Dub Signed up for it earlier this year and never looked back. Oct 7, 2025
[MEDIA] [img alt='TG' src='/marketing-site/TG.jpg']
TG Partnerships at Ship 30 for 30 I love Tella Sep 22, 2025
[MEDIA] [img alt='Elizabeth Lin' src='/marketing-site/Elizabeth_Lin.jpeg']
Elizabeth Lin Founder of Design Is a Party Highly recommend checking it out Aug 14, 2025
[MEDIA] [img alt='David Paffenholz' src='/marketing-site/David_Paffenholz.jpeg']
David Paffenholz Co-founder of Juicebox Tella is awesome! Jul 30, 2025
## Track views
Track views, unique viewers, referrers and countries. Drill down to individual viewers.
### Total views
12,847
### Average viewed
67%
## Monitor engagement
See how viewers engage with your videos and where they typically drop-off. Use these insights to follow-up with viewers or improve your next videos.
## Analyze funnels
Great videos are often more than just the video. Track conversion right from page open to CTA click.
100 %
52 %
25 %
Video plays
Video completions
CTA clicks
### Individual videos
Deep analytics for every video. Track views, engagement, and viewer behaviour at the video level.
### Playlist analytics
See how viewers engage with your playlists. Understand which videos drive the most watch time.
### Account-level analytics
Get a bird's eye view across your entire video library. Spot trends and your best performing content.
## FAQ
[BUTTON] What analytics does Tella track?
Tella tracks total views, unique viewers, average watch time, and per-viewer engagement. You can see exactly who watched, how far they got, and whether they rewatched any sections.
[BUTTON] Can I see who specifically watched my video?
Yes. When viewers are identified (via email or your sharing settings), Tella shows individual viewer activity including when they watched and their engagement timeline.
[BUTTON] Do I get notified when someone watches?
Yes. Tella sends real-time notifications when a viewer opens your video, so you can follow up at the right moment.
[BUTTON] Are analytics available on all plans?
Basic view counts are available on all plans. Detailed per-viewer analytics and engagement timelines are available on paid plans.
[BUTTON] Can I track analytics for embedded videos?
Yes. Analytics work the same whether a video is viewed via a share link or embedded on your website. All views and engagement data are captured automatically.
## Record better videos, faster
[LINK] Start now  ->  https://www.tella.tv/api/signup
$ /$ /& /&
```

---

## MCP (core product pillar — NOT in sitemap.xml)

**URL:** https://www.tella.com/mcp

```
META title: Tella MCP | Edit Videos with Agents
META description: Connect AI agents to Tella with MCP. Edit videos, fetch transcripts, export, publish, and organise your workspace through natural language.
META og:title: Tella MCP | Edit Videos with Agents
META og:description: With the Tella MCP your agents can edit, export and organise your videos.
```

```
& &
tella.com
[MEDIA] [img alt='' src='/marketing-site/editor-bg-lake.jpg']
[MEDIA] [video src='https://ucarecdn.com/761eb60c-f363-4a39-951a-8957732af1f1/' poster='']
[MEDIA] [video src='https://ucarecdn.com/837883b0-a5c5-4d9e-8755-6a9a00eff5f9/' poster='']
00:00 / 00:00
[BUTTON] 1 x
terminal
$
# Edit videos with agents
With the Tella MCP your agents can edit, export and organise your videos.
[LINK] Read the docs  ->  https://www.tella.com/docs/mcp-server
[MEDIA] [img alt='Raf Gaito' src='/marketing-site/Raf_Gaito.jpg']
Raf Gaito YouTuber If I'm growing quickly on YouTube, I owe it also to Tella Mar 12, 2026
[MEDIA] [img alt='Antoine Sudan' src='/marketing-site/Antoine_Sudan.jpeg']
Antoine Sudan Founder of WEDO Tella has transformed how we sell. Feb 28, 2026
[MEDIA] [img alt='Josh Hayman' src='/marketing-site/Josh_Hayman.jpeg']
Josh Hayman Co-founder of Interact We're super happy to have found Tella Jan 15, 2026
[MEDIA] [img alt='Mani Yadla' src='/marketing-site/Mani_Yadla.jpg']
Mani Yadla Engineer at Fairblock It's simple, does exactly what you need, and feels really well made. Dec 3, 2025
[MEDIA] [img alt='Mike Futia' src='/marketing-site/Mike_Futia.jpg']
Mike Futia Founder of AI Automation Made Easy Best new tool for recording is Tella Nov 19, 2025
[MEDIA] [img alt='Steven Tey' src='/marketing-site/Steven_Tey.jpeg']
Steven Tey Founder of Dub Signed up for it earlier this year and never looked back. Oct 7, 2025
[MEDIA] [img alt='TG' src='/marketing-site/TG.jpg']
TG Partnerships at Ship 30 for 30 I love Tella Sep 22, 2025
[MEDIA] [img alt='Elizabeth Lin' src='/marketing-site/Elizabeth_Lin.jpeg']
Elizabeth Lin Founder of Design Is a Party Highly recommend checking it out Aug 14, 2025
[MEDIA] [img alt='David Paffenholz' src='/marketing-site/David_Paffenholz.jpeg']
David Paffenholz Co-founder of Juicebox Tella is awesome! Jul 30, 2025
[MEDIA] [img alt='Raf Gaito' src='/marketing-site/Raf_Gaito.jpg']
Raf Gaito YouTuber If I'm growing quickly on YouTube, I owe it also to Tella Mar 12, 2026
[MEDIA] [img alt='Antoine Sudan' src='/marketing-site/Antoine_Sudan.jpeg']
Antoine Sudan Founder of WEDO Tella has transformed how we sell. Feb 28, 2026
[MEDIA] [img alt='Josh Hayman' src='/marketing-site/Josh_Hayman.jpeg']
Josh Hayman Co-founder of Interact We're super happy to have found Tella Jan 15, 2026
[MEDIA] [img alt='Mani Yadla' src='/marketing-site/Mani_Yadla.jpg']
Mani Yadla Engineer at Fairblock It's simple, does exactly what you need, and feels really well made. Dec 3, 2025
[MEDIA] [img alt='Mike Futia' src='/marketing-site/Mike_Futia.jpg']
Mike Futia Founder of AI Automation Made Easy Best new tool for recording is Tella Nov 19, 2025
[MEDIA] [img alt='Steven Tey' src='/marketing-site/Steven_Tey.jpeg']
Steven Tey Founder of Dub Signed up for it earlier this year and never looked back. Oct 7, 2025
[MEDIA] [img alt='TG' src='/marketing-site/TG.jpg']
TG Partnerships at Ship 30 for 30 I love Tella Sep 22, 2025
[MEDIA] [img alt='Elizabeth Lin' src='/marketing-site/Elizabeth_Lin.jpeg']
Elizabeth Lin Founder of Design Is a Party Highly recommend checking it out Aug 14, 2025
[MEDIA] [img alt='David Paffenholz' src='/marketing-site/David_Paffenholz.jpeg']
David Paffenholz Co-founder of Juicebox Tella is awesome! Jul 30, 2025
## Edit videos
[LINK] Learn more  ->  https://www.tella.com/docs/mcp-server#clips
[MEDIA] [video src='https://ucarecdn.com/617a5556-5303-4f83-9e23-97e2d42dd1b2/' poster='/marketing-site/hero-longform-demo-poster.webp']
$ what did I record this morning?
→ list_videos
Found it — Product walkthrough, 4:12.
$ tidy it up — cut the mistakes and add zooms on the key clicks
→ remove_fillers · 23 cut
→ cut_clip --silences · 6 removed
→ add_zoom --at 01:14 --cursor
Done. Trimmed 48 seconds and added 2 zooms — ready to review.
$ nice — hold off exporting until I've watched it
[BUTTON] remove_fillers
[BUTTON] cut_clip
[BUTTON] add_zoom
[LINK] More  ->  https://www.tella.com/docs/mcp-server#clips
## Fetch transcripts
[LINK] Learn more  ->  https://www.tella.com/docs/mcp-server#clips
Changelog update
Transcript · 2:03
00:05 Quick update on what shipped this week.
00:22 Exports are now twice as fast for long videos.
00:51 Zooms can follow your cursor automatically.
01:13 Subtitles now support eleven new languages.
01:39 Full notes are in the changelog, link below.
01:58 See you next week.
Onboarding tutorial
Transcript · 5:26
00:08 Welcome to Tella, let's set up your first recording.
00:43 Pick your camera and microphone from the menu.
01:37 Choose a layout, you can always change it later.
02:31 Hit record, take your time, mistakes are easy to cut.
03:58 When you stop, the video opens in the editor.
04:50 Share it with a link when you're happy.
Editor walkthrough
Transcript · 4:12
00:12 Hey, here's a quick walkthrough of the new editor before we ship.
00:48 This is the timeline, every clip you record lands here.
01:36 Cuts never delete anything, so you can always bring things back.
02:41 Press ⌘K to open the command menu from anywhere in the editor.
03:18 I'll cover exports and sharing in the next video.
03:52 Last thing, the recording settings I use for every take.
$ did my editor walkthrough finish processing?
→ get_video · Editor walkthrough
Yes — and the transcript is ready.
$ where do I explain keyboard shortcuts?
→ get_transcript
Shortcuts start at 02:41 — "…press ⌘K to open the command menu…".
$ highlight that section for the docs team
→ add_highlight --from 02:41
Highlight saved.
[BUTTON] list_videos
[BUTTON] get_transcript
[LINK] More  ->  https://www.tella.com/docs/mcp-server#clips
## Export and publish videos
[LINK] Learn more  ->  https://www.tella.com/docs/mcp-server#videos
L
[MEDIA] [video src='https://ucarecdn.com/5de1e733-7143-4e1b-bf8c-30f9c80569fc/' poster='/marketing-site/tutorial_demo_poster.webp']
T Product walkthrough — full demo
Tella · 12K subscribers
Subscribe
1.2K views · 2 hours ago
The complete walkthrough of recording, editing and sharing ...more
64 Comments Sort by
L Add a comment...
$ is the final cut the latest version?
→ list_clips
Yes — the last edit was 20 minutes ago.
$ export it in 4K and publish it to our YouTube channel
→ export_video --resolution 4K
→ uploading to YouTube…
Exported and published — the walkthrough is live on your channel.
$ thanks — drop the link here
youtube.com/watch?v=product-walkthrough
[BUTTON] export_video
[BUTTON] list_clips
[LINK] More  ->  https://www.tella.com/docs/mcp-server#videos
## Build custom workflows
Use MCP to turn repeatable video work into agent-driven workflows.
### Organize videos
Let agents tidy your library, move videos into the right playlists, and keep everything findable.
### Automatically publish
Export finished videos, then publish and embed them across your channels the moment they're ready.
f w % k 1 < p 6 d u # i z + n 4 b s 9 g x & l 2 > q 7 e v $ j 0 = o 5 c t @ h y * m 3 a r 8 f w % k 1 < p 6 d u # i z + n 4 b s 9 g x & l 2 > q 7 e v $ j 0 = o 5 c t @ h y * m 3 a r 8 f w % k 1 < p 6 d u # i z + n 4 b s 9 g x & l 2 > q 7 e v $ j 0 = o 5 c t @ h y * m 3 a r 8 f w % k 1 < p 6 d u # i z + n 4 b s 9 g x & l 2 > q 7 e v $ j 0 = o 5 c t @ h y * m 3 a r 8 f w % k 1 < p 6 d u # i z +
### Analyze transcripts
Mine transcripts for key moments, summaries, and follow-ups across every recording.
## Connect the tools your agents already use
[LINK] Read the docs  ->  https://www.tella.com/docs/mcp-server
$ claude mcp add --transport http --scope user tella https://api.tella.com/mcp
[BUTTON] Copy
[BUTTON] Claude
[BUTTON] Codex
[BUTTON] Cursor
## Video Skills
The MCP connects your agents to Tella, Skills teach them how to edit. Use Skills for specialized editing tasks and workflows.
[LINK] Browse the Skills Directory  ->  /skills
[LINK] Cut Video By Louise de Sadeleer Cut silences, ums, and dead air from long recordings automatically.  ->  /skills/cut-video
[LINK] Clipify By Louise de Sadeleer Turn long videos into social-ready 9:16 clips, auto-captioned.  ->  /skills/clipify
[LINK] Add Zooms By Louise de Sadeleer Add punch-zooms and Ken Burns pushes to flat talking-head clips.  ->  /skills/add-zooms
## Record better videos, faster
[LINK] Start now  ->  https://www.tella.tv/api/signup
$ /$ /& /&
```

---

## macOS app

**URL:** https://www.tella.com/mac

```
META title: Screen Recorder for Mac | Tella
META description: Record your screen, camera, microphone, and system audio on macOS. Tella is a screen recorder for Mac with AI editing, layouts, subtitles, and share links.
META og:title: Screen Recorder for Mac | Tella
META og:description: Your all-in-one screen recorder, to create incredible product demos, tutorials, courses, for Mac & Windows.
```

```
& &
# Screen recorder for Mac
Tella is the all-in-one screen recorder for Mac users. Record your screen, camera, microphone and system audio on macOS.
[LINK] Download for Mac  ->  https://mac.tella.tv/Tella.dmg
[MEDIA] [img alt='' src='/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fmacos-original-icon.0n5s0sp6nwvr2.png&w=128&q=75&dpl=production-34080623326-1']
Projects
[MEDIA] [img alt='' src='/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fmacos-original-icon.0n5s0sp6nwvr2.png&w=128&q=75&dpl=production-34080623326-1']
Documents
[MEDIA] [img alt='' src='/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fmacos-original-icon.0n5s0sp6nwvr2.png&w=128&q=75&dpl=production-34080623326-1']
Downloads
gridbook.app
Q2 video metrics
File Edit View Insert Format Data Tools Help
Share
M
B8
fx
=SUM(B2:B7)
A
B
C
D
E
1
Campaign
Views
Avg. watch
CTR
Status
2
Onboarding series
1,284
64%
3.2%
Live
3
Product demo — AI editor
2,156
71%
4.8%
Live
4
Webinar replay (Apr)
842
38%
1.6%
Needs edit
5
Customer story — Arc
617
55%
2.4%
In review
6
Changelog walkthrough
1,902
47%
2.1%
Live
7
Sales enablement
433
29%
0.9%
Draft
8
Total
7,234
9
10
11
12
13
14
15
16
17
18
19
20
21
22
23
24
25
26
27
28
Q2 2026
Q1 2026
Raw data
[MEDIA] [video src='https://ucarecdn.com/837883b0-a5c5-4d9e-8755-6a9a00eff5f9/' poster='']
00:00
Cancel
Pause
Restart
Finder
[MEDIA] [img alt='Finder' src='/_next/image?url=%2F_next%2Fstatic%2Fmedia%2FFinder_app_icon.2_wnmtlddr0wd.png&w=96&q=75&dpl=production-34080623326-1']
Tella
[MEDIA] [img alt='Tella' src='/_next/image?url=%2F_next%2Fstatic%2Fmedia%2FTella_app_icon.1lar7zzvs-vm0.png&w=96&q=75&dpl=production-34080623326-1']
Browser
[MEDIA] [img alt='Browser' src='/_next/image?url=%2F_next%2Fstatic%2Fmedia%2FBrowser_app_icon.14bg9044ji5tq.png&w=96&q=75&dpl=production-34080623326-1']
[MEDIA] [img alt='Raf Gaito' src='/marketing-site/Raf_Gaito.jpg']
Raf Gaito YouTuber If I'm growing quickly on YouTube, I owe it also to Tella Mar 12, 2026
[MEDIA] [img alt='Antoine Sudan' src='/marketing-site/Antoine_Sudan.jpeg']
Antoine Sudan Founder of WEDO Tella has transformed how we sell. Feb 28, 2026
[MEDIA] [img alt='Josh Hayman' src='/marketing-site/Josh_Hayman.jpeg']
Josh Hayman Co-founder of Interact We're super happy to have found Tella Jan 15, 2026
[MEDIA] [img alt='Mani Yadla' src='/marketing-site/Mani_Yadla.jpg']
Mani Yadla Engineer at Fairblock It's simple, does exactly what you need, and feels really well made. Dec 3, 2025
[MEDIA] [img alt='Mike Futia' src='/marketing-site/Mike_Futia.jpg']
Mike Futia Founder of AI Automation Made Easy Best new tool for recording is Tella Nov 19, 2025
[MEDIA] [img alt='Steven Tey' src='/marketing-site/Steven_Tey.jpeg']
Steven Tey Founder of Dub Signed up for it earlier this year and never looked back. Oct 7, 2025
[MEDIA] [img alt='TG' src='/marketing-site/TG.jpg']
TG Partnerships at Ship 30 for 30 I love Tella Sep 22, 2025
[MEDIA] [img alt='Elizabeth Lin' src='/marketing-site/Elizabeth_Lin.jpeg']
Elizabeth Lin Founder of Design Is a Party Highly recommend checking it out Aug 14, 2025
[MEDIA] [img alt='David Paffenholz' src='/marketing-site/David_Paffenholz.jpeg']
David Paffenholz Co-founder of Juicebox Tella is awesome! Jul 30, 2025
[MEDIA] [img alt='Raf Gaito' src='/marketing-site/Raf_Gaito.jpg']
Raf Gaito YouTuber If I'm growing quickly on YouTube, I owe it also to Tella Mar 12, 2026
[MEDIA] [img alt='Antoine Sudan' src='/marketing-site/Antoine_Sudan.jpeg']
Antoine Sudan Founder of WEDO Tella has transformed how we sell. Feb 28, 2026
[MEDIA] [img alt='Josh Hayman' src='/marketing-site/Josh_Hayman.jpeg']
Josh Hayman Co-founder of Interact We're super happy to have found Tella Jan 15, 2026
[MEDIA] [img alt='Mani Yadla' src='/marketing-site/Mani_Yadla.jpg']
Mani Yadla Engineer at Fairblock It's simple, does exactly what you need, and feels really well made. Dec 3, 2025
[MEDIA] [img alt='Mike Futia' src='/marketing-site/Mike_Futia.jpg']
Mike Futia Founder of AI Automation Made Easy Best new tool for recording is Tella Nov 19, 2025
[MEDIA] [img alt='Steven Tey' src='/marketing-site/Steven_Tey.jpeg']
Steven Tey Founder of Dub Signed up for it earlier this year and never looked back. Oct 7, 2025
[MEDIA] [img alt='TG' src='/marketing-site/TG.jpg']
TG Partnerships at Ship 30 for 30 I love Tella Sep 22, 2025
[MEDIA] [img alt='Elizabeth Lin' src='/marketing-site/Elizabeth_Lin.jpeg']
Elizabeth Lin Founder of Design Is a Party Highly recommend checking it out Aug 14, 2025
[MEDIA] [img alt='David Paffenholz' src='/marketing-site/David_Paffenholz.jpeg']
David Paffenholz Co-founder of Juicebox Tella is awesome! Jul 30, 2025
## Record more than QuickTime can capture
When you want to make videos that are worth watching, you need more than the default macOS recorder. Tella captures your screen, camera, microphone and system audio. It can automatically edit your videos with AI, add subtitles, share as a web link, and more.
Native performance
Cloud storage & sharing
AI editing features
[MEDIA] [video src='https://ucarecdn.com/5de1e733-7143-4e1b-bf8c-30f9c80569fc/' poster='/marketing-site/tutorial_demo_poster.webp']
### Screen, camera, and audio
Capture your Mac screen with your face, microphone, and system audio in the same recording.
[MEDIA] [video src='https://ucarecdn.com/617a5556-5303-4f83-9e23-97e2d42dd1b2/' poster='/marketing-site/hero-longform-demo-poster.webp']
### Built for polished videos
Add backgrounds, layouts, zooms, subtitles, and clean cuts without learning a traditional video editor.
[BUTTON] Edit
[BUTTON] Download
[BUTTON] Share
[MEDIA] [img alt='' src='/marketing-site/viewpage-wallpaper-bg.webp']
[MEDIA] [video src='https://ucarecdn.com/761eb60c-f363-4a39-951a-8957732af1f1/' poster='/marketing-site/editor-screen-poster.webp']
[MEDIA] [video src='https://ucarecdn.com/9650fa1d-fdda-497e-83f7-db4bb53c9146/' poster='/marketing-site/hero-camera-layer-poster.webp']
[BUTTON] 🔥
[BUTTON] ✅
[BUTTON] 🙏
[BUTTON] 👍
[BUTTON] 💜
[BUTTON] 👀
[BUTTON] 😂
Help Center Walkthru
[MEDIA] [img alt='' src='/marketing-site/michiel_avatar.webp']
Michiel Westerbeek
created a few seconds ago
Overview of new changes to the Help Center
[BUTTON] Learn more
Chapters
0:00 Introduction
Quick overview of the Help Center and what we'll cover.
1:15 Creating an article
How to start a new article and choose the right category.
3:02 Writing and formatting
Using the editor to add headings, images, and code blocks.
5:30 Adding media
Embedding Tella videos and screenshots into your article.
7:45 Review and publish
Previewing your article and making it live for customers.
9:20 Wrap up
Tips for keeping your Help Center organized and up to date.
[BUTTON] 🔥
[BUTTON] ✅
[BUTTON] 🙏
[BUTTON] 👍
[BUTTON] 💜
[BUTTON] 👀
[BUTTON] 😂
Link copied!
### Share from one workflow
Upload automatically, edit in Tella, and send a link instead of juggling local files and separate hosting tools.
### See yourself while recording
Record with total confidence. Your camera preview and the recording controls are always handy.
### Synced with your Tella account
Tella uploads your recordings in the background. As soon as you're done you can edit and share online.
### Clean separate streams
Tella records your screen and camera as clean individual streams, so you get no unwanted UI in your videos.
### System audio capture
Record your system audio alongside your microphone — no extra software needed.
### Record separate clips
Break up your recording into more manageable clips. Tella stitches them together for you.
### Custom area capture
Draw the exact area that you want to capture. Focus on details or exclude unwanted parts.
## FAQ
[BUTTON] What is the best screen recorder for Mac?
The best screen recorder for Mac depends on the job. QuickTime and the Screenshot toolbar are useful for simple recordings, while Tella is better when you want to record your screen, camera, microphone, and system audio, then edit and share the video from one place.
[BUTTON] Is Tella a free screen recorder for Mac?
Tella has a 7-day free trial. You can record as much as you want during the trial.
[BUTTON] Can I record screen and system audio on Mac?
Yes. Tella for Mac can capture your screen, camera, microphone, and system audio together, so you can record product demos, tutorials, courses, and walkthroughs without extra audio software. macOS on its own only records a microphone, never the sound coming out of your Mac — our guide to
[LINK] screen recording on a Mac with audio  ->  /record/screen-recorder-mac-with-audio
explains why, and covers the free workaround.
[BUTTON] Can I record in 4K on Mac?
Absolutely. The Mac app supports recording at up to 4K resolution. Combined with 60 FPS export on Tella Premium, your recordings will look crisp and smooth.
[BUTTON] What macOS version do I need?
Tella for Mac requires macOS 13 (Ventura) or later. It runs natively on both Apple Silicon and Intel Macs.
[BUTTON] How is Tella different from QuickTime?
QuickTime is useful for basic screen recording on Mac, but Tella is built for polished videos. Tella records separate screen and camera streams, captures system audio, supports clip-by-clip recording, and gives you editing, layouts, subtitles, and share links after you record. If you want to use QuickTime, we have guides to
[LINK] screen recording on Mac with QuickTime  ->  /blog/how-to-screen-record-on-mac
and
[LINK] QuickTime screen recording with audio  ->  /blog/quicktime-screen-recording-with-audio
.
[BUTTON] How does Tella compare to other Mac screen recorders?
QuickTime is free but basic, and
[LINK] Screen Studio  ->  /alternatives/screen-studio
makes beautiful demos but is Mac-only with no hosting or team features. Tella pairs polished recordings with AI editing, hosting, and analytics — on Mac, Windows, and the web. We compared the ten most popular tools, including Screen Studio and OBS, in our
[LINK] best screen recording software roundup  ->  /blog/best-screen-recording-software
.
## Record better videos, faster
[LINK] Start now  ->  https://www.tella.tv/api/signup
$ /$ /& /&
```

---

## Windows app

**URL:** https://www.tella.com/windows

```
META title: Screen Recorder for Windows | Tella
META description: Record your screen, camera, microphone, and system audio on Windows. Tella is a native Windows screen recorder with AI editing, 4K quality, and share links.
META og:title: Screen Recorder for Windows | Tella
META og:description: Your all-in-one screen recorder, to create incredible product demos, tutorials, courses, for Mac & Windows.
```

```
& & Beta
# Screen recorder for Windows
Record your screen, camera, microphone, and system audio on Windows in 4K. Tella gives Windows users a native recorder for demos, tutorials, lessons, and async videos.
[LINK] Download for Windows  ->  https://windows.tella.tv/download/TellaSetup.exe
For Surface Pro X and Snapdragon,
[LINK] download the ARM version  ->  https://windows.tella.tv/download/TellaSetup-arm64.exe
.
[MEDIA] [img alt='' src='/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fwindows-folder-icon.1830dgwhzwp-h.png&w=128&q=75&dpl=production-34080623326-1']
Projects
[MEDIA] [img alt='' src='/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fwindows-folder-icon.1830dgwhzwp-h.png&w=128&q=75&dpl=production-34080623326-1']
Documents
[MEDIA] [img alt='' src='/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fwindows-folder-icon.1830dgwhzwp-h.png&w=128&q=75&dpl=production-34080623326-1']
Downloads
gridbook.app
Q2 video metrics
File Edit View Insert Format Data Tools Help
Share
M
B8
fx
=SUM(B2:B7)
A
B
C
D
E
1
Campaign
Views
Avg. watch
CTR
Status
2
Onboarding series
1,284
64%
3.2%
Live
3
Product demo — AI editor
2,156
71%
4.8%
Live
4
Webinar replay (Apr)
842
38%
1.6%
Needs edit
5
Customer story — Arc
617
55%
2.4%
In review
6
Changelog walkthrough
1,902
47%
2.1%
Live
7
Sales enablement
433
29%
0.9%
Draft
8
Total
7,234
9
10
11
12
13
14
15
16
17
18
19
20
21
22
23
24
25
26
27
28
Q2 2026
Q1 2026
Raw data
[MEDIA] [video src='https://ucarecdn.com/837883b0-a5c5-4d9e-8755-6a9a00eff5f9/' poster='']
Tella
Cancel
Pause
Restart
[MEDIA] [img alt='Raf Gaito' src='/marketing-site/Raf_Gaito.jpg']
Raf Gaito YouTuber If I'm growing quickly on YouTube, I owe it also to Tella Mar 12, 2026
[MEDIA] [img alt='Antoine Sudan' src='/marketing-site/Antoine_Sudan.jpeg']
Antoine Sudan Founder of WEDO Tella has transformed how we sell. Feb 28, 2026
[MEDIA] [img alt='Josh Hayman' src='/marketing-site/Josh_Hayman.jpeg']
Josh Hayman Co-founder of Interact We're super happy to have found Tella Jan 15, 2026
[MEDIA] [img alt='Mani Yadla' src='/marketing-site/Mani_Yadla.jpg']
Mani Yadla Engineer at Fairblock It's simple, does exactly what you need, and feels really well made. Dec 3, 2025
[MEDIA] [img alt='Mike Futia' src='/marketing-site/Mike_Futia.jpg']
Mike Futia Founder of AI Automation Made Easy Best new tool for recording is Tella Nov 19, 2025
[MEDIA] [img alt='Steven Tey' src='/marketing-site/Steven_Tey.jpeg']
Steven Tey Founder of Dub Signed up for it earlier this year and never looked back. Oct 7, 2025
[MEDIA] [img alt='TG' src='/marketing-site/TG.jpg']
TG Partnerships at Ship 30 for 30 I love Tella Sep 22, 2025
[MEDIA] [img alt='Elizabeth Lin' src='/marketing-site/Elizabeth_Lin.jpeg']
Elizabeth Lin Founder of Design Is a Party Highly recommend checking it out Aug 14, 2025
[MEDIA] [img alt='David Paffenholz' src='/marketing-site/David_Paffenholz.jpeg']
David Paffenholz Co-founder of Juicebox Tella is awesome! Jul 30, 2025
[MEDIA] [img alt='Raf Gaito' src='/marketing-site/Raf_Gaito.jpg']
Raf Gaito YouTuber If I'm growing quickly on YouTube, I owe it also to Tella Mar 12, 2026
[MEDIA] [img alt='Antoine Sudan' src='/marketing-site/Antoine_Sudan.jpeg']
Antoine Sudan Founder of WEDO Tella has transformed how we sell. Feb 28, 2026
[MEDIA] [img alt='Josh Hayman' src='/marketing-site/Josh_Hayman.jpeg']
Josh Hayman Co-founder of Interact We're super happy to have found Tella Jan 15, 2026
[MEDIA] [img alt='Mani Yadla' src='/marketing-site/Mani_Yadla.jpg']
Mani Yadla Engineer at Fairblock It's simple, does exactly what you need, and feels really well made. Dec 3, 2025
[MEDIA] [img alt='Mike Futia' src='/marketing-site/Mike_Futia.jpg']
Mike Futia Founder of AI Automation Made Easy Best new tool for recording is Tella Nov 19, 2025
[MEDIA] [img alt='Steven Tey' src='/marketing-site/Steven_Tey.jpeg']
Steven Tey Founder of Dub Signed up for it earlier this year and never looked back. Oct 7, 2025
[MEDIA] [img alt='TG' src='/marketing-site/TG.jpg']
TG Partnerships at Ship 30 for 30 I love Tella Sep 22, 2025
[MEDIA] [img alt='Elizabeth Lin' src='/marketing-site/Elizabeth_Lin.jpeg']
Elizabeth Lin Founder of Design Is a Party Highly recommend checking it out Aug 14, 2025
[MEDIA] [img alt='David Paffenholz' src='/marketing-site/David_Paffenholz.jpeg']
David Paffenholz Co-founder of Juicebox Tella is awesome! Jul 30, 2025
## Flexible screen recording for Windows users
When you want to make videos that are worth watching, you need more than Windows built-in Game Bar screen recorder. Tella captures your screen, camera, microphone and system audio. It can automatically edit your videos with AI, add subtitles, share as a web link, and more.
Native Windows app
Cloud storage & sharing
AI editing features
[MEDIA] [video src='https://ucarecdn.com/617a5556-5303-4f83-9e23-97e2d42dd1b2/' poster='/marketing-site/hero-longform-demo-poster.webp']
### 4K quality with editing
Record in up to 4K, then use Tella layouts, subtitles, zooms, and AI editing to clean up the result.
[BUTTON] Edit
[BUTTON] Download
[BUTTON] Share
[MEDIA] [img alt='' src='/marketing-site/viewpage-wallpaper-bg.webp']
[MEDIA] [video src='https://ucarecdn.com/761eb60c-f363-4a39-951a-8957732af1f1/' poster='/marketing-site/editor-screen-poster.webp']
[MEDIA] [video src='https://ucarecdn.com/9650fa1d-fdda-497e-83f7-db4bb53c9146/' poster='/marketing-site/hero-camera-layer-poster.webp']
[BUTTON] 🔥
[BUTTON] ✅
[BUTTON] 🙏
[BUTTON] 👍
[BUTTON] 💜
[BUTTON] 👀
[BUTTON] 😂
Help Center Walkthru
[MEDIA] [img alt='' src='/marketing-site/michiel_avatar.webp']
Michiel Westerbeek
created a few seconds ago
Overview of new changes to the Help Center
[BUTTON] Learn more
Chapters
0:00 Introduction
Quick overview of the Help Center and what we'll cover.
1:15 Creating an article
How to start a new article and choose the right category.
3:02 Writing and formatting
Using the editor to add headings, images, and code blocks.
5:30 Adding media
Embedding Tella videos and screenshots into your article.
7:45 Review and publish
Previewing your article and making it live for customers.
9:20 Wrap up
Tips for keeping your Help Center organized and up to date.
[BUTTON] 🔥
[BUTTON] ✅
[BUTTON] 🙏
[BUTTON] 👍
[BUTTON] 💜
[BUTTON] 👀
[BUTTON] 😂
Link copied!
### Built for sharing
Upload recordings automatically and send a hosted link instead of exporting, uploading, and managing files manually.
### System audio capture
Record your system audio alongside your microphone — no extra software needed.
### Hide or show cursor
Choose to show or hide your cursor in recordings. Perfect for clean product demos and tutorials.
### Custom area capture
Record a specific area of your screen instead of the full display. Perfect for focused walkthroughs.
## FAQ
[BUTTON] What is the best screen recorder for Windows?
The best screen recorder for Windows depends on what you need to record. Xbox Game Bar and Snipping Tool work for basic captures, while Tella is built for polished screen recordings with camera, microphone, system audio, 4K quality, editing, and share links.
[BUTTON] Is Tella a free screen recorder for Windows?
Tella has a 7-day free trial. During the trial you can record as much as you like.
[BUTTON] Can I record screen and system audio on Windows?
Yes. Tella for Windows captures your screen, camera, microphone, and system audio natively, so you can record product demos, tutorials, lessons, and walkthroughs without extra audio software.
[BUTTON] How is Tella different from Game Bar?
Game Bar is useful for quick Windows screen recordings, but Tella is built for videos you want to share. Tella captures your screen, camera, microphone, and system audio, then gives you AI editing, subtitles, layouts, cloud storage, and share links.
[BUTTON] Does Tella work on Windows 10 and Windows 11?
Yes. The Tella Windows app works on Windows 10 or later, including Windows 11. There are separate downloads for most Intel and AMD PCs and for ARM devices like Surface Pro X or Snapdragon laptops.
[BUTTON] Does Tella support 4K recording on Windows?
Absolutely. The Windows app supports recording at up to 4K resolution, just like the Mac app.
[BUTTON] How does Tella compare to other Windows screen recorders?
Game Bar and
[LINK] OBS  ->  /alternatives/obs
are solid free options for local capture on Windows, but they stop at the raw recording — no editor, hosting, or share links. Tella records, edits with AI, and gives you a shareable link in one flow. We compared the ten most popular tools, including OBS, Bandicam, and Camtasia, in our
[LINK] best screen recording software roundup  ->  /blog/best-screen-recording-software
.
## Record better videos, faster
[LINK] Start now  ->  https://www.tella.tv/api/signup
$ /$ /& /&
```

---

## Chrome extension

**URL:** https://www.tella.com/chrome

```
META title: Chrome Screen Recorder Extension | Tella
META description: Tella is a free screen recorder Chrome extension. Record your screen, tab, camera, and microphone in one click, then edit and share with a link — no downloads.
META og:title: Chrome Screen Recorder Extension | Tella
META og:description: Your all-in-one screen recorder, to create incredible product demos, tutorials, courses, for Mac & Windows.
```

```
& &
# Record your screen right from Chrome
Capture your tab, camera and microphone with one click. No downloads, no setup — just hit record.
[LINK] Add to Chrome  ->  https://chromewebstore.google.com/detail/tella/enejkfhimljloggnimhebadbjajhgkad
gridbook.app
Tella is sharing this tab
Q2 video metrics
File Edit View Insert Format Data Tools Help
Share
M
B8
fx
=SUM(B2:B7)
A
B
C
D
E
1
Campaign
Views
Avg. watch
CTR
Status
2
Onboarding series
1,284
64%
3.2%
Live
3
Product demo — AI editor
2,156
71%
4.8%
Live
4
Webinar replay (Apr)
842
38%
1.6%
Needs edit
5
Customer story — Arc
617
55%
2.4%
In review
6
Changelog walkthrough
1,902
47%
2.1%
Live
7
Sales enablement
433
29%
0.9%
Draft
8
Total
7,234
9
10
11
12
13
14
15
16
17
18
19
20
21
22
23
24
25
26
27
28
Q2 2026
Q1 2026
Raw data
[BUTTON] Account
## What can I help you with?
What's the best screen recorder?
[MEDIA] [video src='https://ucarecdn.com/837883b0-a5c5-4d9e-8755-6a9a00eff5f9/' poster='']
00:00
Cancel
Pause
Restart
[MEDIA] [img alt='Raf Gaito' src='/marketing-site/Raf_Gaito.jpg']
Raf Gaito YouTuber If I'm growing quickly on YouTube, I owe it also to Tella Mar 12, 2026
[MEDIA] [img alt='Antoine Sudan' src='/marketing-site/Antoine_Sudan.jpeg']
Antoine Sudan Founder of WEDO Tella has transformed how we sell. Feb 28, 2026
[MEDIA] [img alt='Josh Hayman' src='/marketing-site/Josh_Hayman.jpeg']
Josh Hayman Co-founder of Interact We're super happy to have found Tella Jan 15, 2026
[MEDIA] [img alt='Mani Yadla' src='/marketing-site/Mani_Yadla.jpg']
Mani Yadla Engineer at Fairblock It's simple, does exactly what you need, and feels really well made. Dec 3, 2025
[MEDIA] [img alt='Mike Futia' src='/marketing-site/Mike_Futia.jpg']
Mike Futia Founder of AI Automation Made Easy Best new tool for recording is Tella Nov 19, 2025
[MEDIA] [img alt='Steven Tey' src='/marketing-site/Steven_Tey.jpeg']
Steven Tey Founder of Dub Signed up for it earlier this year and never looked back. Oct 7, 2025
[MEDIA] [img alt='TG' src='/marketing-site/TG.jpg']
TG Partnerships at Ship 30 for 30 I love Tella Sep 22, 2025
[MEDIA] [img alt='Elizabeth Lin' src='/marketing-site/Elizabeth_Lin.jpeg']
Elizabeth Lin Founder of Design Is a Party Highly recommend checking it out Aug 14, 2025
[MEDIA] [img alt='David Paffenholz' src='/marketing-site/David_Paffenholz.jpeg']
David Paffenholz Co-founder of Juicebox Tella is awesome! Jul 30, 2025
[MEDIA] [img alt='Raf Gaito' src='/marketing-site/Raf_Gaito.jpg']
Raf Gaito YouTuber If I'm growing quickly on YouTube, I owe it also to Tella Mar 12, 2026
[MEDIA] [img alt='Antoine Sudan' src='/marketing-site/Antoine_Sudan.jpeg']
Antoine Sudan Founder of WEDO Tella has transformed how we sell. Feb 28, 2026
[MEDIA] [img alt='Josh Hayman' src='/marketing-site/Josh_Hayman.jpeg']
Josh Hayman Co-founder of Interact We're super happy to have found Tella Jan 15, 2026
[MEDIA] [img alt='Mani Yadla' src='/marketing-site/Mani_Yadla.jpg']
Mani Yadla Engineer at Fairblock It's simple, does exactly what you need, and feels really well made. Dec 3, 2025
[MEDIA] [img alt='Mike Futia' src='/marketing-site/Mike_Futia.jpg']
Mike Futia Founder of AI Automation Made Easy Best new tool for recording is Tella Nov 19, 2025
[MEDIA] [img alt='Steven Tey' src='/marketing-site/Steven_Tey.jpeg']
Steven Tey Founder of Dub Signed up for it earlier this year and never looked back. Oct 7, 2025
[MEDIA] [img alt='TG' src='/marketing-site/TG.jpg']
TG Partnerships at Ship 30 for 30 I love Tella Sep 22, 2025
[MEDIA] [img alt='Elizabeth Lin' src='/marketing-site/Elizabeth_Lin.jpeg']
Elizabeth Lin Founder of Design Is a Party Highly recommend checking it out Aug 14, 2025
[MEDIA] [img alt='David Paffenholz' src='/marketing-site/David_Paffenholz.jpeg']
David Paffenholz Co-founder of Juicebox Tella is awesome! Jul 30, 2025
### 2-clicks to record
Open the extension from your browser toolbar and start recording.
### Edit and share in your browser
Customise your video with the full power of the Tella video editor.
### Capture separate clips
Break your recording into manageable, separate clips.
### Instant link sharing
Your video uploads in the background, ready to share as soon as you're done.
### Screen & camera preview
Preview your screen and camera before you start recording.
### AI video edits
Clean up your recording with Tella's AI video editing features.
## FAQ
[BUTTON] Is the Chrome extension free?
Yes! The Tella Chrome extension is completely free to install and use. You can record unlimited videos with your camera, microphone and screen.
For advanced features like custom branding, 4K export and analytics, you can upgrade to Tella Pro or Premium.
[BUTTON] What can I record with the Chrome extension?
You can record your current tab, your entire screen, or just your camera. Combine any of these to create engaging videos — like a screen recording with a camera bubble, or a full-screen camera presentation.
[BUTTON] Where are my recordings stored?
All recordings are automatically uploaded to your Tella account in the cloud. You can access them from any device, edit them in the Tella editor, and share them instantly with a link.
[BUTTON] Does it work with any website?
The Chrome extension works on virtually any website or web app. Record product demos, walk through dashboards, present slides from Google Slides — if it's in your browser, you can record it.
[BUTTON] How does Tella compare to other Chrome screen recorders?
Extensions like
[LINK] Screencastify  ->  /alternatives/screencastify
and Loom also record in Chrome, but most stop at capture or light trimming. Tella's extension feeds the full Tella editor — AI cuts, zooms, layouts, subtitles — plus hosting and analytics. We compared the ten most popular tools in our
[LINK] best screen recording software roundup  ->  /blog/best-screen-recording-software
.
## Record better videos, faster
[LINK] Start now  ->  https://www.tella.tv/api/signup
$ /$ /& /&
```

---

## Slack app

**URL:** https://www.tella.com/slack

```
META title: Tella for Slack
META description: The Tella Slack app lets you and your team watch videos right inside of Slack, so you can save time and stay in flow. Don’t leave the chat. Watch Tella inside of Slack. Install the app today.
META og:title: Tella for Slack
META og:description: The Tella Slack app lets you and your team watch videos right inside of Slack, so you can save time and stay in flow. Don’t leave the chat. Watch Tella inside of Slack. Install the app today.
```

```
/$
[MEDIA] [img alt='' src='https://framerusercontent.com/images/yCl0qMtLdN4ajk5NSM3tFjvXUjQ.webp']
[MEDIA] [img alt='' src='https://framerusercontent.com/images/HMp0xBcr9IuweOnyO7eaWOAfP7Q.webp?scale-down-to=1024']
# Tella for Slack
## Don’t leave the chat. Watch Tella inside of Slack.
## Custom screen recording for creators. Record videos that wow your audience.
$
[LINK] Add to Slack  ->  https://slack.com/apps/A039K7N919D-tella?tab=more_info
/$
[MEDIA] [video src='https://framerusercontent.com/assets/sa2a1Bj0ipWPF2xtsXhqGmSks.mp4' poster='']
$
/$
## Record in Tella Share in Slack
Instant sharing, automatic subtitles, inline playback and more.
"It's perfect for team updates. I can drop the link in Slack and then the team can watch the video right there."
Dylan Fox - Co-founder, AssemblyAI
“Nobody is going to watch a 45min Zoom recording, record a 5-minute Tella instead”
Renzo Costarella - Sales, Brex
$
[LINK] Add to Slack  ->  https://slack.com/oauth/v2/authorize?scope=&user_scope=&redirect_uri=https%3A%2F%2Fwww.tella.tv%2Fapi%2Fslack-redirect&client_id=909721363122.3325260307319
/$
$
/$
$
/$
[MEDIA] [img alt='' src='https://framerusercontent.com/images/TsqmcduIzaZSBEAV1cs5OACM.jpg']
## Try Tella today!
Stop compromising on your content.
Start recording better videos, fast.
$
[LINK] Get started  ->  https://www.tella.tv/api/signup
/$
7-day free trial — no credit card required
$ /$ $
[MEDIA] [img alt='' src='data:image/svg+xml,<svg display="block" role="presentation" viewBox="0 0 13 14" xmlns="http://www.w3.org/2000/svg"><path'] -> https://twitter.com/TellaHQ
/$
Features
$
[LINK] Recorder  ->  https://www.tella.tv/recorder
/$
$
[LINK] Editor  ->  https://www.tella.tv/editor
/$
$
[LINK] Sharing  ->  https://www.tella.tv/sharing
/$
$
[LINK] Analytics  ->  https://www.tella.tv/video-analytics
/$
$
[LINK] See all  ->  https://www.tella.tv/features
/$
Apps
$
[LINK] macOS app  ->  https://www.tella.tv/mac
/$
$
[LINK] Windows app  ->  https://www.tella.tv/windows
/$
$
[LINK] Chrome extension  ->  https://www.tella.tv/chrome
/$
Tella for
$
[LINK] Teams  ->  https://www.tella.tv/teams
/$
$
[LINK] Education  ->  https://www.tella.tv/for-education
/$
$
[LINK] Non-profit  ->  https://www.tella.tv/for-nonprofit
/$
$
[LINK] See all  ->  https://www.tella.tv/solutions
/$
Resources
$
[LINK] Help Center  ->  https://tella.com/help
/$
$
[LINK] Blog  ->  https://www.tella.tv/blog
/$
$
[LINK] Community  ->  https://community.tella.tv/
/$
$
[LINK] See all  ->  https://www.tella.tv/resources
/$
$
[LINK] Company  ->  https://www.linkedin.com/company/tellahq/
/$
$
[LINK] Jobs  ->  https://www.tella.tv/careers
/$
$
[LINK] Affiliates  ->  https://www.tella.tv/affiliate-program
/$
$
[LINK] Contact  ->  https://www.tella.tv/contact
/$
$
[LINK] Status  ->  ./contact
/$
© 2026 Tella HQ Inc.
$ $
[LINK] DPA  ->  ./legal/data-processing-agreement
/$
/$ $ $
[LINK] Terms of Service  ->  ./legal/terms-of-service
/$
/$ $ $
[LINK] Privacy Policy  ->  ./legal/privacy-policy
/$
/$ $
[LINK] LLMs  ->  https://www.tella.tv/llms.txt
/$
$ /$ $
[MEDIA] [img alt='' src='data:image/svg+xml,<svg display="block" role="presentation" viewBox="0 0 13 14" xmlns="http://www.w3.org/2000/svg"><path'] -> https://twitter.com/TellaHQ
/$
Features
$
[LINK] Recorder  ->  https://www.tella.tv/recorder
/$
$
[LINK] Editor  ->  https://www.tella.tv/editor
/$
$
[LINK] Sharing  ->  https://www.tella.tv/sharing
/$
$
[LINK] Analytics  ->  https://www.tella.tv/video-analytics
/$
$
[LINK] See all  ->  https://www.tella.tv/features
/$
Apps
$
[LINK] macOS app  ->  https://www.tella.tv/mac
/$
$
[LINK] Windows app  ->  https://www.tella.tv/windows
/$
$
[LINK] Chrome extension  ->  https://www.tella.tv/chrome
/$
Tella for
$
[LINK] Teams  ->  https://www.tella.tv/teams
/$
$
[LINK] Education  ->  https://www.tella.tv/for-education
/$
$
[LINK] Non-profit  ->  https://www.tella.tv/for-nonprofit
/$
$
[LINK] See all  ->  https://www.tella.tv/solutions
/$
Resources
$
[LINK] Help Center  ->  https://tella.com/help
/$
$
[LINK] Blog  ->  https://www.tella.tv/blog
/$
$
[LINK] Community  ->  https://community.tella.tv/
/$
$
[LINK] See all  ->  https://www.tella.tv/resources
/$
$
[LINK] Company  ->  https://www.linkedin.com/company/tellahq/
/$
$
[LINK] Jobs  ->  https://www.tella.tv/careers
/$
$
[LINK] Affiliates  ->  https://www.tella.tv/affiliate-program
/$
$
[LINK] Contact  ->  https://www.tella.tv/contact
/$
$
[LINK] Status  ->  ./contact
/$
© 2026 Tella HQ Inc.
$ $
[LINK] DPA  ->  ./legal/data-processing-agreement
/$
/$ $ $
[LINK] Terms of Service  ->  ./legal/terms-of-service
/$
/$ $ $
[LINK] Privacy Policy  ->  ./legal/privacy-policy
/$
/$ $
[LINK] LLMs  ->  https://www.tella.tv/llms.txt
/$
$ /$ $
[MEDIA] [img alt='' src='data:image/svg+xml,<svg display="block" role="presentation" viewBox="0 0 13 14" xmlns="http://www.w3.org/2000/svg"><path'] -> https://twitter.com/TellaHQ
/$
Features
$
[LINK] Recorder  ->  https://www.tella.tv/recorder
/$
$
[LINK] Editor  ->  https://www.tella.tv/editor
/$
$
[LINK] Sharing  ->  https://www.tella.tv/sharing
/$
$
[LINK] Analytics  ->  https://www.tella.tv/video-analytics
/$
$
[LINK] See all  ->  https://www.tella.tv/features
/$
Apps
$
[LINK] macOS app  ->  https://www.tella.tv/mac
/$
$
[LINK] Windows app  ->  https://www.tella.tv/windows
/$
$
[LINK] Chrome extension  ->  https://www.tella.tv/chrome
/$
Tella for
$
[LINK] Teams  ->  https://www.tella.tv/teams
/$
$
[LINK] Education  ->  https://www.tella.tv/for-education
/$
$
[LINK] Non-profit  ->  https://www.tella.tv/for-nonprofit
/$
$
[LINK] See all  ->  https://www.tella.tv/solutions
/$
Resources
$
[LINK] Help Center  ->  https://tella.com/help
/$
$
[LINK] Blog  ->  https://www.tella.tv/blog
/$
$
[LINK] Community  ->  https://community.tella.tv/
/$
$
[LINK] See all  ->  https://www.tella.tv/resources
/$
$ $
[LINK] DPA  ->  ./legal/data-processing-agreement
/$
/$ $ $
[LINK] Terms of service  ->  ./legal/terms-of-service
/$
/$ $ $
[LINK] Privacy policy  ->  ./legal/privacy-policy
/$
/$ $
[LINK] LLMs  ->  https://www.tella.tv/llms.txt
/$
$
[LINK] Company  ->  https://www.linkedin.com/company/tellahq/
/$
$
[LINK] Jobs  ->  https://www.tella.tv/careers
/$
$
[LINK] Affiliates  ->  https://www.tella.tv/affiliate-program
/$
$
[LINK] Contact  ->  https://www.tella.tv/contact
/$
$
[LINK] Status  ->  ./contact
/$
© 2026 Tella HQ Inc.
/$
Start of bodyEnd End of bodyEnd
```

---

## Auto Cut (AI editing)

**URL:** https://www.tella.com/auto-cut

```
META title: Auto Cut by Tella
META description: Tella is the screen recorder that edits videos for you.
META og:title: Auto Cut by Tella
META og:description: Tella is the screen recorder that edits videos for you.
```

```
/$
Auto Cut
NEW
# MISTAKES
# FILLER WORDS
# FILLERS
# SILENCES
## Clean up your video with one click.
$
[LINK] Use Auto Cut today  ->  https://www.tella.tv/api/signup
/$
## 7-day Free trial — no credit card required
## Record In Peace
## Never worry about editing again. Start your next recording relaxed, knowing that Auto Cut has got your back.
## No endless seeking and scrubbing. Use Tella’s AI editing features to remove filler words, silences and more.
Auto Cut
Tools
Transcript
O, what a rouge and peasant slave am I!
Is it not monstrous that this here...
Is it not monstrous that this player here,
But in a fiction, in a dream of passion,
Could push,
Could force his soul so to his own conceit
Find mistakes
[MEDIA] [img alt='' src='https://framerusercontent.com/images/iskmpyKn6H0FeRxm4XduLNaaJA.png?scale-down-to=1024']
Delete mistakes
Remove restarts, repetitions, incomplete sentences and more.
Edit with text
Time's up for the timeline. Edit your video like a document.
[MEDIA] [img alt='' src='https://framerusercontent.com/images/kt7KxeFre4zK0DpR7aLFAbMsRl4.png?scale-down-to=512']
Cut fillers & silences
Awkward silences and nervous umms are no match for Auto Cut.
[MEDIA] [img alt='' src='https://framerusercontent.com/images/kuOZ9KXryQ8REkhP5nqTfYlKxw.png?scale-down-to=512']
See what you save
Find out how much time you're saving on every video.
[MEDIA] [img alt='' src='https://framerusercontent.com/images/CFH9EWnrx6oSZR0pxq7860a58I.png?scale-down-to=1024']
## Cut to the chase
## The perfect video does exist. But it’s buried under a dozen bad takes and scattered across awkward silences and nervous ummms.
## No endless seeking and scrubbing. Use Tella’s AI editing features to remove filler words, silences and more.
$
[MEDIA] [img alt='' src='https://framerusercontent.com/images/iskmpyKn6H0FeRxm4XduLNaaJA.png?scale-down-to=1024']
Delete mistakes
Remove restarts, repetitions, incomplete sentences and more.
Cut fillers & silences
Awkward silences and nervous umms are no match for Auto Cut.
[MEDIA] [img alt='' src='https://framerusercontent.com/images/kuOZ9KXryQ8REkhP5nqTfYlKxw.png?scale-down-to=512']
Edit with text
Time's up for the timeline. Edit your video like a document.
[MEDIA] [img alt='' src='https://framerusercontent.com/images/kt7KxeFre4zK0DpR7aLFAbMsRl4.png?scale-down-to=512']
See what you save
Find out how much time you're saving on every video.
[MEDIA] [img alt='' src='https://framerusercontent.com/images/CFH9EWnrx6oSZR0pxq7860a58I.png?scale-down-to=1024']
[MEDIA] [img alt='' src='https://framerusercontent.com/images/iskmpyKn6H0FeRxm4XduLNaaJA.png?scale-down-to=1024']
Delete mistakes
Remove restarts, repetitions, incomplete sentences and more.
Cut fillers & silences
Awkward silences and nervous umms are no match for Auto Cut.
[MEDIA] [img alt='' src='https://framerusercontent.com/images/kuOZ9KXryQ8REkhP5nqTfYlKxw.png?scale-down-to=512']
Edit with text
Time's up for the timeline. Edit your video like a document.
[MEDIA] [img alt='' src='https://framerusercontent.com/images/kt7KxeFre4zK0DpR7aLFAbMsRl4.png?scale-down-to=512']
See what you save
Find out how much time you're saving on every video.
[MEDIA] [img alt='' src='https://framerusercontent.com/images/CFH9EWnrx6oSZR0pxq7860a58I.png?scale-down-to=1024']
/$
## Production value power-up
$
/$
Demos
Launch your latest feature with a slick demo to match. No last minute stress required.
$
/$
Tutorials
Create dynamic, professional long-form content without hours of editing.
$
/$
$
/$
Courses
Record online courses that people will actually watch and come back to buy more.
$
[MEDIA] [video src='https://framerusercontent.com/assets/mcPYFO5wHiAutpGrgcyTb2j9WlU.mp4' poster='']
/$
$
/$
Demos
Launch your latest feature with a slick demo to match. No last minute stress required.
$
/$
Tutorials
Create dynamic, professional long-form content without hours of editing.
$
/$
$
/$
Courses
Record online courses that people will actually watch and come back to buy more.
$
[MEDIA] [video src='https://framerusercontent.com/assets/mcPYFO5wHiAutpGrgcyTb2j9WlU.mp4' poster='']
/$
[MEDIA] [img alt='' src='https://framerusercontent.com/images/TsqmcduIzaZSBEAV1cs5OACM.jpg']
## Get started
Record your first Tella video and try Auto Cut today.
$
[LINK] Sign up  ->  https://www.tella.tv/api/signup
/$
## 7-day Free trial — no credit card required
$ /$ $
[MEDIA] [img alt='' src='data:image/svg+xml,<svg display="block" role="presentation" viewBox="0 0 13 14" xmlns="http://www.w3.org/2000/svg"><path'] -> https://twitter.com/TellaHQ
/$
Features
$
[LINK] Recorder  ->  https://www.tella.tv/recorder
/$
$
[LINK] Editor  ->  https://www.tella.tv/editor
/$
$
[LINK] Sharing  ->  https://www.tella.tv/sharing
/$
$
[LINK] Analytics  ->  https://www.tella.tv/video-analytics
/$
$
[LINK] See all  ->  https://www.tella.tv/features
/$
Apps
$
[LINK] macOS app  ->  https://www.tella.tv/mac
/$
$
[LINK] Windows app  ->  https://www.tella.tv/windows
/$
$
[LINK] Chrome extension  ->  https://www.tella.tv/chrome
/$
Tella for
$
[LINK] Teams  ->  https://www.tella.tv/teams
/$
$
[LINK] Education  ->  https://www.tella.tv/for-education
/$
$
[LINK] Non-profit  ->  https://www.tella.tv/for-nonprofit
/$
$
[LINK] See all  ->  https://www.tella.tv/solutions
/$
Resources
$
[LINK] Help Center  ->  https://tella.com/help
/$
$
[LINK] Blog  ->  https://www.tella.tv/blog
/$
$
[LINK] Community  ->  https://community.tella.tv/
/$
$
[LINK] See all  ->  https://www.tella.tv/resources
/$
$
[LINK] Company  ->  https://www.linkedin.com/company/tellahq/
/$
$
[LINK] Jobs  ->  https://www.tella.tv/careers
/$
$
[LINK] Affiliates  ->  https://www.tella.tv/affiliate-program
/$
$
[LINK] Contact  ->  https://www.tella.tv/contact
/$
$
[LINK] Status  ->  ./contact
/$
© 2026 Tella HQ Inc.
$ $
[LINK] DPA  ->  ./legal/data-processing-agreement
/$
/$ $ $
[LINK] Terms of Service  ->  ./legal/terms-of-service
/$
/$ $ $
[LINK] Privacy Policy  ->  ./legal/privacy-policy
/$
/$ $
[LINK] LLMs  ->  https://www.tella.tv/llms.txt
/$
$ /$ $
[MEDIA] [img alt='' src='data:image/svg+xml,<svg display="block" role="presentation" viewBox="0 0 13 14" xmlns="http://www.w3.org/2000/svg"><path'] -> https://twitter.com/TellaHQ
/$
Features
$
[LINK] Recorder  ->  https://www.tella.tv/recorder
/$
$
[LINK] Editor  ->  https://www.tella.tv/editor
/$
$
[LINK] Sharing  ->  https://www.tella.tv/sharing
/$
$
[LINK] Analytics  ->  https://www.tella.tv/video-analytics
/$
$
[LINK] See all  ->  https://www.tella.tv/features
/$
Apps
$
[LINK] macOS app  ->  https://www.tella.tv/mac
/$
$
[LINK] Windows app  ->  https://www.tella.tv/windows
/$
$
[LINK] Chrome extension  ->  https://www.tella.tv/chrome
/$
Tella for
$
[LINK] Teams  ->  https://www.tella.tv/teams
/$
$
[LINK] Education  ->  https://www.tella.tv/for-education
/$
$
[LINK] Non-profit  ->  https://www.tella.tv/for-nonprofit
/$
$
[LINK] See all  ->  https://www.tella.tv/solutions
/$
Resources
$
[LINK] Help Center  ->  https://tella.com/help
/$
$
[LINK] Blog  ->  https://www.tella.tv/blog
/$
$
[LINK] Community  ->  https://community.tella.tv/
/$
$
[LINK] See all  ->  https://www.tella.tv/resources
/$
$
[LINK] Company  ->  https://www.linkedin.com/company/tellahq/
/$
$
[LINK] Jobs  ->  https://www.tella.tv/careers
/$
$
[LINK] Affiliates  ->  https://www.tella.tv/affiliate-program
/$
$
[LINK] Contact  ->  https://www.tella.tv/contact
/$
$
[LINK] Status  ->  ./contact
/$
© 2026 Tella HQ Inc.
$ $
[LINK] DPA  ->  ./legal/data-processing-agreement
/$
/$ $ $
[LINK] Terms of Service  ->  ./legal/terms-of-service
/$
/$ $ $
[LINK] Privacy Policy  ->  ./legal/privacy-policy
/$
/$ $
[LINK] LLMs  ->  https://www.tella.tv/llms.txt
/$
$ /$ $
[MEDIA] [img alt='' src='data:image/svg+xml,<svg display="block" role="presentation" viewBox="0 0 13 14" xmlns="http://www.w3.org/2000/svg"><path'] -> https://twitter.com/TellaHQ
/$
Features
$
[LINK] Recorder  ->  https://www.tella.tv/recorder
/$
$
[LINK] Editor  ->  https://www.tella.tv/editor
/$
$
[LINK] Sharing  ->  https://www.tella.tv/sharing
/$
$
[LINK] Analytics  ->  https://www.tella.tv/video-analytics
/$
$
[LINK] See all  ->  https://www.tella.tv/features
/$
Apps
$
[LINK] macOS app  ->  https://www.tella.tv/mac
/$
$
[LINK] Windows app  ->  https://www.tella.tv/windows
/$
$
[LINK] Chrome extension  ->  https://www.tella.tv/chrome
/$
Tella for
$
[LINK] Teams  ->  https://www.tella.tv/teams
/$
$
[LINK] Education  ->  https://www.tella.tv/for-education
/$
$
[LINK] Non-profit  ->  https://www.tella.tv/for-nonprofit
/$
$
[LINK] See all  ->  https://www.tella.tv/solutions
/$
Resources
$
[LINK] Help Center  ->  https://tella.com/help
/$
$
[LINK] Blog  ->  https://www.tella.tv/blog
/$
$
[LINK] Community  ->  https://community.tella.tv/
/$
$
[LINK] See all  ->  https://www.tella.tv/resources
/$
$ $
[LINK] DPA  ->  ./legal/data-processing-agreement
/$
/$ $ $
[LINK] Terms of service  ->  ./legal/terms-of-service
/$
/$ $ $
[LINK] Privacy policy  ->  ./legal/privacy-policy
/$
/$ $
[LINK] LLMs  ->  https://www.tella.tv/llms.txt
/$
$
[LINK] Company  ->  https://www.linkedin.com/company/tellahq/
/$
$
[LINK] Jobs  ->  https://www.tella.tv/careers
/$
$
[LINK] Affiliates  ->  https://www.tella.tv/affiliate-program
/$
$
[LINK] Contact  ->  https://www.tella.tv/contact
/$
$
[LINK] Status  ->  ./contact
/$
© 2026 Tella HQ Inc.
/$
Start of bodyEnd End of bodyEnd
```

---

## Auto Zoom (AI editing)

**URL:** https://www.tella.com/auto-zoom

```
META title: Auto Zoom by Tella
META description: Zoom in and track your clicks and mouse movement — automatically. Auto Zoom turns your screen recordings into engaging demos, tutorial and social contnet in minutes.
META og:title: Auto Zoom by Tella
META og:description: Zoom in and track your clicks and mouse movement — automatically. Auto Zoom turns your screen recordings into engaging demos, tutorial and social contnet in minutes.
```

```
/$
[MEDIA] [img alt='' src='https://framerusercontent.com/images/AuJCrOHDBPO5L8HA4PRo5aR3EUw.jpg?width=2907&height=1636']
## Automatic
# Zoom
## 自動ズーム
## Tella tracks your clicks and cursor movement to create eye-catching demos, automatically.
$
[LINK] Try Auto Zoom now  ->  https://www.tella.tv/api/signup
/$
## 7-day Free trial — no credit card required
$
[MEDIA] [video src='https://framerusercontent.com/assets/DTf9gIe8rDk7Ni5tEHVs80wc5Q.mp4' poster='']
/$
## Features
[MEDIA] [img alt='' src='https://framerusercontent.com/images/Sv1vzEPmBzfY67yUmvXdbLYPWw.png?width=1080&height=720']
$
/$
Zoom on clicks
Zooms are added where you click, so that viewers follow the action.
[MEDIA] [img alt='' src='https://framerusercontent.com/images/8aR7LMEcJtil2N9YqtoEyWREkw.png?width=1080&height=720']
$
/$
Style presets
Switch preset to match your video's style.
[MEDIA] [img alt='' src='https://framerusercontent.com/images/a0D5tuh920l4HK1TwAa0x2HE5NM.png?width=1080&height=720']
$
/$
Fine tune
Manually adjust zoom level, duration and timing.
## Benefits
$
[MEDIA] [video src='https://framerusercontent.com/assets/HPNZMv9LeRnVq7fMB8mSr326ig.mp4' poster='']
/$
$
/$
Eye catching videos
Get your audience's attention and keep it. Zooms transform the simplest screen recordings into something stunning.
$
[MEDIA] [video src='https://framerusercontent.com/assets/4AqeEgXUJnrktsW17zd8JHGj9I.mp4' poster='']
/$
$
/$
Never miss a detail
Zoom into 350% of the original screen recording so that even the tiniest detail can have its moment in the spotlight.
## 自動
# Zoom
## Get started
Record your first video and
try Auto Zoom today.
Record your first video and
try Auto Zoom today.
$
[LINK] Sign up  ->  https://www.tella.tv/api/signup
/$
## 7-day Free trial — no credit card required
$ /$ $
[MEDIA] [img alt='' src='data:image/svg+xml,<svg display="block" role="presentation" viewBox="0 0 13 14" xmlns="http://www.w3.org/2000/svg"><path'] -> https://twitter.com/TellaHQ
/$
Features
$
[LINK] Recorder  ->  https://www.tella.tv/recorder
/$
$
[LINK] Editor  ->  https://www.tella.tv/editor
/$
$
[LINK] Sharing  ->  https://www.tella.tv/sharing
/$
$
[LINK] Analytics  ->  https://www.tella.tv/video-analytics
/$
$
[LINK] See all  ->  https://www.tella.tv/features
/$
Apps
$
[LINK] macOS app  ->  https://www.tella.tv/mac
/$
$
[LINK] Windows app  ->  https://www.tella.tv/windows
/$
$
[LINK] Chrome extension  ->  https://www.tella.tv/chrome
/$
Tella for
$
[LINK] Teams  ->  https://www.tella.tv/teams
/$
$
[LINK] Education  ->  https://www.tella.tv/for-education
/$
$
[LINK] Non-profit  ->  https://www.tella.tv/for-nonprofit
/$
$
[LINK] See all  ->  https://www.tella.tv/solutions
/$
Resources
$
[LINK] Help Center  ->  https://tella.com/help
/$
$
[LINK] Blog  ->  https://www.tella.tv/blog
/$
$
[LINK] Community  ->  https://community.tella.tv/
/$
$
[LINK] See all  ->  https://www.tella.tv/resources
/$
$
[LINK] Company  ->  https://www.linkedin.com/company/tellahq/
/$
$
[LINK] Jobs  ->  https://www.tella.tv/careers
/$
$
[LINK] Affiliates  ->  https://www.tella.tv/affiliate-program
/$
$
[LINK] Contact  ->  https://www.tella.tv/contact
/$
$
[LINK] Status  ->  ./contact
/$
© 2026 Tella HQ Inc.
$ $
[LINK] DPA  ->  ./legal/data-processing-agreement
/$
/$ $ $
[LINK] Terms of Service  ->  ./legal/terms-of-service
/$
/$ $ $
[LINK] Privacy Policy  ->  ./legal/privacy-policy
/$
/$ $
[LINK] LLMs  ->  https://www.tella.tv/llms.txt
/$
$ /$ $
[MEDIA] [img alt='' src='data:image/svg+xml,<svg display="block" role="presentation" viewBox="0 0 13 14" xmlns="http://www.w3.org/2000/svg"><path'] -> https://twitter.com/TellaHQ
/$
Features
$
[LINK] Recorder  ->  https://www.tella.tv/recorder
/$
$
[LINK] Editor  ->  https://www.tella.tv/editor
/$
$
[LINK] Sharing  ->  https://www.tella.tv/sharing
/$
$
[LINK] Analytics  ->  https://www.tella.tv/video-analytics
/$
$
[LINK] See all  ->  https://www.tella.tv/features
/$
Apps
$
[LINK] macOS app  ->  https://www.tella.tv/mac
/$
$
[LINK] Windows app  ->  https://www.tella.tv/windows
/$
$
[LINK] Chrome extension  ->  https://www.tella.tv/chrome
/$
Tella for
$
[LINK] Teams  ->  https://www.tella.tv/teams
/$
$
[LINK] Education  ->  https://www.tella.tv/for-education
/$
$
[LINK] Non-profit  ->  https://www.tella.tv/for-nonprofit
/$
$
[LINK] See all  ->  https://www.tella.tv/solutions
/$
Resources
$
[LINK] Help Center  ->  https://tella.com/help
/$
$
[LINK] Blog  ->  https://www.tella.tv/blog
/$
$
[LINK] Community  ->  https://community.tella.tv/
/$
$
[LINK] See all  ->  https://www.tella.tv/resources
/$
$
[LINK] Company  ->  https://www.linkedin.com/company/tellahq/
/$
$
[LINK] Jobs  ->  https://www.tella.tv/careers
/$
$
[LINK] Affiliates  ->  https://www.tella.tv/affiliate-program
/$
$
[LINK] Contact  ->  https://www.tella.tv/contact
/$
$
[LINK] Status  ->  ./contact
/$
© 2026 Tella HQ Inc.
$ $
[LINK] DPA  ->  ./legal/data-processing-agreement
/$
/$ $ $
[LINK] Terms of Service  ->  ./legal/terms-of-service
/$
/$ $ $
[LINK] Privacy Policy  ->  ./legal/privacy-policy
/$
/$ $
[LINK] LLMs  ->  https://www.tella.tv/llms.txt
/$
$ /$ $
[MEDIA] [img alt='' src='data:image/svg+xml,<svg display="block" role="presentation" viewBox="0 0 13 14" xmlns="http://www.w3.org/2000/svg"><path'] -> https://twitter.com/TellaHQ
/$
Features
$
[LINK] Recorder  ->  https://www.tella.tv/recorder
/$
$
[LINK] Editor  ->  https://www.tella.tv/editor
/$
$
[LINK] Sharing  ->  https://www.tella.tv/sharing
/$
$
[LINK] Analytics  ->  https://www.tella.tv/video-analytics
/$
$
[LINK] See all  ->  https://www.tella.tv/features
/$
Apps
$
[LINK] macOS app  ->  https://www.tella.tv/mac
/$
$
[LINK] Windows app  ->  https://www.tella.tv/windows
/$
$
[LINK] Chrome extension  ->  https://www.tella.tv/chrome
/$
Tella for
$
[LINK] Teams  ->  https://www.tella.tv/teams
/$
$
[LINK] Education  ->  https://www.tella.tv/for-education
/$
$
[LINK] Non-profit  ->  https://www.tella.tv/for-nonprofit
/$
$
[LINK] See all  ->  https://www.tella.tv/solutions
/$
Resources
$
[LINK] Help Center  ->  https://tella.com/help
/$
$
[LINK] Blog  ->  https://www.tella.tv/blog
/$
$
[LINK] Community  ->  https://community.tella.tv/
/$
$
[LINK] See all  ->  https://www.tella.tv/resources
/$
$ $
[LINK] DPA  ->  ./legal/data-processing-agreement
/$
/$ $ $
[LINK] Terms of service  ->  ./legal/terms-of-service
/$
/$ $ $
[LINK] Privacy policy  ->  ./legal/privacy-policy
/$
/$ $
[LINK] LLMs  ->  https://www.tella.tv/llms.txt
/$
$
[LINK] Company  ->  https://www.linkedin.com/company/tellahq/
/$
$
[LINK] Jobs  ->  https://www.tella.tv/careers
/$
$
[LINK] Affiliates  ->  https://www.tella.tv/affiliate-program
/$
$
[LINK] Contact  ->  https://www.tella.tv/contact
/$
$
[LINK] Status  ->  ./contact
/$
© 2026 Tella HQ Inc.
/$
Start of bodyEnd End of bodyEnd
```

---

## Auto Layouts (AI editing)

**URL:** https://www.tella.com/auto-layouts

```
META title: Auto Layouts by Tella
META description: Tella is the screen recorder that edits videos for you.
META og:title: Auto Layouts by Tella
META og:description: Tella is the screen recorder that edits videos for you.
```

```
/$
Auto Layouts
BETA
# RECORD
# EDIT
# SHARE
## Tella understands what you record, so it can pick the right shot for every moment — automatically.
$
[LINK] Try Auto Layouts now  ->  https://www.tella.tv/api/signup
/$
## 7-day Free trial — no credit card required
$
[MEDIA] [video src='https://framerusercontent.com/assets/hT04EyQhqJvdayKJ2zbAODjgYc.mp4' poster='']
/$
Screen
$
[MEDIA] [video src='https://framerusercontent.com/assets/kZ5iIaLSmiuV0DZ9JXn9DM3hyeo.mp4' poster='']
/$
Webcam
$
/$
$
Cut to camera
during monologue
Punch-in to
emphasise point
Show screen + camera
during demo
Emphasise screen
to focus on detail
Cut to camera
during monologue
Punch-in to
emphasise point
Show screen + camera
during demo
Emphasise screen
to focus on detail
Cut to camera
during monologue
Punch-in to
emphasise point
Show screen + camera
during demo
Emphasise screen
to focus on detail
Cut to camera
during monologue
Punch-in to
emphasise point
Show screen + camera
during demo
Emphasise screen
to focus on detail
/$
$
/$
$
[MEDIA] [video src='https://framerusercontent.com/assets/AqDIgf9egoxkdDdORrRxhM4SIM.mp4' poster='']
/$
$
[MEDIA] [video src='https://framerusercontent.com/assets/hT04EyQhqJvdayKJ2zbAODjgYc.mp4' poster='']
/$
Screen
$
[MEDIA] [video src='https://framerusercontent.com/assets/kZ5iIaLSmiuV0DZ9JXn9DM3hyeo.mp4' poster='']
/$
Webcam
$
/$
$
Cut to camera
during monologue
Punch-in to
emphasise point
Show screen + camera
during demo
Emphasise screen
to focus on detail
Cut to camera
during monologue
Punch-in to
emphasise point
Show screen + camera
during demo
Emphasise screen
to focus on detail
Cut to camera
during monologue
Punch-in to
emphasise point
Show screen + camera
during demo
Emphasise screen
to focus on detail
Cut to camera
during monologue
Punch-in to
emphasise point
Show screen + camera
during demo
Emphasise screen
to focus on detail
/$
$
/$
$
[MEDIA] [video src='https://framerusercontent.com/assets/AqDIgf9egoxkdDdORrRxhM4SIM.mp4' poster='']
/$
$
[MEDIA] [video src='https://framerusercontent.com/assets/hT04EyQhqJvdayKJ2zbAODjgYc.mp4' poster='']
/$
Screen
$
[MEDIA] [video src='https://framerusercontent.com/assets/kZ5iIaLSmiuV0DZ9JXn9DM3hyeo.mp4' poster='']
/$
Webcam
$
/$
$
Cut to camera
during monologue
Punch-in to
emphasise point
Show screen + camera
during demo
Emphasise screen
to focus on detail
Cut to camera
during monologue
Punch-in to
emphasise point
Show screen + camera
during demo
Emphasise screen
to focus on detail
Cut to camera
during monologue
Punch-in to
emphasise point
Show screen + camera
during demo
Emphasise screen
to focus on detail
Cut to camera
during monologue
Punch-in to
emphasise point
Show screen + camera
during demo
Emphasise screen
to focus on detail
/$
$
/$
$
[MEDIA] [video src='https://framerusercontent.com/assets/AqDIgf9egoxkdDdORrRxhM4SIM.mp4' poster='']
/$
## Editorial Intelligence
## Tella analyses every second of your video to figure out the right edit, every time.
## No endless seeking and scrubbing. Use Tella’s AI editing features to remove filler words, silences and more.
Expert edits
Pro edits like intros, cutaways, punch-ins and more.
$
/$
$
/$
Always adjustable
You're still in control. Switch layouts, adjust timing or re-do the whole edit.
$
/$
Templates
Use templates to get the layout selection and editing style that works best for your video.
Fully automatic
Just hit generate and watch your AI editor get to work.
$ Loading amazing content . . .
/$
## Production value power-up
$
/$
Demos
Launch your latest feature with a slick demo to match. No last minute stress required.
$
/$
Tutorials
Create dynamic, professional long-form content without hours of editing.
$
/$
$
/$
Courses
Record online courses that people will actually watch and come back to buy more.
$
[MEDIA] [video src='https://framerusercontent.com/assets/mcPYFO5wHiAutpGrgcyTb2j9WlU.mp4' poster='']
/$
$
/$
Demos
Launch your latest feature with a slick demo to match. No last minute stress required.
$
/$
Tutorials
Create dynamic, professional long-form content without hours of editing.
$
/$
$
/$
Courses
Record online courses that people will actually watch and come back to buy more.
$
[MEDIA] [video src='https://framerusercontent.com/assets/mcPYFO5wHiAutpGrgcyTb2j9WlU.mp4' poster='']
/$
## Hire an editor without hiring an editor
$
[MEDIA] [video src='https://framerusercontent.com/assets/b4eWPkFsxWGSX9ElLT2tSa45s.mp4' poster='']
/$
$
/$
Learning curve-free
Learning how to edit takes time. Auto Layouts makes you an editing expert, instantly.
$
/$
Do more — or less
So you can spend your extra time making more content... or something other than editing.
$
/$
Creativity unblocked
Iterate with a couple clicks or try new creative directions with one button.
## FAQ
### How does Auto Layouts work?
Tella uses a multi-modal large-language model to understand what you're saying, your tone of voice, and gestures. It also understands what's happening in your screen recording, like whether you're moving your cursor or not. It uses this understanding to determine which aspect of your video should be emphasised, for every moment in your video. If you're enthusiastically explaining a concept, with a lot of hand waving, then it'll switch to a layout that emphasises your camera. If you're deep in a demonstration of a new feature, then it'll switch to a layout that emphasises your screen. The end-result is a more dynamic video that holds your viewer's attention better.
### Which model does Auto Layouts use?
Tella uses Gemini from Google to process and analyse your video data. This is currently the only model we support — it's not possible for you to switch to a different model.
### Is my data being used for AI training?
No, your data is not used to train AI models by Tella or Google (the creator of Gemini). The tokenized version of your video is deleted from Gemini's cache after the model's analysis is complete.
### Do I need to pay to use Auto Layouts?
Auto Layouts is available for all Tella Pro and Tella Premium customers. In other words, if you're a paying subscriber of Tella, you'll be able to use the feature. If you're on a free trial of Tella Pro you will also be able to try Auto Layouts. After your trial ends you will need to purchase Tella Pro or Tella Premium to continue using it.
[MEDIA] [img alt='' src='https://framerusercontent.com/images/TsqmcduIzaZSBEAV1cs5OACM.jpg?width=3840&height=2160']
## Get started
Record your first Tella video and try Auto Layouts today.
$
[LINK] Sign up  ->  https://www.tella.tv/api/signup
/$
## 7-day Free trial — no credit card required
$ /$ $
[MEDIA] [img alt='' src='data:image/svg+xml,<svg display="block" role="presentation" viewBox="0 0 13 14" xmlns="http://www.w3.org/2000/svg"><path'] -> https://twitter.com/TellaHQ
/$
Features
$
[LINK] Recorder  ->  https://www.tella.tv/recorder
/$
$
[LINK] Editor  ->  https://www.tella.tv/editor
/$
$
[LINK] Sharing  ->  https://www.tella.tv/sharing
/$
$
[LINK] Analytics  ->  https://www.tella.tv/video-analytics
/$
$
[LINK] See all  ->  https://www.tella.tv/features
/$
Apps
$
[LINK] macOS app  ->  https://www.tella.tv/mac
/$
$
[LINK] Windows app  ->  https://www.tella.tv/windows
/$
$
[LINK] Chrome extension  ->  https://www.tella.tv/chrome
/$
Tella for
$
[LINK] Teams  ->  https://www.tella.tv/teams
/$
$
[LINK] Education  ->  https://www.tella.tv/for-education
/$
$
[LINK] Non-profit  ->  https://www.tella.tv/for-nonprofit
/$
$
[LINK] See all  ->  https://www.tella.tv/solutions
/$
Resources
$
[LINK] Help Center  ->  https://tella.com/help
/$
$
[LINK] Blog  ->  https://www.tella.tv/blog
/$
$
[LINK] Community  ->  https://community.tella.tv/
/$
$
[LINK] See all  ->  https://www.tella.tv/resources
/$
$
[LINK] Company  ->  https://www.linkedin.com/company/tellahq/
/$
$
[LINK] Jobs  ->  https://www.tella.tv/careers
/$
$
[LINK] Affiliates  ->  https://www.tella.tv/affiliate-program
/$
$
[LINK] Contact  ->  https://www.tella.tv/contact
/$
$
[LINK] Status  ->  ./contact
/$
© 2026 Tella HQ Inc.
$ $
[LINK] DPA  ->  ./legal/data-processing-agreement
/$
/$ $ $
[LINK] Terms of Service  ->  ./legal/terms-of-service
/$
/$ $ $
[LINK] Privacy Policy  ->  ./legal/privacy-policy
/$
/$ $
[LINK] LLMs  ->  https://www.tella.tv/llms.txt
/$
$ /$ $
[MEDIA] [img alt='' src='data:image/svg+xml,<svg display="block" role="presentation" viewBox="0 0 13 14" xmlns="http://www.w3.org/2000/svg"><path'] -> https://twitter.com/TellaHQ
/$
Features
$
[LINK] Recorder  ->  https://www.tella.tv/recorder
/$
$
[LINK] Editor  ->  https://www.tella.tv/editor
/$
$
[LINK] Sharing  ->  https://www.tella.tv/sharing
/$
$
[LINK] Analytics  ->  https://www.tella.tv/video-analytics
/$
$
[LINK] See all  ->  https://www.tella.tv/features
/$
Apps
$
[LINK] macOS app  ->  https://www.tella.tv/mac
/$
$
[LINK] Windows app  ->  https://www.tella.tv/windows
/$
$
[LINK] Chrome extension  ->  https://www.tella.tv/chrome
/$
Tella for
$
[LINK] Teams  ->  https://www.tella.tv/teams
/$
$
[LINK] Education  ->  https://www.tella.tv/for-education
/$
$
[LINK] Non-profit  ->  https://www.tella.tv/for-nonprofit
/$
$
[LINK] See all  ->  https://www.tella.tv/solutions
/$
Resources
$
[LINK] Help Center  ->  https://tella.com/help
/$
$
[LINK] Blog  ->  https://www.tella.tv/blog
/$
$
[LINK] Community  ->  https://community.tella.tv/
/$
$
[LINK] See all  ->  https://www.tella.tv/resources
/$
$
[LINK] Company  ->  https://www.linkedin.com/company/tellahq/
/$
$
[LINK] Jobs  ->  https://www.tella.tv/careers
/$
$
[LINK] Affiliates  ->  https://www.tella.tv/affiliate-program
/$
$
[LINK] Contact  ->  https://www.tella.tv/contact
/$
$
[LINK] Status  ->  ./contact
/$
© 2026 Tella HQ Inc.
$ $
[LINK] DPA  ->  ./legal/data-processing-agreement
/$
/$ $ $
[LINK] Terms of Service  ->  ./legal/terms-of-service
/$
/$ $ $
[LINK] Privacy Policy  ->  ./legal/privacy-policy
/$
/$ $
[LINK] LLMs  ->  https://www.tella.tv/llms.txt
/$
$ /$ $
[MEDIA] [img alt='' src='data:image/svg+xml,<svg display="block" role="presentation" viewBox="0 0 13 14" xmlns="http://www.w3.org/2000/svg"><path'] -> https://twitter.com/TellaHQ
/$
Features
$
[LINK] Recorder  ->  https://www.tella.tv/recorder
/$
$
[LINK] Editor  ->  https://www.tella.tv/editor
/$
$
[LINK] Sharing  ->  https://www.tella.tv/sharing
/$
$
[LINK] Analytics  ->  https://www.tella.tv/video-analytics
/$
$
[LINK] See all  ->  https://www.tella.tv/features
/$
Apps
$
[LINK] macOS app  ->  https://www.tella.tv/mac
/$
$
[LINK] Windows app  ->  https://www.tella.tv/windows
/$
$
[LINK] Chrome extension  ->  https://www.tella.tv/chrome
/$
Tella for
$
[LINK] Teams  ->  https://www.tella.tv/teams
/$
$
[LINK] Education  ->  https://www.tella.tv/for-education
/$
$
[LINK] Non-profit  ->  https://www.tella.tv/for-nonprofit
/$
$
[LINK] See all  ->  https://www.tella.tv/solutions
/$
Resources
$
[LINK] Help Center  ->  https://tella.com/help
/$
$
[LINK] Blog  ->  https://www.tella.tv/blog
/$
$
[LINK] Community  ->  https://community.tella.tv/
/$
$
[LINK] See all  ->  https://www.tella.tv/resources
/$
$ $
[LINK] DPA  ->  ./legal/data-processing-agreement
/$
/$ $ $
[LINK] Terms of service  ->  ./legal/terms-of-service
/$
/$ $ $
[LINK] Privacy policy  ->  ./legal/privacy-policy
/$
/$ $
[LINK] LLMs  ->  https://www.tella.tv/llms.txt
/$
$
[LINK] Company  ->  https://www.linkedin.com/company/tellahq/
/$
$
[LINK] Jobs  ->  https://www.tella.tv/careers
/$
$
[LINK] Affiliates  ->  https://www.tella.tv/affiliate-program
/$
$
[LINK] Contact  ->  https://www.tella.tv/contact
/$
$
[LINK] Status  ->  ./contact
/$
© 2026 Tella HQ Inc.
/$
Start of bodyEnd End of bodyEnd
```

---

## Studio Voice (AI editing)

**URL:** https://www.tella.com/studio-voice

```
META title: Studio Voice by Tella
META description: Studio Voice enhances your audio and removes background noise. Get studio-quality audio on every video you record. Perfect for demos, tutorials, online courses and YouTube.
META og:title: Studio Voice by Tella
META og:description: Studio Voice enhances your audio and removes background noise. Get studio-quality audio on every video you record. Perfect for demos, tutorials, online courses and YouTube.
```

```
/$
Studio Voice
NEW
# SOUND INCREDIBLE
## Studio Voice automatically enhances your audio and removes background noise.
$
[LINK] Try Studio Voice now  ->  https://www.tella.tv/api/signup
/$
## 7-day Free trial — no credit card required
$
[MEDIA] [video src='https://framerusercontent.com/assets/aenSsPjc9oe7180XfRnGkDGqY.mp4' poster='']
/$
## Pro audio for all
$
/$
Boosts volume
Quiet mic? Sat far away? Studio Voice increases your volume.
$
/$
Removes noise
Studio Voice isolates your voice and eliminates background noise.
$
/$
Enhances audio
With Studio Voice you get studio-quality sound on every recording.
$
/$
No equipment needed
Audio gear costs hundreds of dollars. Studio Voice comes with Tella Pro ($12 p/m).
$
/$
Record from anywhere
Noisy cafe? No problem. Echoing office? Easy. Record great sounding videos from wherever.
$
/$
Publish with confidence
Never doubt your content again. Studio Voice helps you sound like a pro from day one.
## Get started
Record your first video and
try Studio Voice today.
Record your first video and
try Studio Voice today.
$
[LINK] Sign up  ->  https://www.tella.tv/api/signup
/$
## 7-day Free trial — no credit card required
$ /$ $
[MEDIA] [img alt='' src='data:image/svg+xml,<svg display="block" role="presentation" viewBox="0 0 13 14" xmlns="http://www.w3.org/2000/svg"><path'] -> https://twitter.com/TellaHQ
/$
Features
$
[LINK] Recorder  ->  https://www.tella.tv/recorder
/$
$
[LINK] Editor  ->  https://www.tella.tv/editor
/$
$
[LINK] Sharing  ->  https://www.tella.tv/sharing
/$
$
[LINK] Analytics  ->  https://www.tella.tv/video-analytics
/$
$
[LINK] See all  ->  https://www.tella.tv/features
/$
Apps
$
[LINK] macOS app  ->  https://www.tella.tv/mac
/$
$
[LINK] Windows app  ->  https://www.tella.tv/windows
/$
$
[LINK] Chrome extension  ->  https://www.tella.tv/chrome
/$
Tella for
$
[LINK] Teams  ->  https://www.tella.tv/teams
/$
$
[LINK] Education  ->  https://www.tella.tv/for-education
/$
$
[LINK] Non-profit  ->  https://www.tella.tv/for-nonprofit
/$
$
[LINK] See all  ->  https://www.tella.tv/solutions
/$
Resources
$
[LINK] Help Center  ->  https://tella.com/help
/$
$
[LINK] Blog  ->  https://www.tella.tv/blog
/$
$
[LINK] Community  ->  https://community.tella.tv/
/$
$
[LINK] See all  ->  https://www.tella.tv/resources
/$
$
[LINK] Company  ->  https://www.linkedin.com/company/tellahq/
/$
$
[LINK] Jobs  ->  https://www.tella.tv/careers
/$
$
[LINK] Affiliates  ->  https://www.tella.tv/affiliate-program
/$
$
[LINK] Contact  ->  https://www.tella.tv/contact
/$
$
[LINK] Status  ->  ./contact
/$
© 2026 Tella HQ Inc.
$ $
[LINK] DPA  ->  ./legal/data-processing-agreement
/$
/$ $ $
[LINK] Terms of Service  ->  ./legal/terms-of-service
/$
/$ $ $
[LINK] Privacy Policy  ->  ./legal/privacy-policy
/$
/$ $
[LINK] LLMs  ->  https://www.tella.tv/llms.txt
/$
$ /$ $
[MEDIA] [img alt='' src='data:image/svg+xml,<svg display="block" role="presentation" viewBox="0 0 13 14" xmlns="http://www.w3.org/2000/svg"><path'] -> https://twitter.com/TellaHQ
/$
Features
$
[LINK] Recorder  ->  https://www.tella.tv/recorder
/$
$
[LINK] Editor  ->  https://www.tella.tv/editor
/$
$
[LINK] Sharing  ->  https://www.tella.tv/sharing
/$
$
[LINK] Analytics  ->  https://www.tella.tv/video-analytics
/$
$
[LINK] See all  ->  https://www.tella.tv/features
/$
Apps
$
[LINK] macOS app  ->  https://www.tella.tv/mac
/$
$
[LINK] Windows app  ->  https://www.tella.tv/windows
/$
$
[LINK] Chrome extension  ->  https://www.tella.tv/chrome
/$
Tella for
$
[LINK] Teams  ->  https://www.tella.tv/teams
/$
$
[LINK] Education  ->  https://www.tella.tv/for-education
/$
$
[LINK] Non-profit  ->  https://www.tella.tv/for-nonprofit
/$
$
[LINK] See all  ->  https://www.tella.tv/solutions
/$
Resources
$
[LINK] Help Center  ->  https://tella.com/help
/$
$
[LINK] Blog  ->  https://www.tella.tv/blog
/$
$
[LINK] Community  ->  https://community.tella.tv/
/$
$
[LINK] See all  ->  https://www.tella.tv/resources
/$
$
[LINK] Company  ->  https://www.linkedin.com/company/tellahq/
/$
$
[LINK] Jobs  ->  https://www.tella.tv/careers
/$
$
[LINK] Affiliates  ->  https://www.tella.tv/affiliate-program
/$
$
[LINK] Contact  ->  https://www.tella.tv/contact
/$
$
[LINK] Status  ->  ./contact
/$
© 2026 Tella HQ Inc.
$ $
[LINK] DPA  ->  ./legal/data-processing-agreement
/$
/$ $ $
[LINK] Terms of Service  ->  ./legal/terms-of-service
/$
/$ $ $
[LINK] Privacy Policy  ->  ./legal/privacy-policy
/$
/$ $
[LINK] LLMs  ->  https://www.tella.tv/llms.txt
/$
$ /$ $
[MEDIA] [img alt='' src='data:image/svg+xml,<svg display="block" role="presentation" viewBox="0 0 13 14" xmlns="http://www.w3.org/2000/svg"><path'] -> https://twitter.com/TellaHQ
/$
Features
$
[LINK] Recorder  ->  https://www.tella.tv/recorder
/$
$
[LINK] Editor  ->  https://www.tella.tv/editor
/$
$
[LINK] Sharing  ->  https://www.tella.tv/sharing
/$
$
[LINK] Analytics  ->  https://www.tella.tv/video-analytics
/$
$
[LINK] See all  ->  https://www.tella.tv/features
/$
Apps
$
[LINK] macOS app  ->  https://www.tella.tv/mac
/$
$
[LINK] Windows app  ->  https://www.tella.tv/windows
/$
$
[LINK] Chrome extension  ->  https://www.tella.tv/chrome
/$
Tella for
$
[LINK] Teams  ->  https://www.tella.tv/teams
/$
$
[LINK] Education  ->  https://www.tella.tv/for-education
/$
$
[LINK] Non-profit  ->  https://www.tella.tv/for-nonprofit
/$
$
[LINK] See all  ->  https://www.tella.tv/solutions
/$
Resources
$
[LINK] Help Center  ->  https://tella.com/help
/$
$
[LINK] Blog  ->  https://www.tella.tv/blog
/$
$
[LINK] Community  ->  https://community.tella.tv/
/$
$
[LINK] See all  ->  https://www.tella.tv/resources
/$
$ $
[LINK] DPA  ->  ./legal/data-processing-agreement
/$
/$ $ $
[LINK] Terms of service  ->  ./legal/terms-of-service
/$
/$ $ $
[LINK] Privacy policy  ->  ./legal/privacy-policy
/$
/$ $
[LINK] LLMs  ->  https://www.tella.tv/llms.txt
/$
$
[LINK] Company  ->  https://www.linkedin.com/company/tellahq/
/$
$
[LINK] Jobs  ->  https://www.tella.tv/careers
/$
$
[LINK] Affiliates  ->  https://www.tella.tv/affiliate-program
/$
$
[LINK] Contact  ->  https://www.tella.tv/contact
/$
$
[LINK] Status  ->  ./contact
/$
© 2026 Tella HQ Inc.
/$
Start of bodyEnd End of bodyEnd
```

---

## Media Layouts (NOT in sitemap.xml)

**URL:** https://www.tella.com/media

```
META title: Media Layouts | Tella
META description: Bring images, video and screen recordings into your videos with media layouts — arranged beautifully, automatically.
META og:title: Media Layouts | Tella
META og:description: Bring images, video and screen recordings into your videos with media layouts — arranged beautifully, automatically.
```

```
& &
## Add text & titles
Pick different fonts, colors, background styles, shadows and more.
[MEDIA] [video src='/marketing-site/media/text-overlay-demo.mp4' poster='/marketing-site/media/text-overlay-demo.webp']
## Add images & videos
Upload images, videos and GIFs. Save them in your Media Library for easy access on any video.
[MEDIA] [video src='/marketing-site/media/images-overlay-demo.mp4' poster='/marketing-site/media/images-overlay-demo.webp']
## Sound effects
Use the sound effect library, upload your own, or generate with AI.
[MEDIA] [video src='/marketing-site/media/sound-effects-overlay-demo.mp4' poster='/marketing-site/media/sound-effects-overlay-demo.webp']
## Edit overlays with agents
Connect the Tella MCP and let your agents upload media, then add, position, resize, and retime overlays.
[LINK] Learn more  ->  https://www.tella.com/docs/mcp-server#overlays
[MEDIA] [video src='/marketing-site/media/mcp-agent-demo.mp4' poster='/marketing-site/mcp-agent-demo-poster.webp']
$ upload my logo
→ create_source · logo.png
Uploaded — ready to place.
$ add it to the top-right for the first 10 seconds
→ add_overlay · top-right · 00:00–00:10
Done — your logo is now an overlay.
$ make it smaller and keep it on screen for 15 seconds
→ update_overlay · resize · duration 15s
Done — overlay updated.
[BUTTON] create_source
[BUTTON] list_overlays
[BUTTON] add_overlay
[BUTTON] update_overlay
[BUTTON] remove_overlay
### Multi-track editing
Edit overlays with a multi-track timeline to create richer designs and complex sequences.
### Animations
Easy-to-use intro and outro animations for all overlay types.
## Frequently asked questions
[BUTTON] What are overlays?
Overlays are images or videos that float above your recording — like logos, screenshots, reaction GIFs, or picture-in-picture clips — without replacing what is already on screen.
[BUTTON] How do I add an overlay?
Open Effects, find Overlays, and move the playhead to where you want it to appear. Click the plus button, then upload an image or video, choose one from your Personal or Workspace library, or generate an image with AI.
[BUTTON] How do I move, resize, and retime an overlay?
Drag the overlay on the canvas to move it and drag its corners to resize it. In the timeline, drag the segment or its edges, or enter precise start and end timestamps in the Effects sidebar.
[BUTTON] Can I animate and reorder overlays?
Yes. Choose Smooth to fade an overlay in and out, or Hard cut for an instant transition. You can overlap several overlays and use Send to front or Send to back to change their layer order.
[BUTTON] Can I mute a video overlay?
Yes. Open the video overlay's three-dots menu and select Mute audio. Select Unmute audio from the same menu to restore it.
## Record better videos, faster
[LINK] Start now  ->  https://www.tella.tv/api/signup
$ /$ /& /&
```

---

## Overlays (NOT in sitemap.xml)

**URL:** https://www.tella.com/overlays

```
META title: Video Overlays | Tella
META description: Add images, video, b-roll, and animations to your recordings with Tella overlays.
META og:title: Video Overlays | Tella
META og:description: Add images, video, b-roll, and animations to your recordings with Tella overlays.
```

```
& &
# Overlays
Transform your videos with text layers, image overlays, other videos, sound effects and more.
[LINK] Get started  ->  https://www.tella.tv/api/signup
[MEDIA] [video src='/marketing-site/overlays/screen-track.mp4' poster='/marketing-site/overlays/screen-track-poster.webp']
[MEDIA] [video src='/marketing-site/overlays/camera-track.mp4' poster='/marketing-site/overlays/camera-track-poster.webp']
Coming soon...
[MEDIA] [img alt='' src='/marketing-site/overlays/media-overlay.webp?dpl=production-34080623326-1']
[BUTTON] Text
[BUTTON] Media
[BUTTON] Sounds
Overlay sounds muted
[MEDIA] [img alt='Raf Gaito' src='/marketing-site/Raf_Gaito.jpg']
Raf Gaito YouTuber If I'm growing quickly on YouTube, I owe it also to Tella Mar 12, 2026
[MEDIA] [img alt='Antoine Sudan' src='/marketing-site/Antoine_Sudan.jpeg']
Antoine Sudan Founder of WEDO Tella has transformed how we sell. Feb 28, 2026
[MEDIA] [img alt='Josh Hayman' src='/marketing-site/Josh_Hayman.jpeg']
Josh Hayman Co-founder of Interact We're super happy to have found Tella Jan 15, 2026
[MEDIA] [img alt='Mani Yadla' src='/marketing-site/Mani_Yadla.jpg']
Mani Yadla Engineer at Fairblock It's simple, does exactly what you need, and feels really well made. Dec 3, 2025
[MEDIA] [img alt='Mike Futia' src='/marketing-site/Mike_Futia.jpg']
Mike Futia Founder of AI Automation Made Easy Best new tool for recording is Tella Nov 19, 2025
[MEDIA] [img alt='Steven Tey' src='/marketing-site/Steven_Tey.jpeg']
Steven Tey Founder of Dub Signed up for it earlier this year and never looked back. Oct 7, 2025
[MEDIA] [img alt='TG' src='/marketing-site/TG.jpg']
TG Partnerships at Ship 30 for 30 I love Tella Sep 22, 2025
[MEDIA] [img alt='Elizabeth Lin' src='/marketing-site/Elizabeth_Lin.jpeg']
Elizabeth Lin Founder of Design Is a Party Highly recommend checking it out Aug 14, 2025
[MEDIA] [img alt='David Paffenholz' src='/marketing-site/David_Paffenholz.jpeg']
David Paffenholz Co-founder of Juicebox Tella is awesome! Jul 30, 2025
[MEDIA] [img alt='Raf Gaito' src='/marketing-site/Raf_Gaito.jpg']
Raf Gaito YouTuber If I'm growing quickly on YouTube, I owe it also to Tella Mar 12, 2026
[MEDIA] [img alt='Antoine Sudan' src='/marketing-site/Antoine_Sudan.jpeg']
Antoine Sudan Founder of WEDO Tella has transformed how we sell. Feb 28, 2026
[MEDIA] [img alt='Josh Hayman' src='/marketing-site/Josh_Hayman.jpeg']
Josh Hayman Co-founder of Interact We're super happy to have found Tella Jan 15, 2026
[MEDIA] [img alt='Mani Yadla' src='/marketing-site/Mani_Yadla.jpg']
Mani Yadla Engineer at Fairblock It's simple, does exactly what you need, and feels really well made. Dec 3, 2025
[MEDIA] [img alt='Mike Futia' src='/marketing-site/Mike_Futia.jpg']
Mike Futia Founder of AI Automation Made Easy Best new tool for recording is Tella Nov 19, 2025
[MEDIA] [img alt='Steven Tey' src='/marketing-site/Steven_Tey.jpeg']
Steven Tey Founder of Dub Signed up for it earlier this year and never looked back. Oct 7, 2025
[MEDIA] [img alt='TG' src='/marketing-site/TG.jpg']
TG Partnerships at Ship 30 for 30 I love Tella Sep 22, 2025
[MEDIA] [img alt='Elizabeth Lin' src='/marketing-site/Elizabeth_Lin.jpeg']
Elizabeth Lin Founder of Design Is a Party Highly recommend checking it out Aug 14, 2025
[MEDIA] [img alt='David Paffenholz' src='/marketing-site/David_Paffenholz.jpeg']
David Paffenholz Co-founder of Juicebox Tella is awesome! Jul 30, 2025
## Add text & titles
Pick different fonts, colors, background styles, shadows and more.
[MEDIA] [video src='/marketing-site/media/text-overlay-demo.mp4' poster='/marketing-site/media/text-overlay-demo.webp']
## Add images & videos
Upload images, videos and GIFs. Save them in your Media Library for easy access on any video.
[MEDIA] [video src='/marketing-site/media/images-overlay-demo.mp4' poster='/marketing-site/media/images-overlay-demo.webp']
## Sound effects
Use the sound effect library, upload your own, or generate with AI.
[MEDIA] [video src='/marketing-site/media/sound-effects-overlay-demo.mp4' poster='/marketing-site/media/sound-effects-overlay-demo.webp']
## Edit overlays with agents
Connect the Tella MCP and let your agents upload media, then add, position, resize, and retime overlays.
[LINK] Learn more  ->  https://www.tella.com/docs/mcp-server#overlays
[MEDIA] [video src='/marketing-site/media/mcp-agent-demo.mp4' poster='/marketing-site/mcp-agent-demo-poster.webp']
$ upload my logo
→ create_source · logo.png
Uploaded — ready to place.
$ add it to the top-right for the first 10 seconds
→ add_overlay · top-right · 00:00–00:10
Done — your logo is now an overlay.
$ make it smaller and keep it on screen for 15 seconds
→ update_overlay · resize · duration 15s
Done — overlay updated.
[BUTTON] create_source
[BUTTON] list_overlays
[BUTTON] add_overlay
[BUTTON] update_overlay
[BUTTON] remove_overlay
### Multi-track editing
Edit overlays with a multi-track timeline to create richer designs and complex sequences.
### Animations
Easy-to-use intro and outro animations for all overlay types.
## Frequently asked questions
[BUTTON] What are overlays?
Overlays are images or videos that float above your recording — like logos, screenshots, reaction GIFs, or picture-in-picture clips — without replacing what is already on screen.
[BUTTON] How do I add an overlay?
Open Effects, find Overlays, and move the playhead to where you want it to appear. Click the plus button, then upload an image or video, choose one from your Personal or Workspace library, or generate an image with AI.
[BUTTON] How do I move, resize, and retime an overlay?
Drag the overlay on the canvas to move it and drag its corners to resize it. In the timeline, drag the segment or its edges, or enter precise start and end timestamps in the Effects sidebar.
[BUTTON] Can I animate and reorder overlays?
Yes. Choose Smooth to fade an overlay in and out, or Hard cut for an instant transition. You can overlap several overlays and use Send to front or Send to back to change their layer order.
[BUTTON] Can I mute a video overlay?
Yes. Open the video overlay's three-dots menu and select Mute audio. Select Unmute audio from the same menu to restore it.
## Record better videos, faster
[LINK] Start now  ->  https://www.tella.tv/api/signup
$ /$ /& /&
```

---

## Premium plan page

**URL:** https://www.tella.com/premium

```
META title: Tella Premium
META description: With branding, custom domains and video analytics, Tella Premium is an extension of your business.
META og:title: Tella Premium
META og:description: With branding, custom domains and video analytics, Tella Premium is an extension of your business.
```

```
/$
# Your Brand Your Videos
## Branding, custom domains, analytics & more. Tella Premium is an extension of your business.
$
[LINK] Buy now  ->  https://www.tella.tv/api/signup?redirectTo=/account/pricing
/$
[MEDIA] [img alt='' src='https://framerusercontent.com/images/3LEOf6K49yZdNoZuzSSR0TGa9cg.png']
entrepreneursessentials.com
[MEDIA] [img alt='' src='https://framerusercontent.com/images/0W422GbLVan5kYtiiAQnYO3P3r0.png']
Log in
$
[MEDIA] [video src='https://framerusercontent.com/assets/NGaGDKXNRxHGkcHwutND7A5fEHk.mp4' poster='']
/$
[MEDIA] [img alt='' src='https://framerusercontent.com/images/Kef2BWoH1qd6r1rFdH0ruyZZdKA.jpg']
Course Intro 👋
Grant Shaddick
·
Updated 1 min ago
·
1 view
Register Now
$
/$
Copy link
Light
Dark
[MEDIA] [img alt='' src='https://framerusercontent.com/images/1OxcQFf3QMRvcgriZkYmVssdQvA.png']
videoforfounders.com
[MEDIA] [img alt='' src='https://framerusercontent.com/images/GRZlui0OPNJ6qZ26c1X1dPatrfc.png']
Log in
$
[MEDIA] [video src='https://framerusercontent.com/assets/mcPYFO5wHiAutpGrgcyTb2j9WlU.mp4' poster='']
/$
[MEDIA] [img alt='' src='https://framerusercontent.com/images/Kef2BWoH1qd6r1rFdH0ruyZZdKA.jpg']
The Guide Tutorial 🎓
Grant Shaddick
·
Updated 1 min ago
·
1 view
[MEDIA] [img alt='' src='https://framerusercontent.com/images/1OxcQFf3QMRvcgriZkYmVssdQvA.png']
Get The Guide!
$
/$
Copy link
Light
Dark
## Custom Branding
## Video is an extension of your business, so make it look that way. Tella Premium's branding tools are just the trick.
[MEDIA] [img alt='Online screen recorder with video clips' src='https://framerusercontent.com/images/FjbXyXAv8dFZ9hDc43d0dVH7wU.jpg']
$
/$
Your brand
Add your own logo and color scheme. That's all it takes for your videos to match your vibe.
$
/$
$
/$
CTA buttons
Turn viewers into customers with call-to-action buttons. No video is ever a dead-end.
$
/$
Dark mode
Lights please! Give your content the spotlight it deserves with dark mode.
Your brand
Add your own logo and color scheme. That's all it takes for your videos to match your vibe.
[MEDIA] [img alt='Online screen recorder with video clips' src='https://framerusercontent.com/images/1bIMmLu7OcEWYyfqWWujwklGrk.jpg']
CTA buttons
Turn viewers into customers with call-to-action buttons. No video is ever a dead-end.
[MEDIA] [img alt='Online screen recorder with speaker notes' src='https://framerusercontent.com/images/mZuRyLRcoIAlAuROxzx3GAsgoU.jpg']
Dark mode
Lights please! Give your content the spotlight it deserves with dark mode.
[MEDIA] [img alt='Online screen recorder for Mac & Windows' src='https://framerusercontent.com/images/YJunodIjZm9eFh27DHm188zl5GA.jpg']
## Custom Domains
## Your viewers trust you. We'll get out the way so you can share content directly from your domain.
[MEDIA] [img alt='Online screen recorder with video clips' src='https://framerusercontent.com/images/lBfZlw7atdqt5zTsg0Z0XpEOQs.jpg']
$
/$
Your backlinks
With a custom domain it's your site that accrues the SEO value.
$
/$
$
/$
DIY setup
Get your domain up and running with just a few simple steps.
$
/$
Subdomain or main
Choose between a subdomain or a spare domain — it's up to you.
Your backlinks
With a custom domain it's your site that accrues the SEO value.
[MEDIA] [img alt='Online screen recorder with transitions' src='https://framerusercontent.com/images/7Fgu6LVuCpRyreMuKBYaPfUTs.jpg']
DIY setup
Get your domain up and running with just a few simple steps.
[MEDIA] [img alt='Online screen recorder with zoom effects' src='https://framerusercontent.com/images/Q4ySngkwUKdSQ7ZTZ70aCqezPI.jpg']
Subdomain or main
Choose between a subdomain or a spare domain — it's up to you.
[MEDIA] [img alt='Online screen recorder with custom backgrounds' src='https://framerusercontent.com/images/4rBfNrmy5Ntfr3GadgZM3hcIoU.jpg']
Coming soon
## More Premium
## Video analytics, advanced sharing and 60 FPS export.
$ /$
Analytics
Learn who's watching, how often and for how long.
$
/$
0 min
5 min
Average watch time
60 FPS export
Publish your work in buttery 60 frames per second.
Advanced sharing
More control over how you share your content.
$ Premium
Yearly
$19
per user/month
Everything in Pro
Custom branding
Custom domain
60 FPS export
$
/$
More!
$
[LINK] Buy now  ->  https://www.tella.tv/api/signup?redirectTo=/account/pricing
/$
$
[LINK] Compare plans  ->  ./pricing
/$
## FAQ
### How is Premium different from Pro?
With Tella Premium, you can basically make Tella your own — at least as far as your viewers can tell.
You can change Tella's appearance so it matches your brand and you can distribute the videos you make on your own domain - single videos and entire playlists.
In the coming months, Premium will also have more advanced features like 60 FPS exports, video analytics and additional sharing features.
### How do I upgrade from Tella Pro to Tella Premium?
Click on the 'Buy now' button above to make the payment and upgrade to Premium.
Any unused time on your current subscription will be discounted from your Premium early bird subscription.
### Can I get a refund on my Premium subscription?
Sure, if you're not happy with Tella Premium, contact Tella Support and we'll help out.
### What if I have a team account?
Contact us directly to upgrade to Tella Premium.
[MEDIA] [img alt='' src='https://framerusercontent.com/images/TsqmcduIzaZSBEAV1cs5OACM.jpg']
## Try Tella
Join thousands of other founders and creators recording awesome videos.
$
[LINK] Get started for free  ->  https://www.tella.tv/api/signup
/$
## 7-day Free trial — no credit card required
$ /$ $
[MEDIA] [img alt='' src='data:image/svg+xml,<svg display="block" role="presentation" viewBox="0 0 13 14" xmlns="http://www.w3.org/2000/svg"><path'] -> https://twitter.com/TellaHQ
/$
Features
$
[LINK] Recorder  ->  https://www.tella.tv/recorder
/$
$
[LINK] Editor  ->  https://www.tella.tv/editor
/$
$
[LINK] Sharing  ->  https://www.tella.tv/sharing
/$
$
[LINK] Analytics  ->  https://www.tella.tv/video-analytics
/$
$
[LINK] See all  ->  https://www.tella.tv/features
/$
Apps
$
[LINK] macOS app  ->  https://www.tella.tv/mac
/$
$
[LINK] Windows app  ->  https://www.tella.tv/windows
/$
$
[LINK] Chrome extension  ->  https://www.tella.tv/chrome
/$
Tella for
$
[LINK] Teams  ->  https://www.tella.tv/teams
/$
$
[LINK] Education  ->  https://www.tella.tv/for-education
/$
$
[LINK] Non-profit  ->  https://www.tella.tv/for-nonprofit
/$
$
[LINK] See all  ->  https://www.tella.tv/solutions
/$
Resources
$
[LINK] Help Center  ->  https://tella.com/help
/$
$
[LINK] Blog  ->  https://www.tella.tv/blog
/$
$
[LINK] Community  ->  https://community.tella.tv/
/$
$
[LINK] See all  ->  https://www.tella.tv/resources
/$
$
[LINK] Company  ->  https://www.linkedin.com/company/tellahq/
/$
$
[LINK] Jobs  ->  https://www.tella.tv/careers
/$
$
[LINK] Affiliates  ->  https://www.tella.tv/affiliate-program
/$
$
[LINK] Contact  ->  https://www.tella.tv/contact
/$
$
[LINK] Status  ->  ./contact
/$
© 2026 Tella HQ Inc.
$ $
[LINK] DPA  ->  ./legal/data-processing-agreement
/$
/$ $ $
[LINK] Terms of Service  ->  ./legal/terms-of-service
/$
/$ $ $
[LINK] Privacy Policy  ->  ./legal/privacy-policy
/$
/$ $
[LINK] LLMs  ->  https://www.tella.tv/llms.txt
/$
$ /$ $
[MEDIA] [img alt='' src='data:image/svg+xml,<svg display="block" role="presentation" viewBox="0 0 13 14" xmlns="http://www.w3.org/2000/svg"><path'] -> https://twitter.com/TellaHQ
/$
Features
$
[LINK] Recorder  ->  https://www.tella.tv/recorder
/$
$
[LINK] Editor  ->  https://www.tella.tv/editor
/$
$
[LINK] Sharing  ->  https://www.tella.tv/sharing
/$
$
[LINK] Analytics  ->  https://www.tella.tv/video-analytics
/$
$
[LINK] See all  ->  https://www.tella.tv/features
/$
Apps
$
[LINK] macOS app  ->  https://www.tella.tv/mac
/$
$
[LINK] Windows app  ->  https://www.tella.tv/windows
/$
$
[LINK] Chrome extension  ->  https://www.tella.tv/chrome
/$
Tella for
$
[LINK] Teams  ->  https://www.tella.tv/teams
/$
$
[LINK] Education  ->  https://www.tella.tv/for-education
/$
$
[LINK] Non-profit  ->  https://www.tella.tv/for-nonprofit
/$
$
[LINK] See all  ->  https://www.tella.tv/solutions
/$
Resources
$
[LINK] Help Center  ->  https://tella.com/help
/$
$
[LINK] Blog  ->  https://www.tella.tv/blog
/$
$
[LINK] Community  ->  https://community.tella.tv/
/$
$
[LINK] See all  ->  https://www.tella.tv/resources
/$
$
[LINK] Company  ->  https://www.linkedin.com/company/tellahq/
/$
$
[LINK] Jobs  ->  https://www.tella.tv/careers
/$
$
[LINK] Affiliates  ->  https://www.tella.tv/affiliate-program
/$
$
[LINK] Contact  ->  https://www.tella.tv/contact
/$
$
[LINK] Status  ->  ./contact
/$
© 2026 Tella HQ Inc.
$ $
[LINK] DPA  ->  ./legal/data-processing-agreement
/$
/$ $ $
[LINK] Terms of Service  ->  ./legal/terms-of-service
/$
/$ $ $
[LINK] Privacy Policy  ->  ./legal/privacy-policy
/$
/$ $
[LINK] LLMs  ->  https://www.tella.tv/llms.txt
/$
$ /$ $
[MEDIA] [img alt='' src='data:image/svg+xml,<svg display="block" role="presentation" viewBox="0 0 13 14" xmlns="http://www.w3.org/2000/svg"><path'] -> https://twitter.com/TellaHQ
/$
Features
$
[LINK] Recorder  ->  https://www.tella.tv/recorder
/$
$
[LINK] Editor  ->  https://www.tella.tv/editor
/$
$
[LINK] Sharing  ->  https://www.tella.tv/sharing
/$
$
[LINK] Analytics  ->  https://www.tella.tv/video-analytics
/$
$
[LINK] See all  ->  https://www.tella.tv/features
/$
Apps
$
[LINK] macOS app  ->  https://www.tella.tv/mac
/$
$
[LINK] Windows app  ->  https://www.tella.tv/windows
/$
$
[LINK] Chrome extension  ->  https://www.tella.tv/chrome
/$
Tella for
$
[LINK] Teams  ->  https://www.tella.tv/teams
/$
$
[LINK] Education  ->  https://www.tella.tv/for-education
/$
$
[LINK] Non-profit  ->  https://www.tella.tv/for-nonprofit
/$
$
[LINK] See all  ->  https://www.tella.tv/solutions
/$
Resources
$
[LINK] Help Center  ->  https://tella.com/help
/$
$
[LINK] Blog  ->  https://www.tella.tv/blog
/$
$
[LINK] Community  ->  https://community.tella.tv/
/$
$
[LINK] See all  ->  https://www.tella.tv/resources
/$
$ $
[LINK] DPA  ->  ./legal/data-processing-agreement
/$
/$ $ $
[LINK] Terms of service  ->  ./legal/terms-of-service
/$
/$ $ $
[LINK] Privacy policy  ->  ./legal/privacy-policy
/$
/$ $
[LINK] LLMs  ->  https://www.tella.tv/llms.txt
/$
$
[LINK] Company  ->  https://www.linkedin.com/company/tellahq/
/$
$
[LINK] Jobs  ->  https://www.tella.tv/careers
/$
$
[LINK] Affiliates  ->  https://www.tella.tv/affiliate-program
/$
$
[LINK] Contact  ->  https://www.tella.tv/contact
/$
$
[LINK] Status  ->  ./contact
/$
© 2026 Tella HQ Inc.
/$
Start of bodyEnd End of bodyEnd
```

---

## Teams

**URL:** https://www.tella.com/teams

```
META title: Tella for Teams
META description: Empower your team with async video. Record, edit, and share video updates, walkthroughs, and training — all in one place.
META og:title: Tella for Teams
META og:description: Your all-in-one screen recorder, to create incredible product demos, tutorials, courses, for Mac & Windows.
```

```
& &
# Tella for Teams
Tella is the all-in-one screen recorder. It's versatile, fast and scalable so that your whole team can make every video they need without switching apps.
[LINK] Get started for free  ->  https://www.tella.tv/api/signup
tella.com
My Workspace
[BUTTON] Record
[BUTTON] Upload
My videos 23
Workspace videos 87
Analytics
Playlists Personal 💬 Video messages 9
🐛 Bugs 14
📝 Drafts 4
💡 Ideas 6
Shared 📋 Project updates 7
🚶 Walkthrus 5
📣 Social demos 3
🤝 Customer calls 12
🎯 Sprint reviews 8
Workspace ✨ New features 11
🛟 Help Center 17
📈 Marketing 8
🚀 Project Warpspeed 6
👋 Onboarding 9
📚 Training 13
## Workspace videos
[BUTTON] Last modified
[BUTTON] All videos
[MEDIA] [img alt='Intro to the new recorder' src='/marketing-site/teams-thumb-01.png']
1:24
[MEDIA] [img alt='Louise' src='/marketing-site/louise_avatar.webp']
Intro to the new recorder
148
[MEDIA] [img alt='Screen sharing permissions walkthrough' src='/marketing-site/teams-thumb-02.png']
0:52
[MEDIA] [img alt='Johnny' src='/marketing-site/johnny_avatar.png']
Screen sharing permissions walkthrough
63
[MEDIA] [img alt='Sprint demo — week 14' src='/marketing-site/teams-thumb-03.png']
3:41
[MEDIA] [img alt='Grant' src='/marketing-site/grant_avatar.jpeg']
Sprint demo — week 14
302
[MEDIA] [img alt='Engineering standup notes' src='/marketing-site/teams-thumb-04.png']
2:18
[MEDIA] [img alt='Jaap' src='/marketing-site/jaap_avatar.webp']
Engineering standup notes
41
[MEDIA] [img alt='Product marketing kickoff' src='/marketing-site/teams-thumb-05.png']
4:07
[MEDIA] [img alt='Louise' src='/marketing-site/louise_avatar.webp']
Product marketing kickoff
212
[MEDIA] [img alt='Quarterly planning recap' src='/marketing-site/teams-thumb-06.png']
5:33
[MEDIA] [img alt='Kent' src='/marketing-site/kent_avatar.webp']
Quarterly planning recap
587
[MEDIA] [img alt='Customer call — Acme Inc.' src='/marketing-site/teams-thumb-07.png']
12:04
[MEDIA] [img alt='Grant' src='/marketing-site/grant_avatar.jpeg']
Customer call — Acme Inc.
18
[MEDIA] [img alt='Onboarding welcome video' src='/marketing-site/teams-thumb-08.png']
1:47
[MEDIA] [img alt='John' src='/marketing-site/john_avatar.jpg']
Onboarding welcome video
936
[MEDIA] [img alt='Design review — new dashboard' src='/marketing-site/teams-thumb-09.png']
6:12
[MEDIA] [img alt='Michiel' src='/marketing-site/michiel_avatar.webp']
Design review — new dashboard
74
[MEDIA] [img alt='JCDecaux' src='/marketing-site/jcdeceaux_logo.svg']
[MEDIA] [img alt='Arrows' src='/marketing-site/Arrows.png']
[MEDIA] [img alt='ChartHop' src='/marketing-site/charthop_logo.svg']
[MEDIA] [img alt='Pleo' src='/marketing-site/pleo_logo.svg']
[MEDIA] [img alt='Hubstaff' src='/marketing-site/Hubstaff_logo.svg']
[MEDIA] [img alt='Half Serious' src='/marketing-site/HalfSerious_logo.svg']
[MEDIA] [video src='https://ucarecdn.com/2cfa481a-8489-4342-b29e-7405b4297709/' poster='/marketing-site/demo_demo_poster.webp']
## Every video your team needs
[BUTTON] Video messages Send ultra-fast video messages to your team. Feedback, updates, bug reports and more.
[BUTTON] Demos & tutorials Tutorials, demos, and product videos edited and ready to share in minutes.
[BUTTON] Long-form content Ship professional tutorials, courses and YouTube videos without hiring an editor.
## Fits your workflow
[BUTTON] Embed in Slack Share videos in Slack with inline playback. Your team can watch without leaving the conversation.
[BUTTON] Create Linear issues Generate bug reports and issues directly from your videos. Attach video context to every ticket.
[BUTTON] Generate Notion docs Turn your videos into help docs, meeting notes and more, directly in Notion.
[MEDIA] [video src='https://ucarecdn.com/2dd1dfb0-8b75-4aa2-8f29-a88cad0585ac/' poster='/marketing-site/slack_embeds_compressed_poster.webp']
[MEDIA] [video src='https://ucarecdn.com/4389a15c-b1b8-4b53-a38c-2c89c7075a00/' poster='']
## Drag & drop migration
Migrate from Loom or batch import videos from your desktop for a seamless transition to Tella.
## Ultra-fast creation
Uploading, editing and rendering have been optimised to make video creation feel lightweight — whether it's a 30 second video message or a 30 minute deep-dive.
tella.com
[BUTTON] Edit
[BUTTON] Download
[BUTTON] Share
[MEDIA] [video src='https://ucarecdn.com/368c18a3-86b6-49bf-989d-a3dc7f01fc72/' poster='']
Uploading...
[BUTTON] 🔥
[BUTTON] ✅
[BUTTON] 🙏
[BUTTON] 👍
[BUTTON] 💜
[BUTTON] 👀
[BUTTON] 😂
Help Center Walkthru
[MEDIA] [img alt='' src='/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fgrant_avatar.00gbb7u4jmsjj.jpeg&w=32&q=75&dpl=production-34080623326-1']
Grant Shaddick
created a few seconds ago
Overview of new changes to the Help Center
[BUTTON] Learn more
Chapters
0:00 Introduction
Quick overview of the Help Center and what we'll cover.
1:15 Creating an article
How to start a new article and choose the right category.
3:02 Writing and formatting
Using the editor to add headings, images, and code blocks.
5:30 Adding media
Embedding Tella videos and screenshots into your article.
7:45 Review and publish
Previewing your article and making it live for customers.
9:20 Wrap up
Tips for keeping your Help Center organized and up to date.
[BUTTON] 🔥
[BUTTON] ✅
[BUTTON] 🙏
[BUTTON] 👍
[BUTTON] 💜
[BUTTON] 👀
[BUTTON] 😂
## Onboard your whole team with peace-of-mind
[MEDIA] [img alt='' src='/marketing-site/grant_avatar.jpeg']
[MEDIA] [img alt='' src='/marketing-site/michiel_avatar.webp']
[MEDIA] [img alt='' src='/marketing-site/johnny_avatar.webp']
[MEDIA] [img alt='' src='/marketing-site/john_avatar.jpg']
[MEDIA] [img alt='' src='/marketing-site/jaap_avatar.webp']
[MEDIA] [img alt='' src='/marketing-site/louise_avatar.webp']
[MEDIA] [img alt='' src='/marketing-site/kent_avatar.webp']
### Unlimited viewers
Only pay for creators. Add as many viewers to your workspace as you like.
Password ********
### Advanced permissions
Share videos and playlists securely. Invite specific people, add password protection and more.
### Custom branding
Add logos, brand colors, a custom domain and more.
Sign in with SSO
### SSO & SCIM
Manage users centrally and securely with connections to your identity provider.
### Total views
12,847
### Analytics
Track who watches your videos, for how long, and where they drop off.
Okay so here is a roughly end to end walkthrough on how to publish a new article on the Tella Help Center. It does take a little bit of time but once you kind of know the process, you can kind of go with the flow from there. So to show you what we are going to go through I've just published the how to fix audio sync for XLR microphones and there's a typo in there, should be microphones. and if you open this up here is the help doc. We've got this cool video. that probably needs to re render but that's okay, we'll fix that. and then we've got the blog post which is great. so let's see how we can make this. first thing we need to do is we need to make this page here. This is the actual like end result, the actual help article. So we go into framer, we go to the CMS page and here is that page. So I've just published this so I'll just go through everything in here. a bunch of these fields are pretty self explanatory. For example title, the date SEO title can basically be the same, slug can be the same. But this does have a typo so we'll fix that. Then we've got a description. So this is like a short summary maybe max couple lines long of what's in the both the video and the help doc. Now the first thing is you need to pick a category and this will define which section on the help docs it goes into. So if we go back here that will determine which of these sections it goes into. So if you select tips and tricks it'll automatically get added to this list here. If you selected record it goes into this one here. you don't need to put in a type. then you need to specify the video type and that might be the issue. No upload is okay so it's been a while since I've done this but yeah there are three types of video types. no video so it's just a plain help doc embed and upload.
Search...
### Transcription search
Never lose a video. Search through your entire library on what was said in videos.
## More videos. Less subscriptions.
Swap four tools your team use occasionally with one your team uses every day.
Video messaging
Long-form editing
Product demos
Video hosting
Video messaging
Long-form editing
Product demos
Video hosting
[MEDIA] [img alt='' src='/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Floom_comp.0nz47ob7uv8wt.png&w=128&q=75&dpl=production-34080623326-1']
[MEDIA] [img alt='' src='/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fvimeo_comp.31-562jk13yes.png&w=128&q=75&dpl=production-34080623326-1']
[MEDIA] [img alt='' src='/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fdescript_comp.0t6rt8tzoifqb.png&w=128&q=75&dpl=production-34080623326-1']
[MEDIA] [img alt='' src='/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fss_comp.3f29pqbia4h1x.png&w=128&q=75&dpl=production-34080623326-1']
[MEDIA] [img alt='' src='/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fwistia_comp.267zd54j7ysxc.png&w=128&q=75&dpl=production-34080623326-1']
[MEDIA] [img alt='' src='/_next/static/media/grandient_icon_glow.1obhpa_kl9mju.webp?dpl=production-34080623326-1']
[MEDIA] [img alt='Tella' src='/_next/static/media/Tella Gradient Icon.1dsz42ve46x5-.webp?dpl=production-34080623326-1']
## FAQ
[BUTTON] How many team members can use Tella?
There's no limit. Invite your whole team and manage access with role-based permissions — Members can create, edit and share videos, while Owners can also manage billing and users.
[BUTTON] How does pricing work?
You only pay for creators. Pro starts at $13/mo and Premium at $19/mo per user (billed annually). Viewers are free — add as many as you like.
[LINK] Enterprise pricing  ->  /enterprise
is available for larger organizations.
[BUTTON] What roles and permissions are available?
Workspaces have three roles: Members can create, edit and share videos, Owners can also manage billing and users, and Viewers can watch videos without a paid seat. On Premium and above, restrict video access with password protection and domain restrictions.
[BUTTON] Are there storage or bandwidth limits?
No. Paid plans include unlimited storage and bandwidth. Individual recordings are capped at 2 hours, and uploads at 5 GB per file.
[BUTTON] Does Tella work with the tools we already use?
Tella videos embed directly into Notion, Slack, Linear, Google Docs and more. You can also build custom integrations with the Tella API and Zapier.
[BUTTON] Can we migrate from Loom?
Yes. Go to
[LINK] Settings > Migrate  ->  /settings/migrate
, paste a Loom video or folder URL, and your videos will import automatically. You can also batch upload videos from your computer.
[BUTTON] Do you support SSO?
Yes. SSO and SCIM are available as add-ons on any paid plan, and included with
[LINK] Enterprise  ->  /enterprise
.
[BUTTON] How is Tella different from Loom?
Tella is a full recording and editing studio — not just a screen recorder. Edit your videos with cuts, layouts, zooms, and captions before sharing.
## Record better videos, faster
[LINK] Start now  ->  https://www.tella.tv/api/signup
$ /$ /& /&
```

---

## Enterprise

**URL:** https://www.tella.com/enterprise

```
META title: Enterprise | Tella
META description: Screen recording and video editing for your whole organization. SSO/SAML, SCIM directory sync, advanced analytics, priority support, and custom pricing.
META og:title: Enterprise | Tella
META og:description: Your all-in-one screen recorder, to create incredible product demos, tutorials, courses, for Mac & Windows.
```

```
& &
# Tella for Enterprise
Polished video for every team in your company, and the controls IT needs to say yes.
[LINK] Talk to sales  ->  #contact
[MEDIA] [img alt='Raf Gaito' src='/marketing-site/Raf_Gaito.jpg']
Raf Gaito YouTuber If I'm growing quickly on YouTube, I owe it also to Tella Mar 12, 2026
[MEDIA] [img alt='Antoine Sudan' src='/marketing-site/Antoine_Sudan.jpeg']
Antoine Sudan Founder of WEDO Tella has transformed how we sell. Feb 28, 2026
[MEDIA] [img alt='Josh Hayman' src='/marketing-site/Josh_Hayman.jpeg']
Josh Hayman Co-founder of Interact We're super happy to have found Tella Jan 15, 2026
[MEDIA] [img alt='Mani Yadla' src='/marketing-site/Mani_Yadla.jpg']
Mani Yadla Engineer at Fairblock It's simple, does exactly what you need, and feels really well made. Dec 3, 2025
[MEDIA] [img alt='Mike Futia' src='/marketing-site/Mike_Futia.jpg']
Mike Futia Founder of AI Automation Made Easy Best new tool for recording is Tella Nov 19, 2025
[MEDIA] [img alt='Steven Tey' src='/marketing-site/Steven_Tey.jpeg']
Steven Tey Founder of Dub Signed up for it earlier this year and never looked back. Oct 7, 2025
[MEDIA] [img alt='TG' src='/marketing-site/TG.jpg']
TG Partnerships at Ship 30 for 30 I love Tella Sep 22, 2025
[MEDIA] [img alt='Elizabeth Lin' src='/marketing-site/Elizabeth_Lin.jpeg']
Elizabeth Lin Founder of Design Is a Party Highly recommend checking it out Aug 14, 2025
[MEDIA] [img alt='David Paffenholz' src='/marketing-site/David_Paffenholz.jpeg']
David Paffenholz Co-founder of Juicebox Tella is awesome! Jul 30, 2025
[MEDIA] [img alt='Raf Gaito' src='/marketing-site/Raf_Gaito.jpg']
Raf Gaito YouTuber If I'm growing quickly on YouTube, I owe it also to Tella Mar 12, 2026
[MEDIA] [img alt='Antoine Sudan' src='/marketing-site/Antoine_Sudan.jpeg']
Antoine Sudan Founder of WEDO Tella has transformed how we sell. Feb 28, 2026
[MEDIA] [img alt='Josh Hayman' src='/marketing-site/Josh_Hayman.jpeg']
Josh Hayman Co-founder of Interact We're super happy to have found Tella Jan 15, 2026
[MEDIA] [img alt='Mani Yadla' src='/marketing-site/Mani_Yadla.jpg']
Mani Yadla Engineer at Fairblock It's simple, does exactly what you need, and feels really well made. Dec 3, 2025
[MEDIA] [img alt='Mike Futia' src='/marketing-site/Mike_Futia.jpg']
Mike Futia Founder of AI Automation Made Easy Best new tool for recording is Tella Nov 19, 2025
[MEDIA] [img alt='Steven Tey' src='/marketing-site/Steven_Tey.jpeg']
Steven Tey Founder of Dub Signed up for it earlier this year and never looked back. Oct 7, 2025
[MEDIA] [img alt='TG' src='/marketing-site/TG.jpg']
TG Partnerships at Ship 30 for 30 I love Tella Sep 22, 2025
[MEDIA] [img alt='Elizabeth Lin' src='/marketing-site/Elizabeth_Lin.jpeg']
Elizabeth Lin Founder of Design Is a Party Highly recommend checking it out Aug 14, 2025
[MEDIA] [img alt='David Paffenholz' src='/marketing-site/David_Paffenholz.jpeg']
David Paffenholz Co-founder of Juicebox Tella is awesome! Jul 30, 2025
Enterprise
## Everything in Premium, plus what your IT team needs
Enterprise is the full Tella toolkit for everyone in your company, plus the admin and security features bigger teams ask for.
### Single sign-on (SAML/SSO)
Sign in with Okta, Microsoft Entra, Google, or any SAML or OIDC provider. You set it up yourself from workspace settings.
### SCIM directory sync
Sync seats with your directory. New people get access automatically, and anyone who leaves loses it.
### Centralized user management
Manage everyone from one place. Owner, member, and viewer roles keep access under control.
### Security
Our SOC 2 audit is underway, and we have a standard DPA ready to sign. The
[LINK] Tella Trust Center  ->  https://trust.tella.com/
has the current state.
### Your domain, your brand
Share videos from your own domain without any Tella branding, and restrict embeds to domains you approve.
### Advanced analytics
Views, watch time, engagement, and individual viewers for every video your team shares. History goes back all the way.
### Priority support
A shared Slack channel with us, and answers from the people who actually build Tella.
### Personalized onboarding
We'll help you roll Tella out and onboard your teams ourselves.
[LINK] Migration help Moving from Loom? Our migration tool brings your whole library over. Batch import covers everything else.  ->  /switch
Contact sales
## Talk to our team
Tell us a bit about your team and what you're looking for. We'll get back to you within one business day.
Get a personalized demo for your team
Custom pricing with volume discounts
Help migrating your existing video library
Prefer email? Reach us at
[LINK] sales@tella.com  ->  mailto:sales@tella.com
Full name *
Work email *
Company *
Team size — optional
Select team size 1–25 people 25–100 people 100–500 people 500+ people
What are you looking for? *
[BUTTON] Send message
## FAQ
[BUTTON] What's included in Tella Enterprise?
Everything in
[LINK] Premium  ->  /pricing
: unlimited videos, 4K and 60 FPS export, custom domain, white-label sharing, and advanced analytics. On top of that you get SSO/SAML, SCIM directory sync, a shared Slack channel with our team, personalized onboarding, and volume discounts.
[BUTTON] Do you support single sign-on (SSO)?
Yes. Tella works with any SAML or OIDC identity provider, including Okta, Microsoft Entra ID, and Google Workspace. You set it up yourself from workspace settings.
[BUTTON] Do you support SCIM provisioning?
Yes. SCIM directory sync keeps your workspace in step with your identity provider. New employees get a seat automatically, and people who leave lose access when they're removed from your directory.
[BUTTON] Can we get SSO or SCIM without an Enterprise plan?
Yes. Both are available as add-ons on any
[LINK] paid plan  ->  /pricing
. On Enterprise they're included.
[BUTTON] How is Enterprise priced?
Pricing depends on the size of your team. We offer volume discounts and annual invoicing. Reach out through the form above and we'll put a quote together.
[BUTTON] How do you handle security?
We're going through our SOC 2 audit right now. You can review our security practices and follow our progress in the
[LINK] Tella Trust Center  ->  https://trust.tella.com/
, and we have a standard
[LINK] data processing agreement  ->  /legal/data-processing-agreement
ready to sign.
[BUTTON] Can you help us migrate from Loom?
Yes. Our migration tool brings your whole Loom library over, and batch import covers videos from anywhere else. We'll walk you through it during onboarding. Our
[LINK] Switch from Loom guide  ->  /switch
has the details.
$ /$ /& /&
```

---

## For Education

**URL:** https://www.tella.com/for-education

```
META title: Tella for Education
META description: Free access for teachers and students. Record, edit, and share videos for your classroom.
META og:title: Tella for Education
META og:description: Your all-in-one screen recorder, to create incredible product demos, tutorials, courses, for Mac & Windows.
```

```
& &
# Tella for Education
Free for teachers and students. Record, edit, and share videos for your classroom — no credit card required.
[BUTTON] Apply now
Please
[LINK] create a Tella account  ->  /api/signup
with your school email before submitting the form.
## What you get
Qualifying educators and students get free access to Tella Pro for 6 months. This includes everything in the Pro plan:
Unlimited video recording
AI-powered editing tools
Transcription in 106 languages
Share instantly with a link
Export in up to 4K
Built-in analytics
The education discount is limited to one user per workspace.
## How long it lasts
Education access runs for 6 months from approval and then ends on its own. It is not a paid subscription, so there is no charge and nothing renews automatically. The free term is granted once per workspace. If you still need Tella after the 6 months, you can add a card and keep Pro for 50% off the current individual Pro price. We re-check education eligibility every 12 months, and the discount is available for up to 4 years in total.
## Who qualifies
Teachers, professors, and students at accredited educational institutions are eligible. You need a Tella account registered with your school's email address.
## How to apply
Fill out the
[BUTTON] apply now
form with your name, school website, and school email address. We'll get back to you within a few days.
## Teams
If your school or department needs access for multiple users, get in touch about an Education Team plan at
[LINK] sales+education@tella.com  ->  mailto:sales+education@tella.com
.
Contents
[LINK] What you get  ->  #what-you-get
[LINK] How long it lasts  ->  #how-long-it-lasts
[LINK] Who qualifies  ->  #who-qualifies
[LINK] How to apply  ->  #how-to-apply
[LINK] Teams  ->  #teams
[BUTTON] Apply for education access Fill out the form to get started.
$ /$ /& /&
```

---

## For Nonprofit

**URL:** https://www.tella.com/for-nonprofit

```
META title: Tella for Nonprofits
META description: Verified nonprofits get 50% off Tella Pro or Premium. Forever.
META og:title: Tella for Nonprofits
META og:description: Your all-in-one screen recorder, to create incredible product demos, tutorials, courses, for Mac & Windows.
```

```
& &
# Tella for Nonprofits
Verified nonprofits get 50% off Tella Pro or Premium. Forever.
[BUTTON] Apply now
Please
[LINK] create a Tella account  ->  /api/signup
with your work email before submitting the form.
## The offer
Verified nonprofits get 50% off a Tella Pro or Premium subscription. The discount applies for as long as your organization maintains its nonprofit status. No expiry.
## Who qualifies
We offer the nonprofit discount to verified charitable organizations, including:
U.S. registered 501(c)(3) nonprofits
Registered charities in Canada, UK, and other eligible nations
NGOs with verified charitable status
You'll need valid documentation of your nonprofit status during verification.
## What's included
Everything in your chosen plan at half price. On the Pro plan that includes:
Unlimited video recording
AI-powered editing
Cloud hosting and instant sharing
Team workspaces
Export in up to 4K
Speaker notes, transitions, zoom effects, and custom backgrounds
Upgrade to Premium for custom domains, advanced analytics, and more — all at 50% off.
## How to apply
Fill out the
[BUTTON] apply now
form with your details and proof of nonprofit status. We'll verify your status and apply the discount to your account within a few business days.
Contents
[LINK] The offer  ->  #the-offer
[LINK] Who qualifies  ->  #who-qualifies
[LINK] What's included  ->  #whats-included
[LINK] How to apply  ->  #how-to-apply
[BUTTON] Apply for nonprofit pricing 50% off Pro or Premium, forever.
$ /$ /& /&
```

---

## Solutions hub

**URL:** https://www.tella.com/solutions

```
META title: Solutions | Tella
META description: See how teams, educators, creators, and businesses use Tella to communicate better with video.
META og:title: Solutions | Tella
META og:description: Your all-in-one screen recorder, to create incredible product demos, tutorials, courses, for Mac & Windows.
```

```
& &
# Solutions
See how teams, educators, creators, and businesses use Tella to communicate better with video.
[LINK] Teams One tool for every video your team needs — messages, demos, tutorials, and more.  ->  /teams
[LINK] Enterprise Tella for the whole company, with SSO, SCIM, and support straight from our team.  ->  /enterprise
[LINK] Product Teams Ship product demos, walkthroughs, and internal updates faster with async video.  ->  /solutions/product-teams
[LINK] Sales Close deals faster with personalized video outreach, proposals, and follow-ups.  ->  /solutions/sales-teams
[LINK] Marketing Create polished product videos, social content, and landing page videos at scale.  ->  /solutions/marketing-teams
[LINK] Education Record lectures, tutorials, and course content that students can watch anytime.  ->  /for-education
[LINK] Nonprofits Tell your story with video — fundraising updates, volunteer training, and impact reports.  ->  /for-nonprofit
[LINK] Startups Move fast with async video — onboard users, share updates, and build in public.  ->  /solutions/startups
[LINK] Creators Produce professional video content — courses, tutorials, and social media — without a production team.  ->  /solutions/creators
## Record better videos, faster
[LINK] Start now  ->  https://www.tella.tv/api/signup
$ /$ /& /&
```

---

## Skills — Claude Code agent skills

**URL:** https://www.tella.com/skills

```
META title: Claude Code Skills for Video Editing | Tella
META description: Open-source Claude Code skills for making video, faster — cut the dead air, clip the best moments, add the zooms, and source the b-roll. The tools the Tella growth team uses to ship video every week.
META og:title: Claude Code Skills for Video Editing | Tella
META og:description: Open-source Claude Code skills for making video, faster — cut the dead air, clip the best moments, add the zooms, and source the b-roll.
```

```
& &
# Claude Code skills for video
Open-source Claude Code skills for making video, faster — cut the dead air, clip the best moments, add the zooms, and source the b-roll. The same tools the Tella growth team uses to ship video every week.
[BUTTON] Editing
[BUTTON] B-roll & assets
[BUTTON] Publishing
More coming soon...
## Editing
[LINK] Cut Video By Louise de Sadeleer Cut silences, ums, and dead air from long recordings automatically.  ->  /skills/cut-video
[LINK] Clipify By Louise de Sadeleer Turn long videos into social-ready 9:16 clips, auto-captioned.  ->  /skills/clipify
[LINK] Add Zooms By Louise de Sadeleer Add punch-zooms and Ken Burns pushes to flat talking-head clips.  ->  /skills/add-zooms
## B-roll & assets
[LINK] B-Roll Finder By Louise de Sadeleer Source on-brand b-roll and place it on the exact right word.  ->  /skills/b-roll-finder
[LINK] Slack Assets Bot By Louise de Sadeleer Drop assets in Slack — they land organized and named on your machine.  ->  /skills/slack-assets-bot
## Publishing
[LINK] Tella to YouTube By Tom Granot Turn your latest Tella recording into a YouTube video in 4K.  ->  /skills/tella-to-youtube
## What are Claude Code skills?
A Claude Code skill is a folder of instructions — a SKILL.md file, usually with a few supporting scripts — that teaches Claude Code how to do one specific job well. Once installed, most skills show up as a slash command: run /cut-video or /clipify, hand it a file, and the agent follows the skill's playbook instead of improvising.
The skills in this directory are all open source and all about video: editing (cutting dead air, clipping long recordings, adding zooms), sourcing b-roll and managing assets, and publishing. Each one comes from a workflow the Tella growth team actually uses to ship video every week.
Installing one usually takes a single git clone into ~/.claude/skills/ — the exact command is on every skill's page, along with what it does, how to use it, and a demo.
## FAQ
[BUTTON] How do I install a Claude Code skill?
Most skills here install with one command: clone the repo into ~/.claude/skills/ and restart Claude Code. A couple register by pointing your CLAUDE.md at the repo's SKILL.md, and Tella to YouTube installs as a Claude Code plugin. Every skill page in this directory shows its exact copy-paste install command.
[BUTTON] How do I use a skill after installing it?
Run its slash command — /cut-video, /clipify, /find-broll — and hand it a file path or transcript. The skills propose a plan first (a cut list, candidate clips, a per-beat b-roll plan) and wait for your go before rendering anything.
[BUTTON] Are these skills free?
Yes — every skill in the directory is open source with a public GitHub repo, free to clone, use, and fork. Some connect to external services with your own credentials: Tella to YouTube needs a Tella API key and Google OAuth credentials to upload to YouTube.
[BUTTON] Do I need Tella to use these skills?
No. The editing and b-roll skills work on any local video file, no matter what you recorded it with. The exception is Tella to YouTube, which publishes your latest
[LINK] Tella screen recording  ->  /
straight to YouTube in 4K.
[BUTTON] Do the skills work with other coding agents?
They're built and tested for Claude Code. Because a skill is a plain SKILL.md plus scripts, some also run elsewhere — Tella to YouTube explicitly works with Claude Code, Claude Cowork, Codex, Cursor, or by hand.
[BUTTON] Who builds these skills?
Most are built by Louise de Sadeleer on the Tella growth team, from the workflows she uses to ship Tella's own videos every week. Tella to YouTube is a community contribution from Tom Granot. More are on the way.
## Record better videos, faster
[LINK] Start now  ->  https://www.tella.tv/api/signup
$ /$ /& /&
```

---

## Switch from Loom (NOT in sitemap.xml)

**URL:** https://www.tella.com/switch

> Captured with headless Google Chrome `--dump-dom`. A plain HTTP fetch of this URL returns an empty React shell.


```
META title: Switch from Loom to Tella | Tella
META description: A step-by-step Loom migration guide for teams switching from Loom to Tella, including trial setup, video imports, internal rollout, pricing, and onboarding.
META og:title: Switch from Loom to Tella | Tella
META og:description: A step-by-step Loom migration guide for teams switching from Loom to Tella, including trial setup, video imports, internal rollout, pricing, and onboarding.
```

```
& & $
[MEDIA] [video src='/marketing-site/guide_hero_video.mp4' poster='/marketing-site/guide_hero_video_poster.webp']
Migration Guide
# Switch from Loom to Tella
An interactive guide to help your team switch
seamlessly from Loom to Tella.
[LINK] Contact sales  ->  /enterprise
1. Introduction
## About
This is an interactive guide to help you and your team switch from Loom to Tella.
If you're searching for how to migrate from Loom, the short version is: trial Tella with a small group, import the videos that matter, recreate your important embeds, invite the wider team, and keep your old Loom links live while the migration settles.
## What's Tella
Tella is the all-in-one screen recorder. Tella is used by thousands of teams to record and share quick videos of their screen and webcam.
What makes Tella special is that it's just as capable at quick video messages as it is at polished customer-facing content. So instead of needing extra video editing software, you can do it all in Tella.
## Migration checklist
Use this as your practical checklist for moving from Loom to Tella:
Pick a trial group. Choose 3 or 4 frequent video creators from different teams.
Audit Loom usage. Find the Loom folders, help center embeds, onboarding links, sales videos, and internal knowledge videos that actually matter.
Import priority videos. Use Tella's Loom migration tool to import individual videos or public Loom folders into Tella playlists. For private videos or a whole library at once, use
[LINK] Tella Transfer  ->  https://www.tella.com/tools/tella-transfer
, the free Mac and Windows app that signs into your Loom account and exports everything in one run.
Set up the workspace. Configure SSO, security defaults, branding, custom domains, playlists, and viewer access.
Onboard creators. Have each creator record, edit, and share a first Tella video.
Replace important links. Keep old Loom links live during the transition, then replace high-value embeds and customer-facing URLs over time.
If you want the comparison page before you start the rollout, read
[LINK] Tella vs Loom  ->  https://www.tella.com/alternatives/loom
.
## Why switch?
You're probably noticing one or both of the following things:
Your team's needs for video are increasing. They need to make more videos and a wider variety of videos.
Since Atlassian's acquisition in 2023, Loom has changed. There's less innovation, the product is being integrated into Atlassian's suite, and its pricing has become more hostile and expensive.
It's time to switch to a new video tool that innovates, has all the features you need, and doesn't upsell you to Jira ;)
[LINK] Read more about why it's time to switch here.  ->  https://www.tella.com/blog/why-switch-from-loom
You can also compare the products directly on our
[LINK] Tella vs Loom page  ->  https://www.tella.com/alternatives/loom
.
[MEDIA] [img alt='Pleo logo' src='/marketing-site/Pleo_icon.svg']
Pleo Switched from Loom in 2023
700 Users
Users
24K Videos
Videos
16K Watch hours
Watch hours
2. Switching
## Trialing Tella
If this guide is the first time you've heard about Tella, then I'd recommend you
[LINK] sign up for a free account here  ->  /api/signup
and try out the product. You should invite your team and ask them to test things out too. Make a few videos, edit them, share them with others.
This will give you the best sense of whether Tella is the right fit for your team.
"Just try it" is an important first step. This is because creating videos is often a very personal and subjective experience. Some people are very comfortable on camera, some people are not; some people love trying new tools and others don't; some people have very specific workflows for recording videos and others are more casual and might need a helping hand.
For a successful trial, get 3 or 4 people to use Tella for 1–2 weeks. They should record (and edit) all the videos they normally make. The group should be comprised of people from different teams. Some teams have heavier video usage than others (e.g. customer success versus finance). Pick people from heavier usage teams as they'll have the highest standards.
## Pitching Tella
Once you feel good about Tella, you'll need to make the case for the rest of your company and/or management. A clear pitch helps decision-makers understand the value and sign off on the switch.
Use this passage as a starting point for a pitch to your management or leadership:
Pitch message
[BUTTON] Copy
Hi, I've been trialing Tella as a replacement for Loom for our screen recording and video messages. After a couple of weeks of real use across the team, I think it's the right tool for us going forward. The case for switching: - Better editing in less time. Auto Cut, Auto Zoom, and Auto Layouts handle the busywork — what used to take 30 minutes takes 5. - AI features included. No per-seat AI add-on like Loom now charges for; we get the same capabilities at a lower total cost. - Free viewer seats. Everyone who only needs to watch videos can sign in and view them securely without taking up a paid seat — only creators count toward billing. - Active product development. Since Atlassian acquired Loom, the pace of new features has slowed and pricing has moved upward. Tella is shipping consistently. - Migration is straightforward. Tella has a Loom migration tool that imports our existing library, so we keep our content without manual work. I'd like to move us over in the next 2–4 weeks. Happy to walk through Tella, share the trial findings, or set up a call with their team if useful. Thanks!
## Announcing the change
Once the decision is made, announce the switch to the rest of the team. A clear, friendly message gets everyone on the same page and reduces support questions later.
Use this passage as a starting point to email or message your team about the change:
Announcement message
[BUTTON] Copy
Hey team, We're switching from Loom to Tella for screen recording and video messages. Tella gives us faster editing, better analytics, and a bunch of AI features included out of the box, without the per-seat AI add-on Loom charges for. Here's what you need to do this week: 1. Accept your Tella invite (you should see an email). 2. Install the Mac app from tella.com/mac (or the Chrome extension from the Chrome Web Store). 3. Record a 2-minute intro video as a warm-up. Record your screen, try Auto Cut and Auto Zoom, and share the link in #team. 4. Stop creating new videos in Loom. For the next two weeks, keep your existing Loom links live; we'll migrate them as a batch. Questions? Drop them in #switch-to-tella and I'll answer there. Thanks!
Enterprise customers get a shared Slack or Teams channel with the Tella team for support, feedback, and feature requests.
[LINK] Learn more about Enterprise.  ->  /enterprise
## Integrations
Your team shares videos with lots of different people in lots of different ways — in email, Slack, project management tools, wikis, and help docs. It's worth doing a quick audit of the most common ways people share videos in your organisation to make sure Tella has you covered.
Here are some of our integrations that you'll likely need:
[MEDIA] [img alt='Email logo' src='/marketing-site/Email_icon.svg']
Email Inline video, animated GIFs, and plain links
Tella videos can be shared as plain links over email, but you can also share them as an animated GIF. Some email clients like Apple Mail and Superhuman support inline video playback, in which case you can embed Tella videos as HTML (a static thumbnail is used as a fallback for clients that don't support this).
[LINK] Learn more here.  ->  https://www.tella.com/help/sharing/share-and-download-a-video#share-via-email
[MEDIA] [img alt='Slack logo' src='/marketing-site/Slack_icon.svg']
Slack Post videos inside Slack that play inline
Tella has a Slack integration which lets you post videos inside Slack that play inline — no need to leave Slack to watch the video.
[LINK] Get the Slack app here.  ->  https://slack.com/marketplace/A039K7N919D-tella
[MEDIA] [img alt='Linear logo' src='/marketing-site/Linear_icon.svg']
Linear Embed videos in Linear issues
Tella has a Linear integration which lets you post videos inside Linear issues that play inline. No need to configure anything for this one — it works out of the box.
[LINK] Learn more about it here.  ->  https://linear.app/integrations/tella
You can also publish videos directly from Tella to Linear issues.
[LINK] Learn how here.  ->  https://www.tella.com/help/integrations/linear-integration
[MEDIA] [img alt='Notion logo' src='/marketing-site/Notion_icon.svg']
Notion Embed videos in Notion pages
Just like Linear, you can post videos inside Notion with inline playback. This works by default in Notion — paste the link to your video and select "Embed". You can also publish videos directly from Tella to Notion pages.
[LINK] Learn how here.  ->  https://www.tella.com/help/integrations/notion-integration
[BUTTON] Show all integrations
“ The magic of Tella is I get a nice looking video that I can share without having to think ”
[MEDIA] [img alt='Dylan Fox, founder of AssemblyAI' src='/marketing-site/dylan_fox.png']
[MEDIA] [img alt='Dylan Fox, Founder & CEO - AssemblyAI logo' src='/marketing-site/AssemblyAI_icon.svg']
Dylan Fox, Founder & CEO - AssemblyAI Customer since 2025
## Account setup
### SSO, SCIM, and inviting your team
You can invite your team from your workspace settings. Here you can send invites and specify user roles.
Tella also supports SSO, SCIM, and SAML. If you'd like to set these up for your team, contact sales to ask about switching to our Enterprise plan.
Setting up SSO can often be a hassle, but we make it pretty easy. We'll enable SSO for your account on our end and then send you a step-by-step guide that you or your IT admin can easily follow. You can have SSO up and running in a day.
With SCIM you can securely provision your team's access to Tella from your central identity provider.
### Security
Tella's security settings let you set the default access level for videos. For example, if your team's main use case is internal coms, set the default to "Workspace members". These settings can be overridden on individual videos, so when you need to share a video with a customer you can change the video's access level.
You can also set the default workspace role when new team members join. You can pick between Editor and Viewer. Editors can create, edit, and share videos. Viewers can only share (and watch) videos.
[LINK] Head to your Security settings for more info.  ->  /settings/security
### Branding & custom domain
Your team's videos are an extension of your brand. Use Tella's branding settings to make all your videos on-brand. Upload your logo, pick your brand color, and pick a beautiful theme for your video pages.
Configuring your brand is a great way to help pitch Tella internally or onboard the rest of your team. Compared with Loom, Tella's videos will feel like a more integrated part of your company.
You can take this a step further and set up a custom domain for a full white-label setup. You can host your Tella videos on a custom domain in two ways:
On a subdomain, like videos.yourcompany.com
Or on a separate domain, like ourvideos.com
[LINK] Visit your custom domain settings for more information.  ->  /settings/domain
### Migration
Tella lets you migrate videos from Loom into Tella. You can migrate individual videos or entire folders. Our migration tool helps you map the videos from your Loom folders into Tella's playlists, so you can move your Loom library without rebuilding everything by hand.
[LINK] Try the Loom migration tool here.  ->  /settings/migrate
The migration tool works from Loom share links, which means it can only reach videos that are public. Most Loom libraries are not — Loom keeps Spaces private to your workspace. For those, use
[LINK] Tella Transfer  ->  https://www.tella.com/tools/tella-transfer
: a free Mac and Windows app that signs into your Loom account on your own computer, reads the library you actually have, and exports it as MP4s or straight into Tella. Loom itself is only ever read from.
The migration tool also supports batch upload, so you can migrate videos stored locally (or exported from other sources).
A few things to plan for:
Existing Loom share links keep working even after you downgrade. Downgrading Loom doesn't remove your existing videos or break their share links — you just lose the ability to create new ones. So you have time to migrate and update links without breaking anything external.
Embeds are the most time-consuming part. Search your help center, docs, CRM, and onboarding emails for Loom URLs. Replace them with Tella URLs. This is the step most teams underestimate.
Keep a changelog. When you replace a Loom link, note the old URL and new URL. Makes audit and rollback easy.
For Enterprise customers with a lot of videos, we also offer a white-glove migration service to make it easier to move your content into Tella.
[LINK] Contact sales to learn more.  ->  /enterprise
### Organisation
In Tella, videos are organised into playlists. There are three types:
Personal: playlists that individual team members use to keep their own stuff organised.
Shared: playlists that multiple team members have access to.
Workspace: playlists that everyone in your team can access.
Videos can live in multiple playlists.
All three types of playlists can be made public , meaning people outside your workspace can watch the videos in them. This is useful for external-facing videos, like a set of onboarding videos for one of your new customers.
Before you onboard your entire team, it's worth setting up a simple structure for your workspace playlists. You can reuse the same structure you have for your shared Loom folders or take the opportunity to come up with a fresh structure.
Tella also has a feature called Workspace videos. This acts like a master playlist where your team can add videos for everyone else to access, without needing to categorise them into a specific playlist.
## Onboard the team
Once your account is set up and your videos are migrated, it's time to bring everyone else over. The recording flow is where Loom users are most nervous about switching, so front-load this.
Install the Mac app, Windows app, or Chrome extension. The Mac and Windows apps are the daily drivers — better quality, system audio, more control. The Windows app is currently in beta. The Chrome extension is the Loom-equivalent "click to record" flow that works on any OS.
Record a first video. Have each team member record a 2-minute intro as their onboarding exercise. It gets them through the full workflow once: record → share → watch analytics.
Show off the AI editing. This is where Tella separates from Loom. Auto Cut removes silences and filler words. Auto Zoom follows your cursor. Auto Layouts switches between screen, camera, and split views automatically. Most teams adopt Tella because editing stops feeling like work.
“ Tella made it easy to get started from the first conversation. The team was very understanding and accommodating to the different needs we had across the team, especially around balancing paid licenses and read-only access.
The team was also very responsive when helping us set up company-specific templates by default in our workspace, and quick to jump in whenever we had small questions during the move from Loom to Tella, especially around transferring videos.
Now the company is fully onboarded and using Tella more and more naturally day to day. The custom templates have helped a lot with consistency, and the library feature to correctly recognize and spell our company name during recordings made a surprisingly big difference for usability. ”
[MEDIA] [img alt='Pauline, VP Finance' src='/marketing-site/pauline.png']
Pauline, VP Finance - AI Startup Migrated 107 users to Tella in 2026
3. Post-switch
## After the switch
A couple of weeks after the rollout, do a quick cleanup:
Downgrade Loom. Downgrading your Loom plan keeps your existing videos and share links accessible — you just can't create new ones. So as soon as your team has fully moved to Tella, you can downgrade with no risk of breaking existing share links or embeds.
Review analytics. Tella shows watch time, drop-off, and individual viewers. Use this to find which videos perform and which ones to re-record.
Don't delete your Loom library. Since downgrading preserves access, you don't need to migrate or re-host old links to keep them working. Avoid fully deleting your Loom account or videos until you're sure nothing external still points to them.
If your migration is going to be complex (thousands of videos, deep CRM integrations, compliance requirements),
[LINK] get in touch  ->  /enterprise
and we'll help plan it.
## Loom switching FAQ
### How do I switch from Loom to Tella?
Start by trialing Tella with a small group of frequent video creators, then import important Loom videos, recreate high-value embeds, invite the wider team, and stop creating new Loom videos once the team is comfortable in Tella.
### Can I migrate Loom videos to Tella?
Yes. Tella's migration tool imports individual Loom videos and public Loom folders, and the free Tella Transfer desktop app exports private videos and whole libraries by signing into your Loom account. Teams with larger libraries can plan the migration in stages and prioritize customer-facing videos, help center embeds, onboarding videos, and internal knowledge libraries first.
### Will old Loom links keep working after we switch?
Old Loom links can stay live while your team moves to Tella, so you do not need to replace every URL on day one. For important embeds and customer-facing content, plan a cleanup pass and replace Loom URLs with Tella URLs over time.
### Is Tella a Loom alternative for teams?
Yes. Tella is a Loom alternative for teams that need fast recording, AI editing, hosted video pages, workspace organization, integrations, analytics, viewer roles, and migration support in one tool.
[MEDIA] [img alt='JCDecaux' src='/marketing-site/jcdeceaux_logo.svg']
[MEDIA] [img alt='Arrows' src='/marketing-site/Arrows.png']
[MEDIA] [img alt='ChartHop' src='/marketing-site/charthop_logo.svg']
[MEDIA] [img alt='Pleo' src='/marketing-site/pleo_logo.svg']
Contents
[LINK] 1. Introduction  ->  #introduction
[LINK] About  ->  #about
[LINK] What's Tella  ->  #what-is-tella
[LINK] Migration checklist  ->  #loom-migration-checklist
[LINK] Why switch?  ->  #why-switch
[LINK] 2. Switching  ->  #switching
[LINK] Trialing Tella  ->  #try-tella
[LINK] Pitching Tella  ->  #pitching-tella
[LINK] Announcing the change  ->  #announcing-the-change
[LINK] Integrations  ->  #integrations
[LINK] Account setup  ->  #account-setup
[LINK] Onboard the team  ->  #onboard-the-team
[LINK] 3. Post-switch  ->  #post-switch
[LINK] After the switch  ->  #after-the-switch
[LINK] Loom switching FAQ  ->  #loom-switch-faq
[LINK] 4. Resources  ->  #resources
4. Resources
## Resources
A handful of places to dig deeper or get help.
[LINK] Help Center Guides, FAQs, and how-tos  ->  https://www.tella.com/help
[LINK] Loom migration tool Import public Loom videos and folders into Tella  ->  https://www.tella.tv/settings/migrate
[LINK] Tella Transfer Free desktop app — export a private Loom library in one run  ->  https://www.tella.com/tools/tella-transfer
[LINK] Why switch from Loom Read the full case for moving to Tella  ->  https://www.tella.com/blog/why-switch-from-loom
[LINK] Tella vs Loom Compare recording, editing, AI, and sharing  ->  https://www.tella.com/alternatives/loom
[LINK] Tella for Teams How Tella scales for teams of all sizes  ->  https://www.tella.com/teams
[LINK] API & MCP docs Build custom integrations and workflows  ->  https://www.tella.com/docs/introduction
[LINK] Pricing Plans and pricing for teams of any size  ->  https://www.tella.com/pricing
[LINK] Contact sales Talk to us about Enterprise or a complex migration  ->  /enterprise
[BUTTON] Pricing comparison Compare Tella vs Loom side-by-side
### Tella vs Loom pricing
Compare our pricing side-by-side.
[BUTTON] Monthly
[BUTTON] Annual
Team size
users
Tella Pro $13 per user/month
$130 per month
$1,560 per year
Savings: $840 per year ( 35 %)
[MEDIA] [img alt='Loom' src='/marketing-site/loom_comp.png']
Loom Business + AI $20 per user/month
$200 per month
$2,400 per year
Both totals assume every team member is a paying creator. Tella also includes free viewer seats for people who only need to watch videos, so on a real-world workspace, the gap is often larger than shown above.
## Record better videos, faster
[LINK] Start now  ->  https://www.tella.tv/api/signup
/$ $ /$ /& /&
```

---

## Developers

**URL:** https://www.tella.com/developers

```
META title: Tella Developer Platform | API, OpenAPI & MCP
META description: Build video workflows with the Tella Public API, OpenAPI specification, webhooks, and MCP server for AI agents.
META og:title: Tella Developer Platform | API, OpenAPI & MCP
META og:description: Your all-in-one screen recorder, to create incredible product demos, tutorials, courses, for Mac & Windows.
```

```
& &
# Tella Developer Platform
Build automated video workflows with the Tella Public API and MCP server. Start with authenticated REST endpoints, a machine-readable OpenAPI specification, webhooks, and native tools for AI agents.
[LINK] Read Tella developer docs  ->  /docs/introduction
## Tella developer resources
Use these canonical resources to integrate with Tella. The REST API and MCP server use the same workspace data and self-serve API keys, while the OpenAPI document provides the schemas agents and generated clients need.
[LINK] Tella API documentation Explore the Tella Public API and the video, clip, workspace, channel, and export operations available to your integration.  ->  /docs/introduction
[LINK] Tella API quickstart Make your first authenticated request, learn the API conventions, and start automating a Tella video workflow.  ->  /docs/quickstart
[LINK] Tella API authentication Create a self-serve API key in your workspace settings and authenticate requests with a Bearer token.  ->  /docs/authentication
[LINK] Tella OpenAPI specification Download the machine-readable OpenAPI document for typed clients, agent tools, request schemas, and response models.  ->  /docs/openapi.json
[LINK] Tella MCP server Connect Claude, ChatGPT, and other MCP clients to Tella tools through the authenticated Streamable HTTP endpoint.  ->  /docs/mcp-server
[LINK] Tella webhooks Subscribe to signed event notifications so your integration can react when videos and exports change.  ->  /docs/webhooks
## Record better videos, faster
[LINK] Start now  ->  https://www.tella.tv/api/signup
$ /$ /& /&
```

---

## Resources hub (NOT in sitemap.xml)

**URL:** https://www.tella.com/resources

```
META title: Resources | Tella
META description: Guides, tools, and inspiration to help you make better videos with Tella.
META og:title: Resources | Tella
META og:description: Your all-in-one screen recorder, to create incredible product demos, tutorials, courses, for Mac & Windows.
```

```
& &
# Resources
Guides, tools, and inspiration to help you make better videos.
[LINK] Help Center Tips, guides, walkthroughs, and answers to common questions about using Tella.  ->  https://tella.com/help
[LINK] Blog Product updates, tips for making better videos, and stories from the Tella team.  ->  /blog
[LINK] Community Join the Tella community to share ideas, get feedback, and connect with other creators.  ->  https://community.tella.tv/
[LINK] Free Tools Free browser tools for the jobs around a video — change its speed, pull it out of Loom or X, or write the title that goes with it.  ->  /tools
[LINK] Skills Directory Open-source agent skills for making video faster — cut dead air, clip highlights, add zooms, and source b-roll.  ->  /skills
[LINK] Switch from Loom An interactive guide for moving your team from Loom to Tella — trial, pitch, migrate, and onboard.  ->  /switch
[LINK] Video Gear Guide Our recommended cameras, mics, lights, and accessories for recording professional videos.  ->  /video-gear-guide
[LINK] Backgrounds Free, curated video backgrounds to make your recordings look polished and professional.  ->  /animated-background
[LINK] Video for Entrepreneurs A guide to using video to grow your business — from demos to onboarding to social content.  ->  /video-for-entrepreneurs-course
[LINK] Video Awards Celebrating the best videos made with Tella. See the winners and submit your own.  ->  /best-product-videos
[LINK] Alternatives See how Tella compares to other screen recorders and video tools.  ->  /alternatives
## Record better videos, faster
[LINK] Start now  ->  https://www.tella.tv/api/signup
$ /$ /& /&
```

---

## Tools hub

**URL:** https://www.tella.com/tools

```
META title: Free Video Tools — Compressors, Teleprompter & More | Tella
META description: Free tools from Tella: compress video for Discord or email, read a script with the online teleprompter, change video speed, download a Loom or X video to MP4, and more. No account needed.
META og:title: Free Video Tools — Compressors, Teleprompter & More | Tella
META og:description: Free tools from Tella: compress video for Discord or email, read a script with the online teleprompter, change video speed, download a Loom or X video to MP4, and more. No account needed.
```

```
& & Free · No account needed
# Free tools from Tella
Small tools for the jobs around making a video — compressing a clip to share, changing its speed, pulling a recording out of another app, or writing the title. All free, no sign-up.
## Video tools
[LINK] Teleprompter Read your script off the screen while you record, paced in words per minute. Mirror mode for prompter glass.  ->  /tools/teleprompter
[LINK] Video speed changer Speed a video up to 4× or slow it to 0.25×, with audio that still sounds human. Runs in your browser — nothing is uploaded.  ->  /tools/video-speed-changer
[LINK] Discord video compressor Compress a video below Discord's 10 MB free upload limit, or target 50 MB and 500 MB for Nitro. Runs privately in your browser.  ->  /tools/video-compressor-for-discord
[LINK] Email video compressor Make a video small enough for Gmail, Outlook, and other inboxes with exact 10 MB, 20 MB, and 25 MB targets.  ->  /tools/compress-video-for-email
[LINK] Loom downloader Paste a public Loom link and get a clean MP4 back. No account, no watermark, no screen recording the playback.  ->  /tools/loom-downloader
[LINK] Tella Transfer Free Mac and Windows app that signs into your Loom account and exports your whole library — private videos included — as MP4s.  ->  /tools/tella-transfer
[LINK] Twitter video downloader Save any public video from X to your device as an MP4, straight from the post's link.  ->  /tools/download-twitter-video
[LINK] Website screenshot video Turn any URL into a scrolling video of the page — useful for demos, launch posts, and portfolio shots.  ->  /tools/website-screenshot-video
## AI writing tools
[LINK] YouTube title generator Generate title options for a video from a short description, so you're picking between ideas instead of staring at an empty field.  ->  /tools/ai-youtube-title-generator
[LINK] YouTube description generator Write a full description for your video — summary, chapters, and links — in one pass.  ->  /tools/ai-youtube-description-generator
[LINK] YouTube hashtag generator Get relevant hashtags for a video's topic, ranked so you can take the top few rather than all of them.  ->  /tools/ai-youtube-hashtag-generator
[LINK] LinkedIn headline generator Turn what you do into headline options for your profile, without the buzzword soup.  ->  /tools/ai-linkedin-headline-generator
[LINK] LinkedIn summary generator Draft the About section of your profile from a few notes about your work and what you're after.  ->  /tools/ai-linkedin-summary-generator
[LINK] LinkedIn hashtag generator Find the hashtags worth adding to a post, based on the topic you're writing about.  ->  /tools/ai-linkedin-hashtag-generator
## FAQ
[BUTTON] Are these tools really free?
Yes. Every tool on this page is free to use and none of them require an account or a credit card. They're built by the Tella team as a way to meet people doing video work — if you end up needing a full recorder and editor afterwards, that's Tella.
[BUTTON] Do I need to sign up or install anything?
No. Each tool runs in your browser from its own page. Some, like the video speed changer, do the whole job on your own device, so your file is never uploaded anywhere.
[BUTTON] Is there a watermark on the files these tools produce?
No. Videos you download or export from these tools have no watermark and no imposed length limit.
[BUTTON] What does Tella do beyond these tools?
Tella records your screen, camera, mic, and system audio, then edits with AI — Auto Cut removes dead air, Auto Zoom adds the zooms, Auto Layouts frames each scene — and shares the result as a hosted link with analytics.
## Record better videos, faster
[LINK] Start now  ->  https://www.tella.tv/api/signup
$ /$ /& /&
```

---

## Create hub

**URL:** https://www.tella.com/create

```
META title: Use Cases | Tella
META description: Discover how to use Tella for product demos, tutorials, sales videos, and more.
META og:title: Use Cases | Tella
META og:description: Your all-in-one screen recorder, to create incredible product demos, tutorials, courses, for Mac & Windows.
```

```
& &
# Use Cases
Discover how teams use Tella to create engaging videos for every occasion.
[LINK] All-Hands Videos  ->  /create/all-hands
[LINK] Async Standup Videos  ->  /create/async-standup
[LINK] Bug Report Videos  ->  /create/bug-report
[LINK] Community Onboarding Videos  ->  /create/community-onboarding-video
[LINK] Course Promo Videos  ->  /create/course-promo-video
[LINK] Customer Onboarding Videos  ->  /create/customer-onboarding-video
[LINK] Demo Videos  ->  /create/demo
[LINK] Design Walkthrough Videos  ->  /create/design-walkthru
[LINK] Documentation Videos  ->  /create/documentation
[LINK] Employee Onboarding Videos  ->  /create/employee-onboarding-video
[LINK] Feedback Request Videos  ->  /create/feedback-request
[LINK] Feedback Videos  ->  /create/feedback-video
[LINK] Help Center Videos  ->  /create/help-center-video
[LINK] How to Make a Reaction Video  ->  /create/reaction-video
[LINK] How-to Videos  ->  /create/how-to-video
[LINK] Internal Announcement Videos  ->  /create/internal-announcement
[LINK] Investor Update Videos  ->  /create/investor-update
[LINK] Launch Videos  ->  /create/launch-video
[LINK] Mobile App Demo  ->  /create/mobile-app-demo
[LINK] Online Course Videos  ->  /create/create-online-course
[LINK] Product Demos  ->  /create/product-demo
[LINK] Product Hunt Launch Videos  ->  /create/product-hunt-launch
[LINK] Proposal Walkthrough Videos  ->  /create/proposal-walkthru
[LINK] Sales Videos  ->  /create/sales-video
[LINK] Sprint Demo Videos  ->  /create/sprint-demo
[LINK] Tutorial Videos  ->  /create/tutorial-video
[LINK] Video Messages  ->  /create/video-message
[LINK] Video Presentations  ->  /create/video-presentation
[LINK] Video Prospecting  ->  /create/video-prospecting
[LINK] Weekly Update Videos  ->  /create/weekly-update
$ /$ /& /&
```

---

## Record hub

**URL:** https://www.tella.com/record

```
META title: Screen Recorder | Tella
META description: Discover Tella's screen recorder for every use case. Record your screen, camera, or both.
META og:title: Screen Recorder | Tella
META og:description: Your all-in-one screen recorder, to create incredible product demos, tutorials, courses, for Mac & Windows.
```

```
& &
# Screen Recorder
Record your screen for any purpose. Find the right screen recorder for your needs.
[LINK] How to Screen Record FaceTime With Audio  ->  /record/screen-record-facetime-with-audio
[LINK] How to Screen Record on a Mac With Audio  ->  /record/screen-recorder-mac-with-audio
[LINK] Screen Recorder For 4K Videos  ->  /record/screen-recorder-4k-video
[LINK] Screen Recorder For Account Managers  ->  /record/screen-recorder-account-managers
[LINK] Screen Recorder For All-Hands Video Update  ->  /record/screen-recorder-all-hands-video-update
[LINK] Screen Recorder For Application Videos  ->  /record/screen-recorder-application-video
[LINK] Screen Recorder For Async Videos  ->  /record/screen-recorder-async-video
[LINK] Screen Recorder For Bug Report Videos  ->  /record/screen-recorder-bug-report-video
[LINK] Screen Recorder For Chrome With Audio  ->  /record/screen-recorder-chrome-with-audio
[LINK] Screen Recorder For Chromebook With Audio  ->  /record/screen-recorder-chromebook-with-audio
[LINK] Screen Recorder For Churn Videos  ->  /record/screen-recorder-churn-video
[LINK] Screen Recorder For Coaching Videos  ->  /record/screen-recorder-coaching-video
[LINK] Screen Recorder For Consultants  ->  /record/screen-recorder-consultants
[LINK] Screen Recorder For Consulting Videos  ->  /record/screen-recorder-consulting-video
[LINK] Screen Recorder For Content Creation  ->  /record/screen-recorder-content-creation
[LINK] Screen Recorder For Course Creators  ->  /record/screen-recorder-course-creators
[LINK] Screen Recorder For Course Intro Videos  ->  /record/screen-recorder-course-intro-video
[LINK] Screen Recorder For Course Promo Videos  ->  /record/screen-recorder-course-promo-video
[LINK] Screen Recorder For Creators  ->  /record/screen-recorder-creators
[LINK] Screen Recorder For Customer Onboarding Videos  ->  /record/screen-recorder-customer-onboarding-video
[LINK] Screen Recorder For Customer Success Videos  ->  /record/screen-recorder-customer-success-video
[LINK] Screen Recorder For Customer Support  ->  /record/screen-recorder-customer-support
[LINK] Screen Recorder For Demo Videos  ->  /record/screen-recorder-demo-video
[LINK] Screen Recorder For Design Videos  ->  /record/screen-recorder-design-video
[LINK] Screen Recorder For Design Walkthrough Videos  ->  /record/screen-recorder-design-walkthrough-video
[LINK] Screen Recorder For Designers  ->  /record/screen-recorder-designers
[LINK] Screen Recorder For Desktop With Audio  ->  /record/screen-recorder-desktop-with-audio
[LINK] Screen Recorder For Developers  ->  /record/screen-recorder-developers
[LINK] Screen Recorder For Documentation Videos  ->  /record/screen-recorder-documentation-video
[LINK] Screen Recorder For Download  ->  /record/screen-recorder-download
[LINK] Screen Recorder For E-Learning  ->  /record/screen-recorder-e-learning
[LINK] Screen Recorder For Educational Videos  ->  /record/screen-recorder-educational-video
[LINK] Screen Recorder For Employee Onboarding Videos  ->  /record/screen-recorder-employee-onboarding-video
[LINK] Screen Recorder For Engineering Videos  ->  /record/screen-recorder-engineering-video
[LINK] Screen Recorder For Engineers  ->  /record/screen-recorder-engineers
[LINK] Screen Recorder For Excel  ->  /record/screen-recorder-excel
[LINK] Screen Recorder For Explainer Videos  ->  /record/screen-recorder-explainer-video
[LINK] Screen Recorder For Facebook Ad Videos  ->  /record/screen-recorder-facebook-ad-video
[LINK] Screen Recorder For Facebook Videos  ->  /record/screen-recorder-facebook-video
[LINK] Screen Recorder For Feature Launch Videos  ->  /record/screen-recorder-feature-launch-video
[LINK] Screen Recorder For Feedback Request Videos  ->  /record/screen-recorder-feedback-request-video
[LINK] Screen Recorder For Feedback Videos  ->  /record/screen-recorder-feedback-video
[LINK] Screen Recorder For Founders  ->  /record/screen-recorder-founders
[LINK] Screen Recorder For Freelancers  ->  /record/screen-recorder-freelancers
[LINK] Screen Recorder For Help Center Videos  ->  /record/screen-recorder-help-center-video
[LINK] Screen Recorder For Hiring Managers  ->  /record/screen-recorder-hiring-managers
[LINK] Screen Recorder For How-To Videos  ->  /record/screen-recorder-how-to-video
[LINK] Screen Recorder For Indie Hackers  ->  /record/screen-recorder-indie-hackers
[LINK] Screen Recorder For Instagram Reel Videos  ->  /record/screen-recorder-instagram-reel-video
[LINK] Screen Recorder For Instagram Videos  ->  /record/screen-recorder-instagram-video
[LINK] Screen Recorder For Internal Announcement Videos  ->  /record/screen-recorder-internal-announcement-video
[LINK] Screen Recorder For Interview Videos  ->  /record/screen-recorder-interview-video
[LINK] Screen Recorder For Intro Videos  ->  /record/screen-recorder-intro-video
[LINK] Screen Recorder For Investor Pitch Videos  ->  /record/screen-recorder-investor-pitch-video
[LINK] Screen Recorder For Investor Update Videos  ->  /record/screen-recorder-investor-update-video
[LINK] Screen Recorder For Invitation Videos  ->  /record/screen-recorder-invitation-video
[LINK] Screen Recorder For Keynote  ->  /record/screen-recorder-keynote
[LINK] Screen Recorder For Landscape Videos  ->  /record/screen-recorder-landscape-video
[LINK] Screen Recorder For Laptop With Audio  ->  /record/screen-recorder-laptop-with-audio
[LINK] Screen Recorder For Learning And Development  ->  /record/screen-recorder-learning-and-development
[LINK] Screen Recorder For Lecture  ->  /record/screen-recorder-lecture
[LINK] Screen Recorder For Long Videos  ->  /record/screen-recorder-long-video
[LINK] Screen Recorder For Managers  ->  /record/screen-recorder-managers
[LINK] Screen Recorder For Marketing  ->  /record/screen-recorder-marketing
[LINK] Screen Recorder For Marketing Videos  ->  /record/screen-recorder-marketing-video
[LINK] Screen Recorder For Meta Ad Videos  ->  /record/screen-recorder-meta-ad-video
[LINK] Screen Recorder For Mobile App Demos  ->  /record/screen-recorder-mobile-app-demo
[LINK] Screen Recorder For Notion  ->  /record/screen-recorder-notion
[LINK] Screen Recorder For Online Communities  ->  /record/screen-recorder-online-communities
[LINK] Screen Recorder For Online Course Videos  ->  /record/screen-recorder-online-course-video
[LINK] Screen Recorder For Outro Videos  ->  /record/screen-recorder-outro-video
[LINK] Screen Recorder For Pc With Audio  ->  /record/screen-recorder-pc-with-audio
[LINK] Screen Recorder For Portrait Videos  ->  /record/screen-recorder-portrait-video
[LINK] Screen Recorder For Powerpoint  ->  /record/screen-recorder-powerpoint
[LINK] Screen Recorder For Product Demos  ->  /record/screen-recorder-product-demo
[LINK] Screen Recorder For Product Hunt Videos  ->  /record/screen-recorder-product-hunt-video
[LINK] Screen Recorder For Product Launch Videos  ->  /record/screen-recorder-product-launch-video
[LINK] Screen Recorder For Product Managers  ->  /record/screen-recorder-product-managers
[LINK] Screen Recorder For Product Teams  ->  /record/screen-recorder-product-teams
[LINK] Screen Recorder For Product Videos  ->  /record/screen-recorder-product-video
[LINK] Screen Recorder For Promo Videos  ->  /record/screen-recorder-promo-video
[LINK] Screen Recorder For Reaction Videos  ->  /record/screen-recorder-reaction-video
[LINK] Screen Recorder For Recruiters  ->  /record/screen-recorder-recruiters
[LINK] Screen Recorder For Reel Videos  ->  /record/screen-recorder-reel-video
[LINK] Screen Recorder For Sales  ->  /record/screen-recorder-sales
[LINK] Screen Recorder For Sales Videos  ->  /record/screen-recorder-sales-video
[LINK] Screen Recorder For Short Videos  ->  /record/screen-recorder-short-video
[LINK] Screen Recorder For Slack  ->  /record/screen-recorder-slack
[LINK] Screen Recorder For Slideshow Videos  ->  /record/screen-recorder-slideshow-video
[LINK] Screen Recorder For Social Media Videos  ->  /record/screen-recorder-social-media-video
[LINK] Screen Recorder For Software Testing  ->  /record/screen-recorder-software-testing
[LINK] Screen Recorder For Solopreneurs  ->  /record/screen-recorder-solopreneurs
[LINK] Screen Recorder For Square Videos  ->  /record/screen-recorder-square-video
[LINK] Screen Recorder For Standup Videos  ->  /record/screen-recorder-standup-video
[LINK] Screen Recorder For Startup Videos  ->  /record/screen-recorder-startup-video
[LINK] Screen Recorder For Startups  ->  /record/screen-recorder-startups
[LINK] Screen Recorder For Students  ->  /record/screen-recorder-students
[LINK] Screen Recorder For Support Videos  ->  /record/screen-recorder-support-video
[LINK] Screen Recorder For Teachers  ->  /record/screen-recorder-teachers
[LINK] Screen Recorder For Team Update Videos  ->  /record/screen-recorder-team-update-video
[LINK] Screen Recorder For Tiktok Reel Videos  ->  /record/screen-recorder-tiktok-reel-video
[LINK] Screen Recorder For Tiktok Videos  ->  /record/screen-recorder-tiktok-video
[LINK] Screen Recorder For Training Videos  ->  /record/screen-recorder-training-video
[LINK] Screen Recorder For Tutorial Videos  ->  /record/screen-recorder-tutorial-video
[LINK] Screen Recorder For Twitter Videos  ->  /record/screen-recorder-twitter-video
[LINK] Screen Recorder For Upsell Videos  ->  /record/screen-recorder-upsell-video
[LINK] Screen Recorder For Video Ads  ->  /record/screen-recorder-video-ad
[LINK] Screen Recorder For Video Collages  ->  /record/screen-recorder-video-collage
[LINK] Screen Recorder For Video Compilations  ->  /record/screen-recorder-video-compilation
[LINK] Screen Recorder For Video Messages  ->  /record/screen-recorder-video-message
[LINK] Screen Recorder For Video Montages  ->  /record/screen-recorder-video-montage
[LINK] Screen Recorder For Video Presentations  ->  /record/screen-recorder-video-presentation
[LINK] Screen Recorder For Video Resume  ->  /record/screen-recorder-video-resume
[LINK] Screen Recorder For Video With Slides  ->  /record/screen-recorder-video-with-slides
[LINK] Screen Recorder For Voiceover Videos  ->  /record/screen-recorder-voiceover-video
[LINK] Screen Recorder For Webinar Videos  ->  /record/screen-recorder-webinar-video
[LINK] Screen Recorder For Weekly Update Videos  ->  /record/screen-recorder-weekly-update-video
[LINK] Screen Recorder For Windows 10 With Audio  ->  /record/screen-recorder-windows-10-with-audio
[LINK] Screen Recorder For Windows 11 With Audio  ->  /record/screen-recorder-windows-11-with-audio
[LINK] Screen Recorder For Word  ->  /record/screen-recorder-word
[LINK] Screen Recorder For Youtube Ad Videos  ->  /record/screen-recorder-youtube-ad-video
[LINK] Screen Recorder For Youtube Channel Intro Videos  ->  /record/screen-recorder-youtube-channel-intro-video
[LINK] Screen Recorder For Youtube Reel Videos  ->  /record/screen-recorder-youtube-reel-video
[LINK] Screen Recorder For Youtube Videos  ->  /record/screen-recorder-youtube-video
[LINK] Video Editor For 4K Videos  ->  /record/video-editor-4k-video
[LINK] Video Editor For Account Managers  ->  /record/video-editor-account-managers
[LINK] Video Editor For All-Hands Video Update  ->  /record/video-editor-all-hands-video-update
[LINK] Video Editor For Application Videos  ->  /record/video-editor-application-video
[LINK] Video Editor For Async Videos  ->  /record/video-editor-async-video
[LINK] Video Editor For Bug Report Videos  ->  /record/video-editor-bug-report-video
[LINK] Video Editor For Chrome With Audio  ->  /record/video-editor-chrome-with-audio
[LINK] Video Editor For Chromebook With Audio  ->  /record/video-editor-chromebook-with-audio
[LINK] Video Editor For Churn Videos  ->  /record/video-editor-churn-video
[LINK] Video Editor For Coaching Videos  ->  /record/video-editor-coaching-video
[LINK] Video Editor For Consultants  ->  /record/video-editor-consultants
[LINK] Video Editor For Consulting Videos  ->  /record/video-editor-consulting-video
[LINK] Video Editor For Content Creation  ->  /record/video-editor-content-creation
[LINK] Video Editor For Course Creators  ->  /record/video-editor-course-creators
[LINK] Video Editor For Course Intro Videos  ->  /record/video-editor-course-intro-video
[LINK] Video Editor For Course Promo Videos  ->  /record/video-editor-course-promo-video
[LINK] Video Editor For Creators  ->  /record/video-editor-creators
[LINK] Video Editor For Customer Onboarding Videos  ->  /record/video-editor-customer-onboarding-video
[LINK] Video Editor For Customer Success Videos  ->  /record/video-editor-customer-success-video
[LINK] Video Editor For Customer Support  ->  /record/video-editor-customer-support
[LINK] Video Editor For Demo Videos  ->  /record/video-editor-demo-video
[LINK] Video Editor For Design Videos  ->  /record/video-editor-design-video
[LINK] Video Editor For Design Walkthrough Videos  ->  /record/video-editor-design-walkthrough-video
[LINK] Video Editor For Designers  ->  /record/video-editor-designers
[LINK] Video Editor For Desktop With Audio  ->  /record/video-editor-desktop-with-audio
[LINK] Video Editor For Developers  ->  /record/video-editor-developers
[LINK] Video Editor For Documentation Videos  ->  /record/video-editor-documentation-video
[LINK] Video Editor For E-Learning  ->  /record/video-editor-e-learning
[LINK] Video Editor For Educational Videos  ->  /record/video-editor-educational-video
[LINK] Video Editor For Employee Onboarding Videos  ->  /record/video-editor-employee-onboarding-video
[LINK] Video Editor For Engineering Videos  ->  /record/video-editor-engineering-video
[LINK] Video Editor For Engineers  ->  /record/video-editor-engineers
[LINK] Video Editor For Excel  ->  /record/video-editor-excel
[LINK] Video Editor For Explainer Videos  ->  /record/video-editor-explainer-video
[LINK] Video Editor For Facebook Ad Videos  ->  /record/video-editor-facebook-ad-video
[LINK] Video Editor For Facebook Videos  ->  /record/video-editor-facebook-video
[LINK] Video Editor For Feature Launch Videos  ->  /record/video-editor-feature-launch-video
[LINK] Video Editor For Feedback Request Videos  ->  /record/video-editor-feedback-request-video
[LINK] Video Editor For Feedback Videos  ->  /record/video-editor-feedback-video
[LINK] Video Editor For Founders  ->  /record/video-editor-founders
[LINK] Video Editor For Freelancers  ->  /record/video-editor-freelancers
[LINK] Video Editor For Help Center Videos  ->  /record/video-editor-help-center-video
[LINK] Video Editor For Hiring Managers  ->  /record/video-editor-hiring-managers
[LINK] Video Editor For How-To Videos  ->  /record/video-editor-how-to-video
[LINK] Video Editor For Indie Hackers  ->  /record/video-editor-indie-hackers
[LINK] Video Editor For Instagram Reel Videos  ->  /record/video-editor-instagram-reel-video
[LINK] Video Editor For Instagram Videos  ->  /record/video-editor-instagram-video
[LINK] Video Editor For Internal Announcement Videos  ->  /record/video-editor-internal-announcement-video
[LINK] Video Editor For Interview Videos  ->  /record/video-editor-interview-video
[LINK] Video Editor For Intro Videos  ->  /record/video-editor-intro-video
[LINK] Video Editor For Investor Pitch Videos  ->  /record/video-editor-investor-pitch-video
[LINK] Video Editor For Investor Update Videos  ->  /record/video-editor-investor-update-video
[LINK] Video Editor For Invitation Videos  ->  /record/video-editor-invitation-video
[LINK] Video Editor For Keynote  ->  /record/video-editor-keynote
[LINK] Video Editor For Landscape Videos  ->  /record/video-editor-landscape-video
[LINK] Video Editor For Laptop With Audio  ->  /record/video-editor-laptop-with-audio
[LINK] Video Editor For Learning And Development  ->  /record/video-editor-learning-and-development
[LINK] Video Editor For Lecture  ->  /record/video-editor-lecture
[LINK] Video Editor For Long Videos  ->  /record/video-editor-long-video
[LINK] Video Editor For Mac With Audio  ->  /record/video-editor-mac-with-audio
[LINK] Video Editor For Managers  ->  /record/video-editor-managers
[LINK] Video Editor For Marketing  ->  /record/video-editor-marketing
[LINK] Video Editor For Marketing Videos  ->  /record/video-editor-marketing-video
[LINK] Video Editor For Meta Ad Videos  ->  /record/video-editor-meta-ad-video
[LINK] Video Editor For Mobile App Demos  ->  /record/video-editor-mobile-app-demo
[LINK] Video Editor For Notion  ->  /record/video-editor-notion
[LINK] Video Editor For Online Communities  ->  /record/video-editor-online-communities
[LINK] Video Editor For Online Course Videos  ->  /record/video-editor-online-course-video
[LINK] Video Editor For Outro Videos  ->  /record/video-editor-outro-video
[LINK] Video Editor For Pc With Audio  ->  /record/video-editor-pc-with-audio
[LINK] Video Editor For Portrait Videos  ->  /record/video-editor-portrait-video
[LINK] Video Editor For Powerpoint  ->  /record/video-editor-powerpoint
[LINK] Video Editor For Product Demos  ->  /record/video-editor-product-demo
[LINK] Video Editor For Product Hunt Videos  ->  /record/video-editor-product-hunt-video
[LINK] Video Editor For Product Launch Videos  ->  /record/video-editor-product-launch-video
[LINK] Video Editor For Product Managers  ->  /record/video-editor-product-managers
[LINK] Video Editor For Product Teams  ->  /record/video-editor-product-teams
[LINK] Video Editor For Product Videos  ->  /record/video-editor-product-video
[LINK] Video Editor For Promo Videos  ->  /record/video-editor-promo-video
[LINK] Video Editor For Reaction Videos  ->  /record/video-editor-reaction-video
[LINK] Video Editor For Recruiters  ->  /record/video-editor-recruiters
[LINK] Video Editor For Reel Videos  ->  /record/video-editor-reel-video
[LINK] Video Editor For Sales  ->  /record/video-editor-sales
[LINK] Video Editor For Sales Videos  ->  /record/video-editor-sales-video
[LINK] Video Editor For Short Videos  ->  /record/video-editor-short-video
[LINK] Video Editor For Slack  ->  /record/video-editor-slack
[LINK] Video Editor For Slideshow Videos  ->  /record/video-editor-slideshow-video
[LINK] Video Editor For Social Media Videos  ->  /record/video-editor-social-media-video
[LINK] Video Editor For Software Testing  ->  /record/video-editor-software-testing
[LINK] Video Editor For Solopreneurs  ->  /record/video-editor-solopreneurs
[LINK] Video Editor For Square Videos  ->  /record/video-editor-square-video
[LINK] Video Editor For Standup Videos  ->  /record/video-editor-standup-video
[LINK] Video Editor For Startup Videos  ->  /record/video-editor-startup-video
[LINK] Video Editor For Startups  ->  /record/video-editor-startups
[LINK] Video Editor For Students  ->  /record/video-editor-students
[LINK] Video Editor For Support Videos  ->  /record/video-editor-support-video
[LINK] Video Editor For Teachers  ->  /record/video-editor-teachers
[LINK] Video Editor For Team Update Videos  ->  /record/video-editor-team-update-video
[LINK] Video Editor For Tiktok Reel Videos  ->  /record/video-editor-tiktok-reel-video
[LINK] Video Editor For Tiktok Videos  ->  /record/video-editor-tiktok-video
[LINK] Video Editor For Training Videos  ->  /record/video-editor-training-video
[LINK] Video Editor For Tutorial Videos  ->  /record/video-editor-tutorial-video
[LINK] Video Editor For Twitter Videos  ->  /record/video-editor-twitter-video
[LINK] Video Editor For Upsell Videos  ->  /record/video-editor-upsell-video
[LINK] Video Editor For Video Ads  ->  /record/video-editor-video-ad
[LINK] Video Editor For Video Collages  ->  /record/video-editor-video-collage
[LINK] Video Editor For Video Compilations  ->  /record/video-editor-video-compilation
[LINK] Video Editor For Video Messages  ->  /record/video-editor-video-message
[LINK] Video Editor For Video Montages  ->  /record/video-editor-video-montage
[LINK] Video Editor For Video Presentations  ->  /record/video-editor-video-presentation
[LINK] Video Editor For Video Resume  ->  /record/video-editor-video-resume
[LINK] Video Editor For Video With Slides  ->  /record/video-editor-video-with-slides
[LINK] Video Editor For Voiceover Videos  ->  /record/video-editor-voiceover-video
[LINK] Video Editor For Webinar Videos  ->  /record/video-editor-webinar-video
[LINK] Video Editor For Weekly Update Videos  ->  /record/video-editor-weekly-update-video
[LINK] Video Editor For Windows 10 With Audio  ->  /record/video-editor-windows-10-with-audio
[LINK] Video Editor For Windows 11 With Audio  ->  /record/video-editor-windows-11-with-audio
[LINK] Video Editor For Word  ->  /record/video-editor-word
[LINK] Video Editor For Youtube Ad Videos  ->  /record/video-editor-youtube-ad-video
[LINK] Video Editor For Youtube Channel Intro Videos  ->  /record/video-editor-youtube-channel-intro-video
[LINK] Video Editor For Youtube Reel Videos  ->  /record/video-editor-youtube-reel-video
[LINK] Video Editor For Youtube Videos  ->  /record/video-editor-youtube-video
[LINK] Video Recorder For 4K Videos  ->  /record/video-recorder-4k-video
[LINK] Video Recorder For Account Managers  ->  /record/video-recorder-account-managers
[LINK] Video Recorder For All-Hands Video Update  ->  /record/video-recorder-all-hands-video-update
[LINK] Video Recorder For Application Videos  ->  /record/video-recorder-application-video
[LINK] Video Recorder For Async Videos  ->  /record/video-recorder-async-video
[LINK] Video Recorder For Bug Report Videos  ->  /record/video-recorder-bug-report-video
[LINK] Video Recorder For Chrome With Audio  ->  /record/video-recorder-chrome-with-audio
[LINK] Video Recorder For Chromebook With Audio  ->  /record/video-recorder-chromebook-with-audio
[LINK] Video Recorder For Churn Videos  ->  /record/video-recorder-churn-video
[LINK] Video Recorder For Coaching Videos  ->  /record/video-recorder-coaching-video
[LINK] Video Recorder For Consultants  ->  /record/video-recorder-consultants
[LINK] Video Recorder For Consulting Videos  ->  /record/video-recorder-consulting-video
[LINK] Video Recorder For Content Creation  ->  /record/video-recorder-content-creation
[LINK] Video Recorder For Course Creators  ->  /record/video-recorder-course-creators
[LINK] Video Recorder For Course Intro Videos  ->  /record/video-recorder-course-intro-video
[LINK] Video Recorder For Course Promo Videos  ->  /record/video-recorder-course-promo-video
[LINK] Video Recorder For Creators  ->  /record/video-recorder-creators
[LINK] Video Recorder For Customer Onboarding Videos  ->  /record/video-recorder-customer-onboarding-video
[LINK] Video Recorder For Customer Success Videos  ->  /record/video-recorder-customer-success-video
[LINK] Video Recorder For Customer Support  ->  /record/video-recorder-customer-support
[LINK] Video Recorder For Demo Videos  ->  /record/video-recorder-demo-video
[LINK] Video Recorder For Design Videos  ->  /record/video-recorder-design-video
[LINK] Video Recorder For Design Walkthrough Videos  ->  /record/video-recorder-design-walkthrough-video
[LINK] Video Recorder For Designers  ->  /record/video-recorder-designers
[LINK] Video Recorder For Desktop With Audio  ->  /record/video-recorder-desktop-with-audio
[LINK] Video Recorder For Developers  ->  /record/video-recorder-developers
[LINK] Video Recorder For Documentation Videos  ->  /record/video-recorder-documentation-video
[LINK] Video Recorder For Download  ->  /record/video-recorder-download
[LINK] Video Recorder For E-Learning  ->  /record/video-recorder-e-learning
[LINK] Video Recorder For Educational Videos  ->  /record/video-recorder-educational-video
[LINK] Video Recorder For Employee Onboarding Videos  ->  /record/video-recorder-employee-onboarding-video
[LINK] Video Recorder For Engineering Videos  ->  /record/video-recorder-engineering-video
[LINK] Video Recorder For Engineers  ->  /record/video-recorder-engineers
[LINK] Video Recorder For Excel  ->  /record/video-recorder-excel
[LINK] Video Recorder For Explainer Videos  ->  /record/video-recorder-explainer-video
[LINK] Video Recorder For Facebook Ad Videos  ->  /record/video-recorder-facebook-ad-video
[LINK] Video Recorder For Facebook Videos  ->  /record/video-recorder-facebook-video
[LINK] Video Recorder For Feature Launch Videos  ->  /record/video-recorder-feature-launch-video
[LINK] Video Recorder For Feedback Request Videos  ->  /record/video-recorder-feedback-request-video
[LINK] Video Recorder For Feedback Videos  ->  /record/video-recorder-feedback-video
[LINK] Video Recorder For Founders  ->  /record/video-recorder-founders
[LINK] Video Recorder For Freelancers  ->  /record/video-recorder-freelancers
[LINK] Video Recorder For Help Center Videos  ->  /record/video-recorder-help-center-video
[LINK] Video Recorder For Hiring Managers  ->  /record/video-recorder-hiring-managers
[LINK] Video Recorder For How-To Videos  ->  /record/video-recorder-how-to-video
[LINK] Video Recorder For Indie Hackers  ->  /record/video-recorder-indie-hackers
[LINK] Video Recorder For Instagram Reel Videos  ->  /record/video-recorder-instagram-reel-video
[LINK] Video Recorder For Instagram Videos  ->  /record/video-recorder-instagram-video
[LINK] Video Recorder For Internal Announcement Videos  ->  /record/video-recorder-internal-announcement-video
[LINK] Video Recorder For Interview Videos  ->  /record/video-recorder-interview-video
[LINK] Video Recorder For Intro Videos  ->  /record/video-recorder-intro-video
[LINK] Video Recorder For Investor Pitch Videos  ->  /record/video-recorder-investor-pitch-video
[LINK] Video Recorder For Investor Update Videos  ->  /record/video-recorder-investor-update-video
[LINK] Video Recorder For Invitation Videos  ->  /record/video-recorder-invitation-video
[LINK] Video Recorder For Keynote  ->  /record/video-recorder-keynote
[LINK] Video Recorder For Landscape Videos  ->  /record/video-recorder-landscape-video
[LINK] Video Recorder For Laptop With Audio  ->  /record/video-recorder-laptop-with-audio
[LINK] Video Recorder For Learning And Development  ->  /record/video-recorder-learning-and-development
[LINK] Video Recorder For Lecture  ->  /record/video-recorder-lecture
[LINK] Video Recorder For Long Videos  ->  /record/video-recorder-long-video
[LINK] Video Recorder For Mac With Audio  ->  /record/video-recorder-mac-with-audio
[LINK] Video Recorder For Managers  ->  /record/video-recorder-managers
[LINK] Video Recorder For Marketing  ->  /record/video-recorder-marketing
[LINK] Video Recorder For Marketing Videos  ->  /record/video-recorder-marketing-video
[LINK] Video Recorder For Meta Ad Videos  ->  /record/video-recorder-meta-ad-video
[LINK] Video Recorder For Mobile App Demos  ->  /record/video-recorder-mobile-app-demo
[LINK] Video Recorder For Notion  ->  /record/video-recorder-notion
[LINK] Video Recorder For Online Communities  ->  /record/video-recorder-online-communities
[LINK] Video Recorder For Online Course Videos  ->  /record/video-recorder-online-course-video
[LINK] Video Recorder For Outro Videos  ->  /record/video-recorder-outro-video
[LINK] Video Recorder For Pc With Audio  ->  /record/video-recorder-pc-with-audio
[LINK] Video Recorder For Portrait Videos  ->  /record/video-recorder-portrait-video
[LINK] Video Recorder For Powerpoint  ->  /record/video-recorder-powerpoint
[LINK] Video Recorder For Product Demos  ->  /record/video-recorder-product-demo
[LINK] Video Recorder For Product Hunt Videos  ->  /record/video-recorder-product-hunt-video
[LINK] Video Recorder For Product Launch Videos  ->  /record/video-recorder-product-launch-video
[LINK] Video Recorder For Product Managers  ->  /record/video-recorder-product-managers
[LINK] Video Recorder For Product Teams  ->  /record/video-recorder-product-teams
[LINK] Video Recorder For Product Videos  ->  /record/video-recorder-product-video
[LINK] Video Recorder For Promo Videos  ->  /record/video-recorder-promo-video
[LINK] Video Recorder For Reaction Videos  ->  /record/video-recorder-reaction-video
[LINK] Video Recorder For Recruiters  ->  /record/video-recorder-recruiters
[LINK] Video Recorder For Reel Videos  ->  /record/video-recorder-reel-video
[LINK] Video Recorder For Sales  ->  /record/video-recorder-sales
[LINK] Video Recorder For Sales Videos  ->  /record/video-recorder-sales-video
[LINK] Video Recorder For Short Videos  ->  /record/video-recorder-short-video
[LINK] Video Recorder For Slack  ->  /record/video-recorder-slack
[LINK] Video Recorder For Slideshow Videos  ->  /record/video-recorder-slideshow-video
[LINK] Video Recorder For Social Media Videos  ->  /record/video-recorder-social-media-video
[LINK] Video Recorder For Software Testing  ->  /record/video-recorder-software-testing
[LINK] Video Recorder For Solopreneurs  ->  /record/video-recorder-solopreneurs
[LINK] Video Recorder For Square Videos  ->  /record/video-recorder-square-video
[LINK] Video Recorder For Standup Videos  ->  /record/video-recorder-standup-video
[LINK] Video Recorder For Startup Videos  ->  /record/video-recorder-startup-video
[LINK] Video Recorder For Startups  ->  /record/video-recorder-startups
[LINK] Video Recorder For Students  ->  /record/video-recorder-students
[LINK] Video Recorder For Support Videos  ->  /record/video-recorder-support-video
[LINK] Video Recorder For Teachers  ->  /record/video-recorder-teachers
[LINK] Video Recorder For Team Update Videos  ->  /record/video-recorder-team-update-video
[LINK] Video Recorder For Tiktok Reel Videos  ->  /record/video-recorder-tiktok-reel-video
[LINK] Video Recorder For Tiktok Videos  ->  /record/video-recorder-tiktok-video
[LINK] Video Recorder For Training Videos  ->  /record/video-recorder-training-video
[LINK] Video Recorder For Tutorial Videos  ->  /record/video-recorder-tutorial-video
[LINK] Video Recorder For Twitter Videos  ->  /record/video-recorder-twitter-video
[LINK] Video Recorder For Upsell Videos  ->  /record/video-recorder-upsell-video
[LINK] Video Recorder For Video Ads  ->  /record/video-recorder-video-ad
[LINK] Video Recorder For Video Collages  ->  /record/video-recorder-video-collage
[LINK] Video Recorder For Video Compilations  ->  /record/video-recorder-video-compilation
[LINK] Video Recorder For Video Messages  ->  /record/video-recorder-video-message
[LINK] Video Recorder For Video Montages  ->  /record/video-recorder-video-montage
[LINK] Video Recorder For Video Presentations  ->  /record/video-recorder-video-presentation
[LINK] Video Recorder For Video Resume  ->  /record/video-recorder-video-resume
[LINK] Video Recorder For Video With Slides  ->  /record/video-recorder-video-with-slides
[LINK] Video Recorder For Voiceover Videos  ->  /record/video-recorder-voiceover-video
[LINK] Video Recorder For Webinar Videos  ->  /record/video-recorder-webinar-video
[LINK] Video Recorder For Weekly Update Videos  ->  /record/video-recorder-weekly-update-video
[LINK] Video Recorder For Windows 10 With Audio  ->  /record/video-recorder-windows-10-with-audio
[LINK] Video Recorder For Windows 11 With Audio  ->  /record/video-recorder-windows-11-with-audio
[LINK] Video Recorder For Word  ->  /record/video-recorder-word
[LINK] Video Recorder For Youtube Ad Videos  ->  /record/video-recorder-youtube-ad-video
[LINK] Video Recorder For Youtube Channel Intro Videos  ->  /record/video-recorder-youtube-channel-intro-video
[LINK] Video Recorder For Youtube Reel Videos  ->  /record/video-recorder-youtube-reel-video
[LINK] Webcam Recorder For 4K Videos  ->  /record/webcam-recorder-4k-video
[LINK] Webcam Recorder For Account Managers  ->  /record/webcam-recorder-account-managers
[LINK] Webcam Recorder For All-Hands Video Update  ->  /record/webcam-recorder-all-hands-video-update
[LINK] Webcam Recorder For Application Videos  ->  /record/webcam-recorder-application-video
[LINK] Webcam Recorder For Async Videos  ->  /record/webcam-recorder-async-video
[LINK] Webcam Recorder For Bug Report Videos  ->  /record/webcam-recorder-bug-report-video
[LINK] Webcam Recorder For Chrome With Audio  ->  /record/webcam-recorder-chrome-with-audio
[LINK] Webcam Recorder For Chromebook With Audio  ->  /record/webcam-recorder-chromebook-with-audio
[LINK] Webcam Recorder For Churn Videos  ->  /record/webcam-recorder-churn-video
[LINK] Webcam Recorder For Coaching Videos  ->  /record/webcam-recorder-coaching-video
[LINK] Webcam Recorder For Consultants  ->  /record/webcam-recorder-consultants
[LINK] Webcam Recorder For Consulting Videos  ->  /record/webcam-recorder-consulting-video
[LINK] Webcam Recorder For Content Creation  ->  /record/webcam-recorder-content-creation
[LINK] Webcam Recorder For Course Creators  ->  /record/webcam-recorder-course-creators
[LINK] Webcam Recorder For Course Intro Videos  ->  /record/webcam-recorder-course-intro-video
[LINK] Webcam Recorder For Course Promo Videos  ->  /record/webcam-recorder-course-promo-video
[LINK] Webcam Recorder For Creators  ->  /record/webcam-recorder-creators
[LINK] Webcam Recorder For Customer Onboarding Videos  ->  /record/webcam-recorder-customer-onboarding-video
[LINK] Webcam Recorder For Customer Success Videos  ->  /record/webcam-recorder-customer-success-video
[LINK] Webcam Recorder For Customer Support  ->  /record/webcam-recorder-customer-support
[LINK] Webcam Recorder For Demo Videos  ->  /record/webcam-recorder-demo-video
[LINK] Webcam Recorder For Design Videos  ->  /record/webcam-recorder-design-video
[LINK] Webcam Recorder For Design Walkthrough Videos  ->  /record/webcam-recorder-design-walkthrough-video
[LINK] Webcam Recorder For Designers  ->  /record/webcam-recorder-designers
[LINK] Webcam Recorder For Desktop With Audio  ->  /record/webcam-recorder-desktop-with-audio
[LINK] Webcam Recorder For Developers  ->  /record/webcam-recorder-developers
[LINK] Webcam Recorder For Documentation Videos  ->  /record/webcam-recorder-documentation-video
[LINK] Webcam Recorder For Download  ->  /record/webcam-recorder-download
[LINK] Webcam Recorder For E-Learning  ->  /record/webcam-recorder-e-learning
[LINK] Webcam Recorder For Educational Videos  ->  /record/webcam-recorder-educational-video
[LINK] Webcam Recorder For Employee Onboarding Videos  ->  /record/webcam-recorder-employee-onboarding-video
[LINK] Webcam Recorder For Engineering Videos  ->  /record/webcam-recorder-engineering-video
[LINK] Webcam Recorder For Engineers  ->  /record/webcam-recorder-engineers
[LINK] Webcam Recorder For Excel  ->  /record/webcam-recorder-excel
[LINK] Webcam Recorder For Explainer Videos  ->  /record/webcam-recorder-explainer-video
[LINK] Webcam Recorder For Facebook Ad Videos  ->  /record/webcam-recorder-facebook-ad-video
[LINK] Webcam Recorder For Facebook Videos  ->  /record/webcam-recorder-facebook-video
[LINK] Webcam Recorder For Feature Launch Videos  ->  /record/webcam-recorder-feature-launch-video
[LINK] Webcam Recorder For Feedback Request Videos  ->  /record/webcam-recorder-feedback-request-video
[LINK] Webcam Recorder For Feedback Videos  ->  /record/webcam-recorder-feedback-video
[LINK] Webcam Recorder For Founders  ->  /record/webcam-recorder-founders
[LINK] Webcam Recorder For Freelancers  ->  /record/webcam-recorder-freelancers
[LINK] Webcam Recorder For Help Center Videos  ->  /record/webcam-recorder-help-center-video
[LINK] Webcam Recorder For Hiring Managers  ->  /record/webcam-recorder-hiring-managers
[LINK] Webcam Recorder For How-To Videos  ->  /record/webcam-recorder-how-to-video
[LINK] Webcam Recorder For Indie Hackers  ->  /record/webcam-recorder-indie-hackers
[LINK] Webcam Recorder For Instagram Reel Videos  ->  /record/webcam-recorder-instagram-reel-video
[LINK] Webcam Recorder For Instagram Videos  ->  /record/webcam-recorder-instagram-video
[LINK] Webcam Recorder For Internal Announcement Videos  ->  /record/webcam-recorder-internal-announcement-video
[LINK] Webcam Recorder For Interview Videos  ->  /record/webcam-recorder-interview-video
[LINK] Webcam Recorder For Intro Videos  ->  /record/webcam-recorder-intro-video
[LINK] Webcam Recorder For Investor Pitch Videos  ->  /record/webcam-recorder-investor-pitch-video
[LINK] Webcam Recorder For Investor Update Videos  ->  /record/webcam-recorder-investor-update-video
[LINK] Webcam Recorder For Invitation Videos  ->  /record/webcam-recorder-invitation-video
[LINK] Webcam Recorder For Keynote  ->  /record/webcam-recorder-keynote
[LINK] Webcam Recorder For Landscape Videos  ->  /record/webcam-recorder-landscape-video
[LINK] Webcam Recorder For Laptop With Audio  ->  /record/webcam-recorder-laptop-with-audio
[LINK] Webcam Recorder For Learning And Development  ->  /record/webcam-recorder-learning-and-development
[LINK] Webcam Recorder For Lecture  ->  /record/webcam-recorder-lecture
[LINK] Webcam Recorder For Long Videos  ->  /record/webcam-recorder-long-video
[LINK] Webcam Recorder For Mac With Audio  ->  /record/webcam-recorder-mac-with-audio
[LINK] Webcam Recorder For Managers  ->  /record/webcam-recorder-managers
[LINK] Webcam Recorder For Marketing  ->  /record/webcam-recorder-marketing
[LINK] Webcam Recorder For Marketing Videos  ->  /record/webcam-recorder-marketing-video
[LINK] Webcam Recorder For Meta Ad Videos  ->  /record/webcam-recorder-meta-ad-video
[LINK] Webcam Recorder For Mobile App Demos  ->  /record/webcam-recorder-mobile-app-demo
[LINK] Webcam Recorder For Notion  ->  /record/webcam-recorder-notion
[LINK] Webcam Recorder For Online Communities  ->  /record/webcam-recorder-online-communities
[LINK] Webcam Recorder For Online Course Videos  ->  /record/webcam-recorder-online-course-video
[LINK] Webcam Recorder For Outro Videos  ->  /record/webcam-recorder-outro-video
[LINK] Webcam Recorder For Pc With Audio  ->  /record/webcam-recorder-pc-with-audio
[LINK] Webcam Recorder For Portrait Videos  ->  /record/webcam-recorder-portrait-video
[LINK] Webcam Recorder For Powerpoint  ->  /record/webcam-recorder-powerpoint
[LINK] Webcam Recorder For Product Demos  ->  /record/webcam-recorder-product-demo
[LINK] Webcam Recorder For Product Hunt Videos  ->  /record/webcam-recorder-product-hunt-video
[LINK] Webcam Recorder For Product Launch Videos  ->  /record/webcam-recorder-product-launch-video
[LINK] Webcam Recorder For Product Managers  ->  /record/webcam-recorder-product-managers
[LINK] Webcam Recorder For Product Teams  ->  /record/webcam-recorder-product-teams
[LINK] Webcam Recorder For Product Videos  ->  /record/webcam-recorder-product-video
[LINK] Webcam Recorder For Promo Videos  ->  /record/webcam-recorder-promo-video
[LINK] Webcam Recorder For Reaction Videos  ->  /record/webcam-recorder-reaction-video
[LINK] Webcam Recorder For Recruiters  ->  /record/webcam-recorder-recruiters
[LINK] Webcam Recorder For Reel Videos  ->  /record/webcam-recorder-reel-video
[LINK] Webcam Recorder For Sales  ->  /record/webcam-recorder-sales
[LINK] Webcam Recorder For Sales Videos  ->  /record/webcam-recorder-sales-video
[LINK] Webcam Recorder For Short Videos  ->  /record/webcam-recorder-short-video
[LINK] Webcam Recorder For Slack  ->  /record/webcam-recorder-slack
[LINK] Webcam Recorder For Slideshow Videos  ->  /record/webcam-recorder-slideshow-video
[LINK] Webcam Recorder For Social Media Videos  ->  /record/webcam-recorder-social-media-video
[LINK] Webcam Recorder For Software Testing  ->  /record/webcam-recorder-software-testing
[LINK] Webcam Recorder For Solopreneurs  ->  /record/webcam-recorder-solopreneurs
[LINK] Webcam Recorder For Square Videos  ->  /record/webcam-recorder-square-video
[LINK] Webcam Recorder For Standup Videos  ->  /record/webcam-recorder-standup-video
[LINK] Webcam Recorder For Startup Videos  ->  /record/webcam-recorder-startup-video
[LINK] Webcam Recorder For Startups  ->  /record/webcam-recorder-startups
[LINK] Webcam Recorder For Students  ->  /record/webcam-recorder-students
[LINK] Webcam Recorder For Support Videos  ->  /record/webcam-recorder-support-video
[LINK] Webcam Recorder For Teachers  ->  /record/webcam-recorder-teachers
[LINK] Webcam Recorder For Team Update Videos  ->  /record/webcam-recorder-team-update-video
[LINK] Webcam Recorder For Tiktok Reel Videos  ->  /record/webcam-recorder-tiktok-reel-video
[LINK] Webcam Recorder For Tiktok Videos  ->  /record/webcam-recorder-tiktok-video
[LINK] Webcam Recorder For Training Videos  ->  /record/webcam-recorder-training-video
[LINK] Webcam Recorder For Tutorial Videos  ->  /record/webcam-recorder-tutorial-video
[LINK] Webcam Recorder For Twitter Videos  ->  /record/webcam-recorder-twitter-video
[LINK] Webcam Recorder For Upsell Videos  ->  /record/webcam-recorder-upsell-video
[LINK] Webcam Recorder For Video Ads  ->  /record/webcam-recorder-video-ad
[LINK] Webcam Recorder For Video Collages  ->  /record/webcam-recorder-video-collage
[LINK] Webcam Recorder For Video Compilations  ->  /record/webcam-recorder-video-compilation
[LINK] Webcam Recorder For Video Messages  ->  /record/webcam-recorder-video-message
[LINK] Webcam Recorder For Video Montages  ->  /record/webcam-recorder-video-montage
[LINK] Webcam Recorder For Video Presentations  ->  /record/webcam-recorder-video-presentation
[LINK] Webcam Recorder For Video Resume  ->  /record/webcam-recorder-video-resume
[LINK] Webcam Recorder For Video With Slides  ->  /record/webcam-recorder-video-with-slides
[LINK] Webcam Recorder For Voiceover Videos  ->  /record/webcam-recorder-voiceover-video
[LINK] Webcam Recorder For Webinar Videos  ->  /record/webcam-recorder-webinar-video
[LINK] Webcam Recorder For Weekly Update Videos  ->  /record/webcam-recorder-weekly-update-video
[LINK] Webcam Recorder For Windows 10 With Audio  ->  /record/webcam-recorder-windows-10-with-audio
[LINK] Webcam Recorder For Windows 11 With Audio  ->  /record/webcam-recorder-windows-11-with-audio
[LINK] Webcam Recorder For Word  ->  /record/webcam-recorder-word
[LINK] Webcam Recorder For Youtube Ad Videos  ->  /record/webcam-recorder-youtube-ad-video
[LINK] Webcam Recorder For Youtube Channel Intro Videos  ->  /record/webcam-recorder-youtube-channel-intro-video
[LINK] Webcam Recorder For Youtube Reel Videos  ->  /record/webcam-recorder-youtube-reel-video
[LINK] Webcam Recorder For Youtube Videos  ->  /record/webcam-recorder-youtube-video
$ /$ /& /&
```

---

## Alternatives hub

**URL:** https://www.tella.com/alternatives

```
META title: Alternatives | Tella
META description: See how Tella compares to other screen recording and video tools.
META og:title: Alternatives | Tella
META og:description: Your all-in-one screen recorder, to create incredible product demos, tutorials, courses, for Mac & Windows.
```

```
& &
# Alternatives
See how Tella compares to other screen recording and video tools.
[LINK] Tella vs ActivePresenter Tella replaces ActivePresenter's desktop-only workflow with cloud recording, AI editing, instant sharing, and built-in analytics. No local install, no per-machine license.  ->  /alternatives/activepresenter
[LINK] Tella vs Adobe Premiere Pro Tella handles recording, AI editing, and sharing in one tool. No Adobe subscription, no separate recorder, no upload to YouTube just to share a link.  ->  /alternatives/adobe-premiere-pro
[LINK] Tella vs Bandicam Tella records in 4K and unlimited length, then adds AI editing, instant sharing, and analytics Bandicam doesn't touch. On Mac, Windows, and the browser.  ->  /alternatives/bandicam
[LINK] Tella vs BombBomb Tella records and shares video for sales faster than BombBomb, with real AI editing, 4K exports, and deeper analytics. No per-seat Copilot add-on.  ->  /alternatives/bombbomb
[LINK] Tella vs CamStudio Tella does everything CamStudio does and a hundred things it doesn't: AI editing, cloud sharing, 4K exports, and a modern app that actually runs on Mac too.  ->  /alternatives/camstudio
[LINK] Tella vs Camtasia Tella matches Camtasia's editing without the desktop-only lock-in, then adds cloud hosting, team sharing, and analytics Camtasia sends to a separate product.  ->  /alternatives/camtasia
[LINK] Tella vs Cap Tella gives you Cap's flexibility with a mature editor, richer analytics, and AI features that don't require a paid add-on. Plus a team plan that's actually ready for teams.  ->  /alternatives/cap
[LINK] Tella vs CapCut Tella has CapCut's AI editing chops, plus the hosting, analytics, and sharing tools that turn your videos into something more than a social clip.  ->  /alternatives/capcut
[LINK] Tella vs Claap Tella records meetings and async videos as well as Claap, then goes further with a full editor, AI auto-layouts, and exports that aren't paywalled.  ->  /alternatives/claap
[LINK] Tella vs CleanShot Tella matches CleanShot's polish and goes further: real video editing, AI automation, richer analytics, and team collaboration, on every platform, not just Mac.  ->  /alternatives/cleanshot
[LINK] Tella vs Clipchamp Tella records without Clipchamp's 30-minute limit and edits outside the Microsoft 365 bubble, with AI editing, 60 FPS export, and a sharing platform that works for any team.  ->  /alternatives/clipchamp
[LINK] Tella vs DaVinci Resolve Tella puts recording, AI editing, and sharing in one tool. No separate screen recorder, no YouTube upload, no multi-hour Resolve project just to post a product demo.  ->  /alternatives/davinci-resolve
[LINK] Tella vs Descript Tella matches Descript's AI editing, then adds a proper sharing platform: instant links, embedded players, richer analytics, and CTAs Descript doesn't offer.  ->  /alternatives/descript
[LINK] Tella vs Filmora Tella gives you Filmora's editing in the browser, adds cloud hosting and analytics, and skips the Wondershare upsells for AI tools you'll actually use.  ->  /alternatives/filmora
[LINK] Tella vs Final Cut Pro Tella is recording, AI editing, and sharing in one browser. No $299 app, no exporting to upload, no waiting on Final Cut to render before anyone sees your work.  ->  /alternatives/final-cut-pro
[LINK] Tella vs FlashBack Tella records at 4K, edits with AI, and shares instantly on any platform. FlashBack is Windows only and watermarks its free exports.  ->  /alternatives/flashback
[LINK] Tella vs Flonnect Tella gives you Flonnect's recording and transcription with a mature editor, cleaner analytics, and AI features that ship today. Not on a 'coming soon' roadmap.  ->  /alternatives/flonnect
[LINK] Tella vs FocuSee Tella delivers FocuSee's auto-zoom polish and a lot more: cloud sharing, analytics, team collaboration, and AI editing built into the same tool you record with.  ->  /alternatives/focusee
[LINK] Tella vs Gyazo Tella is what Gyazo would be if it actually did video: 4K recording, full editor, real hosting, analytics, and no 7-second caps or Pro-only playback.  ->  /alternatives/gyazo
[LINK] Tella vs Icecream Tella records at 4K with AI editing, cloud hosting, analytics, and team collaboration. Every feature Icecream paywalls, and a dozen more it doesn't have.  ->  /alternatives/icecream
[LINK] Tella vs Kapwing Looking for a Kapwing alternative? Tella adds AI Auto Zoom and Auto Layouts, native Mac and Windows recorders, and viewer analytics — without the 1-minute free cap.  ->  /alternatives/kapwing
[LINK] Tella vs Loom Compare Tella vs Loom for screen recording, AI editing, hosting, analytics, pricing, and switching your team from Loom to Tella.  ->  /alternatives/loom
[LINK] Tella vs Microsoft Stream Tella records and edits without the 15-minute cap, without a Microsoft 365 license, and without stitching together Stream, Clipchamp, and SharePoint to share one video.  ->  /alternatives/microsoft-stream
[LINK] Tella vs Movavi Looking for a Movavi Screen Recorder alternative? Tella records on Mac, Windows, and in the browser, then adds AI editing, instant hosting, and viewer analytics — with no watermark while you try it.  ->  /alternatives/movavi
[LINK] Tella vs OBS Tella gives you OBS's recording flexibility with a real editor, AI automation, cloud sharing, and analytics. No scene-graph engineering required.  ->  /alternatives/obs
[LINK] Tella vs Panopto Tella gives individuals and teams what Panopto gives universities: secure hosting, analytics, and SSO. No six-figure enterprise contract or clunky LMS-era editor.  ->  /alternatives/panopto
[LINK] Tella vs RecordJoy Tella records at 4K with AI editing, cloud hosting, analytics, and team collaboration. Not RecordJoy's 720p, 30-minute, trim-only workflow.  ->  /alternatives/recordjoy
[LINK] Tella vs Riverside Tella records as crisply as Riverside and lets you edit, host, share, and track it in one tool, without treating every video like a podcast episode.  ->  /alternatives/riverside
[LINK] Tella vs Screen Studio Looking for a Screen Studio alternative? We compare the 6 best options for Mac, Windows, and free screen recording — including Tella, Cap, OBS, Canvid, and ScreenSnap.  ->  /alternatives/screen-studio
[LINK] Tella vs Screencastify Tella records without a Chrome extension lock-in, edits with AI in the browser, and shares instantly. Every feature Screencastify puts behind Pro, and then a recording cap.  ->  /alternatives/screencastify
[LINK] Tella vs ScreenFlow Tella gives you ScreenFlow-quality editing in the browser, with cloud hosting, analytics, and team collaboration, on any platform, not just Mac.  ->  /alternatives/screenflow
[LINK] Tella vs Screenity Tella records in 4K with AI editing, cloud hosting, and analytics: all the things Screenity does locally, plus everything it doesn't.  ->  /alternatives/screenity
[LINK] Tella vs ScreenKite Looking for a ScreenKite alternative? Tella records on Mac, Windows, and in the browser, with managed video hosting, AI editing, and viewer analytics beyond ScreenKite's free local Mac app.  ->  /alternatives/screenkite
[LINK] Tella vs ScreenPal Tella offers ScreenPal's full platform with a cleaner editor, richer AI features, and no 15-minute free cap, on paid plans that don't require ramping through four tiers.  ->  /alternatives/screenpal
[LINK] Tella vs ScreenRec Tella gives you ScreenRec's instant share links with a real editor, 4K exports, richer analytics, and AI features ScreenRec is still adding via 'coming soon' asterisks.  ->  /alternatives/screenrec
[LINK] Tella vs Scrnli Tella records, edits, and shares in one tool, with AI editing and analytics Scrnli doesn't touch. Not just a browser-tab screenshot extension.  ->  /alternatives/scrnli
[LINK] Tella vs ShareX Tella records in 4K with a real editor, cloud hosting, AI automation, and analytics. No Windows-only workflow or dependency on external upload services.  ->  /alternatives/sharex
[LINK] Tella vs Snagit Tella does real screen recording and editing, not Snagit's annotated-screenshot-plus-trim workflow, with AI editing, cloud hosting, and analytics built in.  ->  /alternatives/snagit
[LINK] Tella vs Supercut Tella records and edits at the same speed as Supercut, with richer analytics, more integrations, and a transcript editor that doesn't require a trial subscription to try.  ->  /alternatives/supercut
[LINK] Tella vs Veed Tella matches Veed's AI editing and adds native desktop recording, 4K exports, and a platform that doesn't cap screen recordings at 60 minutes.  ->  /alternatives/veed
[LINK] Tella vs Vidline Tella records at 4K with AI editing, cloud hosting, analytics, and team collaboration. Not Vidline's 30-video limit and download-only workflow.  ->  /alternatives/vidline
[LINK] Tella vs Vidyard Looking for a Vidyard alternative? Tella keeps the viewer analytics and enterprise controls, then adds the transcript editing and AI cleanup Vidyard lacks.  ->  /alternatives/vidyard
[LINK] Tella vs Wistia Tella matches Wistia's analytics and hosting, and adds a native editor, AI editing, 60 FPS export, and a workflow that doesn't require a separate recording tool.  ->  /alternatives/wistia
[LINK] Tella vs Zoom Recording videos by starting a Zoom meeting with yourself? Compare Tella vs Zoom for screen recording, AI editing, layouts, hosting, and viewer analytics.  ->  /alternatives/zoom
## Record better videos, faster
[LINK] Start now  ->  https://www.tella.tv/api/signup
$ /$ /& /&
```

---

## How-to hub

**URL:** https://www.tella.com/how-to

```
META title: How To with Tella
META description: How to record for specific devices with Tella. Tella is your all-in-one screen recorder. Create demos, online courses, 1:1s for customers, promote your project on social media, and more.
META og:title: How To with Tella
META og:description: How to record for specific devices with Tella. Tella is your all-in-one screen recorder. Create demos, online courses, 1:1s for customers, promote your project on social media, and more.
```

```
/$
# How To
$
### How to Screen Record on a Dell XPS Laptop
### How to Screen Record on a Dell Inspiron Laptop
### How to Screen Record on a Dell Latitude Laptop
### How to Screen Record on a Dell G Series Laptop
### How to Screen Record on a Dell Vostro Laptop
### How to Screen Record on a Dell Precision Laptop
### How to Screen Record on a Dell Alienware Laptop
### How to Screen Record on a Surface Laptop
### How to Screen Record on a Surface Pro Laptop
### How to Screen Record on a Surface Book Laptop
### How to Screen Record on a Surface Studio Laptop
### How to Screen Record on a Surface Go Laptop
### How to Screen Record on a HP Spectre Laptop
### How to Screen Record on a HP Envy Laptop
### How to Screen Record on a HP Pavilion Laptop
### How to Screen Record on a HP Omen Laptop
### How to Screen Record on a HP EliteBook Laptop
### How to Screen Record on a HP ZBook Laptop
### How to Screen Record on a HP ProBook Laptop
### How to Screen Record on a HP Stream Laptop
### How to Screen Record on a Lenovo ThinkPad Laptop
### How to Screen Record on a Lenovo Ideapad Laptop
### How to Screen Record on a Lenovo Legion Laptop
### How to Screen Record on a Lenovo Yoga Laptop
### How to Screen Record on a Lenovo Flex Laptop
### How to Screen Record on a Lenovo ThinkCentre Laptop
### How to Screen Record on a Lenovo ThinkStation Laptop
### How to Screen Record on a ASUS ROG Laptop
### How to Screen Record on a ASUS ZenBook Laptop
### How to Screen Record on a ASUS VivoBook Laptop
### How to Screen Record on a ASUS TUF Gaming Laptop
### How to Screen Record on a ASUS ExpertBook Laptop
### How to Screen Record on a ASUS ProArt StudioBook Laptop
### How to Screen Record on a Acer Predator Laptop
### How to Screen Record on a Acer Aspire Laptop
### How to Screen Record on a Acer Swift Laptop
### How to Screen Record on a Acer Nitro Laptop
### How to Screen Record on a Acer TravelMate Laptop
### How to Screen Record on a Acer ConceptD Laptop
### How to Screen Record on a Razer Blade Laptop
### How to Screen Record on a Razer Blade Stealth Laptop
### How to Screen Record on a Razer Blade Pro Laptop
### How to Screen Record on a MSI Gaming Laptop Laptop
### How to Screen Record on a MSI Prestige Laptop
### How to Screen Record on a MSI Modern Laptop
### How to Screen Record on a MSI Workstation Laptop
### How to Screen Record on a MSI Alpha Laptop
### How to Screen Record on a Alienware Laptop
### How to Screen Record on a Alienware m Series Laptop
### How to Screen Record on a Alienware Area-51m Laptop
### How to Screen Record on a Samsung Notebook Laptop
### How to Screen Record on a Samsung Galaxy Book Laptop
### How to Screen Record on a Samsung Odyssey Laptop
### How to Screen Record on a LG Gram Laptop
### How to Screen Record on a LG Ultra Laptop
### How to Screen Record on a Toshiba Satellite Laptop
### How to Screen Record on a Toshiba Portege Laptop
### How to Screen Record on a Toshiba Tecra Laptop
### How to Screen Record on a Toshiba Dynabook Laptop
### How to Screen Record on a Huawei MateBook Laptop
### How to Screen Record on a Huawei MateBook X Laptop
### How to Screen Record on a Huawei MateBook D Laptop
### How to Screen Record on a Microsoft Surface Book Laptop
### How to Screen Record on a Microsoft Surface Go Laptop
### How to Screen Record on a Sony VAIO Laptop
### How to Screen Record on a Fujitsu Lifebook Laptop
### How to Screen Record on a Fujitsu UH-X Laptop
### How to Screen Record on a Panasonic Toughbook Laptop
### How to Screen Record on a Panasonic Let's Note Laptop
### How to Screen Record on a Google Pixelbook Laptop
### How to Screen Record on a Gigabyte Aero Laptop
### How to Screen Record on a Gigabyte Aorus Laptop
### How to Screen Record on a Clevo Laptop
### How to Screen Record on a Sager Laptop
### How to Screen Record on a Zotac ZBOX Laptop
### How to Screen Record on a Maingear Laptop
### How to Screen Record on a Origin PC Laptop
### How to Screen Record on a CyberPowerPC Laptop
### How to Screen Record on a iBuyPower Laptop
### How to Screen Record on a Velocity Micro Laptop
### How to Screen Record on a Falcon Northwest Laptop
### How to Screen Record on a Puget Systems Laptop
### How to Screen Record on a Aftershock Laptop
### How to Screen Record on a XMG Laptop
### How to Screen Record on a Schenker Laptop
### How to Screen Record on a Eurocom Laptop
### How to Screen Record on a Eluktronics Laptop
### How to Screen Record on a Windows 10 Laptop
### How to Screen Record on a Windows 11 Laptop
### How to Screen Record on a Windows 8 Laptop
### How to Screen Record on a Windows 7 Laptop
### How to Screen Record on a Windows Server Laptop
### How to Screen Record on a iMac Laptop
### How to Screen Record on a Macbook Pro Laptop
### How to Screen Record on a Macbook Air Laptop
### How to Screen Record on a Samsung Laptop
### How to Screen Record on an Acer laptop
### How to Screen Record on a Dell Laptop
### How to Screen Record on Lenovo Laptops
/$
$ /$ $
[MEDIA] [img alt='' src='data:image/svg+xml,<svg display="block" role="presentation" viewBox="0 0 13 14" xmlns="http://www.w3.org/2000/svg"><path'] -> https://twitter.com/TellaHQ
/$
Features
$
[LINK] Recorder  ->  https://www.tella.tv/recorder
/$
$
[LINK] Editor  ->  https://www.tella.tv/editor
/$
$
[LINK] Sharing  ->  https://www.tella.tv/sharing
/$
$
[LINK] Analytics  ->  https://www.tella.tv/video-analytics
/$
$
[LINK] See all  ->  https://www.tella.tv/features
/$
Apps
$
[LINK] macOS app  ->  https://www.tella.tv/mac
/$
$
[LINK] Windows app  ->  https://www.tella.tv/windows
/$
$
[LINK] Chrome extension  ->  https://www.tella.tv/chrome
/$
Tella for
$
[LINK] Teams  ->  https://www.tella.tv/teams
/$
$
[LINK] Education  ->  https://www.tella.tv/for-education
/$
$
[LINK] Non-profit  ->  https://www.tella.tv/for-nonprofit
/$
$
[LINK] See all  ->  https://www.tella.tv/solutions
/$
Resources
$
[LINK] Help Center  ->  https://tella.com/help
/$
$
[LINK] Blog  ->  https://www.tella.tv/blog
/$
$
[LINK] Community  ->  https://community.tella.tv/
/$
$
[LINK] See all  ->  https://www.tella.tv/resources
/$
$
[LINK] Company  ->  https://www.linkedin.com/company/tellahq/
/$
$
[LINK] Jobs  ->  https://www.tella.tv/careers
/$
$
[LINK] Affiliates  ->  https://www.tella.tv/affiliate-program
/$
$
[LINK] Contact  ->  https://www.tella.tv/contact
/$
$
[LINK] Status  ->  ./contact
/$
© 2026 Tella HQ Inc.
$ $
[LINK] DPA  ->  ./legal/data-processing-agreement
/$
/$ $ $
[LINK] Terms of Service  ->  ./legal/terms-of-service
/$
/$ $ $
[LINK] Privacy Policy  ->  ./legal/privacy-policy
/$
/$ $
[LINK] LLMs  ->  https://www.tella.tv/llms.txt
/$
$ /$ $
[MEDIA] [img alt='' src='data:image/svg+xml,<svg display="block" role="presentation" viewBox="0 0 13 14" xmlns="http://www.w3.org/2000/svg"><path'] -> https://twitter.com/TellaHQ
/$
Features
$
[LINK] Recorder  ->  https://www.tella.tv/recorder
/$
$
[LINK] Editor  ->  https://www.tella.tv/editor
/$
$
[LINK] Sharing  ->  https://www.tella.tv/sharing
/$
$
[LINK] Analytics  ->  https://www.tella.tv/video-analytics
/$
$
[LINK] See all  ->  https://www.tella.tv/features
/$
Apps
$
[LINK] macOS app  ->  https://www.tella.tv/mac
/$
$
[LINK] Windows app  ->  https://www.tella.tv/windows
/$
$
[LINK] Chrome extension  ->  https://www.tella.tv/chrome
/$
Tella for
$
[LINK] Teams  ->  https://www.tella.tv/teams
/$
$
[LINK] Education  ->  https://www.tella.tv/for-education
/$
$
[LINK] Non-profit  ->  https://www.tella.tv/for-nonprofit
/$
$
[LINK] See all  ->  https://www.tella.tv/solutions
/$
Resources
$
[LINK] Help Center  ->  https://tella.com/help
/$
$
[LINK] Blog  ->  https://www.tella.tv/blog
/$
$
[LINK] Community  ->  https://community.tella.tv/
/$
$
[LINK] See all  ->  https://www.tella.tv/resources
/$
$
[LINK] Company  ->  https://www.linkedin.com/company/tellahq/
/$
$
[LINK] Jobs  ->  https://www.tella.tv/careers
/$
$
[LINK] Affiliates  ->  https://www.tella.tv/affiliate-program
/$
$
[LINK] Contact  ->  https://www.tella.tv/contact
/$
$
[LINK] Status  ->  ./contact
/$
© 2026 Tella HQ Inc.
$ $
[LINK] DPA  ->  ./legal/data-processing-agreement
/$
/$ $ $
[LINK] Terms of Service  ->  ./legal/terms-of-service
/$
/$ $ $
[LINK] Privacy Policy  ->  ./legal/privacy-policy
/$
/$ $
[LINK] LLMs  ->  https://www.tella.tv/llms.txt
/$
$ /$ $
[MEDIA] [img alt='' src='data:image/svg+xml,<svg display="block" role="presentation" viewBox="0 0 13 14" xmlns="http://www.w3.org/2000/svg"><path'] -> https://twitter.com/TellaHQ
/$
Features
$
[LINK] Recorder  ->  https://www.tella.tv/recorder
/$
$
[LINK] Editor  ->  https://www.tella.tv/editor
/$
$
[LINK] Sharing  ->  https://www.tella.tv/sharing
/$
$
[LINK] Analytics  ->  https://www.tella.tv/video-analytics
/$
$
[LINK] See all  ->  https://www.tella.tv/features
/$
Apps
$
[LINK] macOS app  ->  https://www.tella.tv/mac
/$
$
[LINK] Windows app  ->  https://www.tella.tv/windows
/$
$
[LINK] Chrome extension  ->  https://www.tella.tv/chrome
/$
Tella for
$
[LINK] Teams  ->  https://www.tella.tv/teams
/$
$
[LINK] Education  ->  https://www.tella.tv/for-education
/$
$
[LINK] Non-profit  ->  https://www.tella.tv/for-nonprofit
/$
$
[LINK] See all  ->  https://www.tella.tv/solutions
/$
Resources
$
[LINK] Help Center  ->  https://tella.com/help
/$
$
[LINK] Blog  ->  https://www.tella.tv/blog
/$
$
[LINK] Community  ->  https://community.tella.tv/
/$
$
[LINK] See all  ->  https://www.tella.tv/resources
/$
$ $
[LINK] DPA  ->  ./legal/data-processing-agreement
/$
/$ $ $
[LINK] Terms of service  ->  ./legal/terms-of-service
/$
/$ $ $
[LINK] Privacy policy  ->  ./legal/privacy-policy
/$
/$ $
[LINK] LLMs  ->  https://www.tella.tv/llms.txt
/$
$
[LINK] Company  ->  https://www.linkedin.com/company/tellahq/
/$
$
[LINK] Jobs  ->  https://www.tella.tv/careers
/$
$
[LINK] Affiliates  ->  https://www.tella.tv/affiliate-program
/$
$
[LINK] Contact  ->  https://www.tella.tv/contact
/$
$
[LINK] Status  ->  ./contact
/$
© 2026 Tella HQ Inc.
/$
Start of bodyEnd End of bodyEnd
```

---

## Examples hub

**URL:** https://www.tella.com/examples

```
META title: The Tella Video Library
META description: Examples, ideas and templates of videos made by Tella users.
META og:title: The Tella Video Library
META og:description: Examples, ideas and templates of videos made by Tella users.
```

```
/$
# Tella Video Library
Find inspiration for your next video. Browse dozens of examples made by Tella users. New videos added weekly.
$
[LINK] All videos  ->  ./examples#categories
/$ $
[LINK] Jump to categories  ->  ./examples#categories
/$
$ $
[LINK] Create branded videos with Tella Premium  ->  ./examples/create-branded-videos-with-tella-premium
/$ $
[LINK] How to save 1 hour in writing your prospecting email using AI  ->  ./examples/how-to-save-1-hour-in-writing-your-prospecting-email-using-ai
/$ $
[LINK] Eden plays dice versa  ->  ./examples/eden-plays-dice-versa
/$ $
[LINK] Building an AI system to replace a team of researchers  ->  ./examples/building-an-ai-system-to-replace-a-team-of-researchers
/$ $
[LINK] Discover Fresh Stock Photography with Lummi  ->  ./examples/discover-fresh-stock-photography-with-lummi
/$ $
[LINK] How to create a website with Wix for free  ->  ./examples/how-to-create-a-website-with-wix-for-free
/$ $
[LINK] New Auto-Dismiss feature for Success Messages in Oracle APEX 24.1  ->  ./examples/new-auto-dismiss-feature-for-success-messages-in-oracle-apex-241
/$ $
[LINK] Easy trick I use to spot AI comments  ->  ./examples/easy-trick-i-use-to-spot-ai-comments
/$ $
[LINK] Identify Your Website Visitors with Snitcher, Apollo and RB2B  ->  ./examples/identify-your-website-visitors-with-snitcher-apollo-and-rb2b
/$ $
[LINK] Exploring our AI project  ->  ./examples/exploring-our-ai-project
/$ $
[LINK] A little preview of our plugin teardown series  ->  ./examples/a-little-preview-of-our-plugin-teardown-series
/$ $
[LINK] Chrome extensions that drive 60% of my daily success  ->  ./examples/chrome-extensions-that-drive-60-of-my-daily-success
/$ $
[LINK] Recurring booking types explained for Petboost  ->  ./examples/recurring-booking-types-explained-for-petboost
/$ $
[LINK] The new Reschedule Screen  ->  ./examples/the-new-reschedule-screen
/$ $
[LINK] Automating project and task completion in Notion  ->  ./examples/automating-project-and-task-completion-in-notion
/$ $
[LINK] Master AI skills for SDRs  ->  ./examples/master-ai-skills-for-sdrs
/$ $
[LINK] MagicBrief's Copilot in action  ->  ./examples/magicbriefs-copilot-in-action
/$ $
[LINK] Search & Filter Preview #2  ->  ./examples/search--filter-preview-2
/$ $
/$
Browse by category
$ $
[LINK] Product Demo videos  ->  ./examples/demo-video
/$
/$ $ $
[LINK] Explainer videos  ->  ./examples/explainer-video
/$
/$ $ $
[LINK] Design videos  ->  ./examples/design-video
/$
/$ $ $
[LINK] SaaS videos  ->  ./examples/saas-video
/$
/$ $ $
[LINK] B2C videos  ->  ./examples/b2c-video
/$
/$ $ $
[LINK] B2B videos  ->  ./examples/b2b-video
/$
/$ $ $
[LINK] SEO videos  ->  ./examples/seo-video
/$
/$ $ $
[LINK] LinkedIn videos  ->  ./examples/linkedin-video
/$
/$ $ $
[LINK] Sales videos  ->  ./examples/sales-video
/$
/$ $ $
[LINK] Landscape videos  ->  ./examples/landscape-video
/$
/$ $ $
[LINK] Vertical videos  ->  ./examples/vertical-video
/$
/$ $ $
[LINK] Short videos  ->  ./examples/short-video
/$
/$ $ $
[LINK] Long videos  ->  ./examples/long-video
/$
/$ $ $
[LINK] Educational videos  ->  ./examples/educational-video
/$
/$ $ $
[LINK] Jump Cut videos  ->  ./examples/jump-cut-video
/$
/$ $ $
[LINK] Transition videos  ->  ./examples/transition-video
/$
/$ $ $
[LINK] Zoom videos  ->  ./examples/zoom-video
/$
/$ $ $
[LINK] Talking Head videos  ->  ./examples/talking-head-video
/$
/$ $ $
[LINK] Twitter videos  ->  ./examples/twitter-videos
/$
/$ $ $
[LINK] YouTube videos  ->  ./examples/youtube-videos
/$
/$ $ $
[LINK] Square videos  ->  ./
/$
/$ $ $
[LINK] Figma videos  ->  ./examples/figma-videos
/$
/$ $ $
[LINK] Notion videos  ->  ./examples/notion-videos
/$
## About
Introducing the Tella Library: the best videos made by Tella users, across the web.
Whether you're looking for a product demo example, Twitter video templates or just ideas for your next explainer video, this is the spot to find it.
And if you record a sweet-looking video and share it with us, it might end up here. 💜
— The $
[LINK] Tella  ->  ./
/$ Team
$ /$ $
[MEDIA] [img alt='' src='data:image/svg+xml,<svg display="block" role="presentation" viewBox="0 0 13 14" xmlns="http://www.w3.org/2000/svg"><path'] -> https://twitter.com/TellaHQ
/$
Features
$
[LINK] Recorder  ->  https://www.tella.tv/recorder
/$
$
[LINK] Editor  ->  https://www.tella.tv/editor
/$
$
[LINK] Sharing  ->  https://www.tella.tv/sharing
/$
$
[LINK] Analytics  ->  https://www.tella.tv/video-analytics
/$
$
[LINK] See all  ->  https://www.tella.tv/features
/$
Apps
$
[LINK] macOS app  ->  https://www.tella.tv/mac
/$
$
[LINK] Windows app  ->  https://www.tella.tv/windows
/$
$
[LINK] Chrome extension  ->  https://www.tella.tv/chrome
/$
Tella for
$
[LINK] Teams  ->  https://www.tella.tv/teams
/$
$
[LINK] Education  ->  https://www.tella.tv/for-education
/$
$
[LINK] Non-profit  ->  https://www.tella.tv/for-nonprofit
/$
$
[LINK] See all  ->  https://www.tella.tv/solutions
/$
Resources
$
[LINK] Help Center  ->  https://tella.com/help
/$
$
[LINK] Blog  ->  https://www.tella.tv/blog
/$
$
[LINK] Community  ->  https://community.tella.tv/
/$
$
[LINK] See all  ->  https://www.tella.tv/resources
/$
$
[LINK] Company  ->  https://www.linkedin.com/company/tellahq/
/$
$
[LINK] Jobs  ->  https://www.tella.tv/careers
/$
$
[LINK] Affiliates  ->  https://www.tella.tv/affiliate-program
/$
$
[LINK] Contact  ->  https://www.tella.tv/contact
/$
$
[LINK] Status  ->  ./contact
/$
© 2026 Tella HQ Inc.
$ $
[LINK] DPA  ->  ./legal/data-processing-agreement
/$
/$ $ $
[LINK] Terms of Service  ->  ./legal/terms-of-service
/$
/$ $ $
[LINK] Privacy Policy  ->  ./legal/privacy-policy
/$
/$ $
[LINK] LLMs  ->  https://www.tella.tv/llms.txt
/$
$ /$ $
[MEDIA] [img alt='' src='data:image/svg+xml,<svg display="block" role="presentation" viewBox="0 0 13 14" xmlns="http://www.w3.org/2000/svg"><path'] -> https://twitter.com/TellaHQ
/$
Features
$
[LINK] Recorder  ->  https://www.tella.tv/recorder
/$
$
[LINK] Editor  ->  https://www.tella.tv/editor
/$
$
[LINK] Sharing  ->  https://www.tella.tv/sharing
/$
$
[LINK] Analytics  ->  https://www.tella.tv/video-analytics
/$
$
[LINK] See all  ->  https://www.tella.tv/features
/$
Apps
$
[LINK] macOS app  ->  https://www.tella.tv/mac
/$
$
[LINK] Windows app  ->  https://www.tella.tv/windows
/$
$
[LINK] Chrome extension  ->  https://www.tella.tv/chrome
/$
Tella for
$
[LINK] Teams  ->  https://www.tella.tv/teams
/$
$
[LINK] Education  ->  https://www.tella.tv/for-education
/$
$
[LINK] Non-profit  ->  https://www.tella.tv/for-nonprofit
/$
$
[LINK] See all  ->  https://www.tella.tv/solutions
/$
Resources
$
[LINK] Help Center  ->  https://tella.com/help
/$
$
[LINK] Blog  ->  https://www.tella.tv/blog
/$
$
[LINK] Community  ->  https://community.tella.tv/
/$
$
[LINK] See all  ->  https://www.tella.tv/resources
/$
$
[LINK] Company  ->  https://www.linkedin.com/company/tellahq/
/$
$
[LINK] Jobs  ->  https://www.tella.tv/careers
/$
$
[LINK] Affiliates  ->  https://www.tella.tv/affiliate-program
/$
$
[LINK] Contact  ->  https://www.tella.tv/contact
/$
$
[LINK] Status  ->  ./contact
/$
© 2026 Tella HQ Inc.
$ $
[LINK] DPA  ->  ./legal/data-processing-agreement
/$
/$ $ $
[LINK] Terms of Service  ->  ./legal/terms-of-service
/$
/$ $ $
[LINK] Privacy Policy  ->  ./legal/privacy-policy
/$
/$ $
[LINK] LLMs  ->  https://www.tella.tv/llms.txt
/$
$ /$ $
[MEDIA] [img alt='' src='data:image/svg+xml,<svg display="block" role="presentation" viewBox="0 0 13 14" xmlns="http://www.w3.org/2000/svg"><path'] -> https://twitter.com/TellaHQ
/$
Features
$
[LINK] Recorder  ->  https://www.tella.tv/recorder
/$
$
[LINK] Editor  ->  https://www.tella.tv/editor
/$
$
[LINK] Sharing  ->  https://www.tella.tv/sharing
/$
$
[LINK] Analytics  ->  https://www.tella.tv/video-analytics
/$
$
[LINK] See all  ->  https://www.tella.tv/features
/$
Apps
$
[LINK] macOS app  ->  https://www.tella.tv/mac
/$
$
[LINK] Windows app  ->  https://www.tella.tv/windows
/$
$
[LINK] Chrome extension  ->  https://www.tella.tv/chrome
/$
Tella for
$
[LINK] Teams  ->  https://www.tella.tv/teams
/$
$
[LINK] Education  ->  https://www.tella.tv/for-education
/$
$
[LINK] Non-profit  ->  https://www.tella.tv/for-nonprofit
/$
$
[LINK] See all  ->  https://www.tella.tv/solutions
/$
Resources
$
[LINK] Help Center  ->  https://tella.com/help
/$
$
[LINK] Blog  ->  https://www.tella.tv/blog
/$
$
[LINK] Community  ->  https://community.tella.tv/
/$
$
[LINK] See all  ->  https://www.tella.tv/resources
/$
$ $
[LINK] DPA  ->  ./legal/data-processing-agreement
/$
/$ $ $
[LINK] Terms of service  ->  ./legal/terms-of-service
/$
/$ $ $
[LINK] Privacy policy  ->  ./legal/privacy-policy
/$
/$ $
[LINK] LLMs  ->  https://www.tella.tv/llms.txt
/$
$
[LINK] Company  ->  https://www.linkedin.com/company/tellahq/
/$
$
[LINK] Jobs  ->  https://www.tella.tv/careers
/$
$
[LINK] Affiliates  ->  https://www.tella.tv/affiliate-program
/$
$
[LINK] Contact  ->  https://www.tella.tv/contact
/$
$
[LINK] Status  ->  ./contact
/$
© 2026 Tella HQ Inc.
/$
Start of bodyEnd End of bodyEnd
```

---

## Wall of Love

**URL:** https://www.tella.com/wall-of-love

```
META title: Tella — Wall of Love
META description: We could toot our horn, but customers do it for us.
META og:title: Tella — Wall of Love
META og:description: We could toot our horn, but customers do it for us.
```

```
/$
# Customer Love
## 🥰 A whole wall of it 🥰
All
Online Course
Product Demo
Tutorial
Loom
YouTube
$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/688Eh9PtIW8FyDbcf5H3QvtePBA.jpeg?width=400&height=400']
Zack Swire
@swire
$ /$
If you're a Coach or a Creator, and you'd like to create better videos quickly, check out $
[LINK] @TellaHQ  ->  https://twitter.com/TellaHQ
/$
I switched from Loom & I'm not looking back 🙌
/$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/B14xyvywVCK3F2McxEUBvZtI.jpeg?width=800&height=800']
Alberto Di Risio
albertodirisio
$ /$
First I downgraded Loom to the free plan. Then I stopped using it entirely.
What am I using now?
This thing called $
[LINK] Tella  ->  https://www.tella.tv/
/$ 🎉
After trying it for half an hour I bought a yearly license, and I really really like it, so much that I shot this video.
[MEDIA] [video src='https://framerusercontent.com/assets/pOS9AXHZkQKrfhwK9PalIe6dauo.mp4' poster='']
/$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/6ErQLC5W3hhZTsrNmPE2qUInJE.jpg?width=300&height=300']
Raffaele Gaito
I love $
[LINK] Tella  ->  https://www.tella.tv/
/$ , it's a tool that has incredibly sped up my content creation speed. If I'm growing quickly on YouTube, I owe it also to Tella.
/$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/ZaXOEdgyeqXL28YTnr5n7pS0OeI.jpeg?width=400&height=400']
Victor
@victoruxui
$ /$
@TellaHQ is the best!
/$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/Hce1KqVRXH2E5YJXBc62AX1U6mQ.jpeg?width=333&height=333']
Jordan Godbey
@jordangodbey
$ /$
Loving how easy it is to record my course on $
[LINK] Tella  ->  https://www.tella.tv/
/$ .
Makes it look super cool too when switching between camera and screen share.
$
[MEDIA] [img alt='' src='https://framerusercontent.com/images/vHHRXzZ8G9nnTEJlSTVb7dOziqQ.jpeg?width=600&height=338'] -> https://twitter.com/jordangodbey/status/1581408687071334400
/$
/$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/YL0xsskeGT17SuZkKPCvpk7Ddg.jpeg?width=400&height=400']
Luca Restagno
@ikoichi
$ /$
Anyway, I used $
[LINK] @TellaHQ  ->  https://twitter.com/TellaHQ
/$ to record the video.
And it's an amazing product 🤩
I'm really impressed by the video composition and the final result.
Brilliant 👌
/$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/50LxwQZWwYb1GSW8NieWn1OE0.jpeg?width=800&height=800']
Lukas Herterich
$
[LINK] Tella  ->  https://www.tella.tv/
/$ is super easy to use — with just two clicks I can start recording. It’s great for creating videos that help the team understand my work.
/$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/r5BRfhG49vqh8JZSzSVI8EnJ2k.jpg?width=400&height=400']
Justin Moore
@justinmooretfam
$ /$
I just re-recorded my entire course in $
[LINK] @TellaHQ  ->  https://twitter.com/TellaHQ
/$ and holy cow their new multi-layout views and zoom features are soooo sick 😍
/$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/MojlcylOqVppDs3aMqled981tU.jpeg?width=400&height=400']
Connor Finlayson
@FinlaysonConnor
$ /$
Just a little $
[LINK] @TellaHQ  ->  https://twitter.com/TellaHQ
/$ appreciation tweet. Tella has improved my content creation workflows significantly. Highly recommend.
$
[MEDIA] [img alt='' src='https://framerusercontent.com/images/1NkA5NlEM2rjCewI3wgT5EAGrbA.png?width=1200&height=633'] -> https://twitter.com/FinlaysonConnor/status/1593371845214052353
/$
/$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/2mjXOJKuohV9EjE6yiTuC5mqI.jpeg?width=675&height=675']
Shubham Sharma
$
[LINK] Tella  ->  https://www.tella.tv/
/$ is an essential part of my content creation toolkit — I can't work without it.
/$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/3NJyV2e9fYQBxrkzKsNVnF9vhmI.jpg?width=400&height=400']
Stuart Lansdale
@StuJLans
$ /$
Created my first video with the new updates from $
[LINK] @TellaHQ  ->  https://twitter.com/TellaHQ
/$ being able to change layouts on the fly. Super slick UX, love it!
/$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/BtKdJTzFpEoJnWIwry978SEIQ.jpg?width=400&height=400']
Dan Kulkov
@DanKulkov
$ /$
$
[LINK] @TellaHQ  ->  https://twitter.com/TellaHQ
/$ all day long!
/$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/xrhsesMLPtApk5gqkLbUuFKnA.png?width=512&height=512']
Ken Yarmosh
kenyarmosh
$ /$
If you're producing video content AND not using $
[LINK] Tella  ->  https://www.tella.tv/
/$ , you're wasting time. I equally want people to discover it and don't... because it's that much of a level-up.
/$ /$
$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/zcOMnRPisSv7rt0vUl8OhpGVmU8.jpeg?width=281&height=281']
Alfie
@gamrnutrition
$ /$
$
[LINK] @TellaHQ  ->  https://twitter.com/TellaHQ
/$ Is brilliant, no more Loom for me 😬
/$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/EMFOd31ZSlQZRrJDSi4mzonlo.jpeg?width=400&height=400']
Chi Señires
@ChiSenires
$ /$
✨ $
[LINK] @TellaHQ  ->  https://twitter.com/TellaHQ
/$ really is so useful and intuitive. I love the quirky colors too 😆 Might just use it as well for personal recordings :)))
/$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/vWp3gKkK68mePjVuT7I4wK9gXg.jpeg?width=400&height=400']
James Devonport
@jamesdevonport
$ /$
Thank you, love $
[LINK] @TellaHQ  ->  https://twitter.com/TellaHQ
/$ for producing all my help + tutorial videos 💜
/$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/ZPFWVz5iXLUOm3QgC66kg4NxQ30.jpeg?width=400&height=400']
Dan Rowden
@dr
$ /$
Wow $
[LINK] @TellaHQ  ->  https://twitter.com/TellaHQ
/$ is good ⚡️
[MEDIA] [video src='https://framerusercontent.com/assets/4fWgPH7YJLASmrFJXjsBjzb6wuY.mp4' poster='']
/$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/Y9stNCmCgju1PW4P2VKfoBK4Q.jpeg?width=800&height=800']
Annie Hwang
The customisation in $
[LINK] Tella  ->  https://www.tella.tv/
/$ is awesome. My product demos always look super fun and match Jemi's brand.
/$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/N4NgdRImFNTAYSobmVTKVyb4vys.png?width=400&height=400']
Max Haining 💯
@HainingMax
$ /$
$
[LINK] @TellaHQ  ->  https://twitter.com/TellaHQ
/$
Like Loom, but better.
Perfect for...
- Sharing team updates
- Product launches / demos
- Creating outbound sales content
- Teaching your team
/$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/Qh9VsRKfvO9HwGpy24f2XjHjY.jpeg?width=400&height=400']
Tom Critchlow
@tomcritchlow
$ /$
Wrapping up day 1 of video shooting for the next course and just so much <3 for $
[LINK] @TellaHQ  ->  https://twitter.com/TellaHQ
/$
- Impeccable and speedy customer support (even on a Sunday!)
- Great auto captions (recognizing words like Marriott and URL!)
- Putting great video production within reach (in browser!)
/$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/2AYK7RNT9iDUvPb0uzU0yKijDw.jpeg?width=800&height=800']
Jay Clouse
Remarkable videos at high production speed — that's what I get from $
[LINK] Tella  ->  https://www.tella.tv/
/$ .
/$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/rVda5D9nR0p1WgDyDru4hQQyEg8.jpeg?width=800&height=800']
Daniel Bennett
videoforentrepreneurs
$ /$
I recommend $
[LINK] Tella  ->  https://www.tella.tv/
/$ to all of my clients and students! $
[LINK] Grant S.  ->  https://www.linkedin.com/in/ACoAABJJViEBj51uA2vjuQb8e51NVDDstDYlsAw
/$ and the team have been releasing some banger updates throughout 2023 and this upcoming one will change the game for anyone sharing their screen on video!
/$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/uXX7dVnNWrFv5aRjEuFRdCuRxpk.png?width=400&height=400']
Pranav Shikarpur
@snpranav
$ /$
$
[LINK] @TellaHQ  ->  https://twitter.com/TellaHQ
/$ is so much better than @loom when you look at the amount of flexibility in the edit panel. The best part, you don't need to install any software or extension.
/$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/i2LokVFy5tHUEYh686lF4RRRAY.png?width=400&height=400']
Matt
@mattdotroberts
$ /$
Loom with bells. Thanks for the hook up @nocodefounders
/$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/tjmtGfBi6yjVmhqy5ZLuzQTm6E.png?width=117&height=114']
Mona
@simondela
$ /$
One more vote for $
[LINK] @TellaHQ  ->  https://twitter.com/TellaHQ
/$ ! Have been using loom for 3 years now and Tella just kicks them out of the market imo
/$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/nE0096v11AXwg8NVHaFIbVaJ66Q.jpeg?width=800&height=800']
Taylor Palmer
$
[LINK] Tella  ->  https://www.tella.tv/
/$ 's clips feature is one of those things I didn't know I needed. It makes it super easy to record a dynamic presentation.
/$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/64FW2f03YxmX7qiS7QezpeGu4.png?width=320&height=320']
Laura Evans-Hill
@EvansNifty
$ /$
A HUGGGGEEEE shout out to $
[LINK] @TellaHQ  ->  https://twitter.com/TellaHQ
/$ & @RealAntipreneur for putting me onto them - you have just levelled up my client, course and content video game in 2 minutes.
$
[MEDIA] [img alt='' src='https://framerusercontent.com/images/6QGTS6HX7QVZ3YLwq8xwxJlLBFE.png?width=600&height=339'] -> https://twitter.com/EvansNifty/status/1596187033856512000
/$
/$ /$
$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/VA5C0bceopw0oYN50h8gv6aP4.jpeg?width=800&height=800']
Ben Barrett-Forrest
I was up and running with $
[LINK] Tella  ->  https://www.tella.tv/
/$ in literally 2 minutes. I love how simple it is to record tutorials. Would highly recommend!
/$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/CgcgsYZhqHDIikpyOTQoutkLPM.png?width=400&height=400']
Mike Futia
@mikefutia
$ /$
The best new tool for recording:
- Course videos
- Webinars
- 1-on-1 feedback
- Or ANY type of video
Is $
[LINK] Tella.tv  ->  https://www.tella.tv/
/$
It blows Loom out of the water.
/$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/MkF6kIsOTqaahIQbedhHEcGmM.jpeg?width=800&height=800']
Martin Cregut
martin-cregut
$ /$
$
[LINK] Tella  ->  https://www.tella.tv/
/$ c'est Loom en 100x plus intuitif, 100x plus beau et 100x plus vaste.
[MEDIA] [img alt='' src='https://framerusercontent.com/images/30ohumyOJU8UXNAtjwFM6BLa5i8.png?width=800&height=420']
/$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/vxyn3f6fFkpehG3rhwhKArRd0Gs.jpg?width=400&height=400']
Bug Artisan
LeBugArtisan
$ /$
Yesterday I started using $
[LINK] @TellaHQ  ->  https://twitter.com/TellaHQ
/$ and 😱
It's so easy to use! I'm definitely a video editing noob, I rarely/never do it.
/$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/RnykwM4SXBO1vyjVxDQMmeYic88.png?width=512&height=512']
Elizabeth Lin
elizabethylin
$ /$
One of my favorite things about $
[LINK] Tella  ->  https://www.tella.tv/
/$ is all the options for layouts. All the videos are automatically recorded for both vertical and horizontal sizing!
🥰 Anyway, I highly recommend checking it out if you're an educator or content creator
$
[MEDIA] [img alt='' src='https://framerusercontent.com/images/aEwW5XPuOzJSRyTBgvaTvVLqUIw.jpg?width=786&height=486'] -> https://www.linkedin.com/posts/elizabethylin_over-the-last-week-i-re-recorded-some-of-activity-7123725060460195841-Dnni?utm_source=share&utm_medium=member_desktop
/$
/$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/ApP0ZpoLLHFrSl7NiOned4V2Tm8.jpg?width=400&height=400']
Dave Foy
@MrDaveFoy
$ /$
I've dabbled with $
[LINK] @TellaHQ  ->  https://twitter.com/TellaHQ
/$ . Always nice for making quick videos.
But it just got *really* useful for making engaging tutorials.
Multi-layout allows you to switch scenes in the edit, like you would in ScreenFlow or Final Cut Pro etc.
/$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/MPxfhtIJqaIZhtRBO7nKkM3SH0Q.jpg?width=400&height=400']
Andre
@andreqve
$ /$
Awesome tools $
[LINK] @TellaHQ  ->  https://twitter.com/TellaHQ
/$ 🤜🤛
[MEDIA] [video src='https://framerusercontent.com/assets/0AdKzRSMifrWrIOPGwj8chi5l4.mp4' poster='']
/$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/XEZ4GE0sSEV6It6vVJ5whTgRk.jpg?width=400&height=400']
Triz
@bodegalaabs
$ /$
OMG... Canva is not the best for video recording 100% I recommend you use $
[LINK] @TellaHQ  ->  https://twitter.com/TellaHQ
/$ .
Record from a Chrome ext or the app. Multi-video. Zoom in/out. Adapt layouts. Automatically generates .srt subtitles. Embed videos in Notion... Super easy, fast, lighted
/$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/bcAd3eXWbynLljRRE4fGGWP1s4.jpeg?width=800&height=800']
Marly Jay
marlyjay
$ /$
Yea, loom is cool but have you tried $
[LINK] Tella  ->  https://www.tella.tv/
/$ ?! #LOVE! I'm a nerd for a great interface and user experience. 🤓
/$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/qoyyZqiSOZd9dnrA7NuSgn8UcGY.jpeg?width=470&height=470']
Josh Haynam
jhaynam
$ /$
YouTube videos are the new blog posts, but without proper tooling making videos can be cumbersome to the point where it's ROI negative. That's why we're super happy to have found $
[LINK] Tella  ->  https://www.tella.tv/
/$ where it's easy to make videos.
/$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/SDw1uyPCEtBYQ2uVgD7mEZRlVY.png?width=512&height=512']
Antoine Sudan
$
[LINK] Tella  ->  https://www.tella.tv/
/$ has transformed the way we sell. The ease of creating personalized demos on-the-fly is a game-changer — it's a joy to use. I can't imagine my sales workflow without it!
/$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/xdvZyLvXaAc7Q0UiClZ5Ivjo0k.png?width=400&height=400']
Georgy Alaverdyan
@GeorgyDesign
$ /$
If you want an easy process + jump start the whole thing extra fast, then I highly recommend $
[LINK] @TellaHQ  ->  https://twitter.com/TellaHQ
/$ — Grant, the founder, makes great videos himself. His team launched a video course for makes even!
/$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/1WmapHt1HprDEsvktSQ0ZjTck.jpg?width=400&height=400']
Rohan Rajpal
@rohanrajpal98
$ /$
Have almost stopped using @loom for product demos after subscribing to $
[LINK] @TellaHQ  ->  https://twitter.com/TellaHQ
/$
The zoom feature is so DAMN GOOD
/$ /$
$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/688Eh9PtIW8FyDbcf5H3QvtePBA.jpeg?width=400&height=400']
Zack Swire
@swire
$ /$
If you're a Coach or a Creator, and you'd like to create better videos quickly, check out $
[LINK] @TellaHQ  ->  https://twitter.com/TellaHQ
/$
I switched from Loom & I'm not looking back 🙌
/$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/B14xyvywVCK3F2McxEUBvZtI.jpeg?width=800&height=800']
Alberto Di Risio
albertodirisio
$ /$
First I downgraded Loom to the free plan. Then I stopped using it entirely.
What am I using now?
This thing called $
[LINK] Tella  ->  https://www.tella.tv/
/$ 🎉
After trying it for half an hour I bought a yearly license, and I really really like it, so much that I shot this video.
[MEDIA] [video src='https://framerusercontent.com/assets/pOS9AXHZkQKrfhwK9PalIe6dauo.mp4' poster='']
/$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/6ErQLC5W3hhZTsrNmPE2qUInJE.jpg?width=300&height=300']
Raffaele Gaito
I love $
[LINK] Tella  ->  https://www.tella.tv/
/$ , it's a tool that has incredibly sped up my content creation speed. If I'm growing quickly on YouTube, I owe it also to Tella.
/$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/ZaXOEdgyeqXL28YTnr5n7pS0OeI.jpeg?width=400&height=400']
Victor
@victoruxui
$ /$
@TellaHQ is the best!
/$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/Hce1KqVRXH2E5YJXBc62AX1U6mQ.jpeg?width=333&height=333']
Jordan Godbey
@jordangodbey
$ /$
Loving how easy it is to record my course on $
[LINK] Tella  ->  https://www.tella.tv/
/$ .
Makes it look super cool too when switching between camera and screen share.
$
[MEDIA] [img alt='' src='https://framerusercontent.com/images/vHHRXzZ8G9nnTEJlSTVb7dOziqQ.jpeg?width=600&height=338'] -> https://twitter.com/jordangodbey/status/1581408687071334400
/$
/$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/YL0xsskeGT17SuZkKPCvpk7Ddg.jpeg?width=400&height=400']
Luca Restagno
@ikoichi
$ /$
Anyway, I used $
[LINK] @TellaHQ  ->  https://twitter.com/TellaHQ
/$ to record the video.
And it's an amazing product 🤩
I'm really impressed by the video composition and the final result.
Brilliant 👌
/$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/50LxwQZWwYb1GSW8NieWn1OE0.jpeg?width=800&height=800']
Lukas Herterich
$
[LINK] Tella  ->  https://www.tella.tv/
/$ is super easy to use — with just two clicks I can start recording. It’s great for creating videos that help the team understand my work.
/$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/r5BRfhG49vqh8JZSzSVI8EnJ2k.jpg?width=400&height=400']
Justin Moore
@justinmooretfam
$ /$
I just re-recorded my entire course in $
[LINK] @TellaHQ  ->  https://twitter.com/TellaHQ
/$ and holy cow their new multi-layout views and zoom features are soooo sick 😍
/$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/MojlcylOqVppDs3aMqled981tU.jpeg?width=400&height=400']
Connor Finlayson
@FinlaysonConnor
$ /$
Just a little $
[LINK] @TellaHQ  ->  https://twitter.com/TellaHQ
/$ appreciation tweet. Tella has improved my content creation workflows significantly. Highly recommend.
$
[MEDIA] [img alt='' src='https://framerusercontent.com/images/1NkA5NlEM2rjCewI3wgT5EAGrbA.png?width=1200&height=633'] -> https://twitter.com/FinlaysonConnor/status/1593371845214052353
/$
/$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/2mjXOJKuohV9EjE6yiTuC5mqI.jpeg?width=675&height=675']
Shubham Sharma
$
[LINK] Tella  ->  https://www.tella.tv/
/$ is an essential part of my content creation toolkit — I can't work without it.
/$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/3NJyV2e9fYQBxrkzKsNVnF9vhmI.jpg?width=400&height=400']
Stuart Lansdale
@StuJLans
$ /$
Created my first video with the new updates from $
[LINK] @TellaHQ  ->  https://twitter.com/TellaHQ
/$ being able to change layouts on the fly. Super slick UX, love it!
/$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/BtKdJTzFpEoJnWIwry978SEIQ.jpg?width=400&height=400']
Dan Kulkov
@DanKulkov
$ /$
$
[LINK] @TellaHQ  ->  https://twitter.com/TellaHQ
/$ all day long!
/$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/xrhsesMLPtApk5gqkLbUuFKnA.png?width=512&height=512']
Ken Yarmosh
kenyarmosh
$ /$
If you're producing video content AND not using $
[LINK] Tella  ->  https://www.tella.tv/
/$ , you're wasting time. I equally want people to discover it and don't... because it's that much of a level-up.
/$ /$
$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/zcOMnRPisSv7rt0vUl8OhpGVmU8.jpeg?width=281&height=281']
Alfie
@gamrnutrition
$ /$
$
[LINK] @TellaHQ  ->  https://twitter.com/TellaHQ
/$ Is brilliant, no more Loom for me 😬
/$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/EMFOd31ZSlQZRrJDSi4mzonlo.jpeg?width=400&height=400']
Chi Señires
@ChiSenires
$ /$
✨ $
[LINK] @TellaHQ  ->  https://twitter.com/TellaHQ
/$ really is so useful and intuitive. I love the quirky colors too 😆 Might just use it as well for personal recordings :)))
/$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/vWp3gKkK68mePjVuT7I4wK9gXg.jpeg?width=400&height=400']
James Devonport
@jamesdevonport
$ /$
Thank you, love $
[LINK] @TellaHQ  ->  https://twitter.com/TellaHQ
/$ for producing all my help + tutorial videos 💜
/$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/ZPFWVz5iXLUOm3QgC66kg4NxQ30.jpeg?width=400&height=400']
Dan Rowden
@dr
$ /$
Wow $
[LINK] @TellaHQ  ->  https://twitter.com/TellaHQ
/$ is good ⚡️
[MEDIA] [video src='https://framerusercontent.com/assets/4fWgPH7YJLASmrFJXjsBjzb6wuY.mp4' poster='']
/$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/Y9stNCmCgju1PW4P2VKfoBK4Q.jpeg?width=800&height=800']
Annie Hwang
The customisation in $
[LINK] Tella  ->  https://www.tella.tv/
/$ is awesome. My product demos always look super fun and match Jemi's brand.
/$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/N4NgdRImFNTAYSobmVTKVyb4vys.png?width=400&height=400']
Max Haining 💯
@HainingMax
$ /$
$
[LINK] @TellaHQ  ->  https://twitter.com/TellaHQ
/$
Like Loom, but better.
Perfect for...
- Sharing team updates
- Product launches / demos
- Creating outbound sales content
- Teaching your team
/$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/Qh9VsRKfvO9HwGpy24f2XjHjY.jpeg?width=400&height=400']
Tom Critchlow
@tomcritchlow
$ /$
Wrapping up day 1 of video shooting for the next course and just so much <3 for $
[LINK] @TellaHQ  ->  https://twitter.com/TellaHQ
/$
- Impeccable and speedy customer support (even on a Sunday!)
- Great auto captions (recognizing words like Marriott and URL!)
- Putting great video production within reach (in browser!)
/$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/2AYK7RNT9iDUvPb0uzU0yKijDw.jpeg?width=800&height=800']
Jay Clouse
Remarkable videos at high production speed — that's what I get from $
[LINK] Tella  ->  https://www.tella.tv/
/$ .
/$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/rVda5D9nR0p1WgDyDru4hQQyEg8.jpeg?width=800&height=800']
Daniel Bennett
videoforentrepreneurs
$ /$
I recommend $
[LINK] Tella  ->  https://www.tella.tv/
/$ to all of my clients and students! $
[LINK] Grant S.  ->  https://www.linkedin.com/in/ACoAABJJViEBj51uA2vjuQb8e51NVDDstDYlsAw
/$ and the team have been releasing some banger updates throughout 2023 and this upcoming one will change the game for anyone sharing their screen on video!
/$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/uXX7dVnNWrFv5aRjEuFRdCuRxpk.png?width=400&height=400']
Pranav Shikarpur
@snpranav
$ /$
$
[LINK] @TellaHQ  ->  https://twitter.com/TellaHQ
/$ is so much better than @loom when you look at the amount of flexibility in the edit panel. The best part, you don't need to install any software or extension.
/$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/i2LokVFy5tHUEYh686lF4RRRAY.png?width=400&height=400']
Matt
@mattdotroberts
$ /$
Loom with bells. Thanks for the hook up @nocodefounders
/$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/tjmtGfBi6yjVmhqy5ZLuzQTm6E.png?width=117&height=114']
Mona
@simondela
$ /$
One more vote for $
[LINK] @TellaHQ  ->  https://twitter.com/TellaHQ
/$ ! Have been using loom for 3 years now and Tella just kicks them out of the market imo
/$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/nE0096v11AXwg8NVHaFIbVaJ66Q.jpeg?width=800&height=800']
Taylor Palmer
$
[LINK] Tella  ->  https://www.tella.tv/
/$ 's clips feature is one of those things I didn't know I needed. It makes it super easy to record a dynamic presentation.
/$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/64FW2f03YxmX7qiS7QezpeGu4.png?width=320&height=320']
Laura Evans-Hill
@EvansNifty
$ /$
A HUGGGGEEEE shout out to $
[LINK] @TellaHQ  ->  https://twitter.com/TellaHQ
/$ & @RealAntipreneur for putting me onto them - you have just levelled up my client, course and content video game in 2 minutes.
$
[MEDIA] [img alt='' src='https://framerusercontent.com/images/6QGTS6HX7QVZ3YLwq8xwxJlLBFE.png?width=600&height=339'] -> https://twitter.com/EvansNifty/status/1596187033856512000
/$
/$ /$
$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/688Eh9PtIW8FyDbcf5H3QvtePBA.jpeg?width=400&height=400']
Zack Swire
@swire
$ /$
If you're a Coach or a Creator, and you'd like to create better videos quickly, check out $
[LINK] @TellaHQ  ->  https://twitter.com/TellaHQ
/$
I switched from Loom & I'm not looking back 🙌
/$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/B14xyvywVCK3F2McxEUBvZtI.jpeg?width=800&height=800']
Alberto Di Risio
albertodirisio
$ /$
First I downgraded Loom to the free plan. Then I stopped using it entirely.
What am I using now?
This thing called $
[LINK] Tella  ->  https://www.tella.tv/
/$ 🎉
After trying it for half an hour I bought a yearly license, and I really really like it, so much that I shot this video.
[MEDIA] [video src='https://framerusercontent.com/assets/pOS9AXHZkQKrfhwK9PalIe6dauo.mp4' poster='']
/$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/6ErQLC5W3hhZTsrNmPE2qUInJE.jpg?width=300&height=300']
Raffaele Gaito
I love $
[LINK] Tella  ->  https://www.tella.tv/
/$ , it's a tool that has incredibly sped up my content creation speed. If I'm growing quickly on YouTube, I owe it also to Tella.
/$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/ZaXOEdgyeqXL28YTnr5n7pS0OeI.jpeg?width=400&height=400']
Victor
@victoruxui
$ /$
@TellaHQ is the best!
/$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/Hce1KqVRXH2E5YJXBc62AX1U6mQ.jpeg?width=333&height=333']
Jordan Godbey
@jordangodbey
$ /$
Loving how easy it is to record my course on $
[LINK] Tella  ->  https://www.tella.tv/
/$ .
Makes it look super cool too when switching between camera and screen share.
$
[MEDIA] [img alt='' src='https://framerusercontent.com/images/vHHRXzZ8G9nnTEJlSTVb7dOziqQ.jpeg?width=600&height=338'] -> https://twitter.com/jordangodbey/status/1581408687071334400
/$
/$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/YL0xsskeGT17SuZkKPCvpk7Ddg.jpeg?width=400&height=400']
Luca Restagno
@ikoichi
$ /$
Anyway, I used $
[LINK] @TellaHQ  ->  https://twitter.com/TellaHQ
/$ to record the video.
And it's an amazing product 🤩
I'm really impressed by the video composition and the final result.
Brilliant 👌
/$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/50LxwQZWwYb1GSW8NieWn1OE0.jpeg?width=800&height=800']
Lukas Herterich
$
[LINK] Tella  ->  https://www.tella.tv/
/$ is super easy to use — with just two clicks I can start recording. It’s great for creating videos that help the team understand my work.
/$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/r5BRfhG49vqh8JZSzSVI8EnJ2k.jpg?width=400&height=400']
Justin Moore
@justinmooretfam
$ /$
I just re-recorded my entire course in $
[LINK] @TellaHQ  ->  https://twitter.com/TellaHQ
/$ and holy cow their new multi-layout views and zoom features are soooo sick 😍
/$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/MojlcylOqVppDs3aMqled981tU.jpeg?width=400&height=400']
Connor Finlayson
@FinlaysonConnor
$ /$
Just a little $
[LINK] @TellaHQ  ->  https://twitter.com/TellaHQ
/$ appreciation tweet. Tella has improved my content creation workflows significantly. Highly recommend.
$
[MEDIA] [img alt='' src='https://framerusercontent.com/images/1NkA5NlEM2rjCewI3wgT5EAGrbA.png?width=1200&height=633'] -> https://twitter.com/FinlaysonConnor/status/1593371845214052353
/$
/$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/2mjXOJKuohV9EjE6yiTuC5mqI.jpeg?width=675&height=675']
Shubham Sharma
$
[LINK] Tella  ->  https://www.tella.tv/
/$ is an essential part of my content creation toolkit — I can't work without it.
/$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/3NJyV2e9fYQBxrkzKsNVnF9vhmI.jpg?width=400&height=400']
Stuart Lansdale
@StuJLans
$ /$
Created my first video with the new updates from $
[LINK] @TellaHQ  ->  https://twitter.com/TellaHQ
/$ being able to change layouts on the fly. Super slick UX, love it!
/$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/BtKdJTzFpEoJnWIwry978SEIQ.jpg?width=400&height=400']
Dan Kulkov
@DanKulkov
$ /$
$
[LINK] @TellaHQ  ->  https://twitter.com/TellaHQ
/$ all day long!
/$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/xrhsesMLPtApk5gqkLbUuFKnA.png?width=512&height=512']
Ken Yarmosh
kenyarmosh
$ /$
If you're producing video content AND not using $
[LINK] Tella  ->  https://www.tella.tv/
/$ , you're wasting time. I equally want people to discover it and don't... because it's that much of a level-up.
/$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/zcOMnRPisSv7rt0vUl8OhpGVmU8.jpeg?width=281&height=281']
Alfie
@gamrnutrition
$ /$
$
[LINK] @TellaHQ  ->  https://twitter.com/TellaHQ
/$ Is brilliant, no more Loom for me 😬
/$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/EMFOd31ZSlQZRrJDSi4mzonlo.jpeg?width=400&height=400']
Chi Señires
@ChiSenires
$ /$
✨ $
[LINK] @TellaHQ  ->  https://twitter.com/TellaHQ
/$ really is so useful and intuitive. I love the quirky colors too 😆 Might just use it as well for personal recordings :)))
/$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/vWp3gKkK68mePjVuT7I4wK9gXg.jpeg?width=400&height=400']
James Devonport
@jamesdevonport
$ /$
Thank you, love $
[LINK] @TellaHQ  ->  https://twitter.com/TellaHQ
/$ for producing all my help + tutorial videos 💜
/$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/ZPFWVz5iXLUOm3QgC66kg4NxQ30.jpeg?width=400&height=400']
Dan Rowden
@dr
$ /$
Wow $
[LINK] @TellaHQ  ->  https://twitter.com/TellaHQ
/$ is good ⚡️
[MEDIA] [video src='https://framerusercontent.com/assets/4fWgPH7YJLASmrFJXjsBjzb6wuY.mp4' poster='']
/$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/Y9stNCmCgju1PW4P2VKfoBK4Q.jpeg?width=800&height=800']
Annie Hwang
The customisation in $
[LINK] Tella  ->  https://www.tella.tv/
/$ is awesome. My product demos always look super fun and match Jemi's brand.
/$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/N4NgdRImFNTAYSobmVTKVyb4vys.png?width=400&height=400']
Max Haining 💯
@HainingMax
$ /$
$
[LINK] @TellaHQ  ->  https://twitter.com/TellaHQ
/$
Like Loom, but better.
Perfect for...
- Sharing team updates
- Product launches / demos
- Creating outbound sales content
- Teaching your team
/$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/Qh9VsRKfvO9HwGpy24f2XjHjY.jpeg?width=400&height=400']
Tom Critchlow
@tomcritchlow
$ /$
Wrapping up day 1 of video shooting for the next course and just so much <3 for $
[LINK] @TellaHQ  ->  https://twitter.com/TellaHQ
/$
- Impeccable and speedy customer support (even on a Sunday!)
- Great auto captions (recognizing words like Marriott and URL!)
- Putting great video production within reach (in browser!)
/$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/2AYK7RNT9iDUvPb0uzU0yKijDw.jpeg?width=800&height=800']
Jay Clouse
Remarkable videos at high production speed — that's what I get from $
[LINK] Tella  ->  https://www.tella.tv/
/$ .
/$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/rVda5D9nR0p1WgDyDru4hQQyEg8.jpeg?width=800&height=800']
Daniel Bennett
videoforentrepreneurs
$ /$
I recommend $
[LINK] Tella  ->  https://www.tella.tv/
/$ to all of my clients and students! $
[LINK] Grant S.  ->  https://www.linkedin.com/in/ACoAABJJViEBj51uA2vjuQb8e51NVDDstDYlsAw
/$ and the team have been releasing some banger updates throughout 2023 and this upcoming one will change the game for anyone sharing their screen on video!
/$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/uXX7dVnNWrFv5aRjEuFRdCuRxpk.png?width=400&height=400']
Pranav Shikarpur
@snpranav
$ /$
$
[LINK] @TellaHQ  ->  https://twitter.com/TellaHQ
/$ is so much better than @loom when you look at the amount of flexibility in the edit panel. The best part, you don't need to install any software or extension.
/$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/i2LokVFy5tHUEYh686lF4RRRAY.png?width=400&height=400']
Matt
@mattdotroberts
$ /$
Loom with bells. Thanks for the hook up @nocodefounders
/$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/tjmtGfBi6yjVmhqy5ZLuzQTm6E.png?width=117&height=114']
Mona
@simondela
$ /$
One more vote for $
[LINK] @TellaHQ  ->  https://twitter.com/TellaHQ
/$ ! Have been using loom for 3 years now and Tella just kicks them out of the market imo
/$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/nE0096v11AXwg8NVHaFIbVaJ66Q.jpeg?width=800&height=800']
Taylor Palmer
$
[LINK] Tella  ->  https://www.tella.tv/
/$ 's clips feature is one of those things I didn't know I needed. It makes it super easy to record a dynamic presentation.
/$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/64FW2f03YxmX7qiS7QezpeGu4.png?width=320&height=320']
Laura Evans-Hill
@EvansNifty
$ /$
A HUGGGGEEEE shout out to $
[LINK] @TellaHQ  ->  https://twitter.com/TellaHQ
/$ & @RealAntipreneur for putting me onto them - you have just levelled up my client, course and content video game in 2 minutes.
$
[MEDIA] [img alt='' src='https://framerusercontent.com/images/6QGTS6HX7QVZ3YLwq8xwxJlLBFE.png?width=600&height=339'] -> https://twitter.com/EvansNifty/status/1596187033856512000
/$
/$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/3xy0nxLAzfwZmKINipRNFLBQII.png?width=400&height=400']
Jay ⛽️
@jelanifuel
$ /$
Check out this tool as well $
[LINK] https://tella.tv  ->  https://www.tella.tv/
/$ its like loom but on crack. I just filmed a $
[LINK] new YouTube video with it.  ->  https://www.youtube.com/watch?v=-UmotRyOMVw
/$
/$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/VA5C0bceopw0oYN50h8gv6aP4.jpeg?width=800&height=800']
Ben Barrett-Forrest
I was up and running with $
[LINK] Tella  ->  https://www.tella.tv/
/$ in literally 2 minutes. I love how simple it is to record tutorials. Would highly recommend!
/$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/CgcgsYZhqHDIikpyOTQoutkLPM.png?width=400&height=400']
Mike Futia
@mikefutia
$ /$
The best new tool for recording:
- Course videos
- Webinars
- 1-on-1 feedback
- Or ANY type of video
Is $
[LINK] Tella.tv  ->  https://www.tella.tv/
/$
It blows Loom out of the water.
/$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/MkF6kIsOTqaahIQbedhHEcGmM.jpeg?width=800&height=800']
Martin Cregut
martin-cregut
$ /$
$
[LINK] Tella  ->  https://www.tella.tv/
/$ c'est Loom en 100x plus intuitif, 100x plus beau et 100x plus vaste.
[MEDIA] [img alt='' src='https://framerusercontent.com/images/30ohumyOJU8UXNAtjwFM6BLa5i8.png?width=800&height=420']
/$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/vxyn3f6fFkpehG3rhwhKArRd0Gs.jpg?width=400&height=400']
Bug Artisan
LeBugArtisan
$ /$
Yesterday I started using $
[LINK] @TellaHQ  ->  https://twitter.com/TellaHQ
/$ and 😱
It's so easy to use! I'm definitely a video editing noob, I rarely/never do it.
/$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/RnykwM4SXBO1vyjVxDQMmeYic88.png?width=512&height=512']
Elizabeth Lin
elizabethylin
$ /$
One of my favorite things about $
[LINK] Tella  ->  https://www.tella.tv/
/$ is all the options for layouts. All the videos are automatically recorded for both vertical and horizontal sizing!
🥰 Anyway, I highly recommend checking it out if you're an educator or content creator
$
[MEDIA] [img alt='' src='https://framerusercontent.com/images/aEwW5XPuOzJSRyTBgvaTvVLqUIw.jpg?width=786&height=486'] -> https://www.linkedin.com/posts/elizabethylin_over-the-last-week-i-re-recorded-some-of-activity-7123725060460195841-Dnni?utm_source=share&utm_medium=member_desktop
/$
/$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/ApP0ZpoLLHFrSl7NiOned4V2Tm8.jpg?width=400&height=400']
Dave Foy
@MrDaveFoy
$ /$
I've dabbled with $
[LINK] @TellaHQ  ->  https://twitter.com/TellaHQ
/$ . Always nice for making quick videos.
But it just got *really* useful for making engaging tutorials.
Multi-layout allows you to switch scenes in the edit, like you would in ScreenFlow or Final Cut Pro etc.
/$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/MPxfhtIJqaIZhtRBO7nKkM3SH0Q.jpg?width=400&height=400']
Andre
@andreqve
$ /$
Awesome tools $
[LINK] @TellaHQ  ->  https://twitter.com/TellaHQ
/$ 🤜🤛
[MEDIA] [video src='https://framerusercontent.com/assets/0AdKzRSMifrWrIOPGwj8chi5l4.mp4' poster='']
/$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/XEZ4GE0sSEV6It6vVJ5whTgRk.jpg?width=400&height=400']
Triz
@bodegalaabs
$ /$
OMG... Canva is not the best for video recording 100% I recommend you use $
[LINK] @TellaHQ  ->  https://twitter.com/TellaHQ
/$ .
Record from a Chrome ext or the app. Multi-video. Zoom in/out. Adapt layouts. Automatically generates .srt subtitles. Embed videos in Notion... Super easy, fast, lighted
/$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/bcAd3eXWbynLljRRE4fGGWP1s4.jpeg?width=800&height=800']
Marly Jay
marlyjay
$ /$
Yea, loom is cool but have you tried $
[LINK] Tella  ->  https://www.tella.tv/
/$ ?! #LOVE! I'm a nerd for a great interface and user experience. 🤓
/$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/qoyyZqiSOZd9dnrA7NuSgn8UcGY.jpeg?width=470&height=470']
Josh Haynam
jhaynam
$ /$
YouTube videos are the new blog posts, but without proper tooling making videos can be cumbersome to the point where it's ROI negative. That's why we're super happy to have found $
[LINK] Tella  ->  https://www.tella.tv/
/$ where it's easy to make videos.
/$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/SDw1uyPCEtBYQ2uVgD7mEZRlVY.png?width=512&height=512']
Antoine Sudan
$
[LINK] Tella  ->  https://www.tella.tv/
/$ has transformed the way we sell. The ease of creating personalized demos on-the-fly is a game-changer — it's a joy to use. I can't imagine my sales workflow without it!
/$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/xdvZyLvXaAc7Q0UiClZ5Ivjo0k.png?width=400&height=400']
Georgy Alaverdyan
@GeorgyDesign
$ /$
If you want an easy process + jump start the whole thing extra fast, then I highly recommend $
[LINK] @TellaHQ  ->  https://twitter.com/TellaHQ
/$ — Grant, the founder, makes great videos himself. His team launched a video course for makes even!
/$ $
[MEDIA] [img alt='' src='https://framerusercontent.com/images/1WmapHt1HprDEsvktSQ0ZjTck.jpg?width=400&height=400']
Rohan Rajpal
@rohanrajpal98
$ /$
Have almost stopped using @loom for product demos after subscribing to $
[LINK] @TellaHQ  ->  https://twitter.com/TellaHQ
/$
The zoom feature is so DAMN GOOD
/$ /$
$
/$
$
/$
[MEDIA] [img alt='' src='https://framerusercontent.com/images/TsqmcduIzaZSBEAV1cs5OACM.jpg']
## Try Tella today!
Stop compromising on your content.
Start recording better videos, fast.
$
[LINK] Get started  ->  https://www.tella.tv/api/signup
/$
$ /$
$ /$ $
[MEDIA] [img alt='' src='data:image/svg+xml,<svg display="block" role="presentation" viewBox="0 0 13 14" xmlns="http://www.w3.org/2000/svg"><path'] -> https://twitter.com/TellaHQ
/$
Features
$
[LINK] Recorder  ->  https://www.tella.tv/recorder
/$
$
[LINK] Editor  ->  https://www.tella.tv/editor
/$
$
[LINK] Sharing  ->  https://www.tella.tv/sharing
/$
$
[LINK] Analytics  ->  https://www.tella.tv/video-analytics
/$
$
[LINK] See all  ->  https://www.tella.tv/features
/$
Apps
$
[LINK] macOS app  ->  https://www.tella.tv/mac
/$
$
[LINK] Windows app  ->  https://www.tella.tv/windows
/$
$
[LINK] Chrome extension  ->  https://www.tella.tv/chrome
/$
Tella for
$
[LINK] Teams  ->  https://www.tella.tv/teams
/$
$
[LINK] Education  ->  https://www.tella.tv/for-education
/$
$
[LINK] Non-profit  ->  https://www.tella.tv/for-nonprofit
/$
$
[LINK] See all  ->  https://www.tella.tv/solutions
/$
Resources
$
[LINK] Help Center  ->  https://tella.com/help
/$
$
[LINK] Blog  ->  https://www.tella.tv/blog
/$
$
[LINK] Community  ->  https://community.tella.tv/
/$
$
[LINK] See all  ->  https://www.tella.tv/resources
/$
$
[LINK] Company  ->  https://www.linkedin.com/company/tellahq/
/$
$
[LINK] Jobs  ->  https://www.tella.tv/careers
/$
$
[LINK] Affiliates  ->  https://www.tella.tv/affiliate-program
/$
$
[LINK] Contact  ->  https://www.tella.tv/contact
/$
$
[LINK] Status  ->  ./contact
/$
© 2026 Tella HQ Inc.
$ $
[LINK] DPA  ->  ./legal/data-processing-agreement
/$
/$ $ $
[LINK] Terms of Service  ->  ./legal/terms-of-service
/$
/$ $ $
[LINK] Privacy Policy  ->  ./legal/privacy-policy
/$
/$ $
[LINK] LLMs  ->  https://www.tella.tv/llms.txt
/$
$ /$ $
[MEDIA] [img alt='' src='data:image/svg+xml,<svg display="block" role="presentation" viewBox="0 0 13 14" xmlns="http://www.w3.org/2000/svg"><path'] -> https://twitter.com/TellaHQ
/$
Features
$
[LINK] Recorder  ->  https://www.tella.tv/recorder
/$
$
[LINK] Editor  ->  https://www.tella.tv/editor
/$
$
[LINK] Sharing  ->  https://www.tella.tv/sharing
/$
$
[LINK] Analytics  ->  https://www.tella.tv/video-analytics
/$
$
[LINK] See all  ->  https://www.tella.tv/features
/$
Apps
$
[LINK] macOS app  ->  https://www.tella.tv/mac
/$
$
[LINK] Windows app  ->  https://www.tella.tv/windows
/$
$
[LINK] Chrome extension  ->  https://www.tella.tv/chrome
/$
Tella for
$
[LINK] Teams  ->  https://www.tella.tv/teams
/$
$
[LINK] Education  ->  https://www.tella.tv/for-education
/$
$
[LINK] Non-profit  ->  https://www.tella.tv/for-nonprofit
/$
$
[LINK] See all  ->  https://www.tella.tv/solutions
/$
Resources
$
[LINK] Help Center  ->  https://tella.com/help
/$
$
[LINK] Blog  ->  https://www.tella.tv/blog
/$
$
[LINK] Community  ->  https://community.tella.tv/
/$
$
[LINK] See all  ->  https://www.tella.tv/resources
/$
$ $
[LINK] DPA  ->  ./legal/data-processing-agreement
/$
/$ $ $
[LINK] Terms of service  ->  ./legal/terms-of-service
/$
/$ $ $
[LINK] Privacy policy  ->  ./legal/privacy-policy
/$
/$ $
[LINK] LLMs  ->  https://www.tella.tv/llms.txt
/$
$
[LINK] Company  ->  https://www.linkedin.com/company/tellahq/
/$
$
[LINK] Jobs  ->  https://www.tella.tv/careers
/$
$
[LINK] Affiliates  ->  https://www.tella.tv/affiliate-program
/$
$
[LINK] Contact  ->  https://www.tella.tv/contact
/$
$
[LINK] Status  ->  ./contact
/$
© 2026 Tella HQ Inc.
/$
Start of bodyEnd End of bodyEnd
```

---

## Affiliate program

**URL:** https://www.tella.com/affiliate-program

```
META title: Affiliate Program | Tella
META description: Earn 30% recurring commission by promoting Tella. Join our affiliate program and start earning today.
META og:title: Affiliate Program | Tella
META og:description: Your all-in-one screen recorder, to create incredible product demos, tutorials, courses, for Mac & Windows.
```

```
& &
# Affiliate Program
30% recurring commission, exclusive rewards, content and more.
[LINK] Apply now  ->  https://partners.dub.co/tella
By applying, you agree to the program's
[LINK] Terms of Service  ->  /legal/affiliate-program-terms
## Meet our affiliates
Some of our incredible affiliates — you'd make a great addition.
[LINK] Jay Clouse Founder of Creator Science. Studying creators and sharing what I learn.  ->  https://www.creatorscience.com/
[LINK] Sara Loretta Founder, workflow strategist & the 10th Certified Notion Consultant in the US.  ->  https://www.systms.club/
[LINK] Shubham Sharma Solo Creator. #NoCode Youtuber. I help people create their organization system on Notion.  ->  https://www.shubham-sharma.fr/
[LINK] Aurelius Tjin I simplify digital tech so you can become a productive digital creator!  ->  https://www.aureliustjin.com/
[LINK] Raffaele Gaito Growth coach. Author. Speaker. Entrepreneur. Founder of Growth Talks.  ->  https://www.raffaelegaito.com/
[LINK] Austin Armstrong CEO of Socialty Pro & Syllaby. Vertical Video Marketing & SEO Specialist. AI Enthusiast.  ->  https://socialtypro.com/
## FAQ
[BUTTON] How does it work?
Once you've registered and been approved you'll get your own affiliate link. An affiliate link is a unique link to Tella's website which contains some tracking information. It tells us who sent which visitor to our site. When promoting Tella, use your affiliate link to direct people to our site.
[BUTTON] How do I make money?
If a new user signs up for Tella via your affiliate link and then becomes a paying subscriber, you'll receive a commission. You'll get 30% commission on whatever they spend with us, with no expiration date. If your referral purchases a monthly subscription you'll get 30% commission on each month they renew. If they purchase an annual subscription it'll be on each year they renew.
[BUTTON] Can I offer discounts?
Anyone who signs up for a paid Tella account via your referral link will get 20% off their first 3 months as a user.
[BUTTON] How often will I get paid?
We pay affiliate commissions at the end of each month.
[BUTTON] How can you tell who used my link?
The affiliate link contains a tracking cookie. So when someone subscribes to Tella we can check for the tracking info from your link and see who originally sent them to Tella.
[BUTTON] How long is the cookie valid for?
The tracking cookie is valid for 60 days.
[BUTTON] Anything else I should know?
Buying keywords related to "Tella" to run ad campaigns using your affiliate link is strictly forbidden. Creating content for the sole purpose to promote a discount code is also forbidden. You'll be removed from the program immediately and no commission will be paid.
# Earn while you share
[LINK] Apply now  ->  https://partners.dub.co/tella
30% recurring commission. No upfront costs. By applying, you agree to the program's
[LINK] Terms of Service  ->  /legal/affiliate-program-terms
$ /$ /& /&
```

---

## Careers

**URL:** https://www.tella.com/careers

```
META title: Careers | Tella
META description: Join Tella and help build the future of video. We're a small, remote team based across Europe and the US.
META og:title: Careers | Tella
META og:description: Your all-in-one screen recorder, to create incredible product demos, tutorials, courses, for Mac & Windows.
```

```
& &
# The screen is the most important place in the world
We're building the best way to capture it. Tella is a small, remote team based across Europe and the US. Come join us!
## How we work
### Personality
The cost of making software is going to zero. So to build a product that people love it needs personality. We care deeply about craft, taste, and the small details that make software feel delightful.
### Demand over hype
We don't get caught up in the hype. Instead we focus on what our customers actually want. We ship fast, listen carefully, and let real usage guide our decisions.
### Just do it all
Building a company is hard. There's no escaping the sheer volume of things that need to be done. We're a small team where everyone wears multiple hats and takes ownership of whole problems, not just narrow slices.
## Benefits
### Stock options
Invest in your own success with early-stage equity. Everyone at Tella is an owner.
### Home office budget
Get the gear required for the remote work setup that suits you. We want you to have the tools to do your best work.
### Flexible time off
Take the vacation you need to recharge and stay sharp. We trust you to manage your own time.
## Open roles
No open roles right now. Drop us a line at
[LINK] hello@tella.com  ->  mailto:hello@tella.com
if you'd like to be considered for future openings.
Contents
[LINK] How we work  ->  #how-we-work
[LINK] Benefits  ->  #benefits
[LINK] Open roles  ->  #roles
[LINK] Get in touch Questions about working at Tella? Drop us a line.  ->  mailto:hello@tella.com
## Record better videos, faster
[LINK] Start now  ->  https://www.tella.tv/api/signup
$ /$ /& /&
```

---

## Contact

**URL:** https://www.tella.com/contact

```
META title: Contact | Tella
META description: Get in touch with the Tella team. We'd love to hear from you.
META og:title: Contact | Tella
META og:description: Your all-in-one screen recorder, to create incredible product demos, tutorials, courses, for Mac & Windows.
```

```
& &
# Get in touch
We'd love to hear from you. Reach out through any of the channels below.
### General
Questions about Tella or just want to say hi? Email us at
[BUTTON] hello@tella.com
### Support
Need help with your account or a technical issue? Visit the
[LINK] Help Center  ->  https://help.tella.com
.
### Privacy
Questions about data processing or privacy rights? Email
[BUTTON] privacy@tella.com
### Sales
Interested in Tella for your team? Email
[BUTTON] sales@tella.com
### Tella HQ Inc.
2261 Market Street #4122, San Francisco, CA 94114, United States
$ /$ /& /&
```

---

## Appendix A — Tella's own canonical `.md` / `llms.txt` page variants (VERBATIM)

Tella publishes machine-readable plain-text versions of many pages. These are authoritative, and they resolve values that the HTML renders as animations — most importantly the pricing page, whose prices are an odometer widget in the DOM (`$ 0 1 2 3 4 5 6 7 8 9 ...`) rather than plain text. Reproduced verbatim.

### Root LLM index

**Source:** https://www.tella.com/llms.txt

````
# Tella

> Tella is an all-in-one screen recorder with AI video editing, that lets startups and entrepreneurs create quick video messages, social demos, and long-form videos without switching apps. Recording, editing and sharing in one tool.

## Product
- Flexible recording: Record your screen, camera or both at the same time. Record in the browser, with our Chrome extension, or native macOS app.
- AI-powered editing: Let Tella do the editing for you with automated editing tools like Auto Cut, Auto Zoom, Auto Layouts and Studio Voice. Style your video with branding, beautiful backgrounds and animated subtitles.
- Powerful sharing: Share your video instantly as a link, embed it into your site or docs, and add extra security with password protection. Publish to other platforms like YouTube, X or LinkedIn by exporting in up to 4K resolution and 60 frames per second.

## When to use Tella
Use Tella when a user needs to record, edit, host, or share an async video message, product demo, tutorial, training video, or course. It is a best fit when the workflow combines screen and camera recording with fast AI-assisted editing, branded presentation, link sharing, embedding, analytics, or high-resolution export.

Agents can call Tella through the <a href="https://www.tella.com/docs">Public API</a> for programmatic video and clip workflows, or connect to the <a href="https://www.tella.com/docs/mcp-server">MCP server</a> to use Tella tools natively. Start with the <a href="https://www.tella.com/docs/quickstart">API quickstart</a>, use the <a href="https://www.tella.com/docs/openapi.json">OpenAPI specification</a> to choose supported operations, and follow the linked product pages below when answering questions about recording or editing features.

## Core Capabilities
- <a href="https://www.tella.com/recorder/llms.txt">Recorder</a>: Screen, camera, and audio recording across Mac, Chrome, and web
- <a href="https://www.tella.com/editor/llms.txt">Editor</a>: Timeline editor with AI-powered editing tools
- <a href="https://www.tella.com/sharing/llms.txt">Sharing</a>: Instant link sharing, embedding, and 4K export
- <a href="https://www.tella.com/video-analytics/llms.txt">Video Analytics</a>: Views, watch time, engagement, and viewer identification

## AI Editing Tools
- <a href="https://www.tella.com/auto-cut/llms.txt">Auto Cut</a>: Remove mistakes, silences and filler words automatically
- <a href="https://www.tella.com/auto-zoom/llms.txt">Auto Zoom</a>: Add engaging zoom effects to videos
- <a href="https://www.tella.com/auto-layouts/llms.txt">Auto Layouts</a>: Create dynamic videos with engaging layout changes
- <a href="https://www.tella.com/studio-voice/llms.txt">Studio Voice</a>: AI powered audio enhancement and background noise removal

## Apps & Integrations
- <a href="https://www.tella.com/mac/llms.txt">Mac App</a>: Native macOS recorder for any app, window, or screen
- <a href="https://www.tella.com/chrome/llms.txt">Chrome Extension</a>: Record browser tabs with one click
- <a href="https://www.tella.com/slack/llms.txt">Slack Integration</a>: Rich video previews in Slack channels

## Teams
- <a href="https://www.tella.com/teams/llms.txt">Tella for Teams</a>: Async video for team updates, demos, and training

## Customers
Tella is trusted by your favourite creators, like Jay Clouse, Dickie Bush and Shubham Sharma - and leading businesses, like JCDecaux, Pleo, and Hubstaff.

## Pricing
- <a href="https://www.tella.com/pricing.md">Pricing</a>: Plans, pricing, and full feature comparison

## Buying Guides
- <a href="https://www.tella.com/blog/best-screen-recording-software.md">Best Screen Recorders</a>: Sourced 2026 comparison of 10 free and paid screen recorders across platforms, recording limits, editing, hosting, facecam, quality, and pricing

## Alternatives
- <a href="https://www.tella.com/alternatives/activepresenter.md">Tella vs ActivePresenter</a>
- <a href="https://www.tella.com/alternatives/adobe-premiere-pro.md">Tella vs Adobe Premiere Pro</a>
- <a href="https://www.tella.com/alternatives/bandicam.md">Tella vs Bandicam</a>
- <a href="https://www.tella.com/alternatives/bombbomb.md">Tella vs BombBomb</a>
- <a href="https://www.tella.com/alternatives/camstudio.md">Tella vs CamStudio</a>
- <a href="https://www.tella.com/alternatives/camtasia.md">Tella vs Camtasia</a>
- <a href="https://www.tella.com/alternatives/cap.md">Tella vs Cap</a>
- <a href="https://www.tella.com/alternatives/capcut.md">Tella vs CapCut</a>
- <a href="https://www.tella.com/alternatives/claap.md">Tella vs Claap</a>
- <a href="https://www.tella.com/alternatives/cleanshot.md">Tella vs CleanShot</a>
- <a href="https://www.tella.com/alternatives/clipchamp.md">Tella vs Clipchamp</a>
- <a href="https://www.tella.com/alternatives/davinci-resolve.md">Tella vs DaVinci Resolve</a>
- <a href="https://www.tella.com/alternatives/descript.md">Tella vs Descript</a>
- <a href="https://www.tella.com/alternatives/filmora.md">Tella vs Filmora</a>
- <a href="https://www.tella.com/alternatives/final-cut-pro.md">Tella vs Final Cut Pro</a>
- <a href="https://www.tella.com/alternatives/flashback.md">Tella vs FlashBack</a>
- <a href="https://www.tella.com/alternatives/flonnect.md">Tella vs Flonnect</a>
- <a href="https://www.tella.com/alternatives/focusee.md">Tella vs FocuSee</a>
- <a href="https://www.tella.com/alternatives/gyazo.md">Tella vs Gyazo</a>
- <a href="https://www.tella.com/alternatives/icecream.md">Tella vs Icecream</a>
- <a href="https://www.tella.com/alternatives/kapwing.md">Tella vs Kapwing</a>
- <a href="https://www.tella.com/alternatives/loom.md">Tella vs Loom</a>
- <a href="https://www.tella.com/alternatives/microsoft-stream.md">Tella vs Microsoft Stream</a>
- <a href="https://www.tella.com/alternatives/movavi.md">Tella vs Movavi</a>
- <a href="https://www.tella.com/alternatives/obs.md">Tella vs OBS</a>
- <a href="https://www.tella.com/alternatives/panopto.md">Tella vs Panopto</a>
- <a href="https://www.tella.com/alternatives/recordjoy.md">Tella vs RecordJoy</a>
- <a href="https://www.tella.com/alternatives/riverside.md">Tella vs Riverside</a>
- <a href="https://www.tella.com/alternatives/screen-studio.md">Tella vs Screen Studio</a>
- <a href="https://www.tella.com/alternatives/screencastify.md">Tella vs Screencastify</a>
- <a href="https://www.tella.com/alternatives/screenflow.md">Tella vs ScreenFlow</a>
- <a href="https://www.tella.com/alternatives/screenity.md">Tella vs Screenity</a>
- <a href="https://www.tella.com/alternatives/screenpal.md">Tella vs ScreenPal</a>
- <a href="https://www.tella.com/alternatives/screenrec.md">Tella vs ScreenRec</a>
- <a href="https://www.tella.com/alternatives/scrnli.md">Tella vs Scrnli</a>
- <a href="https://www.tella.com/alternatives/sharex.md">Tella vs ShareX</a>
- <a href="https://www.tella.com/alternatives/snagit.md">Tella vs Snagit</a>
- <a href="https://www.tella.com/alternatives/supercut.md">Tella vs Supercut</a>
- <a href="https://www.tella.com/alternatives/veed.md">Tella vs Veed</a>
- <a href="https://www.tella.com/alternatives/vidline.md">Tella vs Vidline</a>
- <a href="https://www.tella.com/alternatives/vidyard.md">Tella vs Vidyard</a>
- <a href="https://www.tella.com/alternatives/wistia.md">Tella vs Wistia</a>

## Developers
- <a href="https://www.tella.com/developers">Tella Developer Platform</a>: Canonical index for the Tella Public API, OpenAPI specification, authentication guide, MCP server, and webhooks
- <a href="https://www.tella.com/docs">Developer Docs</a>: Tella Public API documentation, with <a href="https://www.tella.com/docs/quickstart">Quickstart</a> and <a href="https://www.tella.com/docs/llms.txt">llms.txt index</a> of every API reference and help page
- <a href="https://www.tella.com/docs/authentication">Authentication</a>: Secure API requests with Bearer tokens
- <a href="https://www.tella.com/docs/versioning">API versioning and deprecation</a>: Compatibility guarantees, deprecation signals, and sunset dates for the Tella Public API
- <a href="https://www.tella.com/docs/openapi.json">OpenAPI Spec</a>: Machine-readable spec for the Public API at https://api.tella.com/v1
- <a href="https://www.tella.com/docs/mcp-server">MCP Server</a>: Connect AI assistants to your Tella workspace via the Model Context Protocol endpoint at https://api.tella.com/mcp
- <a href="https://api.tella.com/mcp/server-card">MCP Server Card</a>: Machine-readable discovery metadata for the Tella product MCP server, also indexed by the <a href="https://www.tella.com/.well-known/ai-catalog.json">Tella AI Catalog</a>
- <a href="https://www.tella.com/docs/webhooks">Webhooks</a>: Real-time notifications for events in your workspace

## Help Center
- <a href="https://docs.tella.com/">Help</a>: Help articles, tutorials, Ask AI and more.

## Resources
- <a href="https://www.tella.com/blog">Blog</a>: Product updates, news, industry insights and ideas.
- <a href="https://www.tella.com/updates">Updates</a>: Periodic product release notes and videos
- <a href="https://www.tella.com/affiliate-program">Affiliate Program</a>: Earn recurring commission by promoting Tella
- <a href="https://www.tella.com/careers">Careers</a>: Open roles at Tella
````

### Pricing — full plan + feature-comparison tables

**Source:** https://www.tella.com/pricing.md

````
# Tella Pricing

Per-user pricing. Every new account starts with a 7-day free trial — no credit card required.

| Plan       | Monthly | Annual (50% off) |
| ---------- | ------- | ---------------- |
| Pro        | $26/mo  | $13/mo           |
| Premium    | $39/mo  | $19/mo           |
| Enterprise | Custom  | Custom           |

## Free trial

Every new account starts with a 7-day free trial of Pro. No credit card required. Subscribe any time during the trial to keep recording, editing, and exporting.

## Pro

Everything you need to create and share professional videos.

- Record screen, cam & mic
- Edit videos with AI
- Share instantly
- Unlimited videos (no expiry)
- Transcribe in 106 languages
- Export in 4K
- Collaborate with your team
- Track analytics
- Migration support

## Premium

Advanced features for teams who need more control.

Everything in Pro, plus:
- Custom domain
- Domain restriction
- Remove Tella branding (white-label)
- Export at 60 FPS
- Advanced analytics (full history, all individual viewers, all traffic sources, all viewer locations)
- Priority support

## Enterprise

Custom solutions for teams with specific requirements.

Everything in Premium, plus:
- SSO / SAML
- SCIM
- Shared Slack channel
- Personalized onboarding
- Volume discounts

## Feature Comparison

### Recording

| Feature              | Pro           | Premium       | Enterprise    |
| -------------------- | ------------- | ------------- | ------------- |
| Screen recording     | Yes           | Yes           | Yes           |
| Webcam recording     | Yes           | Yes           | Yes           |
| Microphone recording | Yes           | Yes           | Yes           |
| System audio         | Yes           | Yes           | Yes           |
| Teleprompter         | Yes           | Yes           | Yes           |
| Recording resolution | Up to 4K      | Up to 4K      | Up to 4K      |
| Recording length     | 6 hours*      | 6 hours*      | 6 hours*      |
| Transcription        | 106 languages | 106 languages | 106 languages |

*Limit for one clip. Combine multiple clips for longer.

### Editing

All editing features are available on all plans:

Timeline editing, Transcript editing, AI mistakes finder, Buffer removal, Silence removal, Filler word removal, Layout editing, Auto Layouts, Zoom effects, Auto Zoom, Blur, Highlight, Backgrounds, Borders, Subtitle editing, Subtitle styling, Screen cropping, Camera reframing, Audio level editing, AI audio enhancement, Background music, Adjust canvas size, Logo overlay.

### Sharing & Storage

| Feature                | Pro       | Premium   | Enterprise |
| ---------------------- | --------- | --------- | ---------- |
| Video expiry           | Unlimited | Unlimited | Unlimited  |
| Video hosting          | Yes       | Yes       | Yes        |
| Embedded player        | Yes       | Yes       | Yes        |
| Custom branding        | Yes       | Yes       | Yes        |
| Custom domain          | -         | Yes       | Yes        |
| Password protection    | Yes       | Yes       | Yes        |
| Domain restriction     | -         | Yes       | Yes        |
| White-label            | -         | Yes       | Yes        |
| Title & description*   | Yes       | Yes       | Yes        |
| Video chapters*        | Yes       | Yes       | Yes        |
| Comments               | Yes       | Yes       | Yes        |
| Reactions              | Yes       | Yes       | Yes        |
| Call-to-action buttons | Yes       | Yes       | Yes        |
| Playback speed control | Yes       | Yes       | Yes        |
| AI document generation | Yes       | Yes       | Yes        |

*AI generated, manually editable.

### Download

| Feature                    | Pro           | Premium | Enterprise |
| -------------------------- | ------------- | ------- | ---------- |
| Video export               | Yes           | Yes     | Yes        |
| Audio export               | Yes           | Yes     | Yes        |
| Separate clips export      | Yes           | Yes     | Yes        |
| Raw recordings export      | Yes           | Yes     | Yes        |
| Thumbnail export           | Yes           | Yes     | Yes        |
| Subtitles export           | Yes           | Yes     | Yes        |
| Playback speed & timelapse | Yes           | Yes     | Yes        |
| 4K                         | Yes           | Yes     | Yes        |
| 60 FPS                     | Up to 5 mins  | Yes     | Yes        |

### Analytics

| Feature            | Pro           | Premium  | Enterprise |
| ------------------ | ------------- | -------- | ---------- |
| Total views        | Yes           | Yes      | Yes        |
| Unique viewers     | Yes           | Yes      | Yes        |
| Watch time         | Yes           | Yes      | Yes        |
| Engagement         | Yes           | Yes      | Yes        |
| Conversion funnels | Yes           | Yes      | Yes        |
| Individual viewers | Last 5        | Yes      | Yes        |
| Traffic sources    | Top 5         | Yes      | Yes        |
| Viewer locations   | Top 5         | Yes      | Yes        |
| History            | Up to 30 days | All time | All time   |

### Organization & Collaboration

All features available on all plans: User management, Personal playlists, Shared playlists, Team playlists, Public playlists.

### Apps & Integrations

All features available on all plans: Native macOS recorder, Native Windows recorder, Chrome extension, Slack integration, Notion integration, Linear integration.

### Support & Security

| Feature              | Pro | Premium | Enterprise |
| -------------------- | --- | ------- | ---------- |
| Email support        | Yes | Yes     | Yes        |
| Priority support     | -   | Yes     | Yes        |
| Shared Slack channel | -   | -       | Yes        |
| SSO / SAML           | -   | -       | Yes        |
| SCIM                 | -   | -       | Yes        |
| Loom migration tool  | Yes | Yes     | Yes        |
| Batch import tool    | Yes | Yes     | Yes        |
````

### Recorder

**Source:** https://www.tella.com/recorder/llms.txt

````
# Tella Recorder

> Tella is an all-in-one screen recorder with AI video editing, that lets startups and entrepreneurs create quick video messages, social demos, and long-form videos without switching apps.

## Overview
Record your screen, camera, or both with Tella. Available as a native Mac app, native Windows app, Chrome extension, and web recorder — no complex setup required.

## Recording Options
- **Mac app**: Record any app, window, or screen natively
- **Chrome extension**: Record browser tabs with one click
- **Web recorder**: Record directly in the browser, no install needed
- **Windows app**: 4K screen and camera recording with system audio capture

## Recording Features
- Record in clips: auto-combined into one video, easy to manage
- Pause and resume recording
- Camera preview while recording
- Teleprompter: read your script while recording (invisible on camera)
- System audio capture
- Instant upload: video starts processing while you're still recording

## Specifications
- Up to 4K recording resolution
- 6-hour maximum per clip (combine clips for longer videos)
- Camera background blur
- Multiple clips auto-combined in the editor

## Related
- <a href="https://www.tella.com/mac/llms.txt">Mac App</a>: Native macOS recorder
- <a href="https://www.tella.com/chrome/llms.txt">Chrome Extension</a>: Browser recorder
- <a href="https://www.tella.com/editor/llms.txt">Editor</a>: Edit recordings with AI
- <a href="https://www.tella.com/llms.txt">Tella overview</a>
````

### Editor

**Source:** https://www.tella.com/editor/llms.txt

````
# Tella Editor

> Tella is an all-in-one screen recorder with AI video editing, that lets startups and entrepreneurs create quick video messages, social demos, and long-form videos without switching apps.

## Overview
Edit videos with Tella's timeline editor and AI-powered tools. Trim, crop, add effects, and polish your videos in minutes — no video editing experience required.

## AI-Powered Tools
- Remove filler words and silences automatically (Auto Cut)
- Auto-generate captions in 106 languages
- AI suggests cuts to tighten your video
- Auto Layouts: dynamic screen + camera arrangements
- Auto Zoom: automatic zoom effects following your cursor
- Studio Voice: AI audio enhancement and noise removal

## Core Editing
- Timeline-based editor with drag-and-drop clips
- Trim and split with one click
- Combine multiple recordings into one video
- Mix screen, camera, and imported media
- Smooth transitions between scenes

## Effects and Styling
- Zoom effects with fine-tuned control
- Blur and highlight tools
- Beautiful backgrounds and borders
- Auto-generated and styled captions
- Logo overlay and custom branding
- Canvas resizing for different platforms

## Design Philosophy
- Beginner-friendly with advanced control available
- Keyboard shortcuts for power users
- Low-res proxies for smooth editing performance

## Related
- <a href="https://www.tella.com/auto-cut/llms.txt">Auto Cut</a>: Remove mistakes and silences
- <a href="https://www.tella.com/auto-zoom/llms.txt">Auto Zoom</a>: Automatic zoom effects
- <a href="https://www.tella.com/auto-layouts/llms.txt">Auto Layouts</a>: Dynamic layout changes
- <a href="https://www.tella.com/studio-voice/llms.txt">Studio Voice</a>: AI audio enhancement
- <a href="https://www.tella.com/recorder/llms.txt">Recorder</a>: Recording options
- <a href="https://www.tella.com/llms.txt">Tella overview</a>
````

### Sharing

**Source:** https://www.tella.com/sharing/llms.txt

````
# Tella Sharing

> Tella is an all-in-one screen recorder with AI video editing, that lets startups and entrepreneurs create quick video messages, social demos, and long-form videos without switching apps.

## Overview
Share videos instantly with a link, embed them anywhere, or export in up to 4K. No upload step — Tella hosts your videos automatically.

## Sharing Methods
- **Instant link**: auto-generated shareable link, ready as soon as you stop recording
- **Embed**: responsive player for websites, docs, and help centers
- **Export**: download as MP4 in up to 4K resolution

## Hosting Features
- Tella hosts all videos — no file size limits, no upload step
- Custom branding on the video page
- Custom domain (Premium plan)
- Password protection
- Domain restriction: limit playback to specific domains (Premium plan)
- Remove Tella branding (Premium plan)

## Video Page Features
- Title and description (AI-generated, manually editable)
- Video chapters
- Viewer comments and emoji reactions
- Call-to-action buttons
- Playback speed control
- AI-generated document from the video content

## Export Options
- MP4 video export up to 4K
- Audio-only export
- Separate clips export
- Raw recordings export
- Thumbnail export
- Subtitles export (SRT, VTT, TTML)
- Playback speed and timelapse exports
- 60 FPS export (Premium plan, or up to 5 minutes on Pro)

## Related
- <a href="https://www.tella.com/video-analytics/llms.txt">Video Analytics</a>: Track views and engagement
- <a href="https://www.tella.com/slack/llms.txt">Slack Integration</a>: Share in Slack
- <a href="https://www.tella.com/llms.txt">Tella overview</a>
````

### Video Analytics

**Source:** https://www.tella.com/video-analytics/llms.txt

````
# Tella Video Analytics

> Tella is an all-in-one screen recorder with AI video editing, that lets startups and entrepreneurs create quick video messages, social demos, and long-form videos without switching apps.

## Overview
Track views, watch time, and engagement for every video. See who's watching and how they interact with your content.

## What's Tracked
- Total views and unique viewers
- Average watch time and engagement percentage
- Per-viewer watch timeline and rewatch sections
- Traffic sources
- Viewer locations
- Conversion funnels: page open to CTA click

## Viewer Identification
- Identified viewers when email is provided
- Real-time notifications when viewers open your videos

## Analytics Scope
- Individual video analytics
- Playlist analytics
- Account-level / library-wide analytics

## Plan Differences
- **Pro**: total views, unique viewers, watch time, engagement, conversion funnels. Individual viewers, traffic sources, and locations limited to top 5. History up to 30 days.
- **Premium / Enterprise**: full individual viewer list, all traffic sources, all viewer locations, all-time history.

## Related
- <a href="https://www.tella.com/sharing/llms.txt">Sharing</a>: How videos are shared and hosted
- <a href="https://www.tella.com/pricing.md">Pricing</a>: Plan comparison
- <a href="https://www.tella.com/llms.txt">Tella overview</a>
````

### Mac app

**Source:** https://www.tella.com/mac/llms.txt

````
# Tella for Mac

> Tella is an all-in-one screen recorder with AI video editing, that lets startups and entrepreneurs create quick video messages, social demos, and long-form videos without switching apps.

## Overview
Tella's native macOS app is a screen recorder designed for Mac. Record any app, any window, any screen — not just your browser.

## Key Features
- Record any application, window, or full screen
- System audio capture (record what your computer plays)
- Multi-monitor support
- Camera recording with background blur
- 4K recording resolution
- 60 FPS export (Premium plan)
- Native support for Apple Silicon and Intel Macs
- Requires macOS 13 or later
- Free app with optional paid upgrades

## How it works
1. Download and install the Mac app
2. Choose what to record: screen, camera, or both
3. Record in clips — Tella auto-combines them
4. Edit with AI-powered tools in the web editor
5. Share instantly with a link or export as MP4

## Related
- <a href="https://www.tella.com/chrome/llms.txt">Chrome Extension</a>: Record from your browser
- <a href="https://www.tella.com/recorder/llms.txt">Recorder</a>: All recording options
- <a href="https://www.tella.com/llms.txt">Tella overview</a>
````

### Chrome extension

**Source:** https://www.tella.com/chrome/llms.txt

````
# Tella Chrome Extension

> Tella is an all-in-one screen recorder with AI video editing, that lets startups and entrepreneurs create quick video messages, social demos, and long-form videos without switching apps.

## Overview
Record your screen directly from Chrome. Capture your tab, camera, and microphone with one click — no app install required.

## Key Features
- Record current tab, entire screen, or camera only
- Combine sources: screen + camera bubble
- Recordings auto-upload to your Tella cloud account
- Works with any website or web app
- Access recordings from any device
- Free extension with optional paid upgrades

## How it works
1. Install the Chrome extension from the Chrome Web Store
2. Click the Tella icon in your browser toolbar
3. Choose what to record: tab, screen, camera, or a combination
4. Record, and the video auto-uploads to your Tella account
5. Edit and share from the Tella web app

## Related
- <a href="https://www.tella.com/mac/llms.txt">Mac App</a>: Native macOS recorder for any app or window
- <a href="https://www.tella.com/recorder/llms.txt">Recorder</a>: All recording options
- <a href="https://www.tella.com/llms.txt">Tella overview</a>
````

### Slack app

**Source:** https://www.tella.com/slack/llms.txt

````
# Tella Slack Integration

> Tella is an all-in-one screen recorder with AI video editing, that lets startups and entrepreneurs create quick video messages, social demos, and long-form videos without switching apps.

## Overview
Share videos where your team already works. When you paste a Tella link in Slack, it unfurls with a rich video preview — thumbnail, title, and duration.

## Key Features
- Rich video previews automatically unfurl in Slack channels
- Free to install for any Tella account
- Easy setup: connect via Settings > Integrations
- Each team member needs their own Tella account
- Minimal permissions: only unfurls Tella links and posts in invited channels

## Related
- <a href="https://www.tella.com/teams/llms.txt">Tella for Teams</a>: Team video collaboration
- <a href="https://www.tella.com/sharing/llms.txt">Sharing</a>: All sharing options
- <a href="https://www.tella.com/llms.txt">Tella overview</a>
````

### Teams

**Source:** https://www.tella.com/teams/llms.txt

````
# Tella for Teams

> Tella is an all-in-one screen recorder with AI video editing, that lets startups and entrepreneurs create quick video messages, social demos, and long-form videos without switching apps.

## Overview
Empower your team with async video. Record, edit, and share video updates, walkthroughs, and training — all in one place. Viewers are always free.

## Use Cases
- Video messages and async updates
- Product demos and tutorials
- Long-form training and onboarding content

## Key Features
- Drag-and-drop migration from Loom or batch import from desktop
- Integrations: embed in Slack, create Linear issues, generate Notion docs
- Ultra-fast creation: optimized uploading, editing, and rendering
- Unlimited viewers with advanced permissions
- Custom branding and custom domains
- SSO / SAML and SCIM (Enterprise plan)
- Built-in analytics and transcription search

## Team Roles
- Members: create, edit, and share videos
- Owners: manage billing and users
- Viewers: watch-only access (free, unlimited)

## Pricing
- Pro: $13/mo per creator (annual) or $26/mo monthly
- Premium: $19/mo per creator (annual) or $39/mo monthly
- Enterprise: custom pricing
- Viewers are always free
- All plans include a 7-day free trial

## Limits
- 2-hour recording cap per clip (combine clips for longer)
- 5GB max file upload
- Unlimited storage and bandwidth on paid plans

## Related
- <a href="https://www.tella.com/pricing.md">Pricing</a>: Full plan comparison
- <a href="https://www.tella.com/slack/llms.txt">Slack Integration</a>: Share videos in Slack
- <a href="https://www.tella.com/llms.txt">Tella overview</a>
````

### Auto Cut

**Source:** https://www.tella.com/auto-cut/llms.txt

````
# Auto Cut by Tella

> Tella is an all-in-one screen recorder with AI video editing, that lets startups and entrepreneurs create quick video messages, social demos, and long-form videos without switching apps. Recording, editing and sharing in one tool.

## Core Features

### Remove Silences Automatically
- Tella analyzes the recording's audio and transcript to find all the silences
- Users set a minimum duration for a silence to be removed
- Tella automatically removes all the silences above the minimum threshold

### Remove Filler Words Automatically
- Tella analyzes the recording's audio and transcript to find filler words and hesitation sounds, such as "um", "ah", "uh" and others
- Tella automatically removes all the filler words

### Remove Buffers Automatically
- "Buffers" are silent parts at the start and end of a video
- At the start of a video this is usually when a creator might collect their thoughts before speaking
- At the end of a video is usually when the creator stops speaking and they look for the stop button in the Tella UI.
- Tella detects buffers and removes them automatically

### Find and Remove Mistakes
- Tella uses AI to find mistakes such as repetitions, restarts, and other moments that disrupt the video's flow
- Users can remove the mistakes Tella finds one-by-one or all at once

### Edit with the Transcript
- Edit videos by editing the transcript
- Users can remove words, phrases - even whole passages of text - to cut parts from the video

## Why it matters
- Cutting and trimming is boring, manual work - Auto Cut automates it
- Manually finding mistakes is error prone - AI uncovers mistakes that users miss

## Related pages
- <a href="https://www.tella.com/auto-zoom/llms.txt">Auto Zoom</a>: Add engaging zoom effects to videos, automatically
- <a href="https://www.tella.com/auto-layouts/llms.txt">Auto Layouts</a>: Create dynamic videos with engaging layout changes
- <a href="https://www.tella.com/studio-voice/llms.txt">Studio Voice</a>: AI powered audio enhancement and background noise removal
````

### Auto Zoom

**Source:** https://www.tella.com/auto-zoom/llms.txt

````
# Auto Zoom by Tella

> Tella is an all-in-one screen recorder with AI video editing, that lets startups and entrepreneurs create quick video messages, social demos, and long-form videos without switching apps. Recording, editing and sharing in one tool.

## Core Features

### Zoom on clicks
- Zooms are added automatically based on where users click in their screen recording
- Zoom effects pan around the screen to follow the cursor's movement

### Style presets
- Presets determine how zooms are automatically added to a video
- Users can choose between subtle, moderate and intense
- Subtle adds shallow zooms, less frequently and intense adds deep zooms, frequently

### Fine tune
- Users can adjust a zoom's scale from 100% to 350%
- Users can set a manual target for a zoom
- Users can adjust a zoom's duration and start time on the video's timeline

## Why it matters
- Turn any screen recording into eye catching content with Auto Zooms
- Highlight small text and important details

## Related pages
- <a href="https://www.tella.com/auto-cut/llms.txt">Auto Cut</a>: Remove mistakes, silences and filler words automatically
- <a href="https://www.tella.com/auto-layouts/llms.txt">Auto Layouts</a>: Create dynamic videos with engaging layout changes
- <a href="https://www.tella.com/studio-voice/llms.txt">Studio Voice</a>: AI powered audio enhancement and background noise removal
````

### Auto Layouts

**Source:** https://www.tella.com/auto-layouts/llms.txt

````
# Auto Layouts by Tella

> Tella is an all-in-one screen recorder with AI video editing, that lets startups and entrepreneurs create quick video messages, social demos, and long-form videos without switching apps. Recording, editing and sharing in one tool.

Auto Layouts analyzes every second of your video to figure out the right edit, every time. It looks for speech, gestures, eye contact and more to determine when to emphasize the camera. It checks for screen activity, cursor movement, and other signals to determine screen emphasis. 

## Core Features
- Users get expert edits throughout their videos, e.g. intros, outros, cutaways, punch-ins and more
- Users can pick templates to match their video's style
- Layouts are generated automatically
- Users can adjust layout duration and start time on the timeline

## Why it matters
- There's no learning curve to create a dynamic, engaging video
- Users save time on editing that they can reallocate their time to distributing videos, making more videos, or running their business
- Users can iterate or try new creative directions with a couple clicks, unblocking creativity

## Related pages
- <a href="https://www.tella.com/auto-cut/llms.txt">Auto Cut</a>: Remove mistakes, silences and filler words automatically
- <a href="https://www.tella.com/auto-zoom/llms.txt">Auto Zoom</a>: Add engaging zoom effects to videos, automatically
- <a href="https://www.tella.com/studio-voice/llms.txt">Studio Voice</a>: AI powered audio enhancement and background noise removal
````

### Studio Voice

**Source:** https://www.tella.com/studio-voice/llms.txt

````
# Studio Voice by Tella

> Tella is an all-in-one screen recorder with AI video editing, that lets startups and entrepreneurs create quick video messages, social demos, and long-form videos without switching apps. Recording, editing and sharing in one tool.

## Summary
Studio Voice automatically enhances your audio and removes background noise.

## Core Features
- Audio is enhanced using AI to create a studio-quality sound
- Volume is boosted to fix quiet or distant microphones
- Isolates voice and removes background noise

## How it works
- Tella uses state-of-the-art AI models to enhance audio quality
- It sends the audio track to the AI model to be enhanced
- Once the enhanced version is ready the video is updated with the new audio
- Users can toggle between the enhanced audio and the original
- When additional video clips are added to the video Tella will automatically enhance the audio of the new clips to match the rest of the video

## Why it matters
- There's no need to purchase expensive equipment to get professional-sounding audio
- Users can record videos that sound great, no matter where they are
- Users can publish videos with confidence knowing their audio sounds great 

## Related pages
- <a href="https://www.tella.com/auto-cut/llms.txt">Auto Cut</a>: Remove mistakes, silences and filler words automatically
- <a href="https://www.tella.com/auto-zoom/llms.txt">Auto Zoom</a>: Add engaging zoom effects to videos, automatically
- <a href="https://www.tella.com/auto-layouts/llms.txt">Auto Layouts</a>: Create dynamic videos with engaging layout changes
````

### For Education

**Source:** https://www.tella.com/for-education/llms.txt

````
# Tella for Education

> Free access for teachers and students. Verified educators at accredited institutions get Tella Pro free for 6 months so they can record, edit, and share videos for the classroom.

## What you get

Qualifying educators and students get Tella Pro free for 6 months. That includes everything in the Pro plan:
- Unlimited video recording (no 7-day expiry)
- 6 hour recording length per clip
- AI-powered editing tools (mistakes finder, Auto Cut, Auto Layouts, Auto Zoom, Studio Voice)
- Transcription in 106 languages
- Share instantly with a link
- Export in up to 4K
- Built-in analytics (views, watch time, engagement, conversion funnels)
- Email support

The education discount is limited to one user per workspace. If your school or department needs access for multiple users, email sales+education@tella.com about an Education Team plan.

## Who qualifies

Teachers, professors, and students at accredited educational institutions are eligible. You need a Tella account registered with your school's email address (e.g. you@university.edu). Personal email addresses don't qualify.

## How to apply

Before you submit the form, create a Tella account with your school email at https://www.tella.tv/api/signup — the application checks that the email matches an existing account.

Then fill out the apply-now form on https://www.tella.com/for-education with:
- Your full name
- Your educational institution's website
- Your school email address (the same one you used for your Tella account)

Turnaround is a few days. Once approved, Pro is applied to your account for 6 months.

## Teams and departments

Multiple teachers or a whole department can get access together via an Education Team plan. Email sales+education@tella.com with the number of users you need and a brief description of how you'll use Tella.

## Common questions

### How long is the free access?
6 months of Pro, counted from approval. It is not a paid subscription: nothing renews automatically and there is no charge when the term ends. The account simply drops back to no Pro access. The free term is granted once per workspace. If you still need Tella after the 6 months, you can add a card and keep Pro for 50% off the current individual Pro price. We re-check education eligibility every 12 months, and the discount is available for up to 4 years in total.

### Can I use my personal email?
No — applications need a school email address tied to your Tella account so we can verify eligibility.

### Does this cover the Premium plan?
The self-serve education program is for Pro only. For Premium features (custom domains, advanced analytics), you can upgrade to Premium and then contact sales+education@tella.com about an education discount.

### Is there a student-only plan?
Students use the same program as teachers. Apply with your school email and cite that you're a student on the form.
````

### For Nonprofit

**Source:** https://www.tella.com/for-nonprofit/llms.txt

````
# Tella for Nonprofits

> Verified nonprofits get 50% off Tella Pro or Premium. Forever. No expiry as long as the organization maintains nonprofit status.

## The offer

Verified nonprofits get 50% off a Tella Pro or Premium subscription. The discount applies for as long as your organization maintains nonprofit status — there is no expiry date and no annual renewal.

The discount stacks with annual billing. Pro on annual billing drops from $13/user/month to about $6.50/user/month, and Premium drops from $19/user/month to about $9.50/user/month.

## Who qualifies

We offer the nonprofit discount to verified charitable organizations, including:
- U.S. registered 501(c)(3) nonprofits
- Registered charities in Canada, the UK, and other eligible nations
- NGOs with verified charitable status

You'll need valid documentation of your nonprofit status during verification (e.g. IRS determination letter, charity registration number, or equivalent).

## What's included

Everything in your chosen plan at half price. On the Pro plan that includes:
- Unlimited video recording
- AI-powered editing (Auto Cut, Auto Layouts, Auto Zoom, Studio Voice)
- Cloud hosting and instant sharing
- Team workspaces
- Export in up to 4K
- Speaker notes, transitions, zoom effects, and custom backgrounds

Upgrade to Premium for custom domains, domain restriction, white-label, and advanced analytics — all at 50% off.

## How to apply

Before you submit the form, create a Tella account with your work email at https://www.tella.tv/api/signup — the application checks that the email matches an existing account.

Then fill out the apply-now form on https://www.tella.com/for-nonprofit with:
- Your full name
- Your work email (the same one you used for your Tella account)
- Your organization's name and website
- Tax ID / registration number / EIN
- A short note on your organization's mission and how you plan to use Tella

Turnaround is a few business days. Once approved, the 50% discount is applied to your account.

## Common questions

### Does the discount expire?
No. As long as your organization remains a verified nonprofit, the 50% discount continues indefinitely.

### Can I use a personal email to apply?
No — applications need a work email tied to your Tella account so we can verify eligibility.

### Does the discount apply to Enterprise?
The self-serve nonprofit program covers Pro and Premium. For Enterprise pricing, email sales@tella.com.

### Can I switch between Pro and Premium later?
Yes. The 50% discount applies to whichever of Pro or Premium your workspace is on. You can upgrade or downgrade at any time from billing settings.
````

---

## Appendix B — URLs present in page markup but returning HTTP 404

- `https://www.tella.com/blur`
- `https://www.tella.com/filler-word-removal`
- `https://www.tella.com/text-based-editing`

All three appear as `href` values in the homepage markup (apparently planned feature pages) but are not live. On the homepage they sit alongside the AI-editing feature copy.

## Appendix C — Off-sitemap live pages found via nav / footer / llms.txt

`/mcp`, `/media`, `/overlays`, `/switch`, `/resources`, `/updates`, plus the whole `/docs/*` developer-docs app and `/help/*` help-centre app. Full list with descriptions is in `00-sitemap-urls.md` section T.
