---
title: Deployment deck cards
type: video
topic: design
tags: [ui, visual-design, inspiration]
kind: style-ref
why: deploy progress shown as a stack of cards with dotted pixel progress bars; nice build-status UI
style: [stacked dark cards, dot-matrix pixel progress bar, colour per build stage, monospace log line]
source: https://x.com/stoicdesignn/status/2127646050039267684
added: 2026-12-01
status: unread
---

## Summary
A UI concept by stoic (@stoicdesignn) for a deploy status component: each build stage (Initializing, Cloning, Installing, Building) is a card that slides onto a deck, older stages shrink behind it with their times, and the active card has a dot-matrix progress bar whose colour changes per stage (blue, purple, yellow) above a monospace log line. A "Fail the build next time" toggle shows the failure state. The author links skecher-ui.com in the thread.

![screenshot](./deployment-deck-cards.jpg)
Frame: black background, four stacked dark cards (Initializing 2.4s, Cloning 1.9s, Installing 3.8s, Building 3s) with a yellow dotted pixel progress bar, log line "Compiled successfully", and a Redeploy button below.

## Raw
https://x.com/stoicdesignn/status/2127646050039267684?a=3y1IU6BTTjLF-y1gW9o&s=20

## Notes
- [[agent-issue-stack-component]]: same stacked-card status UI
- [[agentic-toasts-ui]]: animated status notifications
- [[tessera-dark-dashboard-ui]]: dark dashboard look
- [[agent-test-run-visualiser]]: live dev progress as cards
- [[dither-waves-card-transition]]: cards that animate state changes
