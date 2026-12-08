// read_site: the brain MCP's way to SEE a website. Calls the Site Reader (own Vercel
// project, code in tools/site-reader/) which opens the page in headless Chromium and
// returns screenshots, the measured design digest (fonts, type, colours by coverage, CSS
// variables, radii, shadows, motion), hover states and the rendered HTML.
// For agents that can't reach a site themselves (cloud sessions sit behind an egress
// allowlist), above all the extract-taste skill. Listed only with the capture key: every
// call starts a browser, so it isn't open to the public.
//
// save_to (optional) commits the screenshots into the repo, e.g. save_to
// "topics/design/artefakkita-site-taste" -> artefakkita-site-taste.jpg, -phone.jpg,
// -full.jpg, so a shell agent can `git pull` and embed them in the note.
// Env: SITE_READER_URL (e.g. https://site-reader-revolio.vercel.app), SITE_READER_KEY.

const W = require("./_write.js");

const READ_SITE = {
  name: "read_site",
  title: "See a website (screenshots + measured design)",
  description:
    "Open one web page in a real browser on the brain's server and return what it looks like: desktop, phone and full-page screenshots as images, plus a JSON digest of the design actually used (fonts, type sizes per element, colours by coverage, gradients, CSS variables, radii, shadows, transitions, animations, hover states). Use it whenever you need to see a site you can't open yourself (cloud sessions are often blocked), above all for extract-taste. save_to commits the screenshots next to a note (topics/<topic>/<slug>-taste) so a shell can git pull them. One page per call; bot checks and robots.txt refusals come back as errors, never worked around.",
  inputSchema: {
    type: "object",
    properties: {
      url: { type: "string", description: "The page, https://..." },
      full: { type: "boolean", description: "Full-page screenshot too (default true, cut at 7000px)." },
      hover: { type: "boolean", description: "Hover the first buttons and links and report what changes (default true)." },
      html: { type: "boolean", description: "Also return the rendered HTML, scripts stripped, up to 60k chars (default false)." },
      wait: { type: "number", description: "Extra ms to wait after load for intros and animations (default 1500, max 8000)." },
      save_to: { type: "string", description: "Repo path prefix without extension, topics/<existing topic>/<slug>-taste or inbox/<name>: commits <prefix>.jpg, -phone.jpg, -full.jpg to main." },
    },
    required: ["url"],
  },
  annotations: { readOnlyHint: false, openWorldHint: true },
};
const SITE_TOOLS = [READ_SITE];

const ok = (content) => ({ content });
const no = (t) => ({ content: [{ type: "text", text: t }], isError: true });

async function callSiteTool(name, a = {}) {
  if (name !== "read_site") return null;
  const base = process.env.SITE_READER_URL, key = process.env.SITE_READER_KEY;
  if (!base || !key) return no("The Site Reader isn't set up on this deployment (SITE_READER_URL / SITE_READER_KEY). Ask Yuvraj for a screenshot instead.");
  let url;
  try { url = new URL(String(a.url || "")); } catch { return no("Give url as https://..."); }

  let prefix = null, paths = null;
  if (a.save_to) {
    prefix = String(a.save_to).replace(/\.(png|jpe?g)$/i, "").replace(/^\/+/, "");
    const m = /^(topics\/([a-z0-9-]+)|inbox)\/[a-z0-9][a-z0-9-]{1,80}$/.exec(prefix);
    if (!m) return no("save_to must look like topics/<topic>/<slug>-taste or inbox/<name> (kebab-case, no extension).");
    paths = (await W.tree()).paths;
    if (m[2] && !paths.some((p) => p.startsWith(`topics/${m[2]}/`))) return no(`No topic '${m[2]}'. Use an existing topic folder.`);
  }

  const q = new URLSearchParams({ url: url.href, html: a.html ? "1" : "0" });
  if (a.full === false) q.set("full", "0");
  if (a.hover === false) q.set("hover", "0");
  if (a.wait) q.set("wait", String(a.wait));
  let j, status;
  try {
    const r = await fetch(`${base.replace(/\/$/, "")}/api/read?${q}`, { headers: { "x-key": key }, signal: AbortSignal.timeout(62000) });
    status = r.status;
    j = await r.json().catch(() => ({ error: `site reader answered ${r.status}` }));
  } catch (e) {
    return no(`Site Reader didn't answer (${e.message}). Try again, or ask for a screenshot.`);
  }
  if (status !== 200 || j.error) return no(`Couldn't read ${url.href}: ${j.error || status}`);

  const shots = j.shots || {};
  const content = [];
  const head = [
    `${j.digest?.title || url.host} · ${j.finalUrl || url.href} · HTTP ${j.status ?? "?"} · ${Math.round((j.ms || 0) / 100) / 10}s`,
    j.blocked ? `BLOCKED: ${j.blocked}. The site showed a bot check or refused the request; not worked around. Ask Yuvraj for a screenshot.` : "",
    ...(j.notes || []).map((n) => `note: ${n}`),
  ].filter(Boolean);

  if (prefix && !j.blocked) {
    const writes = [], saved = [];
    for (const [k, s] of Object.entries(shots)) {
      const ext = s.mime === "image/png" ? "png" : "jpg";
      const path = `${prefix}${k === "desktop" ? "" : "-" + k}.${ext}`;
      const blob = await W.gh("POST", "/git/blobs", { content: s.data, encoding: "base64" });
      writes.push({ path, sha: blob.sha }); saved.push(path);
    }
    if (writes.length) {
      const sha = await W.commit(`taste: screenshots of ${url.host} (via site reader)`, writes);
      head.push(`saved to main in ${sha.slice(0, 7)}: ${saved.join(", ")} (git pull to get them)`);
    }
  }

  const label = { desktop: "Desktop 1440x900", phone: "Phone 390x844", full: "Full page, 1440 wide" };
  for (const k of ["desktop", "phone", "full"]) {
    if (!shots[k]) continue;
    content.push({ type: "text", text: label[k] });
    content.push({ type: "image", data: shots[k].data, mimeType: shots[k].mime });
  }
  const digest = { ...j.digest, hover: j.hover };
  content.unshift({ type: "text", text: head.join("\n") + (j.digest ? "\n\nDigest (measured, c = weight by text length or area):\n" + JSON.stringify(digest) : "") + (j.html ? "\n\nRendered HTML:\n" + j.html : "") });
  return ok(content);
}

module.exports = { SITE_TOOLS, callSiteTool };
