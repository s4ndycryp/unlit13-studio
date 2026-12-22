"""Narrator: Higgs Audio v2 (free HF demo), panicked, copying George (brand/george_ref.wav). Chosen by the user 22 Dec 2026.
Usage: python higgs_direct.py SCRIPT.txt OUT.wav  -> OUT.wav (24 kHz) + OUT.json. Script lines: speed | pause_s | breath | text (speed/breath ignored).
The HF token is a network secret for the space host (the proxy injects it); the value below is a dummy.
Each line is cached, so a run that hits the daily free GPU quota resumes where it stopped."""
import sys, os, json, hashlib, numpy as np, soundfile as sf
from gradio_client import Client, handle_file
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
REF, CACHE, SR = f"{ROOT}/brand/george_ref.wav", f"{ROOT}/voice_test/higgs_cache", 24000
REF_TEXT = "Eleven fifty PM, my flat in Leeds. I'm brushing my teeth when my shadow on the wall lifts its hand, and waves. I didn't move at all."
SP = "Generate audio following instruction.\n\n<|scene_desc_start|>\nThe speaker is terrified and panicking, breathing fast and shaky, whispering urgently, gasping between sentences, voice trembling.\n<|scene_desc_end|>"
src, out = sys.argv[1], sys.argv[2]; os.makedirs(CACHE, exist_ok=True); c = None
parts, times, t = [np.zeros(int(.25 * SR))], [], .25
for line in open(src):
    if not line.strip() or line.startswith("#"): continue
    f = [x.strip() for x in line.split("|")]; pause, text = float(f[1]), f[-1]
    hit = f"{CACHE}/{hashlib.sha1((SP + text).encode()).hexdigest()[:16]}.wav"
    if not os.path.exists(hit):
        c = c or Client("smola/higgs_audio_v2", headers={"Authorization": "Bearer hf_dummy"}, verbose=False)
        r = c.predict(text=text, voice_preset="EMPTY", reference_audio=handle_file(REF), reference_text=REF_TEXT,
                      system_prompt=SP, temperature=0.8, api_name="/generate_speech")
        a, sr = sf.read(r[1]); assert sr == SR, sr; sf.write(hit, a, SR)
    a, _ = sf.read(hit); a = a if a.ndim == 1 else a.mean(1)
    i = np.flatnonzero(np.abs(a) > .01); a = a[max(0, i[0] - 240): i[-1] + 480]
    a = 0.12 * a / (np.sqrt(np.mean(a ** 2)) + 1e-9)
    times.append({"text": text, "start": round(t, 3), "end": round(t + len(a) / SR, 3)})
    parts += [a, np.zeros(int(pause * SR))]; t += len(a) / SR + pause
y = np.concatenate(parts); y *= .95 / max(.95, np.abs(y).max())
sf.write(out, y.astype(np.float32), SR); json.dump(times, open(out[:-4] + ".json", "w"), indent=0)
print(out, round(len(y) / SR, 2), "s,", len(times), "phrases")
