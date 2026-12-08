# brain.pxlvzn.in: "Make your own brain"

Public onboarding site for people who want their own second brain: what it is, a one-click
deploy of the clean engine (`YuvrajxGarg/brain-starter`, no notes), the Brain and Social
Reader connectors, install steps for each AI app (Claude, Claude Code, ChatGPT, Cursor,
VS Code, Codex, Gemini CLI, Windsurf) and guides for the extras.

- Static: `index.html`, `style.css`, `app.js`. No build. Deployed by its own Vercel project
  (`brain-setup`, root directory `setup-site/`), which only rebuilds when this folder changes.
- Never put keys, tokens, the friends Social Reader link or anyone's notes here: the site
  is public. Visitors' links and passwords stay in their browser (localStorage / memory).
- MCP setup steps change often; re-check each app's docs when you edit the AGENTS list in
  `app.js`. `STARTER` at the top of `app.js` is the repo the Deploy buttons clone.
