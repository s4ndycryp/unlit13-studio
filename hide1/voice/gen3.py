import torch, soundfile as sf
from qwen_tts import Qwen3TTSModel
torch.set_num_threads(4)
d = Qwen3TTSModel.from_pretrained("Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign", device_map="cpu", dtype=torch.float32)
THING = "A small child's voice, soft, slow and breathy, an eerie sing-song whisper, calm and playful in a deeply unsettling way, like a ghost child in a horror film."
for sd in (9, 12):
    torch.manual_seed(sd); w, sr = d.generate_voice_design(text="Three...", instruct=THING, language="English", max_new_tokens=60)
    sf.write(f"qw/three_{sd}.wav", w[0], sr); print(sd, len(w[0]) / sr, flush=True)
print("GEN_DONE")
