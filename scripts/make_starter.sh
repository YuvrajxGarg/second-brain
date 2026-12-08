#!/usr/bin/env bash
# Builds the clean "brain-starter" engine (no notes, no personal data) from this repo's main,
# for the "Make your own brain" site (brain.pxlvzn.in, setup-site/). Usage:
#   bash scripts/make_starter.sh <out-dir>        # writes a fresh tree into <out-dir>
# Then commit <out-dir> and push it to YuvrajxGarg/brain-starter (a public template repo).
# Keeps: every script, api/, site/, tools/, skills, rules. Drops: notes, projects, logs,
# canvases, digests, suggestions, health history, personal curated text.
set -euo pipefail
OUT="${1:?usage: make_starter.sh <out-dir>}"
SRC="$(cd "$(dirname "$0")/.." && pwd)"
rm -rf "$OUT"; mkdir -p "$OUT"
git -C "$SRC" archive HEAD | tar -x -C "$OUT"
cd "$OUT"

# 1. notes and everything made from them
for d in topics/*/; do find "$d" -mindepth 1 -delete; touch "$d.gitkeep"; done
# personal categories go; keep the starter topics plus gamedev
for t in revolio video-editing animation; do rm -rf "topics/$t"; done
find inbox -mindepth 1 ! -name .gitkeep -delete 2>/dev/null || true; touch inbox/.gitkeep
rm -rf projects .archive catalog setup-site
mkdir -p projects && touch projects/.gitkeep
find concepts -name '*.md' ! -name README.md -delete
find canvases -name '*.canvas' -delete; touch canvases/.gitkeep
find views -name '*.json' ! -name asset-library.json -delete
find suggestions digests -name '20*.md' -delete
rm -f health/latest.md health/history.jsonl health/lint.md
echo '{}' > health/lint-ok.json
echo '{ "pairs": {} }' > links/dismissed.json
rm -f site/look.json LINKS.md LOG.md INDEX.md TAGS.md IDEAS.md llms.txt llms-full.txt
cat > categories.json <<'JSON'
{
  "mode": "propose",
  "colors": {},
  "dismissed": {},
  "created": {}
}
JSON

# 2. curated personal text -> empty starter sections (generated blocks stay)
reset_curated() { # file, heading
  python3 - "$1" "$2" <<'PY'
import sys, re, datetime
p, title = sys.argv[1], sys.argv[2]
s = open(p).read()
i = s.find("<!-- GENERATED:START")
tail = s[i:] if i >= 0 else ""
tail = re.sub(r"(<!-- GENERATED:START[^\n]*-->).*?(<!-- GENERATED:END)", r"\1\n\2", tail, flags=re.S)
head = f"""# {title}

_Last curated: {datetime.date.today()}, from 0 notes (fresh brain: Claude fills this in after the first interview)._

## Who I am

## Visual taste

## What I make

## Stack and tools

"""
open(p, "w").write(head + tail)
PY
}
reset_curated TASTE.md "Taste profile"
reset_curated ME.md "Me"
python3 - <<'PY'
import re
p = "CHECKS.md"; s = open(p).read()
# keep intro + table headers, drop table rows
out, in_table, seen_sep = [], False, False
for line in s.splitlines():
    if line.startswith("|"):
        if not in_table: in_table, seen_sep = True, False; out.append(line); continue
        if not seen_sep: out.append(line); seen_sep = True; continue
        continue
    in_table = False; out.append(line)
open(p, "w").write("\n".join(out) + "\n")
PY

# 3. a first-run guide for the new owner's Claude
cat > SETUP.md <<'MD'
# Make it yours (for Claude, on the first chat)

This repo is a fresh copy of a second-brain engine (from brain.pxlvzn.in). It has no notes.
When the new owner sends their first message, do this once:

1. Ask for anything missing: their name, GitHub repo (owner/name), site link (their
   `*.vercel.app` link or own domain) and time zone.
2. Replace the original owner's details everywhere: grep -rIl for `YuvrajxGarg`, `vault.pxlvzn.in`,
   `brainy.pxlvzn.in`, `pxlvzn`, `Yuvraj` and `Revolio`, and put in theirs (SITE and RAW in
   scripts/build_index.py, GH / repo / site in scripts/build_graph.mjs, SITE in api/*.js,
   serverInfo and SESSION_RULES in api/mcp.js, site/*.html and site/*.js, tools/*, links/ and
   suggestions/ READMEs). The API already uses this repo on Vercel (VERCEL_GIT_REPO_ID).
3. In CLAUDE.md, AGENTS.md and README.md: drop rules and text that only applied to the
   original owner (named private projects, their orgs, their connectors, their dated asks)
   but keep every general rule (filing, short titles, slugs, AI-readable fields, links, inbox,
   batched deploys, graph site and views, daily ideas, project vault, checks).
4. Run `python3 scripts/link_doctor.py`, `python3 scripts/build_index.py` and
   `node scripts/build_graph.mjs` to check they work on an empty brain. Commit
   `setup: make it mine` and push to main.
5. Interview them with 5 short questions (what they do, what they want to save, what they
   make, which looks they like, which apps and AIs they use). Write their first notes and the
   curated top of TASTE.md and ME.md from the answers. Then delete this file.
MD

echo "starter ready in $OUT: $(find . -type f | wc -l) files"
grep -rIl "YuvrajxGarg\|pxlvzn" . | head -40 | sed 's/^/  still names the original owner (SETUP.md step 2 fixes): /' || true
