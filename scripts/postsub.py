"""Change words in the text of posts still scheduled in Zernio (when a remake changed the choices). python3 scripts/postsub.py <post id> "old" "new" ["old" "new" ...]"""
import json, sys, urllib.request
API = "https://zernio.com/api/v1/posts/"
def call(i, b=None, m=None): return json.load(urllib.request.urlopen(urllib.request.Request(API + i, json.dumps(b).encode() if b else None, {"Content-Type": "application/json"}, method=m)))["post"]
i, S = sys.argv[1], sys.argv[2:]; p = call(i); swap = lambda s: s
if p["status"] != "scheduled": sys.exit(p["status"] + ": nothing changed")
def walk(x):
    if isinstance(x, str):
        for a, b in zip(S[::2], S[1::2]): x = x.replace(a, b)
        return x
    return {k: walk(v) for k, v in x.items()} if isinstance(x, dict) else [walk(v) for v in x] if isinstance(x, list) else x
body = {"content": walk(p["content"])}
pl = [{"platform": x["platform"], "accountId": x["accountId"]["_id"] if isinstance(x["accountId"], dict) else x["accountId"], "platformSpecificData": walk(x.get("platformSpecificData") or {})} for x in p["platforms"]]
if [x["platformSpecificData"] for x in pl] != [x.get("platformSpecificData") or {} for x in p["platforms"]]: body["platforms"] = pl
if "--dry" in S: print(json.dumps(body, indent=1, ensure_ascii=False)); sys.exit()
call(i, body, "PUT"); n = call(i)
print(n["status"], n["scheduledFor"], "| time and video unchanged:", (n["scheduledFor"], n["status"], [m["url"].split("/")[-1] for m in n["mediaItems"]]) == (p["scheduledFor"], p["status"], [m["url"].split("/")[-1] for m in p["mediaItems"]])); print(n["content"]); print([x.get("platformSpecificData") for x in n["platforms"]])
