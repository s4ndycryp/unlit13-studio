"""Re-voice an existing short with Kokoro George, keeping the picture: each script line is placed at its old start
time (voice/starts.json), squeezed with atempo only if it would run into the next line. The villain line (D:) keeps
the old voice. Writes voice/voice.wav (48k), hook.wav, words_fixed.json, linewords.json (old ones backed up to voice/old_*).
Usage (kk venv for kokoro, tts venv for whisper is called as a subprocess):
  python revoice.py <proj> [panic line numbers, comma sep]"""
import sys, os, re, json, subprocess, shutil, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import realsfx as rs
S = "/tmp/claude-0/-home-user/13c9564c-8f32-523f-b9d0-418e718be64f/scratchpad"
p = sys.argv[1]; PANIC = {int(x) for x in sys.argv[2].split(",")} if len(sys.argv) > 2 else set()
V = f"{p}/voice"; k = Kokoro(f"{S}/kmodel/kokoro-v1.0.onnx", f"{S}/kmodel/voices-v1.0.bin"); SR = 48000
NUM = "oh one two three four five six seven eight nine ten eleven twelve".split()
TENS = {2: "twenty", 3: "thirty", 4: "forty", 5: "fifty"}
def say_time(m):
    h, mm = int(m.group(1)), int(m.group(2))
    w = NUM[h] + " " + ("o'clock" if mm == 0 else ("oh " + NUM[mm] if mm < 10 else (NUM[mm] if mm <= 12 else
        {13: "thirteen", 14: "fourteen", 15: "fifteen", 16: "sixteen", 17: "seventeen", 18: "eighteen", 19: "nineteen"}.get(mm)
        or TENS[mm // 10] + ("-" + NUM[mm % 10] if mm % 10 else ""))))
    return w
def spoken(t): return re.sub(r"(\d{1,2}):(\d{2})", say_time, t)
def tts(text, sp):
    a, sr = k.create(spoken(text), voice="bm_george", speed=sp, lang="en-gb")
    i = np.flatnonzero(np.abs(a) > 0.01); a = a[max(0, i[0] - 240): i[-1] + 480]
    a = np.interp(np.arange(0, len(a), sr / SR), np.arange(len(a)), a)  # 24k -> 48k
    return 0.12 * a / (np.sqrt(np.mean(a ** 2)) + 1e-9)
def atempo(a, f):
    r = subprocess.run(["ffmpeg", "-loglevel", "error", "-f", "f64le", "-ar", str(SR), "-ac", "1", "-i", "-", "-af", f"atempo={f:.4f}",
                        "-f", "f64le", "-"], input=a.astype(np.float64).tobytes(), capture_output=True)
    return np.frombuffer(r.stdout, np.float64)
def breath(kind):
    key, g = {"in": ("65620", 0.10), "gasp": ("252236", 0.16)}[kind]; x = rs.load(key)
    x = x[: int(0.9 * rs.SR)]; x = np.interp(np.arange(0, len(x), rs.SR / SR), np.arange(len(x)), x) if rs.SR != SR else x
    return g * x / (np.abs(x).max() + 1e-9)
def rd(path):
    r = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", path, "-ac", "1", "-ar", str(SR), "-f", "f64le", "-"], capture_output=True)
    return np.frombuffer(r.stdout, np.float64)
def whisper(a):  # word timings via the tts venv (faster-whisper), on a raw 16k f32 array
    a16 = np.interp(np.arange(0, len(a), 3), np.arange(len(a)), a).astype(np.float32); a16.tofile(f"{S}/rv.f32")
    code = ("import numpy as np,json;from faster_whisper import WhisperModel;m=WhisperModel('small.en',device='cpu',compute_type='int8');"
            f"x=np.fromfile('{S}/rv.f32',np.float32);print(json.dumps([[w.word.strip(),w.start,w.end] for s in m.transcribe(x,word_timestamps=True)[0] for w in s.words]))")
    return json.loads(subprocess.run([f"{S}/tts/bin/python", "-c", code], capture_output=True, text=True).stdout.strip().splitlines()[-1])
def align(tokens, ww, off):  # script tokens -> times, by character position along whisper's words
    if not ww: return [[t, off] for t in tokens]
    if len(ww) == len(tokens): return [[t, round(off + w[1], 3)] for t, w in zip(tokens, ww)]
    cw = np.cumsum([0] + [len(w[0]) + 1 for w in ww]); ct = np.cumsum([0] + [len(t) + 1 for t in tokens]) * cw[-1] / (sum(len(t) + 1 for t in tokens))
    st = [w[1] for w in ww] + [ww[-1][2]]
    return [[t, round(off + float(np.interp(c, cw, st)), 3)] for t, c in zip(tokens, ct[:-1])]

ST = json.load(open(f"{V}/starts.json")); LS, LE, DUR = ST["line_starts"], ST["line_ends"], ST["dur"]
lines = [l for l in open(f"{p}/SCRIPT.txt") if l.strip()]
hook = lines[0].split(":", 1)[1].strip(); body = [re.sub(r"^\d+\.\s*", "", l.strip()) for l in lines[1:]]
for f in ["voice.wav", "hook.wav", "words_fixed.json", "linewords.json"]:
    if not os.path.exists(f"{V}/old_{f}"): shutil.copy(f"{V}/{f}", f"{V}/old_{f}")
old = rd(f"{V}/old_voice.wav"); oldw = json.load(open(f"{V}/old_words_fixed.json"))["words"]; oldlw = json.load(open(f"{V}/old_linewords.json"))
N = int(DUR * SR); out = np.zeros(N); words, lw = [], {}
for i, text in enumerate(body):
    n = i + 1; s = LS[i]; nxt = LS[i + 1] if i + 1 < len(LS) else DUR; slot = nxt - s - 0.12
    if text.startswith("D:"):  # villain: keep the old take exactly
        a0, a1 = int(s * SR), int(min(nxt, LE[i] + 0.1) * SR); out[a0:a1] += old[a0:a1]
        words += [w for w in oldw if s - 0.3 <= w["a"] < LE[i] + 0.05]; lw[str(n)] = oldlw[str(n)]; continue
    sp = 1.12 if n in PANIC else 1.05; a = tts(text, sp)
    if len(a) / SR > slot: sp = min(1.3, sp * len(a) / SR / slot * 1.02); a = tts(text, sp)  # talk faster first (natural)
    if len(a) / SR > slot: a = atempo(a, min(1.25, len(a) / SR / slot))  # then squeeze the rest
    if n in PANIC: a *= 10 ** (2 / 20)
    if len(a) / SR > slot + 0.09: print("  WARNING line", n, "still long", round(len(a) / SR - slot, 2))
    a = a[: int((slot + 0.09) * SR)]
    if n in PANIC and s > 0.6:  # a gasp in the gap before the line
        b = breath("gasp"); b0 = max(0, int(s * SR) - len(b)); out[b0:b0 + len(b)] += b[: int(s * SR) - b0]
    a0 = int(s * SR); out[a0:a0 + len(a)] += a[: N - a0]
    tk = text.replace("Real fact:", "Real fact:").split(); al = align(tk, whisper(a), s)
    words += [{"text": t, "a": tt} for t, tt in al]; lw[str(n)] = [[t.strip(",.?!:"), tt] for t, tt in al]
    print(n, round(sp, 2), round(len(a) / SR, 2), "/", round(slot, 2), text[:50], flush=True)
out *= 0.95 / max(0.95, np.abs(out).max())
sf.write(f"{V}/voice.wav", out.astype(np.float32), SR, subtype="PCM_16")
json.dump({"words": sorted(words, key=lambda w: w["a"])}, open(f"{V}/words_fixed.json", "w"))
json.dump(lw, open(f"{V}/linewords.json", "w"))
h = tts(hook, 1.12) * 10 ** (2 / 20); hb = breath("gasp")
hk = np.concatenate([np.zeros(int(0.05 * SR)), hb, h, np.zeros(int(0.3 * SR))]); hk *= 0.95 / max(0.95, np.abs(hk).max())
sf.write(f"{V}/hook.wav", hk.astype(np.float32), SR, subtype="PCM_16")
print("done", p, round(len(out) / SR, 2), "s; hook", round(len(hk) / SR, 2), "s")
