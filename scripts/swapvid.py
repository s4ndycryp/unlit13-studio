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
CM = int((float(sp.run(["ffprobe", "-v", "error", "-select_streams", "v", "-show_entries", "stream=duration", "-of", "csv=p=0", mp4], capture_output=True, text=True).stdout) - .06) * 1000)
vid, pic = up(mp4, "video/mp4"), up(mp4[:-4] + "_cover.jpg", "image/jpeg")
keep = lambda p: (p["status"], p["scheduledFor"], p.get("title"), p["content"], p.get("tags"), p["visibility"], [(x["platform"], x["accountId"]["_id"], x.get("platformSpecificData")) for x in p["platforms"]])
for i, p in old.items():
    yt = p["platforms"][0]["platform"] == "youtube"
    body = {"mediaItems": [{"type": "video", "url": vid, **({"thumbnail": pic} if yt else {})}]}
    if not yt:   # TikTok takes its cover from the last 0.1 s of the video, so the moment moves with the length
        for x in p["platforms"]:
            if "tiktokSettings" in (x.get("platformSpecificData") or {}): x["platformSpecificData"]["tiktokSettings"]["videoCoverTimestampMs"] = CM
        body["platforms"] = [{"platform": x["platform"], "accountId": x["accountId"]["_id"], "platformSpecificData": x.get("platformSpecificData")} for x in p["platforms"]]
    call("/posts/" + i, body, "PUT")
    n = call("/posts/" + i)["post"]; print(i, n["status"], n["scheduledFor"], "video swapped:", n["mediaItems"][0]["url"].split("/")[-1] == vid.split("/")[-1], "| rest unchanged:", keep(n) == keep(p), "" if keep(n) == keep(p) else (keep(p), keep(n)))
