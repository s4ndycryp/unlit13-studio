"""Floor Thirteen part 8 (A: run for the stairs) - the finale. NO bells/dings anywhere (user asked): synthesized score + SFX, ducked under the narration.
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
SWAP, GONE, K14, VEND = ls(11, 1.6), ls(12, -0.75), ls(15, 0.5), LS[-1] + 2.0
END = DUR
DAY = ls(12)
HITS = [(0.02, 1.0), (ls(2), 0.8), (ls(3, 1.55), 1.1), (ls(4, 1.55), 0.9), (ls(8, 0.1), 1.5), (ls(9), 0.9), (SWAP, 1.6), (K14, 1.7)]
# ---------------- score ----------------
night = t_all < DAY - 0.4
drone = (np.sin(2 * np.pi * 55 * t_all) + 0.7 * np.sin(2 * np.pi * 55.4 * t_all) + 0.5 * np.sin(2 * np.pi * 82.4 * t_all + 1) + 0.25 * np.sin(2 * np.pi * 116.5 * t_all))
drone *= 0.55 + 0.45 * np.sin(2 * np.pi * 0.11 * t_all) ** 2
# stillness before each climax: the bed drops ~0.4 s before the hit
kx, ky = [0.0], [0.8]
for t0, _ in HITS[1:]: kx += [t0 - 0.45, t0 - 0.35, t0]; ky += [1.0, 0.15, 1.0]
dk = np.interp(t_all, kx + [END], ky + [1.0])
music += 0.16 * drone * dk * np.interp(t_all, [0, DAY - 0.6, DAY, K14 - 0.6, K14, END], [1, 1, 0, 0, 1, 1])
pad = hp_fast(lp_fast(noise(N), 2600), 900) * 0.25
music += 0.08 * pad * dk * np.where(night, 1.0, 0.0)
# running pulse under the stairs
for a_, b_, g in [(ls(1, 1.9), ls(3, 0.3), 0.45)]:
    for bt in np.arange(a_, b_, 0.32):
        n = int(0.2 * SR); tt = np.arange(n) / SR
        add(music, bt, g * np.sin(2 * np.pi * 73.4 * tt) * env_ad(n, 0.004, 0.08)); add(music, bt + 0.16, 0.5 * g * np.sin(2 * np.pi * 110 * tt) * env_ad(n, 0.004, 0.05))
# heartbeat while it asks his name and he lies
for bt in np.arange(ls(5), ls(8), 0.78):
    add(music, bt, thump(0.7)); add(music, bt + 0.24, thump(0.45))
for t0, g in HITS: add(music, t0, boom(g))
# morning: a warm major chord (soft strings: detuned saws, low-passed) from the lobby until the panel
n = int((K14 - 0.5 - DAY) * SR); tt = np.arange(n) / SR
ch = sum(lp_fast(np.sign(np.sin(2 * np.pi * f * dt * tt)), 1400) for f in (130.8, 164.8, 196.0, 261.6) for dt in (0.997, 1.003)) / 8
add(music, DAY, 0.5 * ch * fade(n, 1.2, 0.5))
# ---------------- SFX ----------------
tone = 0.08 * lp_fast(noise(N), 160) + 0.03 * lp_fast(noise(N), 900)
buzz60 = (np.sign(np.sin(2 * np.pi * 60 * t_all)) * 0.035 + np.sin(2 * np.pi * 120 * t_all) * 0.045)
sfx += (tone + buzz60) * np.where(night, 1.0, 0.25)
# footsteps: the dash down the hall + down the stairs (with stairwell echo)
for a_, b_, dt in [(ls(1, 1.9), ls(1, 3.9), 0.3), (ls(2), ls(2, 1.85), 0.2), (ls(2, 2.2), ls(3, 0.2), 0.2)]:
    for bt in np.arange(a_, b_, dt):
        g = 0.4 + 0.1 * rng.random(); add(sfx, bt, step(g)); add(sfx, bt + 0.11, step(g * 0.3)); add(sfx, bt + 0.23, step(g * 0.14))
add(sfx, ls(1, 2.4), thunk(1.0))                 # stair door bangs open
# flicker crackles: smile cracks, the swap, old Danny fades, 14
for t0 in (ls(8, 0.1), SWAP, GONE, K14):
    for k in np.arange(t0, t0 + 0.5, 0.04):
        if rng.random() < 0.6: add(sfx, k, hp_fast(noise(int(0.022 * SR)), 2500) * 0.3 + np.sin(2 * np.pi * 120 * np.arange(int(0.022 * SR)) / SR) * 0.15)
# the doorman's door: a slow creak (pitched friction, low)
n = int(1.0 * SR); tt = np.arange(n) / SR
cr = np.sin(2 * np.pi * np.cumsum(300 + 120 * np.sin(2 * np.pi * 2.6 * tt)) / SR) * lp_fast(noise(n), 1000) * 2
add(sfx, ls(9, -0.1), lp_fast(cr, 1600) * np.sin(np.pi * tt / 1.0) * 0.5)
# lift doors part on the lobby; a button click at the panel
add(sfx, ls(12, 0.15), whoosh(0.9, 0.4)); add(sfx, ls(14, 0.6), thunk(0.35))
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
