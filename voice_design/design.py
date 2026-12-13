"""Design an original unlit13 narrator voice from a text description (Qwen3-TTS VoiceDesign, free, local)."""
import torch, soundfile as sf, time
from qwen_tts import Qwen3TTSModel
torch.set_num_threads(4)
LINE = "The doorman had my face. So I ran. Past the laundry. Past the bus stop. Around the corner... and there was my building. Same door. Same doorman. Waiting."
V = {
 "A_tense": "A young man in his early twenties with a clear, natural American voice. Speaking at full normal volume, never whispering. Tense and slightly breathless, like he is telling a friend something terrifying that just happened to him. Grounded, real, conversational, not theatrical.",
 "B_deep": "A man in his late twenties with a warm, slightly deep American voice. Full speaking voice, not whispering. Calm but uneasy storytelling tone, like a late-night horror story narrator who believes every word. Steady pace, clear diction, natural pauses.",
 "C_raw": "A young American man around twenty with a slightly raspy, expressive voice. Loud and clear, never whispering. Urgent and scared, speaking quickly with real emotion, like he is recording a voice message while running. Natural and human.",
}
m = Qwen3TTSModel.from_pretrained("Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign", device_map="cpu", dtype=torch.float32)
for k, d in V.items():
    t = time.time(); torch.manual_seed(7)
    w, sr = m.generate_voice_design(text=LINE, instruct=d, language="English", max_new_tokens=260)
    sf.write(f"/home/user/shorts/voice_design/{k}.wav", w[0], sr); print(k, round(time.time() - t), len(w[0]) / sr, flush=True)
print("VD_DONE")
