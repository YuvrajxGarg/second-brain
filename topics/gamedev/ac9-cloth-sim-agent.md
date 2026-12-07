---
title: AC9 Cloth Sim agent
type: link
topic: gamedev
tags: [cloth-sim, blender, claude, 3d-character, open-source]
kind: technique
why: Claude running a Blender cloth sim to dress an AI-generated character, using the free AC9 Cloth Sim addon
style: [blue off-shoulder sweatshirt, grey clay mannequin, soft studio render]
kit: [3d]
source: https://x.com/goguma_93/status/2129213680026075566
added: 2026-12-06
status: unread
---

## Summary
GoGuMa (@Goguma_93) took a garment generated in Tripo, split it with Blender's Smart UV Project, used the UV islands as stand-in sewing pattern pieces, and had Claude as an agent run the AC9 Cloth Sim addon to drape it on a body. It came out surprisingly well, though other garments gave mixed results. AC9 Cloth Sim (by Naoki Ushiyama) is a free, open-source alpha Blender addon that assembles clothes from sewing patterns, built on NVIDIA's open-source Newton physics engine (GPU, needs an NVIDIA card), with seams, layered cloth and collar folds.

![Draped sweatshirt on mannequin](./ac9-cloth-sim-agent.jpg)

Three views (front, three-quarter, back) of a grey female mannequin wearing a loose blue off-shoulder sweatshirt with ribbed cuffs and hem, with natural cloth folds. A second image in the post shows the Smart UV layout used as the pattern pieces.

## Raw
https://x.com/goguma_93/status/2129213680026075566?a=uLgV0TgwTd4P-Q3sUWc&s=46

## Notes
- Addon manual and download: https://openfashion-labs.github.io/ac9_cloth_sim/ja/ (announced at https://x.com/naoki_ushiyama/status/2128794574860824829, updates from @AC9_official).
- Pipeline: AI 3D garment (Tripo) -> Smart UV islands as pattern pieces -> AC9 sim driven by Claude.

- [[omnifabric-garment-to-3d]]: another way to get sim-ready 3D garments
- [[terzi-photo-to-garments]]: photo to refittable 3D garments
- [[claude-blender-samurai-build]]: Claude driving Blender for a 3D character
- [[nedo-neural-cloth-solver]]: both cloth-sim
- [[smart-outfit-weights-addon]]: both 3d-character, blender
