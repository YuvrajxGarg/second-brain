#!/usr/bin/env node
// Measures a website's design language for the extract-taste skill (tools/extract-taste/).
// Opens the page in Chromium (Playwright), takes a desktop and a phone screenshot, and
// prints a JSON digest of what's actually used: fonts, type sizes by element, colours
// (text, backgrounds, borders) by how much of the page they cover, radii, shadows,
// transitions and animations. Values, not guesses, so the Taste section can be exact.
//
//   node scripts/taste_measure.mjs <url> <out-prefix>
//   e.g. node scripts/taste_measure.mjs https://example.com topics/design/example-site-taste
//        -> example-site-taste.png (1440 wide), example-site-taste-phone.png, JSON on stdout
//
// Needs Playwright with a Chromium (`npm i -g playwright && npx playwright install chromium`
// on a Mac/PC; cloud sessions have it). Without it, read the values by eye from screenshots.
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
let chromium;
try { ({ chromium } = require("playwright")); } catch {
  console.error("playwright not found: install it, or measure by eye from a screenshot"); process.exit(2);
}
const [url, out] = process.argv.slice(2);
if (!url || !out) { console.error("usage: node scripts/taste_measure.mjs <url> <out-prefix>"); process.exit(1); }

const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto(url, { waitUntil: "networkidle", timeout: 45000 }).catch(() => page.waitForTimeout(3000));
  await page.waitForTimeout(1500);
  if (!/^https?:/.test(page.url())) { console.error(`could not open ${url} (blocked or offline): screenshot it by hand instead`); process.exitCode = 3; throw new Error("unreachable"); }
  await page.screenshot({ path: `${out}.png` });
  const digest = await page.evaluate(() => {
    const tally = (m, k, w = 1) => { if (k && k !== "none" && k !== "normal") m.set(k, (m.get(k) || 0) + w); };
    const top = (m, n = 10) => [...m].sort((a, b) => b[1] - a[1]).slice(0, n).map(([v, c]) => ({ v, c: Math.round(c) }));
    const hex = (c) => {
      const m = /rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?/.exec(c || "");
      if (!m || (m[4] !== undefined && +m[4] < 0.05)) return null;
      return "#" + [m[1], m[2], m[3]].map((x) => (+x | 0).toString(16).padStart(2, "0")).join("") + (m[4] !== undefined && +m[4] < 1 ? ` @${(+m[4]).toFixed(2)}` : "");
    };
    const fonts = new Map(), ink = new Map(), ground = new Map(), border = new Map(), radii = new Map(),
      shadows = new Map(), trans = new Map(), anims = new Map();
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
      if (s.borderTopWidth !== "0px") tally(border, `${s.borderTopWidth} ${hex(s.borderTopColor)}`, 1);
      if (s.borderRadius !== "0px") tally(radii, s.borderRadius, 1);
      if (s.boxShadow !== "none") tally(shadows, s.boxShadow, 1);
      if (s.transitionDuration !== "0s") tally(trans, `${s.transitionProperty} ${s.transitionDuration} ${s.transitionTimingFunction}`, 1);
      if (s.animationName !== "none") tally(anims, `${s.animationName} ${s.animationDuration} ${s.animationTimingFunction} ${s.animationIterationCount}`, 1);
    }
    const out = { title: document.title, url: location.href, fonts: top(fonts, 6), ink: top(ink, 8), ground: top(ground, 8),
      borders: top(border, 5), radii: top(radii, 6), shadows: top(shadows, 4), transitions: top(trans, 6), animations: top(anims, 6), type: {} };
    for (const [t, m] of Object.entries(type)) out.type[t] = top(m, 4);
    out.fontFaces = [...document.fonts].filter((f) => f.status === "loaded").map((f) => `${f.family} ${f.weight} ${f.style}`).slice(0, 12);
    return out;
  });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(800);
  await page.screenshot({ path: `${out}-phone.png` });
  console.log(JSON.stringify(digest, null, 1));
} catch (e) { if (e.message !== "unreachable") throw e; } finally { await browser.close(); }
