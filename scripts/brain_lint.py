#!/usr/bin/env python3
"""Wiki lint for the Sunday check (Karpathy's "lint" pass, Yuvraj's go 2026-12-08).

Finds what code can find, and lists what only a reader can judge, for the weekly agent:

  - orphans: notes with no links in or out (from the Link Doctor)
  - concept pages: pages whose synthesis is behind their members, broken links in them, and
    clusters of 3+ notes with no page yet (scripts/concepts.py)
  - stale claims: wording that dates ("not released yet", "coming soon", "currently",
    "beta", prices) in notes old enough that it may no longer hold; projects marked
    in progress with no activity in 60 days; ideas left at exploring/doing for 45 days
  - contradictions: hard ones code can prove (a project note and its project.md disagree
    on state; an idea marked doing whose project is archived) and candidate pairs for the
    agent to read (closely related advice/technique/thought notes, same concept page)

Judged-fine items go in health/lint-ok.json ({"pairs": {"a|b": "why"}, "claims":
{"slug": "why"}}) and are not flagged again. Writes health/lint.md; --json prints the data.

Usage: python3 scripts/brain_lint.py [--json] [--quiet]
"""
import json
import re
import subprocess
import sys
from datetime import date, datetime
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import link_doctor as LD  # noqa: E402
import concepts as CO  # noqa: E402

ROOT = LD.ROOT
OUT = ROOT / "health" / "lint.md"
OK_FILE = ROOT / "health" / "lint-ok.json"
STALE_PROJECT_DAYS = 60
STALE_IDEA_DAYS = 45
MAX_PAIRS = 8
PAIR_SCORE = 0.45
JUDGE_KINDS = {"advice", "technique", "thought", "answer", "idea"}
# (pattern, min age in days before it's worth re-checking, what to check)
DATING = [
    (r"not (yet )?(released|open[- ]sourced|out)|no repo (link )?yet|coming soon|waitlist|"
     r"said he'?d open[- ]source|once (he|she|they)'?d checked|asked testers", 21, "may have shipped since"),
    (r"\b(beta|alpha|early access|preview)\b", 45, "may be out of beta or gone"),
    (r"\b(currently|right now|at the moment|as of now|the latest|newest|state of the art|sota)\b", 60,
     "a 'now' claim that may have moved on"),
    (r"[$₹€£]\s?\d|\bper month\b|/mo\b|\bfree tier\b|\bpricing\b", 90, "prices change"),
]


def days_since(d):
    try:
        return (date.today() - datetime.strptime(d[:10], "%Y-%m-%d").date()).days
    except Exception:
        return None


def field(text, k):
    m = re.search(rf"^{k}:[ \t]*(.*)$", text, re.M)
    return m.group(1).split(" #")[0].strip().strip("'\"") if m else ""


def last_touch(path):
    try:
        out = subprocess.run(["git", "log", "-1", "--format=%ad", "--date=short", "--", str(path)], cwd=ROOT,
                             capture_output=True, text=True).stdout.strip()
        return out or ""
    except Exception:
        return ""


def load_ok():
    try:
        d = json.loads(OK_FILE.read_text(encoding="utf-8"))
    except Exception:
        d = {}
    return {"pairs": d.get("pairs") or {}, "claims": d.get("claims") or {}}


def project_activity(slug):
    """Newest dated heading in projects/<slug>/log.md or playtests.md."""
    best = ""
    for f in ("log.md", "playtests.md"):
        p = ROOT / "projects" / slug / f
        if p.exists():
            for m in re.finditer(r"^##\s+(\d{4}-\d\d-\d\d)", p.read_text(encoding="utf-8"), re.M):
                best = max(best, m.group(1))
    return best


def lint():
    notes = LD.load()
    ok = load_ok()
    rep = LD.audit(notes)
    con = CO.analyse(notes)
    out = {"orphans": [o["note"] for o in rep["orphans"]], "concepts": {}, "stale": [], "contradictions": [],
           "pairs": []}

    out["concepts"] = {
        "stale": [{"page": p["path"], "new": p["new_since_synthesis"]} for p in con["pages"] if p["stale"]],
        "broken": [{"page": p["path"], "links": p["broken_links"] + p["missing_notes"]} for p in con["pages"]
                   if p["broken_links"] or p["missing_notes"]],
        "missing": [{"name": p["name"], "notes": p["notes"], "uncovered": p["uncovered"], "titles": p["titles"], "from": p["from"]}
                    for p in con["proposals"][:5]],
        "covered": len(con["covered"]), "pages": len(con["pages"]),
    }

    # Stale claims
    for s, n in notes.items():
        if s in ok["claims"]:
            continue
        added = field(n["text"], "added")
        age = days_since(added) or 0
        text = " ".join([n["summary"], n["notes"]])
        for rx, min_age, what in DATING:
            m = re.search(rx, text, re.I)
            if m and age >= min_age:
                out["stale"].append({"note": s, "title": n["title"], "why": f"says \"{m.group(0)}\" ({age} days old): {what}"})
                break
        kind, state, stage = n["kind"], field(n["text"], "state").lower(), field(n["text"], "stage").lower()
        if kind == "project" and re.match(r"(in progress|building|prototype|wip)", state):
            last = max(project_activity(s), last_touch(n["path"]), added)
            d = days_since(last)
            if d is not None and d >= STALE_PROJECT_DAYS:
                out["stale"].append({"note": s, "title": n["title"], "why": f"state '{state}' but nothing logged for {d} days"})
        if kind in ("idea", "todo") and stage in ("exploring", "doing"):
            d = days_since(last_touch(n["path"]) or added)
            if d is not None and d >= STALE_IDEA_DAYS:
                out["stale"].append({"note": s, "title": n["title"], "why": f"stage '{stage}' untouched for {d} days"})

    # Hard contradictions
    for pm in sorted((ROOT / "projects").glob("*/project.md")):
        t = pm.read_text(encoding="utf-8")
        target = field(t, "note") or pm.parent.name
        n = notes.get(target)
        ps, ns = field(t, "state").lower(), (field(n["text"], "state").lower() if n else "")
        if n and ps and ns and ps.split(" (")[0] != ns.split(" (")[0]:
            out["contradictions"].append({"a": target, "b": str(pm.relative_to(ROOT)),
                                          "why": f"state '{ns}' in the note, '{ps}' in project.md"})
    for s, n in notes.items():
        if n["kind"] in ("idea", "todo") and field(n["text"], "stage").lower() == "doing":
            for m in LD.LINK_RE.finditer(n["notes"]):
                tgt = notes.get(m.group(1).strip())
                if tgt and tgt["kind"] == "project" and field(tgt["text"], "state").lower().startswith("archived"):
                    out["contradictions"].append({"a": s, "b": tgt["slug"], "why": "idea is 'doing' but its project is archived"})

    # Candidate pairs for the agent to read: close notes that both make claims.
    sc = LD.Scorer(notes)
    same_concept = {}
    for p in con["pages"]:
        for m in p["members"]:
            same_concept.setdefault(m, set()).add(p["slug"])
    claimers = sorted(s for s, n in notes.items() if n["kind"] in JUDGE_KINDS)
    cands = []
    for i, a in enumerate(claimers):
        for b in claimers[i + 1:]:
            if LD.pair_key(a, b) in ok["pairs"]:
                continue
            score = sc.score(a, b)
            shared = same_concept.get(a, set()) & same_concept.get(b, set())
            if score >= PAIR_SCORE or (shared and score >= PAIR_SCORE - 0.1):
                cands.append({"a": a, "b": b, "score": score, "concept": sorted(shared)})
    cands.sort(key=lambda c: -c["score"])
    out["pairs"] = cands[:MAX_PAIRS]
    out["counts"] = {"orphans": len(out["orphans"]), "stale": len(out["stale"]),
                     "contradictions": len(out["contradictions"]), "pairs": len(out["pairs"]),
                     "concepts_stale": len(out["concepts"]["stale"]), "concepts_missing": len(out["concepts"]["missing"])}
    out["_titles"] = {s: n["title"] for s, n in notes.items()}
    return out


def markdown(r):
    t = r["_titles"]
    name = lambda s: f"[[{s}]] {t.get(s, '')}".strip()
    c = r["counts"]
    L = ["# Wiki lint", "",
         f"_Generated {date.today().isoformat()} by `scripts/brain_lint.py` for the Sunday check "
         "(steps in `links/README.md`). Judged-fine items go in `health/lint-ok.json`._", "",
         f"{c['contradictions']} contradictions · {c['pairs']} pairs to read · {c['stale']} stale claims · "
         f"{c['orphans']} orphans · {c['concepts_stale']} concept pages behind · {c['concepts_missing']} missing concept pages",
         "", "## Contradictions (code can prove these)", ""]
    L += [f"- {name(x['a'])} vs `{x['b']}`: {x['why']}" for x in r["contradictions"]] or ["None."]
    L += ["", "## Pairs to read (do they disagree?)", ""]
    L += [f"- {name(x['a'])} <-> {name(x['b'])} (score {x['score']}"
          + (f", both in {', '.join(x['concept'])}" if x["concept"] else "") + ")" for x in r["pairs"]] or ["None."]
    L += ["", "## Stale claims (re-check, don't rewrite his words)", ""]
    L += [f"- {name(x['note'])}: {x['why']}" for x in r["stale"]] or ["None."]
    L += ["", "## Concept pages", ""]
    L += [f"- `{x['page']}` is behind: new members {', '.join(x['new'][:8]) or '(never synthesized)'}" for x in r["concepts"]["stale"]]
    L += [f"- `{x['page']}` broken links: {', '.join(x['links'])}" for x in r["concepts"]["broken"]]
    L += [f"- Missing page? **{x['name']}** ({x['uncovered']} notes on no page, by {x['from']}): {'; '.join(x['titles'][:6])}"
          for x in r["concepts"]["missing"]]
    L += ["", "## Orphans (no links in or out)", ""]
    L += [f"- {name(s)}" for s in r["orphans"]] or ["None."]
    return "\n".join(L) + "\n"


def main(argv=()):
    r = lint()
    if "--json" in argv:
        print(json.dumps({k: v for k, v in r.items() if k != "_titles"}, indent=1))
        return r
    OUT.parent.mkdir(exist_ok=True)
    OUT.write_text(markdown(r), encoding="utf-8")
    c = r["counts"]
    if "--quiet" not in argv:
        print(f"wiki lint: {c['contradictions']} contradictions, {c['pairs']} pairs to read, {c['stale']} stale claims, "
              f"{c['orphans']} orphans, {c['concepts_stale']} concept pages behind, {c['concepts_missing']} missing")
    return r


if __name__ == "__main__":
    main(sys.argv[1:])
