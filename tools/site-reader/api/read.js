// Site Reader: opens one web page in headless Chromium on Vercel and returns screenshots
// (desktop, phone, full page), the measured design digest, hover states and the rendered
// HTML. For agents whose own network can't reach a site (cloud sessions sit behind an
// egress allowlist). Own Vercel project `site-reader`, root tools/site-reader of the vault
// repo; the brain MCP's `read_site` tool calls it.
//
//   GET or POST /api/read?url=https://example.com      header x-key: <SITE_READER_KEY>
//   options: full=0 (no full-page shot) hover=0 html=0 wait=<ms, max 8000> format=png
//
// Locked to SITE_READER_KEY (Vercel env, sensitive) so it can't be used for open scraping.
// One page per call, robots.txt respected, private/local addresses refused, and bot checks
// are reported (`blocked`), never worked around.
import chromium from "@sparticuz/chromium";
import { chromium as pw } from "playwright-core";
import { lookup } from "node:dns/promises";
import crypto from "node:crypto";
import { readPage, robotsAllows, privateHost, AGENT } from "../lib/read.js";

export const config = { maxDuration: 60 };

const same = (a, b) => crypto.timingSafeEqual(crypto.createHash("sha256").update(String(a)).digest(), crypto.createHash("sha256").update(String(b)).digest());
const fails = new Map();

function keyOf(req, q) {
  const auth = String(req.headers.authorization || "");
  return req.headers["x-key"] || (auth.startsWith("Bearer ") ? auth.slice(7) : "") || q.get("key") || "";
}

async function params(req) {
  const q = new URL(req.url, "http://x").searchParams;
  if (req.method === "POST") {
    let b = req.body;
    if (b === undefined) { const c = []; for await (const x of req) c.push(x); b = Buffer.concat(c).toString("utf8"); }
    if (typeof b === "string" && b) b = JSON.parse(b);
    for (const [k, v] of Object.entries(b || {})) q.set(k, String(v));
  }
  return q;
}

export default async function handler(req, res) {
  const t0 = Date.now();
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "GET" && req.method !== "POST") return res.status(405).json({ error: "GET or POST" });
  let q;
  try { q = await params(req); } catch { return res.status(400).json({ error: "bad JSON body" }); }

  const want = process.env.SITE_READER_KEY;
  const ip = String(req.headers["x-forwarded-for"] || "").split(",")[0].trim() || "?";
  const f = fails.get(ip);
  if (f && f.n >= 8 && Date.now() - f.at < 15 * 60_000) return res.status(429).json({ error: "too many wrong keys, wait 15 minutes" });
  const given = keyOf(req, q);
  if (!want || want.length < 16) return res.status(503).json({ error: "SITE_READER_KEY is not set on this deployment" });
  if (!given || !same(given, want)) {
    fails.set(ip, { n: (f && Date.now() - f.at < 15 * 60_000 ? f.n : 0) + 1, at: Date.now() });
    return res.status(401).json({ error: "needs the key (x-key header or ?key=)", usage: "GET /api/read?url=<page>&full=0|1&hover=0|1&html=0|1&wait=<ms>" });
  }

  let url;
  try { url = new URL(q.get("url") || ""); } catch { return res.status(400).json({ error: "give url=https://..." }); }
  if (!/^https?:$/.test(url.protocol)) return res.status(400).json({ error: "http(s) only" });
  if (privateHost(url.hostname)) return res.status(400).json({ error: "private or local address" });
  try {
    const addrs = await lookup(url.hostname, { all: true });
    if (!addrs.length || addrs.some((a) => privateHost(a.address))) return res.status(400).json({ error: "resolves to a private address" });
  } catch { return res.status(400).json({ error: `can't resolve ${url.hostname}` }); }

  const robots = await robotsAllows(url.href);
  if (!robots.ok) return res.status(403).json({ error: robots.why, url: url.href });

  const on = (k, d) => (q.has(k) ? !/^(0|false|no)$/i.test(q.get(k)) : d);
  const opts = {
    full: on("full", true), hover: on("hover", true), html: on("html", true),
    wait: Math.min(8000, Math.max(0, +q.get("wait") || 1500)),
    shot: q.get("format") === "png" ? "png" : "jpeg", quality: 78,
    deadline: t0 + 54_000,
  };

  let browser;
  try {
    browser = await pw.launch({ args: chromium.args, executablePath: await chromium.executablePath(), headless: true });
    const ctx = await browser.newContext({
      viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1,
      userAgent: `Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/${(await browser.version()).split(".")[0]}.0.0.0 Safari/537.36 ${AGENT}/1.0 (+https://vault.pxlvzn.in)`,
    });
    // sub-requests to private addresses are dropped too
    await ctx.route("**/*", (route) => {
      let h = ""; try { h = new URL(route.request().url()).hostname; } catch {}
      return h && privateHost(h) ? route.abort() : route.continue();
    });
    const page = await ctx.newPage();
    const r = await readPage(page, url.href, opts);
    const b64 = (buf) => (buf ? buf.toString("base64") : undefined);
    const mime = opts.shot === "png" ? "image/png" : "image/jpeg";
    return res.status(200).json({
      url: url.href, finalUrl: r.finalUrl, status: r.status, robots: robots.why,
      blocked: r.blocked, error: r.error, notes: r.notes,
      digest: r.digest, hover: r.hover, html: r.html,
      shots: Object.fromEntries(Object.entries(r.shots).filter(([, v]) => v).map(([k, v]) => [k, { mime, data: b64(v) }])),
      ms: Date.now() - t0,
    });
  } catch (e) {
    return res.status(500).json({ error: e.message.split("\n")[0], ms: Date.now() - t0 });
  } finally {
    if (browser) await browser.close().catch(() => {});
  }
}
