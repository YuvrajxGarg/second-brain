---
name: extract-taste
description: Use when Yuvraj says extract the taste, taste board, study this design, break down this look, or add this to my taste canvas, about a website, image, video, app, album cover or a saved note. Writes a Taste section on the note and a canvas board.
---

# Extract taste into the brain

Turns one visual reference into his taste, in two places:

1. a `## Taste` section on the reference's note (text: searchable, in llms-full and MCP `fetch`), and
2. a moodboard `canvases/taste-<slug>.canvas` (JSON Canvas: the site's CANVAS view and
   Obsidian), laid out by `scripts/taste_canvas.py` from that section.

Idea from Ibelick's extract-taste skill (note `extract-taste-skill`), rebuilt for the brain:
his writes an HTML canvas per source; this one keeps the taste as text in the note and draws
the board from it, so the brain and every agent that reads it share the same taste.
Worked example: `topics/design/ayush-soni-visual-design-post.md` and its board.

## 1. Find or file the source

- A link or image he just sent: file it first like any dump (CLAUDE.md "Filing a dump"; X and
  Instagram through Social Reader). A saved note: `grep -ril` for it and use that note.
- Get pictures of it next to the note (`topics/<topic>/<slug>-taste.png` and so on), embedded
  in `## Summary` with a line saying what's in them:
  - **Website:** `node scripts/taste_measure.mjs <url> topics/<topic>/<slug>-taste` (desktop,
    phone and full-page screenshots, JSON digest of fonts, type sizes per element, colours by
    coverage, CSS variables, radii, shadows, transitions, hover states). It tries Playwright
    here first, then the Site Reader if `SITE_READER_URL`/`SITE_READER_KEY` are set.
    **Exit 3 = this machine can't open the site** (normal in cloud sessions): call the brain
    MCP tool `read_site` with `url` and `save_to: "topics/<topic>/<slug>-taste"`. It opens the
    page on the brain's server, shows you the screenshots, returns the same digest, and
    commits `<slug>-taste.jpg`, `-phone.jpg`, `-full.jpg` to main: `git pull --rebase` and
    embed them. With no shell at all, `read_site` alone is enough (screenshots + digest).
    Only if it says BLOCKED (bot check, robots.txt) ask him for a screenshot.
  - **X / Instagram post or video:** the photos and frames Social Reader returns.
  - **Video file:** `ffmpeg -i in.mp4 -vf fps=1/2 -frames:v 6 frame-%02d.jpg`, keep the 1 or 2 best.
  - **Image:** the image itself.

## 2. Measure, then write the Taste section

Measure before writing. Colours: `python3 scripts/taste_canvas.py note <slug> --print` shows a
palette measured from the note's images; sample exact pixels with Pillow when a colour
matters. Type: from the digest, or by eye from the screenshot (say "by eye"). Never invent a
number you didn't read.

Add `## Taste` above `## Raw`, with these `###` parts in this order (skip one that doesn't
apply, never pad):

- First line: `Extracted <date> with the extract-taste skill from <what>. Board: canvases/taste-<slug>.canvas`.
- `### Rules`: 3 to 6 numbered rules, each one a capable model would get wrong without it,
  with exact values (sizes, ratios, colours). Layout as shares and relations ("card about 45%
  of the frame, centred"), never pixel coordinates.
- `### Palette`: one line per colour, `- #rrggbb role: where it's used`, 4 to 10 of them,
  named by role (ground, ink, accent...). The board draws them as swatches.
- `### Fonts`: the faces by name, each with the closest open-licence substitute. Then a short
  HTML specimen. Never copy font files.
- `### Type scale`: one HTML line per level at its real size, with a caption `size/line ·
  weight · tracking`.
- `### Signature`: the one moment that makes it recognisable, in a sentence, then drawn in
  HTML/CSS (gradients, borders, shapes) at about 300px tall. No photos, no grey boxes.
- `### Elements`: buttons, cards, inputs, chips with their states (rest, hover, focus,
  pressed), as bullets with values.
- `### Motion`: durations, easing, what moves and what stays. "None seen" when it's still.
- `### Layout` (optional, one): the grid or composition as shares.
- `### Application`: the taste used on something the source doesn't have, preferably one of
  his own things (a Revolio Labs screen, a PXLVZN app, a game HUD, a launch-film title card).
  Name the project by its note title.

HTML inside the section: plain `<div style="...">` only (no scripts, no classes, no external
fonts or images). The site sanitises it and Obsidian shows it. Original copy only: the
source's logo, name and text appear in the Source card (the note itself), not rebuilt.

## 3. Build the board

```
python3 scripts/taste_canvas.py note <slug>      # canvases/taste-<slug>.canvas
python3 scripts/taste_canvas.py profile          # canvases/taste-profile.canvas (all his looks)
```

The note board: a header, the source note card, the parts as coloured text cards (Rules
orange, Palette cyan, Fonts and Type purple, Signature red, Elements green, Motion yellow,
Application orange) and up to 3 linked notes. The profile board: one group per look in the
curated part of TASTE.md, with the notes it names and a palette measured from their images.

Check it: `node scripts/build_graph.mjs`, serve `site/` (`python3 -m http.server -d site`)
and open `canvas.html#taste-<slug>`; fix any card that cuts its content by giving the section
less text, or nudge the board on the site and SAVE.

## 4. Feed it back into his taste

- If the look is new to him, add a line to the curated part of `TASTE.md` naming the note
  by title, update "Last curated", then rerun `taste_canvas.py profile`.
- Give the note `kind: style-ref` or `website-ref` and `style:` words that match the Rules.
- `python3 scripts/build_index.py`, `python3 scripts/check_notes.py --changed`, then one commit
  `taste: <title>` with the note, its images and the canvases, and push to `main`.

Reply with the board link (`https://vault.pxlvzn.in/canvas.html#taste-<slug>`, live after the
next deploy), the 3 strongest rules, and one line he can paste to another agent:
"Use the taste in `<note title>` from my brain (MCP fetch `<slug>`, section Taste) to build ...".
