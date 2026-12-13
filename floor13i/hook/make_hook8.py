"""Part 8 cold open (what-if hook): "Floor thirteen doesn't exist... so why is there a door up here with my name on it?"
Picture: three cuts from the body render (Danny + the red 13 door / the copy smiling / his nameplate), each on a word.
Audio: the hook line (same 1.06x pace as the body) + score/SFX stems under those frames + a tension bed. Writes hook_pre.wav, hook.ass, hook.json."""
import json, subprocess, numpy as np, wave, sys
sys.path.insert(0, "floor13i/subs")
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
v = rdf("floor13i/voice/qw/hook.wav", af=f"atempo={K}"); e = lp(np.abs(v), 30); on = np.nonzero(e > 0.05 * e.max())[0]
v = v[max(0, on[0] - int(0.03 * SR)): on[-1] + int(0.15 * SR)]; v *= 0.82 / np.abs(v).max()
PLACE = 0.08
RAW = json.load(open("floor13i/voice/wj/hook.json"))["words"]
W = [(w["text"].upper().replace("13", "13"), max(0.0, w["start"] / K - 0.03) + PLACE) for w in RAW]; W[0] = (W[0][0], PLACE)
L = PLACE + len(v) / SR + 0.1
idx = {w.strip(",.?").lower(): i for i, (w, _) in reversed(list(enumerate(W)))}
YL = max(i for i, (w, _) in enumerate(W) if w.strip(",.?").lower() == "your")
CUT1 = int(round((W[idx["only"]][1] - 0.06) * 30)); CUT2 = int(round((W[YL][1] - 0.45) * 30)); NT = int(round(L * 30)); L = NT / 30
LS = json.load(open("floor13i/voice/starts.json"))["line_starts"]
SEGS = [(12.30, CUT1), (LS[3] + 1.55, CUT2 - CUT1), (LS[7] + 0.12, NT - CUT2)]  # wide: the copy waiting at the top of the stairs / medium: her smile / medium: the face cracks (body source time, frames)
N = int(round(L * SR)); t = np.arange(N) / SR
voice = np.zeros(N); i = int(PLACE * SR); voice[i:i + len(v)] = v[: N - i]
def stem(p): return np.concatenate([rdf(p, s, n / 30)[: int(n / 30 * SR)] for s, n in SEGS])[:N]
mus, sfx = stem("floor13i/audio/stem_music.wav"), stem("floor13i/audio/stem_sfx.wav")
mus = np.pad(mus, (0, N - len(mus))); sfx = np.pad(sfx, (0, N - len(sfx)))
ve = lp(np.abs(voice), 8, 3); ve /= ve.max() + 1e-9; dk = 1 - 0.7 * np.clip(ve * 3.5, 0, 1)
ten = np.zeros(N)
n = int(2.2 * SR); u = np.arange(n) / SR  # braam + screech on frame 0
ten[:n] += 0.4 * lp(sum(np.sign(np.sin(2 * np.pi * f * u)) for f in (55, 55.6, 82.4, 110.4)) / 4, 700) * env(n, 0.015, 0.9)
ten[:n] += 0.04 * (np.sin(2 * np.pi * (2600 + 60 * np.sin(2 * np.pi * 7 * u)) * u)) * env(n, 0.01, 0.45)
ten += 0.14 * hp(lp(rng.standard_normal(N), 2600), 700) * (0.5 + 0.5 * np.sin(2 * np.pi * 11 * t)) * np.interp(t, [0, 0.4, L], [0.2, 0.5, 1.0])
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
with wave.open("out/f13i/hook_pre.wav", "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st * 32767).astype(np.int16).tobytes())
# captions: karaoke chunks, big, plus the "you decide" tag (growth plan: ask for the comment at the START)
from make_ass import HDR, EV, ts
words = [{"text": w, "a": a} for w, a in W]
cuts = [0, idx["wearing"], idx["only"], idx["one"], YL, len(words)]
chunks = [[cuts[k], cuts[k + 1]] for k in range(len(cuts) - 1) if cuts[k + 1] > cuts[k]]; lines = []
for c0, c1 in chunks:
    for k in range(c0, c1):
        a, b = words[k]["a"], (words[k + 1]["a"] if k + 1 < len(words) else L)
        txt = " ".join(("{\\c&H004DD8FF&\\fscx108\\fscy108}" + x["text"] + "{\\c&H00FFFFFF&\\fscx100\\fscy100}") if j == k else x["text"] for j, x in enumerate(words[c0:c1], c0))
        pop = "\\fscx90\\fscy90\\t(0,80,\\fscx100\\fscy100)" if k == c0 else ""
        lines.append(f"Dialogue: 0,{ts(a)},{ts(b)},CapBox,,0,0,0,,{{\\an5\\pos(720,2090){pop}}}{txt}")
pp = "\\fscx70\\fscy70\\t(0,120,\\fscx100\\fscy100)"
lines.append(f"Dialogue: 1,{ts(1.0)},{ts(min(4.0, L))},Chip,,0,0,0,,{{\\an8\\pos(720,230){pp}}} THE FINALE · PART 8 ")
open("floor13i/subs/hook.ass", "w").write(HDR + EV + "\n".join(lines) + "\n")
json.dump({"SEGS": SEGS, "L": L, "NT": NT}, open("out/f13i/hook.json", "w"))
print("hook", SEGS, round(L, 3), [(w, round(a, 2)) for w, a in W])
