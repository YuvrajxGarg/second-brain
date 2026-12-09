---
title: Agent harness roadmap
type: link
topic: ai
tags: [agents, llm, reference, to-read]
kind: technique
why: what to learn, in order, to build agent harnesses
source: https://x.com/divaagurlxw/status/2128754524705939513
added: 2026-12-05
status: unread
---

## Summary
A six-step learning roadmap for building agent harnesses, by diva (@divaagurlxw), written after three releases that week:

1. Get the loop right first: model call, tool call, observation, repeat. Write one from scratch with no framework; if it needs more than one whiteboard drawing, it's too clever.
2. Move state out of the transcript: the Perdura paper (arXiv) has the model decide and the runtime keep state as a running program (CodeAct-style actions). Without it, cost went up 11 to 38%, and a killed runtime resumed from stored state. Learn CodeAct, durable execution, checkpoints.
3. Memory, start dumb: an append-only event log, full-text search and read-only SQL. The Hatchery essay says this beat memory products at a fraction of the cost (vendor numbers). Add summaries or vectors only with a cost or latency reason.
4. Containment before autonomy: Anthropic's honeytoken post; put tripwires where agents should never look and kill the run on read, plus a real sandbox (Firecracker or gVisor), least-privilege credentials, egress rules.
5. Evals that look like your job: replay real traces, score outcomes, track cost per solved task, not per token.
6. Serving awareness: prefix caching, session-aware routing, prefill/decode split; read the llm-d codebase.

Text-only post.

## Raw
https://x.com/divaagurlxw/status/2128754524705939513?a=LHeSODg0YlsiroCXptQ&s=46

## Notes
- [[agents-md-eval-trim]]: a real example of step 5, evals on your own tasks
- [[cloudflare-computer-agent-sandbox]]: a sandbox for step 4
- [[agent-secret-swap-proxy]]: least-privilege credentials for agents, step 4
- [[langchain-persistent-agents-paper]]: both llm, agents
