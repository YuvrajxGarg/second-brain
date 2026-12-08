#!/usr/bin/env python3
"""Is the curated part of TASTE.md / ME.md due a refresh?

The curated parts (above GENERATED:START) can't be written by code, so nothing that
files notes (MCP capture, inbox sort, the site) touches them. This counts the notes
added since each file's "_Last curated: YYYY-MM-DD" line. The Sunday check
(links/README.md step 5b) curates a file when it is due, and the health report flags it.

  python3 scripts/curate_due.py          one line per file
  python3 scripts/curate_due.py --json
Exit code 1 when any file is due.
"""
import json, re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DUE_AT = 15  # CLAUDE.md: refresh roughly every 15-20 new notes
FILES = ["TASTE.md", "ME.md"]


def status():
    added = []
    for p in (ROOT / "topics").rglob("*.md"):
        m = re.search(r"^added:\s*(\d{4}-\d{2}-\d{2})", p.read_text(encoding="utf-8", errors="replace"), re.M)
        if m:
            added.append(m.group(1))
    out = []
    for f in FILES:
        t = (ROOT / f).read_text(encoding="utf-8")
        m = re.search(r"_Last curated:\s*(\d{4}-\d{2}-\d{2})", t)
        last = m.group(1) if m else None
        new = sum(1 for a in added if last is None or a > last)
        out.append({"file": f, "last": last, "new": new, "due": new >= DUE_AT})
    return out


if __name__ == "__main__":
    s = status()
    if "--json" in sys.argv:
        print(json.dumps(s))
    else:
        for x in s:
            print(f"{x['file']}: {x['new']} notes since {x['last']}" + (" (due)" if x["due"] else ""))
    sys.exit(1 if any(x["due"] for x in s) else 0)
