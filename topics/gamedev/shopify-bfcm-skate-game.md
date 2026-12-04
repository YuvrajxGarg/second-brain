---
title: Shopify skate game
type: video
topic: gamedev
tags: [browser-game, threejs, webgpu, shader, game-inspiration]
kind: technique
why: tech breakdown of a 4K 120fps browser skate game under 20MB that also runs on mobile
style: [hand-drawn toon outlines, hard cel shadows, checkerboard and zigzag patterns, bright sunny skatepark palette, chunky stylised characters]
kit: [3d]
source: https://x.com/pushmatrix/status/2128134410180448618
added: 2026-12-04
status: unread
---

## Summary
Daniel Beauchamp (@pushmatrix) breaks down the skate game Shopify built in 3 months for its 2026 live BFCM globe: a multiplayer browser game that runs at 4K 120fps, is under 20MB and works on mobile, with every 3D asset made by hand. Play it at https://bfcm.shop/skate. The tricks from the 17-post thread:

1. three.js + react-three-fiber v10 alpha (a React app) on the new WebGPU renderer; Rapier physics with a capsule collider.
2. Controls are just WASD + Space; trajectory prediction steers you to the best landing spot and plays tricks automatically (tuned with skate-physics pro @Der_Kevin).
3. One uber shader with procedural patterns (checkerboard, wood, concrete, grain, splotches) keeps draw calls low, authored in Blender with a custom plugin; many surfaces have no UVs and use triplanar mapping.
4. Almost no textures; the few there are use KTX2 so loading doesn't block the render thread (PNG does).
5. Level: 300+ handmade versions, under 500k triangles, mostly one merged mesh with no LODs, all on a simple toon shader.
6. Hand-drawn look: an outline pass with thickness and a slight wobble, ink fading out with distance, SMAA on top.
7. Virtual Shadow Mapping for hard toon shadows: the world is a huge grid of tiny tiles, WebGPU compute shaders render only newly visible tiles and cache them (0.1ms desktop, 1ms mobile).
8. Characters: head, top, bottom and shoes merged into one skinned mesh on the fly; IK adds lean and crouch on top of base animations; vertex shaders for wind in clothes and leaves and swaying ropes.
9. Agents ran in a loop against phones hooked up for constant benchmarking, finding shaders to trim and combine.
10. Data billboards share one shader (no render textures), HDR via WebGPU for a brighter sun and glows, a custom soundtrack by j3n2000, and player positions sent over WebTransport (UDP-style) to a relay server.

![frame](./shopify-bfcm-skate-game.jpg)

Frame: a seaside skatepark under a blue sky. Ledges painted in red-and-blue checker and zigzag patterns, a hand-drawn black outline on every edge, bunting and flags overhead; one chunky robot-headed skater grinds a ledge while another ollies behind. Other frames show a debug view of the capsule collider in a grey checker bowl, green and orange predicted jump arcs over a Sydney-themed plaza rail, and toon-outlined procedural blocks.

## Raw
https://x.com/pushmatrix/status/2128134410180448618?a=AJSHgyFFXnl8pS49U60&s=20

## Notes
- [[papercraft-agent-skill]]: another stylised three.js look built for the browser
- [[bonk-court-game]]: my own three.js browser sports game with a street look
- [[glsl-studies-shader-library]]: shader references for stylised looks like the toon outline here
