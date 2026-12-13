import torch, soundfile as sf, time, re
from qwen_tts import Qwen3TTSModel
torch.set_num_threads(4)
V = "/home/user/shorts/fart1/voice"; R = "/home/user/shorts/floor13i/voice/c2.wav"
REFTXT = "I took the stairs. Behind me, the lights went out, one floor at a time, like something was following me up."
L = {}
for l in open("/home/user/shorts/fart1/SCRIPT.txt").read().splitlines():
    m = re.match(r"\s*(\d+)\. (.*)", l)
    if m: L[int(m[1])] = m[2]
L[15] = "A woman climbed onto her chair and screamed,"
L[19] = "He just smiled, took a deep breath, and said,"
jobs = {f"l{i:02d}": L[i] for i in L}
jobs["hook"] = "What if everyone in this room... couldn't stop farting?"
d = Qwen3TTSModel.from_pretrained("Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign", device_map="cpu", dtype=torch.float32)
WOMAN = "A furious, desperate middle-aged woman shouting at the top of her lungs at a crowd, voice cracking, completely fed up. Natural human shouting."
MAN = "A calm, cheerful, slightly smug office man in his thirties, speaking casually and pleased with himself, a little nasal. Natural human speech."
for k, txt, ins in [("w15", "Everybody, STOP!", WOMAN), ("w15b", "Everybody... STOP!", WOMAN), ("m19", "Same time tomorrow?", MAN), ("m19b", "Same time... tomorrow?", MAN)]:
    torch.manual_seed(5); w, sr = d.generate_voice_design(text=txt, instruct=ins, language="English", max_new_tokens=120)
    sf.write(f"{V}/qw/{k}.wav", w[0], sr); print(k, round(len(w[0]) / sr, 2), flush=True)
del d
m = Qwen3TTSModel.from_pretrained("Qwen/Qwen3-TTS-12Hz-1.7B-Base", device_map="cpu", dtype=torch.float32)
for k, line in jobs.items():
    t = time.time(); torch.manual_seed(6)
    w, sr = m.generate_voice_clone(text=line, language="English", ref_audio=R, ref_text=REFTXT, max_new_tokens=360)
    sf.write(f"{V}/qw/{k}.wav", w[0], sr); print(k, round(time.time() - t, 1), round(len(w[0]) / sr, 2), flush=True)
print("GEN_DONE")
