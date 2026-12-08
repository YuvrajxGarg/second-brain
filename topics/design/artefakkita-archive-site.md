---
title: Artefakkita archive site
type: link
topic: design
tags: [website, archive, typography, inspiration]
kind: website-ref
why: extract taste
style: [museum catalogue minimal, big serif wordmark, objects on off-white tiles, hairline ruled filters, white and charcoal only]
source: https://www.artefakkita.com/
added: 2026-12-08
status: unread
---

## Summary
Artefakkita is "a curated digital archive exploring vintage Indonesian art, design, and its political narrative", an independent archive started in 2024 and designed and built by Prinvia Prichariel. It lists artefacts (posters, cartoons, press, prints, music sheets, symbols) from the 1870s to the 1980s, each with its decade, type, creator, source collection (NIOD, KITLV, Rijksmuseum, Bronbeek Museum and others) and date, filterable by decade, type, creator and series ("Visuals of Resistance", "Waves of The Rising Sun", "Emblems for an Empire", "Mapping the Archipelago"), with articles and a contribute page. Built in Framer. Saved to extract its taste as a website reference.

![screenshot](./artefakkita-archive-site-taste.png)

Home, first screen: a white page with a small "a[]k" logo, four serif nav links centred and "Contribute" on the right; a huge two-line serif wordmark "Artefak Kita" on the left and a 34px serif intro line on the right, with "independent archive initiative" and "est. 2024" under it. A boxed filter bar (Most Relevant, Decade, Type, Creator, Series, a search field and "321 Artefacts Found") runs across the bottom edge.

![screenshot](./artefakkita-archive-site-taste-scroll.png)

Scrolled: the filter bar sticks under the nav, above a 4-column grid of square off-white tiles, each holding one object centred with white space around it (Dutch-era Wayang series banknotes in mauve, rose, violet and green; brown and black ink cartoons; an eagle over "Kolonialisme"), with a serif title and a grey year range under each tile.

![screenshot](./artefakkita-archive-site-taste-item.png)

Artefact page: split in half, the banknote on an off-white left half with two thumbnails below, and on the right an underlined "Back" link, a large serif title, a sans paragraph, then a label/value table (Year, Design, Object Detail, Type, Collection, Source) with grey labels and hairline rules.

Phone ([phone screenshot](./artefakkita-archive-site-taste-phone.png)): the wordmark and intro centre up, and the filter bar wraps into three rows of boxed cells with the search first.

## Taste
Extracted 2026-12-08 with the extract-taste skill from the live site (fonts, sizes, colours, motion measured with `taste_measure.mjs` on his Mac; grid shares read from the 1440px screenshots; artefact colours sampled with Pillow). Board: `canvases/taste-artefakkita-archive-site.canvas`.

### Rules
1. The interface has no colour. White ground #ffffff, one ink #232226, one grey #a6a6a6, tiles #f6f5f3; every other colour comes from the objects. No accent, no shadows, no rounded corners.
2. Two faces, both weight 400 only, never bold: a soft old-style serif (Eczar) for wordmark, intro, nav, titles and values; a neutral sans (Inter Display) for paragraphs, labels and years.
3. The first screen is mostly white: a 128px serif wordmark stacked on two lines (line height 0.8, tracking -0.04em) at the far left, a 34px serif intro in the right third, and nothing between them, about 40% of the width left empty.
4. Every object sits centred on a square #f6f5f3 tile at about 80% of the tile's width, never cropped and never full bleed. The grid has 4 columns with about 12px gutters on a 1440 screen, about 22px outer margins, and a serif title plus a grey sans year under each tile, with no card frame.
5. Data looks like a ledger. The filters are a row of boxes drawn with 1px ink rules, sticky under the nav, with a live count on the right. An item's details are a table: grey sans labels in the first quarter of the width, serif values, and hairline #a6a6a6 rules between rows.
6. Motion is almost none: `all 0.15s ease`, a figure scales to 1.025 on hover, and links fade from ink to grey.

### Palette
- #ffffff ground: page, nav, the right half of the item page
- #232226 ink: all type, filter rules, the logo
- #a6a6a6 muted: years, labels, table rules, link hover
- #f6f5f3 tile: behind every object, and the image half of the item page
- #85716c faded mauve: the 100-gulden note, the main object tone
- #94766b rose clay: banknote print
- #708872 banknote green: the 1000-gulden note
- #f4dfc6 aged paper: cartoon sheets and prints
- #33302d print black: pen-and-ink cartoons

### Fonts
**Serif:** Eczar 400/500. **Sans:** Inter Display 400. Both open licence (Google Fonts), so no substitute needed.

<div style="background:#ffffff;padding:14px 16px;color:#232226"><div style="font:400 36px/0.9 Eczar,Georgia,serif;letter-spacing:-.04em;color:#232226">Living Archive</div><div style="font:400 15px/1.4 'Inter Display',Inter,Helvetica,Arial,sans-serif;color:#a6a6a6;margin-top:14px">1934-1939 · Bank Note · Collection</div></div>

### Type scale
<div style="background:#ffffff;padding:14px 16px;color:#232226"><div style="font:400 64px/0.8 Eczar,Georgia,serif;letter-spacing:-.04em;color:#232226">Wordmark</div><div style="font:11px monospace;color:#777">wordmark · 128/102.4 · 400 · -5.12px (-0.04em) · shown at half size</div><div style="font:400 34px/1.2 Eczar,Georgia,serif;letter-spacing:-.01em;color:#232226;margin-top:12px">A quiet archive of old prints.</div><div style="font:11px monospace;color:#777">intro · 34/40.8 · 400 · -0.34px</div><div style="font:400 18px/1.2 Eczar,Georgia,serif;color:#232226;margin-top:12px">Poster, Wayang Series</div><div style="font:11px monospace;color:#777">card title · 18/21.6 · 400 serif</div><div style="font:400 16px/1.2 Eczar,Georgia,serif;color:#232226;margin-top:12px">Finds   Series   Articles   About</div><div style="font:11px monospace;color:#777">nav, filters, values · 16/19.2 · 400 serif</div><div style="font:400 15px/1.4 'Inter Display',Inter,Helvetica,sans-serif;color:#232226;margin-top:12px">A paragraph about where the object came from and who printed it.</div><div style="font:11px monospace;color:#777">body · 15/21 · 400 sans (years and labels the same size in #a6a6a6)</div></div>

### Signature
A giant soft serif wordmark on bare white, then a grid of objects each floating on its own pale square, so the page reads like a museum's storage drawer.

<div style="height:300px;background:#ffffff;border:1px solid #e5e5e5;padding:18px;box-sizing:border-box;color:#232226"><div style="display:flex;justify-content:space-between;align-items:flex-end;height:112px"><div style="font:400 58px/0.8 Eczar,Georgia,serif;letter-spacing:-.04em">Living<br>Archive</div><div style="font:400 14px/1.2 Eczar,Georgia,serif;width:34%">Old prints, notes and cartoons, sorted by decade.</div></div><div style="display:flex;border-top:1px solid #232226;border-bottom:1px solid #232226;margin:14px -18px 10px;font:400 10px/22px Eczar,Georgia,serif"><div style="padding:0 10px;border-right:1px solid #232226">Decade ⌄</div><div style="padding:0 10px;border-right:1px solid #232226">Type ⌄</div><div style="padding:0 10px;border-right:1px solid #232226">Series ⌄</div><div style="margin-left:auto;padding:0 10px">96 Found</div></div><div style="display:flex;gap:6px"><div style="flex:1;height:96px;background:#f6f5f3;display:flex;align-items:center;justify-content:center"><div style="width:80%;height:46%;background:linear-gradient(90deg,#85716c,#c6b2a6 40%,#d7c6b9 60%,#85716c)"></div></div><div style="flex:1;height:96px;background:#f6f5f3;display:flex;align-items:center;justify-content:center"><div style="width:80%;height:46%;background:linear-gradient(90deg,#708872,#d2d6c7 45%,#87a18a)"></div></div><div style="flex:1;height:96px;background:#f6f5f3;display:flex;align-items:center;justify-content:center"><div style="width:62%;height:62%;background:#f4dfc6;border:1px solid #c9a78c"></div></div><div style="flex:1;height:96px;background:#f6f5f3;display:flex;align-items:center;justify-content:center"><div style="width:58%;height:80%;background:#efe5d1;border:3px solid #33302d;box-sizing:border-box"></div></div></div></div>

### Elements
- **Nav:** 50px tall, small logo left, serif links (16px) centred with about 24px between them, one link alone on the right. Hover fades to #a6a6a6 in 0.15s.
- **Filter bar:** cells about 50px tall, each a 1px #232226 box with a serif label and a small chevron, plus a search cell with a magnifier and a grey placeholder, and the count right-aligned in an empty cell. It sticks under the nav. On phones it wraps into rows of boxed cells.
- **Object tile:** square, #f6f5f3, no border or radius, object centred at about 80% width. Hover scales the figure to 1.025. The title sits about 16px below (serif 18px) with the year under it (sans 15px #a6a6a6).
- **Item page:** a 50/50 split. Left: the object on #f6f5f3 with 48px thumbnails at the bottom. Right: an underlined serif "Back" link, a title by eye about 60px serif, a sans paragraph, then the label/value table and a 1px rule before "Series".
- **Links in values:** serif, underlined, ink colour.

### Motion
One transition everywhere: `all 0.15s ease`. Hovering a tile scales its figure 1 to 1.025, nav links go #232226 to #a6a6a6, and filter cells stay still. No keyframe animations, no scroll effects, no smooth-scroll library (Framer's own runtime only).

### Layout
1440 wide: the hero fills about 80% of the first screen, wordmark at the left edge, intro in the right third, and the filter bar lands on the fold. Below it, 4 equal square tiles per row with about 12px gutters, about 22px margins, and about 50px between a row's captions and the next row. The item page is two equal halves, with content padded about 20px from the centre line.

### Application
**Idea Archive site** in this voice. Keep its filterable archive of 25 concepts but drop the acid green: white page, a two-line Eczar wordmark "Idea Archive" at 128px, and the filters (Format, Stage, Year) as boxed 1px ink cells with "25 Concepts Found" on the right. Each concept becomes an object: a key frame or poster centred on a #f6f5f3 square, title in serif and stage in grey sans below. The concept page uses the 50/50 split, frames on the left and a ledger of Format, Stage, Runtime and Made for on the right.

## Raw
https://www.artefakkita.com/

extract taste

## Notes
- [[idea-archive-site]]: his own filterable archive, the Application above restyles it in this look
- [[peakd-game]]: same quiet serif editorial voice on paper tones
