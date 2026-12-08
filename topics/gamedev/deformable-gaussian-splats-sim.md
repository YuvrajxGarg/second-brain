---
title: Deformable splats sim
type: video
topic: gamedev
tags: [gaussian-splat, physics, research]
kind: technique
why: Gaussian splats that bend and squash under touch in real time, 60fps at 4K on one gaming GPU
style: [scanned rose as gaussian splat, rainbow contact heatmap, white robot fingers on black]
kit: [3d, vfx]
source: https://x.com/LinusEkenstam/status/2129146113840070883
added: 2026-12-06
status: unread
---

## Summary
Developer Scott Dempsey made Gaussian splats deform physically: robot fingers press a scanned rose and its petals and leaves bend, with a colour heatmap showing where the contact force lands. Linus Ekenstam shares it as running at 60fps in 4K on a single gaming GPU, and points at training robot hands for dexterous tasks. The LinkedIn post's tags point to NVIDIA Isaac Sim, Isaac Lab and Warp.

![Robot hand pressing a splat rose](./deformable-gaussian-splats-sim.jpg)

White and grey robot fingers close around a pale pink rose captured as a Gaussian splat on a black background; where a finger presses the top petals a red-yellow-green heatmap shows the contact, and the splat's blocky patches show through as it deforms.

## Raw
https://x.com/linusekenstam/status/2129146113840070883?a=1RSiWHPNkvZ5K7GXr04&s=46

## Notes
- Original video: https://x.com/tokufxug/status/2128667849308983457/video/1
- Scott Dempsey's post: https://www.linkedin.com/posts/scott-dempsey-31636043_isaacsim-isaaclab-nvidiawarp-ugcPost-7533924647793410048-WghF/

- [[nedo-neural-cloth-solver]]: also fast real-time deformable physics on one GPU
- [[pixel-art-gaussian-splats]]: gaussian splats used for a look
- [[gameable-splat-character]]: both gaussian-splat
