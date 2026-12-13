import torch, torchaudio as ta, re, time
from chatterbox.tts import ChatterboxTTS
torch.set_num_threads(4); torch.manual_seed(6)
m = ChatterboxTTS.from_pretrained(device="cpu")
lines = [re.sub(r"^\d+\.\s*", "", l).strip() for l in open("../SCRIPT.txt") if re.match(r"^\d+\.", l)]
for i, t in enumerate(lines, 1):
    t0 = time.time()
    ex = 0.75 if i in (3, 6, 8) else 0.6
    w = m.generate(t, audio_prompt_path="ref.wav", exaggeration=ex, cfg_weight=0.4, temperature=0.75)
    ta.save(f"l{i:02d}.wav", w, m.sr); print(i, round(time.time() - t0), "s", flush=True)
print("VOICE_DONE")
