// Brain FS: the brain as plain files for any agent (Yuvraj's ask 2026-12-08, idea from
// openai/mcpfs: agents work best with a few file verbs, not many special tools).
// Read-only for now: ls / read_file / grep tools, plus every file as an MCP resource
// (brain://<path>) and every skill as skill://<name>/SKILL.md, so mcpfs can mount it.
//
// Freshness: notes are pushed to main right away but deploys are batched, so reads go
// to GitHub (live main). grep searches the deployed snapshot (site/data/files.json,
// written by scripts/build_graph.mjs) plus the files changed on main since that commit.
// GITHUB_TOKEN (already set for the write tools) lifts the GitHub rate limit.

const API = "https://api.github.com";
const REPO = process.env.GITHUB_REPO || (process.env.VERCEL_GIT_REPO_SLUG ? `${process.env.VERCEL_GIT_REPO_OWNER}/${process.env.VERCEL_GIT_REPO_SLUG}` : "YuvrajxGarg/vault");
// The repo is addressed by its numeric id, so renaming it on GitHub never breaks the API
// (YuvrajxGarg/vault, renamed from second-brain 2026-12-08). GITHUB_REPO=owner/name overrides.
const REPO_ID = process.env.VERCEL_GIT_REPO_ID || "1451703718"; // a copy of the engine on Vercel uses its own repo
const REPO_PATH = process.env.GITHUB_REPO ? `repos/${process.env.GITHUB_REPO}` : `repositories/${REPO_ID}`;
const BRANCH = "main";
const SITE = "https://vault.pxlvzn.in";

// What the file system shows: the notes, project docs and rules, not the site's code.
const TEXT_EXT = /\.(md|canvas|json|jsonl|txt)$/i;
const HIDDEN = /^(api|scripts|site|node_modules|tools\/(quick-capture|social-reader|device-capture\/(mac|windows)))\/|(^|\/)\.|^(vercel\.json|package(-lock)?\.json|llms-full\.txt)$/;
const visible = (p) => TEXT_EXT.test(p) && !HIDDEN.test(p);
const MAX_READ = 400; // lines per read_file call

// ---------- sources ----------

async function gh(url, raw = false) {
  const headers = { "User-Agent": "second-brain-fs", "X-GitHub-Api-Version": "2022-11-28", Accept: raw ? "application/vnd.github.raw" : "application/vnd.github+json" };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  const r = await fetch(`${API}/${REPO_PATH}${url}`, { headers });
  if (!r.ok) {
    const e = new Error(`GitHub ${r.status}`);
    e.status = r.status;
    throw e;
  }
  return raw ? r.text() : r.json();
}
const enc = (p) => p.split("/").map(encodeURIComponent).join("/");

let snap = { at: 0, data: null };
async function snapshot(req) {
  if (snap.data && Date.now() - snap.at < 60_000) return snap.data;
  const host = req.headers["x-forwarded-host"] || req.headers.host;
  for (const u of [host && `https://${host}/data/files.json`, `${SITE}/data/files.json`].filter(Boolean)) {
    try {
      const r = await fetch(u);
      if (r.ok) return (snap = { at: Date.now(), data: await r.json() }).data;
    } catch {}
  }
  return (snap = { at: Date.now(), data: { commit: null, files: [] } }).data;
}

// Every visible path on live main (one call, cached 30s); falls back to the snapshot.
let treeCache = { at: 0, data: null };
async function tree(req) {
  if (treeCache.data && Date.now() - treeCache.at < 30_000) return treeCache.data;
  try {
    const t = await gh(`/git/trees/${BRANCH}?recursive=1`);
    const files = t.tree.filter((x) => x.type === "blob" && visible(x.path)).map((x) => ({ path: x.path, size: x.size }));
    return (treeCache = { at: Date.now(), data: { live: true, files } }).data;
  } catch {
    const s = await snapshot(req);
    return { live: false, files: s.files.map((f) => ({ path: f.path, size: f.size })) };
  }
}

async function readFile(path, req) {
  try {
    return { live: true, text: await gh(`/contents/${enc(path)}?ref=${BRANCH}`, true) };
  } catch (e) {
    const f = (await snapshot(req)).files.find((x) => x.path === path);
    if (f && f.text != null) return { live: false, text: f.text };
    throw e;
  }
}

// Snapshot texts + files changed on main since the snapshot's commit (capped), cached 30s.
let corpusCache = { at: 0, data: null };
async function corpus(req) {
  if (corpusCache.data && Date.now() - corpusCache.at < 30_000) return corpusCache.data;
  const s = await snapshot(req);
  const map = new Map(s.files.filter((f) => f.text != null).map((f) => [f.path, f.text]));
  let pending = 0;
  if (s.commit) {
    try {
      const cmp = await gh(`/compare/${s.commit}...${BRANCH}`);
      const changed = (cmp.files || []).filter((f) => visible(f.filename));
      for (const f of changed) if (f.status === "removed" || f.status === "renamed") map.delete(f.status === "renamed" ? f.previous_filename : f.filename);
      const fetchNow = changed.filter((f) => f.status !== "removed").slice(0, 40);
      await Promise.all(fetchNow.map(async (f) => {
        try { map.set(f.filename, await gh(`/contents/${enc(f.filename)}?ref=${BRANCH}`, true)); pending++; } catch {}
      }));
    } catch {}
  }
  return (corpusCache = { at: Date.now(), data: { map, pending } }).data;
}

// ---------- helpers ----------

const norm = (p) => String(p || "").trim().replace(/^brain:\/\//, "").replace(/^\/+|\/+$/g, "").replace(/\/{2,}/g, "/");
const bad = (p) => p.split("/").some((s) => s === ".." || s === ".");
const kb = (n) => (n == null ? "" : n < 1024 ? `${n} B` : `${(n / 1024).toFixed(1)} KB`);

// A bare note slug or a path without .md also works: "sprite-stacking-pixel-art".
function resolve(want, files) {
  const p = norm(want);
  if (!p) return null;
  const has = (x) => files.some((f) => f.path === x);
  if (has(p)) return p;
  if (has(p + ".md")) return p + ".md";
  const slug = p.replace(/\.md$/, "").split("/").pop();
  const hit = files.find((f) => /^(topics\/[^/]+|inbox)\/[^/]+\.md$/.test(f.path) && f.path.endsWith(`/${slug}.md`));
  return hit ? hit.path : null;
}

// ---------- tools ----------

const FS_TOOLS = [
  {
    name: "ls",
    title: "List brain files",
    description:
      "List folders and files in the brain like a file system (live from main). Root: topics/<topic>/ (one note per file), projects/<slug>/ (project docs: project.md, log.md, todo.md, playtests.md), tools/*/SKILL.md (skills), canvases/, views/, catalog/, digests/ and the rule files (AGENTS.md, CLAUDE.md, CHECKS.md, TASTE.md). Notes show their title. `depth` 2-4 lists deeper.",
    inputSchema: {
      type: "object",
      properties: {
        path: { type: "string", description: "Folder, e.g. 'topics/gamedev' or 'projects'. Empty = root." },
        depth: { type: "integer", minimum: 1, maximum: 4, default: 1 },
      },
      additionalProperties: false,
    },
    annotations: { readOnlyHint: true },
  },
  {
    name: "read_file",
    title: "Read a brain file",
    description:
      `Read one file from the brain (live from main, so notes filed minutes ago are there). Takes a path from ls or grep, or a bare note slug. Long files come in parts of ${MAX_READ} lines: pass offset for the next part.`,
    inputSchema: {
      type: "object",
      properties: {
        path: { type: "string", description: "e.g. 'topics/gamedev/sprite-stacking-pixel-art.md', 'projects/<slug>/log.md', 'CHECKS.md'." },
        offset: { type: "integer", minimum: 1, default: 1, description: "First line, from 1." },
        limit: { type: "integer", minimum: 1, maximum: MAX_READ, default: MAX_READ },
      },
      required: ["path"],
      additionalProperties: false,
    },
    annotations: { readOnlyHint: true },
  },
  {
    name: "grep",
    title: "Grep the brain",
    description:
      "Find lines in brain files matching a pattern (case-insensitive regex, or plain words). Returns path:line: text. Narrow with `path` (a folder or file prefix, e.g. 'projects/' or 'topics/design'). Use `search` instead for ranked note results.",
    inputSchema: {
      type: "object",
      properties: {
        pattern: { type: "string", description: "e.g. 'three\\.js', 'stage: doing', 'kit:.*sound'." },
        path: { type: "string", description: "Only files under this prefix." },
        limit: { type: "integer", minimum: 1, maximum: 200, default: 50 },
      },
      required: ["pattern"],
      additionalProperties: false,
    },
    annotations: { readOnlyHint: true },
  },
];

const text = (t) => ({ content: [{ type: "text", text: t }] });
const fail = (t) => ({ content: [{ type: "text", text: t }], isError: true });

async function callFsTool(name, a, req) {
  if (name === "ls") {
    const dir = norm(a.path);
    if (bad(dir)) return fail("No '..' or '.' in paths.");
    const depth = Math.min(Math.max(a.depth || 1, 1), 4);
    const t = await tree(req);
    const pre = dir ? dir + "/" : "";
    const under = t.files.filter((f) => f.path.startsWith(pre));
    if (!under.length) {
      if (t.files.some((f) => f.path === dir)) return fail(`'${dir}' is a file. Use read_file.`);
      return fail(`No folder '${dir}'. ls with no path shows the root.`);
    }
    const s = await snapshot(req);
    const titles = new Map(s.files.map((f) => [f.path, f.title]));
    const dirs = new Map(); // folder -> file count
    const files = [];
    for (const f of under) {
      const parts = f.path.slice(pre.length).split("/");
      for (let i = 1; i < parts.length && i <= depth; i++) {
        const d = parts.slice(0, i).join("/") + "/";
        dirs.set(d, (dirs.get(d) || 0) + 1);
      }
      if (parts.length <= depth) files.push(f);
    }
    const rows = [
      ...[...dirs].map(([d, n]) => ({ k: d, line: `${d}  (${n} file${n === 1 ? "" : "s"})` })),
      ...files.map((f) => {
        const rel = f.path.slice(pre.length);
        const title = titles.get(f.path);
        return { k: rel, line: `${rel}  ${kb(f.size)}${title ? `  · ${title}` : ""}` };
      }),
    ].sort((x, y) => x.k.localeCompare(y.k));
    const shown = rows.slice(0, 300);
    return text(
      `${pre || "/"} (${t.live ? "live" : "snapshot"})\n` + shown.map((r) => r.line).join("\n") +
        (rows.length > shown.length ? `\n(${shown.length} of ${rows.length}; ls a subfolder for the rest)` : "")
    );
  }

  if (name === "read_file") {
    const want = norm(a.path);
    if (!want || bad(want)) return fail("Give a path from ls or grep, e.g. 'topics/gamedev/<slug>.md'.");
    const t = await tree(req);
    const path = resolve(want, t.files);
    if (!path) return fail(`No file '${want}'. Use ls or grep to find the path.`);
    let r;
    try { r = await readFile(path, req); } catch (e) { return fail(`Couldn't read '${path}' (${e.message}).`); }
    const lines = r.text.replace(/\r\n/g, "\n").split("\n");
    const from = Math.max(a.offset || 1, 1);
    const n = Math.min(a.limit || MAX_READ, MAX_READ);
    const part = lines.slice(from - 1, from - 1 + n);
    const end = from - 1 + part.length;
    const more = end < lines.length ? `\n\n(lines ${from}-${end} of ${lines.length}; read_file offset ${end + 1} for more)` : "";
    return text(`# ${path}${r.live ? "" : " (snapshot)"}\n\n` + part.join("\n") + more);
  }

  if (name === "grep") {
    const pat = String(a.pattern || "").trim();
    if (!pat) return fail("Give a pattern.");
    let re;
    try { re = new RegExp(pat, "i"); } catch { re = new RegExp(pat.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i"); }
    const pre = norm(a.path);
    if (bad(pre)) return fail("No '..' or '.' in paths.");
    const { map, pending } = await corpus(req);
    const max = Math.min(a.limit || 50, 200);
    const out = [];
    let total = 0;
    for (const [path, body] of [...map].sort((x, y) => x[0].localeCompare(y[0]))) {
      if (pre && !path.startsWith(pre)) continue;
      const lines = body.split("\n");
      for (let i = 0; i < lines.length; i++) {
        if (!re.test(lines[i])) continue;
        total++;
        if (out.length < max) {
          let l = lines[i].trim();
          if (l.length > 200) {
            const m = l.search(re);
            l = (m > 80 ? "…" + l.slice(m - 60) : l).slice(0, 200) + "…";
          }
          out.push(`${path}:${i + 1}: ${l}`);
        }
      }
    }
    if (!out.length) return text(`No matches for /${pat}/i${pre ? ` under ${pre}` : ""}.`);
    return text(out.join("\n") + (total > out.length ? `\n(${out.length} of ${total} matches; narrow with path or raise limit)` : "") + (pending ? `\n(includes ${pending} file(s) changed since the last deploy)` : ""));
  }
  return null;
}

// ---------- MCP resources ----------
// Every visible file is brain://<path>; each skill (tools/**/SKILL.md) is also
// skill://<name>/SKILL.md, which mcpfs mounts under skills/.

const MIME = (p) => (/\.md$/.test(p) ? "text/markdown" : /\.(json|canvas)$/.test(p) ? "application/json" : "text/plain");
const skillName = (p) => p.split("/").slice(-2, -1)[0];
const isSkill = (p) => /^tools\/.+\/SKILL\.md$/.test(p);
const PAGE = 200;

async function listResources(cursor, req) {
  const t = await tree(req);
  const s = await snapshot(req);
  const titles = new Map(s.files.map((f) => [f.path, f.title]));
  const all = [
    ...t.files.filter((f) => isSkill(f.path)).map((f) => ({ uri: `skill://${skillName(f.path)}/SKILL.md`, name: `${skillName(f.path)} skill`, mimeType: "text/markdown", size: f.size })),
    ...t.files.map((f) => ({ uri: `brain://${f.path}`, name: titles.get(f.path) || f.path, mimeType: MIME(f.path), size: f.size })),
  ];
  const off = Number(cursor) || 0;
  const page = all.slice(off, off + PAGE);
  return { resources: page, ...(off + PAGE < all.length ? { nextCursor: String(off + PAGE) } : {}) };
}

async function readResource(uri, req) {
  const u = String(uri || "");
  const t = await tree(req);
  let path = null;
  if (u.startsWith("skill://")) {
    const name = u.slice(8).split("/")[0];
    path = (t.files.find((f) => isSkill(f.path) && skillName(f.path) === name) || {}).path;
  } else if (u.startsWith("brain://")) {
    path = resolve(u.slice(8), t.files);
  }
  if (!path || bad(path)) return null;
  const r = await readFile(path, req);
  return { contents: [{ uri: u, mimeType: MIME(path), text: r.text }] };
}

const RESOURCE_TEMPLATES = [
  { uriTemplate: "brain://{path}", name: "Brain file", description: "Any file in the brain, e.g. brain://topics/gamedev/<slug>.md or brain://projects/<slug>/log.md", mimeType: "text/markdown" },
];

module.exports = { FS_TOOLS, callFsTool, listResources, readResource, RESOURCE_TEMPLATES, visible };
