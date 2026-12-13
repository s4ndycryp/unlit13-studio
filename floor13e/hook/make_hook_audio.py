"""Part 5 cold open audio: the mix slice (voice + score) plus a tension bed from frame 0:
a braam + screech stinger on the first frame, tremolo strings and heartbeats building under the line,
then a riser + reverse whoosh that peaks exactly on the cut into the episode (whose boom lands there)."""
import wave, subprocess, numpy as np
SR = 48000; T0, L = 30.95, 3.3333; N = int(L * SR); t = np.arange(N) / SR
rng = np.random.default_rng(5)
def rd(p, ss, d):
    raw = subprocess.run(["ffmpeg", "-loglevel", "error", "-ss", str(ss), "-t", str(d), "-i", p, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True).stdout
    x = np.frombuffer(raw, np.float32).astype(np.float64); return np.pad(x, (0, max(0, N - len(x))))[:N]
def lp(x, fc, passes=2):
    k = max(1, int(SR / fc / 2.5))
    for _ in range(passes):
        c = np.cumsum(np.concatenate([np.zeros(k // 2 + 1), x, np.zeros(k)])); x = (c[k:k + len(x)] - c[:len(x)]) / k
    return x
def hp(x, fc): return x - lp(x, fc)
def env(n, a, r): u = np.arange(n) / SR; return np.minimum(1, u / a) * np.exp(-u / r)
voice = rd("floor13e/voice/voice.wav", T0, L); voice *= 0.82 / (np.abs(rd("floor13e/voice/voice.wav", 0, 61.2)).max() + 1e-9) if False else 0.82 / (np.abs(voice).max() + 1e-9)
mus = rd("floor13e/audio/stem_music.wav", T0, L); sfx = rd("floor13e/audio/stem_sfx.wav", T0, L)
ve0 = lp(np.abs(voice), 8, 3); ve0 /= ve0.max() + 1e-9; dk = 1 - 0.6 * np.clip(ve0 * 3.5, 0, 1)
mix = voice + 0.55 * mus * dk + 0.5 * sfx * dk  # voice on top: the score's boom on "mine" is ducked
ten = np.zeros(N)
# 1. stinger on frame 0: detuned low brass "braam" + a high string screech
n = int(2.2 * SR); u = np.arange(n) / SR
braam = sum(np.sign(np.sin(2 * np.pi * f * u)) for f in (55, 55.6, 82.4, 110.4)) / 4
ten[:n] += 0.4 * lp(braam, 700) * env(n, 0.015, 0.9)
scr = np.sin(2 * np.pi * (2600 + 60 * np.sin(2 * np.pi * 7 * u)) * u) + 0.6 * hp(lp(rng.standard_normal(n), 4000), 2000)
ten[:n] += 0.04 * scr * env(n, 0.01, 0.45)  # user: less whine
# 2. tremolo strings building under the line
strings = hp(lp(rng.standard_normal(N), 2600), 700) * (0.5 + 0.5 * np.sin(2 * np.pi * 11 * t))
ten += 0.16 * strings * np.interp(t, [0, 0.4, L], [0.2, 0.5, 1.0])
# 3. heartbeats, closer together toward the cut
for b in (0.55, 1.3, 1.95, 2.5, 2.9, 3.2):
    m = int(0.22 * SR); v = np.arange(m) / SR; x = np.sin(2 * np.pi * (55 - 25 * v / 0.22) * v) * env(m, 0.004, 0.06)
    i = int(b * SR); ten[i:i + m] += 0.6 * x[: N - i]
# 4. riser + reverse whoosh peaking on the cut
r0 = 1.7; m = N - int(r0 * SR); v = np.arange(m) / (SR * (L - r0))
ten[-m:] += (0.10 * np.sin(2 * np.pi * np.cumsum(220 + 900 * v ** 2) / SR) + 0.35 * hp(rng.standard_normal(m), 1500) * 0.6) * v ** 3
# keep the narrator clear: duck the tension under the voice
ve = lp(np.abs(voice), 8, 3); ve /= ve.max() + 1e-9
ten *= 1 - 0.75 * np.clip(ve * 3.5, 0, 1)
out = mix + 0.55 * ten
out[: int(0.004 * SR)] *= np.linspace(0, 1, int(0.004 * SR))
st = np.stack([out, out], 1); st /= max(1, np.abs(st).max() / 0.95)
with wave.open("out/f13f/hook_pre.wav", "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st * 32767).astype(np.int16).tobytes())
print("ok")
