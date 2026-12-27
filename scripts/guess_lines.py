"""Rough lines.json from <proj>/voice/lines.txt, so the pictures can be checked before the voice is ready (voice_new.py overwrites it). Usage: guess_lines.py <proj> [seconds, 30]"""
import sys, json, re
p = sys.argv[1]; L = [l.split("|") for l in open(f"{p}/voice/lines.txt") if l.strip()]; k = float(sys.argv[2]) if len(sys.argv) > 2 else 30.0; ch = sum(len(b.strip()) for _, b in L); r = (k - sum(float(a) for a, _ in L)) / ch; t = .05; o = []
for a, b in L:
    b = b.strip(); w = b.split(); n = [0]
    for x in w: n.append(n[-1] + len(x) + 1)
    d = len(b) * r; o.append({"text": b, "start": round(t, 3), "end": round(t + d, 3), "w": [[re.sub(r"[^a-z']", "", x.lower()), round(t + d * q / n[-1], 3)] for x, q in zip(w, n)]}); t += d + float(a)
json.dump(o, open(f"src/videos/{p}/lines.json", "w"), indent=0); print([x["start"] for x in o])
