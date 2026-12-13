"""Floor Thirteen: synthesized score + SFX, ducked under the narration, mixed to 48 kHz stereo.
Everything is generated here (numpy only): no samples. Event times come from voice/words.json (seconds)."""
import json, wave, sys
import numpy as np

SR = 48000
DUR = 1864 / 30
SH = 361 / 30  # the 60 s cut: everything after 40.19 s moved by SH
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

# ---------------- score (part 2) ----------------
drone = (np.sin(2 * np.pi * 55 * t_all) + 0.7 * np.sin(2 * np.pi * 55.4 * t_all) + 0.5 * np.sin(2 * np.pi * 82.4 * t_all + 1)
         + 0.25 * np.sin(2 * np.pi * 110.3 * t_all))
drone *= 0.55 + 0.45 * np.sin(2 * np.pi * 0.11 * t_all) ** 2
# drone: full in the cab, CUT DEAD for the silence before the ding, thin in the daylight, back for the reveal + choice
dk = np.interp(t_all, [0, .4, 2.3, 6, 11, 17.38, 17.45, 18.6, 19.6, 28.5, 29.2, 34.3, 34.8, 40, 47.0, 48.1, 51.3, 51.4, 49.4 + SH, 50.1 + SH],
                      [0, .7, .85, .6, .9, .95, 0, 0, .35, .5, .15, .15, .8, .95, .95, .3, .3, 1, .95, 0])
music += 0.16 * drone * dk
pad = hp_fast(lp_fast(noise(N), 2600), 900) * 0.25 + np.sin(2 * np.pi * (1318 + 6 * np.sin(2 * np.pi * 0.3 * t_all)) * t_all) * 0.08
pk = np.interp(t_all, [0, 1, 6, 17.38, 17.45, 18.6, 19.6, 34.8, 40.4, 48.1, 51.4, 49.4 + SH, 50.1 + SH], [0, .5, .7, .95, 0, 0, .3, .6, 1, .4, 1, 1, 0])
music += 0.12 * pad * pk
def bell(f0, dur=1.6, g=1.0):
    n = int(dur * SR); t = np.arange(n) / SR
    x = np.sin(2 * np.pi * f0 * t) + 0.35 * np.sin(2 * np.pi * f0 * 2.01 * t) + 0.12 * np.sin(2 * np.pi * f0 * 3.97 * t)
    return g * x * env_ad(n, 0.003, 0.55)
A5, C6, E6, D6, B5, G5, F5 = 880, 1046.5, 1318.5, 1174.7, 987.8, 784, 698.5
motif = [A5, C6, E6, D6, C6, B5, G5, A5]
def thump(g=1.0):
    n = int(0.22 * SR); t = np.arange(n) / SR
    return g * np.sin(2 * np.pi * (55 - 25 * t / 0.22) * t) * env_ad(n, 0.004, 0.06)
def boom(g=1.0, d=2.4):
    n = int(d * SR); t = np.arange(n) / SR
    sub = np.sin(2 * np.pi * (48 * np.exp(-t * 0.6)) * t) * env_ad(n, 0.005, 0.9)
    scr = hp_fast(noise(n), 2000) * env_ad(n, 0.01, 0.35) * 0.25
    ring = sum(np.sin(2 * np.pi * f * t) for f in (311, 466.6, 622.3)) / 3 * env_ad(n, 0.01, 1.1) * 0.3
    return g * (sub + scr + ring)
# doors: slide (filtered noise sweep) + thunk
def slide(d=0.8, g=1.0):
    n = int(d * SR); t = np.arange(n) / SR
    x = lp_fast(noise(n), 900) * np.sin(np.pi * t / d) ** 1.5 + 0.3 * np.sin(2 * np.pi * 95 * t) * np.sin(np.pi * t / d)
    return g * x
def thunk(g=1.0):
    n = int(0.3 * SR); t = np.arange(n) / SR
    return g * (np.sin(2 * np.pi * 70 * t) * env_ad(n, 0.002, 0.07) + lp_fast(noise(n), 1500) * env_ad(n, 0.001, 0.02))
for i, nt in enumerate(motif[:5]): add(music, 0.15 + i * 0.5, bell(nt * 0.997, g=0.16))
for i, nt in enumerate(motif[:6]): add(music, 40.6 + SH + i * 0.75, bell(nt * 0.5 * 1.003, 2.0, g=0.2))
# fast heartbeat while the buttons do nothing, slower one under the reveal and the choice
for t0 in np.arange(11.4, 17.3, 0.6): add(music, t0, thump(0.9)); add(music, t0 + 0.2, thump(0.6))
for t0 in np.arange(34.8, 49.6 + SH, 0.85): add(music, t0, thump(0.7)); add(music, t0 + 0.25, thump(0.45))
for t0, g in [(2.35, 0.9), (3.9, 0.6), (16.75, 0.8), (39.35, 1.0), (51.35, 1.1)]: add(music, t0, boom(g))
# riser that is CUT OFF into total silence (the cab light dies with it)
n = int(1.9 * SR); tt = np.arange(n) / SR
rise = hp_fast(noise(n), 1200) * (tt / 1.9) ** 2 * 0.3 + np.sin(2 * np.pi * (200 + 500 * (tt / 1.9) ** 2) * tt) * (tt / 1.9) ** 2 * 0.12
add(music, 15.5, rise * fade(n, 0.1, 0.01))

# ---------------- SFX (part 2) ----------------
add(sfx, 0.2, slide(2.15, 0.55)); add(sfx, 2.35, thunk(1.0))
def click(g=1.0):
    n = int(0.08 * SR); t = np.arange(n) / SR
    return g * (hp_fast(noise(n), 1800) * env_ad(n, 0.001, 0.012) + np.sin(2 * np.pi * 220 * t) * env_ad(n, 0.001, 0.03))
add(sfx, 3.9, thunk(0.9)); add(sfx, 3.9, click(1.0))
for k in range(5): add(sfx, 4.98 + k * 0.035, hp_fast(noise(int(0.02 * SR)), 3500) * (0.5 - 0.08 * k))  # crack
for t0 in (13.33, 14.01, 14.65): add(sfx, t0, click(0.8))
cab = 0.6 * np.sin(2 * np.pi * 60 * t_all) + 0.3 * np.sin(2 * np.pi * 180 * t_all) + 0.2 * lp_fast(noise(N), 250)
ck = np.interp(t_all, [0, 0.5, 17.38, 17.45], [0, .7, .9, 0]); sfx += 0.16 * cab * ck
# going "down": a groaning, shuddering mechanism
mt = t_all[seg(6.2, 17.4)] - 6.2
mech = np.sin(2 * np.pi * (90 - 1.5 * mt) * mt) * 0.5 + lp_fast(noise(len(mt)), 500) * 0.7 * (1 + 0.5 * np.sin(2 * np.pi * 9 * mt))
sfx[seg(6.2, 17.4)] += 0.16 * mech * fade(len(mt), 0.8, 0.02)
for t0, d in [(8.05, 0.3), (9.37, 0.3), (10.7, 0.45)]:
    for k in np.arange(t0, t0 + d, 0.055):
        if rng.random() < 0.65: add(sfx, k, hp_fast(noise(int(0.025 * SR)), 2500) * 0.35 + np.sin(2 * np.pi * 120 * np.arange(int(0.025 * SR)) / SR) * 0.2)
# the ding, alone in the silence: louder, flatter, longer
n = int(3.0 * SR); tt = np.arange(n) / SR
ding = (np.sin(2 * np.pi * 1318 * 0.98 * tt) + 0.3 * np.sin(2 * np.pi * 2636 * tt)) * env_ad(n, 0.003, 1.2)
add(sfx, 18.61, ding * 0.7)
add(sfx, 19.55, slide(0.9, 0.7))
# daylight lobby: soft room tone, muffled traffic through the glass, the odd bird (too normal)
lt = seg(19.6, 50.1 + SH); nl = len(t_all[lt])
sfx[lt] += (0.07 * lp_fast(noise(nl), 400) + 0.05 * lp_fast(noise(nl), 150)) * fade(nl, 0.4, 0.5)
for t0 in (21.0, 24.4, 31.7, 45.2 + SH):
    for j in range(3):
        n = int(0.09 * SR); tt = np.arange(n) / SR
        add(sfx, t0 + j * 0.14, np.sin(2 * np.pi * (3200 + 1400 * tt / 0.09) * tt) * env_ad(n, 0.005, 0.04) * 0.05)
# a rasp under "scratched out"
n = int(0.7 * SR); add(sfx, 36.65, hp_fast(lp_fast(noise(n), 4000), 1500) * (0.5 + 0.5 * np.sign(np.sin(2 * np.pi * 7 * np.arange(n) / SR))) * fade(n, 0.02, 0.2) * 0.18)
# ---- the 60 s beat: a far-off ding on "thirteen", the cab light buzzing, a breath from inside the empty cab ----
add(sfx, 47.15, ding * 0.3)
for t0, d in [(48.25, 0.35), (49.45, 0.3)]:
    for k in np.arange(t0, t0 + d, 0.055):
        if rng.random() < 0.65: add(sfx, k, hp_fast(noise(int(0.025 * SR)), 2500) * 0.35 + np.sin(2 * np.pi * 120 * np.arange(int(0.025 * SR)) / SR) * 0.2)
n = int(2.2 * SR); tt = np.arange(n) / SR
breath = hp_fast(lp_fast(noise(n), 3000), 700) * np.sin(np.pi * tt / 2.2) ** 3 * (0.7 + 0.3 * np.sin(2 * np.pi * 2.1 * tt))
add(sfx, 49.3, breath * 0.22)
# ---- retime the bed to the natural-speed narration (warp.json from voice/fit3.py), pitch kept ----
import json, subprocess, tempfile
WP = json.load(open(f"{HERE}/../warp.json")); KN = WP["knots"]
def warp(buf):
    out = []
    tmp = tempfile.mkdtemp()
    for (o0, n0), (o1, n1) in zip(KN[:-1], KN[1:]):
        piece = buf[int(o0 * SR):int(o1 * SR)]; want = int(round(n1 * SR)) - int(round(n0 * SR))
        write_wav(f"{tmp}/a.wav", np.clip(piece * 0.5, -1, 1))
        subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", f"{tmp}/a.wav", "-af", f"rubberband=tempo={(o1 - o0) / (n1 - n0):.5f}:transients=crisp", f"{tmp}/b.wav"], check=True)
        p = read_wav(f"{tmp}/b.wav").astype(np.float64) * 2
        p = p[:want] if len(p) >= want else np.pad(p, (0, want - len(p)))
        out.append(p)
    out.append(buf[int(KN[-1][0] * SR):])
    return np.concatenate(out)
music = warp(music); sfx = warp(sfx); N = len(music)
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
