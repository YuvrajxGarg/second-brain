# Brain health

Generated 2026-12-06 by `scripts/health_report.py` (the Sunday check). History: `health/history.jsonl`.

## Needs a look

- mac: 2 sync failures (git fetch --quiet origin main failed: fatal: unable to acces)

## Notes and links

- 168 notes, 37 added in the last 7 days, 0 unsorted in inbox/, 0 filing-rule errors.
- Link health 94/100: 0 broken, 52 one-way, 15 orphans, 84 proposals waiting (LINKS.md).

## Deploys (batched-deploy rule)

- 50 commits to main this week; 21 production deploys (Vercel). replaying `vercel_ignore.sh` per commit gives ~0 deploys.
- Note-only deploys: 0 (expected at most ~7: one per 5 notes plus the daily flush). Batching is holding.
- Vercel judges each push, not each commit, so the real number is usually lower.

## MCP token cost

A typical agent chat (setup + taste + one search + one fetch) costs ~5444 tokens (last week 5080).

| call | tokens |
|---|---:|
| get_taste_profile evidence=all | 11761 |
| get_catalog kit | 3781 |
| setup (initialize + tools/list) | 1933 |
| get_catalog projects | 1912 |
| get_catalog techniques | 1829 |
| get_taste_profile | 1775 |
| get_catalog style-refs | 1553 |
| get_catalog tools | 1236 |
| recall_ideas | 1169 |
| list_notes | 1134 |
| fetch blender-mcp-vs-cli | 938 |
| search 'pixel art' | 798 |
| get_checks | 773 |
| get_catalog libraries | 473 |
| get_catalog ideas | 379 |

## Vault sync and backups

| machine | last good sync | failures (14d) | last backup |
|---|---|---|---|
| mac | 12h ago | 2 (git fetch --quiet origin main failed: fatal: unable to access 'https://github.co) | second-brain-2026-12-05.bundle (12h ago, 9708 KB) |
| windows | 12h ago | 0 | second-brain-2026-12-05.bundle (12h ago, 9755 KB) |

Backups are full git bundles that each computer's daily sync writes once a week to `Documents/Vault/.backups/` (newest 6 kept; they ride along with iCloud or OneDrive if Documents syncs there). Restore: `git clone second-brain-<date>.bundle second-brain`.
