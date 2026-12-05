---
title: Prompt history UI
type: video
topic: design
tags: [ui, agents, visual-design, inspiration]
kind: style-ref
why: a prompt history where every edit becomes a branch instead of overwriting the last answer
style: [git-style branch lines, compact prompt rows, file chips with app icons, version pills, light and dark themes]
source: https://x.com/flohoeller/status/2128897178529902745
added: 2026-12-05
status: unread
---

## Summary
Flo (@flohoeller) shows a "Prompt history" component for AI chats: each prompt is a row on a git-like branch line, and editing an earlier prompt starts a new branch (v2, v3) instead of overwriting the last answer. Each row shows a coloured dot icon, the prompt, the files it touched as chips with app icons (Word, Excel, Figma, PDF) and its cost; the header sums prompts, versions and total cost. An 8-second clip, in light and dark themes.

![screenshot](./prompt-history-branch-ui.jpg)

The frame is the dark version: "Prompt history · Launch email, 6 prompts · 3 versions · $0.15", with rows like "Draft a launch email for our new pricing", "Make it shorter", "Make it more playful" (v2) and "Add a P.S. about annual plans" (v3, annual-plans.pdf), joined by blue branch lines with greyed-out abandoned branches.

## Raw
https://x.com/flohoeller/status/2128897178529902745

## Notes
- [[agent-issue-stack-component]]: same designer, another agent UI component
- [[easel-artifacts-app]]: another UI for working with agent output
