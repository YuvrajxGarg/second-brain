---
title: NeDO physics solver
type: link
topic: gamedev
tags: [cloth-sim, physics, research, webgpu]
kind: tool
why: a tiny neural solver for cloth, soft bodies and fracture that runs in real time on a laptop or phone
style: [pastel layered garments on grey mannequins, clean white studio, nvidia style title bars]
kit: [3d, vfx]
source: https://x.com/AnkaHeChen/status/2129458926328639587
added: 2026-12-06
status: unread
---

## Summary
NeDO (Neural Deformable Optimizer) is a research solver from NVIDIA and Dalian University of Technology (Jingyu Zhou, Chenyang Zhou, Junjie Cao, Miles Macklin, Anka He Chen). A network of only 110K parameters, trained in about 98 minutes on one consumer GPU on single-layer garments only, then solves multi-layer cloth, soft bodies, plasticity, stitching and fracture. It's a solver, not a surrogate: it takes physics gradients as input and iterates on the real equations, so you add a new force just by giving its gradient. They claim 100x faster than VBD, penetration-free contact, and a WebGPU demo that runs in a browser.

![NeDO generality demo](./nedo-neural-cloth-solver.jpg)

Frame from the demo video, titled "Generality: trained on garments, tested on physics it never saw": grey mannequins in colourful layered dresses, shirts and trousers striking poses, a robot arm lifting blue cloth, a flag, and small soft toys on a white set. Other frames show a robot arm folding a shirt at 134 FPS, a glass shattering on a wooden floor, and a twisted pink cloth strip at 144 FPS.

## Raw
https://x.com/AnkaHeChen/status/2129458926328639587

## Notes
- Project page: https://zhoujingyu.com/nedo/
- Paper: https://zhoujingyu.com/nedo.pdf
- Browser demo (WebGPU): https://zhoujingyu.com/nedo/?fullscreen
- Full video: https://youtu.be/L8yE6wU7ZVw

- [[ac9-cloth-sim-agent]]: another new cloth sim, as a Blender addon
- [[omnifabric-garment-to-3d]]: sim-ready garments that need a solver like this
- [[deformable-gaussian-splats-sim]]: both physics, research
