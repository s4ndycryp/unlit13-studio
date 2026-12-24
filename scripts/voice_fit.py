"""Pick the best take of every line and place it on the EXISTING timeline (so the picture needs no re-render).
Usage: tts venv python scripts/voice_fit.py <proj>  reads <proj>/voice/cb/<line>_<seed>.wav + body.json, writes body.wav, body.json, words_fixed.json, starts.json.
Score = whisper word match, then how little the speed must change, then how lively the pitch is. Tempo only, never pitch."""
import sys, json, glob, re, subprocess as sp, difflib, numpy as np, soundfile as sf, os, shutil
from faster_whisper import WhisperModel
P = sys.argv[1] + "/voice"; SR = 24000; old = json.load(open(f"{P}/body_kokoro.json" if os.path.exists(f"{P}/body_kokoro.json") else f"{P}/body.json"))
if not os.path.exists(f"{P}/body_kokoro.json"): shutil.copy(f"{P}/body.json", f"{P}/body_kokoro.json"); shutil.copy(f"{P}/body.wav", f"{P}/body_kokoro.wav")
m = WhisperModel("small.en", device="cpu", compute_type="int8", cpu_threads=2); norm = lambda s: re.sub(r"[^a-z0-9 ]", "", s.lower().replace("...", " ")).split()
def ff(x, rate, sr=SR):
    a = ["ffmpeg", "-v", "error", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-"] + (["-af", f"atempo={rate:.4f}"] if abs(rate - 1) > .005 else []) + ["-ar", str(sr), "-f", "f32le", "-"]
    return np.frombuffer(sp.run(a, input=x.astype(np.float32).tobytes(), capture_output=True, check=True).stdout, np.float32)
def f0sd(x):  # pitch liveliness in semitones
    r = []
    for i in range(0, len(x) - 1200, 600):
        w = x[i:i + 1200] * np.hanning(1200)
        if np.sqrt(np.mean(w ** 2)) < .02: continue
        c = np.correlate(w, w, "full")[1199:]; k = 65 + int(np.argmax(c[65:340]))
        if c[k] > .45 * c[0]: r.append(12 * np.log2(SR / k / 100))
    return float(np.std(r)) if len(r) > 5 else 0
def tighten(x, need):  # too long for its slot: shorten the silences inside the line (keep 0.16 s) before touching the speed
    e = np.sqrt(np.convolve(x ** 2, np.ones(480) / 480, "same")); q = e < .012; i = 0; cut = np.zeros(len(x), bool)
    while i < len(x):
        j = i
        while j < len(x) and q[j]: j += 1
        if j - i > int(.16 * SR) and need > 0: k = min(j - i - int(.16 * SR), need); m0 = (i + j - k) // 2; cut[m0: m0 + k] = True; need -= k
        i = max(j, i + 1)
    y, p = [], 0; edge = np.flatnonzero(np.diff(cut.astype(int))) + 1
    return x[~cut] if len(edge) else x
out = np.zeros(int((old[-1]["end"] + .8) * SR)); T, words, bad = [], [], []
for i, l in enumerate(old):
    slot = (old[i + 1]["start"] - .1 if i + 1 < len(old) else old[-1]["end"] + .65) - l["start"]; best = None
    for f in sorted(glob.glob(f"{P}/cb/{i:02d}_*.wav")):
        x, _ = sf.read(f, dtype="float32"); q = np.flatnonzero(np.abs(x) > .012); x = x[max(0, q[0] - 360): q[-1] + 1200]
        x = tighten(x, int(len(x) - slot * SR))
        ww = [(w.word.strip(), w.start, w.end) for s in m.transcribe(ff(x, 1, 16000), word_timestamps=True)[0] for w in s.words]
        wer = 1 - difflib.SequenceMatcher(None, norm(l["text"]), norm(" ".join(w[0] for w in ww))).ratio()
        rate = max(1.0, len(x) / SR / slot); sc = 6 * wer + 3 * max(0, rate - 1.12) - .06 * min(f0sd(x), 5)
        if best is None or sc < best[0]: best = (sc, f, x, rate, wer, ww)
    sc, f, x, rate, wer, ww = best; y = ff(x, rate); y = .12 * y / (np.sqrt(np.mean(y ** 2)) + 1e-9); fade = np.minimum(1, np.minimum(np.arange(len(y)) / 120, np.arange(len(y))[::-1] / 480)); y = y * fade
    a = int(l["start"] * SR); n = min(len(y), len(out) - a); out[a:a + n] += y[:n]; T.append({"text": l["text"], "start": l["start"], "end": round(l["start"] + n / SR, 3)})
    disp = l["text"].replace("...", "... ").split(); st = [w[1] / rate for w in ww]
    if len(ww) != len(disp):
        cw = np.cumsum([0] + [len(w[0]) + 1 for w in ww]); s2 = st + [ww[-1][2] / rate]; ct = np.cumsum([0] + [len(d) + 1 for d in disp])[:-1] * cw[-1] / sum(len(d) + 1 for d in disp); st = [float(np.interp(c, cw, s2)) for c in ct]
    words += [{"text": d, "a": round(l["start"] + s, 3)} for d, s in zip(disp, st)]
    print(f"{i:2d} {os.path.basename(f)} speed x{rate:.2f} miss {wer:.2f} pitch {f0sd(x):.1f} | {' '.join(w[0] for w in ww)}")
T[-1]["end"] = old[-1]["end"]; sf.write(f"{P}/body.wav", np.clip(out * .95 / max(.95, np.abs(out).max()), -1, 1), SR); json.dump(T, open(f"{P}/body.json", "w"), indent=0)
json.dump({"words": words}, open(f"{P}/words_fixed.json", "w")); d = round(T[-1]["end"] + .1, 3)
json.dump({"line_starts": [p["start"] for p in T], "line_ends": [p["end"] for p in T], "dur": d, "total_frames": round((d + 3) * 30)}, open(f"{P}/starts.json", "w"))
