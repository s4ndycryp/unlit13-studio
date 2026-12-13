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
ORDER = [f"l{i:02d}" for i in range(1, 18)]
GAP = {k: 0.38 for k in ORDER}; GAP.update({"l02": 0.3, "l03": 0.35, "l04": 0.4, "l05": 0.75, "l06": 0.95, "l07": 0.5, "l08": 1.0, "l09": 0.9, "l10": 0.8, "l11": 0.6, "l12": 0.8, "l13": 1.1, "l14": 0.9, "l15": 1.2, "l16": 0.9, "l17": 1.0})
MAXP = {"l04": 0.8, "l05": 0.55, "l08": 0.7, "l11": 0.5, "l12": 0.8, "l13": 0.9, "l16": 0.7, "l17": 0.7}
def pitch(x, semis):  # lower the pitch, keep the length
    r = 2 ** (semis / 12); sf.write("/tmp/_p8.wav", x, SR)
    raw = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", "/tmp/_p8.wav", "-af", f"asetrate={int(SR * r)},aresample={SR},atempo={1 / r:.5f}", "-f", "f32le", "-"], capture_output=True).stdout
    return np.frombuffer(raw, np.float32).astype(np.float64)
segs, starts, t = [], [], 0.25
for k in ORDER:
    x = load(f"qw/{k}.wav"); x = squeeze(x, MAXP.get(k, 0.36))
    if k == "l07":  # through the keyhole: thin, boxy, a little slap
        sf.write("/tmp/_k.wav", x, SR); x = np.frombuffer(subprocess.run(["ffmpeg", "-loglevel", "error", "-i", "/tmp/_k.wav", "-af", "highpass=f=500,lowpass=f=3200,aecho=0.7:0.5:18:0.35", "-f", "f32le", "-"], capture_output=True).stdout, np.float32).astype(np.float64)
    if k == "l13":  # the thing: down the dark hall, a long tail
        sf.write("/tmp/_k.wav", x, SR); x = np.frombuffer(subprocess.run(["ffmpeg", "-loglevel", "error", "-i", "/tmp/_k.wav", "-af", "apad=pad_dur=0.6,aecho=0.8:0.6:90|170|260:0.4|0.28|0.18", "-f", "f32le", "-"], capture_output=True).stdout, np.float32).astype(np.float64)
    x = tempo(x, 1.0 if k in ("l07", "l13") else K)
    if k != "l01": t += GAP[k]
    starts.append(round(t, 3)); segs.append((t, x)); t += len(x) / SR
out = np.zeros(int((t + 0.3) * SR))
for t0, x in segs: a = int(t0 * SR); out[a:a + len(x)] += x
out *= 0.9 / np.abs(out).max(); sf.write("voice.wav", out.astype(np.float32), SR, subtype="PCM_16")
vend = len(out) / SR
json.dump({"line_starts": starts, "dur": round(vend, 3), "total_frames": int(round((starts[-1] + len(segs[-1][1]) / SR + 4.6) * 30))}, open("starts.json", "w"))
print(starts, round(vend, 2))
