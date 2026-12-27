"""30 s cut of a FINISHED long video (user, 27 Dec: "make all the videos 30 seconds long"). Keeps whole spoken lines, in order, cut in the gaps; never speeds anything up.
Usage: python3 scripts/cut30.py <proj> <in.mp4> <out.mp4> <line,line,...>[:pause]   (pause after a line in seconds, default .35; line numbers from <proj>/voice/body.json; the last line runs to the end, cover frame included)"""
import sys, os, json, subprocess as sp, re, numpy as np
proj, src, dst, keep = sys.argv[1:5]; L = json.load(open(f"{proj}/voice/body.json")); SR = 48000
cf = dst[:-4] + "_cuts.json"
if os.path.exists(cf): cuts = json.load(open(cf))
else:
  sc = sp.run(["ffmpeg", "-hide_banner", "-i", src, "-vf", "crop=iw:ih*0.6:0:ih*0.1,scale=160:-1,select='gt(scene,0.12)',showinfo", "-an", "-f", "null", "-"], capture_output=True, text=True).stderr
  cuts = [round(float(x) * 30) for x in re.findall(r"pts_time:([0-9.]+)", sc)]; json.dump(cuts, open(cf, "w"))
nf = int(sp.run(["ffprobe", "-v", "error", "-count_packets", "-select_streams", "v", "-show_entries", "stream=nb_read_packets", "-of", "csv=p=0", src], capture_output=True, text=True).stdout.strip().strip(","))
K = [(int(k.split(":")[0]), float(k.split(":")[1]) if ":" in k else .35) for k in keep.split(",")]; seg = []
for n, (i, pad) in enumerate(K):
    a = 0 if i == 0 else round(L[i]["start"] * 30)
    if n == len(K) - 1: b = nf
    else:
        b = round((L[i]["end"] + pad) * 30); b = min(b, round(L[i + 1]["start"] * 30) - 1); near = [c for c in cuts if b - 8 < c < b and c > L[i]["end"] * 30]; b = near[0] if near else b
    if seg and seg[-1][1] >= a - 1 and i == K[n - 1][0] + 1: seg[-1][1] = b
    else: seg.append([a, b])
vid = [list(q) for q in seg]   # a shot that changes 1-4 frames after the line starts would flash the old shot: the piece before is held that much longer instead
for j in range(1, len(vid)):
    late = [c for c in cuts if vid[j][0] < c <= vid[j][0] + 4]
    if late:
        k = late[0] - vid[j][0]; e = seg[j - 1][1]; hit = [c for c in cuts if e <= c < e + k]
        if hit: seg[j - 1][1] = hit[0] - k; vid[j - 1][1] = hit[0] - k   # no room to hold: end that piece k frames earlier
        vid[j][0] += k; vid[j - 1][1] += k
if "--plan" in sys.argv: print(dst, seg, vid); sys.exit()
x = np.frombuffer(sp.run(["ffmpeg", "-v", "error", "-i", src, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True).stdout, np.float32); tot = sum(b - a for a, b in seg); y = np.zeros(tot * 1600 + SR, np.float32); at = 0; fo, fi = int(.05 * SR), int(.012 * SR)
for a, b in seg:
    p = x[a * 1600: b * 1600 + (fo if b < nf else 0)].copy()
    if a: p[:fi] *= np.linspace(0, 1, fi)
    if b < nf: p[-fo:] *= np.linspace(1, 0, fo)
    y[at: at + len(p)] += p; at += (b - a) * 1600
w = dst[:-4] + ".f32"; y[:tot * 1600].tofile(w)
sel = "+".join(f"between(n,{a},{b - 1})" for a, b in vid)
sp.run(["ffmpeg", "-v", "error", "-y", "-i", src, "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", w, "-filter_complex", f"[0:v]select='{sel}',setpts=N/30/TB[v]", "-map", "[v]", "-map", "1:a", "-r", "30", "-c:v", "libx264", "-crf", "17", "-preset", "veryfast", "-pix_fmt", "yuv420p", "-af", "alimiter=limit=0.8:level=false", "-c:a", "aac", "-b:a", "256k", "-movflags", "+faststart", dst], check=True)
os.remove(w); print(f"{dst} {tot / 30:.2f} s from {len(seg)} pieces: {[(round(a / 30, 2), round(b / 30, 2)) for a, b in seg]}")
