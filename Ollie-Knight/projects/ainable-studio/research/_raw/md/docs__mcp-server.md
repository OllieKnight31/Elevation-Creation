> ## Documentation Index
> Fetch the complete documentation index at: https://www.tella.com/docs/llms.txt
> Use this file to discover all available pages before exploring further.

# Model Context Protocol (MCP)

> Connect Claude, ChatGPT, Cursor, Codex, and other AI assistants to your Tella workspace.

Tella's MCP server provides a standardized interface that allows any compatible AI assistant to access your Tella workspace. List videos, manage playlists, edit clips, upload new clips and B-roll videos, apply layouts, and more — all through natural language.

## Endpoint

```
https://api.tella.com/mcp
```

## Discovery metadata

MCP clients and agent directories can discover Tella through these public, machine-readable endpoints:

* MCP Server Card: `https://api.tella.com/mcp/server-card`
* AI Catalog: `https://www.tella.com/.well-known/ai-catalog.json`

The server card describes Tella's Streamable HTTP endpoint and supported MCP protocol version. The AI Catalog links to the server card so compatible agents can find Tella automatically.

## Setup

<Tabs>
  <Tab title="Claude">
    Connect Tella from Claude's Connector Directory:

    1. Open [Tella in Claude's Connector Directory](https://claude.ai/directory/tella).
    2. Select **Connect** and sign in to Tella.
    3. Authorize Claude to access your Tella workspace.

    Once connected, you can ask Claude to find and manage videos, edit clips, organize playlists, and start exports.
  </Tab>

  <Tab title="ChatGPT">
    Add Tella as a custom connector:

    1. Open **Settings → Apps & Connectors**, then enable **Developer mode** under Advanced settings.
    2. Create a connector named **Tella** and paste the MCP server URL:

    ```
    https://api.tella.com/mcp
    ```

    3. Connect it and finish signing in to Tella. ChatGPT uses your existing Tella workspace permissions.
  </Tab>

  <Tab title="Claude Code">
    Run this command in your terminal:

    ```bash theme={null}
    claude mcp add --transport http --scope user tella https://api.tella.com/mcp
    ```

    Or for one-click install: [Add Tella MCP Server](claude://mcp/add?transport=http\&name=tella\&url=https://api.tella.com/mcp)

    You'll be prompted to authenticate with your Tella account.
  </Tab>

  <Tab title="Claude Desktop">
    Add to your `claude_desktop_config.json`:

    ```json theme={null}
    {
      "mcpServers": {
        "tella": {
          "command": "npx",
          "args": [
            "mcp-remote",
            "https://api.tella.com/mcp"
          ]
        }
      }
    }
    ```
  </Tab>

  <Tab title="Cursor">
    Add to your MCP settings:

    ```json theme={null}
    {
      "mcpServers": {
        "tella": {
          "command": "npx",
          "args": [
            "mcp-remote",
            "https://api.tella.com/mcp"
          ]
        }
      }
    }
    ```
  </Tab>

  <Tab title="Codex">
    Run this command in your terminal:

    ```bash theme={null}
    codex mcp add tella --url https://api.tella.com/mcp
    ```

    Or add it to your `~/.codex/config.toml` manually:

    ```toml theme={null}
    [mcp_servers.tella]
    url = "https://api.tella.com/mcp"
    ```

    You'll be prompted to authenticate with your Tella account.
  </Tab>
</Tabs>

## Authentication

The MCP server uses OAuth 2.1 for authentication. When you first connect, you'll be redirected to Tella to authorize access. Most tools use your Tella account permissions, so you can only access videos and playlists in workspaces you belong to.

The `get_video`, `get_storyboard`, `get_video_frame`, `get_video_preview`, `get_clip_frame`, and `get_clip_preview` tools can also read a video outside your workspace when it has an ungated public link or appears in a public or embed-only playlist. A video's own password, email gate, or private link is not bypassed unless that video is also available through one of those playlists.

MCP clients can discover Tella's OAuth configuration from these standard metadata endpoints:

* Protected resource: `https://api.tella.com/.well-known/oauth-protected-resource`
* Authorization server: `https://www.tella.com/.well-known/oauth-authorization-server`

## Errors and rate limits

Tool arguments are validated against each tool's advertised schema before the call runs. Missing required fields, incorrect types, unsupported enum values, and values outside documented limits return an `invalid_argument` tool error that names the affected field.

Tool errors include machine-readable details in `structuredContent`:

```json theme={null}
{
  "content": [
    {
      "type": "text",
      "text": "Invalid arguments for get_video: \"id\" is required"
    }
  ],
  "isError": true,
  "structuredContent": {
    "errorCode": "invalid_argument",
    "retryable": false
  }
}
```

Use `errorCode` to identify the failure and only retry automatically when `retryable` is `true`. Tella can return `not_found`, `rate_limited`, `invalid_argument`, `forbidden`, `unauthorized`, `internal`, `not_implemented`, `not_ready`, or `unknown_tool`.

External MCP tool calls share the public API limit of 100 requests per minute for each user in a workspace. A rate-limited tool result includes `errorCode: "rate_limited"`, `retryable: true`, and the number of seconds to wait in its text content. See [Rate limiting](/docs/rate-limiting) for details.

## Batch video edits

Use `apply_video_edits` whenever you need two or more timeline edits. It accepts up to 200 mixed operations — adds, updates, and removes of sound effects, text overlays, zooms, blurs, highlights, image/video overlays, and layouts — across any clips in one video. Tella validates the complete request and applies it as one editor revision, which is substantially faster than repeated single-edit tool calls.

Supported operation types: `add_sound_effect`, `add_text_overlay`, `add_zoom`, `add_blur`, `add_highlight`, `add_media_overlay`, `add_layout`, and their `update_*`/`remove_*` counterparts (`update_zoom`, `remove_zoom`, `update_text_overlay`, `remove_text_overlay`, `update_blur`, `remove_blur`, `update_highlight`, `remove_highlight`, `update_media_overlay`, `remove_media_overlay`, `update_sound_effect`, `remove_sound_effect`, `update_layout`, `remove_layout`). Update and remove operations take the same fields as their standalone tools — the target resource ID, the `clipId`, and for updates only the fields being changed. This includes `transition` on media and text overlay updates. Cuts, transcript edits, clip settings, and `generate_auto_layouts` are not batchable.

Layout operations support the same B-roll `media` field as their standalone tools. A time-ranged `add_layout` can provide `media` and omit `layout` to use the default full-frame B-roll layout; it trims, splits, or removes overlapping layouts to make room, exactly like the standalone call. `update_layout` can replace either media slot while preserving media in the other slot, and it can reshape media-bearing layouts. An add without a range sets the clip's base layout and returns the ID `base`; `update_layout` accepts `base` (or the `operationId` of a clip-spanning add), but the base layout accepts only `layout`.

Each operation needs a unique `operationId` so it can be matched to its result: adds return the created resource ID, updates and removes the affected resource ID. Operations run in array order, and an update or remove may target a resource added earlier in the same batch by passing that add's `operationId` in place of the resource ID (for example, add a zoom and re-time it later in the same batch). Zoom operations use `zoomType` because `type` selects the batch operation itself.

Validation is all-or-nothing: the whole batch — schema, resource existence, timeline bounds, and cross-references between operations — is checked upfront, and an invalid operation rejects the entire call with an `invalid_argument` error naming the failing operation before anything is applied. Removing a resource that doesn't exist (or was already removed) is an error, and once an operation removes a resource, later operations in the batch can no longer target it.

The call is not idempotent: re-sending a batch after a success re-applies its adds as new resources, and its removes then fail validation because their targets are already gone — rejecting the retried batch as a whole. Only retry when the previous call did not apply (for example a rate limit or a retryable `internal` error), and treat a `revision` in the response as proof the batch landed.

```json theme={null}
{
  "videoId": "vid_123",
  "operations": [
    {
      "type": "add_sound_effect",
      "operationId": "click-1",
      "clipId": "cl_123",
      "presetId": "mouse-click",
      "startTimeMs": 1200,
      "durationMs": 300
    },
    {
      "type": "add_text_overlay",
      "operationId": "title-1",
      "clipId": "cl_123",
      "text": "Welcome",
      "startTimeMs": 0,
      "durationMs": 5000
    }
  ]
}
```

A mixed batch — add a zoom, update an existing text overlay, and remove a sound effect in one revision:

```json theme={null}
{
  "videoId": "vid_123",
  "operations": [
    {
      "type": "add_zoom",
      "operationId": "zoom-1",
      "clipId": "cl_123",
      "zoomType": "trackingZoom",
      "startTimeMs": 2000,
      "durationMs": 3000,
      "scale": 2
    },
    {
      "type": "update_text_overlay",
      "operationId": "retitle-1",
      "clipId": "cl_123",
      "textOverlayId": "ly_456",
      "text": "Updated title"
    },
    {
      "type": "remove_sound_effect",
      "operationId": "drop-click",
      "clipId": "cl_123",
      "soundEffectId": "ly_789"
    }
  ]
}
```

For a single edit, the corresponding standalone tool remains convenient.

## Get started with Skills

Tella has two kinds of skills for agents.

**Official skill.** The `tella` skill in [tellahq/skills](https://github.com/tellahq/skills), maintained by Tella, teaches your agent to connect this MCP server, inspect a video before editing, pick the right tool, and verify the result:

```bash theme={null}
npx skills add tellahq/skills
```

**Community skills.** The Skills directory offers open-source workflows for editing local video files — cutting dead air, adding zooms, finding B-roll, and publishing your latest Tella recording to YouTube. Most are built by Louise de Sadeleer on the Tella team, with community contributions alongside; they don't go through the MCP server.

<Card title="Browse the Skills directory" icon="wand-magic-sparkles" href="https://www.tella.com/skills" horizontal>
  Install a skill with one command and start editing videos with your AI agent in minutes.
</Card>

## Managing videos

Organize and share your workspace: list and update videos, manage playlists, tags, and webhook subscriptions, control access, and export finished videos.

### Videos

<AccordionGroup>
  <Accordion title="list_videos">
    List all videos in your workspace with pagination support.

    **Parameters:**

    * `cursor` (optional): Pagination cursor from previous response
    * `limit` (optional): Items per page (1-100, default: 20)
    * `playlistId` (optional): Filter videos by playlist
    * `tagIds` (optional): Filter videos by tag IDs, comma-separated. Multiple tags are combined with AND. Ignored when `playlistId` is set
  </Accordion>

  <Accordion title="search_videos">
    Search your direct video library by title or indexed transcript sentences. Use `searchIn` to restrict the search to `title` or `transcript`; otherwise title results are returned before transcript results. Results include ordinary video summaries, plain-text snippets, matched tokens, and cursor pagination. Transcript matches also carry `startSeconds` and `endSeconds`, so you can jump straight to the moment a phrase was spoken. To keep latency predictable, each transcript search considers the 2,000 highest-relevance matching sentences.

    **Parameters:**

    * `query` (required): Search text, 1-200 characters
    * `searchIn` (optional): `all`, `title`, or `transcript` (default: `all`)
    * `limit` (optional): Results per page, 1-100 (default: 20). An upper bound, not a guarantee: a page can come back shorter once results the caller cannot see are removed. Keep paging while `hasMore` is true.
    * `cursor` (optional): Opaque cursor returned by the previous page
  </Accordion>

  <Accordion title="get_video">
    Get video information. Returns summary fields by default. Use include flags for additional data.

    You can also read a video outside your workspace when it has an ungated public link or appears in a public or embed-only playlist. Public-access responses omit private editor metadata and exports. They include the transcript only when the owner has made transcripts available, and include view count and publish date only when those details are visible to viewers.

    **Parameters:**

    * `videoId` (required): Video ID
    * `includeTranscript` (optional): Include transcript text when you have workspace access or the owner has made it public
    * `includeChapters` (optional): Include chapter markers
    * `includeThumbnails` (optional): Include thumbnail URLs
    * `includeExports` (optional): Include export status when you have workspace access
  </Accordion>

  <Accordion title="get_timeline">
    Get an ordered outline of a video's complete timeline in one call. Start here when reading or editing a video: the default response identifies every clip, its position and playback duration, and counts its cuts, layouts, effects, overlays, sound effects, and transcript words. Use `include` only for the details needed next, instead of calling every per-clip list tool.

    The complete outline is returned on every call. `clipIds` limits only `details.clips`, so an agent can inspect the whole video while fetching detailed data for one or two relevant clips.

    **Parameters:**

    * `videoId` (required): Video ID
    * `include` (optional): Non-empty array of detail categories: `settings`, `chapters`, `backgroundMusic`, `clipSettings`, `cuts`, `layouts`, `zooms`, `blurs`, `highlights`, `overlays`, `textOverlays`, `soundEffects`, `transcript`, or `words`. Pass `all` for the complete edit state.
    * `clipIds` (optional): Non-empty array of clip IDs to include in `details.clips`. The ordered clip outline is never filtered.

    **Typical agent flow:**

    1. Call `get_timeline` with only `videoId` to inspect the compact outline.
    2. Pick relevant clips from their content counts.
    3. Call it again with `clipIds` and the required `include` categories, such as `zooms` or `words`.
    4. Apply edits with the returned stable IDs, then fetch the affected details again to verify.

    All detail times are milliseconds on the clip's playback timeline, with cuts applied. `timelineStartMs` is the clip's start on the complete video timeline. Raw cut definitions use the source recording's timeline, matching `get_clip`.

    Transcript availability is explicit: `transcriptWords` and requested transcript details are `null` while transcription is processing, failed, or unreadable; a ready clip with no speech returns `0` and an empty array. Hidden words remain in `words` with stable indices.
  </Accordion>

  <Accordion title="create_video">
    Create a new video from an uploaded source. Call `create_source` first (`kind: "video"`), `PUT` the bytes to the returned `uploadUrl`, then pass the `sourceId` here — it becomes the new video's first clip.

    **Parameters:**

    * `sourceId` (required): Source ID from `create_source` (`kind: "video"`)
    * Video settings — `name`, `description`, `playbackRate`, `captionsEnabled`, `subtitlesEnabled`, `captionStyle`, `captionSize`, `captionGrouping`, `captionPosition`, `transcriptEnabled`, `commentsEnabled`, `downloadsEnabled`, `linkScope`, `password`, `searchEngineIndexingEnabled`, `studioSound`, `microphoneVolume`, `systemAudioVolume`, `motionBlur`, `shrinkCameraDuringZooms`, `cursor`, `defaultClipTransition`, `dimensions`, and `autoRatio` — to configure the new video in the same call. Subtitle, zoom, cursor, and transition settings use the same values as `update_video`. When `dimensions` is omitted, the video is sized from the uploaded source.
  </Accordion>

  <Accordion title="update_video">
    Update video metadata and settings.

    **Parameters:**

    * `videoId` (required): Video ID
    * `name` (optional): Video title
    * `description` (optional): Video description
    * `playbackRate` (optional): Default playback speed (0.5-2.0)
    * `captionsEnabled` (optional): Show subtitles to viewers by default
    * `subtitlesEnabled` (optional): Allow viewers to enable subtitles
    * `captionStyle` (optional): Subtitle style, used if subtitles are enabled on the video. Use `{ name: "backdrop", backgroundColor, textColor, wordLevelHighlights }`, `{ name: "highlight", primaryTextColor, secondaryTextColor, highlightColor }`, `{ name: "mono", textColor, highlightColor }`, `{ name: "cannes", textColor, shadowColor }`, or `{ name: "classic", textColor, outlineColor }`. Every listed field is required; colors accept `#RRGGBB` or `#RRGGBBAA`.
    * `captionSize` (optional): Subtitle size (`small`, `medium`, or `large`), used if subtitles are enabled on the video
    * `captionGrouping` (optional): Subtitle grouping (`chunked` or `singleWord`), used if subtitles are enabled on the video
    * `captionPosition` (optional): Normalized subtitle `{ x, y }` coordinates from 0 to 1, or `null` for automatic placement; used if subtitles are enabled on the video
    * `transcriptEnabled` (optional): Show transcript tab
    * `commentsEnabled` (optional): Allow comments
    * `downloadsEnabled` (optional): Allow downloads
    * `linkScope` (optional): Access level — `public`, `private`, `password`, or `embedonly`
    * `password` (optional): Password for protected videos
    * `searchEngineIndexingEnabled` (optional): Allow search engine indexing
    * `studioSound` (optional): Studio Sound (AI audio enhancement) master switch. Enabling it also starts generating the enhanced audio tracks in the background; playback and exports fall back to raw audio until they are ready. Individual clips can opt out via `update_clip`'s `studioSound`.
    * `microphoneVolume` (optional): Volume of the microphone (webcam) audio across the whole video. 1 is the recorded level, 0 mutes it, 2 doubles it. Clips that set their own `microphoneVolume` keep it — change those with `update_clip`.
    * `systemAudioVolume` (optional): Volume of the system/screen audio across the whole video — everything that is not microphone audio. Same 0–2 range, and likewise overridable per clip with `update_clip`.
    * `motionBlur` (optional): Blur fast zoom, pan, and cursor movement. Videos created with `create_video` start with this off — pass `true` to enable it.
    * `shrinkCameraDuringZooms` (optional): Shrink camera bubbles while a zoom is active. Videos created with `create_video` start with this off — pass `true` to enable it.
    * `cursor` (optional): Animated cursor settings. Provide any fields you want to change: `style` (`mac`, `macTahoe`, `macGoldenGate`, `windows`, or `touch`), `size` (0.5–6), `smoothing`, `clickRipple`, `hideWhenInactive`, or `returnToStart`. Omitted nested fields keep their current values.
    * `defaultClipTransition` (optional): How clips enter from the previous clip — `smooth` eases across the change, while `hard_cut` switches instantly. Individual clips can override this with `update_clip`'s `transition`.
    * `dimensions` (optional): Canvas size in pixels as `{ width, height }` (each 16–4096). Changing it remaps every clip and section layout to a ratio-appropriate equivalent — the same transform as switching size in the editor's Setup → Size. Editor presets: `1920x1080` (16:9), `1920x1200` (16:10), `1440x1080` (4:3), `1080x1080` (1:1), `1080x1350` (4:5), `1080x1920` (9:16). No-op when the video already has the requested size. Setting explicit dimensions takes the video out of Auto ratio.
    * `autoRatio` (optional): The editor's Setup → Size → Auto. `true` sizes the canvas from the video's recording — the first clip with a screen recording, else the first clip's video or image — with the layout's padding equal on all sides, and keeps it following the recording as layouts change. When that changes the canvas's ratio class, layouts are remapped like a `dimensions` change. `false` pins the current size. Pass either `autoRatio` or `dimensions`, not both. `get_video` and `list_videos` report the current mode as `autoRatio`.

    `get_video` and `get_timeline` with `settings` included return the current `defaultClipTransition` under the video's settings.
  </Accordion>

  <Accordion title="get_captions_file">
    Get ready captions as SRT or WebVTT text. Returns `format`, `fileName`, and `content`.

    **Parameters:**

    * `videoId` (required): Video ID
    * `format` (optional): `srt` (default) or `vtt`
  </Accordion>

  <Accordion title="delete_video">
    Delete a video (moves to trash).

    **Parameters:**

    * `videoId` (required): Video ID
  </Accordion>

  <Accordion title="duplicate_video">
    Create a copy of a video. Supports trimming to extract a time range or specific chapter.

    **Parameters:**

    * `videoId` (required): Video ID to duplicate
    * `name` (optional): Name for the duplicate
    * `startTime` (optional): Trim start time in seconds (use with endTime)
    * `endTime` (optional): Trim end time in seconds (use with startTime)
    * `chapterIndex` (optional): Extract a specific chapter by 0-based index (cannot be combined with startTime/endTime)
  </Accordion>

  <Accordion title="export_video">
    Start a video export. Use `get_export_status` to poll until the export completes or fails.

    Returns an `export` object. Pass its `exportId` value to `get_export_status`.

    **Parameters:**

    * `videoId` (required): Video ID
    * `granularity` (optional): `video` (full video, default), `clips` (one composed file per clip), `tracks` (camera and screen files per clip with timeline cuts applied), or `raw` (original recordings without cuts)
    * `resolution` (optional): `4k` for 4K; omit for default
    * `fps` (optional): Frames per second — `30` or `60`
    * `subtitles` (optional): Burn in subtitles
    * `speed` (optional): Playback speed — `0.5`, `0.75`, `1`, `1.25`, `1.5`, `1.75`, or `2`
  </Accordion>

  <Accordion title="get_export_status">
    Get an export's current status and progress. Poll this after `export_video` until `export.status` is `completed` or `failed`; `export.downloadUrl` appears when the export is ready.

    **Parameters:**

    * `videoId` (required): Video ID
    * `exportId` (required): The `export.exportId` value returned by `export_video`
  </Accordion>

  <Accordion title="add_collaborator_to_video">
    Add a collaborator to a video. The user must be a member of your workspace.

    **Parameters:**

    * `videoId` (required): Video ID
    * `email` (required): Email address of the user to add
    * `role` (required): Role to grant — `editor` or `viewer`
  </Accordion>

  <Accordion title="update_collaborator_on_video">
    Change a collaborator's role on a video.

    **Parameters:**

    * `videoId` (required): Video ID
    * `userId` (required): User ID of the collaborator
    * `role` (required): New role — `editor` or `viewer`
  </Accordion>

  <Accordion title="remove_collaborator_from_video">
    Remove a collaborator from a video.

    **Parameters:**

    * `videoId` (required): Video ID
    * `userId` (required): User ID of the collaborator to remove
  </Accordion>
</AccordionGroup>

<Note>
  You can't change the role of, or remove, the video's **Creator** — `update_collaborator_on_video` and `remove_collaborator_from_video` reject those calls with a `403`. To hand off ownership, use the [transfer ownership](/docs/help/teams/how-can-i-add-a-team-member-as-an-editor-of-your-video#transfer-ownership-of-a-video) flow in the app.
</Note>

### Playlists

<AccordionGroup>
  <Accordion title="list_playlists">
    List all playlists in your workspace.

    **Parameters:**

    * `visibility` (optional): Filter by `personal` or `org`
    * `cursor` (optional): Pagination cursor
    * `limit` (optional): Items per page (1-100, default: 20)
  </Accordion>

  <Accordion title="create_playlist">
    Create a new playlist.

    **Parameters:**

    * `name` (required): Playlist name
    * `description` (optional): Playlist description
    * `emoji` (optional): Emoji icon
    * `visibility` (optional): `personal` or `org`
    * `linkScope` (optional): Access level — `public`, `private`, or `password`
    * `password` (optional): Password for protected playlists
  </Accordion>

  <Accordion title="get_playlist">
    Get detailed information about a playlist.

    **Parameters:**

    * `id` (required): Playlist ID
  </Accordion>

  <Accordion title="update_playlist">
    Update playlist metadata and settings.

    **Parameters:**

    * `id` (required): Playlist ID
    * `name` (optional): Playlist name
    * `description` (optional): Playlist description
    * `emoji` (optional): Emoji icon
    * `linkScope` (optional): Access level
    * `password` (optional): Password for protected playlists
    * `searchEngineIndexingEnabled` (optional): Allow search engine indexing
  </Accordion>

  <Accordion title="delete_playlist">
    Delete a playlist.

    **Parameters:**

    * `id` (required): Playlist ID
  </Accordion>

  <Accordion title="add_video_to_playlist">
    Add a video to a playlist.

    **Parameters:**

    * `playlistId` (required): Playlist ID
    * `videoId` (required): Video ID to add
  </Accordion>

  <Accordion title="remove_video_from_playlist">
    Remove a video from a playlist.

    **Parameters:**

    * `playlistId` (required): Playlist ID
    * `videoId` (required): Video ID to remove
  </Accordion>

  <Accordion title="list_playlist_groups">
    List sidebar playlist groups.

    Personal groups are only visible to the authenticated user. Org groups are shared with the whole workspace.

    **Parameters:**

    * `visibility` (optional): Filter by `personal` or `org`
  </Accordion>

  <Accordion title="create_playlist_group">
    Create a sidebar group to organize playlists into.

    **Parameters:**

    * `name` (required): Group name
    * `emoji` (optional): Emoji icon
    * `visibility` (optional): `personal` or `org`. Defaults to `personal`
  </Accordion>

  <Accordion title="update_playlist_group">
    Rename a playlist group, change its icon, or move it within its sidebar section.

    **Parameters:**

    * `id` (required): Playlist group ID
    * `name` (optional): New group name
    * `emoji` (optional): Emoji icon
    * `position` (optional): 0-based position in the sidebar section
  </Accordion>

  <Accordion title="delete_playlist_group">
    Delete a playlist group.

    Playlists inside the group are not deleted. They become ungrouped.

    **Parameters:**

    * `id` (required): Playlist group ID
  </Accordion>

  <Accordion title="move_playlist_to_group">
    Move a playlist into a group, or remove it from its group.

    The group's visibility must match the playlist's visibility. Org playlists can only move into org groups, and personal playlists can only move into personal groups.

    **Parameters:**

    * `playlistId` (required): Playlist ID
    * `groupId` (optional): Target playlist group ID. Omit it to remove the playlist from its group
    * `position` (optional): 0-based position in the target group, or in the ungrouped sidebar section when `groupId` is omitted
  </Accordion>
</AccordionGroup>

### Tags

Tags categorize videos across your library. Workspace tags are shared with everyone in the workspace; private tags are only visible to you. Filter your library by tag with `list_videos`' `tagIds` parameter.

<AccordionGroup>
  <Accordion title="list_tags">
    List all tags visible to you: the workspace's shared tags plus your private tags.

    No parameters.
  </Accordion>

  <Accordion title="create_tag">
    Create a tag for categorizing videos. When no color is given, one is derived from the name.

    **Parameters:**

    * `name` (required): Tag name
    * `scope` (optional): Tag visibility — `workspace` (default) or `private`
    * `color` (optional): Tag color as a hex value, e.g. `#6366f1`
    * `description` (optional): Tag description
  </Accordion>

  <Accordion title="update_tag">
    Update a tag's name, color, and/or description. Private tags can only be updated by their creator.

    **Parameters:**

    * `id` (required): Tag ID
    * `name` (optional): New tag name
    * `color` (optional): New tag color as a hex value, e.g. `#6366f1`
    * `description` (optional): New tag description
  </Accordion>

  <Accordion title="delete_tag">
    Permanently delete a tag and remove it from all videos.

    **Parameters:**

    * `id` (required): Tag ID
  </Accordion>

  <Accordion title="list_video_tags">
    List the tags on a video that are visible to you.

    **Parameters:**

    * `videoId` (required): Video ID
  </Accordion>

  <Accordion title="add_video_tag">
    Tag a video. Requires edit access to the video. Adding a private tag only affects your own library.

    **Parameters:**

    * `videoId` (required): Video ID
    * `tagId` (required): Tag ID
  </Accordion>

  <Accordion title="remove_video_tag">
    Untag a video. Requires edit access to the video.

    **Parameters:**

    * `videoId` (required): Video ID
    * `tagId` (required): Tag ID
  </Accordion>
</AccordionGroup>

### Webhooks

Manage webhook subscriptions, which are scoped to your user rather than shared with your whole workspace. Your endpoint receives `video.created` events for videos you create through MCP, plus activity on videos you own, like views and milestones, even when someone else (a teammate or an anonymous viewer) triggers them. Playlist events are currently emitted only for actions performed in the Tella web app. See the [Webhooks guide](/docs/webhooks) to create an endpoint, retrieve its signing secret, or delete it.

<AccordionGroup>
  <Accordion title="list_webhooks">
    List your webhook subscriptions, with cursor pagination.

    **Parameters:**

    * `cursor` (optional): Pagination cursor from previous response
    * `limit` (optional): Items per page (1-100, default: 20)
  </Accordion>

  <Accordion title="update_webhook">
    Update a webhook subscription's URL, event filters, or delivery status. Provide at least one of `url`, `filterTypes`, or `disabled`.

    **Parameters:**

    * `id` (required): Webhook endpoint ID
    * `url` (optional): New delivery URL
    * `filterTypes` (optional): New event types to deliver, as a non-empty array (it cannot be `[]`). Pass `null` to clear the filter and deliver every event type. To stop delivery entirely, use `disabled: true` instead
    * `disabled` (optional): Pause (`true`) or resume (`false`) webhook delivery
  </Accordion>
</AccordionGroup>

## Editing videos

Build and refine the video itself: upload sources, add and cut clips, apply layouts, crop screen recordings, and add zooms, blurs, highlights, overlays, and sound effects.

### Sources

A source is an uploaded file (video, audio, or image) that can be turned into a new video or clip, or referenced as B-roll media, an overlay, a clip background, background music, or a sound effect. Create a source, upload the bytes to the returned pre-signed URL, then reference the `sourceId` from `create_video`, `upload_clip`, `add_layout` / `update_layout`, `add_overlay`, `update_clip`, `set_background_music`, or `add_sound_effect`.

<AccordionGroup>
  <Accordion title="create_source">
    Create a new source upload. Returns a `sourceId` and a pre-signed `uploadUrl` — `PUT` the file bytes to `uploadUrl` (the URL expires after 1 hour). Once uploaded, the `sourceId` can be used by `create_video` (video only, to create a new video), by `upload_clip` (video only, to add a new clip), by `add_layout` / `update_layout` (as B-roll media), by `add_overlay`, by `update_clip` (as an image/video background), by `set_background_music` (audio only), or by `add_sound_effect` (audio only).

    Upload the file as-is: any common container is accepted (MP4, MOV, WebM, MP3, WAV, M4A, …). The `.mp4` in the upload URL is just the storage key, not a container requirement — there's no need to remux or re-encode before uploading.

    For audio files, set `kind: "audio"` with the audio's duration and omit `width` / `height`.

    For images, set `kind: "image"` and omit `duration`. Tella hosts the uploaded image for rendering — you never deal with raw image URLs.

    **Parameters:**

    * `kind` (optional): Source kind — `video` (default), `audio`, or `image`
    * `width` (video/image): Width in pixels — required for `video` and `image`, omit for `audio`
    * `height` (video/image): Height in pixels — required for `video` and `image`, omit for `audio`
    * `duration` (video/audio): Duration in seconds — required for `video` and `audio`, ignored for `image`
  </Accordion>
</AccordionGroup>

### Library

The library is where reusable media lives — images, videos, sound effects, music and LUTs — and it's the same set the editor's **Media library** and **Sound effects** panels show. Saving a source here is what makes it findable later: a source you never add to the library is only reachable through the clips that already reference it, so deleting the video takes the last handle on it with it.

<AccordionGroup>
  <Accordion title="list_library">
    List placeable media for one scope. Items added through the API include a `sourceId` you can pass straight to `add_overlay`, `add_layout`, `add_sound_effect` or `upload_clip` — images included, alongside their hosted `url`. Items added in the editor have no source and expose only a `url`, so they can't be placed through the API. Media still being generated is omitted.

    **Parameters:**

    * `scope` (required): `private` (only you), `workspace` (shared with the workspace), or `default` (Tella's curated sound effect catalog)
    * `type` (optional): Only return `image`, `video`, `sound-effect`, `music`, or `lut` items
    * `cursor` (optional): Cursor from a previous response — keep paging while `cursor` is present
    * `limit` (optional): Items per page (1-60, default 24). A target rather than an exact count: a page is read before unlistable items are filtered out, so a response may hold somewhat more. Page until `cursor` is absent rather than counting items.

    A `workspace` item's `sourceId` works for every member of the workspace, not just whoever uploaded it.

    `scope: "default"` returns Tella's curated sound effects — the same ones the editor's sound effects panel shows. A preset has no source until it's placed, so those items carry a `presetId` for `add_sound_effect` instead of a `sourceId`, plus a `category` for grouping and a publicly fetchable `url` for auditioning the audio. The catalog is fixed, so it comes back as a single page and never sets a `cursor`. It holds sound effects only: asking for another `type` is an error, and Tella's default backgrounds are listed by `list_backgrounds` instead, since they're placed as a background rather than as a source.
  </Accordion>

  <Accordion title="add_library_item">
    Save an uploaded source to the library. Call `create_source` first, `PUT` the bytes to the returned `uploadUrl`, then pass the `sourceId` here.

    **Parameters:**

    * `sourceId` (required): Source ID from `create_source`, already uploaded
    * `name` (optional): Display name shown in the library — defaults to the item's type
    * `scope` (optional): `private` (default) or `workspace` to share it with everyone in the workspace — `workspace` requires an owner or member role
    * `type` (optional): Expected item type — the type is taken from the source's own kind, and supplying a value that disagrees is an error
  </Accordion>

  <Accordion title="remove_library_item">
    Remove an item from the library. This removes the library entry only — clips already using the underlying source keep working.

    **Parameters:**

    * `id` (required): Library item ID from `list_library`
    * `scope` (required): The library the item lives in — `private` or `workspace`
  </Accordion>
</AccordionGroup>

### Backgrounds

Use Tella's background catalog to choose from your personal uploads, workspace uploads, and Tella's default image and animated backgrounds. Pass an item's returned `background` object directly to `update_clip`.

<AccordionGroup>
  <Accordion title="list_backgrounds">
    List available backgrounds in named categories. Each item includes a descriptive `name`, a `thumbnailUrl` for previewing, and a `background` object for applying to a clip. Built-in names, such as `Red Horizon` or `Plum Horizon`, match the names shown when you hover over backgrounds in the editor.

    **Parameters:**

    * `scope` (optional): Filter backgrounds by `personal`, `workspace`, or `default`
    * `categoryId` (optional): Filter to a returned category, such as `personal`, `workspace`, `default:tella`, `default:macos`, or `default:animated`

    For image and animated backgrounds, send the returned object unchanged. Tella accepts catalog URLs only when they exactly match an item visible to your authenticated account.
  </Accordion>
</AccordionGroup>

### Chapters

Chapter timestamps use seconds on the final video timeline. Chapter IDs are not stable, so chapter updates always replace the complete list rather than targeting individual chapters.

<AccordionGroup>
  <Accordion title="get_chapters">
    Get every chapter on a video, ordered by timestamp.

    **Parameters:**

    * `videoId` (required): Video ID
  </Accordion>

  <Accordion title="set_chapters">
    Replace every chapter on a video. Timestamps must be non-negative, ascending, and within the video duration. Pass an empty `chapters` array to clear all chapters.

    **Parameters:**

    * `videoId` (required): Video ID
    * `chapters` (required): Complete replacement array of `{timestampSeconds, title, description}` objects
  </Accordion>
</AccordionGroup>

### Clips

A clip is a section of a video — Tella videos are made up of one or more clips. Each clip has its own cuts, layouts, transcript, and editing tools.

<Note>
  **Every timestamp is on the clip's playback timeline** — the video as watched, cuts applied, the same timeline as `get_transcript` and thumbnails. No conversions needed. The one exception is stored cut *definitions* (`get_clip`'s `cuts` / `update_clip`'s `cuts`), which describe removed ranges of the raw recording; cuts are always undoable by replacing them with `[]`.
</Note>

<AccordionGroup>
  <Accordion title="upload_clip">
    Add a new clip to a video from an uploaded source. Call `create_source` first, `PUT` the bytes to the returned `uploadUrl`, then pass the `sourceId` here.

    **Parameters:**

    * `videoId` (required): Video ID
    * `sourceId` (required): Source ID returned by `create_source`
    * `name` (optional): Clip name. Defaults to the next `Clip N`.
  </Accordion>

  <Accordion title="list_clips">
    List clips in a video, ordered by their position.

    **Parameters:**

    * `videoId` (required): Video ID
  </Accordion>

  <Accordion title="get_clip">
    Get a single clip's details.

    **Parameters:**

    * `videoId` (required): Video ID
    * `clipId` (required): Clip ID
  </Accordion>

  <Accordion title="update_clip">
    Update a clip's name, ordering, cuts, background, transition, Studio Sound opt-out, audio volumes, or animated cursor.

    **Parameters:**

    * `videoId` (required): Video ID
    * `clipId` (required): Clip ID
    * `name` (optional): New clip name
    * `order` (optional): New position within the video
    * `cuts` (optional): Replaces the clip's full cut set. Each cut is `{startTimeMs, durationMs}` in ms of the raw recording (the playback timeline you'd get after clearing all cuts). Pass `[]` to clear all cuts. To cut what you currently see, use `cut_clip` instead.
    * `background` (optional): Background `{type, color?, sourceId?, imageUrl?, videoUrl?, videoDurationSeconds?, gradientColor1?, gradientColor2?, gradientAngle?}`. `type` is one of `solid`, `image`, `video`, `gradient`. For your own image or video, pass a `sourceId` from `create_source` (`kind: "image"` or `kind: "video"`). To use a catalog background, pass the exact `background` object returned by `list_backgrounds`; arbitrary image and video URLs are rejected.
    * `transition` (optional): How this clip enters from the previous clip — `smooth`, `hard_cut`, or `default`. Use `default` to remove the clip override and follow the video's `defaultClipTransition`. The first clip has nothing to transition from.
    * `studioSound` (optional): Per-clip Studio Sound opt-out. `false` disables enhanced audio for this clip while the video-level switch (`update_video`'s `studioSound`) stays on; `true` re-enables it.
    * `microphoneVolume` (optional): Microphone volume for this clip only, overriding `update_video`'s `microphoneVolume`. 1 is the recorded level, 0 mutes it, 2 doubles it. Pass `null` to clear the override so the clip follows the video again. Errors when the clip has no microphone audio to control.
    * `systemAudioVolume` (optional): System audio (screen or uploaded footage) volume for this clip only, overriding `update_video`'s `systemAudioVolume`. Same range and `null`-to-clear behaviour. Errors when the clip has no such audio to control.
    * `animatedCursor` (optional): Draw an animated cursor from captured mouse data on this clip's screen recording. Errors when the clip has no screen recording.

    Use the volumes to fix a balance in one clip — mic too quiet against loud screen audio, or one clip recorded hotter than the rest. `get_clip` reports each one as a number (this clip overrides it), `null` (it follows the video) or absent (there is nothing to control — no such track, or a recording that carries no audio, like a screen recording made without sharing system audio). It also reports the clip's `transition`, plus `animatedCursor` when the clip has a screen recording.
  </Accordion>

  <Accordion title="delete_clip">
    Remove a clip from its video.

    **Parameters:**

    * `videoId` (required): Video ID
    * `clipId` (required): Clip ID
  </Accordion>

  <Accordion title="duplicate_clip">
    Duplicate a clip. The copy is inserted right after the original by default.

    **Parameters:**

    * `videoId` (required): Video ID
    * `clipId` (required): Clip ID to duplicate
    * `name` (optional): Name for the new clip
    * `order` (optional): Position for the new clip
  </Accordion>

  <Accordion title="reorder_clip">
    Move a clip to a new position; other clips shift to stay contiguous.

    **Parameters:**

    * `videoId` (required): Video ID
    * `clipId` (required): Clip ID
    * `order` (required): New 0-based position
  </Accordion>

  <Accordion title="cut_clip">
    Cut one or more time ranges from a clip in a single call. Overlapping or adjacent ranges are merged into the clip's existing cuts. To clear all cuts, call `update_clip` with `cuts: []`.

    **Parameters:**

    * `videoId` (required): Video ID
    * `clipId` (required): Clip ID
    * `cuts` (required): Array of `{fromMs, toMs}` ranges to cut, in ms on the clip's playback timeline (what you currently see and hear — the same timeline as `get_transcript` and `get_silences`). All ranges are resolved against the playback timeline as it is when the call starts, so send every range in one call instead of issuing many `cut_clip` calls.
  </Accordion>

  <Accordion title="cut_clip_by_transcript">
    Cut one or more ranges from a clip by referencing word indices in the transcript. The server resolves each word's exact start/end ms — no padding is applied. Use `get_transcript` to look up word indices.

    **Parameters:**

    * `videoId` (required): Video ID
    * `clipId` (required): Clip ID
    * `wordRanges` (required): Array of `{fromWordIndex, toWordIndex}` ranges. Both indices are inclusive and come from the clip's transcript (indices are stable — already-cut words are simply absent).
  </Accordion>

  <Accordion title="get_silences">
    Detect silent ranges in the clip's audio, in ms on the clip's playback timeline (cuts applied) — pass them directly to `cut_clip`. Silences already removed by cuts are not reported.

    **Parameters:**

    * `videoId` (required): Video ID
    * `clipId` (required): Clip ID
    * `minDurationMs` (optional): Minimum silence length to report, in ms. Defaults to 200.
  </Accordion>

  <Accordion title="remove_fillers">
    Auto-detect and cut filler words ("um", "uh", etc.) from the clip's transcript.

    **Parameters:**

    * `videoId` (required): Video ID
    * `clipId` (required): Clip ID
  </Accordion>

  <Accordion title="remove_silences">
    Auto-detect and cut silent pauses from the clip's audio, like the editor's Remove silences tool.

    **Parameters:**

    * `videoId` (required): Video ID
    * `clipId` (required): Clip ID
    * `mode` (optional): How aggressively to remove silences — `natural` cuts pauses longer than 800ms, `fast` longer than 500ms, `faster` longer than 300ms. Defaults to `natural`.
  </Accordion>

  <Accordion title="list_sources">
    List the underlying recordings (camera, screen, mic) the clip was cut from, each with the volume it plays at in this clip: `volume` is the clip's own override (`null` when it inherits) and `effectiveVolume` is what actually plays. Read these to inspect a mix; change it with `update_clip`'s `microphoneVolume`/`systemAudioVolume`.

    **Parameters:**

    * `videoId` (required): Video ID
    * `clipId` (required): Clip ID
  </Accordion>

  <Accordion title="get_clip_frame">
    Get a rendered frame from a clip's playback timeline (cuts applied), including the clip's layouts, b-roll media, zooms, and masks. For `jpg`, `png`, or `webp`, returns inline image content the model can see, plus a signed URL. For `gif`, returns the signed URL only (vision models don't read animation, so the bytes aren't inlined).

    **Parameters:**

    * `videoId` (required): Video ID
    * `clipId` (required): Clip ID
    * `format` (optional): `jpg` (default), `png`, `webp`, or `gif`
    * `startTimeMs` (optional): Frame offset in ms on the clip's playback timeline, cuts applied (default 0)
    * `durationMs` (optional): Duration in ms when `format` is `gif`
    * `width` (optional): Output width in pixels (default 320). The frame keeps the video's aspect ratio.
    * `height` (optional): Output height in pixels. Derived from the video's aspect ratio when omitted.
    * `download` (optional): Suggest a download disposition on the signed URL

    While the video is still uploading or converting, the tool returns a result with `code: "thumbnail_not_ready"` and `status: "processing"` instead of an image — retry once the video finishes processing. Other upstream failures return `code: "thumbnail_fetch_failed"` with a signed URL to fetch manually.
  </Accordion>

  <Accordion title="get_clip_preview">
    Get an MP4 preview from a clip's rendered playback timeline. It returns a signed URL rather than inline video content.

    **Parameters:**

    * `videoId` (required): Video ID
    * `clipId` (required): Clip ID
    * `startTimeMs` (optional): Preview offset in ms on the clip's playback timeline, cuts applied (default 0)
    * `durationMs` (optional): Preview duration in ms (default 5000, range 500–30000)
    * `fps` (optional): `1`, `2`, `5`, `10`, or `30` (default 30)
    * `width` / `height` (optional): Output dimensions
    * `download` (optional): Suggest a download disposition on the signed URL
  </Accordion>

  <Accordion title="get_video_frame">
    Get a rendered frame from an entire video's playback timeline. It returns the same processing results and accepts the same frame format and sizing options as `get_clip_frame`.

    **Parameters:**

    * `videoId` (required): Video ID
    * `format` (optional): `jpg` (default), `png`, `webp`, or `gif`
    * `startTimeMs` (optional): Frame offset in ms from the video's playback start (cumulative across clips, cuts applied)
    * `durationMs` (optional): Duration in ms when `format` is `gif`
    * `width` / `height` (optional): Output dimensions
  </Accordion>

  <Accordion title="get_video_preview">
    Get an MP4 preview from an entire video's rendered playback timeline. It returns a signed URL rather than inline video content.

    **Parameters:**

    * `videoId` (required): Video ID
    * `startTimeMs` (optional): Preview offset in ms from the video's playback start (cumulative across clips, cuts applied)
    * `durationMs` (optional): Preview duration in ms (default 5000, range 500–30000)
    * `fps` (optional): `1`, `2`, `5`, `10`, or `30` (default 30)
    * `width` / `height` (optional): Output dimensions
  </Accordion>

  <Accordion title="get_storyboard">
    Get a fixed 4×4 WebP storyboard whose 16 tiles are sampled evenly across the requested window (`durationMs`/16 apart; every 5 seconds for the default 80s window). It returns inline WebP image content the model can inspect, plus JSON with the signed `url`, `columns`, `rows`, and `intervalMs` — tile `i` (row-major) shows the frame at `startTimeMs + i * intervalMs`. Pass `videoId` alone for the full story, `videoId` with `clipId` for a rendered clip/scene, or `sourceId` alone for a streaming upload.

    Storyboards for videos and their clips are available outside your workspace when the video has an ungated public link or appears in a public or embed-only playlist.

    **Parameters:**

    * `videoId` (required for a story or clip): Video/story ID
    * `clipId` (optional): Clip/scene ID; requires `videoId`
    * `sourceId` (required for a streaming upload): Source ID; cannot be combined with `videoId` or `clipId`
    * `startTimeMs` (optional): Storyboard window start in ms on the selected target's playback timeline (default 0).
    * `durationMs` (optional): Window duration in ms (default 80,000ms). Pass the target's full duration to sample the whole video end to end.

    Tile count, dimensions, and format are fixed; the sampling interval follows from `durationMs`.
  </Accordion>

  <Accordion title="set_video_thumbnail">
    Set a video's thumbnail. Two modes, mutually exclusive:

    * **Uploaded image**: call `create_source` with `kind: "image"`, HTTP PUT the image bytes to the returned `uploadUrl`, then pass the `sourceId` here.
    * **Frame from the video**: pass `inpointMs`, a time on the video's playback timeline (cuts applied, cumulative across clips). Inspect candidate frames first with `get_video_frame`, passing the same value as `startTimeMs`.

    Setting one mode clears the other. A picked frame leaves `customThumbnailURL` null — verify it through `thumbnailInpointMs` in the video's settings from `get_video`.

    **Parameters:**

    * `videoId` (required): Video ID
    * `sourceId` (optional): Uploaded image source ID
    * `inpointMs` (optional): Thumbnail frame time in ms
  </Accordion>

  <Accordion title="remove_video_thumbnail">
    Remove a video's custom thumbnail (uploaded image or picked frame) and revert to the default auto-generated thumbnail.

    **Parameters:**

    * `videoId` (required): Video ID
  </Accordion>

  <Accordion title="get_source_thumbnail">
    Get a thumbnail of a specific source recording. For `jpg`, `png`, or `webp`, returns inline image content plus a signed URL; for `gif` or `mp4`, returns the signed URL only.

    **Parameters:**

    * `videoId` (required): Video ID
    * `clipId` (required): Clip ID
    * `sourceId` (required): Source recording ID
    * `format` (optional): `jpg`, `png`, `webp`, `gif`, or `mp4`
    * `startTimeMs` (optional): Frame offset from the source's start
    * `durationMs` (optional): Duration of the animated preview (gif/mp4 only)
    * `width` / `height` (optional): Output dimensions
  </Accordion>

  <Accordion title="get_source_waveform">
    Get the waveform data for a source recording's audio track.

    **Parameters:**

    * `videoId` (required): Video ID
    * `clipId` (required): Clip ID
    * `sourceId` (required): Source recording ID
  </Accordion>

  <Accordion title="get_transcript">
    Transcript for the clip (cuts applied — what the viewer hears). Word indices are stable identifiers for `cut_clip_by_transcript`; they don't shift when cuts change. To see words that were cut out, clear the cuts first (`update_clip` with `cuts: []`) — cuts are always undoable.

    **Parameters:**

    * `videoId` (required): Video ID
    * `clipId` (required): Clip ID
  </Accordion>

  <Accordion title="update_transcript_words">
    Fix what the transcript says. Each edit addresses one word by its `index` from `get_transcript` and sets either `text` (the corrected wording, which also unhides the word) or `hidden` (whether the word shows up in captions and subtitles) — never both. Corrections apply to the transcript, captions and subtitles together; the audio and the clip's timing are untouched, so use `cut_clip_by_transcript` to actually remove spoken words. Send every correction for a clip in one call, at most one edit per word and at most 100 words. Hiding and showing a word leaves its wording alone, so the two can be combined in any order. Returns the edited words in their new state.

    A batch is applied atomically, so a call never changes only some of its words. An error does not by itself mean nothing changed — the words can land and a later step still fail — so treat the outcome as either fully applied or not applied at all. Every edit assigns a word outright, so re-sending the identical call is safe and settles it.

    **Parameters:**

    * `videoId` (required): Video ID
    * `clipId` (required): Clip ID
    * `words` (required): Array of `{index, text}` or `{index, hidden}` edits, at most 100. Indices come from `get_transcript`; a word that is currently cut out of the clip can't be edited.
  </Accordion>
</AccordionGroup>

### Layouts

A layout decides how a clip's camera and screen layers are composed at a given time. Apply a layout to the whole clip (no `startTimeMs`/`durationMs`) or to a specific time range. Times are in ms on the clip's playback timeline (cuts applied). Read the clip first to see its `layoutSceneType` — that determines which `kind` values are valid.

The `layout` field is a structured object discriminated by `kind`:

| `kind`          | Valid scene types               | Variant fields                                                                                                                                                                                                                                                                                                                                     |
| --------------- | ------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `fullscreen`    | `cameraSubject`, `basicSubject` | `style: regular \| stretch` (camera-subject) or `screenFit: cover \| letterbox` (basic-subject)                                                                                                                                                                                                                                                    |
| `middle`        | `cameraSubject`, `basicSubject` | `shape` (camera-subject)                                                                                                                                                                                                                                                                                                                           |
| `side-by-side`  | `combi` (all ratios)            | Landscape: `position: left \| right`, `style: regular \| even \| overlap`, `size` (when `style=overlap`). Portrait and square: `position: top \| bottom` (camera half), `style: even` only. `even` fills each half edge to edge and **crops the screen** to that half (no letterbox option); `regular` and `overlap` scale the whole screen to fit |
| `tv-presenter`  | `combi` (landscape)             | `position: left \| right`, `style: regular \| full \| overlap`                                                                                                                                                                                                                                                                                     |
| `camera-bubble` | `combi` (all ratios)            | `position` (9-way), `shape: circle \| square \| landscape \| portrait`, `size: S \| M \| L`, optional `style: regular \| full`, optional `screenFit` (when `style=full`)                                                                                                                                                                           |
| `camera-only`   | `combi` (all ratios)            | `style: fullscreen \| middle`, `punchIn` (when `style=fullscreen`), `shape` (when `style=middle`)                                                                                                                                                                                                                                                  |
| `screen-only`   | `combi` (all ratios)            | `style: fullscreen \| middle`, `screenFit` (when `style=fullscreen`)                                                                                                                                                                                                                                                                               |

<AccordionGroup>
  <Accordion title="list_saved_layouts">
    List your saved Favorite layouts. Each result includes an ID, name, scene type, and whether it is a preset or custom layout. Custom layouts also report the canvas ratio they require.

    Use the returned ID with `apply_saved_layout`.
  </Accordion>

  <Accordion title="apply_saved_layout">
    Apply one of your saved Favorite layouts to a clip. Omit the time range to set the clip-spanning base layout, or provide both `startTimeMs` and `durationMs` to apply it to part of the clip.

    Saved layouts must match the clip's scene type. Custom layouts must also match the video's canvas ratio.

    **Parameters:**

    * `videoId` (required): Video ID
    * `clipId` (required): Clip ID
    * `savedLayoutId` (required): Saved layout ID from `list_saved_layouts`
    * `startTimeMs` (optional): Start time in ms on the clip's playback timeline (cuts applied)
    * `durationMs` (optional): Duration in ms. Minimum 200ms.
  </Accordion>

  <Accordion title="list_layouts">
    List the layouts on a clip, including the synthetic base layout (the layout that spans the whole clip).

    **Parameters:**

    * `videoId` (required): Video ID
    * `clipId` (required): Clip ID
  </Accordion>

  <Accordion title="add_layout">
    Add a layout to a clip. Pass `startTimeMs` + `durationMs` for a time range, or omit both for a clip-spanning layout. To add b-roll, give a time range and set `media` — you can omit `layout` and the server applies a full-frame b-roll layout suited to the clip automatically (screen-only for combi clips, fullscreen for basic/camera-subject clips). To use a specific layout instead, pass `layout` with a `kind` valid for the clip's scene type (see the table above).

    **Parameters:**

    * `videoId` (required): Video ID
    * `clipId` (required): Clip ID
    * `layout` (optional): Structured layout object (see table above). Omit it to apply the default full-frame b-roll layout for the clip's scene type.
    * `startTimeMs` (optional): Start time in ms on the clip's playback timeline (cuts applied)
    * `durationMs` (optional): Duration in ms. Minimum 200ms.
    * `transitionStyle` (optional): Transition into the layout — `spring` or `hardCut`. Only valid on time-ranged layouts. When omitted, the user's saved layout intro transition is used; the saved outro transition is applied when the following layout begins or resumes.
    * `media` (optional): B-roll content displayed during the layout. Only valid on time-ranged layouts. Either:

      * `{type: "image", sourceId}` for an image, or
      * `{type: "video", sourceId}` for a video.

      In both cases `sourceId` comes from `create_source` (`kind: "image"` or `kind: "video"`) after you upload the bytes.

      Add an optional `slot` to choose which slot the media fills: `screen` (the main subject frame — the default) or `camera` (the bubble/presentation slot, a media bubble shown over the recording behind it). Each slot needs a layout that renders it: the `screen` slot (default) requires a layout that shows the screen frame — not `camera-only` or any `*-camera-only-*` variant — and the `camera` slot requires a layout that renders the camera (e.g. `camera-bubble`, `side-by-side`, `tv-presenter`). Pointing media at a slot the layout doesn't show is rejected. One call fills one slot; a section can hold media in both slots by adding to one slot here and the other with `update_layout`.

    Example:

    ```json theme={null}
    {
      "videoId": "vid_…",
      "clipId": "cl_…",
      "layout": {"kind": "side-by-side", "position": "left", "style": "regular"},
      "startTimeMs": 5000,
      "durationMs": 4000
    }
    ```
  </Accordion>

  <Accordion title="update_layout">
    Update a layout on a clip. Only provided fields change.

    **Parameters:**

    * `videoId` (required): Video ID
    * `clipId` (required): Clip ID
    * `layoutId` (required): Layout ID (use `base` for the clip-spanning layout)
    * `layout` (optional): New structured layout
    * `startTimeMs` (optional): New start time in ms on the clip's playback timeline (cuts applied)
    * `durationMs` (optional): New duration in ms. Minimum 200ms.
    * `transitionStyle` (optional): `spring` or `hardCut`. Rejected on the base layout.
    * `media` (optional): Set the layout's B-roll content for one slot. Rejected on the base layout. Same shape as `add_layout`'s `media`, including the optional `slot` field. Additive per slot: media in the other slot is preserved, and media already in the targeted slot is replaced.
  </Accordion>

  <Accordion title="remove_layout">
    Remove a non-base layout from a clip. Use `update_layout` to change the base layout.

    **Parameters:**

    * `videoId` (required): Video ID
    * `clipId` (required): Clip ID
    * `layoutId` (required): Layout ID
  </Accordion>

  <Accordion title="generate_auto_layouts">
    Let AI watch the clip and lay it out — the same as the editor's "Auto layouts". The AI picks an editing style (or follows `style`), sets the clip's base layout, and adds time-ranged layout changes. Generation watches the actual video, so this can take on the order of a minute for longer clips.

    <Warning>
      This replaces the clip's existing layouts with the generated ones.
    </Warning>

    **Parameters:**

    * `videoId` (required): Video ID
    * `clipId` (required): Clip ID
    * `style` (optional): Editing style guiding the AI's layout choices — one of `product-demo-portrait`, `product-demo-round`, `product-demo-square`, `product-demo-wide`, `presentation-tv-show`, `presentation-portrait`, `tutorial-round`, `tutorial-square`, `intro`, `outro`, `intro-and-outro`. Omit to let the AI pick one based on the clip's content.
    * `instructions` (optional): Free-form guidance for the AI, e.g. "keep the camera visible the whole time" or "punch in whenever a menu is opened".
  </Accordion>
</AccordionGroup>

### Cropping

Detect the visible content at a selected frame and apply the recommended crop to a clip's screen recording. Tella adjusts existing masks and custom-layout geometry to fit the crop.

<AccordionGroup>
  <Accordion title="auto_crop">
    Automatically crop a clip's screen recording based on the content visible at a selected frame. The result includes the applied crop, confidence, detected aspect ratio, and the resolved source frame.

    **Parameters:**

    * `videoId` (required): Video ID
    * `clipId` (required): Clip ID
    * `inpointMs` (optional): Frame time in ms on the clip's playback timeline, with cuts applied. Defaults to 0.
  </Accordion>
</AccordionGroup>

### Background Music

Set one video-wide audio track that loops over the whole video and is included in exports. This is separate from per-clip sound effects. Volume ranges from 0 to 1 and defaults to 0.2.

<AccordionGroup>
  <Accordion title="set_background_music">
    Set or replace the video's background music track. Call `create_source` first (`kind: "audio"` with the track's duration), `PUT` the audio bytes to the returned `uploadUrl`, then pass the `sourceId` here.

    **Parameters:**

    * `videoId` (required): Video ID
    * `sourceId` (required): Audio source ID from `create_source` (`kind: "audio"`)
    * `volume` (optional): Volume from 0 to 1 (default 0.2)
    * `name` (optional): Display name for the track
  </Accordion>

  <Accordion title="remove_background_music">
    Remove the video's background music track.

    **Parameters:**

    * `videoId` (required): Video ID
  </Accordion>
</AccordionGroup>

### Zooms

Zoom into a specific point on the clip's screen layer for a time range (the camera is unaffected). Use `manualZoom` for a fixed focus point or `trackingZoom` to follow the cursor in the screen recording. Times are in ms on the clip's playback timeline (cuts applied).

<AccordionGroup>
  <Accordion title="list_zooms">
    List zooms on a clip.

    **Parameters:**

    * `videoId` (required): Video ID
    * `clipId` (required): Clip ID
  </Accordion>

  <Accordion title="add_zoom">
    Add a zoom to a clip.

    **Parameters:**

    * `videoId` (required): Video ID
    * `clipId` (required): Clip ID
    * `type` (required): `manualZoom` or `trackingZoom`
    * `startTimeMs` (required): Start time in ms on the clip's playback timeline (cuts applied)
    * `durationMs` (required): Duration in ms
    * `focusPoint`: Required for `manualZoom` (rejected if missing); ignored for `trackingZoom`. Percentages — `{xPct, yPct}` (0-100).
    * `scale` (required): Magnification factor (1 = no zoom, 3.5 = max). A zoom without a scale cannot be rendered.
  </Accordion>

  <Accordion title="update_zoom">
    Update an existing zoom. Only provided fields change.

    **Parameters:**

    * `videoId` (required): Video ID
    * `clipId` (required): Clip ID
    * `zoomId` (required): Zoom ID
    * `type` (optional): `manualZoom` or `trackingZoom`
    * `startTimeMs` (optional): New start time in ms on the clip's playback timeline (cuts applied)
    * `durationMs` (optional): New duration
    * `focusPoint` (optional): New focus point
    * `scale` (optional): New magnification
  </Accordion>

  <Accordion title="remove_zoom">
    Remove a zoom from a clip.

    **Parameters:**

    * `videoId` (required): Video ID
    * `clipId` (required): Clip ID
    * `zoomId` (required): Zoom ID
  </Accordion>

  <Accordion title="generate_auto_zooms">
    Automatically generate tracking zooms from the mouse clicks in the clip's screen recording — the same as the editor's "Generate zooms". Every click opens a zoom window; nearby windows are merged. Requires the clip to contain a screen recording; returns an empty list when it has no usable mouse clicks.

    <Warning>
      By default this removes the clip's existing tracking zooms first, so repeated calls regenerate instead of stacking. Pass `replaceExisting: false` to keep them. Manual zooms are never touched.
    </Warning>

    **Parameters:**

    * `videoId` (required): Video ID
    * `clipId` (required): Clip ID
    * `intensity` (optional): How aggressively to zoom — `slow`, `medium` (default), or `fast`. `slow` opens fewer, longer windows; `fast` opens shorter, tighter ones at a higher scale.
    * `scale` (optional): Override the magnification factor (1 = no zoom, 3.5 = max). Defaults to the intensity preset's scale (1.5 for slow/medium, 2 for fast).
    * `replaceExisting` (optional): Defaults to `true` — existing tracking zooms are removed first. Pass `false` to keep them.
  </Accordion>
</AccordionGroup>

### Mouse events

The cursor path and clicks recorded with the clip's screen recording, mapped onto the clip's playback timeline (cuts applied). Positions are percentages of the screen dimensions (0-100) — the same coordinate space as zoom focus points, so an event's position can be used directly as a `focusPoint`.

<AccordionGroup>
  <Accordion title="get_mouse_events">
    Get the mouse events from the clip's screen recording. Move events are sampled (clicks are always kept); events during cut-out footage are dropped. Returns an empty list when the recording has no mouse data (camera-only clips, uploads, older recorder versions).

    **Parameters:**

    * `videoId` (required): Video ID
    * `clipId` (required): Clip ID
    * `intervalMs` (optional): Sampling interval for move events in ms (default 100). Pass 0 for every recorded event — can be tens of thousands on long recordings.
    * `types` (optional): Event kinds to return — `clicks`, `moves`. Default: both. Use `["clicks"]` for click positions only.
  </Accordion>
</AccordionGroup>

### Blurs and highlights

Mask a rectangular region of the clip's screen layer to either blur it (hide sensitive info) or highlight it (draw attention). Both share the same shape: a rectangle defined by a top-left `point` and `dimensions`, both in percentages. Times are in ms on the clip's playback timeline (cuts applied).

<AccordionGroup>
  <Accordion title="list_blurs">
    List blur masks on a clip.

    **Parameters:**

    * `videoId` (required): Video ID
    * `clipId` (required): Clip ID
  </Accordion>

  <Accordion title="add_blur">
    Add a blur mask to a clip.

    **Parameters:**

    * `videoId` (required): Video ID
    * `clipId` (required): Clip ID
    * `startTimeMs` (required): Start time in ms on the clip's playback timeline (cuts applied)
    * `durationMs` (required): Duration in ms
    * `point` (required): Top-left corner — `{xPct, yPct}` (0-100)
    * `dimensions` (required): Rectangle size — `{widthPct, heightPct}` (0-100)
  </Accordion>

  <Accordion title="update_blur">
    Update an existing blur.

    **Parameters:**

    * `videoId` (required): Video ID
    * `clipId` (required): Clip ID
    * `maskId` (required): Mask ID
    * `startTimeMs` (optional): New start time in ms on the clip's playback timeline (cuts applied)
    * `durationMs` (optional): New duration
    * `point` (optional): New top-left
    * `dimensions` (optional): New size
  </Accordion>

  <Accordion title="remove_blur">
    Remove a blur from a clip.

    **Parameters:**

    * `videoId` (required): Video ID
    * `clipId` (required): Clip ID
    * `maskId` (required): Mask ID
  </Accordion>

  <Accordion title="list_highlights">
    List highlight masks on a clip.

    **Parameters:**

    * `videoId` (required): Video ID
    * `clipId` (required): Clip ID
  </Accordion>

  <Accordion title="add_highlight">
    Add a highlight mask to a clip.

    **Parameters:**

    * `videoId` (required): Video ID
    * `clipId` (required): Clip ID
    * `startTimeMs` (required): Start time in ms on the clip's playback timeline (cuts applied)
    * `durationMs` (required): Duration in ms
    * `point` (required): Top-left corner — `{xPct, yPct}` (0-100)
    * `dimensions` (required): Rectangle size — `{widthPct, heightPct}` (0-100)
  </Accordion>

  <Accordion title="update_highlight">
    Update an existing highlight.

    **Parameters:**

    * `videoId` (required): Video ID
    * `clipId` (required): Clip ID
    * `maskId` (required): Mask ID
    * `startTimeMs` (optional): New start time in ms on the clip's playback timeline (cuts applied)
    * `durationMs` (optional): New duration
    * `point` (optional): New top-left
    * `dimensions` (optional): New size
  </Accordion>

  <Accordion title="remove_highlight">
    Remove a highlight from a clip.

    **Parameters:**

    * `videoId` (required): Video ID
    * `clipId` (required): Clip ID
    * `maskId` (required): Mask ID
  </Accordion>
</AccordionGroup>

### Overlays

Place an image or video on top of a clip for a time range. Both reference a `sourceId` from `create_source` (`kind: "image"` or `kind: "video"` — upload the bytes first); the overlay type follows the source's kind. Position uses a percentage `point` (so it survives ratio changes) and a pixel `dimensions` box (so the shape never distorts). New overlays start with a hard cut; use `update_overlay` to make them fade in and out.

For text, use [text overlays](#text-overlays).

<Note>
  `startTimeMs` and `durationMs` are milliseconds on the clip's **playback timeline** (with cuts applied) — the same timeline as the cut transcript. A start at or past the end of the clip is rejected with a `400`.
</Note>

<AccordionGroup>
  <Accordion title="list_overlays">
    List the image and video overlays on a clip.

    **Parameters:**

    * `videoId` (required): Video ID
    * `clipId` (required): Clip ID
  </Accordion>

  <Accordion title="add_overlay">
    Add an image or video overlay on top of a clip. Call `create_source` first (`kind: "image"` or `kind: "video"`), `PUT` the bytes, then pass the returned `sourceId` — the overlay type follows the source's kind. When `point`/`dimensions` are omitted, a centered box is computed from the source.

    **Parameters:**

    * `videoId` (required): Video ID
    * `clipId` (required): Clip ID
    * `startTimeMs` (required): Start time in ms on the clip playback timeline (with cuts applied), the same timeline as the cut transcript
    * `durationMs` (required): Duration in ms
    * `sourceId` (required): Source ID from `create_source`
    * `name` (optional): Overlay name
    * `point` (optional): Top-left corner — `{xPct, yPct}` (0-100), as a percentage of the video canvas
    * `dimensions` (optional): Overlay size in artboard pixels — `{width, height}`, both greater than 0
  </Accordion>

  <Accordion title="update_overlay">
    Update an existing overlay. Only provided fields change.

    **Parameters:**

    * `videoId` (required): Video ID
    * `clipId` (required): Clip ID
    * `overlayId` (required): Overlay ID
    * `startTimeMs` (optional): New start time in ms on the clip playback timeline (with cuts applied)
    * `durationMs` (optional): New duration in ms
    * `name` (optional): Overlay name
    * `point` (optional): New top-left — `{xPct, yPct}` (0-100)
    * `dimensions` (optional): New size in artboard pixels — `{width, height}`, both greater than 0
    * `transition` (optional): Intro and outro animation — `smooth` fades the overlay in and out, while `hard_cut` makes it appear and disappear instantly.

    `list_overlays` and `update_overlay` return the current `transition` for every overlay.
  </Accordion>

  <Accordion title="remove_overlay">
    Remove an overlay from a clip.

    **Parameters:**

    * `videoId` (required): Video ID
    * `clipId` (required): Clip ID
    * `overlayId` (required): Overlay ID
  </Accordion>
</AccordionGroup>

### Text overlays

Put text on top of a clip for a time range — a title, callout, lower third or label. Nothing needs uploading: pass the copy directly. Position uses a percentage `point` and a pixel `dimensions` box, exactly like image and video overlays, and `fontSize` is in the same artboard pixels as `dimensions` so text keeps its size relative to the frame.

Every styling field has a default taken from the editor, so `text`, `startTimeMs` and `durationMs` are usually all you need: Inter at 500 weight, white, center-aligned, no background, sized to 7.5% of the video's shorter side, in a centered box 60% of the artboard wide and 25% tall. New text overlays start with a hard cut; use `update_text_overlay` to make them fade in and out.

A weight or width outside the chosen font's own variable axis range is clamped when the video renders, the same way the editor clamps it.

`fontFamily` must be one of Tella's catalog fonts — the same list the editor's font picker offers, and the only families the renderer bundles: `Archivo`, `Barlow`, `Caveat`, `DM Sans`, `Figtree`, `Inter`, `Lora`, `Merriweather`, `Montserrat`, `Nunito Sans`, `Open Sans`, `Oswald`, `Playfair Display`, `Poppins`, `Raleway`, `Roboto`, `Roboto Flex`, `Roboto Mono`, `Source Sans 3`, `Space Grotesk`. Anything else is rejected with a `400` rather than silently rendering as Inter.

Reading is looser than writing: an overlay made before that catalog can report a different family it still renders with, so `list_text_overlays` may return a family you couldn't set. Updating such an overlay's text or timing works normally — the check only applies when you send `fontFamily` yourself.

<Note>
  `startTimeMs` and `durationMs` are milliseconds on the clip's **playback timeline** (with cuts applied) — the same timeline as the cut transcript. A start at or past the end of the clip is rejected with a `400`.
</Note>

<AccordionGroup>
  <Accordion title="list_text_overlays">
    List the text overlays on a clip. Image and video overlays are listed separately by `list_overlays`.

    **Parameters:**

    * `videoId` (required): Video ID
    * `clipId` (required): Clip ID
  </Accordion>

  <Accordion title="add_text_overlay">
    Add a text overlay on top of a clip.

    **Parameters:**

    * `videoId` (required): Video ID
    * `clipId` (required): Clip ID
    * `text` (required): The text to display
    * `startTimeMs` (required): Start time in ms on the clip playback timeline (with cuts applied), the same timeline as the cut transcript
    * `durationMs` (required): Duration in ms
    * `fontFamily` (optional): One of the catalog fonts listed above. Defaults to Inter
    * `fontSize` (optional): Font size in artboard pixels. Defaults to 7.5% of the video's shorter side
    * `color` (optional): Hex color, `#RRGGBB` or `#RRGGBBAA`. Defaults to white
    * `fontWeight` (optional): Variable-font weight axis — 100 (thin) to 900 (black). Defaults to 500
    * `fontWidth` (optional): Variable-font width axis, as a percentage — 100 is normal, 50 ultra-condensed, 150 extra-expanded. Defaults to 100
    * `textAlign` (optional): Horizontal alignment inside the text box — `left`, `center`, or `right`. Defaults to `center`
    * `background` (optional): Background behind the text, in the same object shape as a clip background — `{ type: "solid", color }`, with `color` as `#RRGGBB` or `#RRGGBBAA`. Defaults to transparent
    * `backgroundShape` (optional): Background shape — `none`, `regular`, or `squircle`. Defaults to `none`
    * `point` (optional): Top-left corner — `{xPct, yPct}` (0-100), as a percentage of the video canvas
    * `dimensions` (optional): Text box size in artboard pixels — `{width, height}`, both greater than 0
  </Accordion>

  <Accordion title="update_text_overlay">
    Update an existing text overlay — its copy, font, text color, background, timing, position, size, or transition. Only provided fields change.

    **Parameters:**

    * `videoId` (required): Video ID
    * `clipId` (required): Clip ID
    * `textOverlayId` (required): Text overlay ID
    * `text` (optional): New text
    * `fontFamily` (optional): New font family, one of the catalog fonts listed above
    * `fontSize` (optional): New font size in artboard pixels
    * `color` (optional): New hex color, `#RRGGBB` or `#RRGGBBAA`
    * `fontWeight` (optional): New weight — 100 (thin) to 900 (black)
    * `fontWidth` (optional): New width axis, as a percentage
    * `textAlign` (optional): New horizontal alignment inside the text box — `left`, `center`, or `right`
    * `background` (optional): New background behind the text — `{ type: "solid", color }`, with `color` as `#RRGGBB` or `#RRGGBBAA`
    * `backgroundShape` (optional): New background shape — `none`, `regular`, or `squircle`
    * `startTimeMs` (optional): New start time in ms on the clip playback timeline (with cuts applied)
    * `durationMs` (optional): New duration in ms
    * `point` (optional): New top-left — `{xPct, yPct}` (0-100)
    * `dimensions` (optional): New size in artboard pixels — `{width, height}`, both greater than 0
    * `transition` (optional): Intro and outro animation — `smooth` fades the text in and out, while `hard_cut` makes it appear and disappear instantly.

    `list_text_overlays` and `update_text_overlay` return the current `transition` for every text overlay.
  </Accordion>

  <Accordion title="remove_text_overlay">
    Remove a text overlay from a clip.

    **Parameters:**

    * `videoId` (required): Video ID
    * `clipId` (required): Clip ID
    * `textOverlayId` (required): Text overlay ID
  </Accordion>
</AccordionGroup>

### Sound effects

Add an audio clip to play over a clip for a time range. Upload the audio with `create_source` first (`kind: "audio"` with the audio's duration), then reference the returned `sourceId`. Upload the audio file as-is — MP3, WAV, M4A, and other common formats are accepted; no need to wrap it in an MP4.

<Note>
  `startTimeMs` and `durationMs` are milliseconds on the clip's **playback timeline** (with cuts applied) — the same timeline as the cut transcript. A start at or past the end of the clip is rejected with a `400`.
</Note>

<AccordionGroup>
  <Accordion title="list_sound_effects">
    List the sound effects on a clip.

    **Parameters:**

    * `videoId` (required): Video ID
    * `clipId` (required): Clip ID
  </Accordion>

  <Accordion title="add_sound_effect">
    Add a sound effect to a clip, from Tella's curated library or from your own audio.

    For a curated effect, call `list_library` with `scope: "default"` and pass the item's `presetId` — there is nothing to upload. For your own audio, pass the `sourceId` of a `private` or `workspace` item from that same tool, or upload a new one: call `create_source` first (`kind: "audio"` with the audio's duration), `PUT` the audio file as-is (MP3, WAV, M4A, …) to the returned `uploadUrl`, then pass the `sourceId` here.

    **Parameters:**

    * `videoId` (required): Video ID
    * `clipId` (required): Clip ID
    * `presetId` (required unless `sourceId` is given): Preset ID of a curated Tella sound effect, from a `default` item in `list_library`
    * `sourceId` (required unless `presetId` is given): Source ID for the audio, from `create_source` or a `private`/`workspace` item in `list_library`
    * `startTimeMs` (required): Start time in ms on the clip playback timeline (with cuts applied), the same timeline as the cut transcript
    * `durationMs` (required): Duration in ms — use the item's `durationMs` to play it in full
    * `name` (optional): Sound effect name
    * `volume` (optional): Playback volume (0 = muted, 1 = original). Defaults to 1.

    Pass exactly one of `presetId` or `sourceId`. Placing a preset copies it into a source owned by your workspace, so the video references its own media.
  </Accordion>

  <Accordion title="update_sound_effect">
    Update an existing sound effect. Only provided fields change.

    **Parameters:**

    * `videoId` (required): Video ID
    * `clipId` (required): Clip ID
    * `soundEffectId` (required): Sound effect ID
    * `startTimeMs` (optional): New start time in ms on the clip playback timeline (with cuts applied)
    * `durationMs` (optional): New duration in ms
    * `name` (optional): Sound effect name
    * `volume` (optional): Playback volume (0 = muted, 1 = original)
  </Accordion>

  <Accordion title="remove_sound_effect">
    Remove a sound effect from a clip.

    **Parameters:**

    * `videoId` (required): Video ID
    * `clipId` (required): Clip ID
    * `soundEffectId` (required): Sound effect ID
  </Accordion>
</AccordionGroup>

## Example prompts

Once connected, you can ask your AI assistant things like:

* "List all my Tella videos"
* "Get the transcript for video xyz"
* "Create a playlist called 'Product Updates' and add my latest 3 videos"
* "Create a 'Customer facing' tag and add it to my demo videos"
* "Show me all videos tagged 'Onboarding'"
* "Make my onboarding video public and enable downloads"
* "Trim the first 5 seconds off the intro clip"
* "Add a side-by-side layout to the demo clip from 10s to 20s with the camera on the left"
* "Add a B-roll image of our product logo at 30s for 4 seconds"
* "Upload this video file as a new clip at the end of my onboarding video"
* "Add this product demo clip as B-roll between 12s and 20s of the intro"
* "Find the silent gaps in my latest clip longer than 1.5 seconds"
* "Remove all the filler words from the keynote clip"
* "Blur the email address in the bottom-left of the screen between 12s and 18s"
* "Zoom into the top-right of the screen at 25s for 3 seconds"
* "Generate zooms for my demo clip wherever I clicked"
* "Auto-layout my tutorial clip and keep the camera visible the whole time"
* "Turn on Studio Sound for my latest video"
* "Add my logo as an overlay in the top-right corner from 5s to 10s"
* "Play this whoosh sound effect at 8s when the transition happens"
* "List my webhook subscriptions"
* "Pause delivery on my webhook endpoint"
* "Update my webhook to only send video.created and export.ready events"

## Troubleshooting

### Authentication issues

If you're having trouble authenticating, try clearing your MCP auth cache:

```bash theme={null}
rm -rf ~/.mcp-auth
```

Then reconnect to trigger a fresh OAuth flow.

### Connection issues

Ensure you're using a compatible MCP client. The server uses HTTP transport.
