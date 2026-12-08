/* brain.pxlvzn.in: "Make your own brain" setup site. Plain JS, no build step.
   Everything personal (links, passwords) stays in this browser: nothing is sent anywhere. */
(() => {
"use strict";

// ---------------------------------------------------------------- config
const STARTER = "https://github.com/YuvrajxGarg/brain"; // clean engine, no notes (built by scripts/make_starter.sh)
const DEMO_BRAIN = "vault.pxlvzn.in"; // Yuvraj's own brain: public and read-only, nice to try
const PH_BRAIN = "YOUR-BRAIN.vercel.app";
const PH_READER = "https://YOUR-READER.vercel.app/mcp/YOUR-PASSWORD";

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const store = { get: (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
                set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} } };

const state = { brain: store.get("mb-brain", ""), rhost: store.get("mb-rhost", ""), rpass: "", which: "brain", agent: store.get("mb-agent", "claude") };

const host = (v) => String(v || "").trim().replace(/^https?:\/\//i, "").replace(/\/.*$/, "").toLowerCase();
const brainHost = () => state.brain || PH_BRAIN;
const brainMcp = () => `https://${brainHost()}/mcp`;
const readerMcp = () => (state.rhost ? `https://${state.rhost}/mcp/${state.rpass || "YOUR-PASSWORD"}` : PH_READER);
const cur = () => state.which === "brain"
  ? { name: "brain", label: "Brain", url: brainMcp() }
  : { name: "social", label: "Social Reader", url: readerMcp() };

// fill {BRAIN} {BRAIN_MCP} {READER} {NAME} {URL} {LABEL}
function fill(t) {
  const c = cur();
  return t.replaceAll("{BRAIN_MCP}", brainMcp()).replaceAll("{BRAIN}", brainHost())
    .replaceAll("{READER}", readerMcp()).replaceAll("{NAME}", c.name).replaceAll("{URL}", c.url).replaceAll("{LABEL}", c.label);
}

// ---------------------------------------------------------------- pixel art
// Dot-matrix brain (top view: two hemispheres, folds as gaps). Neurons fire at random;
// each saved link lands as a ripple of lit dots. Dark + lime, like his pixel-status agent UI.
const BSHAPE = [
  "..........########..........",
  ".......##############.......",
  ".....##################.....",
  "....####################....",
  "...######################...",
  "..########################..",
  ".##########################.",
  ".##########################.",
  "###########################.",
  "###########################.",
  ".##########################.",
  ".#########################..",
  "..######################....",
  "...#################.###....",
  ".....###########...#####....",
  ".........####.....#####.....",
  "...............###..........",
  "...............###..........",
];
const BCOLS = 28, BROWS = BSHAPE.length;
// folds drawn as gaps: central sulcus, lateral fissure, parieto-occipital line, a few gyri
const BFOLDS = [
  [[14.5, 0], [13.5, 3], [12.2, 6], [11.5, 8.6]],
  [[4.5, 11], [9, 9.6], [13, 9.2], [17.5, 8.4]],
  [[21.5, 2.5], [22, 5.5], [21, 8.5]],
  [[5.5, 3.2], [8, 4.6], [9.5, 6.8]],
  [[16.5, 2.2], [18, 4.6], [17.2, 6.6]],
  [[7, 12.6], [11, 12.2], [15, 12.6]],
  [[19.2, 14.2], [22.8, 13.6]],
];
const segDist = (px, py, [ax, ay], [bx, by]) => {
  const dx = bx - ax, dy = by - ay, t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy)));
  return Math.hypot(px - ax - t * dx, py - ay - t * dy);
};
// lobe colours: frontal lime, parietal periwinkle, occipital pink, temporal orange, cerebellum yellow
const LOBES = { f: [57, 255, 106], p: [140, 155, 255], o: [255, 126, 182], t: [255, 138, 61], c: [255, 225, 77], s: [94, 242, 198] };
function lobeAt(x, y) {
  if (y >= 15.5) return "s";
  if (x >= 17.5 && y >= 12.5) return "c";
  if (y > 9 + (x - 4) * -0.06 && y >= 9.5 && x < 19) return "t";
  if (x >= 21) return "o";
  if (x > 14 - y * 0.35) return "p";
  return "f";
}
const BMASK = (() => {
  const m = [];
  BSHAPE.forEach((row, y) => [...row].forEach((ch, x) => {
    if (ch !== "#") return;
    const cx = x + 0.5, cy = y + 0.5;
    if (BFOLDS.some((line) => line.slice(1).some((p, i) => segDist(cx, cy, line[i], p) < 0.55))) return;
    m.push({ x, y, lobe: lobeAt(cx, cy) });
  }));
  return m;
})();
function brainSvg(lit = 0.18) {
  let s = "";
  BMASK.forEach((d, i) => {
    const on = (i * 37 % 100) / 100 < lit;
    s += `<circle cx="${d.x + 0.5}" cy="${d.y + 0.5}" r="0.4" fill="rgba(57,255,106,${on ? 1 : 0.45})"/>`;
  });
  return `<svg viewBox="0 0 ${BCOLS} ${BROWS}" xmlns="http://www.w3.org/2000/svg">${s}</svg>`;
}
// 10x10 pixel icons: # = currentColor, o = light
const ICONS = {
  chat:   ["..........", ".########.", ".#oooooo#.", ".#o#o#oo#.", ".#oooooo#.", ".#o###oo#.", ".########.", "...##.....", "..##......", ".........."],
  file:   ["..#####...", "..#ooo##..", "..#ooo###.", "..#o###o#.", "..#ooooo#.", "..#o####..", "..#ooooo#.", "..#o###o#.", "..#######.", ".........."],
  graph:  ["#.......#.", "##.....##.", ".#.###.#..", "..##o##...", "..#ooo#...", "..##o##...", ".#.###.#..", "##.....##.", "#.......#.", ".........."],
  plug:   ["..#...#...", "..#...#...", ".#######..", ".#ooooo#..", ".#ooooo#..", "..#ooo#...", "...###....", "....#.....", "....#.....", "....##...."],
  brain:  ["..######..", ".#oo#oo#..", "#o#oooo#o#", "#oooo#ooo#", "#o#oooo#o#", "#oooooooo#", ".#oo##oo#.", "..######..", "...#..#...", ".........."],
  eye:    ["..........", "...####...", ".##oooo##.", "#oo####oo#", "#oo#oo#oo#", "#oo####oo#", ".##oooo##.", "...####...", "..........", ".........."],
  phone:  ["..######..", "..#oooo#..", "..#o##o#..", "..#oooo#..", "..#o##o#..", "..#oooo#..", "..#oooo#..", "..#oo#o#..", "..######..", ".........."],
  cursor: ["#.........", "##........", "#o#.......", "#oo#......", "#ooo#.....", "#oooo#....", "#oo###....", "#.#o#.....", "...#o#....", "....#....."],
  inbox:  ["..........", ".########.", ".#oooooo#.", ".#oooooo#.", ".##oooo##.", ".#o####o#.", ".#oooooo#.", ".########.", "..........", ".........."],
  pencil: ["......##..", ".....#oo#.", "....#oo#..", "...#oo#...", "..#oo#....", ".#oo#.....", ".##o#.....", ".###......", "..........", ".........."],
  folder: ["..........", ".###......", ".#oo####..", ".########.", ".#oooooo#.", ".#oooooo#.", ".#oooooo#.", ".########.", "..........", ".........."],
  disk:   [".#######..", ".#o#oo##..", ".#o#oo#o#.", ".#oooooo#.", ".#o####o#.", ".#o#oo#o#.", ".#o####o#.", ".########.", "..........", ".........."],
  palette:["..#####...", ".#ooooo#..", "#o#oo#oo#.", "#oooooooo#", "#o#ooo##.#", "#ooo##....", ".#oo#.....", "..##......", "..........", ".........."],
  rules:  [".#######..", ".#ooooo#..", ".#o###o#..", ".#ooooo#..", ".#o###o#..", ".#ooooo#..", ".#o##oo#..", ".#######..", "..........", ".........."],
  sun:    ["....#.....", ".#..#..#..", "..#####...", "..#ooo#...", "####o####.", "..#ooo#...", "..#####...", ".#..#..#..", "....#.....", ".........."],
  map:    ["#..##..#..", "##o##o###.", "#oo#oo#o#.", "#o##o##o#.", "#oo#oo#o#.", "#o##o##o#.", "#oo#oo#o#.", "###o##o##.", "..#..##..#", ".........."],
  globe:  ["..####....", ".#o#oo#...", "#oo#ooo#..", "########..", "#oo#ooo#..", "#oo#ooo#..", ".#o#oo#...", "..####....", "..........", ".........."],
};
function iconSvg(name) {
  const rows = ICONS[name] || ICONS.file;
  let s = "";
  rows.forEach((row, y) => [...row].forEach((ch, x) => {
    if (ch === "#") s += `<rect x="${x}" y="${y}" width="1.02" height="1.02" fill="currentColor"/>`;
    else if (ch === "o") s += `<rect x="${x}" y="${y}" width="1.02" height="1.02" fill="currentColor" opacity=".22"/>`;
  }));
  return `<svg viewBox="0 0 10 10" shape-rendering="crispEdges">${s}</svg>`;
}
function paintIcons(root = document) { $$("[data-ico]", root).forEach((el) => { el.innerHTML = iconSvg(el.dataset.ico); }); }

// ---------------------------------------------------------------- code boxes
// Placeholders still to fill (YOUR-..., <...>) are shown in yellow.
function highlight(t) {
  return esc(t).replace(/(YOUR-[A-Z-]+(?:\.vercel\.app)?|&lt;[^&\n]{1,40}?&gt;)/g, '<span class="ph">$1</span>');
}
function codeBox(text, cap = "", one = false) {
  return `<div class="code${one ? " one" : ""}" data-raw="${esc(text)}">${cap ? `<span class="cap">${esc(cap)}</span>` : ""}<pre>${highlight(text)}</pre><button class="copy">COPY</button></div>`;
}

const SNIPPETS = {
  brainUrl: () => ({ text: brainMcp(), one: true }),
  readerUrl: () => ({ text: readerMcp(), one: true }),
  instructions: () => ({ cap: "PROJECT INSTRUCTIONS", text:
`This project is my second brain, stored in my GitHub repo. Follow CLAUDE.md in that repo for every filing, search and edit.

- Anything I send without another ask (link, note, idea, quote, screenshot, video, tool, person) is a dump: file it per CLAUDE.md, rebuild the index, commit and push straight to main. No PRs, no asking first.
- At the start of every chat, git pull and file any inbox/ captures marked status: unsorted.
- Whenever I send an Instagram, X/Twitter or YouTube link, read it with the Social Reader connector (full post, thread and video frames) before filing. Only ask me for a screenshot if it fails.
- If you can't read something and can't tell what it is, ask me in one line; don't guess from the name.
- When I ask "what was that thing about X", search the brain and answer with title, summary, link and file path.
- When I say "log this" at the end of a work session, it's a project log: add a dated entry to that project's log.md, not a new note.
- When I say "deploy now", push an empty commit with [deploy] in the message.` }),
  firstmsg: () => ({ cap: "FIRST MESSAGE", text:
`This repo is a fresh copy of a second-brain engine, made from a template. Make it mine.
My name is <your name>, my site is https://{BRAIN} and my time zone is <e.g. Asia/Kolkata>.

1. Put my name, my GitHub repo and my site link everywhere the template has placeholders or the previous owner's details (grep for "YuvrajxGarg", "pxlvzn" and "YOUR-" to find them), including the tools/ scripts.
2. Run the build scripts to check everything works on an empty brain, then commit "setup: make it mine" and push to main.
3. Then interview me with 5 short questions (what I do, what I want to save, what I make, which looks I like, which apps and AIs I use) and write my first notes and the top part of TASTE.md and ME.md from my answers.

About me: <one or two lines about yourself>` }),
};
function renderSnippets() {
  $$("[data-snippet]").forEach((el) => {
    const s = SNIPPETS[el.dataset.snippet]();
    const txt = fill(s.text);
    el.dataset.raw = txt;
    el.innerHTML = `${s.cap ? `<span class="cap">${s.cap}</span>` : ""}<pre>${highlight(txt)}</pre><button class="copy">COPY</button>`;
  });
  $$("[data-fill=llms]").forEach((el) => { el.textContent = `${brainHost()}/llms.txt`; });
}

// ---------------------------------------------------------------- agents
const AGENTS = [
  { id: "claude", name: "Claude", c: "#ff8a3d", tag: "claude.ai · desktop · phone",
    lead: "Works on the web, the desktop app and the phone app. Needs Pro, Max, Team or Enterprise.",
    steps: [
      "Open <b>claude.ai</b> → your picture (bottom left) → <b>Settings → Connectors</b>.",
      "Click <b>Add custom connector</b>.",
      "Name it <b>{LABEL}</b> and paste the link below into <b>Remote MCP server URL</b>. Click <b>Add</b>.",
      "Start a <b>new</b> chat (connectors only show up in new ones). Check it's on in the <b>+</b> menu under Connectors.",
    ],
    code: () => [["LINK", "{URL}", true]],
    test: "Ask: <em>\"Use {LABEL} and tell me what tools you have.\"</em>" },
  { id: "claude-code", name: "Claude Code", c: "#e8a87c", tag: "terminal · IDE",
    lead: "Paste one line in your terminal. <code>--scope user</code> makes it work in every folder.",
    steps: ["Open a terminal (Terminal on Mac, PowerShell on Windows).", "Paste this and press Enter:", "Start <code>claude</code> and type <code>/mcp</code> to see it connected."],
    code: () => [["TERMINAL", "claude mcp add --transport http --scope user {NAME} {URL}", true]],
    test: "Ask: <em>\"what's in my brain about fonts?\"</em>" },
  { id: "chatgpt", name: "ChatGPT", c: "#10a37f", tag: "chatgpt.com",
    lead: "ChatGPT calls these \"custom MCP servers\". Your plan or workspace has to allow them.",
    steps: [
      "Go to <b>chatgpt.com/plugins</b> (or Settings → Apps / Connectors).",
      "Click <b>+</b> → <b>Add custom MCP server</b>.",
      "Name it <b>{LABEL}</b>, paste the link below as <b>Server URL</b>, set authentication to <b>No authentication</b>.",
      "Tick <b>I understand and want to continue</b>, then <b>Create</b>. Install it, and type <b>@</b> in a chat to pick it.",
    ],
    code: () => [["SERVER URL", "{URL}", true]] },
  { id: "cursor", name: "Cursor", c: "#9aa4ff", tag: "editor",
    lead: "One click, or paste into Cursor's MCP settings.",
    button: () => ({ label: "Add to Cursor", href: `cursor://anysphere.cursor-deeplink/mcp/install?name=${cur().name}&config=${btoa(JSON.stringify({ url: cur().url }))}` }),
    steps: ["Click <b>Add to Cursor</b> above and confirm. Or:", "Cursor → <b>Settings → Tools &amp; MCP → New MCP server</b>, which opens <code>~/.cursor/mcp.json</code>. Paste this in and save:"],
    code: () => [["~/.cursor/mcp.json", `{\n  "mcpServers": {\n    "{NAME}": { "url": "{URL}" }\n  }\n}`]] },
  { id: "vscode", name: "VS Code", c: "#3ea7ff", tag: "GitHub Copilot",
    lead: "For Copilot Chat in agent mode.",
    button: () => ({ label: "Add to VS Code", href: `vscode:mcp/install?${encodeURIComponent(JSON.stringify({ name: cur().name, type: "http", url: cur().url }))}` }),
    steps: [
      "Click <b>Add to VS Code</b> above. Or:",
      "Press <b>Ctrl/Cmd+Shift+P</b>, run <b>MCP: Add Server</b>, choose <b>HTTP</b>, paste the link, name it <b>{NAME}</b>.",
      "Open Copilot Chat, switch to <b>Agent</b>, and click the tools icon to check it's on.",
    ],
    code: () => [["LINK", "{URL}", true], [".vscode/mcp.json (if you prefer a file)", `{\n  "servers": {\n    "{NAME}": { "type": "http", "url": "{URL}" }\n  }\n}`]] },
  { id: "codex", name: "Codex", c: "#f2f2f2", tag: "CLI · app · IDE",
    lead: "The Codex CLI, app and IDE extension share one settings file, so adding it once covers all three.",
    steps: ["In a terminal, paste:", "Or open <code>~/.codex/config.toml</code> and add:", "In Codex, <code>/mcp</code> lists what's connected."],
    code: () => [["TERMINAL", "codex mcp add {NAME} --url {URL}", true], ["~/.codex/config.toml", `[mcp_servers.{NAME}]\nurl = "{URL}"`]] },
  { id: "gemini", name: "Gemini CLI", c: "#8ab4ff", tag: "terminal",
    lead: "One line. <code>-s user</code> makes it work in every folder.",
    steps: ["In a terminal, paste:", "Or add it to <code>~/.gemini/settings.json</code> (note: <code>httpUrl</code>, not <code>url</code>):", "Inside Gemini CLI, <code>/mcp</code> shows it."],
    code: () => [["TERMINAL", "gemini mcp add --transport http -s user {NAME} {URL}", true], ["~/.gemini/settings.json", `{\n  "mcpServers": {\n    "{NAME}": { "httpUrl": "{URL}" }\n  }\n}`]] },
  { id: "windsurf", name: "Windsurf", c: "#5ef2c6", tag: "editor",
    lead: "Cascade's MCP settings.",
    steps: [
      "Open Cascade → the <b>MCP</b> (hammer) menu → <b>Open MCP config file</b>, or Settings → Tools → Windsurf Settings → <b>Add Server</b>.",
      "Paste this into the file and save:",
      "Press the <b>refresh</b> button in the MCP menu.",
    ],
    code: () => [["mcp_config.json", `{\n  "mcpServers": {\n    "{NAME}": { "serverUrl": "{URL}" }\n  }\n}`]] },
];
function renderTabs() {
  $("#agentTabs").innerHTML = AGENTS.map((a) =>
    `<button class="atab${a.id === state.agent ? " on" : ""}" role="tab" data-agent="${a.id}" style="--c:${a.c}"><i></i>${a.name}</button>`).join("");
}
function renderAgent() {
  const a = AGENTS.find((x) => x.id === state.agent) || AGENTS[0];
  const p = $("#agentPanel");
  p.style.setProperty("--c", a.c);
  const btn = a.button ? a.button() : null;
  const codes = a.code();
  // steps interleave with code boxes: put the first code box after the step that ends with ":" or after the list
  p.innerHTML = `<div class="swap-in">
    <div class="ap-head"><h3>${esc(a.name)} + ${esc(cur().label)}</h3><small>${esc(a.tag)}</small></div>
    <p>${fill(a.lead)}</p>
    ${btn ? `<a class="btn small" href="${esc(btn.href)}">${esc(btn.label)} <span class="arrow">→</span></a>` : ""}
    <ol class="mini">${a.steps.map((s) => `<li>${fill(s)}</li>`).join("")}</ol>
    ${codes.map(([cap, t, one]) => codeBox(fill(t), cap, !!one)).join("")}
    ${a.test ? `<p class="hint">Test it. ${fill(a.test)}</p>` : ""}
    ${state.which === "reader" && !state.rhost ? `<p class="hint">Deploy your reader first (step above in <a href="#connect">Connectors</a>), then its link shows here.</p>` : ""}
    ${state.which === "brain" && !state.brain ? `<p class="hint">Paste your brain's link in <a href="#make">step 2</a> and these fill in. Or hit <b>Try a real one</b> to test with Yuvraj's.</p>` : ""}
  </div>`;
}

// ---------------------------------------------------------------- extras (guides)
const envHow = (name, what) => `<ol>
  <li>Open <b>vercel.com</b> → your <b>my-brain</b> project → <b>Settings → Environment Variables</b>.</li>
  <li>Name: <code>${name}</code>. Value: ${what}. Click <b>Save</b>.</li>
  <li>Go to <b>Deployments</b>, click <b>⋯</b> on the top one → <b>Redeploy</b>. Wait a minute.</li></ol>`;
const ghToken = `<ol>
  <li>Open <a href="https://github.com/settings/personal-access-tokens/new" target="_blank" rel="noopener">github.com/settings/personal-access-tokens/new</a>.</li>
  <li>Name it <b>brain</b>. Under <b>Repository access</b> pick <b>Only select repositories</b> → your <b>my-brain</b> repo.</li>
  <li>Under <b>Permissions → Repository permissions</b> set <b>Contents</b> to <b>Read and write</b>.</li>
  <li>Click <b>Generate token</b> and copy it (it starts with <code>github_pat_</code>). You only see it once.</li></ol>`;
const askClaude = (t) => codeBox(t, "SEND THIS IN YOUR BRAIN PROJECT");

const EXTRAS = [
  { id: "site", title: "Your website", c: "var(--lime)", ico: "globe", time: "0 min", diff: 1,
    blurb: "A map of everything you saved, plus a board, a timeline, moodboards and search.",
    body: () => `<p class="lead">You already have it: it's your brain link. It rebuilds by itself as you save.</p>
      ${codeBox(`https://${brainHost()}`, "YOUR SITE", true)}
      <h4>What's on it</h4>
      <ul><li><b>Graph</b>: every note is a coloured square, linked by topic, tag and the links between notes. Scroll to zoom, hover for a preview.</li>
      <li><b>Board</b>: ideas by stage, projects by state, your reading pile. Drag cards around.</li>
      <li><b>Timeline</b>: every note on the day you saved it. Press play and watch your brain grow.</li>
      <li><b>Canvas</b>: moodboards. AUTO makes one from a tag or from a note's links.</li>
      <li><b>Gallery</b>: saved views, like an asset library filtered by look.</li>
      <li><b>search.html</b>: add it to your phone's home screen. It works offline.</li></ul>
      <h4>Handy keys on the graph</h4>
      <ul><li><b>Ctrl/Cmd+K</b> search anything · <b>G</b> group by topic · <b>Z</b> size by links · <b>N</b> random note · <b>?</b> all keys</li></ul>
      <p class="note">New notes go live in batches of 5 (or every morning), to save builds. Say <b>"deploy now"</b> to Claude to push one through.</p>` },
  { id: "anychat", title: "Save from any chat", c: "var(--pink)", ico: "chat", time: "5 min", diff: 2,
    blurb: "Say \"save this to my brain\" in any Claude chat, not just the Brain project.",
    body: () => `<p class="lead">Give your brain connector a secret key, and any chat can file notes, log projects and save answers.</p>
      <h4>1 · Make a key</h4><p>Make up a long random password, at least 16 characters. This is your <b>capture key</b>. Keep it private.</p>
      <h4>2 · Give it to your website</h4>${envHow("CAPTURE_KEY", "your capture key")}
      <h4>3 · Use the keyed link as your connector</h4>
      <p>In claude.ai → Settings → Connectors, remove the old Brain connector and add it again with this link:</p>
      ${codeBox(`${brainMcp()}?key=YOUR-KEY`, "CONNECTOR LINK", true)}
      <h4>4 · Try it</h4><p>In any new chat: <em>"save this to my brain: …"</em>. It searches first so nothing is saved twice.</p>
      <p class="note">Writes are one small change each, so any mistake is easy to undo. If the key ever leaks, change <code>CAPTURE_KEY</code> on Vercel and redeploy.</p>` },
  { id: "devices", title: "Phone & desktop capture", c: "var(--orange)", ico: "phone", time: "20 min", diff: 3,
    blurb: "iPhone Share Sheet, an Action Button voice note, and hotkeys on Mac and Windows.",
    body: () => `<p class="lead">Share anything from your phone, or hit a hotkey on your laptop, and it lands in your brain's inbox. Claude files it later.</p>
      <p>You need the capture key from <a href="#g/anychat" data-guide="anychat">Save from any chat</a> first.</p>
      <h4>What you get</h4>
      <ul><li><b>iPhone</b>: "Save to Brain" in the Share Sheet (links, text, photos) and a voice-note button for the Action Button.</li>
      <li><b>Mac</b>: a hotkey that saves your clipboard, one for a screenshot, and right-click → Save to Brain.</li>
      <li><b>Windows</b>: the same hotkeys plus a little tray icon and right-click → Send to.</li></ul>
      <h4>The easy way</h4><p>Let Claude walk you through it, one tap at a time:</p>
      ${askClaude("Set up phone and desktop capture for me, following tools/device-capture/README.md. I have <iPhone / Mac / Windows>. Make sure the scripts use my site, then walk me through it one step at a time.")}
      <h4>Test your key</h4><p>Open this in a browser, it should say <b>Key OK</b> (swap in your key):</p>
      ${codeBox(`https://${brainHost()}/capture?key=YOUR-KEY`, "", true)}` },
  { id: "browser", title: "Browser save button", c: "var(--peri)", ico: "cursor", time: "10 min", diff: 2,
    blurb: "A Chrome button that saves the page you're on, with a note.",
    body: () => `<p class="lead">A small Chrome extension. Click it on any page, add a note, done.</p>
      <ol><li>On GitHub open your <b>my-brain</b> repo → <b>Code → Download ZIP</b>. Unzip it and move the <code>tools/quick-capture</code> folder somewhere safe.</li>
      <li>In Chrome open <code>chrome://extensions</code>, turn on <b>Developer mode</b> (top right), click <b>Load unpacked</b> and pick that folder. Pin it.</li></ol>
      <h4>Make a GitHub token</h4>${ghToken}
      <ol start="3"><li>Click the extension, paste the token, type your GitHub username as <b>Owner</b> and <code>my-brain</code> as <b>Repo</b>. <b>Test connection</b>, then <b>Save</b>.</li></ol>` },
  { id: "inbox", title: "Inbox sort", c: "var(--yellow)", ico: "inbox", time: "5 min", diff: 1,
    blurb: "Everything you capture on the go gets filed for you, twice a day or with one button.",
    body: () => `<p class="lead">Captures from your phone, laptop and browser wait in <code>inbox/</code>. Something has to file them.</p>
      <h4>Option A · On a schedule (easiest)</h4><p>Send this once in your Brain project:</p>
      ${askClaude("Set up a scheduled task that runs at 9 AM and 6 PM my time and sorts my inbox, following tools/inbox-sort/README.md. Only message me if an item needs me.")}
      <h4>Option B · An INBOX button on your website</h4>
      <p>Needs three keys on Vercel: <code>ANTHROPIC_API_KEY</code> (from <a href="https://console.anthropic.com" target="_blank" rel="noopener">console.anthropic.com</a>, costs cents),
      plus <code>EDIT_PASSCODE</code> and <code>GITHUB_TOKEN</code> from <a href="#g/edit" data-guide="edit">Edit on your website</a>.</p>
      ${envHow("ANTHROPIC_API_KEY", "your Anthropic API key")}
      <p class="note">Also: every new chat in your Brain project checks the inbox first.</p>` },
  { id: "edit", title: "Edit on your website", c: "var(--lime)", ico: "pencil", time: "10 min", diff: 2,
    blurb: "Fix, move, rename and delete notes right on the graph, with a passcode.",
    body: () => `<p class="lead">Turns on EDIT on your site: change notes, drag cards on the Board, save moodboards, answer link suggestions.</p>
      <h4>1 · A GitHub token</h4>${ghToken}
      <h4>2 · Two keys on Vercel</h4>
      <ol><li><code>GITHUB_TOKEN</code> = the token you just made.</li><li><code>EDIT_PASSCODE</code> = a passcode you'll type on the site (8+ characters).</li></ol>
      ${envHow("GITHUB_TOKEN and EDIT_PASSCODE", "as above (add both, then one redeploy)")}
      <p class="note">Every edit becomes one small saved change in your repo, so nothing is ever lost.</p>` },
  { id: "projects", title: "Project folders", c: "var(--orange)", ico: "folder", time: "15 min", diff: 3,
    blurb: "A Documents/Vault folder for your projects that syncs into the brain every night.",
    body: () => `<p class="lead">For people who make things: apps, games, client jobs. Each project gets a folder with its to-dos, logs and an <b>AGENTS.md</b> that tells any AI how to work on it.</p>
      <h4>What you get</h4>
      <ul><li><code>Documents/Vault/&lt;Project&gt;/</code> on your Mac or PC, synced into the brain each night.</li>
      <li>Say <b>"log this to my brain"</b> at the end of a work chat: it adds a dated entry to that project's log.</li>
      <li>For games, <b>"log this playtest"</b>: what worked, what broke, what to fix next.</li>
      <li>Before working on a project, your AIs read its <b>briefing</b>: past mistakes and checks become rules.</li></ul>
      <h4>Set it up</h4>${askClaude("Set up the project vault sync on my <Mac / Windows PC>, following tools/vault-sync/README.md. Walk me through it one step at a time.")}` },
  { id: "fs", title: "Brain FS", c: "var(--peri)", ico: "disk", time: "0 min", diff: 1,
    blurb: "Your AIs can browse the brain like folders: list, read, grep.",
    body: () => `<p class="lead">Already on. The Brain connector also has <code>ls</code>, <code>read_file</code> and <code>grep</code>, so an AI can look around like it's on your laptop.</p>
      <h4>Try asking</h4><ul><li><em>"ls my brain's topics folder"</em></li><li><em>"grep my brain for 'shader'"</em></li><li><em>"read my TASTE.md"</em></li></ul>
      <h4>Writing (with your key)</h4><p>With the keyed link from <a href="#g/anychat" data-guide="anychat">Save from any chat</a>, it can also write, move and archive notes. Guard rails stop it touching rules or generated files, and deletes go to an archive, never the bin.</p>
      <p>Add <code>&amp;project=&lt;slug&gt;</code> to the link to let an agent write only inside one project.</p>` },
  { id: "taste", title: "Taste profile", c: "var(--pink)", ico: "palette", time: "0 min", diff: 1,
    blurb: "Your AIs learn the looks, games and tools you like, from what you save.",
    body: () => `<p class="lead">As you save things, Claude keeps <b>TASTE.md</b> up to date: the looks you like, the games, your stack. Any AI reads it with <code>get_taste_profile</code> before designing something for you.</p>
      <h4>Use it</h4><ul><li>In any AI with the Brain connector: <em>"read my taste profile, then design a landing page for …"</em></li>
      <li>Save a design you love and say <em>"extract the taste"</em>: it measures the colours and fonts and makes a moodboard.</li></ul>
      ${codeBox(`https://${brainHost()}/TASTE.md`, "PLAIN LINK FOR ANY AI", true)}` },
  { id: "rules", title: "Session rules", c: "var(--yellow)", ico: "rules", time: "3 min", diff: 1,
    blurb: "Every AI briefs itself first and asks before logging anything.",
    body: () => `<p class="lead">Paste these where each app reads its own instructions, so every AI uses your brain the same way.</p>
      <h4>Claude projects (Instructions box) · ChatGPT (custom instructions)</h4>
      ${codeBox(`Second brain (Brain connector, https://${brainHost()}/mcp):
- Before helping with one of my projects, call get_briefing and treat its mistakes and checks as rules.
- Right after you finish a task, ask me once per chat: "Log this to your brain?" Only log on my yes.
- When I ask you to save something: search first, then capture it.
- Big picture: get_concepts. Precise facts: search, then fetch the note.`, "PASTE")}
      <h4>Claude Code (~/.claude/CLAUDE.md) · Codex / Cursor (AGENTS.md)</h4>
      ${codeBox(`## Second brain
- Before working on one of my projects, call the brain MCP get_briefing and follow its checks.
- Right after you finish a task, ask once: "Log this to your brain?" Only log on my yes.`, "PASTE")}` },
  { id: "routines", title: "Morning ideas & Sunday check", c: "var(--lime)", ico: "sun", time: "4 min", diff: 1,
    blurb: "Build ideas every morning from your notes, and a tidy-up with a weekly digest.",
    body: () => `<p class="lead">Two scheduled tasks. Send each once in your Brain project.</p>
      <h4>Every morning</h4>${askClaude("Set up a scheduled task that runs every morning at 9 AM my time, follows suggestions/README.md, and sends me the ideas as a notification.")}
      <p>You get 1 to 3 things to build that mix your saved notes, plus one old unread save back.</p>
      <h4>Every Sunday</h4>${askClaude("Set up a weekly scheduled task for Sunday mornings that follows the steps in links/README.md.")}
      <p>It fixes links between notes, refreshes your taste profile, writes a digest of the week and a health report.</p>` },
  { id: "concepts", title: "Concept pages", c: "var(--peri)", ico: "map", time: "0 min", diff: 1,
    blurb: "A wiki on top of your notes: one page per theme, written and kept fresh by AI.",
    body: () => `<p class="lead">Once 3 or more notes share a theme, Claude can write a page that sums up what they say, with every claim linked to its note. A log records every change.</p>
      <h4>Try asking</h4><ul><li><em>"make a concept page for &lt;theme&gt;"</em></li><li><em>"what does my brain say about &lt;theme&gt;?"</em> (it reads the page first, then the notes)</li></ul>
      <p>Answers worth keeping? Say yes to <b>"Save this answer to your brain?"</b> and it becomes a note too.</p>` },
];
function renderExtras() {
  $("#extrasGrid").innerHTML = EXTRAS.map((x) => `
    <button class="card xcard reveal" data-guide="${x.id}" style="--c:${x.c}">
      <div class="xtop"><div class="pix-ico" data-ico="${x.ico}"></div>
        <div class="meta"><span>${x.time}</span><span class="diff">${[1, 2, 3].map((i) => `<i class="${i <= x.diff ? "on" : ""}"></i>`).join("")}</span></div></div>
      <h3>${esc(x.title)}</h3><p>${esc(x.blurb)}</p><span class="go">OPEN GUIDE →</span>
    </button>`).join("");
  paintIcons($("#extrasGrid"));
}

// ---------------------------------------------------------------- drawer
function openGuide(id, push = true) {
  const x = EXTRAS.find((e) => e.id === id);
  if (!x) return;
  const d = $("#drawer");
  d.style.setProperty("--c", x.c);
  $("#drawerBody").innerHTML = `<div class="dhead"><div class="pix-ico" data-ico="${x.ico}"></div><h2 id="drawerTitle">${esc(x.title)}</h2></div>${x.body()}`;
  paintIcons($("#drawerBody"));
  document.body.classList.add("drawer-open");
  d.setAttribute("aria-hidden", "false");
  d.scrollTop = 0;
  if (push && location.hash !== `#g/${id}`) history.pushState(null, "", `#g/${id}`);
  setTimeout(() => $("#drawerClose").focus(), 50);
}
function closeGuide() {
  document.body.classList.remove("drawer-open");
  $("#drawer").setAttribute("aria-hidden", "true");
  if (location.hash.startsWith("#g/")) history.pushState(null, "", location.pathname + location.search);
}
function route() {
  const m = location.hash.match(/^#g\/([\w-]+)/);
  if (m) openGuide(m[1], false); else if (document.body.classList.contains("drawer-open")) closeGuide();
}

// ---------------------------------------------------------------- copy + confetti
const COLORS = ["#39ff6a", "#ff7eb6", "#8c9bff", "#ff8a3d", "#ffe14d", "#ffffff"];
function confetti(x, y, n = 18, spread = 1) {
  for (let i = 0; i < n; i++) {
    const el = document.createElement("div");
    el.className = "confetti";
    el.style.background = COLORS[i % COLORS.length];
    el.style.left = `${x}px`; el.style.top = `${y}px`;
    document.body.appendChild(el);
    const a = Math.random() * Math.PI * 2, v = (60 + Math.random() * 120) * spread;
    const dx = Math.cos(a) * v, dy = Math.sin(a) * v - 80 * spread;
    el.animate([{ transform: "translate(0,0) rotate(0)", opacity: 1 },
                { transform: `translate(${dx}px, ${dy + 160}px) rotate(${Math.random() * 720}deg)`, opacity: 0 }],
      { duration: 900 + Math.random() * 600, easing: "cubic-bezier(.2,.6,.4,1)" }).onfinish = () => el.remove();
  }
}
let toastT;
function toast(msg) { const t = $("#toast"); t.textContent = msg; t.classList.add("show"); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("show"), 1400); }
async function copyText(t) {
  try { await navigator.clipboard.writeText(t); return true; }
  catch {
    const ta = document.createElement("textarea"); ta.value = t; ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select(); let ok = false; try { ok = document.execCommand("copy"); } catch {} ta.remove(); return ok;
  }
}
const QUIPS = ["COPIED!", "YOINK!", "GOT IT!", "IN THE CLIPBOARD!", "NICE."];

// ---------------------------------------------------------------- boot steps
function renderBoot() {
  const done = store.get("mb-steps", []);
  $$(".step").forEach((s) => s.classList.toggle("done", done.includes(+s.dataset.step)));
  const n = done.length, dots = 40, on = Math.round((n / 5) * dots);
  $("#bootBar").innerHTML = Array.from({ length: dots }, (_, i) => `<i class="${i < on ? "on" : ""}"></i>`).join("");
  $("#bootTxt").textContent = n === 5 ? "BRAIN ONLINE ✓" : `${n} / 5`;
  $("#bootMiniTxt").textContent = `${n}/5`;
  $("#bootMiniBar").style.setProperty("--p", `${(n / 5) * 100}%`);
}

// ---------------------------------------------------------------- inputs
function setBrain(v, quiet) {
  state.brain = host(v);
  store.set("mb-brain", state.brain);
  $("#brainUrl").value = state.brain;
  $("#brainUrl").classList.toggle("ok", !!state.brain);
  $("#brainHint").innerHTML = state.brain
    ? `Filled in everywhere. Your connector link: <code>${esc(brainMcp())}</code>${state.brain === DEMO_BRAIN ? " (Yuvraj's, read-only: swap in yours when it's ready)" : ""}`
    : `No link yet? Snippets show <code>${PH_BRAIN}</code> until you paste one.`;
  refresh();
  if (!quiet && state.brain) { const r = $("#brainUrl").getBoundingClientRect(); confetti(r.right - 20, r.top + 10, 12, 0.7); }
}
function refresh() { renderSnippets(); renderAgent(); }

// Hero: a live mini graph in the vault site's look (black, thin white arcs, small coloured
// squares, mono labels). Each saved thing flies in and is wired into its topic.
function heroGraph(host) {
  const cv = document.createElement("canvas"); host.appendChild(cv);
  const ctx = cv.getContext("2d");
  const TOPICS = { "design/": "#ff7eb6", "ai/": "#8c9bff", "gamedev/": "#39ff6a", "learning/": "#ff5a4d", "life/": "#ff8a3d",
    "tech/": "#f2f2f2", "health/": "#ffb36b", "business/": "#ffe14d", "productivity/": "#5ef2c6" };
  let W, H, dpr; const hubs = {}, notes = [], links = [];
  function size() { dpr = Math.min(devicePixelRatio || 1, 2); W = host.clientWidth; H = host.clientHeight; cv.width = W * dpr; cv.height = H * dpr; cv.style.width = W + "px"; cv.style.height = H + "px"; }
  size(); addEventListener("resize", size);
  Object.keys(TOPICS).forEach((t, k, all) => {
    const a = (k / all.length) * Math.PI * 2 - Math.PI / 2;
    hubs[t] = { t, c: TOPICS[t], a, x: W / 2 + Math.cos(a) * W * 0.3, y: H / 2 + Math.sin(a) * H * 0.3, n: 0 };
  });
  const topicKeys = Object.keys(hubs);
  function addNote(topic, label, fresh) {
    const h = hubs[topic] || hubs["life/"]; h.n++;
    const a = Math.random() * Math.PI * 2, r = 26 + Math.random() * 26;
    const n = { h, x: fresh ? fresh.x : h.x + Math.cos(a) * r, y: fresh ? fresh.y : h.y + Math.sin(a) * r, tx: h.x + Math.cos(a) * r, ty: h.y + Math.sin(a) * r,
      off: [Math.cos(a) * r, Math.sin(a) * r], born: performance.now(), label, s: 3 + Math.random() * 2.5 };
    notes.push(n); links.push({ a: n, b: h });
    if (notes.length > 6 && Math.random() < 0.45) { const o = notes[Math.floor(Math.random() * (notes.length - 1))]; if (o.h !== h) links.push({ a: n, b: o, dash: true }); }
    if (notes.length > 70) { const old = notes.shift(); for (let i = links.length - 1; i >= 0; i--) if (links[i].a === old || links[i].b === old) links.splice(i, 1); }
    return n;
  }
  for (let k = 0; k < 36; k++) addNote(topicKeys[k % topicKeys.length]);
  let t0 = performance.now();
  function arc(ax, ay, bx, by, bend) {
    const mx = (ax + bx) / 2, my = (ay + by) / 2, dx = bx - ax, dy = by - ay;
    ctx.beginPath(); ctx.moveTo(ax, ay); ctx.quadraticCurveTo(mx - dy * bend, my + dx * bend, bx, by); ctx.stroke();
  }
  function frame(now) {
    requestAnimationFrame(frame);
    const t = (now - t0) / 1000;
    for (const h of Object.values(hubs)) {
      h.x = W / 2 + Math.cos(h.a + t * 0.03) * W * 0.31; h.y = H / 2 + Math.sin(h.a + t * 0.03) * H * 0.3;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
    for (const n of notes) { n.tx = n.h.x + n.off[0]; n.ty = n.h.y + n.off[1]; n.x += (n.tx - n.x) * 0.06; n.y += (n.ty - n.y) * 0.06; }
    ctx.lineWidth = 1;
    for (const l of links) {
      const age = Math.min(1, (now - l.a.born) / 700);
      ctx.strokeStyle = l.dash ? `rgba(242,242,242,${0.18 * age})` : `rgba(242,242,242,${0.16 + 0.5 * (1 - age)})`;
      ctx.setLineDash(l.dash ? [2, 4] : []);
      arc(l.a.x, l.a.y, l.b.x, l.b.y, l.dash ? 0.25 : 0.12);
    }
    ctx.setLineDash([]);
    for (const n of notes) {
      const age = Math.min(1, (now - n.born) / 500), s = n.s * (1 + (1 - age) * 1.6);
      ctx.fillStyle = n.h.c; ctx.fillRect(n.x - s / 2, n.y - s / 2, s, s);
      if (n.label && now - n.born < 2600) {
        ctx.globalAlpha = Math.min(1, (2600 - (now - n.born)) / 600);
        ctx.font = "10px 'JetBrains Mono', monospace"; ctx.fillStyle = "#f2f2f2"; ctx.fillText(n.label, n.x + 7, n.y + 3); ctx.globalAlpha = 1;
      }
    }
    ctx.font = "10px 'JetBrains Mono', monospace"; ctx.textAlign = "center";
    for (const h of Object.values(hubs)) {
      const sz = 9 + Math.min(8, h.n * 0.4);
      ctx.strokeStyle = h.c; ctx.lineWidth = 1.2; ctx.strokeRect(h.x - sz / 2, h.y - sz / 2, sz, sz);
      ctx.fillStyle = h.c; ctx.fillRect(h.x - 2, h.y - 2, 4, 4);
      ctx.fillStyle = "rgba(242,242,242,0.55)"; ctx.fillText(h.t.replace("/", "").toUpperCase(), h.x, h.y - sz / 2 - 6);
    }
    ctx.textAlign = "start";
  }
  requestAnimationFrame(frame);
  return {
    hub: (topic) => { const h = hubs[topic] || hubs["life/"]; const r = host.getBoundingClientRect(); return { x: h.x, y: h.y, rx: r.left, ry: r.top }; },
    add: (topic, label, at) => addNote(topic, label, at),
    color: (topic) => (hubs[topic] || hubs["life/"]).c,
  };
}

// ---------------------------------------------------------------- hero loop
const FOOD = [
  ["instagram reel", "#ff7eb6", "design/"], ["x thread", "#8c9bff", "ai/"], ["youtube video", "#ff5a4d", "learning/"],
  ["idea: cricket wordle", "#39ff6a", "gamedev/"], ["screenshot.png", "#ffe14d", "design/"], ["voice note", "#ff8a3d", "life/"],
  ["github repo", "#f2f2f2", "tech/"], ["font I like", "#ff7eb6", "design/"], ["a quote", "#8c9bff", "life/"],
  ["recipe", "#ffb36b", "health/"], ["pixel shader", "#5ef2c6", "gamedev/"], ["startup idea", "#39ff6a", "business/"],
  ["podcast clip", "#c59bff", "learning/"], ["moodboard", "#ff7eb6", "design/"], ["to-do", "#ffe14d", "productivity/"],
];
function heroLoop() {
  const stage = $("#stage"), feed = $("#feed"), brainy = $("#brainy"), shelf = $("#shelf");
  const g = heroGraph(brainy);
  let count = 184, i = Math.floor(Math.random() * FOOD.length);
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  function spawn() {
    if (document.hidden) return;
    const [t, c, topic] = FOOD[i++ % FOOD.length];
    const W = stage.clientWidth, H = stage.clientHeight;
    const el = document.createElement("div");
    el.className = "chipfly"; el.textContent = t; el.style.background = c;
    const fromLeft = Math.random() < 0.5;
    const sx = fromLeft ? -10 : W - 10, sy = 30 + Math.random() * (H * 0.45);
    el.style.left = "0px"; el.style.top = "0px";
    el.style.transform = `translate(${fromLeft ? sx - 120 : sx}px, ${sy}px) rotate(${(Math.random() - 0.5) * 20}deg)`;
    feed.appendChild(el);
    const hp = g.hub(topic), sr = stage.getBoundingClientRect();
    const mx = hp.rx - sr.left + hp.x - el.offsetWidth / 2, my = hp.ry - sr.top + hp.y - 12;
    requestAnimationFrame(() => requestAnimationFrame(() => {
      el.style.transform = `translate(${mx}px, ${my}px) scale(0.2) rotate(${fromLeft ? 30 : -30}deg)`;
    }));
    setTimeout(() => {
      el.style.opacity = "0";
      const name = t.replace(/^idea: /, "").split(/[ .]/)[0];
      const hp2 = g.hub(topic); g.add(topic, `${topic}${name}.md`, { x: hp2.x, y: hp2.y });
      setTimeout(() => el.remove(), 200);
      $("#noteCount").textContent = ++count;
      const p = document.createElement("div"); p.className = "plus1"; p.textContent = "+1 NOTE";
      p.style.left = `${mx + 20}px`; p.style.top = `${my - 6}px`; stage.appendChild(p); setTimeout(() => p.remove(), 950);
      const f = document.createElement("span"); f.className = "filed";
      f.innerHTML = `<i style="background:${g.color(topic)}"></i>${esc(topic)}${esc(name)}.md`;
      shelf.prepend(f); while (shelf.children.length > 6) shelf.lastChild.remove();
    }, 1500);
  }
  if (reduce) { for (let k = 0; k < 4; k++) { const [t, c, topic] = FOOD[k]; shelf.insertAdjacentHTML("beforeend", `<span class="filed"><i style="background:${c}"></i>${topic}${t.split(" ")[0]}.md</span>`); } return; }
  spawn(); setInterval(spawn, 1700);
}

// ---------------------------------------------------------------- background: slow dither waves
function dither() {
  const cv = $("#dither"), ctx = cv.getContext("2d");
  const B = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5]; // 4x4 Bayer
  const S = 6; let w, h, img, t = 0, last = 0;
  function size() { w = Math.ceil(innerWidth / S); h = Math.ceil(innerHeight / S); cv.width = w; cv.height = h; cv.style.imageRendering = "pixelated"; img = ctx.createImageData(w, h); }
  size(); addEventListener("resize", size);
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  function frame(now) {
    requestAnimationFrame(frame);
    if (now - last < 90 || document.hidden) return; last = now; t += 0.035;
    const d = img.data, sy = scrollY / S;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const wy = y + sy * 0.3;
      let v = Math.sin(x * 0.045 + t) * 0.5 + Math.sin(wy * 0.06 - t * 0.7 + x * 0.02) * 0.5;
      v = (v + 1) / 2; v = Math.pow(v, 3.2) * (1 - y / h * 0.35);
      const on = v * 17 > B[(y & 3) * 4 + (x & 3)] + 2.5;
      const i = (y * w + x) * 4;
      if (on) { const hue = (x / w + t * 0.05) % 1; const pink = hue > 0.66; d[i] = pink ? 255 : 57; d[i + 1] = pink ? 126 : 255; d[i + 2] = pink ? 182 : 106; d[i + 3] = 30; }
      else d[i + 3] = 0;
    }
    ctx.putImageData(img, 0, 0);
  }
  requestAnimationFrame(frame);
}

// ---------------------------------------------------------------- mini graph demo
function graph() {
  const cv = $("#graph"), ctx = cv.getContext("2d");
  const TOP = ["#39ff6a", "#ff7eb6", "#8c9bff", "#ff8a3d", "#ffe14d", "#5ef2c6"];
  let W, H, dpr, nodes = [], links = [], drag = null, mouse = null;
  function size() { dpr = Math.min(devicePixelRatio || 1, 2); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * dpr; cv.height = H * dpr; }
  size(); addEventListener("resize", size);
  const hubs = TOP.map((c, k) => ({ x: W * (0.15 + 0.7 * (k / (TOP.length - 1))), y: H / 2 + (k % 2 ? -40 : 40), vx: 0, vy: 0, c, hub: true, r: 7 }));
  nodes.push(...hubs);
  function add() {
    if (nodes.length > 110) { nodes = nodes.slice(0, TOP.length + 20); links = links.filter((l) => nodes.includes(l.a) && nodes.includes(l.b)); }
    const h = hubs[Math.floor(Math.random() * hubs.length)];
    const n = { x: h.x + (Math.random() - 0.5) * 60, y: h.y + (Math.random() - 0.5) * 60, vx: 0, vy: 0, c: h.c, r: 3 + Math.random() * 2, born: performance.now() };
    nodes.push(n); links.push({ a: n, b: h, len: 34 + Math.random() * 20 });
    if (Math.random() < 0.35 && nodes.length > 10) { const o = nodes[TOP.length + Math.floor(Math.random() * (nodes.length - TOP.length - 1))]; if (o !== n) links.push({ a: n, b: o, len: 70, dash: true }); }
  }
  for (let k = 0; k < 60; k++) add();
  setInterval(() => { if (!document.hidden) add(); }, 900);
  const pos = (e) => { const r = cv.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
  cv.addEventListener("pointerdown", (e) => { const p = pos(e); drag = nodes.reduce((b, n) => (Math.hypot(n.x - p.x, n.y - p.y) < (b ? Math.hypot(b.x - p.x, b.y - p.y) : 30) ? n : b), null); cv.setPointerCapture(e.pointerId); });
  cv.addEventListener("pointermove", (e) => { mouse = pos(e); if (drag) { drag.x = mouse.x; drag.y = mouse.y; } });
  cv.addEventListener("pointerup", () => { drag = null; });
  cv.addEventListener("pointerleave", () => { mouse = null; });
  let visible = true;
  new IntersectionObserver(([en]) => { visible = en.isIntersecting; }).observe(cv);
  function tick() {
    requestAnimationFrame(tick);
    if (!visible) return;
    for (let i = 0; i < nodes.length; i++) for (let j = i + 1; j < nodes.length; j++) {
      const a = nodes[i], b = nodes[j]; let dx = b.x - a.x, dy = b.y - a.y, d2 = dx * dx + dy * dy + 0.01;
      if (d2 > 5000) continue; const f = 22 / d2; a.vx -= dx * f; a.vy -= dy * f; b.vx += dx * f; b.vy += dy * f;
    }
    for (const l of links) { const dx = l.b.x - l.a.x, dy = l.b.y - l.a.y, d = Math.hypot(dx, dy) || 1, f = (d - l.len) * 0.012; l.a.vx += dx / d * f; l.a.vy += dy / d * f; l.b.vx -= dx / d * f * (l.b.hub ? 0.1 : 1); l.b.vy -= dy / d * f * (l.b.hub ? 0.1 : 1); }
    for (const n of nodes) {
      n.vx += (W / 2 - n.x) * 0.0008; n.vy += (H / 2 - n.y) * 0.004;
      if (mouse && !drag) { const dx = n.x - mouse.x, dy = n.y - mouse.y, d2 = dx * dx + dy * dy; if (d2 < 5000) { n.vx += dx / d2 * 30; n.vy += dy / d2 * 30; } }
      if (n === drag) continue; n.vx *= 0.86; n.vy *= 0.86; n.x += n.vx; n.y += n.vy;
      n.x = Math.max(14, Math.min(W - 14, n.x)); n.y = Math.max(14, Math.min(H - 30, n.y));
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
    for (const l of links) {
      ctx.strokeStyle = l.dash ? "rgba(242,242,242,0.28)" : "rgba(242,242,242,0.1)"; ctx.setLineDash(l.dash ? [3, 3] : []);
      ctx.beginPath(); ctx.moveTo(l.a.x, l.a.y); ctx.lineTo(l.b.x, l.b.y); ctx.stroke();
    }
    ctx.setLineDash([]);
    const now = performance.now();
    for (const n of nodes) {
      const age = n.born ? Math.min(1, (now - n.born) / 400) : 1, r = n.r * (age < 1 ? 1 + (1 - age) * 1.5 : 1);
      ctx.fillStyle = n.c; if (n.hub) { ctx.shadowColor = n.c; ctx.shadowBlur = 14; }
      ctx.fillRect(Math.round(n.x - r), Math.round(n.y - r), r * 2, r * 2); ctx.shadowBlur = 0;
    }
  }
  tick();
}

// ---------------------------------------------------------------- marquee, reveal, misc
function marquee() {
  const items = ["DUMP ANYTHING", "IT FILES ITSELF", "REELS · THREADS · VIDEOS", "YOUR AIS READ IT", "NO CODING", "FREE TO RUN", "ASK \"WHAT WAS THAT THING…\"", "MADE WITH CLAUDE"];
  const html = items.map((t) => `<span><b>■</b>${t}</span>`).join("");
  $("#marquee").innerHTML = html + html;
}
function reveal() {
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.12 });
  $$(".sec-head, .pixcard, .step, .plug, .graph-demo, .xcard, details, .agent-panel").forEach((el) => { el.classList.add("reveal"); io.observe(el); });
}

// ---------------------------------------------------------------- wire up
function init() {
  $("#footBrainy").innerHTML = brainSvg(0.25);
  $(".mini-brain").innerHTML = brainSvg(0.3);
  paintIcons();
  marquee();
  renderTabs(); renderExtras(); renderBoot();
  $("#deployBrain").href = `https://vercel.com/new/clone?repository-url=${encodeURIComponent(STARTER)}&project-name=my-brain&repository-name=my-brain`;
  $("#deployReader").href = `https://vercel.com/new/clone?repository-url=${encodeURIComponent(STARTER)}&root-directory=tools/social-reader&project-name=my-social-reader&repository-name=my-social-reader&env=MCP_TOKEN&envDescription=${encodeURIComponent("Your reader password: any long random text. It goes at the end of your connector link.")}`;
  $("#repoLink").href = STARTER;
  $("#brainTools").innerHTML = ["search", "fetch", "get_taste_profile", "recall_ideas", "get_catalog", "get_briefing", "get_concepts", "ls · read_file · grep"].map((t) => `<span>${t}</span>`).join("");
  setBrain(state.brain, true);
  $("#readerUrl").value = state.rhost;

  $("#brainUrl").addEventListener("change", (e) => setBrain(e.target.value));
  $("#brainUrl").addEventListener("keydown", (e) => { if (e.key === "Enter") setBrain(e.target.value); });
  $("#tryYuvraj").addEventListener("click", () => { setBrain(DEMO_BRAIN); toast("LOADED A REAL BRAIN"); });
  $("#readerUrl").addEventListener("input", (e) => { state.rhost = host(e.target.value); store.set("mb-rhost", state.rhost); e.target.classList.toggle("ok", !!state.rhost); refresh(); });
  $("#readerPass").addEventListener("input", (e) => { state.rpass = e.target.value.trim(); refresh(); });

  document.addEventListener("click", async (e) => {
    const c = e.target.closest(".copy");
    if (c) {
      const box = c.closest(".code");
      if (await copyText(box.dataset.raw)) {
        const r = c.getBoundingClientRect(); confetti(r.left + r.width / 2, r.top + r.height / 2);
        c.textContent = "✓"; c.classList.add("did"); setTimeout(() => { c.textContent = "COPY"; c.classList.remove("did"); }, 1300);
        const left = /YOUR-|<[^>]{1,40}>/.test(box.dataset.raw);
        toast(left ? "COPIED · FILL IN THE YELLOW BITS" : QUIPS[Math.floor(Math.random() * QUIPS.length)]);
      } else toast("SELECT AND COPY BY HAND");
      return;
    }
    const g = e.target.closest("[data-guide]");
    if (g) { e.preventDefault(); openGuide(g.dataset.guide); return; }
    const tk = e.target.closest(".tick");
    if (tk) {
      const n = +tk.closest(".step").dataset.step; let done = store.get("mb-steps", []);
      done = done.includes(n) ? done.filter((x) => x !== n) : [...done, n]; store.set("mb-steps", done); renderBoot();
      if (done.includes(n)) { const r = tk.getBoundingClientRect(); confetti(r.left + 16, r.top + 16, done.length === 5 ? 80 : 20, done.length === 5 ? 2 : 1); if (done.length === 5) toast("BRAIN ONLINE. GO DUMP SOMETHING"); }
      return;
    }
    const at = e.target.closest(".atab");
    if (at) { state.agent = at.dataset.agent; store.set("mb-agent", state.agent); $$(".atab").forEach((b) => b.classList.toggle("on", b === at)); renderAgent(); return; }
    const pl = e.target.closest("[data-which]");
    if (pl) { state.which = pl.dataset.which; $$("[data-which]").forEach((b) => b.classList.toggle("on", b === pl)); renderAgent(); return; }
    if (e.target.closest("#footBrainy")) { const r = e.target.closest("#footBrainy").getBoundingClientRect(); confetti(r.left + r.width / 2, r.top, 30); toast("BRAIN ONLINE"); }
  });
  $("#drawerClose").addEventListener("click", closeGuide);
  $("#scrim").addEventListener("click", closeGuide);
  addEventListener("keydown", (e) => { if (e.key === "Escape") closeGuide(); });
  addEventListener("popstate", route);
  addEventListener("hashchange", route);
  route();

  heroLoop(); dither(); graph(); reveal();
}
init();
})();
