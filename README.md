# Granthia - Team Memory & Search for Claude Code

**Granthia is a Claude Code plugin that turns your team's Claude Code conversation
history into a searchable, shared knowledge base.** Ask Claude a question and get answers
grounded in everything your team has already figured out - so nobody solves the same
problem twice.

[Website](https://granthia.ai) · [Pricing](https://granthia.ai/pricing) · [Security](https://granthia.ai/security)

## What Granthia does

- **Search your team's Claude Code history from inside Claude** - semantic and keyword
  search over every captured conversation, served to Claude over a remote MCP server.
- **Automatic background sync** - each finished Claude Code session syncs automatically;
  secrets are redacted on your machine before anything is sent.
- **Private by design** - conversations are processed privately and never sent to a
  third-party model, with per-tenant isolation between teams.

## Install

macOS or Linux, in a terminal:

```
curl -fsSL https://granthia.ai/install.sh | bash
```

Windows, in PowerShell:

```
irm https://granthia.ai/install.ps1 | iex
```

Then open a new terminal and run `granthiaai login` once to sign in.

Or install only the plugin, from inside Claude Code. This needs Node.js or the `granthiaai`
command on your machine already:

```
/plugin marketplace add granthiaai/granthiaai-plugins
/plugin install granthiaai-client@granthiaai
```

It works against the hosted service out of the box. See the plugin
[README](./plugins/granthiaai-client/README.md) for sign-in and sync setup.

## How it works

1. **Capture** - the Granthia plugin and CLI sync your Claude Code conversations.
2. **Index** - Granthia makes them searchable with private AI processing.
3. **Search from Claude** - ask questions and get answers from your team's real history.

## Use cases

- **Onboarding** - new engineers ramp on the team's real history, not tribal knowledge.
- **Stop re-solving problems** - the fix a teammate found last quarter is one question away.
- **On-call & incidents** - past incidents and their resolutions, searchable when it counts.

## Updating

The plugin turns on automatic updates for this marketplace, so there is nothing to set up.
Claude Code looks for a new release after the first message of a session, within about ten
minutes, and uses it from the next start.

## Learn more

[granthia.ai](https://granthia.ai) - the AI-conversation knowledge base for software teams.
