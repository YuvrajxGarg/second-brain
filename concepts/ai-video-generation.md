---
title: AI video generation
about: making and fixing video with AI models, from prompting and relighting to upscaling and compositing
match: [video-generation]
added: 2026-12-08
synthesized: 2026-12-08
---

## Overview

Two tracks run side by side. One is generating shots: prompt like a cinematographer
([[lens-focal-length-guide]]), drive faces and bodies with open models in ComfyUI
([[systms-pose-comfyui-face-rig]], [[viggle-remake-open-model]]), and aim for a look like
[[impossible-weapon-knight-animation]]. The other is post: AI that relights, composites and
upscales real footage ([[fiatlux-video-relighting]], [[ltx-ai-compositing-api]],
[[relayvsr-video-upscaler]]), which is where it meets the editing work. Code-rendered video is a
third route, where the tool matters as much as the prompt ([[claude-video-tools-compared]],
[[raea-render-engine]]). His own studio apps sit on top of all of it ([[revolio-labs-app]]).

## Key points

- **Name the lens, not the shot size.** "Close-up" means little to a video model; a focal
  length does ([[lens-focal-length-guide]]).
- **Open weights are good enough to build on:** recasting characters across cuts
  ([[viggle-remake-open-model]]), music-driven face rigs into Wan or LTX
  ([[systms-pose-comfyui-face-rig]]), 2x video upscaling inside ComfyUI ([[relayvsr-video-upscaler]]).
- **AI as a VFX pass on real footage:** relight after the shoot from a 3D proxy
  ([[fiatlux-video-relighting]]); place and track an element, then let the model match light,
  shadows and reflections ([[ltx-ai-compositing-api]]).
- **Code-made video:** the same scene through four tools looks like a film or like slides
  depending on the renderer ([[claude-video-tools-compared]]); agents writing React for video
  and rendering locally avoid per-render fees ([[raea-render-engine]]).
- **His own studio:** one app for image, video and workflows with an MCP server
  ([[revolio-labs-app]]), rebuilt from [[revolio-studio-v1]].

## Open questions

- Which of these could become a step in the Revolio Labs app rather than a separate tool?

<!-- GENERATED:START (scripts/concepts.py rewrites this block) -->
## Notes in this concept

_11 notes. Members: notes tagged #video-generation._

### Built

- [[revolio-studio-v1]] Revolio Studio v1: the first try at one AI studio for image, video and 3D generation; rebuilt as the Revolio Labs app
- [[revolio-labs-app]] Revolio Labs app: one studio for AI image, video and games, so the team and anyone else can create from a single place

### Techniques and advice

- [[claude-video-tools-compared]] Claude video tools compared: why some Claude-made videos look like an animated film and others like a PPT; picking the right tool matters a…
- [[lens-focal-length-guide]] Lens focal length guide: cinematography lens guide for prompting AI video (no comment given)

### Tools

- [[systms-pose-comfyui-face-rig]] SYSTMS-Pose face rig: drive any face in AI video from music, keyposes or procedural FX inside ComfyUI
- [[ltx-ai-compositing-api]] LTX compositing API: AI compositing that matches a placed element to the plate's light, colour, shadows and reflections
- [[fiatlux-video-relighting]] FiatLux video relighting: relight footage after the shoot by placing and animating lights on a 3D proxy of the scene
- [[raea-render-engine]] Raea render engine: AI agents write the code and it renders videos, motion graphics, 3D and games on your own Mac
- [[viggle-remake-open-model]] Viggle Remake model: Viggle AI's open weights to recast anybody in a video
- [[relayvsr-video-upscaler]] RelayVSR video upscaler: open weight video upscaler available in ComfyUI

### References

- [[impossible-weapon-knight-animation]] Impossible Weapon animation: Brilliant art style for animations

<!-- GENERATED:END -->
