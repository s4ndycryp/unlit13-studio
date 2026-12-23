# usage: bash pool1/stills.sh 0,3,11   (seconds) -> out/pool1/sheet.jpg
export TMPDIR=/tmp/claude-0/-home-user/13c9564c-8f32-523f-b9d0-418e718be64f/scratchpad BROWSER=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell
rm -f out/pool1/s_*.jpg
F=$(python3 -c "print(','.join(str(round(float(x)*30)) for x in '$1'.split(',')))")
COMP=Pool1 node scripts/bridge-stills.mjs out/pool1/s_ $F 0.35 2>&1 | grep -E "^\[error\]|Error|rror:" | head -5
i=0; for f in ${F//,/ }; do cp out/pool1/s_$f.jpg out/pool1/q_$(printf %02d $i).jpg; i=$((i+1)); done
ffmpeg -v error -y -framerate 1 -i out/pool1/q_%02d.jpg -vf "tile=$(( (i+1)/2 ))x2" -frames:v 1 out/pool1/sheet.jpg; rm out/pool1/q_*.jpg
