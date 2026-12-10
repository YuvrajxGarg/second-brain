---
title: Sprite and sound prompt
type: link
topic: gamedev
tags: [pixel-art, sprites, prompting, audio, game-assets]
kind: technique
why: one image prompt gives a looping sprite animation plus time-matched sound for it
style: [16-bit snes pixel art, 3x3 sprite sheet grid, inferno heat spectrogram strip]
kit: [2d, sound]
source: https://x.com/fofrAI/status/2130742061485711704
added: 2026-12-10
status: unread
---

## Summary
fofr (@fofrAI) found that Nano Banana 3, from one big prompt and one output image, can draw a 9-frame pixel-art sprite animation and a spectrogram of matching audio underneath it. The prompt (written by Neon, full text in the thread's second post) asks for a 3:4 canvas: the top 75% is a 3x3 sprite sheet on transparent background with frame-by-frame motion timed in percentages, the bottom 25% is a black STFT spectrogram (log frequency 250 Hz to 9.6 kHz, inferno palette) whose time axis lines up with the 9 frames. Turning the spectrogram back into sound gives a synced SFX, so the demo videos are a singing cardinal and a croaking, jumping frog with their own calls.

![screenshot](./sprite-sheet-spectrogram-prompt.jpg)

The image: nine frames of a red northern cardinal on a mossy twig (still, chest puff, beak open three times, then rest) in crisp 16-bit pixel art, above a black strip with three glowing yellow-orange arched whistle curves and fainter harmonics.

Prompt structure worth reusing: transparent background stated first; exact grid and reading order; 15% padding per cell so effects never cross cells; fixed anchor level so the loop doesn't jitter; each frame given a time range (Frame 1 = 0-11%...); spectrogram content placed by the same percentages (silence, three phrases with frequency ranges, breath gaps); and a long list of hard prohibitions (no grid lines, labels, axes, note icons, dividers).

## Raw
https://x.com/fofrai/status/2130742061485711704?a=LoK89bM_VXgqH0uKm2I&s=46

## Notes
- [[sprite-stacking-canvas-skill]]: another way to get game sprites out of an AI
- [[pixel-search-sprite-database]]: pixel sprites for game builds
- [[pixelcore-pixel-skill]]: AI-made pixel-art animation
