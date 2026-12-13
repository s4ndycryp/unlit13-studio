"""Floor Thirteen part 7 (B: stairs): synthesized score + SFX, ducked under the narration.
Everything is generated here (numpy only): no samples. Event times come from voice/words.json (seconds)."""
import json, wave, sys
import numpy as np

SR = 48000
DUR = 1930 / 30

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

# ---------------- part 7 timing (story.ts / voice timeline) ----------------
TEASER, END = 63.1, 1930 / 30
OFF = [(6.45, 1.0), (6.7, 0.9), (6.95, 0.85), (7.2, 0.8), (7.45, 0.75), (8.45, 0.8), (9.52, 1.3), (12.42, 0.7)]
CLIMB = [(0.1, 1.75, 0.36), (3.3, 5.2, 0.3), (10.3, 14.42, 0.46)]  # (start, end, seconds per step)
HITS = [(0.02, 0.9), (9.52, 1.0), (17.48, 1.4), (30.28, 1.5), (46.5, 1.3), (TEASER, 1.7)]

# ---------------- score ----------------
drone = (np.sin(2 * np.pi * 55 * t_all) + 0.7 * np.sin(2 * np.pi * 55.4 * t_all) + 0.5 * np.sin(2 * np.pi * 82.4 * t_all + 1) + 0.25 * np.sin(2 * np.pi * 116.5 * t_all))
drone *= 0.55 + 0.45 * np.sin(2 * np.pi * 0.11 * t_all) ** 2
# stillness before each climax: the bed drops out ~0.45 s before the hit
dk = np.interp(t_all, [0, .3, 5, 9.4, 9.52, 12, 16.95, 17.05, 17.48, 20, 26, 29.7, 29.8, 30.28, 36, 41, 45.95, 46.05, 46.5, 50, 53.5, 62.6, 62.7, 63.1, END],
                      [.7, .9, .8, 1, .6, .8, .9, .15, 1, .7, .8, .9, .12, 1, .8, .85, 1, .15, 1, .8, .9, 1, .1, 1, .9])
music += 0.16 * drone * dk
pad = hp_fast(lp_fast(noise(N), 2600), 900) * 0.25 + np.sin(2 * np.pi * (1318 + 6 * np.sin(2 * np.pi * 0.3 * t_all)) * t_all) * 0.008
music += 0.1 * pad * np.interp(t_all, [0, 18, 30, 46, 62.6, 62.7, 63.1, END], [.5, .6, .8, 1, 1, 0, 1, .8]) * np.interp(t_all, [0, 16.95, 17.05, 17.48, 29.7, 29.8, 30.28, 45.95, 46.05, 46.5, END], [1, 1, .1, 1, 1, .1, 1, 1, .1, 1, 1])
# climb pulse: low ostinato under the stairs (fast montage, then the slow last flight)
for a_, b_, g in [(0.25, 5.2, 0.45), (10.3, 14.4, 0.32)]:
    for bt in np.arange(a_, b_, 0.36 if a_ < 5 else 0.5):
        n = int(0.2 * SR); tt = np.arange(n) / SR
        add(music, bt, g * np.sin(2 * np.pi * 73.4 * tt) * env_ad(n, 0.004, 0.08)); add(music, bt + 0.18, 0.5 * g * np.sin(2 * np.pi * 110 * tt) * env_ad(n, 0.004, 0.05))
for t0, g in HITS: add(music, t0, boom(g))
for t0 in (3.32, 4.14, 4.54): add(music, t0, thump(0.9)); add(music, t0, bell(motif[0] * 0.25, 0.9, 0.12))  # "Ten. Eleven. Twelve."
add(music, 25.18, bell(A5 * 0.5 * 0.97, 1.6, 0.16))  # "two A.M.": one detuned bell
# heartbeats counted back from the grab (30.28) and from "Smiling." (46.5)
for hit, start in [(30.28, 21.5), (46.5, 41.2)]:
    bts, t0 = [], hit
    while t0 >= start: bts.append(t0); t0 -= 0.78 if t0 < hit - 4.5 else 0.56
    for bt in bts[1:]:
        if bt < hit - 0.5: add(music, bt, thump(0.7)); add(music, bt + 0.2, thump(0.45))
# risers into "thirteen", the grab, "Smiling." and the sting (each ends on the stillness gap before the hit)
for t_hit, d in [(17.0, 2.6), (29.8, 2.4), (46.05, 2.6), (62.7, 2.6)]:
    n = int(d * SR); tt = np.arange(n) / SR
    add(music, t_hit - d, (hp_fast(noise(n), 1200) * (tt / d) ** 3 * 0.25 + np.sin(2 * np.pi * (150 + 450 * (tt / d) ** 2) * tt) * (tt / d) ** 3 * 0.1) * fade(n, 0.1, 0.01))
# the copy's voice gets a music box under it; the choice: motif, then the grid to the sting
for i, nt in enumerate(motif[:3]): add(music, 47.5 + i * 0.6, bell(nt * 0.5 * 0.985, 1.4, g=0.14))
for i, nt in enumerate(motif[:6]): add(music, 53.7 + i * 0.75, bell(nt * 0.5 * 1.003, 2.0, g=0.2))
for bt in np.arange(55.25, 62.6, 0.75): add(music, bt, thump(0.6)); add(music, bt + 0.2, thump(0.4))
for i, nt in enumerate(motif[:4]): add(music, TEASER + 0.25 + i * 0.22, bell(nt * 0.5 * 0.96, 1.2, g=0.24))

# ---------------- SFX ----------------
stairs = t_all < 18.3
tone = 0.08 * lp_fast(noise(N), 160) * np.where(stairs, 1.2, 0.8) + 0.03 * lp_fast(noise(N), 900)
buzz60 = (np.sign(np.sin(2 * np.pi * 60 * t_all)) * 0.035 + np.sin(2 * np.pi * 120 * t_all) * 0.045) * np.interp(t_all, [0, 9.5, 9.55, 18.3, 18.35, END], [.6, .6, .25, .25, 1, 1])
sfx += tone + buzz60 * np.interp(t_all, [0, 62.6, 62.7, 63.1, END], [1, 1, 0, 1, 1])
# his footsteps on concrete stairs, with a stairwell echo
def step(g):
    n = int(0.14 * SR); tt = np.arange(n) / SR
    return g * (lp_fast(noise(n), 2200) * env_ad(n, 0.001, 0.025) + np.sin(2 * np.pi * 85 * tt) * env_ad(n, 0.002, 0.04) * 0.9)
for a_, b_, dt in CLIMB:
    for k, bt in enumerate(np.arange(a_, b_, dt)):
        g = 0.4 + 0.1 * rng.random(); add(sfx, bt, step(g)); add(sfx, bt + 0.11, step(g * 0.3)); add(sfx, bt + 0.23, step(g * 0.14))
# the lights die one by one: relay clunk + fizz
for t0, g in OFF:
    add(sfx, t0 - 0.1, thunk(0.55 * g))
    for k in np.arange(t0 - 0.12, t0, 0.02):
        if rng.random() < 0.7: add(sfx, k, hp_fast(noise(int(0.018 * SR)), 2500) * 0.3 * g)
# hall: the stair door opens, then slams behind him
add(sfx, 18.35, slide(0.5, 0.35)); add(sfx, 19.95, thunk(1.2)); add(sfx, 19.97, boom(0.35, 1.2))
add(sfx, 24.66, thunk(0.18))  # one clock tick, then nothing
# the grab: a cloth snatch
n = int(0.25 * SR); add(sfx, 30.25, hp_fast(lp_fast(noise(n), 4000), 600) * env_ad(n, 0.003, 0.07) * 0.8)
# door 1211: a long creak (pitched friction) as it swings open
n = int(0.9 * SR); tt = np.arange(n) / SR
cr = np.sin(2 * np.pi * np.cumsum(420 + 160 * np.sin(2 * np.pi * 3.1 * tt) + 90 * rng.standard_normal(n) * 0.05) / SR) * lp_fast(noise(n), 1200) * 2
add(sfx, 42.95, lp_fast(cr, 2000) * np.sin(np.pi * tt / 0.9) * 0.5)
# her footsteps: heels on carpet, out of the door, then slowly up the hall toward them
def heel(g):
    n = int(0.1 * SR); tt = np.arange(n) / SR
    return g * (hp_fast(noise(n), 1500) * env_ad(n, 0.001, 0.012) + np.sin(2 * np.pi * 210 * tt) * env_ad(n, 0.001, 0.02) * 0.5)
for bt in np.arange(44.45, 45.9, 0.42): add(sfx, bt, heel(0.22))
for bt in np.arange(49.9, 63.0, 0.8): add(sfx, bt, heel(0.12 + 0.18 * (bt - 49.9) / 13))
# whooshes on the choice cuts
for t0 in (55.25, 58.65): add(sfx, t0 - 0.2, whoosh(0.4, 0.35))
# the sting: lights crackle
for k in np.arange(TEASER, TEASER + 1.0, 0.05):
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
