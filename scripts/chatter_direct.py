"""Free local narrator (24 Dec): Chatterbox copying the user's chosen panicked George takes. Fallback whenever the Higgs quota is used up.
Usage: chatter venv python chatter_direct.py <proj>:<seed>[:line,line] ...  -> <proj>/voice/cb/<line>_<seed>.wav (24 kHz). Pick + fit with scripts/voice_fit.py."""
import sys, os, re, glob, numpy as np, soundfile as sf, torch
from chatterbox.tts import ChatterboxTTS
torch.set_num_threads(int(os.environ.get("THREADS", 3))); ref = "brand/george_panic_ref.wav"
if not os.path.exists(ref):
    x = []
    for f in sorted(glob.glob("voice_test/higgs_cache/*.wav"), key=lambda f: -os.path.getsize(f))[:3]:
        a, sr = sf.read(f); a = a if a.ndim == 1 else a.mean(1); x += [.12 * a / np.sqrt(np.mean(a ** 2)), np.zeros(int(.2 * sr))]
    sf.write(ref, np.clip(np.concatenate(x), -1, 1), sr)
m = ChatterboxTTS.from_pretrained(device="cpu"); m.prepare_conditionals(ref, exaggeration=.6)
for job in sys.argv[1:]:
    proj, s, *only = job.split(":"); s = int(s); only = {int(n) for n in only[0].split(",")} if only else None; out = f"{proj}/voice/cb"; os.makedirs(out, exist_ok=True)
    L = [re.sub(r"\[[\d.]+\]\s*", "", l.split("|")[-1]).strip() for l in open(f"{proj}/voice/lines.txt") if l.strip() and not l.startswith("#")]
    for i, t in enumerate(L):
        f = f"{out}/{i:02d}_{s}.wav"
        if os.path.exists(f) or (only and i not in only): continue
        torch.manual_seed(100 * s + i); w = m.generate(t.replace('"', "").replace("...", ","), exaggeration=.6, cfg_weight=.4, temperature=.75)
        sf.write(f, w.squeeze(0).numpy(), m.sr); print(f, round(w.shape[-1] / m.sr, 2), flush=True)
