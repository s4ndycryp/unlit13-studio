"""Re-voice lines 1, 5, 8 (story clarity) + the new cold-open line, same Qwen3 clone as gen_qwen.py."""
import torch, soundfile as sf, time
from qwen_tts import Qwen3TTSModel
torch.set_num_threads(4)
B = "/tmp/claude-0/-home-user/13c9564c-8f32-523f-b9d0-418e718be64f/scratchpad/bt"
REFTXT = "I called my own number... and the phone in the doorman's pocket started ringing."
L = [l.split(". ", 1)[1] for l in open("/home/user/shorts/floor13g/SCRIPT.txt").read().splitlines()[1:11]]
jobs = {"l01": L[0]}
m = Qwen3TTSModel.from_pretrained("Qwen/Qwen3-TTS-12Hz-1.7B-Base", device_map="cpu", dtype=torch.float32)
for k, line in jobs.items():
    torch.manual_seed(6); w, sr = m.generate_voice_clone(text=line, language="English", ref_audio=f"{B}/ref.wav", ref_text=REFTXT, max_new_tokens=200)
    sf.write(f"/home/user/shorts/floor13g/voice/qw/{k}.wav", w[0], sr); print(k, len(w[0]) / sr, flush=True)
print("QW_DONE")
