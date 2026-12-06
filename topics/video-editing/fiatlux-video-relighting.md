---
title: FiatLux video relighting
type: link
topic: video-editing
tags: [vfx, video-generation, research, cinematography]
kind: tool
why: relight footage after the shoot by placing and animating lights on a 3D proxy of the scene
style: [hard window-blind light streaks, warm golden hour on a white kitchen]
kit: [vfx, grade]
source: https://jasongzy.github.io/FiatLux/
added: 2026-12-02
status: unread
---

## Summary
![screenshot](./fiatlux-video-relighting.jpg)

FiatLux is a Tencent research method that relights existing video: you place and animate lights on a 3D proxy of the scene, a real-time preview of that lighting drives a video model, and it adds, removes or replaces light in the real footage. The demo frame shows a flat-lit kitchen shot of two people (top left), the orange light-pass preview of window-blind streaks on the proxy (bottom left), and the result on the right with warm golden slatted sunlight across the cabinets, fridge and both actors. Paper only for now, no code or weights.

## Raw
https://x.com/machinedelusion/status/2127970259457954232?a=IbuiW0sAAqNsBR4mhbY&s=46

## Notes
- Post (@Machinedelusion): "FiatLux from Tencent relights existing video by letting you place and animate lights on a 3D proxy of the scene. A real-time preview drives a video model that adds, removes or replaces the light. Paper only for now." https://jasongzy.github.io/FiatLux/
- [[ladybug-vfx-app]]: another AI VFX pass on real footage
- [[depth-lens-emulation-app]]: same idea of fixing the look after capture from a 3D/depth read of the scene
- [[ltx-ai-compositing-api]]: AI tools for matching light in footage
