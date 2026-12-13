import torch, soundfile as sf
from qwen_tts import Qwen3TTSModel
torch.set_num_threads(4)
d = Qwen3TTSModel.from_pretrained("Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign", device_map="cpu", dtype=torch.float32)
P = {"a": "A woman in her forties speaking softly and slowly in a low, smooth, warm voice, almost tender, very close to the listener. Calm and polite. Natural human speech, not whispering.",
     "b": "A soft, quiet, slightly hoarse female voice, speaking slowly and gently with a faint smile, intimate and calm, like a mother soothing a child at night. Natural, clear words.",
     "c": "An elderly woman with a thin, dry, quiet voice, speaking very slowly and kindly, a gentle breathy tone, clear pronunciation."}
for k, ins in P.items():
    for sd in (3, 7):
        torch.manual_seed(sd); w, sr = d.generate_voice_design(text="Thank you.", instruct=ins, language="English", max_new_tokens=90)
        sf.write(f"ty/{k}{sd}.wav", w[0], sr); print(k, sd, round(len(w[0]) / sr, 2), flush=True)
