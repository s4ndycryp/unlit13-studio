import torch, soundfile as sf, time, re
from qwen_tts import Qwen3TTSModel
torch.set_num_threads(6)
V = "/home/user/shorts/hide1/voice"; R = "/home/user/shorts/floor13i/voice/c2.wav"
REFTXT = "I took the stairs. Behind me, the lights went out, one floor at a time, like something was following me up."
L = {}
for l in open("/home/user/shorts/hide1/SCRIPT.txt").read().splitlines():
    m = re.match(r"\s*(\d+)\. (.*)", l)
    if m: L[int(m[1])] = m[2].replace('"', '')
jobs = {f"l{i:02d}": L[i] for i in L if i not in (5, 11, 13)}
jobs["hook"] = "What if you played hide and seek in an abandoned house... and when you counted everyone at the end, there was one extra?"
d = Qwen3TTSModel.from_pretrained("Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign", device_map="cpu", dtype=torch.float32)
KID = "A scared twelve-year-old American boy, whispering urgently in a dark room, voice shaking, quiet and tense."
THING = "A small child's voice, soft, slow and breathy, an eerie sing-song whisper, calm and playful in a deeply unsettling way, like a ghost child in a horror film."
for k, txt, ins, sd in [("l05", L[5], KID, 7), ("l11", L[11], THING, 8), ("l13", L[13], THING, 9)]:
    torch.manual_seed(sd); w, sr = d.generate_voice_design(text=txt, instruct=ins, language="English", max_new_tokens=120)
    sf.write(f"{V}/qw/{k}.wav", w[0], sr); print(k, len(w[0]) / sr, flush=True)
del d
m = Qwen3TTSModel.from_pretrained("Qwen/Qwen3-TTS-12Hz-1.7B-Base", device_map="cpu", dtype=torch.float32)
for k, line in jobs.items():
    t = time.time(); torch.manual_seed(6)
    w, sr = m.generate_voice_clone(text=line, language="English", ref_audio=R, ref_text=REFTXT, max_new_tokens=320)
    sf.write(f"{V}/qw/{k}.wav", w[0], sr); print(k, round(time.time() - t, 1), len(w[0]) / sr, flush=True)
print("GEN_DONE")
