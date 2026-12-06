---
title: Agent skill drift habits
type: link
topic: ai
tags: [agents, knowledge-base, workflow]
kind: technique
why: how to stop a long-lived agent from skipping key notes or turning one-off fixes into bad skills
source: https://x.com/witcheer/status/2127455367021973700
added: 2026-12-01
status: unread
---

## Summary
Follow-up by witcheer to their Obsidian + Hermes Agent workflow: four habits that keep a long-running agent setup from drifting:

1. Force-load the few skills that matter every session (`skills.auto_load` in Hermes config), so they're in the system prompt and the prompt cache stays stable.
2. Turn on write approval for skills and memory (`/skills approval on`, `/memory approval on`), so every edit is a diff you review and one-off fixes don't overwrite a working workflow.
3. Lock critical skills and keep snapshots (`hermes curator lock` / `pin`, and `rollback` to restore the skills folder from the newest snapshot).
4. Stage agent writes in a separate inbox folder, run a frontmatter schema check and review the git diff before merging into permanent notes.

## Raw
https://x.com/witcheer/status/2127455367021973700?a=k3iiSB3sgSwpOAhYO_g&s=20

## Notes
- [[obsidian-hermes-agent-workflow]]: the original post this follows up
- [[agent-mistakes-to-checks]]: same goal, keeping agent corrections from going bad
- [[second-brain-repo]]: this brain already stages captures in inbox/ and checks frontmatter (check_notes.py)
- [[agents-md-eval-trim]]: keeping agent setups lean over time
