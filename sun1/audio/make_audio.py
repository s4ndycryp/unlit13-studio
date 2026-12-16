"""Every Room: synthesized score + foley (numpy only, no samples, NO bells/dings). Times from voice/starts.json."""
import json, wave, sys, os
import numpy as np
SR = 48000
ST = json.load(open(os.path.dirname(os.path.abspath(__file__)) + "/../voice/starts.json"))
LS = ST["line_starts"]; DUR = ST["total_frames"] / 30; VEND = ST["dur"]; T_INSIDE = ST["inside"]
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

W = json.load(open(os.path.dirname(os.path.abspath(__file__)) + "/../voice/linewords.json"))
OFF = 27.02; SCREAM = 30.73; COLD = 32.93; MOVES = 36.36; TALL = 38.42; PALE = 39.34; COVERED = 40.2; FIN = ls(14); TURN = ls(15, 0.1); PHONE = 48.83; STEPIN = ls(16, 0.2); FLASH = T_INSIDE
RUN = 18.64; PEOPLE = 19.62; BIRDS = 23.48
END = DUR
HITS = [(0.02, 1.0), (OFF, 1.9), (MOVES, 1.1), (TALL, 1.3), (FIN, 1.6), (PHONE, 1.1), (STEPIN, 1.2), (FLASH, 1.3)]
json.dump({"off": OFF, "scream": SCREAM, "moves": MOVES, "tall": TALL, "fin": FIN, "phone": PHONE, "flash": FLASH}, open(HERE + "/beats.json", "w"))
day = (t_all < OFF).astype(float)
# ---------------- score ----------------
import sys as _sys; _sys.path.insert(0, HERE + "/../../scripts"); import realsfx as rs  # real CC0 recordings from sfxlib/
_h0 = rs.onset('146765'); HB = rs.cut('146765', _h0 - 0.03, 0.62, fi=0.004, fo=0.12)  # one real lub-dub
BOOMS = ['kit/cinematic-hits/cinematic-slam-big', 'kit/cinematic-hits/cinematic-metal-big', 'kit/cinematic-hits/cinematic-drum-big', 'kit/cinematic-hits/cinematic-slam-massive']
ICE = [rs.cut(k, rs.onset(k, 0.5) - 0.02, 0.5) for k in ('403615', '518797', '380389')]  # real steps on ice / frozen ground
drone = (np.sin(2 * np.pi * 41.2 * t_all) + 0.7 * np.sin(2 * np.pi * 41.45 * t_all) + 0.5 * np.sin(2 * np.pi * 61.7 * t_all + 1) + 0.3 * np.sin(2 * np.pi * 87.3 * t_all))
drone *= 0.55 + 0.45 * np.sin(2 * np.pi * 0.11 * t_all) ** 2
sil = np.ones(N)
for a0, b0 in [(OFF - 0.8, OFF), (MOVES - 0.5, MOVES), (FIN - 0.7, FIN), (STEPIN - 0.4, STEPIN), (FLASH - 0.8, FLASH)]:
    sil *= 1 - 0.95 * np.interp(t_all, [a0 - 0.15, a0, b0 - 0.02, b0], [0, 1, 1, 0])
sil *= 1 - 0.9 * np.interp(t_all, [OFF, OFF + 0.01, SCREAM - 0.6, SCREAM], [0, 1, 1, 0])  # the dead silence after the sky goes
music += 0.17 * drone * sil * np.interp(t_all, [0, 8, OFF, FIN, END], [0.55, 0.7, 0.85, 1.2, 1.3])
music += 0.04 * hp_fast(lp_fast(noise(N), 2600), 900) * sil * (1 - day)
n = int((END - COLD) * SR); tt = np.arange(n) / SR   # a high thin dissonant pad once it gets cold
add(music, COLD, 0.035 * sum(np.sin(2 * np.pi * f * tt) for f in (1108.7, 1174.7)) / 2 * np.minimum(1, tt / 2) * np.minimum(1, (n / SR - tt) / 0.5))
bt = ls(4)
while bt < END - 0.3:  # heartbeat from "eight minutes", faster to the end
    k = np.clip((bt - ls(4)) / (END - ls(4)), 0, 1)
    if not any(h - 0.9 < bt < h + 0.3 for h, _ in HITS) and not (OFF < bt < SCREAM - 0.3): add(music, bt - 0.03, rs.like(HB, thump(0.6 + 0.5 * k)))  # real heartbeat
    bt += 0.95 - 0.45 * k
for t0, _ in HITS[1:]: rw = rs.cut('kit/reverse-whooshes/reverse-whoosh-long-soft', fo=0.01); add(music, t0 - len(rw) / SR, rs.like(rw, 0.3 * whoosh(0.9, 1, 200, 1500)))
hd = np.ones(N)
for t0, _ in HITS: hd = np.minimum(hd, np.interp(t_all, [t0 - 0.05, t0, t0 + 0.8, t0 + 1.4], [1, 0.5, 0.5, 1]))
music *= hd
hits = np.zeros(N)
for j, (t0, g) in enumerate(HITS): add(hits, t0, 0.6 * rs.like(rs.cut(BOOMS[j % len(BOOMS)]), boom(g))); add(hits, t0, 0.4 * boom(g))  # real slam/metal on a synth sub
# ---------------- SFX ----------------
def chirp(g=0.12):  # a small bird: quick FM sweep, two or three notes (soft, no bell)
    m = int(0.09 * SR); tt = np.arange(m) / SR; f = 3200 + 1600 * rng.random()
    return g * np.sin(2 * np.pi * np.cumsum(f + 2200 * np.sin(np.pi * tt / tt[-1]) * (1 if rng.random() < 0.5 else -0.6)) / SR) * np.sin(np.pi * tt / tt[-1]) ** 2
def scream(d=1.4, g=0.2, f0=620):  # a distant scream: a breathy formant swept up then down, with wobble, far away
    m = int(d * SR); tt = np.arange(m) / SR; f = f0 * (1 + 0.5 * np.sin(np.pi * tt / d)) * (1 + 0.03 * np.sin(2 * np.pi * 6 * tt))
    ph = 2 * np.pi * np.cumsum(f) / SR; v = np.sin(ph) + 0.5 * np.sin(2 * ph) + 0.3 * np.sin(3 * ph)
    return g * lp_fast(0.6 * v + 0.6 * hp_fast(lp_fast(noise(m), 3000), 500), 2600) * np.sin(np.pi * tt / d) ** 0.6
def crackle(d, g):  # ice forming: sparse sharp ticks
    m = int(d * SR); x = np.zeros(m)
    for k in rng.integers(0, m - 400, int(28 * d)): x[k:k + 400] += hp_fast(noise(400), 2500) * env_ad(400, 0.0002, 0.003) * rng.random()
    return g * x
city = 0.05 * lp_fast(noise(N), 140) + 0.02 * lp_fast(noise(N), 700)  # traffic hum
sfx += rs.like(rs.loop('262589', N), city, 'rms') * day + (0.04 * lp_fast(noise(N), 90)) * (1 - day) * np.interp(t_all, [OFF, SCREAM, END], [0.2, 1, 1])
for k in range(3): add(sfx, 3 + 9 * k, 0.5 * rs.like(rs.loop('262589', int(2.4 * SR), 10 + 7 * k), 0.05 * whoosh(2.4, 1, 150, 900), 'rms'))  # passing traffic swells
_bd = rs.loop('425168', int(BIRDS * SR)); _bd *= np.interp(np.arange(len(_bd)) / SR, [0, BIRDS - 0.6, BIRDS], [1, 1, 0]); add(sfx, 0, rs.like(_bd, 0.12 * np.ones(int(0.3 * SR)), 'rms') * 0.35)  # real birdsong by day
pp = lp_fast(noise(N), 6) * hp_fast(lp_fast(noise(N), 1800), 250)  # lunch crowd murmur
sfx += rs.like(rs.loop('455732', N), 0.25 * pp / (np.abs(pp).max() + 1e-9), 'rms') * np.interp(t_all, [PEOPLE - 1.5, PEOPLE, OFF - 0.01, OFF], [0, 1, 1, 0])
for k, x in enumerate(np.arange(PEOPLE + 0.4, OFF - 0.6, 1.3)): add(sfx, x, scream(0.35, 0.05, 900 + 200 * (k % 3)))  # little laughs
_st = [rs.onset('565720', 0.4, a) for a in np.arange(0.5, 12, 0.55)]
for k, x in enumerate(np.arange(RUN, RUN + 1.8, 0.31)): add(sfx, x, rs.like(rs.cut('565720', _st[k % len(_st)] - 0.01, 0.28), step(0.5, 2600)))  # real steps, running out
add(hits, OFF, thump(1.4, 45, 0.7)); add(sfx, OFF, rs.like(rs.cut('630551', rs.onset('630551', 0.3) - 0.05, 2.5, fo=0.6), pop(0.6)))  # the sky switches off: a real power-down
n = int(0.9 * SR); tt = np.arange(n) / SR; add(sfx, OFF, 0.5 * np.sin(2 * np.pi * np.cumsum(220 * np.exp(-tt * 3)) / SR) * np.exp(-tt / 0.4))
_lb = 0.5 * lp_fast(np.sign(np.sin(2 * np.pi * 100 * np.arange(int(3 * SR)) / SR)), 900) * 0.15 * np.exp(-np.arange(int(3 * SR)) / SR / 1.2); add(sfx, SCREAM - 0.45, rs.like(rs.cut('139969', 1, 3, fo=1.5) * np.exp(-np.arange(int(3 * SR)) / SR / 1.2), _lb, 'rms'))  # real lamps buzzing on
for k in range(6): add(sfx, SCREAM + k * 0.45 + 0.2 * rng.random(), scream(1.2 + 0.6 * rng.random(), 0.16 - 0.015 * k, 520 + 160 * rng.random()))
add(sfx, COLD, rs.like(rs.loop('452252', int((END - COLD) * SR)), crackle(END - COLD, 0.12), 'rms'))  # real ice cracking
add(sfx, COLD, 0.08 * whoosh(4, 1, 300, 2500))  # frost forming, cold wind
for j, x in enumerate((MOVES, MOVES + 0.7, MOVES + 1.4)): add(sfx, x, rs.like(ICE[j % 3], creak(0.5, 110, 0.5))); add(sfx, x, 0.4 * creak(0.5, 110, 0.5))  # real icy steps
for j, x in enumerate((STEPIN, STEPIN + 0.8, STEPIN + 1.6)): add(sfx, x, rs.like(ICE[(j + 1) % 3], creak(0.5, 110, 0.6))); add(sfx, x, 0.4 * creak(0.5, 110, 0.6))
add(sfx, TURN, creak(1.2, 85, 0.6)); add(sfx, TURN, rs.like(rs.cut('452252', rs.onset('452252', 0.5) - 0.02, 1.0), crackle(1.0, 0.5), 'rms'))  # its neck turning, real ice splitting
for k, x in enumerate(np.arange(0.2, ls(3), 0.55)): add(sfx, x, breath(0.32, 0.2, k % 2 == 0))  # panicked from frame 0
for k, x in enumerate(np.arange(SCREAM, END - 0.6, 0.85)): add(sfx, x, breath(0.45, 0.17 + 0.05 * (x > FIN), k % 2 == 0))
# ---------------- mix ----------------
voice = read_wav(f"{HERE}/../voice/voice.wav")
if len(voice) < N: voice = np.pad(voice, (0, N - len(voice)))
voice = voice[:N].astype(np.float64); voice /= np.max(np.abs(voice)) + 1e-9; voice *= 0.82
ve = lp_fast(np.abs(voice), 8, passes=3); ve /= ve.max() + 1e-9
music *= 1 - 0.55 * np.clip(ve * 2.5, 0, 1); sfx *= 1 - 0.3 * np.clip(ve * 2.5, 0, 1)
music *= 0.27 * 10 ** (3 / 20); sfx *= 0.42; hits *= 0.36
bed = music + sfx + hits
d = int(0.011 * SR)
mix = np.stack([voice + bed + 0.15 * np.roll(music, d), voice + bed + 0.15 * np.roll(music, -d)], 1)
mix /= max(1.0, np.max(np.abs(mix)) / 0.95)
write_wav(f"{HERE}/mix.wav", mix)
write_wav(f"{HERE}/stem_music.wav", np.clip(music, -1, 1)); write_wav(f"{HERE}/stem_sfx.wav", np.clip(sfx + hits, -1, 1))
print("mix", mix.shape, "peak", float(np.max(np.abs(mix))))
