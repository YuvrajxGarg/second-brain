---
title: 3D character pipeline
about: getting from a concept image to a rigged, dressed, animated game character, mostly with AI and Blender
match: [3d-character, rigging, cloth-sim]
added: 2026-12-08
synthesized: 2026-12-08
---

## Overview

The saved workflows share one shape: **generate, clean, rig, dress, animate, export**. An image
model or Tripo makes the first mesh, an agent (Claude Code, or Gemini through an MCP) drives
Blender's free tools for retopology, weights and bones, and cloth and mocap tools finish it
([[tripo-to-game-ready-character]], [[hollow-warden-blender-repos]],
[[gemini-tripo-character-pipeline]]). Research models are closing the dressing step: one photo
to separate, refittable, sim-ready garments ([[terzi-photo-to-garments]],
[[omnifabric-garment-to-3d]]).

## Key points

- **Generate:** Tripo from concept art (often three views), then cut it down: 395k to 80k
  triangles with a 2048 px normal map ([[hollow-warden-blender-repos]]), or wrap a known
  game topology over a 10M-triangle sculpt ([[tripo-to-game-ready-character]]). Whole lineups in
  one style are possible when the agent drives the generator ([[gemini-tripo-character-pipeline]]).
- **Build from code:** no bought assets at all, a MakeHuman body with fitted armour and 74 bones
  written in Python by Claude ([[claude-blender-samurai-build]]); the same with a Blender MCP and
  an 8-step workflow, where a scarf gets its own bone chain ([[blender-mcp-storybook-hero-workflow]]).
- **Rig and weights:** copy weights from the nearest body points so armour follows
  ([[claude-blender-samurai-build]]); loose outfits need a weight transfer that respects
  distance and connectivity ([[smart-outfit-weights-addon]]). Two-bone IK for limbs, FK for
  fingers ([[procedural-arm-rig-demo]]).
- **Dress:** drape with a free cloth sim driven by the agent ([[ac9-cloth-sim-agent]]); photo to
  garments ([[terzi-photo-to-garments]], [[omnifabric-garment-to-3d]]); real-time neural cloth on
  small hardware ([[nedo-neural-cloth-solver]]).
- **Animate:** retarget mocap across very different proportions with FK and root fixes
  ([[toyxyz-blender-retargeter]]), physics-assisted keys and text-to-motion
  ([[cascadeur-2026-3-release]]), lip sync from a voice file ([[mhfrt-lip-sync-addon]]); in engine,
  foot IK and IK-only first-person hands ([[godot-foot-ik-als]], [[unity-bodycam-ik-hands]]).
- **Unreal route:** MetaHumans from photos, agent-driven ([[metahuman-maker-agent-addon]]);
  Epic's free stylized MetaHuman and MCP tutorials ([[unreal-november-learning]]).
- **Look target** for his own game: stylised cartoon 3D in an everyday Indian street
  ([[sharma-sweets-3d-shopfront]]).

## Open questions

- None of these has been run end to end on one of his own characters yet. Which pipeline
  (Tripo + Claude cleanup, or code-built like the samurai) fits the Munde look best?

<!-- GENERATED:START (scripts/concepts.py rewrites this block) -->
## Notes in this concept

_23 notes. Members: notes tagged #3d-character, #rigging, #cloth-sim._

### Techniques and advice

- [[tripo-to-game-ready-character]] Tripo game-ready character: a pro workflow from one concept image to a game-ready Unreal character, with Claude doing the retopology wrap
- [[godot-foot-ik-als]] Godot foot IK: feet that plant on slopes and steps in Godot, for a 3D character controller
- [[gemini-tripo-character-pipeline]] Gemini Tripo characters: an AI pipeline that turns out a whole lineup of styled 3D game characters, with Gemini driving the Tripo MCP
- [[ac9-cloth-sim-agent]] AC9 Cloth Sim agent: Claude running a Blender cloth sim to dress an AI-generated character, using the free AC9 Cloth Sim addon
- [[unreal-november-learning]] Unreal November tutorials: free Epic tutorials on stylized MetaHumans, hooking an AI agent into Unreal over MCP, and parkour with Mover
- [[tiny-3d-exercise-animations]] Tiny 3D exercise animations: ship animated 3D figures in an app at 1-3 KB each by storing only motion data and rendering at runtime
- [[hollow-warden-blender-repos]] Hollow Warden Blender repos: Claude Code driving free Blender tools to rig, texture, light and export a game character, plus a list of 13 G…
- [[claude-blender-samurai-build]] Claude Blender samurai: Claude building a fully rigged 3D character in Blender with only Python and free repos, plus a list of 10 Blen…
- [[unity-bodycam-ik-hands]] Unity bodycam hands: tips for hand animation in a first person view in Unity
- [[blender-mcp-storybook-hero-workflow]] Blender storybook hero: repeatable Blender MCP character workflow for my games

### Tools

- [[human-generator-blender-addon]] Human Generator addon: realistic custom humans in Blender in seconds instead of days
- [[gameable-splat-character]] Gameable splat character: photoreal talking characters running in the browser, from a single image
- [[smart-outfit-weights-addon]] Smart Outfit Weights: weight transfer for baggy outfits without the weights bleeding onto the other leg or arm
- [[nedo-neural-cloth-solver]] NeDO physics solver: a tiny neural solver for cloth, soft bodies and fracture that runs in real time on a laptop or phone
- [[mhfrt-lip-sync-addon]] MHFRT lip sync addon: automatic lip sync from a voice file for talking characters in Blender
- [[terzi-photo-to-garments]] TERZI garment model: one photo becomes separate 3D garments that refit to any body size, for dressing 3D characters
- [[omnifabric-garment-to-3d]] OmniFabric garment model: one photo of clothing becomes a simulation-ready textured 3D garment, for dressing 3D characters
- [[cascadeur-2026-3-release]] Cascadeur 2026.3 update: Cascadeur's big 2026.3 update with AI motion tools and an MCP, worth trying for character animation
- [[metahuman-maker-agent-addon]] MetaHuman Maker addon: give the repo to an agent and talk to it to make AAA MetaHumans for Unreal and web
- [[toyxyz-blender-retargeter]] Toyxyz retarget add-on: cool plugin, and also cool way to retarget motion between characters with different body proportions; also a v…

### Libraries and assets

- [[proteus-clothed-human-dataset]] Proteus human dataset: 150K clothed, textured 3D people on one shared body model, for 3D character and mocap work
- [[procedural-arm-rig-demo]] Procedural arm rig: open-source rigged arm to reuse in my games

### References

- [[sharma-sweets-3d-shopfront]] Sharma Sweets 3D style: Art style reference for Tukaram Munde game

<!-- GENERATED:END -->
