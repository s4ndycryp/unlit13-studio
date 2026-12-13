"""What if everyone couldn't stop farting: synthesized foley + comic-horror score, all numpy, NO bells/dings.
Every fart in the room comes from events.json (dumped from src/videos/fart1/fart.ts), so sound and picture agree."""
import json, wave, sys, os
import numpy as np

SR = 48000
HERE = os.path.dirname(os.path.abspath(__file__))
ST = json.load(open(HERE + "/../voice/starts.json")); EV = json.load(open(HERE + "/events.json"))
LS = ST["line_starts"]; DUR = ST["total_frames"] / 30; N = int(DUR * SR)
rng = np.random.default_rng(7)
t_all = np.arange(N) / SR
def ls(i, d=0.0): return LS[i - 1] + d

def read_wav(p):
    with wave.open(p) as w:
        x = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32) / 32768
        if w.getnchannels() == 2: x = x.reshape(-1, 2).mean(1)
    return x
def write_wav(p, x):
    x = np.clip(x, -1, 1)
    with wave.open(p, "wb") as w:
        w.setnchannels(2 if x.ndim == 2 else 1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x * 32767).astype(np.int16).tobytes())
def env_ad(n, a=0.01, r=0.3):
    t = np.arange(n) / SR; return np.minimum(1, t / max(a, 1e-4)) * np.exp(-t / r)
def lp_fast(x, fc, passes=2):
    k = max(1, int(SR / fc / 2.5))
    for _ in range(passes):
        c = np.cumsum(np.concatenate([np.zeros(k // 2 + 1), x, np.zeros(k)])); x = (c[k:k + len(x)] - c[:len(x)]) / k
    return x
def hp_fast(x, fc): return x - lp_fast(x, fc)
def bp(x, lo, hi): return hp_fast(lp_fast(x, hi), lo)
def add(buf, t0, x, g=1.0):
    i = int(t0 * SR); j = min(N, i + len(x))
    if j > i and i >= 0: buf[i:j] += g * x[: j - i]
def noise(n): return rng.standard_normal(n)

def fart(d=0.6, f0=70, wet=0.3, g=1.0, bright=1400, drop=0.3):
    """lips flapping: a jittery pulse train (f0 wobbling, falling) through a low formant, plus wet sputter."""
    n = int(d * SR); t = np.arange(n) / SR
    wob = lp_fast(noise(n), 9) * 12 + 0.18 * np.sin(2 * np.pi * (5 + 4 * rng.random()) * t)
    f = f0 * (1 + wob) * (1 - drop * t / d); f = np.clip(f, 18, 400)
    ph = np.cumsum(f) / SR; frac = ph % 1
    pulse = np.exp(-frac * (7 + 5 * rng.random())) - 0.18
    flutter = np.clip(0.6 + lp_fast(noise(n), 14) * 9, 0.05, 1.4)
    x = lp_fast(pulse * flutter, bright) + 0.5 * bp(pulse, 150, 600)
    sput = bp(noise(n), 300, 3500) * (frac < 0.18) * wet * 1.2
    e = np.minimum(1, t / 0.015) * np.minimum(1, (d - t) / 0.06).clip(0, 1) * (1 - 0.25 * t / d)
    y = (x + sput) * e; return g * y / (np.abs(y).max() + 1e-9)
def thump(g=1.0, f0=55, d=0.22):
    n = int(d * SR); t = np.arange(n) / SR; return g * np.sin(2 * np.pi * (f0 - 25 * t / d) * t) * env_ad(n, 0.004, 0.06)
def boom(g=1.0, d=2.0):
    n = int(d * SR); t = np.arange(n) / SR
    return g * (np.sin(2 * np.pi * (48 * np.exp(-t * 0.6)) * t) * env_ad(n, 0.005, 0.8) + lp_fast(hp_fast(noise(n), 300), 2500) * env_ad(n, 0.01, 0.25) * 0.3)
def rattle(g=0.4, d=0.25):  # a chair jumping on its legs
    n = int(d * SR); x = np.zeros(n)
    for k in rng.integers(0, n - 600, 5): x[k:k + 600] += bp(noise(600), 400, 3000) * env_ad(600, 0.0005, 0.006) * rng.random()
    return g * x
def whoosh(d=0.45, g=1.0, lo=300, hi=3000):
    n = int(d * SR); tt = np.arange(n) / SR; return g * hp_fast(lp_fast(noise(n), hi), lo) * np.sin(np.pi * tt / d) ** 2
def gag(g=0.5, d=0.5, f0=140):  # a throat heave: voiced low gurgle + rasp
    n = int(d * SR); t = np.arange(n) / SR; f = f0 * (1 + 0.3 * lp_fast(noise(n), 8) * 10)
    ph = np.cumsum(f) / SR; v = np.sign(np.sin(2 * np.pi * ph)) * 0.5 + np.sin(4 * np.pi * ph) * 0.3
    x = bp(v, 200, 1800) + bp(noise(n), 500, 2500) * 0.5
    return g * x * np.sin(np.pi * t / d) ** 0.7
def splash(g=0.8, d=0.9):
    n = int(d * SR); t = np.arange(n) / SR
    x = bp(noise(n), 200, 3000) * env_ad(n, 0.005, 0.18)
    for k in rng.integers(int(0.05 * SR), n - 2000, 25): x[k:k + 2000] += bp(noise(2000), 800, 5000) * env_ad(2000, 0.001, 0.01) * rng.random() * 0.6
    return g * x
def cough(g=0.4):
    n = int(0.28 * SR); t = np.arange(n) / SR
    return g * (bp(noise(n), 300, 2800) * env_ad(n, 0.004, 0.07) + bp(noise(n), 150, 900) * env_ad(n, 0.002, 0.03) * 0.8)
def ew(g=0.35, d=0.55, f0=None):  # a disgusted "eww" / "ugh": a voiced glide through two formants
    n = int(d * SR); t = np.arange(n) / SR; f0 = f0 or (120 + 160 * rng.random())
    f = f0 * (1.15 - 0.3 * t / d); ph = np.cumsum(f) / SR; v = (ph % 1) * 2 - 1
    x = bp(v, 250, 900) * 0.8 + bp(v, 1800, 2800) * 0.4 * (1 - t / d)
    return g * x * np.sin(np.pi * t / d) ** 0.6
def bang(g=0.8):  # a body slamming a door / door rattling in its frame
    n = int(0.5 * SR); t = np.arange(n) / SR
    return g * (np.sin(2 * np.pi * (85 - 30 * t) * t) * env_ad(n, 0.002, 0.08) + lp_fast(noise(n), 900) * env_ad(n, 0.001, 0.06) + rattle(0.5, 0.5)[:n])
def thud(g=0.5):  # someone keeling over in a chair / onto the floor
    n = int(0.35 * SR); t = np.arange(n) / SR
    return g * (np.sin(2 * np.pi * (70 - 25 * t) * t) * env_ad(n, 0.003, 0.07) + lp_fast(noise(n), 600) * env_ad(n, 0.002, 0.05) * 0.6)
def crash(g=1.0):  # the chair breaking: snap, splinters, legs clattering on the floor
    n = int(1.4 * SR); x = np.zeros(n)
    x[:int(0.06 * SR)] += hp_fast(noise(int(0.06 * SR)), 1500) * env_ad(int(0.06 * SR), 0.0003, 0.012) * 1.5
    for k in rng.integers(0, int(0.3 * SR), 16): m = 900; x[k:k + m] += lp_fast(noise(m), 2600) * env_ad(m, 0.0005, 0.012) * rng.random()
    for k in (0.35, 0.5, 0.62, 0.8, 0.95): x[int(k * SR):int(k * SR) + int(0.25 * SR)] += rattle(0.8, 0.25)
    x[:int(0.35 * SR)] += thud(1.2)
    return g * x

music = np.zeros(N); sfx = np.zeros(N); hits = np.zeros(N); crowd = np.zeros(N)
F0 = EV["FIRST"]; LOUD = F0; BREAK = EV["BREAK"]; LF = EV["LADYFART"]; Q0, Q1 = EV["QUIET"]; LAST = EV["LAST"]
MIC = EV["MIC"]; SMELL = EV["FW"]["smell"] - 0.1; FW = EV["FW"]
# ---------------- the farts ----------------
bankN = [fart(0.3 + 0.6 * rng.random(), 55 + 70 * rng.random(), rng.random() * 0.6, 1.0, 1500) for _ in range(24)]   # near: bright, wet
bankF = [lp_fast(fart(0.3 + 0.5 * rng.random(), 60 + 60 * rng.random(), rng.random() * 0.5, 1.0, 900), 700) for _ in range(24)]  # far: dull
sp = EV["special"]; BIG = {sp["gary"], sp["lady"]}
for t0, i, row in EV["farts"]:
    if t0 >= DUR - 0.2: continue
    if i == sp["gary"] and abs(t0 - F0) < 0.05: continue  # the first one is a hit
    if i == sp["lady"] and abs(t0 - LF) < 0.05: continue
    if i == sp["gary"] and abs(t0 - LAST) < 0.05: continue
    near = row <= 1 or i in sp.values()
    b = bankN if near else bankF
    add(crowd, t0 + 0.01 * rng.random(), b[int(rng.random() * 24)], (0.55 if i in BIG else 0.35 if near else 0.12) * (0.6 + 0.6 * rng.random()))
    if near: add(sfx, t0, rattle(0.12))
crowd = np.tanh(crowd * 1.6) / 1.6  # hundreds at once: glue them together
# the first one (patient zero), "Loud." and the escalation
add(hits, F0, fart(1.05, 50, 0.5, 1.3, 1800, 0.5)); add(hits, F0, boom(0.7, 1.2))
for k in range(8): add(sfx, LOUD + 0.03 * k, rattle(0.3))
# ls(6): long, wet, thundering ones that shook the chairs
for k, d in enumerate([FW["long"], FW["thundering"], FW["shook"]]): add(hits, d, fart(1.0, 42 + 6 * k, 0.7, 0.55, 1300, 0.3)); add(hits, d, thump(0.6, 45)); add(sfx, d, rattle(0.5, 0.6))
# ls(7): the microphone picks it up, the speakers make it louder (big, boomy, echoing)
mic = fart(1.8, 44, 0.6, 1.0, 2000, 0.4); mic = np.concatenate([mic, np.zeros(int(1.2 * SR))])
for dl, gg in ((0, 1.0), (0.11, 0.5), (0.23, 0.3), (0.37, 0.18)): add(hits, MIC + dl, lp_fast(np.tanh(mic * 3), 2400), 1.25 * gg)
add(hits, MIC, boom(0.9, 1.6))
# the smell hits: a sniff, then the room heaves
for k in range(3): add(sfx, SMELL - 0.5 + 0.15 * k, whoosh(0.14, 0.25, 900, 4000))
# complaints, coughs and gagging grow with the gas
gas = np.interp(t_all, [0, EV["gas"][0], EV["gas"][1], DUR], [0, 0.35, 1.0, 1.0])
for t0 in np.arange(SMELL, DUR - 0.5, 0.11):
    if Q0 < t0 < Q1: continue
    k = np.interp(t0, t_all[::480], gas[::480]); r = rng.random()
    if r < 0.25 * k + 0.08: add(sfx, t0, cough(0.25 * rng.random() + 0.08))
    elif r < 0.42 * k + 0.12: add(sfx, t0, ew(0.12 + 0.12 * rng.random()))
    elif r < 0.5 * k + 0.13: add(sfx, t0, gag(0.12 + 0.1 * rng.random(), 0.4 + 0.3 * rng.random()))
# the laptop bag
P0, P1 = EV["puke"]; add(hits, P0 - 0.25, gag(0.8, 0.45, 120)); add(hits, P0, gag(0.9, 0.7, 100)); add(hits, P0 + 0.25, splash(1.0)); add(sfx, P0 + 1.2, gag(0.5, 0.5, 110)); add(sfx, P0 + 1.5, splash(0.4, 0.5))
# the doors: running feet, bodies slamming jammed doors
for t0 in EV["runners"]:
    for k in range(5): add(sfx, t0 + 0.28 * k, thump(0.25, 90, 0.12))
for k in range(9): add(sfx, ls(12, 1.3) + 0.38 * k + 0.1 * rng.random(), bang(0.55 + 0.25 * rng.random()))
# fainting: a thud for each one we could plausibly hear (spread, capped)
for t0 in EV["outs"][::4]: add(sfx, t0 + 0.4, thud(0.35 + 0.2 * rng.random()))
# the lady: the scream is voiced (voice.wav); the big one + the chair breaking
add(hits, LF, fart(1.0, 38, 0.5, 1.3, 1500, 0.5)); add(hits, LF + 0.05, boom(0.8, 1.2)); add(hits, BREAK, crash(1.2)); add(hits, BREAK, boom(0.6, 1.2))
# the quiet: the crowd and everything stop; one creak, a fly-like whine of the fluorescent lights
for a, b in [(Q0, Q1)]:
    m = np.interp(t_all, [a, a + 0.25, b - 0.1, b], [1, 0, 0, 1]); crowd *= m; sfx *= m
n = int((Q1 - Q0) * SR); tt = np.arange(n) / SR
add(sfx, Q0 + 0.2, 0.02 * (np.sin(2 * np.pi * 100 * tt) + 0.4 * np.sin(2 * np.pi * 200 * tt)) * np.minimum(1, tt / 0.3))
# the last one, from Gary
add(hits, LAST, fart(1.5, 52, 0.4, 1.3, 1700, 0.35)); add(hits, LAST, boom(0.8, 1.5))
for k in range(6): add(sfx, LAST + 0.4 + 0.5 * k, ew(0.2, 0.5))
# ---------------- room + score ----------------
sfx += 0.03 * lp_fast(noise(N), 300) + 0.012 * bp(noise(N), 800, 3000)  # air con
murmur = bp(noise(N), 250, 1600) * np.clip(0.6 + lp_fast(noise(N), 3) * 12, 0, 1.5)
sfx += 0.05 * murmur * np.interp(t_all, [0, F0, F0 + 0.5, DUR], [1, 1, 0.3, 0.3])
# comic-horror score: a low drone + a plodding bass "tuba" that speeds up with the chaos; drops out for the quiet
drone = np.sin(2 * np.pi * 46 * t_all) + 0.6 * np.sin(2 * np.pi * 69.3 * t_all) + 0.3 * np.sin(2 * np.pi * 92.5 * t_all)
music += 0.14 * drone * np.interp(t_all, [0, F0, ls(13), DUR], [0.5, 0.8, 1.2, 1.2])
NOTES = [55.0, 65.4, 58.3, 49.0]; bt, k = F0 + 0.2, 0
while bt < DUR - 0.5:
    if not (Q0 - 0.2 < bt < Q1):
        d = 0.32; n = int(d * SR); tt = np.arange(n) / SR; f = NOTES[k % 4]
        saw = 2 * ((f * tt) % 1) - 1; add(music, bt, 0.5 * lp_fast(saw, 380) * env_ad(n, 0.01, 0.16))
    k += 1; bt += np.interp(bt, [F0, ls(5), ls(13), DUR], [0.62, 0.48, 0.36, 0.34])
for t0 in (LOUD, MIC, BREAK, LAST): add(music, t0 - 0.9, 0.25 * whoosh(0.9, 1, 200, 1500)[::-1])
HITS = [(F0, 1.2), (MIC, 1.2), (LF, 1.2), (BREAK, 1.5), (LAST, 1.4)]
hd = np.ones(N)
for t0, _ in HITS: hd = np.minimum(hd, np.interp(t_all, [t0 - 0.05, t0, t0 + 0.8, t0 + 1.4], [1, 0.5, 0.5, 1]))
music *= hd * np.interp(t_all, [Q0 - 0.2, Q0, Q1 - 0.2, Q1], [1, 0, 0, 1])
json.dump({"first": F0, "loud": LOUD, "mic": MIC, "break": BREAK, "last": LAST, "puke": P0}, open(HERE + "/beats.json", "w"))
# ---------------- mix ----------------
voice = read_wav(HERE + "/../voice/voice.wav")
voice = np.pad(voice, (0, max(0, N - len(voice))))[:N].astype(np.float64); voice /= np.max(np.abs(voice)) + 1e-9; voice *= 0.82
ve = lp_fast(np.abs(voice), 8, passes=3); ve /= ve.max() + 1e-9; duck = np.clip(ve * 2.5, 0, 1)
music *= (1 - 0.55 * duck) * 0.27 * 10 ** (3 / 20); sfx *= (1 - 0.3 * duck) * 0.5; crowd *= (1 - 0.5 * duck) * 0.55; hits *= 0.42
bed = music + sfx + crowd + hits
d = int(0.011 * SR)
mix = np.stack([voice + bed + 0.15 * np.roll(crowd, d), voice + bed + 0.15 * np.roll(crowd, -d)], 1)
mix /= max(1.0, np.max(np.abs(mix)) / 0.95)
write_wav(HERE + "/mix.wav", mix)
write_wav(HERE + "/stem_music.wav", np.clip(music, -1, 1)); write_wav(HERE + "/stem_sfx.wav", np.clip(sfx + crowd + hits, -1, 1))
print("mix", mix.shape, "peak", float(np.max(np.abs(mix))))
