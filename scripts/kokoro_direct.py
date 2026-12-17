"""Kokoro narration, directed: each phrase is spoken on its own (so the voice can't run sentences together),
with its own speed, then a real pause, and optionally a real breath/gasp from sfxlib under the gap.
Script format, one phrase per line:   speed | pause_after_s | breath(none/in/gasp) | [semitones(ignored) | gain_dB |] text
Write whole connected sentences per line (commas, "...", "?") - one-word lines all get the same falling "full stop" pitch and sound robotic.
Usage: python kokoro_direct.py SCRIPT.txt OUT.wav [voice]   -> OUT.wav (24 kHz mono) + OUT.json (phrase start/end times)"""
import sys, json, os, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import realsfx as rs
M = os.environ.get("KOKORO_DIR", "/tmp/claude-0/-home-user/13c9564c-8f32-523f-b9d0-418e718be64f/scratchpad/kmodel")
src, out = sys.argv[1], sys.argv[2]; voice = sys.argv[3] if len(sys.argv) > 3 else "bm_george"
k = Kokoro(f"{M}/kokoro-v1.0.onnx", f"{M}/voices-v1.0.bin"); SR = 24000
BR = {"in": ("65620", 0.10), "gasp": ("252236", 0.16), "pant": ("446390", 0.07)}
def br(kind):
    key, g = BR[kind]; x = rs.load(key); x = x[::2] if rs.SR == 48000 else x  # 48k -> 24k
    x = x[: int((1.4 if kind == "pant" else 0.9) * SR)]; return g * x / (np.abs(x).max() + 1e-9)
def trim(a, thr=0.01):
    i = np.flatnonzero(np.abs(a) > thr); return a[max(0, i[0] - 240): i[-1] + 480] if len(i) else a
parts, times, t = [], [], 0.25
parts.append(np.zeros(int(0.25 * SR)))
for line in open(src):
    if not line.strip() or line.startswith("#"): continue
    f = [x.strip() for x in line.split("|")]
    sp, pa, b, text = f[0], f[1], f[2], f[-1]; st, gdb = (float(f[3]), float(f[4])) if len(f) >= 6 else (0.0, 0.0)
    if b != "none":  # the breath goes before the phrase it belongs to
        x = br(b); parts.append(x); t += len(x) / SR
    vil = text.startswith("D:"); text = text[2:].strip() if vil else text; vv = os.environ.get("VILLAIN", "am_onyx") if vil else voice
    a, _ = k.create(text, voice=vv, speed=float(sp), lang="en-gb" if vv[0] == "b" else "en-us"); a = trim(a)
    if vil:  # the villain: a different, slower voice in a big cold space (echoes, no pitch shift)
        e = np.zeros(len(a) + int(0.9 * SR)); e[:len(a)] += a
        for d, g in [(0.11, 0.45), (0.23, 0.3), (0.41, 0.18), (0.67, 0.1)]: e[int(d * SR):int(d * SR) + len(a)] += g * a
        a = e
    # no pitch shifting: it made the voice sound robotic / villain-like (user, 17 Dec). Panic = pace, pauses, breaths, volume.
    a = 0.12 * 10 ** (gdb / 20) * a / (np.sqrt(np.mean(a ** 2)) + 1e-9)  # even loudness (RMS), then per-line energy
    times.append({"text": text, "start": round(t, 3), "end": round(t + len(a) / SR, 3)})
    parts.append(a); t += len(a) / SR
    parts.append(np.zeros(int(float(pa) * SR))); t += float(pa)
y = np.concatenate(parts); y *= 0.95 / max(0.95, np.abs(y).max())  # one gain for the whole read, never clipped
sf.write(out, y.astype(np.float32), SR)
json.dump(times, open(out[:-4] + ".json", "w"), indent=0); print(out, round(len(y) / SR, 2), "s,", len(times), "phrases")
