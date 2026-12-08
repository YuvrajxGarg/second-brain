// Concept pages (concepts/<slug>.md): the wiki layer over the notes, Karpathy's "LLM wiki"
// (Yuvraj's go 2026-12-08). An agent writes the synthesis (## Overview, ## Key points,
// ## Open questions); scripts/concepts.py writes the member list in the GENERATED block.
// A note is a member when it has one of the page's `match:` tags or is in `notes:`, and not
// in `exclude:`. Shared by scripts/build_graph.mjs (brain.json), api/mcp.js (get_concepts,
// search) and api/_write.js / api/_fswrite.js (capture hints, concept writes).

const GEN_START = "<!-- GENERATED:START (scripts/concepts.py rewrites this block) -->";
const GEN_END = "<!-- GENERATED:END -->";
const LINK = /\[\[([^\]|]+)(\|[^\]]*)?\]\]/g;

const fmField = (text, k) => ((text.match(new RegExp(`^${k}:[ \\t]*(.*)$`, "m")) || [, ""])[1].replace(/\s+#.*$/, "").trim().replace(/^["']|["']$/g, ""));
const fmList = (v) => String(v || "").replace(/^\[|\]$/g, "").split(",").map((x) => x.trim().replace(/^["']|["']$/g, "")).filter(Boolean);
const today = () => new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date());

// One concept page from its file text.
function parseConcept(slug, text) {
  text = String(text).replace(/\r\n/g, "\n");
  const body = text.replace(/^---\n[\s\S]*?\n---\n?/, "");
  const [curated, rest = ""] = body.split(GEN_START);
  const members = [...new Set([...rest.matchAll(LINK)].map((m) => m[1].trim()))];
  return {
    slug,
    path: `concepts/${slug}.md`,
    title: fmField(text, "title") || slug,
    about: fmField(text, "about"),
    match: fmList(fmField(text, "match")),
    notes: fmList(fmField(text, "notes")),
    exclude: fmList(fmField(text, "exclude")),
    synthesized: fmField(text, "synthesized") || "never",
    members,
    text: curated.trim(),
  };
}

// The pages a note belongs to (by its tags or by name), e.g. right after a capture.
function conceptsFor(note, concepts) {
  const tags = new Set(note.tags || []);
  return (concepts || []).filter((c) => !c.exclude.includes(note.slug) && (c.notes.includes(note.slug) || c.members.includes(note.slug) || c.match.some((t) => tags.has(t))));
}

// What to tell the agent that just filed a note into those pages.
function joinHint(note, concepts) {
  const pages = conceptsFor(note, concepts);
  if (!pages.length) return "";
  return (
    `Concept pages it joins: ${pages.map((c) => `${c.title} (${c.path})`).join(", ")}. ` +
    "If this note adds something those pages don't say yet (a new step, tool, claim or a disagreement), read the page with get_concepts and rewrite its Overview / Key points / Open questions with write_file, linking the note as [[" + note.slug + "]]. Keep everything from the GENERATED marker down as it is. Skip it if the note only repeats what the page says.\n"
  );
}

// Guard for write_file on concepts/<slug>.md: keep the member block, stamp the synthesis
// date, every [[link]] must point at a note or another page. Returns { text } or { errors }.
function gateConcept(text, before, exists) {
  const errors = [];
  text = String(text).replace(/\r\n/g, "\n");
  if (!/^---\n[\s\S]*?\n---/.test(text)) errors.push("no frontmatter: --- title / about / match / notes / added / synthesized --- (see concepts/README.md)");
  const title = fmField(text, "title");
  if (!title) errors.push("title is missing (2-5 words)");
  else if (title.split(/\s+/).length > 5 || /[:,;]/.test(title)) errors.push(`title '${title}' should be 2-5 words, no punctuation`);
  if (!fmField(text, "about")) errors.push("about is missing: one line on what the page covers");
  if (!/^## Overview/m.test(text)) errors.push("## Overview is missing: the synthesis, every claim linked to a note with [[slug]]");
  const curated = text.split(GEN_START)[0];
  const bad = [...curated.matchAll(LINK)].map((m) => m[1].trim()).filter((s) => !exists(s));
  if (bad.length) errors.push(`links to notes that don't exist: ${[...new Set(bad)].join(", ")} (use exact slugs from search)`);
  if (![...curated.matchAll(LINK)].length) errors.push("no [[slug]] links: a concept page is a synthesis of notes, so cite them");
  if (errors.length) return { errors };
  // The member list is code's job: keep the old block (the next build refreshes it).
  const oldBlock = before && before.includes(GEN_START) ? before.slice(before.indexOf(GEN_START)) : "";
  let out = curated.replace(/\s+$/, "") + "\n";
  if (oldBlock) out += "\n" + oldBlock.replace(/\s+$/, "") + "\n";
  out = /^synthesized:/m.test(out) ? out.replace(/^synthesized:.*$/m, `synthesized: ${today()}`) : out.replace(/\n---\n/, `\nsynthesized: ${today()}\n---\n`);
  if (!/^added:/m.test(out)) out = out.replace(/\nsynthesized:/, `\nadded: ${today()}\nsynthesized:`);
  return { text: out };
}

function conceptLines(concepts) {
  return (concepts || []).map((c) => `${c.slug} | ${c.title} | ${c.members.length} notes | ${c.about}${c.synthesized === "never" ? " | not synthesized yet" : ""}`);
}

module.exports = { GEN_START, GEN_END, parseConcept, conceptsFor, joinHint, gateConcept, conceptLines };
