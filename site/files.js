// FILES view: the brain as folders, read-only. A home page sums up everything the brain
// keeps as files (log, health, lint, digests, daily ideas, answers, project folders,
// rules), a tree browses every visible file (same set as the MCP's Brain FS), and a
// reader renders markdown with [[slug]] links into the graph. Data: data/files.json
// (text of every visible file) + data/graph.json (notes, brainStatus), both from
// scripts/build_graph.mjs. Hash routes: #<path>, #<folder>/, #log, #answers.
(() => {
  const { esc, $, colorOf } = SB;
  const GH = "https://github.com/YuvrajxGarg/vault";
  let files = [], byPath = new Map(), graph = null, notes = new Map(), concepts = new Set(), status = {};
  const open = new Set(JSON.parse(localStorage.getItem("sb-files-open") || "[]"));
  const saveOpen = () => { try { localStorage.setItem("sb-files-open", JSON.stringify([...open])); } catch {} };

  const EVENTS = {
    ingest: "#39ff6a", capture: "#22e4ff", edit: "#ffe14d", move: "#ffa94d", archive: "#a0a4ab", project: "#ff4fd8",
    query: "#a77bff", concept: "#c4ff3b", lint: "#ff6a1a", curate: "#ff3df2", suggest: "#3d8bff", sync: "#5fffe1", system: "#7a7f87",
  };
  const fmtSize = (b) => (b < 1024 ? `${b} B` : `${(b / 1024).toFixed(1)} KB`);
  const dirOf = (p) => (p.includes("/") ? p.slice(0, p.lastIndexOf("/")) : "");
  const resolve = (base, rel) => {
    const out = base ? base.split("/") : [];
    for (const part of rel.split("/")) { if (part === "..") out.pop(); else if (part && part !== ".") out.push(part); }
    return out.join("/");
  };

  // ---------- markdown ----------
  function splitFm(text) {
    const m = /^---\n([\s\S]*?)\n---\n?/.exec(text || "");
    if (!m) return { fm: null, body: text || "" };
    const fm = [];
    for (const line of m[1].split("\n")) {
      const kv = /^([\w-]+):\s*(.*)$/.exec(line);
      if (kv) fm.push([kv[1], kv[2].replace(/\s+#.*$/, "")]);
      else if (fm.length && /^\s+/.test(line)) fm[fm.length - 1][1] += " " + line.trim();
    }
    return { fm, body: text.slice(m[0].length) };
  }
  function wiki(s) {
    return s.replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (_, slug, label) => {
      slug = slug.trim();
      const n = notes.get(slug);
      if (n) return `<a class="wl" href="./#/n/${encodeURIComponent(slug)}" title="Open in the graph"><span class="sq" style="background:${colorOf(n.topic)}"></span>${esc(label || n.label)}</a>`;
      if (concepts.has(slug)) return `<a class="wl" href="concepts.html#${encodeURIComponent(slug)}">◇ ${esc(label || slug)}</a>`;
      return `<span class="wl dead">${esc(label || slug)}</span>`;
    });
  }
  function render(path, text) {
    const dir = dirOf(path);
    const html = DOMPurify.sanitize(marked.parse(wiki(text), { mangle: false, headerIds: false }), { ADD_ATTR: ["target"] });
    const box = document.createElement("div");
    box.innerHTML = html;
    // relative links -> this view; relative images -> copied note media
    for (const a of box.querySelectorAll("a[href]")) {
      const h = a.getAttribute("href");
      if (/^(https?:|mailto:)/.test(h)) { a.target = "_blank"; a.rel = "noopener"; continue; }
      if (h.startsWith("#") || h.startsWith("./#") || /\.html(#|$)/.test(h)) continue;
      const p = resolve(dir, h.split("#")[0]);
      if (byPath.has(p) || isDir(p)) a.setAttribute("href", "#" + p + (isDir(p) && !p.endsWith("/") ? "/" : ""));
      else { a.href = `${GH}/blob/main/${p}`; a.target = "_blank"; a.rel = "noopener"; }
    }
    for (const img of box.querySelectorAll("img[src]")) {
      const s = img.getAttribute("src");
      if (/^(https?:|data:)/.test(s)) continue;
      img.src = "data/media/" + resolve(dir, s);
      img.loading = "lazy";
    }
    return box.innerHTML;
  }
  const isDir = (p) => { const d = p.replace(/\/$/, "") + "/"; return files.some((f) => f.path.startsWith(d)); };

  // ---------- tree ----------
  function tree() {
    const root = { dirs: new Map(), files: [] };
    for (const f of files) {
      const parts = f.path.split("/");
      let node = root;
      parts.slice(0, -1).forEach((p, i) => {
        if (!node.dirs.has(p)) node.dirs.set(p, { name: p, path: parts.slice(0, i + 1).join("/"), dirs: new Map(), files: [] });
        node = node.dirs.get(p);
      });
      node.files.push(f);
    }
    return root;
  }
  let ROOT = null;
  const count = (d) => d.files.length + [...d.dirs.values()].reduce((a, x) => a + count(x), 0);
  function drawTree(cur) {
    const q = $("q").value.trim().toLowerCase();
    if (q) return drawHits(q, cur);
    const walk = (d, depth) => {
      let h = "";
      for (const sub of [...d.dirs.values()].sort((a, b) => a.name.localeCompare(b.name))) {
        const on = open.has(sub.path) || cur.startsWith(sub.path + "/");
        h += `<button class="fx-d${on ? " open" : ""}" data-d="${esc(sub.path)}" style="--i:${depth}"><span class="caret"></span>${esc(sub.name)}<span class="n">${count(sub)}</span></button>`;
        if (on) h += walk(sub, depth + 1);
      }
      for (const f of d.files.sort((a, b) => a.path.localeCompare(b.path))) {
        const name = f.path.split("/").pop();
        h += `<a class="fx-f${f.path === cur ? " on" : ""}" href="#${esc(f.path)}" style="--i:${depth}" title="${esc(f.title || f.path)}">${esc(name)}</a>`;
      }
      return h;
    };
    $("tree").innerHTML = walk(ROOT, 0);
    $("tree").querySelector(".on")?.scrollIntoView({ block: "nearest" });
  }
  function drawHits(q, cur) {
    const hits = [];
    for (const f of files) {
      const inName = f.path.toLowerCase().includes(q) || (f.title || "").toLowerCase().includes(q);
      const lines = q.length >= 3 && f.text ? f.text.split("\n").filter((l) => l.toLowerCase().includes(q)) : [];
      if (inName || lines.length) hits.push({ f, inName, lines });
    }
    hits.sort((a, b) => b.inName - a.inName || b.lines.length - a.lines.length);
    $("tree").innerHTML = hits.slice(0, 120).map(({ f, lines }) =>
      `<a class="fx-f hit${f.path === cur ? " on" : ""}" href="#${esc(f.path)}"><span>${esc(f.path)}</span>${lines.length ? `<em>${lines.length} line${lines.length > 1 ? "s" : ""}: ${esc(lines[0].trim().slice(0, 90))}</em>` : ""}</a>`).join("")
      || `<div class="empty">NOTHING MATCHES</div>`;
  }

  // ---------- pages ----------
  const crumbs = (p) => {
    const parts = p.replace(/\/$/, "").split("/");
    return `<a href="#">BRAIN</a>` + parts.map((x, i) => {
      const sub = parts.slice(0, i + 1).join("/");
      return ` / ${i === parts.length - 1 ? `<b>${esc(x)}</b>` : `<a href="#${esc(sub)}/">${esc(x)}</a>`}`;
    }).join("");
  };
  function head(title, sub, actions = "") {
    $("title").innerHTML = title;
    return `<div class="fx-head"><div class="fx-crumb mono">${sub}</div><div class="fx-act mono">${actions}</div></div>`;
  }
  function fileNote(p) {
    const slug = p.split("/").pop().replace(/\.md$/, "");
    return /^(topics|inbox)\//.test(p) && notes.get(slug)?.path === p ? notes.get(slug) : null;
  }
  function showFile(p) {
    const f = byPath.get(p);
    if (!f) return showMissing(p);
    const note = fileNote(p);
    const acts = [
      note ? `<a href="./#/n/${encodeURIComponent(note.slug)}">OPEN IN GRAPH</a>` : "",
      p.startsWith("concepts/") && !/README/.test(p) ? `<a href="concepts.html#${encodeURIComponent(p.slice(9, -3))}">CONCEPT VIEW</a>` : "",
      p === "ME.md" ? `<a href="me.html">ME PAGE</a>` : "",
      p === "LINKS.md" ? `<a href="./#/doctor">LINK DOCTOR</a>` : "",
      `<a href="${GH}/blob/main/${esc(p)}" target="_blank" rel="noopener">GITHUB ↗</a>`,
    ].join("");
    let h = head(`<b>${esc(f.title || p.split("/").pop())}</b>`, crumbs(p) + ` <span class="dim">· ${fmtSize(f.size)}</span>`, acts);
    const cur = (status.curated || []).find((c) => c.file === p);
    if (cur) h += `<div class="fx-note ${cur.due ? "warn" : ""} mono">CURATED ${esc(cur.last || "NEVER")} · ${cur.since} NEW NOTES SINCE · ${cur.due ? "DUE A REFRESH (SUNDAY CHECK DOES IT)" : "UP TO DATE"}</div>`;
    if (p === "LOG.md") h += `<div class="fx-note mono">This is the raw file. <a href="#log">OPEN THE LOG VIEW</a> for newest first with filters.</div>`;
    if (f.text == null) h += `<div class="empty">TOO BIG TO SHOW HERE. <a href="${GH}/blob/main/${esc(p)}" target="_blank" rel="noopener">OPEN ON GITHUB</a></div>`;
    else if (/\.(md|txt)$/.test(p)) {
      const { fm, body } = splitFm(f.text);
      if (fm && fm.length) h += `<dl class="fx-fm mono">${fm.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join("")}</dl>`;
      h += `<article class="md fx-md">${render(p, body)}</article>`;
    } else {
      let t = f.text;
      try { if (/\.(json|canvas)$/.test(p)) t = JSON.stringify(JSON.parse(t), null, 2); } catch {}
      h += `<pre class="fx-pre">${esc(t)}</pre>`;
    }
    $("main").innerHTML = h;
  }
  function showDir(p) {
    p = p.replace(/\/$/, "");
    const inside = files.filter((f) => f.path.startsWith(p + "/"));
    if (!inside.length) return showMissing(p + "/");
    const sub = new Map();
    for (const f of inside) {
      const rest = f.path.slice(p.length + 1);
      const key = rest.includes("/") ? rest.split("/")[0] + "/" : rest;
      if (!sub.has(key)) sub.set(key, []);
      sub.get(key).push(f);
    }
    const first = ["AGENTS.md", "README.md", "project.md"];
    const keys = [...sub.keys()].sort((a, b) => (first.indexOf(b) - first.indexOf(a)) || a.localeCompare(b));
    let h = head(`<b>${esc(p.split("/").pop())}/</b>`, crumbs(p + "/"), `<a href="${GH}/tree/main/${esc(p)}" target="_blank" rel="noopener">GITHUB ↗</a>`);
    if (/^projects\/[^/]+$/.test(p)) {
      const proj = [...notes.values()].find((n) => n.project?.dir === p);
      h += `<div class="fx-note mono">PROJECT FOLDER · synced from Documents/Vault. AGENTS.md is the contract an agent reads first.${proj ? ` <a href="./#/n/${encodeURIComponent(proj.slug)}">OPEN IN GRAPH</a>` : ""}</div>`;
    }
    const readme = byPath.get(p + "/README.md");
    h += `<div class="fx-list">${keys.map((k) => {
      const l = sub.get(k);
      if (k.endsWith("/")) return `<a class="fx-row" href="#${esc(p + "/" + k)}"><span class="ic">▸</span><span class="t">${esc(k)}</span><span class="m">${l.length} file${l.length > 1 ? "s" : ""}</span></a>`;
      const f = l[0];
      return `<a class="fx-row" href="#${esc(f.path)}"><span class="ic">·</span><span class="t">${esc(k)}${f.title ? `<em>${esc(f.title)}</em>` : ""}</span><span class="m">${fmtSize(f.size)}</span></a>`;
    }).join("")}</div>`;
    if (readme?.text) h += `<article class="md fx-md">${render(readme.path, splitFm(readme.text).body)}</article>`;
    $("main").innerHTML = h;
  }
  function showMissing(p) {
    $("main").innerHTML = head("NOT FOUND", crumbs(p)) + `<div class="empty">NO FILE AT ${esc(p)}. IT MAY BE HIDDEN (CODE FOLDERS) OR NOT DEPLOYED YET.</div>`;
  }

  // ---------- log view (LOG.md, newest first) ----------
  let logEntries = null, logOn = new Set();
  function parseLog() {
    const t = byPath.get("LOG.md")?.text || "";
    const out = [];
    for (const part of t.split(/^## /m).slice(1)) {
      const m = /^\[(\d{4}-\d\d-\d\d) ([\d:]+)\] (\w+) \| (.*?)(?: · ([0-9a-f]{7,}))?\n([\s\S]*)$/.exec(part.trimEnd() + "\n");
      if (!m) continue;
      out.push({ day: m[1], time: m[2], ev: m[3], what: m[4], sha: m[5], files: m[6].split("\n").map((l) => /^- ([AMDR]\S*) (.+)$/.exec(l.trim())).filter(Boolean).map((x) => [x[1], x[2]]) });
    }
    return out.reverse();
  }
  function showLog() {
    logEntries ||= parseLog();
    const counts = {};
    for (const e of logEntries) counts[e.ev] = (counts[e.ev] || 0) + 1;
    const lq = (showLog.q || "").toLowerCase();
    const list = logEntries.filter((e) => (!logOn.size || logOn.has(e.ev)) && (!lq || e.what.toLowerCase().includes(lq) || e.files.some(([, f]) => f.toLowerCase().includes(lq))));
    let h = head(`<b>LOG</b> · ${logEntries.length} EVENTS`, `<a href="#">BRAIN</a> / <b>LOG</b> <span class="dim">· every change to the brain, from the commit history</span>`,
      `<a href="#LOG.md">RAW FILE</a><a href="${GH}/commits/main" target="_blank" rel="noopener">COMMITS ↗</a>`);
    h += `<div class="fx-chips"><div class="row">${Object.keys(counts).sort((a, b) => counts[b] - counts[a]).map((ev) =>
      `<button type="button" data-ev="${esc(ev)}" class="${logOn.has(ev) ? "on" : ""}"><span class="sq" style="background:${EVENTS[ev] || "#888"}"></span>${esc(ev.toUpperCase())} ${counts[ev]}</button>`).join("")}</div>
      <input class="vsearch" id="lq" type="search" placeholder="filter the log" value="${esc(showLog.q || "")}" /></div>`;
    let day = "";
    h += `<div class="fx-log">`;
    for (const e of list.slice(0, showLog.limit || 200)) {
      if (e.day !== day) { day = e.day; h += `<div class="fx-day mono">${esc(day)}</div>`; }
      h += `<details class="fx-ev"><summary><span class="tm mono">${esc(e.time)}</span><span class="ev mono" style="--c:${EVENTS[e.ev] || "#888"}">${esc(e.ev)}</span><span class="wh">${esc(e.what)}</span>${e.sha ? `<a class="sha mono" href="${GH}/commit/${esc(e.sha)}" target="_blank" rel="noopener">${esc(e.sha)}</a>` : ""}</summary>
        <ul class="mono">${e.files.map(([k, f]) => `<li><span class="k">${esc(k)}</span>${byPath.has(f) ? `<a href="#${esc(f)}">${esc(f)}</a>` : esc(f)}</li>`).join("") || "<li>no files listed</li>"}</ul></details>`;
    }
    h += `</div>`;
    if (list.length > (showLog.limit || 200)) h += `<button class="fx-more mono" type="button" id="more">SHOW MORE (${list.length - (showLog.limit || 200)} OLDER)</button>`;
    $("main").innerHTML = h;
    $("main").querySelector(".fx-chips").addEventListener("click", (ev) => {
      const b = ev.target.closest("[data-ev]"); if (!b) return;
      logOn.has(b.dataset.ev) ? logOn.delete(b.dataset.ev) : logOn.add(b.dataset.ev);
      showLog();
    });
    const lqEl = $("lq");
    lqEl.addEventListener("input", () => { showLog.q = lqEl.value; const pos = lqEl.selectionStart; showLog(); $("lq").focus(); $("lq").setSelectionRange(pos, pos); });
    $("more")?.addEventListener("click", () => { showLog.limit = (showLog.limit || 200) + 300; showLog(); });
  }

  // ---------- answers (kind: answer notes) ----------
  function showAnswers() {
    const list = [...notes.values()].filter((n) => n.noteKind === "answer").sort((a, b) => (b.added || "").localeCompare(a.added || ""));
    let h = head(`<b>ANSWERS</b> · ${list.length}`, `<a href="#">BRAIN</a> / <b>ANSWERS</b> <span class="dim">· answers an AI gave from your notes, filed back on your yes</span>`);
    h += list.length
      ? `<div class="fx-list">${list.map((n) => `<a class="fx-row" href="#${esc(n.path)}"><span class="ic" style="color:${colorOf(n.topic)}">■</span><span class="t">${esc(n.label)}<em>${esc(n.why || "")}</em></span><span class="m">${esc(n.added || "")}</span></a>`).join("")}</div>`
      : `<div class="fx-empty"><p>No saved answers yet.</p><p>When an AI answers a question from several of your notes, it asks once: <b>"Save this answer to your brain?"</b> Say yes and the answer lands here (and on the graph) as a note, with your question under Raw and the notes it drew on linked. From any chat it's the MCP tool <code>file_answer</code>.</p></div>`;
    $("main").innerHTML = h;
  }

  // ---------- home: everything the brain keeps as files ----------
  function card(href, k, big, sub, tone = "") {
    return `<a class="fx-card ${tone}" href="${href}"><span class="k mono">${k}</span><span class="b">${big}</span><span class="s">${sub}</span></a>`;
  }
  function showHome() {
    const s = status;
    const cur = s.curated || [];
    const due = cur.filter((c) => c.due);
    let h = head(`<b>BRAIN</b> · ${files.length} FILES`, `<b>BRAIN</b> <span class="dim">· everything the brain keeps as files, read-only. Commit ${esc(graph.commit || "")}</span>`,
      `<a href="${GH}" target="_blank" rel="noopener">REPO ↗</a>`);
    h += `<div class="fx-cap mono">WHAT HAPPENED</div><div class="fx-cards">`;
    h += card("#log", "LOG", `${s.log?.entries ?? 0} events`, `last ${esc(s.log?.last || "never")} · every filing, edit and sync`);
    h += card(s.ideas ? "#" + s.ideas.path : "#suggestions/", "DAILY IDEAS", s.ideas ? `${s.ideas.count} idea${s.ideas.count === 1 ? "" : "s"}` : "none", s.ideas ? `${esc(s.ideas.date)} · <span data-go="suggestions/">all days</span>` : "the 9 AM run writes them");
    h += card(s.digest ? "#" + s.digest.path : "#digests/", "WEEKLY DIGEST", s.digest ? esc(s.digest.date) : "none", "Sunday: what you saved, what's unread");
    h += card("#answers", "SAVED ANSWERS", `${s.answers ?? 0}`, "answers filed back from your notes");
    h += `</div><div class="fx-cap mono">HOW HEALTHY</div><div class="fx-cards">`;
    h += card("#health/latest.md", "HEALTH REPORT", s.health?.needs ? `${s.health.needs} to look at` : "all fine", `${esc(s.health?.date || "")} · links, deploys, MCP cost, sync`, s.health?.needs ? "warn" : "");
    h += card("#health/lint.md", "WIKI LINT", `${s.lint?.findings ?? 0} findings`, esc(s.lint?.summary || "contradictions, stale claims, orphans"));
    h += card("./#/doctor", "LINK DOCTOR", `${graph.linkHealth ?? "?"}/100`, "link health · review proposals on the graph");
    h += card("#TASTE.md", "TASTE + ME", due.length ? `${due.map((c) => c.file.replace(".md", "")).join(" + ")} due` : "up to date",
      cur.map((c) => `${esc(c.file.replace(".md", ""))} ${esc(c.last || "never")} (+${c.since})`).join(" · ") + ` · <span data-go="me.html">ME PAGE</span>`, due.length ? "warn" : "");
    h += `</div><div class="fx-cap mono">MAP AND FOLDERS</div><div class="fx-cards">`;
    h += card("concepts.html", "CONCEPTS", `${s.concepts ?? 0} pages`, "the map over many notes, by theme");
    h += card("#projects/", "PROJECT FOLDERS", `${s.projects ?? 0} contracts`, "each project's AGENTS.md, todo, log, playtests");
    h += card("#topics/", "NOTES AS FILES", `${files.filter((f) => f.path.startsWith("topics/")).length} notes`, "every note, by topic folder");
    h += card("#catalog/", "CATALOGS", `${files.filter((f) => f.path.startsWith("catalog/")).length} lists`, "libraries, tools, style refs, kit...");
    h += `</div><div class="fx-cap mono">RULES AND SETUP</div><div class="fx-cards">`;
    h += card("#tools/session-rules/README.md", "SESSION RULES", "brief first, ask to log", "paste-in rules for claude.ai, CLAUDE.md, other agents");
    h += card("#AGENTS.md", "FOR OTHER AIS", "AGENTS.md", "what an agent reads, fields, MCP access");
    h += card("#CHECKS.md", "CHECKS", "mistakes → checks", "every repeat agent mistake, turned into a check");
    h += card("#tools/", "SKILLS", `${files.filter((f) => /^tools\/.*SKILL\.md$/.test(f.path)).length} skills`, "capture, log-to-brain, briefing, taste...");
    h += card("#HANDOFF.md", "SETUP GUIDE", "HANDOFF.md", `make your own brain · <span data-go="https://brain.pxlvzn.in">brain.pxlvzn.in ↗</span>`);
    h += card("#CLAUDE.md", "BRAIN RULES", "CLAUDE.md", "how Claude files and keeps everything");
    h += `</div>`;
    $("main").innerHTML = h;
  }

  // ---------- routing ----------
  function route() {
    const p = decodeURIComponent(location.hash.slice(1));
    document.body.classList.toggle("reading", !!p);
    if (!p) showHome();
    else if (p === "log") showLog();
    else if (p === "answers") showAnswers();
    else if (p.endsWith("/") || (!byPath.has(p) && isDir(p))) showDir(p);
    else showFile(p);
    drawTree(p);
    if (p !== "log") window.scrollTo(0, 0);
  }

  async function load() {
    const [fj, g] = await Promise.all([
      fetch("data/files.json", { cache: "no-cache" }).then((r) => r.json()),
      SB.notes().then((x) => x.graph),
    ]);
    graph = g;
    files = fj.files || [];
    byPath = new Map(files.map((f) => [f.path, f]));
    for (const n of g.nodes) if (n.kind === "note") notes.set(n.slug, n);
    for (const c of g.concepts || []) concepts.add(c.slug);
    status = g.brainStatus || {};
    ROOT = tree();
    $("tree").addEventListener("click", (e) => {
      const d = e.target.closest("[data-d]"); if (!d) return;
      const p = d.dataset.d;
      if (open.has(p) || d.classList.contains("open")) { open.delete(p); d.classList.remove("open"); }
      else open.add(p);
      saveOpen();
      drawTree(decodeURIComponent(location.hash.slice(1)));
    });
    $("main").addEventListener("click", (e) => {
      const g2 = e.target.closest("[data-go]"); if (!g2) return;
      e.preventDefault();
      const to = g2.dataset.go;
      if (/^https?:/.test(to)) window.open(to, "_blank", "noopener"); else location.href = /\.html/.test(to) ? to : "#" + to;
    });
    $("q").addEventListener("input", () => drawTree(decodeURIComponent(location.hash.slice(1))));
    addEventListener("hashchange", route);
    route();
  }
  SB.nav("files");
  load().catch((err) => { $("main").innerHTML = `<div class="empty">COULD NOT LOAD THE FILES: ${esc(err.message)}</div>`; });
})();
