# Session rules: brief at the start, ask before logging

Yuvraj's rule (2026-12-08): every work session in any chat or agent starts with a
briefing from the brain, and **asks him** whether to log it. A chat never knows when it
ends, so the ask comes right after a task is finished, a verdict given or a decision
settled: once per chat, and not again after a no. Nothing is logged without his yes.
The read tools (get_catalog, get_taste_profile, recall_ideas, list_notes, get_briefing)
also end with a one-line reminder, because many clients don't show server instructions. The brain MCP sends these rules to every client when it connects
(`SESSION_RULES` in `api/mcp.js`); the snippets below put them where each tool reads its
own instructions, so they hold even when the connector isn't loaded.

## claude.ai: project instructions

Paste into each Claude project's instructions (Project > Instructions):

```text
Second brain (Brain connector, https://brainy.pxlvzn.in/mcp?key=...):
- Before advising on or working on anything for my projects or games: call get_briefing (project slug, or about for something new) and treat its mistakes and checks as rules.
- New project the brain doesn't have yet: check get_catalog('projects') first, never make a duplicate.
- Right after you finish a task, give a verdict or we settle a decision, ask me once per chat, one line: "Log this to your brain?" Only after I say yes, call log_project (with new_project for a new project), following the log-to-brain skill. Never log without my yes; after a no, don't ask again in that chat.
- Saving a link, thought or idea I ask for: capture-to-brain skill (search first, then capture).
```

## Claude Code: CLAUDE.md

For every Claude Code session on his machines, add this to `~/.claude/CLAUDE.md` (global);
for one repo only, to that repo's `CLAUDE.md`:

```markdown
## Second brain

- Before advising on or working on his projects or games, get a briefing: brain MCP
  `get_briefing` (project or `about`), or
  `node ~/.brain-sync/second-brain/scripts/brain.mjs brief <project>`. Follow its checks.
- Right after you finish a task, give a verdict or settle a decision, ask Yuvraj once per
  session, one line: "Log this to your brain?" Only on his yes, follow the log-to-brain
  skill (vault `log.md`, or MCP `log_project`; `new_project` for a project the brain
  doesn't have yet). Never log without asking; after a no, don't ask again.
```

## One project per connector (optional)

For a project's own chat or repo, add `&project=<slug>` to the brain connector URL
(`https://brainy.pxlvzn.in/mcp?key=...&project=<slug>`). That agent can still read the
whole brain, but its file writes (`write_file`, `append_file`, `move_file`, `delete_file`)
only land in `projects/<slug>/`.

## Other agents (Codex, Cursor, Gemini CLI, any MCP client)

Add the brain MCP (`https://brainy.pxlvzn.in/mcp`, `?key=` to write) and put the
Claude Code block above in that agent's rules file (`AGENTS.md`, `.cursor/rules`,
`GEMINI.md`). The server's own instructions say the same thing, so a client that shows
MCP instructions to its model follows them with no setup.
