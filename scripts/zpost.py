#!/usr/bin/env python3
"""Schedule one finished short on TikTok + YouTube through Zernio (key comes from the zernio.com network secret).
Usage: python3 scripts/zpost.py <mp4> <POSTING_x.txt> <YYYY-MM-DD> <HH:MM UK> [tiktok|youtube]   -> prints the post ids (optional 5th arg: that platform only)."""
import json, os, sys, subprocess, difflib, urllib.request, zoneinfo, datetime as dt
API = "https://zernio.com/api/v1"; TT, YT = "6b1f224b3328a9865e342c6f", "6b1f2281d832c4ceeff53e1e"
def call(path, body):
    r = urllib.request.Request(API + path, json.dumps(body).encode(), {"Content-Type": "application/json"})
    return json.load(urllib.request.urlopen(r))
mp4, posting, day, hm = sys.argv[1:5]
P = open(posting).read()
sec = lambda h, nxt: P.split(h + "\n")[1].split("\n\n" + nxt)[0].strip()
when = dt.datetime.fromisoformat(f"{day}T{hm}").replace(tzinfo=zoneinfo.ZoneInfo("Europe/London")).astimezone(dt.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
# skip a platform where this video is already live (posted by hand or earlier): same length within 0.5 s AND similar text, last 14 days
# (YouTube reports whole seconds, so length alone matches other videos)
dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", mp4], capture_output=True, text=True).stdout)
ours = [sec("TIKTOK CAPTION", "YOUTUBE TITLE"), sec("YOUTUBE TITLE", "YOUTUBE DESCRIPTION"), sec("YOUTUBE DESCRIPTION", "PINNED COMMENT")]
same = lambda c: any(difflib.SequenceMatcher(None, c[:140].lower(), o[:140].lower()).ratio() > 0.75 for o in ours)
cut = (dt.datetime.now(dt.timezone.utc) - dt.timedelta(14)).isoformat()
live = {x["platform"] for q in json.load(urllib.request.urlopen(API + "/analytics?limit=100"))["posts"] if (q.get("publishedAt") or "") > cut
        and abs(((q.get("analytics") or {}).get("videoDurationSeconds") or 0) - dur) < 0.5 and same(q.get("content") or "") for x in q["platforms"]}
if len(sys.argv) > 5: live = {"tiktok", "youtube"} - {sys.argv[5]}  # explicit platform = post there even if a similar video is live (remasters)
for n in sorted(live): print(n, "SKIPPED: already live")
cover = mp4[:-4] + "_cover.jpg"
if not os.path.exists(cover): sys.exit(f"no thumbnail: run scripts/thumb.py first ({cover} is missing)")
pi = call("/media/presign", {"filename": cover.split("/")[-1], "contentType": "image/jpeg"})
subprocess.run(["curl", "-sf", "-X", "PUT", pi["uploadUrl"], "-H", "Content-Type: image/jpeg", "-T", cover], check=True)
pre = call("/media/presign", {"filename": mp4.split("/")[-1], "contentType": "video/mp4"})
subprocess.run(["curl", "-sf", "-X", "PUT", pre["uploadUrl"], "-H", "Content-Type: video/mp4", "-T", mp4], check=True)
media = [{"type": "video", "url": pre["publicUrl"]}]; ymedia = [{**media[0], "thumbnail": pi["publicUrl"]}]   # TikTok: never send the picture itself, Zernio may put it before the opening
tt = {} if "tiktok" in live else call("/posts", {"content": sec("TIKTOK CAPTION", "YOUTUBE TITLE"), "platforms": [{"platform": "tiktok", "accountId": TT}], "mediaItems": media,
    "scheduledFor": when, "timezone": "Europe/London", "tiktokSettings": {"privacy_level": "PUBLIC_TO_EVERYONE", "allow_comment": True, "allow_duet": True,
    "allow_stitch": True, "commercial_content_type": "none", "content_preview_confirmed": True, "express_consent_given": True, "media_type": "video",
    "auto_add_music": False, "videoCoverTimestampMs": int((dur - .06) * 1000), "video_made_with_ai": False}})
yt = {} if "youtube" in live else call("/posts", {"title": sec("YOUTUBE TITLE", "YOUTUBE DESCRIPTION")[:100], "content": sec("YOUTUBE DESCRIPTION", "PINNED COMMENT"),
    "platforms": [{"platform": "youtube", "accountId": YT, "platformSpecificData": {"title": sec("YOUTUBE TITLE", "YOUTUBE DESCRIPTION")[:100], "visibility": "public"}}], "mediaItems": ymedia, "tags": ["horror", "scary stories", "animation", "creepy", "horror story"],
    "visibility": "public", "scheduledFor": when, "timezone": "Europe/London"})
for n, r in (("tiktok", tt), ("youtube", yt)):
    if not r: continue
    p = r.get("post", r); print(n, p.get("_id"), p.get("status"), p.get("scheduledFor"))
