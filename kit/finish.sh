# finish.sh <proj> <Comp> <frames> <out.mp4>: wait for a running render, fill any missing chunks, then sound + captions
cd /home/user/shorts; S=/tmp/claude-0/-home-user/13c9564c-8f32-523f-b9d0-418e718be64f/scratchpad; export TMPDIR=$S
while pgrep -fx "bash kit/render.sh $1 .*" >/dev/null; do sleep 5; done
for k in 1 2 3; do [ -f out/$1/render.mp4 ] && [ out/$1/render.mp4 -nt src/videos/$1/lines.json ] && break; bash kit/render.sh $1 $2 $3 3 > out/$1/r.log 2>&1; tail -1 out/$1/r.log; done
rm -rf $S/remotion-webpack-bundle-??????
$S/tts/bin/python $1/make.py; ls -la $4 out/$1/render.mp4
