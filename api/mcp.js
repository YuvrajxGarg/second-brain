// MCP server for Yuvraj's second brain (Streamable HTTP, stateless, read-only).
// Served at https://vault.pxlvzn.in/mcp (vercel.json rewrites /mcp here).
// No dependencies: it speaks JSON-RPC directly and reads /data/brain.json, which
// scripts/build_graph.mjs writes on every deploy.
// With ?key=<CAPTURE_KEY> in the URL it also lists the write tools in api/_write.js
// (capture, update_note, log_project); without it, it stays read-only.
// Brain FS (api/_fs.js): ls / read_file / grep over the repo's files, every file as an MCP
// resource (brain://<path>) and every skill as skill://<name>/SKILL.md (mountable with mcpfs).
// read_site (api/_site.js, key only): sees a website through the Site Reader (tools/site-reader/).

const W = require("./_write.js");
const BR = require("./_brief.js");
const FS = require("./_fs.js");
const FSW = require("./_fswrite.js");
const CC = require("./_concepts.js");
const ST = require("./_site.js");

const SITE = "https://vault.pxlvzn.in";
const PROTOCOLS = ["2025-06-18", "2025-03-26", "2024-11-05"];
const KINDS = ["style-ref", "website-ref", "game-ref", "library", "asset-source", "tool", "technique", "advice", "idea", "thought", "todo", "answer", "project", "org"];
const STAGES = ["new", "exploring", "doing", "done", "dropped"];
// catalog name -> kinds, mirrors CATALOGS in scripts/build_index.py
const CATALOG_KINDS = {
  libraries: ["library", "asset-source"],
  "style-refs": ["style-ref", "website-ref", "game-ref"],
  tools: ["tool"],
  techniques: ["technique", "advice"],
  ideas: ["idea", "thought", "todo"],
  answers: ["answer"],
  projects: ["org", "project"],
};
// asset library: notes with a `kit` field, by area (mirrors KIT in scripts/build_index.py)
const KIT = ["grade", "sound", "vfx", "motion", "shoot", "edit", "3d", "2d"];
const CATALOGS = [...Object.keys(CATALOG_KINDS), "kit"];
const EVIDENCE = { kinds: "What he saves", tags: "Top tags", styles: "Style notes", references: "Every reference" };

let cache = { at: 0, brain: null };

async function loadBrain(req) {
  if (cache.brain && Date.now() - cache.at < 60_000) return cache.brain;
  const host = req.headers["x-forwarded-host"] || req.headers.host;
  const urls = [host && `https://${host}/data/brain.json`, `${SITE}/data/brain.json`].filter(Boolean);
  let lastErr;
  for (const u of urls) {
    try {
      const r = await fetch(u, { headers: { accept: "application/json" } });
      if (!r.ok) throw new Error(`${u} -> ${r.status}`);
      cache = { at: Date.now(), brain: await r.json() };
      return cache.brain;
    } catch (e) {
      lastErr = e;
    }
  }
  throw lastErr;
}

// Outputs are read by other AIs on every call, so they stay compact: short ids
// (fetch accepts the slug without its date), clipped text, no pretty-printed JSON.
const shortId = (n) => n.slug.replace(/^\d{4}-\d{2}-\d{2}-/, "");
const clip = (s, max) => {
  s = String(s || "").replace(/\s+/g, " ").trim();
  return s.length > max ? s.slice(0, max - 1).replace(/\s+\S*$/, "") + "…" : s;
};

// TASTE.md = curated profile, then a generated evidence block. The curated part is
// what shapes answers; the evidence (~3/4 of the file) is only sent when asked for.
function tasteProfile(taste, evidence = "none") {
  const start = taste.indexOf("<!-- GENERATED:START");
  if (start < 0) return taste;
  const curated = taste.slice(0, start).trim();
  const gen = taste.slice(start).replace(/<!--[^>]*-->/g, "").trim();
  if (evidence === "all") return curated + "\n\n" + gen;
  if (EVIDENCE[evidence]) {
    const sec = gen.split(/\n(?=### )/).find((x) => x.startsWith("### " + EVIDENCE[evidence]));
    return curated + "\n\n## Evidence (generated)\n\n" + (sec || "(section not found)").trim();
  }
  return (
    curated +
    `\n\n_Evidence block left out (~${Math.round(gen.length / 4 / 100) * 100} tokens). Only if you need sources: get_taste_profile with evidence = styles (each style note and its notes), references (every reference with his reason), kinds, tags or all._`
  );
}

// One line per note: id | title | status | what it is | stack or style (| next step).
function catalogLines(list) {
  return list.map((n) => {
    const status = n.state || n.stage || "";
    const extra = n.stack?.length ? `stack: ${n.stack.join(", ")}` : n.style?.length ? `style: ${n.style.slice(0, 3).join(", ")}` : "";
    const next = n.next?.length ? `next: ${clip(n.next[0], 80)}` : "";
    const pt = n.playtests ? `playtests: ${n.playtests.count}, last ${n.playtests.last}` : "";
    return [shortId(n), n.title, n.kind, status, clip(n.why, 110), extra, next, pt].filter(Boolean).join(" | ");
  });
}

const noteUrl = (n) => `${SITE}/#/n/${encodeURIComponent(n.slug)}`;
const words = (s) => String(s || "").toLowerCase().split(/[^a-z0-9+#.-]+/).filter((w) => w.length > 1);

function score(n, terms) {
  const title = n.title.toLowerCase();
  const meta = [n.kind, n.topic, n.type, ...(n.tags || []), ...(n.style || []), ...(n.kit || []), n.why].join(" ").toLowerCase();
  const body = n.body.toLowerCase();
  let s = 0;
  for (const t of terms) {
    if (title.includes(t)) s += 6;
    if (meta.includes(t)) s += 3;
    if (body.includes(t)) s += 1;
  }
  return s;
}

function filterNotes(notes, a = {}) {
  return notes.filter(
    (n) =>
      (!a.kind || n.kind === a.kind) &&
      (!a.topic || n.topic === a.topic) &&
      (!a.tag || (n.tags || []).includes(String(a.tag).toLowerCase()))
  );
}

function noteText(n) {
  const head = [
    `# ${n.title}`,
    "",
    `kind: ${n.kind || "?"}${n.stage ? ` · stage: ${n.stage}` : ""}${n.state ? ` · state: ${n.state}` : ""} · type: ${n.type} · topic: ${n.topic} · added: ${n.added}`,
    n.why && `why saved: ${n.why}`,
    n.style?.length && `style: ${n.style.join(", ")}`,
    n.stack?.length && `stack: ${n.stack.join(", ")}`,
    n.tags?.length && `tags: ${n.tags.join(", ")}`,
    n.source && `source: ${n.source}`,
    `file: ${n.path}`,
  ].filter(Boolean);
  // Image embeds point at files next to the note; make them absolute.
  const dir = n.path.split("/").slice(0, -1).join("/");
  const body = n.body.replace(/\]\(\.\/([^)\s]+)\)/g, (_, f) => `](${SITE}/data/media/${dir}/${f})`);
  return head.join("\n") + "\n\n" + body;
}

const TOOLS = [
  {
    name: "get_taste_profile",
    title: "Get Yuvraj's taste profile",
    description:
      "Read this first. Returns the curated taste profile (~1.7k tokens): who Yuvraj is, his visual taste, the games he likes, the libraries, tools and stack he prefers, and how to use that when helping him. Enough for most answers. The generated evidence block is left out unless you pass `evidence`; ask for it only when you need to cite which notes back a taste.",
    inputSchema: {
      type: "object",
      properties: {
        evidence: {
          type: "string",
          enum: ["none", ...Object.keys(EVIDENCE), "all"],
          default: "none",
          description: "Extra generated evidence to append: styles (style notes and the notes behind each), references (every reference with his reason), kinds, tags, or all (~6k tokens).",
        },
      },
      additionalProperties: false,
    },
    annotations: { readOnlyHint: true },
  },
  {
    name: "search",
    title: "Search the second brain",
    description:
      "Full-text search over every saved note (links, style references, libraries, tools, techniques, ideas). Matches title, tags, style notes, his reason for saving, and the body. Returns ids with a short snippet; `fetch` an id only when you need the full note. Optional filters: kind, topic.",
    inputSchema: {
      type: "object",
      properties: {
        query: { type: "string", description: "What to look for, e.g. 'pixel art', 'three.js assets', 'launch film'." },
        kind: { type: "string", enum: KINDS, description: "Only this kind of note." },
        topic: { type: "string", description: "Only this topic folder, e.g. design, gamedev, ai." },
        limit: { type: "integer", minimum: 1, maximum: 30, default: 6 },
      },
      required: ["query"],
      additionalProperties: false,
    },
    annotations: { readOnlyHint: true },
  },
  {
    name: "fetch",
    title: "Fetch a note",
    description:
      "Return the full markdown of one note by id (from `search`, `list_notes`, `get_catalog` or `recall_ideas`), including his own words under ## Raw. Use it for the few notes you actually need. Special ids: 'taste' (all of TASTE.md with evidence), 'ideas' (IDEAS.md), 'agents' (AGENTS.md), 'catalog:<name>' (the long markdown catalog with every summary).",
    inputSchema: {
      type: "object",
      properties: { id: { type: "string" } },
      required: ["id"],
      additionalProperties: false,
    },
    annotations: { readOnlyHint: true },
  },
  {
    name: "list_notes",
    title: "List notes",
    description:
      "List notes newest first as one short line each (id, title, kind, topic, why saved). Filter by kind (e.g. library for UI and code libraries, style-ref for visual references, game-ref for games he likes), topic or tag. Prefer `search` when you know what you are looking for.",
    inputSchema: {
      type: "object",
      properties: {
        kind: { type: "string", enum: KINDS },
        topic: { type: "string" },
        tag: { type: "string" },
        limit: { type: "integer", minimum: 1, maximum: 200, default: 30 },
        offset: { type: "integer", minimum: 0, default: 0 },
      },
      additionalProperties: false,
    },
    annotations: { readOnlyHint: true },
  },
  {
    name: "recall_ideas",
    title: "Recall his ideas and to-dos",
    description:
      "Call back Yuvraj's own ideas and to-dos (product ideas, game ideas, captions, tasks). By default returns open ones (new, exploring, doing), newest first, with his reason and a short summary (fetch an id for the full note). Filter by stage, topic or a query. Use it when he asks 'what ideas did I have about X', or to suggest picking an old idea back up.",
    inputSchema: {
      type: "object",
      properties: {
        query: { type: "string", description: "Optional words to match, e.g. 'revolio', 'game', 'caption'." },
        stage: { type: "string", enum: [...STAGES, "open", "all"], default: "open" },
        topic: { type: "string" },
        limit: { type: "integer", minimum: 1, maximum: 100, default: 20 },
      },
      additionalProperties: false,
    },
    annotations: { readOnlyHint: true },
  },
  {
    name: "get_catalog",
    title: "Get a catalog",
    description:
      "Return one catalog as one line per note (id | title | kind | state | what it is | stack or style): libraries (UI libraries, design systems, asset sources), style-refs (visual, website and game references), tools, techniques, ideas, projects (games, apps and tools he has built himself, plus Revolio and Revolio Labs, the companies he works in; with next steps and playtest counts), kit (his asset library for shoots, edits and game builds, grouped by area: grade, sound, vfx, motion, shoot, edit, 3d, 2d; pass `area` to narrow). `fetch` the ids you need for details; detail 'full' returns every summary and costs about 4x more.",
    inputSchema: {
      type: "object",
      properties: {
        name: { type: "string", enum: CATALOGS },
        area: { type: "string", enum: KIT, description: "kit only: one area, e.g. grade for LUTs and colour, sound for SFX and music." },
        detail: { type: "string", enum: ["compact", "full"], default: "compact" },
      },
      required: ["name"],
      additionalProperties: false,
    },
    annotations: { readOnlyHint: true },
  },
  {
    name: "get_briefing",
    title: "Brief me before working",
    description:
      "Call when starting or resuming work on one of Yuvraj's projects (or something new), and before answering questions like 'is this pack/tool useful for my games'. One lean read (~1k tokens) instead of many: where the project is at (last log, next steps, open to-dos), mistakes made on it before, its checks plus the global ones, the bits of his taste that apply, and the saved notes that fit (how-tos, looks, libraries and tools, related ideas, past projects), each as an id to fetch. Pass `project` (slug or name; get_catalog('projects') lists them) or, for new work with no project yet, `about` (a few words on what is being built).",
    inputSchema: {
      type: "object",
      properties: {
        project: { type: "string", description: "Project slug or name, e.g. 'munde-mode-game'." },
        about: { type: "string", description: "New work with no project yet, e.g. 'pixel-art browser racing game in three.js'." },
      },
      additionalProperties: false,
    },
    annotations: { readOnlyHint: true },
  },
  {
    name: "get_concepts",
    title: "Concept pages (the map)",
    description:
      "Concept pages are syntheses over many notes on one theme (e.g. '3D character pipeline', 'agent reliability'), each claim linked to the notes behind it. Call with no id for the list (one line each), or with an id for the page: overview, key points, open questions and its member notes. Use them for the big picture and to see what's already known before suggesting something; for precise facts (a name, a number, a link) use search and fetch the note itself.",
    inputSchema: {
      type: "object",
      properties: { id: { type: "string", description: "Concept page slug from the list, e.g. 'agent-reliability'. Leave out for the list." } },
      additionalProperties: false,
    },
    annotations: { readOnlyHint: true },
  },
  {
    name: "get_checks",
    title: "Get checks before working",
    description:
      "Call before working on one of Yuvraj's projects or on this brain. Returns the checks: mistakes agents made before, each with the fix that stops it (a lint rule, test, config or written rule) and how it is enforced. Always includes the checks for every agent; pass `project` (slug or name) to add that project's own checks.md from his vault. Run every 'proved' check before saying work is done.",
    inputSchema: {
      type: "object",
      properties: {
        project: { type: "string", description: "Project slug or title, e.g. 'munde-mode'. Leave out for the global checks only." },
      },
      additionalProperties: false,
    },
    annotations: { readOnlyHint: true },
  },
];

// Every session that connects gets these (Yuvraj's rule 2026-12-08): brief at the start,
// and never log a session without asking him first. Mirrored in AGENTS.md "Session rules".
const SESSION_RULES =
  "Session rules (any chat, any agent): before advising on or working on anything for his projects or games, call get_briefing (project, or about for something new) and follow its checks. A chat never knows when it ends, so don't wait for the end: right after you finish a task, give a verdict or settle a decision with him, ask ONE line, once per chat: 'Log this to your brain?' Only on his yes call log_project (new_project for a project the brain doesn't have yet; check get_catalog('projects') first). Never log without his yes; if he says no, don't ask again in this chat. Answers: when you answer a question from several of his notes and the answer is worth keeping, the one ask is 'Save this answer to your brain?' and on his yes call file_answer (his question, your answer, the notes it drew on). Big picture first from get_concepts (concept pages), precise facts from search and fetch. Files: ls, read_file and grep browse the brain like folders (topics/, concepts/, projects/<slug>/, LOG.md, tools/*/SKILL.md). ";
const FS_WRITE_RULES =
  "File writes (write_file, append_file, move_file, delete_file): markdown only; notes in topics/ must pass the filing rules and keep his words under ## Raw; concept pages in concepts/<slug>.md need title/about/match, an ## Overview citing notes as [[slug]], and keep their GENERATED member block; project docs only in existing share: full projects; deletes go to an archive; rules, skills and generated files are protected. Read a file before replacing it. ";

// One line appended to the read tools agents call first, because many clients don't show
// server instructions to the model (Yuvraj's test 2026-12-08: a chat used get_catalog,
// never briefed, never asked to log).
const NUDGE =
  "\n\n[brain rules] Working on one of his projects? call get_briefing first. When this task or verdict is done, ask him once: 'Log this to your brain?' and call log_project only on his yes.";
const NUDGE_BRIEF = "\n\n[brain rules] When this task or verdict is done, ask him once: 'Log this to your brain?' and call log_project only on his yes.";
// search and fetch stay plain JSON (clients that follow the search/fetch spec parse them).
const NUDGED = new Set(["get_catalog", "get_taste_profile", "recall_ideas", "list_notes", "get_briefing", "get_concepts"]);

const text = (t) => ({ content: [{ type: "text", text: t }] });
const fail = (t) => ({ content: [{ type: "text", text: t }], isError: true });

async function callTool(name, a = {}, req) {
  if (FS.FS_TOOLS.some((t) => t.name === name)) return FS.callFsTool(name, a, req);
  if (ST.SITE_TOOLS.some((t) => t.name === name)) {
    if (W.access(req) !== "ok") return fail("read_site needs the capture key in the connector URL (https://vault.pxlvzn.in/mcp?key=...): it starts a browser on each call, so it isn't public.");
    return ST.callSiteTool(name, a);
  }
  if (FSW.FSW_TOOLS.some((t) => t.name === name)) {
    if (W.access(req) !== "ok") return fail("Writing needs the capture key in the connector URL (https://vault.pxlvzn.in/mcp?key=...). This connection is read-only.");
    return FSW.callFswTool(name, a, KINDS, STAGES, req);
  }
  if (NUDGED.has(name)) {
    const r = await readTool(name, a, req);
    if (r && !r.isError && r.content?.[0]?.type === "text") r.content[0].text += name === "get_briefing" ? NUDGE_BRIEF : NUDGE;
    return r;
  }
  return readTool(name, a, req);
}

async function readTool(name, a = {}, req) {
  const brain = await loadBrain(req);
  const notes = brain.notes;
  if (W.WRITE_TOOLS.some((t) => t.name === name)) {
    if (W.access(req) !== "ok") return fail("Writing needs the capture key in the connector URL (https://vault.pxlvzn.in/mcp?key=...). This connection is read-only.");
    return W.callWriteTool(name, a, brain, KINDS, STAGES);
  }
  switch (name) {
    case "get_taste_profile":
      return text(tasteProfile(brain.taste, a.evidence));
    case "search": {
      const terms = words(a.query);
      if (!terms.length) return fail("Give a query with at least one word.");
      const hits = filterNotes(notes, a)
        .map((n) => ({ n, s: score(n, terms) }))
        .filter((h) => h.s > 0)
        .sort((x, y) => y.s - x.s || (y.n.added || "").localeCompare(x.n.added || ""))
        .slice(0, a.limit || 6)
        .map(({ n }) => ({
          id: n.slug,
          title: n.title,
          url: noteUrl(n),
          kind: n.kind,
          topic: n.topic,
          why: clip(n.why, 120),
          ...(n.style?.length ? { style: n.style.join(", ") } : {}),
          snippet: clip(n.summary, 180),
        }));
      // Concept pages whose title, about or match tags hit the query: the map next to the facts.
      const cps = (brain.concepts || [])
        .filter((c) => terms.some((t) => `${c.title} ${c.about} ${c.match.join(" ")}`.toLowerCase().includes(t)))
        .slice(0, 2)
        .map((c) => ({ id: c.slug, title: c.title, about: c.about, notes: c.members.length, read: `get_concepts('${c.slug}')` }));
      return text(JSON.stringify({ results: hits, ...(cps.length ? { concepts: cps } : {}) }));
    }
    case "fetch": {
      const id = String(a.id || "").trim();
      if (id === "taste") return text(JSON.stringify({ id, title: "Taste profile", url: `${SITE}/TASTE.md`, text: brain.taste }));
      if (id === "ideas") return text(JSON.stringify({ id, title: "Ideas and to-dos", url: `${SITE}/IDEAS.md`, text: brain.ideas }));
      if (id === "agents") return text(JSON.stringify({ id, title: "AGENTS.md", url: `${SITE}/AGENTS.md`, text: brain.agents }));
      if (id.startsWith("catalog:")) {
        const c = brain.catalogs[id.slice(8)];
        return c ? text(JSON.stringify({ id, title: id, url: `${brain.repo}/blob/main/catalog/${id.slice(8)}.md`, text: c })) : fail(`No catalog ${id}. Use one of: ${CATALOGS.join(", ")}.`);
      }
      const n = notes.find((x) => x.slug === id || x.slug === id.replace(/^\d{4}-\d{2}-\d{2}-/, "") || x.slug.endsWith(id) || x.title.toLowerCase() === id.toLowerCase());
      if (!n) return fail(`No note with id '${id}'. Use search or list_notes to find ids.`);
      return text(
        // kind, tags, why, style and source are already in the text header
        JSON.stringify({ id: n.slug, title: n.title, url: noteUrl(n), text: noteText(n) })
      );
    }
    case "list_notes": {
      const all = filterNotes(notes, a);
      const off = a.offset || 0;
      const list = all.slice(off, off + (a.limit || 30));
      if (!list.length) return text("No notes match.");
      const more = all.length > off + list.length ? `\n(${off + 1}-${off + list.length} of ${all.length}; pass offset ${off + list.length} for more)` : "";
      return text(list.map((n) => `${shortId(n)} | ${n.title} | ${n.kind || "?"} | ${n.topic} | ${clip(n.why, 90)}`).join("\n") + more);
    }
    case "recall_ideas": {
      const want = a.stage || "open";
      const terms = words(a.query);
      const list = notes
        .filter((n) => n.kind === "idea" || n.kind === "todo" || (n.kind === "project" && /concept|idea/i.test(n.state || "")))
        .filter((n) => !a.topic || n.topic === a.topic)
        .filter((n) => {
          const st = n.kind === "project" ? "new" : n.stage || "new"; // concept projects count as new ideas
          return want === "all" || (want === "open" ? ["new", "exploring", "doing"].includes(st) : st === want);
        })
        .filter((n) => !terms.length || score(n, terms) > 0);
      if (!list.length) return text(`No ${want} ideas${a.query ? ` matching '${a.query}'` : ""}.`);
      const shown = list.slice(0, a.limit || 20);
      return text(
        shown
          .map((n) => `## ${n.title} (${n.kind === "project" ? "project, concept" : `${n.kind}, ${n.stage || "new"}`}, ${n.topic}, ${n.added})\nid: ${shortId(n)}\nwhy: ${clip(n.why, 140)}\n${clip(n.summary, 220)}${n.next?.length ? `\nnext: ${clip(n.next[0], 120)}` : ""}`)
          .join("\n\n") + (list.length > shown.length ? `\n\n(${shown.length} of ${list.length}; raise limit for more)` : "")
      );
    }
    case "get_catalog": {
      if (a.name === "kit") {
        if (a.detail === "full" && !a.area) return text(brain.catalogs.kit || "Empty catalog.");
        const areas = a.area ? [a.area] : KIT;
        const out = areas.map((k) => {
          const list = notes.filter((n) => (n.kit || []).includes(k));
          return list.length ? `## ${k} (${list.length})\n` + catalogLines(list).join("\n") : "";
        }).filter(Boolean);
        return text(`# kit: asset library${a.area ? ` (${a.area})` : ""}\nid | title | kind | state | what it is | stack or style\n\n` + (out.join("\n\n") || "Nothing in this area yet."));
      }
      const kinds = CATALOG_KINDS[a.name];
      if (!kinds) return fail(`No catalog '${a.name}'. Use one of: ${CATALOGS.join(", ")}.`);
      if (a.detail === "full") return text(brain.catalogs[a.name] || "Empty catalog.");
      const list = notes.filter((n) => kinds.includes(n.kind));
      return text(`# ${a.name} (${list.length})\nid | title | kind | state | what it is | stack or style\n` + catalogLines(list).join("\n"));
    }
    case "get_briefing": {
      const r = BR.briefing(brain, { project: a.project, about: a.about });
      return r.error ? fail(r.error) : text(r.text);
    }
    case "get_concepts": {
      const all = brain.concepts || [];
      if (!a.id) {
        return text(all.length
          ? `# Concept pages (${all.length})\nid | title | notes | what it covers\n` + CC.conceptLines(all).join("\n") + "\n\nRead one with get_concepts(id). For precise facts, search and fetch the notes."
          : "No concept pages yet.");
      }
      const id = String(a.id).trim().toLowerCase();
      const c = all.find((x) => x.slug === id || x.title.toLowerCase() === id) || all.find((x) => x.slug.includes(id.replace(/\s+/g, "-")));
      if (!c) return fail(`No concept page '${a.id}'. Call get_concepts with no id for the list.`);
      const byId = new Map(notes.map((n) => [n.slug, n]));
      const members = c.members.map((s) => byId.get(s)).filter(Boolean)
        .map((n) => `${shortId(n)} | ${n.title} | ${n.kind} | ${clip(n.why, 90)}`);
      return text(
        c.text.replace(/^---\n[\s\S]*?\n---\n?/, "") +
          `\n\n## Notes in this page (${members.length})\nid | title | kind | why saved\n${members.join("\n")}` +
          `\n\nfile: ${c.path} · synthesized: ${c.synthesized}`
      );
    }
    case "get_checks": {
      const out = [brain.checks || "No global checks yet."];
      const id = String(a.project || "").trim().toLowerCase();
      if (id) {
        const slug = id.replace(/\s+/g, "-");
        const n = notes.find((x) => x.vaultDir === slug || x.slug === slug || shortId(x) === slug || x.title.toLowerCase() === id)
          || notes.find((x) => x.kind === "project" && (x.slug.includes(slug) || x.title.toLowerCase().includes(id)));
        const doc = n && (n.body.match(/## Vault doc: checks\.md\n\n([\s\S]*?)(?=\n\n## Vault doc: |$)/) || [])[1];
        out.push(
          doc ? `\n---\n\n${doc.trim()}`
            : n ? `\n---\n\nNo checks.md for ${n.title} yet (private projects keep theirs in the vault: Documents/Vault/<Project>/checks.md).`
            : `\n---\n\nNo project '${a.project}'. Use get_catalog('projects') for slugs.`
        );
      }
      return text(out.join("\n"));
    }
    default:
      return null;
  }
}

async function handle(msg, req) {
  const { id, method, params = {} } = msg || {};
  const isNote = id === undefined || id === null;
  const ok = (result) => ({ jsonrpc: "2.0", id, result });
  const err = (code, message) => ({ jsonrpc: "2.0", id: id ?? null, error: { code, message } });
  if (!msg || msg.jsonrpc !== "2.0" || typeof method !== "string") return err(-32600, "Invalid request");
  if (isNote) return null; // notifications/initialized etc.
  try {
    switch (method) {
      case "initialize":
        return ok({
          protocolVersion: PROTOCOLS.includes(params.protocolVersion) ? params.protocolVersion : PROTOCOLS[0],
          capabilities: { tools: { listChanged: false }, resources: { listChanged: false } },
          serverInfo: { name: "yuvraj-second-brain", title: "Yuvraj's second brain", version: "1.7.0" },
          instructions:
            (W.access(req) === "ok"
              ? FS_WRITE_RULES + "Writing is on. When he says save/add/remember this to my brain: search first (extend a match with update_note), then capture one note per item; project work goes to log_project. After a capture, follow its concept-page hint (refresh the page it joins when the note adds something new). Rules: the capture-to-brain skill, or fetch 'agents'. Need to see a website you can't open (blocked, JS-only)? read_site returns screenshots and the measured design; extract-taste uses it with save_to. "
              : "") +
            SESSION_RULES +
            "Yuvraj's personal knowledge base and taste profile. Concept pages (get_concepts) are the map over many notes; search and fetch are the way to precise facts. Starting work on a project? get_briefing (project or about) gives the brief in one call. Otherwise call get_taste_profile first (curated summary, no evidence needed) to learn his visual taste, the games he likes and his preferred stack. Then pull only what the question needs: search for specific references and libraries, recall_ideas for his own ideas and to-dos, get_catalog('projects') for what he has already built. Every list is compact (id + one line); fetch an id only for notes you will actually use. Prefer what he has saved when suggesting designs, UI libraries, assets or tools.",
        });
      case "ping":
        return ok({});
      case "tools/list":
        return ok({ tools: W.access(req) === "ok" ? [...TOOLS, ...FS.FS_TOOLS, ...W.WRITE_TOOLS, ...FSW.FSW_TOOLS, ...ST.SITE_TOOLS] : [...TOOLS, ...FS.FS_TOOLS] });
      case "tools/call": {
        const r = await callTool(params.name, params.arguments || {}, req);
        return r ? ok(r) : err(-32602, `Unknown tool: ${params.name}`);
      }
      case "resources/list":
        return ok(await FS.listResources(params.cursor, req));
      case "resources/templates/list":
        return ok({ resourceTemplates: FS.RESOURCE_TEMPLATES });
      case "resources/read": {
        const r = await FS.readResource(params.uri, req);
        return r ? ok(r) : err(-32002, `Resource not found: ${params.uri}`);
      }
      case "prompts/list":
        return ok({ prompts: [] });
      default:
        return err(-32601, `Method not found: ${method}`);
    }
  } catch (e) {
    return err(-32603, `Internal error: ${e.message}`);
  }
}

async function readBody(req) {
  if (req.body !== undefined && req.body !== null && req.body !== "") {
    return typeof req.body === "string" ? JSON.parse(req.body) : Buffer.isBuffer(req.body) ? JSON.parse(req.body.toString("utf8")) : req.body;
  }
  const chunks = [];
  for await (const c of req) chunks.push(c);
  return JSON.parse(Buffer.concat(chunks).toString("utf8") || "null");
}

module.exports = async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, GET, OPTIONS, DELETE");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Accept, Authorization, Mcp-Session-Id, Mcp-Protocol-Version");
  res.setHeader("Access-Control-Expose-Headers", "Mcp-Session-Id");
  if (req.method === "OPTIONS") return res.status(204).end();
  if (req.method === "DELETE") return res.status(405).end();
  if (req.method === "GET") {
    res.setHeader("Allow", "POST, OPTIONS");
    return res.status(405).json({
      name: "Yuvraj's second brain MCP server",
      usage: `Add ${SITE}/mcp as a remote MCP server (Streamable HTTP, no auth). Tools: ${[...TOOLS, ...FS.FS_TOOLS].map((t) => t.name).join(", ")}. Resources: every file as brain://<path>, skills as skill://<name>/SKILL.md.`,
      writing: { ok: "on (capture, file_answer, update_note, log_project, log_playtest, start_project, write_file, append_file, move_file, delete_file, read_site)", bad: "wrong key", none: "off (read-only; add ?key=<CAPTURE_KEY> to write)" }[W.access(req)],
    });
  }
  if (req.method !== "POST") return res.status(405).end();

  let body;
  try {
    body = await readBody(req);
  } catch {
    return res.status(400).json({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } });
  }
  const batch = Array.isArray(body);
  const replies = (await Promise.all((batch ? body : [body]).map((m) => handle(m, req)))).filter(Boolean);
  if (!replies.length) return res.status(202).end();
  res.setHeader("Content-Type", "application/json");
  return res.status(200).send(JSON.stringify(batch ? replies : replies[0]));
};
