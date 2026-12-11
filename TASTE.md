# Taste profile

What Yuvraj likes, distilled from everything he has saved. Any AI helping him should
read this first and lean toward it: match the look, reach for the libraries and tools
he already saved, and build on his own ideas. The part above the generated block is
curated by Claude and updated whenever a new entry shifts the picture; the evidence
below is rebuilt from the notes on every filing.

_Last curated: 2026-12-08, from 186 notes (added quiet museum-catalogue sites, agent UIs with pixel status, game feel and impact frames, AI-to-3D character pipelines, agent reliability)._

## Who he is

- Video editor and builder at **Revolio Media**, a creative studio in Mumbai (see
  Revolio Media studio). Makes launch films, motion and effects, and also builds the
  studio's internal tools (ledger, SSD desk, Saturday-off tracker, website).
- Builds **Revolio Labs**, Revolio's experiments arm: an AI creative studio app, a
  cozy 3D diorama site, many small games. Wants an in-browser VFX feature like Ladybug.
- Ships desktop tools under **PXLVZN**: an editor's utility hub, CanvasFlow, Vinyl for
  Windows (paid), pxlengine (Rust/Vulkan ray tracer).
- Has shipped a lot: about 40 projects in [catalog/projects.md](catalog/projects.md).
  Most are browser games (PEAKD, SLANGDAQ, Punchline, Sixer, Bonk Court, Rohit Learns
  Ball, Munde Mode) and tools for editors. Build on these before starting fresh.
- **Agent-native**: Claude Code and MCP (wrote Social Reader and this brain's server),
  building **VZN**, an agent workspace with crew personas (VZN to-dos). Prefers tools
  with an MCP, CLI or skill. Wants agents reliable through code checks and short rules,
  not long rule files (Agent determinism techniques, AGENTS.md eval trim).

## Visual taste

- **Chunky, flat pixel art** with a tight two or three colour palette (orange, blue,
  periwinkle), pixel cursors and UI bits (Captcha launch film); procedural pixel scenes
  (Procedural pixel snow scene, Pixelcore pixel skill).
- **Pixel art in 3D**: small floating one-hue dioramas on black that stay crisp while
  the camera orbits (Pixel-art gaussian splats), and sprites turned to any angle by
  stacking slices (Sprite stacking technique).
- **Agent and dev-tool UI with pixel status**: dark rounded cards, dot-matrix progress
  bars, pixel-grid status glyphs and pixel mascots, monospace logs, tiny live charts
  (Agent issue stack, Agentic toasts UI, Deployment deck cards, Agent test visualiser,
  Claptrap agent app). Rainbow dither waves for state changes (Dither waves UI) and a
  glowing liquid-glass orb in a dark pill nav for Labs (Glowing orb nav).
- **Polished dark utility UI and dashboards**: compact dark cards, dot-matrix data viz,
  plain-language copy (Storage scanner UI, Sleep alarm UI); serif headings over mono
  stats (Strawhat homelab dashboard, Tessera dashboard UI).
- **Textured, painterly illustration**: loose oil-pastel brushwork in warm sky blue,
  orange, ochre, olive and peach, on calm off-white layouts with a bold grotesk
  wordmark and serif copy (Second brand identity); torn-paper cards (Blooming flowers
  site); painterly shading in 3D (Blender painterly leaf shader).
- **Bold product-launch motion**: big type, UI mockups animating, glowing cards,
  playful mascots, fast cuts. Also deadpan joke ads (GitHub CD-ROM ad).
- **Clean stylised 3D**: low-poly or simple stylised models, readable top-down
  cameras, dark neutral floors with chunky coloured props, minimal HUDs
  (Lastmaglab shooter, Polyfork kits); low-poly low-res on purpose (Quorum Godot
  devlog); pop-up papercraft dioramas (Papercraft agent skill).
- **Stylised cartoon 3D, desi setting**: caricature Indian characters, street shopfronts
  in bottle green and marigold (Sharma Sweets 3D style, for his Tukaram Munde game).
- **Anime game feel**: impact frames with inverted flashes, speed lines and ink bursts
  (Impact Frames asset, Procedural impact frame); toon outlines, hard cel shadows and
  bright patterns (Shopify skate game).
- **Painterly 3D animation** (Impossible Weapon animation), **wobbly ink line art from
  mocap** (Line art mocap workflow), **glyph-grid data viz** (Neural network data viz).
- **Quiet museum-catalogue sites**: bare white pages, a giant soft serif wordmark, objects
  centred on pale square tiles, hairline-ruled filter bars and label/value ledgers, almost
  no motion (Artefakkita archive site).
- **Image effects as a look**: halftone, ASCII, dither, glitch, glow (Ladybug).
- **His own shipped looks**: near-black UI with one lime or yellow accent and hairline
  strokes (PXLVZN, Revolio Labs, Punchline); cream-paper editorial (PEAKD); stock-ticker
  type (SLANGDAQ); film grain (Meter Down); cozy golden-hour dioramas (Munde Mode).
- Photoreal shows up only as tools (MetaHumans, relighting, compositing), never as a
  look he collects. Not saved: corporate stock, generic SaaS gradients.

## Games he likes

- Casual, free **browser games** with one clear hook, often **cricket**: daily
  Wordle-style guessing (Cricle), simulated chases (500-0), country face-offs.
- Daily challenge loops, shareable results, light humour.
- **Game feel and craft**: hits that land (impact frames, blood flipbooks), planted
  feet (Godot foot IK), small fast builds that run on phones (Shopify skate game).
- What he makes himself: **Indian, desi and Mumbai humour** (Munde Mode, Meter Down,
  SLANGDAQ, Sunny Sultan parody), cricket (Sixer, Rohit Learns Ball), party and
  social games (Punchline, Wedding co-op), and small music or stage toys (TV Stack,
  Runaway Light Rig).

## Stack and sources he reaches for

- **UI:** React with an open-source design system (Astryx); draggable stickers for
  personality (Stick It Up stickers). For AI-made UI, apply the anti-slop rules (AI
  slop design rules, Unslop UI skill).
- **Web apps he ships:** Next.js + TypeScript on Vercel, Tailwind, Supabase or
  Postgres/Prisma; plain HTML and vanilla JS for quick sites and concepts. Web motion:
  Anime.js v5 editor. Check apps against Vibe-coded app security.
- **Games:** three.js (most of his shipped games), Vite, Unity WebGL, Godot, Blender
  driven by agents (MCP or CLI with bpy, see Blender MCP vs CLI), Mixamo rigs, GLSL
  Studies shaders, agent skills that make game art (Pixelcore, Papercraft, Sprite
  stacking, AnyVFX).
- **3D characters with agents:** image to rigged game character (Tripo game-ready
  character, Claude Blender samurai), then Cascadeur, cloth (AC9 Cloth Sim agent) and
  lip sync (MHFRT lip sync addon).
- **AI video for edits:** ComfyUI (RelayVSR, SYSTMS-Pose), FiatLux relighting, LTX
  compositing API, OmniVoice voice cloning, Claude video edit.
- **Desktop apps:** Python (PyInstaller), SwiftUI and Electron, C#/WPF, Rust with
  Vulkan for pxlengine.
- **Assets:** Polyfork kits (MCP), Pixel sprite search, Patch, Proteus human dataset.
  Free or Creative Commons with clear licences.
- **Agent setup:** one set of rules, skills and MCPs across Claude, Codex and Cursor
  (Agent config sync).
- **Mobile apps:** native Swift, no accounts, no cloud, when building solo.
- **Growth:** organic short-form video (TikTok slideshows), hook testing, paywall
  experiments.

## How to use this when helping him

- Designing anything visual: default to the looks above and say which reference you
  drew from. For agent or dev-tool UI, start from the pixel-status cards. Ask before
  going photoreal or corporate.
- Building UI or games: start from the saved libraries in
  [catalog/libraries.md](catalog/libraries.md) and the skills he saved before
  suggesting new ones.
- Making agents reliable: push rules into code checks, keep rules files short.
- Use his own words in each note's `why` and `## Raw` as the strongest signal.

<!-- GENERATED:START (scripts/build_index.py rewrites this block) -->

## Evidence (generated)

_From 195 entries, 101 with style notes. Rebuilt on every filing._

### What he saves, by kind

- `library`: 8
- `asset-source`: 5
- `style-ref`: 22
- `website-ref`: 7
- `game-ref`: 4
- `tool`: 37
- `technique`: 46
- `advice`: 10
- `idea`: 3
- `thought`: 3
- `todo`: 6
- `org`: 3
- `project`: 41

### Top tags

#own-project (42), #agents (37), #inspiration (33), #open-source (33), #to-try (33), #claude (24), #ui (22), #reference (21), #visual-design (20), #desktop-app (18), #3d-character (17), #mcp (17), #blender (16), #browser-game (15), #vfx (15), #workflow (13), #pxlvzn (12), #threejs (12), #video-generation (11), #claude-code (10)

### Style notes and where they come from

- **film grain** ×3: [Runaway Light Rig](topics/gamedev/runaway-light-rig.md), [NPCs on Strike](topics/gamedev/npcs-on-strike-concept.md), [Idea Archive site](topics/revolio/idea-archive-site.md)
- **black and yellow** ×2: [Revolio Labs app](topics/revolio/revolio-labs-app.md), [Revolio Labs](topics/revolio/revolio-labs.md)
- **dark minimal ui** ×2: [UIArc multi-agent run](topics/design/uiarc-multi-agent-run.md), [Sleep alarm UI](topics/design/sleep-alarm-ui.md)
- **dark teal and paper** ×2: [NPCs on Strike](topics/gamedev/npcs-on-strike-concept.md), [Meter Down concept](topics/gamedev/meter-down-concept.md)
- **light and dark themes** ×2: [Prompt history UI](topics/design/prompt-history-branch-ui.md), [Agent issue stack](topics/design/agent-issue-stack-component.md)
- **near-black surfaces** ×2: [PXLVZN label](topics/tech/pxlvzn-label.md), [PXL app hub](topics/tech/pxl-app-hub.md)
- **pixel art** ×2: [Rohit Learns Ball](topics/revolio/rohit-learns-ball.md), [Pixel sprite search](topics/gamedev/pixel-search-sprite-database.md)
- **r mark with animated eyes** ×2: [Revolio Labs app](topics/revolio/revolio-labs-app.md), [Revolio Labs](topics/revolio/revolio-labs.md)
- **red accent** ×2: [TV Stack toy](topics/gamedev/tv-stack-music-toy.md), [NPCs on Strike](topics/gamedev/npcs-on-strike-concept.md)
- **single lime accent** ×2: [PXLVZN label](topics/tech/pxlvzn-label.md), [PXL app hub](topics/tech/pxl-app-hub.md)
- **split screen code panel and blender viewport** ×2: [Hollow Warden Blender repos](topics/animation/hollow-warden-blender-repos.md), [Claude Blender samurai](topics/animation/claude-blender-samurai-build.md)
- **16-bit snes pixel art**: [Sprite and sound prompt](topics/gamedev/sprite-sheet-spectrogram-prompt.md)
- **3d extruded towers**: [Flat Finder map](topics/design/flat-finder-map.md)
- **3d vinyl peel on hover**: [Stick It Up stickers](topics/design/stick-it-up-stickers.md)
- **3x3 sprite sheet grid**: [Sprite and sound prompt](topics/gamedev/sprite-sheet-spectrogram-prompt.md)
- **acid green on near-black**: [Idea Archive site](topics/revolio/idea-archive-site.md)
- **airy off-white layouts**: [Second brand identity](topics/design/ayush-soni-visual-design-post.md)
- **amber and teal practical lights**: [Quorum Godot devlog](topics/gamedev/quorum-godot-devlog.md)
- **animated snowfall**: [Claude Code reactive theme](topics/ai/claude-code-reactive-theme.md)
- **anime impact frame flash**: [Procedural impact frame](topics/gamedev/procedural-impact-frame-vfx.md)
- **anime impact frames**: [Impact Frames asset](topics/gamedev/impact-frames-ue5-asset.md)
- **anton display type**: [Runaway Light Rig](topics/gamedev/runaway-light-rig.md)
- **archive photos with red string**: [Cinematic film skill](topics/video-editing/cinematic-film-skill.md)
- **ascii**: [Ladybug VFX app](topics/video-editing/ladybug-vfx-app.md)
- **beak-nosed stick characters**: [Line art mocap workflow](topics/animation/line-art-mocap-workflow.md)
- **big serif wordmark**: [Artefakkita archive site](topics/design/artefakkita-archive-site.md)
- **big uppercase heading**: [People of Bengaluru](topics/design/people-of-bengaluru-site.md)
- **big-head proportions**: [Blender storybook hero](topics/animation/blender-mcp-storybook-hero-workflow.md)
- **black and white inverted flash**: [Impact Frames asset](topics/gamedev/impact-frames-ue5-asset.md)
- **black minimal landing page**: [TapMac trackpad app](topics/design/tapmac-trackpad-app.md)
- **black stage**: [TV Stack toy](topics/gamedev/tv-stack-music-toy.md)
- **blocky segmented mannequins**: [Toyxyz retarget add-on](topics/animation/toyxyz-blender-retargeter.md)
- **blue off-shoulder sweatshirt**: [AC9 Cloth Sim agent](topics/gamedev/ac9-cloth-sim-agent.md)
- **blue primary button**: [DIT offload checker](topics/video-editing/dit-offload-checker-idea.md)
- **bodycam first person view**: [Unity bodycam hands](topics/animation/unity-bodycam-ik-hands.md)
- **bold display type**: [Punchline party game](topics/gamedev/punchline-party-game.md)
- **bold headlines with italic emphasis**: [TapMac trackpad app](topics/design/tapmac-trackpad-app.md)
- **bold orange focal length type**: [Lens focal length guide](topics/ai/lens-focal-length-guide.md)
- **bold red and blue colour pops**: [Impossible Weapon animation](topics/animation/impossible-weapon-knight-animation.md)
- **bold type**: [Ace Of Frames reel](topics/video-editing/ace-of-frames-reel.md)
- **bottle green and marigold yellow**: [Sharma Sweets 3D style](topics/gamedev/sharma-sweets-3d-shopfront.md)
- **bright multicolour on charcoal**: [Neural network data viz](topics/design/neural-network-data-viz.md)
- **bright sunny skatepark palette**: [Shopify skate game](topics/gamedev/shopify-bfcm-skate-game.md)
- **brown ramp**: [Godot foot IK](topics/gamedev/godot-foot-ik-als.md)
- **card grid of page previews**: [Easel artifacts app](topics/ai/easel-artifacts-app.md)
- **caricature character big head**: [Sharma Sweets 3D style](topics/gamedev/sharma-sweets-3d-shopfront.md)
- **caricature indian characters**: [Munde Mode game](topics/revolio/munde-mode-game.md)
- **centred white logo overlay**: [GitHub CD-ROM ad](topics/business/github-cd-rom-ad.md)
- **checkerboard and zigzag patterns**: [Shopify skate game](topics/gamedev/shopify-bfcm-skate-game.md)
- **checkerboard test floor**: [Procedural impact frame](topics/gamedev/procedural-impact-frame-vfx.md)
- **chromatic aberration glitch**: [Dither waves UI](topics/design/dither-waves-card-transition.md)
- **chrome emblems**: [Stick It Up stickers](topics/design/stick-it-up-stickers.md)
- **chunky armoured knights**: [Impossible Weapon animation](topics/animation/impossible-weapon-knight-animation.md)
- **chunky flat pixel art**: [Captcha launch film](topics/design/captcha-launch-film.md)
- **chunky grey mannequin with blue weights**: [Tiny 3D exercise animations](topics/tech/tiny-3d-exercise-animations.md)
- **chunky pixel art cars**: [Sprite stacking technique](topics/gamedev/sprite-stacking-pixel-art.md)
- **chunky pixel art tanks and props**: [Sprite stacking skill](topics/gamedev/sprite-stacking-canvas-skill.md)
- **chunky props**: [Lastmaglab shooter style](topics/gamedev/lastmaglab-top-down-shooter.md)
- **chunky skeuomorphic panel**: [Transition plugin idea](topics/video-editing/transition-plugin-idea.md)
- **chunky stylised characters**: [Shopify skate game](topics/gamedev/shopify-bfcm-skate-game.md)
- **cinematic letterbox grade**: [Escapement Blender film](topics/ai/escapement-blender-short-film.md)
- **clean light card ui**: [Daily habits card](topics/design/daily-habits-card-ui.md)
- **clean sans type**: [Revolio Labs](topics/revolio/revolio-labs.md)
- **clean stylised 3d**: [Lastmaglab shooter style](topics/gamedev/lastmaglab-top-down-shooter.md)
- **clean white studio**: [NeDO physics solver](topics/gamedev/nedo-neural-cloth-solver.md)
- **clean white studio backdrop**: [Gameable splat character](topics/gamedev/gameable-splat-character.md)
- **cold teal grade**: [GitHub CD-ROM ad](topics/business/github-cd-rom-ad.md)
- **colour per build stage**: [Deployment deck cards](topics/design/deployment-deck-cards.md)
- **colour-coded categories**: [Storage scanner UI](topics/design/storage-scanner-ui.md)
- **colour-coded keyframe tracks**: [Anime.js v5 editor](topics/animation/animejs-v5-animation-editor.md)
- **colour-coded task dots**: [UIArc multi-agent run](topics/design/uiarc-multi-agent-run.md)
- **comedy club poster**: [Punchline party game](topics/gamedev/punchline-party-game.md)
- **compact prompt rows**: [Prompt history UI](topics/design/prompt-history-branch-ui.md)
- **condensed ink serif**: [PEAKD game](topics/revolio/peakd-game.md)
- **contact sheet of yaw angles**: [4DGS video test](topics/video-editing/4dgs-single-video-test.md)
- **cork evidence wall**: [Cinematic film skill](topics/video-editing/cinematic-film-skill.md)
- **cozy 3d desk diorama**: [Revolio Labs site](topics/revolio/revolio-labs-site.md)
- **cozy winter night scene**: [Claude Code reactive theme](topics/ai/claude-code-reactive-theme.md)
- **cozy winter vignette**: [Procedural pixel snow scene](topics/gamedev/procedural-pixel-snow-scene.md)
- **cream paper card with torn edges**: [Blooming flowers site](topics/animation/mohamed-siddique-flower-site.md)
- **cream paper cards on yellow grid paper**: [Line art mocap workflow](topics/animation/line-art-mocap-workflow.md)
- **cream paper editorial**: [PEAKD game](topics/revolio/peakd-game.md)
- **dark card ui**: [Agent test visualiser](topics/design/agent-test-run-visualiser.md)
- **dark compact utility card**: [Storage scanner UI](topics/design/storage-scanner-ui.md)
- **dark grey blender viewport grid**: [Toyxyz retarget add-on](topics/animation/toyxyz-blender-retargeter.md)
- **dark ios cards**: [Tiny 3D exercise animations](topics/tech/tiny-3d-exercise-animations.md)
- **dark lineup stage**: [Gemini Tripo characters](topics/gamedev/gemini-tripo-character-pipeline.md)
- **dark macro clockwork**: [Escapement Blender film](topics/ai/escapement-blender-short-film.md)
- **dark menu bar popover**: [DIT offload checker](topics/video-editing/dit-offload-checker-idea.md)
- **dark minimal camera ui with orange accents**: [Depth lens emulation app](topics/tech/depth-lens-emulation-app.md)
- **dark minimal chat ui**: [Claptrap agent app](topics/ai/claptrap-agent-app.md)
- **dark minimal dashboard**: [Strawhat homelab dashboard](topics/design/strawhat-homelab-dashboard.md)
- **dark minimal desktop ui**: [Yoji agent workspace](topics/design/yoji-agentic-workspace.md)
- **dark minimal sidebar**: [Easel artifacts app](topics/ai/easel-artifacts-app.md)
- **dark night map**: [Flat Finder map](topics/design/flat-finder-map.md)
- **dark nle-style timeline**: [Anime.js v5 editor](topics/animation/animejs-v5-animation-editor.md)
- **dark pill nav bar**: [Glowing orb nav](topics/revolio/glowing-orb-nav-bar.md)
- **dark rounded cards**: [Dither waves UI](topics/design/dither-waves-card-transition.md)
- **dark sci-fi floor**: [AnyVFX shader skill](topics/gamedev/anyvfx-shader-skill.md)
- **dark slate grid floor**: [Lastmaglab shooter style](topics/gamedev/lastmaglab-top-down-shooter.md)
- **dark slate theme**: [People of Bengaluru](topics/design/people-of-bengaluru-site.md)
- **dark teal stage**: [Hollow Warden Blender repos](topics/animation/hollow-warden-blender-repos.md)
- **dark three-column dashboard**: [Tessera dashboard UI](topics/design/tessera-dark-dashboard-ui.md)
- **dark ui with bold white headline**: [Tabworthy site directory](topics/tech/tabworthy-site-directory.md)
- **dark ui with orange step numbers**: [Claude Blender samurai](topics/animation/claude-blender-samurai-build.md)
- **deadpan copy**: [GitHub CD-ROM ad](topics/business/github-cd-rom-ad.md)
- **dense dots squares and crosses**: [Neural network data viz](topics/design/neural-network-data-viz.md)
- **desi street shopfront**: [Sharma Sweets 3D style](topics/gamedev/sharma-sweets-3d-shopfront.md)
- **dither**: [Ladybug VFX app](topics/video-editing/ladybug-vfx-app.md)
- **dot-matrix data viz**: [Sleep alarm UI](topics/design/sleep-alarm-ui.md)
- **dot-matrix numerals**: [Dither waves UI](topics/design/dither-waves-card-transition.md)
- **dot-matrix pixel progress bar**: [Deployment deck cards](topics/design/deployment-deck-cards.md)
- **dusk orange canyon**: [Escapement Blender film](topics/ai/escapement-blender-short-film.md)
- **dystopian concert stage**: [Runaway Light Rig](topics/gamedev/runaway-light-rig.md)
- **expressive mascot**: [TapMac trackpad app](topics/design/tapmac-trackpad-app.md)
- **faint grid background**: [Glowing orb nav](topics/revolio/glowing-orb-nav-bar.md)
- **fake 3d from 2d slices**: [Sprite stacking technique](topics/gamedev/sprite-stacking-pixel-art.md)
- **fake 3d from stacked 2d slices**: [Sprite stacking skill](topics/gamedev/sprite-stacking-canvas-skill.md)
- **file chips with app icons**: [Prompt history UI](topics/design/prompt-history-branch-ui.md)
- **first-person interiors**: [Quorum Godot devlog](topics/gamedev/quorum-godot-devlog.md)
- **floating castle islands**: [GLSL Studies library](topics/gamedev/glsl-studies-shader-library.md)
- **floating islands on black**: [Pixel-art gaussian splats](topics/gamedev/pixel-art-gaussian-splats.md)
- **four-panel side-by-side comparison**: [Claude video tools compared](topics/video-editing/claude-video-tools-compared.md)
- **frosted glass chat panel**: [Claude Code reactive theme](topics/ai/claude-code-reactive-theme.md)
- **game ability vfx**: [AnyVFX shader skill](topics/gamedev/anyvfx-shader-skill.md)
- **georgia serif**: [Wedding co-op game](topics/gamedev/wedding-co-op-game.md)
- **ghostly pale cyan hooded wraith**: [Hollow Warden Blender repos](topics/animation/hollow-warden-blender-repos.md)
- **giant planet skies**: [Lens focal length guide](topics/ai/lens-focal-length-guide.md)
- **git-style branch lines**: [Prompt history UI](topics/design/prompt-history-branch-ui.md)
- **glass panel ui**: [TV Stack toy](topics/gamedev/tv-stack-music-toy.md)
- **glitch**: [Ladybug VFX app](topics/video-editing/ladybug-vfx-app.md)
- **glossy abstract 3d**: [ARC 3D art dataset](topics/design/arc-3d-art-dataset.md)
- **glossy red blood splashes**: [LiquiGen blood flipbooks](topics/gamedev/liquigen-blood-flipbooks.md)
- **gloved hands with pistol**: [Unity bodycam hands](topics/animation/unity-bodycam-ik-hands.md)
- **glowing cards**: [Ace Of Frames reel](topics/video-editing/ace-of-frames-reel.md)
- **glowing dot-matrix storage bar**: [Storage scanner UI](topics/design/storage-scanner-ui.md)
- **glowing energy rings**: [AnyVFX shader skill](topics/gamedev/anyvfx-shader-skill.md)
- **glowing furnace grilles**: [Gemini Tripo characters](topics/gamedev/gemini-tripo-character-pipeline.md)
- **glowing gold building clusters**: [Flat Finder map](topics/design/flat-finder-map.md)
- **glowing liquid glass orb**: [Glowing orb nav](topics/revolio/glowing-orb-nav-bar.md)
- **glowing particles**: [Pixel-art gaussian splats](topics/gamedev/pixel-art-gaussian-splats.md)
- **glowing windows and lanterns**: [Pixelcore pixel skill](topics/gamedev/pixelcore-pixel-skill.md)
- **glsl restyles of live footage**: [Video edit shaders](topics/video-editing/video-edit-shaders-skill.md)
- **glyph-grid data viz**: [Neural network data viz](topics/design/neural-network-data-viz.md)
- **golden hour window light**: [Revolio Labs site](topics/revolio/revolio-labs-site.md)
- **golden ornate sky palace**: [GLSL Studies library](topics/gamedev/glsl-studies-shader-library.md)
- **gradient profile banner**: [Tessera dashboard UI](topics/design/tessera-dark-dashboard-ui.md)
- **graffiti street court**: [Bonk Court game](topics/gamedev/bonk-court-game.md)
- **green and red on charcoal**: [Agent test visualiser](topics/design/agent-test-run-visualiser.md)
- **green checkmark accents**: [Daily habits card](topics/design/daily-habits-card-ui.md)
- **green screen studio capture**: [4DGS video test](topics/video-editing/4dgs-single-video-test.md)
- **grey clay mannequin**: [AC9 Cloth Sim agent](topics/gamedev/ac9-cloth-sim-agent.md)
- **grey grid test level**: [LiquiGen blood flipbooks](topics/gamedev/liquigen-blood-flipbooks.md)
- **grey prototype level**: [Godot foot IK](topics/gamedev/godot-foot-ik-als.md)
- **grid of category cards with counts**: [Tabworthy site directory](topics/tech/tabworthy-site-directory.md)
- **grimy sci-fi starship corridors**: [Quorum Godot devlog](topics/gamedev/quorum-godot-devlog.md)
- **gritty scarred skin detail**: [MetaHuman Maker addon](topics/gamedev/metahuman-maker-agent-addon.md)
- **grounded contact shadows**: [LTX compositing API](topics/video-editing/ltx-ai-compositing-api.md)
- **hairline ruled filters**: [Artefakkita archive site](topics/design/artefakkita-archive-site.md)
- **hairline strokes**: [PXLVZN label](topics/tech/pxlvzn-label.md)
- **halftone**: [Ladybug VFX app](topics/video-editing/ladybug-vfx-app.md)
- **halftone dither shadows**: [Sprite stacking skill](topics/gamedev/sprite-stacking-canvas-skill.md)
- **hand-drawn animation**: [AI tween harness](topics/animation/ai-tween-paint-harness.md)
- **hand-drawn flowers growing on a dot grid**: [Blooming flowers site](topics/animation/mohamed-siddique-flower-site.md)
- **hand-drawn grain**: [Claude video tools compared](topics/video-editing/claude-video-tools-compared.md)
- **hand-drawn pastel stickers**: [Stick It Up stickers](topics/design/stick-it-up-stickers.md)
- **hand-drawn toon outlines**: [Shopify skate game](topics/gamedev/shopify-bfcm-skate-game.md)
- **hand-painted 3d look**: [Blender painterly leaf shader](topics/gamedev/blender-painterly-leaf-shader.md)
- **hard cel shadows**: [Shopify skate game](topics/gamedev/shopify-bfcm-skate-game.md)
- **hard window-blind light streaks**: [FiatLux video relighting](topics/video-editing/fiatlux-video-relighting.md)
- **hatched bar charts with target line**: [Tessera dashboard UI](topics/design/tessera-dark-dashboard-ui.md)
- **hazy warm backlight**: [Blender MCP vs CLI](topics/ai/blender-mcp-vs-cli.md)
- **inferno heat spectrogram strip**: [Sprite and sound prompt](topics/gamedev/sprite-sheet-spectrogram-prompt.md)
- **infinite canvas of labelled specimen cards**: [Extract-taste skill](topics/design/extract-taste-skill.md)
- **ink splash burst**: [Impact Frames asset](topics/gamedev/impact-frames-ue5-asset.md)
- **inline approve-deny cards**: [Yoji agent workspace](topics/design/yoji-agentic-workspace.md)
- **invented artist styles**: [Claude code paintings](topics/ai/claude-code-paintings.md)
- **items sliding into done list**: [Daily habits card](topics/design/daily-habits-card-ui.md)
- **launch film motion**: [Captcha launch film](topics/design/captcha-launch-film.md)
- **lead-to-subagent tree lines**: [UIArc multi-agent run](topics/design/uiarc-multi-agent-run.md)
- **light grey board**: [Extract-taste skill](topics/design/extract-taste-skill.md)
- **lime accent on dark**: [Punchline party game](topics/gamedev/punchline-party-game.md)
- **lime green go button**: [Transition plugin idea](topics/video-editing/transition-plugin-idea.md)
- **live sparkline with red failure markers**: [Agent test visualiser](topics/design/agent-test-run-visualiser.md)
- **live token and cost counters**: [UIArc multi-agent run](topics/design/uiarc-multi-agent-run.md)
- **live tool-step checklist**: [Claptrap agent app](topics/ai/claptrap-agent-app.md)
- **long soft tree shadows**: [Procedural pixel snow scene](topics/gamedev/procedural-pixel-snow-scene.md)
- **low poly low-res textures**: [Quorum Godot devlog](topics/gamedev/quorum-godot-devlog.md)
- **low-poly**: [Polyfork 3D assets](topics/gamedev/polyfork-3d-assets.md)
- **macro cd drive close-up**: [GitHub CD-ROM ad](topics/business/github-cd-rom-ad.md)
- **magenta accent**: [Yoji agent workspace](topics/design/yoji-agentic-workspace.md)
- **magenta and violet energy slash**: [Procedural impact frame](topics/gamedev/procedural-impact-frame-vfx.md)
- **manga speed lines**: [Impact Frames asset](topics/gamedev/impact-frames-ue5-asset.md)
- **masked characters**: [Lens focal length guide](topics/ai/lens-focal-length-guide.md)
- **metallic gold and rose gold**: [ARC 3D art dataset](topics/design/arc-3d-art-dataset.md)
- **minimal dark sidebar filters**: [Flat Finder map](topics/design/flat-finder-map.md)
- **minimal hud**: [Lastmaglab shooter style](topics/gamedev/lastmaglab-top-down-shooter.md)
- **misty desaturated battlefield**: [Impossible Weapon animation](topics/animation/impossible-weapon-knight-animation.md)
- **monochrome ui**: [Easel artifacts app](topics/ai/easel-artifacts-app.md)
- **monospace detail line**: [Agentic toasts UI](topics/design/agentic-toasts-ui.md)
- **monospace file names**: [Agent test visualiser](topics/design/agent-test-run-visualiser.md)
- **monospace log line**: [Deployment deck cards](topics/design/deployment-deck-cards.md)
- **monospace tags**: [Tabworthy site directory](topics/tech/tabworthy-site-directory.md)
- **monospace type**: [Sleep alarm UI](topics/design/sleep-alarm-ui.md)
- **moody night street plate**: [LTX compositing API](topics/video-editing/ltx-ai-compositing-api.md)
- **moody teal swamp and warm sunset palettes**: [Pixelcore pixel skill](topics/gamedev/pixelcore-pixel-skill.md)
- **muddy wasteland with puddles**: [Blender MCP vs CLI](topics/ai/blender-mcp-vs-cli.md)
- **mumbai kaali-peeli illustration**: [Meter Down concept](topics/gamedev/meter-down-concept.md)
- **museum catalogue minimal**: [Artefakkita archive site](topics/design/artefakkita-archive-site.md)
- **node map of servers**: [Strawhat homelab dashboard](topics/design/strawhat-homelab-dashboard.md)
- **node-based addon ui**: [AI texturing addon](topics/gamedev/ai-texturing-blender-addon.md)
- **nvidia style title bars**: [NeDO physics solver](topics/gamedev/nedo-neural-cloth-solver.md)
- **object swap in plate**: [Video edit shaders](topics/video-editing/video-edit-shaders-skill.md)
- **objects on off-white tiles**: [Artefakkita archive site](topics/design/artefakkita-archive-site.md)
- **one continuous camera move**: [Cinematic film skill](topics/video-editing/cinematic-film-skill.md)
- **one flat pastel colour per character**: [Toyxyz retarget add-on](topics/animation/toyxyz-blender-retargeter.md)
- **one-hue monochrome palettes**: [Pixel-art gaussian splats](topics/gamedev/pixel-art-gaussian-splats.md)
- **orange and blue palette**: [Captcha launch film](topics/design/captcha-launch-film.md)
- **painted 2d backgrounds**: [AI tween harness](topics/animation/ai-tween-paint-harness.md)
- **painterly brushstroke leaves**: [Blender painterly leaf shader](topics/gamedev/blender-painterly-leaf-shader.md)
- **painterly brushwork**: [Claude code paintings](topics/ai/claude-code-paintings.md)
- **painterly landscape backdrop**: [Blooming flowers site](topics/animation/mohamed-siddique-flower-site.md)
- **painterly stylised 3d**: [Impossible Weapon animation](topics/animation/impossible-weapon-knight-animation.md)
- **palette type scale and component swatches**: [Extract-taste skill](topics/design/extract-taste-skill.md)
- **particle dissolve on delete**: [Storage scanner UI](topics/design/storage-scanner-ui.md)
- **pastel blocks**: [ARC 3D art dataset](topics/design/arc-3d-art-dataset.md)
- **pastel layered garments on grey mannequins**: [NeDO physics solver](topics/gamedev/nedo-neural-cloth-solver.md)
- **pastel pink hardware knob**: [Transition plugin idea](topics/video-editing/transition-plugin-idea.md)
- **photoreal gaussian splat**: [Gameable splat character](topics/gamedev/gameable-splat-character.md)
- **photoreal metahuman faces**: [MetaHuman Maker addon](topics/gamedev/metahuman-maker-agent-addon.md)
- **photoreal product textures**: [AI texturing addon](topics/gamedev/ai-texturing-blender-addon.md)
- **pie-segment day progress**: [Daily habits card](topics/design/daily-habits-card-ui.md)
- **pixel cursors and ui**: [Captcha launch film](topics/design/captcha-launch-film.md)
- **pixel grid status glyphs**: [Agentic toasts UI](topics/design/agentic-toasts-ui.md)
- **pixel-art 3d dioramas**: [Pixel-art gaussian splats](topics/gamedev/pixel-art-gaussian-splats.md)
- **pixel-art blob mascots**: [Claptrap agent app](topics/ai/claptrap-agent-app.md)
- **pixel-art decals**: [Stick It Up stickers](topics/design/stick-it-up-stickers.md)
- **pixel-art mascots**: [Ace Of Frames reel](topics/video-editing/ace-of-frames-reel.md)
- **pixel-dot agent avatars**: [Agent issue stack](topics/design/agent-issue-stack-component.md)
- **plain status sentence**: [DIT offload checker](topics/video-editing/dit-offload-checker-idea.md)
- **plain-language helper copy**: [Storage scanner UI](topics/design/storage-scanner-ui.md)
- **pop-up papercraft diorama**: [Papercraft agent skill](topics/gamedev/papercraft-agent-skill.md)
- **poster typography**: [SLANGDAQ game](topics/revolio/slangdaq-game.md)
- **practical fluorescent hallway light**: [LTX compositing API](topics/video-editing/ltx-ai-compositing-api.md)
- **printed cardstock with folk-art patterns**: [Papercraft agent skill](topics/gamedev/papercraft-agent-skill.md)
- **procedural bare trees**: [Procedural pixel snow scene](topics/gamedev/procedural-pixel-snow-scene.md)
- **product launch video**: [Ace Of Frames reel](topics/video-editing/ace-of-frames-reel.md)
- **property inspector side panel**: [Anime.js v5 editor](topics/animation/animejs-v5-animation-editor.md)
- **puffy cartoon clouds**: [Claude video tools compared](topics/video-editing/claude-video-tools-compared.md)
- **radial speed streaks**: [Procedural impact frame](topics/gamedev/procedural-impact-frame-vfx.md)
- **rainbow contact heatmap**: [Deformable splats sim](topics/gamedev/deformable-gaussian-splats-sim.md)
- **rainbow halftone dither wave**: [Dither waves UI](topics/design/dither-waves-card-transition.md)
- **real lens bokeh**: [Depth lens emulation app](topics/tech/depth-lens-emulation-app.md)
- **real people as characters**: [People of Bengaluru](topics/design/people-of-bengaluru-site.md)
- **receipt cards**: [Meter Down concept](topics/gamedev/meter-down-concept.md)
- **red and black**: [Runaway Light Rig](topics/gamedev/runaway-light-rig.md)
- **red and black samurai armour on grey stage**: [Claude Blender samurai](topics/animation/claude-blender-samurai-build.md)
- **red ink outline accents**: [Impossible Weapon animation](topics/animation/impossible-weapon-knight-animation.md)
- **ring-progress workload chips**: [Tessera dashboard UI](topics/design/tessera-dark-dashboard-ui.md)
- **rolling counters**: [Cinematic film skill](topics/video-editing/cinematic-film-skill.md)
- **rotatable mini 3d figures as list icons**: [Tiny 3D exercise animations](topics/tech/tiny-3d-exercise-animations.md)
- **rounded white cards on light grey**: [Agentic toasts UI](topics/design/agentic-toasts-ui.md)
- **rusted hippie van in fog**: [Blender MCP vs CLI](topics/ai/blender-mcp-vs-cli.md)
- **rusted red and black metal**: [Gemini Tripo characters](topics/gamedev/gemini-tripo-character-pipeline.md)
- **sandy top-down battlefield**: [Sprite stacking skill](topics/gamedev/sprite-stacking-canvas-skill.md)
- **scanned rose as gaussian splat**: [Deformable splats sim](topics/gamedev/deformable-gaussian-splats-sim.md)
- **scroll side-scroller**: [Revolio Labs site](topics/revolio/revolio-labs-site.md)
- **scrubbable timeline**: [Sleep alarm UI](topics/design/sleep-alarm-ui.md)
- **sea of clouds**: [GLSL Studies library](topics/gamedev/glsl-studies-shader-library.md)
- **segmented pass fail bars**: [Agent test visualiser](topics/design/agent-test-run-visualiser.md)
- **serif headings with mono stats**: [Strawhat homelab dashboard](topics/design/strawhat-homelab-dashboard.md)
- **serif italic accents**: [Idea Archive site](topics/revolio/idea-archive-site.md)
- **serif plus grotesk type**: [Second brand identity](topics/design/ayush-soni-visual-design-post.md)
- **serif titles with small caps labels**: [Neural network data viz](topics/design/neural-network-data-viz.md)
- **shallow depth of field**: [Depth lens emulation app](topics/tech/depth-lens-emulation-app.md)
- **shared kit palettes**: [Polyfork 3D assets](topics/gamedev/polyfork-3d-assets.md)
- **side-on pixel-art scenes**: [Pixelcore pixel skill](topics/gamedev/pixelcore-pixel-skill.md)
- **sidebar plus chat panes**: [Yoji agent workspace](topics/design/yoji-agentic-workspace.md)
- **single blue accent**: [Sleep alarm UI](topics/design/sleep-alarm-ui.md)
- **single-blue swirl on white**: [Neural network data viz](topics/design/neural-network-data-viz.md)
- **sky blue to sand gradient**: [Wedding co-op game](topics/gamedev/wedding-co-op-game.md)
- **small coloured status pills**: [Tessera dashboard UI](topics/design/tessera-dark-dashboard-ui.md)
- **small green accent button**: [Tabworthy site directory](topics/tech/tabworthy-site-directory.md)
- **snowy lavender palette**: [Procedural pixel snow scene](topics/gamedev/procedural-pixel-snow-scene.md)
- **soft inner-shadow buttons**: [Glowing orb nav](topics/revolio/glowing-orb-nav-bar.md)
- **soft serif headline**: [Blooming flowers site](topics/animation/mohamed-siddique-flower-site.md)
- **soft shadow cards**: [Agent issue stack](topics/design/agent-issue-stack-component.md)
- **soft studio render**: [AC9 Cloth Sim agent](topics/gamedev/ac9-cloth-sim-agent.md)
- **soft tinted paper shadows**: [Papercraft agent skill](topics/gamedev/papercraft-agent-skill.md)
- **sparkle glints**: [Procedural impact frame](topics/gamedev/procedural-impact-frame-vfx.md)
- **splat performer in blender viewport**: [4DGS video test](topics/video-editing/4dgs-single-video-test.md)
- **spray paint type**: [Bonk Court game](topics/gamedev/bonk-court-game.md)
- **stack and cycle toggle**: [Agent issue stack](topics/design/agent-issue-stack-component.md)
- **stacked dark cards**: [Deployment deck cards](topics/design/deployment-deck-cards.md)
- **stacked issue cards**: [Agent issue stack](topics/design/agent-issue-stack-component.md)
- **stamps and highlighter swipes**: [Cinematic film skill](topics/video-editing/cinematic-film-skill.md)
- **steam vents and ember particles**: [Gemini Tripo characters](topics/gamedev/gemini-tripo-character-pipeline.md)
- **steampunk armoured knights**: [Gemini Tripo characters](topics/gamedev/gemini-tripo-character-pipeline.md)
- **stock ticker ui**: [SLANGDAQ game](topics/revolio/slangdaq-game.md)
- **storybook meadow with windmill**: [Claude video tools compared](topics/video-editing/claude-video-tools-compared.md)
- **striped test room**: [Unity bodycam hands](topics/animation/unity-bodycam-ik-hands.md)
- **stylised 2d water**: [Godot waterfall shader](topics/gamedev/godot-waterfall-texture-array-shader.md)
- **stylised cartoon 3d**: [Sharma Sweets 3D style](topics/gamedev/sharma-sweets-3d-shopfront.md)
- **stylised spell effects**: [Spell VFX pack](topics/gamedev/spell-vfx-pack-threejs.md)
- **stylised storybook 3d**: [Blender storybook hero](topics/animation/blender-mcp-storybook-hero-workflow.md)
- **surreal pastel wide fields**: [Lens focal length guide](topics/ai/lens-focal-length-guide.md)
- **tap-count diagram**: [TapMac trackpad app](topics/design/tapmac-trackpad-app.md)
- **teal and lime on deep crimson**: [Blender painterly leaf shader](topics/gamedev/blender-painterly-leaf-shader.md)
- **testimonial wall**: [TapMac trackpad app](topics/design/tapmac-trackpad-app.md)
- **textured pastel brushwork**: [Second brand identity](topics/design/ayush-soni-visual-design-post.md)
- **thin gold road lines**: [Flat Finder map](topics/design/flat-finder-map.md)
- **thin line icons**: [Glowing orb nav](topics/revolio/glowing-orb-nav-bar.md)
- **thin usage bars**: [Strawhat homelab dashboard](topics/design/strawhat-homelab-dashboard.md)
- **three-pane agent workspace**: [Claptrap agent app](topics/ai/claptrap-agent-app.md)
- **tick ruler numerals**: [PEAKD game](topics/revolio/peakd-game.md)
- **tilt-shift macro lens**: [Papercraft agent skill](topics/gamedev/papercraft-agent-skill.md)
- **tiny progress visualisations instead of icons**: [Agentic toasts UI](topics/design/agentic-toasts-ui.md)
- **top-down camera**: [Lastmaglab shooter style](topics/gamedev/lastmaglab-top-down-shooter.md)
- **top-down pixel art**: [Procedural pixel snow scene](topics/gamedev/procedural-pixel-snow-scene.md)
- **top-down racing track**: [Sprite stacking technique](topics/gamedev/sprite-stacking-pixel-art.md)
- **torn cloak strips**: [Hollow Warden Blender repos](topics/animation/hollow-warden-blender-repos.md)
- **two-tone cream and red-orange paint**: [Blender MCP vs CLI](topics/ai/blender-mcp-vs-cli.md)
- **ui mockups in motion**: [Ace Of Frames reel](topics/video-editing/ace-of-frames-reel.md)
- **unreal editor viewport**: [MetaHuman Maker addon](topics/gamedev/metahuman-maker-agent-addon.md)
- **version pills**: [Prompt history UI](topics/design/prompt-history-branch-ui.md)
- **volumetric steam and light shafts**: [Pixelcore pixel skill](topics/gamedev/pixelcore-pixel-skill.md)
- **walkable stylised 3d city**: [People of Bengaluru](topics/design/people-of-bengaluru-site.md)
- **warm film-like tones**: [Depth lens emulation app](topics/tech/depth-lens-emulation-app.md)
- **warm golden hour on a white kitchen**: [FiatLux video relighting](topics/video-editing/fiatlux-video-relighting.md)
- **warm painterly palette**: [Second brand identity](topics/design/ayush-soni-visual-design-post.md)
- **warm soft lighting**: [Sharma Sweets 3D style](topics/gamedev/sharma-sweets-3d-shopfront.md)
- **warm storybook palette**: [Papercraft agent skill](topics/gamedev/papercraft-agent-skill.md)
- **warm sunlit haze**: [GLSL Studies library](topics/gamedev/glsl-studies-shader-library.md)
- **warm torchlit stone arena**: [Spell VFX pack](topics/gamedev/spell-vfx-pack-threejs.md)
- **warm toy diorama 3d**: [Munde Mode game](topics/revolio/munde-mode-game.md)
- **watercolour and neon looks**: [Video edit shaders](topics/video-editing/video-edit-shaders-skill.md)
- **white and charcoal only**: [Artefakkita archive site](topics/design/artefakkita-archive-site.md)
- **white mannequin character**: [LiquiGen blood flipbooks](topics/gamedev/liquigen-blood-flipbooks.md)
- **white robot fingers on black**: [Deformable splats sim](topics/gamedev/deformable-gaussian-splats-sim.md)
- **wine red accent**: [Wedding co-op game](topics/gamedev/wedding-co-op-game.md)
- **wobbly hand-drawn black line art**: [Line art mocap workflow](topics/animation/line-art-mocap-workflow.md)
- **wooden sign hud**: [Claude Code reactive theme](topics/ai/claude-code-reactive-theme.md)
- **yellow accent**: [SLANGDAQ game](topics/revolio/slangdaq-game.md)
- **yellow crash test dummy character**: [Godot foot IK](topics/gamedev/godot-foot-ik-als.md)

### Every reference with his reason

- [Video edit shaders](topics/video-editing/video-edit-shaders-skill.md) (`tool`): edit any video with shaders, no AI video model
- [UIArc multi-agent run](topics/design/uiarc-multi-agent-run.md) (`library`): one lead agent plans, four subagents build, shown live as a UI
- [PKGD thumbnail reshoot](topics/video-editing/pkgd-thumbnail-reshoot-tool.md) (`tool`): start directing the thumbnail and stop prompting": reshoot a thumbnail with real camera and light controls
- [Spell VFX pack](topics/gamedev/spell-vfx-pack-threejs.md) (`asset-source`): eight open-source spell effects running live in the browser on three.js WebGPU, built with Claude
- [SYSTMS-Pose face rig](topics/video-editing/systms-pose-comfyui-face-rig.md) (`tool`): drive any face in AI video from music, keyposes or procedural FX inside ComfyUI
- [OmniVoice voice cloning](topics/ai/omnivoice-voice-cloning.md) (`tool`): record my voice once, then type the rest of a script for voiceovers
- [Human Generator addon](topics/gamedev/human-generator-blender-addon.md) (`tool`): realistic custom humans in Blender in seconds instead of days
- [Gameable splat character](topics/gamedev/gameable-splat-character.md) (`tool`): photoreal talking characters running in the browser, from a single image
- [Artefakkita archive site](topics/design/artefakkita-archive-site.md) (`website-ref`): extract taste
- [Smart Outfit Weights](topics/gamedev/smart-outfit-weights-addon.md) (`tool`): weight transfer for baggy outfits without the weights bleeding onto the other leg or arm
- [NeDO physics solver](topics/gamedev/nedo-neural-cloth-solver.md) (`tool`): a tiny neural solver for cloth, soft bodies and fracture that runs in real time on a laptop or phone
- [Extract-taste skill](topics/design/extract-taste-skill.md) (`tool`): study how things I like are designed and pull that taste onto canvas boards in my brain
- [Prompt history UI](topics/design/prompt-history-branch-ui.md) (`style-ref`): a prompt history where every edit becomes a branch instead of overwriting the last answer
- [Open model agent stack](topics/ai/open-model-agent-stack.md) (`tool`): an all open-source coding agent setup that logs every trace so it can be distilled into a model later
- [MHFRT lip sync addon](topics/animation/mhfrt-lip-sync-addon.md) (`tool`): automatic lip sync from a voice file for talking characters in Blender
- [Impact Frames asset](topics/gamedev/impact-frames-ue5-asset.md) (`asset-source`): anime-style impact frames that make attacks in a fighting game land harder
- [GitHub CD-ROM ad](topics/business/github-cd-rom-ad.md) (`style-ref`): a deadpan joke brand ad, a good reference for funny short promo edits
- [Easel artifacts app](topics/ai/easel-artifacts-app.md) (`tool`): an open, model-agnostic stand-in for Claude artifacts that works with any agent
- [Pixelcore pixel skill](topics/gamedev/pixelcore-pixel-skill.md) (`tool`): agent skill that builds live pixel-art animations and games in the browser
- [Glowing orb nav](topics/revolio/glowing-orb-nav-bar.md) (`style-ref`): ui idea for labs
- [Dither waves UI](topics/design/dither-waves-card-transition.md) (`style-ref`): card state changes revealed by a rainbow dither wave
- [Agent test visualiser](topics/design/agent-test-run-visualiser.md) (`style-ref`): a test run shown live as a chart and per-file pass/fail bars while an agent fixes the failures
- [LTX compositing API](topics/video-editing/ltx-ai-compositing-api.md) (`tool`): AI compositing that matches a placed element to the plate's light, colour, shadows and reflections
- [TERZI garment model](topics/gamedev/terzi-photo-to-garments.md) (`tool`): one photo becomes separate 3D garments that refit to any body size, for dressing 3D characters
- [Proteus human dataset](topics/gamedev/proteus-clothed-human-dataset.md) (`asset-source`): 150K clothed, textured 3D people on one shared body model, for 3D character and mocap work
- [FiatLux video relighting](topics/video-editing/fiatlux-video-relighting.md) (`tool`): relight footage after the shoot by placing and animating lights on a 3D proxy of the scene
- [Anime.js v5 editor](topics/animation/animejs-v5-animation-editor.md) (`tool`): visual timeline editor for web animation that saves straight back into the code
- [Yoji agent workspace](topics/design/yoji-agentic-workspace.md) (`tool`): minimal open-source workspace for running agents next to tasks, inbox, calendar and docs; good agent UI reference
- [OmniFabric garment model](topics/gamedev/omnifabric-garment-to-3d.md) (`tool`): one photo of clothing becomes a simulation-ready textured 3D garment, for dressing 3D characters
- [Deployment deck cards](topics/design/deployment-deck-cards.md) (`style-ref`): deploy progress shown as a stack of cards with dotted pixel progress bars; nice build-status UI
- [Daily habits card](topics/design/daily-habits-card-ui.md) (`style-ref`): smooth habit-tracker card where ticking items fills the day's pie and moves them to Done; built with Motion
- [Procedural pixel snow scene](topics/gamedev/procedural-pixel-snow-scene.md) (`style-ref`): a fully procedural pixel-art scene, all code, trees and sound included
- [GLSL Studies library](topics/gamedev/glsl-studies-shader-library.md) (`library`): an open-source shader library any agent can point at to build whole procedural scenes from pure math
- [Twig and cargo-gc](topics/tech/twig-cargo-gc-tools.md) (`tool`): saves disk space on a small-SSD machine, git worktrees and Rust builds up to 90-99% smaller
- [Papercraft agent skill](topics/gamedev/papercraft-agent-skill.md) (`tool`): agent skill that builds three.js games and scenes in a pop-up papercraft look
- [Colab GLM launcher](topics/ai/colab-glm-launcher.md) (`tool`): run a big open model on the Colab GPU that comes with a Google AI plan and plug it into coding agents
- [Claptrap agent app](topics/ai/claptrap-agent-app.md) (`website-ref`): a cute, simple agent app UI with background agents and pixel mascots
- [Tessera dashboard UI](topics/design/tessera-dark-dashboard-ui.md) (`style-ref`): shared as one of the best dashboard designs, a reference for dark project and team dashboards
- [Chris Nijhof designer](topics/design/chris-nijhof-ui-designer.md) (`style-ref`): His profile has some cool ui designs
- [Cascadeur 2026.3 update](topics/animation/cascadeur-2026-3-release.md) (`tool`): Cascadeur's big 2026.3 update with AI motion tools and an MCP, worth trying for character animation
- [AnyVFX shader skill](topics/gamedev/anyvfx-shader-skill.md) (`tool`): Vfx with ai
- [Agentic toasts UI](topics/design/agentic-toasts-ui.md) (`style-ref`): why your AI still needs designers, a before/after of notification toasts for AI agent events
- [Agent issue stack](topics/design/agent-issue-stack-component.md) (`style-ref`): a UI component showing what your agents are working on right now
- [AI texturing addon](topics/gamedev/ai-texturing-blender-addon.md) (`tool`): Texture 3d
- [Sprite stacking skill](topics/gamedev/sprite-stacking-canvas-skill.md) (`library`): Game art style
- [Skillsync skills marketplace](topics/ai/skillsync-skills-marketplace.md) (`tool`): a place to publish agent skills and get paid when people or agents use them
- [Tabworthy site directory](topics/tech/tabworthy-site-directory.md) (`tool`): directory of hidden-gem websites to explore
- [Flat Finder map](topics/design/flat-finder-map.md) (`website-ref`): map web app built with Claude, nice dark map with glowing buildings
- [MetaHuman Maker addon](topics/gamedev/metahuman-maker-agent-addon.md) (`tool`): give the repo to an agent and talk to it to make AAA MetaHumans for Unreal and web
- [Strawhat homelab dashboard](topics/design/strawhat-homelab-dashboard.md) (`style-ref`): clean dark dashboard design for a personal tool that tracks machines and AI subscriptions
- [Cloudflare Computer](topics/ai/cloudflare-computer-agent-sandbox.md) (`tool`): Cloudflare computer
- [Unslop UI skill](topics/design/unslop-ui-skill.md) (`tool`): the skill repo from the AI slop vs senior designer reel, turns AI-looking UI into a designed interface
- [Raea render engine](topics/ai/raea-render-engine.md) (`tool`): AI agents write the code and it renders videos, motion graphics, 3D and games on your own Mac
- [Pixel-art gaussian splats](topics/gamedev/pixel-art-gaussian-splats.md) (`style-ref`): pixel-art gaussian splats look mesmerising
- [Neural network data viz](topics/design/neural-network-data-viz.md) (`style-ref`): data visualization for a neural network brand exploration
- [Viggle Remake model](topics/video-editing/viggle-remake-open-model.md) (`tool`): Viggle AI's open weights to recast anybody in a video
- [Toyxyz retarget add-on](topics/animation/toyxyz-blender-retargeter.md) (`tool`): cool plugin, and also cool way to retarget motion between characters with different body proportions; also a very cool art style for showing prototype models in a game
- [Stick It Up stickers](topics/design/stick-it-up-stickers.md) (`library`): cool component to add to my websites, stickers for personality
- [Sleep alarm UI](topics/design/sleep-alarm-ui.md) (`style-ref`): cool design
- [RelayVSR video upscaler](topics/video-editing/relayvsr-video-upscaler.md) (`tool`): open weight video upscaler available in ComfyUI
- [Cinematic film skill](topics/video-editing/cinematic-film-skill.md) (`tool`): agent skill for explainer content
- [Blooming flowers site](topics/animation/mohamed-siddique-flower-site.md) (`website-ref`): nice calm website style with growing flower animation
- [TapMac trackpad app](topics/design/tapmac-trackpad-app.md) (`website-ref`): This is a cool app, and the website is also cool for building something similar
- [Storage scanner UI](topics/design/storage-scanner-ui.md) (`style-ref`): If I ever make a disk utility app to remove cache and disk cleanup, this UI is really nice for it.
- [Sharma Sweets 3D style](topics/gamedev/sharma-sweets-3d-shopfront.md) (`style-ref`): Art style reference for Tukaram Munde game
- [Perfolios portfolio directory](topics/design/perfolios-portfolio-directory.md) (`website-ref`): A website directory. For inspiration, design, layouts, etc.
- [People of Bengaluru](topics/design/people-of-bengaluru-site.md) (`website-ref`): insane idea, cool website
- [Impossible Weapon animation](topics/animation/impossible-weapon-knight-animation.md) (`style-ref`): Brilliant art style for animations
- [Procedural arm rig](topics/animation/procedural-arm-rig-demo.md) (`library`): open-source rigged arm to reuse in my games
- [Lastmaglab shooter style](topics/gamedev/lastmaglab-top-down-shooter.md) (`game-ref`): cool game visual style, art style
- [Captcha launch film](topics/design/captcha-launch-film.md) (`style-ref`): cool visuals, launch film
- [Ace Of Frames reel](topics/video-editing/ace-of-frames-reel.md) (`style-ref`): cool visual design
- [Roboflow re-ID tool](topics/ai/roboflow-reid-tool.md) (`library`): track one player across clips for sports video edits
- [Polyfork 3D assets](topics/gamedev/polyfork-3d-assets.md) (`library`): open-source three.js asset library agents can use over MCP
- [Patch gamedev tool](topics/gamedev/patch-gamedev-platform.md) (`tool`): game dev tools as one CLI and MCP, plus open-source assets
- [Ladybug VFX app](topics/video-editing/ladybug-vfx-app.md) (`tool`): benchmark for the Revolio Labs VFX feature
- [Astryx design system](topics/design/astryx-design-system.md) (`library`): hand to coding agents so they build better UI
- [ARC 3D art dataset](topics/design/arc-3d-art-dataset.md) (`asset-source`): free Creative Commons 3D art files to remix
- [Second brand identity](topics/design/ayush-soni-visual-design-post.md) (`style-ref`): cool visual design
- [Pixel sprite search](topics/gamedev/pixel-search-sprite-database.md) (`asset-source`): sprites database for games I build
- [MyCountryMogsYours game](topics/gamedev/my-country-mogs-yours.md) (`game-ref`): cool browser game I found
- [Cricle game](topics/gamedev/cricle-daily-cricket-guessing-game.md) (`game-ref`): fun cricket browser games
- [500-0 game](topics/gamedev/thechase500-cricket-chase-game.md) (`game-ref`): fun cricket browser games

<!-- GENERATED:END -->
