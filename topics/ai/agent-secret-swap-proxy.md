---
title: Agent secret-swap proxy
type: link
topic: ai
tags: [agents, security, mcp, proxy]
kind: technique
why: a way to give agents API access without handing them real keys
source: https://x.com/aetosdios_/status/2128206143264805007
added: 2026-12-03
status: unread
---

## Summary
X post by @aetosdios_ (aetos) on letting AI agents use API keys without ever seeing them. The agent's `.env` holds fake placeholder tokens; a local Rust MITM proxy plus an MCP interceptor swaps the real credential onto the request at the last moment, pinned to the destination host and gated by revocable capability leases. A prompt-injected agent that tries to send your keys to an attacker only leaks a dummy string, and in isolated containers the vault never lives on the worker box. Not released yet; the author asked testers to DM.

## Raw
https://x.com/aetosdios_/status/2128206143264805007?a=dg-D42p9037HW4Wd4oA&s=46

## Notes
- [[cloudflare-computer-agent-sandbox]]: also about running agents safely in their own sandbox
- [[vibe-coded-app-security]]: same worry about leaked keys and app security
