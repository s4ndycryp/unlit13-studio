"""Hide and Seek, part 2 (A: run for the door): detailed foley. NO bells/dings anywhere (user asked): synthesized score + SFX, ducked under the narration.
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

RUN0 = 0.35
DOOR_HIT = RUN0 + 1.4 + 0.12 * 3
TAP3 = [wt(5, "tap", 0), wt(5, "tap", 1), wt(5, "tap", 2)]
STOP = wt(8, "stopped") - 0.25
TAPS = list(TAP3); x = TAP3[2] + 0.62
while x < STOP: TAPS.append(x); x += 0.58 + 0.05 * np.sin(x * 7)
BANG = wt(7, "banged"); BANGS = [BANG, BANG + 0.35, BANG + 0.7]
SMILE = wt(14, "smiled"); CRACK = SMILE + 1.0
MAYA = wt(10, "maya's"); NEXT = wt(11, "next")
EMPTY = ls(12); READY = ls(13)
json.dump({"taps": TAPS, "bangs": BANGS, "smile": SMILE, "door_hit": DOOR_HIT}, open(HERE + "/beats.json", "w"))
END = DUR
# ---------------- score ----------------
drone = (np.sin(2 * np.pi * 46 * t_all) + 0.7 * np.sin(2 * np.pi * 46.3 * t_all) + 0.5 * np.sin(2 * np.pi * 65.4 * t_all + 1) + 0.3 * np.sin(2 * np.pi * 97.9 * t_all))
drone *= 0.55 + 0.45 * np.sin(2 * np.pi * 0.09 * t_all) ** 2
HITS = [(0.02, 1.0), (MAYA, 1.3), (CRACK, 1.8)]
kx, ky = [0.0], [0.8]
for t0, _ in HITS[1:]: kx += [t0 - 0.6, t0 - 0.45, t0]; ky += [1.0, 0.05, 1.0]
dk = np.interp(t_all, kx + [END], ky + [1.0])
# dead air: when the hammering stops, and when the counting stops
sil = np.interp(t_all, [0, STOP, STOP + 0.15, ls(8, 2.0), ls(9), EMPTY - 0.1, EMPTY + 0.1, READY - 0.2, READY + 0.4, END], [1, 1, 0.05, 0.05, 0.6, 0.6, 0.03, 0.03, 0.8, 1])
music += 0.17 * drone * dk * sil * np.interp(t_all, [0, MAYA, CRACK, END], [0.8, 1.0, 1.3, 1.3])
music += 0.06 * hp_fast(lp_fast(noise(N), 2600), 900) * dk * sil
# running pulse under the run, then a ticking clock-pulse under the hammering
for bt in np.arange(RUN0, DOOR_HIT + 0.2, 0.25): add(music, bt, thump(0.5, 70)); add(music, bt + 0.125, thump(0.22, 90))
# dissonant high cluster from "Maya's voice" to the crack
n = int((CRACK - MAYA) * SR); tt = np.arange(n) / SR
add(music, MAYA, 0.05 * sum(np.sin(2 * np.pi * f * tt) for f in (1174.7, 1244.5, 1318.5)) / 3 * (tt / tt[-1]) ** 2)
# heartbeat: from "next to me" to the end, speeding up
bt = NEXT
while bt < END - 0.3:
    k = np.clip((bt - NEXT) / (END - NEXT), 0, 1)
    if not (CRACK - 0.5 < bt < CRACK + 0.4): add(music, bt, thump(0.7 + 0.3 * k)); add(music, bt + 0.22, thump(0.45 + 0.25 * k))
    bt += 0.85 - 0.4 * k
for t0, g in HITS: add(music, t0, boom(g))
add(music, MAYA - 0.9, 0.25 * whoosh(0.9, 1, 200, 1500)[::-1])  # reversed swell into "Maya's voice"
# ---------------- SFX ----------------
sfx += (0.06 * lp_fast(noise(N), 160) + 0.02 * lp_fast(noise(N), 900)) * sil  # room tone
wind = lp_fast(hp_fast(noise(N), 200), 700) * (0.5 + 0.5 * np.sin(2 * np.pi * 0.13 * t_all) ** 2)
sfx += 0.05 * wind * sil  # wind outside
# 1. the run: five kids, each their own stride, floor squeaks, cloth swishes, panting
for k in range(5):
    t0 = RUN0 + 0.12 * k; per = 0.26 + 0.03 * k
    for st_ in np.arange(t0, t0 + 1.4, per): add(sfx, st_ + 0.02 * rng.random(), step(0.32 + 0.12 * rng.random()))
    for st_ in np.arange(t0 + 0.1, t0 + 1.4, 0.5): add(sfx, st_, whoosh(0.18, 0.12, 600, 4000))
for x in (0.7, 1.15, 1.6): add(sfx, x + 0.1 * rng.random(), squeak(0.12))
for k, x in enumerate(np.arange(0.6, ls(2, 0.5), 0.42)): add(sfx, x, breath(0.2, 0.22, k % 2 == 0))
add(sfx, DOOR_HIT, fist(1.0)); add(sfx, DOOR_HIT + 0.05, latch(0.6))  # Jay slams into the door
# 2. the thing counting far behind: a far floor creak
add(sfx, ls(3, 0.3), creak(1.0, 210, 0.35))
# 3. the handle: Jay yanks it; the latch clacks and the door knocks in its frame
H0, H1 = wt(4, "pulled") - 0.05, ls(5) - 0.3
x = H0
while x < H1:
    add(sfx, x, latch(0.45 + 0.25 * rng.random()))
    if rng.random() < 0.45: add(sfx, x + 0.02, fist(0.22))
    x += 0.07 + 0.09 * rng.random()
for x in np.arange(ls(4), ls(5), 0.5): add(sfx, x, breath(0.3, 0.2, True))
# 4. the hammer: spoken taps loud, then steady hammering, each with a swing before and dust after
for i, x in enumerate(TAPS):
    g = 1.0 if i < 3 else 0.7 + 0.1 * rng.random(); d = min(1.0, (i % 6) / 5)
    add(sfx, x - 0.16, whoosh(0.14, 0.06, 900, 3500)); add(sfx, x, hammer(g, d)); add(sfx, x + 0.04, trickle(0.6, 0.12))
    if i % 4 == 3: add(sfx, x + 0.25, creak(0.35, 330, 0.12))  # the boards groan
# 5. he bangs on the door with both fists
for x in BANGS: add(sfx, x, fist(1.1)); add(sfx, x + 0.03, latch(0.35)); add(sfx, x + 0.05, trickle(0.5, 0.1))
# 6. the hammering stops; then a breath through the keyhole before the whisper
add(sfx, ls(9, -0.5), breath(0.5, 0.25, True))
# 7. kids shuffling back from Maya; cloth rustles
for x in (NEXT + 0.4, ls(11, 1.9)): add(sfx, x, whoosh(0.25, 0.1, 800, 5000)); add(sfx, x + 0.1, step(0.18))
# 8. the counting stops: far, slow creak... a single step somewhere close
add(sfx, EMPTY + 0.8, creak(1.4, 190, 0.3)); add(sfx, READY - 0.35, step(0.25, 1200))
# 9. Maya turns: neck cricks while she turns, a wet click on the smile, the crack + tear on the split
for k in range(9): add(sfx, ls(14, 0.7) + 0.17 * k + 0.05 * rng.random(), crick(0.5))
add(sfx, ls(14, 0.6), whoosh(1.5, 0.08, 500, 3000))
m = int(0.03 * SR); add(sfx, SMILE, 0.6 * lp_fast(noise(m), 2500) * env_ad(m, 0.001, 0.01))
n = int(0.6 * SR); tt = np.arange(n) / SR
tear = hp_fast(noise(n), 600) * np.exp(-tt / 0.12) * (0.5 + 0.5 * np.sign(np.sin(2 * np.pi * 37 * tt)))
add(sfx, CRACK, 0.7 * tear); add(sfx, CRACK, fist(0.8))
fw = 700 * 2 ** (1.5 * tt / tt[-1]); add(sfx, CRACK, 0.08 * np.sin(2 * np.pi * np.cumsum(fw) / SR) * np.sin(np.pi * tt / tt[-1]))
# 10. last word: one more tap on the door from outside, after the question, then nothing
LAST = ls(15) + 3.7
if LAST < END - 0.5: add(sfx, LAST, hammer(0.9, 0.5)); add(sfx, LAST + 0.5, hammer(0.6, 0.5))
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
