# Concept pages

The brain's wiki layer (from Karpathy's "LLM wiki" gist, Yuvraj's go 2026-12-08). Each page
is an agent-written synthesis of what several notes say about one theme, with every claim
linked to the note behind it as `[[slug]]`. Notes are the sources and stay as they are (his
words under `## Raw` are never touched). Pages are the map; **search is still the way to
precise facts** (a name, a number, a link), because a summary drops detail.

## A page

```markdown
---
title: Agent reliability                 2-5 words
about: one line on what the page covers
match: [agent-reliability]               tags that make a note a member (any of)
notes: [slug, slug]                      extra members by name (optional)
exclude: [slug]                          never a member (optional)
added: 2026-12-08
synthesized: 2026-12-08                  last time the curated part was rewritten
---

## Overview          the synthesis, a short paragraph or two
## Key points        bullets, each with its [[slug]] evidence
## Open questions    gaps, disagreements between notes, things not tried yet

<!-- GENERATED:START (scripts/concepts.py rewrites this block) -->
...member list, grouped by kind, written by code...
<!-- GENERATED:END -->
```

- **Membership is code.** `python3 scripts/concepts.py` (run by `build_index.py`) lists every
  note that has a `match:` tag or is in `notes:`, and marks the ones added after
  `synthesized:` as new. So a note filed from anywhere (MCP capture, the site, the inbox sort,
  the phone) shows up on its pages on the next build, with no extra step.
- **The synthesis is an agent's.** When a page has new members, the agent that filed them (or
  the inbox sort, or the Sunday check) rereads them and rewrites Overview / Key points / Open
  questions, then sets `synthesized:` to today. If the new notes add nothing, just bump the date.
- **New pages** come from `python3 scripts/concepts.py check` (proposals: 3+ notes that share
  a tag or are densely linked and sit on no page). Make one with `python3 scripts/concepts.py
  new <slug> --title "..." --match a,b [--notes x,y] --about "..."`, then write its Overview.
  Pick themes he would look up ("3D character pipeline"), not formats or vibes (`to-try`,
  `inspiration`) and not his orgs (those are categories, see CLAUDE.md).
- On the site: **CONCEPTS** in the top nav (`vault.pxlvzn.in/concepts.html`), each page
  readable with its notes as cards.
- From another chat: MCP `get_concepts` reads pages; `write_file concepts/<slug>.md` (write key)
  writes one. The server keeps the GENERATED block, checks every `[[slug]]` exists and stamps
  `synthesized:`. Commits are `concept: ...` and show as `concept` events in `LOG.md`.
- Never put his words or a source's text only here: a fact belongs in a note first, the page
  links to it.
