#!/usr/bin/env node
// Measures a website's design language for the extract-taste skill (tools/extract-taste/).
// Opens the page in Chromium, takes desktop, phone and full-page screenshots, and prints a
// JSON digest of what's actually used: fonts, type sizes by element, colours (text,
// backgrounds, borders) by how much of the page they cover, gradients, radii, shadows,
// transitions, animations, CSS variables and hover states. Values, not guesses.
// The measuring code is shared with the Site Reader (tools/site-reader/lib/read.js).
//
//   node scripts/taste_measure.mjs <url> <out-prefix> [--remote]
//   e.g. node scripts/taste_measure.mjs https://example.com topics/design/example-site-taste
//        -> example-site-taste.png (1440 wide), -phone.png, -full.png, JSON on stdout
//
// Local first (Playwright: `npm i -g playwright && npx playwright install chromium` on a
// Mac/PC; cloud sessions have it). If the site can't be opened from here (cloud sessions
// sit behind an allowlist), it asks the Site Reader on Vercel when SITE_READER_URL and
// SITE_READER_KEY are set (--remote forces that). Otherwise exit 3: call the brain MCP tool
// `read_site` with url and save_to=<out-prefix> (it commits the screenshots), then git pull.
import { createRequire } from "node:module";
import { writeFileSync } from "node:fs";
import { readPage } from "../tools/site-reader/lib/read.js";
const require = createRequire(import.meta.url);

const args = process.argv.slice(2);
const remoteOnly = args.includes("--remote");
const [url, out] = args.filter((a) => !a.startsWith("--"));
if (!url || !out) { console.error("usage: node scripts/taste_measure.mjs <url> <out-prefix> [--remote]"); process.exit(1); }

const print = (digest, hover, files, via) => console.log(JSON.stringify({ via, files, ...digest, hover }, null, 1));

async function local() {
  let chromium;
  try { ({ chromium } = require("playwright")); } catch { console.error("playwright not found locally"); return false; }
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage();
    const r = await readPage(page, url, { shot: "png", html: false, deadline: Date.now() + 90000 });
    if (r.error || r.blocked || !r.digest) { console.error(`local: ${r.error || r.blocked || "nothing rendered"} (${url})`); return false; }
    const files = [];
    for (const [k, buf] of Object.entries(r.shots)) if (buf) { const f = `${out}${k === "desktop" ? "" : "-" + k}.png`; writeFileSync(f, buf); files.push(f); }
    for (const n of r.notes) console.error(n);
    print(r.digest, r.hover, files, "local");
    return true;
  } catch (e) { console.error(`local: ${e.message.split("\n")[0]}`); return false; }
  finally { await browser.close(); }
}

async function remote() {
  const base = process.env.SITE_READER_URL, key = process.env.SITE_READER_KEY;
  if (!base || !key) return false;
  try {
    const r = await fetch(`${base.replace(/\/$/, "")}/api/read?format=png&html=0&url=${encodeURIComponent(url)}`, { headers: { "x-key": key }, signal: AbortSignal.timeout(70000) });
    const j = await r.json();
    if (!r.ok || j.blocked || !j.digest) { console.error(`site reader: ${j.error || j.blocked || r.status}`); return false; }
    const files = [];
    for (const [k, s] of Object.entries(j.shots || {})) { const f = `${out}${k === "desktop" ? "" : "-" + k}.png`; writeFileSync(f, Buffer.from(s.data, "base64")); files.push(f); }
    for (const n of j.notes || []) console.error(n);
    print(j.digest, j.hover, files, "site-reader");
    return true;
  } catch (e) { console.error(`site reader: ${e.message}`); return false; }
}

if ((!remoteOnly && (await local())) || (await remote())) process.exit(0);
console.error(`could not open ${url} from here. Use the brain MCP tool read_site (url, save_to: "${out}") ` +
  `and git pull, or set SITE_READER_URL + SITE_READER_KEY, or ask for a screenshot.`);
process.exit(3);
