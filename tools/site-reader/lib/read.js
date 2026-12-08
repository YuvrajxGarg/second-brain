// Shared page reader for the Site Reader (api/read.js on Vercel) and
// scripts/taste_measure.mjs (local Playwright). Takes an open Playwright page, so it
// works with any Chromium: @sparticuz/chromium in a function, Playwright's own on a Mac.
//
// What it returns for one URL: screenshots (desktop viewport, phone, full page), a digest
// of the design language actually used (fonts, type sizes per element, colours by how much
// they cover, radii, shadows, transitions, animations, CSS custom properties), hover states
// of the first buttons and links, and the rendered HTML (scripts stripped, clipped).
// One page per call, no crawling, and no attempt to get past bot checks: a challenge page
// is reported as `blocked`.

export const DESKTOP = { width: 1440, height: 900 };
export const PHONE = { width: 390, height: 844 };
export const MAX_FULL = 7000; // px of page height kept in the full-page shot

// Runs inside the page (serialised by Playwright): no closures over outside variables.
export function pageDigest() {
  const tally = (m, k, w = 1) => { if (k && k !== "none" && k !== "normal") m.set(k, (m.get(k) || 0) + w); };
  const top = (m, n = 10) => [...m].sort((a, b) => b[1] - a[1]).slice(0, n).map(([v, c]) => ({ v, c: Math.round(c) }));
  const hex = (c) => {
    const m = /rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?/.exec(c || "");
    if (!m || (m[4] !== undefined && +m[4] < 0.05)) return null;
    return "#" + [m[1], m[2], m[3]].map((x) => (+x | 0).toString(16).padStart(2, "0")).join("") + (m[4] !== undefined && +m[4] < 1 ? ` @${(+m[4]).toFixed(2)}` : "");
  };
  const fonts = new Map(), ink = new Map(), ground = new Map(), border = new Map(), radii = new Map(),
    shadows = new Map(), trans = new Map(), anims = new Map(), gradients = new Map();
  const type = {};
  const vis = (el, r) => r.width > 2 && r.height > 2 && r.bottom > 0 && r.top < innerHeight * 3;
  for (const el of document.querySelectorAll("body *")) {
    const r = el.getBoundingClientRect(); if (!vis(el, r)) continue;
    const s = getComputedStyle(el); const area = Math.min(r.width * r.height, innerWidth * innerHeight);
    const hasText = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
    if (hasText) {
      const len = el.textContent.trim().length;
      tally(fonts, s.fontFamily.split(",")[0].replace(/["']/g, "").trim(), len);
      tally(ink, hex(s.color), len);
      const tag = /^H[1-6]$|^P$|^A$|^BUTTON$|^LI$|^LABEL$|^SPAN$/.test(el.tagName) ? el.tagName.toLowerCase() : "other";
      const key = `${s.fontSize}/${s.lineHeight} ${s.fontWeight} ${s.letterSpacing !== "normal" ? "ls " + s.letterSpacing : ""}${s.textTransform !== "none" ? " " + s.textTransform : ""}`.trim();
      (type[tag] ||= new Map()); tally(type[tag], key, len);
    }
    tally(ground, hex(s.backgroundColor), area);
    if (s.backgroundImage && s.backgroundImage.includes("gradient")) tally(gradients, s.backgroundImage.slice(0, 160), area);
    if (s.borderTopWidth !== "0px" && hex(s.borderTopColor)) tally(border, `${s.borderTopWidth} ${hex(s.borderTopColor)}`, 1);
    if (s.borderRadius !== "0px") tally(radii, s.borderRadius, 1);
    if (s.boxShadow !== "none") tally(shadows, s.boxShadow, 1);
    if (s.transitionDuration !== "0s") tally(trans, `${s.transitionProperty} ${s.transitionDuration} ${s.transitionTimingFunction}`, 1);
    if (s.animationName !== "none") tally(anims, `${s.animationName} ${s.animationDuration} ${s.animationTimingFunction} ${s.animationIterationCount}`, 1);
  }
  // CSS custom properties declared on :root / html / body (design tokens), read where the
  // stylesheet allows it (cross-origin sheets can't be read: those are skipped).
  const vars = {};
  const rootStyle = getComputedStyle(document.documentElement);
  for (const sheet of [...document.styleSheets]) {
    let rules; try { rules = sheet.cssRules; } catch { continue; }
    for (const rule of [...(rules || [])]) {
      if (!rule.style || !/^(:root|html|body)\b/.test(rule.selectorText || "")) continue;
      for (const p of [...rule.style]) if (p.startsWith("--") && Object.keys(vars).length < 80) vars[p] = (rootStyle.getPropertyValue(p) || rule.style.getPropertyValue(p)).trim().slice(0, 120);
    }
  }
  const out = {
    title: document.title, url: location.href, lang: document.documentElement.lang || null,
    size: { width: document.documentElement.scrollWidth, height: document.documentElement.scrollHeight },
    fonts: top(fonts, 6), ink: top(ink, 8), ground: top(ground, 8), gradients: top(gradients, 4),
    borders: top(border, 5), radii: top(radii, 6), shadows: top(shadows, 4), transitions: top(trans, 6),
    animations: top(anims, 6), type: {}, cssVars: vars,
  };
  for (const [t, m] of Object.entries(type)) out.type[t] = top(m, 4);
  out.fontFaces = [...document.fonts].filter((f) => f.status === "loaded").map((f) => `${f.family} ${f.weight} ${f.style}`).slice(0, 12);
  out.outline = [...document.querySelectorAll("h1, h2, h3, nav a")].slice(0, 30).map((e) => `${e.tagName.toLowerCase()}: ${e.textContent.trim().replace(/\s+/g, " ").slice(0, 80)}`).filter((l) => !/: $/.test(l));
  out.counts = { images: document.images.length, videos: document.querySelectorAll("video").length, canvas: document.querySelectorAll("canvas").length, links: document.links.length };
  return out;
}

// Marks up to `n` visible buttons/links in the first screen (one per look) for hovering.
function markHoverables(n) {
  const seen = new Set(); let i = 0;
  for (const el of document.querySelectorAll("a, button, [role=button], input[type=submit]")) {
    const r = el.getBoundingClientRect();
    if (r.width < 16 || r.height < 10 || r.top < 0 || r.bottom > innerHeight) continue;
    const s = getComputedStyle(el);
    const sig = `${el.tagName}|${el.className}|${s.fontSize}|${s.backgroundColor}`;
    if (seen.has(sig) || s.visibility === "hidden") continue;
    seen.add(sig); el.setAttribute("data-sr-hover", String(i));
    if (++i >= n) break;
  }
  return i;
}

function styleOf(i) {
  const el = document.querySelector(`[data-sr-hover="${i}"]`);
  if (!el) return null;
  const s = getComputedStyle(el);
  const keys = ["color", "backgroundColor", "backgroundImage", "borderColor", "borderWidth", "boxShadow", "transform", "opacity", "textDecorationLine", "filter", "outline", "letterSpacing", "cursor"];
  const o = {}; for (const k of keys) o[k] = s[k];
  o.label = (el.textContent || el.value || el.getAttribute("aria-label") || "").trim().replace(/\s+/g, " ").slice(0, 40);
  o.tag = el.tagName.toLowerCase(); o.transition = s.transition;
  return o;
}

// Bot challenge or block page? (Reported, never worked around.)
async function challenge(page, status) {
  const t = await page.evaluate(() => (document.title + " " + (document.body?.innerText || "").slice(0, 600)).toLowerCase()).catch(() => "");
  if (/just a moment|checking your browser|attention required|verify you are human|are you a robot|captcha|access denied|enable javascript and cookies/.test(t)) return "bot check or access-denied page";
  if (status === 403 || status === 429) return `HTTP ${status}`;
  return null;
}

// Reads one URL in an open page. opts: { full, hover, html, wait, shot: "png"|"jpeg", quality, deadline }
export async function readPage(page, url, opts = {}) {
  const o = { full: true, hover: true, html: true, wait: 1500, shot: "jpeg", quality: 80, deadline: Date.now() + 45000, ...opts };
  const left = () => o.deadline - Date.now();
  const shotOpts = o.shot === "png" ? { type: "png" } : { type: "jpeg", quality: o.quality };
  const res = { url, notes: [], shots: {} };

  await page.setViewportSize(DESKTOP);
  let resp = null;
  try { resp = await page.goto(url, { waitUntil: "load", timeout: Math.min(30000, left() - 8000) }); }
  catch (e) { res.notes.push(`load did not finish (${e.message.split("\n")[0]}), using what rendered`); }
  if (!/^https?:/.test(page.url())) { res.error = "could not open the page"; return res; }
  await page.waitForLoadState("networkidle", { timeout: Math.max(1000, Math.min(8000, left() - 20000)) }).catch(() => {});
  await page.waitForTimeout(Math.min(o.wait, Math.max(0, left() - 20000)));
  res.status = resp ? resp.status() : null;
  res.finalUrl = page.url();
  const blocked = await challenge(page, res.status);
  if (blocked) { res.blocked = blocked; res.shots.desktop = await page.screenshot(shotOpts).catch(() => null); return res; }

  res.shots.desktop = await page.screenshot(shotOpts);
  res.digest = await page.evaluate(pageDigest);

  if (o.hover && left() > 15000) {
    const n = await page.evaluate(markHoverables, 6).catch(() => 0);
    res.hover = [];
    for (let i = 0; i < n && left() > 12000; i++) {
      const before = await page.evaluate(styleOf, i);
      try { await page.hover(`[data-sr-hover="${i}"]`, { timeout: 1500 }); } catch { continue; }
      await page.waitForTimeout(450);
      const after = await page.evaluate(styleOf, i);
      if (!before || !after) continue;
      const changed = {};
      for (const k of Object.keys(after)) if (!["label", "tag", "transition"].includes(k) && before[k] !== after[k]) changed[k] = `${before[k]} -> ${after[k]}`;
      res.hover.push({ el: `${before.tag} "${before.label}"`, transition: before.transition, changed });
    }
    await page.mouse.move(2, 2).catch(() => {});
  }

  if (o.full && left() > 12000) {
    // scroll through once so lazy images and scroll-triggered sections load
    const h = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < Math.min(h, MAX_FULL) && left() > 10000; y += 800) {
      await page.evaluate((yy) => window.scrollTo(0, yy), y); await page.waitForTimeout(150);
    }
    await page.evaluate(() => window.scrollTo(0, 0)); await page.waitForTimeout(400);
    const hh = Math.min(await page.evaluate(() => document.documentElement.scrollHeight), MAX_FULL);
    res.shots.full = await page.screenshot({ ...shotOpts, fullPage: true, clip: { x: 0, y: 0, width: DESKTOP.width, height: hh } }).catch((e) => { res.notes.push(`full page failed: ${e.message.split("\n")[0]}`); return null; });
    if (h > MAX_FULL) res.notes.push(`full page cut at ${MAX_FULL}px of ${h}px`);
  }

  if (o.html) {
    const html = await page.evaluate(() => {
      const d = document.documentElement.cloneNode(true);
      d.querySelectorAll("script, noscript, iframe, template").forEach((e) => e.remove());
      d.querySelectorAll("svg path").forEach((e) => e.setAttribute("d", "…"));
      return "<!doctype html>\n" + d.outerHTML.replace(/\s{2,}/g, " ");
    }).catch(() => "");
    res.html = html.length > 60000 ? html.slice(0, 60000) + "\n<!-- clipped at 60000 chars -->" : html;
  }

  if (left() > 5000) {
    await page.setViewportSize(PHONE);
    await page.waitForTimeout(900);
    res.shots.phone = await page.screenshot(shotOpts).catch(() => null);
  } else res.notes.push("phone shot skipped (time)");
  return res;
}

// ---------- robots.txt (one page, on his behalf: respect a Disallow for us or for *) ----------

export const AGENT = "VaultSiteReader";

export async function robotsAllows(url, fetchImpl = fetch) {
  const u = new URL(url);
  let txt;
  try {
    const r = await fetchImpl(`${u.origin}/robots.txt`, { signal: AbortSignal.timeout(5000), headers: { "User-Agent": `${AGENT}/1.0` } });
    if (!r.ok) return { ok: true, why: `no robots.txt (${r.status})` };
    txt = (await r.text()).slice(0, 200000);
  } catch { return { ok: true, why: "robots.txt unreachable" }; }
  const groups = []; let g = null, lastUA = false;
  for (const raw of txt.split(/\r?\n/)) {
    const line = raw.replace(/#.*/, "").trim(); if (!line) continue;
    const [k, ...v] = line.split(":"); const key = k.trim().toLowerCase(); const val = v.join(":").trim();
    if (key === "user-agent") { if (!lastUA) groups.push((g = { ua: [], rules: [] })); g.ua.push(val.toLowerCase()); lastUA = true; }
    else { lastUA = false; if (g && (key === "allow" || key === "disallow")) g.rules.push({ allow: key === "allow", path: val }); }
  }
  const mine = groups.filter((x) => x.ua.some((a) => a !== "*" && AGENT.toLowerCase().includes(a)));
  const use = mine.length ? mine : groups.filter((x) => x.ua.includes("*"));
  const path = u.pathname + u.search;
  let best = null;
  for (const r of use.flatMap((x) => x.rules)) {
    if (!r.path) continue;
    const re = new RegExp("^" + r.path.replace(/[.+?^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*").replace(/\\\$$/, "$"));
    if (re.test(path) && (!best || r.path.length > best.path.length || (r.path.length === best.path.length && r.allow))) best = r;
  }
  return best && !best.allow ? { ok: false, why: `robots.txt disallows ${best.path} for ${mine.length ? AGENT : "*"}` } : { ok: true, why: "allowed by robots.txt" };
}

// ---------- no private or local addresses ----------

export function privateHost(host) {
  const h = host.replace(/^\[|\]$/g, "").toLowerCase();
  if (h === "localhost" || h.endsWith(".localhost") || h.endsWith(".internal") || h.endsWith(".local")) return true;
  if (/^(10|127|0)\./.test(h) || /^192\.168\./.test(h) || /^169\.254\./.test(h) || /^172\.(1[6-9]|2\d|3[01])\./.test(h) || /^100\.(6[4-9]|[7-9]\d|1[01]\d|12[0-7])\./.test(h)) return true;
  if (h === "::1" || h === "::" || /^f[cd][0-9a-f]{2}:/.test(h) || /^fe80:/.test(h) || /^::ffff:/.test(h)) return true;
  return false;
}
