# granthiaai-client

The Granthia Claude Code plugin: it captures your Claude Code conversation history,
syncs it to the Granthia engine, and adds semantic search over your team's
knowledge base through a remote MCP server.

## What it does

- **Search** (`search_knowledge`, `search_by_keyword`, `list_projects`): a remote
  MCP server. It signs in with the same session as background sync: Claude Code asks
  the bundled `granthiaai` binary for the current sign-in each time it connects, so
  you sign in once for both. The plugin ships no static credentials. The same server
  also answers `whoami`, which names the account your searches are attributed to. It
  is not a search and costs nothing against your search allowance.
- **Background sync**: a Stop hook runs the bundled `granthiaai` binary after each
  Claude session, syncing the finished session to the engine. Secrets are redacted
  on your machine before anything is sent.

## Install (one command + one browser sign-in)

macOS or Linux, in a terminal:

```
curl -fsSL https://granthia.ai/install.sh | bash
```

Windows, in PowerShell:

```
irm https://granthia.ai/install.ps1 | iex
```

The installer adds this plugin to Claude Code and sets up the `granthiaai` command.

Or install only the plugin, from inside Claude Code:

```
/plugin marketplace add granthiaai/granthiaai-plugins
/plugin install granthiaai-client@granthiaai
```

This second way needs Node.js or the `granthiaai` command on your machine already. With
neither, use the installer.

Then:

1. Run **`/granthiaai-client:login`** once, or `granthiaai login` in a new terminal if you
   used the installer (a browser window opens to sign in; add `--headless` for the device
   flow on headless/SSH boxes). This one sign-in covers
   **background sync and search**. Until you do, sync is a no-op and reminds you to log
   in. Claude Code will ask you to approve the command the first time - that is
   expected; see [approval](#this-command-requires-approval-or-a-permission-error) to
   stop being asked.
2. **Restart Claude Code** so search picks up the sign-in. Search connects when a
   session starts, so after signing in, or switching to another account, search uses
   the new sign-in from the next start.

**Searches are metered.** With the plugin signed in, Claude searches your team's
knowledge base on its own when it looks relevant, and each search counts against
your plan's search allowance.

If search cannot use the sign-in (you have not signed in yet, the session expired,
search points at a different engine than sync, or your Claude Code version does not
support it), Claude Code falls back to its own **MCP OAuth** prompt in the browser,
exactly as before.

Background sync's **engine and issuer URLs default to the hosted service**
(`https://search.granthia.ai` and `https://auth.granthia.ai/realms/granthiaai`),
so the steps above work out of the box against production. Override them in
`~/.granthiaai/config.json` only for local development or self-hosting:

```json
{
  "engine_url": "http://localhost:8787",
  "issuer_url": "http://localhost:8080/realms/granthiaai"
}
```

Or set them in the environment without editing the file (an explicit value in
`config.json` takes precedence if both are present):

```
export GRANTHIAAI_ENGINE_URL="http://localhost:8787"
export GRANTHIAAI_ISSUER_URL="http://localhost:8080/realms/granthiaai"
```

### Data residency: how search and sync find your region

Your data is stored in the region you chose at signup, and the client talks to that region
directly. **You do not configure this** - signing in asks the Granthia control
plane where your data lives and points the client at it:

- **Background sync (ingest)** reads the endpoint from `~/.granthiaai/config.json`. It is
  regional the moment you log in.
- **Search (the MCP server)** is connected by Claude Code, not by us. Claude Code expands
  `${GRANTHIAAI_ENGINE_URL}` in this plugin's `.mcp.json` from its **environment**, at
  **startup** - it never reads `config.json`. So login also writes that variable into
  `~/.claude/settings.json`'s `env` block (merging: your other settings are untouched).

Because Claude Code reads that block at startup, **restart Claude Code after your first
login** so search uses your region. Login tells you when this is needed. Until you restart,
a search sent to the wrong region is **refused**, never answered with the wrong data.

If your tenant is ever migrated to another region, background sync notices (the old region
starts refusing it), re-resolves against the control plane, and updates both endpoints
automatically. You will be asked to restart Claude Code once more.

### Overriding the endpoint (dev / self-host)

The **MCP server URL** is derived from the same `GRANTHIAAI_ENGINE_URL` that background
sync uses: Claude Code expands `${GRANTHIAAI_ENGINE_URL:-https://search.granthia.ai}/mcp`
in the plugin's `.mcp.json` (only the trailing `/mcp` is fixed). It **defaults to the
hosted service**, so it works out of the box, and a single override points **both** search
and sync at a local engine:

```
export GRANTHIAAI_ENGINE_URL="http://localhost:8787"
```

This must be an environment variable (Claude Code reads it for `.mcp.json`); the
`engine_url` in `config.json` steers background sync only, not search.

## Updating

The plugin turns on automatic updates for the Granthia marketplace, so there is nothing to set
up. Claude Code looks for a new release after the first message of a session, within about ten
minutes, and uses it from the next start.

To update right away, run `claude plugin marketplace update granthiaai` and then
`claude plugin update granthiaai-client@granthiaai` in a terminal, and restart Claude Code.

## Commands

Run these as slash commands inside Claude Code (they invoke the plugin's bundled binary -
no separate CLI install needed). If you used the installer, `granthiaai login`, `status`, `logout`
and `sync` do the same in a terminal:

- `/granthiaai-client:login` - authorize background sync (a browser window opens to sign
  in; `--headless` uses the device flow; tokens stored at `~/.granthiaai/credentials.json`,
  mode 0600).
- `/granthiaai-client:status` - login state, engine URL, last sync result, and both accounts
  in play: the one background sync uploads as, and the one searches are attributed to.
- `/granthiaai-client:logout` - remove cached credentials.
- `/granthiaai-client:sync` - manual full-scan sync (the Stop hook does this automatically,
  targeted at the finished session).

### "This command requires approval", or a permission error

Each command runs the plugin's **own pinned Node**, by absolute path - not whatever `node`
happens to be on your PATH:

```
"~/.claude/plugins/data/granthiaai-client-granthiaai/runtime/node" \
  "~/.claude/plugins/cache/granthiaai/granthiaai-client/<version>/bin/granthiaai.js" login
```

Each command pre-authorises exactly that call with
`allowed-tools: Bash(${CLAUDE_PLUGIN_DATA}/runtime/node:*)`, so on a current Claude Code you
should not be asked at all. If you are asked, **approve it** - that is the expected first-run
experience, not a fault, and you will rarely see it: `login` is a one-time step, and background
sync never goes through these commands at all (the Stop hook invokes the binary directly).

**If instead the command FAILS**, with something like:

```
Shell command permission check failed for pattern "...": This command requires approval
```

then there is no prompt to accept - Claude Code throws rather than asking. **Your Claude Code is
too old.** Below **2.1.236** it substitutes `${CLAUDE_PLUGIN_DATA}` in the command's body but not
in the `allowed-tools` frontmatter, so the rule stays a literal that can never match a real path.
The fix is to upgrade:

```
claude update
```

That works whatever the install method. If it reports being managed by a package manager, use
that instead (`brew upgrade --cask claude-code`, `winget upgrade Anthropic.ClaudeCode`). The
platform install scripts refuse to install below 2.1.236 for this reason; the manual
`/plugin install` route does not check, so this is the failure it produces.

**If you would rather never be asked**, allow it in your own settings
(`~/.claude/settings.json` for every project, or `.claude/settings.json` for one). The rule has
to match the **absolute runtime path**, because that is what the command actually starts with:

```json
{
  "permissions": {
    "allow": ["Bash(*granthiaai-client-granthiaai/runtime/node*)"]
  }
}
```

`*` matches at any position, so the plugin version in the path does not have to be spelled out
and the rule survives updates. **`Bash(node:*)` will not work** - the command does not start with
`node`, and that advice was correct only before the plugin moved to a pinned runtime.

Treat the rule as narrower, not as a security boundary: Claude Code's own documentation warns
that Bash rules constraining arguments are fragile. Note also that a rule in a project's
`.claude/settings.json` is **ignored until the workspace is trusted** - Claude Code says so when
it skips one.

To skip Claude Code entirely, run the binary in a terminal - the path is the one named in the
approval prompt:

```
~/.claude/plugins/data/granthiaai-client-granthiaai/runtime/node \
  ~/.claude/plugins/cache/granthiaai/granthiaai-client/<version>/bin/granthiaai.js login
```

## Notes

- **Reach:** sync runs wherever the Claude Code **CLI** runs, including the VS Code
  and JetBrains integrated terminals. It does not reach the native GUI assistant
  panels (those store sessions separately). Search works in the CLI and the VS Code
  extension.
- **If search doesn't connect right after install**, restart Claude Code. A
  transient first-contact failure can be cached as "needs auth" until restart.
- Sync logs go to `~/.granthiaai/sync.log` (self-maintaining, bounded, bearer
  tokens redacted).
- **Excluded projects:** add Claude projects-directory names to
  `excluded_projects` in `~/.granthiaai/config.json` to skip them.
