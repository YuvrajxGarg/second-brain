---
title: Blender MCP vs CLI
type: video
topic: ai
tags: [blender, claude-code, mcp, prompting, 3d-art]
kind: technique
why: Claude building a full 3D scene in Blender two ways (MCP vs CLI with bpy scripts), with the full prompt to reuse
style: [rusted hippie van in fog, two-tone cream and red-orange paint, muddy wasteland with puddles, hazy warm backlight]
kit: [3d]
source: https://x.com/maxt3chno/status/2129227914772185431
added: 2026-12-06
status: unread
---

## Summary
Max (@maxt3chno) gave Claude (Opus 5.5, x-high effort) the same reference image and prompt twice: once driving Blender through the Blender MCP, once with no MCP, writing Python (bpy) scripts and running them via the Blender command line. Both built an abandoned, rusted 1960s hippie microbus in a foggy muddy wasteland as an Eevee viewport loop; MCP took 1h 22m, CLI 1h 34m, each about 2% of a Max plan, with similar quality. The catch: the MCP locks one Blender window, while the CLI route can run several models in parallel.

![MCP vs CLI side by side](./blender-mcp-vs-cli.jpg)

Side-by-side Blender viewports: left labelled "MCP: Opus 5.5 X-HIGH 1h 22m 2%", right "CLI: Opus 5.5 X-HIGH 1h 34m 2%". Both show a cream and red-orange van with a peace sign on the nose and side, a roof rack with crate and tarp, dry grass tufts, puddles and thick fog.

![Reference image](./blender-mcp-vs-cli-reference.jpg)

The reference image: a heavily rusted split-window microbus with faded rainbow swoosh, flowers and a big peace sign, vines on the roof rack, a water tower and a ruined concrete frame in the fog behind.

## Raw
https://x.com/maxt3chno/status/2129227914772185431?a=L7_uXCsLwb-nkWPu7sk&s=46

## Notes
Post text: "Blender MCP vs Blender CLI... can you even tell the difference?? same executor -> Opus 5.5 X-HIGH, 3D hippie van: left: 1h 22m, 2% Max plan; right: 1h 34m, 2% Max plan. catch: MCP locks 1 window, CLI runs models in parallel. similar quality, 11m gap is just variance."

The full CLI prompt is in his reply: https://x.com/maxt3chno/status/2129228446995828746. Its shape is worth copying for any agent 3D build:
- **How to work**: no MCP, find the Blender executable, one stage = one bpy script that opens, works and saves one .blend; Eevee from the first script, Cycles only for one-time bakes; no external assets; perf budget (~400k tris, one sun, no volumetrics).
- **Form**: real-world dimensions and a part-by-part description of the object.
- **Paint and decals**: each decal on its own projector, clamped so it never tiles; decals composited before wear, motifs stay 70%+ intact.
- **Wear (top priority)**: 8 layers bottom up (bare steel, rust, primer, faded paint, rust streaks, dust, grime, mud) driven by baked curvature/AO plus multi-scale noise, then baked to 4K/2K maps.
- **Scene**: muddy ground, puddles with a plane probe, low warm backlight sun, fake distance fog in one shared node group, background silhouettes.
- **Loop**: seamless 240 frames at 24 fps using only periodic motion (whole sine cycles, 4D circular noise).
- **Workflow**: after each stage render a small Eevee preview from a set angle, compare with the reference and fix; finish with a viewport screenshot.

- [[claude-blender-samurai-build]]: also Claude driving Blender with Python scripts only
- [[escapement-blender-short-film]]: Claude plus Blender making a full 3D piece
