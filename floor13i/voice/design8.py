"""Design 3 original narrator candidates (no real person cloned)."""
import torch, soundfile as sf
from qwen_tts import Qwen3TTSModel
torch.set_num_threads(4)
d = Qwen3TTSModel.from_pretrained("Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign", device_map="cpu", dtype=torch.float32)
LINE = "I took the stairs. Behind me, the lights went out, one floor at a time, like something was following me up."
INS = {
 "c1": "A young American man in his early twenties telling a scary story to a friend late at night. Deep, slightly raspy, warm voice, close to the microphone, natural and conversational, tense and suspenseful but never whispering. Clear, steady pace.",
 "c2": "A cinematic movie-trailer storyteller, young adult American male, rich deep baritone with a little grit, dramatic and gripping, full voiced, measured pacing with tension, like a horror audiobook narrator.",
 "c3": "A twenty-something American guy narrating a true creepy experience on a podcast, medium-deep voice, crisp and clear, a bit breathless and nervous, full voice, believable and natural, not theatrical.",
}
for k, ins in INS.items():
    torch.manual_seed(11)
    w, sr = d.generate_voice_design(text=LINE, instruct=ins, language="English", max_new_tokens=260)
    sf.write(f"{k}.wav", w[0], sr); print(k, len(w[0]) / sr, flush=True)
print("DESIGN_DONE")
