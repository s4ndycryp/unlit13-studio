import soundfile as sf, numpy as np, sys
from kokoro_onnx import Kokoro
k = Kokoro("kmodel/kokoro-v1.0.onnx", "kmodel/voices-v1.0.bin")
T = "There's a man at my window. He hasn't blinked in six hours. 3:12 AM. My bedroom. The man from next door is standing outside my window. He's been there since nine. Just staring in."
for v in sys.argv[1:]:
    a, sr = k.create(T, voice=v, speed=0.95, lang="en-us" if v[0] == "a" else "en-gb")
    sf.write(f"/home/user/shorts/voice_test/kokoro_{v}.wav", a, sr); print(v, round(len(a) / sr, 1), "s")
