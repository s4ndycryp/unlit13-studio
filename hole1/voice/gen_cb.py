import re, os, torch, soundfile as sf
from chatterbox.tts import ChatterboxTTS
torch.set_num_threads(4)
V = "/home/user/shorts/hole1/voice"; R = "/home/user/shorts/floor13i/voice/c2.wav"; os.makedirs(f"{V}/qw", exist_ok=True)
jobs = {}
for l in open("/home/user/shorts/hole1/SCRIPT.txt").read().splitlines():
    m = re.match(r"\s*(\d+)\. (?:[PD]: )?(.*)", l)
    if m: jobs[f"l{int(m[1]):02d}"] = m[2]
    if l.startswith("HOOK: "): jobs["hook"] = l[6:]
m = ChatterboxTTS.from_pretrained(device="cpu")
for k, line in jobs.items():
    torch.manual_seed(6); ex = 0.8 if k == "l13" else 0.6
    w = m.generate(line, audio_prompt_path=R, exaggeration=ex, cfg_weight=0.4)
    sf.write(f"{V}/qw/{k}_6.wav", w.squeeze(0).numpy(), m.sr); print(k, round(w.shape[-1] / m.sr, 2), flush=True)
print("GEN_DONE")
