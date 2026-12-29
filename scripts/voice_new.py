"""New video, no timeline yet: pick the best Chatterbox take per line, trim pauses, lay the lines out and fit the whole read to END seconds.
Usage: tts venv python scripts/voice_new.py <proj> [END=61.35]; lines.txt = "pause after | text", a "[1.2]" inside the text is a pause mid-line. The voice is never sped up: pauses scale to fit, so cut words if it says pauses < x0.8. Writes body.wav/json, words_fixed.json, starts.json and src/videos/<proj>/lines.json."""
import sys, json, glob, re, subprocess as sp, difflib, os, numpy as np, soundfile as sf
from faster_whisper import WhisperModel
proj = sys.argv[1]; END = float(sys.argv[2]) if len(sys.argv) > 2 else 61.35; P = proj + "/voice"; SR = 24000
RAW = [(float(l.split("|")[0]), l.split("|")[1].strip()) for l in open(f"{P}/lines.txt") if l.strip()]
GAP = [[(len(t[:g.start()].split()) - sum(1 for _ in re.finditer(r"\[[\d.]+\]", t[:g.start()])), float(g.group(1))) for g in re.finditer(r"\[([\d.]+)\]", t)] for _, t in RAW]   # "[1.2]" inside a line = the narrator stops there
L = [(p, re.sub(r"\[[\d.]+\]\s*", "", t)) for p, t in RAW]
m = WhisperModel("small.en", device="cpu", compute_type="int8", cpu_threads=2)
num = {"1": "one", "2": "two", "11": "eleven", "12": "twelve", "13": "thirteen", "20": "twenty", "15": "fifteen", "115": "one fifteen", "250": "two fifty", "2016": "twenty sixteen", "9": "nine", "10": "ten", "3": "three", "7": "seven"}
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
talk = sum(len(b[2]) for b in pick) / SR; pause = sum(p for p, _ in L[:-1]) + sum(g for G in GAP for _, g in G); k = (END - .05 - talk) / pause; rate = 1
print(f"talk {talk:.1f} pauses {pause * k:.1f} (x{k:.2f})" + ("  <-- TOO MANY WORDS" if k < .8 else "")); L = [(p * k, t) for p, t in L]
out = np.zeros(int((END + 1) * SR)); T, words, at = [], [], .05
for (ps, t), (_, f, x, _, ww), G in zip(L, pick, GAP):
    y = .12 * x / (np.sqrt(np.mean(x ** 2)) + 1e-9); y = y * np.minimum(1, np.minimum(np.arange(len(y)) / 120, np.arange(len(y))[::-1] / 480)); disp = t.split(); st = [w[1] for w in ww]
    if len(ww) != len(disp):
        cw = np.cumsum([0] + [len(w[0]) + 1 for w in ww]); s2 = st + [ww[-1][2]]; ct = np.cumsum([0] + [len(d) + 1 for d in disp])[:-1] * cw[-1] / sum(len(d) + 1 for d in disp); st = [float(np.interp(c, cw, s2)) for c in ct]
    for j, d in enumerate(disp[:-1]):                            # whisper marks the choice's "B" at the start of the pause before it
        if j and d == "B,": st[j] = max(st[j], st[j + 1] - .62)
    gaps = []
    for w, g in reversed(G):                                     # open the quietest point just before that word
        c = int(st[w] * SR); lo = max(0, c - int(.3 * SR)); e = np.convolve(y[lo:c + int(.12 * SR)] ** 2, np.ones(1200), "same"); cut = lo + int(np.argmin(e)); n0 = int(g * k * SR)
        y = np.concatenate([y[:cut], np.zeros(n0), y[cut:]]); st = [s + g * k if j >= w else s for j, s in enumerate(st)]; gaps = [[cut / SR, (cut + n0) / SR]] + [[p + g * k, q + g * k] for p, q in gaps]
    a = int(at * SR); n = min(len(y), len(out) - a); out[a:a + n] += y[:n]
    words += [{"text": d, "a": round(at + s, 3)} for d, s in zip(disp, st)]; T.append({"text": t, "start": round(at, 3), "end": round(at + n / SR, 3), "w": [[re.sub(r"[^a-z']", "", d.lower()), round(at + s, 3)] for d, s in zip(disp, st)], "gaps": [[round(at + p, 3), round(at + q, 3)] for p, q in gaps]}); at += n / SR + ps
sf.write(f"{P}/body.wav", np.clip(out * .95 / max(.95, np.abs(out).max()), -1, 1), SR); json.dump(T, open(f"{P}/body.json", "w"), indent=0); json.dump({"words": words}, open(f"{P}/words_fixed.json", "w"))
d = round(T[-1]["end"] + .1, 3); json.dump({"line_starts": [p["start"] for p in T], "line_ends": [p["end"] for p in T], "dur": d, "total_frames": round((d + 3) * 30)}, open(f"{P}/starts.json", "w"))
json.dump(T, open(f"src/videos/{proj}/lines.json", "w"), indent=0); print("end", T[-1]["end"], "starts", [p["start"] for p in T])
