import torch, soundfile as sf, re
from qwen_tts import Qwen3TTSModel
torch.set_num_threads(4)
V = "/home/user/shorts/mom1/voice"; R = "/home/user/shorts/floor13i/voice/c2.wav"
REFTXT = "I took the stairs. Behind me, the lights went out, one floor at a time, like something was following me up."
L = {}
for l in open("/home/user/shorts/mom1/SCRIPT.txt").read().splitlines():
    m = re.match(r"\s*(\d+)\. (.*)", l)
    if m: L[int(m[1])] = m[2]
L.pop(5); L.pop(11)
L[13] = "Mom stood in the doorway, shaking. She whispered,"
L[14] = "And the voice outside said,"
jobs = {f"l{i:02d}": L[i] for i in L}
jobs["hook"] = "If your mom knocks tonight... do NOT let her in."
d = Qwen3TTSModel.from_pretrained("Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign", device_map="cpu", dtype=torch.float32)
DOOR = "A warm, sweet, gentle American mother in her late thirties talking through a closed front door to her child, friendly and pleading, slightly too calm. Natural human speech."
DOOR2 = "A sweet American mother in her late thirties, speaking slowly and softly, suspicious and quietly menacing, still smiling. Natural human speech."
REAL = "A terrified American mother in her late thirties, speaking very quietly and shakily so no one outside hears, low voice, voiced, not a whisper. Natural human speech."
for k, txt, ins, sd in [("d05", "Sweetie, it's Mom. I locked myself out. Let me in, it's freezing.", DOOR, 5), ("d05b", "Sweetie, it's Mom. I locked myself out. Let me in, it's freezing.", DOOR, 9),
                        ("d11", "Sweetie... who are you texting?", DOOR2, 5), ("d11b", "Sweetie... who are you texting?", DOOR2, 9),
                        ("r13", "I heard it too.", REAL, 5), ("r13b", "I heard it too.", REAL, 9),
                        ("d14", "Don't listen to her. That's not me.", DOOR2, 5), ("d14b", "Don't listen to her. That's not me.", DOOR, 9)]:
    torch.manual_seed(sd); w, sr = d.generate_voice_design(text=txt, instruct=ins, language="English", max_new_tokens=240)
    sf.write(f"{V}/qw/{k}.wav", w[0], sr); print(k, round(len(w[0]) / sr, 2), flush=True)
del d
m = Qwen3TTSModel.from_pretrained("Qwen/Qwen3-TTS-12Hz-1.7B-Base", device_map="cpu", dtype=torch.float32)
for k, line in jobs.items():
    torch.manual_seed(6)
    w, sr = m.generate_voice_clone(text=line, language="English", ref_audio=R, ref_text=REFTXT, max_new_tokens=360)
    sf.write(f"{V}/qw/{k}.wav", w[0], sr); print(k, round(len(w[0]) / sr, 2), flush=True)
print("GEN_DONE")
