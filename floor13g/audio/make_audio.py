"""Floor Thirteen part 6 (B: run): synthesized score + SFX, ducked under the narration.
Everything is generated here (numpy only): no samples. Event times come from voice/words.json (seconds)."""
import json, wave, sys
import numpy as np

SR = 48000
DUR = 1942 / 30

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

# ---------------- part 6 timing (story.ts / voice timeline) ----------------
RUN, STEP = 3.1, 0.76
def sRun(t, t0, ra=0.5):
    u = t - t0
    return 0 if u <= 0 else 0.5 * (RUN / ra) * u * u if u < ra else 0.5 * RUN * ra + RUN * (u - ra)
def sStop(t, t0, L):
    T = 2 * L / RUN; u = min(1, max(0, (t - t0) / T)); return L * (1 - (1 - u) ** 2)
SEGS = [(0, 6.9, lambda t: sRun(t, 1.0)), (6.9, 12.45, lambda t: sStop(t, 6.9, 10.3)), (12.45, 14.17, lambda t: sRun(t, 12.5)),
        (14.17, 14.7, lambda t: RUN * (t - 14.17)), (14.7, 15.6, lambda t: RUN * (t - 14.7)), (15.6, 24.8, lambda t: sStop(t, 15.6, 10.2))]
TEASER, END = 62.23, 1942 / 30

# ---------------- score ----------------
drone = (np.sin(2 * np.pi * 55 * t_all) + 0.7 * np.sin(2 * np.pi * 55.4 * t_all) + 0.5 * np.sin(2 * np.pi * 82.4 * t_all + 1) + 0.25 * np.sin(2 * np.pi * 110.3 * t_all))
drone *= 0.55 + 0.45 * np.sin(2 * np.pi * 0.11 * t_all) ** 2
dk = np.interp(t_all, [0, .3, 7, 10.3, 18, 26.9, 27.0, 29.9, 36, 45.9, 46.0, 48.9, 55, 62.1, 62.23, 62.3, END], [.7, .9, .7, .9, .7, .8, .3, 1, .8, 1, .4, 1, .8, 1, 0, 1, .8])
music += 0.16 * drone * dk
pad = hp_fast(lp_fast(noise(N), 2600), 900) * 0.25 + np.sin(2 * np.pi * (1318 + 6 * np.sin(2 * np.pi * 0.3 * t_all)) * t_all) * 0.008
music += 0.1 * pad * np.interp(t_all, [0, 18, 29.9, 46, 62.2, 62.3, END], [.4, .5, .8, 1, .9, 0, .8])
# chase pulse: low 8th-note ostinato under the running (tempo of his footfalls, ~122 bpm)
for b in np.arange(0.5, 17.8, 0.49):
    g = 0.45 if b < 6.9 or 12.4 < b < 15.6 else 0.3
    n = int(0.2 * SR); tt = np.arange(n) / SR
    add(music, b, g * np.sin(2 * np.pi * 73.4 * tt) * env_ad(n, 0.004, 0.08)); add(music, b + 0.245, 0.5 * g * np.sin(2 * np.pi * 110 * tt) * env_ad(n, 0.004, 0.05))
for t0, g in [(0.02, 1.0), (9.06, 0.8), (10.34, 0.9), (17.56, 0.7), (26.95, 1.0), (29.9, 1.3), (35.95, 0.8), (45.96, 1.5), (48.9, 0.9)]: add(music, t0, boom(g))
# heartbeat: under the poster, then counted back from "help" (80 -> 110 bpm)
beats, t0 = [], 45.96
while t0 >= 30.5:
    beats.append(t0); t0 -= 0.75 if t0 < 39.0 else 0.55
for b in beats[1:]: add(music, b, thump(0.7)); add(music, b + 0.2, thump(0.45))
# the choice: music-box motif, then the grid to the teaser
for i, nt in enumerate(motif[:6]): add(music, 53.9 + i * 0.75, bell(nt * 0.5 * 1.003, 2.0, g=0.2))
for b in np.arange(54.65, 62.0, 0.75): add(music, b, thump(0.6)); add(music, b + 0.2, thump(0.4))
# risers into "help" and into the teaser
for t_hit, d in [(45.96, 3.2), (62.23, 2.8)]:
    n = int(d * SR); tt = np.arange(n) / SR
    add(music, t_hit - d, (hp_fast(noise(n), 1200) * (tt / d) ** 3 * 0.25 + np.sin(2 * np.pi * (150 + 450 * (tt / d) ** 2) * tt) * (tt / d) ** 3 * 0.1) * fade(n, 0.1, 0.01))
# teaser: braam + detuned music box (floor 13)
add(music, TEASER, boom(1.6, 2.5))
for i, nt in enumerate(motif[:4]): add(music, TEASER + 0.5 + i * 0.45, bell(nt * 0.5 * 0.97, 1.5, g=0.22))

# ---------------- SFX ----------------
sfx += (0.08 * lp_fast(noise(N), 220) + 0.04 * lp_fast(noise(N), 900)) * np.interp(t_all, [0, .2, 62.1, 62.23, END], [.6, 1, 1, .1, .5])  # city room tone
# his footfalls (trainers on pavement), from the run distance
def step(g):
    n = int(0.12 * SR); tt = np.arange(n) / SR
    return g * (lp_fast(noise(n), 2500) * env_ad(n, 0.001, 0.02) + np.sin(2 * np.pi * 90 * tt) * env_ad(n, 0.002, 0.035) * 0.8)
for a_, b_, s in SEGS:
    ts = np.arange(a_, b_, 0.005); ds = np.array([s(t) for t in ts]); k = np.floor(ds / STEP)
    for i in np.nonzero(np.diff(k) > 0)[0]:
        sp = (ds[i + 1] - ds[i]) / 0.005
        if sp > 0.4: add(sfx, ts[i + 1], step(0.35 + 0.15 * rng.random()) * min(1, sp / RUN + 0.3))
    add(sfx, b_ - 0.05, whoosh(0.3, 0.15))
# the phone buzzes: his own number
add(sfx, 18.84, buzz(0.3)); add(sfx, 20.3, pop(0.35)); add(sfx, 22.35, pop(0.35))
# the poster: lamp crackle as it changes
for t0, d in [(26.95, 0.5), (45.9, 0.45), (62.23, 0.5)]:
    for k in np.arange(t0, t0 + d, 0.055):
        if rng.random() < 0.65: add(sfx, k, hp_fast(noise(int(0.025 * SR)), 2500) * 0.35 + np.sin(2 * np.pi * 120 * np.arange(int(0.025 * SR)) / SR) * 0.2)
# the window on floor 13 lights: a heavy switch + fluorescent buzz
add(sfx, 35.95, thunk(0.9))
n = int(10 * SR); tt = np.arange(n) / SR
add(sfx, 35.95, (np.sign(np.sin(2 * np.pi * 60 * tt)) * 0.05 + np.sin(2 * np.pi * 120 * tt) * 0.06) * fade(n, 0.05, 3.0))
# "help": hand on the glass (a soft thud) then the sting
add(sfx, 43.42, thump(0.5))
# the lobby doors swing open, then the elevator: ding, doors open
add(sfx, 48.9, slide(1.0, 0.5)); add(sfx, 49.7, thunk(0.6))
add(sfx, 50.2, bell(1318.5, 1.6, 0.18)); add(sfx, 50.25, bell(1046.5, 1.8, 0.14))
add(sfx, 50.6, slide(0.9, 0.35))
add(sfx, 52.08, bell(1318.5, 1.4, 0.14))
# whooshes on the choice cuts
for t0 in (55.0, 57.6): add(sfx, t0 - 0.2, whoosh(0.4, 0.35))
# teaser: fluorescent buzz of the floor-13 hall
n = int((END - TEASER) * SR); tt = np.arange(n) / SR
add(sfx, TEASER, (np.sign(np.sin(2 * np.pi * 60 * tt)) * 0.06 + np.sin(2 * np.pi * 120 * tt) * 0.07) * fade(n, 0.05, 0.3))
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
