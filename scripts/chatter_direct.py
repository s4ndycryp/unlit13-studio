"""Free local narrator (24 Dec): Chatterbox copying the user's chosen panicked George takes. Fallback whenever the Higgs quota is used up.
Usage: chatter venv python chatter_direct.py <proj> [seeds]  -> <proj>/voice/cb/<line>_<seed>.wav (24 kHz). Pick + fit with scripts/voice_fit.py."""
import sys, os, re, glob, numpy as np, soundfile as sf, torch
from chatterbox.tts import ChatterboxTTS
torch.set_num_threads(3); proj, seeds = sys.argv[1], int(sys.argv[2]) if len(sys.argv) > 2 else 3
out = f"{proj}/voice/cb"; os.makedirs(out, exist_ok=True); ref = "brand/george_panic_ref.wav"
if not os.path.exists(ref):
    x = []
    for f in sorted(glob.glob("voice_test/higgs_cache/*.wav"), key=lambda f: -os.path.getsize(f))[:3]:
        a, sr = sf.read(f); a = a if a.ndim == 1 else a.mean(1); x += [.12 * a / np.sqrt(np.mean(a ** 2)), np.zeros(int(.2 * sr))]
    sf.write(ref, np.clip(np.concatenate(x), -1, 1), sr)
m = ChatterboxTTS.from_pretrained(device="cpu"); m.prepare_conditionals(ref, exaggeration=.6)
L = [l.split("|")[-1].strip() for l in open(f"{proj}/voice/lines.txt") if l.strip() and not l.startswith("#")]
for s in range(1, seeds + 1):
    for i, t in enumerate(L):
        f = f"{out}/{i:02d}_{s}.wav"
        if os.path.exists(f): continue
        torch.manual_seed(100 * s + i); w = m.generate(t.replace('"', "").replace("...", ","), exaggeration=.6, cfg_weight=.4, temperature=.75)
        sf.write(f, w.squeeze(0).numpy(), m.sr); print(f, round(w.shape[-1] / m.sr, 2), flush=True)
