# Brain log

_Append-only. One entry per event, oldest first, written by `scripts/brain_log.py` from the
commit history on main (never edit by hand). Each entry starts with
`## [YYYY-MM-DD HH:MM] <event> | <what> · <commit>` in IST, then the files it touched._

Events: `ingest` (a note filed: capture, inbox sort, a dump), `capture` (raw drop into
inbox/ from phone, desktop or browser), `edit`, `move`, `archive`, `project` (project logs,
playtests, new projects), `query` (an answer filed back as a note), `concept` (a concept
page written or refreshed), `lint` (the weekly check), `curate` (TASTE.md / ME.md refresh),
`suggest` (daily build ideas), `sync` (vault sync), `system` (changes to the brain's own code
and rules).

Quick reads: `grep "^## \[" LOG.md | tail -20` (latest), `grep "] ingest |" LOG.md | wc -l`
(notes filed so far), `grep "^## \[2026-12" LOG.md | grep -c query` (answers this month).

## [2026-11-09 23:35] system | Set up second brain: topics, tagging rules, index builder · f3e1802
- A CLAUDE.md
- A inbox/.gitkeep
- A topics/ai/.gitkeep
- A topics/business/.gitkeep
- A topics/design/.gitkeep
- A topics/finance/.gitkeep
- … 6 more files

## [2026-11-09 23:36] ingest | add: Pixel Search sprite database · dc88d75
- M CLAUDE.md
- A topics/gamedev/2026-11-09-pixel-search-sprite-database.md

## [2026-11-09 23:36] system | fix: quote title, tidy topic list · e63c958
- M CLAUDE.md
- M topics/gamedev/2026-11-09-pixel-search-sprite-database.md

## [2026-11-09 23:36] system | docs: auto-merge rule, push everything straight to main · ab5858f
- M CLAUDE.md

## [2026-11-09 23:41] ingest | add: visual design post by @ayushsoni_io · 44476ae
- D topics/design/.gitkeep
- A topics/design/2026-11-09-ayush-soni-visual-design-post.md

## [2026-11-09 23:55] ingest | add: Godot 2D waterfall texture array shader · 627ada2
- M CLAUDE.md
- A topics/gamedev/2026-11-09-godot-waterfall-texture-array-shader.md
- A topics/gamedev/2026-11-09-godot-waterfall-texture-array-shader.png

## [2026-11-09 23:55] system | fix: shader name as shown in screenshot · c13931e
- M topics/gamedev/2026-11-09-godot-waterfall-texture-array-shader.md

## [2026-11-10 00:01] ingest | add: quick-capture browser extension for links, notes, images, videos · 41f13ac
- M CLAUDE.md

## [2026-11-10 00:03] ingest | add: Blender MCP storybook hero workflow · d039b15
- A topics/gamedev/2026-11-09-blender-mcp-storybook-hero-workflow.md
- A topics/gamedev/2026-11-09-blender-mcp-storybook-hero-workflow.png

## [2026-11-10 00:16] ingest | add: graph site (Obsidian-style brain view) with Vercel config · f825f35
- M CLAUDE.md

## [2026-11-10 00:17] system | docs: link live graph site · 84c867f

## [2026-11-10 00:18] ingest | add: MyCountryMogsYours · 7c05b1d
- M topics/gamedev/2026-11-09-blender-mcp-storybook-hero-workflow.md
- D topics/misc/.gitkeep
- A topics/misc/2026-11-09-my-country-mogs-yours.md

## [2026-11-10 00:20] system | docs: graph site moves to brainy.pxlvzn.in · 8ddaf2f

## [2026-11-10 00:22] system | fix: graph labels sit on a dark plate, flip left instead of vanishing · 95e4bb0

## [2026-11-10 00:24] system | fix: graph shows only topic labels by default, others on hover or deep zoom · 0db4dcf

## [2026-11-10 00:25] edit | update: MyCountryMogsYours is a browser game, move to gamedev · 255821b
- A topics/gamedev/2026-11-09-my-country-mogs-yours.md
- A topics/misc/.gitkeep
- D topics/misc/2026-11-09-my-country-mogs-yours.md

## [2026-11-10 00:25] system | fix: keep follow-up out of frontmatter · e395dcb
- M topics/gamedev/2026-11-09-my-country-mogs-yours.md

## [2026-11-10 00:26] edit | update: drop country tag from MyCountryMogsYours · dd37fc8
- M topics/gamedev/2026-11-09-my-country-mogs-yours.md

## [2026-11-10 00:27] system | docs: tagging accuracy rule from Yuvraj's feedback · 98d0156
- M CLAUDE.md

## [2026-11-10 00:27] ingest | add: goalkeeper editing joke · 1f0bc72
- D topics/life/.gitkeep
- A topics/life/2026-11-09-goalkeeper-saving-things-in-post.md

## [2026-11-10 00:33] ingest | add: 2 entries (TheChase500, Cricle) · b4c793f
- A topics/gamedev/2026-11-09-cricle-daily-cricket-guessing-game.md
- A topics/gamedev/2026-11-09-thechase500-cricket-chase-game.md

## [2026-11-10 00:38] system | docs: short 2-4 word titles rule; shorten all existing titles · 54944a2
- M CLAUDE.md
- M topics/design/2026-11-09-ayush-soni-visual-design-post.md
- M topics/gamedev/2026-11-09-blender-mcp-storybook-hero-workflow.md
- M topics/gamedev/2026-11-09-cricle-daily-cricket-guessing-game.md
- M topics/gamedev/2026-11-09-godot-waterfall-texture-array-shader.md
- M topics/gamedev/2026-11-09-my-country-mogs-yours.md
- … 3 more files

## [2026-11-10 10:41] ingest | add: ARC 3D art dataset · 4866fda
- A topics/design/2026-11-10-arc-3d-art-dataset.md
- A topics/design/2026-11-10-arc-3d-art-dataset.png

## [2026-11-10 11:39] ingest | add: Claude code paintings · 54256cf
- A topics/ai/2026-11-10-claude-code-paintings-1.png
- A topics/ai/2026-11-10-claude-code-paintings-2.png
- A topics/ai/2026-11-10-claude-code-paintings.md

## [2026-11-10 17:49] ingest | add: Patch gamedev tool · 8fd51c1
- A topics/gamedev/2026-11-10-patch-gamedev-platform.md
- A topics/gamedev/2026-11-10-patch-gamedev-platform.png

## [2026-11-10 20:01] ingest | add: Roboflow re-ID tool · 0126f1a
- A topics/ai/2026-11-10-roboflow-reid-tool.md
- A topics/ai/2026-11-10-roboflow-reid-tool.png

## [2026-11-10 23:05] ingest | add: Ship MCP server tip · 00b37bb
- A topics/ai/2026-11-10-ship-mcp-server-tip.md
- A topics/ai/2026-11-10-ship-mcp-server-tip.png

## [2026-11-10 23:23] ingest | add: 2 entries · bcd7a2b
- A topics/business/2026-11-10-revolio-labs-vfx-feature.md
- A topics/design/2026-11-10-ladybug-vfx-app.md

## [2026-11-10 23:24] ingest | add: Astryx design system · 350a56c
- A topics/design/2026-11-10-astryx-design-system.jpeg
- A topics/design/2026-11-10-astryx-design-system.md

## [2026-11-10 23:32] ingest | add: Polyfork 3D assets · 85700c4
- A topics/gamedev/2026-11-10-polyfork-3d-assets.md

## [2026-11-10 23:52] ingest | add: Intelligence is adaptability · 3e14ddf
- A topics/life/2026-11-10-intelligence-is-adaptability.md

## [2026-11-11 02:10] ingest | add: Procedural arm rig · 4f1c9fa
- A topics/gamedev/2026-11-11-procedural-arm-rig-demo.jpg
- A topics/gamedev/2026-11-11-procedural-arm-rig-demo.md

## [2026-11-11 02:11] system | rules: always read X and Instagram links with Social Reader · 87b4bbf
- M CLAUDE.md

## [2026-11-11 02:12] ingest | add: AI tween harness · cbdd981
- A topics/design/2026-11-11-ai-tween-paint-harness.jpg
- A topics/design/2026-11-11-ai-tween-paint-harness.md

## [2026-11-11 08:33] ingest | add: Claude Code agent tree · 137bb80
- A topics/ai/2026-11-11-claude-code-agent-tree.md
- A topics/ai/2026-11-11-claude-code-agent-tree.png

## [2026-11-11 14:16] ingest | add: Ace Of Frames reel · 4c8b0c1
- A topics/design/2026-11-11-ace-of-frames-reel.jpg
- A topics/design/2026-11-11-ace-of-frames-reel.md

## [2026-11-11 14:19] ingest | add: Captcha launch film · f69cafa
- A topics/design/2026-11-11-captcha-launch-film.jpg
- A topics/design/2026-11-11-captcha-launch-film.md

## [2026-11-11 20:59] ingest | add: Lastmaglab shooter style · e2bec2a
- A topics/gamedev/2026-11-11-lastmaglab-top-down-shooter.jpg
- A topics/gamedev/2026-11-11-lastmaglab-top-down-shooter.md

## [2026-11-11 21:45] ingest | add: Native Swift tip · f170675
- A topics/tech/2026-11-11-native-swift-app-tip.md

## [2026-11-11 22:43] ingest | add: App growth checklist · 160f2cd
- A topics/business/2026-11-11-app-growth-checklist.md

## [2026-11-11 22:43] ingest | add: TikTok slideshow playbook · 8a97078
- A topics/business/2026-11-11-tiktok-slideshow-app-marketing.md

## [2026-11-12 14:54] system | make the brain AI-readable: kind/why/style fields, TASTE.md, IDEAS.md, catalogs, AGENTS.md, llms.txt, MCP server · 86cb26c
- M CLAUDE.md
- A TASTE.md
- M topics/ai/2026-11-10-claude-code-paintings.md
- M topics/ai/2026-11-10-roboflow-reid-tool.md
- M topics/ai/2026-11-10-ship-mcp-server-tip.md
- M topics/ai/2026-11-11-claude-code-agent-tree.md
- … 24 more files

## [2026-11-12 14:57] ingest | add ME.md and me.html: personality read, stats and insights · 91396e3
- M CLAUDE.md
- A ME.md

## [2026-11-12 15:02] system | vercel: deploy main only, no preview builds · 3f233d6
- M CLAUDE.md

## [2026-11-12 15:12] ingest | add daily build-ideas log and rules; skip deploys for suggestions-only commits · f42de1c
- M CLAUDE.md

## [2026-11-12 15:13] suggest | suggest: 3 build ideas for 2026-11-12 · 7a0ef81

## [2026-11-12 15:40] ingest | add: Sharma Sweets 3D style, Tukaram Munde game idea · 567457e
- M ME.md
- M TASTE.md
- A topics/gamedev/2026-11-12-sharma-sweets-3d-shopfront.jpg
- A topics/gamedev/2026-11-12-sharma-sweets-3d-shopfront.md
- A topics/gamedev/2026-11-12-tukaram-munde-game.md

## [2026-11-12 15:53] ingest | add: 44 entries (his projects and companies) · ee5d330
- M CLAUDE.md
- M ME.md
- M TASTE.md
- A inbox/2026-11-12-street-21-site.md
- A topics/ai/2026-11-12-revolio-labs-app.md
- A topics/ai/2026-11-12-revolio-studio-v1.md
- … 42 more files

## [2026-11-12 15:59] system | fix: label own projects by what they are, rewrite why, space out graph · 5c5e67e
- M CLAUDE.md
- M inbox/2026-11-12-street-21-site.md
- M topics/ai/2026-11-12-revolio-labs-app.md
- M topics/ai/2026-11-12-revolio-studio-v1.md
- M topics/ai/2026-11-12-social-reader-mcp.md
- M topics/business/2026-11-12-emergent-pitch-deck.md
- … 39 more files

## [2026-11-12 16:06] system | site: edit mode to change or delete notes from the graph site · 394c005
- M CLAUDE.md

## [2026-11-12 16:14] system | fix: say which edit env var is missing or too short · 7b57e7f

## [2026-11-12 16:15] archive | delete: Sunny Sultan parody (from site) · 2e174c7
- D topics/life/2026-11-12-sunny-sultan-parody.md

## [2026-11-12 16:33] system | site: collapsible panels, topic toggles, kind filter, random note, shortcuts · 4928c5d

## [2026-11-12 18:04] ingest | add: Impossible Weapon animation · 91b4df1
- M ME.md
- M TASTE.md
- A topics/design/2026-11-12-impossible-weapon-knight-animation.jpg
- A topics/design/2026-11-12-impossible-weapon-knight-animation.md

## [2026-11-12 18:05] ingest | add: Lens focal length guide · 3259625
- M ME.md
- M TASTE.md
- A topics/ai/2026-11-12-lens-focal-length-guide.jpg
- A topics/ai/2026-11-12-lens-focal-length-guide.md

## [2026-11-12 18:17] ingest | add: Storage scanner UI, Disk cleanup app idea · 6389cda
- M ME.md
- M TASTE.md
- A topics/design/2026-11-12-storage-scanner-ui.jpg
- A topics/design/2026-11-12-storage-scanner-ui.md
- A topics/tech/2026-11-12-disk-cleanup-app.md

## [2026-11-12 18:32] ingest | add: Perfolios portfolio directory · b160861
- M ME.md
- M TASTE.md
- A topics/design/2026-11-12-perfolios-portfolio-directory.md

## [2026-11-12 18:34] ingest | add: Orchestrator subagent prompt, Try orchestrator workflow · ea6235e
- M ME.md
- M TASTE.md
- A topics/ai/2026-11-12-model-routing-orchestrator-prompt.md
- A topics/ai/2026-11-12-try-orchestrator-workflow.md

## [2026-11-12 18:36] ingest | add: TapMac trackpad app · 22e67e7
- M ME.md
- M TASTE.md
- A topics/design/2026-11-12-tapmac-trackpad-app.md

## [2026-11-12 22:53] ingest | add: People of Bengaluru · f2c1b3d
- M ME.md
- M TASTE.md
- A topics/design/2026-11-12-people-of-bengaluru-site.md

## [2026-11-13 08:43] suggest | suggest: 3 build ideas for 2026-11-13 · 965d609

## [2026-11-13 12:50] ingest | add: Blooming flowers site · c72e868
- M ME.md
- M TASTE.md
- A topics/design/2026-11-13-mohamed-siddique-flower-site.jpg
- A topics/design/2026-11-13-mohamed-siddique-flower-site.md

## [2026-11-13 17:24] ingest | add: Claude live UI comments · ca9103b
- M ME.md
- M TASTE.md
- A topics/ai/2026-11-13-claude-live-ui-comments.jpg
- A topics/ai/2026-11-13-claude-live-ui-comments.md

## [2026-11-13 17:38] ingest | add: Viggle Remake model · af13ec7
- M ME.md
- M TASTE.md
- A topics/ai/2026-11-13-viggle-remake-open-model.jpg
- A topics/ai/2026-11-13-viggle-remake-open-model.md

## [2026-11-13 17:50] ingest | add: DIT offload checker · bfaff78
- M ME.md
- M TASTE.md
- A topics/tech/2026-11-13-dit-offload-checker-idea.jpg
- A topics/tech/2026-11-13-dit-offload-checker-idea.md

## [2026-11-13 17:51] ingest | add: Unity bodycam hands · d0158c2
- M ME.md
- M TASTE.md
- A topics/gamedev/2026-11-13-unity-bodycam-ik-hands.jpg
- A topics/gamedev/2026-11-13-unity-bodycam-ik-hands.md

## [2026-11-13 17:52] edit | edit: Unity bodycam hands (his note) · c60b9d1
- M ME.md
- M topics/gamedev/2026-11-13-unity-bodycam-ik-hands.md

## [2026-11-13 17:53] ingest | add: RelayVSR video upscaler · b7f193f
- M ME.md
- M TASTE.md
- A topics/ai/2026-11-13-relayvsr-video-upscaler.jpg
- A topics/ai/2026-11-13-relayvsr-video-upscaler.md

## [2026-11-13 18:06] ingest | add: Cinematic film skill · 24a938a
- M ME.md
- M TASTE.md
- A topics/ai/2026-11-13-cinematic-film-skill.md
- A topics/ai/2026-11-13-cinematic-film-skill.webp

## [2026-11-13 19:34] ingest | add: toyxyz3 retarget plugin (inbox, post unread) · 0d359bc
- M ME.md
- M TASTE.md
- A inbox/2026-11-13-toyxyz3-motion-retarget.md

## [2026-11-13 19:56] ingest | add: Line art mocap workflow (inbox, reel unread) · 88730a1
- M ME.md
- M TASTE.md
- A inbox/2026-11-13-line-art-mocap-workflow.md

## [2026-11-13 21:14] ingest | file: 2 inbox captures · 8075cca
- M ME.md
- M TASTE.md
- D inbox/2026-11-13-line-art-mocap-workflow.md
- D inbox/2026-11-13-toyxyz3-motion-retarget.md
- A topics/gamedev/2026-11-13-line-art-mocap-workflow.jpg
- A topics/gamedev/2026-11-13-line-art-mocap-workflow.md
- … 2 more files

## [2026-11-13 22:31] ingest | add: Sleep alarm UI · 0188c44
- M ME.md
- M TASTE.md
- A topics/design/2026-11-13-sleep-alarm-ui.jpg
- A topics/design/2026-11-13-sleep-alarm-ui.md

## [2026-11-13 22:34] archive | delete: Street 21 site (from site) · b8bc89f
- D inbox/2026-11-12-street-21-site.md

## [2026-11-13 22:46] system | site: right-click menu, customise drawer, sound effects and fun extras · dc3c336
- M CLAUDE.md

## [2026-11-13 22:48] system | site: move ME and CUSTOMISE into the bottom-left dock · 756c4b9

## [2026-11-14 01:21] ingest | add: Stick It Up stickers · 82d6fcf
- M ME.md
- M TASTE.md
- A topics/design/2026-11-13-stick-it-up-stickers.md

## [2026-11-14 01:28] ingest | add: Escapement Blender film · 107b3c1
- M ME.md
- M TASTE.md
- A topics/ai/2026-11-14-escapement-blender-short-film.jpg
- A topics/ai/2026-11-14-escapement-blender-short-film.md

## [2026-11-14 08:43] suggest | suggest: 3 build ideas for 2026-11-14 · 3944ad8

## [2026-11-15 08:43] suggest | suggest: 3 build ideas for 2026-11-15 · 2c4ffc1

## [2026-11-15 08:43] suggest | suggest: fix idea name for 2026-11-15 · f08271e

## [2026-11-15 12:11] capture | inbox: unread Instagram reel · ce7298f
- A inbox/2026-11-15-instagram-reel-dfvlybgqpb2.md

## [2026-11-15 12:13] ingest | add: Sprite stacking technique · 1cd0c49
- M ME.md
- M TASTE.md
- A topics/gamedev/2026-11-15-sprite-stacking-pixel-art.jpg
- A topics/gamedev/2026-11-15-sprite-stacking-pixel-art.md

## [2026-11-15 12:14] ingest | add: Raea render engine · e29486d
- M ME.md
- M TASTE.md
- D inbox/2026-11-15-instagram-reel-dfvlybgqpb2.md
- A topics/ai/2026-11-15-raea-render-engine.md

## [2026-11-15 12:15] ingest | add: Pixel-art gaussian splats · 69a86a3
- M ME.md
- M TASTE.md
- A topics/gamedev/2026-11-15-pixel-art-gaussian-splats.jpg
- A topics/gamedev/2026-11-15-pixel-art-gaussian-splats.md

## [2026-11-15 12:31] ingest | add: Neural network data viz · 7a01c58
- M ME.md
- M TASTE.md
- A topics/design/2026-11-15-neural-network-data-viz.jpg
- A topics/design/2026-11-15-neural-network-data-viz.md

## [2026-11-15 12:34] ingest | add: AI slop design rules · bab1a9a
- M ME.md
- M TASTE.md
- A topics/design/2026-11-15-ai-slop-design-rules.jpg
- A topics/design/2026-11-15-ai-slop-design-rules.md

## [2026-11-15 12:35] ingest | add: Unslop UI skill · b38b72d
- M ME.md
- M TASTE.md
- M topics/design/2026-11-15-ai-slop-design-rules.md
- A topics/design/2026-11-15-unslop-ui-skill.jpeg
- A topics/design/2026-11-15-unslop-ui-skill.md

## [2026-11-15 13:35] ingest | add: Vibe-coded app security · d96c4c1
- M ME.md
- M TASTE.md
- A topics/tech/2026-11-15-vibe-coded-app-security.jpg
- A topics/tech/2026-11-15-vibe-coded-app-security.md

## [2026-11-16 01:20] ingest | add: Claude Code reactive theme · eb28c37
- M ME.md
- M TASTE.md
- A topics/ai/2026-11-16-claude-code-reactive-theme.jpg
- A topics/ai/2026-11-16-claude-code-reactive-theme.md

## [2026-11-16 01:26] ingest | add: Blender painterly leaf shader · 60bbc23
- M ME.md
- M TASTE.md
- A topics/gamedev/2026-11-16-blender-painterly-leaf-shader.jpg
- A topics/gamedev/2026-11-16-blender-painterly-leaf-shader.md

## [2026-11-16 01:39] ingest | add: Cloudflare Computer · 75f0f95
- M ME.md
- M TASTE.md
- A topics/ai/2026-11-16-cloudflare-computer-agent-sandbox.jpg
- A topics/ai/2026-11-16-cloudflare-computer-agent-sandbox.md

## [2026-11-16 08:43] suggest | suggest: 3 build ideas for 2026-11-16 · c7860c7

## [2026-11-16 13:22] ingest | add: Strawhat homelab dashboard · 2b90d0b
- M ME.md
- M TASTE.md
- A topics/design/2026-11-16-strawhat-homelab-dashboard.jpg
- A topics/design/2026-11-16-strawhat-homelab-dashboard.md

## [2026-11-16 14:30] ingest | add: handoff guide for building your own second brain · 511c442
- M CLAUDE.md

## [2026-11-16 14:34] ingest | add: social reader source and simple setup walkthrough in handoff · b3bf351
- M CLAUDE.md

## [2026-11-16 14:36] edit | edit: handoff easy-way step for a shared social reader link · 9cdfa23

## [2026-11-17 08:43] suggest | suggest: 3 build ideas for 2026-11-17 · 3452896

## [2026-11-18 08:43] suggest | suggest: 3 build ideas for 2026-11-18 · 72cdf51

## [2026-11-18 19:17] ingest | add: MetaHuman Maker addon · 25eb1a9
- M ME.md
- M TASTE.md
- A topics/gamedev/2026-11-18-metahuman-maker-agent-addon.jpg
- A topics/gamedev/2026-11-18-metahuman-maker-agent-addon.md

## [2026-11-18 20:17] ingest | add: Agent mistakes prompt · 31ca2a3
- M ME.md
- M TASTE.md
- A topics/ai/2026-11-18-agent-mistakes-to-checks.md

## [2026-11-18 20:59] ingest | add: Claude video edit · 7e63443
- M ME.md
- M TASTE.md
- A topics/ai/2026-11-18-claude-video-edit.jpg
- A topics/ai/2026-11-18-claude-video-edit.md

## [2026-11-19 08:43] suggest | suggest: 2 build ideas for 2026-11-19 · 3b025fd

## [2026-11-21 08:43] suggest | suggest: 3 build ideas for 2026-11-21 · 0ab82dc

## [2026-11-21 15:26] ingest | add: Flat Finder map · 1a3baa5
- M ME.md
- M TASTE.md
- A topics/design/2026-11-21-flat-finder-map.jpg
- A topics/design/2026-11-21-flat-finder-map.md

## [2026-11-21 15:53] ingest | add: Tabworthy site directory · d695cc3
- M ME.md
- M TASTE.md
- A topics/tech/2026-11-21-tabworthy-site-directory.jpg
- A topics/tech/2026-11-21-tabworthy-site-directory.md

## [2026-11-22 08:43] suggest | suggest: 3 build ideas for 2026-11-22 · 0f009ac

## [2026-11-23 08:43] suggest | suggest: 2 build ideas for 2026-11-23 · 4ab1d0e

## [2026-11-24 08:43] suggest | suggest: 2 build ideas for 2026-11-24 · 25924b5

## [2026-11-25 08:43] suggest | suggest: 2 build ideas for 2026-11-25 · 0c829cd

## [2026-11-26 08:43] suggest | suggest: 2 build ideas for 2026-11-26 · 4defae8

## [2026-11-26 13:07] ingest | add: Skillsync skills marketplace · 004f650
- M ME.md
- M TASTE.md
- A topics/ai/2026-11-26-skillsync-skills-marketplace.jpg
- A topics/ai/2026-11-26-skillsync-skills-marketplace.md

## [2026-11-26 14:04] lint | links: Link Doctor v1 (fix 9 broken links, 44 backlinks, LINKS.md, links panel) · 851ec4c
- M CLAUDE.md
- M topics/ai/2026-11-11-claude-code-agent-tree.md
- M topics/ai/2026-11-13-viggle-remake-open-model.md
- M topics/ai/2026-11-14-escapement-blender-short-film.md
- M topics/ai/2026-11-15-raea-render-engine.md
- M topics/business/2026-11-10-revolio-labs-vfx-feature.md
- … 30 more files

## [2026-11-26 14:05] project | add: project vault sync (Mac + Windows) · 6c1a77a
- M CLAUDE.md

## [2026-11-26 14:06] ingest | add: log-to-brain skill · 1318647

## [2026-11-26 14:08] lint | links: Link Doctor review panel, quality overlay, dismissals, weekly check · 2b25983
- M CLAUDE.md

## [2026-11-26 14:09] system | deploy: batch note-only pushes, deploy every 5 notes or daily flush · aebc41c
- M CLAUDE.md

## [2026-11-26 14:12] system | site: Board (Kanban) and Timeline views · afaa96b
- M CLAUDE.md

## [2026-11-26 14:16] system | site: Canvas moodboards (JSON Canvas) and Gallery/Table saved views · a101c97
- M CLAUDE.md
- A canvases/pixel-art-look.canvas
- A views/libraries.json
- A views/my-games.json
- A views/style-refs.json
- A views/techniques.json
- … 2 more files

## [2026-11-26 14:18] system | site: command palette, resurface card, unread nudge in the 9 AM ideas · aca84d7

## [2026-11-26 14:20] edit | edit: log-to-brain skill reads only what it needs · c4545e6

## [2026-11-26 14:21] edit | edit: keep vault docs out of llms-full.txt (listed, full text via MCP) · 73fa135

## [2026-11-26 14:21] ingest | add: AI group shot retouch · 90b9033
- M ME.md
- M TASTE.md
- M topics/ai/2026-11-18-agent-mistakes-to-checks.md
- A topics/ai/2026-11-26-ai-group-shot-retouch.md

## [2026-11-26 14:23] edit | edit: vault sync merges log.md from both computers instead of a conflict copy · ac2ea14

## [2026-11-26 14:34] edit | edit: lean MCP outputs (taste summary by default, compact catalogs and lists) [deploy] · 288e2da
- M CLAUDE.md

## [2026-11-26 14:45] ingest | add: Album cover composite vault project (linked to AI group shot retouch); route 'log this' to the vault · 163d325
- M CLAUDE.md
- A projects/album-cover-composite/log.md
- A projects/album-cover-composite/project.md

## [2026-11-26 14:45] sync | sync: vault from mac (album-cover-composite): 2 pull · 29596fb
- A projects/.sync/mac.json

## [2026-11-26 14:46] sync | sync: vault from windows (album-cover-composite): 2 pull · c06f9e4
- M ME.md
- M TASTE.md
- A projects/.sync/windows.json

## [2026-11-26 14:55] system | rename: notes name-first, no date in file names (date stays in added:) · 381c9a8
- M CLAUDE.md
- M ME.md
- M TASTE.md
- M canvases/pixel-art-look.canvas
- M projects/album-cover-composite/log.md
- M projects/album-cover-composite/project.md
- … 312 more files

## [2026-11-26 15:02] system | docs: update handoff guide and README for Link Doctor, views, vault sync, batched deploys · f1ce724

## [2026-11-26 15:12] edit | edit: Stick It Up stickers: status read (from site) · 88528d6
- M topics/design/stick-it-up-stickers.md

## [2026-11-26 15:15] system | feat: canvas AUTO from links, technique flows and clusters [deploy] · c15afdd
- M CLAUDE.md

## [2026-11-26 15:23] system | feat: mistakes-to-checks skill, CHECKS.md, check_notes.py, get_checks MCP tool · 2283713
- A CHECKS.md
- M CLAUDE.md
- M ME.md
- M topics/ai/agent-mistakes-to-checks.md
- M topics/gamedev/tukaram-munde-game.md

## [2026-11-26 15:31] system | feat: capture from any chat (MCP write tools + capture-to-brain skill) · ff59d31
- M CLAUDE.md

## [2026-11-26 15:31] system | chore: MCP GET says whether writing is on · 73d497f

## [2026-11-26 15:43] ingest | add: Claude Code usage snapshot · b9c604a
- M ME.md
- M TASTE.md
- A topics/tech/claude-code-usage-snapshot.md

## [2026-11-26 16:11] system | feat: phone and desktop capture (api/capture, iPhone shortcuts, Mac and Windows hotkeys) · 96cda91
- M CLAUDE.md

## [2026-11-26 16:12] system | feat: offline search (brain command + offline site) and weekly health report with backups · 7326517
- M CLAUDE.md

## [2026-11-26 16:13] system | feat: asset library (kit), game playtest log, build ideas tracked on the Board · 0af8cde
- M CLAUDE.md
- M ME.md
- M TASTE.md
- M topics/ai/ai-group-shot-retouch.md
- M topics/ai/cinematic-film-skill.md
- M topics/ai/claude-code-paintings.md
- … 35 more files

## [2026-11-26 16:15] system | feat: project briefing, idea to project, context-aware resurfacing, weekly digest · 91d16c0
- M CLAUDE.md

## [2026-11-26 16:55] system | docs: iPhone shortcut skips image lookup for shared links, no empty header · 69ea117

## [2026-11-26 17:02] system | chore: log capture requests (no key) to debug iPhone shortcut · 2a5dd2c

## [2026-11-26 17:04] capture | capture: X post (from iPhone share sheet) · 537baf3
- A inbox/2026-11-26-170457-x-post.md

## [2026-11-26 17:05] capture | capture: X post (from iPhone share sheet) · 6241349
- A inbox/2026-11-26-170529-x-post.md

## [2026-11-26 17:07] ingest | file: 2 inbox captures · d8f5004
- M ME.md
- M TASTE.md
- D inbox/2026-11-26-170457-x-post.md
- D inbox/2026-11-26-170529-x-post.md
- A topics/gamedev/open-source-gta-take.md
- A topics/gamedev/sprite-stacking-canvas-skill.jpg
- … 2 more files

## [2026-11-26 17:18] capture | capture: Hello (from iPhone voice) · cb6417e
- A inbox/2026-11-26-171814-hello.md

## [2026-11-26 17:19] system | chore: remove voice-note test capture · 1433486
- D inbox/2026-11-26-171814-hello.md

## [2026-11-26 17:23] system | feat: right-click capture (Mac Quick Action steps, Windows Send to > Second Brain) · fc03d91

## [2026-11-26 17:30] capture | capture: Screenshot (from Windows Send to) · b6b4957
- A inbox/2026-11-26-172959-screenshot.jpg
- A inbox/2026-11-26-172959-screenshot.md

## [2026-11-26 17:30] system | docs: handoff guide and README for any-chat capture, checks, device capture, briefings, asset library, playtests, canvas AUTO · 8538eba

## [2026-11-26 17:31] capture | capture: Screenshot (from Windows snip) · 2a8975f
- A inbox/2026-11-26-173148-screenshot.jpg
- A inbox/2026-11-26-173148-screenshot.md

## [2026-11-26 18:00] capture | capture: Instagram post (from iPhone share sheet) · a3130a9
- A inbox/2026-11-26-180029-instagram-post.md

## [2026-11-26 18:04] ingest | file: 1 inbox capture (Transition plugin idea) [deploy] · 4d2e05e
- M ME.md
- M TASTE.md
- D inbox/2026-11-26-180029-instagram-post.md
- M topics/tech/dit-offload-checker-idea.md
- M topics/tech/frame-tracker-dashboard.md
- A topics/tech/transition-plugin-idea.jpg
- … 1 more files

## [2026-11-26 18:11] capture | capture: X post (from iPhone share sheet) · 0cea870
- A inbox/2026-11-26-181127-x-post.md

## [2026-11-26 18:25] archive | delete: Screenshot (from site) · 77767d2
- D inbox/2026-11-26-172959-screenshot.jpg
- D inbox/2026-11-26-172959-screenshot.md

## [2026-11-26 18:25] archive | delete: Screenshot (from site) · 67240bc
- D inbox/2026-11-26-173148-screenshot.jpg
- D inbox/2026-11-26-173148-screenshot.md

## [2026-11-26 18:27] ingest | file: 1 inbox capture (Opus presentation prompt) · 995946f
- M ME.md
- M TASTE.md
- D inbox/2026-11-26-181127-x-post.md
- M topics/ai/claude-video-edit.md
- A topics/ai/opus-presentation-prompt.md

## [2026-11-26 18:29] system | docs: twice-daily inbox sort steps · c28fb9a
- M CLAUDE.md

## [2026-11-26 18:38] system | feat: SORT INBOX button on the site (Claude API sorts inbox/ in one commit) · ee0c7ad
- M CLAUDE.md

## [2026-11-26 18:41] system | chore: deploy to pick up ANTHROPIC_API_KEY and SOCIAL_READER_URL [deploy] · 64d00e2

## [2026-11-26 18:46] system | fix: centre the top nav on every screen width · 86aa6b6

## [2026-11-26 18:55] system | feat: busy tags grow into categories (propose, then approve) · 6de590e
- M CLAUDE.md

## [2026-11-26 20:03] lint | links: unlink Polyfork 3D assets <-> ARC 3D art dataset (from site) · 896e1a7
- M topics/gamedev/polyfork-3d-assets.md

## [2026-11-26 20:03] lint | links: unlink Blender storybook hero <-> Pixel sprite search (from site) · ef92d98
- M topics/gamedev/blender-mcp-storybook-hero-workflow.md

## [2026-11-26 20:03] lint | links: unlink App growth checklist <-> Native Swift tip (from site) · e51aa88
- M topics/business/app-growth-checklist.md

## [2026-11-26 20:03] lint | links: unlink Blender storybook hero <-> Godot waterfall shader (from site) · 7fe39d0
- M topics/gamedev/blender-mcp-storybook-hero-workflow.md

## [2026-11-26 20:03] move | move: video-editing becomes a category, 12 notes (from site) · 37665dd
- M canvases/pixel-art-look.canvas
- D topics/ai/cinematic-film-skill.md
- D topics/ai/cinematic-film-skill.webp
- D topics/ai/claude-video-edit.jpg
- D topics/ai/claude-video-edit.md
- D topics/ai/relayvsr-video-upscaler.jpg
- … 33 more files

## [2026-11-26 20:03] move | move: animation becomes a category, 8 notes (from site) · 0f4107c
- A topics/animation/ai-tween-paint-harness.jpg
- A topics/animation/ai-tween-paint-harness.md
- A topics/animation/blender-mcp-storybook-hero-workflow.md
- A topics/animation/blender-mcp-storybook-hero-workflow.png
- A topics/animation/impossible-weapon-knight-animation.jpg
- A topics/animation/impossible-weapon-knight-animation.md
- … 26 more files

## [2026-11-26 20:04] move | move: revolio becomes a category, 15 notes (from site) · 30c4f11
- M canvases/pixel-art-look.canvas
- D topics/ai/revolio-labs-app.md
- D topics/ai/revolio-studio-v1.md
- D topics/business/emergent-pitch-deck.md
- D topics/business/idea-archive-site.md
- D topics/business/revolio-labs-vfx-feature.md
- … 25 more files

## [2026-11-26 20:11] system | site: one shared look (base.css) with thin dark scrollbars on every page · 8dcf976
- M CLAUDE.md

## [2026-11-26 21:30] sync | sync: vault from mac (album-cover-composite): 2 pull · 04fb0f6
- M ME.md
- M TASTE.md
- M projects/.sync/mac.json

## [2026-11-26 21:39] edit | edit: Tukaram Munde game: stage dropped (from site) · c3bfdce
- M topics/gamedev/tukaram-munde-game.md

## [2026-11-26 22:00] sync | sync: vault from windows (album-cover-composite): 2 pull · 3c82694
- M ME.md
- M TASTE.md
- M projects/.sync/windows.json

## [2026-11-27 00:57] ingest | add: Cascadeur 2026.3 update · 3d57395
- M ME.md
- M TASTE.md
- M topics/animation/blender-mcp-storybook-hero-workflow.md
- A topics/animation/cascadeur-2026-3-release.jpg
- A topics/animation/cascadeur-2026-3-release.md
- M topics/animation/procedural-arm-rig-demo.md
- … 2 more files

## [2026-11-27 01:01] ingest | add: Claude Blender samurai · 0abc7c9
- M ME.md
- M TASTE.md
- M topics/animation/blender-mcp-storybook-hero-workflow.md
- M topics/animation/cascadeur-2026-3-release.md
- A topics/animation/claude-blender-samurai-build.jpg
- A topics/animation/claude-blender-samurai-build.md
- … 1 more files

## [2026-11-27 01:03] capture | capture: X post (from iPhone share sheet) · c1b1d68
- A inbox/2026-11-27-010303-x-post.md

## [2026-11-27 01:03] capture | capture: X post (from iPhone share sheet) · 15f274f
- A inbox/2026-11-27-010317-x-post.md

## [2026-11-27 01:36] ingest | add: Chris Nijhof designer · ac090d0
- M ME.md
- M TASTE.md
- M topics/design/ayush-soni-visual-design-post.md
- A topics/design/chris-nijhof-ui-designer.md
- M topics/design/storage-scanner-ui.md

## [2026-11-27 02:30] ingest | add: 4DGS video test · 9b5b75e
- M ME.md
- M TASTE.md
- M topics/gamedev/pixel-art-gaussian-splats.md
- A topics/video-editing/4dgs-single-video-test.jpg
- A topics/video-editing/4dgs-single-video-test.md

## [2026-11-27 08:43] suggest | suggest: 3 build ideas for 2026-11-27 · b107327

## [2026-11-27 08:51] ingest | file: 2 inbox captures · 6a441b5
- M ME.md
- M TASTE.md
- D inbox/2026-11-27-010303-x-post.md
- D inbox/2026-11-27-010317-x-post.md
- A topics/gamedev/ai-texturing-blender-addon.jpg
- A topics/gamedev/ai-texturing-blender-addon.md
- … 5 more files

## [2026-11-27 12:38] ingest | add: Agentic toasts UI · eb3b40d
- M ME.md
- M TASTE.md
- A topics/design/agentic-toasts-ui.jpg
- A topics/design/agentic-toasts-ui.md
- M topics/design/storage-scanner-ui.md
- M topics/design/unslop-ui-skill.md

## [2026-11-27 17:03] ingest | add: Hollow Warden Blender repos · 0949435
- M ME.md
- M TASTE.md
- M topics/animation/blender-mcp-storybook-hero-workflow.md
- M topics/animation/claude-blender-samurai-build.md
- A topics/animation/hollow-warden-blender-repos.jpg
- A topics/animation/hollow-warden-blender-repos.md

## [2026-11-27 18:14] ingest | add: Tessera dashboard UI · c276dc7
- M ME.md
- M TASTE.md
- M topics/design/agentic-toasts-ui.md
- M topics/design/storage-scanner-ui.md
- M topics/design/strawhat-homelab-dashboard.md
- A topics/design/tessera-dark-dashboard-ui.jpg
- … 1 more files

## [2026-11-27 18:16] ingest | add: Agent issue stack · 1165114
- M ME.md
- M TASTE.md
- A topics/design/agent-issue-stack-component.jpg
- A topics/design/agent-issue-stack-component.md
- M topics/design/agentic-toasts-ui.md
- M topics/design/astryx-design-system.md
- … 1 more files

## [2026-11-27 18:18] ingest | add: Claude video tools compared · 98eb652
- M ME.md
- M TASTE.md
- M topics/ai/escapement-blender-short-film.md
- M topics/ai/raea-render-engine.md
- M topics/video-editing/cinematic-film-skill.md
- A topics/video-editing/claude-video-tools-compared.jpg
- … 1 more files

## [2026-11-27 21:18] ingest | add: Tiny 3D exercise animations · e07af5c
- M ME.md
- M TASTE.md
- M topics/health/bulkbros-gym-app.md
- M topics/tech/native-swift-app-tip.md
- A topics/tech/tiny-3d-exercise-animations.jpg
- A topics/tech/tiny-3d-exercise-animations.md

## [2026-11-28 08:43] suggest | suggest: 3 build ideas for 2026-11-28 · 7875878

## [2026-11-28 09:45] ingest | add: Papercraft agent skill · fd3c22b
- M ME.md
- M TASTE.md
- A topics/gamedev/papercraft-agent-skill.jpg
- A topics/gamedev/papercraft-agent-skill.md
- M topics/video-editing/cinematic-film-skill.md

## [2026-11-28 12:26] ingest | add: Obsidian agent workflow · 29bbbc9
- M ME.md
- M TASTE.md
- M topics/ai/agent-mistakes-to-checks.md
- A topics/ai/obsidian-hermes-agent-workflow.md
- M topics/ai/try-orchestrator-workflow.md
- M topics/productivity/second-brain-repo.md

## [2026-11-28 12:33] ingest | add: Colab GLM launcher · 75c20b9
- M ME.md
- M TASTE.md
- A topics/ai/colab-glm-launcher.jpg
- A topics/ai/colab-glm-launcher.md

## [2026-11-28 13:41] ingest | add: Claptrap agent app · 6bd942d
- M ME.md
- M TASTE.md
- A topics/ai/claptrap-agent-app.jpg
- A topics/ai/claptrap-agent-app.md

## [2026-11-29 08:43] suggest | suggest: 3 build ideas for 2026-11-29 · e9d4780

## [2026-11-29 09:43] lint | links: weekly check · df2dea2
- M topics/ai/agent-mistakes-to-checks.md
- M topics/ai/claude-code-agent-tree.md
- M topics/ai/escapement-blender-short-film.md
- M topics/ai/raea-render-engine.md
- M topics/ai/try-orchestrator-workflow.md
- M topics/animation/blender-mcp-storybook-hero-workflow.md
- … 46 more files

## [2026-11-29 12:07] ingest | add: Twig and cargo-gc · d23373d
- M ME.md
- M TASTE.md
- A topics/tech/twig-cargo-gc-tools.md

## [2026-11-30 00:21] ingest | add: VZN session replay (from chat) · 558033c
- M topics/ai/claptrap-agent-app.md
- A topics/tech/vzn-session-replay.md

## [2026-11-30 00:21] ingest | add: VZN cost per thread (from chat) · bf7acbf
- M topics/design/strawhat-homelab-dashboard.md
- M topics/tech/claude-code-usage-snapshot.md
- A topics/tech/vzn-cost-per-thread.md

## [2026-11-30 00:21] ingest | add: VZN agent handoff board (from chat) · ec294a3
- M topics/design/agent-issue-stack-component.md
- M topics/design/agentic-toasts-ui.md
- A topics/tech/vzn-agent-handoff-board.md

## [2026-11-30 00:21] ingest | add: VZN smart project memory (from chat) · 63c87bb
- M topics/ai/obsidian-hermes-agent-workflow.md
- A topics/tech/vzn-smart-project-memory.md

## [2026-11-30 00:27] ingest | add: GLSL Studies library · 9bbead7
- M ME.md
- M TASTE.md
- M topics/gamedev/anyvfx-shader-skill.md
- A topics/gamedev/glsl-studies-shader-library.jpg
- A topics/gamedev/glsl-studies-shader-library.md

## [2026-11-30 08:43] suggest | suggest: 2 build ideas for 2026-11-30 · 506f155

## [2026-11-30 11:49] ingest | add: Delegate crew handoffs (from chat) · f89aab4
- A topics/ai/delegate-crew-handoffs.md

## [2026-11-30 13:36] edit | edit: VZN session replay (from chat) · 3484178
- M topics/tech/vzn-session-replay.md

## [2026-11-30 13:36] edit | edit: VZN cost per thread (from chat) · ee66bfd
- M topics/tech/vzn-cost-per-thread.md

## [2026-11-30 13:36] edit | edit: VZN agent handoff board (from chat) · ab65508
- M topics/tech/vzn-agent-handoff-board.md

## [2026-11-30 13:36] edit | edit: VZN smart project memory (from chat) · e0e2aeb
- M topics/tech/vzn-smart-project-memory.md

## [2026-11-30 13:42] ingest | add: Procedural pixel snow scene · e4e15c2
- M ME.md
- M TASTE.md
- M topics/ai/claude-code-paintings.md
- A topics/gamedev/procedural-pixel-snow-scene.jpg
- A topics/gamedev/procedural-pixel-snow-scene.md
- M topics/gamedev/sprite-stacking-pixel-art.md

## [2026-12-01 08:43] suggest | suggest: 2 build ideas for 2026-12-01 · cc1b2a1

## [2026-12-01 15:13] ingest | add: 2 entries · 6769532
- M ME.md
- M TASTE.md
- M topics/design/agent-issue-stack-component.md
- M topics/design/agentic-toasts-ui.md
- A topics/design/deployment-deck-cards.jpg
- A topics/design/deployment-deck-cards.md
- … 4 more files

## [2026-12-01 15:14] ingest | add: Agent config sync · 83ef338
- M ME.md
- M TASTE.md
- A topics/ai/agent-config-sync-setup.md
- M topics/ai/claude-code-agent-tree.md
- M topics/ai/ship-mcp-server-tip.md

## [2026-12-01 15:16] ingest | add: Agent skill drift habits · ebd04db
- M ME.md
- M TASTE.md
- M topics/ai/agent-mistakes-to-checks.md
- A topics/ai/agent-skill-drift-habits.md
- M topics/ai/obsidian-hermes-agent-workflow.md
- M topics/productivity/second-brain-repo.md

## [2026-12-01 15:39] ingest | add: Unreal November tutorials · 3a1f448
- M ME.md
- M TASTE.md
- M topics/gamedev/metahuman-maker-agent-addon.md
- A topics/gamedev/unreal-november-learning.jpg
- A topics/gamedev/unreal-november-learning.md

## [2026-12-01 19:02] ingest | add: OmniFabric garment model · b0500ae
- M ME.md
- M TASTE.md
- A topics/gamedev/omnifabric-garment-to-3d.jpg
- A topics/gamedev/omnifabric-garment-to-3d.md

## [2026-12-01 19:02] ingest | add: Daily habits card · 0b8b449
- M ME.md
- M TASTE.md
- M topics/design/agentic-toasts-ui.md
- A topics/design/daily-habits-card-ui.jpg
- A topics/design/daily-habits-card-ui.md
- M topics/design/sleep-alarm-ui.md

## [2026-12-02 02:00] ingest | add: Anime.js v5 editor · a831b2c
- M ME.md
- M TASTE.md
- A topics/animation/animejs-v5-animation-editor.jpg
- A topics/animation/animejs-v5-animation-editor.md
- M topics/animation/mohamed-siddique-flower-site.md
- M topics/revolio/revolio-labs-site.md

## [2026-12-02 08:43] suggest | suggest: 2 build ideas for 2026-12-02 · 8cb9a86

## [2026-12-02 16:29] ingest | add: Depth lens emulation app · 79bfeaf
- M ME.md
- M TASTE.md
- M topics/ai/lens-focal-length-guide.md
- A topics/tech/depth-lens-emulation-app.jpg
- A topics/tech/depth-lens-emulation-app.md

## [2026-12-02 17:00] ingest | add: TERZI garment model · de21157
- M ME.md
- M TASTE.md
- M topics/gamedev/omnifabric-garment-to-3d.md
- A topics/gamedev/terzi-photo-to-garments.jpg
- A topics/gamedev/terzi-photo-to-garments.md

## [2026-12-02 17:14] ingest | add: FiatLux video relighting · 8744167
- M ME.md
- M TASTE.md
- A topics/video-editing/fiatlux-video-relighting.jpg
- A topics/video-editing/fiatlux-video-relighting.md

## [2026-12-02 18:04] ingest | add: Proteus human dataset · 3b10fa0
- M ME.md
- M TASTE.md
- M topics/gamedev/omnifabric-garment-to-3d.md
- A topics/gamedev/proteus-clothed-human-dataset.jpg
- A topics/gamedev/proteus-clothed-human-dataset.md
- M topics/gamedev/terzi-photo-to-garments.md

## [2026-12-03 08:43] suggest | suggest: 3 build ideas for 2026-12-03 · 238aa0d

## [2026-12-03 22:33] ingest | add: Agent secret-swap proxy · b7d4edb
- M ME.md
- M TASTE.md
- A topics/ai/agent-secret-swap-proxy.md
- M topics/tech/vibe-coded-app-security.md

## [2026-12-03 22:36] ingest | add: LTX compositing API · 11b37cd
- M ME.md
- M TASTE.md
- M topics/video-editing/fiatlux-video-relighting.md
- A topics/video-editing/ltx-ai-compositing-api.jpg
- A topics/video-editing/ltx-ai-compositing-api.md

## [2026-12-03 23:26] ingest | add: SSH post-quantum check · 50954bd
- M ME.md
- M TASTE.md
- A topics/tech/ssh-post-quantum-check.jpg
- A topics/tech/ssh-post-quantum-check.md
- M topics/tech/vibe-coded-app-security.md

## [2026-12-04 00:01] ingest | add: Agent test visualiser · 4a2cf76
- M ME.md
- M TASTE.md
- M topics/design/agent-issue-stack-component.md
- A topics/design/agent-test-run-visualiser.jpg
- A topics/design/agent-test-run-visualiser.md
- M topics/design/agentic-toasts-ui.md
- … 1 more files

## [2026-12-04 08:43] suggest | suggest: 3 build ideas for 2026-12-04 · 56e7b87

## [2026-12-04 13:00] ingest | add: Shopify skate game · 6d14e45
- M ME.md
- M TASTE.md
- M topics/gamedev/bonk-court-game.md
- M topics/gamedev/glsl-studies-shader-library.md
- M topics/gamedev/papercraft-agent-skill.md
- A topics/gamedev/shopify-bfcm-skate-game.jpg
- … 1 more files

## [2026-12-04 13:01] ingest | add: Pixelcore pixel skill (from chat) · fd3d508
- M topics/gamedev/papercraft-agent-skill.md
- A topics/gamedev/pixelcore-pixel-skill.md
- M topics/gamedev/procedural-pixel-snow-scene.md
- M topics/gamedev/sprite-stacking-canvas-skill.md

## [2026-12-04 13:45] ingest | add: Glowing orb nav · 55e9ab5
- M ME.md
- M TASTE.md
- M topics/design/agentic-toasts-ui.md
- A topics/revolio/glowing-orb-nav-bar.jpg
- A topics/revolio/glowing-orb-nav-bar.md
- M topics/revolio/revolio-labs-app.md

## [2026-12-04 13:46] ingest | add: Dither waves UI · ea62490
- M ME.md
- M TASTE.md
- M topics/design/agent-test-run-visualiser.md
- M topics/design/agentic-toasts-ui.md
- M topics/design/deployment-deck-cards.md
- A topics/design/dither-waves-card-transition.jpg
- … 1 more files

## [2026-12-05 04:00] ingest | add: AGENTS.md eval trim · b48e497
- M ME.md
- M TASTE.md
- M topics/ai/agent-config-sync-setup.md
- M topics/ai/agent-mistakes-to-checks.md
- M topics/ai/agent-skill-drift-habits.md
- A topics/ai/agents-md-eval-trim.md

## [2026-12-05 04:04] ingest | add: Open model agent stack · 38933d0
- M ME.md
- M TASTE.md
- M topics/ai/agent-config-sync-setup.md
- M topics/ai/colab-glm-launcher.md
- A topics/ai/open-model-agent-stack.md

## [2026-12-05 04:08] ingest | add: Easel artifacts app · df8599b
- M ME.md
- M TASTE.md
- A topics/ai/easel-artifacts-app.jpg
- A topics/ai/easel-artifacts-app.md
- M topics/ai/open-model-agent-stack.md
- M topics/design/yoji-agentic-workspace.md

## [2026-12-05 04:09] ingest | add: GitHub CD-ROM ad · d90bd6f
- M ME.md
- M TASTE.md
- A topics/business/github-cd-rom-ad.jpg
- A topics/business/github-cd-rom-ad.md

## [2026-12-05 04:27] ingest | add: Agent harness roadmap · 85ca297
- M ME.md
- M TASTE.md
- A topics/ai/agent-harness-roadmap.md

## [2026-12-05 08:43] suggest | suggest: 3 build ideas for 2026-12-05 · 761ac29

## [2026-12-05 13:05] ingest | add: unread Instagram reel to inbox · 299b5e6
- M ME.md
- M TASTE.md
- A inbox/2026-12-05-133526-instagram-reel-dgju1t.md

## [2026-12-05 13:17] ingest | add: Prompt history UI · f8aedbc
- M ME.md
- M TASTE.md
- M topics/design/agent-issue-stack-component.md
- A topics/design/prompt-history-branch-ui.jpg
- A topics/design/prompt-history-branch-ui.md

## [2026-12-05 13:55] ingest | add: Impact Frames asset · 1485142
- M ME.md
- M TASTE.md
- A topics/gamedev/impact-frames-ue5-asset.jpg
- A topics/gamedev/impact-frames-ue5-asset.md

## [2026-12-05 17:51] ingest | file: 1 inbox captures · d2fde98
- M ME.md
- M TASTE.md
- D inbox/2026-12-05-133526-instagram-reel-dgju1t.md
- A topics/animation/mhfrt-lip-sync-addon.jpg
- A topics/animation/mhfrt-lip-sync-addon.md
- M topics/animation/toyxyz-blender-retargeter.md

## [2026-12-06 02:22] ingest | add: Blender MCP vs CLI · 10f37cd
- M ME.md
- M TASTE.md
- A topics/ai/blender-mcp-vs-cli-reference.jpg
- A topics/ai/blender-mcp-vs-cli.jpg
- A topics/ai/blender-mcp-vs-cli.md
- M topics/ai/escapement-blender-short-film.md
- … 1 more files

## [2026-12-06 08:43] suggest | suggest: 2 build ideas for 2026-12-06 · ec57d5e

## [2026-12-06 09:43] lint | links: weekly check · 5ee3abb
- M topics/ai/agent-config-sync-setup.md
- M topics/ai/agent-mistakes-to-checks.md
- M topics/ai/agent-skill-drift-habits.md
- M topics/ai/claude-code-agent-tree.md
- M topics/ai/claude-code-paintings.md
- M topics/ai/colab-glm-launcher.md
- … 29 more files

## [2026-12-06 12:02] ingest | add: AC9 Cloth Sim agent · 1327d0b
- M ME.md
- M TASTE.md
- M topics/animation/claude-blender-samurai-build.md
- A topics/gamedev/ac9-cloth-sim-agent.jpg
- A topics/gamedev/ac9-cloth-sim-agent.md
- M topics/gamedev/omnifabric-garment-to-3d.md
- … 1 more files

## [2026-12-06 16:33] ingest | add: 2 entries · b36f5e4
- M ME.md
- M TASTE.md
- M topics/gamedev/ac9-cloth-sim-agent.md
- M topics/gamedev/impact-frames-ue5-asset.md
- A topics/gamedev/liquigen-blood-flipbooks.jpg
- A topics/gamedev/liquigen-blood-flipbooks.md
- … 3 more files

## [2026-12-06 16:33] ingest | add: Gemini Tripo characters · 05a4939
- M ME.md
- M TASTE.md
- A topics/gamedev/gemini-tripo-character-pipeline.jpg
- A topics/gamedev/gemini-tripo-character-pipeline.md

## [2026-12-06 16:47] system | site: graph cluster toggle, semantic zoom, filters, size by importance, hover cards · 8e4026d
- M CLAUDE.md

## [2026-12-06 17:28] curate | taste: extract-taste skill + taste boards, add 3 entries · 59d6e16
- M CLAUDE.md
- M ME.md
- M TASTE.md
- A canvases/taste-ayush-soni-visual-design-post.canvas
- A canvases/taste-profile.canvas
- M topics/design/ayush-soni-visual-design-post.md
- … 9 more files

## [2026-12-06 17:29] ingest | add: Godot foot IK · 6e328ee
- M ME.md
- M TASTE.md
- M topics/animation/procedural-arm-rig-demo.md
- A topics/gamedev/godot-foot-ik-als.jpg
- A topics/gamedev/godot-foot-ik-als.md

## [2026-12-07 08:43] suggest | suggest: 2 build ideas for 2026-12-07 · 0b8e54d

## [2026-12-07 15:36] ingest | add: inbox capture (YouTube video, needs info) · f19e606
- M ME.md
- M TASTE.md
- A inbox/2026-12-07-153416-i-play-my-game.md

## [2026-12-07 15:43] system | tools: Social Reader reads YouTube videos (transcript, description, frames) · ce03fd6

## [2026-12-07 15:44] system | tools: Social Reader YouTube code in its own module · 2578b6a

## [2026-12-07 15:44] system | tools: Social Reader YouTube as an add-on module, reader_core unchanged · 52b2378

## [2026-12-07 15:46] edit | edit: Procedural impact frame (original post) · f78d415
- M ME.md
- M topics/gamedev/procedural-impact-frame-vfx.md

## [2026-12-07 16:06] system | tools: Social Reader reads YouTube through Gemini when YouTube blocks the server · 06dcb2c

## [2026-12-07 16:06] system | tools: Social Reader YouTube description and time budget · 1340e76

## [2026-12-07 16:10] system | tools: Social Reader README, Gemini wait setting · 44036fc

## [2026-12-07 16:13] ingest | file: Quorum Godot devlog · eceeae5
- M ME.md
- M TASTE.md
- D inbox/2026-12-07-153416-i-play-my-game.md
- M topics/gamedev/lastmaglab-top-down-shooter.md
- M topics/gamedev/npcs-on-strike-concept.md
- M topics/gamedev/polyfork-3d-assets.md
- … 2 more files

## [2026-12-07 16:14] edit | edit: Quorum Godot devlog wording · 8ced74b
- M topics/gamedev/quorum-godot-devlog.md

## [2026-12-07 19:27] ingest | add: Smart Outfit Weights · d39d5d3
- M ME.md
- M TASTE.md
- M topics/animation/hollow-warden-blender-repos.md
- M topics/gamedev/ac9-cloth-sim-agent.md
- A topics/gamedev/smart-outfit-weights-addon.md

## [2026-12-08 00:12] system | site: stronger node size variation by link count · eaf73e6
- M CLAUDE.md

## [2026-12-08 00:27] ingest | add: SYSTMS-Pose face rig · 3a53013
- M ME.md
- M TASTE.md
- M topics/video-editing/4dgs-single-video-test.md
- A topics/video-editing/systms-pose-comfyui-face-rig.jpg
- A topics/video-editing/systms-pose-comfyui-face-rig.md

## [2026-12-08 03:07] ingest | add: Agents waste-of-time take · 0185f4f
- M ME.md
- M TASTE.md
- A topics/ai/agents-waste-of-time-take.jpg
- A topics/ai/agents-waste-of-time-take.md
- M topics/ai/ship-mcp-server-tip.md

## [2026-12-08 03:21] ingest | add: Clouds Against Humanity · f851172
- M ME.md
- M TASTE.md
- A topics/learning/clouds-against-humanity-wiki.jpg
- A topics/learning/clouds-against-humanity-wiki.md
- M topics/tech/vibe-coded-app-security.md

## [2026-12-08 03:32] ingest | add: OmniVoice voice cloning · 1270c4f
- M ME.md
- M TASTE.md
- A topics/ai/omnivoice-voice-cloning.jpg
- A topics/ai/omnivoice-voice-cloning.md
- M topics/tech/stm-stem-splitter.md

## [2026-12-08 03:34] ingest | add: Tripo game-ready character · 2b665b9
- M ME.md
- M TASTE.md
- M topics/gamedev/gemini-tripo-character-pipeline.md
- A topics/gamedev/tripo-to-game-ready-character.jpg
- A topics/gamedev/tripo-to-game-ready-character.md
- M topics/gamedev/unreal-november-learning.md

## [2026-12-08 03:59] ingest | add: AI-native enterprise checklist · 55dcd8b
- M ME.md
- M TASTE.md
- M topics/ai/agent-config-sync-setup.md
- M topics/ai/agent-mistakes-to-checks.md
- A topics/ai/ai-native-enterprise-traits.md

## [2026-12-08 08:43] suggest | suggest: 2 build ideas for 2026-12-08 · da75f20

## [2026-12-08 11:10] ingest | add: Agent determinism techniques · 49e6851
- M ME.md
- M TASTE.md
- A topics/ai/agent-determinism-techniques.md
- A topics/ai/agent-determinism-techniques.png
- M topics/ai/agents-md-eval-trim.md

## [2026-12-08 11:27] ingest | add: Spell VFX pack · 3b1ee51
- M ME.md
- M TASTE.md
- M topics/gamedev/anyvfx-shader-skill.md
- A topics/gamedev/spell-vfx-pack-threejs.jpg
- A topics/gamedev/spell-vfx-pack-threejs.md

## [2026-12-08 12:38] system | feat: Brain FS (read-only file verbs + resources) and ask-before-log session rules · 6020cc6
- M CLAUDE.md

## [2026-12-08 12:55] system | fix: ask to log after a finished task (not session end) + [brain rules] reminder in read tools · b750a35
- M CLAUDE.md

## [2026-12-08 13:04] system | feat: Brain FS phase 2, guarded file writes (write/append/move/delete) · ff92293
- M CLAUDE.md

## [2026-12-08 13:07] project | log: album-cover-composite 2026-12-08 (from chat) · 3cbed3e
- M projects/album-cover-composite/log.md

## [2026-12-08 13:11] system | feat: Brain FS phase 3, per-project AGENTS.md contracts (ICM style) · c438256
- M CLAUDE.md
- A projects/album-cover-composite/AGENTS.md

## [2026-12-08 13:17] ingest | add: 41 project folders from existing project notes · cb50b0f
- A projects/bonk-court-game/AGENTS.md
- A projects/bonk-court-game/log.md
- A projects/bonk-court-game/project.md
- A projects/bulkbros-gym-app/project.md
- A projects/canvasflow-whiteboard/AGENTS.md
- A projects/canvasflow-whiteboard/log.md
- … 95 more files

## [2026-12-08 13:18] system | site: project folder (share, AGENTS/LOG links) in the note panel and on Board project cards · d7adade

## [2026-12-08 13:22] system | docs: README and HANDOFF cover Brain FS, writes, session rules, project contracts · e9496b5

## [2026-12-08 13:50] curate | taste: refresh TASTE.md and ME.md, Sunday check now keeps them current · 0f47b1c
- M CLAUDE.md
- M ME.md
- M TASTE.md
- M canvases/taste-profile.canvas

## [2026-12-08 13:56] system | rename: site to vault.pxlvzn.in, repo to YuvrajxGarg/vault · 916461c
- M CLAUDE.md
- M ME.md

## [2026-12-08 15:17] system | feat: concept pages, LOG.md, wiki lint and filed answers (Karpathy LLM wiki) · e839e78
- M CLAUDE.md
- A concepts/3d-character-pipeline.md
- A concepts/README.md
- A concepts/agent-reliability.md
- A concepts/agent-ui.md
- A concepts/ai-video-generation.md
- … 1 more files

## [2026-12-08 15:20] system | site: group the graph menus into a sidebar and a segmented toolbar · f2a2c42
- M CLAUDE.md

## [2026-12-08 15:21] edit | edit: finish the vault.pxlvzn.in rename in sync, extension, task docs and notes · fa86570
- M CLAUDE.md
- M projects/second-brain-repo/project.md
- M topics/productivity/second-brain-repo.md
- M topics/tech/pxlvzn-label.md

## [2026-12-08 15:23] system | site: display toggles move to the sidebar, sidebar folds to one line ([) · b2fd6c0
- M CLAUDE.md

## [2026-12-08 15:24] system | site: cluster and size move to the sidebar (LAYOUT section) · f1b3629
- M CLAUDE.md

## [2026-12-08 15:30] system | site: brain.pxlvzn.in Make your own brain setup site · 08bdafb
- M CLAUDE.md

## [2026-12-08 15:31] system | api: copies of the engine on Vercel read and write their own repo (VERCEL_GIT_REPO_ID) · 6a91fc4

## [2026-12-08 15:31] system | scripts: make_starter.sh builds the clean brain-starter engine (no notes) · 4eee2ec

## [2026-12-08 15:33] system | site: Deploy buttons clone YuvrajxGarg/brain (the clean starter) · 1a264b0

## [2026-12-08 15:34] system | site: edge-docked sidebar that slides over the graph instead of offsetting it · fd440c8
- M CLAUDE.md

## [2026-12-08 15:37] system | site: swap the cartoon mascot for a dot-matrix brain that lights up as links land · b33fb65

## [2026-12-08 15:39] system | site: hero is a live mini graph in the vault look, no mascot · 75a67c5

## [2026-12-08 15:47] system | site: CONCEPTS view, read concept pages with their notes · 597c6f3
- M CLAUDE.md
- M concepts/README.md

## [2026-12-08 15:53] system | site: FILES view and BRAIN sidebar group, every brain feature viewable · 572e2ec
- M CLAUDE.md

## [2026-12-08 15:56] ingest | add: Artefakkita archive site · cbb498d
- M ME.md
- M TASTE.md
- A topics/design/artefakkita-archive-site.md

## [2026-12-08 16:02] ingest | add: artefakkita taste captures · 04ccd2a
- A topics/design/artefakkita-archive-site-taste-hover.txt
- A topics/design/artefakkita-archive-site-taste-item.png
- A topics/design/artefakkita-archive-site-taste-phone.png
- A topics/design/artefakkita-archive-site-taste-scroll.png
- A topics/design/artefakkita-archive-site-taste.json
- A topics/design/artefakkita-archive-site-taste.png

## [2026-12-08 16:03] system | tools: Site Reader, read_site MCP tool, extract-taste uses it when a site is blocked · 114d757
- M CLAUDE.md

## [2026-12-08 16:05] curate | taste: Artefakkita archive site · a94c731
- M TASTE.md
- A canvases/taste-artefakkita-archive-site.canvas
- M canvases/taste-profile.canvas
- D topics/design/artefakkita-archive-site-taste-hover.txt
- D topics/design/artefakkita-archive-site-taste.json
- M topics/design/artefakkita-archive-site.md
- … 1 more files

## [2026-12-08 16:05] system | tools: site reader skips borders with no visible colour · b1ff7b0

## [2026-12-08 16:21] ingest | add: Gameable splat character · a7244ad
- M ME.md
- M TASTE.md
- M concepts/3d-character-pipeline.md
- M concepts/browser-games.md
- M topics/gamedev/deformable-gaussian-splats-sim.md
- A topics/gamedev/gameable-splat-character.jpg
- … 2 more files

## [2026-12-08 16:24] ingest | add: Human Generator addon · 28aad27
- M ME.md
- M TASTE.md
- M concepts/3d-character-pipeline.md
- M topics/animation/claude-blender-samurai-build.md
- A topics/gamedev/human-generator-blender-addon.jpg
- A topics/gamedev/human-generator-blender-addon.md
- … 2 more files

## [2026-12-08 22:00] sync | sync: vault from windows (album-cover-composite, bonk-court-game, bulkbros-gym-app, canvasflow-whiteboard +38): 102 pull · 9a82898
- M ME.md
- M TASTE.md
- M projects/.sync/windows.json

## [2026-12-09 08:43] suggest | suggest: 2 build ideas for 2026-12-09 · b5a9e75

## [2026-12-09 11:11] ingest | add: Persistent agents paper · 268543f
- M ME.md
- M TASTE.md
- M topics/ai/agent-harness-roadmap.md
- A topics/ai/langchain-persistent-agents-paper.md

## [2026-12-09 16:17] ingest | add: UIArc multi-agent run · 60850b1
- M ME.md
- M TASTE.md
- M concepts/agent-ui.md
- M topics/design/agent-test-run-visualiser.md
- A topics/design/uiarc-multi-agent-run.jpg
- A topics/design/uiarc-multi-agent-run.md

## [2026-12-09 16:18] ingest | add: PKGD thumbnail reshoot · da0b6e2
- M ME.md
- M TASTE.md
- M topics/video-editing/ltx-ai-compositing-api.md
- A topics/video-editing/pkgd-thumbnail-reshoot-tool.jpg
- A topics/video-editing/pkgd-thumbnail-reshoot-tool.md

## [2026-12-09 16:27] ingest | add: 3D Mac app tutorial · 91e844a
- M ME.md
- M TASTE.md
- A topics/ai/meng-to-3d-mac-app-tutorial.md

## [2026-12-09 21:33] sync | sync: vault from mac (album-cover-composite, bonk-court-game, bulkbros-gym-app, canvasflow-whiteboard +38): 103 pull · 3baf047
- M projects/.sync/mac.json

## [2026-12-10 08:43] suggest | suggest: 3 build ideas for 2026-12-10 · bb92c1b

## [2026-12-10 10:57] ingest | add: Sprite and sound prompt · 0214a74
- M ME.md
- M TASTE.md
- M topics/gamedev/pixel-search-sprite-database.md
- A topics/gamedev/sprite-sheet-spectrogram-prompt.jpg
- A topics/gamedev/sprite-sheet-spectrogram-prompt.md
- M topics/gamedev/sprite-stacking-canvas-skill.md

## [2026-12-10 11:02] system | fix: site-reader ignore step builds when the last deployed commit is outside Vercel's shallow clone · ad250ed

## [2026-12-11 08:43] suggest | suggest: 2 build ideas for 2026-12-11 · 1a7a8c7
