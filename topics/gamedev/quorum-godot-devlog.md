---
title: Quorum Godot devlog
type: video
topic: gamedev
tags: [godot, low-poly, narrative-game, blender, free-assets]
kind: technique
why: how a solo dev keeps a 3D narrative game moving in Godot by going low poly and low res on purpose
style: [low poly low-res textures, grimy sci-fi starship corridors, amber and teal practical lights, first-person interiors]
kit: [3d]
source: https://www.youtube.com/watch?v=3JycKyX3ZII
added: 2026-12-07
status: unread
captured: 2026-12-07 15:34 IST via project chat
---

## Summary
Riley (rileyb3d) plays the first chapter of Quorum, a first-person narrative sci-fi game made in Godot and Blender, and talks through how it was built. A starship crew member, a cult-like Covenant, a locked cipher box, an archive of data slabs on tracks (inspired by the Monsters Inc door vault), and an arrest that ends the chapter. Original music is by Carter Brown, the dev's brother.

The useful bits for building:
1. Go deliberately low poly and low texture resolution: past projects died when it was time to mass-produce high-fidelity environment art. Now a new area takes about two days and the game runs well without optimization work, which keeps motivation up.
2. Make objects combine: ramen packet plus kettle, a book left on the stove smokes and catches fire, the shower puts it out. Exploration comes from "what happens if I try this".
3. Fake the rooms nobody enters: render the interior once, wrap that low-res image inside the apartment so it reads as real through the open door.
4. Hide level loads in an elevator, and unload the old level so only one is in memory.
5. Playtest with a notebook (the dev sits behind their kids with one), because you forget bugs the moment you stop.
6. rileyb3d.com gives away CC0 models, textures and HDRIs, many straight from this game (donation-funded).

![Quorum thumbnail](./quorum-godot-devlog.jpg)

Thumbnail: a low-poly grizzled crew member in a worn jumpsuit with glowing yellow eyes leans against the wall of a dim sci-fi corridor, with "Let's play" in big white letters, pipes and amber floor strips running into the distance and a screen above a door at the end.

## Raw
https://www.youtube.com/watch?v=3JycKyX3ZII

## Notes
- Transcript read through Social Reader (Gemini transcription, so names can be slightly off).
- [[lastmaglab-top-down-shooter]]: another low-poly Godot game look
- [[polyfork-3d-assets]]: free low-poly assets to build fast in the same spirit
- [[npcs-on-strike-concept]]: own narrative game idea, same story-through-exploration approach
