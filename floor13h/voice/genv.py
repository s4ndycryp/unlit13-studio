"""Part 7 lines: narrator = Base clone of VALF ref3 (Part 6 narrator); line 9 (the copy) = VoiceDesign, too sweet."""
import torch, soundfile as sf, time, re
from qwen_tts import Qwen3TTSModel
torch.set_num_threads(4)
V = "/home/user/shorts/floor13h/voice"
REFTXT = "Painted over it was Mrs. Okafor's. Behind me, the elevator doors were still open, waiting."
L = {}
for l in open("/home/user/shorts/floor13h/SCRIPT.txt").read().splitlines():
    m = re.match(r"\s*(\d+)\. (.*)", l)
    if m: L[int(m[1])] = m[2]
L[11] = L[11].replace("A: grab", "A... grab").replace("B: hide", "B... hide")
jobs = {f"l{i:02d}": L[i] for i in [1, 2, 3, 4, 5, 6, 8, 10, 11]}
jobs["hook"] = "Floor thirteen doesn't exist... so why is there a door up here with my name on it?"
m = Qwen3TTSModel.from_pretrained("Qwen/Qwen3-TTS-12Hz-1.7B-Base", device_map="cpu", dtype=torch.float32)
for k, line in jobs.items():
    t = time.time(); torch.manual_seed(6)
    w, sr = m.generate_voice_clone(text=line, language="English", ref_audio="/tmp/claude-0/-home-user/13c9564c-8f32-523f-b9d0-418e718be64f/scratchpad/bt/ref3.wav", ref_text=REFTXT, max_new_tokens=260)
    sf.write(f"{V}/qv/{k}.wav", w[0], sr); print(k, round(time.time() - t, 1), len(w[0]) / sr, flush=True)
print("GEN_DONE")
