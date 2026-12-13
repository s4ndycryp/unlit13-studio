"""Hide and Seek, part 3 (A: smash the kitchen window): detailed foley. NO bells/dings anywhere (user asked): synthesized score + SFX, ducked under the narration.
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
SMOFF = json.load(open(__import__('os').path.dirname(__import__('os').path.abspath(__file__)) + '/../voice/starts.json')).get('smoff', 1.75)
import os
TL = json.load(open(os.path.dirname(os.path.abspath(__file__)) + "/../voice/timeline.json"))
WORDS = TL["words"]
def wt(line, text, k=0):  # start time of the k-th word `text` in script line `line` (1-based)
    c = [w for w in WORDS if w["line"] == line - 1 and w["text"].strip('".,?!').lower() == text]
    return c[k]["a"]
def thump(g=1.0, f0=55, d=0.22):
    n = int(d * SR); t = np.arange(n) / SR
    return g * np.sin(2 * np.pi * (f0 - 25 * t / d) * t) * env_ad(n, 0.004, 0.06)
def boom(g=1.0, d=2.4):
    n = int(d * SR); t = np.arange(n) / SR
    sub = np.sin(2 * np.pi * (48 * np.exp(-t * 0.6)) * t) * env_ad(n, 0.005, 0.9)
    return g * (sub + lp_fast(hp_fast(noise(n), 300), 2500) * env_ad(n, 0.01, 0.3) * 0.3)
def whoosh(d=0.45, g=1.0, lo=300, hi=3000):
    n = int(d * SR); tt = np.arange(n) / SR
    return g * hp_fast(lp_fast(noise(n), hi), lo) * np.sin(np.pi * tt / d) ** 2
def step(g, bright=2200):
    n = int(0.14 * SR); tt = np.arange(n) / SR
    return g * (lp_fast(noise(n), bright) * env_ad(n, 0.001, 0.022) + np.sin(2 * np.pi * (80 + 20 * rng.random()) * tt) * env_ad(n, 0.002, 0.035) * 0.9)
def squeak(g=0.2):
    n = int((0.06 + 0.06 * rng.random()) * SR); tt = np.arange(n) / SR; f = 900 + 500 * rng.random()
    return g * np.sin(2 * np.pi * np.cumsum(f + 300 * tt / tt[-1]) / SR) * np.sin(np.pi * tt / tt[-1]) * (0.6 + 0.4 * lp_fast(noise(n), 60) / 0.1)
def breath(d, g, inh=False):
    n = int(d * SR); tt = np.arange(n) / SR; e = np.sin(np.pi * tt / d) ** (1.5 if inh else 0.8)
    return g * hp_fast(lp_fast(noise(n), 2400 if inh else 1600), 350) * e
def creak(d=0.8, f0=260, g=0.4):
    n = int(d * SR); tt = np.arange(n) / SR
    c = np.sin(2 * np.pi * np.cumsum(f0 + 90 * np.sin(2 * np.pi * 3.1 * tt)) / SR) * lp_fast(noise(n), 900) * 2
    return g * lp_fast(c, 1500) * np.sin(np.pi * tt / d)
def latch(g=0.5):  # metal handle / latch clack: short inharmonic burst, no ring
    n = int(0.05 * SR); tt = np.arange(n) / SR
    x = sum(np.sin(2 * np.pi * f * tt + rng.random() * 6) for f in (1730, 2410, 3190)) / 3 * env_ad(n, 0.0005, 0.008)
    return g * (x + hp_fast(noise(n), 1500) * env_ad(n, 0.0005, 0.004) * 0.6 + np.sin(2 * np.pi * 160 * tt) * env_ad(n, 0.001, 0.015) * 0.5)
def hammer(g=1.0, depth=0.0):  # outside, through the door: strike click + wood body + a tiny dull nail tick
    n = int(0.5 * SR); tt = np.arange(n) / SR
    click = hp_fast(noise(n), 2000) * env_ad(n, 0.0002, 0.003) * 0.7
    body = np.sin(2 * np.pi * (140 + 40 * depth) * tt) * env_ad(n, 0.001, 0.05) + 0.5 * np.sin(2 * np.pi * (230 + 60 * depth) * tt) * env_ad(n, 0.001, 0.03)
    tick = np.sin(2 * np.pi * (2600 + 900 * depth) * tt) * env_ad(n, 0.0003, 0.012) * 0.25
    rattle = lp_fast(noise(n), 1200) * env_ad(n, 0.004, 0.06) * 0.35  # the door shivering in its frame
    x = click + body + tick + rattle
    return g * lp_fast(x, 3200, 1)
def fist(g=1.0):
    n = int(0.45 * SR); tt = np.arange(n) / SR
    return g * (np.sin(2 * np.pi * (75 - 20 * tt) * tt) * env_ad(n, 0.002, 0.09) + lp_fast(noise(n), 700) * env_ad(n, 0.001, 0.05) * 0.8 + lp_fast(noise(n), 1500) * env_ad(n, 0.01, 0.12) * 0.25)
def trickle(d=0.7, g=0.15):  # dust / grit falling off the lintel
    n = int(d * SR); x = np.zeros(n)
    for k in rng.integers(0, n - 200, int(60 * d)): x[k:k + 60] += hp_fast(noise(60), 3000) * rng.random()
    return g * x * np.exp(-np.arange(n) / SR / (d / 2.5))
def crick(g=0.6):
    m = int(0.02 * SR); return g * hp_fast(noise(m), 1800) * env_ad(m, 0.001, 0.006)


def shatter(g=1.0, d=1.8):  # glass: hard crack + bright noisy burst + falling shards tinkling (inharmonic, short, no ring)
    n = int(d * SR); tt = np.arange(n) / SR
    crack = hp_fast(noise(n), 2500) * env_ad(n, 0.0003, 0.05) * 1.2
    burst = hp_fast(noise(n), 1200) * env_ad(n, 0.002, 0.25) * 0.7
    x = crack + burst
    for k in rng.integers(int(0.05 * SR), n - 3000, 70):
        m = 2000; t2 = np.arange(m) / SR; f = 2500 + 4500 * rng.random()
        x[k:k + m] += 0.25 * rng.random() * np.sin(2 * np.pi * f * t2) * np.exp(-t2 / 0.006) * np.exp(-k / SR / 0.7)
    return g * x
def splinter(g=1.0):  # boards splitting
    n = int(0.5 * SR); x = np.zeros(n)
    for k in rng.integers(0, int(0.25 * SR), 14): m = 900; x[k:k + m] += lp_fast(noise(m), 2500) * env_ad(m, 0.0005, 0.01) * rng.random()
    f_ = fist(0.8); x[:len(f_)] += f_; return g * x
def pop(g=1.0):  # bulb pop + fizz
    n = int(0.6 * SR); tt = np.arange(n) / SR
    return g * (hp_fast(noise(n), 1500) * env_ad(n, 0.0002, 0.01) * 1.3 + hp_fast(noise(n), 3000) * (rng.random(n) < 0.02) * np.exp(-tt / 0.2) * 0.8)
def squeal(g=0.3, d=0.7):  # palm dragging on glass
    n = int(d * SR); tt = np.arange(n) / SR; f = 1500 + 300 * np.sin(2 * np.pi * 5 * tt)
    return g * np.sin(2 * np.pi * np.cumsum(f) / SR) * (0.5 + 0.5 * lp_fast(noise(n), 30) / 0.05).clip(0, 1.5) * np.sin(np.pi * tt / d)

RUN0 = ls(2, 0.45)
SMASH = ls(4, SMOFF)
SMILE = ls(12, 0.9); CRACK = ls(13, 1.35); OUT = ls(14, 0.95); BACK = ls(15, -0.12); FACE = ls(16, 0.2)
CREAK = wt(8, "creaked"); REVEAL = ls(9, 0.05)
json.dump({"smash": SMASH, "out": OUT, "face": FACE, "reveal": REVEAL}, open(HERE + "/beats.json", "w"))
END = DUR
HITS = [(0.02, 1.2), (SMASH, 1.6), (REVEAL, 1.4), (CRACK, 1.3), (FACE, 1.9)]
# ---------------- score ----------------
drone = (np.sin(2 * np.pi * 46 * t_all) + 0.7 * np.sin(2 * np.pi * 46.3 * t_all) + 0.5 * np.sin(2 * np.pi * 65.4 * t_all + 1) + 0.3 * np.sin(2 * np.pi * 97.9 * t_all))
drone *= 0.55 + 0.45 * np.sin(2 * np.pi * 0.09 * t_all) ** 2
# held breath: the score drops out before every scare and in the blackout
sil = np.ones(N)
for a, b in [(SMASH - 0.7, SMASH), (CREAK - 0.9, CREAK), (REVEAL - 0.8, REVEAL), (CRACK - 0.9, CRACK), (OUT + 0.05, BACK), (FACE - 1.0, FACE)]:
    sil *= 1 - 0.95 * np.interp(t_all, [a - 0.15, a, b - 0.02, b], [0, 1, 1, 0])
music += 0.17 * drone * sil * np.interp(t_all, [0, REVEAL, FACE, END], [0.8, 1.0, 1.3, 1.3])
music += 0.06 * hp_fast(lp_fast(noise(N), 2600), 900) * sil
for bt in np.arange(RUN0, RUN0 + 1.9, 0.25): add(music, bt, thump(0.5, 70)); add(music, bt + 0.125, thump(0.22, 90))
n = int((CRACK - REVEAL) * SR); tt = np.arange(n) / SR
add(music, REVEAL, 0.05 * sum(np.sin(2 * np.pi * f * tt) for f in (1174.7, 1244.5, 1318.5)) / 3 * (tt / tt[-1]) ** 2)
bt = ls(15)
while bt < END - 0.3:
    k = np.clip((bt - ls(15)) / (END - ls(15)), 0, 1)
    if not (FACE - 1.0 < bt < FACE + 0.4): add(music, bt, thump(0.8 + 0.3 * k)); add(music, bt + 0.22, thump(0.5 + 0.25 * k))
    bt += 0.85 - 0.4 * k
for t0 in (SMASH, REVEAL, CRACK, FACE): add(music, t0 - 0.9, 0.3 * whoosh(0.9, 1, 200, 1500)[::-1])
# music ducks 6 dB under every hit (hits themselves go on their own bus at full level)
hd = np.ones(N)
for t0, _ in HITS: hd = np.minimum(hd, np.interp(t_all, [t0 - 0.05, t0, t0 + 0.8, t0 + 1.4], [1, 0.5, 0.5, 1]))
music *= hd
hits = np.zeros(N)
for t0, g in HITS: add(hits, t0, boom(g))
# ---------------- SFX ----------------
wind_k = np.interp(t_all, [0, SMASH, SMASH + 0.05, OUT, OUT + 0.05, BACK, END], [0.25, 0.25, 1.4, 1.0, 0.1, 1.0, 1.0])
sfx += (0.06 * lp_fast(noise(N), 160) + 0.02 * lp_fast(noise(N), 900)) * np.maximum(sil, 0.15)
sfx += 0.07 * lp_fast(hp_fast(noise(N), 200), 900) * (0.5 + 0.5 * np.sin(2 * np.pi * 0.13 * t_all) ** 2) * wind_k
# 1. the run into the kitchen: four kids
for k in range(4):
    t0 = RUN0 + 0.18 * k; per = 0.26 + 0.03 * k
    for st_ in np.arange(t0, t0 + 1.6, per): add(sfx, st_ + 0.02 * rng.random(), step(0.45 + 0.15 * rng.random()))
    for st_ in np.arange(t0 + 0.1, t0 + 1.6, 0.5): add(sfx, st_, whoosh(0.18, 0.12, 600, 4000))
for x in (RUN0 + 0.4, RUN0 + 1.0): add(sfx, x, squeak(0.14))
for k, x in enumerate(np.arange(RUN0 + 0.3, ls(4), 0.45)): add(sfx, x, breath(0.2, 0.25, k % 2 == 0))
# 2. the boarded window: a board rattles
add(sfx, ls(3, 0.6), creak(0.5, 300, 0.35)); add(sfx, ls(3, 0.7), latch(0.3))
# 3. the chair: scrape, lift, the swing, then the smash
n = int(0.5 * SR); tt = np.arange(n) / SR
add(sfx, wt(4, "grabbed") - 0.05, 0.5 * lp_fast(hp_fast(noise(n), 300), 1800) * np.sin(np.pi * tt / 0.5) * (0.6 + 0.4 * np.sin(2 * np.pi * 23 * tt)))
add(sfx, SMASH - 0.3, whoosh(0.3, 0.6, 300, 2500))
add(hits, SMASH, shatter(1.3)); add(hits, SMASH + 0.03, splinter(1.0)); add(sfx, SMASH + 0.5, trickle(1.2, 0.3))
add(sfx, SMASH + 0.35, whoosh(1.6, 0.35, 150, 1200))  # cold air rushing in
for x in (SMASH + 0.7, SMASH + 0.95): add(sfx, x, fist(0.5))  # boards land on the floor
for k, x in enumerate(np.arange(ls(5), ls(6), 0.55)): add(sfx, x, breath(0.25, 0.22, k % 2 == 0))
# 4. the floor creaks behind them; a step in the doorway
add(hits, CREAK, creak(1.3, 180, 3.0)); add(hits, CREAK + 0.5, creak(0.9, 150, 2.0)); add(sfx, ls(9, -0.4), step(0.5, 1100))
# 5. too tall: the door frame groans as she bends
add(sfx, ls(11, 1.8), creak(1.2, 140, 0.5))
for k in range(8): add(sfx, ls(11, 2.4) + 0.16 * k + 0.05 * rng.random(), crick(0.7))
# 6. the smile: wet click; the whisper
m = int(0.03 * SR); add(sfx, SMILE, 0.8 * lp_fast(noise(m), 2500) * env_ad(m, 0.001, 0.01))
add(sfx, ls(12, 0.6), whoosh(1.4, 0.1, 500, 3000))
# 7. lights out: bulb pop, then nothing; lights back: a mains hum swell
add(hits, OUT, pop(1.0))
n = int(1.0 * SR); tt = np.arange(n) / SR
add(sfx, BACK, 0.12 * (np.sin(2 * np.pi * 50 * tt) + 0.5 * np.sin(2 * np.pi * 100 * tt)) * np.minimum(1, tt / 0.05) * np.exp(-tt / 0.6))
# 8. her face at the window: palms slap the glass and drag
add(hits, FACE, fist(1.3)); add(hits, FACE + 0.08, fist(1.0)); add(sfx, FACE + 0.3, squeal(0.35, 0.9))
# 9. after the question: two knocks on the glass
LAST = ls(17) + 3.4
if LAST < END - 0.6: add(sfx, LAST, latch(0.9)); add(sfx, LAST, fist(0.6)); add(sfx, LAST + 0.4, latch(0.7)); add(sfx, LAST + 0.4, fist(0.45))
# ---------------- mix ----------------
voice = read_wav(f"{HERE}/../voice/voice.wav")
if len(voice) < N: voice = np.pad(voice, (0, N - len(voice)))
voice = voice[:N].astype(np.float64)
voice /= np.max(np.abs(voice)) + 1e-9
voice *= 0.82
ve = lp_fast(np.abs(voice), 8, passes=3); ve /= ve.max() + 1e-9
music *= 1 - 0.55 * np.clip(ve * 2.5, 0, 1)
sfx *= 1 - 0.3 * np.clip(ve * 2.5, 0, 1)
music *= 0.27 * 10 ** (3 / 20); sfx *= 0.42; hits *= 0.36  # new rule: SFX and hits at full level (no -6 dB)
bed = music + sfx + hits
d = int(0.011 * SR)
L = voice + bed + 0.15 * np.roll(music, d)
R = voice + bed + 0.15 * np.roll(music, -d)
mix = np.stack([L, R], 1)
mix /= max(1.0, np.max(np.abs(mix)) / 0.95)
write_wav(f"{HERE}/mix.wav", mix)
write_wav(f"{HERE}/stem_music.wav", np.clip(music, -1, 1)); write_wav(f"{HERE}/stem_sfx.wav", np.clip(sfx + hits, -1, 1))
print("mix", mix.shape, "peak", float(np.max(np.abs(mix))))
