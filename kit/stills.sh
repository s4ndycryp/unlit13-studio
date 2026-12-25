# usage: bash kit/stills.sh bus1 Bus1 0,3,11   (seconds) -> out/bus1/sheet.jpg
export TMPDIR=/tmp/claude-0/-home-user/13c9564c-8f32-523f-b9d0-418e718be64f/scratchpad BROWSER=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell
rm -f out/$1/s_*.jpg out/$1/q_*.jpg
F=$(python3 -c "print(','.join(str(round(float(x)*30)) for x in '$3'.split(',')))")
COMP=$2 node scripts/bridge-stills.mjs out/$1/s_ $F 0.35 2>&1 | grep -E "^\[error\]|Error|rror:" | head -5
i=0; for f in ${F//,/ }; do cp out/$1/s_$f.jpg out/$1/q_$(printf %02d $i).jpg; i=$((i+1)); done
ffmpeg -v error -y -framerate 1 -i out/$1/q_%02d.jpg -vf "tile=$(( (i+1)/2 ))x2" -frames:v 1 out/$1/sheet.jpg; rm out/$1/q_*.jpg
rm -rf /tmp/claude-0/-home-user/13c9564c-8f32-523f-b9d0-418e718be64f/scratchpad/remotion-webpack-bundle-??????  # each stills run leaves a 143 MB bundle behind
