"""Place the Qwen3 lines on the Part 6 line starts (the picture is timed to them): trim silence, speed up only
where a line would overrun its slot (max 1.15x), line 8 anchored so "Help." lands on 45.96 (her mouth)."""
import json, subprocess, numpy as np, soundfile as sf
SR = 48000; D = json.load(open("timeline_chatterbox.json")); LS = D["line_starts"]; END = 62.1
def load(p):
    raw = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", p, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True).stdout
    x = np.frombuffer(raw, np.float32).astype(np.float64)
    e = np.convolve(np.abs(x), np.ones(480) / 480, "same"); on = np.nonzero(e > 0.02 * e.max())[0]
    return x[max(0, on[0] - 1200): on[-1] + 2400]
def tempo(x, k):
    if abs(k - 1) < 0.01: return x
    sf.write("/tmp/_t.wav", x, SR)
    raw = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", "/tmp/_t.wav", "-af", f"atempo={k:.4f}", "-f", "f32le", "-"], capture_output=True).stdout
    return np.frombuffer(raw, np.float32).astype(np.float64)
out = np.zeros(int(62.23 * SR)); info = []
for i in range(10):
    x = load(f"qw/l{i + 1:02d}.wav"); x /= np.abs(x).max() + 1e-9
    nxt = LS[i + 1] if i < 9 else END
    t0 = LS[i]; slot = nxt - t0 - 0.2
    if i == 7:  # "Help." is the last word (~0.45 s long incl. tail): end the line at 45.96 + 0.55
        slot = 46.5 - t0
    k = min(1.15, max(1.0, len(x) / SR / slot)); x = tempo(x, k)
    if i == 7: t0 = max(LS[7], 46.5 - len(x) / SR)
    a = int(t0 * SR); b = min(len(out), a + len(x)); out[a:b] += x[: b - a]
    info.append((i + 1, round(t0, 2), round(len(x) / SR, 2), round(k, 3)))
out *= 0.9 / np.abs(out).max()
sf.write("voice.wav", out.astype(np.float32), SR, subtype="PCM_16")
print(info)
