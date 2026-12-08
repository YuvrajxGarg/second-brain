---
title: AGENTS.md eval trim
type: link
topic: ai
tags: [agents, claude-code, prompting, workflow]
kind: technique
why: proof that a short rules file plus code checks beats a long CLAUDE.md, same idea as mistakes-to-checks
source: https://x.com/marcos_placona/status/2128823884699062446
added: 2026-12-05
status: unread
---

## Summary
Marcos Placona (@marcos_placona) cut his AGENTS.md from 27.8 KB (about 7k tokens a turn) to 192 bytes after running @poteto's audit prompt: everything a machine can check became code (a 10-rule linter, a pre-tool-use hook, 27 tests) and prose stayed only for what no check catches. A blinded eval (two real tasks, 3 sandboxed runs per condition, scored by probes plus a judge from another model seeing anonymised diffs) scored the full doc 19.0/20, domain rules only 18.5 and three sentences 10.0; once the two behaviours that made the difference became hook code, three sentences scored 17.5. Agents given the long doc never ran the checks because it never mentioned them, while "run make check before calling it done" got them run every time. 53 runs cost $7.76. Quotes @poteto: most unstructured text in a codebase is a liability, so make it obvious in code and run evals. Text-only post.

## Raw
https://x.com/marcos_placona/status/2128823884699062446?a=iAphCc_3bzemWFwiXJo&s=46

## Notes
- [[agent-mistakes-to-checks]]: same "if code can check it, code does it" idea, already built into the brain as CHECKS.md
- [[agent-skill-drift-habits]]: keeping long-lived agent rules lean
- [[agent-config-sync-setup]]: one shared set of agent rules files
- [[agent-determinism-techniques]]: both claude-code, agents
