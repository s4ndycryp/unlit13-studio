import torch, soundfile as sf
from qwen_tts import Qwen3TTSModel
torch.set_num_threads(4)
B = "/tmp/claude-0/-home-user/13c9564c-8f32-523f-b9d0-418e718be64f/scratchpad/bt"
m = Qwen3TTSModel.from_pretrained("Qwen/Qwen3-TTS-12Hz-1.7B-Base", device_map="cpu", dtype=torch.float32)
w, sr = m.generate_voice_clone(text="Floor thirteen. Every door was open. And at the end of the hall... Mrs. Okafor was smiling at me.",
    language="English", ref_audio=f"{B}/ref.wav", ref_text="I called my own number... and the phone in the doorman's pocket started ringing.")
sf.write("raw.wav", w[0], sr); print(len(w[0]) / sr)
