import torch, soundfile as sf, time, re
from qwen_tts import Qwen3TTSModel
torch.set_num_threads(4)
V = "/home/user/shorts/floor13i/voice"
REFTXT = "I took the stairs. Behind me, the lights went out, one floor at a time, like something was following me up."
L = {}
for l in open("/home/user/shorts/floor13i/SCRIPT.txt").read().splitlines():
    m = re.match(r"\s*(\d+)\. (.*)", l)
    if m: L[int(m[1])] = m[2].replace('"', '')
jobs = {f"l{i:02d}": L[i] for i in L if i != 5}
jobs["hook"] = "What if the thing wearing your neighbour's face... only needed one word from you? Your name."
m = Qwen3TTSModel.from_pretrained("Qwen/Qwen3-TTS-12Hz-1.7B-Base", device_map="cpu", dtype=torch.float32)
for k, line in jobs.items():
    t = time.time(); torch.manual_seed(6)
    w, sr = m.generate_voice_clone(text=line, language="English", ref_audio=f"{V}/c2.wav", ref_text=REFTXT, max_new_tokens=300)
    sf.write(f"{V}/qw/{k}.wav", w[0], sr); print(k, round(time.time() - t, 1), len(w[0]) / sr, flush=True)
del m
d = Qwen3TTSModel.from_pretrained("Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign", device_map="cpu", dtype=torch.float32)
torch.manual_seed(7)
w, sr = d.generate_voice_design(text="Sweetheart... what's your name?", instruct="An elderly Nigerian woman in her seventies with a soft British-Nigerian accent. Warm, bright and far too sweet, sing-song and smiling, like a friendly neighbour greeting you, but something is slightly wrong and unnatural about the cheerfulness.", language="English", max_new_tokens=120)
sf.write(f"{V}/qw/l05.wav", w[0], sr); print("l05", len(w[0]) / sr)
print("GEN_DONE")
