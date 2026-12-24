# usage: bash kit/render.sh bus1 Bus1   -> out/bus1/render.mp4 (810x1440, resumable 300-frame chunks)
export TMPDIR=/tmp/claude-0/-home-user/13c9564c-8f32-523f-b9d0-418e718be64f/scratchpad
B=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell
N=$(python3 -c "import json;print(round((json.load(open('src/videos/$1/lines.json'))[-1]['end']+0.9)*30))")
: > out/$1/chunks.txt
for a in $(seq 0 300 $((N-1))); do b=$((a+299)); [ $b -ge $N ] && b=$((N-1)); f=out/$1/c$a.mp4; echo "file 'c$a.mp4'" >> out/$1/chunks.txt
  [ -s $f ] || npx remotion render src/index.ts $2 $f --frames=$a-$b --scale=0.75 --crf=16 --concurrency=2 --gl=swangle --timeout=240000 --muted --browser-executable=$B --log=error || exit 1
  echo "chunk $a done $(date +%T)"; done
ffmpeg -v error -y -f concat -safe 0 -i out/$1/chunks.txt -c copy out/$1/render.mp4 && echo PICTURE DONE
