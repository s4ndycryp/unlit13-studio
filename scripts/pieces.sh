#!/bin/bash
# Resumable 2K render: COMP, OUT dir, TOTAL frames, piece size. 3 lanes; finished pieces are kept across restarts.
# Then joins pieces into r/c1..c3.mp4 (split at the lane boundaries) for assemble.sh, and runs it.
COMP=$1; O=$2; TOTAL=$3; P=${4:-120}
cd /home/user/shorts; mkdir -p $O/p
R="--scale=1.3333333333333333 --crf=14 --concurrency=1 --timeout=240000 --gl=swangle --browser-executable=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell"
N=$(( (TOTAL + P - 1) / P ))
lane() { for ((i=$1; i<N; i+=3)); do a=$((i*P)); b=$((a+P-1)); [ $b -ge $TOTAL ] && b=$((TOTAL-1)); f=$(printf "$O/p/%03d.mp4" $i)
  [ -s $f.ok ] && continue
  npx remotion render src/index.ts $COMP $f --frames=$a-$b $R > $O/p/$i.log 2>&1 && echo ok > $f.ok; done; }
lane 0 & lane 1 & lane 2 & wait
for ((i=0;i<N;i++)); do [ -s $(printf "$O/p/%03d.mp4.ok" $i) ] || { echo MISSING $i; exit 1; }; done
mkdir -p $O/r; rm -f $O/r/c*.mp4 $O/render2k.mp4
# three equal groups of pieces -> c1..c3 (stream copy)
for c in 1 2 3; do s=$(( (c-1)*N/3 )); e=$(( c*N/3 )); : > $O/r/l$c.txt
  for ((i=s;i<e;i++)); do printf "file '../p/%03d.mp4'\n" $i >> $O/r/l$c.txt; done
  ffmpeg -y -loglevel error -f concat -safe 0 -i $O/r/l$c.txt -c copy $O/r/c$c.mp4; done
bash $O/assemble.sh 2>&1 | tail -2; echo FULL_DONE
