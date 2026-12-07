"""
Social Reader core: reads X/Twitter posts & threads (via the free FxTwitter API)
and Instagram posts/reels (via Instagram's public embed page). No API keys.

Returns a list of parts: plain strings (text) and `Image` objects.
Shared by the local stdio server (social_reader.py) and the hosted HTTP server (api/mcp.py).
"""

from __future__ import annotations

import html
import json
import os
import re
import shutil
import subprocess
import tempfile
from pathlib import Path

import httpx

UA = "social-reader-mcp/1.0 (personal link reader)"
MEDIA_DIR = Path(os.environ.get("SOCIAL_READER_DIR", Path.home() / "Downloads" / "social-reader"))
HIDE_PATHS = os.environ.get("SOCIAL_READER_HIDE_PATHS") == "1"
MAX_VIDEO_MB = float(os.environ.get("SOCIAL_READER_MAX_VIDEO_MB", "80"))

TWEET_RE = re.compile(r"(?:twitter\.com|x\.com|fxtwitter\.com|vxtwitter\.com|fixupx\.com)/(?:[^/]+|i/web|i)/status(?:es)?/(\d+)", re.I)
IG_RE = re.compile(r"instagram\.com/(?:[^/]+/)?(p|reel|reels|tv)/([A-Za-z0-9_-]+)", re.I)



class Image:
    """Plain image part (bytes + format); servers convert it to MCP image content."""
    __slots__ = ("data", "format")

    def __init__(self, data: bytes, format: str = "jpeg"):
        self.data, self.format = data, format

    @property
    def mime(self) -> str:
        return f"image/{self.format}"


def _ffmpeg_path() -> str | None:
    p = shutil.which("ffmpeg") or next((p for p in ("/opt/homebrew/bin/ffmpeg", "/usr/local/bin/ffmpeg") if Path(p).exists()), None)
    if p:
        return p
    try:
        import imageio_ffmpeg  # bundled static ffmpeg (hosted version)
        return imageio_ffmpeg.get_ffmpeg_exe()
    except Exception:
        return None


def _client() -> httpx.Client:
    return httpx.Client(headers={"User-Agent": UA}, follow_redirects=True, timeout=30)


# ---------------------------------------------------------------- media utils

def _fetch_image(client: httpx.Client, url: str) -> Image | None:
    try:
        r = client.get(url)
        r.raise_for_status()
        ctype = r.headers.get("content-type", "image/jpeg")
        fmt = "png" if "png" in ctype else "webp" if "webp" in ctype else "jpeg"
        return Image(data=r.content, format=fmt)
    except Exception:
        return None


def _small_twimg(url: str) -> str:
    """Ask pbs.twimg.com for a medium-sized rendition to keep context small."""
    if "pbs.twimg.com/media/" in url:
        return re.sub(r"name=\w+", "name=medium", url) if "name=" in url else url + ("&" if "?" in url else "?") + "name=medium"
    return url


def _download(client: httpx.Client, url: str, dest: Path) -> Path | None:
    dest.parent.mkdir(parents=True, exist_ok=True)
    if dest.exists() and dest.stat().st_size > 0:
        return dest
    try:
        with client.stream("GET", url) as r:
            r.raise_for_status()
            size = int(r.headers.get("content-length") or 0)
            if size and size > MAX_VIDEO_MB * 1024 * 1024:
                return None
            tmp = dest.with_suffix(dest.suffix + ".part")
            with open(tmp, "wb") as f:
                for chunk in r.iter_bytes(1 << 16):
                    f.write(chunk)
            tmp.rename(dest)
        return dest
    except Exception:
        return None


def _video_frames(video: Path, count: int, duration: float | None) -> list[Image]:
    """Grab `count` evenly spaced frames (768px wide) with ffmpeg."""
    ffmpeg = _ffmpeg_path()
    if not ffmpeg or count <= 0:
        return []
    if not duration:
        # ffmpeg prints "Duration: HH:MM:SS.xx" on stderr; works without ffprobe
        try:
            err = subprocess.run([ffmpeg, "-i", str(video)], capture_output=True, text=True, timeout=30).stderr
            h, m_, sec = re.search(r"Duration: (\d+):(\d+):([\d.]+)", err).groups()
            duration = int(h) * 3600 + int(m_) * 60 + float(sec)
        except Exception:
            duration = None
    frames: list[Image] = []
    with tempfile.TemporaryDirectory() as td:
        for i in range(count):
            t = (duration * (i + 0.5) / count) if duration else i * 2
            out = Path(td) / f"f{i}.jpg"
            subprocess.run([ffmpeg, "-v", "error", "-ss", f"{t:.2f}", "-i", str(video), "-frames:v", "1",
                            "-vf", "scale=768:-2", "-q:v", "4", "-y", str(out)], capture_output=True, timeout=60)
            if out.exists():
                frames.append(Image(data=out.read_bytes(), format="jpeg"))
    return frames


def _pick_mp4(video: dict) -> str | None:
    """Prefer a mid-quality mp4 (<= 720p) over the 4K original to save bandwidth."""
    mp4s = [f for f in video.get("formats") or [] if f.get("container") == "mp4" and f.get("url")]
    if mp4s:
        def height(f):
            m = re.search(r"/(\d+)x(\d+)/", f["url"])
            return min(int(m.group(1)), int(m.group(2))) if m else f.get("bitrate", 0)
        ok = [f for f in mp4s if height(f) <= 720]
        best = max(ok, key=height) if ok else min(mp4s, key=height)
        return best["url"]
    return video.get("url")


# ---------------------------------------------------------------- X / Twitter

def _fmt_tweet(s: dict, idx: int | None = None) -> str:
    a = s.get("author") or {}
    head = f"[{idx}] " if idx is not None else ""
    lines = [f"{head}@{a.get('screen_name')} ({a.get('name')}) — {s.get('created_at')}",
             f"URL: {s.get('url')}"]
    if s.get("replying_to"):
        lines.append(f"Replying to: @{s.get('replying_to', {}).get('screen_name') if isinstance(s.get('replying_to'), dict) else s.get('replying_to')}")
    lines.append("")
    lines.append(s.get("text") or "")
    media = (s.get("media") or {}).get("all") or []
    for m in media:
        if m.get("type") == "photo":
            lines.append(f"  📷 photo: {m.get('url')}" + (f"  (alt: {m['altText']})" if m.get("altText") else ""))
        elif m.get("type") in ("video", "gif"):
            lines.append(f"  🎬 {m.get('type')} ({m.get('duration', '?')}s): {_pick_mp4(m)}")
    card = s.get("embed_card") or s.get("card")
    if isinstance(card, dict) and card.get("title"):
        lines.append(f"  🔗 link card: {card.get('title')} — {card.get('url') or ''}")
    q = s.get("quote")
    if isinstance(q, dict) and q.get("text") is not None:
        qa = q.get("author") or {}
        lines.append(f"  ↪ quoting @{qa.get('screen_name')}: {q.get('text')}  ({q.get('url')})")
    lines.append(f"  ♥ {s.get('likes')}  🔁 {s.get('reposts', s.get('retweets'))}  💬 {s.get('replies')}  👁 {s.get('views')}")
    return "\n".join(lines)


def read_tweet(url: str, include_images: bool, video_frames: int, download_videos: bool) -> list:
    m = TWEET_RE.search(url)
    if not m:
        return ["Could not find a tweet ID in that URL."]
    tid = m.group(1)
    with _client() as c:
        r = c.get(f"https://api.fxtwitter.com/2/thread/{tid}")
        if r.status_code != 200:
            r = c.get(f"https://api.fxtwitter.com/2/status/{tid}")
        if r.status_code != 200:
            return [f"FxTwitter returned HTTP {r.status_code}. The tweet may be deleted, private, or age-restricted."]
        d = r.json()
        thread = d.get("thread") or []
        main = d.get("status") or {}
        posts = thread if len(thread) > 1 else [main]

        out: list = []
        if len(posts) > 1:
            a = (posts[0].get("author") or {}).get("screen_name")
            out.append(f"🧵 THREAD by @{a} — {len(posts)} posts (requested post id {tid})\n")
        out.append("\n\n".join(_fmt_tweet(p, i + 1 if len(posts) > 1 else None) for i, p in enumerate(posts)))

        saved: list[str] = []
        for p in posts:
            for mm in (p.get("media") or {}).get("all") or []:
                if mm.get("type") == "photo" and include_images:
                    img = _fetch_image(c, _small_twimg(mm["url"]))
                    if img:
                        out.append(img)
                elif mm.get("type") in ("video", "gif"):
                    if include_images and mm.get("thumbnail_url") and (video_frames <= 0 or not download_videos):
                        img = _fetch_image(c, mm["thumbnail_url"])
                        if img:
                            out.append(img)
                    if download_videos:
                        vurl = _pick_mp4(mm)
                        if vurl:
                            dest = MEDIA_DIR / "x" / tid / f"{mm.get('id', 'video')}.mp4"
                            path = _download(c, vurl, dest)
                            if path:
                                saved.append(str(path))
                                frames = _video_frames(path, video_frames, mm.get("duration"))
                                if frames:
                                    out.append(f"🎞 {len(frames)} frames sampled from video {mm.get('id')} (evenly spaced):")
                                    out.extend(frames)
        if saved and not HIDE_PATHS:
            out.append("Saved videos:\n" + "\n".join(saved))
        return out


# ---------------------------------------------------------------- Instagram

def _ig_unescape(s: str) -> str:
    return json.loads(f'"{s}"') if s else s


def read_instagram(url: str, include_images: bool, video_frames: int, download_videos: bool) -> list:
    m = IG_RE.search(url)
    if not m:
        return ["Could not find an Instagram post/reel code in that URL."]
    code = m.group(2)
    with _client() as c:
        r = c.get(f"https://www.instagram.com/p/{code}/embed/captioned/")
        if r.status_code != 200:
            return [f"Instagram embed returned HTTP {r.status_code}. The post may be private, deleted or not embeddable."]
        page = r.text

        media: dict = {}
        mj = re.search(r'"contextJSON":"((?:[^"\\]|\\.)*)"', page)
        if mj:
            try:
                ctx = json.loads(_ig_unescape(mj.group(1)))
                media = ((ctx.get("gql_data") or {}).get("shortcode_media")) or {}
            except Exception:
                media = {}

        caption = ""
        edges = ((media.get("edge_media_to_caption") or {}).get("edges")) or []
        if edges:
            caption = edges[0].get("node", {}).get("text", "")
        if not caption:  # fall back to the rendered caption HTML
            cm = re.search(r'class="Caption">(.*?)<div class="CaptionComments"', page, re.S)
            if cm:
                txt = re.sub(r"<br\s*/?>", "\n", cm.group(1))
                txt = re.sub(r'<a class="CaptionUsername"[^>]*>.*?</a>', "", txt, flags=re.S)
                caption = html.unescape(re.sub(r"<[^>]+>", "", txt)).strip()

        owner = (media.get("owner") or {}).get("username")
        if not owner:
            om = re.search(r'class="UsernameText">([^<]+)<', page) or re.search(r'class="CaptionUsername"[^>]*>([^<]+)<', page)
            owner = om.group(1) if om else "?"

        if not caption and not media:
            return [f"Couldn't read Instagram post {code}. It may be private, age-restricted, or Instagram blocked the embed. "
                    "Try opening it in a browser."]

        kind = media.get("__typename", "")
        lines = [f"Instagram {'reel/video' if media.get('is_video') else 'post'} by @{owner}",
                 f"URL: https://www.instagram.com/{'reel' if media.get('is_video') else 'p'}/{code}/"]
        if media.get("taken_at_timestamp"):
            import datetime as _dt
            lines.append("Posted: " + _dt.datetime.utcfromtimestamp(media["taken_at_timestamp"]).strftime("%Y-%m-%d %H:%M UTC"))
        stats = []
        if media.get("video_view_count") is not None:
            stats.append(f"👁 {media['video_view_count']} views")
        likes = (media.get("edge_liked_by") or media.get("edge_media_preview_like") or {}).get("count")
        if likes is not None:
            stats.append(f"♥ {likes}")
        comments = (media.get("edge_media_to_comment") or {}).get("count")
        if comments is not None:
            stats.append(f"💬 {comments}")
        if stats:
            lines.append("  ".join(stats))
        lines += ["", "CAPTION:", caption or "(no caption)"]

        out: list = []
        items = [e["node"] for e in ((media.get("edge_sidecar_to_children") or {}).get("edges") or [])] or ([media] if media else [])
        if len(items) > 1:
            lines.append(f"\nCarousel with {len(items)} items.")
        for it in items:
            if it.get("video_url"):
                lines.append(f"  🎬 video: {it['video_url']}")
        out.append("\n".join(lines))

        saved: list[str] = []
        for n, it in enumerate(items):
            thumb = it.get("display_url")
            if it.get("is_video") and it.get("video_url") and download_videos:
                path = _download(c, it["video_url"], MEDIA_DIR / "instagram" / code / f"{n}.mp4")
                if path:
                    saved.append(str(path))
                    frames = _video_frames(path, video_frames, it.get("video_duration"))
                    if frames:
                        out.append(f"🎞 {len(frames)} frames sampled from the video (evenly spaced):")
                        out.extend(frames)
                        continue
            if include_images and thumb:
                img = _fetch_image(c, thumb)
                if img:
                    out.append(img)
        if not items and include_images:
            im = re.search(r'class="EmbeddedMediaImage"[^>]*src="([^"]+)"', page)
            if im:
                img = _fetch_image(c, html.unescape(im.group(1)))
                if img:
                    out.append(img)
        if saved and not HIDE_PATHS:
            out.append("Saved videos:\n" + "\n".join(saved))
        return out


# ---------------------------------------------------------------- YouTube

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


# ---------------------------------------------------------------- entry point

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


def read_social_link(url: str, include_images: bool = True, video_frames: int = 4, download_videos: bool = True,
                     language: str | None = None) -> list:
    """Read an X/Twitter post, Instagram post/reel or YouTube video from its URL.

    - X/Twitter (x.com / twitter.com status links): returns the post text, author,
      stats, quoted post, and the FULL THREAD if the author threaded it. Attached
      photos are returned as images; videos are downloaded and `video_frames`
      still frames are returned so you can see the content.
    - Instagram (/p/, /reel/, /reels/, /tv/ links): returns the caption, author,
      stats, and the thumbnail or sampled video frames.

    Args:
        url: The tweet or Instagram link.
        include_images: Return photos/thumbnails as images (default True).
        video_frames: How many frames to sample from each video (0 = none, default 4).
        download_videos: Save videos to ~/Downloads/social-reader (default True).
        language: YouTube transcript language code, e.g. "en" or "hi". Default: English if the video has it,
            else its original language. If set and missing, YouTube machine-translates into it.
    """
    url = url.strip()
    if TWEET_RE.search(url):
        return read_tweet(url, include_images, video_frames, download_videos)
    if IG_RE.search(url):
        return read_instagram(url, include_images, video_frames, download_videos)
    if YT_RE.search(url):
        return read_youtube(url, include_images, video_frames, language)
    if re.search(r"(x\.com|twitter\.com)/", url):
        return ["That X link isn't a post link (needs /status/<id>)."]
    return ["Unsupported link. I can read x.com / twitter.com status links, instagram.com /p/, /reel/ links and YouTube video links."]
