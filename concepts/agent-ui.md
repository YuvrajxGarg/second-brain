---
title: Agent UI
about: how to show agents at work, from status cards and toasts to boards, replays and workspaces
match: [agent-ui]
notes: [agent-issue-stack-component, agentic-toasts-ui, prompt-history-branch-ui, claptrap-agent-app, yoji-agentic-workspace]
added: 2026-12-08
synthesized: 2026-12-08
---

## Overview

The saved references show agent work as objects you can glance at and act on, not as a chat
log: a deck of task cards ([[agent-issue-stack-component]]), toasts whose glyph is the state
([[agentic-toasts-ui]]), a live test chart ([[agent-test-run-visualiser]]), a prompt history
that branches like git ([[prompt-history-branch-ui]]). Full apps put agents next to tasks,
inbox and docs, each with a name and a face ([[yoji-agentic-workspace]], [[claptrap-agent-app]]).
Two VZN to-dos come straight out of this: a live handoff board and a scrubbable session replay
([[vzn-agent-handoff-board]], [[vzn-session-replay]]).

## Key points

- **State as a picture.** A dot grid for passing tests, a branch graph for a merge, step dots
  with a red X for a failed deploy: you read it without reading text ([[agentic-toasts-ui]],
  [[agent-test-run-visualiser]]).
- **One card per task.** PR or branch, title, one status line, priority, diff size, which
  agent; stack or cycle through them ([[agent-issue-stack-component]]).
- **Never overwrite, branch.** Editing an old prompt starts v2 instead of replacing the answer,
  with files touched and cost on every row ([[prompt-history-branch-ui]]).
- **Agents as a crew.** Named agents with mascots or personas, messaging each other and
  raising an Approve / Deny card before anything irreversible ([[yoji-agentic-workspace]],
  [[claptrap-agent-app]]). Model-agnostic artifacts are part of the same space ([[easel-artifacts-app]]).
- **Time as an axis.** Replaying a thread as a timeline of tool calls and diffs
  ([[vzn-session-replay]]); a board of delegated threads moving through stages
  ([[vzn-agent-handoff-board]]).

## Open questions

- Which of these looks fits VZN's Activity tab first: the issue stack or the handoff board?

<!-- GENERATED:START (scripts/concepts.py rewrites this block) -->
## Notes in this concept

_10 notes, 1 new since the last synthesis (2026-12-08). Members: notes tagged #agent-ui plus the `notes:` list._

### Ideas and thoughts

- [[vzn-session-replay]] VZN session replay: i really like session replay
- [[vzn-agent-handoff-board]] VZN agent handoff board: agent hand off is soo cool can be integrated in activity with very cool ui and it can have a small preview on …

### Tools

- [[easel-artifacts-app]] Easel artifacts app: an open, model-agnostic stand-in for Claude artifacts that works with any agent
- [[yoji-agentic-workspace]] Yoji agent workspace: minimal open-source workspace for running agents next to tasks, inbox, calendar and docs; good agent UI refere…

### Libraries and assets

- [[uiarc-multi-agent-run]] UIArc multi-agent run: one lead agent plans, four subagents build, shown live as a UI · _new since synthesis_

### References

- [[prompt-history-branch-ui]] Prompt history UI: a prompt history where every edit becomes a branch instead of overwriting the last answer
- [[agent-test-run-visualiser]] Agent test visualiser: a test run shown live as a chart and per-file pass/fail bars while an agent fixes the failures
- [[claptrap-agent-app]] Claptrap agent app: a cute, simple agent app UI with background agents and pixel mascots
- [[agentic-toasts-ui]] Agentic toasts UI: why your AI still needs designers, a before/after of notification toasts for AI agent events
- [[agent-issue-stack-component]] Agent issue stack: a UI component showing what your agents are working on right now

<!-- GENERATED:END -->
