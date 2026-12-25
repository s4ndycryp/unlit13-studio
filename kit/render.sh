# usage: bash kit/render.sh bus1 Bus1 1868 [workers=3]  -> out/bus1/render.mp4 (150-frame chunks shared by the workers, resumable: delete a cN.mp4 to redo it)
export TMPDIR=/tmp/claude-0/-home-user/13c9564c-8f32-523f-b9d0-418e718be64f/scratchpad
B=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell; O=out/$1; N=$3; K=150; mkdir -p $O; rm -rf $O/lock; mkdir $O/lock
[ -d $O/bundle ] && rm -r $O/bundle; npx remotion bundle src/index.ts --out-dir=$O/bundle --log=error || exit 1
work() { for ((a=0;a<N;a+=K)); do f=$O/c$a.mp4; [ -s $f ] && continue; mkdir $O/lock/$a 2>/dev/null || continue; e=$((a+K-1)); [ $e -ge $N ] && e=$((N-1))
  npx remotion render $O/bundle $2 $O/w$a.mp4 --frames=$a-$e --scale=0.75 --crf=16 --concurrency=1 --gl=swangle --timeout=240000 --muted --browser-executable=$B --log=error && mv $O/w$a.mp4 $f; done; }
for ((w=0;w<${4:-3};w++)); do work $1 $2 & done; wait
: > $O/chunks.txt; for ((a=0;a<N;a+=K)); do [ -s $O/c$a.mp4 ] || { echo "missing chunk $a"; exit 1; }; echo "file 'c$a.mp4'" >> $O/chunks.txt; done
ffmpeg -v error -y -f concat -safe 0 -i $O/chunks.txt -c copy $O/render.mp4 && rm -r $O/lock $O/bundle && echo "rendered $1"
