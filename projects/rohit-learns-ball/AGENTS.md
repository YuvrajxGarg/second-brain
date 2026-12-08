# Rohit Learns Ball: how to work on this project

One job: a fan-made pixel game about the Kasauli Tigers teaching Rohit basketball.
This file routes; it holds no status. Status lives in log.md and todo.md.

## Read first (inputs)

- Brain: `get_briefing` with project "rohit-learns-ball" (where it's at, past mistakes, checks, taste, saved notes that fit)
- `project.md`: what it is, state, stack, share level
- `log.md`: the newest entry only (status, learned, mistakes, next)
- `todo.md`: open `- [ ]` items
- `playtests.md`: the newest entry's **Fix next**
- `checks.md` (if present): rules from past mistakes
- `context.md`: stack, conventions, decisions

Do NOT load: other projects' folders, the whole brain, archived files.

## Process

1. Brief from the inputs above. If one is missing, say which and carry on.
2. Do the work where the project lives (its repo, edit or files), not in this folder.
3. Run the checks below before calling anything done.
4. Right after a finished task, verdict or decision, ask him once: "Log this to your brain?" Only on yes, add a dated entry to log.md (log-to-brain skill / `log_project`).

## Outputs (where things go)

- Status, what was learned, mistakes and fixes: `log.md`, newest first
- To-dos: `todo.md` as `- [ ]` items
- Playtests: `playtests.md`, one entry per build played (`log_playtest`)
- Stack, conventions, decisions: `context.md`
- Longer docs: `notes/<name>.md`
- A mistake seen twice: a row in `checks.md` (mistakes-to-checks skill)

## Check

- Every `proved` check in `checks.md` and the brain's CHECKS.md passes.
- The build runs start to finish; anything that broke goes in playtests.md as Fix next.
- Add this project's own checks here as they come up.
