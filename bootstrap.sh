#!/bin/bash
# New chat or rebuilt container: run once from the clone (bash bootstrap.sh). Rebuilds everything that is not on GitHub. Safe to rerun.
set -e
R=$(cd "$(dirname "$0")" && pwd); S=${UNLIT_S:-/tmp/claude-0/-home-user/13c9564c-8f32-523f-b9d0-418e718be64f/scratchpad}   # this exact path is written into the scripts
[ -n "$UNLIT_S" ] || [ -e /home/user/shorts ] || ln -s "$R" /home/user/shorts
mkdir -p "$S"; cp "$R/kit/finish.sh" "$S/finish.sh"
B=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell
if [ ! -x $B ]; then F=$(find /opt/pw-browsers -name chrome-headless-shell -type f | head -1); [ -n "$F" ] || { echo "no headless browser found"; exit 1; }; mkdir -p "$(dirname "$(dirname $B)")"; ln -sfn "$(dirname "$F")" "$(dirname $B)"; fi
command -v ffmpeg >/dev/null || { apt-get update -qq; apt-get install -y -qq ffmpeg; }
python3 -c "import numpy, PIL, scipy, playwright" 2>/dev/null || python3 -m pip install -q --break-system-packages numpy pillow scipy playwright
cd "$R"; [ -d node_modules/remotion ] || npm ci --no-audit --no-fund --loglevel=error
[ -x "$S/tts/bin/python" ] || uv venv -q --python 3.13 "$S/tts"
uv pip install -q --python "$S/tts/bin/python" -r kit/env/tts.txt
[ -x "$S/cb/bin/python" ] || uv venv -q --python 3.11 "$S/cb"
uv pip install -q --python "$S/cb/bin/python" --index-strategy unsafe-best-match --extra-index-url https://download.pytorch.org/whl/cpu -r kit/env/cb.txt
"$S/tts/bin/python" -c "import numpy, scipy, soundfile, faster_whisper"
"$S/cb/bin/python" -c "import chatterbox.tts"
[ -s brand/george_panic_ref.wav ] && npx remotion versions >/dev/null 2>&1 || { echo "voice sample or remotion missing"; exit 1; }
npx -y hyperframes@0.10.15 --version >/dev/null 2>&1 || { echo "caption tool missing"; exit 1; }
echo "ready"
