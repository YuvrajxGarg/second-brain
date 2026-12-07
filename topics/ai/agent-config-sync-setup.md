---
title: Agent config sync
type: link
topic: ai
tags: [agents, mcp, workflow, claude-code]
kind: technique
why: one set of rules, skills and MCPs shared by Claude, Codex, Cursor and Antigravity across machines
source: https://x.com/akacronos/status/2127502791522316510
added: 2026-12-01
status: unread
---

## Summary
Cronos (@akacronos) explains how he keeps Claude Code, Codex, Cursor and Antigravity in sync inside T3 Code, across a Mac and a Linux box:

1. Rules: one AGENTS.md in a git repo; an idempotent install.sh symlinks it in as CLAUDE.md for Claude Code and AGENTS.md for Codex and Antigravity (T3 Code runs Antigravity from an isolated home under ~/.t3/userdata/providers/antigravity/, so link AGENTS.md there too).
2. Skills: all skills live in one folder; Codex and Cursor read it directly, Claude's and Antigravity's skills folders are symlinks to it. Add a skill once, rerun the script.
3. MCPs: removed from every provider config and set up once in T3 Code, per machine (global) or per project (with toggles to keep context small). Secrets via ${ENV_VAR} or T3's secret store. For remote MCPs that need browser OAuth, wrap them with `npx -y mcp-remote <url>` to sign in once per machine and share it across agents.

## Raw
https://x.com/akacronos/status/2127502791522316510?a=Illt4V0-DC6G8NDikE0&s=20

## Notes
- [[skillsync-skills-marketplace]]: also about sharing skills between agents
- [[ship-mcp-server-tip]]: MCP setup tip
- [[claude-code-agent-tree]]: multi-agent workflow
- [[agents-md-eval-trim]]: tidy agent config files
- [[open-model-agent-stack]]: two people's agent setups
- [[ai-native-enterprise-traits]]: both mcp, agents
