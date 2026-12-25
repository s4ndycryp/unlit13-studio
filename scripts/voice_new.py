"""New video, no timeline yet: pick the best Chatterbox take per line, trim pauses, lay the lines out and fit the whole read to END seconds.
Usage: tts venv python scripts/voice_new.py <proj> [END=61.35]; lines.txt = "pause after | text". Writes body.wav/json, words_fixed.json, starts.json and src/videos/<proj>/lines.json."""
import sys, json, glob, re, subprocess as sp, difflib, os, numpy as np, soundfile as sf
from faster_whisper import WhisperModel
proj = sys.argv[1]; END = float(sys.argv[2]) if len(sys.argv) > 2 else 61.35; P = proj + "/voice"; SR = 24000
L = [(float(l.split("|")[0]), l.split("|")[1].strip()) for l in open(f"{P}/lines.txt") if l.strip()]
m = WhisperModel("small.en", device="cpu", compute_type="int8", cpu_threads=2)
num = {"15": "fifteen", "115": "one fifteen", "250": "two fifty", "2016": "twenty sixteen", "9": "nine", "10": "ten", "3": "three"}
norm = lambda s: " ".join(num.get(w, w) for w in re.sub(r"[^a-z0-9 ]", "", s.lower().replace("...", " ")).split()).split()
def ff(x, rate, sr=SR): return np.frombuffer(sp.run(["ffmpeg", "-v", "error", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-"] + (["-af", f"atempo={rate:.4f}"] if abs(rate - 1) > .005 else []) + ["-ar", str(sr), "-f", "f32le", "-"], input=x.astype(np.float32).tobytes(), capture_output=True, check=True).stdout, np.float32)
def tighten(x, keep=.24):
    q = np.sqrt(np.convolve(x ** 2, np.ones(480) / 480, "same")) < .012; cut = np.zeros(len(x), bool); i = 0
    while i < len(x):
        j = i
        while j < len(x) and q[j]: j += 1
        k = j - i - int(keep * SR)
        if k > 0: a = (i + j - k) // 2; cut[a:a + k] = True
        i = max(j, i + 1)
    return x[~cut]
pick = []
for i, (_, t) in enumerate(L):
    best = None
    for f in sorted(glob.glob(f"{P}/cb/{i:02d}_*.wav")):
        x, _ = sf.read(f, dtype="float32"); q = np.flatnonzero(np.abs(x) > .012); x = tighten(x[max(0, q[0] - 360): q[-1] + 1200])
        ww = [(w.word.strip(), w.start, w.end) for s in m.transcribe(ff(x, 1, 16000), word_timestamps=True)[0] for w in s.words]
        wer = 1 - difflib.SequenceMatcher(None, norm(t), norm(" ".join(w[0] for w in ww))).ratio(); sc = 6 * wer + .1 * abs(len(x) / SR - len(t) / 15)
        if best is None or sc < best[0]: best = (sc, f, x, wer, ww)
    pick.append(best); print(f"{i:2d} {os.path.basename(best[1])} {len(best[2])/SR:.2f}s miss {best[3]:.2f} | {' '.join(w[0] for w in best[4])}")
pause = sum(p for p, _ in L[:-1]); talk = sum(len(b[2]) for b in pick) / SR; rate = talk / (END - .25 - pause); print(f"talk {talk:.1f} pause {pause:.1f} -> speed x{rate:.3f}")
if rate < .97: k = (END - .25 - talk) / pause; L = [(p * k, t) for p, t in L]; rate = 1; print(f"pauses x{k:.2f}")
out = np.zeros(int((END + 1) * SR)); T, words, at = [], [], .25
for (ps, t), (_, f, x, _, ww) in zip(L, pick):
    y = ff(x, rate); y = .12 * y / (np.sqrt(np.mean(y ** 2)) + 1e-9); y = y * np.minimum(1, np.minimum(np.arange(len(y)) / 120, np.arange(len(y))[::-1] / 480)); a = int(at * SR); n = min(len(y), len(out) - a); out[a:a + n] += y[:n]
    disp = t.split(); st = [w[1] / rate for w in ww]
    if len(ww) != len(disp):
        cw = np.cumsum([0] + [len(w[0]) + 1 for w in ww]); s2 = st + [ww[-1][2] / rate]; ct = np.cumsum([0] + [len(d) + 1 for d in disp])[:-1] * cw[-1] / sum(len(d) + 1 for d in disp); st = [float(np.interp(c, cw, s2)) for c in ct]
    words += [{"text": d, "a": round(at + s, 3)} for d, s in zip(disp, st)]; T.append({"text": t, "start": round(at, 3), "end": round(at + n / SR, 3)}); at += n / SR + ps
sf.write(f"{P}/body.wav", np.clip(out * .95 / max(.95, np.abs(out).max()), -1, 1), SR); json.dump(T, open(f"{P}/body.json", "w"), indent=0); json.dump({"words": words}, open(f"{P}/words_fixed.json", "w"))
d = round(T[-1]["end"] + .1, 3); json.dump({"line_starts": [p["start"] for p in T], "line_ends": [p["end"] for p in T], "dur": d, "total_frames": round((d + 3) * 30)}, open(f"{P}/starts.json", "w"))
json.dump(T, open(f"src/videos/{proj}/lines.json", "w"), indent=0); print("end", T[-1]["end"], "starts", [p["start"] for p in T])
