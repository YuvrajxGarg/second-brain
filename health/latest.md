# Brain health

Generated 2026-11-29 by `scripts/health_report.py` (the Sunday check). History: `health/history.jsonl`.

## All good

Nothing to fix this week.

## Notes and links

- 131 notes, 23 added in the last 7 days, 0 unsorted in inbox/, 0 filing-rule errors.
- Link health 92/100: 0 broken, 31 one-way, 17 orphans, 67 proposals waiting (LINKS.md).

## Deploys (batched-deploy rule)

- 89 commits to main this week; 63 production deploys (Vercel). replaying `vercel_ignore.sh` per commit gives ~52 deploys: 5 [deploy], 6 batch, 27 code/config, 3 daily flush, 11 site edit.
- Note-only deploys: 9 (expected at most ~33: one per 5 notes plus the daily flush). Batching is holding.
- Vercel judges each push, not each commit, so the real number is usually lower.

## MCP token cost

A typical agent chat (setup + taste + one search + one fetch) costs ~5080 tokens.

| call | tokens |
|---|---:|
| get_taste_profile evidence=all | 9014 |
| get_catalog kit | 2823 |
| setup (initialize + tools/list) | 1933 |
| get_catalog projects | 1912 |
| get_taste_profile | 1775 |
| get_catalog techniques | 1346 |
| get_catalog style-refs | 1119 |
| list_notes | 1020 |
| recall_ideas | 866 |
| search 'pixel art' | 780 |
| get_checks | 773 |
| get_catalog tools | 703 |
| fetch obsidian-hermes-agent-workflow | 592 |
| get_catalog libraries | 319 |
| get_catalog ideas | 265 |

## Vault sync and backups

| machine | last good sync | failures (14d) | last backup |
|---|---|---|---|
| mac | 36h ago | 0 | second-brain-2026-11-27.bundle (36h ago, 8287 KB) |
| windows | 36h ago | 0 | second-brain-2026-11-27.bundle (36h ago, 8308 KB) |

Backups are full git bundles that each computer's daily sync writes once a week to `Documents/Vault/.backups/` (newest 6 kept; they ride along with iCloud or OneDrive if Documents syncs there). Restore: `git clone second-brain-<date>.bundle second-brain`.
