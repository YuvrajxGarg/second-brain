# Second Brain: rules for Claude

This repo is Yuvraj's second brain. He dumps things in chat (links, notes, ideas,
bookmarks, quotes, screenshots described in words, videos, people, tools) and Claude
files them here so they can be found again later. Keep it plain markdown, one file
per entry, so it stays easy to append to and easy to grep.

## Names (renamed 2026-12-08, Yuvraj's ask)

- Site: **https://vault.pxlvzn.in** (was brainy.pxlvzn.in, which stays on the same Vercel
  project as a plain alias, no redirect, so old MCP connector URLs, iPhone shortcuts and
  hotkeys keep working). Vercel project: `vault` (was second-brain). Repo: **YuvrajxGarg/vault** (was second-brain; GitHub redirects
  the old URLs). The API code addresses the repo by its numeric id (`REPO_ID` in
  `api/_fs.js`, `_write.js`, `edit.js`), so a rename never breaks it.
- Local clone folders keep their old name (`~/.brain-sync/second-brain`), on purpose.
  `brain_sync.py` moves old configs to the new repo URL and runs `git remote set-url` on
  every sync, and the quick-capture extension moves a saved `second-brain` repo to `vault`,
  so neither needs a hand fix.
- "The vault" / "his Vault" in these rules still means `Documents/Vault` on his machines
  (synced into `projects/`); the repo is "the brain" or "the brain repo".

## Layout

```
CLAUDE.md          these rules
README.md          short human overview
AGENTS.md          entry point for other AIs: what to read, fields, access (hand-written)
TASTE.md           taste profile for agents: curated top part + generated evidence block
CHECKS.md          mistakes agents made, each turned into a check (hand-curated, see below)
HANDOFF.md         guide for a friend to set up this system for themselves (hand-written)
ME.md              Yuvraj's own page: curated personality read + insights, generated stats
IDEAS.md           generated: his ideas and to-dos by stage
catalog/           generated: entries grouped by kind (libraries, style-refs, tools...) + kit.md (asset library)
llms.txt           generated: llmstxt.org index for AI tools
llms-full.txt      generated: every note in one file
INDEX.md           generated: every entry, grouped by topic, newest first
TAGS.md            generated: every tag with its entries
LINKS.md           generated: link health report and link proposals (scripts/link_doctor.py)
LOG.md             generated, append-only: one line per event (ingest, query, concept, lint...) from git history
concepts/          concept pages: agent-written synthesis per theme + generated member list (see its README)
scripts/concepts.py   concept pages: member lists, stale pages, proposals; `new <slug>` scaffolds one
scripts/brain_log.py  writes LOG.md from the commit history (run by build_index.py)
scripts/brain_lint.py weekly wiki lint: contradictions, stale claims, orphans, concept pages (health/lint.md)
api/_concepts.js   shared concept-page logic for the MCP (get_concepts, capture hints, concept writes)
api/mcp.js         MCP server served at https://vault.pxlvzn.in/mcp (read-only; +write tools with ?key=)
api/_fs.js         Brain FS for the MCP: ls/read_file/grep + files as resources (brain://, skill://)
api/_fswrite.js    Brain FS writes (?key=): write_file/append_file/move_file/delete_file, guarded
.archive/          files archived by delete_file (hidden from the file tools; restore with git mv)
tools/session-rules/ snippets so every session briefs at start and ASKS before logging
api/_write.js      the MCP write tools: capture, file_answer, update_note, log_project, log_playtest, start_project (CAPTURE_KEY)
api/edit.js        edit API for the graph site (passcode-locked, commits to main)
api/capture.js     plain HTTP capture for iPhone/Mac/Windows (CAPTURE_KEY), writes inbox/
api/sort.js        the site's INBOX button: sorts inbox/ with the Claude API, one commit (EDIT_PASSCODE)
api/_brief.js      shared logic: project briefing, resurface ranking, idea -> project
api/_categories.js shared logic: busy tags -> category proposals and moves (see "Categories")
categories.json    categories made from busy tags: mode, colours, dismissed, created
scripts/categories.mjs check | promote <name> | dismiss <name> (on _categories.js)
scripts/brain.mjs  CLI on _brief.js: brief <project> | pick | digest [--write] | start <idea>
digests/           weekly digests from the Sunday run (see its README)
tools/project-briefing/ the skill: brief before building, idea -> project
inbox/             only when a dump is genuinely unclear; sort it later
topics/<topic>/    one folder per group, created on demand
templates/entry.md the frontmatter template
scripts/build_index.py  regenerates INDEX, TAGS, IDEAS, catalog/, llms*.txt, TASTE evidence, LINKS.md
scripts/link_doctor.py  scores and audits [[slug]] links; --fix applies the safe fixes
scripts/check_notes.py  checks notes against the filing rules (CHECKS.md B1-B7)
scripts/brain_search.py offline search over the brain + local Vault (`brain` command on his Mac/PC)
scripts/health_report.py weekly health report: links, deploys, MCP cost, vault sync, backups
scripts/mcp_cost.mjs    measures MCP output size in tokens against the local brain.json
health/                 latest.md + history.jsonl from the Sunday health report (see its README)
tools/mistakes-to-checks/  the skill that turns repeat agent mistakes into checks
tools/extract-taste/   the skill: a visual ref -> `## Taste` section on its note + a canvas board
scripts/taste_canvas.py note <slug> | profile | all: taste boards in canvases/ (Pillow for palettes)
scripts/taste_measure.mjs <url> <out>: screenshots + measured fonts/colours/radii/motion of a site
tools/site-reader/     Site Reader: own Vercel project that opens any site in Chromium (screenshots + design digest); MCP read_site
api/_site.js           the MCP read_site tool (key only): calls the Site Reader, save_to commits the screenshots
tools/capture-to-brain/    the skill that files notes from ANY chat (MCP capture / GitHub / shell)
tools/inbox-sort/       steps for the twice-daily Inbox sort scheduled task
tools/quick-capture/    browser extension that drops captures into inbox/
tools/device-capture/   iPhone Share Sheet + Action Button shortcuts, Mac/Windows hotkeys (to api/capture.js)
tools/social-reader/    source of the Social Reader MCP connector (Instagram/X), shared via HANDOFF.md
tools/vault-sync/       brain_sync.py: syncs Documents/Vault on his Mac + PC into projects/ daily
projects/<slug>/        synced from his vault (one entry per project); edit in the vault, not here
scripts/build_graph.mjs builds site/data/graph.json for the graph site
site/                   the graph website (static, deployed on Vercel); site/base.css = shared look
setup-site/             brain.pxlvzn.in "Make your own brain" onboarding site (own Vercel project brain-setup, see its README)
vercel.json             Vercel build config (runs build_index.py + build_graph.mjs, serves site/)
suggestions/            daily build ideas from the 9 AM scheduled task (see its README)
links/                  Link Doctor: dismissed pairs + the weekly check's steps (see its README)
canvases/               moodboards as JSON Canvas files (site/canvas.html)
views/                  saved gallery/table views as JSON (site/gallery.html)
```

Starter topics: `ai`, `tech`, `business`, `design`, `productivity`, `health`,
`finance`, `learning`, `life`, `misc`, plus `gamedev` (game building, assets). Create a new topic folder when 3 or more
entries clearly share a theme that no existing topic fits. Prefer an existing
topic over a new one. Topic names are short, lowercase, kebab-case. Topics also grow
out of busy tags (e.g. `revolio`), see "Categories grow from busy tags". When a category
exists for the thing itself, it beats the broad topic: a Revolio Labs game goes in
`revolio`, not `gamedev`.

## Categories grow from busy tags (Yuvraj's ask 2026-11-26)

"If there is a lot of things around Revolio, then Revolio doesn't stay a link or a tag,
it becomes a category in itself." `api/_categories.js` (constants at its top) finds them:

- **Proposed** when a tag, together with its family (`revolio` + `revolio-labs`), has
  `THRESHOLD` (8) notes, or `ENTITY_THRESHOLD` (6) when it names one of his own orgs or
  projects (an org/project note whose slug starts with it: revolio, pxlvzn). A plain tag
  with 70%+ of its notes in one topic is a sub-theme and isn't proposed, unless that topic
  has `SPLIT_AT` (50) notes, then it's a split proposal. `GENERIC` tags (to-try,
  own-project, desktop-app...) never are. Topics past 50 with no clear split are flagged.
- **Propose, then approve** (his choice, 2026-11-26; `"mode": "propose"` in
  `categories.json`): nothing moves until he says yes. He answers on the site (LINK
  DOCTOR, key D: MAKE CATEGORY / NO, `api/edit.js` actions `category` / `category-no`,
  one `move: ... (from site)` commit) or in a thread ("promote revolio", "make revolio a
  category but keep the games in gamedev"). In a thread: `node scripts/categories.mjs
  promote <name> [--keep slug,slug] [--tags a,b]`, then one commit `move: <name> becomes a
  category (N notes)` and push. "No" = `node scripts/categories.mjs dismiss <name>`.
  With `"mode": "auto"` the Sunday run and the inbox sort promote on their own.
- **Promoting** makes `topics/<name>/`, `git mv`s every note with a family tag and its
  images, sets `topic:`, drops the `<name>` tag where 3+ tags stay (sub-tags like
  `revolio-labs` stay), rewrites canvas paths, and records the colour in
  `categories.json` (every site view reads it from `graph.json`/`brain.json`
  `topicColors`). Slugs don't change, so `[[slug]]` links and `#/n/<slug>` URLs keep
  working. Notes he keeps elsewhere are remembered (`kept`) and never nagged about.
- **After a category exists**, captures tagged for it are filed there: MCP `capture`
  reroutes them on its own, the SORT INBOX prompt and the inbox-sort task know it. A
  note filed elsewhere later is a **stray**: `check_notes.py` warns, the Link Doctor
  shows MOVE, and `promote <name>` again pulls strays in (already approved, so the
  Sunday run does that without asking).
- `node scripts/categories.mjs check` lists everything; the build logs it and puts it in
  `graph.json` (`categories`).

## "Log this to my brain" = project log, not a dump (Yuvraj's rule, 2026-11-26)

When he says "log this", "log this to my brain", "save where this is at" or similar at
the end of a work session (a build, an edit job, a client project), it's a **project
log**, not a dump. Use the `log-to-brain` skill if it's loaded; if not, follow
`tools/vault-sync/log-to-brain/SKILL.md` yourself:

- Find the project first (vault folder, then `projects/<slug>/`, then an existing note) and
  add a dated entry to its `log.md`. Never make a new `topics/` note for the session.
- With access to his `Documents/Vault`, write there. Without it, write
  `projects/<slug>/log.md` (plus `project.md` if the project is new) in this repo and
  push; the nightly sync copies it into both vaults.
- Reusable how-tos that came out of the session can also become one `kind: technique`
  note, linked with `note:` in the project's `project.md`. One note, not one per session.
- **Playtests** (Yuvraj's ask 2026-11-26): "log this playtest", "playtest notes", "log
  build v0.4" for a game = one entry in `projects/<slug>/playtests.md` (vault
  `<Game>/playtests.md`), newest first: `## YYYY-MM-DD · <build> · <headline>`, then
  `**Build:**`, `**Played by:**`, and `**Worked**`, `**Broke**`, `**Felt**`, `**Fix next**`
  (open `- [ ]` checkboxes) lists. The newest entry's open fixes become the game's next
  steps on the board. From another chat: MCP `log_playtest`. A game with only a
  `topics/` note gets `projects/<slug>/project.md` with `note: <note-slug>` (no copy).

## Using what's saved (Yuvraj's ask 2026-11-26)

All four run on `api/_brief.js` (pure functions over brain.json notes), so the MCP
server, the site API and `scripts/brain.mjs` give the same answers:

- **Project briefing**: MCP `get_briefing` (`project` or `about`), or `node
  scripts/brain.mjs brief <project>`. Before working on one of his projects, read it and
  treat its mistakes and checks as rules. The `project-briefing` skill does this in any chat.
- **Idea -> project**: MCP `start_project` (write key), site START AS PROJECT
  (`api/edit.js` action `project`), or `node scripts/brain.mjs start <idea>`. Writes
  `projects/<slug>/` (project.md with related notes pre-linked, context.md, todo.md,
  log.md) and sets the idea to `stage: doing` with a link to the project. This is the one
  sanctioned way a thread creates a `projects/` folder besides log_project's new_project;
  refuses ideas that already became a project.
- **Context-aware resurfacing**: projects with a `log.md` entry in the last 30 days (or
  in progress and added lately) are "active"; unread saved refs are ranked by fit with
  them. `build_graph.mjs` puts the ranking in `graph.json` (`focus`) for the site's FROM
  YOUR PILE card; the morning run uses `node scripts/brain.mjs pick`.
- **Weekly digest**: step 6 of `links/README.md` (Sunday run), `digests/YYYY-MM-DD.md`.
  Scheduled tasks: "Daily build ideas" and "Weekly link check and digest" (recreated
  2026-11-26; fresh-session tasks can only be changed by delete + recreate).

## Filing a dump

1. Split the message into separate items. One link or idea = one entry.
1b. `git pull` first, then check it isn't already saved: `grep -ril "<domain/path or name>" topics/ inbox/`.
   Other chats file notes straight to `main` (capture-to-brain, `captured: ... via brain MCP`),
   so the same link may already be there. If it is, add to that note (his new words under
   `## Raw`, a dated line under `## Notes`) instead of filing a copy.
2. For each item, pick a **type**: `link`, `note`, `idea`, `bookmark`, `quote`,
   `video`, `tool`, `book`, `person`, `place`, `recipe`, `todo`. For things he made
   himself (kind `project`) use what it is: `game`, `app`, `tool`, `site` or
   `concept`; for a company (kind `org`) use `company`. Never `note` for these: on the
   graph a note means a thought he wrote, not something he built.
3. Pick **one topic** (the folder) and **3 to 6 tags**.
3b. Fill the AI-facing fields (see "AI-readable fields" below): `kind` always,
   `why` always, `style` for anything visual, `stage: new` for ideas and to-dos,
   `kit` for anything he'd use on a shoot, in an edit or in a game build.
4. If it's a link, fetch it when possible and write a 1 to 3 sentence summary in
   your own words, plus the page title. If it can't be fetched, say so in the body.
5. Write the file to `topics/<topic>/<slug>.md` using the template below. `slug` is
   3 to 6 kebab-case words from the title, name first, no date (the date lives in
   `added:`; Yuvraj's rule 2026-11-26). If the slug is taken, add `-2`.
5b. Link it: add the 2 or 3 notes it really relates to under `## Notes`, one per line,
   each with a short reason: `- [[sprite-stacking-pixel-art]]: same pixel-art-in-3D look`.
   Always the exact slug (file name without `.md`). The "Might relate" list in `LINKS.md` / `python3
   scripts/link_doctor.py --json` (`suggestions`) is a good place to look; skip a suggestion
   that only shares a generic tag. See "Links between notes".
6. If the entry adds something new to his taste (a new look, a new game type, a new
   library he'll build with), update the curated part of `TASTE.md` (above the
   GENERATED marker) and its "Last curated" line. Then run
   `python3 scripts/link_doctor.py --fix` (adds backlinks, fixes old or partial links) and
   `python3 scripts/build_index.py`; it refreshes every generated file.
6b. Run `python3 scripts/check_notes.py --changed` and fix every error before committing.
6c. Concept pages: `python3 scripts/concepts.py check`. If the new note joined a page and adds
   something it doesn't say yet, rewrite that page's Overview / Key points / Open questions
   (cite it as `[[slug]]`, set `synthesized:` to today). See "Concept pages, log and lint".
7. Commit with message `add: <short title>` (or `add: N entries` for a batch) and
   push to `main` right away. See "Auto-merge" below (deploys are batched).
8. Reply to Yuvraj with one line per entry: title, topic, tags.

Screenshots and images: save them next to the entry with the same name
(`topics/<topic>/<slug>.png`), embed with `![screenshot](./<file>)`
in `## Summary`, and describe what's in the image in words so it's searchable.
### X/Twitter and Instagram links (Yuvraj's standing rule, 2026-11-11)

Every X/Twitter post or thread link and every Instagram post or reel link is read
with the **Social Reader** connector (`read_social_link`, load it via ToolSearch
"social reader"). It returns the post text, the author's full thread and video
frames. Save one useful frame or photo next to the entry and describe it. Only
fall back to asking for a screenshot if the connector fails.

Never drop what he sent. Keep his own words verbatim under `## Raw` so nothing is
lost to summarising.

## Concept pages, log and lint (Karpathy's LLM wiki, Yuvraj's go 2026-12-08)

From [Karpathy's LLM-wiki gist](https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f):
raw notes stay as they are, an agent keeps a wiki on top, a log records every operation,
and a lint pass keeps it healthy. Search stays the way to precise facts (a compiled wiki
alone does worse than retrieval on exact details); concept pages are the map.

- **Concept pages** (`concepts/<slug>.md`, rules in `concepts/README.md`): one per theme he'd
  look up ("3D character pipeline", "Agent reliability"). The curated part (Overview, Key
  points, Open questions, every claim linked `[[slug]]`) is written by agents; the member
  list is generated by `scripts/concepts.py` from the page's `match:` tags and `notes:`, so
  every entry point updates membership on the next build with no extra step. Notes are never
  edited to feed a page, and `## Raw` is never touched. Who refreshes the synthesis: the
  agent that files a note (threads: step 6c; MCP `capture` names the pages a note joins;
  the inbox-sort task, step 5b), and the Sunday check for anything still behind. A theme with
  3+ notes and no page shows up in `concepts.py check` as a proposal; agents may create
  pages for clear themes (at most one per inbox run, two per Sunday run), never for formats,
  vibes or his orgs (those are categories). Commit concept-only changes as `concept: ...`.
- **LOG.md**: append-only, one entry per event, `## [YYYY-MM-DD HH:MM] <event> | <what> · <sha>`
  in IST, written by `scripts/brain_log.py` from the commit history (build_index.py runs it),
  so the commit prefix decides the event: `add:`/`file:` ingest, `capture:` capture, `answer:`
  query, `concept:` concept, `links:`/`lint:` lint, `taste:` curate, `log:`/`playtest:`
  project, `edit:`, `move:`, `delete:`/`archive:`, `suggest:`, `sync:`; anything else is
  `system`. Keep commit prefixes to that list. Never edit LOG.md by hand; old entries are
  never rewritten (`.gitattributes` merges it with `union`). It feeds a future "Brain Wrapped".
- **Answers filed back** (kind `answer`): when an AI answers a question from several of his
  notes and he says yes to "Save this answer to your brain?", the answer becomes a note:
  `type: note`, `kind: answer`, his question verbatim under `## Raw`, the answer under
  `## Summary`, the notes it drew on under `## Notes` (with backlinks), commit `answer:
  <title>`. MCP: `file_answer`. It's the same single ask as "Log this to your brain?" (one
  per chat), see `tools/session-rules/README.md`.
- **Wiki lint** (Sunday check, step 5c of `links/README.md`): `scripts/brain_lint.py` writes
  `health/lint.md`: contradictions code can prove (project note vs project.md state, idea
  doing / project archived), close pairs of advice/technique/thought notes to read for
  disagreements, stale claims ("not released yet", "beta", "currently", prices, stalled
  projects and ideas), concept pages behind or missing, orphans. Findings are added as dated
  lines under `## Notes`, never by rewriting a summary or his words; judged-fine items go in
  `health/lint-ok.json`. Project `state` and idea `stage` changes are his call.

## Capture from any chat (Yuvraj's ask, 2026-11-26)

He can say "save / add / remember this to my brain" in **any** Claude chat, not only this
project. The `capture-to-brain` skill (`tools/capture-to-brain/SKILL.md`) routes it:
project work goes to log-to-brain, everything else becomes a note, filed with the same
rules as here. It writes through, in order: the MCP `capture` tool, a shell with the repo,
the GitHub connector, or (nothing can write) a markdown block for him to paste here.

- MCP write tools (`api/_write.js`): `capture`, `update_note`, `log_project`, `log_playtest`. Listed only
  when the connector URL has `?key=<CAPTURE_KEY>` (Vercel env, production). Add-only, one
  commit each (`add: <title> (from chat)`, `edit: ... (from chat)`, `log: <slug> <date> (from chat)`),
  so a bad one is a `git revert`. `capture` enforces the check_notes.py rules, refuses a link or
  title already saved (including notes pending deploy, via GitHub compare against the
  deployed commit) and adds backlinks to the related notes. `log_project` refuses
  `share: summary/none` projects (their logs stay in the vault).
- These commits are notes like any other: batched deploys apply, and the generated files
  (INDEX, TAGS...) catch up on the next rebuild here or on Vercel's build.
- Notes it files carry `captured: <time> via brain MCP`. Topic `inbox` gets `status:
  unsorted`, so the inbox sort below picks it up.
- If `CAPTURE_KEY` leaks, change it in Vercel (any 16+ characters), redeploy, and update
  the connector URL.

## Quick-capture inbox

Yuvraj also captures from a browser extension (`tools/quick-capture/`) and from his
iPhone, Mac and Windows PC (`tools/device-capture/`: Share Sheet, Action Button voice
notes, hotkeys, all through `api/capture.js`). Both commit straight to `inbox/` as
`inbox/YYYY-MM-DD-HHMMSS-<slug>.md` (plus any image with the same name), with
`status: unsorted`; the `captured:` line says where it came from (`via iPhone voice`,
`via Mac screenshot`...). Voice notes are his own thoughts, usually `kind: idea` or
`thought`. A `Note:` line under `## Raw` is his reason for saving it: use it for `why`.
These never show up in chat, so:

- A scheduled task "Inbox sort" (~8:50 AM and ~5:50 PM IST) does this on its own,
  following `tools/inbox-sort/README.md` (silent unless an item needs him).
- The site's **INBOX** button (`api/sort.js`, Yuvraj's ask 2026-11-26) does the same on
  demand: Claude API (`ANTHROPIC_API_KEY`, model `claude-opus-5-5`) picks the fields, code
  writes the notes, backlinks and removals in one `file: N inbox captures (from site)`
  commit (deploys at once). Same `needs:` convention: unreadable items stay with a
  question, and his answer from the site lands in `## Raw` as a `Note:` line. Its rules
  prompt is `rulesPrompt()` in `api/sort.js`: when you change the filing rules here,
  change it too.
- At the start of every thread in this project, `git pull` and check `inbox/`
  for `status: unsorted` files. Also do it whenever Yuvraj says "sort my inbox".
- File each one like a normal dump: pick topic, type, tags, write the summary
  (fetch the link if there is one), keep `## Raw` exactly as captured, keep the
  `captured:` line, and set `status: unread`.
- `git mv` the `.md` and its attachments to `topics/<topic>/<slug>.md`
  (drop the date and time part, fix the image embeds to the new names).
- Rebuild the index, commit `file: N inbox captures`, push to `main`, and reply
  with one line per entry as usual.

## Entry format

```markdown
---
title: Name plus what it is, 2-4 words
type: link
topic: ai
tags: [llm, agents, prompting]
kind: library                           # see AI-readable fields
why: his reason for saving it
style: [chunky pixel art, orange and blue palette]   # visual things only
stage: new                              # kind idea/todo only
source: https://example.com/post        # omit if none
added: 2026-11-09
status: unread                          # unread | read | done | archived (optional)
---

## Summary
One to three sentences in plain words: what it is and why it was saved.

## Raw
Exactly what Yuvraj sent.

## Notes
Optional: follow-ups, related entries as [[slug]] links.
```

## AI-readable fields (Yuvraj's rule, 2026-11-12)

The brain is also context for his other AI tools (taste, libraries, ideas), so
every note carries these, and `AGENTS.md` explains them to outside agents:

- `kind` (required), what it is useful as: `style-ref` (art/design/motion he likes
  the look of), `website-ref`, `game-ref`, `library` (UI kits, design systems,
  packages), `asset-source`, `tool`, `technique`, `advice`, `idea` (his own),
  `thought`, `todo`, `project` (something he built himself), `org` (a company or
  label he works in). This drives `catalog/`.
- `state`, `stack`, `repo` (kind `project`/`org` only): where it stands (`live`,
  `prototype`, `in progress`, `concept`, `archived`...), what it's built with, and the
  GitHub link or `private`. Private repos (Revolio Studio, Labs, Ledger...) stay at
  product level: never copy code, prompts, providers, model names, costs, env vars,
  emails or business IDs into this public repo. When he ships or changes a project,
  update its note.
- `why` (required): his reason for saving it, **in his words** when he gave one
  ("cool visual design"), otherwise a short plain reason. Never drop his comment.
  For his own projects, `why` is what the thing is made for, in plain words, e.g.
  `to grab videos from any site in edit-ready formats`. It's his own brain, so never
  write about him in the third person there ("his own project", "added as context
  for agents").
- `style` (visual things only): 2 to 5 short descriptors of what to take from it,
  e.g. `chunky flat pixel art`, `textured pastel brushwork`, `minimal hud`. Look
  at the image or video frames; describe what's actually there. No commas inside
  one descriptor.
- `stage` (kind `idea` or `todo` only): `new`, `exploring`, `doing`, `done`,
  `dropped`. When he says he started, finished or dropped an idea, update it.
- `kit` (Yuvraj's ask 2026-11-26, optional): his **asset library** for shoots, edits
  and game builds. One or more of `grade` (LUTs, colour grading and matching), `sound`
  (SFX, music, stems), `vfx` (effects, overlays, compositing, AI video, upscalers),
  `motion` (animation, mocap, retargeting, motion-design refs), `shoot` (camera, lenses,
  lighting, DIT), `edit` (edit workflows, footage tools), `3d` (models, shaders, rigs),
  `2d` (sprites, pixel art, textures). Only when he'd actually reach for it in that work;
  a LUT pack, SFX library, plugin, preset, asset source or shoot guide always gets one.
  Feeds `catalog/kit.md`, the Asset library view (`site/gallery.html#asset-library`,
  filter by KIT area and LOOK words from `style`) and MCP `get_catalog('kit')`.
  `check_notes.py` rejects unknown areas; the list is `KIT` in `scripts/build_index.py`
  (mirrored in `api/mcp.js`, `api/_write.js`, `site/gallery.js`).
- **Next steps on projects:** a project's next steps show on the PROJECTS board and in
  `get_catalog('projects')`. They come from, first match wins: open `- [ ]` items in its
  vault `todo.md`, the newest playtest's **Fix next**, the newest `log.md` entry's
  **Next**, then a `## Next` bullet list in the note itself. For a project with no vault
  folder, keep a short `## Next` in the note.
- **Build ideas he wants tracked** (2026-11-26): an idea he means to build (an app, a
  game, a tool) can become `kind: project`, `type: app|game|tool|site`, `state: concept`
  (drop `stage`), with a `## Next` list. It moves from the IDEAS board to PROJECTS >
  CONCEPT, and still shows in `IDEAS.md` ("Ideas being tracked as projects") and MCP
  `recall_ideas`. Thoughts, jokes and feature to-dos stay `kind: idea/todo`.
- `TASTE.md`: keep the curated profile honest and short. Only claim a taste
  that at least one saved note shows; link the evidence by title.
- `ME.md` is for **him**, not agents: a personality read, insights and nudges
  (curated, above the GENERATED marker) and stats (generated). Refresh the curated
  part when the picture shifts (roughly every 15-20 new notes, or when he asks),
  update its "Last curated" line, and keep it honest and specific, never
  flattering filler. Rendered with charts at https://vault.pxlvzn.in/me.html.
- Nothing that files notes from other chats (MCP capture, inbox sort, the site) can
  curate these two, so the Sunday check does it: `python3 scripts/curate_due.py` says
  when either is 15+ notes behind its `_Last curated:` line, and step 5b of
  `links/README.md` refreshes it (Yuvraj's ask 2026-12-08, after both went 3+ weeks stale).
- When he asks "what ideas did I have" or "what's on my list", answer from
  `IDEAS.md` (open = new, exploring, doing).

## Tags

- Lowercase, kebab-case, singular (`startup`, not `Startups`).
- Reuse existing tags. Check `TAGS.md` before inventing one.
- Mix of what it's **about** (`llm`, `marketing`) and what it's **for**
  (`to-read`, `to-try`, `inspiration`, `reference`).
- Related entries: link with `[[slug]]` in `## Notes`, both ways if it helps.

### Short titles (Yuvraj's rule, 2026-11-09)

- `title` is a short label of **2 to 4 words**: the name plus what it is.
  Examples: `500-0 game`, `Cricle game`, `Pixel sprite search`,
  `Godot waterfall shader`, `Goalkeeper editor joke`.
- No subtitles, commas, colons or descriptions in the title. The detail goes in
  `## Summary`. Titles show as labels on the graph site, so long ones get cut off.

### Accuracy first (Yuvraj's feedback, 2026-11-09)

- Tag and file by **what the thing actually is**, never by words that happen to
  be in its name or URL. (A game called "MyCountryMogsYours" is a browser game,
  not a `country` entry.)
- If the content can't be read (JS-only site, X post without a screenshot) and
  the type or topic isn't obvious, **ask Yuvraj in one line** before guessing.
  File it in `inbox/` meanwhile, then move it once he answers.
- Games, game tools, game assets and game-dev techniques all go in `gamedev`,
  unless a category exists for the thing itself (a Revolio Labs game goes in `revolio`
  once that category exists). Never park something in `misc` when a real topic fits.
- Fewer, accurate tags beat six padded ones. 3 tags is fine.

## Links between notes (Link Doctor, Yuvraj's ask 2026-11-26)

`scripts/link_doctor.py` scores every pair of notes from 0 to 1 (shared tags weighted by
rarity, TF-IDF text similarity, kinds that pair well, one note naming the other, same topic
or site) and writes `LINKS.md`: health score, broken links, one-way links, orphans, weak
links, proposed new links, tag merges and possible duplicates. The build runs it in
report-only mode, so the live site's "Links / Unlinked mentions / Might relate" lists in
each note panel stay fresh.

- `--fix` applies only lossless fixes, run it when filing: rewrites old date-first or partial links to the
  current slug and adds a backlink (`- [[slug]]: reason`) for one-way links scoring 0.35+.
- Removing a link, linking two unlinked notes, merging tags or notes are **proposals**:
  numbered in `LINKS.md`. Apply them only when Yuvraj says so ("apply links 1, 3").
- Never remove a link he wrote in `## Raw`. A link with a written reason is never "weak".
- Machine reasons ("both pixel-art") are a floor; when you touch a note, feel free to
  rewrite its link reasons in plain words.
- Review on the site: LINK DOCTOR (bottom left, key D) answers proposals with one commit
  each (`api/edit.js` actions `link`, `unlink`, `dismiss`); QUALITY (key Q) colours links
  by score. Pairs he says no to live in `links/dismissed.json` and are never proposed again.
- A weekly scheduled task (Sundays ~9:42 AM IST) runs the fixes, rewrites machine reasons,
  prunes junk proposals, writes the weekly digest (`digests/`) and pings him. Its steps live in `links/README.md`. The same run
  sends the weekly **health report** (`scripts/health_report.py`, see `health/README.md`):
  link health, deploys vs the batch rule, MCP token cost, vault sync per machine, backups.
  One Sunday message; don't add a separate health or digest notification.

## Mistakes to checks (Yuvraj's ask 2026-11-26)

When an agent repeats a mistake, the fix is a **check**, not another line here: if code
can check it, code does it (from the note [[agent-mistakes-to-checks]]). The
`mistakes-to-checks` skill (`tools/mistakes-to-checks/SKILL.md`) does it:

- Evidence stays in project logs ("Mistakes and fixes" in `log.md`, written by log-to-brain).
- A mistake seen twice becomes a row in `CHECKS.md` (every agent, and this repo) or in the
  project's vault `checks.md` (synced to `projects/<slug>/checks.md`), with the strongest
  fix: impossible, caught (lint/CI), proved (test before "done"), rule, human.
- Agents load checks before working: MCP `get_checks` (pass `project`), or the files.
- The brain's own filing rules are enforced by `scripts/check_notes.py` (step 6b above).
  When you add a rule to this file that code could check, add it to `check_notes.py` and
  a row to `CHECKS.md` instead.
- "Turn my mistakes into checks" for a project = the skill's review mode: show a table and
  diffs, change nothing until he says yes.

## Finding things later

Offline (Yuvraj's ask 2026-11-26): on his Mac/PC the `brain <words>` command
(`scripts/brain_search.py`, from the vault-sync clone) searches notes + his Vault with no
internet; on the iPhone, `vault.pxlvzn.in/search.html` added to the home screen works
offline (`site/sw.js` keeps the last copy). Same query syntax: words, "phrase", `kind:`,
`topic:`, `tag:`. If you change note fields, keep both search tools in step.

When Yuvraj asks "what was that thing about X":

1. `grep -ril "x" topics/` for full text.
2. `grep -rl "tags:.*x" topics/` for a tag.
3. Browse `INDEX.md` by topic, or `TAGS.md` by tag.
4. Answer with the title, the summary, the source link and the file path.
   If several match, list the best 5 with one line each.

## Auto-merge (standing rule from Yuvraj, 2026-11-09)

Nothing in this repo is sensitive. Every change (new entries, edits, moves,
index rebuilds, rule tweaks) is committed and pushed straight to `main` as soon
as it's done. No branches, no PRs, no asking for confirmation first.

### Batched deploys (Yuvraj's rule, 2026-11-26)

Every push to `main` used to be a production deploy. Now notes are still pushed
to `main` right away (so nothing is ever lost), but Vercel only rebuilds the site
when a batch is ready. `scripts/vercel_ignore.sh` (the `ignoreCommand` in
`vercel.json`) decides, comparing against the last deployed commit:

- **Deploys** when 5 or more notes under `topics/` changed since the last deploy,
  when anything other than notes and generated files changed (site, api, scripts,
  config, tools), when the commit message has `[deploy]`, or for edits made on the
  graph site (`(from site)`).
- **Daily flush**: the ~9 AM `suggest:` commit deploys whatever notes are pending.
- Vault-sync heartbeats (`projects/.sync/*.health.json` only) never deploy.
- Otherwise it skips, so a single dump waits at most until the next morning.

When filing: commit and push as usual (one commit per dump, or one per batch when
several arrive together) and confirm it's filed. Say "filed, goes live with the
next batch" only if he asks why it isn't on the site yet. If he says "deploy now",
run `git commit --allow-empty -m "chore: deploy pending notes [deploy]"` and push. The batch size is `BRAIN_DEPLOY_BATCH`
(Vercel env var, default 5). The MCP server and llms files also update only on
deploy, so they lag by the same batch.

## Access for other AIs

- MCP server: `api/mcp.js`, a dependency-free Streamable HTTP server at
  `https://vault.pxlvzn.in/mcp` (tools: get_taste_profile, search, fetch,
  list_notes, get_catalog, recall_ideas, get_checks, get_concepts; plus capture, file_answer,
  update_note, log_project, start_project, read_site with `?key=`, see "Capture from any chat"; get_briefing, see
  "Using what's saved"). It reads `/data/brain.json`, which
  `scripts/build_graph.mjs` writes on every deploy, so new notes show up on their own.
- **Brain FS** (Yuvraj's ask 2026-12-08, idea from openai/mcpfs): `api/_fs.js` adds
  read-only file verbs `ls`, `read_file`, `grep` and serves every visible text file as an
  MCP resource `brain://<path>` (skills also as `skill://<name>/SKILL.md`). Reads go to
  live `main` through the GitHub API (`GITHUB_TOKEN`), so batched deploys don't hide new
  notes; `grep` uses `site/data/files.json` (written by `build_graph.mjs`) plus files
  changed since. Code folders (api/, scripts/, site/, tool code) are hidden; `visible()`
  decides.
- **Brain FS writes** (phase 2, Yuvraj's go 2026-12-08; `api/_fswrite.js`, listed with
  `?key=` only): `write_file`, `append_file`, `move_file`, `delete_file`, one commit each
  (`add:/edit:/move:/archive: <path> (via brain FS)`). Guards in code: `.md` only; writable
  zones are `topics/<existing topic>/<slug>.md`, `inbox/`, `concepts/<slug>.md` (synthesis
  only: the generated member block is kept, `[[links]]` must exist, `synthesized:` stamped), and `projects/<slug>/**.md` of
  an existing `share: full` project (everything else, incl. rules, skills, generated files,
  is protected); notes must pass the `problems()` filing check (an edit may not add new
  problems) and keep `## Raw`; slugs never change on a move (inbox -> topic renames and
  carries images); deletes archive to `.archive/<date>/` (notes + images) or
  `projects/.archive/<date>/` (docs; project.md can't go); key/token-looking text is refused;
  `?project=<slug>` in the URL limits writes to that project. Batching: project docs count
  toward the batch like notes, except project.md/log.md/playtests.md/todo.md (briefings read
  them), which deploy at once (`scripts/vercel_ignore.sh`).
- **Session rules** (Yuvraj's rule 2026-12-08): the server's instructions (`SESSION_RULES`
  in `api/mcp.js`) tell every client to brief first and, right after a finished task,
  verdict or decision (a chat never knows its end), to ASK him once per chat "Log this to
  your brain?" before `log_project`; never log without his yes. Read tools
  (get_catalog, get_taste_profile, recall_ideas, list_notes, get_briefing) end with a
  one-line `[brain rules]` reminder (`NUDGE`), since many clients hide server instructions. The same rules
  as paste-in snippets for claude.ai projects, CLAUDE.md and other agents:
  `tools/session-rules/README.md`. Keep the three in step.
- **Seeing websites** (Yuvraj's ask 2026-12-08: "why can't you see a website"): cloud sessions
  can't open most sites (egress allowlist), so the brain has a **Site Reader**
  (`tools/site-reader/`, own Vercel project `site-reader`, git-linked, root that folder, key
  `SITE_READER_KEY`). MCP `read_site` (`api/_site.js`, listed with `?key=`) returns desktop,
  phone and full-page screenshots as images plus the measured design digest and hover states;
  `save_to: topics/<topic>/<slug>-taste` commits the screenshots so a shell can `git pull`.
  `scripts/taste_measure.mjs` shares its measuring code (`tools/site-reader/lib/read.js`) and
  exits 3 when blocked, which tells extract-taste to use `read_site`. One page per call,
  robots.txt respected, bot checks reported as BLOCKED and never worked around.
- MCP outputs stay lean (Yuvraj's ask 2026-11-26, a chat spent ~12% of its tokens on
  one taste read): `get_taste_profile` returns only the curated part of TASTE.md unless
  `evidence` is passed, `get_catalog` is one line per note unless `detail: "full"`, lists
  use short ids and clipped text, and `fetch` has the full note. Keep it that way, and
  keep the curated part of TASTE.md short since every agent reads it first.
- The build also copies `llms.txt`, `llms-full.txt`, `AGENTS.md`, `TASTE.md`, `CHECKS.md`,
  `IDEAS.md` and `ME.md` to the site root. `site/me.html` renders ME.md with charts.
- If you add a new `kind`, add it to `CATALOGS` in `scripts/build_index.py`,
  `KINDS` in `api/mcp.js`, and the table in `AGENTS.md`.

## Graph site

`site/` is a static, Obsidian-style graph of the whole brain (notes, tags and
topics as nodes; links from tags, topics and `[[slug]]` references). Vercel runs
`node scripts/build_graph.mjs` on every push to `main`, so new entries appear on
their own; nothing to do when filing. `site/data/` is generated and gitignored.
Only `main` deploys: preview builds are off (`git.deploymentEnabled` in
`vercel.json`, Yuvraj's rule 2026-11-12) because they eat the deploy limit. Never
push other branches expecting a preview. Note-only pushes are batched; see "Batched deploys".
Every page links `site/base.css` first (colour/font tokens, thin dark scrollbars, focus,
brand, view tabs; Yuvraj's ask 2026-11-26: one consistent UI). Don't redefine those per page,
and link it from any new page.
Menus (Yuvraj's ask 2026-12-08: "too scattered, no proper navigation"): the **left sidebar**
(`#sidebar` in `site/index.html`) is docked to the window edge, full height, and slides OVER
the graph (never shift or offset the graph for it; `fit()` centres on the full width). It holds
brand + search, then captioned groups: LENS (TOPICS T / SHOW / FILTER F, an accordion,
`data-acc="lens"`), LAYOUT (CLUSTER G, SIZE Z), DISPLAY (LABELS L, SIGNALS S, QUALITY Q,
SOUND M), TOOLS (LINK DOCTOR D, INBOX, CUSTOMISE C, EDIT E), BRAIN (links into the FILES and
CONCEPTS views: CONCEPTS, LOG, HEALTH, LINT, DIGEST, IDEAS, ANSWERS, RULES, ALL FILES, with counts
and a yellow mark when something needs a look, from `graph.json` `brainStatus`), and a footer (ME ↗, SHORTCUTS ?,
HIDE H). The tab on its edge or `[` slides it away (`ui.collapsed.side`; `/` reopens it to
search; closed by default on phones). The **bottom bar** (folds to its ◂ button) has EXPLORE
(RANDOM N, TOUR P) · CAMERA (RESET R). A new control goes in the group it belongs to, with a
`<kbd>`, not as a loose button.
Graph view tools (Yuvraj's ask 2026-12-06), all in `site/app.js`, no build changes:
**CLUSTER** (key G, remembered per browser) pulls notes onto one island per topic with
soft dashed outlines; off = the free layout. **SIZE** (Z) sizes nodes by importance, roughly linear in link count so hubs are several times bigger (Yuvraj 2026-12-07: variation must be obvious)
(`importance()`: wiki links in and out, tags, things he made, recent activity); the
most-linked notes are hubs with an orbit, orphans are hollow dashed squares.
**Semantic zoom** (the HUBS / TITLES / DETAIL readout by the coordinates): far out only
topics and hubs stay bright, mid zoom shows short titles, close up shows full titles and
each note's first image as a thumbnail. **FILTER** dock (F): KIND, TAG and WHEN chips
(OR within a row, AND across rows; topics stay in the TOPICS dock), a time slider and ▶
to replay how the brain grew. **Hover** a node for a preview card (first image, Summary,
why, tags, link count). Thumbnails and summaries come from the note body, so put an
image and a `## Summary` in notes to make the card useful.
Starter topics have colours in `PALETTE` at the top of `site/app.js`; categories made
from busy tags get theirs from `categories.json` (`colors`, picked on promotion, change
the hex there to recolour one). Anything else gets a fallback colour automatically.

## Views (Yuvraj's ask 2026-11-26)

Besides the graph, the site has views that read the same `data/graph.json`, switched
from the GRAPH / BOARD / TIMELINE tabs at the top (`site/views.js` + `views.css` are shared):

- `site/board.html`: Kanban boards. IDEAS by `stage`, PROJECTS by `state` (concept /
  building / live / archived, each card with its next steps and playtest count),
  READING (saved refs) by `status`. Dragging a card (or its ⋯
  menu) rewrites that one field via `/api/edit` `save`, so keep those fields tidy.
- `site/timeline.html`: every note on its `added` day, one track per topic, with an
  NLE-style playhead (J/K/L, drag the ruler) that replays how the brain grew.

- `site/canvas.html`: moodboards in `canvases/<id>.canvas` (JSON Canvas, the open format
  Obsidian uses, so they open there too). Cards are notes (`type: file` with the note's
  repo path), text, links and groups. Edits stay as a browser draft until SAVE commits
  (`/api/edit` action `board`). AUTO (`site/canvas-auto.js`) builds a board four ways: TAG / KIND
  (grid), LINKS (a note plus 1-2 hops of links and backlinks, arrows follow the real links,
  thicker = higher Link Doctor score, dashed = weak or suggested), FLOW (a technique or process:
  its numbered steps as a snaking flow, or an outline from the summary, with its linked notes)
  and CLUSTERS (densely linked notes grouped). Capped at ~30-40 cards. A note's panel has OPEN AS
  CANVAS (and STEPS AS A FLOW for techniques); deep links `canvas.html#auto=links|flow:<slug>`,
  `#auto=clusters:all`. Edges carry an extra `sb` object ({score, kind}) Obsidian ignores. To get
  a clean FLOW, save a technique's steps as a numbered list in its Summary.
- `site/gallery.html`: saved views in `views/<id>.json` (`name`, `about`, `layout`
  gallery|table, `filter` {kind, topic, status, tags, q, kit, hasKit, look}, `sort`),
  Obsidian Bases-style. `views/asset-library.json` (`hasKit: true`) is the asset library:
  KIT chips narrow by area and LOOK chips (words from `style`) search by look.
  SAVE VIEW commits a new one. Agents can read these files to see how he slices the brain.

- `site/concepts.html`: the concept pages (`concepts/*.md`) as a reader: the list on the
  left, the page on the right with every `[[slug]]` as a link to the note in the graph and
  the member notes as cards (new since the last synthesis marked NEW). Deep link
  `concepts.html#<slug>`. Data: `site/data/concepts.json` from `build_graph.mjs`.

- `site/files.html` (Yuvraj's ask 2026-12-08: "all features we added should be viewable"): the
  brain as folders, read-only. Home = an overview of everything kept as files (log, daily ideas,
  digest, saved answers, health report, wiki lint, Link Doctor, TASTE/ME refresh status, concepts,
  project folders, catalogs, session rules, AGENTS.md, CHECKS, skills, HANDOFF, CLAUDE.md), a tree
  of every Brain FS file with a filter that also greps text, and a markdown reader (`[[slug]]` ->
  graph, relative links stay in the view). `#log` = LOG.md newest first with event chips, `#answers`
  = kind answer notes, `#<path>` a file, `#<folder>/` a folder (project folders list AGENTS.md
  first; Board project cards and the note panel's FOLDER open them here). Data: `data/files.json`
  + `graph.json` `brainStatus` (`brainStatus()` in `build_graph.mjs`). A new generated report or
  log goes in `brainStatus` and gets a card on the home and, if he'd check it often, a BRAIN link.

New views go in the `VIEWS` list in `site/views.js` and the nav in `site/index.html`.
`build_graph.mjs` copies `canvases/` and `views/` to `site/data/canvases.json` and `views.json`.

## Taste boards (Yuvraj's ask 2026-12-06)

"Extract taste to canvas boards" (from the note [[extract-taste-skill]], Ibelick's skill). When he
says extract the taste, taste board, break down this look or study this design, follow
`tools/extract-taste/SKILL.md`:

- The taste is **text in the note**: a `## Taste` section (above `## Raw`) with `###` Rules,
  Palette (`- #hex role: use`), Fonts, Type scale, Signature, Elements, Motion, Layout,
  Application, measured not guessed (`scripts/taste_measure.mjs` for sites, Pillow for images).
  Small inline-styled HTML specimens are fine there; nothing else.
- The board is generated from it: `python3 scripts/taste_canvas.py note <slug>` writes
  `canvases/taste-<slug>.canvas`; `profile` writes `canvases/taste-profile.canvas`, one group
  per look in the curated part of TASTE.md with its notes and a measured palette. Rerun
  `profile` whenever the curated Visual taste changes; `all` redoes every board.
- Boards show in the site's CANVAS view and open in Obsidian. Hand edits saved from the site
  are overwritten the next time the script runs for that board.
- Commit as `taste: <title>`. First example: Second brand identity.

## Editing from the site

Yuvraj can edit or delete notes on the graph site (EDIT button, or EDIT NOTE in a
note's panel, after entering his passcode). `api/edit.js` commits each change
straight to `main` as `edit: <title> (from site)` or `delete: <title> (from site)`;
changing the topic moves the file and its images. The right-click menu can also
rename notes, add a new note (`add: <title> (from site)`), rename or remove a tag
across notes in one commit, and the CUSTOMISE drawer can save the graph's look to
`site/look.json` (colours, shapes, line style, spread; per-browser tweaks stay in
localStorage). Notes added from the site have a short summary, so tidy them
(fields, `## Raw`) the next time you touch them. It needs two Vercel env vars:
`EDIT_PASSCODE` and `GITHUB_TOKEN` (fine-grained, Contents read/write on this repo
only). Because of these commits, always `git pull --rebase` before you push. The
Vercel build also runs `build_index.py`, so the served llms/TASTE/IDEAS files stay
fresh after site edits; the committed copies catch up the next time you rebuild.

## Project vault (Yuvraj's rule, 2026-11-26)

Project docs (context, to-dos, logs) live in `Documents/Vault/<Project>/` on his Mac
and Windows PC. `tools/vault-sync/brain_sync.py` (scheduled daily on each machine,
rules in its README) syncs them both ways with `projects/<slug>/` and pushes one
commit to `main`. To keep the brain uncluttered:

- Each project folder has an `AGENTS.md` contract (Yuvraj's go 2026-12-08, ICM style from
  RinDig/icm-architect): what an agent reads first and must not load, the process (brief,
  work, check, ask to log), where each output goes, and its checks. Made by
  `start_project`, `log_project` new_project and the vault sync (`ensure_agents_md`,
  backfills every vault project, never overwrites, skips when the repo already has one);
  `get_briefing` points to it and adds its Check lines. One template in two languages:
  `projectContract()` in `api/_brief.js` and `agents_md()` in `brain_sync.py`; keep them
  byte-identical (a diff makes the two machines write conflict copies).
- Each project is ONE entry: `projects/<slug>/project.md` (kind `project`). Its other
  files are "vault docs" attached to it (catalog, graph panel, llms-full, MCP), never
  separate notes. `note: <slug>` in project.md attaches them to an existing note instead.
- Don't file vault docs into `topics/`, and don't hand-edit `projects/` from a thread:
  the vault is the source of truth. A thread with no vault access may append to
  `projects/<slug>/log.md`; the next sync copies it down into the vault.
- `share:` in project.md: `full`, `summary` (only project.md) or `none`. The repo is
  public, so private projects stay `summary`.
- When a new vault project duplicates an existing project note, set `note:` in its
  project.md rather than keeping two entries.

## Daily build ideas

A scheduled task runs every morning (~9 AM IST), follows `suggestions/README.md`,
sends Yuvraj 1 to 3 build ideas combining his saved notes, and logs them in
`suggestions/YYYY-MM-DD.md` so nothing repeats. Its `suggest:` commit skips the
Vercel deploy unless notes are pending, in which case it ships them (daily flush). If he says he likes one, file it as a
`kind: idea` note and set its `**Status:**` to `picked` in the day file.

## Housekeeping

- If a topic grows past ~50 entries, suggest splitting it (e.g. `ai` into
  `ai-tools` and `ai-research`). The detector flags it and proposes the busiest tag
  inside it; `scripts/categories.mjs promote` does the moves.
- Empty `inbox/` whenever you can by moving entries to a topic.
- Never edit `INDEX.md`, `TAGS.md`, `IDEAS.md`, `LOG.md`, `catalog/`, `llms*.txt` or the
  generated blocks of `TASTE.md`, `ME.md` and `concepts/*.md` by hand; regenerate them.
