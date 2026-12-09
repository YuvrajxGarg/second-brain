---
title: Agent test visualiser
type: video
topic: design
tags: [ui, agent-ui, visual-design, data-viz]
kind: style-ref
why: a test run shown live as a chart and per-file pass/fail bars while an agent fixes the failures
style: [dark card ui, live sparkline with red failure markers, segmented pass fail bars, monospace file names, green and red on charcoal]
source: https://x.com/zzzzshawn/status/2119398278337073555
added: 2026-12-04
status: unread
---

## Summary
shawn (@zzzzshawn) visualises a coding agent's test run ("tests visualised", a follow-up to his "Agent diff chart" post). A dark card for "Frontend agent · PR #214 · pnpm test" shows a live "tests finished per second" line chart, and under it one row per test file with a segmented bar that fills green as tests pass and marks failures red. When tests fail, red markers drop onto the chart, the card switches to "Fixing 3 failing tests", an overlay says "Fixing hero.test.tsx, reading the failures…" then shows the diff (components/hero.tsx +6 −2), and only that file is rerun.

![frame](./agent-test-run-visualiser.jpg)

Frame: charcoal card, title "Running tests" 9.1s, "128 passed · 3 failed" in red. A white sparkline with three red vertical failure markers; rows for hero.test.tsx (three red segments, "3 failed"), landing-page, brand, pricing (all green with times) and canvas-page and a11y still filling.

## Raw
https://x.com/zzzzshawn/status/2119398278337073555?a=Qcvq5X3Zx_Z6MIPVy8Y&s=20

## Notes
- [[agentic-toasts-ui]]: same idea of showing agent test and build state as tiny data visuals
- [[deployment-deck-cards]]: build progress as segmented dot bars on dark cards
- [[agent-issue-stack-component]]: another UI for showing what a coding agent is doing
- [[dither-waves-card-transition]]: dark animated UI cards
- [[uiarc-multi-agent-run]]: both agent-ui, visual-design, ui
