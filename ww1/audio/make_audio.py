"""The Elevator Button: real CC0 recordings + synth score + whispered thoughts (no bells/dings). Times from voice/starts.json."""
import json, wave, sys, os
import numpy as np
SR = 48000
ST = json.load(open(os.path.dirname(os.path.abspath(__file__)) + "/../voice/starts.json"))
LS = ST["line_starts"]; DUR = ST["total_frames"] / 30; VEND = ST["dur"]; T_INSIDE = ST.get("inside", 50.64)
N = int(DUR * SR)
rng = np.random.default_rng(21)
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



def ls(i, d=0.0): return (0 if i <= 1 else LS[i - 2]) + d
_ = json.load(open(__import__('os').path.dirname(__import__('os').path.abspath(__file__)) + '/../voice/starts.json')).get('smoff', 1.75)
import os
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
def metal(g=1.0, f0=180, d=1.6):  # struck/snapping metal: inharmonic decaying modes + a sharp transient (no musical ring)
    n = int(d * SR); tt = np.arange(n) / SR
    y = sum(a * np.sin(2 * np.pi * f0 * r * tt + r) * np.exp(-tt / (d * a)) for r, a in ((1, .5), (2.76, .3), (5.4, .2), (8.93, .12), (13.3, .07)))
    return g * (0.6 * y / 1.2 + hp_fast(noise(n), 2000) * env_ad(n, 0.0003, 0.02))
def rustle(g=0.5, d=0.5):  # suit fabric dragging / gripping
    n = int(d * SR); tt = np.arange(n) / SR
    return g * hp_fast(lp_fast(noise(n), 3500), 700) * (0.5 + 0.5 * lp_fast(rng.random(n), 25) / 0.5) * np.sin(np.pi * tt / d)
def helmet(x):  # inside a helmet: a tiny hard room, a little muffled
    m = int(0.09 * SR); ir = noise(m) * np.exp(-np.arange(m) / SR / 0.018); ir = lp_fast(ir, 2500); ir[0] = 4; ir /= np.abs(ir).sum() / 6
    L = len(x) + m; F = 1 << (L - 1).bit_length(); return np.fft.irfft(np.fft.rfft(x, F) * np.fft.rfft(ir, F), F)[:len(x)]
def pop(g=1.0):  # bulb pop + fizz
    n = int(0.6 * SR); tt = np.arange(n) / SR
    return g * (hp_fast(noise(n), 1500) * env_ad(n, 0.0002, 0.01) * 1.3 + hp_fast(noise(n), 3000) * (rng.random(n) < 0.02) * np.exp(-tt / 0.2) * 0.8)
def squeal(g=0.3, d=0.7):  # palm dragging on glass
    n = int(d * SR); tt = np.arange(n) / SR; f = 1500 + 300 * np.sin(2 * np.pi * 5 * tt)
    return g * np.sin(2 * np.pi * np.cumsum(f) / SR) * (0.5 + 0.5 * lp_fast(noise(n), 30) / 0.05).clip(0, 1.5) * np.sin(np.pi * tt / d)


def ls(i, d=0.0): return (0 if i <= 1 else LS[i - 2]) + d
def alarm(d=1.6, g=1.0):  # harsh pulsing phone alarm: buzzy saw pair, fast on/off gating (not the real EAS tones, no bell)
    n = int(d * SR); tt = np.arange(n) / SR
    f = np.where((tt * 4) % 1 < 0.5, 610, 690)
    ph = np.cumsum(f) / SR
    saw = 2 * (ph % 1) - 1 + 0.6 * (2 * ((ph * 1.5) % 1) - 1)
    gate = ((tt * 8) % 1 < 0.72).astype(float)
    return g * lp_fast(saw, 4200, 1) * lp_fast(gate, 200, 1) * np.minimum(1, tt / 0.01) * np.minimum(1, (d - tt) / 0.05)
def vibrate(d=0.5, g=0.6):  # phone buzzing on a hand/table
    n = int(d * SR); tt = np.arange(n) / SR
    return g * lp_fast(np.sign(np.sin(2 * np.pi * 170 * tt)), 900) * (((tt * 5) % 1) < 0.7) * np.minimum(1, tt / 0.01)
def tick(g=0.25):
    m = int(0.025 * SR); tt = np.arange(m) / SR; return g * np.sin(2 * np.pi * 1100 * tt) * env_ad(m, 0.0005, 0.004)


# ---------------- beats (ww1: Sarajevo 1914) ----------------
THROW = 14.78; BOUNCE = 16.31; BLOWS = 17.45; JUMP = 20.62; DEEP = 26.82; WRONG = 33.13; STOPS = 34.21; REV = 34.71; PRINC = 36.33; SHOT1 = 37.49; SHOT2 = 37.69
THEN = 38.53; DOMS = [41.19, 41.65, 42.61, 43.87, 45.31, 46.63, 47.17]; FIVE = 47.97; WAR = 50.12; CAR = 51.35; ELEVEN = 55.12; END = DUR
HITS = [(0.02, 0.9), (BLOWS, 1.3), (SHOT1, 1.4), (SHOT2, 1.2), (WAR, 1.3), (ELEVEN, 1.0)]
json.dump({"hits": HITS}, open(HERE + "/beats.json", "w"))
music = np.zeros(N); sfx = np.zeros(N)
import sys as _sys; _sys.path.insert(0, HERE + "/../../scripts"); import realsfx as rs
BOOMS = ['kit/cinematic-hits/cinematic-slam-big', 'kit/cinematic-hits/cinematic-drum-big', 'kit/cinematic-hits/cinematic-metal-big', 'kit/cinematic-hits/cinematic-slam-massive']
def tone(f, d, g=1.0, harm=(1, .5, .25), a=0.01, r=None):
    n = int(d * SR); tt = np.arange(n) / SR; x = sum(h * np.sin(2 * np.pi * f * (k + 1) * tt) for k, h in enumerate(harm))
    return g * x * env_ad(n, a, r if r else d * 0.8)
def snare(g=0.5): n = int(0.18 * SR); return g * (hp_fast(noise(n), 1500) * env_ad(n, 0.001, 0.12) + 0.5 * np.sin(2 * np.pi * 190 * np.arange(n) / SR) * env_ad(n, 0.001, 0.05))
def kick(g=0.8): n = int(0.25 * SR); tt = np.arange(n) / SR; return g * np.sin(2 * np.pi * (50 + 90 * np.exp(-tt * 30)) * tt) * env_ad(n, 0.002, 0.2)
NOTE = lambda m: 440 * 2 ** ((m - 69) / 12)
# a jaunty 2/4 march in F (oom-pah + piccolo tune) for the parade, minor and slow after the shots, snare-only drive under the dominoes, full march for the soldiers
BPM = 112; bt = 60 / BPM
tune = [77, 77, 81, 79, 77, 74, 72, 74, 77, 77, 81, 84, 82, 81, 79, 77]
t0 = 0.0; k = 0
while t0 < SHOT1 - 0.4:
    bass = [41, 48][k % 2]; add(music, t0, tone(NOTE(bass), bt * 0.8, 0.5, (1, .6, .3))); add(music, t0 + bt / 2, tone(NOTE(bass + 12 + 4 * (k % 4 == 1)), bt * 0.35, 0.25))
    add(music, t0, tone(NOTE(tune[k % 16]), bt * 0.9, 0.16, (1, .2, .05)))
    if k % 2 == 0: add(music, t0, snare(0.18)); add(music, t0 + bt * 0.75, snare(0.1))
    t0 += bt; k += 1
    if BLOWS - 0.25 < t0 < BLOWS + 1.6: t0 = BLOWS + 1.6
sad = [65, 68, 72, 70, 68, 67, 65, 63]
t0 = THEN + 0.2; k = 0
while t0 < FIVE - 0.3:
    add(music, t0, tone(NOTE(41 - 12 * 0 if k % 2 == 0 else 36), bt * 1.8, 0.5, (1, .5, .2))); add(music, t0, tone(NOTE(sad[k % 8]), bt * 1.9, 0.12, (1, .3, .1), 0.08))
    t0 += bt * 2; k += 1
t0 = THEN + 1.0
while t0 < FIVE: add(music, t0, snare(0.12 + 0.1 * (t0 - THEN) / (FIVE - THEN))); t0 += bt / 2
t0 = FIVE; k = 0
while t0 < CAR - 0.2:
    add(music, t0, kick(0.7)); add(music, t0, snare(0.25)); add(music, t0 + bt / 2, snare(0.14)); add(music, t0, tone(NOTE([41, 36][k % 2]), bt * 0.8, 0.5, (1, .6, .3)))
    t0 += bt; k += 1
t0 = CAR + 0.3; k = 0
while t0 < END - 0.4: add(music, t0, tone(NOTE([65, 69, 72, 77][k % 4]), bt * 1.4, 0.1, (1, .2), 0.05)); t0 += bt; k += 1
hd = np.ones(N)
for h, _ in HITS: hd = np.minimum(hd, np.interp(t_all, [h - 0.05, h, h + 0.8, h + 1.4], [1, 0.45, 0.45, 1]))
music *= hd
hits = np.zeros(N)
for j, (h, g) in enumerate(HITS): add(hits, h, 0.6 * rs.like(rs.cut(BOOMS[j % len(BOOMS)]), boom(g))); add(hits, h, 0.4 * boom(g))
# ---------------- SFX ----------------
crowd = lp_fast(noise(N), 1400) - lp_fast(noise(N), 200); cr = np.interp(t_all, [0, 1, BLOWS, BLOWS + 0.5, 30, 32, THEN, THEN + 0.1], [0.6, 1, 1, 1.4, 1, 0.5, 0.5, 0])
sfx += 0.13 * crowd * cr
eng = np.sin(2 * np.pi * 26 * t_all + 3 * np.sin(2 * np.pi * 4 * t_all)) * (0.6 + 0.4 * np.sign(np.sin(2 * np.pi * 13 * t_all))) * lp_fast(noise(N), 200) * 4
sfx += 0.06 * eng * np.interp(t_all, [0, 18, 19, 27.5, 28, 37.6, 38], [1, 1, 0, 0, 1, 1, 0])
for k in range(3): add(sfx, 0.3 + k * 0.9, 0.2 * hp_fast(noise(int(0.6 * SR)), 900) * env_ad(int(0.6 * SR), 0.2, 0.3))  # cheering
add(sfx, THROW, whoosh(0.5, 0.8, 400, 3000)); add(sfx, BOUNCE, metal(0.6, 320, 0.5)); add(sfx, BLOWS, boom(1.4, 2.8)); add(sfx, BLOWS + 0.05, shatter(0.5, 1.2))
add(sfx, 19.4, tone(220, 0.2, 0.15, (1, 1, 1)))  # gulp
add(sfx, JUMP, whoosh(0.6, 0.6, 300, 2000)); n = int(0.9 * SR); add(sfx, JUMP + 0.72, 0.8 * lp_fast(noise(n), 2500) * env_ad(n, 0.005, 0.5))
for x in (DEEP - 0.05, DEEP + 0.25): n = int(0.25 * SR); add(sfx, x, 0.35 * lp_fast(noise(n), 1800) * env_ad(n, 0.003, 0.15))
n = int(0.9 * SR); add(sfx, STOPS - 0.6, 0.35 * hp_fast(noise(n), 2500) * env_ad(n, 0.05, 0.5))  # brakes
add(sfx, REV, metal(0.4, 140, 0.4)); add(sfx, REV + 0.05, thump(0.4, 60, 0.2))
for x in (SHOT1, SHOT2): add(sfx, x, thump(1.4, 80, 0.3)); n = int(0.5 * SR); add(sfx, x, 1.0 * noise(n) * env_ad(n, 0.0005, 0.25))
for k in range(26): add(sfx, SHOT1 + 0.05 + k * 0.045, 0.12 * hp_fast(noise(int(0.06 * SR)), 1200) * env_ad(int(0.06 * SR), 0.005, 0.04))  # wings
for x in DOMS: add(sfx, x + 0.5, thump(0.7, 110, 0.15)); add(sfx, x + 0.5, 0.4 * hp_fast(noise(int(0.08 * SR)), 1500) * env_ad(int(0.08 * SR), 0.001, 0.05))
t0 = FIVE
while t0 < CAR - 0.2: add(sfx, t0, 0.45 * lp_fast(noise(int(0.12 * SR)), 1500) * env_ad(int(0.12 * SR), 0.002, 0.08)); t0 += bt / 2
add(sfx, ELEVEN, whoosh(0.7, 0.5, 200, 1200))
# ---------------- mix ----------------
voice = read_wav(f"{HERE}/../voice/voice.wav")
if len(voice) < N: voice = np.pad(voice, (0, N - len(voice)))
voice = voice[:N].astype(np.float64); voice /= np.max(np.abs(voice)) + 1e-9; voice *= 0.82
ve = lp_fast(np.abs(voice), 8, passes=3); ve /= ve.max() + 1e-9
music *= 1 - 0.55 * np.clip(ve * 2.5, 0, 1); sfx *= 1 - 0.45 * np.clip(ve * 2.5, 0, 1)
music *= 0.42 * 10 ** (3 / 20); sfx *= 0.42 * 10 ** (-6 / 20) * 1.6; hits *= 0.3
bed = music + sfx + hits
d = int(0.011 * SR)
mix = np.stack([voice + bed + 0.15 * np.roll(music, d), voice + bed + 0.15 * np.roll(music, -d)], 1)
mix /= max(1.0, np.max(np.abs(mix)) / 0.95)
write_wav(f"{HERE}/mix.wav", mix)
write_wav(f"{HERE}/stem_music.wav", np.clip(music, -1, 1)); write_wav(f"{HERE}/stem_sfx.wav", np.clip(sfx + hits, -1, 1))
print("mix", mix.shape, "peak", float(np.max(np.abs(mix))))
