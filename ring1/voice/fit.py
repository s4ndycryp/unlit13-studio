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
K = float(sys.argv[1]) if len(sys.argv) > 1 else 1.04
PICK = dict(a.split("=") for a in sys.argv[2:])  # e.g. l05=11
def af(x, chain):
    sf.write("/tmp/_t8.wav", x, SR)
    raw = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", "/tmp/_t8.wav", "-af", chain, "-f", "f32le", "-"], capture_output=True).stdout
    return np.frombuffer(raw, np.float32).astype(np.float64)
PHONE = "highpass=f=380,lowpass=f=3200,acompressor=threshold=-20dB:ratio=6,volume=1.6"
DOOR = "asetrate=48000*0.9,aresample=48000,atempo=1.0"   # a little lower and slower: your voice, wrong
ORDER = [f"l{i:02d}" for i in range(1, 18)]
GAP = [0, 0.4, 0.55, 0.5, 0.45, 0.4, 0.45, 0.4, 0.5, 0.5, 0.4, 0.55, 0.4, 0.3, 0.55, 0.5, 0.6]
VOL = {"l05": 0.85, "l08": 0.85, "l11": 0.85, "l14": 0.9}
segs, starts, ends, t = [], [], [], 0.25
for i, k in enumerate(ORDER):
    x = load(f"qw/{k}_{PICK.get(k, '6')}.wav"); x = squeeze(x, 0.45 if k == "l17" else 0.32); x = tempo(x, K)
    if k in ("l05", "l08", "l11"): x = af(x, PHONE)
    if k == "l14": x = af(x, DOOR)
    x = x / (np.abs(x).max() + 1e-9)
    t += GAP[i]
    starts.append(round(t, 3)); segs.append((t, x * VOL.get(k, 1.0))); t += len(x) / SR; ends.append(round(t, 3))
out = np.zeros(int((t + 0.3) * SR))
for t0, x in segs: a = int(t0 * SR); out[a:a + len(x)] += x
out *= 0.9 / np.abs(out).max(); sf.write("voice.wav", out.astype(np.float32), SR, subtype="PCM_16")
h = tempo(squeeze(load(f"qw/hook_{PICK.get('hook', '6')}.wav"), 0.3), K); sf.write("hook.wav", (0.9 * h / np.abs(h).max()).astype(np.float32), SR, subtype="PCM_16")
json.dump({"line_starts": starts, "line_ends": ends, "dur": round(t, 3), "total_frames": int(round((t + 4.2) * 30))}, open("starts.json", "w"))
print(starts, round(t, 2), round(t + 4.2, 2))
