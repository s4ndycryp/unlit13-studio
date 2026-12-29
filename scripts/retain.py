"""Where viewers leave: the last @unlit13 TikToks beside our average since 14 Dec (free, Zernio). @hideorscream has no curve: use Buffer list_posts with includeMetrics (averageTimeWatched).
Usage: python3 scripts/retain.py [how many, default 6]"""
import json, sys, urllib.request as u, statistics as s
r = u.Request("https://zernio.com/api/v1/analytics?limit=100&platform=tiktok", headers={"Authorization": "Bearer x"})
P = [p for p in json.load(u.urlopen(r, timeout=60))["posts"] if p["analytics"].get("retentionCurve") and p["publishedAt"] > "2026-12-14"]
P.sort(key=lambda p: p["publishedAt"]); T = ("2", "4", "6", "10", "20")
c = lambda p: p["analytics"]["retentionCurve"]
print("still watching at".ljust(32), *[f"{t:>4}s" for t in T], " full views com shr")
print("our average".ljust(32), *[f"{s.mean([c(p)[t] for p in P if t in c(p)]):5.0%}" for t in T])
for p in P[-int(sys.argv[1] if len(sys.argv) > 1 else 6):]:
    a = p["analytics"]; print((p["publishedAt"][5:10] + " " + p["content"][:25].replace("\n", " ")).ljust(32), *[f"{c(p)[t]:5.0%}" if t in c(p) else "    -" for t in T], f"{a['completionRate']:5.0%} {a['views']:5} {a['comments']:3} {a['shares']:3}")
