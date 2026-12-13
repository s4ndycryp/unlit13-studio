"""Part 6 in the new original unlit13 narrator (voice A, designed with Qwen3 VoiceDesign; ref voice_design/unlit13_narrator_ref.wav)."""
import torch, soundfile as sf, time
from qwen_tts import Qwen3TTSModel
torch.set_num_threads(4)
B = "/tmp/claude-0/-home-user/13c9564c-8f32-523f-b9d0-418e718be64f/scratchpad/bt"
REFTXT = "The doorman had my face. So I ran. Past the laundry. Past the bus stop. Around the corner."
L = [l.split(". ", 1)[1] for l in open("/home/user/shorts/floor13g/SCRIPT.txt").read().splitlines()[1:11]]
L = [l.replace("A: take", "A... take").replace("B: take", "B... take") for l in L]
jobs = {f"l{i:02d}": l for i, l in enumerate(L, 1)}
jobs["hook"] = "That's my face... on the missing poster. And I'm standing right here."
m = Qwen3TTSModel.from_pretrained("Qwen/Qwen3-TTS-12Hz-1.7B-Base", device_map="cpu", dtype=torch.float32)
for k, line in jobs.items():
    t = time.time(); torch.manual_seed(6)
    w, sr = m.generate_voice_clone(text=line, language="English", ref_audio="/home/user/shorts/voice_design/unlit13_narrator_ref.wav", ref_text=REFTXT, max_new_tokens=240)
    sf.write(f"/home/user/shorts/floor13g/voice/qw3/{k}.wav", w[0], sr); print(k, round(time.time() - t, 1), len(w[0]) / sr, flush=True)
print("QW_DONE")
