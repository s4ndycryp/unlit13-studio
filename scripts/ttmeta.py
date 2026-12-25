import sys,re,json,subprocess
u=sys.argv[1]
h=subprocess.run(["curl","-sL","-m","25","-A","Mozilla/5.0","https://www.tiktok.com/@"+u],capture_output=True,text=True).stdout
m=re.search(r'id="__UNIVERSAL_DATA_FOR_REHYDRATION__"[^>]*>(.*?)</script>',h,re.S)
try:
    i=json.loads(m[1])["__DEFAULT_SCOPE__"]["webapp.video-detail"]["itemInfo"]["itemStruct"];s=i["stats"];v=s["playCount"]
    print(f'{u}\n  {i["video"]["duration"]}s | {v:,} views | like {s["diggCount"]/v:.1%} comment {s["commentCount"]/v:.2%} share {s["shareCount"]/v:.2%} save {int(s["collectCount"])/v:.2%}\n  {i["desc"][:260]!r}\n  sound: {i["music"]["title"]} | AI label {i.get("aigcLabelType",i.get("IsAigc"))}')
except Exception as e: print(u,"unreadable",e)
