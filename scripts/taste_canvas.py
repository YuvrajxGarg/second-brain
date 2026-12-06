#!/usr/bin/env python3
"""Taste boards: lays out taste as JSON Canvas moodboards (canvases/*.canvas, site/canvas.html).

Idea from Ibelick's extract-taste skill (note [[extract-taste-skill]]): a design language
shown as labelled specimen cards (Palette, Fonts, Type scale, Signature, elements, Motion,
Application). Here the cards are JSON Canvas nodes, so a board opens on the site and in
Obsidian, and the taste itself lives as text in the note (searchable, in llms/MCP).

  python3 scripts/taste_canvas.py note <slug>   one source -> canvases/taste-<slug>.canvas
                                                (from the note's `## Taste` section; palette
                                                measured from its images when none is given)
  python3 scripts/taste_canvas.py profile       TASTE.md "Visual taste" -> canvases/taste-profile.canvas
                                                (one group per look, its evidence notes, palette)
  python3 scripts/taste_canvas.py all           profile + every note that has a `## Taste` section
  add --print to write the board to stdout instead of a file.

Palette measuring needs Pillow (`pip install pillow`); without it boards are made without
measured swatches. The `## Taste` format is in tools/extract-taste/SKILL.md.
"""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CANVASES = ROOT / "canvases"
TASTE_ORDER = ["Rules", "Palette", "Fonts", "Type scale", "Signature", "Elements", "Motion", "Layout", "Application"]
# JSON Canvas preset colours: 1 red, 2 orange, 3 yellow, 4 green, 5 cyan, 6 purple
GROUP_COLOR = {"Rules": "2", "Palette": "5", "Fonts": "6", "Type scale": "6", "Signature": "1",
               "Elements": "4", "Motion": "3", "Layout": "4", "Application": "2"}
HEX = re.compile(r"#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{3}\b")


# ---------- notes ----------
def front(text):
    m = re.match(r"^---\n(.*?)\n---\n?", text, re.S)
    meta = {}
    if m:
        for line in m.group(1).splitlines():
            k, _, v = line.partition(":")
            if _ and not line.startswith(" "):
                meta[k.strip()] = v.split(" #")[0].strip().strip('"')
    return meta, text[m.end():] if m else text


def all_notes():
    out = []
    for p in sorted((ROOT / "topics").glob("*/*.md")):
        text = p.read_text(encoding="utf-8")
        meta, body = front(text)
        out.append({"slug": p.stem, "path": p.relative_to(ROOT).as_posix(), "file": p,
                    "title": meta.get("title", p.stem), "kind": meta.get("kind", ""),
                    "style": meta.get("style", ""), "body": body})
    return out


def sections(body, level="##"):
    """'## Head' -> text, in order."""
    parts = re.split(rf"^{level} (.+)$", body, flags=re.M)
    return {parts[i].strip(): parts[i + 1].strip("\n") for i in range(1, len(parts), 2)}


def images(note):
    found = re.findall(r"!\[[^\]]*\]\(\./([^)\s]+\.(?:png|jpe?g|webp|gif))\)", note["body"], re.I)
    return [note["file"].parent / f for f in found if (note["file"].parent / f).exists()]


# ---------- palette ----------
def measure_palette(paths, n=6):
    """Dominant colours across images: [(hex, share)], biggest first, near-duplicates merged."""
    try:
        from PIL import Image
    except ImportError:
        return []
    counts = {}
    for p in paths[:4]:
        try:
            im = Image.open(p).convert("RGB")
        except OSError:
            continue
        im.thumbnail((220, 220))
        q = im.quantize(colors=10, method=Image.Quantize.MEDIANCUT)
        pal = q.getpalette()
        for c, i in q.getcolors() or []:
            rgb = tuple(pal[i * 3:i * 3 + 3])
            counts[rgb] = counts.get(rgb, 0) + c
    total = sum(counts.values()) or 1
    picked = []
    for rgb, c in sorted(counts.items(), key=lambda kv: -kv[1]):
        if all(sum((a - b) ** 2 for a, b in zip(rgb, q)) > 1600 for q, _ in picked):
            picked.append((rgb, c))
        if len(picked) == n:
            break
    return [("#%02x%02x%02x" % rgb, round(100 * c / total)) for rgb, c in picked]


def swatches(cols):
    """cols: [(hex, caption)] -> HTML the site renders (marked + DOMPurify) and Obsidian shows."""
    cells = "".join(
        f'<div style="display:inline-block;width:88px;margin:0 8px 8px 0;vertical-align:top">'
        f'<div style="height:56px;border-radius:6px;background:{h};border:1px solid #8884"></div>'
        f'<div style="font:11px/1.3 monospace;margin-top:4px">{h}<br>{cap}</div></div>' for h, cap in cols)
    return f"<div>{cells}</div>"


# ---------- layout ----------
class Board:
    def __init__(self):
        self.nodes, self.edges, self.n = [], [], 0

    def id(self, p):
        self.n += 1
        return f"{p}-{self.n}"

    def group(self, label, x, y, w, h, color=None):
        g = {"id": self.id("g"), "type": "group", "label": label, "x": x, "y": y, "width": w, "height": h}
        if color:
            g["color"] = color
        self.nodes.insert(0, g)  # groups first, so cards draw on top
        return g

    def text(self, text, x, y, w, h, color=None):
        t = {"id": self.id("t"), "type": "text", "text": text, "x": x, "y": y, "width": w, "height": h}
        if color:
            t["color"] = color
        self.nodes.append(t)
        return t

    def file(self, path, x, y, w=300, h=260):
        f = {"id": self.id("f"), "type": "file", "file": path, "x": x, "y": y, "width": w, "height": h}
        self.nodes.append(f)
        return f

    def edge(self, a, b, label=None):
        e = {"id": self.id("e"), "fromNode": a["id"], "toNode": b["id"], "toEnd": "arrow"}
        if label:
            e["label"] = label
        self.edges.append(e)

    def data(self):
        return {"nodes": self.nodes, "edges": self.edges}


def est_height(text, width):
    """Rough card height for markdown/HTML text at the site's card font."""
    plain = re.sub(r"<[^>]+>", " ", text)
    lines = 0
    for line in plain.splitlines() or [""]:
        lines += max(1, -(-len(line) // max(20, int(width / 7.2))))
    big = len(re.findall(r"font[^;\"]*?(\d{2,3})px", text))
    sw = text.count("height:56px")
    boxes = sum(int(h) for h in re.findall(r"(?<![-\w])height:(\d+)px", text) if h != "56")
    return int(min(1100, 60 + lines * 19 + big * 30 + (-(-sw // max(1, width // 96))) * 90 + boxes))


# ---------- boards ----------
def note_board(note, notes_by_slug):
    taste = sections(sections(note["body"]).get("Taste", ""), "###")
    b, W, GAP = Board(), 420, 40
    measured = measure_palette(images(note))
    title = f"**{note['title']}** · taste\n\n{note['style'].strip('[]')}" if note["style"] else f"**{note['title']}** · taste"
    head = b.text(title, 0, -200, 2 * W + GAP, 120, "6")
    src = b.file(note["path"], 0, 0, 2 * W + GAP, 420)
    b.edge(head, src)

    cols = [[], [], []]  # three columns right of the source
    heights = [0, 0, 0]
    for name in TASTE_ORDER:
        body = taste.get(name, "").strip()
        if name == "Palette":
            given = HEX.findall(body)
            if not given and measured:
                body = swatches([(h, f"{s}%") for h, s in measured]) + "\n\n_measured from the note's images_"
            elif given and "<div" not in body:
                labels = {h: re.sub(r"[`*_]", "", ln.split(h, 1)[1]).strip(" :-") for ln in body.splitlines()
                          for h in HEX.findall(ln)}
                rest = "\n".join(ln for ln in body.splitlines() if not HEX.search(ln)).strip()
                body = swatches([(h, labels.get(h, "")[:28]) for h in given]) + ("\n\n" + rest if rest else "")
        if not body:
            continue
        w = W if name not in ("Signature", "Application") else W + 160
        text = f"#### {name}\n\n{body}"
        h = est_height(text, w)
        c = heights.index(min(heights))
        cols[c].append((name, text, w, h))
        heights[c] += h + GAP
    x0 = 2 * W + GAP * 3
    colx = [x0, x0 + W + 160 + GAP, x0 + 2 * (W + 160 + GAP)]
    for c, items in enumerate(cols):
        y = 0
        for name, text, w, h in items:
            card = b.text(text, colx[c], y, w, h, GROUP_COLOR.get(name))
            if name == "Rules":
                b.edge(card, src, "rules for")
            y += h + GAP
    # related notes with the same look under the source
    rel = [s for s in re.findall(r"\[\[([a-z0-9-]+)\]\]", sections(note["body"]).get("Notes", "")) if s in notes_by_slug][:3]
    for i, s in enumerate(rel):
        f = b.file(notes_by_slug[s]["path"], i * 300, 480, 280, 240)
        b.edge(src, f)
    if not taste:
        b.text("No `## Taste` section yet. Run the extract-taste skill (tools/extract-taste/SKILL.md) on this note "
               "to fill Rules, Fonts, Type scale, Signature, Elements, Motion and Application.", x0, max(heights) + 20, W, 160, "3")
    return b.data()


def profile_board(notes):
    text = (ROOT / "TASTE.md").read_text(encoding="utf-8").split("<!-- GENERATED")[0]
    vis = sections(text).get("Visual taste", "")
    bullets = [b.strip() for b in re.split(r"^- ", vis, flags=re.M) if b.strip() and not re.match(r"(\*\*)?not saved", b.strip(), re.I)]
    by_title = sorted(notes, key=lambda n: -len(n["title"]))
    b, x, y, rowh, ROWW = Board(), 0, 0, 0, 2600
    head = (sections(text).get("Who he is", "").split("\n- ")[0] or "")
    b.text("# Taste profile\n\nThe looks he keeps saving, from the curated part of TASTE.md. Each group: the look, "
           "the notes that show it, and a palette measured from their images.\n\n_Rebuild: `python3 scripts/taste_canvas.py profile`_",
           0, -260, 900, 200, "6")
    for bullet in bullets:
        m = re.match(r"\*\*(.+?)\*\*", bullet)
        label = (m.group(1) if m else bullet[:40]).rstrip(":.").upper()
        flat = re.sub(r"\s+", " ", bullet)
        hits, seen = [], set()
        for n in by_title:  # notes named in the bullet, longest titles first
            t = n["title"]
            if len(t) > 4 and re.search(r"(?<![A-Za-z])" + re.escape(t) + r"(?![A-Za-z])", flat, re.I) and n["slug"] not in seen:
                hits.append(n)
                seen.add(n["slug"])
                flat = re.sub(re.escape(t), "", flat, flags=re.I)
        hits = hits[:4]
        pal = measure_palette([p for n in hits for p in images(n)], 6)
        gw = 40 + 460 + 40 + max(1, len(hits)) * 300 + 40
        if x and x + gw > ROWW:
            x, y = 0, y + rowh + 80
            rowh = 0
        card = re.sub(r"\s+", " ", bullet).replace("**", "", 2)
        txt = card + ("\n\n" + swatches([(h, f"{s}%") for h, s in pal]) if pal else "")
        th = est_height(txt, 460)
        gh = max(th, 280 if hits else 0) + 100
        b.group(label, x, y, gw, gh, "5" if hits else None)
        t = b.text(txt, x + 40, y + 60, 460, th)
        for i, n in enumerate(hits):
            f = b.file(n["path"], x + 540 + i * 300, y + 60, 280, 260)
            b.edge(t, f)
        x += gw + 60
        rowh = max(rowh, gh)
    return b.data()


def write(name, data, to_stdout):
    out = json.dumps(data, indent=2, ensure_ascii=False) + "\n"
    if to_stdout:
        sys.stdout.write(out)
        return
    CANVASES.mkdir(exist_ok=True)
    p = CANVASES / f"{name}.canvas"
    p.write_text(out, encoding="utf-8")
    cards = sum(1 for n in data["nodes"] if n["type"] != "group")
    print(f"wrote {p.relative_to(ROOT)} ({cards} cards)")


def main(argv):
    to_stdout = "--print" in argv
    args = [a for a in argv if a != "--print"]
    if not args:
        sys.exit(__doc__)
    notes = all_notes()
    by_slug = {n["slug"]: n for n in notes}
    cmd = args[0]
    if cmd == "note":
        if len(args) < 2 or args[1] not in by_slug:
            sys.exit(f"no note with slug {args[1] if len(args) > 1 else '(missing)'}")
        write(f"taste-{args[1]}", note_board(by_slug[args[1]], by_slug), to_stdout)
    elif cmd == "profile":
        write("taste-profile", profile_board(notes), to_stdout)
    elif cmd == "all":
        write("taste-profile", profile_board(notes), to_stdout)
        for n in notes:
            if "Taste" in sections(n["body"]):
                write(f"taste-{n['slug']}", note_board(n, by_slug), to_stdout)
    else:
        sys.exit(__doc__)


if __name__ == "__main__":
    main(sys.argv[1:])
