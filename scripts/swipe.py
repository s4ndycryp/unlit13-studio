"""Swipe check (user, 25 Dec): watch the finished video as a 15-year-old scrolling at 1am.
Usage: python3 scripts/swipe.py <final.mp4>  -> prints every hold over 3 s and every dark stretch, and writes out/swipe_<name>.jpg (2 pictures a second) to look at."""
import sys, re, subprocess as sp, os
f = sys.argv[1]; n = os.path.basename(f)[:-4]
dur = float(sp.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f], capture_output=True, text=True).stdout)
p = lambda vf: sp.Popen(["ffmpeg", "-hide_banner", "-i", f, "-an", "-vf", vf, "-f", "null", "-"], stderr=sp.PIPE, text=True)
a = p("crop=iw:ih*0.6:0:ih*0.1,scale=160:-1,select='gt(scene,0.1)',showinfo"); b = p("fps=2,crop=iw:ih*0.6:0:ih*0.1,scale=160:-1,signalstats,metadata=print:key=lavfi.signalstats.YAVG")
sp.run(["ffmpeg", "-v", "error", "-y", "-i", f, "-vf", "fps=2,scale=150:-1,tile=16x8", "-frames:v", "1", f"out/swipe_{n}.jpg"], check=True)
c = [0.0] + [float(x) for x in re.findall(r"pts_time:([0-9.]+)", a.communicate()[1])] + [dur]
y = [float(x) for x in re.findall(r"YAVG=([0-9.]+)", b.communicate()[1])]
holds = [(s, e) for s, e in zip(c, c[1:]) if e - s > 3.0]
print(f"{n}: {dur:.1f} s, average shot {dur / max(1, len([1 for s, e in zip(c, c[1:]) if e - s > .4])):.1f} s, longest {max(e - s for s, e in zip(c, c[1:])):.1f} s")
for s, e in holds: print(f"  SWIPE? one shot {s:.1f}-{e:.1f} ({e - s:.1f} s)")
i = 0
while i < len(y):
    j = i
    while j < len(y) and y[j] < 26: j += 1
    if j - i >= 4: print(f"  SWIPE? nearly black {i / 2:.1f}-{j / 2:.1f}")
    i = max(j, i + 1)
