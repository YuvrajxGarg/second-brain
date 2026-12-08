#!/usr/bin/env python3
"""LOG.md: the brain's global, append-only activity log (Karpathy's "log.md", 2026-12-08).

One entry per thing that happened to the brain, oldest first, each with a fixed prefix so
it greps and parses:

    ## [2026-12-08 15:04] ingest | Godot waterfall shader (from chat) · a1b2c3d
    - A topics/gamedev/godot-waterfall-texture-array-shader.md

    grep "^## \\[" LOG.md | tail -20          the last 20 events
    grep "^## \\[2026-12" LOG.md | grep query  answers filed back this month

Entries come from the commit history on main, so every way into the brain (MCP capture,
the site, the inbox sort, the phone shortcuts, a thread, the vault sync, the Sunday check)
is logged with no extra writes, and the subject's prefix decides the event type (EVENTS
below). The file is append-only: entries already in it are never rewritten or dropped, even
when this clone is shallow; new commits are merged in by their short sha. build_index.py
runs this, so the committed copy catches up whenever a thread rebuilds.

Usage: python3 scripts/brain_log.py [--print]
"""
import os
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "LOG.md"
HEAD = """# Brain log

_Append-only. One entry per event, oldest first, written by `scripts/brain_log.py` from the
commit history on main (never edit by hand). Each entry starts with
`## [YYYY-MM-DD HH:MM] <event> | <what> · <commit>` in IST, then the files it touched._

Events: `ingest` (a note filed: capture, inbox sort, a dump), `capture` (raw drop into
inbox/ from phone, desktop or browser), `edit`, `move`, `archive`, `project` (project logs,
playtests, new projects), `query` (an answer filed back as a note), `concept` (a concept
page written or refreshed), `lint` (the weekly check), `curate` (TASTE.md / ME.md refresh),
`suggest` (daily build ideas), `sync` (vault sync), `system` (changes to the brain's own code
and rules).

Quick reads: `grep "^## \\[" LOG.md | tail -20` (latest), `grep "] ingest |" LOG.md | wc -l`
(notes filed so far), `grep "^## \\[2026-12" LOG.md | grep -c query` (answers this month).
"""
# Commit subject prefix -> event. First match wins; None = not logged.
EVENTS = [
    (r"^sync: heartbeat", None),
    (r"^chore: deploy pending", None),
    (r"^answer:", "query"),
    (r"^concept", "concept"),
    (r"^(links|lint):", "lint"),
    (r"^taste:", "curate"),
    (r"^suggest:", "suggest"),
    (r"^(log|playtest):", "project"),
    (r"^add:? project ", "project"),
    (r"^(add|file):?\s", "ingest"),
    (r"^(capture|inbox):", "capture"),
    (r"^(edit|update):", "edit"),
    (r"^move:", "move"),
    (r"^(delete|archive):", "archive"),
    (r"^(sync|vault-sync):", "sync"),
    (r"^(feat|fix|docs|site|tools|chore|rename|rules|vercel|deploy|refactor|build|api|scripts|mcp)\b", "system"),
]
WATCH = re.compile(r"^(topics|inbox|concepts|projects|canvases|views)/|^(TASTE|ME|CHECKS|CLAUDE)\.md$")
ENTRY = re.compile(r"^## \[(\d{4}-\d\d-\d\d \d\d:\d\d)\] (\w+) \| .* · ([0-9a-f]{7,})$")
MAX_FILES = 6


def event_of(subject):
    for rx, ev in EVENTS:
        if re.search(rx, subject, re.I):
            return ev
    return "system"


def git_entries():
    env = {**os.environ, "TZ": "Asia/Kolkata"}
    try:
        out = subprocess.run(
            ["git", "log", "--first-parent", "--reverse", "--date=format-local:%Y-%m-%d %H:%M",
             "--format=\x1e%h\x1f%ad\x1f%s", "--name-status", "--no-renames", "HEAD"],
            cwd=ROOT, env=env, capture_output=True, text=True, check=True).stdout
    except Exception:
        return []
    res = []
    for chunk in out.split("\x1e")[1:]:
        head, _, rest = chunk.partition("\n")
        sha, when, subject = head.split("\x1f", 2)
        ev = event_of(subject)
        if not ev:
            continue
        files = []
        for line in rest.splitlines():
            parts = line.split("\t")
            if len(parts) == 2 and WATCH.search(parts[1]) and not parts[1].endswith(".health.json"):
                files.append(f"- {parts[0]} {parts[1]}")
        if ev == "sync" and not files:
            continue
        subj = subject.replace("\n", " ").strip()
        block = [f"## [{when}] {ev} | {subj} · {sha[:7]}"] + files[:MAX_FILES]
        if len(files) > MAX_FILES:
            block.append(f"- … {len(files) - MAX_FILES} more files")
        res.append((when, sha[:7], "\n".join(block)))
    return res


def existing():
    if not OUT.exists():
        return []
    res, cur = [], None
    for line in OUT.read_text(encoding="utf-8").splitlines():
        m = ENTRY.match(line)
        if m:
            cur = [m.group(1), m.group(3)[:7], [line]]
            res.append(cur)
        elif cur and line.startswith("- "):
            cur[2].append(line)
        elif not line.strip():
            continue
        else:
            cur = None
    return [(w, s, "\n".join(b)) for w, s, b in res]


def main(argv=()):
    old = existing()
    have = {s for _, s, _ in old}
    new = [e for e in git_entries() if e[1] not in have]
    merged = sorted([(w, i, b) for i, (w, _, b) in enumerate(old)]
                    + [(w, len(old) + i, b) for i, (w, _, b) in enumerate(new)])
    text = HEAD + "\n" + "\n\n".join(b for _, _, b in merged) + "\n"
    if not OUT.exists() or OUT.read_text(encoding="utf-8") != text:
        OUT.write_text(text, encoding="utf-8")
    if "--print" in argv:
        print("\n".join(b.splitlines()[0] for _, _, b in merged[-20:]))
    print(f"brain log: {len(merged)} entries, {len(new)} new")


if __name__ == "__main__":
    main(sys.argv[1:])
