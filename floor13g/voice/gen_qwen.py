"""Part 6 narration with Qwen3-TTS cloned from VALF (Part 5 voice), one line per file."""
import torch, soundfile as sf, time, sys
from qwen_tts import Qwen3TTSModel
torch.set_num_threads(4)
B = "/tmp/claude-0/-home-user/13c9564c-8f32-523f-b9d0-418e718be64f/scratchpad/bt"
REFTXT = "I called my own number... and the phone in the doorman's pocket started ringing."
L = [l.split(". ", 1)[1] for l in open("/home/user/shorts/floor13g/SCRIPT.txt").read().splitlines()[1:11]]
L = [l.replace("A: take", "A... take").replace("B: take", "B... take") for l in L]
m = Qwen3TTSModel.from_pretrained("Qwen/Qwen3-TTS-12Hz-1.7B-Base", device_map="cpu", dtype=torch.float32)
for i, line in enumerate(L, 1):
    t = time.time()
    w, sr = m.generate_voice_clone(text=line, language="English", ref_audio=f"{B}/ref.wav", ref_text=REFTXT)
    sf.write(f"/home/user/shorts/floor13g/voice/qw/l{i:02d}.wav", w[0], sr); print(i, round(time.time() - t, 1), len(w[0]) / sr, flush=True)
print("QW_DONE")
