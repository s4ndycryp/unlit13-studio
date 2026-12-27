"""Swap the video (and thumbnail) of posts that are still scheduled in Zernio; time, text and settings stay. python3 scripts/swapvid.py <mp4> <post id> [<post id>]"""
import json, subprocess as sp, sys, urllib.request
API = "https://zernio.com/api/v1"; mp4, ids = sys.argv[1], sys.argv[2:]
def call(path, body=None, m=None):
    r = urllib.request.Request(API + path, json.dumps(body).encode() if body else None, {"Content-Type": "application/json"}, method=m)
    return json.load(urllib.request.urlopen(r))
def up(f, ct):
    p = call("/media/presign", {"filename": f.split("/")[-1], "contentType": ct}); sp.run(["curl", "-sf", "-X", "PUT", p["uploadUrl"], "-H", f"Content-Type: {ct}", "-T", f], check=True); return p["publicUrl"]
old = {i: call("/posts/" + i)["post"] for i in ids}
for i, p in old.items():
    if p["status"] != "scheduled": sys.exit(f"{i} is {p['status']}: nothing changed")
vid, pic = up(mp4, "video/mp4"), up(mp4[:-4] + "_cover.jpg", "image/jpeg")
keep = lambda p: (p["status"], p["scheduledFor"], p.get("title"), p["content"], p.get("tags"), p["visibility"], [(x["platform"], x["accountId"]["_id"], x.get("platformSpecificData")) for x in p["platforms"]])
for i, p in old.items():
    yt = p["platforms"][0]["platform"] == "youtube"
    call("/posts/" + i, {"mediaItems": [{"type": "video", "url": vid, **({"thumbnail": pic} if yt else {})}]}, "PUT")   # TikTok takes its cover from the end of the video
    n = call("/posts/" + i)["post"]; print(i, n["status"], n["scheduledFor"], "video swapped:", n["mediaItems"][0]["url"].split("/")[-1] == vid.split("/")[-1], "| rest unchanged:", keep(n) == keep(p), "" if keep(n) == keep(p) else (keep(p), keep(n)))
