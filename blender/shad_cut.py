# Cut the Blender plates into a 1440x2560 body (same shot times as shad1) -> out/shad1b/render2k.mp4
import subprocess, os
D = "blender/shad"; O = "out/shad1b"; T = [0, 5.36, 7.49, 8.7, 12.76, 13.7, 17.5, 24.08, 27.63, 29.69, 32.36, 35.0, 38.28, 40.43, 42.79, 45.96, 48.6, 51.32]; END = 1772
P = ["01", "02", "03", "04", "05", "06", "07", "08", "09", "10", "11", "12", "13", "14", "15", "16", "17", "18"]
L = []
for i, n in enumerate(P):
    a = round(T[i] * 30); b = round(T[i + 1] * 30) if i + 1 < len(T) else END; N = b - a
    z = f"zoompan=z='1.02+0.0009*on':d=1:x='iw/2-iw/zoom/2+5*sin(on/23)+2*sin(on/7.3)':y='ih/2-ih/zoom/2+4*sin(on/31)+2*cos(on/11)':s=1440x2560:fps=30"
    if n == "03":  # the wave: two poses swapped every 5 frames
        inp = ["-loop", "1", "-i", f"{D}/p_03a.png", "-loop", "1", "-i", f"{D}/p_03b.png", "-loop", "1", "-i", f"{D}/p_03c.png"]  # a-c-b-c wave
        fc = f"[0:v][1:v]blend=all_expr='if(eq(mod(floor(N/4),4),2),B,A)'[x];[x][2:v]blend=all_expr='if(mod(floor(N/4),2),B,A)',scale=1440:2560:flags=lanczos,{z}"
    else:
        inp = ["-loop", "1", "-i", f"{D}/p_{n}.png"]; fc = f"[0:v]scale=1440:2560:flags=lanczos,{z}"
    if n == "05": fc += ",eq=eval=frame:brightness='0.25*exp(-n/4)'"
    else: fc += ",eq=eval=frame:brightness='0.012*sin(n*1.7)*sin(n*0.31)-0.09*between(mod(n\\,97)\\,0\\,1)'"  # the old bulb flickers
    fc += ",unsharp=5:5:0.5,noise=alls=3:allf=t,format=yuv420p"
    subprocess.run(["ffmpeg", "-v", "error", "-y", *inp, "-filter_complex", fc, "-frames:v", str(N), "-c:v", "libx264", "-crf", "17", "-preset", "veryfast", f"{O}/s{n}.mp4"], check=True)
    L.append(f"file 's{n}.mp4'")
open(f"{O}/s.txt", "w").write("\n".join(L) + "\n")
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", f"{O}/s.txt", "-c", "copy", f"{O}/render2k.mp4"], check=True)
print("body", subprocess.run(["ffprobe", "-v", "error", "-count_frames", "-select_streams", "v", "-show_entries", "stream=nb_read_frames", "-of", "csv=p=0", f"{O}/render2k.mp4"], capture_output=True, text=True).stdout)
