// Concept pages view (concepts/*.md in the repo, see concepts/README.md): an agent-written
// synthesis per theme, every claim linked to a note. Pick a page on the left; [[slug]]
// links and the member cards open the note in the graph. Deep link: concepts.html#<slug>.
(async () => {
  const { esc, $, nav, notes: load } = window.SB;
  nav("concepts");

  let pages = [], notes = [];
  try {
    notes = (await load()).notes;
    pages = await (await fetch("data/concepts.json", { cache: "no-cache" })).json();
  } catch { $("title").textContent = "COULD NOT LOAD"; return; }
  const bySlug = new Map(notes.map((n) => [n.slug, n]));
  const KIND = { project: "Built", org: "Built", idea: "Ideas and thoughts", thought: "Ideas and thoughts", todo: "Ideas and thoughts",
    answer: "Answers", technique: "Techniques and advice", advice: "Techniques and advice", tool: "Tools", library: "Libraries and assets",
    "asset-source": "Libraries and assets", "style-ref": "References", "website-ref": "References", "game-ref": "References" };
  const ORDER = ["Built", "Ideas and thoughts", "Answers", "Techniques and advice", "Tools", "Libraries and assets", "References", "Other"];
  const noteHref = (s) => `./#/n/${encodeURIComponent(s)}`;

  function wiki(md) {
    return md.replace(/\[\[([^\]|]+)(?:\|([^\]]*))?\]\]/g, (_, s, alias) => {
      s = s.trim();
      const n = bySlug.get(s);
      const p = pages.find((x) => x.slug === s);
      if (p) return `<a class="wl" href="#${esc(s)}"><span class="sq"></span>${esc(alias || p.title)}</a>`;
      return n ? `<a class="wl" href="${noteHref(s)}" style="--c:${n.color}" title="${esc(n.why || "")}"><span class="sq"></span>${esc(alias || n.label)}</a>` : esc(alias || s);
    });
  }

  function side(cur) {
    const q = $("q").value.trim().toLowerCase();
    const list = pages.filter((p) => !q || `${p.title} ${p.about} ${p.match.join(" ")}`.toLowerCase().includes(q));
    $("side").innerHTML = `<div class="h">CONCEPT PAGES · ${pages.length}</div>` +
      list.map((p) => `<a href="#${esc(p.slug)}"${p.slug === cur ? ' class="on"' : ""}><span class="t">${esc(p.title)}<b>${p.members.length}</b></span><span class="a">${esc(p.about)}</span></a>`).join("") +
      `<div class="about">Each page sums up what many notes say about one theme, with every claim linked to its note. For an exact fact, open the note itself.</div>`;
  }

  function show() {
    const slug = decodeURIComponent(location.hash.slice(1)) || pages[0]?.slug;
    const p = pages.find((x) => x.slug === slug) || pages[0];
    side(p?.slug);
    if (!p) { $("title").textContent = "NO CONCEPT PAGES YET"; $("out").innerHTML = ""; return; }
    $("title").innerHTML = `${esc(p.title.toUpperCase())} · <b>${p.members.length}</b> NOTES`;
    document.title = `${p.title} · Brain Concepts`;
    const body = p.text.replace(/^\s*#\s.*\n/, "");
    const html = DOMPurify.sanitize(marked.parse(wiki(body)));
    const members = p.members.map((s) => bySlug.get(s)).filter(Boolean);
    const groups = {};
    for (const n of members) (groups[KIND[n.noteKind] || "Other"] ||= []).push(n);
    const fresh = (n) => p.synthesized !== "never" && (n.added || "") > p.synthesized;
    const cards = ORDER.filter((g) => groups[g]).map((g) => `<div class="grp">${g} · ${groups[g].length}</div><div class="grid">` +
      groups[g].sort((a, b) => (b.added || "").localeCompare(a.added || "")).map((n) =>
        `<a class="cx-card${fresh(n) ? " new" : ""}" href="${noteHref(n.slug)}" style="--c:${n.color}"><span class="t">${esc(n.label)}</span><span class="k">${esc([n.noteKind, n.topic, n.added].filter(Boolean).join(" · "))}</span>${n.why ? `<span class="w">${esc(n.why)}</span>` : ""}</a>`).join("") + `</div>`).join("");
    $("out").innerHTML = `<div class="meta">CONCEPT PAGE · ${p.synthesized === "never" ? "NOT SYNTHESIZED YET" : "UPDATED " + esc(p.synthesized)}</div>
      <h1>${esc(p.title)}</h1><p class="sub">${esc(p.about)}</p>
      <div class="cx-md">${html}</div>
      <section class="cx-notes"><div class="h">NOTES IN THIS PAGE · ${members.length}</div>${cards}</section>
      <div class="cx-foot">Joins notes tagged ${p.match.map((t) => "#" + esc(t)).join(", ") || "(none)"}${p.notes.length ? " plus " + p.notes.length + " picked by name" : ""} · <a href="https://github.com/YuvrajxGarg/vault/blob/main/${esc(p.path)}" target="_blank" rel="noopener">source ↗</a></div>`;
    window.scrollTo(0, 0);
  }

  $("q").addEventListener("input", () => side(decodeURIComponent(location.hash.slice(1))));
  addEventListener("hashchange", show);
  show();
})();
