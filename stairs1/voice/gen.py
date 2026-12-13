import torch, soundfile as sf, re, os
from qwen_tts import Qwen3TTSModel
torch.set_num_threads(4)
V = "/home/user/shorts/stairs1/voice"; R = "/home/user/shorts/floor13i/voice/c2.wav"
REFTXT = "I took the stairs. Behind me, the lights went out, one floor at a time, like something was following me up."
jobs = {}
for l in open("/home/user/shorts/stairs1/SCRIPT.txt").read().splitlines():
    m = re.match(r"\s*(\d+)\. (?:[PD]: )?(.*)", l)
    if m: jobs[f"l{int(m[1]):02d}"] = m[2]
jobs["hook"] = "You know every step in your house. So who built the one going down?"
m = Qwen3TTSModel.from_pretrained("Qwen/Qwen3-TTS-12Hz-1.7B-Base", device_map="cpu", dtype=torch.float32)
for k, line in jobs.items():
    for sd in (6,):
        if os.path.exists(f"{V}/qw/{k}_{sd}.wav"): continue
        torch.manual_seed(sd)
        w, sr = m.generate_voice_clone(text=line, language="English", ref_audio=R, ref_text=REFTXT, max_new_tokens=360)
        sf.write(f"{V}/qw/{k}_{sd}.wav", w[0], sr); print(k, sd, round(len(w[0]) / sr, 2), flush=True)
print("GEN_DONE")
