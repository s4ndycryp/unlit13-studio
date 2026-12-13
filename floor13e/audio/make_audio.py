"""Floor Thirteen: synthesized score + SFX, ducked under the narration, mixed to 48 kHz stereo.
Everything is generated here (numpy only): no samples. Event times come from voice/words.json (seconds)."""
import json, wave, sys
import numpy as np

SR = 48000
DUR = 1836 / 30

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


A5, C6, E6, D6, B5, G5, F5 = 880, 1046.5, 1318.5, 1174.7, 987.8, 784, 698.5
motif = [A5, C6, E6, D6, C6, B5, G5, A5]
def bell(f0, dur=1.6, g=1.0):
    n = int(dur * SR); t = np.arange(n) / SR
    x = np.sin(2 * np.pi * f0 * t) + 0.35 * np.sin(2 * np.pi * f0 * 2.01 * t) + 0.12 * np.sin(2 * np.pi * f0 * 3.97 * t)
    return g * x * env_ad(n, 0.003, 0.55)
def thump(g=1.0):
    n = int(0.22 * SR); t = np.arange(n) / SR
    return g * np.sin(2 * np.pi * (55 - 25 * t / 0.22) * t) * env_ad(n, 0.004, 0.06)
def boom(g=1.0, d=2.4):
    n = int(d * SR); t = np.arange(n) / SR
    sub = np.sin(2 * np.pi * (48 * np.exp(-t * 0.6)) * t) * env_ad(n, 0.005, 0.9)
    scr = hp_fast(noise(n), 2000) * env_ad(n, 0.01, 0.35) * 0.25
    ring = sum(np.sin(2 * np.pi * f * t) for f in (311, 466.6, 622.3)) / 3 * env_ad(n, 0.01, 1.1) * 0.3
    return g * (sub + scr + ring)
def slide(d=0.8, g=1.0):
    n = int(d * SR); t = np.arange(n) / SR
    x = lp_fast(noise(n), 900) * np.sin(np.pi * t / d) ** 1.5 + 0.3 * np.sin(2 * np.pi * 95 * t) * np.sin(np.pi * t / d)
    return g * x
def thunk(g=1.0):
    n = int(0.3 * SR); t = np.arange(n) / SR
    return g * (np.sin(2 * np.pi * 70 * t) * env_ad(n, 0.002, 0.07) + lp_fast(noise(n), 1500) * env_ad(n, 0.001, 0.02))
def whoosh(d=0.45, g=1.0):
    n = int(d * SR); tt = np.arange(n) / SR
    return g * hp_fast(lp_fast(noise(n), 3000), 300) * np.sin(np.pi * tt / d) ** 2
def buzz(g=1.0):  # phone vibration: two short motor pulses
    n = int(0.75 * SR); tt = np.arange(n) / SR
    gate = ((tt < 0.28) | ((tt > 0.42) & (tt < 0.7))).astype(float)
    x = np.sign(np.sin(2 * np.pi * 165 * tt)) * 0.5 + lp_fast(noise(n), 900) * 0.5
    return g * lp_fast(x, 1400) * gate * fade(n, 0.005, 0.03)
def pop(g=1.0):  # message arrives
    n = int(0.18 * SR); tt = np.arange(n) / SR
    return g * (np.sin(2 * np.pi * (880 + 500 * tt / 0.18) * tt) * env_ad(n, 0.002, 0.05))

# ---------------- score (part 5: "I called my own number") ----------------
drone = (np.sin(2 * np.pi * 55 * t_all) + 0.7 * np.sin(2 * np.pi * 55.4 * t_all) + 0.5 * np.sin(2 * np.pi * 82.4 * t_all + 1) + 0.25 * np.sin(2 * np.pi * 110.3 * t_all))
drone *= 0.55 + 0.45 * np.sin(2 * np.pi * 0.11 * t_all) ** 2
dk = np.interp(t_all, [0, .3, 12, 21.8, 27.5, 31.6, 43, 46.55, 46.6, 46.7, 49.2, 60, 61.2], [.6, .8, .5, .7, .55, .9, .9, 1, 0, 1, .8, .85, 0])
music += 0.16 * drone * dk
pad = hp_fast(lp_fast(noise(N), 2600), 900) * 0.25 + np.sin(2 * np.pi * (1318 + 6 * np.sin(2 * np.pi * 0.3 * t_all)) * t_all) * 0.012  # user: the whine was too loud
pk = np.interp(t_all, [0, 1, 12, 27.5, 31.6, 46.55, 46.6, 46.7, 49.2, 60, 61.2], [.4, .6, .4, .6, .9, 1, 0, 1, .9, 1, 0])
music += 0.12 * pad * pk
for t0, g in [(0.02, 1.0), (4.4, 0.7), (21.8, 0.8), (31.64, 1.1), (39.22, 0.9), (46.7, 1.4)]: add(music, t0, boom(g))
# heartbeat: slow under the walk, then counted back from the red 13 (80 -> 110 bpm)
for b in np.arange(12.6, 17.3, 1.0): add(music, b, thump(0.5)); add(music, b + 0.22, thump(0.32))
beats, t0 = [], 46.7
while t0 >= 26.3:
    beats.append(t0); t0 -= 0.75 if t0 < 38.0 else 0.55
for b in beats[1:]:
    if not (46.55 < b < 46.7): add(music, b, thump(0.7)); add(music, b + 0.2, thump(0.45))
# the choice: the music-box motif, then a steady grid to the end
for i, nt in enumerate(motif[:6]): add(music, 49.2 + i * 0.75, bell(nt * 0.5 * 1.003, 2.0, g=0.2))
for b in np.arange(49.95, 60.8, 0.75): add(music, b, thump(0.6)); add(music, b + 0.2, thump(0.4))
# riser into the lights
n = int(3.6 * SR); tt = np.arange(n) / SR
add(music, 43.0, (hp_fast(noise(n), 1200) * (tt / 3.6) ** 3 * 0.25 + np.sin(2 * np.pi * (150 + 450 * (tt / 3.6) ** 2) * tt) * (tt / 3.6) ** 3 * 0.1) * fade(n, 0.1, 0.01))

# ---------------- SFX ----------------
sfx += (0.08 * lp_fast(noise(N), 220) + 0.04 * lp_fast(noise(N), 900)) * np.interp(t_all, [0, .2, 46.55, 46.6, 46.7, 61, 61.2], [.6, 1, 1, .1, 1, 1, 0])
# the doorman's phone ringing (a cheerful marimba ring, which is the creepy part), 2.62 .. 17.35
def ring(g=1.0):
    out = np.zeros(int(1.0 * SR))
    for k, f0 in enumerate([1318.5, 1568, 1318.5, 1568, 1975.5, 1568]):
        n = int(0.16 * SR); tt = np.arange(n) / SR
        x = (np.sin(2 * np.pi * f0 * tt) + 0.3 * np.sin(2 * np.pi * f0 * 4 * tt)) * env_ad(n, 0.002, 0.07)
        i = int(k * 0.12 * SR); out[i:i + n] += x
    return g * out
for t0 in np.arange(2.62, 17.3, 1.6):
    g = 0.3 if 15.4 <= t0 < 17.3 else 0.2 if t0 > 12 else 0.15  # vibrate (buzz buzz), not a ringtone; user: the ring was too loud
    add(sfx, t0, buzz(g)[: int(min(0.75, 17.35 - t0) * SR)])
# the bus: idle, the doors' pneumatic hiss + thunk, pulling away (pitch falling, fading)
t_e = t_all[seg(0, 13.0)]
f_e = 38 + 6 * np.sin(2 * np.pi * 0.7 * t_e) + 22 * np.clip((t_e - 8) / 2, 0, 1) - 14 * np.clip((t_e - 10) / 3, 0, 1)
eng = np.sin(2 * np.pi * np.cumsum(f_e) / SR) * 0.6 + lp_fast(noise(len(t_e)), 160) * 0.8
ek = np.interp(t_e, [0, 6.5, 8.0, 9.0, 12.5, 13.0], [0.4, 0.4, 0.5, 0.9, 0.08, 0])
sfx[seg(0, 13.0)] += 0.35 * eng * ek
add(sfx, 6.6, hp_fast(lp_fast(noise(int(0.9 * SR)), 6000), 1500) * fade(int(0.9 * SR), 0.02, 0.5) * 0.45)
add(sfx, 7.24, thunk(0.9))
add(sfx, 7.9, hp_fast(noise(int(1.1 * SR)), 2500) * np.exp(-np.arange(int(1.1 * SR)) / SR * 2.5) * 0.3)  # brakes release
# his slow footsteps (hard heels)
for k, t0 in enumerate(np.arange(13.0, 16.5, 0.72)):
    n = int(0.1 * SR); tt = np.arange(n) / SR
    add(sfx, t0, (hp_fast(noise(n), 1500) * env_ad(n, 0.001, 0.012) + np.sin(2 * np.pi * 120 * tt) * env_ad(n, 0.002, 0.03)) * (0.55 if k % 2 else 0.45))
# he answers: a click, the line opens (a low hiss under his lines)
add(sfx, 17.35, pop(0.5))
for a_, b_ in [(22.0, 25.5), (34.3, 39.8)]:
    n = int((b_ - a_) * SR); add(sfx, a_, hp_fast(noise(n), 3000) * 0.05 * fade(n, 0.1, 0.2))
# the cap
add(sfx, 27.0, whoosh(0.4, 0.4))
# lamp crackle on the flickers
for t0, d in [(21.5, 0.5), (31.6, 0.4), (46.7, 0.6)]:
    for k in np.arange(t0, t0 + d, 0.055):
        if rng.random() < 0.65: add(sfx, k, hp_fast(noise(int(0.025 * SR)), 2500) * 0.35 + np.sin(2 * np.pi * 120 * np.arange(int(0.025 * SR)) / SR) * 0.2)
# the building: one heavy switch per floor, rising, then 13
for r in range(1, 13):
    t0 = 43.1 + (r - 1) * 0.28; n = int(0.25 * SR); tt = np.arange(n) / SR
    add(sfx, t0, (np.sin(2 * np.pi * (60 + 8 * r) * tt) * env_ad(n, 0.002, 0.05) + hp_fast(noise(n), 1200) * env_ad(n, 0.001, 0.01)) * 0.7)
n = int(4.0 * SR); tt = np.arange(n) / SR
add(sfx, 46.7, (np.sign(np.sin(2 * np.pi * 60 * tt)) * 0.12 + np.sin(2 * np.pi * 120 * tt) * 0.15) * fade(n, 0.01, 2.0) * 0.8)  # the red 13 hums
# whooshes on the choice cuts
for t0 in (50.45, 52.85, 55.3, 57.8): add(sfx, t0, whoosh(0.4, 0.35))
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
