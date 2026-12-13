"""Floor Thirteen: synthesized score + SFX, ducked under the narration, mixed to 48 kHz stereo.
Everything is generated here (numpy only): no samples. Event times come from voice/words.json (seconds)."""
import json, wave, sys
import numpy as np

SR = 48000
DUR = 2090 / 30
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

# ---------------- score ----------------
# low drone: detuned A1 + E2 with a slow breathing LFO; drops out for the silence before "three years ago"
drone = (np.sin(2 * np.pi * 55 * t_all) + 0.7 * np.sin(2 * np.pi * 55.4 * t_all) + 0.5 * np.sin(2 * np.pi * 82.4 * t_all + 1)
         + 0.25 * np.sin(2 * np.pi * 110.3 * t_all))
drone *= 0.55 + 0.45 * np.sin(2 * np.pi * 0.11 * t_all) ** 2
dk = np.interp(t_all, [0, 1.0, 5.2, 5.8, 18, 24, 31.7, 33, 37.9, 39, 50.3, 50.6, 52.1, 52.6, 66, 69.6],
                       [0, .5, .55, .35, .45, .55, .8, .7, .9, .6, .8, 0, 0, .9, .9, 0])
music += 0.16 * drone * dk
# eerie high pad: band-limited noise + a wavering sine (enters in the cab, swells on floor 13)
pad = hp_fast(lp_fast(noise(N), 2600), 900) * 0.25 + np.sin(2 * np.pi * (1318 + 6 * np.sin(2 * np.pi * 0.3 * t_all)) * t_all) * 0.08
pk = np.interp(t_all, [0, 20, 26, 31, 38, 40, 50.3, 50.6, 52.4, 53, 69, 69.6], [0, 0, .25, .5, .7, .9, .9, 0, 0, 1, 1, 0])
music += 0.12 * pad * pk
# music-box motif (hook + ending): sine bells, A minor, slightly out of tune
def bell(f0, dur=1.6, g=1.0):
    n = int(dur * SR); t = np.arange(n) / SR
    x = np.sin(2 * np.pi * f0 * t) + 0.35 * np.sin(2 * np.pi * f0 * 2.01 * t) + 0.12 * np.sin(2 * np.pi * f0 * 3.97 * t)
    return g * x * env_ad(n, 0.003, 0.55)
A5, C6, E6, D6, B5, G5, F5 = 880, 1046.5, 1318.5, 1174.7, 987.8, 784, 698.5
motif = [A5, C6, E6, D6, C6, B5, G5, A5]
for i, nt in enumerate(motif): add(music, 0.1 + i * 0.62, bell(nt * 0.997, g=0.22))
for i, nt in enumerate(motif[:6]): add(music, 58.3 + i * 0.75, bell(nt * 0.5 * 1.003, 2.0, g=0.2))
for i, nt in enumerate([A5, C6, B5, F5]): add(music, 65.8 + i * 0.85, bell(nt * 0.5, 2.2, g=0.22))
# heartbeat under "I didn't press it ... kept climbing", and again during the choice
def thump(g=1.0):
    n = int(0.22 * SR); t = np.arange(n) / SR
    return g * np.sin(2 * np.pi * (55 - 25 * t / 0.22) * t) * env_ad(n, 0.004, 0.06)
for t0 in np.arange(32.5, 37.8, 0.82): add(music, t0, thump(0.9)); add(music, t0 + 0.24, thump(0.6))
for t0 in np.arange(58.2, 69.0, 0.9): add(music, t0, thump(0.7)); add(music, t0 + 0.26, thump(0.45))
# stingers: sub boom + metallic scrape on "13th", "13", "ago", and the door start
def boom(g=1.0, d=2.4):
    n = int(d * SR); t = np.arange(n) / SR
    sub = np.sin(2 * np.pi * (48 * np.exp(-t * 0.6)) * t) * env_ad(n, 0.005, 0.9)
    scr = hp_fast(noise(n), 2000) * env_ad(n, 0.01, 0.35) * 0.25
    ring = sum(np.sin(2 * np.pi * f * t) for f in (311, 466.6, 622.3)) / 3 * env_ad(n, 0.01, 1.1) * 0.3
    return g * (sub + scr + ring)
for t0, g in [(4.3, 0.85), (31.74, 1.0), (51.9, 0.8), (56.55, 0.5)]: add(music, t0, boom(g))
# riser into the ding
n = int(1.6 * SR); tt = np.arange(n) / SR
rise = hp_fast(noise(n), 1200) * (tt / 1.6) ** 2 * 0.3 + np.sin(2 * np.pi * (200 + 500 * (tt / 1.6) ** 2) * tt) * (tt / 1.6) ** 2 * 0.12
add(music, 36.3, rise * fade(n, 0.1, 0.05))

# ---------------- SFX ----------------
# city night ambience: distant traffic rumble + faint wind (street shots 5.4 - 18.5)
amb = lp_fast(noise(N), 300) * 1.2 + hp_fast(lp_fast(noise(N), 3000), 1500) * 0.08
ak = np.interp(t_all, [5.2, 5.8, 18.0, 18.6], [0, 1, 1, 0]); sfx += 0.35 * amb * ak
# a far siren wail, very quiet
sir = np.sin(2 * np.pi * (700 + 180 * np.sin(2 * np.pi * 0.45 * t_all)) * t_all) * np.interp(t_all, [6, 7.5, 10.5, 12], [0, 1, 1, 0])
sfx += 0.025 * sir
# footsteps on the pavement and in the lobby
def step(g=1.0):
    n = int(0.12 * SR); x = lp_fast(noise(n), 2500) * env_ad(n, 0.002, 0.025)
    return g * (x + 0.5 * np.sin(2 * np.pi * 120 * np.arange(n) / SR) * env_ad(n, 0.002, 0.03))
for t0 in np.arange(5.5, 13.6, 0.62): add(sfx, t0 + 0.02 * rng.standard_normal(), step(0.5))
for t0 in np.arange(18.6, 21.3, 0.58): add(sfx, t0, step(0.6))
# street lamp buzz with a crackle on "buzzed"
bz = sum(np.sin(2 * np.pi * 120 * k * t_all) / k for k in range(1, 7))
bk = np.interp(t_all, [12.1, 12.4, 13.7, 14.0], [0, 1, 1, 0]); sfx += 0.07 * bz * bk
for t0 in np.arange(12.95, 13.4, 0.07): add(sfx, t0, hp_fast(noise(int(0.03 * SR)), 3000) * 0.5)
# the bus: low diesel idle passing (amplitude + pitch sweep), air-brake hiss at the end
bt = t_all[seg(13.7, 18.4)] - 13.7
eng = (np.sin(2 * np.pi * (46 + 3 * np.tanh((2.1 - bt) * 1.5)) * bt) + 0.6 * np.sin(2 * np.pi * 92.5 * bt) + 0.4 * lp_fast(noise(len(bt)), 400))
eng *= np.exp(-((bt - 2.1) / 1.6) ** 2) * 0.6 + 0.08
sfx[seg(13.7, 18.4)] += 0.55 * eng * fade(len(bt), 0.4, 0.6)
n = int(0.8 * SR); add(sfx, 17.6, hp_fast(noise(n), 2500) * fade(n, 0.02, 0.5) * 0.12)
# lobby room tone
sfx[seg(18.4, 20.4)] += 0.08 * lp_fast(noise(len(t_all[seg(18.4, 20.4)])), 500) * fade(len(t_all[seg(18.4, 20.4)]), 0.2, 0.3)
# cab hum (motor + fluorescent) from stepping in to the doors opening on 13
cab = 0.6 * np.sin(2 * np.pi * 60 * t_all) + 0.3 * np.sin(2 * np.pi * 180 * t_all) + 0.2 * lp_fast(noise(N), 250)
ck = np.interp(t_all, [20.3, 21, 39.0, 40.5, 55.5, 56.5, 69.6], [0, .6, .8, .3, .3, .6, .6]); sfx += 0.16 * cab * ck
# rising mechanism while climbing past 12
mt = t_all[seg(25.6, 37.8)] - 25.6
mech = np.sin(2 * np.pi * (70 + 2 * mt) * mt) * 0.5 + lp_fast(noise(len(mt)), 600) * 0.6
sfx[seg(25.6, 37.8)] += 0.14 * mech * fade(len(mt), 1.0, 0.3)
# button beep (12)
n = int(0.12 * SR); add(sfx, 22.3, np.sin(2 * np.pi * 1760 * np.arange(n) / SR) * env_ad(n, 0.002, 0.05) * 0.35)
# doors: slide (filtered noise sweep) + thunk
def slide(d=0.8, g=1.0):
    n = int(d * SR); t = np.arange(n) / SR
    x = lp_fast(noise(n), 900) * np.sin(np.pi * t / d) ** 1.5 + 0.3 * np.sin(2 * np.pi * 95 * t) * np.sin(np.pi * t / d)
    return g * x
def thunk(g=1.0):
    n = int(0.3 * SR); t = np.arange(n) / SR
    return g * (np.sin(2 * np.pi * 70 * t) * env_ad(n, 0.002, 0.07) + lp_fast(noise(n), 1500) * env_ad(n, 0.001, 0.02))
add(sfx, 24.72, slide(0.8, 0.7)); add(sfx, 25.48, thunk(0.8))
add(sfx, 39.1, slide(0.9, 0.7))
add(sfx, 56.6, slide(9.0, 0.45))
# fluorescent flicker zaps (26.25, 30.4, 51.0, 54.0)
for t0, d in [(26.25, 0.5), (30.4, 0.25), (51.0, 0.35), (54.0, 0.6)]:
    for k in np.arange(t0, t0 + d, 0.055):
        if rng.random() < 0.65: add(sfx, k, hp_fast(noise(int(0.025 * SR)), 2500) * 0.35 + np.sin(2 * np.pi * 120 * np.arange(int(0.025 * SR)) / SR) * 0.2)
# the ding: a soft two-tone chime, a little too slow and a little flat
n = int(2.5 * SR); tt = np.arange(n) / SR
ding = (np.sin(2 * np.pi * 1318 * 0.985 * tt) + 0.3 * np.sin(2 * np.pi * 2636 * tt)) * env_ad(n, 0.003, 0.9)
add(sfx, 37.92, ding * 0.55)
# hallway: thin sickly buzz + distant room tone (floor 13)
hb = sum(np.sin(2 * np.pi * 100 * k * t_all) / k ** 1.4 for k in range(1, 6))
hk = np.interp(t_all, [39.2, 40.5, 50.3, 50.6, 52.4, 53.0, 69.6], [0, 1, 1, 0.1, 0.1, 1, 1]); sfx += 0.04 * hb * hk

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
