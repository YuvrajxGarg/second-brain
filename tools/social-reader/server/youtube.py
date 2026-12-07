"""
YouTube reader for Social Reader: title, channel, thumbnail and the full transcript.
Where YouTube answers (a home connection), the transcript is the video's own captions and there are stats,
description and seek-bar frames. Cloud servers get "confirm you're not a bot", so there Google Gemini watches
the public video (GEMINI_API_KEY) and writes the transcript plus on-screen notes. No video download.

reader_core.py handles X and Instagram; `read_link` here routes YouTube links to this module and
everything else to reader_core, so both servers (api/mcp.py, social_reader.py) call `read_link`.
"""

from __future__ import annotations

import html
import json
import os
import re
import subprocess
import tempfile
import time
from pathlib import Path

import httpx

import reader_core
from reader_core import Image, _client, _ffmpeg_path, _fetch_image

YT_RE = re.compile(r"(?:youtube\.com/(?:watch\?(?:[^#]*&)?v=|shorts/|live/|embed/|v/)|youtu\.be/|youtube-nocookie\.com/embed/)([A-Za-z0-9_-]{11})", re.I)
YT_HEADERS = {"Accept-Language": "en-US,en;q=0.9", "Cookie": "CONSENT=YES+cb; SOCS=CAI"}
WEB_UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"
# One request to YouTube's public player endpoint (the same one the Android app and youtube-transcript-api use).
# From cloud servers YouTube usually answers "sign in to confirm you're not a bot"; then Gemini reads the video.
YT_CLIENT = {"clientName": "ANDROID", "clientVersion": "20.10.38", "androidSdkVersion": 34, "osName": "Android",
             "osVersion": "14", "hl": "en", "gl": "US"}
YT_CLIENT_UA = "com.google.android.youtube/20.10.38 (Linux; U; Android 14) gzip"
GEMINI_URL = "https://generativelanguage.googleapis.com/v1beta/interactions"
GEMINI_MODELS = [m.strip() for m in os.environ.get("GEMINI_MODELS", "gemini-3.5-flash-lite,gemini-3.8-flash,gemini-3.5-flash").split(",") if m.strip()]
GEMINI_BUDGET_S = float(os.environ.get("GEMINI_BUDGET_S", "110"))  # stay under the function's maxDuration
MAX_TRANSCRIPT_CHARS = 250_000


def _yt_clock(sec: float) -> str:
    sec = int(sec)
    h, m, s = sec // 3600, sec % 3600 // 60, sec % 60
    return f"{h}:{m:02d}:{s:02d}" if h else f"{m}:{s:02d}"


def _yt_player(c: httpx.Client, vid: str) -> tuple[dict, list[str]]:
    """Return (player_response, notes) from YouTube's player endpoint; empty if YouTube refused."""
    try:
        r = c.post("https://www.youtube.com/youtubei/v1/player?prettyPrint=false",
                   json={"context": {"client": YT_CLIENT}, "videoId": vid, "contentCheckOk": True, "racyCheckOk": True},
                   headers={**YT_HEADERS, "User-Agent": YT_CLIENT_UA, "X-YouTube-Client-Name": "3",
                            "X-YouTube-Client-Version": YT_CLIENT["clientVersion"], "Origin": "https://www.youtube.com"})
        pr = r.json() if r.status_code == 200 else {}
    except Exception as e:
        return {}, [f"YouTube: {e.__class__.__name__}"]
    if pr.get("videoDetails"):
        return pr, []
    ps = pr.get("playabilityStatus") or {}
    return {}, [f"YouTube: {ps.get('status') or r.status_code} {ps.get('reason', '')}".strip()]


GEMINI_PROMPT = """You are reading this YouTube video for someone's notes. Output plain text in exactly these sections:

TRANSCRIPT:
Everything said in the video, verbatim, in its original language{lang}. Start a new line with a [m:ss] timestamp
about every 30 seconds or at each change of speaker. Include song lyrics if sung. If nobody speaks, write
"(no speech)" and describe the audio in one line.

VISUALS:
4 to 10 bullets, each starting with a [m:ss] timestamp: what is on screen (people, places, game footage, UI,
editing style) and any on-screen text, quoted.

Do not add a summary or anything else."""


def _gemini_read(c: httpx.Client, vid: str, language: str | None) -> tuple[str, str]:
    """Ask Gemini to watch the video (Google reads public YouTube URLs itself). Returns (text, note)."""
    key = os.environ.get("GEMINI_API_KEY", "").strip()
    if not key:
        return "", "no GEMINI_API_KEY set on this server"
    lang = f", then a line 'TRANSLATION ({language}):' and the full transcript translated into {language}" if language else ""
    deadline, errors = time.monotonic() + GEMINI_BUDGET_S, []
    for model in GEMINI_MODELS:
        left = deadline - time.monotonic()
        if left < 20:
            break
        body = {"model": model, "input": [
            {"type": "video", "uri": f"https://www.youtube.com/watch?v={vid}", "resolution": "low"},
            {"type": "text", "text": GEMINI_PROMPT.format(lang=lang)}]}
        try:
            r = c.post(GEMINI_URL, json=body, headers={"x-goog-api-key": key}, timeout=left)
            d = r.json()
        except Exception as e:
            errors.append(f"{model}: {e.__class__.__name__}")
            continue
        if r.status_code != 200:
            msg = ((d.get("error") or {}).get("message") or str(r.status_code)) if isinstance(d, dict) else str(r.status_code)
            errors.append(f"{model}: busy (Google says high demand)" if r.status_code == 503 else f"{model}: {msg[:140]}")
            if r.status_code in (400, 401, 403) and "API key" in msg:
                break  # bad key: other models won't help
            continue
        text = "\n".join(p.get("text", "") for st in d.get("steps") or [] if st.get("type") == "model_output"
                         for p in st.get("content") or [] if p.get("type") == "text").strip()
        if text:
            return text, f"read by Google Gemini ({model})"
        errors.append(f"{model}: empty answer")
    return "", "Gemini couldn't read it: " + "; ".join(errors)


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
                notes.append("oEmbed: no data (the video may be private, deleted or region-blocked)")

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
        if vd:
            lines += ["", "DESCRIPTION:", desc.strip() or "(no description)"]

        # Transcript: the video's own captions when YouTube sends them, else Gemini watches the video.
        tracks = _yt_tracks(pr)
        lines.append("")
        got = False
        if tracks:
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
                notes.append(f"captions: {e.__class__.__name__}")
            if segs:
                kind = "auto-generated" if track.get("kind") == "asr" else "uploaded captions"
                label = f"{_yt_track_name(track)}, {kind}" + (f", machine-translated to {translate}" if translate else "")
                others = sorted({_yt_track_name(t) + (" (auto)" if t.get("kind") == "asr" else "") for t in tracks} - {_yt_track_name(track)})
                text = _yt_paragraphs(segs)
                if len(text) > MAX_TRANSCRIPT_CHARS:
                    text = text[:MAX_TRANSCRIPT_CHARS] + "\n… (transcript cut to stay under the size limit)"
                lines.append(f"TRANSCRIPT ({label}):")
                if others:
                    lines.append(f"(also available: {', '.join(others[:12])}; pass `language` to switch)")
                lines.append(text)
                got = True
        if not got:
            text, how = _gemini_read(c, vid, language)
            if text:
                lines.append(f"({how}: a model's transcription, not YouTube's captions, so names and numbers can be off)")
                lines.append(text[:MAX_TRANSCRIPT_CHARS])
            else:
                why = "; ".join(notes + [how])
                lines.append(f"TRANSCRIPT: unavailable right now ({why}). Try again in a few minutes if Gemini was busy.")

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
  thumbnail and the FULL TRANSCRIPT with timestamps, plus notes on what is on
  screen. The transcript comes from the video's captions when YouTube allows it,
  otherwise Google Gemini watches the video (works without captions too; can
  take up to a minute or two). `language` translates the transcript.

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
