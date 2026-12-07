---
title: Tripo game-ready character
type: video
topic: gamedev
tags: [3d-character, unreal-engine, game-assets, claude, workflow]
kind: technique
why: a pro workflow from one concept image to a game-ready Unreal character, with Claude doing the retopology wrap
kit: [3d]
source: https://x.com/mattworkman/status/2130059355101790271
added: 2026-12-08
status: unread
---

## Summary
Matt Workman's workflow for turning 2D concept art into a game-ready Unreal Engine 5 character, made with fal (full YouTube tutorial: https://www.youtube.com/watch?v=Zmf1mzGo-TA). Steps:

1. Concept art in Midjourney and GPT Image 2.6.
2. Tripo H3.5 (on fal) generates a 10 million tri high-poly sculpt from the image.
3. Import a Paragon character and have Claude "wrap" its professional topology onto the Tripo sculpt in Blender.
4. Bake the high poly down to the low poly.
5. Add a custom physics hair asset, then take it into Unreal Engine 5 with face bones animated to her voice.

![frame](./tripo-to-game-ready-character.jpg)

Frame from the video: a slide titled "The face, animated" with three views of the finished character's head side by side, final lit (a woman with pointed ears and a high ponytail), wireframe, and face bones keyed to her voice. Other slides show the "Tripo H3.5 to game ready" title over the character in a gothic ruin, "The wrap: Countess topology, pulled onto the sculpt", and a lit gothic throne-room level built from 170 actors in UE5.

## Raw
https://x.com/mattworkman/status/2130059355101790271?a=U1XDWT5_ejBy-OLTjjU&s=46

## Notes
- [[gemini-tripo-character-pipeline]]: also Tripo plus an AI agent for game characters
- [[metahuman-maker-agent-addon]]: AI-assisted character work for Unreal
- [[unreal-november-learning]]: more Unreal character tutorials
