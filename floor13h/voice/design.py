"""Part 7 voices, designed (Qwen3 VoiceDesign): narrator = voice A but deeper (2 takes), Mrs. Okafor (real)."""
import torch, soundfile as sf, time
from qwen_tts import Qwen3TTSModel
torch.set_num_threads(4)
NL = "Ten. Eleven. Twelve. Behind me, the lights went out one floor at a time, like something was following me up."
A = "A young man in his early twenties with a clear, natural American voice. Speaking at full normal volume, never whispering. Tense and slightly breathless, like he is telling a friend something terrifying that just happened to him. Grounded, real, conversational, not theatrical."
J = {
 "narr_deep1": (NL, A.replace("clear, natural American voice", "deep, low-pitched, clear, natural American voice with a rich baritone chest resonance")),
 "narr_deep2": (NL, A.replace("A young man in his early twenties with a clear, natural American voice", "A man in his mid twenties with a noticeably deep, low baritone, clear and natural American voice")),
 "okafor": ("It wears our faces. It wants yours. Whatever happens... don't tell it your name.", "An elderly Nigerian woman in her seventies with a soft British-Nigerian accent. Frail, hoarse and exhausted, as if she has not spoken in years. Speaking low and urgent, close and serious, a desperate warning, voice trembling slightly. Not whispering, but quiet and intense."),
}
m = Qwen3TTSModel.from_pretrained("Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign", device_map="cpu", dtype=torch.float32)
for k, (line, d) in J.items():
    t = time.time(); torch.manual_seed(7)
    w, sr = m.generate_voice_design(text=line, instruct=d, language="English", max_new_tokens=260)
    sf.write(f"/home/user/shorts/floor13h/voice/{k}.wav", w[0], sr); print(k, round(time.time() - t), len(w[0]) / sr, flush=True)
print("VD_DONE")
