---
title: Video edit shaders
type: tool
topic: video-editing
tags: [shader, vfx, agent-skill, video-editing, open-source]
kind: tool
why: edit any video with shaders, no AI video model
style: [glsl restyles of live footage, watercolour and neon looks, object swap in plate]
kit: [vfx, edit]
source: https://x.com/gokayfem/status/2131417665088442742?a=bkcK_4mqKTaBTJ2QTZ4&s=46
added: 2026-12-11
status: unread
---

## Summary
Video Edit Shaders by basak (basakozsoy) is an agent skill plus examples where a coding agent edits video by writing a GLSL fragment shader instead of calling an AI video model: each frame is a texture, and the shader finds the subject, tracks it as it moves and redraws it. Demos turn a hot-air balloon into a soap bubble, flood a town square with reflections, swap the moon for a ringed planet, and restyle one clip in eleven looks (anime cel, neon, thermal, woodblock, pixel art, watercolour...). It builds on gokayfem's shader-skills; gokayfem quote-posted it saying shaders plus agents have tons of undiscovered uses. Repo: https://github.com/basakozsoy/video-edit-shaders. Original post: https://x.com/basakzsy/status/2128536862524408160

![screenshot](./video-edit-shaders-skill.jpg)

Frame from the demo: "paint it in watercolor" on a clip of a white vintage convertible on a pastel street, with a 4x3 grid of the same clip in eleven shader styles (original, anime cel, neon, ballpoint, thermal, woodblock, pixel art, art nouveau, risograph, chalkboard, pop art, watercolour).

## Raw
https://x.com/gokayfem/status/2131417665088442742?a=bkcK_4mqKTaBTJ2QTZ4&s=46

## Notes
- [[anyvfx-shader-skill]]: same gokayfem shader-skill family, VFX GIFs rebuilt as one shader
- [[glsl-studies-shader-library]]: gokayfem's GLSL library an agent can build from
- [[claude-video-edit]]: another way to have an agent edit video
