import torch, soundfile as sf, time, re
from qwen_tts import Qwen3TTSModel
torch.set_num_threads(4)
V = "/home/user/shorts/call1/voice"; R = "/home/user/shorts/floor13i/voice/c2.wav"
REFTXT = "I took the stairs. Behind me, the lights went out, one floor at a time, like something was following me up."
L = {}
for l in open("/home/user/shorts/call1/SCRIPT.txt").read().splitlines():
    m = re.match(r"\s*(\d+)\. (.*)", l)
    if m: L[int(m[1])] = m[2].replace('"', '')
jobs = {f"l{i:02d}": L[i] for i in L if i != 9}
jobs["hook"] = "What if your own number called you... and it was you, begging you not to go home?"
m = Qwen3TTSModel.from_pretrained("Qwen/Qwen3-TTS-12Hz-1.7B-Base", device_map="cpu", dtype=torch.float32)
for k, line in jobs.items():
    t = time.time(); torch.manual_seed(6)
    w, sr = m.generate_voice_clone(text=line, language="English", ref_audio=R, ref_text=REFTXT, max_new_tokens=300)
    sf.write(f"{V}/qw/{k}.wav", w[0], sr); print(k, round(time.time() - t, 1), len(w[0]) / sr, flush=True)
del m
d = Qwen3TTSModel.from_pretrained("Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign", device_map="cpu", dtype=torch.float32)
torch.manual_seed(7)
w, sr = d.generate_voice_design(text="Danny? I thought you were upstairs.", instruct="An American mother in her forties, warm, a little tired after work, gently puzzled and frowning, natural conversational tone.", language="English", max_new_tokens=120)
sf.write(f"{V}/qw/l09.wav", w[0], sr); print("l09", len(w[0]) / sr, flush=True)
torch.manual_seed(8)
w, sr = d.generate_voice_design(text=L[3], instruct="A young adult American male with a deep voice, terrified and out of breath, panicked, talking fast and desperate in a strained half-whisper, as if hiding and running at the same time.", language="English", max_new_tokens=160)
sf.write(f"{V}/qw/l03p.wav", w[0], sr); print("l03p", len(w[0]) / sr)
print("GEN_DONE")
