> ## Documentation Index
> Fetch the complete documentation index at: https://www.tella.com/docs/llms.txt
> Use this file to discover all available pages before exploring further.

# AI onboarding

> Everything you need to onboard your AI agent to Tella.

If you're working with an AI agent, Tella offers several resources to get it productive in your video library quickly.

## Prerequisite: connect an account

A human must create the Tella account and choose how the agent authenticates:

* **OAuth** (recommended for chat assistants): when the agent's client connects to the MCP server, a browser opens, you sign in to Tella, and you pick a workspace (or your default one is used). Nothing to copy.
* **API key** (for clients that can't open a browser, scripts, and CI): create one under **Settings → API Keys** and pass it as a Bearer token. See [Create and manage API keys](/docs/help/integrations/api-keys).

<Info>
  One connection sees one workspace. OAuth binds the agent to the workspace you chose; an API key belongs to the workspace it was created in. The agent has exactly the signed-in user's permissions: it can read what they can see and edit what they can edit.
</Info>

## Tella MCP Server

MCP is an open protocol that standardizes how applications provide tools and context to LLMs. Tella hosts its MCP server, so most clients can connect with just the URL:

```
https://api.tella.com/mcp
```

The server covers the library and the editor: find videos, read transcripts and timelines, cut clips, add zooms, layouts, B-roll, text and sound, upload new material, and export finished files.

<CardGroup cols={2}>
  <Card title="Add Tella to Claude" icon="plug" href="https://claude.ai/directory/tella">
    One-click install from Claude's connector directory. Select **Connect**, sign in, and authorize your workspace.
  </Card>

  <Card title="MCP Server" icon="microchip-ai" href="/docs/mcp-server">
    Setup for Claude, Claude Code, ChatGPT, Claude Desktop, Cursor, and Codex, plus the full tool reference.
  </Card>
</CardGroup>

Connection trouble (OAuth login loop, `mcp-remote` stuck reconnecting, stale credentials)? See [Tella MCP Server troubleshooting](/docs/help/integrations/mcp-server).

## Tella docs for agents

You can hand your agent current docs in three ways:

1. **Markdown docs**

   Every page has a markdown version. Append `.md` to any URL.

   ```
   Docs for the MCP server: https://www.tella.com/docs/mcp-server.md
   ```

2. **Full llms.txt**

   Give your agent the index, or every page in one file.

   ```
   Index: https://www.tella.com/docs/llms.txt
   Everything: https://www.tella.com/docs/llms-full.txt
   ```

3. **Docs MCP server**

   For structured search over the docs from Cursor, Codex, Claude Code, or any MCP client.

   ```
   https://www.tella.com/docs/mcp
   ```

## Skills for agents

Skills give agents specialized knowledge for a task. Tella has two kinds.

### Official skill

The `tella` skill in [tellahq/skills](https://github.com/tellahq/skills) is maintained by Tella. It drives the MCP server: it teaches the agent how to connect the server if it isn't set up yet, how to inspect a video before editing it, which tool fits which edit, and how to verify the result before reporting back. Install it into Claude Code, Codex, Cursor, or any other [skills-compatible agent](https://agentskills.io):

```bash theme={null}
npx skills add tellahq/skills
```

Once installed, ask for an edit directly:

```
/tella Tighten the pacing of my latest video and make it 9:16 for mobile
```

If your agent doesn't support skills, hand it the [MCP server reference](/docs/mcp-server) as markdown instead: `https://www.tella.com/docs/mcp-server.md`.

### Community skills

The [Skills directory](https://www.tella.com/skills) collects open-source workflows for editing local video files — cutting dead air, adding zooms, finding B-roll, and publishing your latest Tella recording to YouTube. Most are built by Louise de Sadeleer on the Tella team, with community contributions alongside. They run on the files on your machine rather than through the MCP server, so they don't need a Tella account.

<Card title="Browse the Skills directory" icon="wand-magic-sparkles" href="https://www.tella.com/skills" horizontal>
  Install a skill with one command and start editing videos with your agent in minutes.
</Card>

## Example prompts

Once connected, you can ask your agent things like:

* "Find the video where I talk about pricing and cut the part where I misspoke"
* "Add zooms to my demo wherever I clicked, put a title on the first five seconds, then export it in 4K"
* "Blur the email address in the bottom-left of the screen between 12s and 18s"

The [MCP server guide](/docs/mcp-server#example-prompts) has many more.


## Related topics

- [Introduction](/docs/introduction.md)
- [Edit with the transcript](/docs/help/editing/edit-the-transcript-of-a-tella-video.md)
- [Model Context Protocol (MCP)](/docs/mcp-server.md)
- [AI assistant](/docs/help/support/ai-assistant.md)
- [Getting started with Tella](/docs/help/introduction/getting-started.md)
