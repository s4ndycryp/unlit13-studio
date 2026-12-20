"""Word timings for the Spin body: whisper each phrase, then map the display words (3:33 AM.) onto whisper's timeline."""
import json, subprocess, numpy as np
from faster_whisper import WhisperModel
P = "grav1/voice"; ph = json.load(open(f"{P}/body.json"))
x = np.frombuffer(subprocess.run(["ffmpeg", "-loglevel", "error", "-i", f"{P}/body.wav", "-ac", "1", "-ar", "16000", "-f", "f32le", "-"], capture_output=True).stdout, np.float32)
m = WhisperModel("small.en", device="cpu", compute_type="int8"); words, heard = [], []
for p in ph:
    disp = p["text"].replace("Twelve oh four PM,", "12:04 PM,").replace("four hundred and ninety metres.", "490 metres.").replace("three hundred and thirty.", "330.").replace("four hundred metres", "400 metres").replace("...", "... ").split()
    a = x[int(p["start"] * 16000): int(p["end"] * 16000) + 1600]
    ww = [[w.word.strip(), w.start, w.end] for s in m.transcribe(a, word_timestamps=True)[0] for w in s.words]; heard += [w[0] for w in ww]
    if len(ww) == len(disp): tt = [w[1] for w in ww]
    else:
        cw = np.cumsum([0] + [len(w[0]) + 1 for w in ww]); st = [w[1] for w in ww] + [ww[-1][2]]
        ct = np.cumsum([0] + [len(d) + 1 for d in disp])[:-1] * cw[-1] / sum(len(d) + 1 for d in disp); tt = [float(np.interp(c, cw, st)) for c in ct]
    words += [{"text": d, "a": round(p["start"] + t, 3)} for d, t in zip(disp, tt)]
json.dump({"words": words}, open(f"{P}/words_fixed.json", "w"))
LS = [p["start"] for p in ph]; LE = [p["end"] for p in ph]; dur = round(LE[-1] + 0.1, 3)
json.dump({"line_starts": LS, "line_ends": LE, "dur": dur, "total_frames": round((dur + 3.0) * 30)}, open(f"{P}/starts.json", "w"))
print(" ".join(heard))
