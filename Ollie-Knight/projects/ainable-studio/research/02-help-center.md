# Tella Help Center — Complete Verbatim Capture

Source: Tella's official help centre / knowledge base, hosted on Mintlify.
Canonical entry points: <https://help.tella.com> and <https://www.tella.com/docs/help> (help.tella.com redirects/serves the same content as www.tella.com/docs).
Raw markdown for any article is available by appending `.md` to its URL (e.g. `https://www.tella.com/docs/help/tips/keyboard-shortcuts.md`).
Index files: <https://help.tella.com/llms.txt> (full page index), <https://help.tella.com/sitemap.xml>. `llms-full.txt` returns 404.

Captured: 2026-09-07. Articles captured: 208 (every `/docs/help/` URL present in both the sitemap and llms.txt — the two lists match exactly, so this is the complete help centre).

Everything below is **verbatim**. The only modifications are: (a) the three-line "Documentation Index" preamble that Mintlify prepends to every raw `.md` file has been stripped, and (b) every heading inside an article has been demoted one level so each article sits under a single `##` section. Mintlify component tags (`<Note>`, `<Warning>`, `<Tip>`, `<Info>`, `<Steps>`, `<Step>`, `<Accordion>`, `<Card>`, `<Frame>`, `<Tabs>`, `<Tab>`, `<CardGroup>`, `<Columns>`, `<Check>`) are left exactly as authored.

Note on scope: this file covers `/docs/help/*` only. The developer docs (`/docs/introduction`, `/docs/quickstart`, `/docs/authentication`, `/docs/api-reference/*`, `/docs/webhooks`, `/docs/embed-api`, `/docs/media-library-api`, `/docs/mcp-server`, `/docs/rate-limiting`, `/docs/versioning`, `/docs/changelog`, `/docs/changelog/mac-app`, `/docs/changelog/windows-app`, `/docs/ai-onboarding`) live at the same host but are a separate section.

---

## Full article index

1. [Bulk select videos](#1-bulk-select-videos) — `https://www.tella.com/docs/help/account/bulk-select-videos`
2. [Change your Tella email](#2-change-your-tella-email) — `https://www.tella.com/docs/help/account/change-email`
3. [Change your email to one that already exists in Tella](#3-change-your-email-to-one-that-already-exists-in-tella) — `https://www.tella.com/docs/help/account/change-your-email-to-one-that-already-exists`
4. [Dark mode](#4-dark-mode) — `https://www.tella.com/docs/help/account/dark-mode`
5. [Delete your Tella account](#5-delete-your-tella-account) — `https://www.tella.com/docs/help/account/delete-account`
6. [How to check what email you're logged in with on the Tella Mac app](#6-how-to-check-what-email-you-re-logged-in-with-on-the-tella-mac-app) — `https://www.tella.com/docs/help/account/mac-app-account`
7. [Manage active sessions](#7-manage-active-sessions) — `https://www.tella.com/docs/help/account/manage-sessions`
8. [Notification settings](#8-notification-settings) — `https://www.tella.com/docs/help/account/notification-settings`
9. [Set your preferences](#9-set-your-preferences) — `https://www.tella.com/docs/help/account/preferences`
10. [How can I recover a deleted video?](#10-how-can-i-recover-a-deleted-video) — `https://www.tella.com/docs/help/account/recover-deleted-video`
11. [How to reset your password](#11-how-to-reset-your-password) — `https://www.tella.com/docs/help/account/reset-your-password`
12. [Switch from Google to email and password login](#12-switch-from-google-to-email-and-password-login) — `https://www.tella.com/docs/help/account/switch-from-google-to-email-password-login`
13. [Set your transcription language](#13-set-your-transcription-language) — `https://www.tella.com/docs/help/account/transcription-language`
14. [Organize your videos with tags](#14-organize-your-videos-with-tags) — `https://www.tella.com/docs/help/account/video-tags`
15. [Add your custom domain](#15-add-your-custom-domain) — `https://www.tella.com/docs/help/admin/add-your-custom-domain`
16. [Create a new workspace](#16-create-a-new-workspace) — `https://www.tella.com/docs/help/admin/create-a-new-workspace`
17. [Set default CTA buttons for your workspace](#17-set-default-cta-buttons-for-your-workspace) — `https://www.tella.com/docs/help/admin/cta-button`
18. [Customize your branding](#18-customize-your-branding) — `https://www.tella.com/docs/help/admin/customize-your-branding`
19. [Default embed domains](#19-default-embed-domains) — `https://www.tella.com/docs/help/admin/default-embed-domains`
20. [Delete a workspace](#20-delete-a-workspace) — `https://www.tella.com/docs/help/admin/delete-workspace`
21. [Invite a new member to your Tella workspace](#21-invite-a-new-member-to-your-tella-workspace) — `https://www.tella.com/docs/help/admin/invite-a-new-member-to-your-tella-workspace`
22. [Join an existing workspace](#22-join-an-existing-workspace) — `https://www.tella.com/docs/help/admin/join-an-existing-workspace`
23. [Move videos to another workspace or account](#23-move-videos-to-another-workspace-or-account) — `https://www.tella.com/docs/help/admin/move-videos-between-workspaces`
24. [How to remove a member from your Tella workspace](#24-how-to-remove-a-member-from-your-tella-workspace) — `https://www.tella.com/docs/help/admin/remove-member-from-tella-workspace`
25. [SCIM provisioning](#25-scim-provisioning) — `https://www.tella.com/docs/help/admin/scim-provisioning`
26. [Set default video permissions](#26-set-default-video-permissions) — `https://www.tella.com/docs/help/admin/set-default-video-permissions`
27. [Set up SSO](#27-set-up-sso) — `https://www.tella.com/docs/help/admin/set-up-sso`
28. [Transfer workspace ownership](#28-transfer-workspace-ownership) — `https://www.tella.com/docs/help/admin/transfer-workspace-ownership`
29. [Add billing details to your invoice](#29-add-billing-details-to-your-invoice) — `https://www.tella.com/docs/help/billing/add-billing-details-to-invoice`
30. [Apply for Tella for Education](#30-apply-for-tella-for-education) — `https://www.tella.com/docs/help/billing/apply-for-tella-for-education`
31. [How do I cancel my free trial?](#31-how-do-i-cancel-my-free-trial) — `https://www.tella.com/docs/help/billing/cancel-free-trial`
32. [Download past Tella invoices](#32-download-past-tella-invoices) — `https://www.tella.com/docs/help/billing/download-tella-invoices`
33. [Can I extend my free trial?](#33-can-i-extend-my-free-trial) — `https://www.tella.com/docs/help/billing/extend-free-trial`
34. [How do I cancel my subscription?](#34-how-do-i-cancel-my-subscription) — `https://www.tella.com/docs/help/billing/how-do-i-cancel-my-subscription`
35. [How the 7-day free trial works (and is there a free plan?)](#35-how-the-7-day-free-trial-works-and-is-there-a-free-plan) — `https://www.tella.com/docs/help/billing/how-the-free-trial-works`
36. [Can I pause my Tella subscription?](#36-can-i-pause-my-tella-subscription) — `https://www.tella.com/docs/help/billing/pause-subscription`
37. [Subscribe to a Tella plan](#37-subscribe-to-a-tella-plan) — `https://www.tella.com/docs/help/billing/subscribe-to-a-plan`
38. [Switch between Tella Pro and Premium](#38-switch-between-tella-pro-and-premium) — `https://www.tella.com/docs/help/billing/switch-between-pro-and-premium`
39. [Switch between monthly and annual billing](#39-switch-between-monthly-and-annual-billing) — `https://www.tella.com/docs/help/billing/switch-billing-interval`
40. [Understanding your Tella bill](#40-understanding-your-tella-bill) — `https://www.tella.com/docs/help/billing/understanding-your-bill`
41. [Workspace shows as unpaid even though you paid](#41-workspace-shows-as-unpaid-even-though-you-paid) — `https://www.tella.com/docs/help/billing/workspace-shows-as-unpaid`
42. [Zoom in on screen recordings](#42-zoom-in-on-screen-recordings) — `https://www.tella.com/docs/help/editing/add-a-zoom`
43. [Add background music to your video](#43-add-background-music-to-your-video) — `https://www.tella.com/docs/help/editing/add-background-music-to-your-video`
44. [Add your logo to videos](#44-add-your-logo-to-videos) — `https://www.tella.com/docs/help/editing/add-your-logo-to-videos`
45. [Adjust audio levels](#45-adjust-audio-levels) — `https://www.tella.com/docs/help/editing/adjust-audio-levels`
46. [Adjust your camera frame](#46-adjust-your-camera-frame) — `https://www.tella.com/docs/help/editing/adjust-your-camera-frame`
47. [Animation style](#47-animation-style) — `https://www.tella.com/docs/help/editing/animation-style`
48. [How to blur sensitive information or highlight information on the screen](#48-how-to-blur-sensitive-information-or-highlight-information-on-the-screen) — `https://www.tella.com/docs/help/editing/blurring-and-highlighting`
49. [Change canvas size](#49-change-canvas-size) — `https://www.tella.com/docs/help/editing/change-canvas-size`
50. [Chapters](#50-chapters) — `https://www.tella.com/docs/help/editing/chapters`
51. [Create your custom transcript dictionary](#51-create-your-custom-transcript-dictionary) — `https://www.tella.com/docs/help/editing/create-your-custom-transcript-dictionary`
52. [Crop screen recordings](#52-crop-screen-recordings) — `https://www.tella.com/docs/help/editing/crop-screen-recordings`
53. [Custom layouts](#53-custom-layouts) — `https://www.tella.com/docs/help/editing/custom-layouts`
54. [Customize the animated cursor](#54-customize-the-animated-cursor) — `https://www.tella.com/docs/help/editing/customize-animated-cursor`
55. [How to edit a video](#55-how-to-edit-a-video) — `https://www.tella.com/docs/help/editing/edit-a-video`
56. [Edit with the transcript](#56-edit-with-the-transcript) — `https://www.tella.com/docs/help/editing/edit-the-transcript-of-a-tella-video`
57. [Adjust playback speed in the editor](#57-adjust-playback-speed-in-the-editor) — `https://www.tella.com/docs/help/editing/editor-playback-speed`
58. [Find & replace subtitles](#58-find-replace-subtitles) — `https://www.tella.com/docs/help/editing/find-replace-subtitles`
59. [Low-res mode (edit faster)](#59-low-res-mode-edit-faster) — `https://www.tella.com/docs/help/editing/low-res-mode`
60. [Add media overlays](#60-add-media-overlays) — `https://www.tella.com/docs/help/editing/media-overlays`
61. [Mirror (or flip) your camera](#61-mirror-or-flip-your-camera) — `https://www.tella.com/docs/help/editing/mirror-or-flip-your-camera`
62. [Work with the multi-track timeline](#62-work-with-the-multi-track-timeline) — `https://www.tella.com/docs/help/editing/multi-track-timeline`
63. [Overlays overview](#63-overlays-overview) — `https://www.tella.com/docs/help/editing/overlays`
64. [Backgrounds](#64-backgrounds) — `https://www.tella.com/docs/help/editing/pick-a-background`
65. [Remix & reuse videos and clips](#65-remix-reuse-videos-and-clips) — `https://www.tella.com/docs/help/editing/remix-and-reuse-videos-and-clips`
66. [Remove silences](#66-remove-silences) — `https://www.tella.com/docs/help/editing/remove-silences-automatically`
67. [How to replace a section of your video in Tella](#67-how-to-replace-a-section-of-your-video-in-tella) — `https://www.tella.com/docs/help/editing/replace-a-section-of-your-video`
68. [Retranscribe a video](#68-retranscribe-a-video) — `https://www.tella.com/docs/help/editing/retranscribe-a-video`
69. [Show one word at a time in captions](#69-show-one-word-at-a-time-in-captions) — `https://www.tella.com/docs/help/editing/show-one-word-at-a-time-in-captions`
70. [Social safe zones](#70-social-safe-zones) — `https://www.tella.com/docs/help/editing/social-safe-zones`
71. [Add sound effects](#71-add-sound-effects) — `https://www.tella.com/docs/help/editing/sound-effects`
72. [Studio Voice (audio enhancement)](#72-studio-voice-audio-enhancement) — `https://www.tella.com/docs/help/editing/studio-voice-audio-enhancement`
73. [Style subtitles](#73-style-subtitles) — `https://www.tella.com/docs/help/editing/style-subtitles`
74. [Add text to your video](#74-add-text-to-your-video) — `https://www.tella.com/docs/help/editing/text-overlays`
75. [Cut and split clips](#75-cut-and-split-clips) — `https://www.tella.com/docs/help/editing/trim-and-split-clips`
76. [Auto layouts](#76-auto-layouts) — `https://www.tella.com/docs/help/editing/use-auto-layouts`
77. [Borders](#77-borders) — `https://www.tella.com/docs/help/editing/use-borders`
78. [Layouts](#78-layouts) — `https://www.tella.com/docs/help/editing/use-layouts`
79. [Add media (B-roll)](#79-add-media-b-roll) — `https://www.tella.com/docs/help/editing/use-media`
80. [Multiple layouts](#80-multiple-layouts) — `https://www.tella.com/docs/help/editing/use-multi-layouts`
81. [Embed Tella videos in email](#81-embed-tella-videos-in-email) — `https://www.tella.com/docs/help/embed-videos/embed-tella-videos-in-email`
82. [Embed Tella videos in Google Docs, Sheets, and Slides](#82-embed-tella-videos-in-google-docs-sheets-and-slides) — `https://www.tella.com/docs/help/embed-videos/embed-tella-videos-in-google-docs-sheets-and-slides`
83. [Embed Tella videos in Mintlify](#83-embed-tella-videos-in-mintlify) — `https://www.tella.com/docs/help/embed-videos/embed-tella-videos-in-mintlify`
84. [Batch export videos](#84-batch-export-videos) — `https://www.tella.com/docs/help/export-videos/batch-export-videos`
85. [Change export speed (download your video sped up or slowed down)](#85-change-export-speed-download-your-video-sped-up-or-slowed-down) — `https://www.tella.com/docs/help/export-videos/change-export-speed`
86. [Change video speed for free](#86-change-video-speed-for-free) — `https://www.tella.com/docs/help/export-videos/change-video-speed-for-free`
87. [Download SRT and VTT subtitle files](#87-download-srt-and-vtt-subtitle-files) — `https://www.tella.com/docs/help/export-videos/download-srt-vtt-subtitles`
88. [Export or download fails, errors out, or gets stuck](#88-export-or-download-fails-errors-out-or-gets-stuck) — `https://www.tella.com/docs/help/export-videos/export-or-download-fails-or-stuck`
89. [Export raw camera and screen recordings](#89-export-raw-camera-and-screen-recordings) — `https://www.tella.com/docs/help/export-videos/export-raw-recordings`
90. [Export clips separately](#90-export-clips-separately) — `https://www.tella.com/docs/help/export-videos/export-separate-clips`
91. [Timelapse video](#91-timelapse-video) — `https://www.tella.com/docs/help/export-videos/timelapse-video`
92. [YouTube chapters](#92-youtube-chapters) — `https://www.tella.com/docs/help/export-videos/youtube-chapters`
93. [How to batch upload multiple videos from your computer](#93-how-to-batch-upload-multiple-videos-from-your-computer) — `https://www.tella.com/docs/help/faq/batch-upload`
94. [Can I combine two separate recordings into one video?](#94-can-i-combine-two-separate-recordings-into-one-video) — `https://www.tella.com/docs/help/faq/combine-separate-recordings`
95. [Do you have any storage or bandwidth limits?](#95-do-you-have-any-storage-or-bandwidth-limits) — `https://www.tella.com/docs/help/faq/do-you-have-any-storage-or-bandwidth-limits`
96. [Can I hide or close the Setup sidebar in the editor?](#96-can-i-hide-or-close-the-setup-sidebar-in-the-editor) — `https://www.tella.com/docs/help/faq/hide-or-close-editor-sidebar`
97. [How to migrate your videos from Loom to Tella](#97-how-to-migrate-your-videos-from-loom-to-tella) — `https://www.tella.com/docs/help/faq/migrate-from-loom`
98. [Can I record with multiple cameras?](#98-can-i-record-with-multiple-cameras) — `https://www.tella.com/docs/help/faq/multiple-cameras`
99. [Does Tella add branding or a watermark to my videos?](#99-does-tella-add-branding-or-a-watermark-to-my-videos) — `https://www.tella.com/docs/help/faq/tella-branding-on-videos`
100. [Minimum usage requirements](#100-minimum-usage-requirements) — `https://www.tella.com/docs/help/faq/usage-requirements`
101. [Can I use Tella on my phone or iPad?](#101-can-i-use-tella-on-my-phone-or-ipad) — `https://www.tella.com/docs/help/faq/use-tella-on-mobile`
102. [Can I use a virtual background behind my camera? (Green screen effect)](#102-can-i-use-a-virtual-background-behind-my-camera-green-screen-effect) — `https://www.tella.com/docs/help/faq/virtual-camera-background`
103. [What audio bitrate does Tella record in?](#103-what-audio-bitrate-does-tella-record-in) — `https://www.tella.com/docs/help/faq/what-audio-bitrate-do-you-record-in`
104. [What happens when my Tella subscription ends?](#104-what-happens-when-my-tella-subscription-ends) — `https://www.tella.com/docs/help/faq/what-happens-when-my-tella-subscription-ends`
105. [Actions and triggers available in Tella-Zapier integration](#105-actions-and-triggers-available-in-tella-zapier-integration) — `https://www.tella.com/docs/help/integrations/actions-and-triggers-available-in-tella-zapier-integration`
106. [Agent skills guide](#106-agent-skills-guide) — `https://www.tella.com/docs/help/integrations/agent-skills`
107. [Create and manage API keys](#107-create-and-manage-api-keys) — `https://www.tella.com/docs/help/integrations/api-keys`
108. [Automate help center article creation from Tella videos using Zapier](#108-automate-help-center-article-creation-from-tella-videos-using-zapier) — `https://www.tella.com/docs/help/integrations/automate-help-center-article-creation-from-tella-videos-using-zapier`
109. [Automate help desk articles with Tella and Relay](#109-automate-help-desk-articles-with-tella-and-relay) — `https://www.tella.com/docs/help/integrations/automate-help-desk-articles-with-tella-and-relay-app`
110. [How to connect Tella and Zapier and create Zaps](#110-how-to-connect-tella-and-zapier-and-create-zaps) — `https://www.tella.com/docs/help/integrations/connect-tella-with-zapier`
111. [Embed Tella videos in Linear](#111-embed-tella-videos-in-linear) — `https://www.tella.com/docs/help/integrations/embed-tella-videos-in-linear`
112. [Intercom integration](#112-intercom-integration) — `https://www.tella.com/docs/help/integrations/intercom-integration`
113. [Linear integration](#113-linear-integration) — `https://www.tella.com/docs/help/integrations/linear-integration`
114. [Tella MCP Server](#114-tella-mcp-server) — `https://www.tella.com/docs/help/integrations/mcp-server`
115. [Notion integration](#115-notion-integration) — `https://www.tella.com/docs/help/integrations/notion-integration`
116. [Integrations](#116-integrations) — `https://www.tella.com/docs/help/integrations/overview`
117. [Public API and webhooks](#117-public-api-and-webhooks) — `https://www.tella.com/docs/help/integrations/public-api-and-webhooks`
118. [Set up webhooks](#118-set-up-webhooks) — `https://www.tella.com/docs/help/integrations/set-up-webhooks`
119. [Slack integration](#119-slack-integration) — `https://www.tella.com/docs/help/integrations/slack-integration`
120. [Publish Tella videos to YouTube with an agent skill](#120-publish-tella-videos-to-youtube-with-an-agent-skill) — `https://www.tella.com/docs/help/integrations/tella-to-youtube-agent-skill`
121. [FAQ](#121-faq) — `https://www.tella.com/docs/help/introduction/faq`
122. [Getting started with Tella](#122-getting-started-with-tella) — `https://www.tella.com/docs/help/introduction/getting-started`
123. [Glossary](#123-glossary) — `https://www.tella.com/docs/help/introduction/glossary`
124. [Plans](#124-plans) — `https://www.tella.com/docs/help/introduction/plans`
125. [Video tutorials](#125-video-tutorials) — `https://www.tella.com/docs/help/introduction/tutorials`
126. [Welcome to Tella](#126-welcome-to-tella) — `https://www.tella.com/docs/help/introduction/welcome`
127. [Can't record on Mac? Check screen, camera, and mic permissions.](#127-can-t-record-on-mac-check-screen-camera-and-mic-permissions) — `https://www.tella.com/docs/help/mac-app/cant-record-on-mac-check-screen-camera-and-mic-permissions`
128. [Why do I see the low disk space warning on the Mac app?](#128-why-do-i-see-the-low-disk-space-warning-on-the-mac-app) — `https://www.tella.com/docs/help/mac-app/mac-app-low-disk-space-warning`
129. [Mac app system requirements](#129-mac-app-system-requirements) — `https://www.tella.com/docs/help/mac-app/mac-app-system-requirements`
130. [Change your camera background](#130-change-your-camera-background) — `https://www.tella.com/docs/help/recording/blur-your-camera-background`
131. [Choose what to record](#131-choose-what-to-record) — `https://www.tella.com/docs/help/recording/choose-what-to-record`
132. [Permissions for camera, mic & screen on the web app and Chrome extension](#132-permissions-for-camera-mic-screen-on-the-web-app-and-chrome-extension) — `https://www.tella.com/docs/help/recording/grant-permissions-for-camera-mic-screen-on-the-web-app-and-chrome-extension`
133. [Re-record clips](#133-re-record-clips) — `https://www.tella.com/docs/help/recording/re-record-clips`
134. [Record a video using the Chrome extension](#134-record-a-video-using-the-chrome-extension) — `https://www.tella.com/docs/help/recording/record-a-video-using-the-chrome-extension`
135. [Record a video using the Mac app](#135-record-a-video-using-the-mac-app) — `https://www.tella.com/docs/help/recording/record-a-video-using-the-mac-app`
136. [Record a video using the web app](#136-record-a-video-using-the-web-app) — `https://www.tella.com/docs/help/recording/record-a-video-using-the-web-app`
137. [Record a video using the Windows app](#137-record-a-video-using-the-windows-app) — `https://www.tella.com/docs/help/recording/record-a-video-using-the-windows-app`
138. [Record camera only on Mac](#138-record-camera-only-on-mac) — `https://www.tella.com/docs/help/recording/record-camera-only-on-mac`
139. [Record faster with quick mode](#139-record-faster-with-quick-mode) — `https://www.tella.com/docs/help/recording/record-faster-with-quick-mode`
140. [Record a slideshow presentation](#140-record-a-slideshow-presentation) — `https://www.tella.com/docs/help/recording/record-slideshow-presentation`
141. [Recover a cancelled or errored recording](#141-recover-a-cancelled-or-errored-recording) — `https://www.tella.com/docs/help/recording/recover-a-cancelled-recording`
142. [How can I recover a deleted clip?](#142-how-can-i-recover-a-deleted-clip) — `https://www.tella.com/docs/help/recording/recover-a-deleted-clip`
143. [See yourself while recording with picture-in-picture](#143-see-yourself-while-recording-with-picture-in-picture) — `https://www.tella.com/docs/help/recording/see-yourself-while-recording-with-picture-in-picture`
144. [Upload existing videos](#144-upload-existing-videos) — `https://www.tella.com/docs/help/recording/upload-existing-videos`
145. [How to use clips](#145-how-to-use-clips) — `https://www.tella.com/docs/help/recording/use-clips`
146. [Use speaker notes while recording (teleprompter)](#146-use-speaker-notes-while-recording-teleprompter) — `https://www.tella.com/docs/help/recording/use-speaker-notes-while-recording`
147. [Refer and earn](#147-refer-and-earn) — `https://www.tella.com/docs/help/referrals/refer-and-earn`
148. [How to adjust viewer playback speed](#148-how-to-adjust-viewer-playback-speed) — `https://www.tella.com/docs/help/sharing/adjust-viewer-playback-speed`
149. [Video analytics](#149-video-analytics) — `https://www.tella.com/docs/help/sharing/analytics`
150. [Comments](#150-comments) — `https://www.tella.com/docs/help/sharing/comments`
151. [Customize embed settings](#151-customize-embed-settings) — `https://www.tella.com/docs/help/sharing/customize-embed-settings`
152. [How to generate a document from your Tella video](#152-how-to-generate-a-document-from-your-tella-video) — `https://www.tella.com/docs/help/sharing/document-generation`
153. [Domain restriction for embedded videos](#153-domain-restriction-for-embedded-videos) — `https://www.tella.com/docs/help/sharing/domain-restriction-for-embedded-videos`
154. [Embed Tella videos in Circle](#154-embed-tella-videos-in-circle) — `https://www.tella.com/docs/help/sharing/embed-tella-videos-in-circle`
155. [Embed Tella videos in Framer](#155-embed-tella-videos-in-framer) — `https://www.tella.com/docs/help/sharing/embed-tella-videos-in-framer`
156. [Embed Tella videos in Notion](#156-embed-tella-videos-in-notion) — `https://www.tella.com/docs/help/sharing/embed-tella-videos-in-notion`
157. [Generate an animated GIF from your video](#157-generate-an-animated-gif-from-your-video) — `https://www.tella.com/docs/help/sharing/generate-an-animated-gif-from-your-video`
158. [How to hide video creation date](#158-how-to-hide-video-creation-date) — `https://www.tella.com/docs/help/sharing/hide-video-creation-date`
159. [Organize playlists with groups](#159-organize-playlists-with-groups) — `https://www.tella.com/docs/help/sharing/organize-playlists-with-groups`
160. [Organize your playlists](#160-organize-your-playlists) — `https://www.tella.com/docs/help/sharing/organize-your-playlists`
161. [How to post videos to Twitter](#161-how-to-post-videos-to-twitter) — `https://www.tella.com/docs/help/sharing/post-videos-to-twitter`
162. [Reactions](#162-reactions) — `https://www.tella.com/docs/help/sharing/reactions`
163. [Share & download](#163-share-download) — `https://www.tella.com/docs/help/sharing/share-and-download-a-video`
164. [Viewer settings](#164-viewer-settings) — `https://www.tella.com/docs/help/sharing/viewer-settings`
165. [Insta360 Link Controller Issues](#165-insta360-link-controller-issues) — `https://www.tella.com/docs/help/specific-cameras/resolving-issues-with-insta360-link-controller-on-mac`
166. [AI assistant](#166-ai-assistant) — `https://www.tella.com/docs/help/support/ai-assistant`
167. [Debug camera and microphone issues](#167-debug-camera-and-microphone-issues) — `https://www.tella.com/docs/help/support/debug-camera-and-microphone-issues`
168. [Refund policy](#168-refund-policy) — `https://www.tella.com/docs/help/support/refund-policy`
169. [Support availability](#169-support-availability) — `https://www.tella.com/docs/help/support/support-availability`
170. [In-app support portal](#170-in-app-support-portal) — `https://www.tella.com/docs/help/support/support-portal`
171. [Tella Community](#171-tella-community) — `https://www.tella.com/docs/help/support/tella-community`
172. [How to add a team member to your video](#172-how-to-add-a-team-member-to-your-video) — `https://www.tella.com/docs/help/teams/how-can-i-add-a-team-member-as-an-editor-of-your-video`
173. [Command menu](#173-command-menu) — `https://www.tella.com/docs/help/tips/command-menu`
174. [Compress videos for Discord and email](#174-compress-videos-for-discord-and-email) — `https://www.tella.com/docs/help/tips/compress-videos-for-discord-and-email`
175. [How to create engaging video intros in Tella](#175-how-to-create-engaging-video-intros-in-tella) — `https://www.tella.com/docs/help/tips/create-engaging-video-intros`
176. [iPhone demos using QuickTime](#176-iphone-demos-using-quicktime) — `https://www.tella.com/docs/help/tips/i-phone-demos-using-quicktime`
177. [Record an iPhone demo in Tella](#177-record-an-iphone-demo-in-tella) — `https://www.tella.com/docs/help/tips/i-phone-demos-using-screen-mirroring`
178. [Share your iPad screen in a Tella video](#178-share-your-ipad-screen-in-a-tella-video) — `https://www.tella.com/docs/help/tips/ipad-screen-sharing`
179. [Keyboard shortcuts](#179-keyboard-shortcuts) — `https://www.tella.com/docs/help/tips/keyboard-shortcuts`
180. [Organize and share videos with playlists](#180-organize-and-share-videos-with-playlists) — `https://www.tella.com/docs/help/tips/organize-and-share-videos-with-playlists`
181. [Punch in (zoom in) on your camera](#181-punch-in-zoom-in-on-your-camera) — `https://www.tella.com/docs/help/tips/punch-in-zoom-in-on-your-camera`
182. [Show keys pressed in your video](#182-show-keys-pressed-in-your-video) — `https://www.tella.com/docs/help/tips/show-keys-pressed-in-your-video`
183. [Sort, filter, and switch views](#183-sort-filter-and-switch-views) — `https://www.tella.com/docs/help/tips/sort-filter-and-view-videos`
184. [Use your iPhone as a webcam](#184-use-your-iphone-as-a-webcam) — `https://www.tella.com/docs/help/tips/use-your-i-phone-as-a-webcam`
185. [Audio and video are out of sync](#185-audio-and-video-are-out-of-sync) — `https://www.tella.com/docs/help/troubleshooting/audio-and-video-out-of-sync`
186. [Browser storage isn't working](#186-browser-storage-isn-t-working) — `https://www.tella.com/docs/help/troubleshooting/browser-storage-not-working`
187. [I can't edit the video I just recorded on the Tella Mac app](#187-i-can-t-edit-the-video-i-just-recorded-on-the-tella-mac-app) — `https://www.tella.com/docs/help/troubleshooting/cant-edit-video-recorded-with-mac-app`
188. [I can't find my recording](#188-i-can-t-find-my-recording) — `https://www.tella.com/docs/help/troubleshooting/cant-find-my-recording`
189. [Client-side exception error](#189-client-side-exception-error) — `https://www.tella.com/docs/help/troubleshooting/client-side-exception-error`
190. [How to fix audio sync for XLR microphones](#190-how-to-fix-audio-sync-for-xlr-microphones) — `https://www.tella.com/docs/help/troubleshooting/fix-audio-sync-for-xlr-microphones`
191. [I can't log in to Tella](#191-i-can-t-log-in-to-tella) — `https://www.tella.com/docs/help/troubleshooting/i-cant-log-in-to-tella`
192. [iPhone not connecting to Tella](#192-iphone-not-connecting-to-tella) — `https://www.tella.com/docs/help/troubleshooting/iphone-not-connecting-to-tella`
193. [Is Tella down? 500 errors and 'Serverless Function has crashed'](#193-is-tella-down-500-errors-and-serverless-function-has-crashed) — `https://www.tella.com/docs/help/troubleshooting/is-tella-down-500-errors`
194. [My video doesn’t have the sound from my computer](#194-my-video-doesn-t-have-the-sound-from-my-computer) — `https://www.tella.com/docs/help/troubleshooting/my-video-doesnt-have-the-sound-from-my-computer`
195. [My video has audio issues (big noises or pops)](#195-my-video-has-audio-issues-big-noises-or-pops) — `https://www.tella.com/docs/help/troubleshooting/my-video-has-audio-issues-big-noises-or-pops`
196. [Not enough browser storage to record](#196-not-enough-browser-storage-to-record) — `https://www.tella.com/docs/help/troubleshooting/not-enough-storage-to-record`
197. [How to record system audio (desktop sound) in Tella](#197-how-to-record-system-audio-desktop-sound-in-tella) — `https://www.tella.com/docs/help/troubleshooting/record-system-audio`
198. [Recorded video won't play, plays black, or My Videos won't load](#198-recorded-video-won-t-play-plays-black-or-my-videos-won-t-load) — `https://www.tella.com/docs/help/troubleshooting/recorded-video-wont-play-or-unknown-error`
199. [How do I re-render a video in Tella?](#199-how-do-i-re-render-a-video-in-tella) — `https://www.tella.com/docs/help/troubleshooting/rerender-video`
200. [Something went wrong error](#200-something-went-wrong-error) — `https://www.tella.com/docs/help/troubleshooting/something-went-wrong-error`
201. [Video slow to load or blank in the editor?](#201-video-slow-to-load-or-blank-in-the-editor) — `https://www.tella.com/docs/help/troubleshooting/video-slow-to-load-editor`
202. [Why do I see the 'no sound' warning?](#202-why-do-i-see-the-no-sound-warning) — `https://www.tella.com/docs/help/troubleshooting/why-do-i-see-the-no-sound-warning`
203. [Why is my video taking so long to upload?](#203-why-is-my-video-taking-so-long-to-upload) — `https://www.tella.com/docs/help/troubleshooting/why-is-my-video-taking-so-long-to-upload`
204. [How to change the thumbnail of your Tella video](#204-how-to-change-the-thumbnail-of-your-tella-video) — `https://www.tella.com/docs/help/video-metadata/change-thumbnail`
205. [Edit video title](#205-edit-video-title) — `https://www.tella.com/docs/help/video-metadata/edit-video-title`
206. [Can't record on Windows? Check camera and mic permissions.](#206-can-t-record-on-windows-check-camera-and-mic-permissions) — `https://www.tella.com/docs/help/windows-app/cant-record-on-windows-check-camera-mic-permissions`
207. [Low disk space in the Windows app](#207-low-disk-space-in-the-windows-app) — `https://www.tella.com/docs/help/windows-app/windows-app-low-disk-space-warning`
208. [Windows app system requirements](#208-windows-app-system-requirements) — `https://www.tella.com/docs/help/windows-app/windows-app-system-requirements`

---

## 1. Bulk select videos

**URL:** https://www.tella.com/docs/help/account/bulk-select-videos
**Raw markdown:** https://www.tella.com/docs/help/account/bulk-select-videos.md
**Section:** `account/bulk-select-videos`

> Select loaded videos with a keyboard shortcut or select every matching video across your library for bulk actions.

You can select multiple videos at once on your **My videos**, **Workspace videos**, and **Trash** pages, then act on them all together — copy links, add to a playlist, export, change access, restore, or delete.

### How to select multiple videos

There are three ways to select more than one video:

#### Click to toggle

Click the checkbox on a video to add it to your selection. Click it again to deselect. Repeat for as many videos as you want.

#### Shift-click for a range

1. Select your first video.

2. Hold **Shift** and click another video further down (or up) the list.

3. Every video between the two is selected at once.

#### Select all videos

* Press **Cmd+A** (macOS) or **Ctrl+A** (Windows) to select the videos that are already loaded. In list view, this selects the current page. In grid view, it selects every page you've loaded by scrolling.
* To select every video in the current library section or playlist, including any active filters, select at least one video and click **Select all** in the bottom toolbar. Tella loads and selects the remaining videos across every page.

While Tella is loading a large selection, click **Stop** in the toolbar to keep the videos selected so far.

### Where it works

> Bulk selection is currently available on desktop. On mobile, use each video's menu to manage videos individually.

You can bulk select on:

* **My videos** — your personal videos

* **Workspace videos** — videos shared in your workspace

* **Trash** — deleted videos waiting to be permanently removed

It also works inside any playlist.

### What you can do with selected videos

When videos are selected, a toolbar appears at the bottom of the screen showing the actions available for your selection.

#### On My videos and Workspace videos

* **Copy links** — copy share links for every selected video at once

* **Add to playlist** — add the selected videos to a playlist

* **Add user** — share the selected videos with someone (you must have editor access to the workspace)

* **Access** — change the link visibility for the selected videos

* **Export** — export the selected videos together as a zip (you must be able to edit every selected video). See [batch export videos](/docs/help/export-videos/batch-export-videos)

* **Delete videos** — move the selected videos to Trash

Inside a playlist, you'll also see **Remove from playlist**.

#### On Trash

* **Restore videos** — move the selected videos back to My videos

* **Delete now** — permanently delete the selected videos right away, instead of waiting for the 30-day window

### Clearing your selection

Click the **X** at the start of the bottom toolbar (next to the count) to deselect every video at once.

### Keyboard shortcuts

* **Cmd+A** (macOS) or **Ctrl+A** (Windows) — select every video currently loaded.
* **Shift+Click** — select a range between two videos.

### Tip

Bulk select pairs well with [sort and filter](/docs/help/tips/sort-filter-and-view-videos). For example, filter to **Not in a playlist**, select one video, click **Select all**, and add the whole filtered group to a playlist in one go. Switching to **list view** also makes large selections easier to scan.


### Related topics

- [How can I recover a deleted video?](/docs/help/account/recover-deleted-video.md)
- [Sort, filter, and switch views](/docs/help/tips/sort-filter-and-view-videos.md)
- [Product Changelog](/docs/changelog.md)
- [Organize your videos with tags](/docs/help/account/video-tags.md)
- [How to add a team member to your video](/docs/help/teams/how-can-i-add-a-team-member-as-an-editor-of-your-video.md)

---

## 2. Change your Tella email

**URL:** https://www.tella.com/docs/help/account/change-email
**Raw markdown:** https://www.tella.com/docs/help/account/change-email.md
**Section:** `account/change-email`

> Change your account email and confirm the new address with a verification code.

### 1. Open your profile settings

1. Sign in to [Tella](https://tella.com) with your current email address.
2. Click your **workspace name** in the top navigation.
3. Select **Profile**.

### 2. Request the change

1. Click the **pencil icon** next to your current email address.
2. Enter your new email address in both fields.
3. Click **Send code**.

<Note>Your account email does not change until you confirm the code sent to the new address.</Note>

### 3. Confirm your new email

1. Open the inbox for your new email address.
2. Find the six-digit confirmation code from Tella.
3. Enter the code in the **Change email** window.
4. Click **Confirm**.

If the code does not work, check that you entered it correctly. You can close the window and start the process again to request a new code.

### 4. Sign in with your new email

After your email is confirmed, click **Log in with new email**. Sign in with your new email address and the same password.

<Warning>Already have a Tella account with that email? [Learn how to resolve it.](/docs/help/account/change-your-email-to-one-that-already-exists)</Warning>


### Related topics

- [Change your email to one that already exists in Tella](/docs/help/account/change-your-email-to-one-that-already-exists.md)
- [How to change the thumbnail of your Tella video](/docs/help/video-metadata/change-thumbnail.md)
- [Embed Tella videos in email](/docs/help/embed-videos/embed-tella-videos-in-email.md)
- [Tella Community](/docs/help/support/tella-community.md)
- [Switch from Google to email and password login](/docs/help/account/switch-from-google-to-email-password-login.md)

---

## 3. Change your email to one that already exists in Tella

**URL:** https://www.tella.com/docs/help/account/change-your-email-to-one-that-already-exists
**Raw markdown:** https://www.tella.com/docs/help/account/change-your-email-to-one-that-already-exists.md
**Section:** `account/change-your-email-to-one-that-already-exists`

> Fix the error you get when changing your Tella email to an address that already has an account.

If you're looking to change the email on your Tella account, but see an error when doing so, it's likely that there's an account associated with that email already. This guide will walk you through how to fix that.

1. Log into the email you're trying to change your account to

2. Delete that account from Tella. You can do so by following [this guide](/docs/help/account/delete-account "/help/account/delete-account")

3. Once you've deleted that account from Tella, log into your existing Tella account

4. Then change your email like you normally would by following [this guide](/docs/help/account/change-email "/help/account/change-email")


### Related topics

- [Change your Tella email](/docs/help/account/change-email.md)
- [Join an existing workspace](/docs/help/admin/join-an-existing-workspace.md)
- [Product Changelog](/docs/changelog.md)
- [Can I extend my free trial?](/docs/help/billing/extend-free-trial.md)
- [Upload existing videos](/docs/help/recording/upload-existing-videos.md)

---

## 4. Dark mode

**URL:** https://www.tella.com/docs/help/account/dark-mode
**Raw markdown:** https://www.tella.com/docs/help/account/dark-mode.md
**Section:** `account/dark-mode`

> Switch between light, dark, and system-matching themes.

Tella supports a dark theme across the editor, dashboard, and settings. You can choose to always use light, always use dark, or follow your system preference.

### How to change your theme

1. Click your avatar in the top right and open **Settings**.

2. Go to **Preferences**.

3. Under **General → Appearance**, pick one of the options:

   * **System** — matches your operating system's light/dark setting and updates automatically when you change it. This is the default.
   * **Light** — always uses the light theme.
   * **Dark** — always uses the dark theme.

The change applies instantly across every page.

### Use the command menu

You can also change your appearance without opening Settings:

1. Press **Cmd+K** (macOS) or **Ctrl+K** (Windows) to open the command menu.
2. Search for `appearance`, `theme`, or `system`.
3. Select **Use system appearance** to follow your operating system's theme.

This action appears when you have selected Light or Dark. Once System is active, it disappears from the menu. You can still use the menu to switch directly between light and dark mode.

### Where it applies

The Appearance setting controls the look of your Tella account everywhere you sign in: the dashboard, editor, settings, and recorder. It does not change how your **shared video pages** look to viewers — those follow your [workspace branding](/docs/help/admin/customize-your-branding) instead.

### Per-device or account-wide?

Your Appearance preference is saved to your account, so it syncs across every device you sign in on. If you set Dark on your laptop, you'll get Dark on your desktop too.


### Related topics

- [Product Changelog](/docs/changelog.md)
- [Customize your branding](/docs/help/admin/customize-your-branding.md)
- [Set your preferences](/docs/help/account/preferences.md)
- [Command menu](/docs/help/tips/command-menu.md)
- [Does Tella add branding or a watermark to my videos?](/docs/help/faq/tella-branding-on-videos.md)

---

## 5. Delete your Tella account

**URL:** https://www.tella.com/docs/help/account/delete-account
**Raw markdown:** https://www.tella.com/docs/help/account/delete-account.md
**Section:** `account/delete-account`

> Delete your Tella account from Settings and learn what happens to your videos and active subscriptions.

Deleting your account permanently deletes your account and all videos. Any active Tella subscriptions are canceled immediately.

<Warning>This action cannot be undone.</Warning>

### Delete your account

1. Log in to your Tella account.
2. Go to [**Settings → Profile**](https://www.tella.tv/settings/profile).
3. Click **Delete account**.
4. Enter your email address to confirm.
5. Click **Delete**.

<iframe src="https://www.tella.tv/video/cmelf1a7a000y0cl94u6lg8dg/embed?b=0&title=0&a=1&loop=0&t=0&muted=0&wt=0" width="100%" style={{ aspectRatio: "16/9", border: "none", borderRadius: "8px" }} allow="autoplay; fullscreen" />


### Related topics

- [Delete a workspace](/docs/help/admin/delete-workspace.md)
- [How do I cancel my free trial?](/docs/help/billing/cancel-free-trial.md)
- [Change your email to one that already exists in Tella](/docs/help/account/change-your-email-to-one-that-already-exists.md)
- [How to remove a member from your Tella workspace](/docs/help/admin/remove-member-from-tella-workspace.md)
- [How to migrate your videos from Loom to Tella](/docs/help/faq/migrate-from-loom.md)

---

## 6. How to check what email you're logged in with on the Tella Mac app

**URL:** https://www.tella.com/docs/help/account/mac-app-account
**Raw markdown:** https://www.tella.com/docs/help/account/mac-app-account.md
**Section:** `account/mac-app-account`

> How to check which email address you are logged in with on the Tella Mac app.

If you need to verify which email address you're using to log into the Tella Mac app, follow these steps.

1. Open the Tella Mac app on your computer

2. Click on the three dots (`...` ) on the top right of the screen

3. From there, a menu will appear that shows you the email associated with the account you're logged in with

<img src="https://mintcdn.com/tella/Isiu-Cd8qYEzKYhq/help/images/account/screenshot-2025-10-30-at-07-52-16.png?fit=max&auto=format&n=Isiu-Cd8qYEzKYhq&q=85&s=b5456d9ca7374b6a1cbfc51ad7984b85" alt="Screenshot 2025-10-30 at 07.52.16.png" width="494" height="335" data-path="help/images/account/screenshot-2025-10-30-at-07-52-16.png" />

4. If this is the wrong account, then click "Logout" and sign in with the correct account


### Related topics

- [I can't edit the video I just recorded on the Tella Mac app](/docs/help/troubleshooting/cant-edit-video-recorded-with-mac-app.md)
- [Workspace shows as unpaid even though you paid](/docs/help/billing/workspace-shows-as-unpaid.md)
- [How to reset your password](/docs/help/account/reset-your-password.md)
- [Support availability](/docs/help/support/support-availability.md)
- [Record a video using the Mac app](/docs/help/recording/record-a-video-using-the-mac-app.md)

---

## 7. Manage active sessions

**URL:** https://www.tella.com/docs/help/account/manage-sessions
**Raw markdown:** https://www.tella.com/docs/help/account/manage-sessions.md
**Section:** `account/manage-sessions`

> See which devices are signed in to your Tella account and sign them out.

You can see every device that's currently signed in to your Tella account and sign out any of them — useful if you've forgotten to log out on a shared computer or want to revoke access from an old device.

### See your active devices

1. Click your avatar in the top right and open **Settings**.

2. Go to **Profile**.

3. Scroll to the **Devices** section.

Each row shows the browser and operating system Tella detected for that sign-in (for example, *Chrome on macOS* or *Safari on iOS*), and when the device was last active. Your current device is marked **This device** and labelled **Now**.

If you have more than five devices signed in, click **Show more devices** to expand the list, and **Load more devices** if the list is paginated.

### Sign out a single device

Next to any device that isn't your current one, click **Log out**. The device is signed out immediately and removed from the list.

### Sign out everywhere else

To sign out of every other device at once while staying signed in on your current one, click **Log out other devices** at the bottom of the section.

<Note>
  This won't sign you out of the device you're using right now. To sign out here too, use the **Log out** option in your account menu.
</Note>

### Tips

* If you don't recognize a device on the list, log it out and then [reset your password](/docs/help/account/reset-your-password) to make sure the session can't be re-established.
* Sessions naturally expire after a period of inactivity, so old devices you haven't used in a while may drop off the list on their own.


### Related topics

- [Notification settings](/docs/help/account/notification-settings.md)
- [Product Changelog](/docs/changelog.md)
- [Invite a new member to your Tella workspace](/docs/help/admin/invite-a-new-member-to-your-tella-workspace.md)
- [Create and manage API keys](/docs/help/integrations/api-keys.md)
- [Mac App](/docs/changelog/mac-app.md)

---

## 8. Notification settings

**URL:** https://www.tella.com/docs/help/account/notification-settings
**Raw markdown:** https://www.tella.com/docs/help/account/notification-settings.md
**Section:** `account/notification-settings`

> Choose which email notifications Tella sends you and your workspace.

Tella sends emails when things happen on your videos and in your workspace — views, comments, exports, and more. You can turn each of these on or off independently.

### How to open notification settings

1. Click your avatar in the top right and open **Settings**.

2. Go to **Notifications**.

You'll see a **Personal** section that controls emails sent to you, and (if you're a workspace owner) a **Workspace** section for emails sent to all owners.

### Personal notifications

These toggles only affect emails sent to your account.

#### View notifications

Get an email for every view on your videos. Useful if you're sharing one-off videos and want to know the moment someone watches.

**Default:** On

#### Milestones notifications

Get an email when one of your videos hits a view milestone — 1, 5, 10, 25, 50, 100, or 500 views. A lower-volume alternative to **View notifications** if every-view emails are too noisy.

**Default:** On

<Tip>
  If you want some signal but not every-view spam, turn **View notifications** off and leave **Milestones notifications** on.
</Tip>

#### Export notifications

Get an email when an export you started is ready to download. Especially useful for long exports where you've closed the **Preparing download** modal — the email gives you the link when it's done. See [Share & download](/docs/help/sharing/share-and-download-a-video) for the full export flow.

If your video has no title, the email and download filename use **Untitled video**.

**Default:** On

#### Comment notifications

Get an email when someone comments on one of your videos. See [Comments](/docs/help/sharing/comments) for the full commenting flow.

**Default:** On

#### Product tips

Get occasional emails about ways to get more out of Tella, including new AI skills and workflows. This includes the welcome email Tella sends when you first connect an external AI assistant through the [Tella MCP server](/docs/mcp-server).

**Default:** On

### Workspace notifications

These toggles are only visible to workspace **Owners** and control emails sent to every owner of the workspace.

#### Member joined notifications

Send an email to workspace owners when a new member joins. Handy for tracking onboarding when you have an open invite link or SCIM provisioning in place.

**Default:** On

### Related

* [Subscribe to a plan](/docs/help/billing/subscribe-to-a-plan) — start a paid plan or resubscribe after your trial.
* [Manage active sessions](/docs/help/account/manage-sessions) — see and sign out other devices.


### Related topics

- [Product Changelog](/docs/changelog.md)
- [Tella Community](/docs/help/support/tella-community.md)
- [Viewer settings](/docs/help/sharing/viewer-settings.md)
- [Set your preferences](/docs/help/account/preferences.md)
- [Dark mode](/docs/help/account/dark-mode.md)

---

## 9. Set your preferences

**URL:** https://www.tella.com/docs/help/account/preferences
**Raw markdown:** https://www.tella.com/docs/help/account/preferences.md
**Section:** `account/preferences`

> Choose your default recorder, control what Tella generates automatically after recording, and set the defaults every new video inherits for sharing and your library.

Preferences are your personal defaults. They decide which recorder opens, what Tella generates for you after a recording, how new videos behave when you share them, and how your library looks. They apply to your account only — they do not change your teammates' settings.

To open them, click your avatar, go to **Settings**, then **Preferences** under **Account**.

<Note>
  Changes save as soon as you make them. There is no save button.
</Note>

### General

**Appearance** sets your interface color scheme: **System**, **Light**, or **Dark**. See [dark mode](/docs/help/account/dark-mode) for details.

### Recording

**Recorder** chooses which recorder opens when you start a new video or clip. You can pick:

* **Always ask** — Tella asks each time whether to use the desktop app or the web app.

* **macOS app** or **Windows app** — always use the desktop app.

* **Web app** — always record in the browser.

<Note>
  This setting only appears when you are on macOS or Windows, since it chooses between a desktop app and the web app. On other systems every recording uses the web app.
</Note>

**Auto-apply zooms** adds [click-based zooms](/docs/help/editing/add-a-zoom) to eligible screen recordings when you finish recording. Tella uses the last Auto Zoom style you selected in the editor. You can adjust or remove the generated zooms afterward.

The three AI toggles decide what Tella writes for you after a recording finishes:

* **Auto-generate chapters** — automatically generate [chapters](/docs/help/editing/chapters) for new videos.

* **Auto-generate titles** — automatically generate a [title](/docs/help/video-metadata/edit-video-title) for new videos.

* **Auto-generate descriptions** — automatically generate a description for new videos.

Turning these off does not remove the feature — you can still generate a title, description, or chapters by hand on any video.

### Sharing

These set the defaults that **new** videos inherit. Changing one does not alter videos you have already recorded — to change an existing video, open its [viewer settings](/docs/help/sharing/viewer-settings) instead.

* **Show captions** — new videos have captions on by default.

* **Show view count** — new videos show the view count.

* **Show comments** — new videos have [comments](/docs/help/sharing/comments) enabled.

* **Show reactions** — new videos have [emoji reactions](/docs/help/sharing/reactions) enabled.

* **Show transcripts** — new videos show the transcript to viewers.

* **Allow document generation** — viewers can [generate documents](/docs/help/sharing/document-generation) from new videos.

* **Allow downloads** — viewers can download your videos.

* **Allow raw downloads** — viewers can download the [raw source files](/docs/help/export-videos/export-raw-recordings). This option appears once downloads are allowed.

* **Show copy link button** — new videos show the copy link button.

* **Playback speed** — the default speed the player starts at. Viewers can still [change it themselves](/docs/help/sharing/adjust-viewer-playback-speed).

### Library

**Always show playlists and tags** shows playlist and [tag](/docs/help/account/video-tags) badges on video thumbnails at all times, instead of only when you hover over them.

### Related settings

Some settings that look like preferences live elsewhere:

* Email and in-app notifications are on their own [Notifications](/docs/help/account/notification-settings) page.

* Your transcription language and dictionary are under [Language](/docs/help/account/transcription-language).

* Workspace-wide defaults, such as [default video permissions](/docs/help/admin/set-default-video-permissions), are set by an owner under **Workspace** and apply to everyone.


### Related topics

- [Set your transcription language](/docs/help/account/transcription-language.md)
- [Set default CTA buttons for your workspace](/docs/help/admin/cta-button.md)
- [Dark mode](/docs/help/account/dark-mode.md)
- [Notification settings](/docs/help/account/notification-settings.md)
- [Chapters](/docs/help/editing/chapters.md)

---

## 10. How can I recover a deleted video?

**URL:** https://www.tella.com/docs/help/account/recover-deleted-video
**Raw markdown:** https://www.tella.com/docs/help/account/recover-deleted-video.md
**Section:** `account/recover-deleted-video`

> How to recover a deleted video from the Trash in Tella, and how long you have before it is gone for good.

<iframe src="https://www.tella.tv/video/vid_cmj93gqxs001404jpb3d11wz0/embed?b=0&title=0&a=1&loop=0&t=0&muted=0&wt=0" width="100%" style={{ aspectRatio: "16/9", border: "none", borderRadius: "8px" }} allow="autoplay; fullscreen" />

If you accidentally delete a video in Tella, you can recover it from the Trash. Videos in the Trash are permanently deleted after 30 days, giving you a window to restore them.

#### How to recover a deleted video

1. Navigate to the [**Trash**](https://www.tella.tv/videos/archived "https://www.tella.tv/videos/archived") tab below your playlists in the sidebar

2. Find the video you want to recover

3. Click on the video to restore it. To restore several at once, see [Bulk select videos](/docs/help/account/bulk-select-videos).

4. The video will be moved back to your My Videos tab


### Related topics

- [How can I recover a deleted clip?](/docs/help/recording/recover-a-deleted-clip.md)
- [Recover a cancelled or errored recording](/docs/help/recording/recover-a-cancelled-recording.md)
- [I can't find my recording](/docs/help/troubleshooting/cant-find-my-recording.md)
- [Delete a workspace](/docs/help/admin/delete-workspace.md)
- [How to use clips](/docs/help/recording/use-clips.md)

---

## 11. How to reset your password

**URL:** https://www.tella.com/docs/help/account/reset-your-password
**Raw markdown:** https://www.tella.com/docs/help/account/reset-your-password.md
**Section:** `account/reset-your-password`

> Reset your Tella password from profile settings or the login page

#### Reset your password from Settings

If you're logged in and want to reset your password:

1. Click on your **workspace name** in the top navigation.

2. Select **Profile** from the dropdown.

3. Under the **Security** section, click **"Reset password"**.

4. A password reset email will be sent to your account email address.

5. Check your inbox and follow the link in the email to set a new password.

#### Forgot your password?

If you can't log in, you can reset your password from the login page:

1. Go to the login page as you normally would.

2. Enter your email address.

3. Click on the **"Forgot password?"** link.

4. Follow the instructions sent to your email to reset your password.

#### Alternative login method

You can also log in using a one-time code:

1. On the login page, enter your email address.

2. Choose the option to receive a one-time code.

3. Check your email for the code and enter it to log in.

You'll be reminded of the login method you last used, making it easier to access your account.


### Related topics

- [Switch from Google to email and password login](/docs/help/account/switch-from-google-to-email-password-login.md)
- [Manage active sessions](/docs/help/account/manage-sessions.md)
- [Tella MCP Server](/docs/help/integrations/mcp-server.md)
- [Tella Community](/docs/help/support/tella-community.md)
- [Change your Tella email](/docs/help/account/change-email.md)

---

## 12. Switch from Google to email and password login

**URL:** https://www.tella.com/docs/help/account/switch-from-google-to-email-password-login
**Raw markdown:** https://www.tella.com/docs/help/account/switch-from-google-to-email-password-login.md
**Section:** `account/switch-from-google-to-email-password-login`

> Set a password for your Tella account if you signed up with Google

If you signed up for Tella using Google login and want to switch to logging in with your email and password instead, you can set a password from your profile settings.

#### Set a password for your account

1. Go to [tella.com](https://tella.com) and sign in with Google.

2. Click on your **workspace name** in the top navigation.

3. Select **Profile** from the dropdown.

4. Under the **Security** section, click **"Reset password"**.

5. A password reset email will be sent to your account email address.

6. Check your inbox and follow the link in the email to set a new password.

You can now log in to Tella using your email and the password you just created.

#### Can I still use Google login after setting a password?

Yes. Adding a password doesn't remove Google login. You can use either method to sign in going forward.


### Related topics

- [Set up SSO](/docs/help/admin/set-up-sso.md)
- [I can't find my recording](/docs/help/troubleshooting/cant-find-my-recording.md)
- [How to reset your password](/docs/help/account/reset-your-password.md)
- [Move videos to another workspace or account](/docs/help/admin/move-videos-between-workspaces.md)
- [Change your Tella email](/docs/help/account/change-email.md)

---

## 13. Set your transcription language

**URL:** https://www.tella.com/docs/help/account/transcription-language
**Raw markdown:** https://www.tella.com/docs/help/account/transcription-language.md
**Section:** `account/transcription-language`

> Choose the language Tella transcribes your videos in, and teach it names and terms it keeps getting wrong.

Tella transcribes your videos to power subtitles, transcript editing, and search. The **Language** settings page is where you set which language it transcribes in, and where you teach it words it would otherwise misspell.

To open it, click your avatar, go to **Settings**, then **Language** under **Account**.

### Transcription language

**Transcription language** chooses the language used for your videos' subtitles. Set it to the language you actually speak in — not the language you want subtitles translated into.

This is your personal default and applies to videos you record from now on. It does not re-transcribe videos you have already recorded.

<Tip>
  Already recorded a video in the wrong language? You do not need to record it again — [re-transcribe it](/docs/help/editing/retranscribe-a-video) from the editor and pick the correct language there.
</Tip>

### Transcription dictionary

The dictionary teaches transcription the words it cannot guess: people's names, your product and company names, and technical jargon.

Add each term using the exact spelling and capitalization you want to see in the transcript. Do not add ordinary everyday words — the model already knows those, and padding the dictionary makes it less accurate, not more.

<Note>
  The transcription dictionary is available in English, Spanish, Portuguese, French, German, and Italian.
</Note>

For how the dictionary behaves and when to use it, see [create your custom transcript dictionary](/docs/help/editing/create-your-custom-transcript-dictionary).


### Related topics

- [Set your preferences](/docs/help/account/preferences.md)
- [Retranscribe a video](/docs/help/editing/retranscribe-a-video.md)
- [Create your custom transcript dictionary](/docs/help/editing/create-your-custom-transcript-dictionary.md)
- [Product Changelog](/docs/changelog.md)
- [YouTube chapters](/docs/help/export-videos/youtube-chapters.md)

---

## 14. Organize your videos with tags

**URL:** https://www.tella.com/docs/help/account/video-tags
**Raw markdown:** https://www.tella.com/docs/help/account/video-tags.md
**Section:** `account/video-tags`

> Create workspace or private tags, add them to videos, and filter your library by tag.

Tags help you organize your library without moving videos around. Create shared **workspace tags** for your whole team or **private tags** just for yourself, add them to any video, and filter **My videos** by tag.

### Workspace tags vs. private tags

* **Workspace tags** are shared with everyone in the workspace. Anyone can add or remove them on videos they can edit.
* **Private tags** are only visible to you. Adding a private tag only affects your own library — teammates won't see it.

Each tag has a name, a color, and an optional description.

### Create a tag

1. In your library, open a video's **⋯** menu, hover over **Tags**, and click **Manage tags** — or open the **Tags** filter on **My videos** and click the **Manage tags** button.

2. Type a name for the new tag.

3. Choose whether to create it as a **workspace** or **private** tag.

New tags get a color automatically. From the same tag manager you can rename a tag, change its color, add a description, share a private tag with the workspace, or delete it. Deleting a tag removes it from every video it was on.

<Note>
  Private tags can only be renamed or deleted by the person who created them.
</Note>

### Add a tag to a video

You can toggle a video's tags from two places:

* **In your library:** open the video's **⋯** menu and hover over **Tags**.
* **From the view page or editor:** click the video title in the top-left of the page and hover over **Tags** in the dropdown menu. This option is available if you are the video creator or an editor.

Either way, check the tags you want to apply — or click **Manage tags** to create a new one.

Tags appear on the video's thumbnail and as badge chips on video cards. By default the chips fade in on hover — to keep them always visible, turn on **Always show playlists and tags** from the **⋯** overflow menu next to the grid/list toggle, or in **Settings → Preferences → Library**. Tags also show up inside playlists that include the video.

### Remove a tag

Open the video's **⋯** menu, hover over **Tags**, and uncheck the tag. Removing a tag from a video doesn't delete the tag itself.

### Filter your library by tag

On **My videos**, open the tag filter and pick one or more tags. Videos need to have **every** selected tag to appear in the results, so combining tags narrows the list.

<Tip>
  Combine tag filters with the [sort and view options](/docs/help/tips/sort-filter-and-view-videos) or with [bulk select](/docs/help/account/bulk-select-videos) to act on a whole group of tagged videos at once.
</Tip>

### Tags in the API and MCP

You can list, create, update, and delete tags — and add or remove them from videos — through the public API and MCP server. See the [MCP reference](/docs/mcp-server) for the full list of tag tools.


### Related topics

- [Sort, filter, and switch views](/docs/help/tips/sort-filter-and-view-videos.md)
- [Model Context Protocol (MCP)](/docs/mcp-server.md)
- [Delete a tag](/docs/api-reference/tags/delete-a-tag.md)
- [Update a tag](/docs/api-reference/tags/update-a-tag.md)
- [Product Changelog](/docs/changelog.md)

---

## 15. Add your custom domain

**URL:** https://www.tella.com/docs/help/admin/add-your-custom-domain
**Raw markdown:** https://www.tella.com/docs/help/admin/add-your-custom-domain.md
**Section:** `admin/add-your-custom-domain`

> Serve your Tella videos from your own domain. Available on Tella Premium, with the DNS setup explained step by step.

<iframe src="https://www.tella.tv/video/cmb5nc99e001j0cjvb73j6oey/embed?b=0&title=0&a=1&loop=0&t=0&muted=0&wt=0" width="100%" style={{ aspectRatio: "16/9", border: "none", borderRadius: "8px" }} allow="autoplay; fullscreen" />

<Warning>This feature is available for **Tella Premium** users only.</Warning>

You can connect a custom domain to your Tella workspace so your shared videos appear on your own branded URL — like `videos.yourdomain.com`.

<Note>Only workspace owners can configure a custom domain. Other workspace members see the page in read-only mode and can see which owner to contact.</Note>

#### 1. Open domain settings

1. Log into your Tella account.

2. Click your **workspace name** in the top-left corner.

3. Go to **Settings** → **Domain**.

#### 2. Choose your domain type

You'll be asked to choose between two options:

* **Subdomain** (Recommended)\
  Use this if you already have a website. Example: `videos.yourdomain.com`

* **Root domain**\
  Use if you want a completely separate domain like `yourcustomdomain.com`.

<Tip>**Most users choose a subdomain** because it's easier to set up alongside your main site.</Tip>

#### 3. Enter your domain

Type in the subdomain or domain you'd like to use, such as `videos.yourdomain.com`.

Then click **Submit**.

#### 4. Set up DNS

To connect your domain, you'll need to add a **CNAME record** with your domain provider (e.g. GoDaddy, Cloudflare, Squarespace, etc.).

**DNS Configuration:**

| Field      | Value                                  |
| ---------- | -------------------------------------- |
| **Type**   | `CNAME`                                |
| **Name**   | `tv` *(or your chosen subdomain)*      |
| **Target** | `cname.tella.tv`                       |
| **Proxy**  | **Disabled** *(Cloudflare users only)* |

> Common registrar DNS setup guides:
>
> * Cloudflare
>
> * Squarespace
>
> * GoDaddy
>
> * Namecheap

#### 5. Verify your domain

Once you've added the DNS record:

1. Go back to Tella.

2. Click **Refresh**.

3. You should see a **"Verified"** message once the DNS is active.

#### 6. Share videos from your domain

Now when you share a video from your Tella workspace, it will be hosted on your custom domain:

This keeps your links branded and consistent with your website or company identity.


### Related topics

- [Customize your branding](/docs/help/admin/customize-your-branding.md)
- [Does Tella add branding or a watermark to my videos?](/docs/help/faq/tella-branding-on-videos.md)
- [Customize embed settings](/docs/help/sharing/customize-embed-settings.md)
- [Product Changelog](/docs/changelog.md)
- [Edit video title](/docs/help/video-metadata/edit-video-title.md)

---

## 16. Create a new workspace

**URL:** https://www.tella.com/docs/help/admin/create-a-new-workspace
**Raw markdown:** https://www.tella.com/docs/help/admin/create-a-new-workspace.md
**Section:** `admin/create-a-new-workspace`

> Learn how to create additional Tella workspaces to separate projects, teams, or clients.

You can create additional workspaces directly from your Tella account. Each workspace has its own billing, members, and videos, so you can keep projects or teams separate.

### When to create a new workspace

Creating a separate workspace is useful when you want to:

* Keep videos for different clients or departments separate
* Manage billing independently for each team
* Set up different members and permissions per project

<Note>
  Creating a new workspace does not affect your current workspace. All your existing videos, members, and settings remain unchanged.
</Note>

### Create a workspace

1. Click your **workspace name** in the top left corner of the sidebar.

2. Hover over **Workspaces** in the dropdown menu to open the workspace list.

3. Click **Join or create workspace** at the bottom of the list.

4. Click **Create a new workspace**.

5. Enter a **name** for the new workspace (for example, your team or company name).

6. Click **Create workspace** to confirm.

Once the workspace is created, you will be automatically redirected into it.

### What to know

* Each new workspace starts with a **7-day free trial** of Tella Pro. After the trial ends, subscribe to keep using the workspace.
* You are the **Owner** of any workspace you create. You can invite additional members from the workspace settings.
* Workspace creation is limited to **3 new workspaces per hour** per user.

### Switch between workspaces

To switch back to a previous workspace:

1. Click your **workspace name** in the top left corner.

2. Hover over **Workspaces** to see all workspaces you belong to.

3. Click the workspace you want to switch to.


### Related topics

- [Join an existing workspace](/docs/help/admin/join-an-existing-workspace.md)
- [Workspace shows as unpaid even though you paid](/docs/help/billing/workspace-shows-as-unpaid.md)
- [Create a new tag](/docs/api-reference/tags/create-a-new-tag.md)
- [Invite a new member to your Tella workspace](/docs/help/admin/invite-a-new-member-to-your-tella-workspace.md)
- [Create a new playlist](/docs/api-reference/playlists/create-a-new-playlist.md)

---

## 17. Set default CTA buttons for your workspace

**URL:** https://www.tella.com/docs/help/admin/cta-button
**Raw markdown:** https://www.tella.com/docs/help/admin/cta-button.md
**Section:** `admin/cta-button`

> Add call-to-action buttons that appear on every video in your workspace, so you don't have to set them one video at a time.

A call-to-action (CTA) button is a clickable link shown alongside your video on the view page and in embeds — "Book a demo", "Visit our website", "Read the docs".

You can set CTAs on a single video from the video view page. Workspace defaults do the same thing for **every** video at once: set them here, and every video inherits them without anyone having to remember.

To set them, click your workspace name, go to **Settings**, then **CTA button** under **Workspace**.

<Note>
  Only workspace owners can change the default CTAs. Everyone else sees the page in read-only mode, along with the owners to ask.
</Note>

### Add a default CTA

1. Go to **Settings → CTA button**.
2. Turn on **Enable default CTA 1**.
3. In **Link**, enter the full URL the button should open, including `https://`.
4. In **Label**, enter the button text. Keep it short and specific — "Book a demo" beats "Click here".
5. To add a second button, turn on **Enable default CTA 2** and fill in its link and label the same way.

You can have up to two buttons. A live preview updates as you type, so you can see how the buttons will look to a viewer before you leave the page.

### Show favicon

**Show favicon** displays the small site icon from the linked website next to your button text. It makes the destination recognizable at a glance — useful when you link somewhere with a well-known logo, less so for a plain internal page.

This option appears once at least one CTA is enabled, and applies to your buttons together.

### How defaults interact with individual videos

Workspace defaults are inherited, not copied. That distinction matters:

* A video using the workspace default **follows it**. Change the default later and every one of those videos updates automatically.

* Overriding or removing the CTA on a single video affects that video only. The workspace default and every other video are untouched.

To change a CTA on one video, open the video's view page and click the CTA button to open the CTA editor. See [share and download a video](/docs/help/sharing/share-and-download-a-video) for the per-video options.

### Related

* [Customize your branding](/docs/help/admin/customize-your-branding) — logo and colors on the view page.

* [Viewer settings](/docs/help/sharing/viewer-settings) — the other controls for what viewers see.


### Related topics

- [Share & download](/docs/help/sharing/share-and-download-a-video.md)
- [Viewer settings](/docs/help/sharing/viewer-settings.md)
- [Set your preferences](/docs/help/account/preferences.md)
- [Customize your branding](/docs/help/admin/customize-your-branding.md)
- [Product Changelog](/docs/changelog.md)

---

## 18. Customize your branding

**URL:** https://www.tella.com/docs/help/admin/customize-your-branding
**Raw markdown:** https://www.tella.com/docs/help/admin/customize-your-branding.md
**Section:** `admin/customize-your-branding`

> Make Tella feel like your own brand — upload your logo, set your view page theme, customize the video player, and more.

<Note>
  Branding availability depends on your plan:

  * **Pro**: square view-page logos (including a dark-mode variant), default logo on new videos, video backgrounds, and the view page theme — brand color, background, and Auto light / dark
  * **Premium**: all of Pro, plus logos in any aspect ratio, a logo link, and a custom domain with its own favicon
</Note>

Tella's branding controls let you replace the Tella logo and favicon with your own, set a view page theme, customize how your videos look, and use your own domain — so every video you share feels like part of your own product.

### Where to find branding settings

1. Log into your Tella account.

2. Click your **workspace name** in the top-left corner.

3. Go to **Settings** → **Branding**.

On the left you'll see every setting described below. On the right you'll see a live preview showing how your changes will look on the video view page.

<Note>Only workspace owners can change branding. Other workspace members can open this page in read-only mode and see which owner to contact.</Note>

<Note>
  If you signed up with a work email, Tella suggests a logo and brand color from your company's website during onboarding, and you can adjust them in the **Style your video** step. Everything you set there can be changed later on this page.
</Note>

<Tip>Click **Reset to defaults** (the refresh icon next to the Branding title) to clear all customization and go back to the default Tella look.</Tip>

### Brand

#### Logo

Upload your logo image. It replaces the Tella logo in the top-left corner of every video view page in your workspace.

On Pro, logos are cropped to a square. Premium lets you use a logo in any aspect ratio.

#### Logo (dark mode)

When **Auto light / dark** is on (see [View Page Theme](#view-page-theme)), the view page switches between a light and dark variant based on the viewer's system preference. Upload a separate logo here for use on the dark variant — for example, a white version of your logo. If you leave it empty, your main logo is used in both variants.

#### Logo link

Set the URL the logo should link to — usually your website homepage. When viewers click your logo, they'll be taken to this link.

<Note>The logo link only goes live on **Tella Premium**.</Note>

#### Favicon

Upload your favicon. This is the small icon that shows in the browser tab when someone views a video on your validated [custom domain](/docs/help/admin/add-your-custom-domain). Tella does not replace the favicon on the shared `tella.tv` domain.

### Image upload requirements

Use a JPEG, PNG, or WebP image between 10×10 and 4032×4032 pixels for your logo, dark-mode logo, or favicon. After uploading, you can crop the image before applying it.

If Tella can't upload the image, you'll see an error and can try again or choose another file. Unsupported formats and images outside the allowed dimensions show a more specific message.

### View Page Theme

The View Page Theme controls the colors of your video view page — your brand color (used for accents like the play button, "Record your own" CTA, and links) and the background behind the video.

#### Primary

Pick a brand color, then choose a background that pairs with it.

* **Brand color** — Pick from the curated swatches, or open the color picker (with eyedropper) to match an exact color from your site.
* **Background** — Once you've picked a brand color, choose from the matching background palette.

#### Mixed

Browse curated brand-and-background pairs designed to look good together out of the box. Click a pair to apply both colors at once.

#### Auto light / dark

Turn this on to have the view page automatically switch between a light and dark variant based on the viewer's system preference. When off, the view page always uses the colors you picked. If you have a [dark mode logo](#logo-dark-mode) uploaded, it'll be used on the dark variant.

### Logo on video

Add a logo that stays visible on top of your video content across all clips — similar to a TV channel watermark. Great for keeping your brand visible throughout the video.

You can adjust:

* **Position** — Anchor the logo to any of the four corners.
* **Scale** — Make the logo larger or smaller.
* **Padding** — Control the space between the logo and the edge of the video.

<Note>The default watermark only applies to **new videos**. Existing videos aren't affected. You can also add or override a logo on individual videos in the editor — see [Add your logo to videos](/docs/help/editing/add-your-logo-to-videos).</Note>

### Video backgrounds

Build a shared library of backgrounds — solid colors or images — available to everyone in your workspace as a quick-pick when recording. Upload your own image, or add presets from Tella's catalogue.

The selected default applies to **new recordings**. Recorders can still swap to a different background per recording in the editor, where all of Tella's built-in animated backgrounds remain available in the [Background Picker](/docs/help/editing/pick-a-background).

### Custom domain

Instead of sharing videos on `tella.tv`, connect your own domain so videos appear on a branded URL like `videos.yourdomain.com`. See [Add your custom domain](/docs/help/admin/add-your-custom-domain) for full setup instructions.

<Note>Custom domains are only available on **Tella Premium**.</Note>

### Save your changes

Click **Save branding** at the bottom of the page to apply your changes. The preview on the right updates in real time as you edit, but changes only go live after you save. Open one of your shared videos in a new tab to see the changes live on a real video.

You can configure branding on any plan. Pro includes square view-page logos with an optional dark-mode variant, the default logo on video, video backgrounds, and the view page theme. Premium adds unrestricted logo aspect ratios, a logo link, and a custom domain where your favicon is shown.


### Related topics

- [Does Tella add branding or a watermark to my videos?](/docs/help/faq/tella-branding-on-videos.md)
- [Set default CTA buttons for your workspace](/docs/help/admin/cta-button.md)
- [Embed Tella videos in email](/docs/help/embed-videos/embed-tella-videos-in-email.md)
- [Customize embed settings](/docs/help/sharing/customize-embed-settings.md)
- [Customize the animated cursor](/docs/help/editing/customize-animated-cursor.md)

---

## 19. Default embed domains

**URL:** https://www.tella.com/docs/help/admin/default-embed-domains
**Raw markdown:** https://www.tella.com/docs/help/admin/default-embed-domains.md
**Section:** `admin/default-embed-domains`

> Set the default list of domains allowed to embed new videos across your Tella workspace. Workspace owners only.

When a video's permissions are set to **Embed only**, you can restrict which domains are allowed to embed it. This setting controls the default embed domain restriction for new videos across your workspace.

<Info>Only workspace **owners** can manage default embed domains.</Info>

To configure, click your **workspace name** in the top-left corner, then go to **Settings** → **Security**.

Enter domains separated by commas or spaces (e.g. `example.com, yoursite.com`). Leave this field empty to allow embedding on any domain.

<Warning>Restricting embed domains is not recommended if you often share video links in Slack, messaging apps, or social media. These platforms need to embed a preview of your video, and domain restrictions may prevent that from working.</Warning>

This is a default — individual videos can always override it with their own embed domain restrictions.


### Related topics

- [Set default video permissions](/docs/help/admin/set-default-video-permissions.md)
- [Domain restriction for embedded videos](/docs/help/sharing/domain-restriction-for-embedded-videos.md)
- [Set default CTA buttons for your workspace](/docs/help/admin/cta-button.md)
- [Customize embed settings](/docs/help/sharing/customize-embed-settings.md)
- [Embed Tella videos in Google Docs, Sheets, and Slides](/docs/help/embed-videos/embed-tella-videos-in-google-docs-sheets-and-slides.md)

---

## 20. Delete a workspace

**URL:** https://www.tella.com/docs/help/admin/delete-workspace
**Raw markdown:** https://www.tella.com/docs/help/admin/delete-workspace.md
**Section:** `admin/delete-workspace`

> Delete a Tella workspace, transfer videos you want to keep, and recover videos after an accidental deletion.

Workspace owners can permanently delete a workspace from the workspace settings. This removes the workspace and its settings immediately and cancels any active subscription.

<Warning>
  Deleting a workspace cannot be undone in Tella. Transfer any videos you want to keep before proceeding. If you delete a workspace by mistake, contact support within 30 days to ask whether its videos can be recovered.
</Warning>

### Prerequisites

* You must be the **Owner** of the workspace.
* All other members must be [removed](/docs/help/admin/remove-member-from-tella-workspace) from the workspace before you can delete it.

### Delete your workspace

1. Click your **workspace name** in the top left corner of the sidebar.

2. Select **Settings**.

3. Go to the **General** tab.

4. Scroll down to the **Danger zone** section.

5. Click **Delete workspace**.

6. If you have videos in the workspace, you will be asked whether you want to transfer them to another workspace or delete them (see below).

7. Confirm the deletion.

### Transfer videos to another workspace

During the deletion process, you can choose to transfer your videos to another workspace you belong to. This moves all videos from the workspace being deleted into the target workspace before the deletion completes.

If you skip this step, the videos are removed from your library immediately and permanently deleted after 30 days.

### What happens when you delete a workspace

* The workspace, its members, and its settings are removed immediately.
* Videos you did not transfer are removed from your library and scheduled for permanent deletion after 30 days.
* All share links and embeds for deleted videos stop working.
* Any active Stripe subscription is cancelled automatically.
* Custom domains and integrations are removed.

### Recover videos after an accidental deletion

If you deleted a workspace by mistake, contact [support@tella.com](mailto:support@tella.com) as soon as possible. Include the email address on your Tella account, the workspace name, and approximately when you deleted it.

Support may be able to move the deleted workspace's videos into one of your current workspaces during the 30-day recovery window. The deleted workspace itself, including its members, settings, custom domains, and integrations, cannot be restored.

After 30 days, the videos and their media are permanently deleted and cannot be recovered.

<Note>
  Deleting a workspace does not delete your Tella account. You can continue using other workspaces or [create a new one](/docs/help/admin/create-a-new-workspace).
</Note>


### Related topics

- [Move videos to another workspace or account](/docs/help/admin/move-videos-between-workspaces.md)
- [Add text to your video](/docs/help/editing/text-overlays.md)
- [Delete your Tella account](/docs/help/account/delete-account.md)
- [How to remove a member from your Tella workspace](/docs/help/admin/remove-member-from-tella-workspace.md)
- [Transfer workspace ownership](/docs/help/admin/transfer-workspace-ownership.md)

---

## 21. Invite a new member to your Tella workspace

**URL:** https://www.tella.com/docs/help/admin/invite-a-new-member-to-your-tella-workspace
**Raw markdown:** https://www.tella.com/docs/help/admin/invite-a-new-member-to-your-tella-workspace.md
**Section:** `admin/invite-a-new-member-to-your-tella-workspace`

> How to invite new members to your Tella workspace and get your team recording together.

<iframe src="https://www.tella.tv/video/cmb5ttupk00030bl48q2vh6eb/embed?b=0&title=0&a=1&loop=0&t=0&muted=0&wt=0" width="100%" style={{ aspectRatio: "16/9", border: "none", borderRadius: "8px" }} allow="autoplay; fullscreen" />

Adding new members to your workspace is simple, but before you get started, there are a few important details to keep in mind.

#### Billing notice

Sending an invite doesn't add a charge. A pending invite costs nothing, and you can revoke it before it's accepted.

When someone accepts an invite, billing depends on their role:

* **Owner** and **Member** roles add a billable seat.
* **Viewer** roles are free and don't count toward your seat total.

On an active paid subscription, Tella charges the prorated price of the new billable seat for the time left in your current billing period. Your next renewal includes the seat at its full plan price.

During a free trial without a card on file, accepting an Owner or Member invite doesn't charge you immediately. The seat is included if you start a paid subscription.

#### Steps to add a team member

1. **Log in** to your Tella account.

2. Click on your **workspace name** in the top navigation bar.

3. Select **Add and Manage Members** from the dropdown menu.

4. You'll now see:
   * Current members
   * Any pending invitations

#### Inviting a new team member

1. Click **Invite**.

2. Enter the **email address** of the person you want to invite.
   * To invite **multiple people**, separate the emails with commas.
     * Example: `johnny@tella.com, michiel@tella.com`

3. Choose the **role** for each invitee:
   * **Member**: Can create, edit, and share videos. This is a paid seat.
   * **Owner**: Can manage billing and users. This is a paid seat.
   * **Viewer**: Can watch videos but can't create or edit them. This is a free seat.

4. Click **Invite**.

The email(s) will appear under the **Invites** section with a status of **Pending**. You can also **revoke** any invite at any time.

#### Review requests to join

When someone requests to join your workspace, workspace owners receive an email notification. Click **Review request** in the email to switch to the requested workspace and open the **Requests** tab.

<Note>
  Accepting a request adds the person as a Member and uses a billable seat. On an active paid subscription, Tella charges the prorated seat price for the rest of your current billing period.
</Note>

You can also review requests in Tella:

1. Click your **workspace name** in the top navigation bar.
2. Select **Add and Manage Members**.
3. Open the **Requests** tab.
4. Click **Accept** to add the person or **Dismiss** to decline the request.

#### What the invitee will see

The invited user will receive an email that looks like this:

> "You've been invited to join \[Your Name]'s workspace on Tella."

Once they click **Open Tella** and set up their account, they'll be added to your workspace. If they accept as an Owner or Member on an active paid subscription, Tella adds the prorated seat charge automatically.


### Related topics

- [How to remove a member from your Tella workspace](/docs/help/admin/remove-member-from-tella-workspace.md)
- [Create a new workspace](/docs/help/admin/create-a-new-workspace.md)
- [Transfer workspace ownership](/docs/help/admin/transfer-workspace-ownership.md)
- [Join an existing workspace](/docs/help/admin/join-an-existing-workspace.md)
- [Understanding your Tella bill](/docs/help/billing/understanding-your-bill.md)

---

## 22. Join an existing workspace

**URL:** https://www.tella.com/docs/help/admin/join-an-existing-workspace
**Raw markdown:** https://www.tella.com/docs/help/admin/join-an-existing-workspace.md
**Section:** `admin/join-an-existing-workspace`

> Find and join Tella workspaces that match your work email, or send a request to the workspace owners.

You can find other Tella workspaces that match your work email from the workspace switcher. Tella only shows matching workspaces that you have not joined yet.

### Find a workspace

1. Click your **workspace name** in the top left corner of the sidebar.

2. Hover over **Workspaces** in the dropdown menu.

3. Click **Join or create workspace**.

4. Find your team's workspace, then click **Join** or **Request to join**.

### What happens next

* **Join:** You are added as a Member and Tella switches you to the workspace immediately. This option appears for verified workspaces and workspaces that allow people with a matching email domain to join automatically.
* **Request to join:** Tella sends your request to the workspace owners. The workspace shows **Request sent** until an owner accepts or dismisses it.

<Note>
  Joining is based on your work email domain. If you use a personal email address, such as Gmail, Tella cannot suggest matching workspaces.
</Note>

### If you cannot find your workspace

Click **Create a new workspace** if your team does not have one yet. Otherwise, ask a workspace owner to [invite you](/docs/help/admin/invite-a-new-member-to-your-tella-workspace).


### Related topics

- [Product Changelog](/docs/changelog.md)
- [Invite a new member to your Tella workspace](/docs/help/admin/invite-a-new-member-to-your-tella-workspace.md)
- [Notification settings](/docs/help/account/notification-settings.md)
- [Create a new workspace](/docs/help/admin/create-a-new-workspace.md)
- [AI assistant](/docs/help/support/ai-assistant.md)

---

## 23. Move videos to another workspace or account

**URL:** https://www.tella.com/docs/help/admin/move-videos-between-workspaces
**Raw markdown:** https://www.tella.com/docs/help/admin/move-videos-between-workspaces.md
**Section:** `admin/move-videos-between-workspaces`

> Options for transferring videos between workspaces, fixing wrong-account recordings, and consolidating two logins.

Videos in Tella belong to the **workspace** they were recorded in. There's no drag-and-drop way to move a video between workspaces yet, but depending on your situation there are supported paths.

### "I recorded in the wrong workspace"

If you belong to several workspaces, check the workspace switcher (your workspace name, top left) — the video is in whichever workspace was active when you recorded. From there:

* **A few videos:** [download](/docs/help/sharing/share-and-download-a-video) each video and [upload](/docs/help/recording/upload-existing-videos) it to the right workspace. The upload is a fresh video — edits, layouts, and analytics don't carry over, and you'll want the original recording quality export.
* **Many videos:** contact support via the in-app chat — we can help migrate videos between workspaces on our end. Include links to both workspaces and which videos should move. **Don't delete the source workspace or videos** while a migration is pending.

### Transfer videos when deleting a workspace

If you're closing a workspace (e.g. consolidating a personal and a work account), the deletion flow lets you **transfer all videos to another workspace you belong to** before the old one is removed. See [Delete a workspace](/docs/help/admin/delete-workspace).

<Note>
  To transfer during deletion, your account must be a member of the target workspace first — accept an invite to it before starting the deletion.
</Note>

### Transfer videos when removing a member

When a member leaves, the owner can transfer that member's videos to another member of the same workspace as part of the removal flow. See [Remove a member](/docs/help/admin/remove-member-from-tella-workspace).

### "Can I merge two accounts?"

Two Tella logins (e.g. a Google login and an email login for the same person) can't be merged automatically, and each workspace bills separately. The practical fix is to pick one account, move the videos using the options above, and cancel billing on the other. If you're being charged on both, reach out via support chat and we'll sort out the billing side.


### Related topics

- [Delete a workspace](/docs/help/admin/delete-workspace.md)
- [Transfer workspace ownership](/docs/help/admin/transfer-workspace-ownership.md)
- [How to remove a member from your Tella workspace](/docs/help/admin/remove-member-from-tella-workspace.md)
- [I can't find my recording](/docs/help/troubleshooting/cant-find-my-recording.md)
- [Workspace shows as unpaid even though you paid](/docs/help/billing/workspace-shows-as-unpaid.md)

---

## 24. How to remove a member from your Tella workspace

**URL:** https://www.tella.com/docs/help/admin/remove-member-from-tella-workspace
**Raw markdown:** https://www.tella.com/docs/help/admin/remove-member-from-tella-workspace.md
**Section:** `admin/remove-member-from-tella-workspace`

> How to remove a member from your Tella workspace, and what happens to the videos they created.

<iframe src="https://www.tella.tv/video/vid_cmk8uq7ah001l04lk3osc8wwb/embed?b=0&title=0&a=1&loop=0&t=0&muted=0&wt=0" width="100%" style={{ aspectRatio: "16/9", border: "none", borderRadius: "8px" }} allow="autoplay; fullscreen" />

### Prerequisites

To remove a member from your Tella workspace, you must be an owner in that workspace.

### Remove a member

1. Click your workspace name in the top left.

2. Select **Settings**.

3. Click **Members**.

4. Find the member you want to remove, then click **Remove** next to their name.

#### Choose what to do with their videos

After you click **Remove**, what you see next depends on whether that member has recorded videos in your workspace.

##### If the member has recorded videos

You will see options to decide what happens to their workspace videos before the member is removed:

* **Transfer their videos to another member, then remove them**: choose a member from the dropdown, then click **Transfer and remove**. The member will be removed and their videos will be transferred to the selected user.

* **Delete their videos, then remove them**: click **Remove** to delete all videos the member recorded in your workspace and remove them from the workspace.

##### If the member has not recorded any videos

When you click **Remove**, the member will be removed immediately and you will not be prompted to transfer or delete videos.

#### Billing note

When you remove a member from your workspace, your billing will be prorated. You will no longer pay for that license, and any applicable credit will be applied to your next invoice.

### FAQ

#### What happens to videos when an employee leaves the company?

Their videos remain in your workspace until you remove the member. When you remove them, you can transfer video ownership to another team member or delete the videos.

#### Do shared links and embeds keep working after transfer?

Yes. If you transfer a departing employee's videos to another team member, all existing share links and embedded videos continue to work. The new owner can edit, download, and manage the transferred videos.

#### Can I re-add a removed member and restore their video ownership?

You can re-add someone to your workspace, but their videos will remain with whoever you transferred them to. You would need to manually transfer ownership back if desired.


### Related topics

- [Invite a new member to your Tella workspace](/docs/help/admin/invite-a-new-member-to-your-tella-workspace.md)
- [How to add a team member to your video](/docs/help/teams/how-can-i-add-a-team-member-as-an-editor-of-your-video.md)
- [Transfer workspace ownership](/docs/help/admin/transfer-workspace-ownership.md)
- [SCIM provisioning](/docs/help/admin/scim-provisioning.md)
- [Delete a workspace](/docs/help/admin/delete-workspace.md)

---

## 25. SCIM provisioning

**URL:** https://www.tella.com/docs/help/admin/scim-provisioning
**Raw markdown:** https://www.tella.com/docs/help/admin/scim-provisioning.md
**Section:** `admin/scim-provisioning`

> Sync your team directory with Tella using SCIM, so members are added and removed automatically from your identity provider.

SCIM (System for Cross-domain Identity Management) lets you automatically sync your team directory with Tella. When you add or remove someone in your identity provider, Tella updates accordingly.

<Info>
  SCIM is a paid add-on for Pro and Premium plans: \$125 per month on top of your subscription, covering one directory connection. On Enterprise plans SCIM is included — no add-on charge. Workspace owners can enable it self-service under **Settings → Security**. Enterprise customers looking to purchase multiple licenses can reach out to [sales@tella.com](mailto:sales@tella.com).
</Info>

### What SCIM does

With SCIM enabled, your identity provider becomes the source of truth for your Tella workspace membership:

* **Provision users** — when you assign someone to Tella in your identity provider, they're automatically added to your workspace.
* **Deprovision users** — when you remove someone, their Tella workspace access is revoked.
* **Keep attributes in sync** — changes to user details (like name or email) in your identity provider are reflected in Tella.

### Supported providers

SCIM provisioning works with any SCIM 2.0-compatible directory, including:

* **Okta**
* **Azure Active Directory (Entra ID)**
* **Google Workspace**
* **OneLogin**
* **JumpCloud**
* **PingFederate**

### Getting started

1. **Enable the add-on** — as a workspace owner, go to **Settings → Security**, select **Directory sync (SCIM)**, and click **Enable SCIM**. The \$125/month add-on is added to your existing workspace subscription, prorated for the current billing period (on Enterprise plans there's no charge — SCIM is included). SCIM is typically set up alongside [SSO](/docs/help/admin/set-up-sso).

2. **Connect your directory** — once the add-on is active, click **Connect your directory** to open the guided setup. Pick your identity provider and follow the steps; you'll get the SCIM endpoint URL and API token to enter in your provider's directory sync settings, and you'll be returned to Tella when you're done.

3. **Assign users** — assign users or groups to the Tella application in your identity provider. They'll be provisioned automatically.

<Note>
  Need help, or on a custom enterprise agreement? [Contact us](mailto:sales@tella.com) and we'll set SCIM up with you.
</Note>

### FAQ

#### Do I need SSO to use SCIM?

SCIM can be used independently, but most teams enable both SSO and SCIM together for a seamless experience. While SSO handles sign-in and can add users when they first authenticate, SCIM goes further — it automatically revokes access when someone is removed from your identity provider, and keeps profile details in sync.

#### What happens when a user is deprovisioned?

Their access to the workspace is revoked. Their videos remain in the workspace and are still accessible to other members with appropriate permissions.

#### Can I provision users in groups?

Yes. If your identity provider supports group-based assignment, you can assign entire groups to Tella and all members of that group will be provisioned.

#### How do I turn SCIM off?

Workspace owners can disable SCIM under **Settings → Security**. This deletes the directory connection, stops provisioning immediately, and removes the add-on from your subscription. Existing members keep their access.

#### Where can I find Tella's security documentation?

Visit our [Trust Center](https://trust.tella.com) for details on security practices, compliance, and data protection.


### Related topics

- [Set up SSO](/docs/help/admin/set-up-sso.md)
- [Notification settings](/docs/help/account/notification-settings.md)
- [Product Changelog](/docs/changelog.md)

---

## 26. Set default video permissions

**URL:** https://www.tella.com/docs/help/admin/set-default-video-permissions
**Raw markdown:** https://www.tella.com/docs/help/admin/set-default-video-permissions.md
**Section:** `admin/set-default-video-permissions`

> Control the default access permissions for new videos in your workspace from the Security settings page.

The Security page in your workspace settings lets you control default access permissions for new videos. For embedding restrictions, see [Default embed domains](/docs/help/admin/default-embed-domains).

<Info>Only workspace **owners** can access these settings.</Info>

To configure defaults, click your **workspace name** in the top-left corner, then go to **Settings** → **Security**.

### Default video access

Controls who can view new videos by default. When a member of your workspace creates a new video, it will automatically use this access level.

| Option                   | Description                                        |
| ------------------------ | -------------------------------------------------- |
| **Private (only me)**    | Only the video creator can view the video.         |
| **Anyone with the link** | Anyone who has the video link can view it.         |
| **Workspace members**    | Only members of your workspace can view the video. |

Members can still change the access level on individual videos after creation. This setting only controls the default for newly created videos.

### Listed in workspace

When default video access is set to **Workspace members** or **Anyone with the link**, you can choose whether new videos are automatically visible to all workspace members in the shared video library.

* **On** — New videos appear in the workspace library for all members.
* **Off** — New videos are not shown in the workspace library.

This setting is hidden when default video access is set to **Private**.

### Default workspace role

When default video access is set to **Workspace members** or **Anyone with the link**, you can set the default role that workspace members have on new videos:

* **Viewer** — Members can watch the video but cannot make changes.
* **Editor** — Members can edit the video.

This setting is hidden when default video access is set to **Private**.


### Related topics

- [Default embed domains](/docs/help/admin/default-embed-domains.md)
- [Set your preferences](/docs/help/account/preferences.md)
- [Set default CTA buttons for your workspace](/docs/help/admin/cta-button.md)
- [Set up SSO](/docs/help/admin/set-up-sso.md)
- [Permissions for camera, mic & screen on the web app and Chrome extension](/docs/help/recording/grant-permissions-for-camera-mic-screen-on-the-web-app-and-chrome-extension.md)

---

## 27. Set up SSO

**URL:** https://www.tella.com/docs/help/admin/set-up-sso
**Raw markdown:** https://www.tella.com/docs/help/admin/set-up-sso.md
**Section:** `admin/set-up-sso`

> Set up single sign-on for Tella with Okta, Microsoft Entra ID, Google Workspace, or any SAML 2.0 or OIDC provider.

Single sign-on (SSO) lets your team log in to Tella using your company's identity provider — like Okta, Microsoft Entra ID, Google Workspace, or any SAML 2.0 / OIDC provider.

<Info>
  SSO is a paid add-on for Pro and Premium plans: \$125 per month (or \$1,500/year on annual plans) on top of your subscription. On Enterprise plans SSO is included — no add-on charge. Workspace owners can enable it self-service under **Settings → Security**. Enterprise customers looking to purchase multiple licenses can also reach out to [sales@tella.com](mailto:sales@tella.com).
</Info>

### How it works

Once SSO is enabled for your workspace, members sign in through your identity provider instead of using a separate Tella password. New members who authenticate through your identity provider get a Tella account automatically on their first sign-in.

### Supported identity providers

Tella supports SAML 2.0 and OIDC-based SSO with any compatible provider, including:

* **Okta**
* **Microsoft Entra ID (Azure AD)**
* **Google Workspace**
* **OneLogin**
* **JumpCloud**
* **PingFederate**
* **Any SAML 2.0 / OIDC-compatible provider**

### Getting started

Setting up SSO is self-serve and takes a few minutes. You'll need to be a workspace owner on an active paid subscription (SSO can be enabled once a trial converts to a paid plan).

1. **Open SSO settings** — go to **Settings → Security** and select **Single sign-on (SSO)**.

2. **Set up SSO** — click **Set up SSO** and confirm. On Pro and Premium plans this adds the \$125/month add-on to your subscription — you're not charged until your connection goes live. On Enterprise plans SSO is included, so there's no extra cost.

3. **Verify your domain** — add your company domain and follow the instructions to add the DNS record we give you. This proves you own the domain so sign-ins from it route to your identity provider.

4. **Connect your identity provider** — open the guided setup and follow the steps to connect Okta, Microsoft Entra ID, Google Workspace, or any SAML/OIDC provider. The flow walks you through adding Tella as an application in your provider and entering the required details.

5. **Test the connection** — once your connection is active, verify that your team members can log in through your identity provider.

### What happens after SSO is enabled

* Members visit [tella.tv](https://tella.tv) and log in using your identity provider.
* New members who authenticate through your identity provider are automatically added to your workspace.
* Members can still belong to multiple Tella workspaces.

### Turning SSO off

Workspace owners can disable SSO — or cancel an in-progress setup — under **Settings → Security → Single sign-on**. Members go back to email or Google sign-in, the add-on is removed from your subscription, and unused time is credited. If you're still setting up and your connection hasn't gone live, nothing has been billed yet.

### FAQ

#### Can members use email/password login alongside SSO?

This depends on your workspace configuration. [Contact us](mailto:sales@tella.com) if you want to restrict login to SSO only.

#### What happens to existing members when SSO is enabled?

Existing members will be prompted to log in through your identity provider on their next session. Their videos and workspace access are preserved.

#### Can I use SSO with multiple workspaces?

Yes. Each workspace can have its own SSO connection, and members can belong to multiple workspaces.

#### Should I set up SCIM too?

Most teams enable both. SSO handles sign-in and can add users when they first authenticate, while [SCIM provisioning](/docs/help/admin/scim-provisioning) automatically removes members when they leave your directory and keeps profile details in sync.

#### Where can I find Tella's security documentation?

Visit our [Trust Center](https://trust.tella.com) for details on security practices, compliance, and data protection.


### Related topics

- [Product Changelog](/docs/changelog.md)
- [Set up webhooks](/docs/help/integrations/set-up-webhooks.md)
- [How to fix audio sync for XLR microphones](/docs/help/troubleshooting/fix-audio-sync-for-xlr-microphones.md)
- [Add your custom domain](/docs/help/admin/add-your-custom-domain.md)
- [SCIM provisioning](/docs/help/admin/scim-provisioning.md)

---

## 28. Transfer workspace ownership

**URL:** https://www.tella.com/docs/help/admin/transfer-workspace-ownership
**Raw markdown:** https://www.tella.com/docs/help/admin/transfer-workspace-ownership.md
**Section:** `admin/transfer-workspace-ownership`

> Hand your Tella workspace over to another person by making them an Owner.

You can transfer ownership of your Tella workspace to someone else. A workspace can have multiple owners, so the transfer is done by making the other person an **Owner** and then having them adjust or remove your access.

#### Make someone else an Owner

If the person is already in your workspace:

1. Click your **workspace name** in the top navigation bar.
2. Select **Add and Manage Members**.
3. Find the member and open their role dropdown.
4. Select **Owner**.

If they're not in your workspace yet, invite them first: click **Invite**, enter their email address, and choose the **Owner** role. See [Invite a new member](/docs/help/admin/invite-a-new-member-to-your-tella-workspace) for details, including billing implications of adding a member.

#### Complete the handover

You can't change your own role or remove yourself from a workspace. Once the new owner has accepted and can access the workspace, they can:

* Change your role to **Member** or **Viewer**, or
* Remove you from the workspace entirely. If you still own videos, they'll be prompted to transfer them to another member or delete them — see [Remove a member](/docs/help/admin/remove-member-from-tella-workspace).

The workspace, its videos, members, settings, and subscription all stay in place — only who controls it changes. As an Owner, the new person can manage billing, members, and workspace settings.

#### Videos keep their creators

Transferring workspace ownership doesn't change who owns individual videos. To hand over specific videos, the creator can [transfer ownership of a video](/docs/help/teams/how-can-i-add-a-team-member-as-an-editor-of-your-video#transfer-ownership-of-a-video) to another member, or videos can be transferred in bulk when a member is removed.


### Related topics

- [How to add a team member to your video](/docs/help/teams/how-can-i-add-a-team-member-as-an-editor-of-your-video.md)
- [Delete a workspace](/docs/help/admin/delete-workspace.md)
- [Move videos to another workspace or account](/docs/help/admin/move-videos-between-workspaces.md)
- [How to remove a member from your Tella workspace](/docs/help/admin/remove-member-from-tella-workspace.md)
- [Product Changelog](/docs/changelog.md)

---

## 29. Add billing details to your invoice

**URL:** https://www.tella.com/docs/help/billing/add-billing-details-to-invoice
**Raw markdown:** https://www.tella.com/docs/help/billing/add-billing-details-to-invoice.md
**Section:** `billing/add-billing-details-to-invoice`

> How to add a company name, address, tax ID, or other billing details to your Tella invoices via the Stripe portal.

If you need your invoices to include additional billing information — such as a company name, billing address, or tax ID — you can update these details through the Stripe billing portal.

### How to add billing details

1. Click your **workspace name** in the top-left corner.
2. Go to **Settings** → **Plans & Billing**.
3. Click **Open the Stripe portal**.
4. In the Stripe portal, click **Update information**.
5. Add or edit your billing details:
   * **Company name** — appears on the invoice as the billed entity.
   * **Billing address** — your company or personal address.
   * **Tax ID** — such as a VAT number, GST number, or other tax identifier.
6. Click **Save** to apply your changes.

<Info>
  Updated billing details only apply to future invoices. Stripe does not retroactively update previously issued invoices.
</Info>

### Downloading updated invoices

After updating your billing details, any new invoices will reflect the changes. To download invoices, see [Download past Tella invoices](/docs/help/billing/download-tella-invoices).


### Related topics

- [Download past Tella invoices](/docs/help/billing/download-tella-invoices.md)
- [AI assistant](/docs/help/support/ai-assistant.md)
- [Understanding your Tella bill](/docs/help/billing/understanding-your-bill.md)
- [Workspace shows as unpaid even though you paid](/docs/help/billing/workspace-shows-as-unpaid.md)
- [Switch between monthly and annual billing](/docs/help/billing/switch-billing-interval.md)

---

## 30. Apply for Tella for Education

**URL:** https://www.tella.com/docs/help/billing/apply-for-tella-for-education
**Raw markdown:** https://www.tella.com/docs/help/billing/apply-for-tella-for-education.md
**Section:** `billing/apply-for-tella-for-education`

> Learn who qualifies for Tella for Education, what access includes, and how to submit your application.

Tella for Education gives qualifying educators and students free access to Tella Pro for six months. No credit card is required.

### How long access lasts

Your six-month term starts when your application is approved. It ends automatically without renewing or charging you, and your account loses Pro access.

The free term is available once per workspace, so applying again after it ends does not start another one. If you still need Pro, you can add a card and keep Pro for 50% off the current individual Pro price. Tella checks your education eligibility every 12 months, and the discount is available for up to four years. Your free six-month term does not count toward that limit.

### Who qualifies

Teachers, professors, and students at accredited educational institutions can apply. You need a Tella account registered with your school's email address.

Education access is limited to one user per workspace.

### How to apply

1. [Create a Tella account](https://www.tella.com/api/signup) using your school email address.
2. Open the [Tella for Education page](https://www.tella.com/for-education).
3. Click **Apply now**.
4. Enter your full name, educational institution website, and school email address.
5. Choose whether you're an educator or a student.
6. If you're a student, select both the month and year of your estimated graduation date.
7. Submit the form. We'll get back to you within a few days.

### Education Team plans

If your school or department needs access for multiple users, email [sales+education@tella.com](mailto:sales+education@tella.com) to ask about an Education Team plan.


### Related topics

- [Apply many video edits](/docs/api-reference/videos/apply-many-video-edits.md)
- [Understanding your Tella bill](/docs/help/billing/understanding-your-bill.md)
- [Zoom in on screen recordings](/docs/help/editing/add-a-zoom.md)
- [Layouts](/docs/help/editing/use-layouts.md)
- [Product Changelog](/docs/changelog.md)

---

## 31. How do I cancel my free trial?

**URL:** https://www.tella.com/docs/help/billing/cancel-free-trial
**Raw markdown:** https://www.tella.com/docs/help/billing/cancel-free-trial.md
**Section:** `billing/cancel-free-trial`

> You do not need to cancel your Tella free trial. It ends automatically after 7 days unless you upgrade.

There is no need to cancel your free trial. Our trial is 7 days, no credit card required, which means that after 7 days, your trial is automatically cancelled, unless you upgrade.

Need more time to test Tella? Trial extensions are possible on a case-by-case basis — see [Can I extend my free trial?](/docs/help/billing/extend-free-trial)

If you'd like to delete your Tella account after your trial, you can find instructions to do so [here](/docs/help/account/delete-account "/help/account/delete-account").


### Related topics

- [How the 7-day free trial works (and is there a free plan?)](/docs/help/billing/how-the-free-trial-works.md)
- [How do I cancel my subscription?](/docs/help/billing/how-do-i-cancel-my-subscription.md)
- [Can I extend my free trial?](/docs/help/billing/extend-free-trial.md)
- [Can I pause my Tella subscription?](/docs/help/billing/pause-subscription.md)
- [What happens when my Tella subscription ends?](/docs/help/faq/what-happens-when-my-tella-subscription-ends.md)

---

## 32. Download past Tella invoices

**URL:** https://www.tella.com/docs/help/billing/download-tella-invoices
**Raw markdown:** https://www.tella.com/docs/help/billing/download-tella-invoices.md
**Section:** `billing/download-tella-invoices`

> How to find and download your past Tella invoices from your billing settings.

<iframe src="https://www.tella.tv/video/vid_cmjhezof3000n04la3y7bfgvi/embed?b=0&title=0&a=1&loop=0&t=0&muted=0&wt=0" width="100%" style={{ aspectRatio: "16/9", border: "none", borderRadius: "8px" }} allow="autoplay; fullscreen" />

Here's how to find your past Tella invoices and receipts.

There are two primary methods to access your billing history:

### Method 1: Search your email

1. Open your email client.

2. In the search bar, type "Tella invoices" or "Tella receipts".

3. Review the search results for emails containing your billing information.

### Method 2: Access through the Tella app

1. Log in to your Tella account.

2. Click on your workspace name, usually located in the top-left corner of the screen.

3. Navigate to **Settings**.

4. Select **Plans and Billing** from the settings menu.

5. Click the **Open the Stripe Portal** button.

This opens your Stripe portal, where you can view your complete invoice history.

#### Viewing and downloading invoices and receipts

* In the Stripe portal, you will see a list of all invoices you have received from Tella.

* Click on any invoice to view its details on a separate page.

From the invoice details page, you can choose to download your invoice or download your receipt.


### Related topics

- [Add billing details to your invoice](/docs/help/billing/add-billing-details-to-invoice.md)
- [Understanding your Tella bill](/docs/help/billing/understanding-your-bill.md)
- [Workspace shows as unpaid even though you paid](/docs/help/billing/workspace-shows-as-unpaid.md)
- [Plans](/docs/help/introduction/plans.md)
- [Work with the multi-track timeline](/docs/help/editing/multi-track-timeline.md)

---

## 33. Can I extend my free trial?

**URL:** https://www.tella.com/docs/help/billing/extend-free-trial
**Raw markdown:** https://www.tella.com/docs/help/billing/extend-free-trial.md
**Section:** `billing/extend-free-trial`

> Extend your Tella trial by 7 days yourself at tella.tv/extend-trial — available once per workspace. Need more? Contact support.

Tella's free trial lasts 7 days. If that wasn't enough time to properly test Tella, you can extend it yourself — once per workspace.

### Extend your trial yourself

Visit [tella.tv/extend-trial](https://www.tella.tv/extend-trial) while logged in as the workspace owner:

* If your trial is still active, it gets 7 more days.
* If your trial already ended, you get a fresh 7-day trial.

This works once per workspace, and only for workspaces that have never had a paid subscription.

### Need more time after that?

If you've already used your one-time extension, reach out to support and we'll see what we can do:

* Ask to speak to the team in the in-app support chat, or
* Email [support@tella.com](mailto:support@tella.com)

<Note>
  There's no need to cancel your trial — it ends automatically after 7 days unless you upgrade, and no credit card is required. [Learn more](/docs/help/billing/cancel-free-trial).
</Note>


### Related topics

- [How do I cancel my free trial?](/docs/help/billing/cancel-free-trial.md)
- [How the 7-day free trial works (and is there a free plan?)](/docs/help/billing/how-the-free-trial-works.md)
- [What happens when my Tella subscription ends?](/docs/help/faq/what-happens-when-my-tella-subscription-ends.md)
- [Understanding your Tella bill](/docs/help/billing/understanding-your-bill.md)
- [Subscribe to a Tella plan](/docs/help/billing/subscribe-to-a-plan.md)

---

## 34. How do I cancel my subscription?

**URL:** https://www.tella.com/docs/help/billing/how-do-i-cancel-my-subscription
**Raw markdown:** https://www.tella.com/docs/help/billing/how-do-i-cancel-my-subscription.md
**Section:** `billing/how-do-i-cancel-my-subscription`

> How to cancel your Tella subscription directly from your account settings, and when your access ends.

<iframe src="https://www.tella.tv/video/cm719q4wa003z0aju24yt7437/embed?b=0&title=0&a=1&loop=0&t=0&muted=0&wt=0" width="100%" style={{ aspectRatio: "16/9", border: "none", borderRadius: "8px" }} allow="autoplay; fullscreen" />

**You can cancel your subscription directly in-app.**

1. Click your workspace name in the top left

2. Click **Settings** in the menu

3. Click **Plans & Billing** in the sidebar

4. Click **Manage** on your current plan

5. Tella redirects you to the Stripe portal, where you can click **Cancel Subscription**

6. You'll need to confirm cancellation. Cancellations are scheduled after the end of the billing period which is listed on the confirmation page.

7. Once you click cancel, you won't be billed again after the date listed on the confirmation page.


### Related topics

- [Can I pause my Tella subscription?](/docs/help/billing/pause-subscription.md)
- [How do I cancel my free trial?](/docs/help/billing/cancel-free-trial.md)
- [What happens when my Tella subscription ends?](/docs/help/faq/what-happens-when-my-tella-subscription-ends.md)
- [How the 7-day free trial works (and is there a free plan?)](/docs/help/billing/how-the-free-trial-works.md)
- [Can I extend my free trial?](/docs/help/billing/extend-free-trial.md)

---

## 35. How the 7-day free trial works (and is there a free plan?)

**URL:** https://www.tella.com/docs/help/billing/how-the-free-trial-works
**Raw markdown:** https://www.tella.com/docs/help/billing/how-the-free-trial-works.md
**Section:** `billing/how-the-free-trial-works`

> When your trial starts, what's included, what happens when it ends, and how to get more time.

Every new Tella workspace starts with a **7-day free trial** of the Pro plan. No credit card is required, and the trial ends automatically — you'll never be charged unless you subscribe.

### When the trial starts

Your trial starts **the moment you create your account**, not the first time you record. If you sign up and come back a few days later, those days count against the trial.

<Note>
  Trials are per **workspace**. If you created your workspace a while ago, its trial may already be over even if you haven't recorded anything yet.
</Note>

### What's included

During the trial you can record, edit, export finished videos, and share without limits. Uploading existing videos and [exporting raw recordings](/docs/help/export-videos/export-raw-recordings) require an active paid plan. See [tella.com/pricing](https://www.tella.com/pricing) for everything in Pro.

### What happens when the trial ends

Tella is a paid product — there's no forever-free plan. When your 7 days are up:

* **Your videos are safe.** Nothing is deleted. You can keep viewing and sharing everything you made.
* **Recording, editing, and exporting are locked** until you subscribe to a paid plan.

You can [subscribe](/docs/help/billing/subscribe-to-a-plan) at any time to pick up right where you left off. More detail in [What happens when my Tella subscription ends?](/docs/help/faq/what-happens-when-my-tella-subscription-ends)

### Need more time?

If 7 days wasn't enough to properly try Tella, we're happy to extend trials on a case-by-case basis — see [Can I extend my free trial?](/docs/help/billing/extend-free-trial)

### Do I need to cancel the trial?

No. The trial ends on its own after 7 days and you won't be charged — there's no card on file. See [How do I cancel my free trial?](/docs/help/billing/cancel-free-trial)


### Related topics

- [Can I extend my free trial?](/docs/help/billing/extend-free-trial.md)
- [How do I cancel my free trial?](/docs/help/billing/cancel-free-trial.md)
- [Plans](/docs/help/introduction/plans.md)
- [Subscribe to a Tella plan](/docs/help/billing/subscribe-to-a-plan.md)
- [Understanding your Tella bill](/docs/help/billing/understanding-your-bill.md)

---

## 36. Can I pause my Tella subscription?

**URL:** https://www.tella.com/docs/help/billing/pause-subscription
**Raw markdown:** https://www.tella.com/docs/help/billing/pause-subscription.md
**Section:** `billing/pause-subscription`

> Tella does not offer subscription pausing. Here is what to do instead when you need to take a break.

Tella doesn't currently offer an option to pause your subscription. If you need to take a break, here's what you can do instead:

#### Cancel and resume later

1. Cancel your current Tella subscription.

2. Your access will continue until the end of your current billing period.

3. When you're ready to use Tella again, simply resubscribe.

Your videos and account data are kept safe while your subscription is inactive, so you won't lose any of your work.

#### How to cancel

You can cancel your subscription from your account settings under the **Billing** section. For step-by-step instructions, see [How do I cancel my subscription?](/docs/help/billing/how-do-i-cancel-my-subscription "/help/billing/how-do-i-cancel-my-subscription")


### Related topics

- [What happens when my Tella subscription ends?](/docs/help/faq/what-happens-when-my-tella-subscription-ends.md)
- [Can I use Tella on my phone or iPad?](/docs/help/faq/use-tella-on-mobile.md)
- [How do I cancel my subscription?](/docs/help/billing/how-do-i-cancel-my-subscription.md)
- [Can I extend my free trial?](/docs/help/billing/extend-free-trial.md)
- [Model Context Protocol (MCP)](/docs/mcp-server.md)

---

## 37. Subscribe to a Tella plan

**URL:** https://www.tella.com/docs/help/billing/subscribe-to-a-plan
**Raw markdown:** https://www.tella.com/docs/help/billing/subscribe-to-a-plan.md
**Section:** `billing/subscribe-to-a-plan`

> How to choose a plan and start your Tella subscription.

Ready to upgrade from the free trial or resubscribe? Here's how to pick a plan and start your Tella subscription.

### Choose your plan

Tella offers two paid plans, **Pro** and **Premium**, billed per user. Both plans include unlimited recordings and the full editing suite — Premium adds advanced features for teams and power users. See [tella.com/pricing](https://www.tella.com/pricing) for the current feature comparison.

### How to subscribe

1. Click your **workspace name** in the top-left corner.

2. Click **Settings** in the menu.

3. Click **Plans & Billing** in the sidebar.

4. Toggle between **Monthly** and **Yearly** billing — annual billing saves around 50%.

5. On the plan you want, click **Buy now**.

6. You'll be redirected to Stripe to enter your payment details and complete the purchase.

Once checkout completes, your subscription is active immediately and you'll have full access to all features on your plan.

<Tip>
  Annual billing is the best value — you save roughly 50% compared to monthly. You can always switch intervals later.
</Tip>

### After you subscribe

* **Invoices** are available in the [Stripe portal](/docs/help/billing/download-tella-invoices).
* **Switching plans** (Pro ↔ Premium) or **billing intervals** (monthly ↔ annual) can be done any time. See [Switch between Tella Pro and Premium](/docs/help/billing/switch-between-pro-and-premium) and [Switch between monthly and annual billing](/docs/help/billing/switch-billing-interval).
* **Adding team members** prorates your subscription automatically — see [Understanding your bill](/docs/help/billing/understanding-your-bill).

### Still on the free trial?

You can subscribe at any time during your 7-day free trial — once you subscribe, your trial ends and billing begins immediately. If your trial has already expired, follow the same steps above to resubscribe. Videos created during your trial are kept when you subscribe.


### Related topics

- [Switch between Tella Pro and Premium](/docs/help/billing/switch-between-pro-and-premium.md)
- [Workspace shows as unpaid even though you paid](/docs/help/billing/workspace-shows-as-unpaid.md)
- [Agent skills guide](/docs/help/integrations/agent-skills.md)
- [Plans](/docs/help/introduction/plans.md)
- [How the 7-day free trial works (and is there a free plan?)](/docs/help/billing/how-the-free-trial-works.md)

---

## 38. Switch between Tella Pro and Premium

**URL:** https://www.tella.com/docs/help/billing/switch-between-pro-and-premium
**Raw markdown:** https://www.tella.com/docs/help/billing/switch-between-pro-and-premium.md
**Section:** `billing/switch-between-pro-and-premium`

> Upgrade or downgrade between Tella Pro and Premium plans.

You can upgrade from **Pro** to **Premium** (or downgrade from Premium to Pro) at any time from your workspace settings. Changes are prorated through Stripe, so you only pay for the difference.

### Upgrade from Pro to Premium

1. Click your **workspace name** in the top-left corner.

2. Click **Settings** in the menu.

3. Click **Plans & Billing** in the sidebar.

4. On the **Premium** card, click **Upgrade**.

5. Confirm the change in the Stripe checkout.

Your upgrade takes effect immediately — you'll have access to Premium features right away. Stripe prorates the upgrade: you're charged the difference between Pro and Premium for the remaining time in your billing cycle.

### Downgrade from Premium to Pro

1. Go to **Settings → Plans & Billing**.

2. On the **Pro** card, click **Downgrade**.

3. Confirm the change.

Downgrades take effect immediately, and you'll receive a prorated credit for the unused Premium time applied to your next invoice.

<Warning>
  After downgrading to Pro, you'll lose access to Premium-only features. Make sure your workspace doesn't rely on any Premium features before switching.
</Warning>

### What's the difference between Pro and Premium?

Visit [tella.com/pricing](https://www.tella.com/pricing) for the full feature comparison. In short:

* **Pro** includes unlimited recordings and the full editing suite — perfect for solo creators and small teams.

* **Premium** adds advanced collaboration, branding, and power-user features on top of everything in Pro.

### Related articles

* [Subscribe to a Tella plan](/docs/help/billing/subscribe-to-a-plan)
* [Switch between monthly and annual billing](/docs/help/billing/switch-billing-interval)
* [Understanding your Tella bill](/docs/help/billing/understanding-your-bill)


### Related topics

- [Switch between monthly and annual billing](/docs/help/billing/switch-billing-interval.md)
- [Subscribe to a Tella plan](/docs/help/billing/subscribe-to-a-plan.md)
- [Plans](/docs/help/introduction/plans.md)
- [Product Changelog](/docs/changelog.md)
- [Sort, filter, and switch views](/docs/help/tips/sort-filter-and-view-videos.md)

---

## 39. Switch between monthly and annual billing

**URL:** https://www.tella.com/docs/help/billing/switch-billing-interval
**Raw markdown:** https://www.tella.com/docs/help/billing/switch-billing-interval.md
**Section:** `billing/switch-billing-interval`

> Change your Tella subscription between monthly and annual billing intervals.

You can switch your Tella subscription between **Monthly** and **Yearly** billing at any time. Annual billing saves around 50% compared to monthly.

### How to switch

1. Click your **workspace name** in the top-left corner.

2. Click **Settings** in the menu.

3. Click **Plans & Billing** in the sidebar.

4. Use the **Monthly / Yearly** toggle at the top to preview pricing for the interval you want.

5. On your current plan, click **Switch to annual** (or **Switch to monthly** if you're on annual).

6. Confirm the change. Stripe prorates the difference so you only pay for what you use.

### What happens to your billing

* **Monthly → Annual**: You're charged the prorated annual amount right away, minus any unused credit from your current monthly period. Your renewal date resets to one year from the switch.

* **Annual → Monthly**: Stripe prorates the unused portion of your annual plan as a credit toward your monthly charges.

<Note>
  Switching billing intervals does not change your plan (Pro stays Pro, Premium stays Premium). To change plans, see [Switch between Tella Pro and Premium](/docs/help/billing/switch-between-pro-and-premium).
</Note>

### Switching from the Stripe portal

You can also manage your billing interval directly in Stripe:

1. Go to **Settings → Plans & Billing**.

2. Click **Manage** on your current plan.

3. In the Stripe portal, update your billing interval from there.

The Stripe portal is also where you'll find invoice history, payment methods, and cancellation. See [Understanding your bill](/docs/help/billing/understanding-your-bill) for a full overview.


### Related topics

- [Switch between Tella Pro and Premium](/docs/help/billing/switch-between-pro-and-premium.md)
- [Subscribe to a Tella plan](/docs/help/billing/subscribe-to-a-plan.md)
- [Understanding your Tella bill](/docs/help/billing/understanding-your-bill.md)
- [Plans](/docs/help/introduction/plans.md)
- [Sort, filter, and switch views](/docs/help/tips/sort-filter-and-view-videos.md)

---

## 40. Understanding your Tella bill

**URL:** https://www.tella.com/docs/help/billing/understanding-your-bill
**Raw markdown:** https://www.tella.com/docs/help/billing/understanding-your-bill.md
**Section:** `billing/understanding-your-bill`

> How Tella billing works, including per-user pricing, proration, and invoices.

Here's how Tella billing works — what you're charged for, how team pricing works, and what to expect on your invoice.

### Pricing overview

Tella offers two paid plans, billed per user:

| Plan        | Monthly             | Annual                                  |
| ----------- | ------------------- | --------------------------------------- |
| **Pro**     | \$26/month per user | \$13/month per user (billed \$156/year) |
| **Premium** | \$39/month per user | \$19/month per user (billed \$228/year) |

All prices are in **USD**. Annual billing saves around 50% compared to monthly.

You can view current plan details at [tella.com/pricing](https://www.tella.com/pricing).

### Per-user billing

Tella charges per user on your workspace. Every **Owner** and **Member** counts as a billable seat. **Viewers** are free and don't count toward your seat total.

For example, if your workspace has 3 Owners/Members on Pro (annual), your bill would be 3 × \$13/month = \$39/month (billed as \$468/year).

#### When you add a member

Sending an invite doesn't change your seat count. A pending invite costs nothing, and revoking it before it's accepted avoids adding a seat.

When someone accepts an **Owner** or **Member** invite, Tella updates an active paid subscription and charges the **prorated** seat price for the time remaining in the current billing period. The next renewal includes the full seat price. Accepting a **Viewer** invite doesn't add a billable seat.

During a free trial without a card on file, accepting an Owner or Member invite doesn't charge you immediately. The seat is included if you start a paid subscription.

#### When you remove a member

When you remove a member, the seat count decreases and you'll receive a **prorated credit** for the unused time on your next invoice.

### Billing intervals

You can choose between **monthly** or **annual** billing. You can switch intervals through the Stripe billing portal, and Tella prorates any difference.

To switch:

1. Go to **Settings** → **Plans & Billing**.
2. Click **Manage** on your current plan.
3. Update your billing interval from there.

### Free trial

New accounts start with a **7-day free trial**. During the trial you can record, edit, export finished videos, and share. Uploading videos from your computer and [exporting raw recordings](/docs/help/export-videos/export-raw-recordings) require an active paid plan. If you don't subscribe before the trial ends, you keep access to the videos you created during the trial but can't record, edit, or export until you subscribe. [Learn more](/docs/help/faq/what-happens-when-my-tella-subscription-ends).

Need more time to test Tella? [Trial extensions](/docs/help/billing/extend-free-trial) are possible on a case-by-case basis — just contact support.

### Managing your billing

All billing is handled through Stripe. To access the Stripe billing portal:

1. Click your **workspace name** in the top-left corner.
2. Go to **Settings** → **Plans & Billing**.
3. Click **Manage** on your current plan.

From the Stripe portal you can:

* Update your payment method
* Switch between monthly and annual billing
* View invoice history and download receipts
* Cancel your subscription

### Common questions

#### Why is my bill higher than expected?

The most common reason is additional team members. Each Owner or Member on your workspace is a billable seat, and a seat is added when their invite is accepted—not when it's sent. Check your member list under **Settings** → **Add and Manage Members** to see who's on your workspace.

#### I was charged a different amount than the listed price

If you added or removed members during a billing cycle, Stripe prorates the charges. This can result in a bill that doesn't match the exact per-user price. Check your invoice in the Stripe portal for a line-by-line breakdown.

#### Can I pay in a currency other than USD?

Tella only accepts payments in USD. However, Stripe allows for adaptive billing, so you may be able to pay in your local currency. Stripe may apply a conversion fee. Your bank or credit card provider may also apply their own currency conversion fees.

#### How do I see what I'm being charged for?

Open the Stripe billing portal from **Settings** → **Plans & Billing** → **Manage**. Your invoices show the plan, number of seats, billing interval, and any prorated adjustments. You can also [download past invoices](/docs/help/billing/download-tella-invoices).


### Related topics

- [Switch between Tella Pro and Premium](/docs/help/billing/switch-between-pro-and-premium.md)
- [Workspace shows as unpaid even though you paid](/docs/help/billing/workspace-shows-as-unpaid.md)
- [How to add a team member to your video](/docs/help/teams/how-can-i-add-a-team-member-as-an-editor-of-your-video.md)
- [Subscribe to a Tella plan](/docs/help/billing/subscribe-to-a-plan.md)
- [Switch between monthly and annual billing](/docs/help/billing/switch-billing-interval.md)

---

## 41. Workspace shows as unpaid even though you paid

**URL:** https://www.tella.com/docs/help/billing/workspace-shows-as-unpaid
**Raw markdown:** https://www.tella.com/docs/help/billing/workspace-shows-as-unpaid.md
**Section:** `billing/workspace-shows-as-unpaid`

> If Tella is asking you to upgrade even though you already have a subscription, you're likely in a different workspace than the one you paid for.

If Tella is prompting you to upgrade — or showing a paywall — even though you're sure you already paid, the most common cause is that your subscription lives on a **different workspace** than the one you're currently viewing.

Every Tella workspace has its own plan, its own members, and its own billing. If your account is part of more than one workspace, it's easy to sign in and land on the wrong one.

### Why this happens

A single Tella account can belong to multiple workspaces — for example:

* You created a personal workspace at sign-up and later joined (or created) a team workspace.
* You paid to upgrade one workspace, but Tella opened a different one on your next visit.
* You accepted an invite to a teammate's workspace, which became your active workspace on sign-in.

Since billing is **per workspace**, upgrading one workspace doesn't upgrade the others. The workspace you're actively using may not be subscribed even though another workspace on your account is paid.

### Check which workspace you're in

1. Click your **workspace name** in the top-left corner of the sidebar.

2. Hover over **Workspaces** to see every workspace your account belongs to. The workspace you're currently in has a check mark next to it.

The switcher doesn't show plan details, so to find which workspace has your subscription you'll need to switch into each one and check its billing page.

### Find your paid workspace

For each workspace in the list:

1. Click the workspace to switch into it.

2. Go to **Settings** → **Plans & Billing**.

3. Look at the plan shown at the top of the page. If it says Pro or Premium, that's your paid workspace.

Once you've found it, stay in that workspace — it's the one with your subscription and full access to paid features. Your videos, members, and settings in the other workspaces are untouched; switching just changes which workspace you're viewing.

<Tip>
  The videos you see in each workspace are different. If you're looking for a specific video and can't find it, check whether it was created in another workspace.
</Tip>

### I'm in the right workspace, but it still shows as unpaid

If you've confirmed you're in the correct workspace and it still shows as unpaid, check your subscription status:

1. Go to **Settings** → **Plans & Billing**.

2. Look at the plan shown at the top of the page.

If the plan shown doesn't match what you paid for:

* **You may have paid under a different account email.** Check the email address on your [Tella invoice](/docs/help/billing/download-tella-invoices) and compare it to the email you're logged in with. If they don't match, sign out and sign back in with the correct email.
* **The charge may have failed or been refunded.** Check your email for a failed-payment notice from Stripe.
* **You're still in your free trial.** New workspaces get a 7-day Pro trial. If the trial has ended and you haven't subscribed, you'll need to subscribe to keep using the workspace.

If none of the above explains it, email [support@tella.com](mailto:support@tella.com) with your account email and the Stripe receipt so we can track down the subscription.

### Related articles

* [Create a new workspace](/docs/help/admin/create-a-new-workspace)
* [Subscribe to a Tella plan](/docs/help/billing/subscribe-to-a-plan)
* [Understanding your Tella bill](/docs/help/billing/understanding-your-bill)
* [Download your Tella invoices](/docs/help/billing/download-tella-invoices)


### Related topics

- [Share your iPad screen in a Tella video](/docs/help/tips/ipad-screen-sharing.md)
- [Record an iPhone demo in Tella](/docs/help/tips/i-phone-demos-using-screen-mirroring.md)
- [Does Tella add branding or a watermark to my videos?](/docs/help/faq/tella-branding-on-videos.md)
- [How to add a team member to your video](/docs/help/teams/how-can-i-add-a-team-member-as-an-editor-of-your-video.md)
- [Export raw camera and screen recordings](/docs/help/export-videos/export-raw-recordings.md)

---

## 42. Zoom in on screen recordings

**URL:** https://www.tella.com/docs/help/editing/add-a-zoom
**Raw markdown:** https://www.tella.com/docs/help/editing/add-a-zoom.md
**Section:** `editing/add-a-zoom`

> How to add and adjust zooms on a screen recording in the Tella editor, to draw attention to what matters.

Zooms draw attention to a detail in a screen recording or uploaded video. They are not available on camera-only clips.

### Open the Zoom tool

1. Open your video in the Tella editor.
2. Click **Zoom** in the sidebar.

The Zoom timeline shows zoom cards over the clip's waveform, with transcript words underneath.

<img src="https://mintcdn.com/tella/9igWsDcu1vMh9qSM/help/images/editing/zoom-timeline.png?fit=max&auto=format&n=9igWsDcu1vMh9qSM&q=85&s=110b4be7ab070d983ba2a90e3c72a747" alt="The Zoom timeline with zoom cards over the waveform and transcript" width="1416" height="290" data-path="help/images/editing/zoom-timeline.png" />

### Generate zooms automatically

Auto Zoom can generate zooms from cursor movement recorded by the Tella Mac and Windows apps, or from a Chrome tab recorded with the Tella Chrome extension.

<Note>
  Cursor data is available for Chrome extension recordings only when you share a browser tab. Recordings of a window or your entire screen do not include it.
</Note>

1. Open **Zoom** on an eligible screen recording with no existing zooms.
2. Under **Auto Zoom**, choose a **Style**:
   * **Adaptive** — follows your clicks as you work. This is the default style.
   * **Subtle** — fewer, shallower zooms with longer durations.
   * **Moderate** — a balance between Subtle and Intense.
   * **Intense** — more frequent, deeper zooms with shorter durations.
3. Click **Generate zooms**.

Tella remembers the last style you chose, so your selection replaces Adaptive as the default for future videos. You can move, resize, retarget, split, or delete generated zooms just like manual zooms.

### Apply zooms automatically after recording

Turn on **Auto-apply zooms** to add click-based zooms to eligible screen recordings as soon as you finish recording:

1. Click your avatar and open **Settings**.
2. Go to **Preferences** under **Account**.
3. Under **Recording**, turn on **Auto-apply zooms**.

Tella uses the last Auto Zoom style you selected in the editor. If you have not selected one, Tella uses **Adaptive**. The generated zooms appear in the editor immediately, where you can adjust or remove them.

<Note>
  Auto-apply zooms only works when the screen recording includes usable cursor click data. It does not add zooms to camera-only clips.
</Note>

### Add a zoom to a selected range

1. Drag across the time you want to zoom. You can also click or drag across words in the transcript row.
2. Click **Add zoom**, press `Z`, or right-click the range and choose **Create zoom**.
3. Select the new zoom card. Under **Mode**, choose:
   * **Manual** — use **Target** to choose a fixed focus point, then set **Scale**.
   * **Auto** — follow the recorded cursor movement throughout the zoom.

<img src="https://mintcdn.com/tella/9igWsDcu1vMh9qSM/help/images/editing/zoom-controls.png?fit=max&auto=format&n=9igWsDcu1vMh9qSM&q=85&s=38baafbeb44743313cd4a9e49e350bc2" alt="The Manual and Auto controls for a selected zoom" width="350" height="260" data-path="help/images/editing/zoom-controls.png" />

Each selected range must be at least one second long. If a new zoom overlaps an existing one, Tella trims, splits, or replaces the existing zoom so the cards do not overlap.

<Tip>
  Hold **Shift** while dragging to select several ranges, then click **Add zoom** to create one zoom for every range at once.
</Tip>

### Add a zoom from the playhead

With no range selected, move the playhead and click **Add zoom**. Tella creates a zoom up to five seconds long, stopping sooner if it reaches another zoom or the end of the clip.

Hold **Cmd** on Mac or **Ctrl** on Windows while clicking to change the action to **Add until end**. The zoom fills the available gap.

### Work with the Zoom timeline

**Move and select zooms**

* Drag a zoom card to move it, or drag either edge to change its duration. While you resize it, the video previews the moving edge while the red playhead stays parked.
* Drag across an empty part of the timeline to select a time range. The preview follows the moving edge while the playhead stays parked, then the playhead moves to the selection's start when you release.
* Hold **Cmd** on Mac or **Ctrl** on Windows and click zoom cards to select several. You can change their scale, copy or cut them, or delete them together.
* Hold **Cmd/Ctrl** and drag across several cards to select them as a group.
* Press **Escape** to clear range and card selections.

**Navigate precisely**

* Scroll to pan. Hold **Cmd/Ctrl** and scroll to zoom around your pointer. **Shift + scroll** over the timeline zooms too.
* Zoom cards and selections snap to transcript word boundaries, other zoom edges, and the parked playhead. Hold **Option** on Mac or **Alt** on Windows while dragging to turn snapping off.
* Click a card edge or a seam, then press the left or right arrow key to move it by one pixel at the current timeline zoom. Hold **Shift** to move it by 10 pixels.

**Use connected zooms**

Place two zooms directly beside each other to pan between different targets without zooming out. Drag their shared seam to move the boundary while both cards stay connected. Hold **Option/Alt** while dragging the seam to pull them apart.

**Right-click for more**

* Right-click a zoom card to **Split at playhead**, switch between manual and auto zoom, or **Delete zoom**.
* Right-click an empty gap to **Add zoom here**.
* Right-click a selected range to **Create zoom**.

### Copy, cut, and paste zooms

1. Select one or more zoom cards.
2. Press **Cmd/Ctrl + C** to copy, or **Cmd/Ctrl + X** to cut.
3. Move the playhead and press **Cmd/Ctrl + V** to paste.

Tella preserves each zoom's mode, target, scale, duration, and spacing. You can paste into another video, and Tella fits the pasted zooms around existing zooms.

### Split, delete, or reset zooms

* **Split:** Select a zoom, move the playhead inside it, then click **Split** or press `X`. Both halves keep the original mode, target, and scale.
* **Delete:** Select one or more zooms, then click **Delete zoom** or press **Delete** or **Backspace**.
* **Reset:** Open **More actions** and choose **Reset all zooms** to remove every zoom from the current clip. Click **Undo** in the confirmation message if you want to restore them.

### Combine zooms with layouts

Zooms and layouts can overlap. Use [Layouts](/docs/help/editing/use-layouts) to change how the camera and screen are arranged while a zoom focuses on the important part of the screen.

<Tip>
  Higher scales can look soft if the original screen recording is low resolution. Use the lowest scale that makes the detail clear.
</Tip>


### Related topics

- [Crop screen recordings](/docs/help/editing/crop-screen-recordings.md)
- [Export raw camera and screen recordings](/docs/help/export-videos/export-raw-recordings.md)
- [Record a video using the Chrome extension](/docs/help/recording/record-a-video-using-the-chrome-extension.md)
- [How to edit a video](/docs/help/editing/edit-a-video.md)
- [Auto-crop a clip's screen recording](/docs/api-reference/clips/auto-crop-a-clips-screen-recording.md)

---

## 43. Add background music to your video

**URL:** https://www.tella.com/docs/help/editing/add-background-music-to-your-video
**Raw markdown:** https://www.tella.com/docs/help/editing/add-background-music-to-your-video.md
**Section:** `editing/add-background-music-to-your-video`

> Add background music to a Tella video from the built-in library or upload your own track. Background music is mixed under your existing audio and fades in and out — it does not replace your voiceover. How to upload audio, why uploaded music fades in and out, can I add a separate voiceover track.

<iframe src="https://www.tella.tv/video/vid_cmjkgfzvv002204jj3cv8fpqn/embed?b=0&title=0&a=1&loop=0&t=0&muted=0&wt=0" width="100%" style={{ aspectRatio: "16/9", border: "none", borderRadius: "8px" }} allow="autoplay; fullscreen" />

You can add background music to your Tella video from Tella's built-in music library, or upload your own track. You can also preview tracks, adjust the volume, and remove or replace music at any time.

<Note>
  Audio you add here is **background music** — it's mixed in *underneath* the audio that's already in your video (your voiceover, screen audio, and so on) and plays quietly behind it. It is **not** a voiceover or main audio track, and it does not replace your existing audio.

  Tella doesn't support importing a standalone voiceover or narration track, or recording a voiceover over an existing clip. To narrate a recording, record your mic at the same time as your screen, or re-record the clip. See [Can I combine two separate recordings into one video?](/docs/help/faq/combine-separate-recordings).
</Note>

Background music applies to the **whole video**, not to a single clip — there's one background track for the video, and it plays across every clip.

#### Open the audio tab

1. Open your video in the Tella editor.

2. Select the **audio** tab in the sidebar.

#### Browse and add a track from the music library

The audio tab shows a few suggested tracks — click the play button on a track to preview it, and click **Add** to apply it.

To see the full library:

1. In the audio tab, click **Browse all**. This opens the **Music library** panel.

2. Browse **Tella music** presets organized by category — **Calm**, **Energetic**, **Focused**, and **Playful** — or use the search box to find a specific track.

3. Click the play button on a track to preview it.

4. When you find one you like, click the track to add it to your video.

The track is added across the full duration of your video.

#### Upload your own background music

To add a local audio file directly to the current video:

1. Open **Audio** in the sidebar.
2. Click **Upload** beside **Background music**.
3. Choose an audio file from your computer.

Tella uploads the file and applies it as the video's background music.

To save a track for reuse, click **Browse all** and upload it to the **Personal** or **Workspace** section of the Music library. Select the uploaded track to apply it to the current video. Personal tracks are available to you; Workspace tracks are available to workspace members.

#### Adjust the music volume

1. Use the volume control in the audio tab to make the music louder or quieter.

#### Remove or replace the track

1. To remove the current track, select the remove option in the audio tab.

2. To swap it for a different track, click **Change music** — this opens the **Music library** panel where you can pick another track or upload your own.

#### Why does my uploaded audio fade in/out?

Background music is meant to sit gently behind your voice, so Tella shapes it automatically:

* **It fades in at the start and fades out at the end** of your video, so the music eases in and out instead of cutting abruptly. This is expected behavior for background music — it's not a glitch with your file.

* **It's mixed under your existing audio** at the music volume you set, so your voiceover and screen audio stay in front.

If you uploaded a track expecting it to play at full volume as the main audio, that's why it sounds quiet and fades — the Audio tab is for background music, not for a primary voiceover track.

#### How Tella handles track length

* If your background track is longer than your video, Tella fades it out at the end of the video.

* If your background track is shorter than your video, Tella loops it so you have music for the full duration.

#### Preview your video with music

1. Click **Play** to preview the video with your background music.

2. If needed, adjust the volume until it sounds right.

#### Set background music via the API or MCP

Background music can also be set and removed programmatically. Use `PUT /v1/videos/{id}/background-music` and `DELETE /v1/videos/{id}/background-music` in the [Public API](/docs/introduction), or the `set_background_music` and `remove_background_music` tools in the [MCP server](/docs/mcp-server#background-music).

### Related

* [Adjust audio levels](/docs/help/editing/adjust-audio-levels) — balance music against your microphone and system audio
* [Studio Voice (audio enhancement)](/docs/help/editing/studio-voice-audio-enhancement)
* [Add sound effects](/docs/help/editing/sound-effects) — for one-off sounds rather than a track under the whole video


### Related topics

- [Backgrounds](/docs/help/editing/pick-a-background.md)
- [Add text to your video](/docs/help/editing/text-overlays.md)
- [Add your logo to videos](/docs/help/editing/add-your-logo-to-videos.md)
- [Remove background music](/docs/api-reference/videos/remove-background-music.md)
- [Set background music](/docs/api-reference/videos/set-background-music.md)

---

## 44. Add your logo to videos

**URL:** https://www.tella.com/docs/help/editing/add-your-logo-to-videos
**Raw markdown:** https://www.tella.com/docs/help/editing/add-your-logo-to-videos.md
**Section:** `editing/add-your-logo-to-videos`

> Add, reposition, resize, or completely remove a logo overlay on your Tella videos from the Style panel.

<iframe src="https://www.tella.tv/video/vid_cmkn4hffm01qs04gydee839y0/embed?b=0&title=0&a=1&loop=0&t=0&muted=0&wt=0" width="100%" style={{ aspectRatio: "16/9", border: "none", borderRadius: "8px" }} allow="autoplay; fullscreen" />

You can add a logo that sits on top of your video like a watermark. It stays visible across every clip (except on top of subtitles), which is great for keeping a brand or company logo on screen at all times.

You're always in control: the logo can be repositioned, resized, hidden on individual clips, or removed from the video entirely at any time.

### What the logo does

* It appears in front of all video content.

* It does not appear on top of subtitles.

* It persists across every clip in your video.

* It is great for keeping a brand or company logo visible at all times.

### Where to find the logo settings

The logo lives in the **Style** panel of the editor:

1. Open your video in the editor.

2. Click **Style** in the editor toolbar (or press **B**).

3. Scroll to the **Logo on video** section at the bottom of the panel.

### Add a logo

1. In the **Style** panel, go to **Logo on video**.

2. Click **Upload your logo**.

3. Choose a PNG, JPG, or WEBP file.

After a few seconds, your logo appears in one of the corners of your video.

<Note>If your workspace has a default logo set in branding, you'll see a **Use workspace logo** option here. Workspace owners can change that default from **Settings → Branding** using the menu next to the **Logo on video** title.</Note>

### Change the logo position

Once your logo is uploaded, use the corner grid next to the logo preview to anchor it to the top-left, top-right, bottom-left, or bottom-right. Pick the corner that keeps the logo clear of important content.

#### Adjust size and padding

For more control, expand **Advanced logo settings** and adjust:

* **Scale** — make the logo larger or smaller.

* **Padding** — the space between the logo and the edge of the video.

Play with these until it looks right for your layout.

### Remove the logo

If you don't want the logo anymore, you can remove it from the entire video at any time:

1. In the **Style** panel, go to **Logo on video**.

2. Hover over the logo preview.

3. Click the **trash icon** (Remove logo).

The logo is removed from every clip. You can upload a new one later, or use the refresh icon on the preview to swap it for a different file.

### Hide the logo on a single clip

If the logo only looks bad on one clip, you can hide it there without removing it from the rest of the video:

1. Select the clip you want to adjust.

2. In the **Style** panel, open **Logo on video → Advanced logo settings**.

3. Check **Don't show logo in this clip**.

The logo stays visible on all other clips.


### Related topics

- [Customize your branding](/docs/help/admin/customize-your-branding.md)
- [Add text to your video](/docs/help/editing/text-overlays.md)
- [Add background music to your video](/docs/help/editing/add-background-music-to-your-video.md)
- [How to add a team member to your video](/docs/help/teams/how-can-i-add-a-team-member-as-an-editor-of-your-video.md)
- [Does Tella add branding or a watermark to my videos?](/docs/help/faq/tella-branding-on-videos.md)

---

## 45. Adjust audio levels

**URL:** https://www.tella.com/docs/help/editing/adjust-audio-levels
**Raw markdown:** https://www.tella.com/docs/help/editing/adjust-audio-levels.md
**Section:** `editing/adjust-audio-levels`

> Balance microphone, system, music, and B-roll audio across your whole Tella video or a single clip.

<iframe src="https://www.tella.tv/video/vid_cmjkgtmhe00o104l8c5c57rlb/embed?b=0&title=0&a=1&loop=0&t=0&muted=0&wt=0" width="100%" style={{ aspectRatio: "16/9", border: "none", borderRadius: "8px" }} allow="autoplay; fullscreen" />

Tella lets you control the volume of your background music and the different audio sources in your video (like your microphone and system audio). You can make changes for the whole video, or fine-tune audio on a single clip.

### Adjust the master volume (applies to the whole video)

By default, you can adjust the **master volume**. This controls the overall audio level for:

* your microphone audio

* your system audio (sound recorded from your screen)

Use this when you want a quick, overall volume change without tweaking each source separately.

### Use advanced audio settings (control each source)

If you want more control, open **advanced audio settings** to adjust audio sources individually.

* **System audio:** if you recorded system audio by accident (for example, audio from something playing on your screen), you can lower it or switch it off.

* **Microphone:** if your mic is too quiet (for example, you were sitting too far away), you can boost the microphone volume. If it is too loud, you can turn it down.

* **Media volume:** if the current layout uses a video as [B-roll media](/docs/help/editing/use-media), you can set the volume of that video clip. Lower it to mute background sound or raise it when the media's own audio should come through.

#### Open a B-roll video's volume controls

You can jump directly to the right volume control from the layout timeline:

1. Right-click a layout section that contains video media.
2. Select **Adjust volume**. If both the Screen and Camera slots contain media, select **Adjust screen volume** or **Adjust camera volume**.
3. Tella opens the **Audio** panel and focuses the volume slider for that media.

To turn the media's sound off without opening the Audio panel, select **Mute audio** from the same menu. Select **Unmute audio** to restore it.

<Note>
  When a B-roll section uses a camera-only layout, Tella hides the source video but keeps your camera audio playing. Your voiceover continues uninterrupted while the B-roll fills the screen.
</Note>

### Mute an entire clip

You can mute every audio source in a clip without opening the Audio panel:

1. Right-click the clip, or click its **⋯** menu.
2. Select **Mute audio**.

To turn the clip's sound back on, open the same menu and select **Unmute audio**. Tella restores the clip's audio sources to their main volume levels.

The mute option only appears when the clip contains audio.

### Adjust audio for a single clip

If your video has multiple clips, you can apply different microphone, system audio, and media volume levels to individual clips.

By default, audio adjustments apply to **all clips** in your video. To change only one clip:

1. Select the clip you want to edit.

2. Choose **adjust this clip only**.

3. Set the microphone, system audio, and media volume levels for that clip.

These changes will only affect the selected clip, and will not change the volume of your other clips.

### Reset a clip back to the main volume

If you changed a specific clip and decide you do not want those custom settings, you can reset the clip back to the **master volume** (the main volume for the whole video).

### Background music volume

You can also adjust the volume of your **background music** separately, so you can balance it with your voice and any system audio. See [Add background music](/docs/help/editing/add-background-music-to-your-video) for how to choose or upload a track.

Tip: if your voice is hard to hear, try turning the music down and boosting the microphone slightly.

### Related

* [Add background music](/docs/help/editing/add-background-music-to-your-video)
* [Studio Voice (audio enhancement)](/docs/help/editing/studio-voice-audio-enhancement)
* [Add sound effects](/docs/help/editing/sound-effects) — each sound effect has its own volume control


### Related topics

- [Add background music to your video](/docs/help/editing/add-background-music-to-your-video.md)
- [Add media (B-roll)](/docs/help/editing/use-media.md)
- [How to record system audio (desktop sound) in Tella](/docs/help/troubleshooting/record-system-audio.md)
- [Add sound effects](/docs/help/editing/sound-effects.md)
- [Adjust playback speed in the editor](/docs/help/editing/editor-playback-speed.md)

---

## 46. Adjust your camera frame

**URL:** https://www.tella.com/docs/help/editing/adjust-your-camera-frame
**Raw markdown:** https://www.tella.com/docs/help/editing/adjust-your-camera-frame.md
**Section:** `editing/adjust-your-camera-frame`

> Reposition your camera feed and crop your camera in Tella's editor to frame yourself exactly how you want.

### Reframe your camera in Tella

Camera framing lets you change which part of your camera recording stays centered inside layouts. Use it when you were off-center while recording or when a layout crops the camera more tightly than you want.

### How to adjust your camera frame in Tella

1. Open your video and click **Adjust** in the sidebar, or press `A`.
2. Find **Camera frame**.
3. Drag the focus point in the preview to choose which part of the camera recording stays centered.
4. Preview the clip in different layouts and fine-tune the point as needed.

Click **Apply to all clips** when you want to copy the current camera framing and crop to matching camera recordings elsewhere in the video.

### Crop your camera

Beyond repositioning, you can **crop** your camera feed to trim away the parts you don't want — the same way you crop screen recordings. This is useful for tightening the shot around your face or removing distracting background at the edges.

1. **Open the Adjust panel**

   * Select your clip, then click **Adjust** in the sidebar. In the **Camera frame** section, click the **Crop** button.

2. **Set your crop**

   * Drag and resize the crop frame over the part of the camera you want to keep.

   * Choose a preset aspect ratio (like 16:9 or 1:1), or select **Custom** to crop freely.

   * Type in exact pixel values for position and size when you need precision.

3. **Set the focus point and mirror setting**

   * Drag the focus point inside the crop selection to control which part of the cropped frame stays centered in your layouts.

   * Use **Mirror camera** below the preview if you want to flip the camera horizontally. Your crop follows the mirrored preview.

If the clip also has a screen recording, use the dropdown in the crop window title to switch between **Camera** and **Screen** without closing the tool.

<Tip>What's inside the crop frame is what shows inside each layout — cropping only changes what appears within the camera shape, so bubble and rounded camera styles keep their shape.</Tip>

#### Apply your crop to other layouts and clips

If your clip uses multiple layouts, or your video has several clips, you don't need to crop each one by hand:

* **All layouts in this clip** applies the crop to every layout in the current clip.

* **All layouts in all clips** copies the crop — and its focus point — to every clip's camera across your whole video.

You can also use **Apply to all clips** in the Camera frame section to push the current camera crop and focus point to the other clips.

<Note>Cropping the camera doesn't touch your recording — you can click Reset at any time to return to the full camera frame.</Note>

### Best practices for camera framing

While the Camera Framing feature is easy to use, keeping a few best practices in mind will help you achieve the best results:

* **Aim for centering**: In most cases, it’s best to position yourself close to the center of the frame. This ensures that your viewers’ attention is focused on you, making your presentation more engaging.

* **Consider the layout**: Different layouts place varying emphasis on the camera or screen. If your camera feed is small or off to the side in the layout, slight framing adjustments can still make a big difference.

* **Reframe for focus**: Use the framing tool to direct attention where it’s most needed. For example, if your layout is focused primarily on a screen recording, you can frame your camera feed to be more subtle or move yourself out of the center if the content requires it.


### Related topics

- [Punch in (zoom in) on your camera](/docs/help/tips/punch-in-zoom-in-on-your-camera.md)
- [Crop screen recordings](/docs/help/editing/crop-screen-recordings.md)
- [Adjust audio levels](/docs/help/editing/adjust-audio-levels.md)
- [Product Changelog](/docs/changelog.md)
- [Mirror (or flip) your camera](/docs/help/editing/mirror-or-flip-your-camera.md)

---

## 47. Animation style

**URL:** https://www.tella.com/docs/help/editing/animation-style
**Raw markdown:** https://www.tella.com/docs/help/editing/animation-style.md
**Section:** `editing/animation-style`

> How to change the animation style in Tella to control how layouts and zooms move between one another.

<iframe src="https://www.tella.tv/video/cmfxys5j500bd0bl52e8e8kbf/embed?b=0&title=0&a=1&loop=0&t=0&muted=0&wt=0" width="100%" style={{ aspectRatio: "16/9", border: "none", borderRadius: "8px" }} allow="autoplay; fullscreen" />

### Adjusting animation styles in Tella

The way your video feels on screen can make a big difference. Sometimes you want your video to be quick and energetic, while other times—like in a tutorial or lecture—you may prefer a slower, more relaxed pace. Tella makes this easy with animation styles, which control the speed and feel of transitions in your video.

#### What are animation styles?

Animation styles determine how transitions (such as zooms or layout changes) appear on screen. By adjusting the style, you can influence the pacing of your video.

#### Choosing an animation style

1. Open your video in the Tella editor.
2. Click **Layout** in the sidebar.
3. Click **Layout settings** (the sliders icon in the panel header).
4. Under **Animation**, select **Gentle**, **Moderate**, or **Snappy**.

The chosen style applies to zoom and layout animations throughout your video.

#### How each style works

* Gentle: Transitions happen more slowly. For example, zooms will ease in and out at a relaxed pace. Perfect for educational content or walkthroughs where clarity is more important than speed.

* Moderate (default): Offers a middle ground, keeping the video engaging without feeling rushed or too slow.

* Snappy: Transitions are fast and punchy. Ideal for short demos, social content, or any video where you want to keep the momentum high.

#### Tips for picking the right style

* Match the tone of your content: A lecture or tutorial usually benefits from a slower, gentler pace, while a product teaser or social clip might feel stronger with snappy transitions.

* Experiment: Don’t hesitate to try different styles to see which fits your content best.

By customizing animation styles in Tella, you can better control the rhythm and energy of your videos—making them feel polished, intentional, and perfectly suited to your audience.


### Related topics

- [Product Changelog](/docs/changelog.md)
- [Layouts](/docs/help/editing/use-layouts.md)
- [Multiple layouts](/docs/help/editing/use-multi-layouts.md)
- [Style subtitles](/docs/help/editing/style-subtitles.md)
- [Mac App](/docs/changelog/mac-app.md)

---

## 48. How to blur sensitive information or highlight information on the screen

**URL:** https://www.tella.com/docs/help/editing/blurring-and-highlighting
**Raw markdown:** https://www.tella.com/docs/help/editing/blurring-and-highlighting.md
**Section:** `editing/blurring-and-highlighting`

> Learn how to blur sensitive details or highlight important areas in your Tella video.

<iframe src="https://www.tella.tv/video/vid_cmjkg0hv900e104lhc8u34yh0/embed?b=0&title=0&a=1&loop=0&t=0&muted=0&wt=0" width="100%" style={{ aspectRatio: "16/9", border: "none", borderRadius: "8px" }} allow="autoplay; fullscreen" />

Use blur to hide sensitive information in your recordings. Use highlight to draw attention to a specific area by masking everything else. Both blur and highlight are available from the Overlay sidebar tool.

#### Where to find blur and highlight

1. Open your video in the editor.

2. Open **Overlay** in the sidebar.

3. Select **Blur** or **Highlight**.

#### Blur sensitive information

1. Move the playhead to the point in your video where you want the blur to start.

2. In the **Blur** section, click the plus button.

3. On the canvas, drag the blur into position and resize it to cover what you want to hide.

4. In the timeline, adjust how long the blur appears:

   * Drag the start or end of the blur to change its duration.

   * Drag the blur segment left or right to move it earlier or later in the clip.

   * Hold **Option** on Mac or **Alt** on Windows while dragging to turn snapping off.

<Tip>Hover over a blur or highlight segment or either duration handle to preview the exact frame under your pointer. While you drag a duration handle, the video preview follows the moving edge so you can choose the exact frame where the effect starts or ends.</Tip>

<Note>A selected time range wins over the playhead. If you have a range selected — on the timeline or in the transcript — the blur or highlight spans that range instead, and selecting several ranges adds one to each. Clear the selection first if you want the playhead to decide.</Note>

<Note>Blur and highlight timing follows your edited playback timeline, so removed sections are skipped. If the playhead is inside a cut, Tella starts a new effect at the first visible frame after that cut.</Note>

##### Add more than one blur

1. Click the plus button beside **Blur** again to create another blur.

2. Place and resize the new blur on the canvas.

3. Adjust its timing in the timeline.

You can run multiple blurs at the same time, including overlapping blurs. Overlapping effects are placed on separate timeline tracks automatically, so nothing is hidden behind anything else and there are no tracks to set up yourself — see [Work with the multi-track timeline](/docs/help/editing/multi-track-timeline). In the sidebar, each blur shows a small visual preview so you can quickly see what is being blurred and when it starts and ends.

##### Duplicate, edit, or remove a blur or highlight

1. In the Overlay sidebar, click the blur or highlight you want to manage.

2. Open its three-dots menu.

3. Select **Duplicate** to create a copy with the same type, position, size, timing, and transition. The copy is selected and initially sits directly over the original, so you can move, resize, or retime it.

4. Select **Delete** from the same menu to remove the effect instead.

#### Highlight something you want viewers to focus on

Highlight does the opposite of blur. Instead of hiding information, it masks everything except the area you want to show, so attention is pulled to the fully visible part.

1. Move the playhead to where you want the highlight to start.

2. In the **Highlight** section, click the plus button.

3. On the canvas, position and resize the highlight area to frame what you want viewers to look at.

4. In the timeline, adjust the start, end, and duration just like you would with a blur.

You can add multiple highlights, overlap them, and manage them from the Overlay sidebar.

#### Animate a blur or highlight in and out

By default, a blur or highlight uses a **Hard cut**, appearing and disappearing instantly. To make it fade instead:

1. Select the blur or highlight in the Overlay sidebar.

2. In the **Transition** control below the row, choose **Smooth** to fade the effect in at its start and out at its end, or **Hard cut** to keep it instant.

<Note>You cannot split a blur or highlight while its transition is set to **Smooth**. Change it to **Hard cut** first if you need to split it.</Note>

#### Split a blur or highlight at the playhead

You can split a blur or highlight in two from the Overlay toolbar.

1\. Select the blur or highlight you want to split.

2\. Move the playhead to the point inside the effect where you want the split.

3\. Click **Split** in the toolbar, or press `X`.

The effect is divided at the playhead and the new right half inherits the same type, position, and size, so you can resize, reposition, or retime each half independently.

#### Switch between blur and highlight

You can convert an existing effect without recreating it.

1. Select a blur or highlight in the Overlay sidebar.

2. Click the **three dots** menu.

3. Choose the option to switch it to the opposite effect.

#### Use blur and highlight with crops, layouts, and zooms

Blur and highlight work alongside other Tella features like layouts and zooms. For example, you can keep an area highlighted while another area stays blurred, even as a zoom effect plays.

<Note>Blur and highlight areas follow the **Shape** selected in **Style** for that layout section. In a full layout, the camera or screen frame stays square at the canvas edge, while the effect keeps your **Rounded** or **Circle** shape in the editor and exported video.</Note>

<Tip>
  When you add a blur or highlight during a zoom, Tella places it in the center of the visible zoomed area. You can then drag and resize it across the full screen recording, including areas that extend beyond the canvas.
</Tip>

If the crop still includes the full area covered by a blur or highlight, the effect stays anchored to the same content. If the crop cuts through part of the effect, Tella adjusts it to fit inside the crop. Resetting the crop keeps that adjusted position and size rather than restoring the original effect. If the crop removes the covered area completely, Tella removes that blur or highlight.


### Related topics

- [Overlays overview](/docs/help/editing/overlays.md)
- [Get video information](/docs/api-reference/videos/get-video-information.md)
- [Product Changelog](/docs/changelog.md)
- [Model Context Protocol (MCP)](/docs/mcp-server.md)
- [How to connect Tella and Zapier and create Zaps](/docs/help/integrations/connect-tella-with-zapier.md)

---

## 49. Change canvas size

**URL:** https://www.tella.com/docs/help/editing/change-canvas-size
**Raw markdown:** https://www.tella.com/docs/help/editing/change-canvas-size.md
**Section:** `editing/change-canvas-size`

> Use Auto sizing, standard aspect ratios, or social media presets to format your video for any platform.

The canvas size controls the overall dimensions and aspect ratio of your video. You can let Tella match your recording automatically or choose a preset for a widescreen tutorial, square social clip, or vertical story.

### Auto canvas size

Choose **Auto** to size the canvas around your screen recording or uploaded video. Tella adjusts the canvas so the content has balanced padding as you change layouts.

In a video with multiple clips, Auto adjustments that stay in the same orientation preserve each clip's chosen layout, custom layer positions, and styling. If an adjustment changes between landscape, portrait, or square, Tella adapts the layouts to the new orientation.

### Available aspect ratios

Tella supports six standard canvas presets, grouped by orientation:

**Landscape**

* **16:9** (1920 × 1080) — standard widescreen, ideal for YouTube, presentations, and most web content
* **16:10** (1920 × 1200) — slightly taller widescreen, common for laptop displays
* **4:3** (1440 × 1080) — classic format, useful for slides and traditional presentations

**Square**

* **1:1** (1080 × 1080) — works well for Instagram feed posts and LinkedIn

**Portrait**

* **4:5** (1080 × 1350) — optimized for Instagram and Facebook feed posts
* **9:16** (1080 × 1920) — full vertical, ideal for TikTok, Reels, and Stories

### Social media presets

Open **Social media** in the canvas size menu to choose a platform-specific preset:

* **Instagram post** or **Meta ad** — 4:5 (1080 × 1350)
* **Instagram story**, **Facebook story**, **TikTok**, or **YouTube Shorts** — 9:16 (1080 × 1920)
* **YouTube** or **X post** — 16:9 (1920 × 1080)
* **LinkedIn post** — 1.91:1 (1200 × 628)
* **Pinterest pin** — 2:3 (1000 × 1500)

Choosing a social media preset sets the canvas to that platform's dimensions. You can still adjust your layouts and layer positions afterward.

### How to change the canvas size

1. Open your video in the editor.

2. Click **Layout** in the sidebar.

3. Click the canvas size control in the Layout panel header. It shows the current ratio, such as **16:9**.

4. Select **Auto** to match your recording, choose a standard aspect ratio, or open **Social media** and select a platform preset.

Your video will immediately update to reflect the new canvas dimensions. When you choose a preset, layouts and layer positions adjust automatically to fit the new aspect ratio.

### Tips

* Choose a preset canvas size **before** you start editing. Switching presets later will reposition your layouts, even when both presets have the same orientation, which may require adjustments.

* **Your canvas size is remembered.** When you pick a ratio in the editor, Tella saves it as your default — the next new video you create will start with that same ratio automatically.

* [Custom layouts](/docs/help/editing/custom-layouts) preserve their design intent across different canvas sizes — you don't need to recreate them for each ratio.

* If you're creating content for multiple platforms, you can duplicate your video and apply a different canvas size to each copy.


### Related topics

- [Layouts](/docs/help/editing/use-layouts.md)
- [Use speaker notes while recording (teleprompter)](/docs/help/recording/use-speaker-notes-while-recording.md)
- [Style subtitles](/docs/help/editing/style-subtitles.md)
- [Social safe zones](/docs/help/editing/social-safe-zones.md)
- [Product Changelog](/docs/changelog.md)

---

## 50. Chapters

**URL:** https://www.tella.com/docs/help/editing/chapters
**Raw markdown:** https://www.tella.com/docs/help/editing/chapters.md
**Section:** `editing/chapters`

> How to generate chapters from your transcript with AI, then edit their titles, descriptions, and timecodes.

### What are chapters?

Chapters are timecoded sections of your video with titles and descriptions. They help viewers navigate longer videos by jumping to specific sections. Tella can automatically generate chapters from your video's transcript using AI.

### How to generate chapters

1. Open your video in the Tella editor.

2. Open the video title menu in the top-left corner and select **Chapters**. You can also open **Chapters** from the menu in the top-right corner of the editor.

3. Click the **Generate** button (with the sparkle icon).

4. Tella will analyze your transcript and stream chapters as they're generated.

5. Once generation is complete, review the chapters in the editor.

6. Click **Done** to save, or **Cancel** to discard.

### Updating chapters after making trims

When you trim your video after generating chapters, Tella detects that your chapters may be out of sync. An amber dot appears beside **Chapters** in the video title menu. Open the Chapters panel to see a banner with a **Regenerate** button.

Click **Regenerate** in that banner to regenerate chapters based on your current video content. The new chapters will reflect your trimmed timeline.

### How to regenerate chapters

If you're not happy with the generated chapters, you can regenerate them at any time:

1. Open the video title menu and select **Chapters**.

2. Click the **Regenerate** button (sparkles icon), or open the three-dot menu and select **Regenerate**.

3. New chapters will replace the existing ones.

4. Review and click **Done** to save, or press **Enter** to confirm.

### Editing chapters manually

After generating chapters, you can fine-tune them:

* **Edit a title or description**: Click the **Edit** button (pencil icon) to enter edit mode, then click on any chapter to edit its text. Press **Enter** or click **Done** to save your changes.

* **Delete a chapter**: Remove individual chapters you don't need.

* **Delete all chapters**: Open the three-dot menu and select **Delete all chapters** to remove all chapters at once.

### Using chapters

Chapters unlock several useful actions:

* **Create a clip from a chapter**: Turn any chapter into a standalone video clip.

* **Keep only a chapter**: Remove everything except the selected chapter's content.

* **Copy as text**: Open the three-dot menu and select **Copy as text** to copy chapters with timestamps and dashes (e.g., `0:00 - Intro`).

* **Copy with descriptions**: Open the three-dot menu and select **Copy with descriptions** to copy chapters with timestamps, titles, and descriptions. Each chapter's description appears on a new line below the title, with a blank line between chapters.

* **Copy for YouTube**: Open the three-dot menu and select **Copy for YouTube** to copy chapters in YouTube's format without dashes (e.g., `0:00 Intro`), ready to paste into a YouTube description.

### Auto-generate chapters for new recordings

You can set Tella to automatically generate chapters for every new recording:

1. Go to **Settings** > **Preferences**.

2. Enable **Auto-generate chapters** (this is enabled by default).

3. Chapters will be generated automatically after each recording is transcribed.

The Preferences page also includes **Auto-generate titles** and **Auto-generate descriptions** toggles. These control whether Tella automatically generates a title and description for each new recording using AI. Both are enabled by default.

### How viewers see chapters

When you add chapters to your video:

* Viewers see chapter markers on the video progress bar

* A chapter list may appear that viewers can click to jump to sections

* This makes it easy to navigate longer videos


### Related topics

- [Model Context Protocol (MCP)](/docs/mcp-server.md)
- [Replace video chapters](/docs/api-reference/videos/replace-video-chapters.md)
- [Get video chapters](/docs/api-reference/videos/get-video-chapters.md)
- [YouTube chapters](/docs/help/export-videos/youtube-chapters.md)
- [Product Changelog](/docs/changelog.md)

---

## 51. Create your custom transcript dictionary

**URL:** https://www.tella.com/docs/help/editing/create-your-custom-transcript-dictionary
**Raw markdown:** https://www.tella.com/docs/help/editing/create-your-custom-transcript-dictionary.md
**Section:** `editing/create-your-custom-transcript-dictionary`

> Add names, jargon, and product terms to your transcript dictionary so Tella spells them correctly every time.

<iframe src="https://www.tella.tv/video/vid_cmj41eqww001704l1eapg8pdx/embed?b=0&title=0&a=1&loop=0&t=0&muted=0&wt=0" width="100%" style={{ aspectRatio: "16/9", border: "none", borderRadius: "8px" }} allow="autoplay; fullscreen" />

The Transcript Dictionary allows you to teach Tella's AI transcription which specific names, brands, and terms to recognize in your videos. By adding words to your dictionary, you ensure they're transcribed correctly every time.

### How to use the Transcript Dictionary

#### Adding words to your dictionary

1. Open your video in the editor and click the **dictionary icon** (book icon) in the transcript editor toolbar. The transcript editor is in the **Cut** panel, and the same icon also appears in the **Subtitles** panel. You can also manage your dictionary anytime from **Settings** > **Language**, under **Transcription dictionary**.

2. Type the word or term you want to add in the input field

3. Press Enter or click Add to save it to your dictionary

4. Repeat for any additional terms you want to include

5. Click "Update transcript" for the transcript to update for your video

Once you've added terms to your dictionary, all future videos will automatically reference these entries during transcription. You don't need to add them again.

### Supported languages

The dictionary works with transcriptions in English, Spanish, Portuguese, French, German, and Italian. If your transcript is in another language, Tella will show a **Switch language** menu inside the dictionary modal. Picking a supported language updates your default transcript language and retranscribes the video automatically. Once the retranscription finishes, the word list appears and you can manage your dictionary as usual.

### Current limitations

This feature only applies to future videos you create. It does not retroactively update previous transcriptions. To apply your dictionary to an existing video, click **Update transcript** in the dictionary popup.


### Related topics

- [Set your transcription language](/docs/help/account/transcription-language.md)
- [Product Changelog](/docs/changelog.md)
- [Custom layouts](/docs/help/editing/custom-layouts.md)
- [Retranscribe a video](/docs/help/editing/retranscribe-a-video.md)
- [Create a video](/docs/api-reference/videos/create-a-video.md)

---

## 52. Crop screen recordings

**URL:** https://www.tella.com/docs/help/editing/crop-screen-recordings
**Raw markdown:** https://www.tella.com/docs/help/editing/crop-screen-recordings.md
**Section:** `editing/crop-screen-recordings`

> How to crop a screen recording in the Tella editor to cut out your dock, tabs, and anything else you did not mean to show.

<iframe src="https://www.tella.tv/video/cmcx7cdkx000f0cl19xxpela2/embed?b=0&title=0&a=1&loop=0&t=0&muted=0&wt=0" width="100%" style={{ aspectRatio: "16/9", border: "none", borderRadius: "8px" }} allow="autoplay; fullscreen" />

Cropping your screen recordings helps you focus your viewer's attention by removing unnecessary parts of the screen — like browser toolbars, menu bars, or extra UI elements.

In this guide, we'll show you how to crop a screen recording inside Tella's video editor, whether you're working with a single clip or multiple clips with different layouts.

##### What cropping does

Cropping lets you **visually trim** your screen recording by selecting the part you want to keep — everything outside of that is hidden from view.

##### Example

Say your screen recording includes your full desktop — menu bar, browser, and slide content.

With cropping, you can isolate just the slide area and hide the rest.

### How to crop a screen recording

1. **Select the clip you want to crop**

   * Click on your screen recording in the timeline.

2. **Open the crop tool**

   * Click **Adjust** in the sidebar, then click **Crop** beside **Screen crop**.

   * You'll see:

     1. A **purple crop frame** that you can drag and resize.

     2. Crop settings for **position**, **size**, and **aspect ratio** (like 16:9 or 1:1).

     3. A live preview of what your viewers will see.

3. **Adjust the crop**

   * **Freeform crop**: Choose "Custom" from the aspect ratio dropdown to move and resize freely.

   * **Constrained crop**: Choose a preset aspect ratio to maintain specific dimensions. Available presets:

     * **16:9** — standard widescreen
     * **16:10** — slightly taller widescreen, common for laptop displays
     * **4:3** — classic standard ratio
     * **1:1** — square
     * **4:5** — portrait, optimized for Instagram and Facebook feed posts
     * **9:16** — full vertical, ideal for TikTok, Reels, and Stories

   * **Manual input**: Type in exact pixel values for precision.

   * **Automatic zoom**: When your selection gets small, the preview zooms in and centers on it so the crop handles stay easy to grab. This only changes your view of the preview — your crop values stay exactly where you set them.

<Tip>What's inside the purple frame is what will be shown in your final video.</Tip>

If the clip has both screen and camera footage, use the dropdown in the crop window title to switch between **Screen** and **Camera** without closing the tool. If you have unsaved changes, Tella asks **Save crop changes?** first — click **Save and switch** to keep them and move to the other frame, or **Cancel** to stay on the current frame and keep editing.

### Apply crop to all layouts (in a clip)

If your clip uses multiple layouts, you don't need to crop each one individually.

Before clicking Crop, check this option: **"All layouts in this clip"**

This applies the crop to every layout within that clip and automatically adjusts the screen recording to fit each layout cleanly.

### Apply crop across multiple clips

If your video includes **several clips**, each with their own layouts:

1. Open the Crop tool in any clip.

2. Adjust the crop to your preferred frame.

3. Change the setting to: **"All layouts in all clips"**

This will apply the same crop across *every layout* in *every clip* — saving you from repeating the process.

<Note>If your entire video has 4 clips and 37 layouts total, the crop will update all 37 layouts instantly.</Note>

### Reset if needed

At any point, you can click Reset to remove your crop and return to the full screen recording.

### Final tip

Once cropped, your screen recording will automatically resize and align itself inside each layout — no extra tweaking needed.

This makes your video look cleaner and more professional, especially when switching between layouts or clips.


### Related topics

- [Model Context Protocol (MCP)](/docs/mcp-server.md)
- [Adjust your camera frame](/docs/help/editing/adjust-your-camera-frame.md)
- [Auto-crop a clip's screen recording](/docs/api-reference/clips/auto-crop-a-clips-screen-recording.md)
- [How to edit a video](/docs/help/editing/edit-a-video.md)
- [Export raw camera and screen recordings](/docs/help/export-videos/export-raw-recordings.md)

---

## 53. Custom layouts

**URL:** https://www.tella.com/docs/help/editing/custom-layouts
**Raw markdown:** https://www.tella.com/docs/help/editing/custom-layouts.md
**Section:** `editing/custom-layouts`

> How to build custom layouts in Tella by remixing the built in ones, and reuse them across your videos.

<iframe src="https://www.tella.tv/video/cmi4tg61d002t04l8594odzyj/embed?b=0&title=0&a=1&loop=0&t=0&muted=0&wt=0" width="100%" style={{ aspectRatio: "16/9", border: "none", borderRadius: "8px" }} allow="autoplay; fullscreen" />

Custom layouts let you remix Tella's layout templates and make them your own. Save them to your **Favorites** and reuse them across every video, helping you create content that looks uniquely yours.

### Creating a custom layout

To create a custom layout:

1. Start with any Tella preset (such as side-by-side) from the **Presets** tab of the layout picker.

2. Open the **Customize** panel from the sidebar to tweak the layout's style, camera position, and screen fit.

3. Click on one or both layers (camera and/or screen) on the canvas and move or resize them to your desired arrangement.

4. When you're satisfied, give the layout a name in the **Save as favorite** form at the top of the Customize panel and click **Save layout**.

5. Your saved layout now appears in the **Favorites** tab of the layout picker.

You can experiment with different arrangements before saving. Take your time to get the positioning and sizing exactly how you want it.

### Using saved layouts in your videos

Saved layouts work just like presets:

* Apply them as the base layout for the current clip, then use **Apply to all clips** when you want the same layout on other compatible clips.

* Add them to specific sections by clicking and dragging on the timeline.

* The video transitions smoothly between different layouts.

### Managing your saved layouts

Open the **Favorites** tab in the layout picker to see every layout you've saved. You can **drag tiles in the grid to reorder them** — helpful for grouping related layouts or keeping your most-used arrangements at the top.

Hover any tile to access its actions:

* **Customize:** Apply the saved layout to the current section and reopen the Customize panel so you can keep tweaking it.

* **Rename:** Open the tile's menu (three dots) and select **Rename** to change its name inline.

* **Duplicate:** Make a copy of an existing saved layout to use as a starting point for a new variation.

* **Remove from favorites:** Removes the layout from your Favorites tab, but the underlying saved layout is not permanently deleted.

* **Delete:** Permanently deletes the saved layout.

* **Updating an existing layout:** When you customize a section that originated from one of your saved layouts, the Customize panel shows an **"Or update \<name>?"** shortcut next to the save form. Click it to overwrite the existing saved layout with your new arrangement instead of creating a duplicate.

### Custom layouts and cropping

Custom layouts preserve their design intent across different aspect ratios. When you create a layout with one aspect ratio and then crop your screen recording to a different ratio (such as 4:3 or 16:9), the relationship between your camera and screen layers remains consistent.

This means you don't need to create separate layouts for each aspect ratio—one custom layout works across all your screen recordings, regardless of their dimensions.

### Apply to all clips

**Apply to all clips** works with any layout, including your saved custom layouts. It copies the current clip's layout to every other clip of the same type (camera-only, screen and camera, etc.) in one click — a significant time-saver for longer videos with multiple clips.

To use it with a saved layout:

1. Apply your saved layout to the current clip from the **Favorites** tab, making sure you're editing the clip's main layout (not a layout section you've added).

2. On the main **Layout** panel (go back if you're in a subpanel such as **Customize layout**), click the **⋯** menu at the top and select **Apply to all clips**. You can also right-click an empty part of the Layout timeline and choose **Apply to all clips** from there.

If you need certain clips to use different layouts, you can override them individually after applying to all.

***

### Creative layout ideas

#### Camera backdrop layout

Create a layout where your camera fills the entire background with your screen overlay in the foreground:

1. Start with a standard layout

2. Right-click the camera layer and select "Send to Back"

3. Enlarge the camera layer significantly and position it to frame yourself on one side

4. Resize and position the screen layer in the remaining space

This creates a dynamic look with your full camera view as a backdrop.

#### 50/50 split screen

Create a full-screen split with camera on one side and screen on the other:

1. Start with the TV show style layout

2. Move the camera layer to occupy roughly half the canvas

3. Use the screen cropping tool to crop your recording to fit the remaining space

4. Adjust positioning as needed

**Note:** This layout works best when you plan ahead and record your screen content in a narrower window or area, ensuring important content stays visible in the cropped space.

### Additional features

Custom layouts work with:

* Camera-only clips

* Screen-only clips

* All canvas aspect ratios (16:9, 16:10, 4:3, 1:1, 4:5, 9:16)

Experiment with different arrangements to find styles that match your brand and make your videos stand out.


### Related topics

- [Layouts](/docs/help/editing/use-layouts.md)
- [Model Context Protocol (MCP)](/docs/mcp-server.md)
- [Product Changelog](/docs/changelog.md)
- [Change canvas size](/docs/help/editing/change-canvas-size.md)
- [Auto-crop a clip's screen recording](/docs/api-reference/clips/auto-crop-a-clips-screen-recording.md)

---

## 54. Customize the animated cursor

**URL:** https://www.tella.com/docs/help/editing/customize-animated-cursor
**Raw markdown:** https://www.tella.com/docs/help/editing/customize-animated-cursor.md
**Section:** `editing/customize-animated-cursor`

> Choose your cursor style and customize its movement, click effects, size, and visibility in the Tella editor.

Tella can redraw the cursor from captured mouse data, giving you control over how it looks and moves in your video.

<Note>
  Animated cursors require a screen recording with cursor data. Tella's Mac and Windows apps capture this data. The Chrome extension captures it when you record a browser tab, but not when you record a window or your entire screen.
</Note>

### Turn on the animated cursor

1. Open your video in the Tella editor.
2. Click **Zoom** in the sidebar.
3. Click **Zoom settings** (the sliders icon in the panel header).
4. Under **Cursor**, turn on **Animated cursor**.

### Customize the cursor

Use the controls under **Animated cursor** to adjust its appearance and behavior:

* **Cursor style** — choose a macOS, Windows, or touch cursor.
* **Cursor size** — drag from **Small** to **Large**.
* **Smooth movement** — smooth the recorded cursor path. Use the slider to choose how strongly Tella smooths the movement.
* **Movement tilt** — tilt the cursor as it moves horizontally. Use the slider to move from **None** to **Tilted**.
* **Click spring** — make the cursor shrink and spring back when you click. Use the slider to move from **None** to **Strong**.
* **Click ripple** — show a ripple around each click. Use the slider to change the ripple size.
* **Hide when inactive** — fade the cursor out when it stops moving and bring it back when activity resumes.
* **Return to start at the end** — move the cursor back to its starting position at the end of the video.

<Note>
  **Movement tilt** and **Click spring** each have a separate switch and strength slider. Setting a slider to **None** removes that motion while keeping its switch on.
</Note>

### Apply settings to one clip

Cursor appearance settings apply across the video by default. Turning on **Animated cursor** enables it on the selected clip and on any clip that already has zooms; select another clip and turn it on there if it has no zooms yet. If your video has multiple clips, turn on **Adjust this clip** at the bottom of **Zoom settings** to customize the selected clip without changing the others.


### Related topics

- [Customize embed settings](/docs/help/sharing/customize-embed-settings.md)
- [Customize your branding](/docs/help/admin/customize-your-branding.md)
- [Embed Tella videos in email](/docs/help/embed-videos/embed-tella-videos-in-email.md)
- [Product Changelog](/docs/changelog.md)
- [Model Context Protocol (MCP)](/docs/mcp-server.md)

---

## 55. How to edit a video

**URL:** https://www.tella.com/docs/help/editing/edit-a-video
**Raw markdown:** https://www.tella.com/docs/help/editing/edit-a-video.md
**Section:** `editing/edit-a-video`

> A first walkthrough of the Tella editor: trimming clips, picking layouts, adding zooms, and getting your video ready to share.

<iframe src="https://www.tella.tv/video/cmd8x3m2r00220bjo8poe1o14/embed?b=0&title=0&a=1&loop=0&t=0&muted=0&wt=0" width="100%" style={{ aspectRatio: "16/9", border: "none", borderRadius: "8px" }} allow="autoplay; fullscreen" />

This guide walks you through a simple first edit in the Tella editor. You will learn how to cut your recording, add zooms, change layouts, update your background, and crop your screen recording. You can do everything manually, or use Tella's AI tools to speed things up.

### Open the editor

1. Go to [**My videos**](https://www.tella.tv/videos "https://www.tella.tv/videos").

2. Hover the video you want to edit and click **Edit video**, or open the video's **⋯** menu and click **Edit**.

You can also open the video's own page and choose **Edit video** from there. Editing is desktop-only, and you need to be the video's creator or [an editor on it](/docs/help/teams/how-can-i-add-a-team-member-as-an-editor-of-your-video).

### Get oriented in the editor

In the Tella editor, you will spend most of your time using the tools on the left-side toolbar. When you click a tool, you will see its options in the panel next to it.

The first panel you will see is **setup**, where you can change general settings for your video like its dimensions, title, and description.

<Tip>On short or narrow browser windows, Tella automatically docks the editor panels and timeline against the window edges and tightens their spacing. The editing tools work the same, while your video gets more room on screen.</Tip>

If the editor ever feels sluggish, look for the **Low-res** button (the flame icon) in the top toolbar — toggling it on uses lower-resolution video files while editing to keep things snappy. It's on by default for new videos, and it doesn't affect your final export quality.

<Note>
  The Cut, Zoom, Effect, and Layout timelines hide the transcript row when none of your clips has transcript words. If any clip has a transcript, the row remains available throughout the video.
</Note>

### Step 1: Cut and trim your video

The first edit most people make is removing the parts they do not want.

##### Select and delete sections

1. Click **Cut** in the sidebar.
2. Drag across the part you want to remove. You can also select words in the transcript row.
3. Click **Delete**, or press **Delete** or **Backspace**.

Hold **Shift** and drag to select several ranges, then delete them together. Use **Split** or press `X` when you want to add a boundary at the playhead before selecting a whole segment.

##### Trim the start and end

To remove silence or dead time at the beginning or end, drag the first or last edge inward. Use **More actions → Show cuts** when you want removed content to remain visible while you refine the trim.

### Step 2: Use AI cutting tools (optional, faster)

If you want to speed up cutting, you can use Tella’s AI-powered tools:

* **Mistakes**: click **Find mistakes** to identify places where you repeat yourself or start over.

* **Buffers**: click **Remove buffers** to remove the silent part at the start and end.

* **Silences**: choose **Natural**, **Fast**, or **Faster** to control how much silence Tella removes.

* **Filler words**: remove detected filler words in one action.

If the result feels too choppy, reduce the intensity (for example, choose a more natural setting) and try again.

##### Find and remove mistakes

1. Open **Cut** and click **Find mistakes**.
2. As Tella finds repeated phrases, false starts, and retakes, click **Review** to check each suggestion in the transcript.
3. Click **Remove** to cut all suggested mistakes, or remove only the suggestions you choose while reviewing.

Find Mistakes supports multi-hour recordings. Longer recordings are analyzed in sections, so suggestions may appear progressively and the full analysis may take longer.

<Note>
  If Tella cannot finish the analysis, the Cut panel displays the error instead of reporting that no mistakes were found. Click **Find mistakes** to try again.
</Note>

### Step 3: Add zoom effects

#### Add zooms manually

1. Click **Zoom** in the sidebar.
2. Drag across the time you want to zoom, or select the matching transcript words.
3. Click **Add zoom** or press `Z`.
4. Drag the zoom card to move it, or drag its edges to change the duration.
5. Use **Scale** to control how far Tella zooms in.

New zooms use your last selected **Mode**. Choose **Manual** for a fixed target or **Auto** to follow cursor movement from an eligible desktop-app recording.

#### Use manual zoom targets (and create a pan)

If you switch zoom targeting to **manual**, you can place the zoom target exactly where you want it instead of tracking your cursor.

If you place manual zooms back to back, you can create a panning effect that moves from one point to another without zooming out in between.

#### Generate zooms automatically (Mac and Windows app recordings)

If you recorded with the Tella Mac or Windows app, you can use Auto Zoom to generate zooms from recorded cursor movement.

1. Open the zoom tool.

2. Choose a zoom style (for example, subtle).

3. Click **Generate zooms**.

After the zooms are generated, you can still edit them like manual zooms, including scale, position, and duration.

### Step 4: Add layouts

#### Choose a base layout

1. Click **Layout**.
2. Click a bare gap between layout cards to select the base layout.
3. Choose the preset you want. It receives the **Base** badge.

#### Add layout changes on the timeline

Layout changes let you switch away from your base layout for a section of the video.

1. Drag across the time you want to change, or select the matching transcript words.
2. Choose a preset. Tella creates a layout card for that range.
3. Drag the card to move it, or drag its edges to change its duration.
4. Select the card and choose another preset whenever you want to replace it.

When layout cards touch, drag their shared seam to adjust the boundary without opening a base-layout gap.

#### Change the base layout later

To change the base layout without changing the layout cards you already added, click a bare gap between cards and choose the preset you want. It receives the **Base** badge. Use **Apply to all clips** when you want the same base layout on other compatible clips.

#### Generate layouts automatically

To have Tella generate layouts for you:

1. Open **Auto Layouts**.

2. Pick a template, or let Tella choose the best one.

3. Click **Generate** and wait for the layouts to appear on the timeline.

After they are generated, you can review them (you can increase playback speed if you want to), then adjust, move, shorten, delete, or replace any layout change.

### Step 5: Change your background

1. Click **Style**. Background options appear at the top of the panel.

2. Select a background you like (you can choose patterns, animated backgrounds, or create your own colors and gradients).

3. Your choice applies to every clip by default. Turn on **Apply to this clip only** if you want the active clip to use a different background.

<Note>Switching from **Layout** to **Style** pauses playback and keeps the playhead at the same point, so you can preview style changes on the frame you selected.</Note>

### Step 6: Crop your screen recording for a cleaner look

If your screen recording includes extra UI (like a browser border or your Mac menu bar), you can crop it out:

1. Click **Adjust**, then **crop**.

2. Either set the crop manually using the crop controls (you can also drag on the canvas), or use **auto crop** to let Tella find a clean crop automatically.

3. Apply the crop (for example, across layouts) to keep the framing consistent.

### Next steps

At this point, your video should be cleanly cut, styled, and ready to share. You can keep editing with additional tools like subtitles and borders, or keep it simple with just a few key edits.

When you are ready, share your video as a link or export it. Sharing and exporting is covered in the next onboarding video.


### Related topics

- [Edit video title](/docs/help/video-metadata/edit-video-title.md)
- [How to add a team member to your video](/docs/help/teams/how-can-i-add-a-team-member-as-an-editor-of-your-video.md)
- [How do I re-render a video in Tella?](/docs/help/troubleshooting/rerender-video.md)
- [How to replace a section of your video in Tella](/docs/help/editing/replace-a-section-of-your-video.md)
- [How to create engaging video intros in Tella](/docs/help/tips/create-engaging-video-intros.md)

---

## 56. Edit with the transcript

**URL:** https://www.tella.com/docs/help/editing/edit-the-transcript-of-a-tella-video
**Raw markdown:** https://www.tella.com/docs/help/editing/edit-the-transcript-of-a-tella-video.md
**Section:** `editing/edit-the-transcript-of-a-tella-video`

> Select transcript text to cut, keep, copy, and navigate your Tella video without scrubbing through the timeline.

<iframe src="https://www.tella.tv/video/cm0mt0958000703md7w81ds3u/embed?b=0&title=0&a=1&loop=0&t=0&muted=0&wt=0" width="100%" style={{ aspectRatio: "16/9", border: "none", borderRadius: "8px" }} allow="autoplay; fullscreen" />

### Editing videos using the transcript in Tella

Most videos recorded in Tella come with an automatically generated transcript. You edit it in the **Script** panel — the sidebar on the right side of the editor (toggle it with the **Script** button, or **Shift + S**).

### Accessing the transcript

The transcript lives in the **Script** panel on the right side of the editor. (This is the "script sidebar" — the panel header reads **Script**, and it's a separate thing from the **Subs** panel, which is where you edit on-screen subtitles.) You can click any word to jump to that point in the video, or select text to cut, keep, or copy sections — all without switching panels.

<Note>If the active clip has no audio, the **Script** button stays visible but is disabled and shows **This clip has no audio** when you hover over it. Select a clip with audio to open the Script panel with the button or **Shift + S**.</Note>

If you want to access transcript editing through the Cut tool instead, click **Cut** in the toolbar, scroll to the bottom, and click **Transcript** > **Edit**.

The **Script** panel shows the transcripts for **all clips** in your video at once, each in its own labeled section. Click any clip's header to jump to it, or click any word to seek directly to that moment. The active clip's header is highlighted.

<Note>Each clip's transcript becomes editable as soon as that clip is ready. If another clip is still transcribing, you can continue using the transcripts for your ready clips.</Note>

<Note>Tella transcribes each clip's audio individually. Uploaded video files use the file's audio track. For clips recorded in Tella, audio playing inside a screen recording is not transcribed separately — transcription uses the microphone audio captured with the clip. For more on when transcripts are generated and what to do if yours is missing, see [retranscribe a video](/docs/help/editing/retranscribe-a-video#when-is-my-transcript-ready).</Note>

### If a clip's transcription fails

If Tella cannot transcribe a clip, its section in the **Script** panel shows **Error: Transcription failed**. This can happen when a clip is too short for speech recognition. You can continue using the transcripts for your other clips.

To try again, [retranscribe the video](/docs/help/editing/retranscribe-a-video). If the clip has no usable speech or is only a fraction of a second long, re-record or replace that clip instead.

### Navigating and previewing your video

Click on any word in the transcript sidebar to jump to that point in the video. This lets you quickly preview and locate specific parts without scrubbing through the timeline.

### Selecting text

Click and drag across words to select a range of text — the selection highlights in the transcript.

Double-click a word to select only that word. Triple-click a word to select the whole sentence it belongs to.

<Note>If any clip in your video has a Thai transcript, triple-click selects only one word because sentence boundaries aren't detected for Thai yet.</Note>

### Searching the transcript

Use transcript search to find specific words or phrases across your entire video without scrolling.

1. Open the search bar with **Cmd + F** (Mac) or **Ctrl + F** (Windows), or click the magnifying glass icon at the bottom of the **Script** panel.

2. Start typing. Matches are highlighted in the transcript as you type. Search only includes words that remain in your video, so text you have cut is not returned.

3. Use the **up** and **down** chevrons next to the search field to step to the previous or next match. The video seeks to each match as you navigate, and the match count (for example, **3 / 12**) shows where you are in the results.

4. If there are no matches, the search field turns red.

When you navigate to a match in a different clip, Tella automatically activates that clip and seeks to it.

#### AI search

For more flexible searching, click the **sparkles (✨) button** on the right side of the search bar to enable AI search. Instead of matching exact words, AI search understands natural-language queries — so you can describe what you're looking for rather than remembering the exact phrasing.

For example, you can type things like:

* *Where do I talk about pricing?*
* *Find where I mention the onboarding flow*
* *What part explains how to get started?*

When AI search is active, the placeholder text in the search bar changes to prompt natural-language queries. While your query is being processed, the sparkles button shows a spinner — exact keyword matches are highlighted right away, and AI results are added when the search completes.

Click the sparkles button again to switch back to regular keyword search. Tella remembers which mode you last used.

### Removing unwanted words or sections

#### Removing words or phrases

1. **Select** the word, phrase, or sentence you wish to remove.

2. Press the **Backspace** or **Delete** key on your keyboard, or click the **Delete** button in the editor.

3. The selected text will be removed from the transcript and the corresponding section will be cut from the video timeline.

#### Keeping only specific parts

If you want to keep a specific section and remove everything else:

1. Select the desired text.

2. Click on **Keep Only This**.

3. All other parts of the transcript (and video) will be removed, leaving only the selected section.

**Tip**: This is useful when the majority of the video is unnecessary, and you want to focus on a particular segment.

#### Copying a selection to a new clip

You can create a new clip from a selected portion of the transcript:

1. Select the words you want to extract.

2. Click **Copy to new clip** in the toolbar that appears.

3. A new clip containing only the selected section is added to your timeline.

This is useful when you want to isolate a specific part of a clip for reordering or applying different edits. You can undo this action with **Cmd + Z** (Mac) or **Ctrl + Z** (Windows).

#### Copying a selection to a new video

To create an entirely new video from a selected portion of the transcript:

1. Select the words you want to extract.

2. Click **Copy to new video** in the toolbar that appears.

3. A new video is created with the selected section, and it opens in a new tab.

### Undoing and redoing edits

You can undo and redo most transcript editing actions, including cuts, deletions, and copying to a new clip:

* **Undo**: Press **Cmd + Z** (Mac) or **Ctrl + Z** (Windows), or click the undo button in the editor toolbar.
* **Redo**: Press **Cmd + Shift + Z** (Mac) or **Ctrl + Y** (Windows), or click the redo button in the editor toolbar.

### Managing deleted content

#### Hide deleted text:

* Toggle the **Hide Deleted** option to remove deleted text from the transcript view.

* This helps you focus on the remaining content that you may still want to edit.

#### Fine-tuning edits in the timeline

* After making initial edits in the transcript, you can switch to the **Timeline** for more precise adjustments.

* **Zoom in**: Use the zoom controls to get a closer view of your edits.

* **Adjust segments**: Click and drag the edges of segments on the timeline to fine-tune the start and end points down to the split second.

### Editing the transcript text

**Important**: You cannot change the actual words in the transcript editor; you can only remove them.

#### To edit subtitles:

1. Click **Subs** in the toolbar.

2. Open the **Edit** tab.

3. You'll see an editable version of all the text subtitles in your video, along with timestamps.

4. Here, you can correct any transcription errors or modify the text that appears on screen.

#### Deleting or restoring a single subtitle word

Right-click any word in the subtitle editor to open a context menu with two options:

* **Delete** — hides the word from the subtitles without cutting it from the video.
* **Restore** — brings back a word you previously deleted.

The menu is also available on deleted words, so you can restore them without leaving the subtitle editor.

#### Resetting edits

If you've made changes you're not satisfied with and wish to revert to the original video:

1. Scroll to the bottom of the transcript editor.

2. Click **Reset all cuts**.

3. This will restore your clip to its original form.

### Why the Script panel and subtitles can show different words

The **Script** panel and your **subtitles** don't always show the exact same words, and that's intentional — they serve two different goals.

* **The Script panel is an editing tool.** It reflects what was actually spoken, including filler words like "um", "ah", and "mm", along with false starts. While **Trimming**, these are kept visible so you can find them and cut them from your video.

* **Subtitles are what your viewers see.** To keep on-screen captions clean and readable, Tella automatically filters out filler words and disfluencies. They won't appear in your burned-in or downloaded subtitles even if they're still spoken in the video.

So if you notice a stray "um" in the **Script** panel that isn't in your exported subtitles, that's expected: the Script panel is editorial (built for you, the editor), while subtitles are presentational (built for your audience). The two may diverge further over time as Tella surfaces more editing detail in the Script panel while keeping subtitles clean.

If you want to remove a filler word from the video itself — not just hide it from the subtitles — cut it from the **Script** panel or use the **Remove filler words** tool while trimming.

### Additional tips

* **Efficient workflow**: Using the transcript for editing can significantly speed up your workflow, as it allows you to identify and remove unwanted parts without scrubbing through the entire video.

* **Combining editing methods**: You can combine transcript editing with traditional timeline editing for greater control over your video's final outcome.


### Related topics

- [Style subtitles](/docs/help/editing/style-subtitles.md)
- [Add text to your video](/docs/help/editing/text-overlays.md)
- [Correct transcript words](/docs/api-reference/clips/correct-transcript-words.md)
- [Create your custom transcript dictionary](/docs/help/editing/create-your-custom-transcript-dictionary.md)
- [How to edit a video](/docs/help/editing/edit-a-video.md)

---

## 57. Adjust playback speed in the editor

**URL:** https://www.tella.com/docs/help/editing/editor-playback-speed
**Raw markdown:** https://www.tella.com/docs/help/editing/editor-playback-speed.md
**Section:** `editing/editor-playback-speed`

> How to slow down or speed up playback in the Tella editor so you can review and edit your video faster.

<Tip>
  If you're looking to increase the playback speed for your viewers, check out [this help article instead](/docs/help/sharing/adjust-viewer-playback-speed "/help/sharing/adjust-viewer-playback-speed").
</Tip>

Use playback speed controls to review and edit your videos more efficiently.

The playback speed feature in Tella allows you to slow down or speed up your video while editing. This makes it easier to review your footage, find precise editing points, and work more efficiently. This guide will show you how to use the playback speed controls in the editor.

### Accessing playback speed controls

1. Open your video in the Tella editor.

2. Look for the playback speed indicator (displayed as "1x" by default) in the video player controls.

3. Click on the playback speed button to reveal the available speed options.

<iframe src="https://www.tella.tv/video/cmg6rk537000d0bjufe6dd7wj/embed?b=0&title=0&a=1&loop=0&t=0&muted=0&wt=0" width="100%" style={{ aspectRatio: "16/9", border: "none", borderRadius: "8px" }} allow="autoplay; fullscreen" />

### Available playback speeds

You can choose from the following playback speeds to suit your editing needs:

* 0.8x

* 0.9x

* 1.0x (default)

* 1.1x

* 1.2x

* 1.5x

* 1.8x

* 2.0x

* 3.0x

* 5.0x

* 8.0x

### Tips for using playback speed

**Combine with the timeline**: Use playback speed alongside the timeline zoom controls for maximum precision. Slow down playback and zoom in on the timeline to make frame-perfect edits.

**Switch speeds as needed**: You can change the playback speed at any time during editing. There's no need to stick with one speed - adjust it based on what you're working on.

**Audio playback**: The audio will also adjust to match the selected playback speed, making it easier to hear pauses, filler words, and other audio cues.

### Note

The playback speed setting only affects how you view the video in the editor. It doesn't change the speed of your exported video. Your final video will always play at normal speed (1x) unless you adjust the [default viewer playback speed](/docs/help/sharing/adjust-viewer-playback-speed "/help/sharing/adjust-viewer-playback-speed").

To create a faster or slower copy of any video, use Tella's [free video speed changer](/docs/help/export-videos/change-video-speed-for-free).


### Related topics

- [How to adjust viewer playback speed](/docs/help/sharing/adjust-viewer-playback-speed.md)
- [Product Changelog](/docs/changelog.md)
- [How to edit a video](/docs/help/editing/edit-a-video.md)
- [Viewer settings](/docs/help/sharing/viewer-settings.md)
- [Video slow to load or blank in the editor?](/docs/help/troubleshooting/video-slow-to-load-editor.md)

---

## 58. Find & replace subtitles

**URL:** https://www.tella.com/docs/help/editing/find-replace-subtitles
**Raw markdown:** https://www.tella.com/docs/help/editing/find-replace-subtitles.md
**Section:** `editing/find-replace-subtitles`

> How to use find and replace to fix a word across every subtitle in your video at once.

<iframe src="https://www.tella.tv/video/vid_cmj41c9qn000e04l1fnnu623q/embed?b=0&title=0&a=1&loop=0&t=0&muted=0&wt=0" width="100%" style={{ aspectRatio: "16/9", border: "none", borderRadius: "8px" }} allow="autoplay; fullscreen" />

Find & Replace allows you to quickly correct recurring errors in your video transcript. Instead of manually editing each instance of a misspelled name, brand, or term, you can find and fix all occurrences at once.

### When to use find and replace

Find and Replace is particularly useful for:

* Correcting names that AI transcription misspells or mishears

* Fixing brand names or product terminology

* Updating technical terms that weren't transcribed correctly

* Replacing any word or phrase that appears multiple times in your transcript

### How to use find and replace

1. Click on the "Subs" tab

2. Click on the occurrence of the word you want to replace

3. Click the Find and Replace tool icon on the bottom left of the subs sidebar

4. In the **Replace with** field, type the correct word or phrase

5. The tool will show you how many instances were found in your transcript

6. Navigate between instances using the arrow buttons to preview each occurrence

7. Click **Replace** to update all instances at once


### Related topics

- [Product Changelog](/docs/changelog.md)
- [Edit with the transcript](/docs/help/editing/edit-the-transcript-of-a-tella-video.md)
- [Style subtitles](/docs/help/editing/style-subtitles.md)
- [Replace video chapters](/docs/api-reference/videos/replace-video-chapters.md)
- [Agent skills guide](/docs/help/integrations/agent-skills.md)

---

## 59. Low-res mode (edit faster)

**URL:** https://www.tella.com/docs/help/editing/low-res-mode
**Raw markdown:** https://www.tella.com/docs/help/editing/low-res-mode.md
**Section:** `editing/low-res-mode`

> Use low-res mode to speed up video editing without affecting final export quality.

Low-res mode makes the editor feel faster by using lower-resolution copies of your video while you edit. Your original high-res files are untouched — Tella only uses the low-res copies inside the editor. When you share or export, your viewers always see the full-quality video.

<Info>
  Low-res mode is **on by default** for new videos. You don't need to do anything to turn it on — just open your video in the editor and Tella takes care of the rest.
</Info>

### Why it's on by default

Low-res mode helps the editor stay responsive, especially with:

* Long videos
* Videos with many clips
* Large screen recordings (4K or 5K)
* Older or lower-powered computers

Because the low-res files are only used while editing, there's no downside to leaving it on.

### Turning low-res mode off

If you want to see the full-resolution files while editing, you can switch low-res mode off:

1. Open your video in the editor.
2. In the top toolbar, click the **Low-res** button (the flame icon) to toggle it off.

Click it again to turn it back on. Once the low-res files have been generated, you can toggle between modes instantly — no waiting.

### Generating low-res files

The first time you open a video, Tella generates the low-res files in the background. For longer videos this can take a few minutes. You can keep recording or editing other videos while it runs.

While low-res files generate, Tella plays your original media in the editor. If you add a new clip or video B-roll while low-res mode is on, playback switches to the low-res copy automatically when it's ready, so you can keep editing without reloading the editor.

If a low-res file can't be generated, Tella stops retrying and keeps using the original when possible instead of leaving generation stuck.

### What your viewers see

<Warning>
  Low-res mode only affects what **you** see in the editor. When you share or export your video, Tella always uses the original high-res files. ✨
</Warning>

### Troubleshooting

<Accordion title="The Low-res button is disabled">
  Low-res mode needs your uploads and conversions to finish first. Wait for them to complete, then try again.
</Accordion>

<Accordion title="Generating is taking a long time">
  Generating low-res files can take a few minutes for longer videos. You don't need to wait on this screen — record or edit other videos while it runs in the background.
</Accordion>

<Accordion title="I see an error generating low-res">
  If low-res generation fails, Tella uses the original media when available. Please [contact support](/docs/help/support/support-availability) so we can investigate the error.
</Accordion>


### Related topics

- [Video slow to load or blank in the editor?](/docs/help/troubleshooting/video-slow-to-load-editor.md)
- [My video has audio issues (big noises or pops)](/docs/help/troubleshooting/my-video-has-audio-issues-big-noises-or-pops.md)
- [Record faster with quick mode](/docs/help/recording/record-faster-with-quick-mode.md)
- [How to edit a video](/docs/help/editing/edit-a-video.md)
- [Remove silences](/docs/help/editing/remove-silences-automatically.md)

---

## 60. Add media overlays

**URL:** https://www.tella.com/docs/help/editing/media-overlays
**Raw markdown:** https://www.tella.com/docs/help/editing/media-overlays.md
**Section:** `editing/media-overlays`

> Layer an image or video on top of your Tella recording, then position, rotate, resize, time, and animate it.

Media overlays let you place an image or video **on top of** your recording — a logo, a screenshot, a reaction GIF, or a picture-in-picture clip — without replacing what's already on screen. This is different from [media (B-roll)](/docs/help/editing/use-media), which swaps out a whole slot of your layout. An overlay floats above everything for the stretch of time you choose.

For the other kinds of overlay, and how they fit together, see [Overlays overview](/docs/help/editing/overlays).

### Where to find media overlays

1. Open your video in the editor.
2. Open **Overlay** in the sidebar.
3. Find the **Media** section.

### Add an overlay

1. Move the playhead to where you want the overlay to appear.

2. Click the plus button beside **Media**. This opens the Media Library.

3. Pick an image or video — **upload** one from your computer, choose an existing item from your **Personal** or **Workspace** library, or **generate** an image with AI. (It's the same library you use for [media/B-roll](/docs/help/editing/use-media#the-media-library).)

The overlay drops onto the canvas at the playhead.

<Note>
  A selected time range wins over the playhead. If you have a range selected — on the timeline or in the transcript — the overlay starts at the beginning of that range instead, and selecting several ranges adds one overlay to each. Clear the selection first if you want the playhead to decide.

  An image fills the whole range. A **video** shorter than the range does not stretch to fill it — the card ends when the clip runs out.
</Note>

<Tip>
  With the library open, you can **paste** a copied image (⌘V / Ctrl+V) to upload and drop it in as an overlay in one step — no need to save the file first.
</Tip>

<Note>
  Transparent video overlays keep their transparent areas. This includes WebM files encoded with VP8 or VP9 and ProRes files with an alpha channel.
</Note>

A video added from the Media Library uses its full duration unless a selected time range is shorter. A video dropped onto the timeline uses its full duration regardless of any selected range. In both cases, the overlay ends sooner if the current clip ends first. New image overlays start at five seconds, and you can trim either type afterward.

### Drop files onto the timeline

You can add local media without opening the Media Library:

1. Drag one or more image, video, or audio files from your computer.
2. Drop them where you want them to start on the playbar, or on the timeline shown in **Cut**, **Zoom**, **Overlay**, or **Layout**.

Tella adds images and videos as overlays and adds audio files as [sound effects](/docs/help/editing/sound-effects). The files are also saved to your Personal library so you can reuse them.

When you drop several files together, Tella uploads and adds every supported file at the same point. The editor opens the Overlay sidebar and selects the first new item when the uploads finish.

<Tip>Drop a file on another clip's section of the playbar to add it to that clip.</Tip>

### Position, rotate, and size it

* On the canvas, **drag** the overlay to move it and drag its corners to **resize** it.
* To **rotate** it, select the overlay and drag the rotation handle above it.
* The overlay keeps its position and size relative to your video frame, so it stays put across aspect ratios.

For image overlays, select the overlay to open its contextual controls in the sidebar. Use **Ratio** to crop it to its original shape or a preset aspect ratio, and use **Size** to set its width as a percentage of the canvas.

### Set when it appears

In the Overlay timeline, adjust how long the overlay is on screen:

* Drag the **start** or **end** of the overlay card to change its duration.
* Drag the card left or right to move it earlier or later in the clip.
* Hold **Option** on Mac or **Alt** on Windows while dragging to turn snapping off.

Card edges snap to nearby overlay edges, the playhead, and word boundaries. An alignment guide shows the edge Tella used.

<Tip>The video preview follows the moving edge while you drag a duration handle, helping you choose the exact frame where the overlay appears or disappears.</Tip>

Overlapping overlays appear on separate timeline tracks. See [Work with the multi-track timeline](/docs/help/editing/multi-track-timeline) for how tracks are laid out, and for selecting, splitting, copying, and reordering cards.

<Note>
  A **video** overlay shows its audio **waveform** on the timeline card. Its trimmed range is capped to the length of the source clip, so a short video won't loop to fill a longer overlay.
</Note>

### Mute a video overlay

Video overlays can include their own audio. To turn it off without removing the overlay:

1. Select the video overlay on the canvas or timeline.
2. Open its **three-dots** menu in the Overlay sidebar.
3. Select **Mute audio**. Select **Unmute audio** from the same menu to restore it.

The mute action only appears for video overlays that can contain audio. It does not appear for image overlays.

### Animate the overlay in and out

By default, an overlay **hard cuts** — it pops in and out instantly. To make it fade instead:

1. Select the overlay on the canvas or timeline.
2. In the sidebar's **Transition** control, choose **Smooth** to fade the overlay in at its start and out at its end, or **Hard cut** to keep it instant.

<Tip>
  Fades only apply to visual overlays. Audio clips are added as [sound effects](/docs/help/editing/sound-effects), which mix in without a fade.
</Tip>

### Duplicate an overlay

1. Select the overlay on the canvas or timeline.
2. Open its **three-dots** menu in the Overlay sidebar and select **Duplicate**.

The copy keeps the same media, position, size, timing, transition, and source trim. It is selected and placed directly over the original, at the front of the overlay stack, so you can move or retime it immediately.

### Edit or remove an overlay

* Select an overlay on the canvas or timeline to open its contextual controls in the Overlay sidebar.
* Click **Back** in the sidebar or click an empty area of the canvas to deselect the overlay.
* Use the selected overlay's **three-dots** menu to remove it.

### Reorder layers

Right-click an overlay on the canvas and choose **Send to front** or **Send to back** to move it directly to either end of the stack.

You can also drag a card between tracks, or nudge it one track at a time with the arrow keys — see [Reorder overlays with tracks](/docs/help/editing/multi-track-timeline#reorder-overlays-with-tracks).

### Related

* [Overlays overview](/docs/help/editing/overlays)
* [Add text](/docs/help/editing/text-overlays)
* [Add sound effects](/docs/help/editing/sound-effects)
* [Work with the multi-track timeline](/docs/help/editing/multi-track-timeline)


### Related topics

- [Overlays overview](/docs/help/editing/overlays.md)
- [Add text to your video](/docs/help/editing/text-overlays.md)
- [Model Context Protocol (MCP)](/docs/mcp-server.md)
- [Work with the multi-track timeline](/docs/help/editing/multi-track-timeline.md)
- [Apply many video edits](/docs/api-reference/videos/apply-many-video-edits.md)

---

## 61. Mirror (or flip) your camera

**URL:** https://www.tella.com/docs/help/editing/mirror-or-flip-your-camera
**Raw markdown:** https://www.tella.com/docs/help/editing/mirror-or-flip-your-camera.md
**Section:** `editing/mirror-or-flip-your-camera`

> How to mirror or flip your camera layer horizontally after recording, using Tella's mirror setting.

<img src="https://mintcdn.com/tella/mGeyInsB6jngm0YS/help/images/editing/mirror-camera.png?fit=max&auto=format&n=mGeyInsB6jngm0YS&q=85&s=bfdf2c83d57095f51e0e289c3e6b4d2c" alt="Mirror camera toggle in the Adjust menu" width="682" height="256" data-path="help/images/editing/mirror-camera.png" />

### Using the mirror feature in Tella to flip your camera recording

Tella's mirror feature allows you to flip your camera layer horizontally in your video. This can be particularly handy if, after recording, you decide you'd prefer to be facing the opposite direction.

### Quick shortcut

Right-click the webcam layer directly on the canvas and choose **Flip horizontally** — the flip applies immediately without opening any panel.

### Flip your camera from a sidebar

1. Open your video in the Tella editor.
2. Select the clip where you want to flip the camera layer.
3. Click **Adjust** in the sidebar.
4. Toggle **Mirror camera** on.

You can also change the same setting while working in either of these places:

* Open **Layout**, select **Customize layout**, and use **Mirror camera** in the camera controls.
* Open the camera crop tool and use **Mirror camera** below the preview.

The camera flips immediately, and every place shows the current setting.

### Applying the mirror effect to multiple clips

**Per clip basis**: The mirror effect is applied on a per-clip basis. If your video has multiple clips and you want the camera layer flipped in all of them, you'll need to repeat the process for each clip:

1. Navigate to the next clip.

2. Repeat the steps above.

You can also click **Apply to all clips** to mirror the camera across your entire video at once.

### Tips and considerations

* **Consistency**: Ensure that you apply the mirror effect to all relevant clips to maintain visual consistency throughout your video.

* **Visual elements**: Be cautious if your camera layer includes text or logos, as flipping the image will also mirror these elements and may render them unreadable.

* **Reverting the effect**: If you decide to revert the flip, simply toggle **Mirror camera** off to return to the original orientation.

By using Tella's mirror feature, you have the flexibility to adjust the orientation of your camera layer even after recording, helping you achieve the desired visual effect without the need to re-record your footage.


### Related topics

- [Record camera only on Mac](/docs/help/recording/record-camera-only-on-mac.md)
- [Adjust your camera frame](/docs/help/editing/adjust-your-camera-frame.md)
- [Layouts](/docs/help/editing/use-layouts.md)
- [Debug camera and microphone issues](/docs/help/support/debug-camera-and-microphone-issues.md)
- [Change your camera background](/docs/help/recording/blur-your-camera-background.md)

---

## 62. Work with the multi-track timeline

**URL:** https://www.tella.com/docs/help/editing/multi-track-timeline
**Raw markdown:** https://www.tella.com/docs/help/editing/multi-track-timeline.md
**Section:** `editing/multi-track-timeline`

> Overlapping overlays, text, sound effects, blurs, and highlights stack onto separate timeline tracks. How to select, move, split, copy, and reorder those cards.

Open **Overlay** in the sidebar and the timeline shows every effect in the clip as its own card — media overlays, text, sound effects, blurs, and highlights.

Effects are free to overlap in time, so Tella lays them out on **tracks**. You never assign anything to a track yourself: cards that overlap are pushed onto separate tracks so nothing is hidden, and cards that don't overlap share a track to keep the timeline compact.

Drag across an empty part of the timeline to select a time range. The preview follows the moving edge while the red playhead stays parked, then the playhead moves to the selection's start when you release.

### Move and trim a card

* Drag the **start** or **end** of a card to change how long the effect lasts.
* Drag the card left or right to move it earlier or later in the clip.
* Hold **Option** on Mac or **Alt** on Windows while dragging to turn snapping off.

Card edges snap to nearby card edges, the playhead, and word boundaries. An alignment guide shows the edge Tella used.

<Tip>The video preview follows the moving edge while you drag a duration handle, while the red playhead stays parked. This lets you choose the exact frame where an effect should start or stop without losing your place.</Tip>

### Select and move several cards

You can move several cards together while keeping their timing and spacing:

1. Hold **Cmd** on Mac or **Ctrl** on Windows.
2. Click cards to add or remove them from the selection, or drag across the timeline to select several cards.
3. Drag any selected card left or right to move the group.

Tella snaps and constrains the selection as one group. Press **Escape** to clear the selection.

### Split cards at the playhead

1. Select one or more cards.
2. Move the playhead to where you want to cut.
3. Click **Split**, press **X**, or right-click a card and select **Split at playhead**.

Every selected card the playhead sits inside becomes two independently editable cards. Selected cards the playhead is outside are left untouched, so you can sweep up a group and still cut only the ones crossing that moment. If the playhead isn't inside any of them, Tella asks you to move it first.

This works for media overlays, text, sound effects, blurs, and highlights. Video and audio on the right continue from the correct point in the source instead of restarting.

### Copy and paste groups

1. Select the cards you want to copy.
2. Press **Cmd + C** on Mac or **Ctrl + C** on Windows.
3. Move the playhead to the destination and press **Cmd + V** or **Ctrl + V**.

Pasted cards keep their durations, relative spacing, layer order, and appearance. If the complete group would run past the end of the clip, Tella moves it earlier so every card fits.

### Reorder overlays with tracks

The vertical track order matches how visual overlays stack on the canvas: higher tracks appear in front of lower tracks.

* Drag a visual overlay card up or down to move it between tracks.
* Select one visual overlay card and press **Arrow Up** or **Arrow Down** to move it by one track.
* Right-click an overlay on the canvas and choose **Send to front** or **Send to back** to move it directly to either end of the stack.

When a visual overlay card is selected in the timeline, plain vertical arrow keys reorder its track instead of moving it by one pixel on the canvas.

<Note>
  Track order only affects what appears in front on the canvas, so it applies to visual overlays — images, video, and text. Blurs, highlights, and sound effects are not reordered this way: dragging them between tracks or pressing the arrow keys on them has no effect. Blurs and highlights always apply to the recording beneath them, and sound effects are mixed together regardless of which track their card sits on — to balance those, use each sound effect's own [volume control](/docs/help/editing/sound-effects#adjust-the-volume).
</Note>

### Related

* [Overlays overview](/docs/help/editing/overlays)
* [Add media overlays](/docs/help/editing/media-overlays)
* [Add text](/docs/help/editing/text-overlays)
* [Add sound effects](/docs/help/editing/sound-effects)
* [Blur and highlight](/docs/help/editing/blurring-and-highlighting)


### Related topics

- [Overlays overview](/docs/help/editing/overlays.md)
- [Add media overlays](/docs/help/editing/media-overlays.md)
- [How to blur sensitive information or highlight information on the screen](/docs/help/editing/blurring-and-highlighting.md)
- [Add text to your video](/docs/help/editing/text-overlays.md)
- [Can I combine two separate recordings into one video?](/docs/help/faq/combine-separate-recordings.md)

---

## 63. Overlays overview

**URL:** https://www.tella.com/docs/help/editing/overlays
**Raw markdown:** https://www.tella.com/docs/help/editing/overlays.md
**Section:** `editing/overlays`

> Everything you can layer on top of a Tella recording — media, text, sound effects, blurs, and highlights — and how they share one multi-track timeline.

An **overlay** is anything you layer on top of your recording without replacing what's already on screen. Open **Overlay** in the editor sidebar and you'll find them all in one place, each with its own section.

This is different from [media (B-roll)](/docs/help/editing/use-media), which swaps out a whole slot of your layout. An overlay floats above everything for the stretch of time you choose.

### What you can add

| Overlay           | Use it for                                                     | Guide                                                         |
| ----------------- | -------------------------------------------------------------- | ------------------------------------------------------------- |
| **Media**         | A logo, screenshot, reaction GIF, or picture-in-picture clip   | [Add media overlays](/docs/help/editing/media-overlays)            |
| **Text**          | Titles, labels, captions, and callouts typed on the canvas     | [Add text](/docs/help/editing/text-overlays)                       |
| **Sound Effects** | A whoosh, click, sting, or applause mixed under your voiceover | [Add sound effects](/docs/help/editing/sound-effects)              |
| **Blur**          | Hiding sensitive information on screen                         | [Blur and highlight](/docs/help/editing/blurring-and-highlighting) |
| **Highlight**     | Drawing attention by masking everything else                   | [Blur and highlight](/docs/help/editing/blurring-and-highlighting) |

### How to add one

The flow is the same whichever you pick:

1. Open your video in the editor.
2. Move the playhead to where you want the overlay to appear.
3. Open **Overlay** in the sidebar.
4. Click the plus button beside the section you want.
5. Adjust it on the canvas, then set its timing on the timeline.

<Note>
  A selected time range wins over the playhead. If you have a range selected — on the timeline or in the transcript — the new overlay starts at the beginning of that range instead of at the playhead, and selecting several ranges adds one overlay to each. Clear the selection first if you want the playhead to decide.

  Text, blurs, highlights, and images fill the whole range. A **video or sound** shorter than the range does not stretch to fill it — the card ends when the clip runs out.
</Note>

<Tip>
  You can also drag image, video, or audio files straight from your computer onto the timeline. Tella adds images and videos as media overlays and audio as sound effects, and saves them to your Personal library. See [Drop files onto the timeline](/docs/help/editing/media-overlays#drop-files-onto-the-timeline).
</Tip>

### They all share one timeline

Every overlay is a card on the same timeline, and overlapping cards are stacked onto separate tracks automatically — so you can run a blur, a caption, and a logo at the same moment without any of them hiding the others.

Selecting, moving, trimming, splitting, and copying work the same way for every type. Changing a card's **track order** applies to the visual overlays — media and text — because that order is what stacks them on the canvas. See [Work with the multi-track timeline](/docs/help/editing/multi-track-timeline).

### Choosing between an overlay and a layout

Reach for an overlay when the recording should stay visible underneath. Reach for a [layout with media](/docs/help/editing/use-media) when the visual should *become* the content — a full-frame screenshot or title card, with your camera in a bubble beside it.

### Other ways to put words on screen

Text overlays are written by you and placed wherever you like. If you want words driven by what you said instead, use:

* **Subtitles** — captions generated from your transcript. See [Style subtitles](/docs/help/editing/style-subtitles).
* **Chapters** — section labels viewers can navigate by. See [Chapters](/docs/help/editing/chapters).
* **Your logo** — a persistent mark on every video, set once with [custom branding](/docs/help/editing/add-your-logo-to-videos).


### Related topics

- [Add media overlays](/docs/help/editing/media-overlays.md)
- [Work with the multi-track timeline](/docs/help/editing/multi-track-timeline.md)
- [Product Changelog](/docs/changelog.md)
- [Update an overlay](/docs/api-reference/clips/update-an-overlay.md)
- [Remove an overlay](/docs/api-reference/clips/remove-an-overlay.md)

---

## 64. Backgrounds

**URL:** https://www.tella.com/docs/help/editing/pick-a-background
**Raw markdown:** https://www.tella.com/docs/help/editing/pick-a-background.md
**Section:** `editing/pick-a-background`

> How to pick a background for your video in Tella, from solid colors and gradients to your own image.

<iframe src="https://www.tella.tv/video/cm0mukuqx000a03l1437mam68/embed?b=0&title=0&a=1&loop=0&t=0&muted=0&wt=0" width="100%" style={{ aspectRatio: "16/9", border: "none", borderRadius: "8px" }} allow="autoplay; fullscreen" />

<Note>This video was recorded in an older version of the editor, where backgrounds had their own **BG** button in the toolbar. Backgrounds are now part of the **Style** sidebar. Follow the updated steps below.</Note>

### Using backgrounds in Tella to enhance your videos

Tella’s backgrounds feature allows you to choose eye-catching backgrounds to place behind your screen and/or camera recordings. This guide will walk you through how to select and customize backgrounds to make your videos more engaging.

#### Accessing the backgrounds feature

1. **Open your video** in the Tella editor.

2. Click **Style** in the toolbar (or press **B**). Background options appear at the top of the Style panel.

3. Click **Browse all** next to the **Background** heading to open the full **Background Picker**.

##### Types of backgrounds

At the top of the Background Picker, there are four tabs:

1. **Recents**

2. **Image**

3. **Animated**

4. **Color**

Hover over a built-in background to see its name. Tella names its preset colors, gradients, images, and animated backgrounds so you can find the same one again.

##### Recent backgrounds

The **Recents** tab shows the backgrounds you've recently applied, whatever their type, so you can quickly reuse them across clips and videos.

##### Image backgrounds

Image backgrounds are static images that you can use as backgrounds.

* **Uploads**: Allows you to upload your own personal images.

  * Click on the **Upload** button to select an image file from your computer (JPEG, PNG, or WebP).

  * You can build a personal library of backgrounds for your brand or style.

  * To remove an uploaded background from the **Style** sidebar, open the **Images** tab, right-click the background, and select **Delete**.

  * In the full Background Picker, hover over an uploaded background and click the **trash icon**.

  * The right-click **Delete** action is only available for images in your personal Uploads library.

* **Workspace backgrounds**: Displays backgrounds shared across your workspace.

  * All workspace members can see and use these backgrounds in the editor.

  * Members and Owners can upload new workspace backgrounds by clicking the **Add workspace image** button.

  * Members and Owners can remove a workspace background by hovering over it and clicking the **trash icon**.

  * Viewers can browse and apply workspace backgrounds but cannot add or remove them.

* **Unsplash integration**:

  * Browse and select free images from Unsplash.

  * Click on **See All** to view more images or use the tags at the top to search by category.

##### Animated backgrounds

Animated backgrounds are short looping videos that play seamlessly in the background.

* **Selection**: Browse through the available animated backgrounds.

* **Preview**: Hover over a thumbnail to see a preview or click on it to apply and view it in your video.

* **Updates**: New animated backgrounds are added regularly.

##### Color backgrounds

You can choose solid colors or gradients as your background.

**Solid colors**

* **Selection**: Click on a color to apply it as your background.

* **Custom Colors**:

  * Click the **Plus (+)** icon to pick a custom color.

  * Your recently used colors appear in the picker's history row, alongside the preset colors.

  * You can enter a hex code for precise color selection.

**Gradient backgrounds**

* **Selection**: Choose from preset gradient options.

* **Custom Gradients**:

  * Click on the gradient editor.

  * Select your **first color** and **second color**.

  * Choose the **angle** of the gradient.

### Applying backgrounds across clips

By default, when you pick a background it applies to every clip in your video, so the look stays consistent. If you want to break that out for one clip, use the **Apply to this clip only** option.

#### Apply to this clip only

Inside the background picker, look for the **Apply to this clip only** checkbox (it appears only when your video has more than one clip).

* **Unchecked (default)** — the background you pick is shared across every clip in the video. Changing it on any clip updates them all.
* **Checked** — the background is scoped to just the clip you're currently on. The other clips keep whatever they had before, and you can give this clip a different background without affecting them.

Toggle it back off to re-sync this clip with the rest of the video.

### Tips and best practices

* **Use workspace backgrounds for brand consistency**: Upload your team's branded backgrounds to the workspace library so every member can access them without re-uploading.

* **Building a personal library**: Upload images to your personal Uploads section for backgrounds only you need.

* **Building a background library**: Upload your own images to create a personal background library, or add images to your workspace so the whole team can use them.

* **Consistency**: Backgrounds are shared across all clips by default. Turn off **Apply to this clip only** on an overridden clip to make it follow the video's background again.

* **Experiment**: Try different types of backgrounds (image, animated, color) to see which best enhances your video's content.

* **Custom colors and gradients**: Use custom colors and gradients to match your brand colors or to create a specific mood.

By utilizing Tella’s backgrounds feature, you can significantly enhance the visual appeal of your videos and keep your audience engaged.


### Related topics

- [Model Context Protocol (MCP)](/docs/mcp-server.md)
- [List available backgrounds](/docs/api-reference/backgrounds/list-available-backgrounds.md)
- [Remove background music](/docs/api-reference/videos/remove-background-music.md)
- [Set background music](/docs/api-reference/videos/set-background-music.md)
- [Change your camera background](/docs/help/recording/blur-your-camera-background.md)

---

## 65. Remix & reuse videos and clips

**URL:** https://www.tella.com/docs/help/editing/remix-and-reuse-videos-and-clips
**Raw markdown:** https://www.tella.com/docs/help/editing/remix-and-reuse-videos-and-clips.md
**Section:** `editing/remix-and-reuse-videos-and-clips`

> Save rendered clips to your media library, then reuse or remix them in other Tella videos.

<iframe src="https://www.tella.tv/video/cm0paswjx000l03l292cpe6yj/embed?b=0&title=0&a=1&loop=0&t=0&muted=0&wt=0" width="100%" style={{ aspectRatio: "16/9", border: "none", borderRadius: "8px" }} allow="autoplay; fullscreen" />

### Reusing and remixing videos and clips in Tella

You can reuse and remix any video or clip you’ve ever created in Tella. This guide will show you multiple ways to incorporate existing content into new or current projects.

#### Method 1: Adding existing clips to a current video

1. **Open your current video** in the Tella editor.

2. Click the **Add clip** button at the bottom of the timeline.

3. Select **Select from existing** from the dropdown menu.

4. **Search by title or transcript** to find the clip or video you want to add. You can also scroll through your library. The **Only my videos** toggle is on by default — turn it off to also browse clips shared across your workspace.

5. **Click on the desired clip** to add it to your current video.

6. **Rename the clip** if necessary by clicking on its title and entering a new name (e.g., “Intro”).

7. **Rearrange the clip** by clicking and dragging it to the desired position in your timeline.

#### Method 2: Copying a clip from an existing video into another video

1. **Open the video** that contains the clip you want to reuse.

2. Click on **Edit** to enter the editing mode.

3. Navigate to the **clip you want to copy**.

4. Click on the **three dots** (…) next to the clip.

5. Select **Copy to Existing Video**.

   * The clip is now copied to your clipboard.

6. **Open the video** where you want to add the copied clip.

7. **Paste the clip** into the video by pressing **Command + V** (Mac) or **Control + V** (Windows).

8. **Rename and reposition** the clip as needed.

#### Method 3: Duplicating a clip within the same video

1. **Open your video** in the Tella editor.

2. Locate the **clip you want to duplicate** in the timeline.

3. Click on the **three dots** (…) next to the clip.

4. Select **Duplicate**.

   * A copy of the clip will appear immediately after the original in your timeline.

5. **Rename or reposition** the duplicated clip as needed.

#### Method 4: Creating a new video from an existing clip

1. **Open the video** that contains the clip you want to use.

2. Click on **Edit** to enter the editing mode.

3. Navigate to the **clip you want to copy**.

4. Click on the **three dots** (…) next to the clip.

5. Select **Copy to New Video**.

A new video will be created with the selected clip as its starting point.

### Save a clip to your media library

Use **Add clip to media library** to render a clip as reusable media.

1. Open the video in the Tella editor.
2. Click the **three dots** (…) next to the clip.
3. Select **Add clip to media library**.
4. Wait for the **Clip added to media library** confirmation.

After rendering finishes, open the destination video, select a layout section, open **Customize**, and set the desired slot's **Source** to **Media**. The Media Library opens automatically; select the saved clip from the **Personal** section. See [Add media (B-roll)](/docs/help/editing/use-media) for the full workflow.

Rendered media is reused as B-roll rather than as a full timeline clip, so it does not appear under **Add clip** → **Select from existing**.

#### Tips and best practices

* **Organize your clips**: Use descriptive names for your clips to make them easier to find when searching your library.

* **Search functionality**: Use the search bar in the **Select from existing** dialog to find clips by title or transcript content.

* **Keyboard shortcuts**: Remember that **Command + V** (Mac) or **Control + V** (Windows) can be used to paste copied clips into your videos.

* **Rearranging clips**: You can click and drag clips in the timeline to reorder them as needed.

By following these methods, you can efficiently reuse and remix your existing content in Tella, saving time and enhancing your video projects.


### Related topics

- [Custom layouts](/docs/help/editing/custom-layouts.md)
- [Record faster with quick mode](/docs/help/recording/record-faster-with-quick-mode.md)
- [Media library API](/docs/media-library-api.md)
- [Backgrounds](/docs/help/editing/pick-a-background.md)
- [Add media overlays](/docs/help/editing/media-overlays.md)

---

## 66. Remove silences

**URL:** https://www.tella.com/docs/help/editing/remove-silences-automatically
**Raw markdown:** https://www.tella.com/docs/help/editing/remove-silences-automatically.md
**Section:** `editing/remove-silences-automatically`

> Automatically detect and remove silent sections from your videos with multi-track audio support.

<iframe src="https://www.tella.tv/video/cm0l78jjf000303jp833pcai5/embed?b=0&title=0&a=1&loop=0&t=0&muted=0&wt=0" width="100%" style={{ aspectRatio: "16/9", border: "none", borderRadius: "8px" }} allow="autoplay; fullscreen" />

### Automatically removing silences in your videos with Tella

Most videos you record may contain moments of silence—whether at the start when you're gathering your thoughts or in the middle when you've lost your train of thought. Manually removing these silences can be time-consuming. Tella's Silence Removal tool automates this process, saving you time and effort.

<Tip>
  When your recording includes audio from multiple sources — for example, your microphone and your screen — Tella analyzes all non-muted audio tracks together. A section is only marked as silent when every audible track is silent at the same time, so you won't accidentally cut moments where audio is playing on one source but not another. Layers you've muted (volume set to zero) are automatically excluded from this analysis.
</Tip>

### Accessing the silence removal tool

1. **Open your video** in the Tella editor.

2. Click **Cut** to open the Cut panel.

3. In the Cut panel, locate the **Silence Removal** tool.

### Choosing a silence removal mode

Tella offers different modes to control how aggressively silences are removed:

* **Natural**: Removes larger silences, preserving a more conversational flow.

* **Fast**: Removes smaller silences for a more concise video.

* **Faster**: Removes very short silences, creating the most condensed version of your video.

### How to select a mode

1. In the **Silence Removal** section, choose your preferred mode (Natural, Fast, or Faster).

2. Tella will analyze your video based on the selected mode and display:

   1. The **number of silences** detected.

   2. The **total time** that will be saved by removing these silences.

### How silence detection works with multiple audio sources

If your recording includes more than one audio source — for example, your microphone and your screen recording's audio — Tella analyzes all audio tracks when detecting silences. A region is only marked as silence when **every** audible audio source is quiet at the same time.

This means that if you are silent but your screen share is playing audio (such as a demo, a video, or music), that section will not be flagged as a silence. You do not need to do anything extra to enable this — Tella handles it automatically.

Tella treats inaudible digital noise as silence, so a screen audio track that sounds silent will not prevent pauses in your microphone audio from being detected.

#### Speech-aware detection on voice tracks

For voice audio tracks (like your microphone), Tella combines waveform loudness with speech detection to decide what counts as silence. This produces better results in two common situations:

* **Noisy microphones**: Constant low-level background noise — fans, HVAC, or mic hiss — no longer prevents quiet pauses from being detected as silence. If no speech is present, the pause is removed even when there's some ambient noise.

* **Quiet speech**: Soft consonants and other low-volume speech are preserved instead of being cut as silence, because Tella recognizes them as speech.

Loud non-speech content like music, applause, or sound effects is always kept as audio.

#### Muted layers are excluded

If you've muted a layer by setting its volume to zero, that layer is automatically excluded from silence detection. This is useful when your recording includes a screen capture with system audio that you don't plan to keep — muting that layer ensures silence detection focuses only on the tracks you care about, like your voice.

For example, if you recorded your screen with system audio alongside a microphone track, and you mute the screen layer, Tella will detect silences based on your microphone audio alone rather than requiring both tracks to be silent.

The timeline also displays waveforms for all audio sources in your recording. Your microphone audio appears in the primary color, while other audio sources (like screen recording audio) appear in a muted gray. This gives you a clear visual overview of where audio activity is happening across all layers.

### Applying silence removal

1. After selecting a mode, click on the **Remove** button.

2. Tella will automatically remove the detected silences from your video.

3. The timeline will update to reflect the changes, showing where silences were removed.

After removing silences with **Natural** or **Fast**, the mode selector stays available. You can choose a stricter mode to analyze the remaining pauses and remove any additional silences without resetting your edits.

### Fine-tuning your edits

If you wish to adjust the automatic edits:

1. Navigate to the specific area on the timeline where a silence was removed.

2. Click and drag the **handles** of the split created by Tella to adjust where the silence removal begins and ends.

3. **Play back** the video to ensure the edit meets your expectations.

### Resetting silence removal

If you're not satisfied with the results:

1. Open **More** in the Cut toolbar and click **Reset all cuts**.

2. This will revert your video back to its original state, undoing all silence removal edits.

3. You can then select a different mode or manually edit the silences.

### Tips and additional info

* **Experiment with modes**: Try different modes to see which one best suits your video. The **Natural** mode maintains a conversational pace, while **Fast** and **Faster** make your video more concise.

* **Manual adjustments**: Even after using the Silence Removal tool, you can manually adjust or further trim your video using the trim handles.

* **Preview before finalizing**: Always preview your video after applying silence removal to ensure the flow and timing meet your expectations.

* **Combine with other tools**: You can use the Silence Removal tool alongside other trimming tools in Tella to polish your video further.

By utilizing the silence removal tool, you can quickly enhance your video's pacing and keep your audience engaged without the tedious task of manually cutting out silent moments.


### Related topics

- [Model Context Protocol (MCP)](/docs/mcp-server.md)
- [Remove silences from a clip](/docs/api-reference/clips/remove-silences-from-a-clip.md)
- [How to edit a video](/docs/help/editing/edit-a-video.md)
- [Product Changelog](/docs/changelog.md)
- [Cut and split clips](/docs/help/editing/trim-and-split-clips.md)

---

## 67. How to replace a section of your video in Tella

**URL:** https://www.tella.com/docs/help/editing/replace-a-section-of-your-video
**Raw markdown:** https://www.tella.com/docs/help/editing/replace-a-section-of-your-video.md
**Section:** `editing/replace-a-section-of-your-video`

> How to replace a section in the middle of a clip in Tella, by splitting at the playhead and dropping in a new clip.

You can insert a new clip into the middle of an existing clip, or replace a section of it, by splitting the clip at the playhead and dropping the new clip between the two halves.

Note that dragging a clip onto the middle of another clip won't insert it there — dragging only reorders whole clips, so you need to split first.

#### Insert a clip in the middle of your video

1. **Open your video:** Launch the Tella editor and open the video you wish to edit.

2. **Place the playhead:** Move the playhead to the exact point where you want to insert the new clip (click or scrub on the progress bar under the video).

3. **Split the clip:** In the clip strip at the bottom, open the menu on the clip (right-click it, or click the ⋯ button) and choose **Split at current time**. You now have two clips.

4. **Add the new clip:** Record or upload the video you want to insert using the **Add clip** button at the end of the clip strip. It will be added at the end of the timeline.

5. **Move it into place:** Drag the new clip's thumbnail and drop it between the two halves.

Done — you now have 3 clips: original part 1, the inserted clip, and original part 2. Each clip keeps its own transcript, zooms, and layouts, so you can keep editing them independently.

#### Replace a section of your video

To replace a section instead of just inserting, remove the unwanted section before dropping in the new clip:

1. **Split twice:** Place the playhead where the unwanted section begins and choose **Split at current time**, then do the same where it ends.

2. **Delete the unwanted section:** Select the middle clip and press Delete.

3. **Insert the replacement:** Add your new clip with the **Add clip** button and drag it in between the two remaining clips.


### Related topics

- [How to change the thumbnail of your Tella video](/docs/help/video-metadata/change-thumbnail.md)
- [How to edit a video](/docs/help/editing/edit-a-video.md)
- [Find & replace subtitles](/docs/help/editing/find-replace-subtitles.md)
- [Replace video chapters](/docs/api-reference/videos/replace-video-chapters.md)
- [Add media (B-roll)](/docs/help/editing/use-media.md)

---

## 68. Retranscribe a video

**URL:** https://www.tella.com/docs/help/editing/retranscribe-a-video
**Raw markdown:** https://www.tella.com/docs/help/editing/retranscribe-a-video.md
**Section:** `editing/retranscribe-a-video`

> Regenerate your video transcript to match the spoken language or improve accuracy. Helps when your video was transcribed in the wrong language, the subtitles are in another language, changing the transcript language did nothing, or you want to regenerate the transcript.

Tella automatically transcribes your videos when you record them, but sometimes you may want to regenerate the transcript — for example, if the wrong language was detected or if the original transcription wasn't accurate enough.

<Note>
  **Retranscribing does not translate your video.** The **Transcript language** setting tells Tella which language to transcribe the audio from — it must match what was actually spoken in the video. Selecting English for a Spanish-language recording will not produce English subtitles; Tella does not translate transcripts or subtitles into other languages.
</Note>

### When is my transcript ready?

Tella generates the transcript after your video finishes uploading and processing. Your transcript is ready when the **Script** panel shows words and/or captions are available on the video.

* **Recorded clips** usually transcribe automatically within a minute or two of processing.
* **Uploaded files** can occasionally fail to transcribe, depending on the audio format. If the transcript doesn't appear after the video is fully uploaded and processed, try [retranscribing](#how-to-retranscribe) below.
* If you're waiting a long time, make sure the upload has finished — check the video's page for a processing indicator and try refreshing.

<Warning>
  If captions appear on your video but the **Script** panel still shows no words after the video has fully processed, [contact support](/docs/help/support/support-portal) — this is not expected and we can investigate. (A brief delay between subtitles appearing and the Script panel loading is normal.)
</Warning>

<Note>
  Tella transcribes each clip's audio individually. For uploaded video files, this includes the file's audio track. For clips recorded in Tella, audio playing inside a screen recording (for example, a browser tab or another app) is not transcribed separately — transcription uses the microphone audio captured with the clip.
</Note>

### How to retranscribe

1. Open your video in the Tella editor.
2. Open **Script** in the sidebar.
3. Click the language button in the bottom-left corner of the Script panel.
4. Select the language that matches what was spoken in the video.
5. Click **Update**.

The button shows **Updating…** while Tella processes the transcription. Once complete, your video's transcript and subtitles refresh automatically.

### When to retranscribe

* **Wrong language detected**: If the auto-detected language doesn't match what was spoken, select the correct language and update.

* **Mixed languages across clips**: If your video has multiple clips with different transcript languages, you'll see a "Mixed" status. Select the single language that was spoken to unify the transcript across all clips.

* **Improve accuracy**: If you've added terms to your [transcript dictionary](/docs/help/editing/create-your-custom-transcript-dictionary), retranscribing will apply those terms to the new transcription.

### Translating subtitles

Tella does not translate subtitles or transcripts into other languages. The transcript and subtitles will always be in the same language as the audio that was recorded.


### Related topics

- [Edit with the transcript](/docs/help/editing/edit-the-transcript-of-a-tella-video.md)
- [Create your custom transcript dictionary](/docs/help/editing/create-your-custom-transcript-dictionary.md)
- [Duplicate a video](/docs/api-reference/videos/duplicate-a-video.md)
- [Video created](/docs/api-reference/videos/video-created.md)
- [Create a video](/docs/api-reference/videos/create-a-video.md)

---

## 69. Show one word at a time in captions

**URL:** https://www.tella.com/docs/help/editing/show-one-word-at-a-time-in-captions
**Raw markdown:** https://www.tella.com/docs/help/editing/show-one-word-at-a-time-in-captions.md
**Section:** `editing/show-one-word-at-a-time-in-captions`

> Display each subtitle word on its own instead of showing captions in multi-word lines.

Single-word captions show only the word being spoken. Use them when you want fast, social-style captions instead of multi-word subtitle lines.

### Turn on single-word captions

1. Open your video in the Tella editor.
2. Click **Subs** in the toolbar.
3. Open the **Style** tab.
4. Click the settings icon on your selected subtitle style.
5. Turn on **Single-word captions**.

Your editor preview updates immediately. The setting also applies when someone watches the shared video and when you export the video with burned-in subtitles.

To return to multi-word subtitle lines, turn **Single-word captions** off.

<Note>
  **Single-word captions** and **Word-by-word highlighting** are different. Single-word captions show one word at a time. Word-by-word highlighting keeps a full subtitle line visible and emphasizes the current word, and is available for the Backdrop style.
</Note>


### Related topics

- [Style subtitles](/docs/help/editing/style-subtitles.md)
- [Correct transcript words](/docs/api-reference/clips/correct-transcript-words.md)
- [Model Context Protocol (MCP)](/docs/mcp-server.md)
- [Edit with the transcript](/docs/help/editing/edit-the-transcript-of-a-tella-video.md)
- [Retranscribe a video](/docs/help/editing/retranscribe-a-video.md)

---

## 70. Social safe zones

**URL:** https://www.tella.com/docs/help/editing/social-safe-zones
**Raw markdown:** https://www.tella.com/docs/help/editing/social-safe-zones.md
**Section:** `editing/social-safe-zones`

> Preview where platform UI like captions, buttons, and usernames will overlap your portrait video before exporting.

When you export a vertical video to Instagram Reels, TikTok, YouTube Shorts, or LinkedIn, the app adds its own UI on top of your video — captions, action buttons, usernames, and music labels. Social safe zones show you exactly where those elements will appear so you can keep your important content clear of them.

### Availability

Social safe zones are available only on portrait videos with a **9:16** canvas. If your video uses another aspect ratio, [change the canvas size](/docs/help/editing/change-canvas-size) to 9:16 first.

### Turn on safe zones

1. Open your video in the editor.
2. Click **Layout** in the sidebar.
3. Click **Layout settings** (the sliders icon in the panel header).
4. Under **Social safe zones**, turn the preview on.
5. Pick **Instagram Reels**, **TikTok**, **YouTube Shorts**, or **LinkedIn**.

A high-fidelity overlay appears on the canvas showing where the platform's UI will cover your video. The overlay fades while you interact with the canvas so it doesn't get in the way of editing.

To switch platforms or hide the overlay, return to **Layout settings → Social safe zones**.

### Tips

* Keep titles, faces, and key visuals inside the clear central area — away from the bottom action bar and the right-side buttons.

* Switch between platforms to confirm your composition works everywhere you plan to post.

* Safe zones are a preview only. They don't get exported with your video.


### Related topics

- [Layouts](/docs/help/editing/use-layouts.md)
- [Product Changelog](/docs/changelog.md)
- [Delete a workspace](/docs/help/admin/delete-workspace.md)
- [Change canvas size](/docs/help/editing/change-canvas-size.md)
- [Create and manage API keys](/docs/help/integrations/api-keys.md)

---

## 71. Add sound effects

**URL:** https://www.tella.com/docs/help/editing/sound-effects
**Raw markdown:** https://www.tella.com/docs/help/editing/sound-effects.md
**Section:** `editing/sound-effects`

> Add built-in or custom sound effects to your Tella video and control their timing and volume.

Sound effects let you drop a sound or audio clip onto your video — a whoosh, a click, a sting, applause, or a bit of background music — layered on top of your voiceover. Your microphone audio keeps playing; the sound effect is mixed in alongside it.

### Where to find sound effects

1. Open your video in the editor.
2. Open **Overlay** in the sidebar.
3. Find the **Sound Effects** section.

### Add a sound effect

1. Move the playhead to where you want the sound to start.

2. Click the plus button beside **Sound Effects**. This opens the Media Library.

3. Pick a sound:
   * Browse Tella's built-in sounds under **Default**. They're grouped into **Interface**, **Transitions**, **Reactions**, **Atmosphere**, and **Everyday**.
   * Choose an audio file from your **Personal** or **Workspace** library.
   * **Upload** an audio file from your computer or **generate** one with AI.

4. Click the play button to preview a sound. Click its tile to add it at the playhead.

Use the search box to filter built-in sounds by name or category. The picker is the same library you use for [media/B-roll](/docs/help/editing/use-media#the-media-library), filtered to audio.

The sound effect is placed on the timeline at the playhead, with its **waveform** shown on the segment.

<Note>
  A selected time range wins over the playhead. If you have a range selected — on the timeline or in the transcript — the sound effect starts at the beginning of that range instead, and selecting several ranges adds one to each. Clear the selection first if you want the playhead to decide.

  A sound shorter than the range does **not** stretch to fill it: the card ends when the sound ends. A longer sound is trimmed to the range.
</Note>

<Tip>
  With the library open, you can **paste** a copied audio file (⌘V / Ctrl+V) to upload it straight into your Personal library.
</Tip>

### Drop audio onto the timeline

Drag one or more audio files from your computer and drop them where you want them to start on the playbar, or on the timeline shown in **Cut**, **Zoom**, **Overlay**, or **Layout**.

Tella uploads each file, saves it to your Personal library, and adds it as a sound effect at the drop point. When the uploads finish, the editor opens the Overlay sidebar and selects the first new sound effect.

<Tip>Drop a file on another clip's section of the playbar to add it to that clip.</Tip>

### Set when it plays

In the timeline:

* Drag the **start** or **end** of the sound-effect card to change its duration.
* Drag the card left or right to move it earlier or later.
* Hold **Option** on Mac or **Alt** on Windows while dragging to turn snapping off.

<Tip>The video preview follows the moving edge while you drag a duration handle, helping you line up the sound with the exact frame where it should start or stop.</Tip>

You can add several sound effects and overlap them.

### Duplicate a sound effect

1. Open the sound effect's **three-dots** menu in the Overlay sidebar.
2. Select **Duplicate**.

The copy keeps the same audio, source range, timing, and volume. It starts at the same point as the original, so move or retime it unless you want both copies to play together.

### Adjust the volume

Each sound effect has its own volume control. Select the sound effect in the Overlay sidebar, then drag the **Volume** slider in the control panel below it to set how loud it plays relative to your narration. The slider goes from 0 (silent) up to 200 %, so you can also boost a quiet sound above its original level. The default is 100 % (original volume).

<Note>
  Sound effects are mixed on **top of** your microphone audio — adding one never removes your voiceover. If a clip's own sound is too loud, turn the sound effect's volume down instead of re-recording.
</Note>

### Edit or remove a sound effect

* Select a sound effect in the Overlay sidebar to open its timing and volume controls.
* Use its **three-dots** menu to remove it.


### Related topics

- [Model Context Protocol (MCP)](/docs/mcp-server.md)
- [Add media overlays](/docs/help/editing/media-overlays.md)
- [Add background music to your video](/docs/help/editing/add-background-music-to-your-video.md)
- [Overlays overview](/docs/help/editing/overlays.md)
- [Adjust audio levels](/docs/help/editing/adjust-audio-levels.md)

---

## 72. Studio Voice (audio enhancement)

**URL:** https://www.tella.com/docs/help/editing/studio-voice-audio-enhancement
**Raw markdown:** https://www.tella.com/docs/help/editing/studio-voice-audio-enhancement.md
**Section:** `editing/studio-voice-audio-enhancement`

> Enhance speech, reduce background noise, and use Studio Voice when you share or export your Tella video.

### Getting started

Studio Voice uses AI to enhance your audio. It removes background noise, boosts its volume, and gives it a studio-quality finish.

You can use Studio Voice on any video that has a microphone recording:

1. Screen + camera

2. Camera-only

3. Screen-only (with microphone)

Studio Voice can't be used on screen-only videos where you didn't also record your microphone.

<Info>
  Studio Voice is also available for external video files that you upload to Tella. Just keep in mind that Studio Voice is optimized for enhancing speech and not other types of audio, e.g., music or sound effects.
</Info>

### Using Studio Voice

#### Enabling

To enable Studio Voice, open a video in the editor, then click **Audio** in the left-hand toolbar.

In the Audio panel, switch on **Studio Voice**. Tella starts generating an enhanced version of your audio.

<Info>
  When you enable Studio Voice, you're enabling it for the entire video. So the audio for all the clips in your video will be enhanced.
</Info>

#### Generating

Depending on the duration of your video, generating the enhanced audio can take a few minutes.

While it's generating you won't be able to play or edit your video, but you can record or edit other videos while it generates in the background.

Once Tella generates the enhanced audio, the editor updates and uses it. Play the video to hear the difference.

<img src="https://mintcdn.com/tella/Isiu-Cd8qYEzKYhq/help/images/editing/screenshot-2025-08-21-at-13-54-05.png?fit=max&auto=format&n=Isiu-Cd8qYEzKYhq&q=85&s=89e00906f6d51d6f34591dbfc46d8c1e" alt="Screenshot 2025-08-21 at 13.54.05.png" width="3678" height="2382" data-path="help/images/editing/screenshot-2025-08-21-at-13-54-05.png" />

#### Disabling

You can switch off Studio Voice whenever you want — just click the toggle in the Audio panel. Once Tella generates the enhanced audio, you can toggle it on and off without any waiting time.

<Note>
  If the editor preview keeps playing the previous audio after you switch Studio Voice on or off, refresh the page. Your selection is saved and still applies when you share or export the video.
</Note>

#### Disabling for a single clip

If your video has more than one clip, you can keep Studio Voice on for the whole video but turn it off for individual clips. This is handy for clips that already sound the way you want — for example, ones with music, sound effects, or audio you'd rather leave untouched.

With Studio Voice enabled, select the clip you want to change and open the Audio panel from the left-hand toolbar. Under Studio Voice you'll see a **Disable for this clip only** checkbox. Tick it and that clip plays its original audio, while the rest of your video stays enhanced. Untick it to bring the enhanced audio back.

#### Adding additional clips

If you add new clips to a video with Studio Voice enabled, you need to wait for Tella to generate the enhanced audio before you can edit, share, or export.

### Studio Voice in downloads

Once Studio Voice finishes generating, Tella uses the enhanced audio when you share your video or download a regular video export.

If you choose **Raw recordings with cuts (.zip)**, Tella also applies Studio Voice to the microphone audio while preserving your timeline cuts. Clips where you selected **Disable for this clip only** keep their original audio.

<Note>
  The **Raw recordings (.zip)** option downloads the original, unedited source files, so editor audio processing such as Studio Voice is not applied.
</Note>


### Related topics

- [Adjust audio levels](/docs/help/editing/adjust-audio-levels.md)
- [Add background music to your video](/docs/help/editing/add-background-music-to-your-video.md)
- [Product Changelog](/docs/changelog.md)
- [Glossary](/docs/help/introduction/glossary.md)
- [Export raw camera and screen recordings](/docs/help/export-videos/export-raw-recordings.md)

---

## 73. Style subtitles

**URL:** https://www.tella.com/docs/help/editing/style-subtitles
**Raw markdown:** https://www.tella.com/docs/help/editing/style-subtitles.md
**Section:** `editing/style-subtitles`

> Choose a subtitle preset, size, colors, position, highlighting, and how many words appear at once.

Tella automatically generates subtitles from your transcript. In the editor, you can enable or disable them, choose a visual style, and control how they appear in shared and exported videos.

### Open subtitle styles

1. Open your video in the Tella editor.
2. Click **Subs** in the toolbar.
3. Use the toggle beside **Subtitles** to enable them.
4. Open the **Style** tab.

Choose a preset to apply it immediately. Open the settings icon on the selected preset to customize it.

### Change size and position

In **Edit style**, choose **Small**, **Medium**, or **Large**.

Under **Position**, drag the horizontal guide in the preview to move subtitles vertically. For an exact position, enter a percentage from 0% at the top to 100% at the bottom.

### Customize colors

Each preset exposes the colors that apply to its design. Depending on the style, you can change options such as:

* Text and background colors.
* Primary, secondary, and highlight colors.
* Text and shadow colors.
* Text and outline colors.

Changes appear in the editor preview immediately.

### Control how words appear

The **Backdrop** style includes **Word-by-word highlighting**. When enabled, the full subtitle line remains visible while Tella emphasizes the current word. Turn it off to keep the full line at one consistent opacity.

**Single-word captions** is available for every subtitle style. It shows only the word currently being spoken instead of a multi-word line. See [Show one word at a time in captions](/docs/help/editing/show-one-word-at-a-time-in-captions) for details.

### Edit the subtitle text

Open the **Edit** tab to correct the words and timestamps shown to viewers. This changes the subtitle text without cutting the spoken words from the video. See [Edit with the transcript](/docs/help/editing/edit-the-transcript-of-a-tella-video#editing-the-transcript-text) for more.

<Note>
  Subtitle styles apply when viewers watch your shared video and when you export with burned-in subtitles.
</Note>


### Related topics

- [Add text to your video](/docs/help/editing/text-overlays.md)
- [Overlays overview](/docs/help/editing/overlays.md)
- [Product Changelog](/docs/changelog.md)
- [Show one word at a time in captions](/docs/help/editing/show-one-word-at-a-time-in-captions.md)
- [Add your logo to videos](/docs/help/editing/add-your-logo-to-videos.md)

---

## 74. Add text to your video

**URL:** https://www.tella.com/docs/help/editing/text-overlays
**Raw markdown:** https://www.tella.com/docs/help/editing/text-overlays.md
**Section:** `editing/text-overlays`

> Add editable text layers to a Tella video, then customize their font, style, position, rotation, timing, transitions, and layer order.

Text layers let you place a title, label, caption, emoji, or callout directly on top of your recording.

### Add text

1. Open your video in the editor.
2. Move the playhead to where you want the text to appear.
3. Open **Overlay** in the sidebar.
4. Find **Text** and click the plus button.
5. Type your text directly on the canvas.

The new text layer starts at the playhead and appears on the timeline. To change its text later, double-click it on the canvas.

<Note>
  A selected time range wins over the playhead. If you have a range selected — on the timeline or in the transcript — the text spans that range instead, and selecting several ranges adds one text layer to each. Clear the selection first if you want the playhead to decide.
</Note>

### Position, rotate, and resize it

* Drag the text box on the canvas to move it.
* Drag its corners to resize the text box.
* Drag the rotation handle above the text box to rotate it.

Unselected text boxes have no visible border. Click the text to select it and show the resize controls.

### Change the style

Select the text layer in the **Text** section of the Overlay sidebar. Its controls open below the row, where you can change the **color**, **font**, **size**, and horizontal **alignment**. Choose left, center, or right alignment to position the paragraph inside its text box. Fonts that support it also include **weight** and **width** controls.

### Add a background box

1. Select the text layer in the **Text** section of the Overlay sidebar.
2. Use **Background** to choose a color.
3. Choose a **Shape**: Square, Round, or Squircle.
4. Use **Box shadow** to choose None, Subtle, or Deep.

Click the **×** beside the background color to remove the box. The Shape and Box shadow controls only appear when the text has a visible background.

### Upload your own font

1. Select a text layer and open the **Font** picker.
2. Click **Upload** beside **Personal** or your workspace name.
3. Choose a `.ttf` or `.otf` font file that is 20 MB or smaller.

The font is selected after it uploads and remains available in the font picker. Personal fonts are available to you, while workspace fonts are shared with your workspace.

<Note>
  A video can use up to 16 uploaded fonts, with a combined file size of up to 50 MB. Weight and width controls are available for supported fonts in Tella's default library, not uploaded fonts.
</Note>

To remove an uploaded font from a library, open the font picker and click the delete button beside it.

### Upload a custom font

1. Select a text layer and open the **Font** menu.
2. Find **Personal** or your workspace name and click **Upload**.
3. Choose a valid `.ttf` or `.otf` file up to 20 MB.

The font is added to that library and selected for the text layer. Personal fonts are available only to you, while workspace fonts are available to everyone in the workspace.

Workspace Owners and Members can upload and delete workspace fonts. Viewers can use workspace fonts, but can only upload or delete fonts in their Personal library.

### Set when it appears

In the timeline:

* Drag the start or end of the text card to change its duration.
* Drag the card left or right to move it earlier or later.
* Hold **Option** on Mac or **Alt** on Windows while dragging to turn snapping off.

Card edges snap to nearby card edges, the playhead, and word boundaries, and the video preview follows the moving edge so you can land on the exact frame.

You can add several text layers and overlap them freely. See [Work with the multi-track timeline](/docs/help/editing/multi-track-timeline) for selecting, splitting, and copying cards.

### Animate the text in and out

By default, text appears and disappears with a hard cut. Select the text layer, then use **Transition** to choose **Smooth** if you want it to fade in and out.

### Duplicate, reorder, or remove text layers

* Open the text layer's three-dots menu in the sidebar and select **Duplicate** to copy it. The copy keeps the same text, style, position, size, timing, and transition. It is selected and initially sits directly over the original, so you can move or edit it immediately.
* Right-click a text layer on the canvas and choose **Send to front** or **Send to back** to place it above or below other text, image, and video overlays.
* Open the text layer's three-dots menu in the sidebar and select **Delete** to remove it.

### Add text as a graphic

For a designed title card, logo lockup, or other graphic that you already created elsewhere, you can add the text as an image:

1. Create your text as an image in a design tool, or [generate media with AI](/docs/help/editing/use-media#generate-media-with-ai).
2. In the **Overlay** sidebar, click the plus button beside **Media**, then choose or upload the image.
3. Move and resize it on the canvas, then adjust its timing in the timeline.

Image overlays are not editable as text. See [Add media overlays](/docs/help/editing/media-overlays) for more details.

### Show a full title card with Media

Use [Media (B-roll)](/docs/help/editing/use-media) when you want a title card or graphic to become the main content of a layout section instead of floating above the recording. Your camera can remain visible in a bubble while the title card fills the rest of the canvas.

### Other ways to add words

* **Subtitles** — automatic captions that you can style and edit. See [Style subtitles](/docs/help/editing/style-subtitles) and [Edit with the transcript](/docs/help/editing/edit-the-transcript-of-a-tella-video).
* **Chapters** — label sections so viewers can navigate your video. See [Chapters](/docs/help/editing/chapters).
* **Your logo** — add a persistent logo with [custom branding](/docs/help/editing/add-your-logo-to-videos).


### Related topics

- [Add your logo to videos](/docs/help/editing/add-your-logo-to-videos.md)
- [Add background music to your video](/docs/help/editing/add-background-music-to-your-video.md)
- [How to add a team member to your video](/docs/help/teams/how-can-i-add-a-team-member-as-an-editor-of-your-video.md)
- [Add a text overlay to a clip](/docs/api-reference/clips/add-a-text-overlay-to-a-clip.md)
- [Embed Tella videos in email](/docs/help/embed-videos/embed-tella-videos-in-email.md)

---

## 75. Cut and split clips

**URL:** https://www.tella.com/docs/help/editing/trim-and-split-clips
**Raw markdown:** https://www.tella.com/docs/help/editing/trim-and-split-clips.md
**Section:** `editing/trim-and-split-clips`

> Trim clip edges, remove unwanted sections, select multiple ranges, and split clips in the Tella editor.

<iframe src="https://www.tella.tv/video/vid_cmsiq8s5x016j04ky5htahvsd/embed?b=0&title=0&a=1&loop=0&t=0&muted=0&wt=0" width="100%" style={{ aspectRatio: "16/9", border: "none", borderRadius: "8px" }} allow="autoplay; fullscreen" />

The **Cut** tool lets you trim the beginning or end of a clip, remove unwanted ranges, and split content at the playhead.

### Open the Cut tool

1. Open your video in the Tella editor.
2. Click **Cut** in the toolbar.

The Cut timeline starts in a compact view with removed ranges collapsed. Open **More actions → Show cuts** to see the full source, with removed waveform and transcript content dimmed. Outside the Cut tool, the timeline shows only the content that remains in the video.

### Trim the start or end

1. Move to the beginning or end of the clip.
2. Drag the edge handle inward.
3. Use the live preview and audio waveforms to choose the exact frame.

While you drag, the video previews the moving trim edge while the red playhead stays parked at your original position. When you release the handle, the preview returns to the playhead.

<Tip>
  For precise trimming, click a start or end handle, then press the left or right arrow key. Each press moves the handle by one pixel at your current timeline zoom. Hold **Shift** while pressing an arrow key to move it by 10 pixels.
</Tip>

If a scene has multiple audio sources, such as a camera microphone and screen audio, their waveforms are overlaid on the timeline. Repeat these steps for each clip you want to trim.

### Navigate and select on the Cut timeline

* Click the timeline to move the playhead. Hover over the waveform or transcript to preview a frame before clicking.
* Drag across the waveform to select any time range, or click and drag across transcript words to select whole words. While you drag across the waveform, the video previews the moving edge while the red playhead stays parked. When you release, the playhead moves to the start of the selection.
* Hold **Shift** and drag to add more ranges. **Shift + click** extends the current range instead.
* Drag inside a selected range to move it, or drag either edge to resize it. Touching or overlapping ranges merge automatically.
* Hold **Option** on Mac or **Alt** on Windows while dragging to turn snapping off.
* Scroll to pan. Hold **Cmd** on Mac or **Ctrl** on Windows and scroll to zoom around your pointer. **Shift + scroll** over the timeline zooms too.
* Press **Escape** to clear the current selection.

Selections and trim edges snap to useful points such as word boundaries and the parked playhead. When cuts are hidden, click a cut marker to zoom into it. At a closer zoom, click the pin labeled **Click to undo…** to restore that individual cut or split.

### Remove a range from the middle

1. Drag across the unwanted range in the Cut timeline or Script panel.
2. Click **Delete** in the Cut toolbar, or press **Backspace** or **Delete** on your keyboard.

Tella cuts the selected range from the video. You can also move the playhead and click **Split** (or press **X**) to add a boundary before selecting and deleting a segment.

### Remove multiple ranges at once

1. Drag across the first unwanted range in the timeline or transcript.
2. Hold **Shift** and drag across another range. Your first selection stays highlighted.
3. Repeat the Shift-drag gesture for any other ranges you want to remove.
4. Click **Delete**. Tella removes every selected range in one undoable action.

<Tip>
  On the timeline, drag inside a selected range to move it, or drag either edge to resize it. While you resize a range, the video preview follows the moving edge but the playhead stays parked where you left it. If selected ranges overlap, Tella combines them into one range.
</Tip>

### Timeline menus and shortcuts

Right-click a selected range to choose:

* **Cut selection** — remove the selected range.
* **Create zoom from selection** — add a zoom to eligible screen recordings or uploaded videos.
* **Add layout from selection** — create layout sections from eligible selected ranges.
* **Copy to new clip** — add the selected content to this video as a separate clip.
* **Copy to new video** — create a separate video from the selected content.

When you add layouts to multiple ranges, Tella uses every eligible range and fits each new section around existing layouts. Creating zooms is different: every selected range must be at least one second, and the new zooms trim, split, or replace overlapping zooms so they do not overlap.

<Note>
  **Copy to new clip** and **Copy to new video** use the primary selected range. Media, text, and sound-effect overlays appear only where they overlap that range. If one is entirely outside it, it stays hidden unless you restore the cut content. Blur and highlight timing is unchanged.

  **Cut selection**, **Create zoom from selection**, and **Add layout from selection** can use every selected range.
</Note>

The Cut toolbar also includes:

* **Split** or **X** — add a split at the playhead.
* **Delete** or the **Backspace/Delete** key — remove the selected ranges or segment.
* **More actions → Show cuts / Hide cuts** — choose whether removed ranges are visible in the Cut timeline.
* **More actions → Reset all cuts** — restore all content removed with the Cut tool. Click **Undo** in the confirmation message if you want to bring the cuts back.

### Split one clip into two clips

This action creates two independent clips that you can reorder, delete, or place other clips between. It is different from adding a cut boundary in the Cut timeline.

1. Select the clip you want to split.
2. Move the playhead to the split point.
3. Open the clip's menu and choose **Split at current time**.

Each half keeps its recording, transcript, subtitle edits, zooms, and layout. Subtitles remain available immediately after the split. Press **Cmd + Z** (Mac) or **Ctrl + Z** (Windows) to undo it.

You can split anywhere at least 0.2 seconds from the clip's start or end.

### Tips

* **Zoom for precision:** Use the Cut timeline's zoom controls to inspect smaller ranges.
* **No audio:** If a clip has no audio, the Cut panel says **This clip has no audio**. You can still trim and cut it with the timeline.
* **Remove silences and filler words:** Use Tella's dedicated tools to remove pauses or filler words automatically.


### Related topics

- [Cut one or more time ranges from a clip](/docs/api-reference/clips/cut-one-or-more-time-ranges-from-a-clip.md)
- [Cut clip ranges by transcript word indices](/docs/api-reference/clips/cut-clip-ranges-by-transcript-word-indices.md)
- [Model Context Protocol (MCP)](/docs/mcp-server.md)
- [How to replace a section of your video in Tella](/docs/help/editing/replace-a-section-of-your-video.md)
- [Remove silences](/docs/help/editing/remove-silences-automatically.md)

---

## 76. Auto layouts

**URL:** https://www.tella.com/docs/help/editing/use-auto-layouts
**Raw markdown:** https://www.tella.com/docs/help/editing/use-auto-layouts.md
**Section:** `editing/use-auto-layouts`

> Generate edited layouts automatically across landscape, portrait, and square videos with optional AI-generated image B-roll.

*This feature is currently in beta. If you have questions or run into an issue, please contact support.*

Auto layouts analyzes your clip's transcript and video and produces a sequence of layouts — camera bubbles, screen-only beats, camera cutaways, side-by-side splits, TV-presenter compositions, and optional image B-roll — tuned to your chosen editing style.

### How to generate auto layouts

1. Open a clip in the editor and go to the **Layout** section.

   <img src="https://mintcdn.com/tella/Isiu-Cd8qYEzKYhq/help/images/editing/1-2.png?fit=max&auto=format&n=Isiu-Cd8qYEzKYhq&q=85&s=49b701e369dd757fe960a501f5636d92" alt="1 2.png" width="1600" height="813" data-path="help/images/editing/1-2.png" />

   <Note>On short browser windows, Tella keeps **Auto Layouts** and **Generate** visible but hides the optional preview and feedback controls to leave room for layout presets.</Note>

2. Choose your editing style. **Auto** is selected by default and picks the right style based on the content of your clip.

   * Each style changes the pacing, composition, and edit vocabulary of your video
   * Hover over a style to see a description
   * Try **Auto** the first time you generate layouts

3. Click **Generate**.

   <img src="https://mintcdn.com/tella/Isiu-Cd8qYEzKYhq/help/images/editing/3-1.png?fit=max&auto=format&n=Isiu-Cd8qYEzKYhq&q=85&s=552879f1ac7ee946d5236f9f2dec423a" alt="3 1.png" width="1600" height="815" data-path="help/images/editing/3-1.png" />

   Layouts start streaming in and are applied to your clip as they generate.

   <img src="https://mintcdn.com/tella/Isiu-Cd8qYEzKYhq/help/images/editing/3-2.png?fit=max&auto=format&n=Isiu-Cd8qYEzKYhq&q=85&s=91a9da1fd4bcfb3d509a748f4825568d" alt="3 2.png" width="1600" height="813" data-path="help/images/editing/3-2.png" />

4. Wait for the generation to complete.

5. Review the result. Give a thumbs up or thumbs down to rate it — your feedback helps tune the model.

   <img src="https://mintcdn.com/tella/Isiu-Cd8qYEzKYhq/help/images/editing/5-2.png?fit=max&auto=format&n=Isiu-Cd8qYEzKYhq&q=85&s=aac8bc23092eb0177886165985ec6b0b" alt="5 2.png" width="1600" height="808" data-path="help/images/editing/5-2.png" />

### After generation

Once auto layouts finishes, you can:

* Change the editing style and regenerate for a different approach
* Regenerate with the same style for an alternative take
* Delete individual layouts while keeping the rest
* Adjust the start and end of any layout
* Undo or redo — you're never locked in
  * Windows: `Ctrl + Z` to undo, `Ctrl + Y` to redo
  * macOS: `Cmd + Z` to undo, `Cmd + Y` to redo
* Rate the result with the thumbs up/down buttons

### Editing styles

Each style is tuned for a different kind of content and a different canvas. The styles available to auto layouts depend on your clip's recording type and canvas size.

* **Auto** — picks the most appropriate style based on what you say and show
* **Product demo** — high-energy proof + commentary; mixes screen reveals, camera cutaways, punch-ins, and B-roll for product walkthroughs, page critiques, and feature launches
* **Tutorial** — procedural, step-by-step instruction where the viewer needs to follow exact clicks, typing, and configuration
* **Presentation** — speaker-led talks, pitches, recaps, and lessons; includes a hosted **TV show** variant on landscape canvases that frames the speaker like a presenter
* **Intro & outro** — only bookends the clip with a camera-led intro and outro and leaves the middle untouched

### Image B-roll

For product demo and presentation styles, auto layouts can insert AI-generated still images as B-roll over abstract concepts, benefits, customer situations, examples, and metaphors — places where there's nothing specific on screen to inspect.

* B-roll appears as a generated still image (never video) sized to your canvas
* Placeholders show the prompt while the image is generating
* B-roll is skipped during clicks, typing, cursor work, code edits, and dense slide reading
* The **Intro & outro** style doesn't add B-roll by default

#### Turn B-roll on or off

Generated B-roll is off by default. To enable it for a generation:

1. Open the options menu next to **Generate**.
2. Under **B-roll**, toggle **Generate B-roll** on.
3. Generate or regenerate layouts.

Your preference is remembered for future generations.

### Supported recordings and canvases

Auto layouts works with:

* **Landscape (16:9)** — two-track (camera + screen), screen-only, and camera-only recordings
* **Portrait (9:16)** — two-track, screen-only, and camera-only recordings
* **Square (1:1) and round** — two-track and camera-only recordings

The available editing styles and compositions adapt to the canvas — for example, portrait clips use a presenter-forward split, and landscape presentations can use the TV-presenter framing.

### Best practices

* **Start with a clean slate** — auto layouts works best on raw, unedited recordings
* **Crop first** — if you need to crop your screen, do it before running auto layouts
* **One clip at a time** — generate layouts per clip; layouts won't generate across an entire video in one pass

### What to expect

* **Variability** — each generation can produce slightly different results; regenerate to find the version you like
* **Pacing** — overrides are used as exceptions to the base layout, so most of the clip stays on the base composition with timed accents around important moments
* **Processing time** — longer clips take longer to generate

### Limitations

* Maximum clip length: 20 minutes
* Each person can start up to 10 auto layout generations per minute in each workspace. If you see **Couldn't load Auto Layouts** after repeated attempts, wait a minute and try again
* Make all crop changes before running auto layouts — cropping afterwards affects every layout and can produce unexpected results
* After cropping, you can't update the generated layouts

### Actively improving

Auto layouts is still in beta. The team is fixing bugs, incorporating your feedback, and tuning the model continuously. Features and behavior may change as the feature evolves.


### Related topics

- [Auto-generate layouts with AI](/docs/api-reference/clips/auto-generate-layouts-with-ai.md)
- [Add media (B-roll)](/docs/help/editing/use-media.md)
- [How to edit a video](/docs/help/editing/edit-a-video.md)
- [Model Context Protocol (MCP)](/docs/mcp-server.md)
- [Product Changelog](/docs/changelog.md)

---

## 77. Borders

**URL:** https://www.tella.com/docs/help/editing/use-borders
**Raw markdown:** https://www.tella.com/docs/help/editing/use-borders.md
**Section:** `editing/use-borders`

> How to add and style borders around your camera and screen layers in Tella.

<iframe src="https://www.tella.tv/video/cm0mv0mfz000203jtbc34fl4b/embed?b=0&title=0&a=1&loop=0&t=0&muted=0&wt=0" width="100%" style={{ aspectRatio: "16/9", border: "none", borderRadius: "8px" }} allow="autoplay; fullscreen" />

<Note>This video was recorded in an older version of the editor, where borders had their own **Border** button in the toolbar. Border controls are now part of the **Style** sidebar, together with backgrounds and your logo. Follow the updated steps below.</Note>

### Using borders in Tella to enhance your videos

Borders are a fun way to add a little more style and personality to your videos. They allow you to put an attractive outline around your screen recording or camera recording, making your content stand out.

#### Accessing the borders feature

1. **Open your video** in the Tella editor.

2. Click **Style** in the toolbar (or press **B**).

3. Click the **Border style** row to open the border options. You can also press **O** to jump straight to it (as long as you're not typing in a text field).

#### Customizing border style and shape

In the **Border style** panel, you'll see two sets of options:

**Style**

* **None**: Removes any border or shadow styling from your video.

* **Subtle shadow**: Adds a soft shadow, making your video pop against the background.

* **Deep shadow**: A stronger version of the shadow effect.

* **Transparent**: Introduces a semi-transparent border for subtle separation.

* **Solid shadow**: Draws a solid black border around your video with a bold, offset black shadow. Select it, then use **Direction** to place the shadow on the left or right.

The style thumbnails preview your selected shape and show how each border or shadow will look.

**Shape**

* **Square**: Offers a more defined appearance with hard angles.

* **Rounded**: Provides a softer look with rounded edges.

* **Circle**: The most rounded option.

You can mix and match different styles and shapes to achieve the desired effect.

<Note>Tella remembers the last shape you selected and applies it to new layouts, including layouts that ask you to choose Media first.</Note>

### Applying borders and shapes across clips

By default, the border style and shape you choose apply to every clip in your video. This keeps the video's look consistent when you change either setting.

To give one clip a different look, turn on **Apply to this clip only** below **Border style** or **Shape**. These options are independent, so a clip can have its own border style while still following the video's shape, or the other way around.

Turn the option off again to make that setting follow the rest of the video. The checkbox appears only when your video has more than one clip.

### Tips and best practices

* **Experiment**: Try different combinations of shapes and styles to find what best suits your video's theme.

* **Consistency**: Leave **Apply to this clip only** off to maintain a uniform look throughout your video.

* **Enhance visual appeal**: Borders can help highlight important content and make your video more engaging.

By utilizing the border styles in Tella, you can add a unique touch to your videos, making them more visually appealing and personalized.


### Related topics

- [Add text to your video](/docs/help/editing/text-overlays.md)
- [Mac App](/docs/changelog/mac-app.md)
- [How to edit a video](/docs/help/editing/edit-a-video.md)
- [Product Changelog](/docs/changelog.md)
- [Add media (B-roll)](/docs/help/editing/use-media.md)

---

## 78. Layouts

**URL:** https://www.tella.com/docs/help/editing/use-layouts
**Raw markdown:** https://www.tella.com/docs/help/editing/use-layouts.md
**Section:** `editing/use-layouts`

> Choose, customize, split, and remove layouts to control how your camera and screen appear throughout a Tella video.

<iframe src="https://www.tella.tv/video/vid_cmsm6wsj7025h04l67zqx0ydo/embed?b=0&title=0&a=1&loop=0&t=0&muted=0&wt=0" width="100%" style={{ aspectRatio: "16/9", border: "none", borderRadius: "8px" }} allow="autoplay; fullscreen" />

### How to use layouts in Tella

Layouts are one of the most important features for customizing the look of your videos in Tella. They allow you to control how your camera feed, screen recording, or both are displayed in your final video, giving you the flexibility to emphasize different aspects of your content. This guide will explain how to use layouts, customize them, apply them across multiple clips, and when to take advantage of Multi-layouts.

#### What are layouts?

In Tella, a **layout** determines how the visual elements in your video—such as your camera feed and screen recording—are arranged. Depending on the type of clip you've recorded, you'll have different layout options available. For instance:

* **Camera-only** recordings offer layouts focused on just the camera feed.

* **Screen-only** recordings provide layouts that showcase only your screen content.

* **Screen and camera** recordings allow for a variety of layouts that combine both elements in one view.

These layout options give you control over how your viewers engage with the content. For example, you might want to prioritize your screen when showing detailed demos, or feature yourself more prominently when explaining concepts.

#### Screen and camera layout options

When you record with both screen and camera, Tella offers several layout styles:

* **Camera Bubble** — your camera appears as a small bubble over the screen recording.
* **Side-by-side 50/50** — splits the frame evenly between your screen recording and camera. In landscape videos the split is horizontal, with a **Left/Right** control under **Customize layout** for which side your camera sits on. In portrait and square videos the split is vertical, with a **Top/Bottom** control for which half your camera sits in.
* **Perspective side-by-side** — angles your camera and screen toward each other, with your camera in front where the panels meet. Choose whether your camera appears on the left or right.
* **TV Presenter** — available for landscape videos, it places your camera prominently with the screen floating alongside it. The "Full" variants fill the entire canvas with your camera while the screen floats on top, giving a broadcast-style look.
* **Screen-dominant** — the screen takes up most of the frame with a smaller camera feed.

#### Choosing a layout

To select a layout:

1\. Open your video in Tella.

2\. Click **Layout** in the sidebar. The layout picker opens with a **Presets** tab listing the available layouts for the type of clip (camera-only, screen-only, or screen and camera). If you have saved layouts, they appear under **Favorites**.

3\. Browse through the presets and select the one that best suits your needs.

The Layout panel header also includes:

* The current **canvas size**, which you can click to switch ratios.
* **Layout settings** (the sliders icon), where you can change the animation style and, for 9:16 videos, preview social safe zones.

For example, if you are recording a product demo with a screen and camera setup, you may want to choose a layout that gives equal importance to both elements, like the side-by-side layout. Alternatively, if your focus is more on the details of your screen, choose a layout where the screen is dominant and the camera feed is minimized.

#### Screen fit: Fill vs. Fit

When you select a fullscreen layout or the **Full** Camera Bubble variant, you can choose how your screen recording fits the canvas using the **screen fit** control.

* **Fill** — scales your screen recording to fill the entire canvas area. If the screen's aspect ratio differs from the canvas, the edges are cropped. This is the default and gives a clean, edge-to-edge look.

* **Fit** — scales your screen recording to fit entirely within the canvas without cropping. If the aspect ratios don't match, you'll see bars (letterboxing) around the content.

To switch between Fill and Fit:

1\. Select a clip that includes a screen recording.

2\. Open the **Layout** panel in the sidebar.

3\. Choose a fullscreen layout or the **Full** Camera Bubble variant.

4\. Open **Customize layout** and use the **Fill / Fit** toggle next to the screen fit control.

<Tip>Use **Fill** when you want a polished, full-bleed look. Use **Fit** when it's important that every pixel of your screen recording stays visible — for example, when showing code editors or dashboards with content near the edges.</Tip>

The screen fit setting persists when you change canvas size or switch between landscape, portrait, and square orientations.

<Note>
  With **Auto** canvas size, Tella hides the screen fit control on the layout that sets the canvas size because **Fill** and **Fit** look the same there. If the clip switches to another fullscreen or **Full** Camera Bubble layout later, the control remains available so you can choose **Fit** and keep the entire screen visible.
</Note>

#### Make your camera smaller (or larger)

To make yourself appear smaller in the video, shrink your camera bubble. Tella lets you resize the camera directly — you don't need to use zoom or re-record.

1\. Open your video and click **Layout** in the sidebar.

2\. Choose a **Camera Bubble** layout (your camera appears as a smaller bubble over the screen, rather than filling the frame).

3\. Open **Customize layout** and use **Camera size** to choose **S**, **M**, or **L**. Choose **S** to make yourself as small as possible.

For a size between the presets, you can also drag the corner handles of the camera on the canvas to resize it freely — this turns it into a [custom layout](/docs/help/editing/custom-layouts) that you can save to your Favorites.

<Tip>The **Camera size** control is the direct way to shrink your camera. Zoom is a separate feature for punching in on screen content during a moment — it is not how you make your camera box smaller.</Tip>

#### Position your camera bubble

For Camera Bubble layouts, you can place your camera in any of nine positions on the canvas using the **3×3 position grid**: four corners, four edges, and the center. TV Presenter layouts use a simpler left/right position control.

1\. Open **Layout** and choose a Camera Bubble layout.

2\. Open **Customize layout** and use the 3×3 grid to pick where your camera should appear.

The full grid and size selector work for landscape, portrait, and square orientations.

#### Customizing layouts

One of the most powerful aspects of Tella's Layouts feature is the ability to **customize layouts**. While Tella provides a set of preset layouts, you can move, resize, and fine-tune elements within those layouts to create something more personalized.

Here's how to customize a layout:

1\. After choosing a preset, open **Customize layout** from the sidebar to access the layout's controls (style, variants, camera position and size, screen fit, and more).

2\. Drag and adjust the position of the camera feed or screen recording on the canvas to fine-tune the composition.

3\. Use **Mirror camera** in the camera controls when you want to flip your camera horizontally. Open the **⋯** menu beside Camera or Screen to crop that source without leaving Layout.

4\. Once you've adjusted the elements, Tella will indicate that you are using a **custom layout** instead of a preset. You can save this arrangement to your **Favorites** to reuse it across videos — see [Saved layouts](/docs/help/editing/custom-layouts) for the full workflow.

Custom layouts are especially useful if you want a non-standard arrangement, such as placing your camera in a corner or resizing the screen recording to fill more of the frame.

#### Set and apply the base layout

Every clip has a **base layout**. It fills the gaps between the layout sections you add to the timeline. Click a bare gap to select the base layout, then choose a preset. The selected preset shows a **Base** badge so you know you are changing the clip's default rather than one layout section.

To use that base layout on other compatible clips:

1\. Select a base-layout gap and choose the base layout you want.
2\. Open **Customize layout**.
3\. Under **Base layout**, click **Apply to all clips**.

You can also right-click a base-layout gap and select **Apply to all clips**.

Tella applies the base layout to other clips with the same compatible recording setup. Explicit layout sections that use a different layout stay in place.

#### Work with the layout timeline

When the **Layout** panel is open, the timeline shows layout sections over the clip's audio waveform, with the transcript underneath and a time ruler on top. Each card is an explicit layout section; the gaps between cards use the base layout.

**Move around**

* Scroll to pan along the clip.
* Hold **Cmd** on Mac or **Ctrl** on Windows and scroll to zoom in and out, centered on your pointer. **Shift + scroll** over the timeline zooms too.
* Use the zoom slider next to the timeline, or press `=` and `-`.
* Hover over the waveform or transcript to preview that frame before you click.

**Select what you want to change**

* Click a section to select it.
* Drag across the timeline to select a time range. The preview follows the moving edge while the red playhead stays parked, then the playhead moves to the selection's start when you release.
* Hold **Shift** and drag to add more ranges, so you can change several places at once.
* Hold **Cmd** on Mac or **Ctrl** on Windows and click sections to select them individually, or drag to sweep across several.
* Click a word in the transcript row to select it, or drag across words to select a phrase.
* Press **Escape** to clear explicit ranges and multi-selected cards. The layout under the parked playhead can become active again immediately.

**Adjust a section**

* Drag a section to move it, or drag its edge to resize it.
* Sections snap to word boundaries, other sections, and the playhead. Hold **Option** on Mac or **Alt** on Windows while dragging to turn snapping off.
* Where two sections touch, the shared edge becomes a **seam**. Drag the seam to move the boundary between them with both sections staying joined, or hold **Option**/**Alt** and drag to pull them apart and open a gap.

When you drag a section edge or seam, the video previews that moving boundary while the red playhead stays parked.

<Tip>
  For precise timing, click a section's edge or a seam, then press the left or right arrow key. Each press moves it by one pixel at your current timeline zoom. Hold **Shift** while pressing an arrow key to move it by 10 pixels.
</Tip>

**Right-click for more**

Right-clicking gives you different options depending on what's under your pointer:

* **On a layout section** — **Customize layout**, **Split at playhead**, and **Delete layout**. If the section contains media, you also get options to trim, mute, adjust the volume of, replace, or remove it.
* **On a selected range** — **Add layout** and **Cut selection**, plus **Create zoom**, **Add blur**, or **Add highlight** when the clip is compatible. The last actions switch you to the matching tool, so you can start in the Layout timeline and finish elsewhere.
* **On a base-layout gap** — **Add layout here** (or **Add layout from selection**), **Apply to all clips**, and **Reset layouts**. **Add until end** also appears when no time range is selected.

To remove every added layout section and custom layout adjustment from the current clip, open **More actions** in the Layout toolbar and choose **Reset all layouts**. Click **Undo** in the confirmation message if you want to restore them.

#### Use multiple layouts

Multiple layouts let you add different layouts to one clip. This is useful when the visual focus should change at specific moments.

For example, you might start with a camera-only layout for an introduction, then switch to a screen-and-camera layout when you begin demonstrating something on your screen. Later, you could switch to a screen-only layout to highlight specific details.

To add a layout section:

1\. Drag across the time range you want to change, or select the matching words in the transcript.
2\. Choose a preset. Tella creates a layout card for that range.
3\. Move the card or drag its edges to fine-tune the timing.

You can also place the playhead and click **Add layout**. Without a selected range, Tella creates a short section using your last non-base layout. Hold **Cmd** on Mac or **Ctrl** on Windows to change the action to **Add until end**.

Multiple layouts are particularly effective when you want to switch the visual focus between different elements throughout a single clip.

#### Apply a layout in multiple places

You can select several timeline ranges or existing layout sections and update them together.

1. Open the **Layout** panel.
2. Select every place you want to change:
   * To select time ranges, drag across the first range. Then hold **Shift** while dragging each additional range.
   * To select existing layout sections, hold **Cmd** on Mac or **Ctrl** on Windows while clicking each section. You can also hold the same key and drag across several sections.
3. Choose a layout preset. Tella applies it to every eligible selected range and every selected section.

New sections created from eligible selected ranges stay selected as a group, so another layout pick updates the same group. Undo or redo treats the whole change as one action. If you move or resize a selected range, undo restores both its timing and the selection you started with.

<Note>Selected ranges shorter than 0.2 seconds are skipped. Other eligible ranges and selected layout sections are still updated. If nothing can be updated, regular layout presets show a warning; Media layouts don't create a section.</Note>

<Tip>To create sections with a non-base layout before choosing another preset, click **Add layout**. Tella creates one layout section for each eligible range, usually using the last non-base layout you chose.</Tip>

#### Split a layout at the playhead

You can split a layout section in two from the **Layout** toolbar, the same way **Split** works in the Cut tool.

1\. Select the layout section you want to divide.

2\. Move the playhead to the point where you want the split.

3\. Click **Split** in the toolbar, or press `X`.

The section is divided at the playhead and the new right half stays selected, so you can immediately apply a different layout to it. Split is disabled when no section is selected or when the playhead is outside the selected section.

#### Delete a layout section

Select a layout section in the timeline, then click **Delete** in the Layout toolbar or press **Delete** or **Backspace** on your keyboard. To remove several layout sections at once, hold **Cmd** on Mac or **Ctrl** on Windows while selecting them, then delete the selection.

Your video always needs a base layout, so you can't delete the base section. If you drag across the timeline to select a time range instead of selecting a layout section, Delete remains disabled and your footage stays unchanged. Open the **Cut** tool when you want to remove part of the video.

#### Copy, cut, and paste layout sections

You can reuse one or more layout sections elsewhere in your video without rebuilding them.

1. Select a layout section in the timeline. To select several sections, hold **Cmd** on Mac or **Ctrl** on Windows while clicking each one. You can also drag across a time range to include the layout sections it overlaps.
2. Press **Cmd/Ctrl + C** to copy the selection, or **Cmd/Ctrl + X** to cut it.
3. Move the playhead to where you want the copied sections to start.
4. Press **Cmd/Ctrl + V** to paste.

Tella keeps each section's duration and the spacing between selected sections. Layout styling and any media in those sections are copied too, including media framing and volume settings.

<Note>If the copied group would run past the end of the target clip, Tella moves the group earlier so it fits. If the group is longer than the clip, Tella shows a warning and does not paste it.</Note>

#### Adjust transitions between layouts

Whenever you add multiple layouts to a clip, Tella automatically inserts a **smooth transition** between them. This creates a seamless shift from one layout to another, enhancing the viewing experience.

You can customize how a selected layout starts and ends:

1\. Select a non-base layout card.
2\. Open **Customize layout**.
3\. Under **Animations**, set **Intro** and **Outro** to **Smooth** or **Hard cut**.

The first layout has no editable Intro, and the last layout has no editable Outro. Use the **⋯** menu beside Animations to **Set as default** for future layout sections, or **Apply to all** transitions in the current clip. This is separate from the base layout's **Apply to all clips** action.

For example, a smooth transition works well when switching from a camera and screen layout to a screen-only layout, while a hard cut might be more appropriate for switching between two very different sections of the video.

#### When to use one layout or multiple layouts

Deciding whether to use one layout or multiple layouts comes down to the style of your video:

* Use **single layouts** if your content stays consistent throughout the clip (e.g., a straightforward screen recording or a talking-head video).

* Use **multiple layouts** to create variety and highlight different elements within the same clip (e.g., switching between a detailed screen focus and a camera view).

For longer videos, you can also combine multiple clips, each with different layouts, to make the video more engaging while keeping your recording sessions simple.

#### Layouts on imported clips

Uploaded videos have fewer recording-layout options because Tella receives one combined video track. You can still add a second visual with a Media layout, but arrangements that independently position your recorded camera and screen require recording both tracks in Tella.

This is because Tella needs access to the separate video tracks to arrange them into custom layouts.


### Related topics

- [Model Context Protocol (MCP)](/docs/mcp-server.md)
- [Custom layouts](/docs/help/editing/custom-layouts.md)
- [Update a layout](/docs/api-reference/clips/update-a-layout.md)
- [Auto layouts](/docs/help/editing/use-auto-layouts.md)
- [Multiple layouts](/docs/help/editing/use-multi-layouts.md)

---

## 79. Add media (B-roll)

**URL:** https://www.tella.com/docs/help/editing/use-media
**Raw markdown:** https://www.tella.com/docs/help/editing/use-media.md
**Section:** `editing/use-media`

> Add image or video B-roll to a layout, then trim, crop, replace, and control its audio in the Tella editor.

Media lets you replace your screen recording with an image or video clip for part of your Tella video — what video editors call **B-roll**. Use it to cut to a product screenshot, a stock video, a diagram, or an AI-generated visual while your camera keeps you on screen.

### What you can use as media

Anything you put in the **Media** slot of a layout becomes your B-roll for that section. You have three sources:

* **Upload** — drop in an image (PNG, JPEG, WebP, GIF) or a video file (MP4, MOV, WebM, etc.) from your computer.
* **Media library** — pick from media you've uploaded or generated before. Items are organized into **Personal** (only you) and your **Workspace** library (shared with teammates).
* **Generate with AI** — describe what you want and Tella generates an image for you. You can attach a reference image to steer the look.

### Add media to a layout

Every layout section has two slots — **Screen** (the main panel) and **Camera** (the bubble) — and each slot has its own source. You can put media in either slot, so B-roll works on any clip: two-track recordings, screen-only clips, camera-only clips, and uploaded videos.

1. Open your video and click **Layout**.
2. Drag across the time range where you want the media. You can also select one or more existing layout cards.
3. Under **Presets**, find the **Media** family and choose a full-frame or two-slot arrangement.
4. Pick an item from the Media Library, upload a new image or video, or generate an image with AI.

Tella creates sections for selected ranges, updates selected cards in place, and attaches the media in one action.

#### Change a layout source manually

You can also add media from **Customize layout**:

1. Select a layout card and open **Customize layout**.
2. Open the **Screen** or **Camera** section and change its **Source** to **Media**:
   * **Screen → Media** — media fills the main panel (classic B-roll). Your camera recording, if present, stays in the bubble alongside it.
   * **Camera → Media** — media takes over the bubble while your recording in the main panel keeps playing. Use this for inset visuals like a reaction GIF, a logo, or an illustration over your demo.
3. The Media Library opens automatically. Choose, upload, or generate an item.

That section of your video now shows the media in the slot you picked, while the rest of the layout — your camera, background, borders, and so on — stays the same.

<Note>
  Each slot's **Source** is independent: **Recording**, **Media**, or **None**. You can set one slot to **None** to hide that part of the layout, but at least one slot has to be active.
</Note>

#### On camera-only or screen-only clips

The same two-slot controls apply when your clip has only one recording:

* **Camera-only clip** — set **Screen → Media** to cut to a full-frame visual with your camera tucked into a bubble, or set **Camera → Media** to keep yourself on camera with media floating beside you.
* **Screen-only or uploaded clip** — set **Screen → Media** to fully replace the screen, or **Camera → Media** to add an inset bubble of media over your screen recording.

For the most predictable result on a single-recording clip, start with a Media preset that already has the full-frame or two-slot arrangement you want. You can pick another compatible style under **Customize layout**.

### Adjust media (trim, crop, audio)

Once a clip is in a B-roll section, you can fine-tune which part of it plays, how it's framed, and how loud it is from a single **Adjust media** modal.

Open it from the timeline:

1. Right-click a layout card that uses media.
2. Pick **Trim media** to edit the source range, or **Adjust volume** to open the Audio panel at that media's volume control.

To silence video media immediately, choose **Mute audio** from the same menu. Choose **Unmute audio** to restore its sound. If both the Screen and Camera slots use media, the menu labels each action by slot.

The modal shows a live preview followed by a timeline with the full source clip.

#### Trim the inpoint and outpoint

* Drag the **start** and **end** handles on the timeline to pick the range of the source clip you want to use. The red playhead above the track tracks playback — drag it to scrub.
* Press **space** to play just the trimmed range in the preview.
* Need exact timing? Double-click the duration below the track to type a duration. You can also nudge a selected handle by 10 ms with the arrow keys, or 100 ms with **Shift + arrow**.

<Note>
  A video B-roll section can't be resized longer than its media has left to play — on the timeline, the section's edges (and the seam between two sections) stop where the media (from its trim start to the end of the clip) runs out, instead of looping to fill a longer section. Images don't have this limit since they don't loop.
</Note>

#### Crop the framing

Click the **crop** icon in the modal footer to crop the media to a tighter framing. The preview shows the cropped result, and narrow crops are letterboxed to match your video's aspect ratio. Crop and any explicitly set media volume are preserved when you split a B-roll section, so both halves keep the same framing and audio level.

#### Adjust the media's audio

Click the **volume** icon in the modal footer to open the media volume slider. This is the same control as **Media volume (this layout)** in the Audio panel — set it to zero to mute the media's own sound while keeping your voiceover.

When you're done, click **Apply** to save your changes to that section.

<Tip>
  B-roll playback continues seamlessly across a layout split. If you split a section that uses media, the second half picks up where the first half left off in the source clip instead of restarting from the beginning.
</Tip>

#### Swap the media in a section

You can pick a different clip for a section at any time — from the Media Library, a new upload, or AI generation — without deleting the section first.

Open **Customize layout**, then click the existing media row or choose **Replace media** from the card's right-click menu.

* If the replacement is **shorter** than the current section, the section shortens to match the new clip's length.
* If it's **longer**, the section keeps its current length. Open **Adjust media** afterward if you want to use more of the new clip.

### Audio during media sections

Your **microphone audio keeps playing** during a media section — swapping in media doesn't remove your voiceover. Audio from a recording can also keep playing when its video is hidden. Use the **Audio** controls when you want to mute microphone or system audio too; changing a visual source to **None** does not mute its recording audio.

If the media file has its own sound (e.g. a video clip with audio), it's **mixed in on top** of your voice. To balance or mute it:

1. Right-click the media section in the timeline.
2. Select **Adjust volume** to open the **Audio** panel at the volume control for that media.
3. Adjust **Media volume (this layout)**, or drag it to zero to fully mute the media's sound.

For a quick toggle, select **Mute audio** or **Unmute audio** directly from the media section's menu.

<Note>
  If your voiceover sounds quiet during a media section, it's usually the media's own audio competing with it — turn down **Media volume (this layout)** rather than re-recording.
</Note>

<Tip>
  You can also click directly on the empty B-roll area in the canvas to open the Media Library. If the section already has an AI prompt saved, the placeholder shows the prompt — click it to jump back to the generator and edit it.
</Tip>

### The Media Library

Selecting **Media** for an empty slot or clicking **Browse media** for a slot that already contains media opens the Media Library panel. From here you can:

* **Search** — type to filter by name across your Personal and Workspace libraries.
* **Upload** — drop files into the panel or use the upload button. You can also **paste** a copied file (⌘V / Ctrl+V) while the library is open. Each upload is added to your **Personal** library by default.
* **Move between Personal and Workspace** — drag a tile from one section to the other to share it with your workspace, or pull it back to keep it private.
* **Reorder** — drag tiles within a section to put your most-used media at the top.
* **Rename, download, or delete** — open the tile's menu (three dots) to manage existing items.

Items in your **Workspace** library are visible to everyone in your workspace and stay available across all of your videos.

### Generate media with AI

At the top of the Media Library panel, the **Generate** section lets you create an image with a prompt:

1. Describe what you want in the prompt box, e.g. "a soft pastel gradient with abstract shapes" or "a person typing on a laptop, warm lighting."

2. (Optional) Click the **photo** icon at the bottom-left of the prompt box to add a **reference image**. Tella uses it as visual inspiration. You can upload a PNG, JPEG, or WebP up to 10 MB. The selected reference image appears as a thumbnail inside the prompt composer — click the **×** to remove it. Use the **⋯** menu next to the photo icon to pick **Current image as reference** and iterate on whatever's already in the slot.

3. Click **Generate**. The new item appears as a placeholder while it's processing and turns into a real tile when it's done.

Generated media is saved to your Personal library so you can reuse it in other videos.

### Combine media with layout styles

Media works with all of Tella's layout styles, so you can stage it however you like:

* **Camera Bubble** — your media (or screen) fills the frame with the other slot as a small bubble in a corner.
* **Side-by-side** — the two slots split the frame.
* **TV Presenter** — one slot takes the spotlight with the other floating alongside.
* **Screen only** / **Camera only** — show just one slot, full-frame.

Change the style under **Customize layout** to keep the attached media where the new style supports it. Picking an ordinary preset or favorite from the main Layout picker replaces the layout card and clears its B-roll and source overrides.

### Use media across multiple sections

Because each layout section has its own sources, you can cut between camera and different B-roll throughout a clip. A common pattern:

1. Start the clip on your base layout (just you and your screen recording).
2. Add a section, set **Screen → Media**, and pick a product screenshot.
3. Add another section later in the clip — this time try **Camera → Media** for a quick inset cutaway over your screen.
4. The base layout continues between sections, so you cut back to yourself in between.

Transitions between sections work the same as for any multi-layout video — see [Multi-layouts](/docs/help/editing/use-multi-layouts) for how to adjust them.

#### Add the same media in multiple places

You can add one Media layout and media item to several timeline ranges or layout sections at once when the currently active layout section doesn't already contain media.

1. Open the **Layout** panel.
2. Select your targets:
   * Drag across one time range, then hold **Shift** while dragging each additional range.
   * Or hold **Cmd** on Mac or **Ctrl** on Windows while clicking the layout sections you want to change.
3. Choose a **Media** layout.
4. Pick an item from the Media Library or upload a new image or video.

Tella applies the layout and media to every eligible selected target in one action. Selected ranges shorter than 0.2 seconds are skipped. If every selected range is too short and no layout sections are selected, Tella doesn't create a Media section. If you choose a video that is shorter than a selected section, that section shortens to match the available media.

<Note>Canceling the Media Library or an upload that fails leaves your selected ranges and sections unchanged.</Note>

<Note>If the active section already contains media, choosing a Media layout changes the selected sections' arrangement instead of opening the Media Library for bulk replacement. Use **Browse media** to replace existing media one section at a time.</Note>

### Auto Layouts and media

[Auto Layouts](/docs/help/editing/use-auto-layouts) can add image B-roll automatically based on what you're saying. When you generate auto layouts, Tella may insert media sections with AI-generated images that match the content of your clip. You can swap, regenerate, or remove any of these the same way you'd edit any other media section.

### Tips

* **Match your aspect ratio**. Tella will fit your media to the layout's frame, but media shot or generated in the same orientation as your canvas (landscape, portrait, square) looks best.
* **Keep B-roll short**. Cutting to media for 2–5 seconds at a time keeps the pace lively.
* **Reuse media across videos**. Anything in your Personal or Workspace library is available in every video — no need to re-upload or re-generate.


### Related topics

- [Remix & reuse videos and clips](/docs/help/editing/remix-and-reuse-videos-and-clips.md)
- [Add media overlays](/docs/help/editing/media-overlays.md)
- [Add text to your video](/docs/help/editing/text-overlays.md)
- [Model Context Protocol (MCP)](/docs/mcp-server.md)
- [Adjust audio levels](/docs/help/editing/adjust-audio-levels.md)

---

## 80. Multiple layouts

**URL:** https://www.tella.com/docs/help/editing/use-multi-layouts
**Raw markdown:** https://www.tella.com/docs/help/editing/use-multi-layouts.md
**Section:** `editing/use-multi-layouts`

> Use multiple layouts within a single clip to change how content is presented over time. Covers how to hide the camera for part of the video, switch to screen-only for a section, or turn the camera off in one segment.

<iframe src="https://www.tella.tv/video/vid_cmsm6wsj7025h04l67zqx0ydo/embed?b=0&title=0&a=1&loop=0&t=0&muted=0&wt=0" width="100%" style={{ aspectRatio: "16/9", border: "none", borderRadius: "8px" }} allow="autoplay; fullscreen" />

### What are multiple layouts?

Every clip has a base layout. Multiple layouts let you add layout cards on top of that base for specific moments, so one continuous recording can move between your camera, screen, side-by-side views, and Media.

They work well when you want to:

* Start on camera, then bring in your screen for a demo.
* Hide your camera while viewers need to focus on a detail.
* Cut to an image or video without recording a separate clip.
* Punch in on your camera for emphasis.

### Add a layout for part of a clip

1. Open your video and click **Layout**.
2. Drag across the time range you want to change. You can also click or drag across words in the transcript row.
3. Choose a preset. Tella creates a layout card for the selected range.
4. Drag the card to move it, or drag either edge to adjust when it starts and ends.

The spaces between cards use the clip's base layout. Click a base-layout gap before choosing a preset when you want to change that default instead of adding another card.

<Tip>
  Hold **Shift** while dragging to select several ranges, then choose one preset to apply it to every eligible range at once.
</Tip>

### Add a layout from the playhead

Place the playhead where you want the change and click **Add layout**. Tella adds a short card using the last non-base layout you chose.

Hold **Cmd** on Mac or **Ctrl** on Windows to change the action to **Add until end**. The new card continues to the next layout card or the end of the clip.

### Adjust connected layout cards

When two cards touch, their shared edge is a **seam**. Drag the seam to move the boundary while the cards stay connected. Hold **Option** on Mac or **Alt** on Windows while dragging the seam to pull the cards apart and open a base-layout gap.

To change how a card enters or exits:

1. Select the card and open **Customize layout**.
2. Under **Animations**, set **Intro** or **Outro** to **Smooth** or **Hard cut**.

The first layout has no editable Intro, and the last layout has no editable Outro.

The seam controls timing; the Animation controls choose the transition style.

### Multiple layouts or multiple clips?

* Use **multiple layouts** when the recording should stay continuous and only its presentation changes.
* Use **multiple clips** when sections are easier to record separately or should be independently reordered, replaced, or removed.

For selection gestures, splitting, deleting, copying, pasting, and base-layout controls, see the complete [Layouts guide](/docs/help/editing/use-layouts).


### Related topics

- [Layouts](/docs/help/editing/use-layouts.md)
- [Crop screen recordings](/docs/help/editing/crop-screen-recordings.md)
- [Product Changelog](/docs/changelog.md)
- [Adjust your camera frame](/docs/help/editing/adjust-your-camera-frame.md)
- [Custom layouts](/docs/help/editing/custom-layouts.md)

---

## 81. Embed Tella videos in email

**URL:** https://www.tella.com/docs/help/embed-videos/embed-tella-videos-in-email
**Raw markdown:** https://www.tella.com/docs/help/embed-videos/embed-tella-videos-in-email.md
**Section:** `embed-videos/embed-tella-videos-in-email`

> Learn how to add animated, static, or inline video previews to emails and customize how recipients see your Tella video.

You can embed your Tella video directly in an email, so recipients see a preview of it right in their inbox instead of a bare link. Tella generates the embed content for you — no HTML knowledge needed.

### Embed a video in an email

1. Open your video in the editor.

2. Click **Share** in the top right, then click **Email**.

3. Choose an embed type:

   * **Animated** — an animated GIF preview of your video. Works in all email clients.
   * **Static** — a still image preview. Works in all email clients.
   * **Video** — an HTML5 video that plays inline. Works in **Apple Mail**, **iOS Mail**, and **Superhuman**. Other email clients show a clickable thumbnail that links to the video.

4. Customize the embed (see options below), then copy it:

   * **Copy content** — copies the rendered preview so you can paste it straight into your email compose window (Gmail, Outlook, and most other clients). Available for Animated and Static embeds.
   * **Copy code** — copies the raw HTML snippet, for email tools that accept HTML directly.

5. Paste into your email and send.

Whichever type you choose, the embed links back to your video on Tella, so recipients can always click through to watch the full video.

### Customize your embed

* **Frame start-time** — for Animated embeds and Static embeds without a custom thumbnail, choose the second of the video the preview starts from, so the thumbnail shows the right moment.

* **Show play button** — for Animated embeds and Static embeds without a custom thumbnail, overlay a play button on the thumbnail to make it obvious the image is a video.

* **Message** — add an optional text message above the video in the email.

* **Link text** — change the text of the link below the video (defaults to "Watch on Tella.tv").

### Requirements for the Video embed type

<Note>
  The Video option requires that your video has been [exported](/docs/help/sharing/share-and-download-a-video#download-your-video) at least once. If no export is available, you will see a message prompting you to export first.
</Note>

<Warning>
  For the Video embed to play, your video must be set to **Anyone with the link**, with **Gate this video** set to **Off**. Email clients and their media proxies cannot authenticate or pass an email or payment gate.
</Warning>

### Which embed type should I use?

* Sending to a broad audience or a mailing list? Use **Animated** — it grabs attention and works everywhere.
* Want a clean, lightweight email? Use **Static**.
* Know your recipient uses Apple Mail or Superhuman? Use **Video** for inline playback without leaving the inbox.

For sharing options beyond email, see [Share & download](/docs/help/sharing/share-and-download-a-video).


### Related topics

- [Share & download](/docs/help/sharing/share-and-download-a-video.md)
- [Embed Tella videos in Mintlify](/docs/help/embed-videos/embed-tella-videos-in-mintlify.md)
- [Embed Tella videos in Framer](/docs/help/sharing/embed-tella-videos-in-framer.md)
- [Embed Tella videos in Circle](/docs/help/sharing/embed-tella-videos-in-circle.md)
- [Embed Tella videos in Notion](/docs/help/sharing/embed-tella-videos-in-notion.md)

---

## 82. Embed Tella videos in Google Docs, Sheets, and Slides

**URL:** https://www.tella.com/docs/help/embed-videos/embed-tella-videos-in-google-docs-sheets-and-slides
**Raw markdown:** https://www.tella.com/docs/help/embed-videos/embed-tella-videos-in-google-docs-sheets-and-slides.md
**Section:** `embed-videos/embed-tella-videos-in-google-docs-sheets-and-slides`

> How to embed a Tella video in Google Docs, Sheets, and Slides so it plays right inside the document.

<iframe src="https://www.tella.tv/video/vid_cmkn9pajx00ks04le7y0s39lf/embed?b=0&title=0&a=1&loop=0&t=0&muted=0&wt=0" width="100%" style={{ aspectRatio: "16/9", border: "none", borderRadius: "8px" }} allow="autoplay; fullscreen" />

You can embed Tella videos directly in Google Docs, Google Sheets, and Google Slides using the Tella add-on from the Google Workspace Marketplace. This is useful when you want to add extra context to a document you are sharing, or keep video updates and explanations inline with your work.

### Install the Tella add-on

You can install the add-on from the Google Workspace Marketplace [here](https://try.tella.com/smart-chips "https://try.tella.com/smart-chips"), or from inside Google Docs.

1. Open **Google Docs**.

2. Go to **Extensions** → **Add-ons** → **Get add-ons**.

3. Search for **Tella**.

4. Click to install the add-on.

5. Grant access so Tella can embed videos in your Docs, Sheets, and Slides.

#### Embed a Tella video as a smart chip

1. Copy the link to the Tella video you want to embed.

2. Paste the link into your Google doc, sheet, or slide.

3. Press **tab** to convert the pasted link into an embedded smart chip.

Once embedded, you can hover over the smart chip to see more context, like the video thumbnail, author, and duration. You can also select the option to watch the full video on Tella.

<Note>
  Smart chips only work with `tella.tv` and `tella.video` links. If your
  workspace uses a custom domain, links copied on that domain won't convert.
  Swap the domain for `www.tella.tv` and keep the rest of the link the same
  (for example, `https://videos.yourcompany.com/video/my-video` becomes
  `https://www.tella.tv/video/my-video`), then paste that link and press
  **tab**.
</Note>

#### Where this works

This embedding flow works in:

* Google Docs

* Google Sheets

* Google Slides


### Related topics

- [Product Changelog](/docs/changelog.md)
- [Record a slideshow presentation](/docs/help/recording/record-slideshow-presentation.md)
- [Embed Tella videos in Mintlify](/docs/help/embed-videos/embed-tella-videos-in-mintlify.md)
- [Switch from Google to email and password login](/docs/help/account/switch-from-google-to-email-password-login.md)
- [How to generate a document from your Tella video](/docs/help/sharing/document-generation.md)

---

## 83. Embed Tella videos in Mintlify

**URL:** https://www.tella.com/docs/help/embed-videos/embed-tella-videos-in-mintlify
**Raw markdown:** https://www.tella.com/docs/help/embed-videos/embed-tella-videos-in-mintlify.md
**Section:** `embed-videos/embed-tella-videos-in-mintlify`

> How to embed a Tella video in your Mintlify docs with an iframe, for walkthroughs and feature explainers.

Mintlify docs are written in MDX, so you can embed Tella videos directly with an `<iframe>` tag. This is great for product walkthroughs, onboarding, and feature explainers inside your docs.

### Embed a Tella video

1. Open the Tella video you want to embed and click the **Share** icon to open the embed settings.

2. Toggle the options you want (autoplay, branding, title, etc.), then copy the embed code.

3. Open the `.mdx` file in your Mintlify docs project where you want the video to appear, and paste the iframe.

A typical embed looks like this:

```mdx theme={null}
<iframe
  src="https://www.tella.tv/video/VIDEO_ID/embed?b=0&title=0&a=1&loop=0&t=0&muted=0&wt=0"
  width="100%"
  style={{ aspectRatio: "16/9", border: "none", borderRadius: "8px" }}
  allow="autoplay; fullscreen"
  allowFullScreen
/>
```

Replace `VIDEO_ID` with the ID from your Tella share link (or paste the full embed code from Tella).

The result looks like this:

<iframe src="https://www.tella.tv/video/vid_cmkn9pajx00ks04le7y0s39lf/embed?b=0&title=0&a=1&loop=0&t=0&muted=0&wt=0" width="100%" style={{ aspectRatio: "16/9", border: "none", borderRadius: "8px" }} allow="autoplay; fullscreen" allowFullScreen />

### Tips

* Set `style={{ aspectRatio: "16/9" }}` so the iframe scales correctly on all screen sizes — using a fixed `height` will crop or letterbox the video.

* Wrap the iframe in Mintlify's `<Frame>` component if you want a caption underneath:

  ```mdx theme={null}
  <Frame caption="Watch the 2-minute overview">
    <iframe
      src="https://www.tella.tv/video/VIDEO_ID/embed?b=0&title=0&a=1&loop=0&t=0&muted=0&wt=0"
      width="100%"
      style={{ aspectRatio: "16/9", border: "none", borderRadius: "8px" }}
      allow="autoplay; fullscreen"
      allowFullScreen
    />
  </Frame>
  ```

* To fine-tune what viewers see (hide the avatar, hide the title bar, autoplay, loop, start time, etc.), tweak the toggles in Tella's embed settings — the query parameters in the iframe URL update automatically.

See [Customize embed settings](/docs/help/sharing/customize-embed-settings) for a full reference of the available embed options.


### Related topics

- [Embed Tella videos in Framer](/docs/help/sharing/embed-tella-videos-in-framer.md)
- [Embed Tella videos in email](/docs/help/embed-videos/embed-tella-videos-in-email.md)
- [Embed Tella videos in Circle](/docs/help/sharing/embed-tella-videos-in-circle.md)
- [Embed Tella videos in Notion](/docs/help/sharing/embed-tella-videos-in-notion.md)
- [Embed Tella videos in Linear](/docs/help/integrations/embed-tella-videos-in-linear.md)

---

## 84. Batch export videos

**URL:** https://www.tella.com/docs/help/export-videos/batch-export-videos
**Raw markdown:** https://www.tella.com/docs/help/export-videos/batch-export-videos.md
**Section:** `export-videos/batch-export-videos`

> Select multiple videos in your library and export them together as a zip, with a download link delivered by email.

If you need to download several videos at once, you can batch export them from your library instead of exporting each one individually. Tella renders every selected video, zips them up, and emails you a download link when it's ready.

### Export multiple videos

1. Go to your library and select the videos you want to export. Click the checkbox on each video thumbnail, or use select mode to pick several.

2. In the selection toolbar at the bottom, click **Export**.

3. In the export dialog, choose whether to **Include subtitles**.

4. Click **Export** to start.

You'll see a confirmation that the export has started. You can keep working — Tella prepares the download in the background.

<Note>
  Each video is exported as an MP4 at its own dimensions, so batches with mixed aspect ratios export correctly.
</Note>

### Get your download

When the export finishes, Tella emails you a link to a single zip file containing all of your videos. Each file inside the zip is named after its video.

The download link is available for **14 days**. If some videos couldn't be exported, the email tells you how many were left out — the rest are still included in the download.

### Good to know

* The **Export** button only appears when you can edit every selected video (you're the creator or an editor).

* You can export up to **50 videos** in a single batch. If you select more, deselect some to continue.

* Only one batch export can run at a time. If you start another while one is still in progress, Tella asks you to wait — you'll get an email when the first one is done.

* Selecting a **single** video and clicking Export opens the regular [download](/docs/help/sharing/share-and-download-a-video#download-your-video) options for that video instead, so you can pick resolution, frame rate, and speed.


### Related topics

- [Bulk select videos](/docs/help/account/bulk-select-videos.md)
- [How to batch upload multiple videos from your computer](/docs/help/faq/batch-upload.md)
- [Model Context Protocol (MCP)](/docs/mcp-server.md)
- [Start a video export](/docs/api-reference/videos/start-a-video-export.md)
- [List video exports](/docs/api-reference/videos/list-video-exports.md)

---

## 85. Change export speed (download your video sped up or slowed down)

**URL:** https://www.tella.com/docs/help/export-videos/change-export-speed
**Raw markdown:** https://www.tella.com/docs/help/export-videos/change-export-speed.md
**Section:** `export-videos/change-export-speed`

> Speed up or slow down the MP4 you download — export a faster-than-1x version of your video without editing.

You can change the export speed of your video to be slow or fast — the downloaded MP4 plays at the speed you pick, no editing required. If you're looking to create a timelapse, check out [this help guide](/docs/help/export-videos/timelapse-video "/help/export-videos/timelapse-video").

<Note>
  Changing the export speed requires a **paid plan**.
</Note>

<Tip>
  You can also change the speed of any local video with Tella's [free video speed changer](/docs/help/export-videos/change-video-speed-for-free). It does not require an account.
</Tip>

1. Open the video you'd like to speed up/slow down

2. Click on "Download"

3. Select your desired speed

4. Click "Download video"

Your video will be downloaded shortly at your desired speed.

<iframe src="https://www.tella.tv/video/cmj1aoqeg000t04jy9pmz90qo/embed?b=0&title=0&a=1&loop=0&t=0&muted=0&wt=0" width="100%" style={{ aspectRatio: "16/9", border: "none", borderRadius: "8px" }} allow="autoplay; fullscreen" />


### Related topics

- [Timelapse video](/docs/help/export-videos/timelapse-video.md)
- [Change video speed for free](/docs/help/export-videos/change-video-speed-for-free.md)
- [Share & download](/docs/help/sharing/share-and-download-a-video.md)
- [Export or download fails, errors out, or gets stuck](/docs/help/export-videos/export-or-download-fails-or-stuck.md)
- [Export clips separately](/docs/help/export-videos/export-separate-clips.md)

---

## 86. Change video speed for free

**URL:** https://www.tella.com/docs/help/export-videos/change-video-speed-for-free
**Raw markdown:** https://www.tella.com/docs/help/export-videos/change-video-speed-for-free.md
**Section:** `export-videos/change-video-speed-for-free`

> Speed up or slow down a video from 0.25× to 4× with Tella's free browser-based video speed changer.

You can use Tella's free video speed changer without an account. It runs in your browser, so your video is not uploaded to Tella.

<Card title="Open the free video speed changer" icon="gauge-high" href="https://www.tella.com/tools/video-speed-changer">
  Change a video's speed without a watermark or sign-up.
</Card>

### Change your video's speed

1. Open the [free video speed changer](https://www.tella.com/tools/video-speed-changer).
2. Drop an MP4, MOV, or WebM file into the tool, or click **Choose a video**.
3. Choose a speed from 0.25× to 4×.
4. Preview the video at the selected speed.
5. Turn on **Remove audio** if you want a silent export.
6. Click **Export**, then download the finished video.

If you change the speed or audio setting after exporting, you can export the same file again without selecting it another time.

### What to expect

* The exported video has no watermark.
* Speech keeps its natural pitch when you change the speed.
* There is no fixed file-size or duration limit, but long or high-resolution videos take more time and memory to process.
* Your browser exports an MP4 when it supports the required codecs. Otherwise, it exports a WebM file.

<Note>
  The selected speed applies to the entire video. To change the speed of only one section, edit that section separately before using the tool.
</Note>

<Warning>
  Some browsers cannot decode HEVC videos, including some iPhone recordings. If your file does not open, try the latest version of Chrome or convert it to H.264 first.
</Warning>


### Related topics

- [Change export speed (download your video sped up or slowed down)](/docs/help/export-videos/change-export-speed.md)
- [Adjust playback speed in the editor](/docs/help/editing/editor-playback-speed.md)
- [How to adjust viewer playback speed](/docs/help/sharing/adjust-viewer-playback-speed.md)
- [Use speaker notes while recording (teleprompter)](/docs/help/recording/use-speaker-notes-while-recording.md)
- [Product Changelog](/docs/changelog.md)

---

## 87. Download SRT and VTT subtitle files

**URL:** https://www.tella.com/docs/help/export-videos/download-srt-vtt-subtitles
**Raw markdown:** https://www.tella.com/docs/help/export-videos/download-srt-vtt-subtitles.md
**Section:** `export-videos/download-srt-vtt-subtitles`

> How to download your video's subtitles as an SRT or VTT file, for uploading to YouTube, LinkedIn, and elsewhere.

You can download your video's subtitles as a standalone file in either **SRT** (`.srt`) or **WebVTT** (`.vtt`) format. This is useful if you're uploading the video to another platform (like YouTube or LinkedIn) and want to attach captions, or if you need a transcript file for accessibility, translation, or post-production workflows.

### SRT vs. VTT

* **SRT (SubRip)** — the most widely supported subtitle format. Use this for YouTube, LinkedIn, most video editors, and social platforms.

* **VTT (WebVTT)** — designed for the web and HTML5 video. Use this when embedding video on a custom site or working with players that require WebVTT.

The text content is identical between the two; only the formatting differs.

### Download a subtitle file

1. Open your video in the editor.

2. In the top right, click **Share**, then click **Download**.

3. Under **Type**, select either:

   * **Subtitles only (.srt)** — download the subtitles as an SRT file.

   * **Subtitles only (.vtt)** — download the subtitles as a WebVTT file.

4. Click **Download subtitles** to save the file to your computer.

### Download subtitles alongside a video

If you'd rather get the video and the subtitles in one go, you can include an SRT file with your video download.

1. Open your video in the editor and click **Share**, then **Download**.

2. Under **Type**, choose a video format.

3. Under **Subtitles**, select **SRT file**. The video and the SRT file will be downloaded together.

You can also choose **Burned in** to render the subtitles directly into the video frames, or **None** to download the video without any subtitles.


### Related topics

- [Model Context Protocol (MCP)](/docs/mcp-server.md)
- [Download video captions](/docs/api-reference/videos/download-video-captions.md)
- [Share & download](/docs/help/sharing/share-and-download-a-video.md)
- [Product Changelog](/docs/changelog.md)
- [Export clips separately](/docs/help/export-videos/export-separate-clips.md)

---

## 88. Export or download fails, errors out, or gets stuck

**URL:** https://www.tella.com/docs/help/export-videos/export-or-download-fails-or-stuck
**Raw markdown:** https://www.tella.com/docs/help/export-videos/export-or-download-fails-or-stuck.md
**Section:** `export-videos/export-or-download-fails-or-stuck`

> My Tella export failed, the download won't finish, it's stuck at a percentage, the export errored out, the MP4 won't download, GIF export not working, render stuck preparing, download hangs and never completes.

If exporting or downloading your video isn't working, it usually falls into one of two buckets:

* **It errors out** — you see an error message, or the download fails outright.
* **It never finishes** — the progress bar gets stuck at a percentage, or the **Preparing download** window stays open and nothing happens.

Both have the same first steps. Work through them in order, then use the checklist at the bottom if you still need to contact us.

### 1. Check that your video still has content

Tella can't export a finished video if every clip has been fully cut and the timeline has no content. The export stops immediately instead of starting a download that can't finish.

Open the **Cut** tool and restore part of a clip, or choose **More actions → Reset all cuts**, then try again. If you only need the source footage, you can still [export the raw recordings](/docs/help/export-videos/export-raw-recordings).

### 2. Wait for new media to finish processing

If you recently recorded or uploaded a clip, Tella may still be preparing it for export. Wait for the upload and processing to finish, then retry the same export.

You don't need to edit the video first. Once the clip is ready, a new export attempt can continue normally.

### 3. Re-render the video, then try again

Most failed or stuck exports clear up after a fresh render. The quickest way to trigger one is to make a tiny edit:

1. Open the video in the Tella editor.
2. Make a minor edit — for example, nudge a clip left or right with your arrow keys, or change a layout.
3. Wait a moment for the video to re-render, then try exporting again.

Full steps are in [How do I re-render a video?](/docs/help/troubleshooting/rerender-video)

### 4. Try both places you can export from

There are two ways to get a file out of Tella, and if one is misbehaving the other often works:

* **Editor → Share → Download** — the full export menu with all options (size, frame rate, format, speed). See [Share & download](/docs/help/sharing/share-and-download-a-video#download-your-video).
* **View page → Download** — if [downloads are enabled](/docs/help/sharing/viewer-settings), there's a **Download** button in the top navigation of the video's view page.

If the editor export is stuck, open the view page and try the download there, or the other way around.

### 5. Do one download at a time

Starting several exports at once — or kicking off a new one before the last finishes — can make a download appear stuck. Let one download complete (or cancel it) before starting another.

<Tip>
  You don't have to keep the **Preparing download** window open. Close it and Tella keeps preparing the file; if you keep the video page open, the browser download starts automatically when the file is ready. If you're signed in and [export notifications are turned on](/docs/help/account/notification-settings#export-notifications), Tella also emails you a link. You can reopen the same download menu later to find the file.
</Tip>

### 6. Narrow down what's failing

A few quick tests tell us (and you) a lot about where the problem is:

* **Does a shorter export work?** In the editor, trim or select a short section and export just that. If a short export succeeds but the full one fails, the issue is tied to length or to something specific later in the video.
* **Does it fail on other videos too?** Try exporting a different, simpler video. If everything fails, it's more likely browser- or account-wide; if only one video fails, the problem is that video.
* **Does a different format behave differently?** If an MP4 fails, try a different size, or vice versa.

### What to send us before escalating

If you've tried the above and the export still fails or hangs, contact support via the in-app chat or [support@tella.com](mailto:support@tella.com). To skip a round of back-and-forth, please include:

* The **share link** to the video.
* The **format** you're exporting — MP4, GIF, or another option.
* The **exact error message**, or the **percentage it gets stuck at** if it's hanging instead of erroring.
* Whether you're exporting from the **editor (Share → Download)** or the **view page Download** button.
* Whether a **shorter export** of the same video also fails.
* Whether it **fails on other videos** too, or only this one.

The more of these you can answer, the faster we can pinpoint it.


### Related topics

- [Can't record on Windows? Check camera and mic permissions.](/docs/help/windows-app/cant-record-on-windows-check-camera-mic-permissions.md)
- [Get video export status](/docs/api-reference/videos/get-video-export-status.md)
- [Batch export videos](/docs/help/export-videos/batch-export-videos.md)
- [Start a video export](/docs/api-reference/videos/start-a-video-export.md)
- [List video exports](/docs/api-reference/videos/list-video-exports.md)

---

## 89. Export raw camera and screen recordings

**URL:** https://www.tella.com/docs/help/export-videos/export-raw-recordings
**Raw markdown:** https://www.tella.com/docs/help/export-videos/export-raw-recordings.md
**Section:** `export-videos/export-raw-recordings`

> Download the raw video and audio files behind your video, either as camera and screen recordings with your timeline cuts applied, or every clip untouched.

If you need the underlying footage behind your Tella video — for example to edit it in another tool — you can download the raw video and audio files instead of the finished export. **Raw recordings (with cuts)** covers your video's camera and screen tracks; the plain **Raw recordings** option covers the video and audio clips attached to your scenes.

<Note>
  Raw downloads require an active **paid plan** and aren't available during a free trial. Access depends on the video creator's workspace plan, even when an editor or viewer starts the download. Viewers can only use raw downloads if the video creator or an editor also turns on **Raw downloads** in [Viewer settings](/docs/help/sharing/viewer-settings#raw-downloads).
</Note>

### Choose a raw export option

Open **Download**, then pick one of two raw options under **Type**:

#### Raw recordings (with cuts)

* Creates a numbered folder for each scene in timeline order, such as `01 - Intro`. Each folder contains that scene's `camera.mp4`, `screen.mp4`, or both.
* Applies the cuts you made within each scene, so removed sections are trimmed out. If a scene only has one track, its folder only contains that track's file.
* Keeps each track at its original recording resolution. Different scenes can use different camera or screen resolutions, while recordings within the same scene and track must match. [Studio Voice](/docs/help/editing/studio-voice-audio-enhancement) remains applied to microphone audio when enabled.
* Removes other edits — layouts, crop, flip, frames, overlays, zooms, subtitles, background music, volume changes, transitions, watermark, and animated cursor.
* Treats an uploaded video clip as a screen recording, so it appears as `screen.mp4` in that scene's folder.

#### Raw recordings

* Exports every individual recording, uncut and unedited, one file per recording — zipped together, organized into a folder per clip. A clip that contains both camera and screen footage produces two files in its folder (for example `Camera.mp4` and `Screen.mp4`).
* Includes the video and audio clips attached to your scenes, not just your camera and screen recordings — for example an inserted video clip or a sound effect. Background music applied to the whole video from the music library is not included.
* Files usually come from the compatibility copy of your footage that Tella uses for playback, not your original camera or screen capture file, so the codec or quality may differ slightly from what you originally recorded. Videos with transparency skip compatibility conversion, but the raw export still remuxes them and chooses `.webm` only for VP8, VP9, or AV1; other codecs (like ProRes) use `.mp4`.

<Note>
  The **Raw recordings (with cuts)** export renders at 30 frames per second, even if your camera or screen was recorded at a higher frame rate. The plain **Raw recordings** export keeps the frame rate of the file Tella uses for playback. Re-encoded compatibility copies are constant and clamped between 24 and 60 frames per second, while eligible H.264 or HEVC footage may be remuxed without changing its source frame rate. Videos with transparency skip conversion and keep their original frame rate.
</Note>

### Steps

#### As the video creator or an editor

1. Open your video in the editor.
2. In the top right, click **Download**.
3. Under **Type**, choose **Raw recordings (with cuts) (.zip)** or **Raw recordings (.zip)**.
4. Click **Download**.

#### As a viewer

Raw downloads must be turned on for the video first — see the note above.

1. Open the video's view page.
2. Click **Download** in the top navigation bar.
3. Under **Type**, choose **Raw recordings (with cuts) (.zip)** or **Raw recordings (.zip)**.
4. Click **Download**.

Larger videos can take a few minutes to prepare — see [while your download is preparing](/docs/help/sharing/share-and-download-a-video#while-your-download-is-preparing).


### Related topics

- [Viewer settings](/docs/help/sharing/viewer-settings.md)
- [Export clips separately](/docs/help/export-videos/export-separate-clips.md)
- [Model Context Protocol (MCP)](/docs/mcp-server.md)
- [Product Changelog](/docs/changelog.md)
- [Share & download](/docs/help/sharing/share-and-download-a-video.md)

---

## 90. Export clips separately

**URL:** https://www.tella.com/docs/help/export-videos/export-separate-clips
**Raw markdown:** https://www.tella.com/docs/help/export-videos/export-separate-clips.md
**Section:** `export-videos/export-separate-clips`

> Download all or selected clips from a Tella video as individual edited MP4 files in a zip.

Use **Separate clips** when you want each clip in your Tella video as its own edited MP4 instead of one combined video.

### Download separate clips

1. Open your video in the Tella editor.
2. Click **Share**, then **Download**.
3. Under **File type**, choose **Separate clips (.zip)**.
4. Under **Clips**, keep **All clips** selected or choose the exact clips you want.
5. Choose the subtitle, video size, frame rate, and speed settings for the exported clips.
6. Click **Download**.

Tella prepares a zip containing one MP4 for each selected clip. Files are numbered in timeline order and use the clip names, for example `01 - Introduction.mp4`.

### What each file includes

Each MP4 is the composed, edited version of that clip, including its layouts, backgrounds, overlays, cuts, and other presentation edits. The same export settings apply to every selected clip.

<Note>Separate clips are different from [raw recordings](/docs/help/export-videos/export-raw-recordings). Raw exports download the underlying camera and screen tracks, while separate-clips exports preserve the finished look of each clip.</Note>


### Related topics

- [Record faster with quick mode](/docs/help/recording/record-faster-with-quick-mode.md)
- [FAQ](/docs/help/introduction/faq.md)
- [Change video speed for free](/docs/help/export-videos/change-video-speed-for-free.md)
- [How to use clips](/docs/help/recording/use-clips.md)
- [Model Context Protocol (MCP)](/docs/mcp-server.md)

---

## 91. Timelapse video

**URL:** https://www.tella.com/docs/help/export-videos/timelapse-video
**Raw markdown:** https://www.tella.com/docs/help/export-videos/timelapse-video.md
**Section:** `export-videos/timelapse-video`

> How to turn a Tella video into a 30-second, 1-minute, 2-minute, or 5-minute timelapse.

Turn a longer video into a short timelapse by choosing the finished duration. Tella calculates the speed needed to fit your video into that length.

<Note>
  Timelapse exports require a **paid plan**.
</Note>

1. Open the video you want to turn into a timelapse.

2. Click **Share**, then **Download**.

3. Under **Speed**, choose **Timelapse**.

4. Under **Duration**, choose **30s**, **1m**, **2m**, or **5m**. Only durations shorter than your video are shown.

5. Leave **Remove audio** on for a silent timelapse, or turn it off to keep sped-up audio.

6. Click **Download**.

Tella prepares an MP4 at the calculated speed. The available duration choices depend on how long your original video is.

<iframe src="https://www.tella.tv/video/cmiwlhyun000804le8nzvev1e/embed?b=0&title=0&a=1&loop=0&t=0&muted=0&wt=0" width="100%" style={{ aspectRatio: "16/9", border: "none", borderRadius: "8px" }} allow="autoplay; fullscreen" />


### Related topics

- [Product Changelog](/docs/changelog.md)
- [Choose what to record](/docs/help/recording/choose-what-to-record.md)
- [Change export speed (download your video sped up or slowed down)](/docs/help/export-videos/change-export-speed.md)
- [Share & download](/docs/help/sharing/share-and-download-a-video.md)
- [Glossary](/docs/help/introduction/glossary.md)

---

## 92. YouTube chapters

**URL:** https://www.tella.com/docs/help/export-videos/youtube-chapters
**Raw markdown:** https://www.tella.com/docs/help/export-videos/youtube-chapters.md
**Section:** `export-videos/youtube-chapters`

> How to copy your Tella chapters in the format YouTube turns into clickable chapter markers.

Tella lets you copy your video's chapters in a format that YouTube automatically turns into clickable chapter markers. This is useful when you download a Tella video and upload it to YouTube.

For general information on creating and editing chapters, see [Chapters](/docs/help/editing/chapters "/help/editing/chapters").

### How it works

Tella offers three copy formats for chapters: **Copy as text**, **Copy with descriptions**, and **Copy for YouTube**. To copy for YouTube, open the three-dot menu in the Chapters panel and select **Copy for YouTube**. This copies your chapters in YouTube's required format:

```
0:00 Intro
0:45 Getting started
2:30 Advanced settings
5:12 Wrap up
```

Paste this into your YouTube video's description field. YouTube will automatically create clickable chapter markers on the video progress bar.

<Note>
  YouTube requires timestamps without dashes. If you use **Copy as text** instead, the format includes dashes (`0:00 - Intro`) which works for general use but may not be recognized by YouTube.
</Note>

### Copy chapters for YouTube

1. Open your video in the Tella editor.

2. Open the video title menu in the top-left corner and select **Chapters**.

3. Click the three-dot menu and select **Copy for YouTube**.

4. Go to your YouTube video and paste the text into the **description** field.

5. Save the YouTube description. Chapter markers will appear on the progress bar.

### YouTube chapter requirements

For YouTube to recognize chapters, your description must meet these requirements:

* The first timestamp must be **0:00**. Tella handles this automatically — if your first chapter starts after 0:00, Tella adds an "Intro" chapter at the beginning when you save.

* You need at least **three chapters**.

* Each chapter must be at least **10 seconds** long.

### Timestamp format

Tella formats timestamps based on your video's length:

* Videos under one hour use **M:SS** format (e.g., `0:00`, `2:30`, `14:05`).

* Videos one hour or longer use **H:MM:SS** format (e.g., `1:02:30`).

Both formats are recognized by YouTube.

### Tips

* Keep chapter titles short and descriptive. YouTube displays them in the progress bar, so long titles get cut off.

* You can [generate chapters with AI](/docs/help/editing/chapters "/help/editing/chapters") or add them manually before copying.

* If you enable **Auto-generate chapters** in Settings > Preferences, chapters are created automatically after each recording's transcription completes.


### Related topics

- [Publish Tella videos to YouTube with an agent skill](/docs/help/integrations/tella-to-youtube-agent-skill.md)
- [Agent skills guide](/docs/help/integrations/agent-skills.md)
- [Chapters](/docs/help/editing/chapters.md)
- [Product Changelog](/docs/changelog.md)
- [Integrations](/docs/help/integrations/overview.md)

---

## 93. How to batch upload multiple videos from your computer

**URL:** https://www.tella.com/docs/help/faq/batch-upload
**Raw markdown:** https://www.tella.com/docs/help/faq/batch-upload.md
**Section:** `faq/batch-upload`

> How to upload several videos from your computer to Tella at once, instead of one at a time.

<iframe src="https://www.tella.tv/video/cmiqlrrdi002604la7go1hahp/embed?b=0&title=0&a=1&loop=0&t=0&muted=0&wt=0" width="100%" style={{ aspectRatio: "16/9", border: "none", borderRadius: "8px" }} allow="autoplay; fullscreen" />

#### Have a bunch of videos you need to upload from your computer to Tella? It takes just 3 steps.

1. Log into your Tella account

2. Click on your [Workspace Name > Settings > Migrate](https://www.tella.tv/settings/migrate "https://www.tella.tv/settings/migrate")

3. Click "Select videos to upload," then select the videos you want to upload to Tella

And you're done!

<Warning>
  *Please note that the upload time may vary depending on the number of videos you are trying to upload.*
</Warning>

### Limitations

* Uploading videos from your computer requires a **paid Tella plan**. This feature is not available during a free trial.


### Related topics

- [Upload existing videos](/docs/help/recording/upload-existing-videos.md)
- [Batch export videos](/docs/help/export-videos/batch-export-videos.md)
- [Share & download](/docs/help/sharing/share-and-download-a-video.md)
- [Can I use Tella on my phone or iPad?](/docs/help/faq/use-tella-on-mobile.md)
- [Minimum usage requirements](/docs/help/faq/usage-requirements.md)

---

## 94. Can I combine two separate recordings into one video?

**URL:** https://www.tella.com/docs/help/faq/combine-separate-recordings
**Raw markdown:** https://www.tella.com/docs/help/faq/combine-separate-recordings.md
**Section:** `faq/combine-separate-recordings`

> How to get picture-in-picture or side-by-side from separately recorded camera and screen videos. Helps when your clips don't play together, you want to play recordings side by side, or you want to combine multiple recordings into one video.

A common question: "I recorded my camera in one video and my screen in another (or uploaded a file) — can I play them at the same time, picture-in-picture or side-by-side?"

**Short answer:** layouts can only overlay tracks that were captured **in the same recording**. Separate clips always play one after another, not on top of each other. But there are good ways to get the result you want.

### How Tella combines camera and screen

When you record screen + camera together in Tella, each clip contains **two tracks** — your camera and your screen — and [layouts](/docs/help/editing/use-layouts) let you arrange them freely: picture-in-picture, side-by-side, TV presenter, and more.

A video you **upload** (or a screen-only / camera-only recording) contains a single track. Adding it to a video creates a new **clip**, and clips play sequentially on the timeline. There's no multi-track timeline for stacking one clip on top of another.

### Ways to get picture-in-picture or side-by-side

1. **Record screen and camera together** (recommended). Use the [web app](/docs/help/recording/record-a-video-using-the-web-app), [Mac app](/docs/help/recording/record-a-video-using-the-mac-app), [Windows app](/docs/help/recording/record-a-video-using-the-windows-app), or [Chrome extension](/docs/help/recording/record-a-video-using-the-chrome-extension) and turn both sources on. You can re-record any clip later — see [Re-record clips](/docs/help/recording/re-record-clips).

2. **Show the other video as Media (B-roll).** If your clip was recorded in Tella with a camera track, you can add a separately recorded video file as [Media](/docs/help/editing/use-media) in a layout. Your camera stays on screen while the media plays — including side-by-side and camera-bubble styles.

3. **Composite externally, then upload.** If both videos come from outside Tella, combine them in a tool that supports multi-track editing (or capture them together with software like OBS), then [upload the finished file](/docs/help/recording/upload-existing-videos) to trim, caption, and share it with Tella.

### What about recording a voiceover separately?

Tella doesn't support importing a standalone audio file or recording a voiceover track over an existing clip. To narrate a screen recording, record your mic at the same time as your screen — or re-record individual clips until the take is right.

<Tip>
  Want to react to or narrate an existing video? Play it on your screen while recording screen + camera in Tella — you'll capture the video, your voice, and your camera in one go.
</Tip>


### Related topics

- [Add background music to your video](/docs/help/editing/add-background-music-to-your-video.md)
- [Can I record with multiple cameras?](/docs/help/faq/multiple-cameras.md)
- [Audio and video are out of sync](/docs/help/troubleshooting/audio-and-video-out-of-sync.md)
- [How to use clips](/docs/help/recording/use-clips.md)
- [Add media (B-roll)](/docs/help/editing/use-media.md)

---

## 95. Do you have any storage or bandwidth limits?

**URL:** https://www.tella.com/docs/help/faq/do-you-have-any-storage-or-bandwidth-limits
**Raw markdown:** https://www.tella.com/docs/help/faq/do-you-have-any-storage-or-bandwidth-limits.md
**Section:** `faq/do-you-have-any-storage-or-bandwidth-limits`

> Tella has no storage or bandwidth limits on paid plans. Here are the limits that do apply, including recording length.

**Short answer:** No, we don't have any bandwidth or storage limitations. You can record unlimited videos as long as you are on a paid plan.

[What happens when my subscription ends? Read the help article here.](/docs/help/faq/what-happens-when-my-tella-subscription-ends "/help/faq/what-happens-when-my-tella-subscription-ends")

Currently, the only limitations we have are:

* A **6-hour recording limit for each clip**. You can record unlimited clips and combine them into one video.

* **A 5GB upload limit.** If you have a video you want to upload from your computer to Tella that is over 5GB, compress it first using a tool like [Handbrake](https://handbrake.fr/).


### Related topics

- [FAQ](/docs/help/introduction/faq.md)
- [Plans](/docs/help/introduction/plans.md)
- [Not enough browser storage to record](/docs/help/troubleshooting/not-enough-storage-to-record.md)
- [Browser storage isn't working](/docs/help/troubleshooting/browser-storage-not-working.md)
- [Why do I see the low disk space warning on the Mac app?](/docs/help/mac-app/mac-app-low-disk-space-warning.md)

---

## 96. Can I hide or close the Setup sidebar in the editor?

**URL:** https://www.tella.com/docs/help/faq/hide-or-close-editor-sidebar
**Raw markdown:** https://www.tella.com/docs/help/faq/hide-or-close-editor-sidebar.md
**Section:** `faq/hide-or-close-editor-sidebar`

> How the editor's left sidebar works, and why the Setup panel cannot be hidden or collapsed. Covers questions like how to collapse, minimize, or hide the setup sidebar to get more room in the editor.

The left sidebar in the Tella editor (the toolbar with **Setup**, **Cut**, **Layout**, **Zoom**, and the other tools) is always visible. There is no way to hide, close, minimize, or collapse it, on Mac, Windows, or the web. This is the same on every platform.

When you open the editor, the first panel you see is **Setup**, where you change general settings for your video like its dimensions, title, and description. Setup is a tool, not a popup, so it stays on screen until you switch to a different tool.

### You do not need to close it to keep editing

The sidebar is meant to stay open while you work. To move on from Setup, just:

* Click any other tool in the left toolbar (for example **Cut**, **Layout**, or **Background**). The panel updates to show that tool.
* Click directly on your video in the timeline or on the canvas to start making edits.

### About the keyboard shortcuts

Each tool has a shortcut key that **opens** it (for example **1** opens Setup, **C** opens Trim, **Y** opens Layouts). These keys switch between tools, they do not toggle a panel open and closed:

* Pressing **1** always opens Setup. Pressing **1** again while Setup is already open does nothing, because you are already there.
* **Escape** closes the command menu (the one you open with **⌘ + K** / **Ctrl + K**). It does not close the sidebar.

So if pressing **1**, clicking the **Setup** icon, or pressing **Escape** seems to "do nothing" to the sidebar, that is expected. The sidebar is simply always on, and the right move is to pick the tool you want or click into your video to continue.

<Tip>
  Want a way to collapse the sidebar for more room on screen? Let us know, we track feature requests like this from support.
</Tip>


### Related topics

- [Keyboard shortcuts](/docs/help/tips/keyboard-shortcuts.md)
- [Social safe zones](/docs/help/editing/social-safe-zones.md)
- [Product Changelog](/docs/changelog.md)
- [Edit video title](/docs/help/video-metadata/edit-video-title.md)
- [Change canvas size](/docs/help/editing/change-canvas-size.md)

---

## 97. How to migrate your videos from Loom to Tella

**URL:** https://www.tella.com/docs/help/faq/migrate-from-loom
**Raw markdown:** https://www.tella.com/docs/help/faq/migrate-from-loom.md
**Section:** `faq/migrate-from-loom`

> Download one Loom video, export your private library, or import Loom videos directly into Tella.

### Download a single Loom video (free, no account)

You can download any public Loom video as an MP4 without creating a Tella account. Visit the free downloader, paste the video's share link, and click **Download MP4** — no software to install.

<Card title="Free Loom Video Downloader" icon="arrow-down-to-bracket" href="https://www.tella.com/tools/loom-downloader">
  Paste a public Loom link and get a downloadable MP4 in seconds.
</Card>

##### Steps

1. Copy the share URL of any public Loom video.
2. Paste it into the downloader and click **Download MP4**.
3. Save the MP4 to your device. The download link is valid for 1 hour.

<Note>
  Only public Loom videos can be downloaded. Videos longer than 30 minutes or larger than 2 GB are not supported by the free tool. To export private videos or your full library, use Tella Transfer instead.
</Note>

### Export your full or private Loom library

Tella Transfer is a free desktop app that exports one video, a folder, or your entire Loom library. It can access private videos and Loom Spaces without making them public first.

<Card title="Download Tella Transfer" icon="desktop" href="https://www.tella.com/tools/tella-transfer">
  Available for macOS, Windows, and Linux.
</Card>

##### Steps

1. Download and open Tella Transfer.
2. Sign in to Loom in the login window on your computer.
3. Select a video, a folder, or your full library.
4. Save the videos as MP4 files or import them directly into Tella.

Your Loom credentials stay on your computer, and Tella Transfer only reads your Loom account. It doesn't rename, move, or delete anything. When you import into Tella, each Loom folder becomes a playlist.

<Tip>
  You don't need a Tella account if you only want to save MP4 files to your computer.
</Tip>

#### Troubleshooting Transfer downloads

If a Loom video fails to download ("couldn't download" error):

1. Quit Tella Transfer completely.
2. [Download and reinstall the latest version](https://www.tella.com/tools/tella-transfer#downloads).
3. Disconnect your Loom account in Transfer, then sign in again.
4. Retry with a single video to confirm downloads are working before selecting your full library.

### Import public Loom videos into Tella

<iframe src="https://www.tella.tv/video/cmioqafig000804kzdphmggsd/embed?b=0&title=0&a=1&loop=0&t=0&muted=0&wt=0" width="100%" style={{ aspectRatio: "16/9", border: "none", borderRadius: "8px" }} allow="autoplay; fullscreen" />

Migrate your videos from Loom in less than 2 minutes.

1. Log into your Loom account and set the videos you want to migrate to public. Alternatively, put all the videos you want to migrate into a public Loom folder.
2. Copy the link to the video or folder you want to migrate.
3. In Tella, go to [Workspace Name > Settings > Migrate](https://www.tella.tv/settings/migrate).
4. Paste the URL of your video or folder, then click **Import**.

All your videos will upload automatically into a new playlist called **Loom Import \[date]** in your library. This playlist is private to you, even if you run the import inside a shared workspace.

<Note>
  If you refresh or revisit the Migrate page while an import is in progress, the page picks up the in-flight import and keeps showing its progress.
</Note>

<Warning>
  Upload time may vary depending on the number of videos you are migrating.
</Warning>

<Warning>
  **Loom Spaces links aren't supported.** Links in the format `loom.com/spaces/...` are private to your Loom workspace and can't be fetched by Tella. To import videos from a Space, move or copy them to a folder in **My Library**, share that folder with a public link, then paste the `loom.com/share/folder/...` link into the Migrate page.
</Warning>

### Switching from Loom? Get 30% off

Use code **LOOM30** at checkout to get 30% off your first 12 months on any Tella plan.

<Card title="Claim the Loom switcher offer" icon="tag" href="https://refer.tella.com/migrate-from-loom">
  30% off for 12 months with code LOOM30.
</Card>


### Related topics

- [Upload existing videos](/docs/help/recording/upload-existing-videos.md)
- [How to generate a document from your Tella video](/docs/help/sharing/document-generation.md)
- [How to replace a section of your video in Tella](/docs/help/editing/replace-a-section-of-your-video.md)
- [How to change the thumbnail of your Tella video](/docs/help/video-metadata/change-thumbnail.md)
- [FAQ](/docs/help/introduction/faq.md)

---

## 98. Can I record with multiple cameras?

**URL:** https://www.tella.com/docs/help/faq/multiple-cameras
**Raw markdown:** https://www.tella.com/docs/help/faq/multiple-cameras.md
**Section:** `faq/multiple-cameras`

> Whether Tella can record with two cameras at once, what it supports today, and the workarounds available.

If you're looking to record with two webcams simultaneously, for example, one showing your face and another showing your hands or a whiteboard, here's what Tella currently supports.

#### Current camera support

Tella supports recording with **one camera at a time**, which can be combined with screen recording. You can:

* Record camera only

* Record screen only

* Record screen + camera together (picture-in-picture)

Recording from two separate webcams simultaneously is not currently supported in Tella.

#### Workarounds for multiple camera angles

##### Use virtual camera software

1. **Use a third-party app:** Apps like [OBS Studio](https://obsproject.com "https://obsproject.com") can combine multiple camera feeds into a single virtual camera output. Then select that virtual camera in Tella.

2. **Use screen recording:** Open both camera feeds in separate windows on your desktop (using Photo Booth, QuickTime, or camera software), then use Tella's screen recording to capture your entire desktop showing both feeds.

3. **iPhone as second camera:** If you're on a Mac, you can use your iPhone as a webcam via Continuity Camera. While you can only use one camera at a time in Tella, you can switch between your built-in webcam and iPhone camera between clips.

#### Use cases and recommendations

| Use Case                  | Recommended Approach                                                          |
| ------------------------- | ----------------------------------------------------------------------------- |
| Face + hands/demo         | Use screen recording showing your demo, with camera overlay showing your face |
| Switching between angles  | Record separate clips and combine in editor                                   |
| Two angles simultaneously | Use OBS or similar to combine feeds, then record in Tella                     |

#### Feature requests

If multi-camera support is important for your workflow, we'd love to hear about your use case! Reach out to our team to share your feedback.


### Related topics

- [FAQ](/docs/help/introduction/faq.md)
- [Debug camera and microphone issues](/docs/help/support/debug-camera-and-microphone-issues.md)
- [Can't record on Windows? Check camera and mic permissions.](/docs/help/windows-app/cant-record-on-windows-check-camera-mic-permissions.md)
- [Can't record on Mac? Check screen, camera, and mic permissions.](/docs/help/mac-app/cant-record-on-mac-check-screen-camera-and-mic-permissions.md)
- [Record camera only on Mac](/docs/help/recording/record-camera-only-on-mac.md)

---

## 99. Does Tella add branding or a watermark to my videos?

**URL:** https://www.tella.com/docs/help/faq/tella-branding-on-videos
**Raw markdown:** https://www.tella.com/docs/help/faq/tella-branding-on-videos.md
**Section:** `faq/tella-branding-on-videos`

> Tella never puts its logo or a watermark on your videos — exported files are always clean, and paid plans hide Tella branding on the view page too.

No. Tella never adds its own logo or watermark to your video content — on any plan.

### Exported and downloaded videos

Videos you export or download are always clean. There is no Tella logo, watermark, or outro on the video file itself, regardless of your plan.

The only logo that can appear on your video is one you add yourself — your own brand logo via the [Logo on video](/docs/help/editing/add-your-logo-to-videos) feature or your workspace's [branding settings](/docs/help/admin/customize-your-branding). That's entirely optional and fully under your control.

### Video view pages

When you share a video with a Tella link, viewers see it on a Tella-hosted view page. On all paid plans (and every Tella plan is paid — there's no [free plan](/docs/help/billing/how-the-free-trial-works)):

* The "Record your own" Tella call-to-action is hidden.
* The view page shows your workspace name instead of prominent Tella branding.
* You can replace the view-page logo with a square custom logo, including a separate dark-mode version.

On **Premium**, you can customize it further:

* Use a logo in any aspect ratio and link it to your site.
* Serve videos from your own [custom domain](/docs/help/admin/add-your-custom-domain) instead of tella.tv.
* Show your workspace favicon in the browser tab on that custom domain. Workspace favicons are not shown on the shared `tella.tv` domain.

See [Customize your branding](/docs/help/admin/customize-your-branding) for all options.

### Embedded videos

When you [embed a video](/docs/help/sharing/customize-embed-settings) on your own site, you can turn off the "Watch on Tella" link in the player to remove the remaining Tella reference from the embed.


### Related topics

- [Customize your branding](/docs/help/admin/customize-your-branding.md)
- [My video doesn’t have the sound from my computer](/docs/help/troubleshooting/my-video-doesnt-have-the-sound-from-my-computer.md)
- [Add background music to your video](/docs/help/editing/add-background-music-to-your-video.md)
- [Getting started with Tella](/docs/help/introduction/getting-started.md)
- [Can I pause my Tella subscription?](/docs/help/billing/pause-subscription.md)

---

## 100. Minimum usage requirements

**URL:** https://www.tella.com/docs/help/faq/usage-requirements
**Raw markdown:** https://www.tella.com/docs/help/faq/usage-requirements.md
**Section:** `faq/usage-requirements`

> Supported browsers, devices, and connection speeds for recording, editing, viewing, and sharing with Tella.

#### Internet connection

The minimum upload speed for reliable use of Tella is **between 2.5 and 5 Mbps**. If you don’t know what your internet connection’s upload speed is, test it [here](https://www.speedtest.net/ "https://www.speedtest.net/").

#### Web browsers

Tella works across all web browsers, including:

* **Chrome 111** *(released March 2023)* or later

* **Safari 16.4** *(released March 2023)* or later

* **Firefox 128** *(released July 2024)* or later

* **Brave** *(Chromium 111 - released March 2023)* or later

* **Arc** *(Chromium 111 - released March 2023)* or later

* **Edge**

> *Note: the list of supported browsers may change as we improve Tella and upgrade to the latest libraries. When browsers no longer support these newer versions, Tella unfortunately cannot either.*

If you have any questions about this, don't hesitate to reach out to our team.

#### Computers

You can use Tella on **Mac or Windows** (with the web browsers mentioned above). People have used Tella on Linux and Ubuntu in the past, but there were issues with accessing the screen, camera, and mic.

* **For Windows computers,** we only support Windows 10 or higher. Windows 7 or below is not supported. Our [Windows app](/docs/help/recording/record-a-video-using-the-windows-app) (Beta) is available on Windows 10 or later — see the full [Windows app system requirements](/docs/help/windows-app/windows-app-system-requirements).

* **For Mac computers,** our [Mac app](/docs/help/recording/record-a-video-using-the-mac-app) is only available for macOS Ventura — version 13.0 or later. You must upgrade your macOS version to at least Ventura to use it — see the full [Mac app system requirements](/docs/help/mac-app/mac-app-system-requirements).

#### Mobile and tablets

You can use Tella on phones and tablets to record quick videos, watch videos, browse your library, and copy share links.

Mobile recording uses quick mode automatically. The editor, multiple-clips mode, and desktop recording features are not available on mobile browsers. For editing, open Tella on a Mac or Windows computer.


### Related topics

- [Mac app system requirements](/docs/help/mac-app/mac-app-system-requirements.md)
- [Windows app system requirements](/docs/help/windows-app/windows-app-system-requirements.md)
- [FAQ](/docs/help/introduction/faq.md)
- [Can I use Tella on my phone or iPad?](/docs/help/faq/use-tella-on-mobile.md)
- [Mac App](/docs/changelog/mac-app.md)

---

## 101. Can I use Tella on my phone or iPad?

**URL:** https://www.tella.com/docs/help/faq/use-tella-on-mobile
**Raw markdown:** https://www.tella.com/docs/help/faq/use-tella-on-mobile.md
**Section:** `faq/use-tella-on-mobile`

> What works on mobile and tablets: record quick videos, view and share videos, but edit from a computer.

There's no Tella mobile app, but you can use Tella in a mobile browser to record quick videos, view videos, browse your library, and copy share links.

Editing is still desktop-only. Mobile recordings open as standalone quick-mode videos, so you won't see the editor, clip bar, preview button, or multiple-clips mode on your phone or tablet.

### What works on mobile

* **Recording quick videos** — record with your camera and microphone from a phone or tablet browser.
* **Watching videos** — share links, embeds, and playlists all play fine in mobile browsers.
* **Browsing your library** — you can log in, view your videos and playlists, and copy share links.

### Record on your phone or tablet

1. Log in to Tella from your mobile browser.

2. Tap **Record**.

3. Allow camera and microphone access when your browser asks.

4. Choose your camera and microphone, then tap the **red record** button.

5. Tap the **red** button again to stop.

Tella saves the recording as its own video and opens the view page when you're done.

<Note>
  Mobile recording uses quick mode automatically. To record multiple clips, edit your video, add zooms, or change layouts, open Tella on a computer.
</Note>

### Record your screen on mobile

Screen recording depends on what your mobile browser supports. If screen sharing is available, Tella shows a **Share screen** button in the mobile recorder.

On iPhone and iPad, screen sharing is limited by Safari. You can record another Safari tab, but leaving Safari can stop the screen share. For full phone or tablet screen demos, record from a computer:

* [iPhone demos using QuickTime](/docs/help/tips/i-phone-demos-using-quicktime)
* [iPhone demos using screen mirroring](/docs/help/tips/i-phone-demos-using-screen-mirroring)
* [iPad screen sharing](/docs/help/tips/ipad-screen-sharing)
* [Use your iPhone as a webcam](/docs/help/tips/use-your-i-phone-as-a-webcam)

### Edit mobile recordings

Mobile recordings are saved like any other Tella video. Open the video from your library on a computer and click **Edit** to trim it, add zooms, change layouts, or adjust subtitles.

You can also record with your phone's camera app, then [upload the file](/docs/help/recording/upload-existing-videos) to Tella from a computer.

<Note>
  See [Minimum usage requirements](/docs/help/faq/usage-requirements) for supported computers and browsers.
</Note>


### Related topics

- [Share your iPad screen in a Tella video](/docs/help/tips/ipad-screen-sharing.md)
- [Use your iPhone as a webcam](/docs/help/tips/use-your-i-phone-as-a-webcam.md)
- [Record a video using the web app](/docs/help/recording/record-a-video-using-the-web-app.md)
- [iPhone not connecting to Tella](/docs/help/troubleshooting/iphone-not-connecting-to-tella.md)
- [Record an iPhone demo in Tella](/docs/help/tips/i-phone-demos-using-screen-mirroring.md)

---

## 102. Can I use a virtual background behind my camera? (Green screen effect)

**URL:** https://www.tella.com/docs/help/faq/virtual-camera-background
**Raw markdown:** https://www.tella.com/docs/help/faq/virtual-camera-background.md
**Section:** `faq/virtual-camera-background`

> How to replace or blur your camera background in Tella, using a color, an image, or a green screen effect.

Yes. In the Tella web app and the Chrome extension, you can [replace your camera background](/docs/help/recording/blur-your-camera-background) with a solid color or an image (choose a preset or upload your own), or blur it so the focus stays on you. Open the background options from the background button in the recorder's camera preview.

This works entirely in-browser and does not require a real green screen — though a plain, evenly-lit background behind you still gives the cleanest edges.

#### Other options

If you're on the Mac app or want to hide your background another way, here are some alternatives:

1. For Mac users, open the camera menu using the **arrow** next to the camera button, then choose an option under **Apple Effects**. Use **Portrait** to blur your background. On macOS 15 or later, **Background** may also be available for the selected camera, letting you choose a color gradient, system wallpaper, or your own photo. If you do not see the effect you want, click **More effects…** or try another camera. [Learn more about macOS video effects on Apple's support site.](https://support.apple.com/en-me/guide/mac-help/mchlp2980/mac)

2. **Use a third-party virtual camera app.**

3. **Use a physical backdrop:** A simple solid-colored curtain or portable backdrop behind you creates a clean, professional look without any software.

4. **Use Tella's layouts strategically:** Choose layouts where your camera is smaller or positioned in a corner, making your background less prominent.


### Related topics

- [Change your camera background](/docs/help/recording/blur-your-camera-background.md)
- [FAQ](/docs/help/introduction/faq.md)
- [Backgrounds](/docs/help/editing/pick-a-background.md)
- [Can I record with multiple cameras?](/docs/help/faq/multiple-cameras.md)
- [Product Changelog](/docs/changelog.md)

---

## 103. What audio bitrate does Tella record in?

**URL:** https://www.tella.com/docs/help/faq/what-audio-bitrate-do-you-record-in
**Raw markdown:** https://www.tella.com/docs/help/faq/what-audio-bitrate-do-you-record-in.md
**Section:** `faq/what-audio-bitrate-do-you-record-in`

> Tella records audio at 128 kbps, encoded with Opus or AAC depending on your browser. Here are the full details.

**Short answer:** Tella records audio at **128 kbps**.

This is the target bitrate used for all recordings made from the Tella web app across Chrome, Safari, Firefox, Edge, and Arc. Audio is encoded with Opus (in WebM) or AAC (in MP4), depending on your browser, at a 48 kHz sample rate.

128 kbps is the target bitrate Tella uses for all web recordings. In Chrome, this is also the maximum the browser allows; other browsers may behave slightly differently.

If you have specific audio quality requirements for your workflow, reach out to our team — we'd love to hear about your use case.


### Related topics

- [Retranscribe a video](/docs/help/editing/retranscribe-a-video.md)
- [Audio and video are out of sync](/docs/help/troubleshooting/audio-and-video-out-of-sync.md)
- [How to record system audio (desktop sound) in Tella](/docs/help/troubleshooting/record-system-audio.md)
- [Choose what to record](/docs/help/recording/choose-what-to-record.md)
- [My video doesn’t have the sound from my computer](/docs/help/troubleshooting/my-video-doesnt-have-the-sound-from-my-computer.md)

---

## 104. What happens when my Tella subscription ends?

**URL:** https://www.tella.com/docs/help/faq/what-happens-when-my-tella-subscription-ends
**Raw markdown:** https://www.tella.com/docs/help/faq/what-happens-when-my-tella-subscription-ends.md
**Section:** `faq/what-happens-when-my-tella-subscription-ends`

> What you keep and what you lose when your Tella subscription ends, including access to your existing videos.

Tella is a paid product — an active subscription is required to record, edit, and export. New accounts start with a 7-day free trial; after that, you'll need a paid plan to keep using Tella.

When your subscription ends:

* **You keep access to your existing videos.** They're not deleted — you can still view and share them as before.
* **You can't record, edit, or export until you resubscribe.** Subscribe again at any time to regain full access.

See [tella.com/pricing](https://www.tella.com/pricing) for the full Pro vs Premium comparison.


### Related topics

- [How the 7-day free trial works (and is there a free plan?)](/docs/help/billing/how-the-free-trial-works.md)
- [FAQ](/docs/help/introduction/faq.md)
- [Do you have any storage or bandwidth limits?](/docs/help/faq/do-you-have-any-storage-or-bandwidth-limits.md)
- [How do I cancel my subscription?](/docs/help/billing/how-do-i-cancel-my-subscription.md)
- [Can I pause my Tella subscription?](/docs/help/billing/pause-subscription.md)

---

## 105. Actions and triggers available in Tella-Zapier integration

**URL:** https://www.tella.com/docs/help/integrations/actions-and-triggers-available-in-tella-zapier-integration
**Raw markdown:** https://www.tella.com/docs/help/integrations/actions-and-triggers-available-in-tella-zapier-integration.md
**Section:** `integrations/actions-and-triggers-available-in-tella-zapier-integration`

> The full list of triggers and actions available in Tella's Zapier integration, for building your own automations.

Through the Tella-Zapier integration, you can create triggers and actions. The following triggers and actions are currently supported:

#### Triggers

* New Playlist Created

* New Video Created

* Transcript Ready

* Video Added to a Playlist

#### Actions

* Add Video to Playlist

* Create Playlist

* Delete Video

* Update Video

* Find Playlist

* Find Video

* List Playlists

* List Videos

### Resources

* You can find Tella listed on Zapier's integrations page [here](https://zapier.com/apps/tella/integrations "https://zapier.com/apps/tella/integrations").

* You can learn how to connect Tella with Zapier [here](/docs/help/integrations/connect-tella-with-zapier "/help/integrations/connect-tella-with-zapier").


### Related topics

- [How to connect Tella and Zapier and create Zaps](/docs/help/integrations/connect-tella-with-zapier.md)
- [Automate help center article creation from Tella videos using Zapier](/docs/help/integrations/automate-help-center-article-creation-from-tella-videos-using-zapier.md)
- [Integrations](/docs/help/integrations/overview.md)
- [Automate help desk articles with Tella and Relay](/docs/help/integrations/automate-help-desk-articles-with-tella-and-relay-app.md)
- [Notion integration](/docs/help/integrations/notion-integration.md)

---

## 106. Agent skills guide

**URL:** https://www.tella.com/docs/help/integrations/agent-skills
**Raw markdown:** https://www.tella.com/docs/help/integrations/agent-skills.md
**Section:** `integrations/agent-skills`

> Install Tella's open-source agent skills and use ready-made prompts to cut, clip, zoom, source B-roll, and publish your videos with an AI agent.

Skills are ready-made workflows that teach your AI agent how to do a specific video editing job — cutting silences, clipping for social, adding zooms, sourcing B-roll — so you get a consistent result without writing a long prompt every time.

Tella's skills are open source and free. Install one, then ask for what you want in plain language.

<Card title="Browse the Skills directory" icon="wand-magic-sparkles" href="https://www.tella.com/skills" horizontal>
  See every skill, what it does, and its install command.
</Card>

### How skills and the MCP fit together

These are two different things, and most people want both:

* **Skills** work on **video files on your computer**. They run media tools like `ffmpeg` and Whisper locally. Depending on the skill and agent, selected images or video frames may be sent to your AI model provider for analysis.
* The [**Tella MCP server**](/docs/help/integrations/mcp-server) connects your agent to **your Tella workspace** — the videos you've already recorded — so it can cut, lay out, and zoom them in Tella itself.

You don't need the MCP to use a skill, and you don't need a skill to use the MCP.

### What you need

* An AI agent that supports skills. Most skills below are built and tested for **Claude Code**; several also run on Claude Cowork, Codex, or Cursor.
* The tools listed by each skill, commonly `ffmpeg` and `python3`. Platform support varies: Cut Video and Clipify lean on Apple's hardware video decoding and need a Mac. B-Roll Finder can fall back to CPU transcription, while Add Zooms, Tella to YouTube, and Slack Assets Bot aren't tied to one platform.
* Each skill's repository has its exact requirements and setup steps.

### Install a skill

Most skills install by cloning them into your agent's skills folder. For Claude Code:

```bash theme={null}
git clone https://github.com/louisedesadeleer/cut-video.git ~/.claude/skills/cut-video
```

Restart your agent, and `/cut-video` is available as a slash command. Swap the repository URL and folder name for any other skill.

<Tip>
  You don't have to memorize the slash command. Once a skill is installed, asking in plain language — "tighten up this recording" — is usually enough for the agent to pick the right one.
</Tip>

<Note>
  A few skills install differently — Tella to YouTube is a Claude Code plugin, and Slack Assets Bot needs a one-time Slack app setup. The exact command for each skill is on its page in the [Skills directory](https://www.tella.com/skills).
</Note>

### Cut Video

<Card title="Install Cut Video" icon="github" href="https://www.tella.com/skills/cut-video" horizontal>
  Install command, features, and source code.
</Card>

Tightens a long recording. It removes silences, filler words, false starts, and repeated takes, while deliberately keeping laughs and comedic pauses. A typical talking-head recording comes out 40–60% shorter.

It's more accurate than cutting from a transcript alone: it uses forced alignment to find word boundaries to within \~10–20ms, so cuts land between words instead of clipping them.

##### ⚡ Prompt it now

* *Cut the silences and ums out of this recording*
* *Tighten this video — aggressive, but keep the laughs*

<Tip>
  Pick a tone when you ask. `aggressive` is the default and matches fast social pacing; ask for `documentary` when long pauses are doing real work.
</Tip>

### Clipify

<Card title="Install Clipify" icon="github" href="https://www.tella.com/skills/clipify" horizontal>
  Install command, features, and source code.
</Card>

Turns a long video into social-ready clips. It scans the transcript for punchlines, reversals, and audio peaks, proposes candidate clips with timestamps, reframes 16:9 → 9:16, and burns word-by-word captions.

For two-person footage it can follow whoever is speaking with hard-cut pans, or stack both faces in a split screen.

##### ⚡ Prompt it now

* *Find the best moments in this podcast and clip them for TikTok*
* *Cut this into 9:16 clips with captions*

<Tip>
  If you want a particular caption look, paste a screenshot of one you like and ask it to match — it will copy the font, size, weight, color, and position.
</Tip>

### Add Zooms

<Card title="Install Add Zooms" icon="github" href="https://www.tella.com/skills/add-zooms" horizontal>
  Install command, features, and source code.
</Card>

Adds emphasis motion to a flat talking-head clip: hard-cut punch zooms on emphasised words, a ratcheting zoom that steps up through a list, and slow Ken Burns pushes on your key line. It's non-destructive and writes a new file.

##### ⚡ Prompt it now

* *Add punch zooms to this clip*
* *Add some energy to this hot-take — zoom on the emphasised words*

<Tip>
  Zooms land best when they're rationed. Long stretches at normal scale are what make each punch register, so resist asking for one on every line.
</Tip>

### B-Roll Finder

<Card title="Install B-Roll Finder" icon="github" href="https://www.tella.com/skills/b-roll-finder" horizontal>
  Install command, features, and source code.
</Card>

Sources B-roll for a talking-head video and places each cutaway on the exact word. It reads your transcript, works out what each line is about, searches trusted sources, and hands back a short list of vetted candidates.

It proposes; you pick. The final choice is a taste call, and the skill is built to narrow the options rather than decide for you.

##### ⚡ Prompt it now

* *Find B-roll for this video*
* *Source cutaways for the intro and show me the options*

<Tip>
  It works best on scripts full of proper nouns and checkable claims — products, companies, events. Abstract lines have no obviously correct footage, so it will defer to you.
</Tip>

### Slack Assets Bot

<Card title="Install Slack Assets Bot" icon="github" href="https://www.tella.com/skills/slack-assets-bot" horizontal>
  Install command, features, and source code.
</Card>

Keeps your asset library within reach. Drop files, YouTube links, or image URLs into a Slack DM and they land sorted into folders on your machine, renamed so you and your agent can find them later.

##### ⚡ Prompt it now

* *Use the reaction meme I saved yesterday in this edit*
* *Add the sound effect from my sounds folder*

<Tip>
  Screenshots with names like `CleanShot 2026-01-04` get a descriptive name automatically, so you can search your library by what's actually in the image.
</Tip>

### Tella to YouTube

<Card title="Install Tella to YouTube" icon="github" href="https://www.tella.com/skills/tella-to-youtube" horizontal>
  Install command, features, and source code.
</Card>

Takes your latest Tella recording, drafts a title and description from the transcript and chapters, and uploads it to YouTube in 4K.

##### ⚡ Prompt it now

* *Publish my latest Tella recording to YouTube*
* *Upload that demo to YouTube — draft a title from the transcript*

<Warning>
  The generated metadata defaults to a **public** upload. Ask for **unlisted** or **private** first if you want to review the video before it goes live.
</Warning>

See the [full setup guide](/docs/help/integrations/tella-to-youtube-agent-skill) for connecting your Tella API key and Google account.

### Edit your Tella videos by prompt

If you've connected the [Tella MCP server](/docs/help/integrations/mcp-server), you can edit videos already in your workspace by asking — no skill needed. Your agent can cut clips, remove silences and fillers, switch layouts, add zooms, highlights, and blurs, then export.

##### ⚡ Prompt it now

* **Clean up a recording:** *Take my latest Tella video, remove the filler words, and cut any silence longer than a second.*
* **Cut by transcript:** *Find where I fumble the intro in this video and cut it — keep the second take.*
* **Layouts:** *Switch to camera-only fullscreen when I'm talking to the viewer, and side-by-side when I'm demoing. Use a spring transition.*
* **Zooms:** *Add zooms on the parts where I'm clicking through the settings panel — nothing on the talking-head sections. Preserve any existing hand-tuned zooms.*
* **Redact:** *Blur the email address that's visible in the top-right while the dashboard is on screen.*
* **A social cut:** *Duplicate this video, keep only my best reactions, and export it as a 20-second clip with captions on.*

<Tip>
  Ask the agent to show you a thumbnail at a given moment to check its work before you export — it renders the frame with layouts and zooms applied.
</Tip>

<Note>
  MCP edits remain adjustable in the Tella editor, but some operations replace matching edit state. Automatic zoom generation replaces existing tracking zooms by default. Ask the agent to preserve existing zooms (using `replaceExisting: false`) or duplicate the video before experimenting.
</Note>

### Tips for best results

* **Be specific about the moment.** "Cut the bit where I lose my train of thought in the intro" beats "clean this up".
* **Say what to protect.** Skills cut hard by default. If a pause is a joke landing, say so.
* **Review before you publish.** Ask for the plan or a preview frame first, especially on a long recording.
* **Iterate in the same conversation.** "Too aggressive, keep more of the pauses" is faster than starting over, since the transcript and proxy are already there.
* **Combine skills.** A common chain is Cut Video → Add Zooms → Clipify: tighten the recording, give it motion, then cut it for social.

### FAQ

<AccordionGroup>
  <Accordion title="Do I need a paid Tella plan to use skills?">
    No. The skills are open source and run on your own machine — they work on any video file. You only need a Tella account for the skills and prompts that touch your Tella workspace, like Tella to YouTube or editing through the MCP.
  </Accordion>

  <Accordion title="Does my footage get uploaded anywhere?">
    Core transcription and rendering happen on your machine. Depending on the skill and agent, selected images or verification frames may be sent to your AI model provider for analysis. Skills that publish or source footage — Tella to YouTube, B-Roll Finder — also reach the internet by design.
  </Accordion>

  <Accordion title="Can I use these outside Claude Code?">
    Sometimes. A skill is a `SKILL.md` file plus a few scripts, so any agent that can read instructions and run shell commands can use one — Claude Cowork, Codex, and Cursor generally work. The install steps and slash commands in each repository assume Claude Code.
  </Accordion>

  <Accordion title="Can I change how a skill behaves?">
    Yes. Each skill's `SKILL.md` holds its defaults in plain English — pacing, zoom strength, which sources to trust. Fork the repository and edit it to match your own style.
  </Accordion>

  <Accordion title="Something went wrong or a skill isn't installing.">
    Check the skill's GitHub repository first, since setup instructions there are always current. For anything Tella-specific, contact us at [support@tella.com](mailto:support@tella.com).
  </Accordion>
</AccordionGroup>


### Related topics

- [Tella MCP Server](/docs/help/integrations/mcp-server.md)
- [Publish Tella videos to YouTube with an agent skill](/docs/help/integrations/tella-to-youtube-agent-skill.md)
- [AI onboarding](/docs/ai-onboarding.md)
- [Integrations](/docs/help/integrations/overview.md)
- [Model Context Protocol (MCP)](/docs/mcp-server.md)

---

## 107. Create and manage API keys

**URL:** https://www.tella.com/docs/help/integrations/api-keys
**Raw markdown:** https://www.tella.com/docs/help/integrations/api-keys.md
**Section:** `integrations/api-keys`

> Create, copy, and revoke the API keys that authenticate the Tella public API, MCP server, and agent skills.

An API key authenticates requests to Tella on your workspace's behalf. You need one for the [public API and webhooks](/docs/help/integrations/public-api-and-webhooks), the [Tella MCP server](/docs/help/integrations/mcp-server), and [agent skills](/docs/help/integrations/agent-skills).

To manage keys, click your avatar, go to **Settings**, then **API Keys** under **Other**.

<Note>
  Members with the Viewer role cannot open this page. Ask a workspace owner or member to create a key for you.
</Note>

### Create a key

1. Go to **Settings → API Keys**.
2. Click **Create API key**.
3. Give the key a name that says where it will be used — for example, `Production API key`. The name is only a label for you; it does not affect what the key can do.
4. Click **Create**.
5. Copy the key straight away and store it somewhere safe.

<Warning>
  The full key is shown once, at the moment you create it. Tella cannot show it to you again. If you lose it, revoke the key and create a new one.
</Warning>

### Read the key list

Each key in the table shows:

* **Name** — the label you gave it.

* **Key** — the first few characters of the key. This prefix is enough to tell keys apart, but it is not the key itself.

* **Created** — when the key was made.

* **Last used** — when a request last used it, or **Never** if nothing has used it yet.

**Last used** is the quickest way to find keys you can safely retire: anything that says **Never**, or that has not been used in months, is a good candidate to revoke.

### Revoke a key

1. Find the key in the table.
2. Click **Revoke**.
3. Confirm.

Revoking takes effect immediately, and **any application still using that key stops working**. If a script or integration breaks right after you revoke, that is why — issue a new key and update the integration with it.

### Keep keys safe

* Treat a key like a password. Anyone holding it can act on your workspace through the API.

* Do not commit keys to a repository, paste them into a prompt, or share them in chat.

* Use a separate key per integration, so you can revoke one without breaking the others.

### Use your key

For how to send the key with a request, see the [authentication guide](/docs/authentication) in the developer documentation.


### Related topics

- [Set up webhooks](/docs/help/integrations/set-up-webhooks.md)
- [AI onboarding](/docs/ai-onboarding.md)
- [Create a webhook endpoint](/docs/api-reference/webhooks/create-a-webhook-endpoint.md)
- [Authentication](/docs/authentication.md)
- [Quickstart](/docs/quickstart.md)

---

## 108. Automate help center article creation from Tella videos using Zapier

**URL:** https://www.tella.com/docs/help/integrations/automate-help-center-article-creation-from-tella-videos-using-zapier
**Raw markdown:** https://www.tella.com/docs/help/integrations/automate-help-center-article-creation-from-tella-videos-using-zapier.md
**Section:** `integrations/automate-help-center-article-creation-from-tella-videos-using-zapier`

> How to use Zapier to turn a Tella recording into a help center article automatically.

<iframe src="https://www.tella.tv/video/vid_cmjav38sb000h04jsb3f77cok/embed?b=0&title=0&a=1&loop=0&t=0&muted=0&wt=0" width="100%" style={{ aspectRatio: "16/9", border: "none", borderRadius: "8px" }} allow="autoplay; fullscreen" />

This guide walks you through setting up an automated workflow that turns Tella videos into help articles using Zapier.

### Prerequisites

* A Tella account

* A Zapier account

### Step-by-step guide

1. **Create a new Zap:**

   Log in to your Zapier account and click on "Create Zap" in the dashboard.

2. **Set up the trigger:**

   * **App:** Select "Tella".

   * **Event:** Choose "Video Added to Playlist".

   * **Account:** Connect your Tella account. If you haven't already, you'll be prompted to log in to Tella and authorize Zapier access for your organization.

   * Click "Continue" and then "Test Trigger" to ensure Zapier can retrieve data from your Tella account, such as playlist names and video IDs.

3. **Filter videos for the Workflow:**

   * Add a "Filter" step to ensure this workflow only processes videos added to specific playlists.

   * **Condition:** Set the condition to "Playlist Name" "contains" "Help Center". This ensures only videos relevant to your help center are processed.

   * Click "Continue" and "Test Filter" to confirm it works correctly.

4. **Fetch video transcript:**

   * Add another step and select "Tella" as the app.

   * **Action Event:** Choose "Find Video".

   * **Account:** Ensure your Tella account is selected.

   * **Video ID:** Use "Custom Value" and map the "Video ID" from the trigger step (Step 1).

   * Click "Continue" and "Test Step". This action retrieves detailed information about the video, including its transcript. Verify that the "transcript status" is "ready".

5. **Generate help article content with AI:**

   * Add an "Action/Event" step and choose an AI application (e.g., "Write by Zapier" or a specific AI model like Google's Gemini 2.5 Flash).

   * **AI Model:** Select your preferred AI model.

   * **Input Fields:** Map the "Transcript Text" from the "Find Video" step (Step 4) into the AI's input field.

   * **Knowledge Sources (Optional but Recommended):** To improve the AI's output and ensure it matches your brand's tone, you can add existing help articles as knowledge sources. For example, copy the text from a relevant article on [tella.com/docs](https://tella.com/docs) and add it here.

   * **Prompt:** Customize the prompt for the AI. You can instruct it to generate an "Article Body" based on the provided transcript and knowledge sources. Utilize features like "Improve prompt" and "Generate Preview" to refine the output.

6. **Implement human review:**

   * Add a "Human in the Loop" step, such as "Request Approval".

   * **Instructions:** Write clear instructions for the reviewer, e.g., "Please review the following help article."

   * **Fields:** Include the "Article Title" and "Article Body" generated by the AI step.

   * **Approve/Decline Labels:** Define labels like "Approved" and "Declined".

   * **On Decline:** Configure the workflow to "Stop the run" if the article is declined.

   * **Notification:** Set up a notification to alert the reviewer. For instance, use Slack to send a message.

     * **App:** Select "Slack".

     * **Event:** Choose "Send Channel Message" or "Send Direct Message".

     * **Account:** Connect your Slack account.

     * **Message Content:** Map the "Article Title" and "Article Body" from the AI step to the Slack message.

   * Click "Test and Send" to verify the notification.

7. **Publish to your help center:**

   * This step involves sending the approved article to your help center platform (e.g., Zendesk, Intercom, or a custom solution).

   * If your help center platform is not directly integrated with Zapier, you may need to configure a custom HTTP request to send the data to your help center via API.

8. **Publish and test your Zap:**

   * Once all steps are configured, click "Publish" to activate your Zap.

   * To test, add a video to a playlist in Tella that contains "Help Center" in its name.

   * Check your Zapier "Run History" to monitor the workflow's execution.

   * Verify that you receive the review notification (e.g., in Slack).

   * Click the approve or decline button. If approved, and the help center integration is set up, the article will be published.


### Related topics

- [Automate help desk articles with Tella and Relay](/docs/help/integrations/automate-help-desk-articles-with-tella-and-relay-app.md)
- [How to connect Tella and Zapier and create Zaps](/docs/help/integrations/connect-tella-with-zapier.md)
- [How to hide video creation date](/docs/help/sharing/hide-video-creation-date.md)
- [Record a video using the web app](/docs/help/recording/record-a-video-using-the-web-app.md)
- [Actions and triggers available in Tella-Zapier integration](/docs/help/integrations/actions-and-triggers-available-in-tella-zapier-integration.md)

---

## 109. Automate help desk articles with Tella and Relay

**URL:** https://www.tella.com/docs/help/integrations/automate-help-desk-articles-with-tella-and-relay-app
**Raw markdown:** https://www.tella.com/docs/help/integrations/automate-help-desk-articles-with-tella-and-relay-app.md
**Section:** `integrations/automate-help-desk-articles-with-tella-and-relay-app`

> How to use Relay to turn Tella recordings into help desk articles automatically.

<iframe src="https://www.tella.tv/video/vid_cmjubkfdo007o04jv8htwa1z2/embed?b=0&title=0&a=1&loop=0&t=0&muted=0&wt=0" width="100%" style={{ aspectRatio: "16/9", border: "none", borderRadius: "8px" }} allow="autoplay; fullscreen" />

In this guide, you’ll learn how to build a Relay app workflow that uses videos recorded with Tella to instantly draft help desk articles. This is the same approach we use at Tella: **when we add a new video to a help center playlist, a workflow uses the video transcript to write a draft help article, creates that draft in Plain, and then notifies a teammate in Slack to review before publishing.**

### What you’ll build

You will create a Relay workflow that:

1. Triggers when a video is added to a Tella playlist

2. Checks whether the playlist is intended for help center content

3. Uses an AI step to write a help article from the video transcript

4. Drafts the article in Plain using Plain's API

5. Sends a Slack message so you can review the draft before it is published

### Step 1: Create the trigger in Relay app

1. Create a new workflow in Relay app.

2. Select an instant trigger.

3. Choose the Tella trigger **video added to playlist**.

This trigger runs every time a video is added to any playlist.

### Step 2: Add a path or filter for help center playlists

Because the trigger fires for every playlist, you’ll want to ensure the workflow only runs for help center videos. In our case, the videos that go on our help center are placed in a playlist containing "Help Center."

Set up a conditional path such as:

* Continue only if the **video playlist name** contains **help center**.

If the playlist name does not contain “help center”, the workflow should stop (or take a different path).

### Step 3: Write the help article with AI using the transcript

1. Add an AI step (we're using GPT 5.2).

2. Provide instructions for the article format and content.

3. Pass the **video transcript** into the AI step so the article is written based on what is said in the video.

In our workflow, we prompt the AI to write a help center article based on the video name and transcript. We also include additional guidance so the output matches what we need for the next step (creating the article via Plain's API).

### Step 4: Draft the article in Plain using Plain's API

1. Add a step that calls Plain’s API.

2. Use the AI output as the content for the help article.

3. Create the article as a **draft** so it can be reviewed before publishing.

This step creates the help article inside Plain automatically, without manual copying and pasting.

### Step 5: Send a Slack notification to review the draft

1. Add a Slack step after the draft is created.

2. Send a message to yourself or your team to let them know a new AI-drafted article is ready for review.

This final step keeps a human in the loop, so you can quickly review and publish the article when it looks good.


### Related topics

- [Automate help center article creation from Tella videos using Zapier](/docs/help/integrations/automate-help-center-article-creation-from-tella-videos-using-zapier.md)
- [How to record system audio (desktop sound) in Tella](/docs/help/troubleshooting/record-system-audio.md)
- [Intercom integration](/docs/help/integrations/intercom-integration.md)
- [Integrations](/docs/help/integrations/overview.md)
- [How to connect Tella and Zapier and create Zaps](/docs/help/integrations/connect-tella-with-zapier.md)

---

## 110. How to connect Tella and Zapier and create Zaps

**URL:** https://www.tella.com/docs/help/integrations/connect-tella-with-zapier
**Raw markdown:** https://www.tella.com/docs/help/integrations/connect-tella-with-zapier.md
**Section:** `integrations/connect-tella-with-zapier`

> How to connect Tella to Zapier and build your first Zap, step by step.

<iframe src="https://www.tella.tv/video/vid_cmjhe7jpl000504l1b0ithkdt/embed?b=0&title=0&a=1&loop=0&t=0&muted=0&wt=0" width="100%" style={{ aspectRatio: "16/9", border: "none", borderRadius: "8px" }} allow="autoplay; fullscreen" />

Connecting Tella to Zapier allows you to automate various workflows between Tella and other software. This guide walks you through authenticating your Tella account with Zapier.

### Why authenticate Tella with Zapier?

Authenticating Tella with Zapier enables you to:

* Automate tasks and data transfer between Tella and other apps.

* Create custom workflows tailored to your needs.

* Leverage the extensive integration capabilities of Zapier.

### Step-by-step instructions to authenticate

Follow these steps to connect your Tella account to Zapier:

1. **Start a New Zap:**

   * Log in to your Zapier account.

   * Click on the "Create" button to begin creating a new Zap.

2. **Select Tella as Your Trigger App:**

   * In the Zap editor, click on the "Trigger" section.

   * Search for "Tella" in the app search bar and select it from the list.

3. **Connect Your Tella Account:**

   * Under the "Account" section for the trigger, click on "Connect new account."

   * You will be prompted to log in to your Tella account. If you have multiple Tella accounts connected, you may need to select the specific workspace you wish to use.

   * Follow the on-screen prompts to authorize Zapier to access your Tella account.

   * Once authentication succeeds, Zapier redirects you back to the Zap editor.

4. **Build Your Workflow:**

   * With your Tella account connected, you can now configure the trigger event.

   * Set up the action for your Zap in another app, using the triggers and data from Tella.

### More resources

For more detailed information on specific use cases and advanced configurations, please explore the Tella Help Center for additional guides and examples.

You can also find Tella listed on Zapier's integrations page [here](https://zapier.com/apps/tella/integrations "https://zapier.com/apps/tella/integrations").


### Related topics

- [Actions and triggers available in Tella-Zapier integration](/docs/help/integrations/actions-and-triggers-available-in-tella-zapier-integration.md)
- [Automate help center article creation from Tella videos using Zapier](/docs/help/integrations/automate-help-center-article-creation-from-tella-videos-using-zapier.md)
- [Welcome to Tella](/docs/help/introduction/welcome.md)
- [Integrations](/docs/help/integrations/overview.md)
- [AI onboarding](/docs/ai-onboarding.md)

---

## 111. Embed Tella videos in Linear

**URL:** https://www.tella.com/docs/help/integrations/embed-tella-videos-in-linear
**Raw markdown:** https://www.tella.com/docs/help/integrations/embed-tella-videos-in-linear.md
**Section:** `integrations/embed-tella-videos-in-linear`

> Tella links unfurl automatically in Linear issues, comments, and documents. Here is how it works.

Tella videos now automatically embed in Linear, making it easy to share screen recordings, walkthroughs, and video updates directly in your Linear issues and documents.

### How it works

When you paste a Tella video link into a Linear issue description, comment, or document, you are given the option to embed the video and then it becomes playable inline. No extra steps required - just paste and go.

### Adding a Tella video to Linear

1. Copy the share link from your Tella video

2. Paste it into any of these locations in Linear, then select embed:

   * Issue descriptions

   * Issue comments

   * Project documents

3. The video will automatically embed and display a preview

<iframe src="https://www.tella.tv/video/vid_cmk3tkf0x013z04ky42ioeop8/embed?b=0&title=0&a=1&loop=0&t=0&muted=0&wt=0" width="100%" style={{ aspectRatio: "16/9", border: "none", borderRadius: "8px" }} allow="autoplay; fullscreen" />

### Use cases

Here are some ways you can use this integration:

* **Bug reports**: Record your screen with Tella to show exactly what's happening, then drop the link into the issue. Developers can watch the video without leaving Linear.

* **Feature demos**: Share quick walkthroughs of new functionality with your team by embedding videos in project documents or milestone updates.

* **Design reviews**: Walk through mockups or prototypes with voiceover, making async feedback more personal and clear.

* **Standups and updates**: Record brief video updates and embed them in relevant issues to keep everyone in the loop.

You can find Tella on Linear's integration library [here](https://linear.app/integrations/tella "https://linear.app/integrations/tella").


### Related topics

- [Linear integration](/docs/help/integrations/linear-integration.md)
- [Embed Tella videos in Mintlify](/docs/help/embed-videos/embed-tella-videos-in-mintlify.md)
- [Embed Tella videos in Framer](/docs/help/sharing/embed-tella-videos-in-framer.md)
- [Embed Tella videos in email](/docs/help/embed-videos/embed-tella-videos-in-email.md)
- [Embed Tella videos in Circle](/docs/help/sharing/embed-tella-videos-in-circle.md)

---

## 112. Intercom integration

**URL:** https://www.tella.com/docs/help/integrations/intercom-integration
**Raw markdown:** https://www.tella.com/docs/help/integrations/intercom-integration.md
**Section:** `integrations/intercom-integration`

> How to embed Tella videos in your Intercom Help Center articles to walk customers through features and fixes.

Embed Tella videos directly in your Intercom Help Center articles. Walk customers through features, troubleshoot issues, or onboard new users with rich video content — right where they're already looking for help.

<iframe src="https://www.tella.tv/video/embed-tella-videos-in-intercom-1s4s/embed?b=0&title=0&a=1&loop=0&t=0&muted=0&wt=0" width="100%" style={{ aspectRatio: "16/9", border: "none", borderRadius: "12px" }} allow="autoplay; fullscreen" loading="lazy" />

### Embed a Tella video in Intercom

1. Open the video you want to embed in Tella and click **Share**
2. Go to the **Embed** tab and copy the embed code
3. In Intercom, open the Help Center article you want to add the video to
4. Click the **+** button in the article editor and select **HTML**
5. Paste the Tella embed code and save the article

Your video will appear inline in the article, and visitors can watch it without leaving your Help Center.

### Tips

* **Size the embed**: You can adjust the `width` and `height` in the embed code to fit your article layout
* **Hide the title**: Toggle off the title in Tella's embed settings for a cleaner look
* **Track views**: Video views from your Intercom Help Center are tracked in Tella's analytics just like any other embed


### Related topics

- [Product Changelog](/docs/changelog.md)
- [Integrations](/docs/help/integrations/overview.md)
- [Notion integration](/docs/help/integrations/notion-integration.md)
- [Linear integration](/docs/help/integrations/linear-integration.md)
- [Slack integration](/docs/help/integrations/slack-integration.md)

---

## 113. Linear integration

**URL:** https://www.tella.com/docs/help/integrations/linear-integration
**Raw markdown:** https://www.tella.com/docs/help/integrations/linear-integration.md
**Section:** `integrations/linear-integration`

> How to turn a Tella recording into a Linear issue in seconds, complete with an AI generated summary.

Tella's Linear integration lets you turn Tella recordings into Linear issues in seconds. Record a bug, generate an AI summary, and file it directly to Linear - ready for an agent or teammate to pick up.

### What you can do

* **Create Linear issues from AI-generated documents**: Record a video, generate a summary with Tella's AI, and create a Linear issue with one click. The video link is automatically included in the issue description.

* **File bug reports instantly**: Use the bug report flow to record a bug, let AI generate a structured report, and push it straight to Linear.

* **Set a default team**: Choose a default Linear team so issues are created without extra steps.

* **Embed Tella videos in Linear**: Paste any Tella video link into Linear issues, comments, or documents and it embeds automatically. [Learn more](/docs/help/integrations/embed-tella-videos-in-linear "/help/integrations/embed-tella-videos-in-linear").

### Connect your Linear account

1. Go to **Settings → Integrations** in Tella

2. Find **Linear** and click **Connect**

3. Authorize Tella in the popup window

4. Once connected, you'll see a "Connected" badge and can select a default team

### Create a Linear issue from a video

1. Open a Tella video and use **AI Ask** to generate a document (bug report, summary, meeting notes, etc.)

2. In the generated document modal, click **Create Linear issue**

3. Select a team if you haven't set a default

4. The issue is created with the document content and a link to your video

5. Click the link to open the issue in Linear

### Bug report flow

1. Record a video of the bug you want to report

2. Click **Bug Report** in the AI suggestions

3. Tella generates a structured bug report from your recording

4. The report is filed as a Linear issue automatically, with the video embedded for context

### Set a default team

To skip team selection each time you create an issue:

1. Go to **Settings → Integrations**

2. Under **Linear**, use the **Default team** dropdown to pick your team

You can change or remove this at any time.

### Disconnect Linear

To disconnect your Linear account, go to **Settings → Integrations** and click **Disconnect** next to Linear.


### Related topics

- [Product Changelog](/docs/changelog.md)
- [How to generate a document from your Tella video](/docs/help/sharing/document-generation.md)
- [Integrations](/docs/help/integrations/overview.md)
- [Embed Tella videos in Linear](/docs/help/integrations/embed-tella-videos-in-linear.md)
- [Welcome to Tella](/docs/help/introduction/welcome.md)

---

## 114. Tella MCP Server

**URL:** https://www.tella.com/docs/help/integrations/mcp-server
**Raw markdown:** https://www.tella.com/docs/help/integrations/mcp-server.md
**Section:** `integrations/mcp-server`

> Connect AI assistants like Claude to your Tella workspace with the Tella MCP server. Fix MCP authentication problems: OAuth login loop, mcp-remote stuck reconnecting, callback never completes, stale credentials, can't connect to Tella MCP, reset MCP login.

Tella offers an MCP (Model Context Protocol) server that lets you connect AI assistants like Claude directly to your Tella workspace.

### What can you do with the Tella MCP server?

Once connected, AI assistants can:

* Search videos by title or transcript, and access clips, metadata, captions, thumbnails, and chapters.
* Upload media and create or edit videos, including cuts, layouts, zooms, backgrounds, overlays, sound effects, and Studio Sound.
* Organize videos with tags, playlists, and playlist groups.
* Start exports, manage webhooks, and update sharing or presentation settings.

### Getting started

For full setup instructions, configuration options, and available commands, see our MCP documentation:

[**tella.com/docs/mcp-server**](https://tella.com/docs/mcp-server)

You can also pick up a skill from the [Tella Skills directory](https://www.tella.com/skills) — open-source, ready-made workflows, built and tested for Claude Code, that teach your AI agent how to edit videos on local files and publish your latest Tella recording to YouTube. Our [agent skills guide](/docs/help/integrations/agent-skills) walks through installing each one, with example prompts.

### Troubleshooting authentication

Connecting to the Tella MCP server runs an OAuth sign-in flow in your browser. When that flow gets stuck — the login never finishes, the AI client keeps reconnecting, or it worked before and suddenly stopped — it's almost always one of the two issues below.

#### OAuth / callback loop

If clients like Claude Desktop connect through [`mcp-remote`](https://www.npmjs.com/package/mcp-remote), authorizing opens a browser tab that hands a code back to a local callback. The connection hangs in a loop when that callback can't complete.

Try these in order:

<Steps>
  <Step title="Finish the sign-in in your browser">
    When the AI client starts, a browser tab should open asking you to authorize Tella. Complete that sign-in fully and wait for the "you can close this tab" confirmation before switching back. If no tab opened, your client may have suppressed it — check the client's logs for an authorization URL and open it manually.
  </Step>

  <Step title="Make sure the local callback isn't blocked">
    The browser has to redirect back to a local callback URL on your machine. A VPN, proxy, or another process already using the callback port can break the handoff, leaving the client stuck reconnecting. Quit any other AI client that might be running the same MCP connection, then try again.
  </Step>

  <Step title="Fully restart the AI client">
    Quit the client completely (not just close the window) and reopen it so it starts a fresh connection rather than reusing a half-open one.
  </Step>

  <Step title="Authenticate the mcp-remote wrapper once from a terminal">
    If your client uses `mcp-remote` and restarts it before browser sign-in finishes, run `npx mcp-remote https://api.tella.com/mcp` in a terminal, complete the sign-in, wait for the confirmation page, then stop the command with Ctrl+C. The wrapper caches credentials in `~/.mcp-auth` for the next connection. Codex supports Tella's HTTP endpoint directly and does not need this workaround; follow the current command in the [MCP setup documentation](https://tella.com/docs/mcp-server).
  </Step>
</Steps>

#### Reset stale credentials

If a client connected through `mcp-remote` used to work and is now stuck — for example after changing your password, switching workspaces, or a token expiring — the wrapper's cached credentials may need to be cleared so the next connection re-runs the full sign-in.

The `mcp-remote` credential cache lives in your home directory at `~/.mcp-auth`. Delete that folder — for example, run `rm -rf ~/.mcp-auth` in a terminal, or remove it in your file manager — to force a clean re-authentication on the next connection. Do this only for connections that use the wrapper; native HTTP clients manage credentials themselves.

<Note>
  `~/.mcp-auth` is in your **home** directory (the `~` matters). It is not `/.mcp-auth` at the filesystem root.
</Note>

After clearing the cache, fully restart your AI client and complete the browser sign-in again.

### What is MCP?

Model Context Protocol is an open standard that allows AI assistants to securely connect to external tools and data sources. It was created by Anthropic and is supported by Claude and other AI applications.


### Related topics

- [AI onboarding](/docs/ai-onboarding.md)
- [Model Context Protocol (MCP)](/docs/mcp-server.md)
- [Agent skills guide](/docs/help/integrations/agent-skills.md)
- [Create and manage API keys](/docs/help/integrations/api-keys.md)
- [Notification settings](/docs/help/account/notification-settings.md)

---

## 115. Notion integration

**URL:** https://www.tella.com/docs/help/integrations/notion-integration
**Raw markdown:** https://www.tella.com/docs/help/integrations/notion-integration.md
**Section:** `integrations/notion-integration`

> How to connect Notion to Tella and save AI generated documents from your videos straight into your workspace.

Tella integrates with Notion through Document Generation. Record a video and use AI to create a document from it, then save it directly to your Notion workspace as a new page - no copying and pasting required.

### Connect Notion

1. Go to **Settings** → **Integrations**.

2. Find the **Notion** card and click **Connect**.

3. A new tab will open asking you to authorize Tella in your Notion workspace. Select the pages you want Tella to access, then click **Allow access**.

4. Once authorized, the Notion card will show a green **Connected** badge.

To disconnect, return to **Settings** → **Integrations** and click **Disconnect** on the Notion card.

### Save a document to Notion

1. Open a video that has a transcript.

2. Go to the **Ask** tab.

3. Type a prompt in the **Document generation** panel (for example, "Write a summary of this video" or "Create meeting notes"), or click one of the suggested prompts.

4. Once the AI generates the document, click the **Create…** dropdown button.

5. Select **Save to Notion**.

Tella will create a new page in your Notion workspace. A toast notification will appear with a link to the page. The page also opens in a new tab automatically.

### What gets created in Notion

The Notion page includes:

* An **embed of your Tella video** at the top of the page, so viewers can watch the original recording.

* The **full AI-generated document** below the video, converted into native Notion blocks (headings, paragraphs, lists, code blocks, and more).

The page title is automatically set from the first heading in the generated document. The page is created at the root of your Notion workspace — you can move it to any location in Notion after it's created.

### Troubleshooting

#### Connection needs to be refreshed

If you see a warning that says **"Your Notion connection needs to be refreshed"**, this means the authorization token has expired or was revoked from Notion's side. Click **Reconnect Notion** to re-authorize, or go to **Settings** → **Integrations** and reconnect from there.

#### I don't see the Save to Notion option

The Notion integration is available for workspace members. Make sure you are part of a Tella workspace and that the integration has been enabled for your account.


### Related topics

- [How to generate a document from your Tella video](/docs/help/sharing/document-generation.md)
- [Product Changelog](/docs/changelog.md)
- [Integrations](/docs/help/integrations/overview.md)
- [Embed Tella videos in Notion](/docs/help/sharing/embed-tella-videos-in-notion.md)
- [Welcome to Tella](/docs/help/introduction/welcome.md)

---

## 116. Integrations

**URL:** https://www.tella.com/docs/help/integrations/overview
**Raw markdown:** https://www.tella.com/docs/help/integrations/overview.md
**Section:** `integrations/overview`

> Connect Tella with the tools your team already uses.

Tella integrates with popular tools so you can share recordings, file bugs, generate documents, and automate workflows without leaving your stack.

### Native integrations

<CardGroup cols={3}>
  <Card title="Linear" icon="https://mintcdn.com/tella/4VCQrWpU8rtgB3bk/help/images/integrations/linear.svg?fit=max&auto=format&n=4VCQrWpU8rtgB3bk&q=85&s=1f74b4649d2e6a8b8801c3f0d05a9164" href="/docs/help/integrations/linear-integration" width="24" height="24" data-path="help/images/integrations/linear.svg">
    Create issues from recordings and embed videos in Linear.
  </Card>

  <Card title="Notion" icon="https://mintcdn.com/tella/4VCQrWpU8rtgB3bk/help/images/integrations/notion.svg?fit=max&auto=format&n=4VCQrWpU8rtgB3bk&q=85&s=e3999da1c48013411d8a1617b937b8d1" href="/docs/help/integrations/notion-integration" width="40" height="42" data-path="help/images/integrations/notion.svg">
    Generate documents from videos and save them to Notion.
  </Card>

  <Card title="Slack" icon="https://mintcdn.com/tella/4VCQrWpU8rtgB3bk/help/images/integrations/slack.svg?fit=max&auto=format&n=4VCQrWpU8rtgB3bk&q=85&s=1b01e585bf215e39b2a0b16c03c76bcb" href="/docs/help/integrations/slack-integration" width="40" height="40" data-path="help/images/integrations/slack.svg">
    Rich video previews when you paste Tella links in Slack.
  </Card>

  <Card title="Intercom" icon="https://mintcdn.com/tella/4VCQrWpU8rtgB3bk/help/images/integrations/intercom.svg?fit=max&auto=format&n=4VCQrWpU8rtgB3bk&q=85&s=5b839b8624a2286d2ab1360a94a22598" href="/docs/help/integrations/intercom-integration" width="44" height="45" data-path="help/images/integrations/intercom.svg">
    Embed Tella videos in your Intercom Help Center articles.
  </Card>
</CardGroup>

### Automation

<CardGroup cols={2}>
  <Card title="Zapier" icon="https://mintcdn.com/tella/4VCQrWpU8rtgB3bk/help/images/integrations/zapier.svg?fit=max&auto=format&n=4VCQrWpU8rtgB3bk&q=85&s=74dae324ec695bf47f1e7ee373b8e852" href="/docs/help/integrations/connect-tella-with-zapier" width="24" height="24" data-path="help/images/integrations/zapier.svg">
    Connect Tella to thousands of apps with automated workflows.
  </Card>

  <Card title="Relay.app" icon="https://mintcdn.com/tella/4VCQrWpU8rtgB3bk/help/images/integrations/relay.svg?fit=max&auto=format&n=4VCQrWpU8rtgB3bk&q=85&s=d1bbd4e7c8dea3cc36eb465dba00d05a" href="/docs/help/integrations/automate-help-desk-articles-with-tella-and-relay-app" width="40" height="40" data-path="help/images/integrations/relay.svg">
    Build advanced automations with human-in-the-loop review.
  </Card>
</CardGroup>

### Agent skills

<CardGroup cols={2}>
  <Card title="Tella to YouTube" icon="https://mintcdn.com/tella/4VCQrWpU8rtgB3bk/help/images/integrations/youtube.svg?fit=max&auto=format&n=4VCQrWpU8rtgB3bk&q=85&s=be787479a3508655b92f29a92239d2e4" href="/docs/help/integrations/tella-to-youtube-agent-skill" width="24" height="24" data-path="help/images/integrations/youtube.svg">
    Export a Tella recording, generate metadata, and publish it to YouTube in 4K.
  </Card>
</CardGroup>

### Developer tools

<CardGroup cols={2}>
  <Card title="Public API & Webhooks" icon="code" href="/docs/help/integrations/public-api-and-webhooks">
    Programmatic access to your Tella workspace.
  </Card>

  <Card title="MCP Server" icon="microchip" href="/docs/help/integrations/mcp-server">
    Connect AI assistants like Claude to your Tella workspace.
  </Card>
</CardGroup>


### Related topics

- [Notion integration](/docs/help/integrations/notion-integration.md)
- [Linear integration](/docs/help/integrations/linear-integration.md)
- [Slack integration](/docs/help/integrations/slack-integration.md)
- [Intercom integration](/docs/help/integrations/intercom-integration.md)
- [Actions and triggers available in Tella-Zapier integration](/docs/help/integrations/actions-and-triggers-available-in-tella-zapier-integration.md)

---

## 117. Public API and webhooks

**URL:** https://www.tella.com/docs/help/integrations/public-api-and-webhooks
**Raw markdown:** https://www.tella.com/docs/help/integrations/public-api-and-webhooks.md
**Section:** `integrations/public-api-and-webhooks`

> Create, edit, organize, export, and monitor Tella videos programmatically with the public API and webhooks.

Tella's Public API lets you build complete video workflows programmatically. You can:

* Upload source files, create videos, and save reusable media to a private or workspace library.
* Add or edit clips, cuts, layouts, zooms, masks, overlays, sound, captions, backgrounds, thumbnails, and chapters.
* Search video titles and transcripts, read metadata, organize videos with tags and playlists, and start exports.
* Subscribe to webhooks for activity in Tella, including video, playlist, transcript, and view events.

See the [developer documentation](https://tella.com/docs/introduction) for authentication, quickstarts, endpoint reference, MCP tools, and webhook payloads. To automate reusable B-roll and sound effects, start with the [media library API guide](/docs/media-library-api).


### Related topics

- [Set up webhooks](/docs/help/integrations/set-up-webhooks.md)
- [Create and manage API keys](/docs/help/integrations/api-keys.md)
- [Integrations](/docs/help/integrations/overview.md)
- [Webhooks](/docs/webhooks.md)
- [Create a webhook endpoint](/docs/api-reference/webhooks/create-a-webhook-endpoint.md)

---

## 118. Set up webhooks

**URL:** https://www.tella.com/docs/help/integrations/set-up-webhooks
**Raw markdown:** https://www.tella.com/docs/help/integrations/set-up-webhooks.md
**Section:** `integrations/set-up-webhooks`

> Send real-time notifications to your own systems when videos, exports, transcripts, playlists, and views happen in Tella.

Webhooks push a message to a URL you control the moment something happens in Tella — a video finishes recording, an export is ready, a viewer watches. Use them when you want your own system to react to Tella without polling the API.

To set them up, click your avatar, go to **Settings**, then **Webhooks** under **Other**.

<Note>
  Webhooks are available to workspace owners and members. Viewers do not see this page. If you see "Webhooks are not available for your account," ask a workspace owner to set them up.
</Note>

### Add an endpoint

1. Go to **Settings → Webhooks**.
2. Add a new endpoint.
3. Paste the URL that should receive the events. It must be a publicly reachable HTTPS URL — a service running only on your laptop will not receive anything unless you expose it with a tunnel.
4. Choose which events to subscribe to. Subscribe only to what you actually handle; every extra event is a request your endpoint has to answer.
5. Save the endpoint.

### Events you can subscribe to

| Event                  | Fires when                                  |
| ---------------------- | ------------------------------------------- |
| `video.created`        | A new video is created in your workspace    |
| `video.viewed`         | Someone watches a video                     |
| `video.milestone`      | A video passes a view milestone             |
| `export.ready`         | An export finishes and is ready to download |
| `transcript.ready`     | A video's transcript finishes processing    |
| `playlist.created`     | A new playlist is created                   |
| `playlist.video_added` | A video is added to a playlist              |

For the exact payload each event sends, see the [webhooks reference](/docs/webhooks) in the developer documentation.

### Test and debug

The webhooks page is a full management portal, not just a list. From it you can:

* **Send a test event** to confirm your endpoint is reachable before you rely on it.

* **See delivery attempts** for every message, including the response your endpoint returned.

* **Replay a failed message** once you have fixed the problem on your side, instead of waiting for the event to happen again.

If deliveries are failing, check the attempt log first — it usually shows the exact status code and body your endpoint returned.

### Verify the messages you receive

Each message is signed, so you can confirm it genuinely came from Tella and was not forged by someone who guessed your URL. Verify the signature before acting on a payload. The signing secret and verification steps are in the [webhooks reference](/docs/webhooks).

### Related

* [Public API and webhooks](/docs/help/integrations/public-api-and-webhooks) — what you can build with the API.

* [Create and manage API keys](/docs/help/integrations/api-keys) — authenticating your own calls back to Tella.


### Related topics

- [Quickstart](/docs/quickstart.md)
- [Webhooks](/docs/webhooks.md)
- [Set up SSO](/docs/help/admin/set-up-sso.md)
- [How to fix audio sync for XLR microphones](/docs/help/troubleshooting/fix-audio-sync-for-xlr-microphones.md)
- [Add your custom domain](/docs/help/admin/add-your-custom-domain.md)

---

## 119. Slack integration

**URL:** https://www.tella.com/docs/help/integrations/slack-integration
**Raw markdown:** https://www.tella.com/docs/help/integrations/slack-integration.md
**Section:** `integrations/slack-integration`

> How to install the Tella Slack app so your links unfurl with a thumbnail, title, and duration.

Tella's Slack integration adds rich video previews to your conversations. Paste any Tella link into Slack and it automatically unfurls with a thumbnail, title, and duration — your team can watch without leaving the conversation.

### Install the Slack app

1. Visit [tella.com/slack](https://www.tella.com/slack) and click **Add to Slack**.

2. Authorize Tella in the popup window to grant access to your Slack workspace.

3. Once installed, Tella links shared in Slack will automatically show rich previews.

### Uninstall

To remove the Tella app from your Slack workspace, go to your Slack workspace settings under **Manage apps** and remove Tella.


### Related topics

- [Integrations](/docs/help/integrations/overview.md)
- [Agent skills guide](/docs/help/integrations/agent-skills.md)
- [Automate help desk articles with Tella and Relay](/docs/help/integrations/automate-help-desk-articles-with-tella-and-relay-app.md)
- [Automate help center article creation from Tella videos using Zapier](/docs/help/integrations/automate-help-center-article-creation-from-tella-videos-using-zapier.md)
- [Notion integration](/docs/help/integrations/notion-integration.md)

---

## 120. Publish Tella videos to YouTube with an agent skill

**URL:** https://www.tella.com/docs/help/integrations/tella-to-youtube-agent-skill
**Raw markdown:** https://www.tella.com/docs/help/integrations/tella-to-youtube-agent-skill.md
**Section:** `integrations/tella-to-youtube-agent-skill`

> Use the Tella to YouTube agent skill to export a recording, generate its metadata, and publish it to YouTube in 4K.

The open-source **Tella to YouTube** agent skill turns a Tella recording into a published YouTube video. It exports your video in 4K, uses the transcript and chapters to draft a title and description, and uploads the result through the YouTube Data API.

<Card title="View Tella to YouTube" icon="youtube" href="https://www.tella.com/skills/tella-to-youtube">
  See the skill's features, installation commands, and source code.
</Card>

### What you need

* Python 3
* A [Tella API key](/docs/authentication#getting-your-api-key)
* A Google OAuth Desktop client with the YouTube Data API v3 enabled
* An agent that can use the skill, such as Claude Code, Claude Cowork, Codex, or Cursor

<Note>
  This community skill was created by Tom Granot. Its source code and current setup instructions are available in the [GitHub repository](https://github.com/TomGranot/tella-to-youtube).
</Note>

### Install the skill

##### Claude Code

Run these commands in Claude Code:

```text theme={null}
/plugin marketplace add TomGranot/tella-to-youtube
/plugin install tella-to-youtube@tella-skills
```

##### Other agents

For Claude Cowork, Codex, Cursor, or manual installation, follow the instructions in the [skill repository](https://github.com/TomGranot/tella-to-youtube#install). The repository includes `AGENTS.md` and `SKILL.md` files that compatible agents can read directly.

### Connect Tella and YouTube

The skill checks your setup when you run it for the first time and guides you through connecting both services. If you installed it manually, you can start the interactive wizard from the cloned repository:

```bash theme={null}
python3 skills/tella-to-youtube/scripts/tella2yt.py setup
```

The setup wizard:

1. Installs the required Google libraries.
2. Stores your Tella API key locally.
3. Copies your Google OAuth `client_secrets.json` file.
4. Opens the YouTube authorization flow in your browser.

Your credentials are stored in `~/.config/tella-to-youtube/`. You can check the setup at any time by running:

```bash theme={null}
python3 skills/tella-to-youtube/scripts/tella2yt.py doctor
```

<Warning>
  Keep your Tella API key and Google OAuth credentials private. Do not commit them to a repository or share them in a prompt.
</Warning>

### Publish a video

1. Run `/tella-to-youtube:tella-to-youtube` in your agent.
2. Choose your latest Tella video, provide a video ID, or ask the skill to list recent videos.
3. Give the agent an angle or target keyword, or let it draft metadata from the transcript.
4. Review and choose a proposed title.
5. Confirm the description, chapter timestamps, tags, and YouTube visibility before uploading.

<Warning>
  The generated metadata defaults to a **public** YouTube upload. Ask for **unlisted** or **private** before uploading if you want to review the video first.
</Warning>

The skill uses resumable uploads and returns the YouTube video URL and Studio link when the upload completes.

### Optional tools

The core workflow only exports, generates metadata, and uploads. You can also ask the skill to:

* Separate camera and screen tracks for reuse in other videos. This requires `ffmpeg`.
* Generate a thumbnail with the OpenAI Images API. This requires an `OPENAI_API_KEY`.
* Enhance audio with an Auphonic preset. This requires `ffmpeg`, an `AUPHONIC_API_KEY`, and an Auphonic preset.

See the [GitHub README](https://github.com/TomGranot/tella-to-youtube#optional-add-ons) for setup and command details.


### Related topics

- [Agent skills guide](/docs/help/integrations/agent-skills.md)
- [Integrations](/docs/help/integrations/overview.md)
- [Tella MCP Server](/docs/help/integrations/mcp-server.md)
- [Model Context Protocol (MCP)](/docs/mcp-server.md)
- [AI onboarding](/docs/ai-onboarding.md)

---

## 121. FAQ

**URL:** https://www.tella.com/docs/help/introduction/faq
**Raw markdown:** https://www.tella.com/docs/help/introduction/faq.md
**Section:** `introduction/faq`

> Frequently asked questions about Tella.

<AccordionGroup>
  <Accordion title="What are the system requirements?">
    Tella works in Chrome 111+, Safari 16.4+, Firefox 128+, Brave, Arc, and Edge on Mac or Windows. The Mac app requires macOS Ventura (13.0) or later. You need a minimum upload speed of 2.5–5 Mbps. Mobile devices can view videos and record quick-mode videos, but editing remains desktop-only. See [minimum usage requirements](/docs/help/faq/usage-requirements) for details.
  </Accordion>

  <Accordion title="Are there storage or bandwidth limits?">
    No. You can record unlimited videos on any paid plan. The only limits are a 6-hour maximum per clip and a 5 GB upload limit per file. See [storage and bandwidth limits](/docs/help/faq/do-you-have-any-storage-or-bandwidth-limits) for details.
  </Accordion>

  <Accordion title="What happens when my subscription ends?">
    You keep access to your existing videos but can't record, edit, or export until you resubscribe. See [subscription details](/docs/help/faq/what-happens-when-my-tella-subscription-ends).
  </Accordion>

  <Accordion title="Can I record each video separately instead of as clips?">
    Yes. Switch the recorder to **quick mode** and every recording becomes its own standalone video with its own share link, instead of being combined into one video as clips. In multiple clips mode, recordings you start from the same video are added as clips and combined when you share — closing and reopening Tella doesn't separate them, the recording mode does. Tella remembers your choice, so you only set it once. See [record faster with quick mode](/docs/help/recording/record-faster-with-quick-mode).
  </Accordion>

  <Accordion title="Can I record with multiple cameras?">
    Tella supports one camera at a time, combined with screen recording. For multi-camera setups, you can use OBS to combine feeds into a virtual camera. See [multiple cameras](/docs/help/faq/multiple-cameras).
  </Accordion>

  <Accordion title="Can I use a virtual background?">
    Yes. The web recorder and Chrome extension can blur your camera background or replace it with a color or image. The Mac app also supports Apple's built-in video effects. See [virtual backgrounds](/docs/help/faq/virtual-camera-background).
  </Accordion>

  <Accordion title="Can I migrate from Loom?">
    Yes. Go to Settings > Migrate, paste your Loom video or folder URL, and click Import. See [migrate from Loom](/docs/help/faq/migrate-from-loom).
  </Accordion>
</AccordionGroup>


### Related topics

- [Agent skills guide](/docs/help/integrations/agent-skills.md)

---

## 122. Getting started with Tella

**URL:** https://www.tella.com/docs/help/introduction/getting-started
**Raw markdown:** https://www.tella.com/docs/help/introduction/getting-started.md
**Section:** `introduction/getting-started`

> What to expect when you first sign up — the onboarding steps and what each one does.

When you create a new Tella account, a short guided setup helps tailor the app to the videos you want to make, applies your branding, and gets you to your first recording. Every step can be skipped, and finishing (or dismissing) drops you into your workspace.

The steps you see depend on your role: **workspace owners** get all of them; **invited members** see a welcome screen, choose their goals, and go straight to recording — the branding and plan steps are managed by the owner.

### The steps

1. **Welcome** (invited members only) — a short intro to what Tella does.
2. **Choose your goals** — pick the kinds of videos you want to make (quick messages, product demos, social, long-form). This sets your starting recording mode.
3. **Style your videos** (owners only) — add an icon and brand color for your shared video pages. Skippable, and editable later in **Settings → Branding**.
4. **Record your first video** — download the Mac/Windows app, record in your browser, or skip to explore your account.
5. **Your plan** (owners only) — new workspaces start on a seven-day free trial of Tella Pro. See [plans](/docs/help/introduction/plans) and [how the free trial works](/docs/help/billing/how-the-free-trial-works).

### Good to know

* **Your goals set your starting recording mode.** Pick *only* **Quick video messages** and you start in [quick mode](/docs/help/recording/record-faster-with-quick-mode) (each recording is its own video, no editor). Pick any longer format and you start in **multiple clips** mode. You can switch modes anytime from the recorder.
* **Automatic branding.** If you sign up with a work email, Tella tries to detect your company's icon and brand color from your email domain and pre-fills the style step. Accept, edit, or skip it.
* **Nothing is permanent.** Your recording mode, branding, and plan can all be changed later from the recorder and from **Settings**.

### Next steps

* [Record a video using the web app](/docs/help/recording/record-a-video-using-the-web-app)
* [Edit your video](/docs/help/editing/edit-a-video)
* [Share and download a video](/docs/help/sharing/share-and-download-a-video)


### Related topics

- [Tella MCP Server](/docs/help/integrations/mcp-server.md)
- [Video tutorials](/docs/help/introduction/tutorials.md)
- [SCIM provisioning](/docs/help/admin/scim-provisioning.md)
- [Studio Voice (audio enhancement)](/docs/help/editing/studio-voice-audio-enhancement.md)
- [Set up SSO](/docs/help/admin/set-up-sso.md)

---

## 123. Glossary

**URL:** https://www.tella.com/docs/help/introduction/glossary
**Raw markdown:** https://www.tella.com/docs/help/introduction/glossary.md
**Section:** `introduction/glossary`

> Key terms and concepts in Tella.

| Term                 | Definition                                                                                                                                                                                                           |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Clip**             | A single recorded segment. Videos can be composed of multiple clips.                                                                                                                                                 |
| **Layout**           | How your screen recording and camera are arranged in the editor (e.g., side-by-side, picture-in-picture, fullscreen). Layouts don't affect recording — to record without your camera, toggle it off in the recorder. |
| **Multi-layout**     | Using different layouts at different points in your video.                                                                                                                                                           |
| **Auto-layout**      | AI-powered automatic layout switching based on your content.                                                                                                                                                         |
| **Scene**            | A section of your video timeline containing one or more clips.                                                                                                                                                       |
| **Playlist**         | A collection of videos that can be shared together with a single link.                                                                                                                                               |
| **Playlist group**   | A collection of playlists, shown as a collapsible section in your sidebar. Groups organize your playlists — they don't change how videos or playlists are shared, and viewers never see them.                        |
| **Embed**            | An iframe snippet that lets you display a Tella video on any website.                                                                                                                                                |
| **Transcript**       | Automatically generated text of everything spoken in your video. You edit it in the **Script** panel.                                                                                                                |
| **Script panel**     | The editor sidebar (labeled **Script**) where you read and edit the transcript. Shows what was actually spoken, including filler words while trimming.                                                               |
| **Subtitles**        | On-screen text generated from your transcript, edited in the **Subs** panel. Filler words are filtered out, so subtitles can show fewer words than the Script panel.                                                 |
| **Studio Voice**     | AI audio enhancement that improves voice clarity and reduces noise.                                                                                                                                                  |
| **Streaming upload** | Tella's upload method that sends your recording to the cloud in real-time as you record.                                                                                                                             |
| **Workspace**        | Your Tella account space where all your videos, playlists, and team members live.                                                                                                                                    |
| **Export**           | Rendering your video to a downloadable file (MP4).                                                                                                                                                                   |
| **Timelapse**        | An export mode that speeds up your video, useful for long recordings.                                                                                                                                                |
| **Custom domain**    | Using your own domain (e.g., videos.yourcompany.com) for sharing Tella videos.                                                                                                                                       |

---

## 124. Plans

**URL:** https://www.tella.com/docs/help/introduction/plans
**Raw markdown:** https://www.tella.com/docs/help/introduction/plans.md
**Section:** `introduction/plans`

> Tella's pricing plans and what's included.

Visit [tella.com/pricing](https://www.tella.com/pricing) for current plan details and pricing.

### What you can do, by subscription state

Tella is a paid product — there is no forever-free plan. Here's exactly what works in each state:

|                              | Free trial (7 days) | Paid plan (Pro or Premium) | No active subscription |
| ---------------------------- | ------------------- | -------------------------- | ---------------------- |
| Record                       | ✓                   | ✓                          | ✗                      |
| Edit                         | ✓                   | ✓                          | ✗                      |
| Export finished videos       | ✓                   | ✓                          | ✗                      |
| Export raw recordings        | ✗                   | ✓                          | ✗                      |
| View & share existing videos | ✓                   | ✓                          | ✓                      |

The [free trial](/docs/help/billing/how-the-free-trial-works) includes most Pro features for 7 days from account creation. Uploading existing videos and exporting raw recordings require a paid subscription. When a trial or subscription ends, your videos stay safe and shareable — you just can't record, edit, or export until you [subscribe](/docs/help/billing/subscribe-to-a-plan). For the Pro vs Premium feature comparison, see [tella.com/pricing](https://www.tella.com/pricing).

### What's included on all paid plans

<CardGroup cols={2}>
  <Card title="Unlimited recordings" icon="video">
    Record up to 6 hours per clip with no limits on the number of videos.
  </Card>

  <Card title="Unlimited storage" icon="hard-drive">
    No storage or bandwidth limits on any paid plan.
  </Card>

  <Card title="Full editing suite" icon="scissors">
    Trim, split, add effects, AI features, and more.
  </Card>

  <Card title="Sharing & embedding" icon="share">
    Share links, embed on your site, export to MP4, and generate GIFs.
  </Card>
</CardGroup>

### Free trial

All new accounts start with a free trial so you can explore everything Tella has to offer.

### Managing your subscription

<CardGroup cols={2}>
  <Card title="Subscribe to a plan" icon="credit-card" href="/docs/help/billing/subscribe-to-a-plan" />

  <Card title="Switch monthly ↔ annual" icon="calendar" href="/docs/help/billing/switch-billing-interval" />

  <Card title="Switch Pro ↔ Premium" icon="arrow-up-right-dots" href="/docs/help/billing/switch-between-pro-and-premium" />

  <Card title="Download invoices" icon="file-invoice" href="/docs/help/billing/download-tella-invoices" />

  <Card title="Cancel subscription" icon="xmark" href="/docs/help/billing/how-do-i-cancel-my-subscription" />

  <Card title="Pause subscription" icon="pause" href="/docs/help/billing/pause-subscription" />

  <Card title="Cancel free trial" icon="clock" href="/docs/help/billing/cancel-free-trial" />
</CardGroup>

<Note>
  When your subscription ends, you keep access to your existing videos but can't record, edit, or export until you resubscribe. [Learn more](/docs/help/faq/what-happens-when-my-tella-subscription-ends).
</Note>


### Related topics

- [Subscribe to a Tella plan](/docs/help/billing/subscribe-to-a-plan.md)
- [How the 7-day free trial works (and is there a free plan?)](/docs/help/billing/how-the-free-trial-works.md)
- [Apply for Tella for Education](/docs/help/billing/apply-for-tella-for-education.md)
- [Video analytics](/docs/help/sharing/analytics.md)
- [Agent skills guide](/docs/help/integrations/agent-skills.md)

---

## 125. Video tutorials

**URL:** https://www.tella.com/docs/help/introduction/tutorials
**Raw markdown:** https://www.tella.com/docs/help/introduction/tutorials.md
**Section:** `introduction/tutorials`

> Learn Tella by watching short video walkthroughs.

Many help articles include embedded video walkthroughs — look for the video player at the top of each article.

### Getting started

<CardGroup cols={3}>
  <Card title="Record on the web" icon="globe" href="/docs/help/recording/record-a-video-using-the-web-app" />

  <Card title="Chrome extension" icon="chrome" href="/docs/help/recording/record-a-video-using-the-chrome-extension" />

  <Card title="Mac app" icon="apple" href="/docs/help/recording/record-a-video-using-the-mac-app" />
</CardGroup>

### Editing

<CardGroup cols={3}>
  <Card title="Edit a video" icon="pen" href="/docs/help/editing/edit-a-video" />

  <Card title="Trim and split" icon="scissors" href="/docs/help/editing/trim-and-split-clips" />

  <Card title="Use layouts" icon="table-columns" href="/docs/help/editing/use-layouts" />
</CardGroup>

### Sharing

<CardGroup cols={2}>
  <Card title="Share and download" icon="share" href="/docs/help/sharing/share-and-download-a-video" />

  <Card title="Migrate from Loom" icon="arrow-right-arrow-left" href="/docs/help/faq/migrate-from-loom" />
</CardGroup>


### Related topics

- [Product Changelog](/docs/changelog.md)
- [Record a video using the Windows app](/docs/help/recording/record-a-video-using-the-windows-app.md)
- [Model Context Protocol (MCP)](/docs/mcp-server.md)
- [Change canvas size](/docs/help/editing/change-canvas-size.md)
- [Animation style](/docs/help/editing/animation-style.md)

---

## 126. Welcome to Tella

**URL:** https://www.tella.com/docs/help/introduction/welcome
**Raw markdown:** https://www.tella.com/docs/help/introduction/welcome.md
**Section:** `introduction/welcome`

> Record, edit, and share beautiful videos — right from your browser.

Tella is a screen recorder and video editor that helps you create polished videos without the complexity of traditional video tools. Record your screen, camera, or both, then edit and share in minutes.

New to Tella? Start with [getting started](/docs/help/introduction/getting-started) to see what to expect when you first sign up.

<CardGroup cols={2}>
  <Card title="Record a video" icon="circle-dot" href="/docs/help/recording/record-a-video-using-the-web-app">
    Get started by recording your first video using the web app, Chrome extension, or Mac app.
  </Card>

  <Card title="Edit your video" icon="scissors" href="/docs/help/editing/edit-a-video">
    Trim, split, add effects, and polish your recordings with the built-in editor.
  </Card>

  <Card title="Share and embed" icon="share" href="/docs/help/sharing/share-and-download-a-video">
    Share a link, embed on your site, or export to a file.
  </Card>

  <Card title="Integrations" icon="plug" href="/docs/help/integrations/overview">
    Connect Tella with Zapier, Linear, Notion, and more.
  </Card>
</CardGroup>

### How to get help

* Click the **Help** button inside Tella
* Email [support@tella.com](mailto:support@tella.com)
* Browse this help center or [ask the AI assistant](/docs/help/support/ai-assistant)


### Related topics

- [Introduction](/docs/introduction.md)
- [Notification settings](/docs/help/account/notification-settings.md)
- [Getting started with Tella](/docs/help/introduction/getting-started.md)
- [Tella Community](/docs/help/support/tella-community.md)
- [Tella MCP Server](/docs/help/integrations/mcp-server.md)

---

## 127. Can't record on Mac? Check screen, camera, and mic permissions.

**URL:** https://www.tella.com/docs/help/mac-app/cant-record-on-mac-check-screen-camera-and-mic-permissions
**Raw markdown:** https://www.tella.com/docs/help/mac-app/cant-record-on-mac-check-screen-camera-and-mic-permissions.md
**Section:** `mac-app/cant-record-on-mac-check-screen-camera-and-mic-permissions`

> If you cannot record on Mac, check your screen, camera, and mic permissions. Here is how to reconfigure them.

**After an update of macOS** you may need to reconfigure your screen, camera, and mic permissions for your web browser of choice. Watch this video to learn how.


### Related topics

- [Debug camera and microphone issues](/docs/help/support/debug-camera-and-microphone-issues.md)
- [Can't record on Windows? Check camera and mic permissions.](/docs/help/windows-app/cant-record-on-windows-check-camera-mic-permissions.md)
- [Record a video using the Mac app](/docs/help/recording/record-a-video-using-the-mac-app.md)
- [Permissions for camera, mic & screen on the web app and Chrome extension](/docs/help/recording/grant-permissions-for-camera-mic-screen-on-the-web-app-and-chrome-extension.md)
- [I can't edit the video I just recorded on the Tella Mac app](/docs/help/troubleshooting/cant-edit-video-recorded-with-mac-app.md)

---

## 128. Why do I see the low disk space warning on the Mac app?

**URL:** https://www.tella.com/docs/help/mac-app/mac-app-low-disk-space-warning
**Raw markdown:** https://www.tella.com/docs/help/mac-app/mac-app-low-disk-space-warning.md
**Section:** `mac-app/mac-app-low-disk-space-warning`

> Why the Tella Mac app warns about low disk space while recording, and how to free up the space it needs.

When recording with the Tella Mac app, you may see a warning that your disk space is running low. Here's why this happens and how to fix it.

### Why does Tella need disk space?

When you record a video, Tella temporarily saves the video file to your Mac's local storage before uploading it to the cloud. Longer recordings and higher quality settings require more disk space.

### How much space do I need?

We recommend having at least **5-10 GB of free space** before recording. The exact amount depends on:

* Recording length

* Video quality settings

* Whether you're recording screen, camera, or both

### How to free up disk space

1. **Empty your trash**: Right-click the Trash icon in your Dock and select "Empty Trash"

2. **Delete old downloads**: Check your Downloads folder for files you no longer need

3. **Use storage management**: Go to Apple menu → About This Mac → Storage → Manage to see recommendations

### What happens when space runs out?

Current versions of the Tella Mac app protect the recording when storage is low:

* Tella warns you before recording and prevents the recording from starting when there isn't enough space.

* If space runs out during a recording, Tella stops it safely instead of continuing until the file becomes corrupted.

* The recording will be shorter than planned, but Tella keeps the part recorded before it stopped.

Free up space before starting again, especially before a long or high-resolution recording.

### Where does Tella store temporary files?

Tella stores temporary recording files in your Mac's standard temporary directory. These files are automatically cleaned up after your video uploads successfully.


### Related topics

- [Mac app system requirements](/docs/help/mac-app/mac-app-system-requirements.md)
- [Record a video using the Mac app](/docs/help/recording/record-a-video-using-the-mac-app.md)
- [Low disk space in the Windows app](/docs/help/windows-app/windows-app-low-disk-space-warning.md)
- [Mac App](/docs/changelog/mac-app.md)
- [Why do I see the 'no sound' warning?](/docs/help/troubleshooting/why-do-i-see-the-no-sound-warning.md)

---

## 129. Mac app system requirements

**URL:** https://www.tella.com/docs/help/mac-app/mac-app-system-requirements
**Raw markdown:** https://www.tella.com/docs/help/mac-app/mac-app-system-requirements.md
**Section:** `mac-app/mac-app-system-requirements`

> Minimum requirements to install and run the Tella Mac app.

Here's what your Mac needs to run [Tella for Mac](https://tella.com/mac).

### Minimum requirements

* **macOS 13.0 (Ventura)** or later. Older versions of macOS are not supported — upgrade to at least Ventura to use the app.

* **Apple Silicon or Intel.** The app runs natively on both, so no Rosetta is needed.

* **Internet connection** with an upload speed of at least **2.5–5 Mbps** for reliable uploads. Test your speed [here](https://www.speedtest.net/).

* **Free disk space** of at least **5–10 GB** before recording. Tella temporarily saves recordings to local storage before uploading them, so longer or higher-quality recordings need more space. See [why you might see the low disk space warning](/docs/help/mac-app/mac-app-low-disk-space-warning).

<Note>
  If your Mac can't run Ventura, you can still record with the [web app](/docs/help/recording/record-a-video-using-the-web-app) in a supported browser — see the [minimum usage requirements](/docs/help/faq/usage-requirements).
</Note>

### Download

Get the app from the [direct download link](https://mac.tella.tv/Tella.dmg) or by clicking **Record** in the web app and choosing **Tella for Mac**. For installation steps, see [record a video using the Mac app](/docs/help/recording/record-a-video-using-the-mac-app).


### Related topics

- [Minimum usage requirements](/docs/help/faq/usage-requirements.md)
- [Windows app system requirements](/docs/help/windows-app/windows-app-system-requirements.md)
- [FAQ](/docs/help/introduction/faq.md)
- [Mac App](/docs/changelog/mac-app.md)
- [Record a video using the Mac app](/docs/help/recording/record-a-video-using-the-mac-app.md)

---

## 130. Change your camera background

**URL:** https://www.tella.com/docs/help/recording/blur-your-camera-background
**Raw markdown:** https://www.tella.com/docs/help/recording/blur-your-camera-background.md
**Section:** `recording/blur-your-camera-background`

> Blur your camera background or replace it with a solid color or image, right in the Tella recorder.

You can change your camera background directly in the Tella web recorder or Chrome extension. Blur everything behind you, or replace your background with a solid color or an image — no green screen or third-party app needed.

<Note>
  Tella's background effects — blur, solid color, and image — are available in the web app and the Chrome extension. The Mac app can use background effects provided by macOS. Background effects are not supported in the Windows app or in Safari.
</Note>

### Change your background in the Mac app

The Mac app uses the video effects provided by macOS. Which effects are available depends on your macOS version and selected camera.

1. Open the camera menu using the **arrow** next to the camera button.

2. Under **Apple Effects**, click **Portrait** to blur your background. On macOS 15 or later, you may also see **Background**, which lets you choose a color gradient, system wallpaper, or your own photo.

If an effect is disabled or missing, the current macOS and camera combination does not support it. Try another camera from the same menu, or click **More effects…** to open the macOS Video Effects controls directly. See [Apple's camera guide](https://support.apple.com/en-me/guide/mac-help/mchlp2980/mac) for more information.

### Turn on a background effect in the web app

1. Open the recorder and make sure your camera is on.
2. Open **Camera background**:
   * In a camera-only recording, click the **Camera background** button on the camera preview.
   * When sharing your screen, click **Camera settings**, then select **Camera background**.
3. Choose **Blur**, **Color**, or **Image**. Your background changes immediately, and the recording captures the processed feed automatically.

Set your background before you start recording. You can still use the fit and mirror controls while recording, but background options are only available during setup.

### Turn on a background effect in the Chrome extension

1. Open the extension recorder and make sure your camera is on.

2. Click the round **background** button in the corner of the camera preview to open the background options.

3. Choose **Blur**, **Color**, or **Image**. Your background changes immediately, and the recording captures the processed feed automatically.

Your camera keeps showing its original feed until the effect is ready, so you never record a blank frame while it loads.

### Choose a background

Open **Camera background** in the web app, or click the round **background** button in the Chrome extension, to choose:

* **None** — turn the effect off and show your original camera feed.
* **Blur** — softly blur everything behind you so the focus stays on your face.
* **Color** — replace your background with a solid color. Pick from the preset swatches or your recent colors.
* **Image** — replace your background with one of the preset images, or upload your own.

<Tip>
  Picking a color or image turns the background effect on automatically if it isn't already.
</Tip>

##### Upload your own image

In the **Image** section, click the upload tile and choose a JPG, PNG, or WebP file. Your uploaded backgrounds are saved so you can reuse them later.

### Adjust blur intensity

When blur is selected, a **Blur amount** slider appears inside the background options.

* Drag the slider to the **right** to increase the blur (up to 20).
* Drag the slider to the **left** to decrease the blur (down to 1).

### Turn off the effect

Open the background options and choose **None**. Your camera feed returns to its original state.

Your background choice is saved per device and persists across sessions.


### Related topics

- [Record camera only on Mac](/docs/help/recording/record-camera-only-on-mac.md)
- [Record a video using the Mac app](/docs/help/recording/record-a-video-using-the-mac-app.md)
- [How to edit a video](/docs/help/editing/edit-a-video.md)
- [Backgrounds](/docs/help/editing/pick-a-background.md)
- [Product Changelog](/docs/changelog.md)

---

## 131. Choose what to record

**URL:** https://www.tella.com/docs/help/recording/choose-what-to-record
**Raw markdown:** https://www.tella.com/docs/help/recording/choose-what-to-record.md
**Section:** `recording/choose-what-to-record`

> Choose your camera, screen, microphone, and camera preview framing before recording in Tella.

Before you hit record, you can choose exactly what Tella captures. Use the camera, microphone, and screen sharing controls in the recorder to set up the right combination for your video.

### Recording combinations

* **Screen + camera + voice** — the most common setup for demos and walkthroughs. Your camera appears as an overlay on your screen recording.

* **Screen + voice** — a screen recording with voiceover, without showing your face. Toggle the camera off to use this mode.

* **Camera + voice** — a talking-head video, great for intros or personal messages.

* **Screen only** — a silent screen capture, useful for short demos you plan to narrate later or speed up as a timelapse. Toggle both the camera and microphone off.

### How to toggle camera and microphone

In the recorder, use the **camera** and **microphone** buttons to turn each one on or off before or during recording.

* **Camera button** — toggles your webcam on or off. Turn it off to record without being on camera.

* **Microphone button** — toggles audio capture on or off. Turn it off for a silent recording.

* **Dropdown arrows** — click the arrow next to each button to switch between available cameras or microphones.

<Tip>
  You can toggle your camera and microphone between clips without leaving the recorder. For example, record an intro clip with your camera on, then turn it off for a screen recording clip.
</Tip>

### Check your camera framing

The camera preview fills its frame by default, which can crop the edges of the image. To check everything your camera sees:

1. Turn on your camera.
2. Open the framing controls:
   * In a camera-only recording, use the controls on the camera preview.
   * When sharing your screen, click **Camera settings** on the camera preview.
3. Turn on **Show full camera**. The complete camera view fits inside the preview, with black bars when needed.
4. Turn off **Show full camera** to fill the frame again.

You can also turn **Mirror camera** on or off from the same controls. Tella remembers your framing choice on the current device and uses it in camera-only, screen and camera, and slides and camera modes.

<Note>
  Fit and fill only change the recorder preview. Tella still captures the full camera track, which you can arrange with [layouts](/docs/help/editing/use-layouts) in the editor.
</Note>

### How to share your screen

1. Click **share screen** in the recorder.

2. Choose what to share — your entire screen, a specific window, or a browser tab.

3. Confirm your selection. You'll see a preview of the screen you're about to record.

If your camera is on, it will be recorded alongside your screen as a separate video track. In the editor, you can then use [layouts](/docs/help/editing/use-layouts) to control how the camera and screen are arranged in your final video.

<Note>
  Layouts are an editor feature — they don't affect what gets recorded. Everything you toggle on in the recorder is captured as a separate track, and you choose how to arrange those tracks later in the editor.
</Note>


### Related topics

- [Record a video using the web app](/docs/help/recording/record-a-video-using-the-web-app.md)
- [Record faster with quick mode](/docs/help/recording/record-faster-with-quick-mode.md)
- [Record a video using the Chrome extension](/docs/help/recording/record-a-video-using-the-chrome-extension.md)
- [What audio bitrate does Tella record in?](/docs/help/faq/what-audio-bitrate-do-you-record-in.md)
- [How to remove a member from your Tella workspace](/docs/help/admin/remove-member-from-tella-workspace.md)

---

## 132. Permissions for camera, mic & screen on the web app and Chrome extension

**URL:** https://www.tella.com/docs/help/recording/grant-permissions-for-camera-mic-screen-on-the-web-app-and-chrome-extension
**Raw markdown:** https://www.tella.com/docs/help/recording/grant-permissions-for-camera-mic-screen-on-the-web-app-and-chrome-extension.md
**Section:** `recording/grant-permissions-for-camera-mic-screen-on-the-web-app-and-chrome-extension`

> How to grant camera, microphone, and screen permissions to the Tella web app and Chrome extension.

<iframe src="https://www.tella.tv/video/cm0e1grp3000q03la16r2clv4/embed?b=0&title=0&a=1&loop=0&t=0&muted=0&wt=0" width="100%" style={{ aspectRatio: "16/9", border: "none", borderRadius: "8px" }} allow="autoplay; fullscreen" />

### How to enable permissions in Tella's web app and Chrome extension

Before recording videos in Tella, you need to grant permission for Tella to access your camera, microphone, and potentially your screen. These permissions ensure that Tella can use your devices to create videos, whether you're recording with the **web app**, **Chrome extension**, or **macOS app**.

#### Why permissions are necessary

When you first try to record in Tella, you'll be prompted to give the app permission to access your camera and microphone. This is a necessary step to allow Tella to use your devices for recording, even if you don't plan on using your camera or microphone during your video. Without these permissions, Tella won't be able to start the recording process.

If you don't wish to use your camera or microphone, you can turn them off after giving permission, but the initial access is still required.

### How to enable permissions in the web app and Chrome extension

If you're using Tella's **web app** or **Chrome extension**, here's how to enable the necessary permissions:

1. When you try to record for the first time, you'll receive a prompt asking for permission to access your camera and microphone.

2. Click **Allow** to grant access. This will let Tella control your devices.

3. After allowing access through Tella, your web browser (such as Chrome, Firefox, or Safari) will display a second prompt asking for confirmation.

4. Again, click **Allow** in the browser prompt to finalize the process.

5. Once permissions are granted, you can choose which microphone and camera you want to use. Click on the small **arrow** near the camera and microphone icons in the Tella recorder to select from available devices.

If you don't want to use your camera or microphone, simply turn them off after this step. You'll still be able to record your screen.

#### If camera, mic, or screen buttons do nothing in the web app

If clicking **camera** or **mic** in the web recorder has no effect, Chrome's site permissions for Tella may need to be reset:

1. Click the tune icon (or lock icon in older Chrome versions) in the address bar next to the Tella URL.
2. Set **Camera** and **Microphone** to **Allow**.
3. Reload the page and try again.

Chrome does not have a persistent site permission for screen sharing. Clicking **Share screen** should open Chrome's screen picker each time. If it doesn't, reload the page and check your operating system's [screen sharing permissions](#how-to-manually-enable-screen-sharing-permissions) below.

For the Chrome extension, use the **Browser settings** option in the extension's more menu instead — see [If Tella is blocked in the Chrome extension](#if-tella-is-blocked-in-the-chrome-extension) below.

### Screen sharing permissions

For screen sharing, you generally won't need to provide separate permissions to Tella itself. Your **web browser** manages those permissions with your operating system.

* If you're using **Google Chrome**, it likely already has permission to share your screen. Just click **Share Screen** in Tella, and you can select which screen or window to share.

* If you encounter issues where you cannot share your screen or don't see the option to select a screen, it's possible that your browser doesn't have screen-sharing permissions enabled.

### How to manually enable screen sharing permissions

If your browser doesn't have screen-sharing permissions, you'll need to manually adjust your settings in your computer's operating system.

On **macOS**:

1. Open **System Preferences** and go to **Privacy & Security**.

2. Find the **Screen Recording** or **System Audio Recording** section.

3. Ensure that the browser you're using (Chrome, Safari, Firefox) is allowed to record your screen.

On **Windows**:

1. Go to **Settings**, then open the **Privacy** section.

2. Under **App Permissions**, find **Screen Recording** and make sure the browser you're using is allowed access.

If these permissions are set up correctly, you'll be able to share your screen seamlessly in Tella.

### If Tella is blocked in the Chrome extension

If you've previously blocked camera or microphone access for the extension, opening Tella shows a **"Tella is blocked"** empty state with an **Open browser settings** button. The button deep-links to your browser's site-permissions page for the extension (Chrome, Arc, Edge, Opera, and Brave are detected automatically), where you can reset or re-grant camera and microphone access.

You can also reach the same settings page any time from the **more menu** in the popup — choose **Browser settings** at the bottom of the dropdown.

<Tip>
  When the permission prompt appears, choose **"Allow while visiting the site"** (or **Allow** on browsers that label it that way). Picking **"Allow this time"** only grants access for the current session, and you'll be asked again the next time you open Tella.
</Tip>

### Tella Mac app permissions

If you're using Tella's **macOS app**, the process for enabling permissions is slightly different. Watch the dedicated video on getting started with the Mac app, which covers the permission settings specific to macOS users.


### Related topics

- [Debug camera and microphone issues](/docs/help/support/debug-camera-and-microphone-issues.md)
- [Can't record on Mac? Check screen, camera, and mic permissions.](/docs/help/mac-app/cant-record-on-mac-check-screen-camera-and-mic-permissions.md)
- [Record a video using the Windows app](/docs/help/recording/record-a-video-using-the-windows-app.md)
- [Change your camera background](/docs/help/recording/blur-your-camera-background.md)
- [Can't record on Windows? Check camera and mic permissions.](/docs/help/windows-app/cant-record-on-windows-check-camera-mic-permissions.md)

---

## 133. Re-record clips

**URL:** https://www.tella.com/docs/help/recording/re-record-clips
**Raw markdown:** https://www.tella.com/docs/help/recording/re-record-clips.md
**Section:** `recording/re-record-clips`

> How to re-record a single clip in Tella without starting your whole video over.

<iframe src="https://www.tella.tv/video/cm0e0uu3w000803mc572x7t63/embed?b=0&title=0&a=1&loop=0&t=0&muted=0&wt=0" width="100%" style={{ aspectRatio: "16/9", border: "none", borderRadius: "8px" }} allow="autoplay; fullscreen" />

### How to re-record a clip in Tella

Tella’s **re-record** feature allows you to replace individual clips within a video without having to redo the entire project. This is particularly useful when you need to correct or improve a specific part of your video while keeping the rest intact. Instead of re-editing or starting over, you can simply swap out a single clip and keep your video cohesive and professional.

#### What is the re-record feature?

The **re-record** feature enables you to replace an existing clip in a video with a completely new recording. This saves time and effort, especially when working on videos that contain multiple clips. If one part of the video needs to be corrected or updated, you can easily select that specific clip and re-record it without affecting the other segments.

#### When should I use re-record?

The **re-record** feature is ideal when:

• You’ve made a mistake in a specific clip.

• You want to update information or visuals in one part of your video.

• You want to improve a section of your video without redoing the entire project.

This feature helps you make targeted adjustments, allowing you to focus on perfecting individual clips without losing all your previous work.

### How to re-record a clip

Here’s how to use the re-record feature in Tella:

1\. **Open the Tella editor**:

* Start by opening the video project in the Tella editor.

2\. **Select the clip to replace**:

* Ensure you’ve selected the correct clip that you want to re-record.

3\. **Use the re-record feature**:

* Click the **Re-record** button. This will bring up a prompt asking how you want to re-record the clip.

4\. **Choose your recording method**:

* You can choose to record using either the **web app** or the **Mac app**.

* If you select the **Mac app**, it will automatically open, allowing you to re-record the clip directly from your desktop.

* If you use the **web app**, you’ll be taken into Tella’s web recorder.

5\. **Record the new clip**:

* In the web recorder, click the red **Record** button to start capturing your new clip. You can replace the existing clip with either a camera-only recording or a screen and camera recording, depending on your needs.

* If replacing a **screen and camera recording**, click **Share Screen** to select the screen content, then proceed with the recording as usual.

6\. **Finalize the replacement**:

* Once your new recording is complete, it will automatically replace the selected clip in your video timeline. The rest of your video remains unchanged.


### Related topics

- [Can I combine two separate recordings into one video?](/docs/help/faq/combine-separate-recordings.md)
- [Record a video using the web app](/docs/help/recording/record-a-video-using-the-web-app.md)
- [Record faster with quick mode](/docs/help/recording/record-faster-with-quick-mode.md)
- [How to use clips](/docs/help/recording/use-clips.md)
- [Record a video using the Chrome extension](/docs/help/recording/record-a-video-using-the-chrome-extension.md)

---

## 134. Record a video using the Chrome extension

**URL:** https://www.tella.com/docs/help/recording/record-a-video-using-the-chrome-extension
**Raw markdown:** https://www.tella.com/docs/help/recording/record-a-video-using-the-chrome-extension.md
**Section:** `recording/record-a-video-using-the-chrome-extension`

> How to record your screen and camera with the Tella Chrome extension, from any tab.

<iframe src="https://www.tella.tv/video/cl8llm0q700030gmh228g6soq/embed?b=0&title=0&a=1&loop=0&t=0&muted=0&wt=0" width="100%" style={{ aspectRatio: "16/9", border: "none", borderRadius: "8px" }} allow="autoplay; fullscreen" />

With [**Tella for Chrome**](https://www.tella.com/chrome "https://www.tella.com/chrome"), you can record amazing videos from wherever you are inside Chrome.

You can combine multiple clips together, customize styles and layouts, and everything you say is automatically transcribed.

The result is better, more engaging videos for teaching people things, selling products, or just sharing your ideas.

### Here's how it works

**Install** the extension from the Chrome Store.

<img src="https://mintcdn.com/tella/Isiu-Cd8qYEzKYhq/help/images/recording/chrome-store.png?fit=max&auto=format&n=Isiu-Cd8qYEzKYhq&q=85&s=e3fdcf78ea63ced47340a2c3e94d7e28" alt="Chrome Store.png" width="2400" height="1350" data-path="help/images/recording/chrome-store.png" />

Make sure to **pin** it for easy access.

<img src="https://mintcdn.com/tella/Isiu-Cd8qYEzKYhq/help/images/recording/pin.png?fit=max&auto=format&n=Isiu-Cd8qYEzKYhq&q=85&s=6ea01602fbd00ca0ea990e540f9a57dc" alt="Pin.png" width="2400" height="1350" data-path="help/images/recording/pin.png" />

Now you can open Tella wherever you work or browse inside Chrome and start recording.

### Recording a video

To start recording, open the **extension**, then click **Share**.

<img src="https://mintcdn.com/tella/Isiu-Cd8qYEzKYhq/help/images/recording/open-extension.png?fit=max&auto=format&n=Isiu-Cd8qYEzKYhq&q=85&s=924e0e78aff9bbc45de6715e2ce6b2da" alt="Open Extension.png" width="2400" height="1350" data-path="help/images/recording/open-extension.png" />

<Tip>
  Once you start recording, you can change your screen selection by either stopping or cancelling the recording and pressing the "Share screen" button again
</Tip>

Now click the **red button** to start the recording.

<img src="https://mintcdn.com/tella/Isiu-Cd8qYEzKYhq/help/images/recording/record-chrome.png?fit=max&auto=format&n=Isiu-Cd8qYEzKYhq&q=85&s=5c2aa4cd6f6405be589e4630a48fa4ea" alt="Record_Chrome.png" width="2400" height="1350" data-path="help/images/recording/record-chrome.png" />

To start over, click **Restart** in the extension popup or floating recording controls. Tella asks you to confirm before permanently discarding the current take. Keep recording to continue, or confirm the restart to discard it and start again.

To cancel a recording, click **Cancel** in the extension popup or floating recording controls. Choose **Keep recording** to continue your take, or **Discard** to permanently delete it.

When you're done, hover over the **toolbar** and click **Stop**.

<img src="https://mintcdn.com/tella/Isiu-Cd8qYEzKYhq/help/images/recording/stop.png?fit=max&auto=format&n=Isiu-Cd8qYEzKYhq&q=85&s=f02b5fb9ddfb0ef5bd729cd8a275c2cb" alt="Stop.png" width="2400" height="1350" data-path="help/images/recording/stop.png" />

Tella uploads and saves your recording in the background so that it's ready to watch and share instantly.

You can **edit** your videos, **share** them as a link on the web, or **download** them as an MP4 file.

<img src="https://mintcdn.com/tella/Isiu-Cd8qYEzKYhq/help/images/recording/share.png?fit=max&auto=format&n=Isiu-Cd8qYEzKYhq&q=85&s=6604e0f8ab3682543554d122713c6cbf" alt="Share.png" width="2400" height="1350" data-path="help/images/recording/share.png" />

### Use Auto Zoom with tab recordings

When you share a Chrome tab, Tella records your cursor movement and clicks. You can use this cursor data to [generate zooms automatically](/docs/help/editing/add-a-zoom) or make a zoom follow your cursor in the editor.

<Note>
  Cursor data is not available when you record a window or your entire screen.
</Note>

### Choose your recording resolution

The camera and screen previews each have a **resolution pill** in the corner. Click the pill to pick the resolution you want to capture at — up to **1080p** for the camera and up to **4K** for the screen.

<Note>
  All camera resolutions remain available in the picker. If your webcam can't capture at the exact resolution you choose, Chrome uses the nearest resolution the camera supports and the picker updates to show what's being captured.
</Note>

### Switch between quick mode and multiple clips

Recording settings live in the extension's **Settings** panel. Click the **…** menu in the top-right corner of the popup and choose **Settings**, then under **Recording mode** pick:

* **Quick** — stop recording and you're taken straight to the view page with the share link already copied. Each recording becomes its own standalone video.
* **Multi-clip** — record several clips back-to-back and combine them into a single video before sharing.

See [record faster with quick mode](/docs/help/recording/record-faster-with-quick-mode) and [use clips](/docs/help/recording/use-clips) for the full walkthroughs.

### Turn the countdown on or off

By default, Tella shows a three-second countdown before recording starts. To skip it, open the **…** menu, choose **Settings**, and turn off **Countdown**. Tella remembers your choice for future recordings.

### See yourself while you record

Turn on **Picture-in-picture** in the same **Settings** panel to get a floating window with your camera preview, timer, and recording controls that stays on top while you record. See [see yourself while recording with picture-in-picture](/docs/help/recording/see-yourself-while-recording-with-picture-in-picture) for details, including why it isn't available for entire-screen recordings.

### Advanced recording

This time, instead of just recording a presentation, you'll record an introduction clip before the presentation.

For that, switch to **multiple clips** and then record an intro clip of just your camera.

<img src="https://mintcdn.com/tella/Isiu-Cd8qYEzKYhq/help/images/recording/multi.png?fit=max&auto=format&n=Isiu-Cd8qYEzKYhq&q=85&s=dec1ec83602a2abf2bdf9117b630b6aa" alt="Multi.png" width="2400" height="1350" data-path="help/images/recording/multi.png" />

Here's where you would record your introduction clip where you can explain what's about to be presented in the recording.

Click **Stop** to save the first clip in your video.

<img src="https://mintcdn.com/tella/Isiu-Cd8qYEzKYhq/help/images/recording/stop-recording.png?fit=max&auto=format&n=Isiu-Cd8qYEzKYhq&q=85&s=c470de34624f1f00f45f221e872feda7" alt="Stop recording.png" width="2400" height="1350" data-path="help/images/recording/stop-recording.png" />

You can see that indicated by the **one icon** on your screen.

<img src="https://mintcdn.com/tella/Isiu-Cd8qYEzKYhq/help/images/recording/done.png?fit=max&auto=format&n=Isiu-Cd8qYEzKYhq&q=85&s=f6358dbb6bd024c58c2826a2aa0f33cf" alt="Done.png" width="2400" height="1350" data-path="help/images/recording/done.png" />

Now click **Share screen** and record your second clip — this time, the **presentation**.

<img src="https://mintcdn.com/tella/Isiu-Cd8qYEzKYhq/help/images/recording/share-screen.png?fit=max&auto=format&n=Isiu-Cd8qYEzKYhq&q=85&s=7b7e5e4d94067439d653dcb1aacab880" alt="Share Screen.png" width="2400" height="1350" data-path="help/images/recording/share-screen.png" />

Once done recording with the second clip, you can see that it's indicated by the **two icon**.

<img src="https://mintcdn.com/tella/Isiu-Cd8qYEzKYhq/help/images/recording/done-2.png?fit=max&auto=format&n=Isiu-Cd8qYEzKYhq&q=85&s=6515469c06bdad7a55fbf2748ca473fe" alt="Done 2.png" width="2400" height="1350" data-path="help/images/recording/done-2.png" />

**Tella on Chrome** lets you record as many clips as you like in a row that will all be combined together in a single video.

When you're ready to edit your clips, click **Done** to see all the clips you recorded in the **Tella editor**.

<img src="https://mintcdn.com/tella/Isiu-Cd8qYEzKYhq/help/images/recording/edit.png?fit=max&auto=format&n=Isiu-Cd8qYEzKYhq&q=85&s=fee04e3baa480a37d245e93c51907c2c" alt="Edit.webp" width="2400" height="1350" data-path="help/images/recording/edit.png" />

Once you're done editing, click **Finish** to share your video.


### Related topics

- [Record a video using the Windows app](/docs/help/recording/record-a-video-using-the-windows-app.md)
- [Record a video using the Mac app](/docs/help/recording/record-a-video-using-the-mac-app.md)
- [Record a video using the web app](/docs/help/recording/record-a-video-using-the-web-app.md)
- [Permissions for camera, mic & screen on the web app and Chrome extension](/docs/help/recording/grant-permissions-for-camera-mic-screen-on-the-web-app-and-chrome-extension.md)
- [iPhone demos using QuickTime](/docs/help/tips/i-phone-demos-using-quicktime.md)

---

## 135. Record a video using the Mac app

**URL:** https://www.tella.com/docs/help/recording/record-a-video-using-the-mac-app
**Raw markdown:** https://www.tella.com/docs/help/recording/record-a-video-using-the-mac-app.md
**Section:** `recording/record-a-video-using-the-mac-app`

> Record native 4K screen recordings with system audio using the Tella Mac app.

<iframe src="https://www.tella.tv/video/clfu2hlel00930fihahd566v7/embed?b=0&title=0&a=1&loop=0&t=0&muted=0&wt=0" width="100%" style={{ aspectRatio: "16/9", border: "none", borderRadius: "8px" }} allow="autoplay; fullscreen" />

[Tella for Mac](https://tella.com/mac "https://tella.com/mac") records natively in **4K** with built-in **system audio** capture. Record from your dock, then edit and share on the web.

### Install and sign in

1. Download Tella for Mac from the [direct download link](https://mac.tella.tv/Tella.dmg) or by clicking **Record** in the web app and choosing **Tella for Mac**.

2. Open the downloaded `.dmg` file and drag Tella to your Applications folder.

3. Launch Tella from Applications and sign in with the same account you use on the web.

<Note>
  The Mac app requires **macOS 13.0 (Ventura)** or later.
</Note>

### Start a recording

1. Click the Tella icon in your dock or menu bar.

2. Choose what you want to record — your screen, camera, or both.

3. If recording your screen, use **Select Area** to capture exactly the portion of the screen you want. You can drag to select any region, or pick a specific window.

4. Click the **red record button** to start recording.

<Note>
  If your **camera is on**, you must also have a **microphone selected** before you can start recording. The record button stays disabled until a mic is picked — this applies whether you're recording camera only or camera + screen. Screen-only recordings don't require a mic.
</Note>

<Tip>
  Tella records your camera and screen as **two separate streams** and excludes the Tella UI from the final video. This gives you a clean recording that you can arrange with layouts in the editor.
</Tip>

### Pause and resume a recording

You can pause your recording at any time and resume when you're ready — no need to start a new clip just because you need a moment.

1. While recording, click the **pause button** in the recording controls.

2. The recording pauses. Take your time — gather your thoughts, check your notes, or handle an interruption.

3. Click the **resume button** to continue recording from where you left off.

The paused section is seamlessly removed, so your final video plays as one continuous take. This is different from [clips](/docs/help/recording/use-clips), where you stop and start separate segments. Use pause when you need a break within a single segment, and clips when you want to re-record or change your setup between segments.

### Use speaker notes

The Mac app includes a **floating notepad** that you can position anywhere on screen while recording. Write your script, bullet points, or talking points — they're visible to you but never appear in the final video.

This is especially useful during screen recordings, since the notepad floats above your other windows without being captured. See [speaker notes](/docs/help/recording/use-speaker-notes-while-recording) for details.

### Record system audio

The Mac app captures system audio natively — no extra software required. Click the **music note icon** in the recording controls to enable it. This captures all desktop sound (app audio, browser audio, etc.) alongside your microphone.

See [record system audio](/docs/help/troubleshooting/record-system-audio) for setup details and troubleshooting.

### Record with multiple monitors

If you have multiple displays connected, Tella lets you choose which screen to record. Select your preferred display when setting up the recording area, or use **Select Area** to capture a region on any connected monitor.

### Camera effects

The Mac app supports the video effects available for your macOS version and selected camera. Open the camera menu using the **arrow** next to the camera button, then choose an option under **Apple Effects**. Use **Portrait** to blur your background. On macOS 15 or later, **Background** may also be available, letting you choose a color gradient, system wallpaper, or your own photo. See [change your camera background](/docs/help/recording/blur-your-camera-background) for details.

### Record in 4K

The Mac app records natively at your display's full resolution, up to **4K**. This is higher quality than browser-based recording, which is limited by browser encoding capabilities. No extra settings needed — Tella automatically captures at the highest quality your hardware supports.

### Finish and edit

When you're done recording:

1. Click **Preview** to stop recording and open your video in the web editor.

2. From the editor, you can trim, add layouts, apply zooms, and more — then share a link or export.

<Tip>
  Videos recorded with the Mac app support **auto zoom**, which generates zooms based on where you clicked during the recording. See [add a zoom](/docs/help/editing/add-a-zoom) for details.
</Tip>

### Mac app vs. web app

| Feature             | Mac app                             | Web app                                              |
| ------------------- | ----------------------------------- | ---------------------------------------------------- |
| Max resolution      | 4K (native)                         | Limited by browser                                   |
| System audio        | Built-in                            | Browser tab audio only                               |
| Pause recording     | Yes                                 | No                                                   |
| Area selection      | Drag to select any region or window | Browser screen-share picker (screen, window, or tab) |
| Speaker notes       | Floating notepad (not captured)     | Fixed panel                                          |
| Auto zoom in editor | Yes                                 | No                                                   |
| Background blur     | Yes                                 | Yes                                                  |
| Multi-monitor       | Yes                                 | Depends on browser                                   |
| Clips               | Yes                                 | Yes                                                  |

### Troubleshooting

* **Can't record?** Check your macOS permissions — see [screen, camera, and mic permissions](/docs/help/mac-app/cant-record-on-mac-check-screen-camera-and-mic-permissions).
* **Low disk space warning?** See [low disk space](/docs/help/mac-app/mac-app-low-disk-space-warning).
* **Can't edit your recording?** Make sure you're signed into the same account on both the Mac app and the web — see [troubleshooting Mac app editing](/docs/help/troubleshooting/cant-edit-video-recorded-with-mac-app).
* **Audio sync issues with XLR microphones?** See [fix audio sync](/docs/help/troubleshooting/fix-audio-sync-for-xlr-microphones).


### Related topics

- [Mac app system requirements](/docs/help/mac-app/mac-app-system-requirements.md)
- [Record a video using the web app](/docs/help/recording/record-a-video-using-the-web-app.md)
- [I can't edit the video I just recorded on the Tella Mac app](/docs/help/troubleshooting/cant-edit-video-recorded-with-mac-app.md)
- [Record a video using the Windows app](/docs/help/recording/record-a-video-using-the-windows-app.md)
- [Record a video using the Chrome extension](/docs/help/recording/record-a-video-using-the-chrome-extension.md)

---

## 136. Record a video using the web app

**URL:** https://www.tella.com/docs/help/recording/record-a-video-using-the-web-app
**Raw markdown:** https://www.tella.com/docs/help/recording/record-a-video-using-the-web-app.md
**Section:** `recording/record-a-video-using-the-web-app`

> Record from your browser with camera, microphone, screen sharing, quick mode, and clips in Tella.

<iframe src="https://www.tella.tv/video/cmd8smb6p002w0bl87ghw7ndy/embed?b=0&title=0&a=1&loop=0&t=0&muted=0&wt=0" width="100%" style={{ aspectRatio: "16/9", border: "none", borderRadius: "8px" }} allow="autoplay; fullscreen" />

This article walks you through recording your first video in Tella using the web app, from setting up your camera and microphone to recording multiple clips and opening the editor.

<Note>
  On phones and tablets, the web recorder opens in a simplified quick-mode flow. You can record with your camera and microphone, then Tella opens the video view page when you stop. Multiple clips, the editor, speaker notes, and background blur are desktop-only.
</Note>

### Start a new recording in the web app

1. In Tella, click **record**.

2. When you’re asked to choose an app, select **web app**.

   * You can also choose [Tella for Mac](/docs/help/recording/record-a-video-using-the-mac-app) or [Tella for Windows](/docs/help/recording/record-a-video-using-the-windows-app) for native 4K recording with system audio capture.

   * On phones and tablets, Tella skips the app chooser and opens the web recorder directly.

#### Allow camera and microphone access

1. When your browser prompts you, allow Tella access to **both** your camera and microphone.

2. Confirm your mic is picking up sound by looking for the **green bar** on the microphone icon.

3. Confirm you can see a **camera preview** on screen.

#### Choose your devices

* Use the camera and microphone buttons to toggle each one on or off.

* Use the arrows next to each icon to choose which camera or microphone you want to use.

<Tip>
  To record your screen without being on camera, toggle the camera off before recording. You can also turn off the microphone if you only need a silent screen capture. See [Choose what to record](/docs/help/recording/choose-what-to-record) for more on the different recording combinations.
</Tip>

### Record your first clip

1. Click the **red record** button to start.

2. Wait for the countdown, then start speaking once recording begins.

3. While recording, you can:

   * **Cancel** to discard the current take and return to the setup screen. Tella asks you to choose **Keep recording** or **Discard recording** first, so an accidental click won't delete your recording.

   * **Restart** to quickly start over with a new countdown

   * Dismiss the countdown if you don’t need it

4. Click the **red** button again to stop recording.

5. Your clip will appear in the clip bar at the bottom of the recorder.

#### Record additional clips (recommended)

Tella is designed for recording in separate clips, then combining them into one video in the editor. This makes recording easier than trying to get everything right in a single long take.

Multiple clips are available when you record from a computer. On mobile, each recording is saved as its own quick-mode video.

After you finish your first clip, you can either:

* Click **preview** to go to the editor, or

* Stay in the recorder and record your next clip

#### Record your screen (screen + camera)

1. Click **share screen**.

2. Select what you want to share (for example, a browser tab), then confirm.

3. Make sure you can see a preview of the screen you’re about to record, along with your camera preview.

4. Click the **red record** button to start your next clip.

5. Switch to the tab or window you’re recording and run through your demo.

6. When you’re done, switch back to Tella and click the **red** button to stop.

7. Confirm the new screen recording clip appears in the clip bar.

<Note>
  Screen sharing on mobile depends on your browser. If it is available, Tella shows a **Share screen** button in the mobile recorder. On iPhone and iPad, Safari can stop the screen share when you leave Safari.
</Note>

### Open the editor

When you’re finished recording, click **preview** to open the editor, where you can edit your clips into a single video and share it.


### Related topics

- [Getting started with Tella](/docs/help/introduction/getting-started.md)
- [Record a video using the Windows app](/docs/help/recording/record-a-video-using-the-windows-app.md)
- [Record a video using the Mac app](/docs/help/recording/record-a-video-using-the-mac-app.md)
- [Record a video using the Chrome extension](/docs/help/recording/record-a-video-using-the-chrome-extension.md)
- [Permissions for camera, mic & screen on the web app and Chrome extension](/docs/help/recording/grant-permissions-for-camera-mic-screen-on-the-web-app-and-chrome-extension.md)

---

## 137. Record a video using the Windows app

**URL:** https://www.tella.com/docs/help/recording/record-a-video-using-the-windows-app
**Raw markdown:** https://www.tella.com/docs/help/recording/record-a-video-using-the-windows-app.md
**Section:** `recording/record-a-video-using-the-windows-app`

> Record native 4K screen recordings with system audio using the Tella Windows app.

[Tella for Windows](https://tella.com/windows) records natively in **4K** with built-in **system audio** capture. Record from your desktop, then edit and share on the web.

<Note>
  The Windows app is currently in **Beta**.
</Note>

### Install and sign in

1. Download Tella for Windows:
   * **Most PCs (Intel/AMD):** [TellaSetup.exe](https://windows.tella.tv/download/TellaSetup.exe)
   * **Surface Pro X or Snapdragon (ARM):** [TellaSetup-arm64.exe](https://windows.tella.tv/download/TellaSetup-arm64.exe)
2. Run the installer and follow the prompts.
3. Launch Tella and sign in with the same account you use on the web.

<Note>
  The Windows app requires **Windows 10 or later**.
</Note>

<Tip>
  You can also get the app straight from the web: click **record** in Tella, then choose **Tella for Windows** on the Choose screen to download and open it.
</Tip>

### Start a recording

1. Open Tella from the Start menu or your desktop.
2. Choose what you want to record — your screen, camera, or both.
3. If recording your screen, choose which display you want to record.
4. Click the **red record button** to start recording.

<Note>
  Single-window capture is not available yet in the Windows app — screen recording captures the whole display. To record a single window or browser tab, use the [Chrome extension](/docs/help/recording/record-a-video-using-the-chrome-extension) or [web app](/docs/help/recording/record-a-video-using-the-web-app), which use the browser's screen-share picker.
</Note>

<Note>
  If your **camera is on**, you must also have a **microphone selected** before you can start recording. The record button stays disabled until a mic is picked — this applies whether you're recording camera only or camera + screen. Screen-only recordings don't require a mic.
</Note>

<Tip>
  Tella records your camera and screen as **two separate streams** and excludes the Tella UI from the final video. This gives you a clean recording that you can arrange with layouts in the editor.
</Tip>

### Record system audio

The Windows app captures system audio natively — no extra software required. Toggle system audio on in the recording controls to capture all desktop sound (app audio, browser audio, etc.) alongside your microphone.

### Hide or show your cursor

You can choose to show or hide your cursor in recordings. Hiding the cursor is useful for clean product demos and tutorials where you don't want pointer movement to distract from the content.

### Pause and resume

Use **Pause** when you need a break without ending the recording. Resume when you're ready to continue. Pausing keeps everything in the same clip; stop and start a new recording when you want a separate clip.

### Use speaker notes

Open **Speaker Notes** to keep a movable teleprompter window above your other apps while you record. You can change its transparency, and it does not appear in the final video. See [use speaker notes while recording](/docs/help/recording/use-speaker-notes-while-recording#windows-app).

### Customize recording shortcuts

Open the Windows app settings to configure shortcuts for:

* Starting and stopping a recording.
* Pausing and resuming.
* Canceling or restarting.
* Opening Speaker Notes.

Tella warns you if a shortcut is already used by another app or could not be registered. Choose another combination when that happens. See [keyboard shortcuts](/docs/help/tips/keyboard-shortcuts#windows-app-recording-shortcuts).

### Finish, share, and edit

When you're done recording:

1. Stop the recording to open the video's quick-share page.
2. Copy the share link, or click **Edit** to open the web editor.
3. In the editor, you can cut sections, add layouts, apply zooms, and more.

<Tip>
  Videos recorded with the Windows app support **auto zoom**, which generates zooms based on where you clicked during the recording. See [add a zoom](/docs/help/editing/add-a-zoom) for details.
</Tip>

### Windows app vs. web app

| Feature             | Windows app        | Web app                     |
| ------------------- | ------------------ | --------------------------- |
| Max resolution      | 4K (native)        | Limited by browser          |
| System audio        | Built-in           | Browser tab audio only      |
| Area selection      | Whole display only | Browser screen-share picker |
| Hide cursor         | Yes                | No                          |
| Pause and resume    | Yes                | No                          |
| Speaker notes       | Yes                | Yes                         |
| Auto zoom in editor | Yes                | No                          |
| Background blur     | No                 | Yes                         |
| Clips               | Yes                | Yes                         |


### Related topics

- [Windows app system requirements](/docs/help/windows-app/windows-app-system-requirements.md)
- [Can't record on Windows? Check camera and mic permissions.](/docs/help/windows-app/cant-record-on-windows-check-camera-mic-permissions.md)
- [Record a video using the Mac app](/docs/help/recording/record-a-video-using-the-mac-app.md)
- [Record a video using the web app](/docs/help/recording/record-a-video-using-the-web-app.md)
- [Record a video using the Chrome extension](/docs/help/recording/record-a-video-using-the-chrome-extension.md)

---

## 138. Record camera only on Mac

**URL:** https://www.tella.com/docs/help/recording/record-camera-only-on-mac
**Raw markdown:** https://www.tella.com/docs/help/recording/record-camera-only-on-mac.md
**Section:** `recording/record-camera-only-on-mac`

> Record a talking-head video using just your webcam in the Tella Mac app — no screen recording.

Sometimes you just want to record yourself talking — an intro, a quick update, or a personal message. The Mac app makes this easy: skip screen sharing and record with your camera only.

### Start a camera-only recording

1. Click the Tella app in your dock or menu bar.

2. Make sure your **camera is on** — you should see a preview of yourself.

3. **Don't select a screen area.** Simply skip the screen-sharing step and click the **red record button** to start.

Tella will only record your camera and microphone, giving you a clean talking-head video.

### Choose your camera and microphone

Click the **dropdown arrows** next to the camera and microphone buttons to switch between available devices. This is useful if you have an external webcam or a dedicated microphone connected.

### Apply camera effects

The Mac app supports the video effects available for your macOS version and selected camera. Open the camera menu using the **arrow** next to the camera button, then choose an option under **Apple Effects**. Use **Portrait** to blur your background. On macOS 15 or later, **Background** may also be available, letting you choose a color gradient, system wallpaper, or your own photo. See [change your camera background](/docs/help/recording/blur-your-camera-background) for details.

### Edit your talking-head video

When you're done recording, click **Preview** to open the video in the web editor. From there you can:

* [Trim and split clips](/docs/help/editing/trim-and-split-clips) to cut out mistakes.
* [Pick a background](/docs/help/editing/pick-a-background) to place your camera on a styled canvas.
* [Use layouts](/docs/help/editing/use-layouts) to resize and position your camera.
* [Mirror or flip your camera](/docs/help/editing/mirror-or-flip-your-camera) if needed.

<Tip>
  Want to mix camera-only clips with screen recordings? Use [clips](/docs/help/recording/use-clips) to record multiple segments — start with a camera-only intro, then add a screen recording clip.
</Tip>


### Related topics

- [Can't record on Mac? Check screen, camera, and mic permissions.](/docs/help/mac-app/cant-record-on-mac-check-screen-camera-and-mic-permissions.md)
- [Record a video using the Mac app](/docs/help/recording/record-a-video-using-the-mac-app.md)
- [Can I record with multiple cameras?](/docs/help/faq/multiple-cameras.md)
- [Re-record clips](/docs/help/recording/re-record-clips.md)
- [Minimum usage requirements](/docs/help/faq/usage-requirements.md)

---

## 139. Record faster with quick mode

**URL:** https://www.tella.com/docs/help/recording/record-faster-with-quick-mode
**Raw markdown:** https://www.tella.com/docs/help/recording/record-faster-with-quick-mode.md
**Section:** `recording/record-faster-with-quick-mode`

> Skip the editor and get a shareable link the moment you stop recording, on the web app, Mac app, and Chrome extension.

Quick mode is the fastest way to record and share a video in Tella. Instead of landing in the editor after recording, you're taken straight to the view page with the share link already copied to your clipboard — ready to paste into Slack, email, or a message.

In quick mode, **each recording becomes its own standalone video** with its own share link. This is the mode to use if you want one recording to equal one video, rather than having your recordings combined into clips.

Use quick mode when you want to send a video in the flow of work and don't need to trim, add zooms, or rearrange clips. Switch to **multiple clips** mode when you want to record several segments and combine them into a single video before sharing — see [use clips](/docs/help/recording/use-clips).

### Enable quick mode in the web app

1. In Tella, click **record** to open the recorder.

2. In the bottom toolbar, find the mode button on the right side. It shows either a **bolt icon** (quick mode) or a **stack icon** (multiple clips).

3. Click the button and choose **Quick mode** from the dropdown.

<Note>
  On phones and tablets, Tella uses quick mode automatically. The mode dropdown and multiple-clips flow are only available when you record from a computer.
</Note>

<Tip>
  New accounts start in the mode that matches the goals you pick during onboarding — if you only choose **Quick video messages** you'll start in quick mode; pick any longer format like product demos or social videos and you'll start in multiple clips mode. Tella remembers your choice, so the recorder opens in the mode you last used.
</Tip>

### Enable quick mode in the Mac app

1. Open [Tella for Mac](/docs/help/recording/record-a-video-using-the-mac-app) from your dock or menu bar.

2. On the recording setup screen, choose **Quick mode** from the mode selector. As on the web, the bolt icon means quick mode is on; the stack icon means you'll record multiple clips.

3. Pick your camera, microphone, and what to record as usual, then click the **red record button**.

### Enable quick mode in the Chrome extension

1. Open the [Tella Chrome extension](/docs/help/recording/record-a-video-using-the-chrome-extension) from your toolbar.

2. Click the **…** menu in the top-right corner of the popup, choose **Settings**, and under **Recording mode** select **Quick**.

3. Pick your camera and microphone, choose what to record, then click the **red record button**. When you stop — either from the on-screen toolbar or Chrome's "Stop sharing" bar — Tella takes you straight to the view page with the share link copied.

### Record and share

1. Record your video — a single clip, no pauses needed.

2. When you're done, click the **red stop button**.

3. Tella skips the editor and opens the **view page** for your video. The share link is automatically copied to your clipboard, and you'll see a **"Link copied"** confirmation.

4. Paste the link anywhere you want to share it.

<Note>
  Quick mode is designed for single-take recordings. If you need to record several clips and stitch them together, switch to **multiple clips** mode instead — see [use clips](/docs/help/recording/use-clips).
</Note>

### Record each video separately instead of as clips

If you want every recording to be saved as its own separate video — rather than several recordings combined into one video as clips — quick mode is how you do it.

In **multiple clips** mode, each new recording you start from the same video is added as another clip and combined into that single video when you share or export. Closing and reopening Tella between recordings doesn't separate them; the recording mode is what controls this. To get one standalone video per recording, switch the recorder to **quick mode**.

There's no separate "disable clips" setting — quick mode is the toggle. Once it's on, Tella remembers the preference, so every new recording opens in quick mode and saves as its own video until you switch back.

<Tip>
  Already recorded everything as clips in one video and want them split out? Open the video in the editor and use [trim and split](/docs/help/editing/trim-and-split-clips), or [remix and reuse](/docs/help/editing/remix-and-reuse-videos-and-clips) to pull a clip into its own video. Going forward, record in quick mode to avoid combining them in the first place.
</Tip>

### Edit a quick-mode video later

Quick mode skips the editor, but your video is saved like any other Tella recording. Open it from your library and click **edit** any time you want to trim, add zooms, change layouts, or adjust subtitles. Your existing share link keeps working — edits update the video in place.

### Switch back to multiple clips mode

Open the mode selector and choose **Multiple clips**. Tella will keep that preference until you switch it again.


### Related topics

- [Record a video using the Chrome extension](/docs/help/recording/record-a-video-using-the-chrome-extension.md)
- [FAQ](/docs/help/introduction/faq.md)
- [How to use clips](/docs/help/recording/use-clips.md)
- [Low-res mode (edit faster)](/docs/help/editing/low-res-mode.md)
- [Mac App](/docs/changelog/mac-app.md)

---

## 140. Record a slideshow presentation

**URL:** https://www.tella.com/docs/help/recording/record-slideshow-presentation
**Raw markdown:** https://www.tella.com/docs/help/recording/record-slideshow-presentation.md
**Section:** `recording/record-slideshow-presentation`

> How to record a PowerPoint, Keynote, or Google Slides presentation in Tella with your camera on screen.

<iframe src="https://www.tella.tv/video/vid_cmjuaw45z00lt04kzb8w30n12/embed?b=0&title=0&a=1&loop=0&t=0&muted=0&wt=0" width="100%" style={{ aspectRatio: "16/9", border: "none", borderRadius: "8px" }} allow="autoplay; fullscreen" />

You can record a PowerPoint or slideshow presentation in Tella by sharing your entire screen, presenting your slides, and then trimming the recording to keep only the presentation.

### Before you start

* Open your presentation in the tool you use (for example, Google Slides, Canva, or PowerPoint).

* Open Tella on the web and get ready to start a new recording.

### Record your slideshow presentation

1. In Tella, start a new recording.

2. Click **Share screen**.

3. Select **Entire screen** and confirm the share.

4. Click to start recording. You will see a countdown.

5. Switch back to your slideshow.

6. Start presenting your slideshow.

7. Advance through your slides until you reach the end of your presentation.

8. When you are done, exit the slideshow (for example, press escape).

9. Switch back to Tella and stop the recording.

### Preview and trim your recording

1. Click **Preview**.

2. Adjust the crop.

   * Crop the video down to just the window area you want to show (for example, only your slideshow window).

3. Trim the start of the recording.

   * Cut everything before your presentation begins.

4. Trim the end of the recording.

   * Cut everything after your presentation ends and delete the extra end section.

After trimming, you will have a clean recording that includes only the bulk of your slideshow presentation.


### Related topics

- [Record a video using the Chrome extension](/docs/help/recording/record-a-video-using-the-chrome-extension.md)
- [How to use clips](/docs/help/recording/use-clips.md)
- [Multiple layouts](/docs/help/editing/use-multi-layouts.md)
- [Auto layouts](/docs/help/editing/use-auto-layouts.md)
- [Change canvas size](/docs/help/editing/change-canvas-size.md)

---

## 141. Recover a cancelled or errored recording

**URL:** https://www.tella.com/docs/help/recording/recover-a-cancelled-recording
**Raw markdown:** https://www.tella.com/docs/help/recording/recover-a-cancelled-recording.md
**Section:** `recording/recover-a-cancelled-recording`

> My recording was cancelled, crashed, errored, or failed before it saved and it never made it to my library or the Trash. How to recover a recording that didn't finish — browser crash, tab closed, app quit, network dropped, upload stuck. Don't delete it, don't clear site data, keep the desktop app installed.

This guide is for a recording that **never became a finished video** — it was cancelled, the app or tab closed, the recorder crashed, the network dropped, or it errored out before it saved. Because it never finished, it won't be in your library and it **won't be in the Trash** either.

<Note>
  Looking for a video that you deleted? Deleted videos go to the **Trash** for 30 days — see [How can I recover a deleted video?](/docs/help/account/recover-deleted-video). To bring back a single clip you removed from the timeline, see [How can I recover a deleted clip?](/docs/help/recording/recover-a-deleted-clip). This page is only for recordings that **never finished saving**.
</Note>

### Do these things right now

A recording that didn't finish can almost always still be recovered — as long as the original recorded data still exists. Before you do anything else:

<Warning>
  **Don't delete the recording.** Deleting a stuck or cancelled recording is the one action that can make it permanently unrecoverable.
</Warning>

* **Don't clear your browser site data, cookies, or storage** if you recorded on the web app or Chrome extension. The in-progress recording data can live in your browser's storage, and clearing it removes the source we'd recover from.
* **Keep the desktop app installed** if you used the Mac or Windows app. Don't uninstall it and don't delete its files — the local recording on your machine is what makes recovery possible.
* **Leave the recorder open** if it's still open. Closing it won't help and may stop an upload that's still trying to finish.

The sooner you reach out, the better the odds — recovery depends on the source data still being present.

### Find your recording's local files (Mac app)

The Mac app keeps the recorded files on your computer, which is what we use to recover a recording that didn't finish uploading.

1. Open the Tella Mac app.
2. In the **menu bar**, go to **Help → Open Video Folder**.
3. This opens the folder where Tella stores your recordings. Take a **screenshot** of this folder (or note the files inside) to send to support.

<Tip>
  Don't move, rename, or delete anything in this folder before contacting support — these files are the source we recover from.
</Tip>

### Find your recording's local files (Windows app)

If you used the Windows app, keep the app installed and don't clear its data. Note the **approximate date and time** you recorded so support can locate the recording on our end.

### Contact support as soon as possible

Reach out via the in-app chat (the **?** Help button) or email [support@tella.com](mailto:support@tella.com). Recovery is most likely while the source data still exists, so contact us promptly and include:

* The approximate **date and time** of the recording
* Which **recorder** you used: web app, Chrome extension, Mac app, or Windows app
* What happened (cancelled, crashed, app/tab closed, network dropped, errored, stuck uploading)
* The recording's **rough length**
* A **share link**, if one was ever created
* **Mac app:** a screenshot of your video folder (**menu bar → Help → Open Video Folder**)

See [support availability](/docs/help/support/support-availability) for response times.

<Note>
  Recordings can often be recovered on our end even when they never appeared in your library. The most important things are to act quickly and to **not** delete the recording, clear site data, or uninstall the app in the meantime.
</Note>

### Related

* [I can't find my recording](/docs/help/troubleshooting/cant-find-my-recording) — start here if you're not sure whether the recording finished
* [Why is my video taking so long to upload?](/docs/help/troubleshooting/why-is-my-video-taking-so-long-to-upload) — for a recording that's still uploading but stuck at a fixed percentage


### Related topics

- [I can't find my recording](/docs/help/troubleshooting/cant-find-my-recording.md)
- [How can I recover a deleted video?](/docs/help/account/recover-deleted-video.md)
- [How can I recover a deleted clip?](/docs/help/recording/recover-a-deleted-clip.md)
- [Why is my video taking so long to upload?](/docs/help/troubleshooting/why-is-my-video-taking-so-long-to-upload.md)
- [Mac App](/docs/changelog/mac-app.md)

---

## 142. How can I recover a deleted clip?

**URL:** https://www.tella.com/docs/help/recording/recover-a-deleted-clip
**Raw markdown:** https://www.tella.com/docs/help/recording/recover-a-deleted-clip.md
**Section:** `recording/recover-a-deleted-clip`

> How to bring back a clip you removed from your video by mistake. Removed clips are only taken out of the timeline.

If you removed a clip from a video by mistake, you can bring it back — removed clips aren't gone, they're just taken out of the timeline.

<Note>
  Looking to restore a whole **video** instead of a single clip? Deleted videos go to the Trash for 30 days. See [How can I recover a deleted video?](/docs/help/account/recover-deleted-video).
</Note>

#### Undo a clip you just removed

When you remove a clip, a **Clip removed** toast appears at the bottom of the editor with an **Undo** button. Click **Undo** to put the clip straight back into the timeline.

#### Restore a clip later

If you've already moved on or reloaded the editor, you can still recover a removed clip:

1. Open the video in the editor

2. Click the **Add clip** button at the bottom of the timeline

3. Choose **Restore removed clip** from the dropdown (this option only appears when the video has at least one removed clip)

4. Preview the removed clips in the grid and click the one you want to restore back into the timeline

For more on working with clips, see [How to use clips](/docs/help/recording/use-clips).


### Related topics

- [Recover a cancelled or errored recording](/docs/help/recording/recover-a-cancelled-recording.md)
- [How can I recover a deleted video?](/docs/help/account/recover-deleted-video.md)
- [I can't find my recording](/docs/help/troubleshooting/cant-find-my-recording.md)
- [How to use clips](/docs/help/recording/use-clips.md)
- [Delete a workspace](/docs/help/admin/delete-workspace.md)

---

## 143. See yourself while recording with picture-in-picture

**URL:** https://www.tella.com/docs/help/recording/see-yourself-while-recording-with-picture-in-picture
**Raw markdown:** https://www.tella.com/docs/help/recording/see-yourself-while-recording-with-picture-in-picture.md
**Section:** `recording/see-yourself-while-recording-with-picture-in-picture`

> Turn on picture-in-picture in the Tella Chrome extension to keep a floating camera preview and recording controls on top of everything while you record.

Picture-in-picture (Beta) opens a small floating window with your camera preview, a timer, and the recording controls while you record with the Chrome extension. It stays on top of whatever you're doing and follows you across tabs and apps, so you can see yourself and stop, restart, or cancel without hunting for the extension.

Because it's a separate window and not part of the page, it never shows up in your recording.

### Turn on picture-in-picture

1. Open the Tella Chrome extension.
2. Click the **…** menu in the top-right corner of the popup and choose **Settings**.
3. Turn on **Picture-in-picture**.

Tella remembers your choice for future recordings. Turn it off from the same place.

<Note>
  Picture-in-picture is only available in Google Chrome. The setting is hidden in other Chromium browsers such as Arc, Brave, Edge, and Opera.
</Note>

### What you'll see while recording

The floating window opens when you start a recording that includes your screen (a tab or a window):

* **Screen + camera** — your camera preview with the timer and stop button on top of it.
* **Screen only** — a compact window with just the timer and controls.

Below the preview you'll find **Restart** and **Cancel**. Both ask you to confirm before discarding the current take.

Camera-only recordings don't use the floating window — the extension popup stays as your recording UI.

### Record your entire screen

Picture-in-picture is not available for **Entire screen** recordings, since the floating window would end up in the video. While the setting is on, the share picker only offers tabs and windows. To record your entire screen, turn picture-in-picture off first.

### Multi-clip recordings

In [Multi-clip mode](/docs/help/recording/use-clips), the window stays open between clips. When you stop a clip it shows a **Preview** button with your clip count, and you can start the next clip straight from the window.

### Close or bring back the window

* **Close it** with the **X** in its title bar. It stays closed for the rest of that recording, and the recording keeps going — open the extension from its toolbar icon to stop or cancel.
* **Reloading or navigating** the tab you're recording closes the window (Chrome requires a click to reopen it). Click anywhere on the page and it comes back.

If the window can't open at all, Tella falls back to the usual on-screen recording toolbar.


### Related topics

- [Record a video using the Chrome extension](/docs/help/recording/record-a-video-using-the-chrome-extension.md)
- [Can I combine two separate recordings into one video?](/docs/help/faq/combine-separate-recordings.md)
- [Product Changelog](/docs/changelog.md)
- [Add media overlays](/docs/help/editing/media-overlays.md)
- [Can I record with multiple cameras?](/docs/help/faq/multiple-cameras.md)

---

## 144. Upload existing videos

**URL:** https://www.tella.com/docs/help/recording/upload-existing-videos
**Raw markdown:** https://www.tella.com/docs/help/recording/upload-existing-videos.md
**Section:** `recording/upload-existing-videos`

> How to upload a video you already have from your computer into Tella, so you can edit and share it.

<iframe src="https://www.tella.tv/video/cm0e12ik1000003l58veuh9a4/embed?b=0&title=0&a=1&loop=0&t=0&muted=0&wt=0" width="100%" style={{ aspectRatio: "16/9", border: "none", borderRadius: "8px" }} allow="autoplay; fullscreen" />

### How to upload a video from your computer to Tella

Tella’s **upload** feature lets you import pre-recorded videos from your computer and integrate them into your Tella projects. This is especially useful if you have existing content you’d like to merge with the videos you’re creating in Tella.

#### Why use the upload feature?

The **Upload** feature enables you to enhance your videos by combining existing video content with newly recorded clips. This is particularly helpful if you’ve created content in other software or have videos stored on your device that you want to incorporate into your Tella workflow. You can import these clips directly into Tella and edit them alongside your new recordings, making the process seamless and flexible.

### How to upload a video in Tella

There are two main ways to upload videos to Tella:

1\. **From your account overview:**

* Log into your Tella account and navigate to your **Account Overview**.

* Click the **Upload** button, which will open a new screen.

* From here, click **Select File** to open your computer’s file picker and choose the video you want to upload.

* Once you select the file, Tella uploads it and it's ready for editing or integrating into your projects.

2\. **While editing a video:**

* Click the **Add clip** button at the bottom of the timeline.

* Select **Upload a clip** from the dropdown menu.

* Drag and drop a video file into the upload dialog, or click **Select file** to choose one from your computer.

This flexibility makes it easy to upload videos at any stage of your project, whether you’re starting from scratch or adding content to an ongoing edit.

Tella supports common video formats such as MP4, MOV, and WebM, including 10-bit HEVC videos recorded on Apple devices. Tella preserves the intended orientation of phone videos, including portrait recordings stored with rotation metadata. Once processing finishes, you can edit, share, and export them like other uploaded videos.

<Tip>
  Keep the browser tab open until the upload finishes. If your connection is slow or unreliable, Tella automatically retries timed-out parts and sends fewer parts at once. Progress may pause during a retry, then continue without you restarting the upload.
</Tip>

### Limitations

* Uploading videos from your computer requires a **paid Tella plan**. This feature is not available during a free trial.

* You can upload videos up to **5GB**. Videos larger than 5GB need to be compressed first.

* For uploaded clips, there are 2 layout options available. To apply any of our other layouts, record your screen and/or talking head directly in Tella. This is required to combine both video files into one layout.


### Related topics

- [How to batch upload multiple videos from your computer](/docs/help/faq/batch-upload.md)
- [How to generate a document from your Tella video](/docs/help/sharing/document-generation.md)
- [Why is my video taking so long to upload?](/docs/help/troubleshooting/why-is-my-video-taking-so-long-to-upload.md)
- [Create a new source upload (video or image)](/docs/api-reference/sources/create-a-new-source-upload-video-or-image.md)
- [Remix & reuse videos and clips](/docs/help/editing/remix-and-reuse-videos-and-clips.md)

---

## 145. How to use clips

**URL:** https://www.tella.com/docs/help/recording/use-clips
**Raw markdown:** https://www.tella.com/docs/help/recording/use-clips.md
**Section:** `recording/use-clips`

> What clips are in Tella, and how to use them to record your video in takes rather than in one go.

<iframe src="https://www.tella.tv/video/cm0dzw7s8000x03la6no65id5/embed?b=0&title=0&a=1&loop=0&t=0&muted=0&wt=0" width="100%" style={{ aspectRatio: "16/9", border: "none", borderRadius: "8px" }} allow="autoplay; fullscreen" />

### How to use clips in Tella

Clips are a core feature of Tella that make it stand out from other screen recording tools. Instead of recording a long video in one go, Tella allows you to break your video into **separate clips**, making the recording process more manageable and flexible. This guide will explain how clips work, when to use them, and how they improve your video-making process.

<Note>
  Want each recording to be its own separate video instead of clips combined into one? Switch the recorder to **quick mode** — every recording then becomes a standalone video with its own share link. See [record faster with quick mode](/docs/help/recording/record-faster-with-quick-mode).
</Note>

#### What are clips?

Clips are individual segments of your video that you record separately and later combine into a single, cohesive video. Instead of trying to get your entire video perfect in one long take, you can record short, focused segments, and then combine them. This feature minimizes the need for extensive editing and reduces the pressure of recording everything perfectly in one go.

By recording in clips, you can focus on smaller parts of your video, ensuring each section is as polished as possible. Once recorded, all the clips are compiled into a single video. This makes Tella’s workflow more efficient and user-friendly than traditional one-take screen recording methods.

#### Why should I use clips?

There are several reasons to use clips in Tella:

* **Easier to record**: Recording short sections is often easier than recording a long video in one take. You can focus on perfecting each part, minimizing the risk of mistakes.

* **Less editing required**: With clips, you only need to re-record small sections if something goes wrong, rather than redoing the entire video.

* **Flexibility**: You can mix different types of content (such as camera-only, screen-only, or both) within the same video, creating a dynamic presentation without starting over from scratch.

#### When should I use clips?

If recording in smaller chunks makes the process easier for you, using clips is the best approach. Some people prefer recording everything in one go, but for most users, breaking the content down into multiple clips is more comfortable and efficient.

Recording in clips is perfect for tutorials, presentations, product demos, or any video that requires you to focus on different elements at different times. If you make a mistake during a recording, you only need to redo that one clip, not the entire video.

### How to record using clips in Tella

Recording clips in Tella is simple and flexible. Here’s how to get started:

1\. **Start the recording process**:

* Open the **Tella web recorder** (the same process applies to the Tella Mac app or Chrome extension).

* Make sure your camera and microphone are set up and ready.

2\. **Record the first clip**:

* Click the **red recording button** to start recording your first clip.

* Record the segment of the video you want, whether it’s a camera recording, screen recording, or a combination of both.

3\. **Stop the recording**:

* When you’re finished with the first clip, press **Stop**. You’ll see the clip added to the **clip bar** at the bottom of the screen.

4\. **Record the next clip**:

* To add more clips, click the **record button** again. Each new clip appears in your clip bar.

* For example, after recording your first clip (camera-only), you can change the type of recording for your second clip. You might switch to screen and camera recording to show a demo on your screen.

5\. **Mix clip types**:

* You can record different types of clips within the same video. For example, start with a camera-only clip, then add a screen and camera clip, and finish with a screen-only clip to keep the video varied and engaging.

### Previewing and editing clips

Once you’ve recorded all your clips, Tella makes it easy to review and edit them:

* **Preview**: Click the **Preview** button at the bottom of the screen to watch all your clips in sequence.

* **Edit clips individually**: To edit a specific clip, simply click on it in the clip bar to open up the editor. From there, you can make various adjustments, including trimming, adding text, or changing layouts.

For a detailed look at editing clips, visit the **Edit section** of Tella’s knowledge base.

### Adding more clips after recording

Even after you’ve finished your initial recordings, you can always go back and add more clips to your video. Click the **Add clip** button at the bottom of the timeline to open a dropdown:

* **Record new clip**: Opens the recorder so you can capture a new clip directly.

* **Upload a clip**: Opens a dialog where you can drag and drop or select a video file from your computer.

* **Select from existing**: Browse and search your entire library of clips and videos. You can search by title or transcript to quickly find the right clip. The **Only my videos** toggle is on by default so you only see your own clips — turn it off to also browse clips shared across your workspace.

* **Restore removed clip**: Bring back a clip you previously removed from this video. This option only appears when the video has at least one removed clip. It opens a grid of removed clips so you can preview and restore any of them back into the timeline.

This flexibility makes it easy to combine new recordings, uploaded files, and existing content into a single video.

### Removing and restoring clips

To remove a clip, click the **three dots** (…) next to it in the clip bar and choose **Remove**. A **Clip removed** toast appears with an **Undo** button — click it to put the clip straight back.

If you’ve already moved on or reloaded the editor, you can still recover a removed clip: open the **Add clip** dropdown and choose **Restore removed clip** to browse and restore it into the timeline.


### Related topics

- [How can I recover a deleted clip?](/docs/help/recording/recover-a-deleted-clip.md)
- [Re-record clips](/docs/help/recording/re-record-clips.md)
- [Layouts](/docs/help/editing/use-layouts.md)
- [How to generate a document from your Tella video](/docs/help/sharing/document-generation.md)
- [How to edit a video](/docs/help/editing/edit-a-video.md)

---

## 146. Use speaker notes while recording (teleprompter)

**URL:** https://www.tella.com/docs/help/recording/use-speaker-notes-while-recording
**Raw markdown:** https://www.tella.com/docs/help/recording/use-speaker-notes-while-recording.md
**Section:** `recording/use-speaker-notes-while-recording`

> Use Tella's built-in speaker notes or free browser teleprompter to read and control a script while you record.

<iframe src="https://www.tella.tv/video/cm0e0club000r03l948f07x3p/embed?b=0&title=0&a=1&loop=0&t=0&muted=0&wt=0" width="100%" style={{ aspectRatio: "16/9", border: "none", borderRadius: "8px" }} allow="autoplay; fullscreen" />

Speaker notes are Tella's built-in teleprompter. You can read a script or talking points while recording without the notes appearing in your final video.

### Use speaker notes in the web recorder

1. Open the web recorder and set up your camera and microphone.
2. Click **More** in the recorder controls.
3. Select **Show Speaker Notes**.
4. Write or paste your script into the notes panel.
5. Start recording when you are ready.

Your notes stay available between recording sessions on the same device.

### Resize or hide your notes

* Drag the handle at the bottom of the notes panel to make it taller or shorter. Tella limits the height to keep your recording preview visible.
* Click the **minus** button to hide the panel. Open **More** and select **Show Speaker Notes** to restore it.

Tella remembers the panel height on your current device.

### Use teleprompter playback

Click **Play** in the notes panel to start auto-scrolling your script. Click **Pause** whenever you need to stop.

If you scroll the notes manually, playback continues from the new position. When playback reaches the end, click **Play** again to restart from the top.

##### Change the text size or speed

1. Click **Speaker notes preferences** in the notes panel.
2. Choose **Text size**, then select **Small**, **Medium**, or **Large**.
3. Choose **Playback speed**, then select:
   * **Slow** — 120 words per minute
   * **Medium** — 160 words per minute
   * **Fast** — 200 words per minute

Tella remembers your text size and playback speed on your current device.

<Tip>
  Keep the notes close to your camera so you can follow your script while maintaining eye contact.
</Tip>

### Use the free online teleprompter

You can use Tella's [free online teleprompter](https://www.tella.com/tools/teleprompter) in any browser without creating an account. It works on computers, phones, and tablets.

1. Write or paste your script.
2. Set your reading speed in words per minute and choose a text size.
3. Turn on **Mirror** if you use beam-splitter teleprompter glass.
4. Click **Start teleprompter**. Your script begins scrolling after a three-second countdown.

The tool displays your script but does not record video. Run it alongside Tella or another recorder on the same screen or a second device.

##### Control the teleprompter while reading

* Press **Space** to pause or resume.
* Press the **up** or **down arrow** to change the speed by 10 words per minute.
* Press the **left** or **right arrow** to move backward or forward a few lines.
* Press **M** to mirror the text.
* Press **R** to restart from the top.
* Press **Esc** to close the teleprompter.

<Note>
  Your script and settings stay in your browser's local storage and are never sent to Tella.
</Note>

### Use speaker notes while sharing your screen

Speaker notes stay inside the web recorder, so they are not visible when you switch to another window.

* With two monitors, keep Tella and your speaker notes on one display while sharing content from the other.
* With one monitor, return to the Tella recorder when you need to view or control your notes.

### Use speaker notes in the Mac app

The Mac app shows speaker notes in a floating notepad that you can move around your screen. The notepad stays above your other windows and does not appear in the final recording.

This makes it useful for screen recordings when you do not have a second monitor.

### Use speaker notes in the Windows app

Open **Speaker Notes** to show a separate teleprompter window. You can type or paste your script, move the window, and adjust its transparency without adding the notes to your recording.

The default shortcut is **Ctrl + Shift + S**. You can change it in the Windows app settings.


### Related topics

- [Record a video using the Windows app](/docs/help/recording/record-a-video-using-the-windows-app.md)
- [Mac App](/docs/changelog/mac-app.md)
- [Record a video using the Mac app](/docs/help/recording/record-a-video-using-the-mac-app.md)
- [Windows App](/docs/changelog/windows-app.md)
- [Product Changelog](/docs/changelog.md)

---

## 147. Refer and earn

**URL:** https://www.tella.com/docs/help/referrals/refer-and-earn
**Raw markdown:** https://www.tella.com/docs/help/referrals/refer-and-earn.md
**Section:** `referrals/refer-and-earn`

> Earn $20 for every paying customer you refer to Tella, and give your friend 20% off their first 3 months.

#### How it works

You can refer friends and earn \$20 for each paying customer you bring in. The friend you refer gets 20% off their first 3 months of Tella.

##### Referral link

To invite a friend and earn \$20, use your referral link. To find your link, go to the ['Refer and Earn'](https://www.tella.tv/settings/referrals "https://www.tella.tv/settings/referrals") section in your Tella account settings.

* If you have a link, copy it and share it with a friend or co-worker.

* If you don't have a link, generate it.

##### Viewer referrals

Once you generate your referral link, it's linked to your account. This means that anytime someone becomes a customer after watching one of your videos on the view page, you earn a commission.

##### Analytics

To see if you have generated any referrals, visit your [dashboard](https://www.tella.tv/settings/referrals "https://www.tella.tv/settings/referrals"). You'll find analytics on:

1. Clicks (clicked your link)

2. Leads (signed up for free trial)

3. Sales (became a paying customer)

##### Payouts

Commissions are paid out through [Dub](https://partners.dub.co/ "https://partners.dub.co/"), which we use to manage our referral program. To receive payouts, you need to connect a payout method in your [Dub dashboard](https://partners.dub.co/ "https://partners.dub.co/").

Two payout methods are available:

* **Bank account** — Paid in your local currency via Stripe. Transfers can take up to 15 business days.

* **Stablecoin wallet** — Paid in USDC with a 0.5% transaction fee. Transfers arrive within minutes.

New commissions go through a 30-day holding period so Dub can check for fraud or self-referrals. Once that period is over, the commission status changes to "Processed" and it will be paid out in the next cycle, at the start of the following month.

Payments are made monthly, provided you meet the minimum payout threshold of \$100. Any amount below the threshold rolls over to the next payment period.

Commissions from refunded or charged-back subscriptions are deducted from future payouts. Fraudulent or invalid referrals (including self-referrals) result in forfeiture of associated commissions.

You are responsible for any tax obligations arising from your participation in the referral program. For the full terms, see the [Affiliate Program Terms of Service](https://www.tella.com/legal/affiliate-program-terms "https://www.tella.com/legal/affiliate-program-terms").

##### About Dub

Tella uses [Dub](https://partners.dub.co/ "https://partners.dub.co/") for link analytics and referral links. Your unique referral link stores a cookie in the visitor's browser for 90 days.

If someone clicks your referral link but becomes a Tella customer a month later, the sale is still attributed to you — unless they cleared their cookies in the meantime.


### Related topics

- [Update a video](/docs/api-reference/videos/update-a-video.md)
- [Delete a playlist](/docs/api-reference/playlists/delete-a-playlist.md)
- [Update a zoom](/docs/api-reference/clips/update-a-zoom.md)
- [Update an overlay](/docs/api-reference/clips/update-an-overlay.md)
- [Duplicate a video](/docs/api-reference/videos/duplicate-a-video.md)

---

## 148. How to adjust viewer playback speed

**URL:** https://www.tella.com/docs/help/sharing/adjust-viewer-playback-speed
**Raw markdown:** https://www.tella.com/docs/help/sharing/adjust-viewer-playback-speed.md
**Section:** `sharing/adjust-viewer-playback-speed`

> Set a video's default playback speed and learn how viewers can choose their preferred speed while watching.

When you share a Tella video, viewers can control how fast or slow they want to watch it. This is great for people who want to quickly skim through content.

### Setting the default playback speed

As the video creator, you can set the default playback speed that viewers will see when they first open your video.

#### From the Share menu

1. Open your video in the Tella editor.

2. Click on the Share button.

3. Select Viewer Settings.

4. Find the Default Playback Speed option. You can choose between 1.0x, 1.2x, 1.5x, 1.7x, and 2.0x.

5. Choose your preferred default speed from the dropdown menu.

<iframe src="https://www.tella.tv/video/cmg6s1g6w00dq0cjs9l6aesdh/embed?b=0&title=0&a=1&loop=0&t=0&muted=0&wt=0" width="100%" style={{ aspectRatio: "16/9", border: "none", borderRadius: "8px" }} allow="autoplay; fullscreen" />

#### From the view page

1. Navigate to your video's view page.

2. Click on the Settings button.

3. Look for the Default Playback Speed option. You can choose between 1.0x, 1.2x, 1.5x, 1.7x, and 2.0x.

4. Select the speed you want viewers to start with.

This default speed will apply to all viewers when they first open your video, but they can still adjust it to their preference.

<iframe src="https://www.tella.tv/video/cmg6rzuk7008c0cjiar7v8u1v/embed?b=0&title=0&a=1&loop=0&t=0&muted=0&wt=0" width="100%" style={{ aspectRatio: "16/9", border: "none", borderRadius: "8px" }} allow="autoplay; fullscreen" />

### How viewers adjust playback speed

On desktop, viewers can change the playback speed from the video player. The control's location depends on the player's width.

1. In a wide player, click the speed button (it shows the current speed, such as **1.0x**). In a narrow player or embed, click **More** (**…**) and choose **Speed**.

2. A menu will appear with different speed options.

3. Choose from speeds like 1.0x, 1.2x, 1.5x, 1.7x, and 2.0x.

4. The video will immediately play at the selected speed.

<iframe src="https://www.tella.tv/video/cmg6s5xh3008e0cjs8n5ib6qc/embed?b=0&title=0&a=1&loop=0&t=0&muted=0&wt=0" width="100%" style={{ aspectRatio: "16/9", border: "none", borderRadius: "8px" }} allow="autoplay; fullscreen" />

### What you need to know

**Audio quality**: When viewers adjust the playback speed, Tella automatically adjusts the audio pitch so voices still sound natural, even at faster speeds.

**Speed preferences**: Viewers will see your chosen default speed when they first open the video. Their selected speed stays active for the current video, including when they visit the editor and return to the view page, but resets when they open a new video.

**Desktop playback**: Viewers can change playback speed on desktop. The speed control is not currently shown in the mobile player.

For a full overview of all viewer settings, see [Viewer settings](/docs/help/sharing/viewer-settings).


### Related topics

- [Adjust playback speed in the editor](/docs/help/editing/editor-playback-speed.md)
- [Viewer settings](/docs/help/sharing/viewer-settings.md)
- [How to edit a video](/docs/help/editing/edit-a-video.md)
- [Product Changelog](/docs/changelog.md)
- [Set your preferences](/docs/help/account/preferences.md)

---

## 149. Video analytics

**URL:** https://www.tella.com/docs/help/sharing/analytics
**Raw markdown:** https://www.tella.com/docs/help/sharing/analytics.md
**Section:** `sharing/analytics`

> See who watched your Tella video, how much of it they watched, and where the views came from.

<Tip>
  Detailed analytics view collection started January 30, 2026. Some views are available to everyone, and some advanced drill-down views are available to premium users.
</Tip>

<iframe src="https://www.tella.tv/video/vid_cml6ij6gm01ax04l48y6y9o89/embed?b=0&title=0&a=1&loop=0&t=0&muted=0&wt=0" width="100%" style={{ aspectRatio: "16/9", border: "none", borderRadius: "8px" }} allow="autoplay; fullscreen" />

Tella analytics helps you understand how your videos are performing across three levels:

* Analytics for a specific video

* Analytics for all videos in your workspace

* Analytics for a playlist

### Before you start: why totals may not match

Tella has only been tracking the full set of detailed analytics since January 30. Because of that, you may see a mismatch between:

* **Total views** shown on the video, and

* The **detailed analytics** shown in charts and breakdowns

If a video had views before January 30, those views can appear in the video’s total view count, but they will not appear in the detailed analytics.

<Note>Watching your own video while signed in as its creator does not count toward views, unique viewers, watch time, or percentage viewed.</Note>

### View analytics for a specific video

1. Open the video as an editor or creator.

2. Click the **view count** on the view page, or open **analytics** from the editor to see the full breakdown.

<Note>
  Only editors and creators of a video can open analytics. If you are a viewer, you can see the view count on the video but cannot click through to detailed analytics.
</Note>

On the video analytics page, you will see a summary of core metrics, including:

* Total views

* Unique viewers

* Watch time

* Percentage viewed

You will also see deeper insights, such as:

* **Engagement over the video’s duration**, showing how people interact throughout the video

* **Views over time**, showing when views happened

* **Latest views**, including how far each recent viewer got

* **Traffic origin**, showing where viewers came from (for example, the community if that is where you shared it)

* **Viewer locations**, showing where viewers are based

In the latest views section, you may also see details like the viewer’s country and device type (for example, mobile) and how much of the video they watched.

### Customize the video funnel

The **Funnel** shows how viewers move from opening your video page to playing and completing the video. If your video has a call-to-action button with clicks, **Clicked CTA** also appears as the final step.

To focus the funnel on specific steps:

1. Click **Configure** beside the Funnel heading.
2. Select or clear **Page opens**, **Played video**, and **Completed video**.

The first visible step becomes the 100% baseline, and the remaining percentages recalculate from it. Your selection resets when you leave or refresh the analytics page.

### View analytics for all videos in your workspace

1. In your workspace, open **overview** from the left sidebar.

2. Click **analytics**.

This view shows analytics across all of your videos, including:

* A summary of key stats at the top

* Visualizations for views and engagement

* Top performing videos

* Top traffic sources

* Top locations

You can drill down further to see full rankings for videos, traffic sources, and locations (availability depends on your plan).

### View analytics for a playlist

You can also view analytics for a playlist to understand how a group of videos performs together.

1. Open the playlist.

2. Open **analytics**.

Playlist analytics can help you:

* Identify the top performing video within the playlist

* Understand where playlist traffic is coming from (for example, embeds on a Notion page)

* See top viewer locations for the playlist

* Review engagement and views over time across the whole playlist

This is especially useful if you use playlists for an online course, a training library, or customer onboarding. It gives you visibility into whether viewers are engaging with the content you shared.

#### Plan access

* Analytics is available to everyone, but some advanced drill-down views are paywalled for premium users

* If you want access to the full detailed picture (rankings and deeper traffic/viewing breakdowns), you can upgrade to premium

### Share feedback

Let us know what you think and how we can make analytics better. The team is actively iterating on this feature. Share feedback with us at [support@tella.com](mailto:support@tella.com "mailto:support@tella.com")!


### Related topics

- [Product Changelog](/docs/changelog.md)
- [Refer and earn](/docs/help/referrals/refer-and-earn.md)
- [Keyboard shortcuts](/docs/help/tips/keyboard-shortcuts.md)
- [Viewer settings](/docs/help/sharing/viewer-settings.md)
- [Intercom integration](/docs/help/integrations/intercom-integration.md)

---

## 150. Comments

**URL:** https://www.tella.com/docs/help/sharing/comments
**Raw markdown:** https://www.tella.com/docs/help/sharing/comments.md
**Section:** `sharing/comments`

> How comments work on Tella videos, so viewers can leave feedback at a specific point in the timeline.

<iframe src="https://www.tella.tv/video/cmiwjw3fr009l04kyhrhd4en0/embed?b=0&title=0&a=1&loop=0&t=0&muted=0&wt=0" width="100%" style={{ aspectRatio: "16/9", border: "none", borderRadius: "8px" }} allow="autoplay; fullscreen" />

Comments allow viewers to leave feedback and questions on your videos, creating opportunities for engagement and collaboration. Video creators can control whether comments are enabled and manage all feedback in one place.

### Enabling comments

As a video creator, you can enable comments for your video:

1. Go to the **Share** tab

2. Navigate to **Viewer Settings**

3. Toggle on **Comments**

Once enabled, viewers will see a comment button and a comments tab when watching your video.

### Leaving comments

Viewers can leave comments in two ways:

#### Regular comment

1. Click the comment button

2. Type your comment in the text field

3. Click Reply to post

#### Timestamped comment

1. Navigate to the specific moment in the video where you want to comment

2. Click the comment button

3. Click the clock icon to add a timestamp

4. Type your comment

5. Click Reply to post

Tella adds the timestamp to your comment so others can jump to that exact moment in the video.

### Interacting with comments

* **Replying to comments:** Click reply on any comment to respond and create a threaded conversation.

* **Adding reactions:** Click the reaction icon to add an emoji reaction to any comment.

* **Editing comments:** Click edit on your own comment to make changes, then save your updates.

* **Deleting comments:** Click delete to remove your own comment from the thread.

### Comment notifications

Video creators receive email notifications whenever someone leaves a comment on their video, ensuring you never miss viewer feedback.

### Managing comments as a creator

As the video creator or editor, you have additional moderation capabilities:

* View all comments left on your video

* Reply to any comment

* Delete any comment (including those from other users)

* See when comments were posted

### Anonymous comments

Viewers who are not logged into Tella will appear as "Anonymous" when they comment. You can still reply to, react to, or delete these comments.

<Note>
  Comment reactions are different from video timeline reactions. For emoji reactions tied to specific moments in the video, see [Reactions](/docs/help/sharing/reactions).
</Note>

For a full overview of all viewer settings, see [Viewer settings](/docs/help/sharing/viewer-settings).


### Related topics

- [Viewer settings](/docs/help/sharing/viewer-settings.md)
- [Reactions](/docs/help/sharing/reactions.md)
- [Notification settings](/docs/help/account/notification-settings.md)
- [Product Changelog](/docs/changelog.md)
- [Embed Tella videos in Linear](/docs/help/integrations/embed-tella-videos-in-linear.md)

---

## 151. Customize embed settings

**URL:** https://www.tella.com/docs/help/sharing/customize-embed-settings
**Raw markdown:** https://www.tella.com/docs/help/sharing/customize-embed-settings.md
**Section:** `sharing/customize-embed-settings`

> Control how your embedded Tella video looks and behaves — hide the title, autoplay, loop, and more.

When you embed a Tella video on a website, you can customize its appearance and behavior. These settings let you control what viewers see — from hiding the title and avatar to enabling autoplay or looping.

### How to open embed settings

1. Open your video in the Tella editor.
2. Click **Share** in the top right.
3. Click **Embed**.

You'll see a settings panel on the left and a live preview on the right. Changes update the preview and the embed code in real time.

### Embed size

Choose how the iframe is sized:

* **Fixed width** — The iframe has a fixed pixel width and height based on your video's dimensions (default max 800px). Use this when you want a specific size.
* **Responsive** — The iframe fills the width of its container and maintains the correct aspect ratio. Use this for layouts that need to adapt to different screen sizes.

### Settings

#### Show title

Toggle the video title and creator avatar on or off. When hidden, the embed shows just the video with a play button — useful for a cleaner, more minimal look.

**Default:** On

#### Show overlay

Only visible when "Show title" is turned off. Adds a dark overlay behind the play button so it's easier to see against the video thumbnail.

**Default:** On

#### Show "Record your own" button

Controls whether the "Record your own" call-to-action appears during playback. Turn this off for a distraction-free viewing experience.

**Default:** On

#### Autoplay

The video automatically starts playing (muted) when the page loads. This is useful for landing pages or product demos where you want the video to grab attention immediately.

<Note>
  Browsers require autoplay videos to be muted. The video will start playing silently, and viewers can unmute it manually.
</Note>

When autoplay is off, Tella loads the thumbnail first and preloads only a short section of the video. The rest loads after the viewer presses play, helping pages with several embeds load faster and use less data.

**Default:** Off

#### Animated thumbnail

Show an animated preview (a short clip) of the video before the viewer presses play. When disabled, the embed shows a static thumbnail instead.

**Default:** On

#### Loop playback

The video automatically restarts when it reaches the end. Useful for short product demos, background videos, or presentations that should play continuously.

**Default:** Off

#### "Watch on Tella" link

Controls whether a small link to watch the video on Tella appears in the player. Turn this off to remove Tella branding from the embed.

**Default:** On

#### Domain restriction

<Info>
  This feature is only available on [Tella Premium](https://tella.com/premium).
</Info>

Restrict where your embed can be played by entering one or more domains (comma-separated). When enabled, the video only plays on the specified domains. See [Domain restriction for embedded videos](/docs/help/sharing/domain-restriction-for-embedded-videos) for details.

### Using the embed code

<Warning>
  Embed settings are stored in the embed URL itself, not on the server. If you've already embedded your video on a website and later change your settings, you'll need to copy the new embed code and update it wherever the video is embedded.
</Warning>

Once you've configured your settings, you have two ways to use them:

#### Copy the embed code

Click **Copy code** at the bottom to copy the full iframe HTML. Paste it into any website or CMS that supports HTML embeds.

#### Copy the link with options

The "Link with options" section at the top shows a direct URL with your settings applied as query parameters. This is useful when a platform only accepts a URL (not HTML), such as Notion or some CMS platforms.

### URL parameters

You can also customize the embed by adding query parameters directly to the embed URL. This is useful when you want to set options without using the embed modal, or when generating embed URLs programmatically.

**Base URL format:** `https://www.tella.tv/video/{videoId}/embed`

| Parameter  | Values     | Default | Description                                                  |
| ---------- | ---------- | ------- | ------------------------------------------------------------ |
| `title`    | `0` or `1` | `1`     | Show or hide the title and creator avatar                    |
| `b`        | `0` or `1` | `1`     | Show or hide the "Record your own" button                    |
| `a`        | `0` or `1` | `1`     | Show or hide the animated thumbnail preview                  |
| `loop`     | `0` or `1` | `0`     | Enable or disable loop playback                              |
| `autoPlay` | `true`     | Off     | Auto-play the video (muted) on load. Omit to disable         |
| `muted`    | `0` or `1` | `0`     | Start the video muted                                        |
| `t`        | Seconds    | `0`     | Start playback at a specific time (e.g., `t=30`)             |
| `wt`       | `0` or `1` | `1`     | Show or hide the "Watch on Tella" link                       |
| `o`        | `0` or `1` | `1`     | Show or hide the dark overlay behind the play button         |
| `fullSize` | `true`     | On      | Fill the entire container. Omit to scale to video dimensions |

**Example — minimal, clean embed:**

```
https://www.tella.tv/video/your-video-id/embed?title=0&b=0&wt=0
```

This hides the title, the "Record your own" button, and the "Watch on Tella" link for a clean, distraction-free player.

**Example — autoplay loop:**

```
https://www.tella.tv/video/your-video-id/embed?autoPlay=true&loop=1&title=0&b=0&wt=0
```

This creates a video that autoplays on mute and loops continuously, with all UI elements hidden — ideal for a background video effect.

### oEmbed support

Tella is oEmbed compatible. When you paste a Tella video link into a platform that supports oEmbed (such as Notion, WordPress, or Medium), the platform automatically fetches the embed details and displays your video — no manual embed code needed.

You can paste the share link exactly as it appears in your browser, including links that end in `/view`. Tella also supports `tella.video` short links and links on your custom domain.

This works because every Tella video page includes an oEmbed discovery tag that points to Tella's oEmbed endpoint. The endpoint returns the video's title, author, thumbnail, dimensions, and a ready-to-use iframe.


### Related topics

- [Embed Tella videos in Mintlify](/docs/help/embed-videos/embed-tella-videos-in-mintlify.md)
- [Embed Tella videos in email](/docs/help/embed-videos/embed-tella-videos-in-email.md)
- [Viewer settings](/docs/help/sharing/viewer-settings.md)
- [Customize the animated cursor](/docs/help/editing/customize-animated-cursor.md)
- [Customize your branding](/docs/help/admin/customize-your-branding.md)

---

## 152. How to generate a document from your Tella video

**URL:** https://www.tella.com/docs/help/sharing/document-generation
**Raw markdown:** https://www.tella.com/docs/help/sharing/document-generation.md
**Section:** `sharing/document-generation`

> How to generate a written document from your Tella video with AI, and export it where you need it.

<iframe src="https://www.tella.tv/video/vid_cmkr02hvr01ak04jlhr0k56y4/embed?b=0&title=0&a=1&loop=0&t=0&muted=0&wt=0" width="100%" style={{ aspectRatio: "16/9", border: "none", borderRadius: "8px" }} allow="autoplay; fullscreen" />

Document generation lets you create text-based content from a Tella video.

This feature lives on the video view page, so it is most useful when you share videos with other people. If you usually export videos out of Tella and do not share a Tella link, this may be less relevant for your workflow.

### What document generation does

* Creates written content from your video, such as documentation, summaries, and other text outputs.

* Can be used by you and by anyone viewing a shared video link.

### Where to find it

Open a video and go to the video view page. You will see the document generation option in the top area of the page.

#### How to generate a document from your video

1. Open the video view page.

2. Open document generation by clicking the document icon.

3. Choose what you want to generate (for example, summary).

4. Wait a moment while Tella generates the text.

#### How to use the generated text

After the text is generated, you will see it as a document. From there, you can:

* Download it as a text file.

* Copy the text and paste it into another tool, save it somewhere else, or use it however you like.

* **Save to Notion** — Create a Notion page with your video embedded at the top and the generated document converted into native Notion blocks. [Learn more about the Notion integration](/docs/help/integrations/notion-integration).

* **Create a Linear issue** — File the generated document as a Linear issue with a link to your video included automatically. Great for bug reports, feature requests, or meeting action items. [Learn more about the Linear integration](/docs/help/integrations/linear-integration).

### Who can use it

You can use document generation, and your viewers can use it too. If you share a video link, anyone with access to that video can generate text from it.

#### Default settings for existing videos and new videos

* For existing videos, document generation is off by default.

* For new videos, document generation is on by default.

#### How to turn document generation off for a specific video

When you create a new video, you will see document generation switched on by default. You can turn it off for that video by switching off document generation from the video’s settings.

#### How to turn document generation off at the account level

If you do not want document generation enabled by default (or you do not want it at all), you can turn it off in your account preferences. You can still override this setting on an individual video if you want document generation enabled for a specific video.

### Share feedback

The team is actively iterating on document generation. If the outputs feel too generic or not relevant enough, share your feedback on what you'd use it for and what would make it more useful.

Reach out to the team to share feedback.


### Related topics

- [How to replace a section of your video in Tella](/docs/help/editing/replace-a-section-of-your-video.md)
- [How to change the thumbnail of your Tella video](/docs/help/video-metadata/change-thumbnail.md)
- [How to migrate your videos from Loom to Tella](/docs/help/faq/migrate-from-loom.md)
- [Linear integration](/docs/help/integrations/linear-integration.md)
- [Notion integration](/docs/help/integrations/notion-integration.md)

---

## 153. Domain restriction for embedded videos

**URL:** https://www.tella.com/docs/help/sharing/domain-restriction-for-embedded-videos
**Raw markdown:** https://www.tella.com/docs/help/sharing/domain-restriction-for-embedded-videos.md
**Section:** `sharing/domain-restriction-for-embedded-videos`

> Restrict which websites can embed your Tella videos, so they only play on domains you approve. Tella Premium only.

<Info>
  This feature is only available on [Tella Premium](https://tella.com/premium "https://tella.com/premium").
</Info>

When you embed a Tella video on your website, you might want to make sure it only plays on your approved domains. Domain restriction lets you specify exactly which websites can host your embedded videos, preventing unauthorized use on other sites.

This is especially helpful for paywalled courses or if you're creating content for a client's website, internal company resources, or any situation where you need to control video distribution.

### Setting up domain restriction

<iframe src="https://www.tella.tv/video/cmgbi7kyb003z0blber1thxgg/embed?b=0&title=0&a=1&loop=0&t=0&muted=0&wt=0" width="100%" style={{ aspectRatio: "16/9", border: "none", borderRadius: "8px" }} allow="autoplay; fullscreen" />

#### From the Share menu

1. Open your video in the Tella editor.

2. Click on the Share button.

3. Change your Access setting to Embed Only.

4. Enter the domains where you want your video to be restricted to (for example, "tella.com").

5. Add multiple domains by comma separating the list of domains. For example, "tella.com, tella.tv".

#### From the view page

1. Navigate to your video's view page.

2. Change your Access setting to Embed Only.

3. Enter the domains where you want your video to be restricted to (for example, "tella.com").

4. Add multiple domains by comma separating the list of domains. For example, "tella.com, tella.tv".

### What happens when it's enabled

Once domain restriction is enabled, your embedded video will only play on the domains you've specified. If someone tries to embed your video or play your video through the Tella view page, they'll see a message saying "No access."

<Warning>
  Restricting embed domains may affect link previews in Slack, messaging apps, and social media. These services fetch a preview of the video URL from their own servers, which won't match your allowed domains. If link previews matter for your workflow, consider this before enabling domain restrictions.
</Warning>


### Related topics

- [Customize embed settings](/docs/help/sharing/customize-embed-settings.md)
- [Default embed domains](/docs/help/admin/default-embed-domains.md)
- [Set default video permissions](/docs/help/admin/set-default-video-permissions.md)
- [Embed Tella videos in Google Docs, Sheets, and Slides](/docs/help/embed-videos/embed-tella-videos-in-google-docs-sheets-and-slides.md)
- [Add your custom domain](/docs/help/admin/add-your-custom-domain.md)

---

## 154. Embed Tella videos in Circle

**URL:** https://www.tella.com/docs/help/sharing/embed-tella-videos-in-circle
**Raw markdown:** https://www.tella.com/docs/help/sharing/embed-tella-videos-in-circle.md
**Section:** `sharing/embed-tella-videos-in-circle`

> How to embed a Tella video in a Circle community post or space.

<iframe src="https://www.tella.tv/video/cm7elln6700070al58bwd6xdl/embed?b=0&title=0&a=1&loop=0&t=0&muted=0&wt=0" width="100%" style={{ aspectRatio: "16/9", border: "none", borderRadius: "8px" }} allow="autoplay; fullscreen" />

You can embed your Tella video into a Circle post, or into a course you're hosting in Circle. Follow the steps below to do this.

#### 1. Open your Tella video

* Start by opening the Tella video you want to embed.

#### 2. Prepare the embed code

* Click on the "Share" button on your Tella video.

* Select "Share as Embed."

* To hide any links to the Tella view page (if embedding in a course), disable everything except for the animated thumbnail option.

* Switch to the "Responsive" option for better compatibility.

* Click "Show Code" to reveal the embed code.

#### 3. Copy the embed URL

* In the embed code, find the `src` URL.

* Highlight the URL and copy it by pressing `Command+C` (Mac) or `Control+C` (Windows).

#### 4. Embed the video in a Circle course

* Go to your Circle course and open it.

* Select **Edit Lessons**.

* Click **Add a New Lesson** or edit an existing one.

* In the lesson editor, type `/` to bring up the block options, then choose “Video.”

* Paste the embed code into the video section.

* Save your changes.

* Once saved, you should be able to view the Tella video within the course.

#### 5. Embed the video in a Circle post

* To embed the video in a Circle post, click **New Post**.

* In the post editor, type `/` to bring up the block options, then select "Video."

* Paste the embed code to include your Tella video in the post.

#### 6. Preview the video

* Once the video is embedded, you can preview it by clicking **View**. The video should now appear within the Circle post or course.


### Related topics

- [Embed Tella videos in Mintlify](/docs/help/embed-videos/embed-tella-videos-in-mintlify.md)
- [Embed Tella videos in Framer](/docs/help/sharing/embed-tella-videos-in-framer.md)
- [Embed Tella videos in email](/docs/help/embed-videos/embed-tella-videos-in-email.md)
- [Embed Tella videos in Notion](/docs/help/sharing/embed-tella-videos-in-notion.md)
- [Embed Tella videos in Linear](/docs/help/integrations/embed-tella-videos-in-linear.md)

---

## 155. Embed Tella videos in Framer

**URL:** https://www.tella.com/docs/help/sharing/embed-tella-videos-in-framer
**Raw markdown:** https://www.tella.com/docs/help/sharing/embed-tella-videos-in-framer.md
**Section:** `sharing/embed-tella-videos-in-framer`

> How to embed a Tella video on your Framer website, with the options available for each layout.

<iframe src="https://www.tella.tv/video/clorkuyg800kl0il8fjkh4aa6/embed?b=0&title=0&a=1&loop=0&t=0&muted=0&wt=0" width="100%" style={{ aspectRatio: "16/9", border: "none", borderRadius: "8px" }} allow="autoplay; fullscreen" />

If you have a website in **Framer**, there are a couple of ways to embed video from **Tella**.

For example, you can embed it inline, which means the Tella video loads directly on your webpage.

To do that, you need the **Insert** and **Embed** components.

First, click **Insert**.

<img src="https://mintcdn.com/tella/Isiu-Cd8qYEzKYhq/help/images/sharing/1-2.png?fit=max&auto=format&n=Isiu-Cd8qYEzKYhq&q=85&s=611a8c82a659f99a2d172f36b70fced4" alt="1 2.png" width="2400" height="1350" data-path="help/images/sharing/1-2.png" />

Then **Utility.**

<img src="https://mintcdn.com/tella/Isiu-Cd8qYEzKYhq/help/images/sharing/2-2.png?fit=max&auto=format&n=Isiu-Cd8qYEzKYhq&q=85&s=0a7fd53ac613bf47c9324b6b3ca5d416" alt="2 2.png" width="2400" height="1350" data-path="help/images/sharing/2-2.png" />

And go to **Embed**.

<img src="https://mintcdn.com/tella/Isiu-Cd8qYEzKYhq/help/images/sharing/3-2.png?fit=max&auto=format&n=Isiu-Cd8qYEzKYhq&q=85&s=f8b461c7a4fca758e8ed7f5683509098" alt="3 2.png" width="2400" height="1350" data-path="help/images/sharing/3-2.png" />

Drag the **Embed** icon to the center and you will see a little placeholder.

<img src="https://mintcdn.com/tella/Isiu-Cd8qYEzKYhq/help/images/sharing/4-2.png?fit=max&auto=format&n=Isiu-Cd8qYEzKYhq&q=85&s=f682628262113f6df67d4857d5f3997f" alt="4 2.png" width="2400" height="1350" data-path="help/images/sharing/4-2.png" />

Select the placeholder and on the right side, you have the **Embed Options**.

You have two options: **URL** and **HTML**.

<img src="https://mintcdn.com/tella/Isiu-Cd8qYEzKYhq/help/images/sharing/5-2.png?fit=max&auto=format&n=Isiu-Cd8qYEzKYhq&q=85&s=0c02ddccc90ca13ff14a507b5f8945bb" alt="5 2.png" width="2400" height="1350" data-path="help/images/sharing/5-2.png" />

### URL option

For the URL option, head to Tella and select a video that you want to embed.

Copy the link from the address bar.

<img src="https://mintcdn.com/tella/Isiu-Cd8qYEzKYhq/help/images/sharing/6.png?fit=max&auto=format&n=Isiu-Cd8qYEzKYhq&q=85&s=a2bd0f9a389131da2494c7b1f490f3b4" alt="6.png" width="2400" height="1350" data-path="help/images/sharing/6.png" />

Switch back to Framer and paste it into the **URL** spot.

<img src="https://mintcdn.com/tella/Isiu-Cd8qYEzKYhq/help/images/sharing/7-2.png?fit=max&auto=format&n=Isiu-Cd8qYEzKYhq&q=85&s=c36cedb98ed1ad9284d23d4e3a79de90" alt="7 2.png" width="2400" height="1350" data-path="help/images/sharing/7-2.png" />

After pasting, replace the word "**view**" with "**embed**".

<img src="https://mintcdn.com/tella/Isiu-Cd8qYEzKYhq/help/images/sharing/8.png?fit=max&auto=format&n=Isiu-Cd8qYEzKYhq&q=85&s=a42694849f5291ad2b2b0b3b52393e18" alt="8.png" width="2400" height="1350" data-path="help/images/sharing/8.png" />

And now you can see that the video is showing up.

<img src="https://mintcdn.com/tella/Isiu-Cd8qYEzKYhq/help/images/sharing/9.png?fit=max&auto=format&n=Isiu-Cd8qYEzKYhq&q=85&s=2a973865a065da9141a76254ee4cef0a" alt="9.png" width="2400" height="1350" data-path="help/images/sharing/9.png" />

You can also adjust the size of the embedded component to your liking.

### HTML Option

If you want to modify the videos you want to embed, like removing the **Avatar Name** and **Record your own** button, all you need to do is to use the HTML option.

<img src="https://mintcdn.com/tella/Isiu-Cd8qYEzKYhq/help/images/sharing/10.png?fit=max&auto=format&n=Isiu-Cd8qYEzKYhq&q=85&s=667b86680b62af5457d104be3fb7e84b" alt="10.png" width="2400" height="1350" data-path="help/images/sharing/10.png" />

Go back to Tella and click the **share icon** to open the **Embed settings**.

<img src="https://mintcdn.com/tella/Isiu-Cd8qYEzKYhq/help/images/sharing/11.png?fit=max&auto=format&n=Isiu-Cd8qYEzKYhq&q=85&s=ac60669258ae281ac4dbe6a19552c888" alt="11.png" width="2400" height="1350" data-path="help/images/sharing/11.png" />

Here you can see options that you can toggle on and off when you use the embed code.

When you just grab the URL, these things don't apply but when you get the full iframe, you can set all these properties.

<img src="https://mintcdn.com/tella/Isiu-Cd8qYEzKYhq/help/images/sharing/12.png?fit=max&auto=format&n=Isiu-Cd8qYEzKYhq&q=85&s=37270dc42cf69a09d700e00e80acda3a" alt="12.png" width="2400" height="1350" data-path="help/images/sharing/12.png" />

Once you've toggled the desired properties, preview the **iframe** using the **eye icon** to see all the details, then **copy the embed code.**

<img src="https://mintcdn.com/tella/Isiu-Cd8qYEzKYhq/help/images/sharing/13.png?fit=max&auto=format&n=Isiu-Cd8qYEzKYhq&q=85&s=d3f729107918c11cd7e3948f649017d1" alt="13.png" width="2400" height="1350" data-path="help/images/sharing/13.png" />

Go back to **Framer** and paste the embed code in the **HTML spot**. You'll see your video with the changes you made.

### Overlay feature

Sometimes, you want more control over the video and how it looks and works on your webpage. However, sometimes, it's just not possible to directly embed an iframe in the part of the page you want to have a video.

That's where Framer's **overlay feature** can help.

In this example, the play button has an animated hover state that viewers can click.

<img src="https://mintcdn.com/tella/Isiu-Cd8qYEzKYhq/help/images/sharing/14.png?fit=max&auto=format&n=Isiu-Cd8qYEzKYhq&q=85&s=9e8d83f4d83dad21785950f382b20a30" alt="14.png" width="2400" height="1350" data-path="help/images/sharing/14.png" />

And once clicked, the video auto-plays in an overlay.

<img src="https://mintcdn.com/tella/Isiu-Cd8qYEzKYhq/help/images/sharing/15.png?fit=max&auto=format&n=Isiu-Cd8qYEzKYhq&q=85&s=0e5fb49d18944433743d8dc18bbc2adf" alt="15.png" width="2400" height="1350" data-path="help/images/sharing/15.png" />

Overlays separate the playback experience from the preview, which can grab attention.

You can also compress the preview file for faster load times, since it doesn't need to load a full iframe.

When you have your video that is not an embedded component, you can add it on the **Insert menu**, **media,** and then **video**.

<img src="https://mintcdn.com/tella/Isiu-Cd8qYEzKYhq/help/images/sharing/16.png?fit=max&auto=format&n=Isiu-Cd8qYEzKYhq&q=85&s=eb7f098a21f43587a17c11c96efb9064" alt="16.png" width="2400" height="1350" data-path="help/images/sharing/16.png" />

Once added, you can adjust the properties to create a polished preview effect.

<img src="https://mintcdn.com/tella/Isiu-Cd8qYEzKYhq/help/images/sharing/17.png?fit=max&auto=format&n=Isiu-Cd8qYEzKYhq&q=85&s=dee6e839dc556d02cf3bd2a9806b49ba" alt="17.png" width="2400" height="1350" data-path="help/images/sharing/17.png" />

You can set it to autoplay, loop, mute, or hide the controls depending on the output that you want.

To add the overlay, click Overlay and select the Fixed option.

<img src="https://mintcdn.com/tella/Isiu-Cd8qYEzKYhq/help/images/sharing/18.png?fit=max&auto=format&n=Isiu-Cd8qYEzKYhq&q=85&s=2a9b08c23585bba0f50f6750537d9b6c" alt="18.png" width="2400" height="1350" data-path="help/images/sharing/18.png" />

It will add an overlay behind the video and the menu.

<img src="https://mintcdn.com/tella/Isiu-Cd8qYEzKYhq/help/images/sharing/19.png?fit=max&auto=format&n=Isiu-Cd8qYEzKYhq&q=85&s=f18df9aed1a0719e8c3eca3e4d0dbcef" alt="19.png" width="2400" height="1350" data-path="help/images/sharing/19.png" />

Next, change the **Z index** value to **9**, enough to get a black overlay over the top.

<img src="https://mintcdn.com/tella/Isiu-Cd8qYEzKYhq/help/images/sharing/20.png?fit=max&auto=format&n=Isiu-Cd8qYEzKYhq&q=85&s=49e49713577183c9f91e5a8a610f89da" alt="20.png" width="2400" height="1350" data-path="help/images/sharing/20.png" />

After that, you can still play with the properties if you prefer.

The next thing you're going to do is to get the video on the overlay to repeat the process of embedding HTML.

Copy the embed code and paste it to the **HTML spot** on **Framer**.

<img src="https://mintcdn.com/tella/Isiu-Cd8qYEzKYhq/help/images/sharing/21.png?fit=max&auto=format&n=Isiu-Cd8qYEzKYhq&q=85&s=502fc8fa7f2f84242c2e53b9b38f0b18" alt="21.png" width="2400" height="1350" data-path="help/images/sharing/21.png" />

Once pasted, you just need to fix the size according to your liking or play around with its position and you can hit done.

You can then click the preview to see the process that you did.

<img src="https://mintcdn.com/tella/Isiu-Cd8qYEzKYhq/help/images/sharing/22.png?fit=max&auto=format&n=Isiu-Cd8qYEzKYhq&q=85&s=a4153fac6cf64026ca835ecbf2466dd8" alt="22.png" width="2400" height="1350" data-path="help/images/sharing/22.png" />

Hover, open it and it autoplays.

<img src="https://mintcdn.com/tella/Isiu-Cd8qYEzKYhq/help/images/sharing/23.png?fit=max&auto=format&n=Isiu-Cd8qYEzKYhq&q=85&s=9b1fb89d92201d07df4443f7e91d5076" alt="23.png" width="2400" height="1350" data-path="help/images/sharing/23.png" />

Those are the main ways to embed Tella videos in Framer.


### Related topics

- [Embed Tella videos in Mintlify](/docs/help/embed-videos/embed-tella-videos-in-mintlify.md)
- [Embed Tella videos in email](/docs/help/embed-videos/embed-tella-videos-in-email.md)
- [Embed Tella videos in Circle](/docs/help/sharing/embed-tella-videos-in-circle.md)
- [Embed Tella videos in Notion](/docs/help/sharing/embed-tella-videos-in-notion.md)
- [Embed Tella videos in Linear](/docs/help/integrations/embed-tella-videos-in-linear.md)

---

## 156. Embed Tella videos in Notion

**URL:** https://www.tella.com/docs/help/sharing/embed-tella-videos-in-notion
**Raw markdown:** https://www.tella.com/docs/help/sharing/embed-tella-videos-in-notion.md
**Section:** `sharing/embed-tella-videos-in-notion`

> How to embed a Tella video in a Notion page so it plays inline.

<iframe src="https://www.tella.tv/video/ckqmjhwrr000208l5co8290jn/embed?b=0&title=0&a=1&loop=0&t=0&muted=0&wt=0" width="100%" style={{ aspectRatio: "16/9", border: "none", borderRadius: "8px" }} allow="autoplay; fullscreen" />

1. Go to your Tella video and copy the link to it

2. Go to Notion and paste the link to your Tella video and select "Create Embed"

3. And you're done!


### Related topics

- [Embed Tella videos in Mintlify](/docs/help/embed-videos/embed-tella-videos-in-mintlify.md)
- [Embed Tella videos in Framer](/docs/help/sharing/embed-tella-videos-in-framer.md)
- [Embed Tella videos in email](/docs/help/embed-videos/embed-tella-videos-in-email.md)
- [Embed Tella videos in Circle](/docs/help/sharing/embed-tella-videos-in-circle.md)
- [Embed Tella videos in Linear](/docs/help/integrations/embed-tella-videos-in-linear.md)

---

## 157. Generate an animated GIF from your video

**URL:** https://www.tella.com/docs/help/sharing/generate-an-animated-gif-from-your-video
**Raw markdown:** https://www.tella.com/docs/help/sharing/generate-an-animated-gif-from-your-video.md
**Section:** `sharing/generate-an-animated-gif-from-your-video`

> Download an animated GIF from your Tella video with custom start time, duration, and size.

You can export an animated GIF from any Tella video. Choose a start time, set the duration, pick a size, and preview the result before downloading.

### Download a GIF

1. Open your video in the editor.

2. Click **Share** in the top right, then click **Download**.

3. Under **Type**, select **Thumbnail (.gif)**.

4. Set your preferred options:

   * **Start time** — choose where in the video the GIF begins (in seconds). Use the increment and decrement buttons to fine-tune the value.
   * **Duration** — drag the slider to set how long the GIF loops, from 0.5 seconds up to 30 seconds. The maximum is clamped to the remaining video length from your start time.
   * **Size** — select **Large** (1280px), **Medium** (640px), or **Small** (320px).

5. Check the live preview to confirm the GIF looks right.

6. Click **Download GIF**.

<Tip>
  You can also download a static thumbnail as JPG or WebP from the same menu. Static thumbnails support the same start time and size controls but do not have a duration slider.
</Tip>


### Related topics

- [How to generate a document from your Tella video](/docs/help/sharing/document-generation.md)
- [Share & download](/docs/help/sharing/share-and-download-a-video.md)
- [Get a video thumbnail or animated preview](/docs/api-reference/videos/get-a-video-thumbnail-or-animated-preview.md)
- [Get a clip thumbnail or animated preview](/docs/api-reference/clips/get-a-clip-thumbnail-or-animated-preview.md)
- [Embed Tella videos in email](/docs/help/embed-videos/embed-tella-videos-in-email.md)

---

## 158. How to hide video creation date

**URL:** https://www.tella.com/docs/help/sharing/hide-video-creation-date
**Raw markdown:** https://www.tella.com/docs/help/sharing/hide-video-creation-date.md
**Section:** `sharing/hide-video-creation-date`

> How to hide the publishing date on a Tella video using viewer settings.

1. Go to your desired video.

2. Click on the **Share** button.

3. Click **Viewer settings**.

4. Toggle off **Publishing date**.

For a full overview of all viewer settings, see [Viewer settings](/docs/help/sharing/viewer-settings).

<iframe src="https://www.tella.tv/video/cmesui1f8000v0bjs7hn39io0/embed?b=0&title=0&a=1&loop=0&t=0&muted=0&wt=0" width="100%" style={{ aspectRatio: "16/9", border: "none", borderRadius: "8px" }} allow="autoplay; fullscreen" />


### Related topics

- [Automate help center article creation from Tella videos using Zapier](/docs/help/integrations/automate-help-center-article-creation-from-tella-videos-using-zapier.md)
- [Product Changelog](/docs/changelog.md)
- [Viewer settings](/docs/help/sharing/viewer-settings.md)
- [Can I hide or close the Setup sidebar in the editor?](/docs/help/faq/hide-or-close-editor-sidebar.md)
- [Record a video using the Windows app](/docs/help/recording/record-a-video-using-the-windows-app.md)

---

## 159. Organize playlists with groups

**URL:** https://www.tella.com/docs/help/sharing/organize-playlists-with-groups
**Raw markdown:** https://www.tella.com/docs/help/sharing/organize-playlists-with-groups.md
**Section:** `sharing/organize-playlists-with-groups`

> Create playlist groups to keep your Personal and Workspace playlists tidy in the Tella sidebar.

A playlist is a collection of videos; a playlist group is a collection of playlists. Playlist groups let you organize playlists into collapsible sections in the sidebar. You can use them for projects, teams, customers, content types, or any other structure that makes your playlist list easier to scan.

Groups only tidy up your sidebar. They don't change how your videos or playlists are shared, and viewers never see your groups.

Groups are available in the **Personal** and **Workspace** playlist sections. Personal groups are only visible to you. Workspace groups are shared with everyone in your workspace.

### Create a playlist group

1. Click the **+** button next to **Playlists** in the sidebar.

2. Select **New group**.

3. Add a name and choose an icon.

4. If you are in a workspace, choose whether the group belongs in **Personal** or **Workspace**.

5. Click **Create**.

### Move playlists into a group

You can move playlists into groups from the sidebar.

* Drag a playlist onto a group header to add it to that group.

* Drag playlists inside a group to reorder them.

* Drag a playlist out of a group to make it ungrouped again.

* Open a playlist row menu and select **Move to group** when you prefer not to drag.

<Tip>
  On mobile, long-press a playlist to drag it, or use the row menu to move it into a group.
</Tip>

### Manage groups

You can open a group row menu to rename or delete a group.

Deleting a group does not delete the playlists inside it. The playlists become ungrouped and stay in the same Personal or Workspace section.

### Reorder groups

Drag a group header to move the group within its sidebar section. When you move a group, the playlists inside it move with the group.

You can collapse a group when you want more room in the sidebar. Collapsing a group only changes your sidebar view; it does not hide or remove playlists for viewers.


### Related topics

- [Create a playlist group](/docs/api-reference/playlist-groups/create-a-playlist-group.md)
- [Organize and share videos with playlists](/docs/help/tips/organize-and-share-videos-with-playlists.md)
- [Delete a playlist group](/docs/api-reference/playlist-groups/delete-a-playlist-group.md)
- [List playlist groups](/docs/api-reference/playlist-groups/list-playlist-groups.md)
- [Model Context Protocol (MCP)](/docs/mcp-server.md)

---

## 160. Organize your playlists

**URL:** https://www.tella.com/docs/help/sharing/organize-your-playlists
**Raw markdown:** https://www.tella.com/docs/help/sharing/organize-your-playlists.md
**Section:** `sharing/organize-your-playlists`

> Organize Tella playlists, choose how videos are ordered, and play them automatically in sequence.

<iframe src="https://www.tella.tv/video/vid_cmjj7e1ux00bo04jpcq97bbjp/embed?b=0&title=0&a=1&loop=0&t=0&muted=0&wt=0" width="100%" style={{ aspectRatio: "16/9", border: "none", borderRadius: "8px" }} allow="autoplay; fullscreen" />

*Since recording this video, Tella also added options to sort your videos alphabetically, and sort by date added and last modified in ascending/descending order.*

Tella now offers two new features to help you organize your videos and playlists more effectively. You can now reorder your playlists in the sidebar and sort or reorder videos within a playlist. This guide will walk you through how to use these new organizational tools.

### Reordering playlists in the sidebar

If you find that frequently used playlists are buried at the bottom of your sidebar, you can now easily reorder them to prioritize visibility.

1. **Click and drag:** Locate the playlist you want to move in the sidebar.

2. **Move:** Click and hold the playlist, then drag it to your desired position in the sidebar (e.g., to the top if you use it often).

3. **Release:** Release the mouse button to drop the playlist in its new location.

This method works for both team and personal playlists, allowing you to arrange them in an order that best suits your workflow or preferences.

### Organizing videos within a playlist

Within any given playlist, you now have more control over how your videos are displayed and accessed.

1. **Access sorting options:** When viewing a playlist, look for the sorting option near the top.

2. **Default sorting:** By default, videos are sorted by 'Last Updated'.

3. **Change sorting:** Click the sorting option to reveal a dropdown menu with several choices:

   * **Date Added:** Sorts videos based on when they were added to the playlist.

     * You can sort this by older first, or newer first

   * **Date Modified:** Sorts videos based on the last day they were modified

     * You can sort this by older first, or newer first

   * **Name:** Sorts videos alphabetically by their title.

     * You can sort this by A-Z or Z-A

   * **Custom:** This option allows you to create a unique, manual order for your videos.

#### Using custom sorting

Custom sorting is particularly useful for public playlists where you want to guide your audience's viewing experience.

1. **Enable custom sort:** Select 'Custom' from the sorting options.

2. **Drag and drop videos:** Click any video within the playlist and drag it to the position where you want it to appear.

3. **Save order:** Once you're satisfied with the arrangement, the order is automatically saved.

**Note:** Any changes you make to sorting or ordering appear in the public view of that playlist.

### Choosing the default view for a public playlist

You can decide whether viewers see your public playlist as a grid of thumbnails or a compact list. This sets the layout the playlist opens with for everyone.

1. **Open the share modal:** On the playlist you want to change, open **Share** and go to the **Publish** tab.

2. **Set the default view:** Under **Default view**, use the toggle to choose **Grid** or **List**.

3. **It saves automatically:** Your choice is saved right away and becomes the default layout for every visitor.

Viewers can still switch between grid and list for their own visit, but your default is applied each time the playlist loads.

### Automatically play videos in sequence

You can automatically move viewers through a published playlist in its current display order.

1. **Open the share modal:** Open the playlist, select **Share**, and go to the **Publish** tab.

2. **Turn on autoplay:** Enable **Autoplay videos**. The setting saves automatically.

3. **Share the playlist:** When a viewer opens a video from the playlist, playback starts automatically. At the end, an **Up next** screen counts down for five seconds before playing the next video.

Viewers can select **Play now** to continue immediately or **Cancel** to stay on the current video. Autoplay stops after the last video in the playlist.

<Note>
  Autoplay only applies when a viewer opens the video from the playlist. A direct link to an individual video does not continue through the playlist.
</Note>

<Note>
  The **Default view** and **Autoplay videos** options only appear once the playlist is published, and require publish rights on the playlist.
</Note>


### Related topics

- [Glossary](/docs/help/introduction/glossary.md)
- [Organize playlists with groups](/docs/help/sharing/organize-playlists-with-groups.md)
- [Organize and share videos with playlists](/docs/help/tips/organize-and-share-videos-with-playlists.md)
- [Organize your videos with tags](/docs/help/account/video-tags.md)
- [Create a playlist group](/docs/api-reference/playlist-groups/create-a-playlist-group.md)

---

## 161. How to post videos to Twitter

**URL:** https://www.tella.com/docs/help/sharing/post-videos-to-twitter
**Raw markdown:** https://www.tella.com/docs/help/sharing/post-videos-to-twitter.md
**Section:** `sharing/post-videos-to-twitter`

> Two ways to post your Tella video to Twitter, and which one to use depending on how you want it to play.

<iframe src="https://www.tella.tv/video/clv5clt6z03880gmnekqn8aqp/embed?b=0&title=0&a=1&loop=0&t=0&muted=0&wt=0" width="100%" style={{ aspectRatio: "16/9", border: "none", borderRadius: "8px" }} allow="autoplay; fullscreen" />

Here are two ways that you can post your Tella videos on Twitter.

The first is to **download your video.**

<img src="https://mintcdn.com/tella/Isiu-Cd8qYEzKYhq/help/images/sharing/downloads.png?fit=max&auto=format&n=Isiu-Cd8qYEzKYhq&q=85&s=0cbdda39def11a4c800b05124eb74f2b" alt="Downloads.png" width="2400" height="1350" data-path="help/images/sharing/downloads.png" />

If you want to download your video in **4K**, you can toggle the **4K Resolution** switch. Note that Twitter only supports up to 1080p.

If you want to burn in subtitles, which is usually a good idea for Twitter, toggle the **Burned-in Subtitles** switch and then click **Download**.

Compose your tweet, click the media icon, and select your video to upload it.

<img src="https://mintcdn.com/tella/vYt7miVnTICBcDJU/help/images/sharing/tweet.png?fit=max&auto=format&n=vYt7miVnTICBcDJU&q=85&s=6bb5806e75cae5d5bb55b7250377e86a" alt="Tweet.png" width="2400" height="1350" data-path="help/images/sharing/tweet.png" />

Once the upload finishes, type your tweet text and click **Post**.

<img src="https://mintcdn.com/tella/vYt7miVnTICBcDJU/help/images/sharing/upload.png?fit=max&auto=format&n=vYt7miVnTICBcDJU&q=85&s=90e1967d112aaa7d788cde062ca2cad2" alt="Upload.png" width="2400" height="1350" data-path="help/images/sharing/upload.png" />

The second way to post your Tella video on Twitter is to **copy the video link**, paste it into your tweet, and Twitter displays a preview that viewers can play inline.

<img src="https://mintcdn.com/tella/vYt7miVnTICBcDJU/help/images/sharing/post.png?fit=max&auto=format&n=vYt7miVnTICBcDJU&q=85&s=6ca72e17f8e1c41cd4b9b38d9b26be13" alt="Post.png" width="2400" height="1350" data-path="help/images/sharing/post.png" />

This saves time because you don't have to download and re-upload the video. Most Twitter clients can play the video directly inline.

In some cases, viewers may need to click the link to watch it on **Tella**, but most viewers can play it directly from the tweet.


### Related topics

- [Product Changelog](/docs/changelog.md)
- [Embed Tella videos in Circle](/docs/help/sharing/embed-tella-videos-in-circle.md)
- [Create a video](/docs/api-reference/videos/create-a-video.md)
- [Crop screen recordings](/docs/help/editing/crop-screen-recordings.md)
- [Set a video's thumbnail](/docs/api-reference/videos/set-a-videos-thumbnail.md)

---

## 162. Reactions

**URL:** https://www.tella.com/docs/help/sharing/reactions
**Raw markdown:** https://www.tella.com/docs/help/sharing/reactions.md
**Section:** `sharing/reactions`

> Let viewers respond to your videos with emoji reactions on the timeline

Reactions give viewers a lightweight way to respond to your videos with emoji reactions at specific moments. Reactions appear as emoji markers on the video timeline, so you can see exactly where viewers engaged.

### Enabling reactions

Reactions are enabled by default on new videos. To toggle them:

1. Open your video in the Tella editor.
2. Click **Share** in the top right.
3. Click **Viewer settings**.
4. Toggle **Reactions** on or off.

When disabled, the reaction bar and timeline markers are hidden from viewers on both the view page and in embedded videos.

<Tip>
  You can set reactions as enabled or disabled by default for all new videos in **Settings > Preferences > Sharing**.
</Tip>

### Adding a reaction

While watching a video, viewers can add an emoji reaction at the current playback position:

1. Click one of the emoji options in the reaction bar.
2. The emoji animates to the timeline and appears as a marker at that timestamp.

Both logged-in users and anonymous viewers can add reactions.

### Viewing reactions on the timeline

All reactions from viewers are displayed as clustered emoji markers along the video timeline. Clusters group nearby reactions together, so you can quickly see which moments resonated most.

Hover over a cluster to see the individual emoji counts. Your own reactions are highlighted with an outline. On the video's page on Tella, click a highlighted emoji to remove one reaction, and repeat for any other reactions you want to remove. Removing reactions isn't available from embedded videos.

Clicking an emoji in the reaction bar always adds a new reaction. There isn't currently an option to remove all reactions at once. Turning reactions off in **Viewer settings** hides the reaction bar and timeline markers, but doesn't delete existing reactions.

### Reactions vs. comments

Reactions and [comments](/docs/help/sharing/comments) serve different purposes:

* **Reactions** are quick, low-friction emoji responses tied to a moment in the video. They require no text input.
* **Comments** allow detailed, text-based feedback and support threaded conversations.

You can also add emoji reactions to individual comments. See [Comments](/docs/help/sharing/comments) for details on comment reactions.


### Related topics

- [Viewer settings](/docs/help/sharing/viewer-settings.md)
- [Comments](/docs/help/sharing/comments.md)
- [Product Changelog](/docs/changelog.md)
- [Set your preferences](/docs/help/account/preferences.md)
- [Agent skills guide](/docs/help/integrations/agent-skills.md)

---

## 163. Share & download

**URL:** https://www.tella.com/docs/help/sharing/share-and-download-a-video
**Raw markdown:** https://www.tella.com/docs/help/sharing/share-and-download-a-video.md
**Section:** `sharing/share-and-download-a-video`

> How to share a Tella video with a link or an embed, and how to download it once you have finished editing.

<iframe src="https://www.tella.tv/video/cmd8ztmik001j0bli1js12njx/embed?b=0&title=0&a=1&loop=0&t=0&muted=0&wt=0" width="100%" style={{ aspectRatio: "16/9", border: "none", borderRadius: "8px" }} allow="autoplay; fullscreen" />

Once you have finished editing your video in Tella, you are ready to share it with viewers or download it to publish elsewhere.

### Share your video

1. Open your video in the editor.

2. In the top right, click **Share**.

3. Click **Copy link** to copy the video link to your clipboard.

4. Paste and send the link to anyone you want to share it with. They can watch the video in their browser.

Tella renders videos instantly, so you can copy and share the link right away without waiting.

#### Change who can access your video

In the share menu, you can choose who is allowed to view the video.

* **Anyone with the link**: anyone you send the link to can watch.

* **Workspace members**: only people on your team can watch. If the video is embedded on an external site, viewers who are not signed in to your workspace see a "Video unavailable" message with a link to watch it on Tella.

* **Password protected**: anyone with the link can open the page, but they will need the password to watch. Type a password yourself, or click the **refresh icon** next to the password field to generate a strong random one.

For additional, more granular preferences, click **Viewer settings** in the share menu.

#### Preview what viewers will see

When you share your video, viewers will not see the editor. They will see the video view page instead.

1. In the top right of the editor, click the **Play** icon.

2. Review the view page to confirm everything looks right.

On the view page, you can:

* Edit the video title
* Add a call-to-action button
* Play the video to review the final result

### Call-to-action buttons

You can add up to two call-to-action (CTA) buttons to your video. CTA buttons appear on the video view page and in embeds, giving viewers a clickable link alongside your video.

#### Workspace default CTAs

Your workspace can have default CTA buttons that automatically appear on all videos. When a workspace default is set, each video inherits those buttons without any extra setup.

To change the workspace default, go to your workspace settings.

#### Customize or remove CTAs per video

From the video view page, click a CTA button to open the CTA editor. You have three options:

* **Keep the workspace default** — the video uses whatever CTA is set at the workspace level. If the workspace default changes later, the video updates automatically.
* **Customize for this video** — override the workspace default with a custom label and URL for this video only.
* **Remove from this video** — hide the CTA on this video without affecting the workspace default or other videos.

If you are the video creator or an editor, you can also click the video title in the top-left of the page to access a dropdown menu with quick actions like rename, duplicate, manage playlists, viewer settings, and delete.

Viewers can also control options such as captions, mute, and full screen. On desktop, they can [change playback speed](/docs/help/sharing/adjust-viewer-playback-speed); in narrow players the speed control is under **More** (**…**). If you have [downloads enabled](/docs/help/sharing/viewer-settings), viewers see a **Download** button in the top navigation bar.

### Share via email

You can generate embeddable content to paste directly into an email, so recipients see a preview of your video without leaving their inbox. For a full walkthrough including customization options, see [Embed Tella videos in email](/docs/help/embed-videos/embed-tella-videos-in-email).

1. Open your video in the editor.

2. Click **Share** in the top right, then click **Email**.

3. Choose a format:

   * **Animated** — an animated GIF preview. Works in all email clients.
   * **Static** — a still image preview. Works in all email clients.
   * **Video** — an HTML5 video that plays inline. Works in **Apple Mail**, **iOS Mail**, and **Superhuman**. Other email clients show a clickable thumbnail that links to the video.

4. Click **Copy content** to paste the rendered preview into Gmail, Outlook, or another email compose window. Use **Copy code** only if your email tool accepts raw HTML.

If you uploaded a [custom thumbnail](/docs/help/video-metadata/change-thumbnail), Tella uses it for the **Static** preview and the **Video** poster. The **Animated** option always uses an animated GIF from your video.

For the **Static** format, the frame start-time and play button controls are hidden when a custom thumbnail is used because that preview no longer comes from a video frame. The controls remain available for **Animated** previews.

<Note>
  The Video option requires that your video has been [exported](/docs/help/sharing/share-and-download-a-video#download-your-video) at least once. If no export is available, you will see a message prompting you to export first.
</Note>

<Warning>
  For the Video embed to work, your video must be set to **Anyone with the link**. Email clients and their media proxies cannot authenticate, so the video needs to be publicly accessible.
</Warning>

### Download your video

If you want to publish your video somewhere else (for example YouTube, LinkedIn, or X), you can download it as a file.

1. Open your video in the editor.

2. In the share menu, click **Download**.

3. Choose your download options, such as:

   * **Type** — video, audio, subtitles, a thumbnail (JPG, WebP, or [animated GIF](/docs/help/sharing/generate-an-animated-gif-from-your-video)), [separate edited clips](/docs/help/export-videos/export-separate-clips), or the [raw camera and screen recordings](/docs/help/export-videos/export-raw-recordings) behind the video (paid plans only)
   * **Subtitles** — how subtitles are included
   * **Video size** — resolution for the export
   * **Frame rate** — frames per second for video exports
   * **Speed** — [change the export speed](/docs/help/export-videos/change-export-speed) or create a [timelapse](/docs/help/export-videos/timelapse-video) (paid plans only)

   Your export settings are saved automatically and remembered between sessions, so you don't need to reconfigure them each time.

4. Click **Download** to download the file to your computer.

Once downloaded, you can upload the file to other platforms.

<Tip>
  To download several videos at once, select them in your library and use [batch export](/docs/help/export-videos/batch-export-videos) — Tella zips them up and emails you a download link.
</Tip>

#### While your download is preparing

Larger videos can take a few minutes to prepare. While the **Preparing download** modal is open, you can:

* **Close the window** — Tella keeps preparing your download. If you keep the video page open, the browser download starts automatically when the file is ready. If you are signed in and [export notifications are turned on](/docs/help/account/notification-settings#export-notifications), Tella also emails you a link. You can reopen the same download menu later to find the file.
* **Cancel** — click **Cancel** to stop waiting for the download in this browser and close the modal. The button is only available if you are signed in.

<Note>
  If another teammate has already started the same download with the same settings, you'll join their in-progress export instead of starting a new one. Cancelling does not necessarily stop a shared export; it can keep preparing for teammates who are still waiting.
</Note>


### Related topics

- [Export or download fails, errors out, or gets stuck](/docs/help/export-videos/export-or-download-fails-or-stuck.md)
- [Viewer settings](/docs/help/sharing/viewer-settings.md)
- [Notification settings](/docs/help/account/notification-settings.md)
- [Embed Tella videos in email](/docs/help/embed-videos/embed-tella-videos-in-email.md)
- [Audio and video are out of sync](/docs/help/troubleshooting/audio-and-video-out-of-sync.md)

---

## 164. Viewer settings

**URL:** https://www.tella.com/docs/help/sharing/viewer-settings
**Raw markdown:** https://www.tella.com/docs/help/sharing/viewer-settings.md
**Section:** `sharing/viewer-settings`

> Control what viewers see and can do on your Tella video, from the publishing date to downloads and comments.

Viewer settings let you control what viewers see and can do when watching your video. You can access them from the **Share** menu in the editor, or from the **Settings** button on the video's view page.

### How to open viewer settings

1. Open your video in the Tella editor.
2. Click **Share** in the top right.
3. Click **Viewer settings**.

### Video

#### Default playback speed

Set the speed viewers see when they first open your video. Options range from 1.0x to 2.0x. Viewers can still adjust the speed themselves while watching.

#### Allow downloads

Toggle whether viewers can download the exported video file. When enabled, a **Download** button appears in the top navigation bar of the view page, next to **Copy link**.

#### Raw downloads

Only visible when downloads are enabled. Allows viewers to download the underlying video and audio files in addition to the exported video, including the video and audio clips attached to the video's scenes, not only your camera and screen recordings. See [Export raw camera and screen recordings](/docs/help/export-videos/export-raw-recordings) for the available options.

### Viewer options

#### Subtitles

Controls whether subtitles are shown by default when someone watches your video. Viewers can still toggle subtitles on or off themselves.

#### Reactions

Enable or disable emoji reactions on the video timeline. When enabled, viewers can respond with emoji reactions at specific moments while watching. See [Reactions](/docs/help/sharing/reactions) for details.

#### Comments

Enable or disable the comment section on your video. When enabled, viewers can leave regular or timestamped comments. See [Comments](/docs/help/sharing/comments) for details.

#### Comment notifications

Only visible when comments are enabled. Controls whether you receive an email notification when someone leaves a comment.

#### Transcript

Toggle whether the transcript tab is visible to viewers on the view page.

#### Document generation

Allow viewers to generate documents (like summaries or notes) from your video content.

#### Publishing date

Show or hide the date the video was published. Useful for keeping evergreen content looking current.

#### Copy link button

Show or hide the copy link button on the view page, which lets viewers easily share your video with others.

#### View counts

Show or hide the view count on the video. This setting is available on paid plans. When enabled, the view count appears on the view page for everyone. Editors and creators can click the view count to open analytics, while other viewers see it as a static display.

### Call-to-action buttons

Call-to-action (CTA) buttons let you add clickable links to your video view page and embeds. You can add up to two buttons per video. Videos inherit CTA buttons from workspace defaults, but you can customize or remove them on a per-video basis. See [Share & download](/docs/help/sharing/share-and-download-a-video) for details on managing CTAs.

### Link settings

These options appear depending on your video's access setting.

#### Listed in workspace

Visible when access is set to **Workspace members**. Makes the video discoverable to all workspace members, rather than only those with the direct link.

#### Search engine indexing

Visible when access is set to **Anyone with the link**. Allows search engines like Google to index and surface your video in search results.

### Thumbnail

Customize the image that represents your video in your library, on the view page, and in embeds. See [Change thumbnail](/docs/help/video-metadata/change-thumbnail) for a detailed walkthrough.

#### Video frame

Set a timestamp to control both the static thumbnail and where the animated preview begins. Use the number input to pick the start time in seconds.

#### Upload

Upload a custom image (PNG, JPG, or WebP, minimum 1080x1080 px, maximum 4032x4032 px) to use as the thumbnail instead of a video frame.


### Related topics

- [How to adjust viewer playback speed](/docs/help/sharing/adjust-viewer-playback-speed.md)
- [How to hide video creation date](/docs/help/sharing/hide-video-creation-date.md)
- [Comments](/docs/help/sharing/comments.md)
- [Reactions](/docs/help/sharing/reactions.md)
- [Set default CTA buttons for your workspace](/docs/help/admin/cta-button.md)

---

## 165. Insta360 Link Controller Issues

**URL:** https://www.tella.com/docs/help/specific-cameras/resolving-issues-with-insta360-link-controller-on-mac
**Raw markdown:** https://www.tella.com/docs/help/specific-cameras/resolving-issues-with-insta360-link-controller-on-mac.md
**Section:** `specific-cameras/resolving-issues-with-insta360-link-controller-on-mac`

> How to fix Insta360 Link camera issues on Mac by turning off Portrait Resolution and High Frame Rate.

#### Introduction

If you're experiencing issues with the Insta360 Link controller on your Mac, you're not alone.

You'll have to make sure you have "Portrait Resolution and High Frame Rate" checked OFF in the Insta360 Link Controller.

This should prevent the stream from flipping vertically.

<img src="https://mintcdn.com/tella/vYt7miVnTICBcDJU/help/images/specific-cameras/image.png?fit=max&auto=format&n=vYt7miVnTICBcDJU&q=85&s=bb7fdc0777d272c87e0929ee57b63566" alt="image.png" width="632" height="1470" data-path="help/images/specific-cameras/image.png" />


### Related topics

- [Debug camera and microphone issues](/docs/help/support/debug-camera-and-microphone-issues.md)
- [Linear integration](/docs/help/integrations/linear-integration.md)
- [Embed API](/docs/embed-api.md)
- [Embed Tella videos in Linear](/docs/help/integrations/embed-tella-videos-in-linear.md)
- [In-app support portal](/docs/help/support/support-portal.md)

---

## 166. AI assistant

**URL:** https://www.tella.com/docs/help/support/ai-assistant
**Raw markdown:** https://www.tella.com/docs/help/support/ai-assistant.md
**Section:** `support/ai-assistant`

> Get instant answers to your questions from Tella's AI-powered assistant.

Tella's AI assistant can answer questions about features, troubleshooting, and how-to topics by searching the help center. It's available anytime — no need to wait for a human response.

### Opening the AI assistant

Most in-app support entry points open the AI assistant automatically. These include:

* **Help button** — Click the **?** button in the bottom-right corner of the screen, then select **Get Support**.
* **Settings menu** — Open the settings menu, go to **Help & support**, and select the Get Support option.
* **Get help links** — "Get help" buttons shown in error messages and install screens.
* **Support shortcuts** — The "New support ticket" option in the command menu (<kbd>Cmd</kbd>+<kbd>K</kbd>).

The assistant opens in a chat panel where you can type your question in plain language.

### Asking a question

Type your question in the message box at the bottom of the chat panel and press <kbd>Enter</kbd> or click the send button. The AI assistant searches the Tella help center and responds with a relevant answer, often including links to the specific help article where you can learn more.

You can ask follow-up questions in the same conversation. The assistant uses the context of your previous messages to give more accurate answers.

### Requesting a feature

Select **I'd like to request a feature** below the starter questions, or tell the assistant what you want Tella to add. The assistant will show a form where you can review and submit:

* What you want Tella to do
* A description of what's missing and how you would use it
* The goal behind your request, if you want to add more context

If you aren't signed in, enter your email before submitting. The team reads every request, but submitting one doesn't guarantee that the feature will be built or that you'll receive a reply. If the feature ships, we'll let you know by email.

<Note>
  Use a support ticket or bug report instead if something is broken, urgent, or related to your account. Feature requests don't go to the urgent support queue.
</Note>

### Getting help with billing

When you're signed in as a workspace owner, the assistant can check your subscription status, recent invoices, and invoice line items. For a prorated seat charge, it can compare the billing period and seat quantity change with your team members' roles and join dates to explain the likely reason for the charge.

Invoice details can show that your subscription quantity changed, but they don't prove that a specific person caused the charge. If the timing doesn't identify the member—or the charge involves a role, plan, or add-on change—the assistant will direct you to the support team to confirm it.

The assistant checks your current workspace and can also check other workspaces you own, since each workspace has separate billing. If a charge belongs to another workspace, switch to that workspace before opening its billing portal.

### Picking a video

When you're signed in and report a problem with a specific video, the assistant shows a picker of recent videos you created or that were shared with you. You don't need to find or paste a link — selecting a video automatically shares it with the assistant.

Video lookup confirms that the video exists and shows its publication status. It can't inspect source recording upload progress or verify a stuck percentage, so it may offer to send a bug report to the team when the issue needs investigation.

If the video you need help with isn't in the list, choose **My video isn't listed** and paste its share link (`https://www.tella.tv/video/...`) instead.

<Note>
  Video lookup is available only when you're signed in and already have access to the video. The assistant can inspect a video shared with you, but it can only inspect share settings for videos you created or can edit.
</Note>

### Resuming and starting conversations

When you're signed in, your conversations are saved to your Tella account. You can continue a chat after closing the panel or reloading the page, and reopen it on another device.

Click the **clock icon** in the chat header to browse and reopen your past chats. Conversations that were handed to the support team are marked **With support**.

To start a separate conversation, click **New chat** in the chat header. Your previous conversation stays available in your chat history.

<Note>
  If you aren't signed in, the current chat is saved only in your browser. Past chat history and cross-device access require a Tella account.
</Note>

### Giving feedback

Each AI response includes a thumbs-up and thumbs-down button. Use these to let us know whether the answer was helpful. Your feedback helps improve the assistant over time.

### Escalating to human support

If the AI assistant can't resolve your question, ask it to contact the support team and complete the ticket or bug report form it shows in the conversation. This linked handoff includes the AI conversation for context.

After you submit the linked form, the support team takes over the conversation and the AI stops replying. Continue the conversation in the [support portal](/docs/help/support/support-portal). This handoff stays in place when you reopen the chat on another device.

<Note>
  The **mail icon** in the chat header opens a separate new-ticket form. Tickets created from that form don't include your AI conversation.
</Note>

If you're reporting a bug, the form requires a link to the affected video (`https://www.tella.tv/video/...`) before you can submit — the team needs it to reproduce the issue.

### Good to know

* The AI assistant is available 24/7, regardless of support team hours.
* When you're signed in, the assistant can use limited account context for billing and video questions. Access problems, bugs, and complex billing cases may still require the [support team](/docs/help/support/support-availability).
* The assistant may occasionally provide incorrect or incomplete information. If you're unsure about an answer, don't hesitate to reach out to the support team.
* You don't need to be signed in to get help. Even when logged out, you can chat with the assistant and open a support ticket — the ticket form will ask for your email so the team can follow up.


### Related topics

- [Support availability](/docs/help/support/support-availability.md)
- [Tella MCP Server](/docs/help/integrations/mcp-server.md)
- [Product Changelog](/docs/changelog.md)
- [In-app support portal](/docs/help/support/support-portal.md)
- [Notification settings](/docs/help/account/notification-settings.md)

---

## 167. Debug camera and microphone issues

**URL:** https://www.tella.com/docs/help/support/debug-camera-and-microphone-issues
**Raw markdown:** https://www.tella.com/docs/help/support/debug-camera-and-microphone-issues.md
**Section:** `support/debug-camera-and-microphone-issues`

> Troubleshoot camera and microphone problems in Tella, including external mirrorless and DSLR cameras.

If your camera or microphone isn't showing up, looks wrong, or has no sound, work through the checks below before reaching out. Most device issues come down to permissions, device selection, or how an external camera is connected.

### Quick checks

Start here — these resolve the majority of device problems.

1. **Confirm the device is selected.** Click the arrow next to the camera or microphone icon in the Tella recorder and pick the right device from the list.
2. **Check the hardware connection.** Make sure cables are seated, the device is powered on, and any hardware mute switch is off.
3. **Close other apps.** Zoom, Meet, OBS, and Photo Booth can hold onto your camera or mic so Tella can't access it. Quit them and try again.
4. **Reload or restart.** Refresh the browser tab (web app) or quit and reopen the Mac app, then unplug and replug the device.

<Tip>If you see sound moving on the mic icon while you speak, your microphone is working. See [Why do I see the 'no sound' warning?](/docs/help/troubleshooting/why-do-i-see-the-no-sound-warning) for more.</Tip>

### Permissions

If a device doesn't appear at all, Tella may not have permission to use it.

* **Web app & Chrome extension** — Follow [Permissions for camera, mic & screen](/docs/help/recording/grant-permissions-for-camera-mic-screen-on-the-web-app-and-chrome-extension) to allow access in both Tella and your browser.
* **Mac app** — Follow [Can't record on Mac? Check screen, camera, and mic permissions](/docs/help/mac-app/cant-record-on-mac-check-screen-camera-and-mic-permissions) to review macOS privacy settings.

After changing a permission on macOS, fully quit and reopen the browser or Mac app so the new setting takes effect.

### Microphone debugging

* **No sound detected** — Check that the correct mic is selected, the hardware isn't muted, and it's connected properly. See [Why do I see the 'no sound' warning?](/docs/help/troubleshooting/why-do-i-see-the-no-sound-warning).
* **Audio out of sync** — External XLR mics can deliver audio ahead of your video. See [How to fix audio sync for XLR microphones](/docs/help/troubleshooting/fix-audio-sync-for-xlr-microphones).
* **Big noises or pops** — See [My video has audio issues (big noises or pops)](/docs/help/troubleshooting/my-video-has-audio-issues-big-noises-or-pops).

### Camera debugging

* **Camera not listed** — Check permissions above, then unplug and replug the camera and reopen the recorder.
* **Image is flipped or rotated** — Some cameras output a mirrored or portrait stream. See [Insta360 Link Controller issues](/docs/help/specific-cameras/resolving-issues-with-insta360-link-controller-on-mac) for an example fix.
* **Want to use more than one camera** — Tella records one camera at a time. See [Can I record with multiple cameras?](/docs/help/faq/multiple-cameras) for workarounds.

### Mirrorless and DSLR cameras with Cam Link 4K

Using a mirrorless or DSLR camera as your webcam — typically through an Elgato Cam Link 4K — gives a great image, but adds a few extra things that can go wrong. If your Cam Link camera shows a black screen, drops out, or doesn't appear, check the following:

* **Use a clean HDMI output.** In your camera's menu, turn off on-screen info, overlays, and HDMI display data so only the image is sent over HDMI. Look for a setting like "HDMI info display" or "clean HDMI output."
* **Match a supported resolution and frame rate.** Cam Link 4K supports specific resolutions and frame rates. Set your camera's HDMI output to a standard mode (for example 1080p) rather than an unusual one.
* **Disable auto power-off and sleep.** Mirrorless and DSLR cameras often sleep after a few minutes, which kills the feed. Turn off the auto power-off / sleep timer so the camera stays awake while recording.
* **One app at a time.** Only one application can use the Cam Link at once. Quit any other app that might be holding the camera before recording in Tella.
* **Check the full chain.** A bad HDMI cable, adapter, or USB port is a common cause. Try a different cable and plug the Cam Link directly into your computer rather than through a hub.

<Note>The camera must stay set to "webcam," "clean HDMI," or live-view output mode. If it's in playback or photo-review mode, no live image is sent to the Cam Link.</Note>

### Deeper camera debugging on macOS

If you've worked through the steps above and an external camera still misbehaves, a dedicated tool can show you exactly what your Mac sees from the device.

[Capture Inspector](https://nonstrict.eu/captureinspector/) is a macOS app that inspects connected cameras and capture devices — including the formats, resolutions, and frame rates they report. It's especially useful for diagnosing mirrorless/DSLR cameras paired with a Cam Link 4K, where the problem is often a resolution or format mismatch rather than Tella itself.

<img src="https://mintcdn.com/tella/Jl1aS0GTy2iOuq05/help/images/support/captureinspector-hero.webp?fit=max&auto=format&n=Jl1aS0GTy2iOuq05&q=85&s=6ddfa010c9699726373f6885597e5eb7" alt="Capture Inspector inspecting a connected camera on macOS" width="2400" height="1660" data-path="help/images/support/captureinspector-hero.webp" />

<Tip>If Capture Inspector shows the camera working with a clean feed but Tella still doesn't, share what you found when you contact us — it helps the team pinpoint the issue faster.</Tip>

### Still stuck?

If none of the above works, reach out and we'll help.

<Card title="Contact support" icon="envelope" href="/docs/help/support/support-portal">
  Open a ticket from the in-app support portal with your device details and a description of what you're seeing.
</Card>


### Related topics

- [Record a video using the Mac app](/docs/help/recording/record-a-video-using-the-mac-app.md)
- [Insta360 Link Controller Issues](/docs/help/specific-cameras/resolving-issues-with-insta360-link-controller-on-mac.md)
- [Mac App](/docs/changelog/mac-app.md)
- [Support availability](/docs/help/support/support-availability.md)
- [Record camera only on Mac](/docs/help/recording/record-camera-only-on-mac.md)

---

## 168. Refund policy

**URL:** https://www.tella.com/docs/help/support/refund-policy
**Raw markdown:** https://www.tella.com/docs/help/support/refund-policy.md
**Section:** `support/refund-policy`

> Our refund terms, including the 14-day satisfaction guarantee and how to request a refund.

At Tella, we want you to love creating videos with us. If you're not completely satisfied, we offer a fair and transparent refund policy to make things right.

### 14-day satisfaction guarantee

If you're not satisfied with your Tella subscription, you can request a full refund within **14 days** of your **initial purchase** — no questions asked.

<Note>This applies only to first-time purchases of a paid plan.</Note>

### Other refund circumstances

Refunds may also be granted **outside the 14-day window** under the following conditions:

* **Billing errors:** You were charged incorrectly (e.g., duplicate payments or unauthorized charges).
* **Technical issues:** You experienced technical problems that prevented you from using Tella, and our support team was unable to resolve them.
* **Accidental renewal:** If your subscription was renewed without your intention to continue, you may request a refund within **7 days** of the renewal date.

### How to request a refund

To request a refund, [get in touch with our support team](/docs/help/support/support-availability#how-to-contact-us) and include:

* The email linked to your Tella account
* The charge date and amount
* A short explanation of the issue (optional for the 14-day refund)

See our [support availability](/docs/help/support/support-availability) for our typical response times. Approved refunds are typically processed within **5–10 business days**, depending on your bank.

### Renewals & cancellations

Tella subscriptions renew automatically at the end of each billing cycle. You can cancel at any time from your account settings to stop future charges.

Refunds are not available for **subscription renewals** unless you meet one of the conditions listed above (e.g., accidental renewal within 7 days).

### Chargebacks

Please contact us before initiating a chargeback. Most issues can be resolved quickly. Accounts with unresolved chargebacks may be cancelled.

### Right to make exceptions

Tella reserves the right to make exceptions to this policy on a case-by-case basis. Approval of any refund outside the stated terms is at our sole discretion.

If you have any questions, [reach out to our support team](/docs/help/support/support-availability#how-to-contact-us). We're here to help!


### Related topics

- [Webhooks](/docs/webhooks.md)
- [Rate limiting](/docs/rate-limiting.md)
- [Product Changelog](/docs/changelog.md)

---

## 169. Support availability

**URL:** https://www.tella.com/docs/help/support/support-availability
**Raw markdown:** https://www.tella.com/docs/help/support/support-availability.md
**Section:** `support/support-availability`

> When the Tella support team is available, and how long a reply usually takes.

### Support hours

Our team is available **Monday through Friday**. You can typically expect a response within **2-3 business days**. If you reach out on the weekend or holiday, we'll get back to you as soon as possible when the team is back online the next business day.

We always prioritize requests based on priority and the order they were received. Please refrain from submitting multiple tickets about the same thing, as this slows down response times for everyone.

> Note: There may be times when it takes us more than one business day to get back to you especially after a holiday. We will get back to you ASAP.

### How to contact us

You can reach us by:

* Clicking the **Help** button in Tella to open the [AI assistant](/docs/help/support/ai-assistant), which can answer common questions instantly and connect you to human support when needed. You can also visit the [in-app support portal](https://tella.tv/support) to manage your tickets.

* Reaching out via the Help Center

* Emailing [**support@tella.com**](mailto:support@tella.com "mailto:support@tella.com")

To help us resolve your issue faster, please include:

* The email associated with your account

* A link to your Tella video (if applicable)

* Which recorder you're using (Mac app, web app, or Chrome extension)

* The devices you're using (i.e., what computer, microphone, camera)

  * Your operating system

### System uptime

We monitor Tella **24/7/365** (366 days on leap year). If there's ever an issue affecting Tella, we're on it, even outside of normal support hours. You can check our current system status and subscribe to updates at [status.tella.com](https://status.tella.com "https://status.tella.com").

### While you wait

Many common questions are answered right here in our help center. You can also use our AI assistant in our help center, or [ask the AI assistant](/docs/help/support/ai-assistant) in Tella for help — it's available anytime and can point you in the right direction.

<Note>
  The AI assistant may occasionally be incorrect. Don't hesitate to reach out if you're unsure about an answer.
</Note>


### Related topics

- [Refund policy](/docs/help/support/refund-policy.md)
- [Recover a cancelled or errored recording](/docs/help/recording/recover-a-cancelled-recording.md)
- [Social safe zones](/docs/help/editing/social-safe-zones.md)
- [Mac App](/docs/changelog/mac-app.md)
- [Video analytics](/docs/help/sharing/analytics.md)

---

## 170. In-app support portal

**URL:** https://www.tella.com/docs/help/support/support-portal
**Raw markdown:** https://www.tella.com/docs/help/support/support-portal.md
**Section:** `support/support-portal`

> View, reply to, and manage your support tickets directly inside Tella.

The in-app support portal lets you manage all of your support conversations without leaving Tella. You can view your ticket history, reply to open threads, attach files, resolve tickets, and track the status of each request — all from one place.

<Note>You must be logged in to access the support portal. If you are not signed in, you will be redirected to the login page first.</Note>

### Opening the support portal

There are several ways to reach the support portal:

* **Help button** — Click the **?** button in the bottom-right corner of the screen, then select **Support portal**. A dot on the Help button and a **new replies** count beside this option let you know when the team has responded.
* **Settings menu** — Open the settings menu, go to **Help & support**, and click **Support portal**.
* **Direct URL** — Go to [tella.tv/support](https://tella.tv/support).

### Viewing your tickets

The support portal shows all of your support threads in a list. Each row displays the ticket title, when it was created, and its current status.

You can filter the list by status using the tabs at the top:

* **All** — Every ticket you've submitted.
* **Open** — Tickets that are being worked on.
* **Awaiting reply** — Tickets where the Tella team is waiting for your response.
* **Resolved** — Tickets that have been closed.

Tickets with a new reply from the Tella team are marked with a small indicator dot so you can spot them at a glance.

### Viewing a ticket

Click any ticket to see the full conversation timeline. The detail view includes:

* The complete message history between you and the Tella support team.
* The original AI assistant chat, when you escalated the conversation from the assistant.
* Status changes (for example, when a ticket moves from Open to Resolved).
* Any file attachments shared during the conversation.
* The ticket's priority, reference number, and who created it.

If a thread has a long history, click **Load older messages** at the bottom to see earlier entries.

#### Downloading attachments

Click any attachment in the conversation to download it. Images open in a new browser tab.

### Replying to a ticket

Open tickets display a reply box at the bottom of the conversation. To reply:

1. Type your message in the text field.
2. Optionally attach files by clicking the **paperclip** icon or dragging files into the reply box.
3. Click **Send** or press <kbd>Cmd</kbd>+<kbd>Enter</kbd> (Mac) / <kbd>Ctrl</kbd>+<kbd>Enter</kbd> (Windows/Linux).

You can send a reply with just text, just attachments, or both.

#### Attachment limits

* **Supported formats:** PNG, JPG, GIF, and WebP.
* **Maximum file size:** 10 MB per file.
* **Maximum attachments:** 5 per reply.

### Resolving a ticket

If you solve the issue yourself or no longer need help, you can close an active ticket from its conversation:

1. Open the ticket in the support portal.
2. Click **Mark as resolved** next to the ticket details.

Tella updates the ticket status to **Resolved** and records the change in the conversation timeline. Resolving a ticket does not delete its message history.

### Creating a new ticket

You can start a new support ticket from:

* The **New ticket** button on the support portal page.
* The [AI assistant](/docs/help/support/ai-assistant) — ask it to contact the support team, then complete the ticket or bug report form it shows in the conversation. This linked handoff includes your AI conversation for context. Most in-app help entry points (such as the **Help** button, **Get help** links, and support shortcuts) open the AI assistant first.

<Note>
  The **mail icon** in the AI chat header opens a separate new-ticket form. Tickets created from that form don't include your AI conversation.
</Note>

When creating a ticket, choose a type:

* **Bug** — Include a description of the issue and a link to the affected video. The video link is required so the team can reproduce the issue — you also choose the recorder you were using and can optionally add your device details. You can mark the ticket as urgent if the bug prevents you from using Tella.
* **Feedback** — Share a suggestion or idea with the team.
* **Question** — Ask a general question.

All ticket types support attaching screenshots. Browser and system information is automatically included to help the team investigate faster.

#### Related open tickets

If you already have open or awaiting-reply tickets when you submit a new one, Tella shows a prompt listing those existing tickets. This helps you avoid creating duplicates.

From the prompt you can:

* **Click an existing ticket** to open it and continue the conversation there. The description you typed is carried over as a draft reply so nothing is lost.
* **Click "Create a new ticket"** to submit a separate ticket as usual.

If you have no open tickets, the new ticket is submitted immediately without the prompt.

### Resolved tickets

If you need more help after marking your own ticket as resolved, send another reply in the same conversation. Replying reopens the ticket automatically.

Some resolved tickets may be locked. If the reply box is replaced with a message confirming the ticket has been closed, click **New ticket** to open a fresh conversation.


### Related topics

- [Support availability](/docs/help/support/support-availability.md)
- [Tella Community](/docs/help/support/tella-community.md)
- [Debug camera and microphone issues](/docs/help/support/debug-camera-and-microphone-issues.md)
- [Product Changelog](/docs/changelog.md)
- [How do I cancel my subscription?](/docs/help/billing/how-do-i-cancel-my-subscription.md)

---

## 171. Tella Community

**URL:** https://www.tella.com/docs/help/support/tella-community
**Raw markdown:** https://www.tella.com/docs/help/support/tella-community.md
**Section:** `support/tella-community`

> How to get help with your Tella Community account.

You can access the Tella Community at [community.tella.tv](https://community.tella.tv). It's hosted on [Circle](https://circle.so), a separate platform from Tella. Your community account (email, password, profile, and notification settings) is managed by Circle, not Tella.

### Getting help with your community account

Because the community lives on Circle, the Tella support team can't update your community email, reset your community password, or change any other account details on your behalf.

For help with your community account, please contact Circle directly:

* Email [support@circle.so](mailto:support@circle.so)
* Visit the Circle help center at [help.circle.so](https://help.circle.so)

<Note>Your Tella account and your Tella Community account are separate. Changes you make on Circle won't affect your Tella account, and vice versa.</Note>

### When to contact Tella support

If your question is about Tella itself — recording, editing, sharing, billing, or your Tella workspace — reach out to us through the [in-app support portal](/docs/help/support/support-portal) or email [support@tella.com](mailto:support@tella.com).


### Related topics

- [How to create engaging video intros in Tella](/docs/help/tips/create-engaging-video-intros.md)
- [AI onboarding](/docs/ai-onboarding.md)
- [Embed Tella videos in Circle](/docs/help/sharing/embed-tella-videos-in-circle.md)
- [Model Context Protocol (MCP)](/docs/mcp-server.md)
- [Publish Tella videos to YouTube with an agent skill](/docs/help/integrations/tella-to-youtube-agent-skill.md)

---

## 172. How to add a team member to your video

**URL:** https://www.tella.com/docs/help/teams/how-can-i-add-a-team-member-as-an-editor-of-your-video
**Raw markdown:** https://www.tella.com/docs/help/teams/how-can-i-add-a-team-member-as-an-editor-of-your-video.md
**Section:** `teams/how-can-i-add-a-team-member-as-an-editor-of-your-video`

> Add workspace members as editors or viewers to individual videos or in bulk.

<Tip>
  **Prerequisite:** To add a member to a video, you need to ensure the user you want to add is in the same Tella workspace as you.

  [You can follow this guide to learn how to add a team member to your Tella workspace.](/docs/help/admin/invite-a-new-member-to-your-tella-workspace "/help/admin/invite-a-new-member-to-your-tella-workspace")
</Tip>

Some instances where you might want to invite a team member to one of your Tella videos include:

* Allowing them to edit your video

* Allowing them to view your video (useful if viewer downloads are disabled)

When you add a team member, you can assign them one of two roles:

* **Editor** — the member can edit the video and change collaborator roles on the video.
* **Viewer** — the member can watch the video but cannot make changes.

### Add a team member to a single video

1. Open the video you want to add your teammate to

2. Click on the "+" icon on the top right next to the preview button

3. Enter the email address of the teammate you want to add

4. Select the role you want to assign (**Can edit** or **Can view**)

5. Click "Done"

<iframe src="https://www.tella.tv/video/cmevzltrp04i70akvesgk2chn/embed?b=0&title=0&a=1&loop=0&t=0&muted=0&wt=0" width="100%" style={{ aspectRatio: "16/9", border: "none", borderRadius: "8px" }} allow="autoplay; fullscreen" />

### Add a team member to multiple videos at once

You can add a team member as an editor or viewer to several videos in one step.

1. Go to your video library

2. Select the videos you want to add the team member to

3. Click the **Add user** button in the toolbar that appears

4. Search for and select the workspace member you want to add

5. Choose the role — **Can edit** or **Can view**

6. Click **Add** to confirm

The team member is added to all selected videos with the role you chose.

### Change a team member's role

Both the video creator and any editor on the video can change an existing collaborator's role between **Can edit** and **Can view**.

1. Open the video

2. Click the collaborator list (next to the "+" icon in the top right)

3. Find the team member whose role you want to change

4. Select the new role — **Can edit** or **Can view**

<Note>
  You cannot change your own role or change the role of the video creator.
</Note>

#### Upgrading a viewer to editor

If a workspace member has a **Viewer** license (a free seat), they can only view videos.

To give a Viewer editing access, their workspace license must first be upgraded to **Member** (a paid seat). Here's how it works:

* **Workspace owners** can upgrade the license directly from the share modal. When you select **Can edit** for a Viewer, Tella shows an "Upgrade to paid seat?" confirmation. Confirming upgrades their workspace license to Member and grants them editor access on the video. This adds a billable seat to your subscription.
* **Non-owners** see a tooltip on the Viewer's role explaining that you need to contact the workspace owner to upgrade the user's license.

<Tip>
  To learn more about how seats and billing work, see [Understanding your Tella bill](/docs/help/billing/understanding-your-bill).
</Tip>

### Transfer ownership of a video

If you're the creator of a video, you can hand ownership over to another workspace member — for example, when you're leaving a project or someone else has taken it over. After the transfer, the new owner becomes the **Creator** and you're kept on the video as an **Editor**, so you don't lose access.

<iframe src="https://www.tella.tv/video/vid_cmqqrvdlb007404l5f7ve5upx/embed?b=0&title=0&a=1&loop=0&t=0&muted=0&wt=0" width="100%" style={{ aspectRatio: "16/9", border: "none", borderRadius: "8px" }} allow="autoplay; fullscreen" />

1. Open the video and click the collaborator list (next to the "+" icon in the top right)

2. If the person you're transferring to isn't already a collaborator, add them as an **Editor** first

3. Open their access dropdown and select **Transfer ownership**

4. Confirm the transfer

<Note>
  Only the current creator can transfer ownership, and only to another member of the same workspace. You can't transfer ownership to yourself, to a viewer-license user, or across workspaces.
</Note>


### Related topics

- [How to remove a member from your Tella workspace](/docs/help/admin/remove-member-from-tella-workspace.md)
- [Invite a new member to your Tella workspace](/docs/help/admin/invite-a-new-member-to-your-tella-workspace.md)
- [Organize and share videos with playlists](/docs/help/tips/organize-and-share-videos-with-playlists.md)
- [Understanding your Tella bill](/docs/help/billing/understanding-your-bill.md)
- [Product Changelog](/docs/changelog.md)

---

## 173. Command menu

**URL:** https://www.tella.com/docs/help/tips/command-menu
**Raw markdown:** https://www.tella.com/docs/help/tips/command-menu.md
**Section:** `tips/command-menu`

> Quickly find and run available actions from a searchable menu.

The command menu lets you search and run actions from your keyboard — navigation, tools, layouts, playback, recording, appearance, and more — without hunting through menus.

### Open the command menu

Press **Cmd+K** (macOS) or **Ctrl+K** (Windows) where the command menu is available, including the editor and shared video pages.

A search box opens in the middle of the screen. Start typing to filter actions by name or related keyword.

### Navigate and run an action

* Use the **arrow keys** to move up and down the list.
* Press **Enter** to run the highlighted action.
* Press **Esc** to close the menu without running anything.

### What you can do from here

Actions are grouped by category so the list stays useful as the editor grows:

* **Navigation** — jump to other parts of Tella like analytics.
* **General** — change between light and dark mode, or choose **Use system appearance** to follow your device's theme.
* **Recording** — start a recording or change the recording setup.
* **Playback** — play, pause, and seek shortcuts.
* **Tools** — open Trim, Audio, Transcript, Layout, Adjust, Zoom, and Mask panels.

The exact list depends on what's available in your current context — for example, mask-only actions only appear when you're editing a clip that supports masks.

### Tips

* The search is fuzzy and looks at keywords too, so you don't need to remember the exact label. Type `zoom`, `cut`, `dark`, `system`, or `analytics` and the right action will float to the top.
* **Use system appearance** only appears when Light or Dark is selected. It hides after your appearance is set to System.
* Use the command menu whenever you can't remember a keyboard shortcut for a specific tool — every shortcut you'd hit is also a command, and the menu shows the shortcut next to the action.
* See the full list of single-key shortcuts in [Keyboard shortcuts](/docs/help/tips/keyboard-shortcuts).


### Related topics

- [Dark mode](/docs/help/account/dark-mode.md)
- [Keyboard shortcuts](/docs/help/tips/keyboard-shortcuts.md)
- [Product Changelog](/docs/changelog.md)
- [AI assistant](/docs/help/support/ai-assistant.md)
- [Can I hide or close the Setup sidebar in the editor?](/docs/help/faq/hide-or-close-editor-sidebar.md)

---

## 174. Compress videos for Discord and email

**URL:** https://www.tella.com/docs/help/tips/compress-videos-for-discord-and-email
**Raw markdown:** https://www.tella.com/docs/help/tips/compress-videos-for-discord-and-email.md
**Section:** `tips/compress-videos-for-discord-and-email`

> Compress a video to fit Discord or email attachment limits privately in your browser with Tella's free tools.

Tella's free video compressors reduce a video's file size for Discord or email. You do not need a Tella account, and the downloaded video has no watermark.

<CardGroup cols={2}>
  <Card title="Video compressor for Discord" icon="discord" href="https://www.tella.com/tools/video-compressor-for-discord">
    Compress a video to 10 MB, 50 MB, or 500 MB.
  </Card>

  <Card title="Video compressor for email" icon="envelope" href="https://www.tella.com/tools/compress-video-for-email">
    Compress a video to 10 MB, 20 MB, or 25 MB.
  </Card>
</CardGroup>

### Compress a video

1. Open the [Discord video compressor](https://www.tella.com/tools/video-compressor-for-discord) or [email video compressor](https://www.tella.com/tools/compress-video-for-email).
2. Select the target file size for your destination.
3. Drag your video onto the page, or click **Choose a video** and select it from your device.
4. Preview the file, then click **Compress to under \[size] MB**.
5. When compression finishes, click **Download video**.

If your file is already below the selected limit, Tella keeps the original quality and lets you download the unchanged file.

### Choose a file size

For Discord, choose the limit that matches your plan:

* **10 MB** — Discord Free
* **50 MB** — Nitro Basic
* **500 MB** — Nitro

For email, choose the limit that matches the recipient's provider:

* **10 MB** — a conservative option for managed or strict mail servers
* **20 MB** — a common Outlook and iCloud Mail limit
* **25 MB** — the personal Gmail total attachment limit

<Note>
  Email providers can count all attachments toward the limit, and workplace limits may differ. Choose a smaller target if your message contains other attachments or you do not know the recipient's limit.
</Note>

### Privacy and browser support

Compression happens on your device. Your video is not uploaded to Tella's servers.

The tools support common video files, including MP4, MOV, WebM, and MKV. Use a recent version of Chrome, Edge, or Safari because the browser must be able to decode and encode the video.

<Warning>
  Very long videos may not fit a small target while remaining playable. If the tool cannot reach your selected limit, choose a larger target or trim the video first.
</Warning>


### Related topics

- [Embed Tella videos in email](/docs/help/embed-videos/embed-tella-videos-in-email.md)
- [Do you have any storage or bandwidth limits?](/docs/help/faq/do-you-have-any-storage-or-bandwidth-limits.md)
- [Change your Tella email](/docs/help/account/change-email.md)
- [Switch from Google to email and password login](/docs/help/account/switch-from-google-to-email-password-login.md)
- [Product Changelog](/docs/changelog.md)

---

## 175. How to create engaging video intros in Tella

**URL:** https://www.tella.com/docs/help/tips/create-engaging-video-intros
**Raw markdown:** https://www.tella.com/docs/help/tips/create-engaging-video-intros.md
**Section:** `tips/create-engaging-video-intros`

> Three intro styles you can build in Tella to open your video strongly, with the steps for each.

<iframe src="https://www.tella.tv/video/cmb9ab2oe00050blcfc4yfyd6/embed?b=0&title=0&a=1&loop=0&t=0&muted=0&wt=0" width="100%" style={{ aspectRatio: "16/9", border: "none", borderRadius: "8px" }} allow="autoplay; fullscreen" />

### Intro style 1: Bubble to full screen to zoomed-in screen

This intro transitions from a bubble (small webcam view) to full screen, then into a side-by-side view with a zoom on the screen.

###### Steps:

1. **Open your video in the Tella editor.**

2. **Go to the layouts tab** in the sidebar.

3. **Start in full screen:**

   * Assume you’ve already recorded your screen.

   * Your initial layout should be full screen (face only or screen only).

4. **Add the bubble layout:**

   * After a few seconds, add a new layout.

   * Select the **bubble layout** (small webcam view over screen).

   * Drag this to where you want the transition to begin.

5. **Add side-by-side layout with screen:**

   * Add another layout where you start referring to something on your screen.

   * Choose the layout with **person + screen side-by-side**.

6. **Add a zoomed-in screen layout:**

   * Add another layout when you want to focus more closely on the screen content.

   * Use the **zoomed-in screen with face** layout.

7. **Adjust timing:**

   * Shorten or extend each layout’s duration to match your script.

   * Preview your sequence and make sure the transitions match your spoken content.

### Intro style 2: Quick zoomed face to screen layout

This intro uses a fast transition from a zoomed-in face to screen sharing. It’s quick, punchy, and great for engaging viewers instantly.

###### Steps:

1. **Open your video in the Tella editor.**

2. **Go to the layouts tab** in the sidebar.

3. **Add your layouts:**

   * First, add a **zoomed-in face layout** for the intro.

   * Then, add a **full-screen layout** (just the screen).

4. **Adjust timing:**

   * Make the face layout very short (just a second or two).

   * Follow it immediately with the screen layout.

5. **Preview and tweak:**

   * Adjust the timing of both layouts to fit your voiceover or script.

   * Keep transitions quick for a dynamic feel.

### Final tips

* Always align transitions with what you’re saying in the video for maximum impact.

* Experiment with layout timing until it feels smooth.

* Want more tips like this? Let us know what you'd like to see in the Tella Community.


### Related topics

- [Backgrounds](/docs/help/editing/pick-a-background.md)
- [Record a video using the Chrome extension](/docs/help/recording/record-a-video-using-the-chrome-extension.md)
- [Layouts](/docs/help/editing/use-layouts.md)
- [YouTube chapters](/docs/help/export-videos/youtube-chapters.md)
- [How to use clips](/docs/help/recording/use-clips.md)

---

## 176. iPhone demos using QuickTime

**URL:** https://www.tella.com/docs/help/tips/i-phone-demos-using-quicktime
**Raw markdown:** https://www.tella.com/docs/help/tips/i-phone-demos-using-quicktime.md
**Section:** `tips/i-phone-demos-using-quicktime`

> How to record an iPhone demo in Tella by connecting your phone to your Mac with a cable and using QuickTime.

<iframe src="https://www.tella.tv/video/ckrd8kspg000308mhcrle3gav/embed?b=0&title=0&a=1&loop=0&t=0&muted=0&wt=0" width="100%" style={{ aspectRatio: "16/9", border: "none", borderRadius: "8px" }} allow="autoplay; fullscreen" />

**Prerequisites:** iPhone, MacBook, and cable to connect your iPhone to your MacBook

1. Once you've connected your MacBook to your iPhone, open QuickTime

2. Then on the menu bar, click "File," then "New Movie Recording"

3. Click the arrow to bring up a dropdown and select your iPhone as the input source

4. Record the QuickTime window using the Tella web app, Chrome extension, or Mac app!


### Related topics

- [Can I use Tella on my phone or iPad?](/docs/help/faq/use-tella-on-mobile.md)
- [Record an iPhone demo in Tella](/docs/help/tips/i-phone-demos-using-screen-mirroring.md)
- [Can I record with multiple cameras?](/docs/help/faq/multiple-cameras.md)
- [iPhone not connecting to Tella](/docs/help/troubleshooting/iphone-not-connecting-to-tella.md)
- [Use your iPhone as a webcam](/docs/help/tips/use-your-i-phone-as-a-webcam.md)

---

## 177. Record an iPhone demo in Tella

**URL:** https://www.tella.com/docs/help/tips/i-phone-demos-using-screen-mirroring
**Raw markdown:** https://www.tella.com/docs/help/tips/i-phone-demos-using-screen-mirroring.md
**Section:** `tips/i-phone-demos-using-screen-mirroring`

> How to capture your iPhone screen in a Tella recording, and why wireless AirPlay mirroring no longer works on recent macOS.

Want to demo an iPhone app or walk through something on your phone? You can capture your iPhone screen in a Tella recording.

<Warning>
  Wireless screen mirroring (AirPlay from your iPhone to your Mac) doesn't work for recording on recent versions of macOS. The mirrored iPhone content shows up as a black rectangle in any screen recording — Apple blocks it at the system level, in every recording app, even though it looks fine on your Mac's screen while you record. Use one of the methods below instead.
</Warning>

### Method 1: QuickTime (wired)

1. Connect your iPhone to your Mac with a USB cable
2. Open **QuickTime Player** on your Mac
3. Choose **File → New Movie Recording**
4. Click the arrow next to the record button and select your iPhone as the camera source
5. Your iPhone screen will appear in the QuickTime window
6. Record the QuickTime window using Tella (web app, Chrome extension, or Mac app)

### Method 2: Record on the iPhone, then upload

1. On your iPhone, add **Screen Recording** to Control Center (**Settings** → **Control Center**)
2. Open **Control Center** and tap the record button to capture your iPhone screen
3. When you're done, stop the recording — it's saved to your Photos
4. Transfer the video to your computer (AirDrop is quickest) and upload it to Tella

### Editing tips

After recording, use Tella's editor to trim the beginning and end, and resize the layout to fit your iPhone screen.


### Related topics

- [iPhone demos using QuickTime](/docs/help/tips/i-phone-demos-using-quicktime.md)
- [iPhone not connecting to Tella](/docs/help/troubleshooting/iphone-not-connecting-to-tella.md)
- [Can I use Tella on my phone or iPad?](/docs/help/faq/use-tella-on-mobile.md)
- [Use your iPhone as a webcam](/docs/help/tips/use-your-i-phone-as-a-webcam.md)
- [Record a video using the web app](/docs/help/recording/record-a-video-using-the-web-app.md)

---

## 178. Share your iPad screen in a Tella video

**URL:** https://www.tella.com/docs/help/tips/ipad-screen-sharing
**Raw markdown:** https://www.tella.com/docs/help/tips/ipad-screen-sharing.md
**Section:** `tips/ipad-screen-sharing`

> How to capture your iPad screen in a Tella recording, and why wireless AirPlay mirroring no longer works on recent macOS.

Want to demo an iPad app or walk through something on your tablet? You can capture your iPad screen in a Tella recording.

<Warning>
  Wireless screen mirroring (AirPlay from your iPad to your Mac) doesn't work for recording on recent versions of macOS. The mirrored iPad content shows up as a black rectangle in any screen recording — Apple blocks it at the system level, in every recording app, even though it looks fine on your Mac's screen while you record. Use one of the methods below instead.
</Warning>

### Method 1: QuickTime (wired)

1. Connect your iPad to your Mac with a USB cable
2. Open **QuickTime Player** on your Mac
3. In the menu bar, click **File** → **New Movie Recording**
4. Click the arrow next to the record button and select your **iPad** as the source
5. Your iPad screen will appear in the QuickTime window
6. Record the QuickTime window using Tella (web app, Chrome extension, or Mac app)

### Method 2: Record on the iPad, then upload

1. On your iPad, add **Screen Recording** to Control Center (**Settings** → **Control Center**)
2. Open **Control Center** and tap the record button to capture your iPad screen
3. When you're done, stop the recording — it's saved to your Photos
4. Transfer the video to your computer (AirDrop is quickest) and upload it to Tella

### Editing tips

After recording, you can use Tella's editor to clean up the video:

* **Trim** the start and end to remove the setup
* **Crop** to focus on just the iPad screen
* **Zoom** into specific areas to highlight details


### Related topics

- [Can I use Tella on my phone or iPad?](/docs/help/faq/use-tella-on-mobile.md)
- [Record a video using the web app](/docs/help/recording/record-a-video-using-the-web-app.md)
- [Share & download](/docs/help/sharing/share-and-download-a-video.md)
- [Add your logo to videos](/docs/help/editing/add-your-logo-to-videos.md)
- [Welcome to Tella](/docs/help/introduction/welcome.md)

---

## 179. Keyboard shortcuts

**URL:** https://www.tella.com/docs/help/tips/keyboard-shortcuts
**Raw markdown:** https://www.tella.com/docs/help/tips/keyboard-shortcuts.md
**Section:** `tips/keyboard-shortcuts`

> A complete reference of all keyboard shortcuts available in the Tella video editor, player, and recorder.

Tella has keyboard shortcuts throughout the app to help you work faster. You can also press **Shift + ?** in the editor or video view page to open the shortcuts panel.

### General

| Shortcut                       | Action                        |
| ------------------------------ | ----------------------------- |
| **⌘ + K**                      | Open command menu             |
| **Escape**                     | Close command menu            |
| **⌘ + Z**                      | Undo                          |
| **⌘ + Y** or **⌘ + Shift + Z** | Redo                          |
| **Delete** or **Backspace**    | Delete selected item          |
| **L**                          | Copy link to video            |
| **Shift + ?**                  | Open keyboard shortcuts panel |

### Editor navigation

These shortcuts let you quickly jump between tools in the editor sidebar.

| Shortcut | Action                    |
| -------- | ------------------------- |
| **1**    | Open setup sidebar        |
| **C**    | Open Cut sidebar          |
| **Y**    | Open layouts sidebar      |
| **Z**    | Open zoom sidebar         |
| **S**    | Open subtitles sidebar    |
| **A**    | Open adjust sidebar       |
| **B**    | Open background sidebar   |
| **O**    | Open layer styles sidebar |
| **P**    | Go to video view page     |

<Note>
  These keys **switch between tools** in the left sidebar, they do not toggle a panel open and closed. Pressing **1** always opens the setup panel; pressing it again while setup is already open does nothing. The editor's left sidebar is always visible and there is no way to hide or collapse it. **Escape** closes the command menu when it is open and clears selections in timeline tools, but it does not close the sidebar. You do not need to close the sidebar to keep editing, just pick another tool or click your video on the timeline or canvas.
</Note>

### Editor playback

| Shortcut                | Action                      |
| ----------------------- | --------------------------- |
| **Space**               | Play / pause                |
| **Arrow Up**            | Speed up playback           |
| **Arrow Down**          | Slow down playback          |
| **Arrow Left**          | Seek backward               |
| **Shift + Arrow Left**  | Seek backward (larger step) |
| **Arrow Right**         | Seek forward                |
| **Shift + Arrow Right** | Seek forward (larger step)  |

### Editor tools

| Shortcut           | Action                          |
| ------------------ | ------------------------------- |
| **⌘ + Option + F** | Mirror the camera               |
| **⌘ + Option + C** | Crop the screen                 |
| **⌘ + Option + R** | Replace clip with new recording |

### Layout editing

When you have a layer selected in the editor, you can move it with the arrow keys. In the Overlay timeline, plain vertical arrow keys reorder a selected visual overlay instead.

| Shortcut                  | Action                                                       |
| ------------------------- | ------------------------------------------------------------ |
| **Arrow keys**            | Move selected layer                                          |
| **Shift + Arrow keys**    | Move selected layer (larger step)                            |
| **Arrow Up / Arrow Down** | Move a selected visual overlay up or down one timeline track |

### Cut, Layout, and Zoom timelines

These gestures work on the canvas timeline shown by the Cut, Layout, and Zoom tools.

| Gesture                | Action                                              |
| ---------------------- | --------------------------------------------------- |
| **Cmd/Ctrl + scroll**  | Zoom around the pointer                             |
| **Shift + scroll**     | Zoom while the pointer is over the timeline         |
| **Scroll**             | Pan the timeline                                    |
| **=** / **-**          | Zoom in / out                                       |
| **Shift + drag**       | Add another time range to the selection             |
| **Shift + click**      | Extend the current time range                       |
| **Option/Alt + drag**  | Drag without snapping                               |
| **Arrow keys**         | Nudge a selected edge or seam by one timeline pixel |
| **Shift + Arrow keys** | Nudge a selected edge or seam by 10 timeline pixels |
| **Escape**             | Clear explicit range and multi-card selections      |

### Layout, Zoom, and Overlay cards

When the Layout, Zoom, or Overlay tool is open, you can select and rearrange cards on the timeline with your mouse or trackpad.

| Gesture               | Action                                                                                  |
| --------------------- | --------------------------------------------------------------------------------------- |
| **Cmd/Ctrl + drag**   | Select multiple cards                                                                   |
| **Cmd/Ctrl + click**  | Add or remove a card from the selection, or deselect a time range                       |
| **Option/Alt + drag** | Drag without snapping; on connected Layout or Zoom cards, pull them apart at their seam |
| **X**                 | Split selected overlay cards at the playhead                                            |

<Tip>
  Range and multi-card selection gestures are undoable, so **⌘ + Z** can step back through those selections as well as your edits. Clicking one card to navigate does not add an undo step.
</Tip>

### Video player

These shortcuts work on the video view page.

| Shortcut                | Action                   |
| ----------------------- | ------------------------ |
| **Space**               | Play / pause             |
| **S**                   | Cycle playback speed     |
| **F**                   | Toggle fullscreen        |
| **T**                   | Toggle theater mode      |
| **M**                   | Toggle mute              |
| **C**                   | Toggle captions          |
| **Arrow Left**          | Seek 5 seconds backward  |
| **Shift + Arrow Left**  | Seek 10 seconds backward |
| **Arrow Right**         | Seek 5 seconds forward   |
| **Shift + Arrow Right** | Seek 10 seconds forward  |

### Video view page

| Shortcut | Action                           |
| -------- | -------------------------------- |
| **E**    | Edit video (editor/creator only) |
| **A**    | View analytics (creator only)    |
| **D**    | Toggle dark / light mode         |

### Recording

These shortcuts apply to the web recorder.

| Shortcut          | Action                                                                |
| ----------------- | --------------------------------------------------------------------- |
| **Space**         | Stop recording                                                        |
| **Escape**        | Open the cancel confirmation while recording; press again to close it |
| **⌘ + Shift + R** | Record a new video                                                    |
| **⌘ + Shift + U** | Upload a video                                                        |

<Tip>
  On Windows, replace **⌘** with **Ctrl** and **Option** with **Alt**.
</Tip>

### Windows app recording shortcuts

The Windows app lets you set your own shortcuts for:

* Start and stop recording.
* Pause and resume recording.
* Cancel and restart recording.
* Open Speaker Notes.

Open the Windows app settings to choose each shortcut. Tella tells you when a shortcut is already taken by another app or could not be registered, so you can choose another combination.


### Related topics

- [Bulk select videos](/docs/help/account/bulk-select-videos.md)
- [Command menu](/docs/help/tips/command-menu.md)
- [Product Changelog](/docs/changelog.md)
- [Mac App](/docs/changelog/mac-app.md)
- [Record a video using the Windows app](/docs/help/recording/record-a-video-using-the-windows-app.md)

---

## 180. Organize and share videos with playlists

**URL:** https://www.tella.com/docs/help/tips/organize-and-share-videos-with-playlists
**Raw markdown:** https://www.tella.com/docs/help/tips/organize-and-share-videos-with-playlists.md
**Section:** `tips/organize-and-share-videos-with-playlists`

> How to use playlists in Tella to group related videos and share them with your team or with customers.

### Organize and share videos with playlists

One of the ways to keep your Tella workspace tidy is by using playlists. You can add videos to multiple playlists to organize them appropriately. You can then share playlists with your team or external stakeholders to view the Tella videos inside of them.

#### Steps to use a playlist

1. **Create your playlist**

   Click on the "+" icon next to "Playlists" on the left sidebar. From there, you'll be able to give your playlist a name, description, emoji, select whether you want the playlist to be a team playlist where other team members can add/remove videos, and select whether you want the playlist to be public and indexable by search engines, like Google.

2. **Add videos to your playlist**

   You can add videos to your playlist in multiple places. You can do so:

   1. By going to the "My Videos" tab, hovering over a video and selecting the "Add to playlist" button. Then, select the playlists you want to add the video to.

   2. By going into a Tella video, clicking "Share," then selecting "Manage playlists." From there, you'll select the playlists you want to add the video to.

   3. From the view page or editor, click the video title in the top-left of the page and select **Manage playlists** from the dropdown menu. This option is available if you are the video creator or an editor.

   4. By dragging a video card from your library directly onto a playlist in the left sidebar. The playlist row highlights when you hover over it to show it's a valid drop target. Release to add the video. You can also select multiple videos first and drag them all at once — a confirmation message will appear showing how many videos were added.

#### Sharing a playlist

What you see when sharing a playlist depends on your role:

* **Editors and creators** see a **Share playlist** button that lets you manage sharing settings such as access level and password. For public or password-protected playlists, a **Copy link** option also appears alongside the share button.

* **Viewers** see a **Copy link** button only. Since viewers cannot change sharing settings, the share dialog is not available.


### Related topics

- [Organize your playlists](/docs/help/sharing/organize-your-playlists.md)
- [Organize playlists with groups](/docs/help/sharing/organize-playlists-with-groups.md)
- [Bulk select videos](/docs/help/account/bulk-select-videos.md)
- [Organize your videos with tags](/docs/help/account/video-tags.md)
- [Model Context Protocol (MCP)](/docs/mcp-server.md)

---

## 181. Punch in (zoom in) on your camera

**URL:** https://www.tella.com/docs/help/tips/punch-in-zoom-in-on-your-camera
**Raw markdown:** https://www.tella.com/docs/help/tips/punch-in-zoom-in-on-your-camera.md
**Section:** `tips/punch-in-zoom-in-on-your-camera`

> How to add a punch in, or camera zoom, in Tella to add emphasis to what you are saying.

### Add a camera punch-in

A punch-in makes your camera fill more of the frame for a moment, adding emphasis without changing the recording itself. In Tella, this is a **Layout** option rather than the separate Zoom tool, which focuses on screen content.

1. Open your video and click **Layout**.
2. Drag across the moment you want to emphasize. You can also select the matching words in the transcript row.
3. Choose the full-frame camera layout:
   * For a screen-and-camera recording, find it under **Camera-only**.
   * For a camera-only recording, choose the full-frame camera preset.
4. In the layout's inline controls, enable **Punch-in**.
5. Play the section to preview the effect.

Tella creates a layout card for the selected range. Drag the card to move the punch-in, or drag either edge to adjust when it starts and ends.

### Change how the punch-in transitions

1. Select the punch-in card and open **Customize layout**.
2. Under **Animations**, set **Intro** and **Outro** to **Smooth** or **Hard cut**.

Intro is unavailable if the punch-in is the first layout, and Outro is unavailable if it is the last.

Use **Smooth** for a gradual camera move or **Hard cut** for an immediate change.

<Tip>
  Select the words you want to emphasize before choosing the layout. The card will snap to those word boundaries, which makes spoken punchlines easy to time.
</Tip>

For more ways to move, resize, split, or copy the section, see [Layouts](/docs/help/editing/use-layouts).


### Related topics

- [Agent skills guide](/docs/help/integrations/agent-skills.md)
- [Multiple layouts](/docs/help/editing/use-multi-layouts.md)
- [Auto layouts](/docs/help/editing/use-auto-layouts.md)
- [Zoom in on screen recordings](/docs/help/editing/add-a-zoom.md)
- [Add a zoom to a clip](/docs/api-reference/clips/add-a-zoom-to-a-clip.md)

---

## 182. Show keys pressed in your video

**URL:** https://www.tella.com/docs/help/tips/show-keys-pressed-in-your-video
**Raw markdown:** https://www.tella.com/docs/help/tips/show-keys-pressed-in-your-video.md
**Section:** `tips/show-keys-pressed-in-your-video`

> How to show the keys you press on screen in your Tella demo, so viewers can follow every shortcut.

<iframe src="https://www.tella.tv/video/clubfvp1600nw0fl7hqmzfu6c/embed?b=0&title=0&a=1&loop=0&t=0&muted=0&wt=0" width="100%" style={{ aspectRatio: "16/9", border: "none", borderRadius: "8px" }} allow="autoplay; fullscreen" />

The problem with a lot of demo videos is that you can't see what the person is typing — your screen recording doesn't capture your keystrokes. You can fix this with a neat little app called **Keystroke Pro**.

<img src="https://mintcdn.com/tella/vYt7miVnTICBcDJU/help/images/tips/keystroke-2.png?fit=max&auto=format&n=vYt7miVnTICBcDJU&q=85&s=061a0bff2d90ac5c779e3bdad6354524" alt="Keystroke 2.png" width="2400" height="1350" data-path="help/images/tips/keystroke-2.png" />

What it does is it shows the keys that you're pressing on screen so that people watching the video, usually a screen recording, can see them too. This is what it looks like.

<img src="https://mintcdn.com/tella/vYt7miVnTICBcDJU/help/images/tips/example.png?fit=max&auto=format&n=vYt7miVnTICBcDJU&q=85&s=17c21b03b2230709824946376a86993c" alt="Example.png" width="2400" height="1350" data-path="help/images/tips/example.png" />

You basically just press the key and then it'll appear on screen.

This is perfect for demos and tutorials with lots of keyboard action — keyboard shortcuts, or anything that requires typing the viewer should be able to follow along with.

So once you've got the app installed, you can open up the settings and that's where you can have some real fun with it.

<img src="https://mintcdn.com/tella/vYt7miVnTICBcDJU/help/images/tips/example.png?fit=max&auto=format&n=vYt7miVnTICBcDJU&q=85&s=17c21b03b2230709824946376a86993c" alt="Example.png" width="2400" height="1350" data-path="help/images/tips/example.png" />

You've got some general options here, but the fun stuff is in the **Appearance** settings where you can play around with the way it looks by choosing different styles, its sizes, and transitions.

You can also change the duration so do you want them really on screen or do you want them just off or just flickering on? Then you can pick the colors.

What's cool is that you don't just pick one color, but you can pick the colors for all of the sort of three different types of keys, the escape, the modifier, and the key color.

It's just a really fun, delightful little app that will make all your demos a little bit better and it works perfectly alongside **Tella** so you can just record your entire screen and then all your keys are going to be in there too.


### Related topics

- [Video analytics](/docs/help/sharing/analytics.md)
- [Create and manage API keys](/docs/help/integrations/api-keys.md)
- [Product Changelog](/docs/changelog.md)
- [Show one word at a time in captions](/docs/help/editing/show-one-word-at-a-time-in-captions.md)
- [Set your preferences](/docs/help/account/preferences.md)

---

## 183. Sort, filter, and switch views

**URL:** https://www.tella.com/docs/help/tips/sort-filter-and-view-videos
**Raw markdown:** https://www.tella.com/docs/help/tips/sort-filter-and-view-videos.md
**Section:** `tips/sort-filter-and-view-videos`

> Find videos faster on My Videos and Workspace videos with sort, filter, and grid/list views.

You can re-order, filter, and switch the layout of your **My Videos** and **Workspace videos** pages to make large libraries easier to browse.

### Sort your videos

At the top of My Videos or Workspace videos, open the **Sort by** dropdown to choose how the list is ordered:

* **Alphabetical** — A → Z by video title
* **Date created** — newest or oldest first
* **Last modified** — most recently edited first

When the sort supports both directions, an order picker appears next to it so you can switch between **Ascending** and **Descending**.

<Note>
  Tella remembers your sorting method and direction in this browser. The same preference applies to both My Videos and Workspace videos, and remains after you reload or return later.
</Note>

### Filter your videos

Open the **Filter** dropdown to narrow the list:

* **All videos** — show everything (default)
* **Not in a playlist** — show only videos that aren't part of any playlist. Useful for tidying up — anything that lands here is "loose" and may want a home.

On **My Videos**, an extra filter lets you split your library by who owns the video:

* **All** — every video you can access (default)
* **Created by me** — only videos where you're the creator
* **Shared with me** — only videos other workspace members have shared with you

### Switch between grid and list view

In the top right of the page, two icons let you switch the layout:

* **Grid view** — large thumbnails in a responsive grid. Best for visual browsing.
* **List view** — a compact, dense table-style layout. Best for long libraries when you want to scan many titles at once.

The toggle is also available inside any playlist.

### Library display options

Next to the grid/list toggle, the **⋯** overflow menu lets you control what's always visible on video cards:

* **Always show playlists and tags** — on desktop, enabling this keeps playlist and tag badges visible on video cards. When disabled (the default), they appear when you hover over a card. On mobile, tag badges remain visible, while playlist badges are hidden because cards do not have a hover state.

You can also toggle this setting in **Settings → Preferences → Library**.

### Bulk actions

When a list gets long, combine sorting and filtering with [bulk select](/docs/help/account/bulk-select-videos) to act on many videos at once — copy links, add to a playlist, change access, or move to trash.

Useful shortcuts while bulk selecting:

* **Cmd+A** (macOS) or **Ctrl+A** (Windows) — select every video currently loaded
* **Shift+Click** — select a range between two videos
* **Esc** — clear your selection

After selecting at least one video, click **Select all** in the bottom toolbar to load and select every video in the current library section or playlist, including active filters and pages you haven't loaded yet.


### Related topics

- [Organize your videos with tags](/docs/help/account/video-tags.md)
- [Bulk select videos](/docs/help/account/bulk-select-videos.md)
- [Product Changelog](/docs/changelog.md)
- [Organize your playlists](/docs/help/sharing/organize-your-playlists.md)
- [Model Context Protocol (MCP)](/docs/mcp-server.md)

---

## 184. Use your iPhone as a webcam

**URL:** https://www.tella.com/docs/help/tips/use-your-i-phone-as-a-webcam
**Raw markdown:** https://www.tella.com/docs/help/tips/use-your-i-phone-as-a-webcam.md
**Section:** `tips/use-your-i-phone-as-a-webcam`

> How to use your iPhone as a webcam in Tella with Continuity Camera, for a much sharper picture.

<iframe src="https://www.tella.tv/video/cl9s8v5ur00r40fm9hwh92idu/embed?b=0&title=0&a=1&loop=0&t=0&muted=0&wt=0" width="100%" style={{ aspectRatio: "16/9", border: "none", borderRadius: "8px" }} allow="autoplay; fullscreen" />

Let me show you how **Continuity Camera** looks and works using my iPhone.

So right now, I'm using my **Sony Mirrorless Camera**. It's connected via **CamLink**, and it has this giant external lens on it.

<img src="https://mintcdn.com/tella/vYt7miVnTICBcDJU/help/images/tips/1-2.png?fit=max&auto=format&n=vYt7miVnTICBcDJU&q=85&s=76024a60594206015d5690d2fb218277" alt="1 2.png" width="2400" height="1350" data-path="help/images/tips/1-2.png" />

It's a really great setup. I love it. But it costs bucks, and that's not cheap.

Next is the picture quality from my two-year-old all-in-one Mac.

<img src="https://mintcdn.com/tella/vYt7miVnTICBcDJU/help/images/tips/2-2.png?fit=max&auto=format&n=vYt7miVnTICBcDJU&q=85&s=948f4c4904743cef2953b798eeb43330" alt="2 2.png" width="2400" height="1350" data-path="help/images/tips/2-2.png" />

It's not the worst in the world, but it's really not great.

And this is **Continuity Camera** using my iPhone on my desk, wirelessly connected to my computer.

<img src="https://mintcdn.com/tella/vYt7miVnTICBcDJU/help/images/tips/3-2.png?fit=max&auto=format&n=vYt7miVnTICBcDJU&q=85&s=6bf854c04f8cd2703e126c1722a559d1" alt="3 2.png" width="2400" height="1350" data-path="help/images/tips/3-2.png" />

It has a bunch of neat little features which we are gonna tackle in a second. And most importantly, the quality is awesome.

Alright, so to set this up, head to **Tella** or whatever video app you're using, go down to your camera option, and then just head up and click the name of your phone.

<img src="https://mintcdn.com/tella/vYt7miVnTICBcDJU/help/images/tips/4-2.png?fit=max&auto=format&n=vYt7miVnTICBcDJU&q=85&s=b94549fb86d737caf43b8dd41c10a4bd" alt="4 2.png" width="2400" height="1350" data-path="help/images/tips/4-2.png" />

That will ring a little sound on your phone and then it will connect. Once you're connected, you can go to this little icon up here.

<img src="https://mintcdn.com/tella/vYt7miVnTICBcDJU/help/images/tips/5-2.png?fit=max&auto=format&n=vYt7miVnTICBcDJU&q=85&s=c0b4373f9cc70c8f6adc2813964f83e7" alt="5 2.png" width="2400" height="1350" data-path="help/images/tips/5-2.png" />

Then go to your **Video Effects** and you can turn on things like **Center Stage**, which follows you around and makes the shot bigger.

Then you can also turn on **Portrait Mode**, which means that you can blur your background.

**Continuity Camera** is great. You should try it out. You just need to have **iOS 16** and the new **Mac OS Ventura**, and then the whole thing will connect.

### Turn off Center Stage (motion tracking)

If your camera keeps zooming or moving to follow you while you record, that's **Center Stage**. It's a macOS camera feature, not a Tella setting, and it's turned on by default when you use your iPhone as a webcam.

To turn it off:

1. Open the Tella recorder and select your camera so the preview is live.
2. Open **Video Effects**:
   * On macOS Ventura 13, click the **Control Center** icon in the menu bar, then click **Video Effects**.
   * On macOS Sonoma 14 or later, click the **green camera icon** in the menu bar, click your camera's name if shown, then click **Video Effects**.
3. Click **Center Stage** to turn it off.

macOS remembers this setting per camera, so it stays off for your future recordings. The same menu also controls Portrait Mode and the other video effects.


### Related topics

- [Can I use Tella on my phone or iPad?](/docs/help/faq/use-tella-on-mobile.md)
- [Can I record with multiple cameras?](/docs/help/faq/multiple-cameras.md)
- [Record an iPhone demo in Tella](/docs/help/tips/i-phone-demos-using-screen-mirroring.md)
- [iPhone not connecting to Tella](/docs/help/troubleshooting/iphone-not-connecting-to-tella.md)
- [iPhone demos using QuickTime](/docs/help/tips/i-phone-demos-using-quicktime.md)

---

## 185. Audio and video are out of sync

**URL:** https://www.tella.com/docs/help/troubleshooting/audio-and-video-out-of-sync
**Raw markdown:** https://www.tella.com/docs/help/troubleshooting/audio-and-video-out-of-sync.md
**Section:** `troubleshooting/audio-and-video-out-of-sync`

> My Tella audio is out of sync with the video, voice ahead of or behind my mouth, lip sync off, audio drifts out of sync over a long recording, webcam or USB mic sound not matching video, sound delay in recording.

If your voice doesn't line up with your mouth — the audio runs slightly **ahead of** or **behind** the video — this page explains why it happens and what you can do about it.

### What causes desync

Audio and video are captured from two different devices, and they don't always arrive at your computer at exactly the same time. Your microphone can deliver sound a little faster (or slower) than your camera delivers picture, so the two end up offset.

This isn't limited to one kind of mic. It can show up with:

* **USB and webcam microphones** — including the mic built into a webcam, or a standalone USB mic.
* **A camera used as a webcam** — for example a DSLR or mirrorless camera fed in through a capture card, where its audio path is separate from the video.
* **XLR microphones** — these have a well-known offset; there's a dedicated guide for them below.

### Drift that gets worse over a long recording

There are two flavors of this problem:

* **A constant offset** — the audio is off by the same small amount the whole way through. It's there from the first second.
* **Drift** — the audio and video start roughly aligned but **gradually slip further apart** the longer you record, so the end of a long recording is noticeably more out of sync than the start.

Drift is most common with longer recordings and with setups that combine separate audio and video devices.

### Compare the share page and downloaded video

Play the same moment on your video's share page and in the downloaded file:

* If both are out of sync, the offset is part of the recording. Follow the steps below before you record again.
* If the share page is in sync but an older download isn't, create a fresh export before you re-record. Previously created exports aren't rebuilt automatically.

To create a fresh export, make a minor edit to the video, then export and download it again. See [How do I re-render a video in Tella?](/docs/help/troubleshooting/rerender-video) for the steps.

### There is no in-editor resync control

Tella does **not** have a way to nudge or realign audio against video inside the editor. If a recording came out of sync, the reliable fix is to correct it at the source and **re-record** with a setup that keeps the two aligned.

<Note>
  Because there's no resync slider in the editor, the goal is to prevent the offset before you record rather than to repair it afterward.
</Note>

### Fixing it before you record

The dependable approach is to delay the faster stream so the two line up, then record again. The most documented case is XLR mics, where the audio typically arrives about 100 ms early:

* **Using an XLR microphone** (like the Shure SM7B)? Follow the step-by-step setup in [How to fix audio sync for XLR microphones](/docs/help/troubleshooting/fix-audio-sync-for-xlr-microphones). It walks through adding a small delay to the mic and routing it through a virtual microphone you select in Tella.

* **Using a USB mic, webcam, or a camera as a webcam?** There's no in-editor resync, so the reliable fix is at the source: close other apps that might be holding the mic or camera, reconnect the device, and record again. If the offset keeps coming back, send us the details below and we'll dig in.

### What to send us

If you've re-recorded and the audio is still out of sync, contact support via the in-app chat or [support@tella.com](mailto:support@tella.com) and include:

* A **share link** to a recording where the desync is visible.
* The **microphone and camera** you used (for example: webcam mic, USB mic, XLR mic + interface, or a camera via a capture card).
* Whether the audio is **ahead of** or **behind** the video.
* Whether it's **constant** or **drifts further out** over the length of the recording.
* Roughly **how long** the recording is.


### Related topics

- [How to fix audio sync for XLR microphones](/docs/help/troubleshooting/fix-audio-sync-for-xlr-microphones.md)
- [Debug camera and microphone issues](/docs/help/support/debug-camera-and-microphone-issues.md)
- [Record a video using the Mac app](/docs/help/recording/record-a-video-using-the-mac-app.md)
- [Chapters](/docs/help/editing/chapters.md)
- [Add background music to your video](/docs/help/editing/add-background-music-to-your-video.md)

---

## 186. Browser storage isn't working

**URL:** https://www.tella.com/docs/help/troubleshooting/browser-storage-not-working
**Raw markdown:** https://www.tella.com/docs/help/troubleshooting/browser-storage-not-working.md
**Section:** `troubleshooting/browser-storage-not-working`

> What to do when Tella stops your recording because your browser can't save video chunks to local storage.

Tella saves your video to local browser storage (IndexedDB and OPFS) while it uploads to our servers. If the browser can't write to that storage for any reason — a corrupted browser profile, an antivirus interfering with disk writes, or a profile on a failing drive — Tella will stop the recording so it doesn't disappear into memory and get lost.

This is different from running out of storage space (we have a [separate article](/docs/help/troubleshooting/not-enough-storage-to-record) for that). Your disk has room — your browser just can't use it.

### Try these in order

#### 1. Restart your browser

Closing and reopening the browser clears most transient issues. Quit completely (don't just close the window — make sure no Chrome / Firefox processes are still running), then reopen and try recording again.

#### 2. Clear site data for tella.tv

Sometimes the local storage for a single site gets into a bad state. Before clearing it, wait for any uploads to finish and download a copy of important recent recordings. Clearing site data permanently removes chunks that have not reached Tella's servers yet.

**Chrome:**

1. Open `chrome://settings/content/all` in a new tab.
2. Find `tella.tv` and click it.
3. Click **Delete data**.
4. Reload Tella and try again.

**Firefox:**

1. Open `about:preferences#privacy`.
2. Under **Cookies and Site Data**, click **Manage Data…**.
3. Search for `tella.tv`, select it, click **Remove Selected**.
4. Reload Tella and try again.

#### 3. Try a different browser profile

If clearing data doesn't help, your browser profile may be more deeply corrupted. Create a new profile and sign back in to Tella:

* **Chrome**: click your profile picture in the top right → **Add** → set up a new profile, then visit `tella.tv` and sign in.
* The Mac app uses its own storage and isn't affected by this issue.

#### 4. Check antivirus and disk health

If the problem persists across browsers or profiles, the issue is likely below the browser:

* **Antivirus / endpoint security**: some tools (Sophos, McAfee, Symantec) lock or scan browser storage files in ways that block writes. Check if your IT team has a Tella exception you can apply.
* **Disk health**: a failing SSD can return errors that look identical to "storage broken". On Mac, check **Disk Utility → First Aid**; on Windows, run `chkdsk` from an admin command prompt.

### Still stuck?

If none of the above fixes it, [message us](mailto:support@tella.com) with the date and time of the issue and the email you use with Tella. We can pull diagnostic logs to see exactly what's happening.

While you're stuck, you can also try recording with the [Tella Mac app](https://tella.com/mac) or [Chrome extension](https://chromewebstore.google.com/detail/tella/enejkfhimljloggnimhebadbjajhgkad) — they use different storage paths and may work even when the web app can't. If this error came from the Chrome extension, don't clear `tella.tv` site data; restart Chrome and contact support if it continues.


### Related topics

- [Low disk space in the Windows app](/docs/help/windows-app/windows-app-low-disk-space-warning.md)
- [Export or download fails, errors out, or gets stuck](/docs/help/export-videos/export-or-download-fails-or-stuck.md)
- [Not enough browser storage to record](/docs/help/troubleshooting/not-enough-storage-to-record.md)
- [Why do I see the low disk space warning on the Mac app?](/docs/help/mac-app/mac-app-low-disk-space-warning.md)
- [Recorded video won't play, plays black, or My Videos won't load](/docs/help/troubleshooting/recorded-video-wont-play-or-unknown-error.md)

---

## 187. I can't edit the video I just recorded on the Tella Mac app

**URL:** https://www.tella.com/docs/help/troubleshooting/cant-edit-video-recorded-with-mac-app
**Raw markdown:** https://www.tella.com/docs/help/troubleshooting/cant-edit-video-recorded-with-mac-app.md
**Section:** `troubleshooting/cant-edit-video-recorded-with-mac-app`

> What to check when a video you recorded on the Tella Mac app will not open for editing.

If you've just recorded a video on the Tella Mac app but can't edit it, this guide will help you troubleshoot and resolve the issue.

1. Check the Tella account you're logged in with on the Mac app.

   * [Here's a guide that walks you through how you can check that.](/docs/help/account/mac-app-account "/help/account/mac-app-account")

2. Check the Tella account you're logged in with on your browser.

   * Open Tella in your web browser by going to [tella.tv](https://www.tella.tv "https://www.tella.tv")

   * Click your workspace name in the top left

   * Click the [Profile tab](https://www.tella.tv/settings/profile "https://www.tella.tv/settings/profile")

   * Take note of this email address

3. Compare the email addresses from Steps 1 and 2. They should be identical.

   * **If the accounts are different:**

     1. Sign out of Tella in your web browser

     2. Log back in using the same email address you're using on the Mac app


### Related topics

- [How to edit a video](/docs/help/editing/edit-a-video.md)
- [Record a video using the Mac app](/docs/help/recording/record-a-video-using-the-mac-app.md)
- [Zoom in on screen recordings](/docs/help/editing/add-a-zoom.md)
- [Mac App](/docs/changelog/mac-app.md)
- [I can't find my recording](/docs/help/troubleshooting/cant-find-my-recording.md)

---

## 188. I can't find my recording

**URL:** https://www.tella.com/docs/help/troubleshooting/cant-find-my-recording
**Raw markdown:** https://www.tella.com/docs/help/troubleshooting/cant-find-my-recording.md
**Section:** `troubleshooting/cant-find-my-recording`

> Where to look when a video you recorded isn't in your library: workspaces, Trash, and unfinished uploads.

Recorded a video but can't see it in your library? Work through this list — it covers nearly every case.

### 1. Check you're in the right workspace

Videos live in the workspace that was active when you recorded. Click your **workspace name** in the top left — if you belong to more than one workspace (or have both a personal and a work account), switch between them and check **My Videos** in each.

<Note>
  If you log in with Google in one place and email/password in another, those may be **two different accounts**. Try the other login method.
</Note>

### 2. Check the Trash

Deleted videos sit in the [**Trash**](https://www.tella.tv/videos/archived) for 30 days. See [How can I recover a deleted video?](/docs/help/account/recover-deleted-video)

### 3. Check whether the upload finished

Tella uploads while you record, but the upload can only finish while the recorder stays open:

* **Mac / Windows app:** keep the app **running** until the video finishes uploading — quitting pauses the upload, and reopening resumes it.
* **Web app / Chrome extension:** don't close the recording tab or browser until the upload completes.

If you closed the app or tab right after recording, reopen it and give the upload time to finish. More detail in [Why is my video taking so long to upload?](/docs/help/troubleshooting/why-is-my-video-taking-so-long-to-upload)

<Note>
  If your recording was **cancelled, crashed, or errored** before it finished — so it never reached your library or the Trash — don't delete it or clear your data. See [Recover a cancelled or errored recording](/docs/help/recording/recover-a-cancelled-recording).
</Note>

### 4. Still missing?

If none of the above turns it up — especially if you have a share link that works but the video isn't in your library — contact support via the in-app chat or [support@tella.com](mailto:support@tella.com). Include:

* The approximate **date and time** of the recording
* Which **recorder** you used (web, Chrome extension, Mac app, Windows app)
* A **share link** to the video, if you have one

Recordings can often be recovered on our end even when they never appeared in your library — the sooner you reach out, the better the odds.


### Related topics

- [Recover a cancelled or errored recording](/docs/help/recording/recover-a-cancelled-recording.md)
- [Recorded video won't play, plays black, or My Videos won't load](/docs/help/troubleshooting/recorded-video-wont-play-or-unknown-error.md)
- [AI assistant](/docs/help/support/ai-assistant.md)
- [Can't record on Windows? Check camera and mic permissions.](/docs/help/windows-app/cant-record-on-windows-check-camera-mic-permissions.md)
- [How do I cancel my free trial?](/docs/help/billing/cancel-free-trial.md)

---

## 189. Client-side exception error

**URL:** https://www.tella.com/docs/help/troubleshooting/client-side-exception-error
**Raw markdown:** https://www.tella.com/docs/help/troubleshooting/client-side-exception-error.md
**Section:** `troubleshooting/client-side-exception-error`

> How to fix the client-side exception error in Tella, starting with incognito mode and clearing cached data.

### Quick fixes to try first

#### 1. Try Incognito/Private Mode

Open Tella in an incognito or private browser window. This bypasses extensions and cached data that might be causing issues.

* **Chrome:** Ctrl+Shift+N (Windows) or Cmd+Shift+N (Mac)

* **Firefox:** Ctrl+Shift+P (Windows) or Cmd+Shift+P (Mac)

* **Safari:** Cmd+Shift+N

#### 2. Try a different browser

If you're using Chrome, try Firefox or Safari (on Mac). Sometimes browser-specific settings or extensions can interfere with Tella.

#### 3. Check VPN or security software

Some VPNs, firewalls, or security software can block connections to our services. Try temporarily disabling:

* VPN connections

* Corporate firewalls or proxy settings

* Antivirus web protection features

#### 4. Disable browser extensions

Ad blockers and privacy extensions sometimes block scripts that Tella needs to function. Try disabling extensions temporarily, especially:

* Ad blockers (uBlock Origin, AdBlock Plus)

* Privacy tools (Privacy Badger, Ghostery)

* Script blockers (NoScript)

#### 5. Clear browser cache and cookies

Cached data can sometimes cause conflicts. Clear your browser's cache and cookies for tella.tv:

1. Go to your browser's settings

2. Find "Privacy" or "Clear browsing data"

3. Select "Cookies" and "Cached images and files"

4. Clear the data and restart your browser

#### Still having issues?

If none of these solutions work, please contact our support team with:

* Your browser name and version

* Your operating system

* A screenshot of any error messages you see

* A screenshot of the console via your browser's developer tools

  * [Instructions for Chrome](https://developer.chrome.com/docs/devtools/open/ "https://developer.chrome.com/docs/devtools/open/")

  * [Instructions for Safari](https://developer.apple.com/documentation/safari-developer-tools/inspecting-safari-macos#Inspecting-a-webpage "https://developer.apple.com/documentation/safari-developer-tools/inspecting-safari-macos#Inspecting-a-webpage")

* Whether the issue occurs in incognito mode

We're here to help get you back up and running!


### Related topics

- [Is Tella down? 500 errors and 'Serverless Function has crashed'](/docs/help/troubleshooting/is-tella-down-500-errors.md)
- [Recorded video won't play, plays black, or My Videos won't load](/docs/help/troubleshooting/recorded-video-wont-play-or-unknown-error.md)
- [Authentication](/docs/authentication.md)
- [Browser storage isn't working](/docs/help/troubleshooting/browser-storage-not-working.md)
- [Refund policy](/docs/help/support/refund-policy.md)

---

## 190. How to fix audio sync for XLR microphones

**URL:** https://www.tella.com/docs/help/troubleshooting/fix-audio-sync-for-xlr-microphones
**Raw markdown:** https://www.tella.com/docs/help/troubleshooting/fix-audio-sync-for-xlr-microphones.md
**Section:** `troubleshooting/fix-audio-sync-for-xlr-microphones`

> How to fix audio that drifts out of sync when recording with an XLR microphone and an audio interface.

<iframe src="https://www.tella.tv/video/cmamond0p001m0bi99vnufgcn/embed?b=0&title=0&a=1&loop=0&t=0&muted=0&wt=0" width="100%" style={{ aspectRatio: "16/9", border: "none", borderRadius: "8px" }} allow="autoplay; fullscreen" />

If you’re using an XLR microphone (like the Shure SM7B) with Tella and noticing your audio is slightly *ahead* of your video, don’t worry — it’s easy to fix.

This guide walks you through setting up two small apps to sync your audio perfectly with your video recordings.

#### Why does audio desync happen?

XLR microphones process and deliver audio to your computer faster than your camera delivers video.

Typically, the audio arrives about **100 milliseconds** earlier.

To fix this, we’ll add a small delay to the mic audio before it reaches Tella.

#### What you’ll need

You’ll need two apps made by Rogue Amoeba:

* Audio Hijack – to add a delay to your microphone input

* Loopback – to create a “virtual microphone” that you can select in Tella

Both offer free trials, but you’ll need licenses for long-term use.

#### Step 1: Install Audio Hijack and Loopback

1. Download and install **Audio Hijack** and **Loopback** from Rogue Amoeba.

2. Open both apps — we’ll set them up next.

#### Step 2: Set up Audio Hijack

1. **Create a New Session** in Audio Hijack.

2. **Add an Input Device Block**:

   * Choose your **audio interface** as the input (e.g., Scarlett 2i2, Apollo Solo, etc.).

   * Remember: you’re selecting the **interface**, not the mic itself.

3. **Add a Sync (Delay) Block**:

   * Drag in the Sync block.

   * Set the delay to **-100 milliseconds**.

   * This slows down your mic to match your camera timing.

4. **Add an Output Device Block**:

   * You’ll connect this to your virtual mic (set up in Step 3).

#### Step 3: Set up Loopback

1. **Create a New Virtual Device** in Loopback.

2. Name it something like **“Shure SM7B Sync”** or **“Tella Mic”**.

3. Leave the default settings — it just needs to pass the delayed audio through.

#### Step 4: Connect Audio Hijack to Loopback

1. In Audio Hijack, for the Output Device, select the **new virtual mic** you created in Loopback.

2. Run the session.

   * You should see the audio flowing through the delay and into the virtual mic.

#### Step 5: Select your virtual mic in Tella

When recording in Tella (or Zoom, Google Meet, etc.):

* Choose your new virtual microphone (e.g., **“Tella Mic”**) from the audio input options.

Your audio and video should now be perfectly in sync!

#### Quick troubleshooting

* **Audio still slightly off?**

  Adjust the delay slightly (e.g., try -90ms or -110ms) in Audio Hijack.

* **Apps need to stay open**:

  Make sure Audio Hijack and Loopback are running in the background while recording.

#### Summary

1. Install Audio Hijack and Loopback

2. Add a 100ms delay in Audio Hijack

3. Route the delayed audio into a virtual mic with Loopback

4. Select the virtual mic in Tella

5. Record perfectly synced videos!


### Related topics

- [Audio and video are out of sync](/docs/help/troubleshooting/audio-and-video-out-of-sync.md)
- [Debug camera and microphone issues](/docs/help/support/debug-camera-and-microphone-issues.md)
- [Record a video using the Mac app](/docs/help/recording/record-a-video-using-the-mac-app.md)
- [Product Changelog](/docs/changelog.md)
- [How to record system audio (desktop sound) in Tella](/docs/help/troubleshooting/record-system-audio.md)

---

## 191. I can't log in to Tella

**URL:** https://www.tella.com/docs/help/troubleshooting/i-cant-log-in-to-tella
**Raw markdown:** https://www.tella.com/docs/help/troubleshooting/i-cant-log-in-to-tella.md
**Section:** `troubleshooting/i-cant-log-in-to-tella`

> What to do when you cannot log in to Tella, usually because you signed up with a different email address.

Most of the time, trouble logging in to Tella happens because you signed up with a different email address than you remember.

Here are some tips to fix this:

* Check your emails for an email from [invoice+statements@tella.tv](mailto:invoice+statements@tella.tv) or an email with a subject line that starts with "Your receipt from Tella HQ Inc."

* Then go to [tella.tv/api/login](https://www.tella.tv/api/login) and sign in using that email address.


### Related topics

- [I can't edit the video I just recorded on the Tella Mac app](/docs/help/troubleshooting/cant-edit-video-recorded-with-mac-app.md)
- [I can't find my recording](/docs/help/troubleshooting/cant-find-my-recording.md)
- [Browser storage isn't working](/docs/help/troubleshooting/browser-storage-not-working.md)
- [How to reset your password](/docs/help/account/reset-your-password.md)
- [Manage active sessions](/docs/help/account/manage-sessions.md)

---

## 192. iPhone not connecting to Tella

**URL:** https://www.tella.com/docs/help/troubleshooting/iphone-not-connecting-to-tella
**Raw markdown:** https://www.tella.com/docs/help/troubleshooting/iphone-not-connecting-to-tella.md
**Section:** `troubleshooting/iphone-not-connecting-to-tella`

> What to do when your iPhone does not show up as a camera in Tella. Usually a macOS Continuity Camera problem.

If your iPhone isn't showing up as a camera option in Tella, this is a common **macOS Continuity Camera** issue rather than a Tella issue. Tella uses Apple's built-in Continuity Camera to connect to your iPhone - so if macOS loses the connection, Tella can't see it either.

#### Quick fix: Restart your devices

In most cases, a simple restart resolves the issue:

1. **Restart your Mac.**

2. **Restart your iPhone.**

3. Open Tella and check if your iPhone appears as a camera source.

This fixes the problem the majority of the time.

#### Still not working?

If a restart doesn't help, check the following:

* **Connecting via Cable** - Plug your phone into your computer and try selecting it as a camera source

* **Same Apple ID** - Your Mac and iPhone must be signed into the same Apple ID.

* **Wi-Fi and Bluetooth** - Both must be enabled on both devices. They don't need to be on the same Wi-Fi network, but Wi-Fi and Bluetooth need to be on.

* **iPhone Continuity Camera** - On your iPhone, go to **Settings → General → AirPlay & Continuity** and make sure **Continuity Camera** is turned on.

* **Software versions** - Your Mac needs **macOS Ventura (13) or later**, and your iPhone needs **iOS 16 or later**.

* **Close other apps** - If another app (like Zoom or FaceTime) is using your iPhone as a camera, it won't be available in Tella. Quit those apps first.

#### If nothing's working

Try resetting the Continuity Camera connection:

1. On your iPhone, go to **Settings → General → AirPlay & Continuity**.

2. Toggle **Continuity Camera** off, wait a few seconds, then toggle it back on.

3. Restart both devices again.

If you're still having trouble, reach out to us — we're happy to help.


### Related topics

- [Record an iPhone demo in Tella](/docs/help/tips/i-phone-demos-using-screen-mirroring.md)
- [iPhone demos using QuickTime](/docs/help/tips/i-phone-demos-using-quicktime.md)
- [Use your iPhone as a webcam](/docs/help/tips/use-your-i-phone-as-a-webcam.md)
- [Can I use Tella on my phone or iPad?](/docs/help/faq/use-tella-on-mobile.md)
- [Can I record with multiple cameras?](/docs/help/faq/multiple-cameras.md)

---

## 193. Is Tella down? 500 errors and 'Serverless Function has crashed'

**URL:** https://www.tella.com/docs/help/troubleshooting/is-tella-down-500-errors
**Raw markdown:** https://www.tella.com/docs/help/troubleshooting/is-tella-down-500-errors.md
**Section:** `troubleshooting/is-tella-down-500-errors`

> What to do when you see 500: INTERNAL_SERVER_ERROR, FUNCTION_INVOCATION_FAILED, or videos won't load for anyone.

If Tella suddenly shows an error page like:

* **500: INTERNAL\_SERVER\_ERROR**
* **This Serverless Function has crashed** / **FUNCTION\_INVOCATION\_FAILED**
* Videos failing to load for you **and** your viewers at the same time

these errors come from Tella's servers, not from your browser or computer. Clearing your cache, switching browsers, or using incognito mode won't fix them.

### Check the status page first

Go to **[status.tella.com](https://status.tella.com)** to see whether there's an ongoing incident. If there is, we're already on it — service usually recovers shortly, and no action is needed on your end. Your videos and recordings are safe; an outage doesn't delete anything.

### If the status page shows no incident

A server error on a single page can occasionally be transient:

1. Wait a minute and reload the page.
2. Try opening a different video or page — if everything else works, the problem may be specific to one video.
3. If the error persists on one specific video or page, contact support via the in-app chat or [support@tella.com](mailto:support@tella.com) and include the **full error text** and the **link** to the affected page.

### How this differs from other errors

* **"Application error: a client-side exception has occurred"** — that one *is* browser-related; see [Client-side exception error](/docs/help/troubleshooting/client-side-exception-error).
* **"Something went wrong"** inside the app — see [Something went wrong error](/docs/help/troubleshooting/something-went-wrong-error).


### Related topics

- [Export or download fails, errors out, or gets stuck](/docs/help/export-videos/export-or-download-fails-or-stuck.md)
- [Client-side exception error](/docs/help/troubleshooting/client-side-exception-error.md)
- [Compress videos for Discord and email](/docs/help/tips/compress-videos-for-discord-and-email.md)
- [Recover a cancelled or errored recording](/docs/help/recording/recover-a-cancelled-recording.md)
- [Download video captions](/docs/api-reference/videos/download-video-captions.md)

---

## 194. My video doesn’t have the sound from my computer

**URL:** https://www.tella.com/docs/help/troubleshooting/my-video-doesnt-have-the-sound-from-my-computer
**Raw markdown:** https://www.tella.com/docs/help/troubleshooting/my-video-doesnt-have-the-sound-from-my-computer.md
**Section:** `troubleshooting/my-video-doesnt-have-the-sound-from-my-computer`

> Why your recording has your voice but not your computer's sound, and how to capture system audio next time.

If you’ve tried to record sounds coming out of your computer (not just you speaking, e.g., meeting, YouTube video) but your final video doesn’t have it - only your voice - then it probably wasn’t recorded.

To record your system’s audio, you have to either:

* Record in Chrome and select ‘Chrome Tab’ and make sure that ‘Also share tab audio’ is toggled on

  <img src="https://mintcdn.com/tella/vYt7miVnTICBcDJU/help/images/troubleshooting/choose-what-to-share.png?fit=max&auto=format&n=vYt7miVnTICBcDJU&q=85&s=eecacb47a35cebcbe4fff5e6ec8b5dcc" alt="Choose what to share.png" width="1238" height="1224" data-path="help/images/troubleshooting/choose-what-to-share.png" />

* Record in the Mac app, and in the Preferences, toggle on ‘Record computer audio’

  <img src="https://mintcdn.com/tella/vYt7miVnTICBcDJU/help/images/troubleshooting/mac-app.png?fit=max&auto=format&n=vYt7miVnTICBcDJU&q=85&s=bfee75d8a89545f3f66613fac6ee822f" alt="Mac App.png" width="718" height="1012" data-path="help/images/troubleshooting/mac-app.png" />


### Related topics

- [Use your iPhone as a webcam](/docs/help/tips/use-your-i-phone-as-a-webcam.md)
- [Can I use Tella on my phone or iPad?](/docs/help/faq/use-tella-on-mobile.md)
- [Why is my video taking so long to upload?](/docs/help/troubleshooting/why-is-my-video-taking-so-long-to-upload.md)
- [Do you have any storage or bandwidth limits?](/docs/help/faq/do-you-have-any-storage-or-bandwidth-limits.md)
- [Can I pause my Tella subscription?](/docs/help/billing/pause-subscription.md)

---

## 195. My video has audio issues (big noises or pops)

**URL:** https://www.tella.com/docs/help/troubleshooting/my-video-has-audio-issues-big-noises-or-pops
**Raw markdown:** https://www.tella.com/docs/help/troubleshooting/my-video-has-audio-issues-big-noises-or-pops.md
**Section:** `troubleshooting/my-video-has-audio-issues-big-noises-or-pops`

> How to fix popping, crackling, or loud noises in a Tella video, usually by re-rendering it.

Re-rendering your video should fix it. [You can follow the re-rendering guide here on how to do that.](/docs/help/troubleshooting/rerender-video "/help/troubleshooting/rerender-video")

For Windows users, sometimes popping sounds occur in the **editor** (not the view page), and simply enabling **low-res mode** (the **Low-res** button with the flame icon in the top toolbar) will fix that.

<img src="https://mintcdn.com/tella/vYt7miVnTICBcDJU/help/images/troubleshooting/screenshot-2025-08-20-at-09-01-50.png?s=da421e4496ded5ef90f0e9cc8820dcdd" alt="Screenshot 2025-08-20 at 09.01.50.png" width="1488" height="810" data-path="help/images/troubleshooting/screenshot-2025-08-20-at-09-01-50.png" />


### Related topics

- [Debug camera and microphone issues](/docs/help/support/debug-camera-and-microphone-issues.md)
- [My video doesn’t have the sound from my computer](/docs/help/troubleshooting/my-video-doesnt-have-the-sound-from-my-computer.md)
- [Studio Voice (audio enhancement)](/docs/help/editing/studio-voice-audio-enhancement.md)
- [Retranscribe a video](/docs/help/editing/retranscribe-a-video.md)
- [Product Changelog](/docs/changelog.md)

---

## 196. Not enough browser storage to record

**URL:** https://www.tella.com/docs/help/troubleshooting/not-enough-storage-to-record
**Raw markdown:** https://www.tella.com/docs/help/troubleshooting/not-enough-storage-to-record.md
**Section:** `troubleshooting/not-enough-storage-to-record`

> What to do when your browser cannot give Tella enough local storage, even when your computer still has free disk space.

Tella saves video chunks in local browser storage while uploading them to our servers. Chrome controls how much storage Tella can use. That browser quota can fill up even when your computer still reports plenty of free disk space.

Tella stops the recording when Chrome cannot save more chunks locally. This protects the part already recorded instead of letting unsaved video accumulate in memory and disappear if the tab closes.

You'll see this error in two places:

* **Before you start recording** — when your browser provides a reliable storage estimate, Tella checks that it reports at least 2 GB available. If it doesn't, recording will not start.
* **During a recording** — if Chrome rejects a browser-storage write, Tella stops to protect the recording captured so far.

<Note>
  Privacy-focused browsers such as Brave may cap or obscure storage estimates. Tella ignores those estimates and lets you start recording. If the browser later runs out of storage, Tella still stops safely to protect the recording captured so far.
</Note>

### First, restart Chrome

Close every Chrome window, reopen Chrome, reload Tella, and try a short test recording. This makes Chrome recalculate its available browser storage and often resolves an incorrect quota report.

### If you use the web recorder

If the warning returns, clear the site data Chrome stores for `tella.tv`:

1. Wait for every Tella upload to finish, then download a copy of any important recent recording.
2. Open `chrome://settings/content/all` in Chrome.
3. Search for `tella.tv` and click the trash icon next to it.
4. Reload Tella, sign in again if prompted, and make a short test recording.

<Warning>
  Clearing site data permanently removes recording chunks that have not reached Tella's servers. Do not clear it while an upload is still in progress or when a missing recording may need recovery.
</Warning>

### If you use the Chrome extension

Restart Chrome and try a short test recording. Do not clear `tella.tv` site data: extension recordings use a separate Chrome storage area, so clearing the website will not fix the extension quota.

If the warning returns, [message us](mailto:support@tella.com) before removing or reinstalling the extension so we can check whether recording data still needs to upload or be recovered.

### Check device storage

Chrome may reduce its browser quota when the device itself is low on space. If your computer is nearly full, free some disk space, empty the Trash or Recycle Bin, and restart Chrome.

### Still stuck?

If the warning continues after the steps above, [message us](mailto:support@tella.com) and tell us whether you used the web recorder or Chrome extension. We can check the recording and browser-storage errors for you.


### Related topics

- [Browser storage isn't working](/docs/help/troubleshooting/browser-storage-not-working.md)
- [Use speaker notes while recording (teleprompter)](/docs/help/recording/use-speaker-notes-while-recording.md)
- [Low disk space in the Windows app](/docs/help/windows-app/windows-app-low-disk-space-warning.md)
- [Mac app system requirements](/docs/help/mac-app/mac-app-system-requirements.md)
- [Recover a cancelled or errored recording](/docs/help/recording/recover-a-cancelled-recording.md)

---

## 197. How to record system audio (desktop sound) in Tella

**URL:** https://www.tella.com/docs/help/troubleshooting/record-system-audio
**Raw markdown:** https://www.tella.com/docs/help/troubleshooting/record-system-audio.md
**Section:** `troubleshooting/record-system-audio`

> How to capture your computer's sound in a Tella recording on the Mac app, Windows app, web app, and Chrome extension.

Want to include sounds from your computer in your Tella recording? This guide explains how to capture system audio (also called desktop audio or application sound) on each Tella recorder.

### Mac app

The Tella Mac app can capture system audio natively. Here's how:

1. Open the Tella Mac app and start a new recording

2. Click on the music note icon to enable system audio

<img src="https://mintcdn.com/tella/vYt7miVnTICBcDJU/help/images/troubleshooting/screenshot-2026-01-24-at-20-26-26.png?fit=max&auto=format&n=vYt7miVnTICBcDJU&q=85&s=9facc8e34745ca7c16e07e675816bb7b" alt="Screenshot 2026-01-24 at 20.26.26.png" width="846" height="412" data-path="help/images/troubleshooting/screenshot-2026-01-24-at-20-26-26.png" />

### Windows app

The Tella Windows app also captures system audio natively. Turn on **System audio** in the recording controls to capture desktop sound from apps and browser tabs alongside your microphone. No extra software is required.

### Web app

When recording with the Tella web app:

1. Click **Record** and choose to share your screen

2. In the screen share dialog, look for the **"Share tab audio"** toggle at the bottom

3. Make sure this toggle is **enabled** before clicking Share

**Important:** The "Share tab audio" option only appears when sharing a **browser tab**.

### Chrome extension

The Chrome extension follows the same process as the web app:

1. Start a recording and select what to share

2. Enable the **"Share tab audio"** checkbox in the share dialog

3. Choose to share a tab or entire screen for best results

### Troubleshooting

#### No system audio in my recording?

* **Mac app:** Check System Settings → Privacy & Security → Screen Recording and ensure Tella has permission

* **Web/Chrome:** Make sure you checked "Share tab audio" when starting the screen share

* **Windows app:** Make sure **System audio** is enabled in the recording controls

#### Audio is too quiet or too loud?

System audio volume is captured at your computer's current output level. Adjust your system volume before recording, or use Tella's audio level controls in the editor after recording.

#### Can I record system audio without my microphone?

Yes! In the recording controls, you can disable your microphone while keeping system audio enabled. This is useful for recording tutorials with application sounds only.


### Related topics

- [Record a video using the Windows app](/docs/help/recording/record-a-video-using-the-windows-app.md)
- [Record a video using the Mac app](/docs/help/recording/record-a-video-using-the-mac-app.md)
- [How to adjust viewer playback speed](/docs/help/sharing/adjust-viewer-playback-speed.md)
- [My video doesn’t have the sound from my computer](/docs/help/troubleshooting/my-video-doesnt-have-the-sound-from-my-computer.md)
- [Product Changelog](/docs/changelog.md)

---

## 198. Recorded video won't play, plays black, or My Videos won't load

**URL:** https://www.tella.com/docs/help/troubleshooting/recorded-video-wont-play-or-unknown-error
**Raw markdown:** https://www.tella.com/docs/help/troubleshooting/recorded-video-wont-play-or-unknown-error.md
**Section:** `troubleshooting/recorded-video-wont-play-or-unknown-error`

> Fix a video that plays black or keeps buffering, or a My Videos library that shows a something went wrong error.

This covers two different problems that look similar but have different fixes. Find the one that matches what you're seeing.

### A single video won't play, plays black, or keeps buffering

If the rest of your library loads fine but **one** video plays a black screen, spins, or buffers and never starts:

1. **Reload the page** and give it a few seconds — playback often recovers on a fresh load.
2. **Try a different browser or an incognito/private window** to rule out an extension, cache, or VPN getting in the way. See [Client-side exception error](/docs/help/troubleshooting/client-side-exception-error) for the browser-level checks.
3. **Re-render the video.** A fresh render frequently fixes a video that's stuck or playing black. Make a tiny edit in the editor to trigger it — full steps in [How do I re-render a video?](/docs/help/troubleshooting/rerender-video)

<Warning>
  If a video **played before and has now gone blank or black**, do not delete it. The recording is almost always still safe on our end — deleting it removes your most direct path to recovering it. Contact support instead (details below).
</Warning>

### My whole library is blank, empty, or shows "Something went wrong"

If your **entire** My Videos page is blank, won't load, or says **"Something went wrong"** and **"We couldn't load this page"** — and your individual videos won't open either — this usually isn't a problem with your account or any single video.

1. **Try an incognito/private window.** If the library loads there, the issue is local to your normal browser session (extensions or cached data) rather than your videos.
2. **If it still fails in incognito,** it's most likely a temporary, service-wide hiccup rather than something wrong with your account. See [Is Tella down? 500 errors](/docs/help/troubleshooting/is-tella-down-500-errors) and check **[status.tella.com](https://status.tella.com)**. If there's an incident, we're already on it and your videos are safe — an outage doesn't delete anything.

<Note>
  A blank library during an outage does **not** mean your videos are gone. Wait for service to recover and reload before assuming anything is missing.
</Note>

### Still don't see a video that should be there?

If a specific recording never showed up in the first place — as opposed to one that loaded and then broke — that's a different situation. Work through [I can't find my recording](/docs/help/troubleshooting/cant-find-my-recording) first; it covers workspaces, Trash, and unfinished uploads.

### What to send us

If none of the above helps, contact support via the in-app chat or [support@tella.com](mailto:support@tella.com) and include:

* A **share link** to the affected video, if you have one.
* The **exact error text** you see (or a screenshot), and whether it's one video or the whole library.
* Whether it still happens in an **incognito/private window**.

If a video that used to play has gone blank, mention that — and again, don't delete it before we take a look.


### Related topics

- [Studio Voice (audio enhancement)](/docs/help/editing/studio-voice-audio-enhancement.md)
- [Why is my video taking so long to upload?](/docs/help/troubleshooting/why-is-my-video-taking-so-long-to-upload.md)
- [Export or download fails, errors out, or gets stuck](/docs/help/export-videos/export-or-download-fails-or-stuck.md)
- [Domain restriction for embedded videos](/docs/help/sharing/domain-restriction-for-embedded-videos.md)
- [Is Tella down? 500 errors and 'Serverless Function has crashed'](/docs/help/troubleshooting/is-tella-down-500-errors.md)

---

## 199. How do I re-render a video in Tella?

**URL:** https://www.tella.com/docs/help/troubleshooting/rerender-video
**Raw markdown:** https://www.tella.com/docs/help/troubleshooting/rerender-video.md
**Section:** `troubleshooting/rerender-video`

> How to re-render a Tella video, and when re-rendering fixes playback or audio problems.

<iframe src="https://www.tella.tv/video/cm7a4bnrs000f0ajq3ssm1y69/embed?b=0&title=0&a=1&loop=0&t=0&muted=0&wt=0" width="100%" style={{ aspectRatio: "16/9", border: "none", borderRadius: "8px" }} allow="autoplay; fullscreen" />

You might need to re-render your Tella video if your export fails or if support asks you to. Here's how you do it:

1. Go into the Tella editor of the video you want to re-render

2. Make a minor edit to your video, like editing the layout of your clip, or moving your screen to the right and left by using your arrow keys

3. That's it! Your video will be re-rendered, then you can try to re-export your video, or see if that fixed the issue you contacted support about.


### Related topics

- [Audio and video are out of sync](/docs/help/troubleshooting/audio-and-video-out-of-sync.md)
- [Export or download fails, errors out, or gets stuck](/docs/help/export-videos/export-or-download-fails-or-stuck.md)
- [Recorded video won't play, plays black, or My Videos won't load](/docs/help/troubleshooting/recorded-video-wont-play-or-unknown-error.md)
- [Why do I see the low disk space warning on the Mac app?](/docs/help/mac-app/mac-app-low-disk-space-warning.md)
- [My video has audio issues (big noises or pops)](/docs/help/troubleshooting/my-video-has-audio-issues-big-noises-or-pops.md)

---

## 200. Something went wrong error

**URL:** https://www.tella.com/docs/help/troubleshooting/something-went-wrong-error
**Raw markdown:** https://www.tella.com/docs/help/troubleshooting/something-went-wrong-error.md
**Section:** `troubleshooting/something-went-wrong-error`

> What to do when Tella cannot load a page or shows a something went wrong error while you record.

The “Something went wrong” message can appear when a page cannot load or when you start or finish a recording.

### If a page cannot load

A full-page error says, “We couldn't load this page. Please try again in a moment or contact support.”

1. Wait a moment, then reload the page.
2. Select **Back to home** and try opening the page again.
3. Check [status.tella.com](https://status.tella.com) if multiple pages or videos will not load.
4. If the error continues, contact support via the in-app chat or [support@tella.com](mailto:support@tella.com). Include the page link and a screenshot of the error.

### If the error appears while you record

You might see the message just before a recording starts or when a recording ends.

1. Try a short test recording instead of immediately recording the full video again.
2. Quit and restart your browser, then try another test.
3. If the error continues, contact support via the in-app chat or [support@tella.com](mailto:support@tella.com).


### Related topics

- [Is Tella down? 500 errors and 'Serverless Function has crashed'](/docs/help/troubleshooting/is-tella-down-500-errors.md)
- [Recorded video won't play, plays black, or My Videos won't load](/docs/help/troubleshooting/recorded-video-wont-play-or-unknown-error.md)
- [Agent skills guide](/docs/help/integrations/agent-skills.md)
- [Why is my video taking so long to upload?](/docs/help/troubleshooting/why-is-my-video-taking-so-long-to-upload.md)
- [How to use clips](/docs/help/recording/use-clips.md)

---

## 201. Video slow to load or blank in the editor?

**URL:** https://www.tella.com/docs/help/troubleshooting/video-slow-to-load-editor
**Raw markdown:** https://www.tella.com/docs/help/troubleshooting/video-slow-to-load-editor.md
**Section:** `troubleshooting/video-slow-to-load-editor`

> Fix a video that loads slowly, will not open, or shows a preview error by retrying, switching editors, or adjusting graphics settings.

If your video is taking a long time to load, not opening, or showing a preview error in the editor, follow the steps below.

### If Tella cannot show the video preview

The new editor uses your computer's graphics processor to render the video preview. If the preview cannot start or stops working, Tella replaces it with an explanation and recovery options.

1. Follow the guidance for the error you see:
   * If Safari is unsupported, update it through **System Settings → General → Software Update**, or open the video in the latest Chrome.
   * If another browser is unsupported, update it to the latest version, or open the video in the latest Chrome.
   * If hardware acceleration is unavailable, search your browser settings for **hardware acceleration** or **graphics acceleration**, turn it on, and relaunch your browser.
   * If acceleration is already on, update your browser and graphics drivers, then restart your computer.
   * If you are using a virtual machine or remote desktop session, open the editor directly on your computer instead.
   * If the graphics connection stopped, close other tabs or apps before trying again.
   * If part of your video uses an unsupported format, open the video in Chrome or use the classic editor.
2. Click **Try again** to reload the editor.
3. If Tella says hardware acceleration is unavailable and the problem continues, click **Contact support**.
4. Click **Use classic editor** if the option is available and the preview still does not work.

<Note>
  Your original video and edits are safe when the preview fails. You can still watch the video from its share page.
</Note>

### If the editor is slow or will not open

Try enabling **low-res mode** (also called **Edit faster**).

Low-res mode is on by default for new videos, so this is mostly relevant if you previously turned it off.

##### How to enable low-res mode

1. Open your video in the editor.

2. In the top toolbar, click the **Low-res** button (the flame icon) to toggle it on.

This uses a lower-resolution preview while you edit, which speeds up loading and makes the editor more responsive, especially for longer videos or on slower computers.

##### When to use low-res mode

* Your video takes a long time to load

* The editor feels sluggish or unresponsive

* You're working on a longer video

* Your computer has limited RAM or processing power

##### Does this affect my final video quality?

No. Low-res mode only affects the preview while you're editing. When you export or share your video, it will be rendered at full quality.


### Related topics

- [Recorded video won't play, plays black, or My Videos won't load](/docs/help/troubleshooting/recorded-video-wont-play-or-unknown-error.md)
- [Change your camera background](/docs/help/recording/blur-your-camera-background.md)
- [Adjust playback speed in the editor](/docs/help/editing/editor-playback-speed.md)
- [Product Changelog](/docs/changelog.md)
- [Customize embed settings](/docs/help/sharing/customize-embed-settings.md)

---

## 202. Why do I see the 'no sound' warning?

**URL:** https://www.tella.com/docs/help/troubleshooting/why-do-i-see-the-no-sound-warning
**Raw markdown:** https://www.tella.com/docs/help/troubleshooting/why-do-i-see-the-no-sound-warning.md
**Section:** `troubleshooting/why-do-i-see-the-no-sound-warning`

> Why Tella shows a no sound warning while recording, and how to check that your microphone is picking you up.

Seeing this warning in the recorder?

<img src="https://mintcdn.com/tella/vYt7miVnTICBcDJU/help/images/troubleshooting/no-sound-warning.png?fit=max&auto=format&n=vYt7miVnTICBcDJU&q=85&s=b70b4e91d46994e4c32f7e8278227509" alt="No Sound Warning.png" width="1632" height="132" data-path="help/images/troubleshooting/no-sound-warning.png" />

This shows up when we can’t detect much sound from your mic after 5 seconds or so. There are a couple of reasons for this:

**(1) Your external mic is muted** 🔇

Some external mics have a mute button on the mic itself. Double-check your mic isn’t muted on the hardware before recording.

**(2) Your mic is not selected or connected** 🔌

Double-check that your microphone is selected in Tella and that its hardware is connected properly.

**(3) It’s quiet and you have a good quality mic 🎙**

Good mics can block out a lot of background noise and isolate to your voice. This means it’s very quiet when you’re not speaking. If this is the case for you then you can ignore the warning.

In general if you can see sound appearing on the mic icon while you speak, then your mic should be fine.

<img src="https://mintcdn.com/tella/vYt7miVnTICBcDJU/help/images/troubleshooting/mic-on.png?fit=max&auto=format&n=vYt7miVnTICBcDJU&q=85&s=9348c7696c6121a4feaf4ff4e12bac50" alt="Mic On.png" width="236" height="150" data-path="help/images/troubleshooting/mic-on.png" />

But if there’s no indication of sound when you speak, double-check your mic based on the 3 points above.

<img src="https://mintcdn.com/tella/vYt7miVnTICBcDJU/help/images/troubleshooting/mic-off.png?fit=max&auto=format&n=vYt7miVnTICBcDJU&q=85&s=62464d5762d0e52141737d529bea0d37" alt="Mic Off.png" width="246" height="150" data-path="help/images/troubleshooting/mic-off.png" />


### Related topics

- [Debug camera and microphone issues](/docs/help/support/debug-camera-and-microphone-issues.md)
- [Why do I see the low disk space warning on the Mac app?](/docs/help/mac-app/mac-app-low-disk-space-warning.md)
- [Mac app system requirements](/docs/help/mac-app/mac-app-system-requirements.md)
- [Mac App](/docs/changelog/mac-app.md)
- [How do I cancel my free trial?](/docs/help/billing/cancel-free-trial.md)

---

## 203. Why is my video taking so long to upload?

**URL:** https://www.tella.com/docs/help/troubleshooting/why-is-my-video-taking-so-long-to-upload
**Raw markdown:** https://www.tella.com/docs/help/troubleshooting/why-is-my-video-taking-so-long-to-upload.md
**Section:** `troubleshooting/why-is-my-video-taking-so-long-to-upload`

> Slow uploads, uploads stuck at a fixed percentage (0%, 50%, 90%...), and how to recover a recording that won't finish uploading.

Tella uploads your video **while you record it**. Two rules cover most upload problems:

1. **Keep the recorder open.** Uploads only make progress while the web tab, Chrome extension, Mac app, or Windows app that recorded the video stays open. If you closed it before the upload finished, reopen the same recorder to let it pick back up — and if it still doesn't finish, don't delete the recording; contact us and we can usually recover it.
2. **Never delete a stuck recording.** A recording that looks stuck can almost always be recovered — deleting it is the one thing that makes it unrecoverable.

### Before you contact us

A few things to know before you escalate a slow or stuck upload:

* **A percentage below 100% is not a reliable failure or recovery signal.** Whether it's stuck at **0%, 31%, or 98%**, the number doesn't tell you whether the upload failed or how much data is at risk. Tella rounds progress down, so **100%** appears only when the upload is complete. A "stuck" percentage almost always means the upload has **stalled, not lost** — the recorded data is usually still safe on your device, and the recording can typically be recovered.
* **Don't delete the recording** or clear app/browser data while you wait. That's the one action that can make a recoverable recording unrecoverable.
* **Gather this before reaching out**, so we can investigate without back-and-forth:
  * A **link to the stuck video** (open it from your library and copy the URL)
  * Which **recorder** you used: web app, Chrome extension, Mac app, or Windows app
  * Your **connection speed** (run a quick test at [speedtest.net](https://speedtest.net/) and note your upload Mbps)
  * The **video's rough length**
  * The **percentage it's stuck at**

### Slow but moving

If the percentage is climbing, it's your upload bandwidth:

* Test your connection at [speedtest.net](https://speedtest.net/) — Tella needs roughly **2.5–5 Mbps upload** to keep pace with recording.
* Weak or fluctuating Wi-Fi/4G makes uploads stop and start. If you go fully offline, Tella waits and resumes when you're back online.
* Browser uploads automatically retry timed-out parts and send fewer parts at once on slower connections. The percentage may pause during a retry and continue afterward, so keep the web tab or Chrome extension open.
* Very long recordings simply take a while to finish after you hit stop.

In this case, leave the recorder open and let it finish — the steps below are for uploads that have genuinely stopped.

### Stuck at a fixed percentage

If the number hasn't moved for a long time below **100%** — whether it's **0%, 31%, 50%, 90%, or 99%** — the upload has stalled rather than failed. The specific percentage doesn't indicate what went wrong, and the recorded data is usually still safe on your device.

#### Web app & Chrome extension

1. Reopen the same browser tab or extension you recorded in, open the recording, and give it a minute to see whether the upload resumes.
2. Record a \~1-minute test video. Does the test upload? Does the stuck one move?
3. If neither helps, run a speed test, note your upload speed, and contact us (see below).

#### Mac app

1. **Quit and restart the Mac app**, then leave it open until the upload completes.
2. Check your connection is stable — the app resumes uploads automatically after drops.
3. Still stuck? Contact us with a link to the recording and a screenshot of your video folder (**menu bar → Help → Open Video Folder**).

#### Windows app

1. **Quit and restart the Windows app**, then leave it running until the upload completes.
2. Check your connection is stable — the app resumes uploads automatically after drops.
3. Still stuck? Contact us with a link to the recording and the approximate time you recorded it.

### Upload is at 100% but the video is not ready

When the upload reaches **100%**, all source data has reached Tella. Your video may still need time to process before it's ready to play or edit. Wait for processing to finish, and contact support if it doesn't complete.

### When to contact support

If a restart and a test recording didn't get things moving, reach out via the in-app chat or [support@tella.com](mailto:support@tella.com) with:

* A **link to the stuck video** (open it from your library and copy the URL)
* Which **recorder** you used and your upload speed
* The video's rough length and the percentage it's stuck at

<Warning>
  Don't delete the recording, clear browser site data, or uninstall the app before contacting support — stuck recordings can usually be recovered as long as the original data still exists.
</Warning>


### Related topics

- [Recover a cancelled or errored recording](/docs/help/recording/recover-a-cancelled-recording.md)
- [I can't find my recording](/docs/help/troubleshooting/cant-find-my-recording.md)
- [Add background music to your video](/docs/help/editing/add-background-music-to-your-video.md)
- [My video doesn’t have the sound from my computer](/docs/help/troubleshooting/my-video-doesnt-have-the-sound-from-my-computer.md)
- [Video slow to load or blank in the editor?](/docs/help/troubleshooting/video-slow-to-load-editor.md)

---

## 204. How to change the thumbnail of your Tella video

**URL:** https://www.tella.com/docs/help/video-metadata/change-thumbnail
**Raw markdown:** https://www.tella.com/docs/help/video-metadata/change-thumbnail.md
**Section:** `video-metadata/change-thumbnail`

> Set a custom thumbnail for your Tella video using a video frame or an uploaded image.

You can change the thumbnail of your Tella video by picking a frame from the video or uploading your own image.

<iframe src="https://www.tella.tv/video/vid_cmk7ipkbl006r04jx4gc22wdl/embed?b=0&title=0&a=1&loop=0&t=0&muted=0&wt=0" width="100%" style={{ aspectRatio: "16/9", border: "none", borderRadius: "8px" }} allow="autoplay; fullscreen" />

### Set a thumbnail from a video frame

1. Open your video in the editor.

2. Click **Share** in the top right, then select **Viewer Settings**.

3. In the **Thumbnail** section, choose **Video frame**.

4. Enter the **Frame start time** in seconds. Use the increment and decrement buttons to adjust the value. This timestamp controls:

   * The static thumbnail shown in your library, the view page, and the embedded player.
   * The starting point of the animated preview that loops on hover.

<Note>
  If your video is too short or the start time is too close to the end, Tella will show a warning. The animated preview requires enough remaining video from the selected timestamp.
</Note>

### Upload a custom thumbnail

1. Open your video in the editor.

2. Click **Share** in the top right, then select **Viewer Settings**.

3. In the **Thumbnail** section, choose **Upload**.

4. Upload a PNG, JPG, or WebP image (minimum 1080×1080, maximum 4032×4032 pixels).

The uploaded image replaces the video frame thumbnail across your library, view page, embedded player, and email shares. Tella uses it for static email previews and as the poster for video email embeds; animated email previews still use a GIF from your video.


### Related topics

- [How to replace a section of your video in Tella](/docs/help/editing/replace-a-section-of-your-video.md)
- [Edit video title](/docs/help/video-metadata/edit-video-title.md)
- [Embed Tella videos in email](/docs/help/embed-videos/embed-tella-videos-in-email.md)
- [Set a video's thumbnail](/docs/api-reference/videos/set-a-videos-thumbnail.md)
- [Product Changelog](/docs/changelog.md)

---

## 205. Edit video title

**URL:** https://www.tella.com/docs/help/video-metadata/edit-video-title
**Raw markdown:** https://www.tella.com/docs/help/video-metadata/edit-video-title.md
**Section:** `video-metadata/edit-video-title`

> How to change the title of a Tella video, in the editor or from your library.

<iframe src="https://www.tella.tv/video/vid_cmj449iv5001604lagqm77hpo/embed?b=0&title=0&a=1&loop=0&t=0&muted=0&wt=0" width="100%" style={{ aspectRatio: "16/9", border: "none", borderRadius: "8px" }} allow="autoplay; fullscreen" />

You can easily update your video's title at any time if you're the video creator or editor. Tella provides multiple ways to rename your video for convenience.

By default, Tella automatically generates a title for each new recording using AI. You can turn this off in **Settings** > **Preferences** by disabling **Auto-generate titles**.

AI-generated titles may include one professional emoji when your transcript makes the video's topic clear. If the topic is unclear, Tella leaves the emoji out, and it never chooses an emoji based on the speaker's name or identity.

### How to change your video title

There are three ways to change your video's title:

#### Method 1: From the view page

1. Open your video on the view page.

2. Click directly on the title name below your video.

3. Type your new title.

4. Press Enter or click outside the field to save.

<Tip>
  Hover over the title on the view page to reveal a sparkles icon. Click it to regenerate the title with AI, or click again while it's running to cancel.
</Tip>

#### Method 2: Using the video title menu

If you are the video creator or an editor, you can rename your video from the video title menu on both the view page and the editor.

1. Click the video title in the top-left corner, next to the logo.
2. Select **Rename**.
3. Type your new title and press Enter.

To change the title and description together, select **Edit details** instead, make your changes, and click **Save**. In that dialog you can also click **Generate** or **Regenerate** to have Tella suggest a title and description from the video.

#### Method 3: From the editor setup sidebar

1. Open your video in the editor.

2. Navigate to the **Setup** sidebar.

3. Find the title field.

4. Enter your new title.

5. Tella saves the change automatically.

<Tip>
  After you rename a video, the browser tab updates to show the new title. Tella app pages add **— Tella**, while pages on a custom domain show only the video title.
</Tip>


### Related topics

- [How to edit a video](/docs/help/editing/edit-a-video.md)
- [Add text to your video](/docs/help/editing/text-overlays.md)
- [Remix & reuse videos and clips](/docs/help/editing/remix-and-reuse-videos-and-clips.md)
- [Chapters](/docs/help/editing/chapters.md)
- [Add your logo to videos](/docs/help/editing/add-your-logo-to-videos.md)

---

## 206. Can't record on Windows? Check camera and mic permissions.

**URL:** https://www.tella.com/docs/help/windows-app/cant-record-on-windows-check-camera-mic-permissions
**Raw markdown:** https://www.tella.com/docs/help/windows-app/cant-record-on-windows-check-camera-mic-permissions.md
**Section:** `windows-app/cant-record-on-windows-check-camera-mic-permissions`

> Fix 'Failed to start camera: Access is denied' and other recording errors in the Tella Windows app.

If the Windows app shows **"Failed to start camera: Access is denied"**, can't find your microphone, or the record button stays disabled, it's almost always a Windows privacy setting or another app holding the device.

### Allow camera and microphone access

1. Open **Settings** → **Privacy & security** → **Camera**.
2. Turn on **Camera access**.
3. Turn on **Let desktop apps access your camera**.
4. Repeat the same steps under **Privacy & security** → **Microphone**.
5. Quit and reopen Tella.

<Note>
  Tella won't appear in the per-app list — that list only shows Microsoft Store apps. Desktop apps like Tella are covered by the **"Let desktop apps access your camera/microphone"** toggle at the bottom of the page.
</Note>

Screen recording doesn't require a separate permission on Windows — only camera and microphone do.

### Record button disabled?

If your **camera is on**, Tella also requires a **microphone to be selected** before recording can start. Pick a mic in the recording controls (or turn the camera off for a screen-only recording).

### Camera shows a black screen or "in use"

* **Close other apps that use the camera** — Zoom, Teams, OBS, or a browser tab can hold the camera and block Tella.
* **Check antivirus / webcam protection software.** Some security suites (e.g. Kaspersky, Norton, Lenovo Vantage privacy mode) block camera access for new apps until you approve them.
* **Check for a physical privacy shutter** on your webcam or laptop.
* **Restart your PC** if the camera was recently used by another app and won't release.

### Still stuck?

If permissions are correct and recording still fails, reach out via the in-app support chat and include:

* The exact error message
* Your Windows version (**Settings** → **System** → **About**)
* The camera and microphone you're using

<Note>
  The Windows app is currently in **Beta** — error reports genuinely help us improve it. See [Record a video using the Windows app](/docs/help/recording/record-a-video-using-the-windows-app) for setup basics.
</Note>


### Related topics

- [Can't record on Mac? Check screen, camera, and mic permissions.](/docs/help/mac-app/cant-record-on-mac-check-screen-camera-and-mic-permissions.md)
- [Debug camera and microphone issues](/docs/help/support/debug-camera-and-microphone-issues.md)
- [Record a video using the Mac app](/docs/help/recording/record-a-video-using-the-mac-app.md)
- [Permissions for camera, mic & screen on the web app and Chrome extension](/docs/help/recording/grant-permissions-for-camera-mic-screen-on-the-web-app-and-chrome-extension.md)
- [I can't find my recording](/docs/help/troubleshooting/cant-find-my-recording.md)

---

## 207. Low disk space in the Windows app

**URL:** https://www.tella.com/docs/help/windows-app/windows-app-low-disk-space-warning
**Raw markdown:** https://www.tella.com/docs/help/windows-app/windows-app-low-disk-space-warning.md
**Section:** `windows-app/windows-app-low-disk-space-warning`

> Why Tella for Windows needs free disk space, how recordings are protected, and how to make room before recording.

Tella for Windows temporarily saves recording files on your PC before uploading them. Longer recordings and higher quality settings need more local storage.

### How much space do I need?

We recommend having at least **5–10 GB of free space** before recording. The exact amount depends on the recording length, quality settings, and whether you record your screen, camera, or both.

### What happens when space is low?

Current versions of the Windows app protect your recording when storage is low:

* Tella warns you before recording and prevents the recording from starting when there isn't enough space.
* If space runs out while you record, Tella stops safely instead of continuing until the file becomes corrupted.
* The recording will be shorter than planned, but Tella keeps the part recorded before it stopped.

### Free up disk space

1. Empty the Recycle Bin.
2. Remove files you no longer need from Downloads.
3. Open **Settings → System → Storage** to review temporary files and cleanup recommendations.
4. Move large files to another drive or cloud storage.

Free up space before starting again, especially before a long or high-resolution recording.

### Where are temporary files stored?

Tella stores temporary recording files in Windows' local app data. They are cleaned up after the video uploads successfully.


### Related topics

- [Windows app system requirements](/docs/help/windows-app/windows-app-system-requirements.md)
- [Why do I see the low disk space warning on the Mac app?](/docs/help/mac-app/mac-app-low-disk-space-warning.md)
- [Record a video using the Mac app](/docs/help/recording/record-a-video-using-the-mac-app.md)
- [Mac App](/docs/changelog/mac-app.md)
- [Windows App](/docs/changelog/windows-app.md)

---

## 208. Windows app system requirements

**URL:** https://www.tella.com/docs/help/windows-app/windows-app-system-requirements
**Raw markdown:** https://www.tella.com/docs/help/windows-app/windows-app-system-requirements.md
**Section:** `windows-app/windows-app-system-requirements`

> Minimum requirements to install and run the Tella Windows app.

Here's what your PC needs to run [Tella for Windows](https://tella.com/windows) (currently in Beta).

### Minimum requirements

* **Windows 10 or later**, including Windows 11. Windows 7 and 8 are not supported.

* **Intel, AMD, or ARM processor.** There are separate installers for each:
  * **Most PCs (Intel/AMD):** [TellaSetup.exe](https://windows.tella.tv/download/TellaSetup.exe)
  * **Surface Pro X or Snapdragon (ARM):** [TellaSetup-arm64.exe](https://windows.tella.tv/download/TellaSetup-arm64.exe)

* **Internet connection** with an upload speed of at least **2.5–5 Mbps** for reliable uploads. Test your speed [here](https://www.speedtest.net/).

* **Free disk space** of at least **5–10 GB** before recording. Tella temporarily saves recordings to local storage before uploading them, so longer or higher-quality recordings need more space. See [low disk space in the Windows app](/docs/help/windows-app/windows-app-low-disk-space-warning) for details.

<Note>
  If your PC can't run Windows 10, you can still record with the [web app](/docs/help/recording/record-a-video-using-the-web-app) in a supported browser — see the [minimum usage requirements](/docs/help/faq/usage-requirements).
</Note>

### Download

Download the installer for your processor above, or click **Record** in the web app and choose **Tella for Windows**. For installation steps, see [record a video using the Windows app](/docs/help/recording/record-a-video-using-the-windows-app).


### Related topics

- [Minimum usage requirements](/docs/help/faq/usage-requirements.md)
- [Mac app system requirements](/docs/help/mac-app/mac-app-system-requirements.md)
- [FAQ](/docs/help/introduction/faq.md)
- [Windows App](/docs/changelog/windows-app.md)
- [Record a video using the Windows app](/docs/help/recording/record-a-video-using-the-windows-app.md)

---
