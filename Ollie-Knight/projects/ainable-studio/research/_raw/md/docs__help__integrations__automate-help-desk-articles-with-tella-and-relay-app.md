> ## Documentation Index
> Fetch the complete documentation index at: https://www.tella.com/docs/llms.txt
> Use this file to discover all available pages before exploring further.

# Automate help desk articles with Tella and Relay

> How to use Relay to turn Tella recordings into help desk articles automatically.

<iframe src="https://www.tella.tv/video/vid_cmjubkfdo007o04jv8htwa1z2/embed?b=0&title=0&a=1&loop=0&t=0&muted=0&wt=0" width="100%" style={{ aspectRatio: "16/9", border: "none", borderRadius: "8px" }} allow="autoplay; fullscreen" />

In this guide, you’ll learn how to build a Relay app workflow that uses videos recorded with Tella to instantly draft help desk articles. This is the same approach we use at Tella: **when we add a new video to a help center playlist, a workflow uses the video transcript to write a draft help article, creates that draft in Plain, and then notifies a teammate in Slack to review before publishing.**

## What you’ll build

You will create a Relay workflow that:

1. Triggers when a video is added to a Tella playlist

2. Checks whether the playlist is intended for help center content

3. Uses an AI step to write a help article from the video transcript

4. Drafts the article in Plain using Plain's API

5. Sends a Slack message so you can review the draft before it is published

## Step 1: Create the trigger in Relay app

1. Create a new workflow in Relay app.

2. Select an instant trigger.

3. Choose the Tella trigger **video added to playlist**.

This trigger runs every time a video is added to any playlist.

## Step 2: Add a path or filter for help center playlists

Because the trigger fires for every playlist, you’ll want to ensure the workflow only runs for help center videos. In our case, the videos that go on our help center are placed in a playlist containing "Help Center."

Set up a conditional path such as:

* Continue only if the **video playlist name** contains **help center**.

If the playlist name does not contain “help center”, the workflow should stop (or take a different path).

## Step 3: Write the help article with AI using the transcript

1. Add an AI step (we're using GPT 5.2).

2. Provide instructions for the article format and content.

3. Pass the **video transcript** into the AI step so the article is written based on what is said in the video.

In our workflow, we prompt the AI to write a help center article based on the video name and transcript. We also include additional guidance so the output matches what we need for the next step (creating the article via Plain's API).

## Step 4: Draft the article in Plain using Plain's API

1. Add a step that calls Plain’s API.

2. Use the AI output as the content for the help article.

3. Create the article as a **draft** so it can be reviewed before publishing.

This step creates the help article inside Plain automatically, without manual copying and pasting.

## Step 5: Send a Slack notification to review the draft

1. Add a Slack step after the draft is created.

2. Send a message to yourself or your team to let them know a new AI-drafted article is ready for review.

This final step keeps a human in the loop, so you can quickly review and publish the article when it looks good.


## Related topics

- [Automate help center article creation from Tella videos using Zapier](/docs/help/integrations/automate-help-center-article-creation-from-tella-videos-using-zapier.md)
- [How to record system audio (desktop sound) in Tella](/docs/help/troubleshooting/record-system-audio.md)
- [Intercom integration](/docs/help/integrations/intercom-integration.md)
- [Integrations](/docs/help/integrations/overview.md)
- [How to connect Tella and Zapier and create Zaps](/docs/help/integrations/connect-tella-with-zapier.md)
