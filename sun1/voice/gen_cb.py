# Narrator (from 15 Dec): Chatterbox, deep male reference, emotion from the model (no whisper / pitch effects). p = panicked lines.
import re, os, sys, torch, soundfile as sf
from chatterbox.tts import ChatterboxTTS
torch.set_num_threads(2)
P = os.path.dirname(os.path.abspath(__file__)); R = f"{P}/ref_deep.wav"; os.makedirs(f"{P}/qw", exist_ok=True)
PANIC = {"hook", "l01", "l04", "l05", "l07", "l08", "l14", "l15"}
jobs = {}
for l in open(f"{P}/../SCRIPT.txt").read().splitlines():
    m = re.match(r"\s*(\d+)\. (?:[PD]: )?(.*)", l)
    if m: jobs[f"l{int(m[1]):02d}"] = m[2]
    if l.startswith("HOOK: "): jobs["hook"] = l[6:]
ONLY = sys.argv[1:]
m = ChatterboxTTS.from_pretrained(device="cpu")
for k, line in jobs.items():
    if ONLY and k not in ONLY: continue
    torch.manual_seed(int(os.environ.get("SEED", 6)))
    w = m.generate(line.replace("3:12 AM", "Three twelve A.M.").replace("12:41 PM", "Twelve forty-one P.M.").replace("12:04 AM", "Twelve oh four A.M.").replace("12:47 PM", "Twelve forty-seven P.M.").replace("12:49 PM", "Twelve forty-nine P.M."), audio_prompt_path=R, exaggeration=0.85 if k in PANIC else 0.6, cfg_weight=0.4 if k in PANIC else 0.5)
    sf.write(f"{P}/qw/{k}_6.wav", w.squeeze(0).numpy(), m.sr); print(k, round(w.shape[-1] / m.sr, 2), flush=True)
print("GEN_DONE")
