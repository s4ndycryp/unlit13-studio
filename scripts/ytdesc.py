"""Set a scheduled YouTube post's description from its POSTING file: python3 scripts/ytdesc.py <POSTING> <post id>"""
import json,sys,urllib.request,re
A="https://zernio.com/api/v1/posts/"+sys.argv[2]
def call(b=None,m=None):
    return json.load(urllib.request.urlopen(urllib.request.Request(A,json.dumps(b).encode() if b else None,{"Content-Type":"application/json"},method=m)))["post"]
d=open(sys.argv[1]).read().split("YOUTUBE DESCRIPTION\n")[1].split("\n\n")[0].strip()
o=call(); assert o["status"]=="scheduled"
print("OLD",o["content"])
call({"content":d},"PUT"); n=call()
print("NEW",n["content"]); print(n["status"],n["scheduledFor"],n.get("title"),n["platforms"][0].get("platformSpecificData"),len(n["mediaItems"]),n["mediaItems"]==o["mediaItems"],n["platforms"][0].get("platformSpecificData")==o["platforms"][0].get("platformSpecificData"))
