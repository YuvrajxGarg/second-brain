# Site Reader

Lets any agent **see a website** it can't open itself. Cloud Claude sessions sit behind an
egress allowlist, so most sites (artefakkita.com, portfolios, studios) fail there, and the
extract-taste skill used to stop and ask for screenshots. The Site Reader opens the page in
headless Chromium on Vercel, whose network isn't blocked, and sends back:

- screenshots: desktop 1440x900, phone 390x844, full page (1440 wide, cut at 7000px)
- a digest of the design actually used: fonts and loaded font faces, type sizes per element,
  text and background colours by coverage, gradients, borders, radii, shadows, transitions,
  animations, CSS custom properties on `:root`, a heading/nav outline, counts
- hover states: the first 6 buttons/links on screen, hovered, with what changes
- the rendered HTML (scripts stripped, clipped at 60k chars)

The measuring code is `lib/read.js`, shared with `scripts/taste_measure.mjs`, so a local run
on his Mac and a run through the reader give the same JSON.

## How agents use it

- **Brain MCP** (any chat with the Vault connector and its `?key=`): tool `read_site`
  (`api/_site.js`): `url`, optional `full`, `hover`, `html`, `wait`, and `save_to`
  (`topics/<topic>/<slug>-taste`) which commits the screenshots to main so a shell can
  `git pull` them. Images come back inline, so the model sees the site.
- **extract-taste**: `node scripts/taste_measure.mjs <url> <prefix>` tries local Playwright,
  then the reader if `SITE_READER_URL` + `SITE_READER_KEY` are set; exit 3 means "call
  `read_site` with `save_to: <prefix>` and git pull". See `tools/extract-taste/SKILL.md`.
- **HTTP**: `GET /api/read?url=<page>` with header `x-key: <SITE_READER_KEY>` (or `?key=`).
  Options `full=0`, `hover=0`, `html=0`, `wait=<ms>`, `format=png` (default JPEG).

## Limits and manners

- One page per call, about 15 to 40 seconds, 60s max (Vercel function). No crawling.
- Locked to `SITE_READER_KEY`; 8 wrong keys from one IP lock it for 15 minutes.
- robots.txt is respected (`VaultSiteReader` or `*` Disallow for that path = refused).
- Bot checks (Cloudflare "Just a moment", captchas, 403/429) are reported as `blocked`, never
  worked around. Then ask Yuvraj for a screenshot or use his Mac (Remote Control).
- Private and local addresses are refused, for the page and for every request it makes.
- Pages that need a login, or content behind cookie walls, show what a logged-out visitor sees.
- WebGL-heavy sites render with software GL (swiftshader): slower, sometimes blank canvases.

## Deploy

Own Vercel project `site-reader` (team revolio), git-linked to this repo with root directory
`tools/site-reader`. It only builds when this folder changes (`ignoreCommand` in
`vercel.json`); the vault project ignores this folder (`scripts/vercel_ignore.sh`).
Env: `SITE_READER_KEY` (sensitive, 16+ chars) here, and `SITE_READER_URL` +
`SITE_READER_KEY` on the vault project for `read_site`. To change the key, set it on both
and redeploy both. `@sparticuz/chromium` (Chromium for serverless) and `playwright-core`
are pinned in `package.json`; bump them together.
