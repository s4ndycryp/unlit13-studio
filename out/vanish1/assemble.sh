#!/bin/bash
# Vanished: hook cold open + body (render + captions), blur-cut seam.
set -e
cd /home/user/shorts
O=out/vanish1; PY=/tmp/claude-0/-home-user/13c9564c-8f32-523f-b9d0-418e718be64f/scratchpad/tts/bin/python
BF=$(python3 -c "import json;print(json.load(open('vanish1/voice/starts.json'))['total_frames'])"); BT=$(python3 -c "print($BF/30)")
[ -f $O/render2k.mp4 ] || ffmpeg -y -loglevel error -i $O/r/c1.mp4 -i $O/r/c2.mp4 -i $O/r/c3.mp4 -filter_complex "[0:v][1:v][2:v]concat=n=3:v=1:a=0,eq=contrast=1.04:saturation=1.06,unsharp=5:5:0.6:5:5:0.0[v]" -map "[v]" -c:v libx264 -crf 14 -preset medium -pix_fmt yuv420p $O/render2k.mp4
python3 vanish1/audio/make_audio.py vanish1/audio
python3 -c "
open('$O/seam_in.cmd','w').write(''.join(f'{i/30:.4f} gblur sigma {14*(1-i/10)**2:.2f};\\n' for i in range(11)))"
python3 scripts/hf_overlay.py vanish1 body
ffmpeg -y -loglevel error -i $O/render2k.mp4 -i vanish1/audio/mix.wav -i $O/ov_body.mov -filter_complex "[0:v][2:v]overlay=0:0:eof_action=pass,sendcmd=f=$O/seam_in.cmd,gblur=sigma=14:enable='lt(n,10)'[v];[1:a]atrim=0:$BT,afade=t=out:st=$(python3 -c "print($BT-0.04)"):d=0.04,loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000[au]" \
  -map "[v]" -map "[au]" -frames:v $BF -c:v libx264 -crf 15 -preset medium -pix_fmt yuv420p -c:a aac -b:a 256k -movflags +faststart $O/body.mp4
/tmp/claude-0/-home-user/13c9564c-8f32-523f-b9d0-418e718be64f/scratchpad/tts/bin/python vanish1/hook/make_hook.py
python3 scripts/hf_overlay.py vanish1 hook
HL=$(python3 -c "import json;print(json.load(open('$O/hook.json'))['L'])"); N=$(python3 -c "import json;print(json.load(open('$O/hook.json'))['NT'])")
ffmpeg -y -loglevel error -i $O/hook_pre.wav -f lavfi -i "anoisesrc=d=0.35:c=pink:a=0.6,highpass=f=600,lowpass=f=5000,afade=t=in:d=0.33:curve=exp,afade=t=out:st=0.33:d=0.02,adelay=$(python3 -c "print(int(($HL-0.35)*1000))")" \
  -filter_complex "[0:a][1:a]amix=inputs=2:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000" -t $HL $O/hook_audio.wav
E="-c:v libx264 -crf 14 -preset fast -pix_fmt yuv420p -an"
python3 - <<PY
import json, subprocess
H = json.load(open("$O/hook.json")); L = []
for k, (s, n) in enumerate(H["SEGS"]):
    # scary grade: darker, colder, vignette, a light that flickers; the crack gets a red tint, a hard shake and a flash
    hot = k in (0, len(H["SEGS"]) - 1); sh = "+18*sin(in*2.9)" if hot else ""
    grade = "eq=contrast=1.08:saturation=1.12,vignette=angle=PI/4"
    if k == len(H["SEGS"]) - 1: grade += ",eq=eval=frame:brightness='0.35*lt(n\\,2)'"
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-ss", f"{s:.4f}", "-i", "$O/render2k.mp4", "-frames:v", str(n), "-vf",
        f"zoompan=z='1.02+0.0012*in':d=1:x='iw/2-iw/zoom/2{sh}':y='ih/2-ih/zoom/2':s=1440x2560:fps=30,setsar=1,{grade}"] + "$E".split() + [f"$O/hk_{k}.mp4"], check=True)
    L.append(f"file 'hk_{k}.mp4'")
open("$O/hk.txt", "w").write("\n".join(L) + "\n")
PY
python3 -c "
open('$O/seam_out.cmd','w').write(''.join(f'{($N-8+i)/30:.4f} gblur sigma {14*((i+1)/8)**2:.2f};\\n' for i in range(8)))"
ffmpeg -y -loglevel error -f concat -safe 0 -i $O/hk.txt -i $O/ov_hook.mov -filter_complex "[0:v]fps=30[hb];[hb][1:v]overlay=0:0:eof_action=pass,zoompan=z='if(gte(on,$N-8),1+0.08*pow((on-$N+9)/8,4),1)':d=1:x='iw/2-iw/zoom/2':y='ih/2-ih/zoom/2':s=1440x2560:fps=30,setsar=1,sendcmd=f=$O/seam_out.cmd,gblur=sigma=0.1:enable='gte(n,$N-8)'" -frames:v $N $E $O/hook_v.mp4
ffmpeg -y -loglevel error -i $O/hook_v.mp4 -i $O/hook_audio.wav -i $O/body.mp4 -filter_complex "\
[0:v]settb=1/30,setpts=N/30/TB,format=yuv420p[h];[2:v]settb=1/30,setpts=N/30/TB,format=yuv420p[b];\
[h][b]concat=n=2:v=1:a=0[v];[1:a][2:a]concat=n=2:v=0:a=1[a]" \
  -map "[v]" -map "[a]" -c:v libx264 -crf 15 -preset medium -pix_fmt yuv420p -c:a aac -b:a 256k -movflags +faststart everyone_vanished.mp4
mv everyone_vanished.mp4 $O/pre_lim.mp4 && ffmpeg -y -loglevel error -i $O/pre_lim.mp4 -c:v copy -af "alimiter=limit=0.78:level=false:attack=1:release=60" -c:a aac -b:a 256k -movflags +faststart everyone_vanished.mp4
ffprobe -v error -show_entries format=duration -of csv=p=0 everyone_vanished.mp4
ffmpeg -y -loglevel error -ss 48.2 -i $O/render2k.mp4 -frames:v 1 -q:v 2 brand/covervanish_bg.jpg
echo ALL_DONE
