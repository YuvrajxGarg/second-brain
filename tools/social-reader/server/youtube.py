"""
YouTube reader for Social Reader: title, channel, stats, description and the full transcript
(from the video's captions, via YouTube's own innertube player + timedtext endpoints), plus the
thumbnail and frames sampled from the seek-bar storyboard sprites. No API key, no video download.

reader_core.py handles X and Instagram; `read_link` here routes YouTube links to this module and
everything else to reader_core, so both servers (api/mcp.py, social_reader.py) call `read_link`.
"""

from __future__ import annotations

import html
import json
import re
import subprocess
import tempfile
from pathlib import Path

import httpx

import reader_core
from reader_core import Image, _client, _ffmpeg_path, _fetch_image

YT_RE = re.compile(r"(?:youtube\.com/(?:watch\?(?:[^#]*&)?v=|shorts/|live/|embed/|v/)|youtu\.be/|youtube-nocookie\.com/embed/)([A-Za-z0-9_-]{11})", re.I)
YT_HEADERS = {"Accept-Language": "en-US,en;q=0.9", "Cookie": "CONSENT=YES+cb; SOCS=CAI"}
WEB_UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"
# Innertube clients tried in order. Datacenter IPs sometimes get "sign in to confirm you're not a bot" on one
# client and not another, so we fall through until one gives a playable response with captions.
YT_CLIENTS = [
    ("ANDROID", {"clientName": "ANDROID", "clientVersion": "20.10.38", "androidSdkVersion": 34, "osName": "Android",
                 "osVersion": "14", "hl": "en", "gl": "US"},
     "com.google.android.youtube/20.10.38 (Linux; U; Android 14) gzip", "3"),
    ("IOS", {"clientName": "IOS", "clientVersion": "20.10.4", "deviceMake": "Apple", "deviceModel": "iPhone16,2",
             "osName": "iPhone", "osVersion": "18.3.2.22D82", "hl": "en", "gl": "US"},
     "com.google.ios.youtube/20.10.4 (iPhone16,2; U; CPU iOS 18_3_2 like Mac OS X;)", "5"),
    ("TVHTML5_SIMPLY_EMBEDDED_PLAYER", {"clientName": "TVHTML5_SIMPLY_EMBEDDED_PLAYER", "clientVersion": "2.0",
                                        "hl": "en", "gl": "US"}, WEB_UA, "85"),
]
MAX_TRANSCRIPT_CHARS = 250_000


def _yt_clock(sec: float) -> str:
    sec = int(sec)
    h, m, s = sec // 3600, sec % 3600 // 60, sec % 60
    return f"{h}:{m:02d}:{s:02d}" if h else f"{m}:{s:02d}"


def _yt_player(c: httpx.Client, vid: str) -> tuple[dict, list[str]]:
    """Return (player_response, notes). Tries the innertube clients, then the watch page."""
    notes: list[str] = []
    best: dict = {}
    for name, client, ua, cid in YT_CLIENTS:
        ctx = {"client": client}
        if name.startswith("TVHTML5"):
            ctx["thirdParty"] = {"embedUrl": f"https://www.youtube.com/watch?v={vid}"}
        try:
            r = c.post("https://www.youtube.com/youtubei/v1/player?prettyPrint=false",
                       json={"context": ctx, "videoId": vid, "contentCheckOk": True, "racyCheckOk": True},
                       headers={**YT_HEADERS, "User-Agent": ua, "X-YouTube-Client-Name": cid,
                                "X-YouTube-Client-Version": client["clientVersion"], "Origin": "https://www.youtube.com"})
            pr = r.json() if r.status_code == 200 else {}
        except Exception as e:
            notes.append(f"{name}: {e.__class__.__name__}")
            continue
        status = (pr.get("playabilityStatus") or {}).get("status")
        if not pr.get("videoDetails"):
            notes.append(f"{name}: {status or r.status_code} {(pr.get('playabilityStatus') or {}).get('reason', '')}".strip())
            continue
        if not best:
            best = pr
        if _yt_tracks(pr):
            return pr, notes
    # Last try: the watch page's embedded player response (also has the description and chapters).
    try:
        r = c.get(f"https://www.youtube.com/watch?v={vid}&hl=en", headers={**YT_HEADERS, "User-Agent": WEB_UA})
        m = re.search(r"ytInitialPlayerResponse\s*=\s*(\{.+?\})\s*;\s*(?:var\s|</script>)", r.text, re.S)
        if m:
            pr = json.loads(m.group(1))
            if pr.get("videoDetails"):
                if not best or (_yt_tracks(pr) and not _yt_tracks(best)):
                    best = pr
        else:
            notes.append(f"watch page: HTTP {r.status_code}, no player data")
    except Exception as e:
        notes.append(f"watch page: {e.__class__.__name__}")
    return best, notes


def _yt_tracks(pr: dict) -> list[dict]:
    return (((pr.get("captions") or {}).get("playerCaptionsTracklistRenderer") or {}).get("captionTracks")) or []


def _yt_track_name(t: dict) -> str:
    n = t.get("name") or {}
    return n.get("simpleText") or "".join(x.get("text", "") for x in n.get("runs") or []) or t.get("languageCode", "?")


def _yt_pick_track(tracks: list[dict], lang: str) -> dict | None:
    lang = (lang or "en").lower()
    def match(t):
        return (t.get("languageCode") or "").lower().split("-")[0] == lang.split("-")[0]
    manual = [t for t in tracks if t.get("kind") != "asr"]
    auto = [t for t in tracks if t.get("kind") == "asr"]
    for group in ([t for t in manual if match(t)], [t for t in auto if match(t)], manual, auto):
        if group:
            return group[0]
    return None


def _yt_fetch_transcript(c: httpx.Client, track: dict, translate_to: str | None) -> list[tuple[float, str]]:
    url = re.sub(r"&fmt=[^&]*", "", track["baseUrl"])
    if translate_to:
        url += f"&tlang={translate_to}"
    r = c.get(url + "&fmt=json3", headers={**YT_HEADERS, "User-Agent": WEB_UA})
    segs: list[tuple[float, str]] = []
    if r.status_code == 200 and r.text.strip().startswith("{"):
        for ev in r.json().get("events") or []:
            txt = "".join(s.get("utf8", "") for s in ev.get("segs") or []).replace("\n", " ").strip()
            if txt:
                segs.append((ev.get("tStartMs", 0) / 1000, txt))
        return segs
    r = c.get(url, headers={**YT_HEADERS, "User-Agent": WEB_UA})  # srv1 XML
    for start, body in re.findall(r'<text start="([\d.]+)"[^>]*>(.*?)</text>', r.text, re.S):
        txt = html.unescape(html.unescape(re.sub(r"<[^>]+>", "", body))).replace("\n", " ").strip()
        if txt:
            segs.append((float(start), txt))
    return segs


def _yt_paragraphs(segs: list[tuple[float, str]], every: float = 30.0) -> str:
    """Group caption lines into ~30 s paragraphs with a [m:ss] stamp, so it reads like text and stays compact."""
    out, cur, cur_t = [], [], None
    for t, txt in segs:
        if cur_t is None:
            cur_t = t
        if t - cur_t >= every and cur:
            out.append(f"[{_yt_clock(cur_t)}] " + " ".join(cur))
            cur, cur_t = [], t
        if not cur or cur[-1] != txt:  # live/auto captions repeat lines
            cur.append(txt)
    if cur:
        out.append(f"[{_yt_clock(cur_t or 0)}] " + " ".join(cur))
    return re.sub(r"[ \t]+", " ", "\n".join(out))


def _yt_storyboard_frames(c: httpx.Client, pr: dict, count: int) -> list[Image]:
    """Sample `count` evenly spaced frames from YouTube's storyboard sprite sheets (the seek-bar previews).
    Low resolution (usually 160x90 or 320x180) but real moments from across the video, with no video download."""
    spec = (((pr.get("storyboards") or {}).get("playerStoryboardSpecRenderer")) or {}).get("spec")
    ffmpeg = _ffmpeg_path()
    if not spec or not ffmpeg or count <= 0:
        return []
    parts = spec.split("|")
    base, levels = parts[0], parts[1:]
    best = None
    for li, lv in enumerate(levels):
        f = lv.split("#")
        if len(f) < 8:
            continue
        w, h, n, cols, rows = (int(x) for x in f[:5])
        if n > 0 and (best is None or w > best[1]):
            best = (li, w, h, n, cols, rows, f[6], f[7])
    if not best:
        return []
    li, w, h, n, cols, rows, name, sigh = best
    per = cols * rows
    sheets: dict[int, bytes] = {}
    frames: list[Image] = []
    with tempfile.TemporaryDirectory() as td:
        for i in range(count):
            idx = min(n - 1, int(n * (i + 0.5) / count))
            sheet, pos = divmod(idx, per)
            if sheet not in sheets:
                url = base.replace("$L", str(li)).replace("$N", name.replace("$M", str(sheet)))
                url += ("&" if "?" in url else "?") + "sigh=" + sigh
                try:
                    r = c.get(url)
                    r.raise_for_status()
                    sheets[sheet] = r.content
                except Exception:
                    sheets[sheet] = b""
            if not sheets[sheet]:
                continue
            src, out = Path(td) / f"s{sheet}.jpg", Path(td) / f"f{i}.jpg"
            src.write_bytes(sheets[sheet])
            x, y = (pos % cols) * w, (pos // cols) * h
            vf = f"crop={w}:{h}:{x}:{y}" + (",scale=320:-2:flags=lanczos" if w < 320 else "")
            subprocess.run([ffmpeg, "-v", "error", "-i", str(src), "-vf", vf, "-q:v", "3", "-y", str(out)],
                           capture_output=True, timeout=30)
            if out.exists() and out.stat().st_size:
                frames.append(Image(data=out.read_bytes(), format="jpeg"))
    return frames


def read_youtube(url: str, include_images: bool, video_frames: int, language: str | None = None) -> list:
    m = YT_RE.search(url)
    if not m:
        return ["Could not find a YouTube video ID in that URL."]
    vid = m.group(1)
    with _client() as c:
        pr, notes = _yt_player(c, vid)
        vd = pr.get("videoDetails") or {}
        mf = ((pr.get("microformat") or {}).get("playerMicroformatRenderer")) or {}
        oembed: dict = {}
        if not vd:
            try:
                r = c.get("https://www.youtube.com/oembed", params={"url": f"https://www.youtube.com/watch?v={vid}", "format": "json"})
                oembed = r.json() if r.status_code == 200 else {}
            except Exception:
                oembed = {}
            if not oembed:
                return [f"Couldn't read YouTube video {vid}. It may be private, deleted or region-blocked, or YouTube "
                        f"blocked the server ({'; '.join(notes) or 'no response'})."]

        title = vd.get("title") or oembed.get("title") or "?"
        channel = vd.get("author") or oembed.get("author_name") or "?"
        is_short = "/shorts/" in url
        lines = [f"YouTube {'Short' if is_short else 'video'}: {title}",
                 f"Channel: {channel}" + (f"  ({mf['ownerProfileUrl']})" if mf.get("ownerProfileUrl") else
                                          f"  ({oembed['author_url']})" if oembed.get("author_url") else ""),
                 f"URL: https://www.youtube.com/{'shorts/' + vid if is_short else 'watch?v=' + vid}"]
        meta = []
        if vd.get("lengthSeconds"):
            meta.append(f"⏱ {_yt_clock(int(vd['lengthSeconds']))}")
        if vd.get("viewCount"):
            meta.append(f"👁 {int(vd['viewCount']):,} views")
        if mf.get("publishDate") or mf.get("uploadDate"):
            meta.append(f"📅 {(mf.get('publishDate') or mf.get('uploadDate'))[:10]}")
        if vd.get("isLiveContent"):
            meta.append("🔴 live stream")
        if meta:
            lines.append("  ".join(meta))
        if mf.get("category"):
            lines.append(f"Category: {mf['category']}")
        if vd.get("keywords"):
            lines.append("Keywords: " + ", ".join(vd["keywords"][:20]))
        desc = vd.get("shortDescription") or ((mf.get("description") or {}).get("simpleText")) or ""
        lines += ["", "DESCRIPTION:", desc.strip() or "(no description)"]

        # Transcript
        tracks = _yt_tracks(pr)
        lines.append("")
        if not vd:
            lines.append("TRANSCRIPT: unavailable (YouTube didn't return the player data to this server; only title and "
                         f"channel came through oEmbed. {'; '.join(notes)})")
        elif not tracks:
            lines.append("TRANSCRIPT: none. This video has no captions (no uploaded subtitles and no auto-captions), "
                         "so only the title, description and frames are available.")
        else:
            track = _yt_pick_track(tracks, language or "en")
            want = (language or "").split("-")[0].lower()
            translate = None  # only translate when a language was asked for and the video doesn't have it
            if want and (track.get("languageCode") or "").split("-")[0].lower() != want and track.get("isTranslatable"):
                translate = want
            segs = []
            try:
                segs = _yt_fetch_transcript(c, track, translate)
                if not segs and translate:
                    translate, segs = None, _yt_fetch_transcript(c, track, None)
            except Exception as e:
                notes.append(f"transcript: {e.__class__.__name__}")
            kind = "auto-generated" if track.get("kind") == "asr" else "uploaded captions"
            label = f"{_yt_track_name(track)}, {kind}" + (f", machine-translated to {translate}" if translate else "")
            others = sorted({_yt_track_name(t) + (" (auto)" if t.get("kind") == "asr" else "") for t in tracks} - {_yt_track_name(track)})
            if segs:
                text = _yt_paragraphs(segs)
                if len(text) > MAX_TRANSCRIPT_CHARS:
                    text = text[:MAX_TRANSCRIPT_CHARS] + "\n… (transcript cut to stay under the size limit)"
                lines.append(f"TRANSCRIPT ({label}):")
                if others:
                    lines.append(f"(also available: {', '.join(others[:12])}; pass `language` to switch)")
                lines.append(text)
            else:
                lines.append(f"TRANSCRIPT: the video has captions ({label}) but YouTube refused to send them to this "
                             f"server. {'; '.join(notes)}".strip())

        out: list = ["\n".join(lines)]
        if include_images:
            thumb = None
            for q in ("maxresdefault", "sddefault", "hqdefault"):
                thumb = _fetch_image(c, f"https://i.ytimg.com/vi/{vid}/{q}.jpg")
                if thumb and len(thumb.data) > 2000:  # missing sizes return a tiny grey placeholder
                    break
            if thumb:
                out.append("🖼 Thumbnail:")
                out.append(thumb)
            if video_frames > 0 and pr:
                frames = _yt_storyboard_frames(c, pr, video_frames)
                if frames:
                    out.append(f"🎞 {len(frames)} frames sampled evenly across the video (YouTube seek-bar previews, low resolution):")
                    out.extend(frames)
        return out


TOOL_DESCRIPTION = """Read an X/Twitter post, Instagram post/reel or YouTube video from its URL.

- X/Twitter (x.com / twitter.com status links): returns the post text, author,
  stats, quoted post, and the FULL THREAD if the author threaded it. Attached
  photos are returned as images; videos are downloaded and `video_frames`
  still frames are returned so you can see the content.
- Instagram (/p/, /reel/, /reels/, /tv/ links): returns the caption, author,
  stats, and the thumbnail or sampled video frames.
- YouTube (watch, youtu.be, shorts, live links): returns the title, channel,
  length, views, date, description and the FULL TRANSCRIPT with timestamps
  (uploaded captions first, else auto-captions; English if present, else the
  original language; `language` picks one or machine-translates into it),
  plus the thumbnail and `video_frames` frames sampled across the video.

Use this instead of fetching x.com / instagram.com / youtube.com pages directly (they need login or block bots)."""


def read_link(url: str, include_images: bool = True, video_frames: int = 4, download_videos: bool = True,
              language: str | None = None) -> list:
    """YouTube links go to read_youtube; X and Instagram links to reader_core.read_social_link."""
    if YT_RE.search(url or ""):
        return read_youtube(url.strip(), include_images, video_frames, language)
    out = reader_core.read_social_link(url, include_images, video_frames, download_videos)
    if out and isinstance(out[-1], str) and out[-1].startswith("Unsupported link."):
        out[-1] = ("Unsupported link. I can read x.com / twitter.com status links, instagram.com /p/, /reel/ links "
                   "and YouTube video links.")
    return out
