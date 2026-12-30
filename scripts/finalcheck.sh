# bash scripts/finalcheck.sh <final.mp4> <proj>: prints what the voice really says, and makes out/<proj>_final.jpg (one frame a second) to look at
S=${UNLIT_S:-/tmp/claude-0/-home-user/13c9564c-8f32-523f-b9d0-418e718be64f/scratchpad}; mkdir -p out
ffmpeg -v error -y -i "$1" -ac 1 -ar 16000 "out/$2_final.wav"; ffmpeg -v error -y -i "$1" -vf "fps=1,scale=240:-1,tile=11x3" -frames:v 1 "out/$2_final.jpg"
"$S/tts/bin/python" - "out/$2_final.wav" <<'P'
import sys, wave, numpy as np
from faster_whisper import WhisperModel
w = wave.open(sys.argv[1]); x = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768
print(" ".join(s.text.strip() for s in WhisperModel("small.en", device="cpu", compute_type="int8", cpu_threads=2).transcribe(x)[0]))
P
