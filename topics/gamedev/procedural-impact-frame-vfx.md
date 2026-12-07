---
title: Procedural impact frame
type: video
topic: gamedev
tags: [vfx, shader, combat, unity]
kind: technique
why: hits that feel heavy from one procedural anime impact frame, no hand-drawn art, fitted to each hit's position and angle
style: [anime impact frame flash, radial speed streaks, magenta and violet energy slash, sparkle glints, checkerboard test floor]
kit: [vfx]
source: https://x.com/8x8x8_x/status/2129508646383980989
added: 2026-12-06
status: unread
---

## Summary
@namutree_04 made an anime-style impact frame that's fully procedural, built from a shader plus a particle system in Unity: it fires from the exact hit point in real time, so every hit's position and angle are matched with no hand-drawn frames. Shared by @8x8x8_x (in Chinese) as a cheap way to max out hit feel in action games and roguelikes; one frame is enough. A breakdown of how it works and the engine setup is on Indie for Games.

![Impact frame test](./procedural-impact-frame-vfx.jpg)

Frame from the demo on a grey checkerboard test floor: a glowing white ball hit by a sweeping violet energy arc with magenta flame streaks and white sparkle glints. Other frames show the full-screen impact frame itself (grey radial speed streaks with a white burst) and a white cube in a puff of smoke under blue light.

## Raw
https://x.com/8x8x8_x/status/2129508646383980989

2026-12-07: https://x.com/unity3dvfx/status/2129197291051348043?a=VxCygp8qe6xwWGGaZpU&s=20

## Notes
- 2026-12-07: sent again as the original @unity3dvfx post (same demo by @namutree_04, 2.1k likes); its reply links the same Indie for Games breakdown.
- Breakdown: https://indieforgames.com/procedural-impact-frame-vfx-shader-particles/
- Original video: https://x.com/unity3dvfx/status/2129197291051348043/video/1

- [[impact-frames-ue5-asset]]: the same anime impact-frame idea as a ready-made Unreal asset
- [[liquigen-blood-flipbooks]]: another cheap hit-feedback VFX trick
