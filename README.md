# Second Brain

A plain-markdown second brain. Anything worth remembering (links, notes, ideas,
bookmarks, quotes, tools, books) gets dumped in chat, and Claude files it here as
one small markdown file, grouped by topic and tagged so it can be found again.

**Links for AI agents** (give any AI one of these):

| What | Link |
|---|---|
| MCP server (connect it as a custom connector, no auth, read-only) | `https://vault.pxlvzn.in/mcp` |
| Same server with writing on (Yuvraj only, secret key) | `https://vault.pxlvzn.in/mcp?key=<CAPTURE_KEY>` |
| Writing limited to one project (for a project's own agent) | `https://vault.pxlvzn.in/mcp?key=<CAPTURE_KEY>&project=<slug>` |
| Session rules to paste into other projects and agents | [tools/session-rules/README.md](tools/session-rules/README.md) |
| Start here, how to use the brain | https://vault.pxlvzn.in/AGENTS.md |
| Index of everything (llmstxt.org) | https://vault.pxlvzn.in/llms.txt |
| Every note in one file | https://vault.pxlvzn.in/llms-full.txt |
| Taste profile / ideas | https://vault.pxlvzn.in/TASTE.md, https://vault.pxlvzn.in/IDEAS.md |
| Checks for agents | https://vault.pxlvzn.in/CHECKS.md (mistakes agents made, each turned into a check) |
| JSON of everything | https://vault.pxlvzn.in/data/brain.json |

- **Browse:** [INDEX.md](INDEX.md) by topic, [TAGS.md](TAGS.md) by tag.
- **Site:** [vault.pxlvzn.in](https://vault.pxlvzn.in) (the old brainy.pxlvzn.in still works), built from [site/](site/) on Vercel.
  Every page loads [site/base.css](site/base.css) first (tokens, scrollbars, tabs), so it all looks like one site.
  The **Graph** is an Obsidian-style map of every note, tag and topic. **Board** is a
  Kanban of ideas, projects and reading (drag a card to change its stage; project cards
  show their next steps and playtests), **Timeline**
  replays every note on the day it was saved, **Canvas** holds moodboards
  ([canvases/](canvases/), JSON Canvas; AUTO builds one from a tag, a kind, a note's
  links, a technique's steps as a flow, or clusters of linked notes) and **Gallery** shows saved views
  ([views/](views/)), including the **Asset library**: everything tagged with a `kit`
  area (LUTs and grading, sound, VFX, motion, shoot and DIT, edit tools, 3D, 2D),
  searchable by look. Ctrl/Cmd+K opens a command palette on every page, and the graph
  brings back one unread save a day. Notes can be edited on the site (passcode), and
  the **INBOX** button sorts unsorted captures with Claude in one commit (`api/sort.js`).
- **Links:** every note links 2 or 3 related notes under `## Notes`.
  [LINKS.md](LINKS.md) is the Link Doctor report (health score, broken and one-way
  links, proposed links), made by `scripts/link_doctor.py`. Proposals are answered on
  the site (LINK DOCTOR, key D), and a weekly check runs every Sunday
  ([links/](links/)).
- **Concept pages, log and lint** (from Karpathy's LLM-wiki idea): [concepts/](concepts/)
  holds one page per theme ("3D character pipeline", "Agent reliability", "Browser games"):
  an agent-written synthesis of what the notes say, every claim linked to its note, with a
  member list code keeps current. They're the map; search is still the way to exact facts.
  [LOG.md](LOG.md) is an append-only line per event (`ingest`, `query`, `concept`, `lint`...)
  built from the commit history. An answer an AI gave from several notes can be filed back
  as a note of its own (`kind: answer`, MCP `file_answer`). The Sunday check adds a wiki
  lint ([health/lint.md](health/lint.md)): contradictions, stale claims, orphans and
  concept pages that are behind or missing.
- **Projects:** [projects/](projects/) holds one folder per project of his (every
  `kind: project` note has one), synced each night from `Documents/Vault` on his Mac
  (9:30 PM) and PC (10 PM) by [tools/vault-sync](tools/vault-sync/). Each folder has a
  `project.md` (`note: <slug>` attaches it to the existing note), and public
  (`share: full`) ones also a `log.md` and an `AGENTS.md`: the project's contract for
  agents (what to read first, what not to load, the process, where outputs go, its
  checks). Private ones stay `share: summary`, so only `project.md` is in this repo.
  The folder shows as FOLDER in a note's panel and on the Board's project cards.
  Saying "log this to my brain" adds a dated entry to that project's `log.md`; "log
  this playtest" adds one entry per build played to a game's `playtests.md` (what
  worked, broke, felt, and what to fix next).
- **Using it while building:** before working on a project, an agent calls the MCP tool
  `get_briefing` (or `node scripts/brain.mjs brief <project>`) and gets one lean brief:
  where it's at, past mistakes, checks, the taste that applies and the saved notes that
  fit. An idea becomes a project in one step (START AS PROJECT on the site, the MCP tool
  `start_project`, or `node scripts/brain.mjs start <idea>`), with the related notes
  pre-linked. The daily unread pick and the site's FROM YOUR PILE card prefer saves that
  fit what he's building now, and every Sunday a digest ([digests/](digests/)) arrives
  with the link check as one notification. Skill: [tools/project-briefing](tools/project-briefing/SKILL.md).
- **For AI tools:** start at [AGENTS.md](AGENTS.md). [TASTE.md](TASTE.md) is the
  taste profile, [catalog/](catalog/) groups notes by kind ([kit.md](catalog/kit.md) is
  the asset library), [IDEAS.md](IDEAS.md)
  lists ideas and to-dos, and `https://vault.pxlvzn.in/mcp` is an MCP server any
  AI app can connect to (compact answers: taste summary first, fetch for detail).
- **The brain as files (Brain FS):** the MCP server also works like a folder. `ls`,
  `read_file` and `grep` browse notes, project docs, skills and rule files straight from
  `main` (so nothing waits for a deploy), and every file is an MCP resource
  (`brain://<path>`, skills as `skill://<name>/SKILL.md`), so clients that mount MCP
  servers as folders see it too. With the key, `write_file`, `append_file`, `move_file`
  and `delete_file` edit it safely: markdown only, notes must pass the filing check,
  rules/skills/generated files are protected, deletes go to `.archive/`, one commit each.
  `&project=<slug>` limits writing to one project. Code: [api/_fs.js](api/_fs.js),
  [api/_fswrite.js](api/_fswrite.js).
- **Session rules:** every chat that uses the brain briefs first (`get_briefing`), and
  right after a finished task, verdict or decision asks once "Log this to your brain?";
  nothing is logged without a yes. The server sends this to every client, read tools
  end with a one-line reminder, and [tools/session-rules](tools/session-rules/README.md)
  has the same rules to paste into Claude projects, `~/.claude/CLAUDE.md` and other agents.
- **Me:** [ME.md](ME.md), a personality read, stats and insights for Yuvraj himself
  (with charts at [vault.pxlvzn.in/me.html](https://vault.pxlvzn.in/me.html)).
- **Daily ideas:** [suggestions/](suggestions/) holds the build ideas a scheduled
  task sends Yuvraj every morning, made from combinations of his saved notes, plus one
  unread save from his pile (one that fits an active project when there is one).
- **Build your own:** [HANDOFF.md](HANDOFF.md) explains how to clone and set up this
  whole system for yourself (engine only, no notes): repo, Claude project, site, MCP
  connector (with Brain FS and writing), session rules, vault sync and the skills.
- **Rules:** [CLAUDE.md](CLAUDE.md) explains how entries are filed, tagged, linked and searched.
- **Checks:** when an agent repeats a mistake it becomes a check, not another rule
  line: [CHECKS.md](CHECKS.md) for every agent, a project's `checks.md` for one
  project (MCP `get_checks`). The [mistakes-to-checks](tools/mistakes-to-checks/SKILL.md)
  skill adds them, and [scripts/check_notes.py](scripts/check_notes.py) enforces the
  filing rules before every commit.
- **Capture from any chat:** say "save this to my brain" in any Claude chat. The
  [capture-to-brain](tools/capture-to-brain/SKILL.md) skill files it as a note through
  the MCP server's `capture` tool (writing is on when the connector URL carries the
  key), the GitHub connector, or a shell. Project work goes to log-to-brain instead.
- **Quick capture:** [tools/quick-capture](tools/quick-capture/) is a browser
  extension that saves links, notes, images and videos to `inbox/` in one click or
  from the right-click menu.
- **Phone and desktop capture:** [tools/device-capture](tools/device-capture/) has an
  iPhone Share Sheet shortcut, an Action Button voice note, and clipboard/screenshot
  hotkeys for Mac and Windows, plus right-click items (Save to Brain on the Mac, Send
  to → Second Brain on Windows). They post to `https://vault.pxlvzn.in/api/capture`
  (locked by the capture key), which drops each capture into `inbox/` to be filed.
- **Categories grow on their own:** when a tag gets busy (8 notes, or 6 for one of his
  own orgs like Revolio), it's proposed as its own topic folder. Say yes (MAKE CATEGORY
  in LINK DOCTOR, or "promote revolio" in chat) and every note with that tag moves in,
  with its own colour; links keep working. The Sunday check lists new proposals, and
  captures tagged for a category are filed into it. Logic: [api/_categories.js](api/_categories.js),
  shell: `node scripts/categories.mjs check | promote <name> | dismiss <name>`,
  settings: [categories.json](categories.json).
- **Entries:** `topics/<topic>/<slug>.md`, named by what the thing is (no date; the
  date is in `added:`), each with YAML frontmatter (`title`, `type`, `topic`, `tags`,
  `kind`, `why`, `style`, `kit`, `source`, `added`).
- **Offline:** `brain pixel art` on the Mac or PC searches every note and the local
  vault with no internet ([scripts/brain_search.py](scripts/brain_search.py), set up with
  `brain_sync.py shortcut`). On the iPhone, add
  [vault.pxlvzn.in/search.html](https://vault.pxlvzn.in/search.html) to the home screen;
  the site keeps an offline copy.
- **Health and backups:** the Sunday link check also sends a health report (link
  health, deploys vs the batch rule, MCP token cost, vault sync per computer, backups)
  in the same message ([health/](health/)). Each computer writes a weekly git bundle
  backup to `Documents/Vault/.backups/`.
- **Deploys:** every note is pushed to `main` right away, but the site rebuilds in
  batches: once 5 notes are pending, when code changes, on the morning ideas run, or
  on a `[deploy]` commit ([scripts/vercel_ignore.sh](scripts/vercel_ignore.sh)).
  Project docs count toward the batch like notes, except `project.md`, `log.md`,
  `playtests.md` and `todo.md`, which deploy at once since briefings read them.

Fix links and rebuild the index after adding entries:

```sh
python3 scripts/link_doctor.py --fix
python3 scripts/build_index.py
```

Preview the graph locally:

```sh
node scripts/build_graph.mjs && python3 -m http.server -d site 8000
```
