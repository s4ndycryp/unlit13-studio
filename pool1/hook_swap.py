"""Replace only the first narrated line, fitted into the same time slot so the rendered picture stays in sync."""
import json, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
M = "/tmp/claude-0/-home-user/13c9564c-8f32-523f-b9d0-418e718be64f/scratchpad/kmodel"; V = "pool1/voice"
TEXT = "Drowning people can't scream. So what is that?"
L = json.load(open(f"{V}/body.json")); y, sr = sf.read(f"{V}/body.wav"); a0, slot = L[0]["start"], L[1]["start"] - L[0]["start"] - 0.1
k = Kokoro(f"{M}/kokoro-v1.0.onnx", f"{M}/voices-v1.0.bin")
for speed in (1.1, 1.16, 1.22, 1.28, 1.34):
    a, _ = k.create(TEXT, voice="bm_george", speed=speed, lang="en-gb"); i = np.flatnonzero(np.abs(a) > .01); a = a[max(0, i[0] - 240): i[-1] + 480]
    if len(a) / sr <= slot: break
assert len(a) / sr <= slot, (len(a) / sr, slot)
a = 0.135 * a / np.sqrt(np.mean(a ** 2)); s, e = int(a0 * sr), int(L[1]["start"] * sr) - 1
y[s:e] = 0; y[s:s + len(a)] = np.clip(a, -.95, .95)[:e - s]; sf.write(f"{V}/body.wav", y.astype(np.float32), sr)
L[0].update(text=TEXT, end=round(a0 + len(a) / sr, 3)); json.dump(L, open(f"{V}/body.json", "w"))
print("speed", speed, "len", round(len(a) / sr, 2), "slot", round(slot, 2))
