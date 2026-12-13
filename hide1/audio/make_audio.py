"""Hide and Seek, part 1. NO bells/dings anywhere (user asked): synthesized score + SFX, ducked under the narration.
Everything is generated here (numpy only): no samples. Event times come from voice/words.json (seconds)."""
import json, wave, sys
import numpy as np

SR = 48000
LS = json.load(open(__import__("os").path.dirname(__import__("os").path.abspath(__file__)) + "/../voice/starts.json"))["line_starts"]
TOTALF = json.load(open(__import__("os").path.dirname(__import__("os").path.abspath(__file__)) + "/../voice/starts.json"))["total_frames"]
DUR = TOTALF / 30

N = int(DUR * SR)
rng = np.random.default_rng(13)
t_all = np.arange(N) / SR
HERE = sys.argv[1] if len(sys.argv) > 1 else "."

def read_wav(p):
    with wave.open(p) as w:
        x = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32) / 32768
        if w.getnchannels() == 2: x = x.reshape(-1, 2).mean(1)
    return x
def write_wav(p, x):
    x = np.clip(x, -1, 1)
    with wave.open(p, "wb") as w:
        w.setnchannels(2 if x.ndim == 2 else 1); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((x * 32767).astype(np.int16).tobytes())
def seg(t0, t1): return slice(int(t0 * SR), min(N, int(t1 * SR)))
def env_ad(n, a=0.01, r=0.3):
    t = np.arange(n) / SR
    return np.minimum(1, t / max(a, 1e-4)) * np.exp(-t / r)
def fade(n, fi=0.5, fo=0.5):
    e = np.ones(n); ki, ko = int(fi * SR), int(fo * SR)
    if ki: e[:ki] = np.linspace(0, 1, ki)
    if ko: e[-ko:] *= np.linspace(1, 0, ko)
    return e
def lp(x, fc):  # one-pole low-pass
    a = np.exp(-2 * np.pi * fc / SR); y = np.empty_like(x); s = 0.0
    for i in range(len(x)): s = (1 - a) * x[i] + a * s; y[i] = s
    return y
def lp_fast(x, fc, passes=2):
    k = max(1, int(SR / fc / 2.5))
    for _ in range(passes):
        c = np.cumsum(np.concatenate([np.zeros(k // 2 + 1), x, np.zeros(k)]))
        x = (c[k:k + len(x)] - c[:len(x)]) / k
    return x
def hp_fast(x, fc): return x - lp_fast(x, fc)
def add(buf, t0, x, g=1.0):
    i = int(t0 * SR); j = min(N, i + len(x))
    if j > i: buf[i:j] += g * x[: j - i]
def noise(n): return rng.standard_normal(n).astype(np.float64)

music = np.zeros(N); sfx = np.zeros(N)


def ls(i, d=0.0): return LS[i - 1] + d
def thump(g=1.0):
    n = int(0.22 * SR); t = np.arange(n) / SR
    return g * np.sin(2 * np.pi * (55 - 25 * t / 0.22) * t) * env_ad(n, 0.004, 0.06)
def boom(g=1.0, d=2.4):  # sub drop + noise burst (no pitched ring: nothing that sounds like a bell)
    n = int(d * SR); t = np.arange(n) / SR
    sub = np.sin(2 * np.pi * (48 * np.exp(-t * 0.6)) * t) * env_ad(n, 0.005, 0.9)
    scr = lp_fast(hp_fast(noise(n), 300), 2500) * env_ad(n, 0.01, 0.3) * 0.3
    return g * (sub + scr)
def thunk(g=1.0):
    n = int(0.3 * SR); t = np.arange(n) / SR
    return g * (np.sin(2 * np.pi * 70 * t) * env_ad(n, 0.002, 0.07) + lp_fast(noise(n), 1500) * env_ad(n, 0.001, 0.02))
def whoosh(d=0.45, g=1.0):
    n = int(d * SR); tt = np.arange(n) / SR
    return g * hp_fast(lp_fast(noise(n), 3000), 300) * np.sin(np.pi * tt / d) ** 2
def step(g):
    n = int(0.14 * SR); tt = np.arange(n) / SR
    return g * (lp_fast(noise(n), 2200) * env_ad(n, 0.001, 0.025) + np.sin(2 * np.pi * 85 * tt) * env_ad(n, 0.002, 0.04) * 0.9)
import os
OUT = ls(12, 0.3)           # torches die
SIX, FACE, TURN = ls(6, 3.37), ls(9, 1.75), ls(11)
SILENT = ls(2, 4.0)          # "...went silent."
END = DUR
HITS = [(0.02, 1.0), (SIX, 1.5), (FACE, 1.6), (TURN, 1.7), (OUT, 1.2)]
# ---------------- score ----------------
drone = (np.sin(2 * np.pi * 49 * t_all) + 0.7 * np.sin(2 * np.pi * 49.35 * t_all) + 0.5 * np.sin(2 * np.pi * 69.3 * t_all + 1) + 0.3 * np.sin(2 * np.pi * 104 * t_all))
drone *= 0.55 + 0.45 * np.sin(2 * np.pi * 0.09 * t_all) ** 2
kx, ky = [0.0], [0.8]
for t0, _ in HITS[1:]: kx += [t0 - 0.6, t0 - 0.45, t0]; ky += [1.0, 0.05, 1.0]
dk = np.interp(t_all, kx + [END], ky + [1.0])
# the house goes silent: everything drops out for a beat after "silent", then creeps back
sil = np.interp(t_all, [0, SILENT - 0.1, SILENT + 0.1, SILENT + 1.6, SILENT + 4.0, END], [1, 1, 0.02, 0.02, 1, 1])
build = np.interp(t_all, [0, ls(5), SIX, FACE, END], [0.7, 0.8, 1.1, 1.3, 1.3])
music += 0.17 * drone * dk * sil * build
pad = hp_fast(lp_fast(noise(N), 2600), 900) * 0.25
music += 0.07 * pad * dk * sil * np.interp(t_all, [0, OUT, OUT + 0.5, END], [1, 1, 0.3, 0.3])
# dissonant high cluster creeping in from "count again" to the face
n = int((FACE - ls(5)) * SR); tt = np.arange(n) / SR
cl = sum(np.sin(2 * np.pi * f * tt) for f in (1244.5, 1318.5, 1396.9)) / 3
add(music, ls(5), 0.05 * cl * (tt / tt[-1]) ** 2)
# heartbeat: from "count again" to the end, speeding up (0.9 s -> 0.5 s)
bt = ls(5, 0.3)
while bt < END - 0.4:
    if not (OUT < bt < OUT + 0.6):
        k = np.clip((bt - ls(5)) / (END - ls(5)), 0, 1); add(music, bt, thump(0.6 + 0.4 * k)); add(music, bt + 0.22, thump(0.38 + 0.3 * k))
    bt += 0.9 - 0.4 * np.clip((bt - ls(5)) / (END - ls(5)), 0, 1)
for t0, g in HITS: add(music, t0, boom(g))
# ---------------- SFX ----------------
tone = 0.07 * lp_fast(noise(N), 160) + 0.025 * lp_fast(noise(N), 900)
sfx += tone * sil
# creeping footsteps in, then the five kids scattering to hide
for bt in np.arange(0.5, 4.6, 0.42):
    g = 0.3 + 0.1 * rng.random(); add(sfx, bt + 0.05 * rng.random(), step(g)); add(sfx, bt + 0.18, step(g * 0.5))
for bt in np.arange(ls(2, 0.2), ls(2, 2.6), 0.16): add(sfx, bt, step(0.22 + 0.1 * rng.random()))
# floorboard creaks (pitched friction)
def creak(d=0.8, f0=260, g=0.4):
    n = int(d * SR); tt = np.arange(n) / SR
    c = np.sin(2 * np.pi * np.cumsum(f0 + 90 * np.sin(2 * np.pi * 3.1 * tt)) / SR) * lp_fast(noise(n), 900) * 2
    return g * lp_fast(c, 1500) * np.sin(np.pi * tt / d)
for t0, g in [(2.4, 0.35), (SILENT + 1.0, 0.55), (ls(4, 1.3), 0.3), (ls(10, 0.2), 0.45), (ls(13, 1.5), 0.6)]: add(sfx, t0, creak(0.9, 230 + 60 * rng.random(), g))
# found! a thunk on each name (doors, table, wardrobe, chair)
for d_ in (0.4, 2.45, 4.0, 5.57): add(sfx, ls(3, d_), thunk(0.45))
# the tilt: a wet neck crick
for k in range(5): add(sfx, ls(10, 0.35 + 0.06 * k), hp_fast(noise(int(0.02 * SR)), 1800) * env_ad(int(0.02 * SR), 0.001, 0.006) * 0.7)
# torches die: switch clicks + flicker crackle
for k in np.arange(OUT, OUT + 0.8, 0.05):
    if rng.random() < 0.55: add(sfx, k, hp_fast(noise(int(0.02 * SR)), 2500) * 0.25)
for k in range(5): add(sfx, OUT + 0.15 * k + 0.05 * rng.random(), thunk(0.35))
# a slow whoosh as the camera finds the sixth
add(sfx, SIX - 0.4, whoosh(0.5, 0.6))
# the last word: a whispered "three..." right at the end (its own voice, louder in the mix)
three = read_wav(HERE + "/three.wav") if os.path.exists(HERE + "/three.wav") else np.zeros(1)
# ---------------- mix ----------------
voice = read_wav(f"{HERE}/../voice/voice.wav")
if len(voice) < N: voice = np.pad(voice, (0, N - len(voice)))
voice = voice[:N].astype(np.float64)
voice /= np.max(np.abs(voice)) + 1e-9
voice *= 0.82
add(voice, ls(14) + 3.55, 0.9 * three / (np.abs(three).max() + 1e-9))
# duck the score under the voice (envelope follower, ~-7 dB at full speech)
ve = lp_fast(np.abs(voice), 8, passes=3); ve /= ve.max() + 1e-9
duck = 1 - 0.55 * np.clip(ve * 2.5, 0, 1)
music *= duck
sfx *= 1 - 0.3 * np.clip(ve * 2.5, 0, 1)
# user mix rule: music +3 dB, SFX -6 dB, voice unchanged (relative to a balanced bed)
mus_g, sfx_g = 10 ** (3 / 20), 10 ** (-6 / 20)
music *= 0.27; sfx *= 0.42  # balanced bed: score ~9 LU, SFX ~10 LU under the voice
bed = music * mus_g + sfx * sfx_g * 1.4
# simple stereo: voice centre, music widened by a tiny delay, SFX centre
d = int(0.011 * SR)
L = voice + bed + 0.15 * np.roll(music, d) * mus_g
R = voice + bed + 0.15 * np.roll(music, -d) * mus_g
mix = np.stack([L, R], 1)
mix /= max(1.0, np.max(np.abs(mix)) / 0.95)
write_wav(f"{HERE}/mix.wav", mix)
write_wav(f"{HERE}/stem_music.wav", np.clip(music * mus_g, -1, 1))
write_wav(f"{HERE}/stem_sfx.wav", np.clip(sfx * sfx_g, -1, 1))
print("mix", mix.shape, "peak", float(np.max(np.abs(mix))))
