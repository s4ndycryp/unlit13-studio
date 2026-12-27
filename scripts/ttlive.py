"""What the PUBLIC sees on a TikTok account: every recent video with its posting time (UK winter time) and views. A post that isn't here 30 minutes after its slot isn't public.
Usage: python3 scripts/ttlive.py [hideorscream|unlit13]"""
import re, subprocess, sys, datetime as d
u = sys.argv[1] if len(sys.argv) > 1 else "hideorscream"
for _ in range(4):   # the page is sometimes empty
    h = subprocess.run(["curl", "-sSL", "-m", "25", "-A", "Mozilla/5.0", f"https://www.tiktok.com/embed/@{u}"], capture_output=True, text=True).stdout
    V = re.findall(r'"id":"(7\d{18})","desc":"((?:[^"\\]|\\.)*)".*?"playCount":(\d+),"privateItem":(\w+)', h, re.S)
    if V: break
print("followers", (re.search(r'"followerCount":(\d+)', h) or [0, "?"])[1])
for i, t, v, p in V: print(d.datetime.fromtimestamp(int(i) >> 32, d.timezone.utc).strftime("%d %b %H:%M"), f"{int(v):>7} views", "PRIVATE" if p == "true" else "", t[:60])
if not V: print("page empty: try again later (this says nothing about the posts)")
