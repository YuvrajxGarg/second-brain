---
title: LiquiGen blood flipbooks
type: video
topic: gamedev
tags: [vfx, unreal-engine, fluid-sim]
kind: technique
why: cheap, convincing game blood splatter from LiquiGen sims exported as mesh flipbooks
style: [glossy red blood splashes, grey grid test level, white mannequin character]
kit: [vfx, 3d]
source: https://x.com/JangaFX/status/2129290885263155344
added: 2026-12-06
status: unread
---

## Summary
Piotr Czternasty simulated blood splashes in JangaFX's LiquiGen (a real-time liquid sim tool), exported them as mesh flipbooks, cleaned them up, and played them in what looks like Unreal Engine (its mannequin and grid test level) on hits to a character, with decals left on the floor. JangaFX pitches it as a way to get compelling liquid VFX at a low runtime cost. Setup details are on his ArtStation.

![Cleaned up mesh flipbooks](./liquigen-blood-flipbooks.jpg)

Frame titled "Cleaned up mesh flipbooks": grey wireframe-looking splash meshes floating over a grid test level, with red shaded blood splashes and dark splatter decals on the floor below. Other frames show the LiquiGen node graph with a red liquid ribbon, and a white mannequin character taking hits with blood bursting from the chest and pooling on the ground.

## Raw
https://x.com/JangaFX/status/2129290885263155344

## Notes
- Setup breakdown: https://www.artstation.com/artwork/o0bv2k

- [[impact-frames-ue5-asset]]: another hit-feedback VFX trick for Unreal
