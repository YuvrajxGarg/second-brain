---
title: SYSTMS-Pose face rig
type: tool
topic: video-editing
tags: [comfyui, video-generation, open-source, to-try]
kind: tool
why: drive any face in AI video from music, keyposes or procedural FX inside ComfyUI
kit: [vfx, motion]
source: https://x.com/thesystms/status/2129994680498790745
added: 2026-12-08
status: unread
---

## Summary
SYSTMS-Pose is an open-source ComfyUI node pack from SYSTMS that turns Sapiens2 face landmarks into a full facial rig with 3D head motion, so a face can be driven by music, keyposes or procedural FX. The pose pass feeds straight into Wan 2.2 (Fun VACE), LTX 2.5 or Minimax H3 to render the final video. The repo ships 6 example workflows: https://github.com/systms-ai/ComfyUI-SYSTMS-Pose

![frame](./systms-pose-comfyui-face-rig.jpg)

Frame from the demo video: a 3x3 grid. Left column is the coloured landmark rig on black (white dots for brows and nose line, cyan and yellow ear outlines, green nose, red and cyan lips), middle column overlays it on three generated heads (a freckled man with a buzz cut, a pink-haired freckled man, a woman with curly pink hair) on a teal background, and the right column is the final render with the faces winking, frowning and shouting in sync with the rig.

## Raw
https://x.com/thesystms/status/2129994680498790745?a=eX0rsk2R8i-Kor1ek8I&s=20

## Notes
- [[4dgs-single-video-test]]: also a ComfyUI workflow for AI video
- [[cascadeur-2026-3-release]]: another way to drive a facial rig, in 3D
- [[ltx-ai-compositing-api]]: LTX is one of the video models it feeds
