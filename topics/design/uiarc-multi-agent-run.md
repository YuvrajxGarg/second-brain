---
title: UIArc multi-agent run
type: video
topic: design
tags: [agent-ui, ui, agents, visual-design]
kind: library
why: one lead agent plans, four subagents build, shown live as a UI
style: [dark minimal ui, lead-to-subagent tree lines, colour-coded task dots, live token and cost counters]
source: https://uiarc.dev
added: 2026-12-09
status: unread
---

## Summary
A UI component from UIArc (uiarc.dev, by Elia, @eliakuratli) for showing a multi-agent run: one lead agent (Claude Opus 5.5) splits a prompt into four tasks, four subagents on different models (Sonnet 5.5, Haiku 5.5, Gemini 3.8 Flash, GPT-6 Luna) run them in parallel as cards with live status, tool calls, tokens and cost, and the lead merges the results into a summary. A concurrency picker (1 to 4), failed/retrying states, and a footer with total tokens, cost, wall time and "2.9x faster than running in sequence".

![screenshot](./uiarc-multi-agent-run.jpg)

The frame shows the finished run on a near-black background: the lead's four colour-dotted tasks, thin tree lines down to four rounded cards with green "Returned after 4 tool calls" checks, and a Summary block with three bullet recommendations. The uiarc.dev page itself couldn't be fetched from here.

## Raw
https://x.com/eliakuratli/status/2130220350227259516?a=8MG0q3IOBjzg82NXA-U&s=46

## Notes
- [[agent-test-run-visualiser]]: another agent-run UI with the same live-status idea
- [[vzn-agent-handoff-board]]: a VZN to-do this UI could shape
- [[delegate-crew-handoffs]]: same lead-plans, crew-builds pattern
