"""Word times for the Qwen3 voice: faster-whisper times, aligned onto the script tokens (difflib), gaps interpolated."""
import json, re, difflib, subprocess, numpy as np
from faster_whisper import WhisperModel
raw = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", "voice.wav", "-ac", "1", "-ar", "16000", "-f", "f32le", "-"], capture_output=True).stdout
a = np.frombuffer(raw, np.float32)
m = WhisperModel("small.en", device="cpu", compute_type="int8")
segs, _ = m.transcribe(a, word_timestamps=True)
H = [(w.word.strip(), w.start, w.end) for s in segs for w in s.words]
NUM = {"20": "twenty", "6": "six", "5": "five", "13": "thirteen", "3": "three", "10": "ten", "11": "eleven", "12": "twelve", "2": "two", "1211": "twelveeleven", "7": "seven", "1212": "twelvetwelve", "14": "fourteen", "am": "am", "a.m.": "am", "id": "id", "i.d.": "id", "a": "a", "9": "nine", "400": "fourhundred", "am": "am"}
def norm(t): t = re.sub(r"[^a-z0-9']", "", t.lower()); return NUM.get(t, t)
LINES = [m[2].replace('"', "") for m in (re.match(r"\s*(\d+)\. (.*)", l) for l in open("../SCRIPT.txt").read().splitlines()) if m]
S = [(li, t) for li, l in enumerate(LINES) for t in l.split() if not re.fullmatch(r"[A-Z]:", t)]
sm = difflib.SequenceMatcher(a=[norm(t) for _, t in S], b=[norm(h[0]) for h in H], autojunk=False)
T = [None] * len(S)
for blk in sm.get_matching_blocks():
    for k in range(blk.size): T[blk.a + k] = (H[blk.b + k][1], H[blk.b + k][2])
known = [i for i, x in enumerate(T) if x]
for i in range(len(S)):
    if T[i] is None:
        p = max([j for j in known if j < i], default=None); n = min([j for j in known if j > i], default=None)
        ta = T[p][1] if p is not None else 0; tb = T[n][0] if n is not None else ta + 0.4
        cnt = (n if n is not None else len(S)) - (p if p is not None else -1); pos = i - (p if p is not None else -1)
        T[i] = (ta + (tb - ta) * (pos - 0.5) / cnt, ta + (tb - ta) * (pos + 0.4) / cnt)
words = [{"text": t, "a": round(T[i][0], 2), "b": round(T[i][1], 2), "line": li} for i, (li, t) in enumerate(S)]
starts = [words[i]["a"] for i in range(len(S)) if i == 0 or S[i - 1][0] != S[i][0]]
json.dump({"words": words, "line_starts": starts, "frames": []}, open("timeline.json", "w"), indent=0)
print(len(known), "/", len(S), "matched; line starts", starts)
print([(w["text"], w["a"]) for w in words])
