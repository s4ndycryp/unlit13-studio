"""Put a thumbnail on a YouTube video that is already live. Usage: python3 scripts/ytthumb.py <zernio post id> <cover.jpg>"""
import json, subprocess, sys, urllib.request as u, urllib.error
def call(p, b):
    try: return json.load(u.urlopen(u.Request("https://zernio.com/api/v1" + p, json.dumps(b).encode(), {"Content-Type": "application/json"})))
    except urllib.error.HTTPError as e: sys.exit(f"{e.code} {e.read().decode()[:500]}")
i, f = sys.argv[1:3]; x = call("/media/presign", {"filename": f.split("/")[-1], "contentType": "image/jpeg"})
subprocess.run(["curl", "-sf", "-X", "PUT", x["uploadUrl"], "-H", "Content-Type: image/jpeg", "-T", f], check=True)
print(f, json.dumps(call(f"/posts/{i}/update-metadata", {"platform": "youtube", "thumbnailUrl": x["publicUrl"]}))[:300])
