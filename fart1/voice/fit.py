"""Hide and Seek voice: trim each Qwen line, shrink long inner pauses, butt the lines with story-paced gaps -> voice.wav + line_starts."""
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
import sys
K = float(sys.argv[1]) if len(sys.argv) > 1 else 1.08
W15 = sys.argv[2] if len(sys.argv) > 2 else "w15"; M19 = sys.argv[3] if len(sys.argv) > 3 else "m19"
ORDER = [f"l{i:02d}" for i in range(1, 21)]
GAP = {k: 0.22 for k in ORDER}; GAP.update({"l02": 1.3, "l03": 0.6, "l04": 0.45, "l06": 0.2, "l08": 1.4, "l09": 0.7, "l11": 0.3, "l13": 0.35, "l14": 0.4, "l16": 0.45, "l17": 1.0, "l18": 0.6, "l19": 0.5, "l20": 1.4})
MAXP = {"l01": 0.45, "l03": 0.5, "l07": 0.45, "l08": 0.7, "l14": 0.6, "l16": 0.55, "l17": 0.6, "l19": 0.5}
segs, starts, t, extra, ends = [], [], 0.25, {}, []
for k in ORDER:
    x = load(f"qw/{k}.wav"); x = squeeze(x, MAXP.get(k, 0.32)); x = tempo(x, K)
    if k != "l01": t += GAP[k]
    starts.append(round(t, 3)); segs.append((t, x)); t += len(x) / SR; ends.append(round(t, 3))
    for after, who, g in (("l15", W15, 0.12), ("l19", M19, 0.3)):
        if k == after:
            y = load(f"qw/{who}.wav"); y = squeeze(y, 0.3); t += g; extra[who[0]] = round(t, 3); segs.append((t, y * 0.95)); t += len(y) / SR; extra[who[0] + "end"] = round(t, 3)
out = np.zeros(int((t + 0.3) * SR))
for t0, x in segs: a = int(t0 * SR); out[a:a + len(x)] += x
out *= 0.9 / np.abs(out).max(); sf.write("voice.wav", out.astype(np.float32), SR, subtype="PCM_16")
vend = len(out) / SR
json.dump({"line_starts": starts, "line_ends": ends, "extra": extra, "dur": round(vend, 3), "total_frames": int(round((t + 4.2) * 30))}, open("starts.json", "w"))
print(starts, extra, round(vend, 2), round(t + 4.2, 2))
