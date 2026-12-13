"""Fart short cold open: the what-if line over three cuts (the first big one / the laptop bag / the chair breaks), a fart blast on frame 0."""
import json, subprocess, numpy as np, wave, sys
sys.path.insert(0, "floor13i/subs")  # shared ASS header
WH = 0.075
SR = 48000; rng = np.random.default_rng(5); K = 1.1
def rdf(p, ss=0.0, d=None, af=None):
    cmd = ["ffmpeg", "-loglevel", "error", "-ss", str(ss)] + (["-t", str(d)] if d else []) + ["-i", p] + (["-af", af] if af else []) + ["-ac", "1", "-ar", str(SR), "-f", "f32le", "-"]
    return np.frombuffer(subprocess.run(cmd, capture_output=True).stdout, np.float32).astype(np.float64)
def lp(x, fc, passes=2):
    k = max(1, int(SR / fc / 2.5))
    for _ in range(passes):
        c = np.cumsum(np.concatenate([np.zeros(k // 2 + 1), x, np.zeros(k)])); x = (c[k:k + len(x)] - c[:len(x)]) / k
    return x
def hp(x, fc): return x - lp(x, fc)
def env(n, a, r): u = np.arange(n) / SR; return np.minimum(1, u / a) * np.exp(-u / r)
v = rdf("fart1/voice/qw/hook.wav", af=f"atempo={K}"); e = lp(np.abs(v), 30); on = np.nonzero(e > 0.05 * e.max())[0]
OFF = max(0, on[0] - int(0.03 * SR)) / SR; v = v[max(0, on[0] - int(0.03 * SR)): on[-1] + int(0.15 * SR)]; v *= 0.82 / np.abs(v).max()
PLACE = 0.08
from faster_whisper import WhisperModel
_m = WhisperModel("small.en", device="cpu", compute_type="int8"); _a = rdf("fart1/voice/qw/hook.wav", af=f"atempo={K}")
_a16 = np.interp(np.arange(0, len(_a), 3), np.arange(len(_a)), _a).astype(np.float32)
RAW = [{"text": w.word.strip(), "start": w.start * K, "end": w.end * K} for s_ in _m.transcribe(_a16, word_timestamps=True)[0] for w in s_.words]
W = []
for w in RAW:
    tx, a = w["text"].upper(), max(0.0, w["start"] / K - OFF - 0.03) + PLACE
    if tx.startswith("-") and W: W[-1] = (W[-1][0] + tx, W[-1][1])
    else: W.append((tx, a))
W[0] = (W[0][0], PLACE)
L = PLACE + len(v) / SR + 0.55
idx = {w.strip(",.?").lower(): i for i, (w, _) in reversed(list(enumerate(W)))}
CUT1 = int(round((W[idx["room"]][1] - 0.06) * 30)); CUT2 = int(round((W[idx["stop"]][1] - 0.05) * 30)); NT = int(round(L * 30)); L = NT / 30
LS = json.load(open("fart1/voice/starts.json"))["line_starts"]
B = json.load(open('fart1/audio/beats.json')); SEGS = [(B['first'] - 0.03, CUT1), (B['puke'] - 0.05, CUT2 - CUT1), (B['break'] - 0.25, NT - CUT2)]  # the first big one / the laptop bag / the chair breaks
N = int(round(L * SR)); t = np.arange(N) / SR
voice = np.zeros(N); i = int(PLACE * SR); voice[i:i + len(v)] = v[: N - i]
def stem(p): return np.concatenate([rdf(p, s, n / 30)[: int(n / 30 * SR)] for s, n in SEGS])[:N]
mus, sfx = stem("fart1/audio/stem_music.wav"), stem("fart1/audio/stem_sfx.wav")
mus = np.pad(mus, (0, N - len(mus))); sfx = np.pad(sfx, (0, N - len(sfx)))
ve = lp(np.abs(voice), 8, 3); ve /= ve.max() + 1e-9; dk = 1 - 0.7 * np.clip(ve * 3.5, 0, 1)
ten = np.zeros(N)
sys.path.insert(0, "fart1/audio")
n = int(1.2 * SR); u = np.arange(n) / SR  # a fart blast on frame 0
wob = lp(rng.standard_normal(n), 9) * 12; f = np.clip(46 * (1 + wob) * (1 - 0.4 * u / 1.2), 18, 300); frac = (np.cumsum(f) / SR) % 1
bl = lp(np.exp(-frac * 8) - 0.18, 1700) + 0.4 * hp(lp(rng.standard_normal(n), 3500), 300) * (frac < 0.18)
ten[:n] += 0.9 * bl / np.abs(bl).max() * np.minimum(1, u / 0.01) * np.minimum(1, (1.2 - u) / 0.1)
for b in np.arange(0.5, L - 0.2, 0.6):
    m = int(0.22 * SR); w_ = np.arange(m) / SR; x = np.sin(2 * np.pi * (55 - 25 * w_ / 0.22) * w_) * env(m, 0.004, 0.06); j = int(b * SR); ten[j:j + m] += 0.6 * x[: N - j]
for c in (CUT1, CUT2):  # thud on each cut
    m = int(0.25 * SR); j = int(c / 30 * SR); ten[j:j + m] += 0.5 * np.sin(2 * np.pi * 50 * np.arange(m) / SR) * env(m, 0.003, 0.08)
ten *= 1 - 0.9 * np.clip(ve * 3.5, 0, 1)
# whining tension riser: a high, slightly wavering whine that climbs in pitch and volume, cut dead at the blur cut
fw = 880 * 2 ** (1.1 * (t / L) ** 1.6) * (1 + 0.006 * np.sin(2 * np.pi * 5.5 * t))
ph = 2 * np.pi * np.cumsum(fw) / SR
whine = np.sin(ph) + 0.35 * np.sin(1.006 * ph) + 0.18 * np.sin(2 * ph)
whine *= np.interp(t, [0, 0.25, L - 0.05, L], [0.0, 0.35, 1.0, 0.0]) ** 1.3
whine *= 1 - 0.45 * np.clip(ve * 3.5, 0, 1)  # dip a little under the words so they stay clear
out = voice + 0.5 * mus * dk + 0.45 * sfx * dk + 0.55 * ten + WH * whine
out[:200] *= np.linspace(0, 1, 200)
st = np.stack([out, out], 1); st /= max(1, np.abs(st).max() / 0.95)
with wave.open("out/fart1/hook_pre.wav", "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st * 32767).astype(np.int16).tobytes())
# captions: karaoke chunks, big, plus the "you decide" tag (growth plan: ask for the comment at the START)
from make_ass import HDR, EV, ts
words = [{"text": w, "a": a} for w, a in W]
cuts = [0, idx["room"], idx["stop"], len(words)]
chunks = [[cuts[k], cuts[k + 1]] for k in range(len(cuts) - 1) if cuts[k + 1] > cuts[k]]; lines = []
for c0, c1 in chunks:
    for k in range(c0, c1):
        a, b = words[k]["a"], (words[k + 1]["a"] if k + 1 < len(words) else L)
        txt = " ".join(("{\\c&H004DD8FF&\\fscx108\\fscy108}" + x["text"] + "{\\c&H00FFFFFF&\\fscx100\\fscy100}") if j == k else x["text"] for j, x in enumerate(words[c0:c1], c0))
        pop = "\\fscx90\\fscy90\\t(0,80,\\fscx100\\fscy100)" if k == c0 else ""
        lines.append(f"Dialogue: 0,{ts(a)},{ts(b)},CapBox,,0,0,0,,{{\\an5\\pos(720,2090){pop}}}{txt}")
pp = "\\fscx70\\fscy70\\t(0,120,\\fscx100\\fscy100)"
open("fart1/subs/hook.ass", "w").write(HDR + EV + "\n".join(lines) + "\n")
json.dump({"SEGS": SEGS, "L": L, "NT": NT}, open("out/fart1/hook.json", "w"))
print("hook", SEGS, round(L, 3), [(w, round(a, 2)) for w, a in W])
