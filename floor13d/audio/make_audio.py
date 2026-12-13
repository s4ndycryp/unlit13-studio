"""Floor Thirteen: synthesized score + SFX, ducked under the narration, mixed to 48 kHz stereo.
Everything is generated here (numpy only): no samples. Event times come from voice/words.json (seconds)."""
import json, wave, sys
import numpy as np

SR = 48000
DUR = 1856 / 30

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

# ---------------- score (part 4) ----------------
drone = (np.sin(2 * np.pi * 55 * t_all) + 0.7 * np.sin(2 * np.pi * 55.4 * t_all) + 0.5 * np.sin(2 * np.pi * 82.4 * t_all + 1) + 0.25 * np.sin(2 * np.pi * 110.3 * t_all))
drone *= 0.55 + 0.45 * np.sin(2 * np.pi * 0.11 * t_all) ** 2
dk = np.interp(t_all, [0, .5, 6.8, 6.9, 12.4, 16.8, 25.7, 34, 47.0, 47.05, 48.8, 49.4, 60, 61.86], [0, .6, .9, .9, .5, .55, .7, .85, 1, 0, 0, .8, .85, 0])
music += 0.16 * drone * dk
pad = hp_fast(lp_fast(noise(N), 2600), 900) * 0.25 + np.sin(2 * np.pi * (1318 + 6 * np.sin(2 * np.pi * 0.3 * t_all)) * t_all) * 0.08
pk = np.interp(t_all, [0, 1, 6.9, 12.4, 30, 47.0, 47.05, 48.8, 49.4, 60, 61.86], [0, .5, .7, .4, .8, 1, 0, 0, .9, 1, 0])
music += 0.12 * pad * pk
def bell(f0, dur=1.6, g=1.0):
    n = int(dur * SR); t = np.arange(n) / SR
    x = np.sin(2 * np.pi * f0 * t) + 0.35 * np.sin(2 * np.pi * f0 * 2.01 * t) + 0.12 * np.sin(2 * np.pi * f0 * 3.97 * t)
    return g * x * env_ad(n, 0.003, 0.55)
A5, C6, E6, D6, B5, G5, F5 = 880, 1046.5, 1318.5, 1174.7, 987.8, 784, 698.5
motif = [A5, C6, E6, D6, C6, B5, G5, A5]
def thump(g=1.0):
    n = int(0.22 * SR); t = np.arange(n) / SR
    return g * np.sin(2 * np.pi * (55 - 25 * t / 0.22) * t) * env_ad(n, 0.004, 0.06)
def boom(g=1.0, d=2.4):
    n = int(d * SR); t = np.arange(n) / SR
    sub = np.sin(2 * np.pi * (48 * np.exp(-t * 0.6)) * t) * env_ad(n, 0.005, 0.9)
    scr = hp_fast(noise(n), 2000) * env_ad(n, 0.01, 0.35) * 0.25
    ring = sum(np.sin(2 * np.pi * f * t) for f in (311, 466.6, 622.3)) / 3 * env_ad(n, 0.01, 1.1) * 0.3
    return g * (sub + scr + ring)
# doors: slide (filtered noise sweep) + thunk
def slide(d=0.8, g=1.0):
    n = int(d * SR); t = np.arange(n) / SR
    x = lp_fast(noise(n), 900) * np.sin(np.pi * t / d) ** 1.5 + 0.3 * np.sin(2 * np.pi * 95 * t) * np.sin(np.pi * t / d)
    return g * x
def thunk(g=1.0):
    n = int(0.3 * SR); t = np.arange(n) / SR
    return g * (np.sin(2 * np.pi * 70 * t) * env_ad(n, 0.002, 0.07) + lp_fast(noise(n), 1500) * env_ad(n, 0.001, 0.02))
add(music, 0.08, bell(motif[0] * 0.5, 2.4, g=0.16))
# riser through the recap into the hit on "So I ran"
n = int(6.8 * SR); tt = np.arange(n) / SR
add(music, 0.1, (hp_fast(noise(n), 1200) * (tt / 6.8) ** 3 * 0.25 + np.sin(2 * np.pi * (150 + 450 * (tt / 6.8) ** 2) * tt) * (tt / 6.8) ** 3 * 0.1) * fade(n, 0.1, 0.01))
for t0, g in [(0.02, 1.0), (6.9, 1.1), (25.62, 0.6), (33.96, 0.9), (37.34, 0.7), (47.0, 1.3)]: add(music, t0, boom(g))
# heartbeat grids: racing while he runs (120 bpm from the hit), then 80 -> 100 bpm counted back to the stinger, then the choice grid
for b in np.arange(6.9, 12.4, 0.5): add(music, b, thump(0.8)); add(music, b + 0.18, thump(0.5))
beats, t0 = [], 47.0
while t0 >= 29.85:
    beats.append(t0); t0 -= 0.75 if t0 < 40.0 else 0.6
for b in beats[1:]: add(music, b, thump(0.7)); add(music, b + 0.2, thump(0.45))
for i, nt in enumerate(motif[:6]): add(music, 49.4 + i * 0.75, bell(nt * 0.5 * 1.003, 2.0, g=0.2))
for b in np.arange(50.15, 61.0, 0.75): add(music, b, thump(0.6)); add(music, b + 0.2, thump(0.4))

# ---------------- SFX (part 4) ----------------
# night city: low traffic rumble + air
sfx += (0.08 * lp_fast(noise(N), 220) + 0.04 * lp_fast(noise(N), 900)) * np.interp(t_all, [0, 6.9, 7.2, 47.0, 47.05, 48.8, 49.4, 61.5, 61.86], [0, 0, 1, 1, 0.15, 0.15, 1, 1, 0])
def whoosh(d=0.45, g=1.0):
    n = int(d * SR); tt = np.arange(n) / SR
    return g * hp_fast(lp_fast(noise(n), 3000), 300) * np.sin(np.pi * tt / d) ** 2
for t0 in (1.55, 3.3, 5.05, 6.6): add(sfx, t0, whoosh(0.5, 0.5))
for t0 in (15.05, 16.25, 23.45, 24.85): add(sfx, t0, whoosh(0.35, 0.4))   # the flashback cutaways
# footsteps on the pavement while he runs
for k, t0 in enumerate(np.arange(6.95, 12.2, 0.24)):
    n = int(0.08 * SR); tt = np.arange(n) / SR
    add(sfx, t0, (lp_fast(noise(n), 1800) * env_ad(n, 0.002, 0.02) + np.sin(2 * np.pi * 90 * tt) * env_ad(n, 0.002, 0.03)) * (0.5 if k % 2 else 0.4))
# the street lamp: electric buzz, crackling on the flicker
n = int(2.2 * SR); tt = np.arange(n) / SR
add(sfx, 16.7, (np.sign(np.sin(2 * np.pi * 120 * tt)) * 0.12 + np.sin(2 * np.pi * 240 * tt) * 0.1) * fade(n, 0.2, 0.4) * 0.6)
for k in np.arange(17.3, 17.9, 0.055):
    if rng.random() < 0.7: add(sfx, k, hp_fast(noise(int(0.025 * SR)), 2500) * 0.4)
# the bus: engine rumble swelling in, air brakes, idle, the door's pneumatic hiss
t_e = t_all[seg(18.9, 47.0)] - 18.9
eng = (np.sin(2 * np.pi * (38 + 6 * np.sin(2 * np.pi * 0.7 * t_e)) * t_e) * 0.6 + lp_fast(noise(len(t_e)), 160) * 0.8)
ek = np.interp(t_e + 18.9, [18.9, 25.6, 25.9, 47.0], [0.05, 1.0, 0.45, 0.4])
sfx[seg(18.9, 47.0)] += 0.35 * eng * ek
n = int(1.1 * SR); tt = np.arange(n) / SR
add(sfx, 25.55, hp_fast(noise(n), 2500) * np.exp(-tt * 2.5) * 0.35)
add(sfx, 27.45, hp_fast(lp_fast(noise(int(0.9 * SR)), 6000), 1500) * fade(int(0.9 * SR), 0.02, 0.5) * 0.4)
def buzz(g=1.0):  # phone vibration: two short motor pulses
    n = int(0.75 * SR); tt = np.arange(n) / SR
    gate = ((tt < 0.28) | ((tt > 0.42) & (tt < 0.7))).astype(float)
    x = np.sign(np.sin(2 * np.pi * 165 * tt)) * 0.5 + lp_fast(noise(n), 900) * 0.5
    return g * lp_fast(x, 1400) * gate * fade(n, 0.005, 0.03)
def pop(g=1.0):  # message arrives
    n = int(0.18 * SR); tt = np.arange(n) / SR
    return g * (np.sin(2 * np.pi * (880 + 500 * tt / 0.18) * tt) * env_ad(n, 0.002, 0.05))
add(sfx, 29.8, buzz(0.9)); add(sfx, 33.96, pop(0.6))
for t0, d in [(36.3, 0.3), (46.9, 0.4)]:
    for k in np.arange(t0, t0 + d, 0.055):
        if rng.random() < 0.65: add(sfx, k, hp_fast(noise(int(0.025 * SR)), 2500) * 0.35 + np.sin(2 * np.pi * 120 * np.arange(int(0.025 * SR)) / SR) * 0.2)
# ---------------- mix ----------------
voice = read_wav(f"{HERE}/../voice/voice.wav")
if len(voice) < N: voice = np.pad(voice, (0, N - len(voice)))
voice = voice[:N].astype(np.float64)
voice /= np.max(np.abs(voice)) + 1e-9
voice *= 0.82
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
