"""python3 scripts/postrec.py <proj> <mp4> <POSTING> <date> <HH:MM> "<short name>": posts to both sites with zpost.py, then records the ids in IDEAS.txt (IN PROGRESS <proj>) and channels/unlit13.md."""
import re,subprocess as sp,sys
proj,mp4,post,d,h,name=sys.argv[1:7]; o=sp.run(["python3","scripts/zpost.py",mp4,post,d,h],capture_output=True,text=True); print(o.stdout[-300:],o.stderr[-300:])
tt,yt=(re.search(k+r" (\w{24}) sched",o.stdout) for k in ("tiktok","youtube"))
if not(tt and yt): sys.exit("NOT BOTH SCHEDULED: check before recording")
day=f"{int(d[8:])} {['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][int(d[5:7])-1]} {h}"; ids=f"TT {tt[1]}, YT {yt[1]}"
s=open("IDEAS.txt").read(); s,n=re.subn(rf"IN PROGRESS {proj}[^|]*",f"DONE 30s: scheduled {day} both ({ids}) ",s); open("IDEAS.txt","w").write(s)
p="channels/unlit13.md"; s=open(p).read(); s=s.replace(" Next: ",f" {day} {name} ({ids}). Next: ",1); open(p,"w").write(s); print("recorded",n,ids in s)
