#!/usr/bin/env python3
"""Swap the video on already-scheduled Zernio posts (keeps caption, time, platform).
Usage: python3 scripts/zswap.py <mp4> <post_id> [post_id ...]"""
import json, sys, subprocess, urllib.request
API = "https://zernio.com/api/v1"
def call(path, body, method="POST"):
    r = urllib.request.Request(API + path, json.dumps(body).encode(), {"Content-Type": "application/json"}, method=method)
    return json.load(urllib.request.urlopen(r))
mp4, ids = sys.argv[1], sys.argv[2:]
pre = call("/media/presign", {"filename": mp4.split("/")[-1], "contentType": "video/mp4"})
subprocess.run(["curl", "-sf", "-X", "PUT", pre["uploadUrl"], "-H", "Content-Type: video/mp4", "--data-binary", "@" + mp4], check=True)
for i in ids:
    q = call(f"/posts/{i}", {"mediaItems": [{"type": "video", "url": pre["publicUrl"]}]}, "PUT"); q = q.get("post", q)
    print(i, q.get("status"), q.get("scheduledFor"), [m.get("url", "")[-40:] for m in q.get("mediaItems", [])])
