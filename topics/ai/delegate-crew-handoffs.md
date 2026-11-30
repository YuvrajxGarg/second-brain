---
title: Delegate crew handoffs
type: note
topic: ai
tags: [agent-rule, delegation, vzn, mistake-check]
kind: advice
why: VZN's lead agent ran a Thanos security audit as a hidden sub-agent, so it never showed in Activity. I want crew work handed off properly.
added: 2026-11-30
status: unread
captured: 2026-11-30T06:19:35.936Z via brain MCP
---

## Summary
Check for VZN agents: any work for a crew persona (Thanos, Bob, etc.) must go through delegate_task, never as an inline or hidden sub-agent, because only delegate_task creates a tracked thread in Activity. If delegate_task is unavailable, say so and stop. After each handoff, reply with the task name and persona it went to. Phrase prompts as "hand to Thanos" rather than "audit this".

## Raw
in activity i can see work was never handed to thanos; this happened today, can we somehow tighten this up; can u do the changes rn
