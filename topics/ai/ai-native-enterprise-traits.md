---
title: AI-native enterprise checklist
type: link
topic: ai
tags: [agents, agent-skill, mcp, business, reference]
kind: advice
why: a 15-point checklist for running agents well across a company, to score my own setup against
source: https://x.com/mardehaym/status/2129857696421532076
added: 2026-12-08
status: unread
---

## Summary
Mark Ajzenstadt (Limestone Digital) lists 15 traits of an efficient AI-native company and asks readers to score their own org out of 15. The main ideas: one governed Git repo of skills and guardrails shared across Claude Code, Cursor and Codex; clean MCP connections instead of copy-pasting; telemetry on which skills get used; an LLM gateway with spend caps; eval suites that re-run on model updates; tests and PR checks that scale with AI code; human approval on irreversible actions; no AI on auth or payments; deterministic code for 80% of a workflow and models for the narrow 20%; and one owner who kills agents that don't work.

## Raw
https://x.com/mardehaym/status/2129857696421532076?a=GGLQa9ibDZ3mHP9o55g&s=46

## Notes
- [[agent-config-sync-setup]]: one shared skills and config repo across agents, trait 1
- [[agent-mistakes-to-checks]]: turning agent mistakes into checks, like traits 7 and 8
- [[agent-skill-drift-habits]]: tracking which skills drift or go unused, trait 5
