---
title: Agent reliability
about: what makes AI agents dependable, from code checks to model routing and shared config
match: [agent-reliability]
notes: [agent-determinism-techniques, agent-mistakes-to-checks, agents-md-eval-trim, agent-skill-drift-habits, agent-harness-roadmap, ai-native-enterprise-traits, agent-config-sync-setup, agent-secret-swap-proxy, claude-code-agent-tree, model-routing-orchestrator-prompt, try-orchestrator-workflow, open-model-agent-stack, obsidian-hermes-agent-workflow]
added: 2026-12-08
synthesized: 2026-12-08
---

## Overview

The notes agree on one move: take judgment away from the model wherever code can hold it.
Rules files should be short, and anything a machine can check becomes a type, a lint rule, a
hook or a test ([[agent-determinism-techniques]], [[agents-md-eval-trim]],
[[agent-mistakes-to-checks]]). What's left for the model is routed by difficulty (a cheap
model to search, a strong one to judge) and kept stable across tools and sessions with one
shared set of rules, skills and MCPs ([[claude-code-agent-tree]], [[agent-config-sync-setup]]).

## Key points

- **Checks beat prose.** A 27.8 KB AGENTS.md cut to 192 bytes plus a linter, a hook and 27
  tests scored almost as well in a blinded eval ([[agents-md-eval-trim]]). The fix ladder is
  impossible, then caught, then proved, then a scoped rule, then a human
  ([[agent-mistakes-to-checks]]). This brain runs the same idea in `CHECKS.md` and
  `check_notes.py`.
- **Deterministic first.** Type systems, codemods and deep modules make bad states
  unrepresentable, so agents need fewer tokens and less luck ([[agent-determinism-techniques]]).
  Run about 80% of a workflow as code and use models for the narrow 20% ([[ai-native-enterprise-traits]]).
- **Route by difficulty.** An orchestrator splits the work, a cheap model finds files and
  runs tests, and a strong model does the hard edits and the review
  ([[claude-code-agent-tree]], [[model-routing-orchestrator-prompt]]). Not tried yet on a
  real build ([[try-orchestrator-workflow]]).
- **Keep setups from drifting.** Force-load the few skills that matter, review skill and
  memory edits as diffs, pin and snapshot the critical ones ([[agent-skill-drift-habits]]);
  keep one git repo of rules and skills, symlinked into every agent ([[agent-config-sync-setup]]);
  let the agent work on a git clone so every edit is a commit ([[obsidian-hermes-agent-workflow]]).
- **Build the loop before the framework.** Model call, tool call, observation; then move
  state out of the transcript and add memory ([[agent-harness-roadmap]]). Save every trace so
  it can train a model later ([[open-model-agent-stack]]).
- **Never hand an agent real keys.** Fake tokens in `.env`, swapped for real ones by a proxy
  pinned to the destination host ([[agent-secret-swap-proxy]]).

## Open questions

- Does the orchestrator split actually beat one strong model on a real build, or only on
  token cost? ([[try-orchestrator-workflow]] is the test.)
- Which of the brain's own filing rules still live only as prose and could become checks?

<!-- GENERATED:START (scripts/concepts.py rewrites this block) -->
## Notes in this concept

_13 notes. Members: notes tagged #agent-reliability plus the `notes:` list._

### Ideas and thoughts

- [[try-orchestrator-workflow]] Try orchestrator workflow: test this workflow on one of my next projects

### Techniques and advice

- [[ai-native-enterprise-traits]] AI-native enterprise checklist: a 15-point checklist for running agents well across a company, to score my own setup against
- [[agent-determinism-techniques]] Agent determinism techniques: a concrete list of techniques that make agents reliable by pushing their judgment into code you own
- [[agents-md-eval-trim]] AGENTS.md eval trim: proof that a short rules file plus code checks beats a long CLAUDE.md, same idea as mistakes-to-checks
- [[agent-harness-roadmap]] Agent harness roadmap: what to learn, in order, to build agent harnesses
- [[agent-secret-swap-proxy]] Agent secret-swap proxy: a way to give agents API access without handing them real keys
- [[agent-skill-drift-habits]] Agent skill drift habits: how to stop a long-lived agent from skipping key notes or turning one-off fixes into bad skills
- [[agent-config-sync-setup]] Agent config sync: one set of rules, skills and MCPs shared by Claude, Codex, Cursor and Antigravity across machines
- [[obsidian-hermes-agent-workflow]] Obsidian agent workflow: a daily work setup with one git vault plus an agent, close to how my brain runs
- [[agent-mistakes-to-checks]] Agent mistakes prompt: turn a coding agent's repeat mistakes into lint rules, tests and types instead of more CLAUDE.md lines
- [[model-routing-orchestrator-prompt]] Orchestrator subagent prompt: I need to test this workflow on one of my next
- [[claude-code-agent-tree]] Claude Code agent tree: cost-efficient Claude Code agent setup to copy

### Tools

- [[open-model-agent-stack]] Open model agent stack: an all open-source coding agent setup that logs every trace so it can be distilled into a model later

<!-- GENERATED:END -->
