"""Part 7 voice (VALF clone, fitted to the old line slots): trim each Qwen line, shrink long inner pauses, butt the lines with story-paced gaps -> voice.wav + line_starts."""
import json, subprocess, numpy as np, soundfile as sf
SR = 48000
def load(p):
    raw = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", p, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True).stdout
    x = np.frombuffer(raw, np.float32).astype(np.float64)
    e = np.convolve(np.abs(x), np.ones(480) / 480, "same"); on = np.nonzero(e > 0.02 * e.max())[0]
    x = x[max(0, on[0] - 600): on[-1] + 2400]; return x / (np.abs(x).max() + 1e-9)
def tempo(x, k):
    sf.write("/tmp/_t7.wav", x, SR)
    raw = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", "/tmp/_t7.wav", "-af", f"atempo={k:.4f}", "-f", "f32le", "-"], capture_output=True).stdout
    return np.frombuffer(raw, np.float32).astype(np.float64)
def squeeze(x, maxp):
    e = np.convolve(np.abs(x), np.ones(480) / 480, "same"); q = e < 0.015 * e.max()
    out, i, n = [], 0, len(x)
    while i < n:
        if q[i]:
            j = i
            while j < n and q[j]: j += 1
            L = j - i; keep = min(L, int(maxp * SR))
            out.append(x[i:i + keep // 2]); out.append(x[j - (keep - keep // 2):j]); i = j
        else:
            j = i
            while j < n and not q[j]: j += 1
            out.append(x[i:j]); i = j
    return np.concatenate(out)
ORDER = ["l01", "l02", "l03", "l04", "l05", "l06", "okafor", "l08", "l09", "l10", "l11"]
GAP = {"l02": 0.3, "l03": 0.35, "l04": 0.3, "l05": 0.3, "l06": 0.55, "okafor": 0.3, "l08": 0.4, "l09": 0.3, "l10": 0.35, "l11": 0.4}
MAXP = {"okafor": 0.55, "l03": 0.45}
OLD = {}
for k in ORDER:
    if k in ("okafor", "l09"): continue
    o = squeeze(load(f"qw_deep/{k}.wav"), MAXP.get(k, 0.36)); OLD[k] = len(tempo(o, 1.06))
FIX = [0.25, 3.381, 10.229, 18.334, 26.314, 29.14, 33.148, 41.094, 47.409, 49.837, 53.585]
segs, starts, t = [], [], 0.25
for k in ORDER:
    x = load(f"qw/{k}.wav" if k != "okafor" else "okafor.wav"); x = squeeze(x, MAXP.get(k, 0.36))
    if k in OLD:
        kk = min(max(len(x) / OLD[k], 0.9), 1.18); x = tempo(x, kk); print(k, "tempo", round(kk, 3), "len", round(len(x) / SR, 2), "slot", round(OLD[k] / SR, 2))
    else: x = tempo(x, 1.0)
    t = FIX[ORDER.index(k)]; starts.append(round(t, 3)); segs.append((t, x)); t += len(x) / SR
out = np.zeros(int((t + 0.3) * SR))
for t0, x in segs: a = int(t0 * SR); out[a:a + len(x)] += x
out *= 0.9 / np.abs(out).max(); sf.write("voice.wav", out.astype(np.float32), SR, subtype="PCM_16")
json.dump({"line_starts": starts, "dur": round(len(out) / SR, 3)}, open("starts.json", "w"))
print(starts, round(len(out) / SR, 2))
