#!/usr/bin/env python3
"""Concept pages: the brain's wiki layer (Karpathy's "LLM wiki", Yuvraj's go 2026-12-08).

A concept page (`concepts/<slug>.md`) is an LLM-written synthesis of what several notes
say about one theme ("3D character pipeline", "agent reliability"), with [[slug]] links to
those notes. The notes stay as they are (his words under ## Raw are never touched); the
concept page is the map on top of them. Search stays the way to find precise facts.

Each page has two parts:
  - curated (above the GENERATED marker): `## Overview`, `## Key points`, `## Open
    questions`, written and refreshed by an agent, every claim linked to a note.
  - generated (this script): the member list. Membership is code, so every way a note
    gets in (MCP capture, inbox sort, the site, a thread) updates the page on the next build:
    a note belongs when it has one of the page's `match:` tags or is listed in `notes:`,
    unless it is in `exclude:`.

Front matter:
  title: Agent reliability              2-5 words
  about: one line, what the page covers
  match: [agents, agent-reliability]    tags that pull a note in (any of)
  notes: [slug, slug]                   extra members picked by hand or by an agent
  exclude: [slug]                       never a member
  added: 2026-12-08
  synthesized: 2026-12-08               date the curated part was last rewritten ("never" = not yet)

Usage:
  python3 scripts/concepts.py            rewrite every page's member block, print one line
  python3 scripts/concepts.py check      stale pages (new members since synthesis) + proposals
  python3 scripts/concepts.py --json     the same as JSON (used by brain_lint.py and the build)
  python3 scripts/concepts.py new <slug> --title "..." --match a,b [--notes x,y] [--about "..."]
"""
import json
import re
import sys
from collections import Counter, defaultdict
from datetime import date
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import link_doctor as LD  # noqa: E402

ROOT = LD.ROOT
DIR = ROOT / "concepts"
GEN_START = "<!-- GENERATED:START (scripts/concepts.py rewrites this block) -->"
GEN_END = "<!-- GENERATED:END -->"
MIN_NOTES = 3        # a cluster this big with no page is a proposal
MAX_PROPOSALS = 10
CLUSTER_SCORE = 0.5  # Link Doctor pair score that ties two notes into a cluster
MAX_CLUSTER = 14
# Tags that say what a note is FOR or its FORMAT, not what it is ABOUT (mirrors GENERIC in
# api/_categories.js plus link_doctor PURPOSE). They never seed a concept page.
GENERIC = set(("to-try to-read inspiration reference own-project open-source product-idea "
               "internal-tool game-idea game-inspiration workflow tutorial daily-challenge website web-app "
               "desktop-app mobile-app ui visual-design plugin free concept idea tool tools resource resources "
               "list collection guide tips advice research claude ai").split()) | LD.PURPOSE
KIND_LABEL = [("project", "Built"), ("org", "Built"), ("idea", "Ideas and thoughts"), ("thought", "Ideas and thoughts"),
              ("todo", "Ideas and thoughts"), ("answer", "Answers"), ("technique", "Techniques and advice"),
              ("advice", "Techniques and advice"), ("tool", "Tools"), ("library", "Libraries and assets"),
              ("asset-source", "Libraries and assets"), ("style-ref", "References"), ("website-ref", "References"),
              ("game-ref", "References")]
KIND_LABEL = dict(KIND_LABEL)
GROUP_ORDER = ["Built", "Ideas and thoughts", "Answers", "Techniques and advice", "Tools", "Libraries and assets",
               "References", "Other"]


def as_list(v):
    return [t.strip().strip("'\"") for t in str(v or "").strip().strip("[]").split(",") if t.strip()]


def front(text):
    m = re.match(r"^---\n(.*?)\n---\n?", text, re.S)
    meta = {}
    if m:
        for line in m.group(1).splitlines():
            if ":" in line and not line.startswith(" "):
                k, v = line.split(":", 1)
                meta[k.strip()] = v.split(" #")[0].strip().strip("'\"")
    return meta, (text[m.end():] if m else text)


def load_concepts():
    out = {}
    if not DIR.exists():
        return out
    for p in sorted(DIR.glob("*.md")):
        if p.name.upper() == "README.MD":
            continue
        text = p.read_text(encoding="utf-8").replace("\r\n", "\n")
        meta, body = front(text)
        curated = body.split(GEN_START)[0]
        out[p.stem] = {
            "slug": p.stem, "path": p, "text": text, "title": meta.get("title", p.stem),
            "about": meta.get("about", ""), "match": as_list(meta.get("match")),
            "notes": as_list(meta.get("notes")), "exclude": as_list(meta.get("exclude")),
            "added": meta.get("added", ""), "synthesized": meta.get("synthesized", "never"),
            "curated": curated, "cites": sorted({m.group(1).strip() for m in LD.LINK_RE.finditer(curated)}),
        }
    return out


def note_meta(notes):
    """added date per note (link_doctor's loader keeps only some fields)."""
    out = {}
    for s, n in notes.items():
        m = re.search(r"^added:\s*(\S+)", n["text"], re.M)
        out[s] = m.group(1) if m else ""
    return out


def members_of(c, notes):
    want = set(c["match"])
    got = {s for s, n in notes.items() if want & set(n["tags"])} | {s for s in c["notes"] if s in notes}
    return sorted(got - set(c["exclude"]))


def analyse(notes=None, concepts=None):
    notes = notes if notes is not None else LD.load()
    concepts = concepts if concepts is not None else load_concepts()
    added = note_meta(notes)
    pages = []
    covered = set()
    for s, c in concepts.items():
        mem = members_of(c, notes)
        covered |= set(mem)
        syn = c["synthesized"]
        new = [m for m in mem if syn == "never" or (added.get(m, "") > syn)]
        missing = [x for x in c["notes"] if x not in notes]
        broken = [x for x in c["cites"] if x not in notes and x not in concepts]
        uncited = [m for m in mem if m not in c["cites"]]
        pages.append({
            "slug": s, "title": c["title"], "about": c["about"], "path": f"concepts/{s}.md",
            "match": c["match"], "members": mem, "new_since_synthesis": new, "synthesized": syn,
            "stale": bool(new) or syn == "never", "missing_notes": missing, "broken_links": broken,
            "uncited": uncited,
        })
    return {"pages": pages, "covered": sorted(covered), "proposals": proposals(notes, concepts, covered)}


def proposals(notes, concepts, covered):
    """3+ notes that clearly share a theme and no page covers: by tag, then by link cluster."""
    sc = LD.Scorer(notes)
    used_tags = {t for c in concepts.values() for t in c["match"]}
    topics = {n["topic"] for n in notes.values()}
    by_tag = defaultdict(list)
    for s, n in notes.items():
        for t in n["tags"]:
            by_tag[t].append(s)
    out = []

    def cohesion(group):
        g = group[:12]
        pairs = [(a, b) for i, a in enumerate(g) for b in g[i + 1:]]
        return round(sum(sc.score(a, b) for a, b in pairs) / len(pairs), 3) if pairs else 0

    for t, group in by_tag.items():
        if t in GENERIC or t in used_tags or t in topics:
            continue
        free = [s for s in group if s not in covered]
        if len(free) < MIN_NOTES:
            continue
        coh = cohesion(sorted(group))
        out.append({"name": t, "from": "tag", "match": [t], "notes": sorted(group), "uncovered": len(free),
                    "cohesion": coh, "score": round(len(free) * (0.5 + coh), 2)})

    # Link clusters among uncovered notes: wiki links or strong pair scores.
    free = [s for s in notes if s not in covered]
    adj = defaultdict(set)
    for i, a in enumerate(free):
        linked = {m.group(1).strip() for m in LD.LINK_RE.finditer(notes[a]["notes"])}
        for b in free[i + 1:]:
            if b in linked or a in {m.group(1).strip() for m in LD.LINK_RE.finditer(notes[b]["notes"])} \
                    or sc.score(a, b) >= CLUSTER_SCORE:
                adj[a].add(b)
                adj[b].add(a)
    seen = set()
    for s in free:
        if s in seen or not adj[s]:
            continue
        comp, stack = set(), [s]
        while stack:
            x = stack.pop()
            if x in comp:
                continue
            comp.add(x)
            stack.extend(adj[x] - comp)
        seen |= comp
        if MIN_NOTES <= len(comp) <= MAX_CLUSTER:
            tags = Counter(t for x in comp for t in notes[x]["tags"] if t not in GENERIC)
            top = [t for t, _ in tags.most_common(3)]
            coh = cohesion(sorted(comp))
            out.append({"name": " + ".join(top[:2]) or "cluster", "from": "links", "match": [],
                        "notes": sorted(comp), "uncovered": len(comp), "cohesion": coh,
                        "score": round(len(comp) * (0.5 + coh), 2)})

    out.sort(key=lambda p: -p["score"])
    picked = []
    for p in out:
        if any(len(set(p["notes"]) & set(q["notes"])) / len(set(p["notes"]) | set(q["notes"])) >= 0.6 for q in picked):
            continue
        p["titles"] = [notes[s]["title"] for s in sorted(p["notes"], key=lambda s: s in covered)[:8]]
        picked.append(p)
        if len(picked) >= MAX_PROPOSALS:
            break
    return picked


def member_block(c, page, notes, added):
    groups = defaultdict(list)
    new = set(page["new_since_synthesis"]) if c["synthesized"] != "never" else set()
    for s in page["members"]:
        n = notes[s]
        label = KIND_LABEL.get(n["kind"], "Other")
        why = re.sub(r"\s+", " ", n["why"]).strip()
        why = why[:110] + ("…" if len(why) > 110 else "")
        groups[label].append((added.get(s, ""), f"- [[{s}]] {n['title']}" + (f": {why}" if why else "")
                              + (" · _new since synthesis_" if s in new else "")))
    lines = [GEN_START, "## Notes in this concept", ""]
    m = len(page["members"])
    head = f"_{m} note{'s' if m != 1 else ''}"
    if c["synthesized"] == "never":
        head += ". Not synthesized yet: an agent writes the Overview above from these notes"
    elif new:
        head += f", {len(new)} new since the last synthesis ({c['synthesized']})"
    lines += [head + f". Members: notes tagged {', '.join('#' + t for t in c['match']) or '(none)'}"
              + (" plus the `notes:` list" if c["notes"] else "") + "._", ""]
    for g in GROUP_ORDER:
        if groups.get(g):
            lines += [f"### {g}", ""] + [x for _, x in sorted(groups[g], reverse=True)] + [""]
    lines.append(GEN_END)
    return "\n".join(lines)


def build(quiet=False):
    notes = LD.load()
    concepts = load_concepts()
    added = note_meta(notes)
    rep = analyse(notes, concepts)
    changed = 0
    for page in rep["pages"]:
        c = concepts[page["slug"]]
        block = member_block(c, page, notes, added)
        text = c["text"]
        if GEN_START in text:
            pre = text.split(GEN_START)[0].rstrip() + "\n\n"
            post = text.split(GEN_END, 1)[1] if GEN_END in text else "\n"
            new_text = pre + block + (post if post.strip() else "\n")
        else:
            new_text = text.rstrip() + "\n\n" + block + "\n"
        if new_text != text:
            c["path"].write_text(new_text, encoding="utf-8")
            changed += 1
    if not quiet:
        stale = sum(p["stale"] for p in rep["pages"])
        print(f"concepts: {len(rep['pages'])} pages, {len(rep['covered'])} notes covered, {stale} need a synthesis, "
              f"{len(rep['proposals'])} proposed, {changed} files rewritten")
    return rep


def check():
    rep = analyse()
    print(f"{len(rep['pages'])} concept pages, {len(rep['covered'])} notes covered\n")
    for p in rep["pages"]:
        flag = "NEEDS SYNTHESIS" if p["stale"] else "ok"
        print(f"- {p['path']} ({len(p['members'])} notes) {flag}"
              + (f": new {', '.join(p['new_since_synthesis'][:6])}" if p["new_since_synthesis"] else ""))
        for k in ("missing_notes", "broken_links"):
            if p[k]:
                print(f"    {k.replace('_', ' ')}: {', '.join(p[k])}")
    print("\nProposed concept pages (3+ notes, no page yet):")
    for i, p in enumerate(rep["proposals"], 1):
        print(f"{i}. {p['name']} ({p['uncovered']} notes, cohesion {p['cohesion']}, from {p['from']}): "
              + "; ".join(p["titles"][:6]))
    if not rep["proposals"]:
        print("(none)")


def new(argv):
    slug = argv[0]
    if not re.match(r"^[a-z0-9]+(-[a-z0-9]+)*$", slug):
        sys.exit("slug must be kebab-case")
    opt = {argv[i][2:]: argv[i + 1] for i in range(1, len(argv) - 1) if argv[i].startswith("--")}
    path = DIR / f"{slug}.md"
    if path.exists():
        sys.exit(f"{path.relative_to(ROOT)} exists")
    DIR.mkdir(exist_ok=True)
    title = opt.get("title") or slug.replace("-", " ").capitalize()
    lines = ["---", f"title: {title}", f"about: {opt.get('about', '')}",
             f"match: [{', '.join(as_list(opt.get('match')))}]"]
    if opt.get("notes"):
        lines.append(f"notes: [{', '.join(as_list(opt['notes']))}]")
    lines += [f"added: {date.today().isoformat()}", "synthesized: never", "---", "",
              "## Overview", "", "_Not synthesized yet._", ""]
    path.write_text("\n".join(lines), encoding="utf-8")
    build(quiet=True)
    print(f"made {path.relative_to(ROOT)}; now write its Overview from the members listed in it")


def main(argv):
    if argv[:1] == ["new"]:
        return new(argv[1:])
    if argv[:1] == ["check"]:
        return check()
    if "--json" in argv:
        rep = analyse()
        print(json.dumps(rep, indent=1))
        return rep
    return build()


if __name__ == "__main__":
    main(sys.argv[1:])
