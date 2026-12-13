"""Part 6 cold open v2: "That's my face... on the missing poster. And I'm standing right here."
Picture: the poster flipping to Danny's face (render frames from 800), cut to his shocked close-up (frames from 897) on "And".
Audio: the new hook line + the score/SFX stems under those frames + the tension bed. Writes hook_pre.wav, hook.ass, hook.json."""
import json, subprocess, numpy as np, wave, sys
sys.path.insert(0, "floor13g/subs")
SR = 48000; rng = np.random.default_rng(5)
def rdf(p, ss=0.0, d=None):
    cmd = ["ffmpeg", "-loglevel", "error", "-ss", str(ss)] + (["-t", str(d)] if d else []) + ["-i", p, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"]
    return np.frombuffer(subprocess.run(cmd, capture_output=True).stdout, np.float32).astype(np.float64)
def lp(x, fc, passes=2):
    k = max(1, int(SR / fc / 2.5))
    for _ in range(passes):
        c = np.cumsum(np.concatenate([np.zeros(k // 2 + 1), x, np.zeros(k)])); x = (c[k:k + len(x)] - c[:len(x)]) / k
    return x
def hp(x, fc): return x - lp(x, fc)
def env(n, a, r): u = np.arange(n) / SR; return np.minimum(1, u / a) * np.exp(-u / r)
v = rdf("floor13g/voice/qw/hook.wav"); e = lp(np.abs(v), 30); on = np.nonzero(e > 0.05 * e.max())[0]
LEAD = 0.55  # new (voiced) take has ~0.6 s of breath before "That's": cut it so the line starts on frame ~10
v = v[on[0] + int(LEAD * SR): on[-1] + int(0.15 * SR)]; v *= 0.82 / np.abs(v).max()
# word times (whisper on the raw file; onset-corrected)
# (measured with whisper on the assembled hook of this take, PLACE 0.3 and no lead cut; minus 0.3 + LEAD)
W = [(w, t - 0.3 - LEAD) for w, t in [("THAT'S", 0.96), ("MY", 1.18), ("FACE...", 1.32), ("ON", 1.66), ("THE", 1.88), ("MISSING", 1.98), ("POSTER.", 2.22), ("AND", 3.2), ("I'M", 3.28), ("STANDING", 3.44), ("RIGHT", 3.68), ("HERE.", 3.96)]]
o0 = 0.0; PLACE = 0.3
W = [(w, max(0.0, t - o0) + PLACE) for w, t in W]; W[0] = (W[0][0], PLACE)
L = PLACE + len(v) / SR + 0.45; NA = int(round((W[7][1] - 0.08) * 30)); NT = int(round(L * 30)); NB = NT - NA; L = NT / 30
N = int(round(L * SR)); t = np.arange(N) / SR
voice = np.zeros(N); i = int(PLACE * SR); voice[i:i + len(v)] = v[: N - i]
def stem(p): return np.concatenate([rdf(p, 800 / 30, NA / 30)[: int(NA / 30 * SR)], rdf(p, 897 / 30, NB / 30)])[:N]
mus, sfx = stem("floor13g/audio/stem_music.wav"), stem("floor13g/audio/stem_sfx.wav")
mus = np.pad(mus, (0, N - len(mus))); sfx = np.pad(sfx, (0, N - len(sfx)))
ve = lp(np.abs(voice), 8, 3); ve /= ve.max() + 1e-9; dk = 1 - 0.7 * np.clip(ve * 3.5, 0, 1)
ten = np.zeros(N)
n = int(2.2 * SR); u = np.arange(n) / SR  # braam + screech on frame 0
ten[:n] += 0.4 * lp(sum(np.sign(np.sin(2 * np.pi * f * u)) for f in (55, 55.6, 82.4, 110.4)) / 4, 700) * env(n, 0.015, 0.9)
ten[:n] += 0.04 * (np.sin(2 * np.pi * (2600 + 60 * np.sin(2 * np.pi * 7 * u)) * u)) * env(n, 0.01, 0.45)
ten += 0.14 * hp(lp(rng.standard_normal(N), 2600), 700) * (0.5 + 0.5 * np.sin(2 * np.pi * 11 * t)) * np.interp(t, [0, 0.4, L], [0.2, 0.5, 1.0])
for b in np.arange(0.5, L - 0.2, 0.62):
    m = int(0.22 * SR); w_ = np.arange(m) / SR; x = np.sin(2 * np.pi * (55 - 25 * w_ / 0.22) * w_) * env(m, 0.004, 0.06); j = int(b * SR); ten[j:j + m] += 0.6 * x[: N - j]
m = int(0.25 * SR); j = int(NA / 30 * SR); ten[j:j + m] += 0.5 * np.sin(2 * np.pi * 50 * np.arange(m) / SR) * env(m, 0.003, 0.08)  # thud on the cut
ten *= 1 - 0.9 * np.clip(ve * 3.5, 0, 1)
out = voice + 0.5 * mus * dk + 0.45 * sfx * dk + 0.55 * ten
out[:200] *= np.linspace(0, 1, 200)
st = np.stack([out, out], 1); st /= max(1, np.abs(st).max() / 0.95)
with wave.open("out/f13g/hook_pre.wav", "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st * 32767).astype(np.int16).tobytes())
# captions: karaoke chunks, big; no "Part 6" on the hook (cold viewers swipe on it)
from make_ass import HDR, EV, ts
words = [{"text": w, "a": a} for w, a in W]
for k, w in enumerate(words): w["b"] = words[k + 1]["a"] if k + 1 < len(words) else L
chunks = [[0, 3], [3, 7], [7, 9], [9, 12]]; lines = []
for c0, c1 in chunks:
    for k in range(c0, c1):
        a, b = words[k]["a"], (words[k + 1]["a"] if k + 1 < c1 else (words[c1]["a"] if c1 < len(words) else L))
        txt = " ".join(("{\\c&H004DD8FF&\\fscx108\\fscy108}" + x["text"] + "{\\c&H00FFFFFF&\\fscx100\\fscy100}") if j == k else x["text"] for j, x in enumerate(words[c0:c1], c0))
        pop = "\\fscx90\\fscy90\\t(0,80,\\fscx100\\fscy100)" if k == c0 else ""
        lines.append(f"Dialogue: 0,{ts(a)},{ts(b)},{'CapBox' if c0 < 7 else 'HCap'},,0,0,0,,{{\\an5\\pos(720,{2090 if c0 < 7 else 2090}){pop}}}{txt}")
open("floor13g/subs/hook.ass", "w").write(HDR + EV + "\n".join(lines) + "\n")
json.dump({"NA": NA, "NB": NB, "L": L}, open("out/f13g/hook.json", "w"))
print("hook", NA, NB, round(L, 3))
