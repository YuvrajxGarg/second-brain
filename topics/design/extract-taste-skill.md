---
title: Extract-taste skill
type: tool
topic: design
tags: [agent-skill, design-system, inspiration, claude-code]
kind: tool
why: study how things I like are designed and pull that taste onto canvas boards in my brain
style: [infinite canvas of labelled specimen cards, palette type scale and component swatches, light grey board]
kit: [2d, motion]
source: https://x.com/Ibelick/status/2128766346716500384
added: 2026-12-06
status: read
---

## Summary
An agent skill by Ibelick: give it any visual reference (a website, image, album cover, video, app) and it rebuilds that design language on a pannable canvas in real code, as labelled pieces: Palette, Fonts, Type scale, a Signature moment, buttons and cards in every state, Motion, and an Application piece that uses the taste on something new. It measures the source first (screenshots, colours, fonts, radii, timing), writes a short list of exact rules, then checks each piece against the source. His demos: a foldable-phone launch page, an AI lab site and the Life of Pablo cover.

![Extract-taste canvas](./extract-taste-skill.jpg)

A light grey canvas of small cards for a phone launch site, each with a label: "Palette · white and grey bands, one blue", "Fonts · one grotesk", "Type scale · hero headline to footnote", "Signature · open foldable under the hero headline", "Button · blue pill, outline pill", "Card · stats on a grey tile", "Motion · frosted carousel progress pill" and "Application · trade-in estimate card". Other frames show the same for a dark AI site and an orange album cover with one repeated line of bold caps type.

## Raw
https://x.com/ibelick/status/2128766346716500384?a=UecMJEM6roIoyQSnbe8&s=46

Add this + make this a skill in our second brain also what is shown here . We should be able to extract taste to canvas boards usinh this

## Notes
- Skill page: https://www.ui-skills.com/skills/ibelick/extract-taste
- Install the original: `npx skills add https://github.com/ibelick/skills --skill extract-taste` (it writes `taste/<slug>/index.html` canvases).
- 2026-12-06: built the brain's own version, `tools/extract-taste/` (makes a JSON Canvas board in `canvases/taste-<slug>.canvas` and a `## Taste` section on the source note), plus `scripts/taste_canvas.mjs` for taste boards from saved notes.
