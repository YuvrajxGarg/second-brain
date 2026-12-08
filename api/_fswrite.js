// Brain FS phase 2: safe writing (Yuvraj's go 2026-12-08). Listed only with ?key= like
// the other write tools. Every call is one commit to main through the GitHub API.
//
// Rules, enforced here rather than trusted to the agent:
// - Markdown only (.md). No dot folders, no new topic folders.
// - Writable: topics/<topic>/<slug>.md (notes), inbox/<name>.md, concepts/<slug>.md
//   (concept pages: synthesis only, the GENERATED member block is kept), projects/<slug>/**.md.
//   Everything else is protected: generated files, rules (CLAUDE/AGENTS/CHECKS/TASTE),
//   skills, site code, suggestions, digests, health, canvases and views.
// - Notes must pass the filing rules (same check as `capture`); an edit may not add new
//   problems or drop his words under ## Raw.
// - projects/: the project must exist (log_project new_project / start_project make it),
//   share: summary/none projects are refused (the repo is public), and project.md can't be
//   archived. The daily vault sync copies changes down into Documents/Vault.
// - Deleting archives: notes go to .archive/<date>/<path>, project docs to
//   projects/.archive/<date>/<slug>/..., both hidden from the file tools. Never a hard delete.
// - ?project=<slug> in the connector URL limits writes to projects/<slug>/.
// - Text that looks like a key or token is refused.

const W = require("./_write.js");
const CC = require("./_concepts.js");

const MAX = 200_000;
const SECRET = /(sk-[A-Za-z0-9_-]{20,}|ghp_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{20,}|AKIA[0-9A-Z]{16}|xox[abpr]-[A-Za-z0-9-]{10,}|-----BEGIN [A-Z ]*PRIVATE KEY|(postgres|mysql|mongodb(\+srv)?):\/\/[^\s:]+:[^\s@]+@)/;
const IMG = /\.(png|jpe?g|gif|webp)$/i;
const TAG = " (via brain FS)";

async function liveTree() {
  const ref = await W.gh("GET", `/git/ref/heads/main`);
  const t = await W.gh("GET", `/git/trees/${ref.object.sha}?recursive=1`);
  const blobs = new Map(t.tree.filter((x) => x.type === "blob").map((x) => [x.path, x.sha]));
  return { blobs };
}

function scopeOf(req) {
  let q = req.query && req.query.project;
  if (!q) {
    try { q = new URL(req.url || "/", "http://x").searchParams.get("project"); } catch {}
  }
  return q ? W.slugify(Array.isArray(q) ? q[0] : q, 12) : null;
}

const clean = (p) => String(p || "").trim().replace(/^brain:\/\//, "").replace(/^\/+/, "").replace(/\/{2,}/g, "/");

// Which zone a path is in, or why it can't be written.
function zoneOf(path) {
  if (!path) return { error: "Give a path." };
  if (path.split("/").some((s) => !s || s.startsWith("."))) return { error: `Bad path '${path}': no empty, '.' or '..' parts or hidden folders.` };
  if (!/\.md$/.test(path)) return { error: "Only markdown (.md) files can be written. Images and other files stay with the tools that make them." };
  let m = /^topics\/([a-z0-9-]+)\/([^/]+)\.md$/.exec(path);
  if (m) return { zone: "note", topic: m[1], slug: m[2] };
  m = /^inbox\/([^/]+)\.md$/.exec(path);
  if (m) return { zone: "inbox", slug: m[1] };
  m = /^projects\/([^/]+)\/(.+)\.md$/.exec(path);
  if (m) return { zone: "project", project: m[1], rest: m[2] + ".md" };
  m = /^concepts\/([a-z0-9]+(?:-[a-z0-9]+)*)\.md$/.exec(path);
  if (m && m[1] !== "readme") return { zone: "concept", slug: m[1] };
  return { error: `'${path}' is protected (generated files, rules, skills, site files). Writable: topics/<topic>/<slug>.md, inbox/<name>.md, concepts/<slug>.md, projects/<slug>/**.md.` };
}

function checkScope(z, scope) {
  if (scope && !(z.zone === "project" && z.project === scope)) return `This connection is limited to projects/${scope}/ (?project=${scope} in its URL).`;
  return null;
}

async function projectGuard(z, blobs) {
  if (!blobs.has(`projects/${z.project}/project.md`)) return `No project '${z.project}'. Make it first with log_project (new_project) or start_project; then write its docs.`;
  const pm = await W.getFile(`projects/${z.project}/project.md`).catch(() => "");
  const share = W.field(pm, "share") || "full";
  if (share !== "full") return `projects/${z.project} is share: ${share}: its docs stay in his vault only (this repo is public). Nothing written.`;
  return null;
}

const section = (text, h) => {
  const m = new RegExp(`^## ${h}[ \\t]*\\n`, "m").exec(text);
  if (!m) return "";
  const rest = text.slice(m.index + m[0].length);
  const nx = rest.search(/^## /m);
  return (nx < 0 ? rest : rest.slice(0, nx)).trim();
};
const fmList = (v) => W.list(String(v || "").replace(/^\[|\]$/g, ""));

function noteProblems(text, z, topics, kinds, stages) {
  if (!/^---\n[\s\S]*?\n---/.test(text)) return ["no frontmatter: start with --- title/type/topic/tags/kind/why ... --- (templates/entry.md)"];
  const f = (k) => W.field(text, k);
  const a = {
    title: f("title"), type: f("type"), kind: f("kind"), why: f("why"), stage: f("stage"), topic: f("topic"),
    tags: fmList(f("tags")), kit: fmList(f("kit")), source: f("source"),
    summary: section(text, "Summary"), raw: section(text, "Raw"),
  };
  const out = W.problems(a, kinds, stages, topics);
  if (z.zone === "note") {
    if (a.topic !== z.topic) out.push(`topic: is '${a.topic}' but the file is in topics/${z.topic}/; they must match (move_file changes both)`);
    if (!W.KEBAB.test(z.slug)) out.push(`file name '${z.slug}' must be a kebab-case slug, name first, no date`);
  }
  return out;
}

// For a note: new problems only (old notes may predate a rule), and his words kept.
function noteGate(text, before, z, topics, kinds, stages) {
  if (z.zone === "inbox") {
    const raw = before && section(before, "Raw");
    return raw && !text.includes(raw) ? ["## Raw must keep exactly what he sent"] : [];
  }
  if (z.zone !== "note") return [];
  let probs = noteProblems(text, z, topics, kinds, stages);
  if (before) {
    const old = new Set(noteProblems(before, z, topics, kinds, stages));
    probs = probs.filter((p) => !old.has(p));
    const raw = section(before, "Raw");
    if (raw && !text.includes(raw)) probs.push("## Raw must keep exactly what he sent (his words are never dropped)");
  }
  return probs;
}

const topicsOf = (blobs) => [...new Set([...blobs.keys()].map((p) => /^topics\/([a-z0-9-]+)\//.exec(p)).filter(Boolean).map((m) => m[1]))];
const imagesOf = (blobs, dir, base) =>
  [...blobs.keys()].filter((p) => p.startsWith(dir + "/") && IMG.test(p) && new RegExp(`^${base.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(-\\d+)?\\.[a-z]+$`, "i").test(p.slice(dir.length + 1)));

const ok = (t) => ({ content: [{ type: "text", text: t }] });
const no = (t) => ({ content: [{ type: "text", text: t }], isError: true });
const done = (what, sha, z) =>
  ok(`${what} (commit ${String(sha).slice(0, 7)}). ls/read_file see it now; ${z && z.zone === "project" ? "the vault sync copies it to his computers tonight" : "the site and search catch up with the next batch deploy"}.`);

const FSW_TOOLS = [
  {
    name: "write_file",
    title: "Write a brain file",
    description:
      "Create or replace one markdown file: a note in topics/<topic>/<slug>.md (must pass the filing rules: frontmatter per templates/entry.md, ## Summary, ## Raw with his exact words), an inbox/<name>.md capture, a concept page concepts/<slug>.md (frontmatter title/about/match, ## Overview citing notes as [[slug]]; its GENERATED member list is kept and rewritten by code), or a project doc in projects/<slug>/ (context.md, todo.md, notes/...; the project must exist and be share: full). Read the file first when replacing it. Generated files, rules and skills are protected; only .md. For a new note from a chat, `capture` is simpler. For a session log use log_project.",
    inputSchema: {
      type: "object",
      properties: {
        path: { type: "string", description: "e.g. 'projects/munde-mode/todo.md' or 'topics/gamedev/<slug>.md'." },
        content: { type: "string", description: "The whole file." },
        message: { type: "string", description: "Short commit note (optional)." },
      },
      required: ["path", "content"],
      additionalProperties: false,
    },
    annotations: { readOnlyHint: false, destructiveHint: false, idempotentHint: true },
  },
  {
    name: "append_file",
    title: "Append to a brain file",
    description:
      "Add text to the end of an existing markdown file, or under one of its `## <heading>` sections (made if missing), e.g. a line under ## Notes of a note, or a to-do under ## Next in projects/<slug>/todo.md. Same zones and rules as write_file.",
    inputSchema: {
      type: "object",
      properties: {
        path: { type: "string" },
        text: { type: "string" },
        under: { type: "string", description: "Optional section heading without ##, e.g. 'Notes'." },
      },
      required: ["path", "text"],
      additionalProperties: false,
    },
    annotations: { readOnlyHint: false, destructiveHint: false, idempotentHint: false },
  },
  {
    name: "move_file",
    title: "Move a brain file",
    description:
      "Move a note to another topic (same file name; its topic: field and same-named images move too), file an inbox capture into topics/<topic>/<slug>.md (images renamed, status set to unread, filing rules checked), or rename a doc inside one project folder. Note slugs never change: [[links]] depend on them.",
    inputSchema: {
      type: "object",
      properties: { from: { type: "string" }, to: { type: "string" } },
      required: ["from", "to"],
      additionalProperties: false,
    },
    annotations: { readOnlyHint: false, destructiveHint: false, idempotentHint: false },
  },
  {
    name: "delete_file",
    title: "Archive a brain file",
    description:
      "Remove a note, inbox capture or project doc from view. Never a hard delete: it moves to an archive folder (with a note's images) and can be restored with git. Ask him before archiving anything he wrote.",
    inputSchema: {
      type: "object",
      properties: { path: { type: "string" }, reason: { type: "string", description: "Why, for the commit message." } },
      required: ["path"],
      additionalProperties: false,
    },
    annotations: { readOnlyHint: false, destructiveHint: true, idempotentHint: false },
  },
];

async function guard(path, req, blobs) {
  const z = zoneOf(path);
  if (z.error) return { error: z.error };
  const s = checkScope(z, scopeOf(req));
  if (s) return { error: s };
  if (z.zone === "project") {
    const g = await projectGuard(z, blobs);
    if (g) return { error: g };
  }
  return { z };
}

async function callFswTool(name, a, kinds, stages, req) {
  try {
    const { blobs } = await liveTree();
    const topics = topicsOf(blobs);

    if (name === "write_file" || name === "append_file") {
      const path = clean(a.path);
      const { z, error } = await guard(path, req, blobs);
      if (error) return no(error);
      const exists = blobs.has(path);
      if (z.zone === "note" && !topics.includes(z.topic)) return no(`No topic '${z.topic}'. Topics: ${topics.join(", ")}. New topic folders come from the filing rules, not from a write.`);
      const before = exists ? await W.getFile(path) : null;
      let text;
      if (name === "write_file") {
        text = String(a.content ?? "");
      } else {
        if (!exists) return no(`No file '${path}' to append to. Use write_file to make it.`);
        const add = String(a.text ?? "").replace(/\s+$/, "");
        if (!add) return no("Give text to append.");
        text = a.under ? W.appendToSection(before, W.oneLine(a.under).replace(/^#+\s*/, ""), add) : before.replace(/\n*$/, "\n\n") + add + "\n";
      }
      text = text.replace(/\r\n/g, "\n");
      if (!text.trim()) return no("Empty content. To remove a file use delete_file.");
      if (text.length > MAX) return no(`Too big (${text.length} characters, max ${MAX}). Split it into smaller files.`);
      if (SECRET.test(text)) return no("That text looks like it holds a key, token or password. This repo is public: nothing written.");
      if (before === text) return ok(`No change: ${path} already has that text.`);
      if (z.zone === "concept") {
        // Concept pages: synthesis only; the member block stays as code wrote it.
        const known = (s) => [...blobs.keys()].some((p) => p === `concepts/${s}.md` || (/^topics\/[^/]+\//.test(p) && p.endsWith(`/${s}.md`)));
        const g = CC.gateConcept(text, before, known);
        if (g.errors) return no(`Not written. Fix and call again:\n- ${g.errors.join("\n- ")}`);
        const sha = await W.commit(`concept: ${exists ? "refresh" : "new"} ${z.slug}${a.message ? ` · ${W.oneLine(a.message).slice(0, 80)}` : ""}${TAG}`, [{ path, content: g.text }]);
        return done(`${exists ? "Refreshed" : "Created"} ${path} (synthesized: today; its member list updates on the next build)`, sha, z);
      }
      const probs = noteGate(text, before, z, topics, kinds, stages);
      if (probs.length) return no(`Not written. Fix and call again:\n- ${probs.join("\n- ")}`);
      const verb = exists ? "edit" : "add";
      const sha = await W.commit(`${verb}: ${path}${a.message ? ` · ${W.oneLine(a.message).slice(0, 80)}` : ""}${TAG}`, [{ path, content: text }]);
      return done(`${exists ? (name === "append_file" ? "Appended to" : "Replaced") : "Created"} ${path}`, sha, z);
    }

    if (name === "move_file") {
      const from = clean(a.from), to = clean(a.to);
      if (!blobs.has(from)) return no(`No file '${from}'.`);
      if (blobs.has(to)) return no(`'${to}' already exists. Pick another name, or archive it first.`);
      const g1 = await guard(from, req, blobs);
      if (g1.error) return no(g1.error);
      const g2 = await guard(to, req, blobs);
      if (g2.error) return no(g2.error);
      const zf = g1.z, zt = g2.z;
      const text = await W.getFile(from);
      const dirOf = (p) => p.slice(0, p.lastIndexOf("/"));
      const writes = [];
      let out = text;
      if (zf.zone === "note" && zt.zone === "note") {
        if (zf.slug !== zt.slug) return no("Note slugs never change ([[links]] and site URLs use them). Move to the same file name in another topic; change the title field to rename.");
        if (!topics.includes(zt.topic)) return no(`No topic '${zt.topic}'. Topics: ${topics.join(", ")}.`);
        out = W.setField(text, "topic", zt.topic);
        for (const img of imagesOf(blobs, dirOf(from), zf.slug)) {
          writes.push({ path: `${dirOf(to)}/${img.slice(dirOf(from).length + 1)}`, sha: blobs.get(img) }, { path: img, delete: true });
        }
      } else if (zf.zone === "inbox" && zt.zone === "note") {
        if (!topics.includes(zt.topic)) return no(`No topic '${zt.topic}'. Topics: ${topics.join(", ")}.`);
        out = W.setField(text, "topic", zt.topic);
        if (/^status:\s*unsorted/m.test(out)) out = W.setField(out, "status", "unread");
        for (const img of imagesOf(blobs, "inbox", zf.slug)) {
          const suffix = img.slice("inbox/".length + zf.slug.length);
          const dest = `${dirOf(to)}/${zt.slug}${suffix}`;
          writes.push({ path: dest, sha: blobs.get(img) }, { path: img, delete: true });
          out = out.split(`./${img.slice(6)}`).join(`./${zt.slug}${suffix}`);
        }
        const probs = noteProblems(out, zt, topics, kinds, stages);
        if (probs.length) return no(`Not filed. The note needs these first (write_file it in inbox/, then move):\n- ${probs.join("\n- ")}`);
      } else if (zf.zone === "project" && zt.zone === "project") {
        if (zf.project !== zt.project) return no("Docs move only inside one project folder.");
        if (zf.rest === "project.md") return no("project.md stays where it is: it is the project's entry.");
      } else {
        return no("Moves allowed: a note to another topic, an inbox capture into a topic, or a doc inside one project folder.");
      }
      writes.unshift({ path: to, content: out }, { path: from, delete: true });
      const sha = await W.commit(`move: ${from} -> ${to}${TAG}`, writes);
      return done(`Moved ${from} to ${to}${writes.length > 2 ? ` with ${(writes.length - 2) / 2} image(s)` : ""}`, sha, zt);
    }

    if (name === "delete_file") {
      const path = clean(a.path);
      if (!blobs.has(path)) return no(`No file '${path}'.`);
      const { z, error } = await guard(path, req, blobs);
      if (error) return no(error);
      if (z.zone === "project" && z.rest === "project.md") return no("project.md is the project's entry; remove a project in his vault, not here.");
      const day = W.today();
      const dest = (p) => (z.zone === "project" ? `projects/.archive/${day}/${p.slice("projects/".length)}` : `.archive/${day}/${p}`);
      const dir = path.slice(0, path.lastIndexOf("/"));
      const all = [path, ...(z.zone === "project" ? [] : imagesOf(blobs, dir, z.slug))];
      const writes = all.flatMap((p) => [{ path: dest(p), sha: blobs.get(p) }, { path: p, delete: true }]);
      const sha = await W.commit(`archive: ${path}${a.reason ? ` · ${W.oneLine(a.reason).slice(0, 80)}` : ""}${TAG}`, writes);
      return done(`Archived ${path} to ${dest(path)}${all.length > 1 ? ` with ${all.length - 1} image(s)` : ""}`, sha, z);
    }
  } catch (e) {
    return no(`GitHub error, nothing was written: ${e.message}. Try once more.`);
  }
  return null;
}

module.exports = { FSW_TOOLS, callFswTool, zoneOf };
