# Session rules: brief at the start, ask before logging

Yuvraj's rule (2026-12-08): every work session in any chat or agent starts with a
briefing from the brain, and ends by **asking him** whether to log it. Nothing is logged
without his yes. The brain MCP sends these rules to every client when it connects
(`SESSION_RULES` in `api/mcp.js`); the snippets below put them where each tool reads its
own instructions, so they hold even when the connector isn't loaded.

## claude.ai: project instructions

Paste into each Claude project's instructions (Project > Instructions):

```text
Second brain (Brain connector, https://brainy.pxlvzn.in/mcp?key=...):
- Start of any work: call get_briefing (project slug, or about for something new) and treat its mistakes and checks as rules.
- New project the brain doesn't have yet: check get_catalog('projects') first, never make a duplicate.
- End of a work session (or when a new project gets its first real work): ask me in one line "Log this session to your brain?" Only after I say yes, call log_project (with new_project for a new project), following the log-to-brain skill. Never log without my yes.
- Saving a link, thought or idea I ask for: capture-to-brain skill (search first, then capture).
```

## Claude Code: CLAUDE.md

For every Claude Code session on his machines, add this to `~/.claude/CLAUDE.md` (global);
for one repo only, to that repo's `CLAUDE.md`:

```markdown
## Second brain

- At the start of work, get a briefing: brain MCP `get_briefing` (project or `about`),
  or `node ~/.brain-sync/second-brain/scripts/brain.mjs brief <project>`. Follow its checks.
- At the end of a work session, ask Yuvraj one line: "Log this session to your brain?"
  Only on his yes, follow the log-to-brain skill (vault `log.md`, or MCP `log_project`;
  `new_project` for a project the brain doesn't have yet). Never log without asking.
```

## Other agents (Codex, Cursor, Gemini CLI, any MCP client)

Add the brain MCP (`https://brainy.pxlvzn.in/mcp`, `?key=` to write) and put the
Claude Code block above in that agent's rules file (`AGENTS.md`, `.cursor/rules`,
`GEMINI.md`). The server's own instructions say the same thing, so a client that shows
MCP instructions to its model follows them with no setup.
