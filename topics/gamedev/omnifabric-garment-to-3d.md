---
title: OmniFabric garment model
type: tool
topic: gamedev
tags: [3d-character, open-source, research, cloth-sim]
kind: tool
why: one photo of clothing becomes a simulation-ready textured 3D garment, for dressing 3D characters
kit: [3d]
source: https://x.com/djhuang322/status/2127491200546381920
added: 2026-12-01
status: unread
---

## Summary
OmniFabric (SIGGRAPH Asia 2026, CMU, by Ding-Jiun Huang and team) turns a single in-the-wild garment photo into a simulation-ready 3D garment with clean textures. It predicts sewing patterns, projects rough textures onto them from generated multi-view images, then a texture normalization model removes baked-in shadows and wrinkles and fixes distortions, so the stitched garment can be cloth-simulated in any pose and lighting. Code is open: https://github.com/humansensinglab/OmniFabric (paper https://arxiv.org/abs/2609.30234, page https://humansensinglab.github.io/OmniFabric/).

![screenshot](./omnifabric-garment-to-3d.jpg)
Frame: left to right, a photo of a woman in a hooded patterned dress, its sewing pattern with baked-in artifacts, the cleaned "normalized" sewing pattern, and the finished simulation-ready 3D dress on a grey mannequin.

## Raw
https://x.com/djhuang322/status/2127491200546381920

## Notes
- [[metahuman-maker-agent-addon]]: also about making 3D characters
- [[unreal-november-learning]]: stylized MetaHumans to dress
- [[terzi-photo-to-garments]]: garment photo to 3D, both research
- [[proteus-clothed-human-dataset]]: research on clothed 3D characters
- [[ac9-cloth-sim-agent]]: both cloth-sim, 3d-character
- [[nedo-neural-cloth-solver]]: both cloth-sim, research
