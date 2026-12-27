"""Middle (or a set part) of every shot, as frame numbers for bridge-stills.mjs. Usage: shot_frames.py <tsx> [part 0-1, default .6]"""
import sys, re, json, os
f = sys.argv[1]; k = float(sys.argv[2]) if len(sys.argv) > 2 else .6; s = open(f).read(); L = json.load(open(os.path.dirname(f) + "/lines.json"))
T = [l["start"] for l in L]; E = [l["end"] for l in L]; at = lambda i, w, n=0: ([a for x, a in L[i]["w"] if x == w] + [T[i]] * 9)[n]; V = dict(T=T, E=E, at=at)
for l in L: [print("word not found?", l["text"]) for _ in () ]
for m in re.finditer(r"\b([A-Z][A-Z0-9]*) = ((?:at\(|E\[|T\[|[A-Z]+ [-+])[^;]*?)(?=, [A-Z][A-Z0-9]* = |;)", s):
    try: V[m[1]] = eval(m[2], V)
    except Exception: pass
for m in re.finditer(r"^const ([A-Z][A-Z0-9]*) = (\[at\(.*\]);", s, re.M): V[m[1]] = eval(m[2], V)
for i, w in set(re.findall(r'at\((\d+), "([^"]+)"', s)):
    if not any(x == w for x, _ in L[int(i)]["w"]): print("MISSING WORD", i, w, file=sys.stderr)
t = [eval(m[1] or m[2], V) for m in re.finditer(r"(?:^  |\), )S\((.+?), (?:\[|\.\.\.)|^  (?:SL|M3)\([^)]*\)\((.+?)(?:, -?[\d.]+, -?[\d.]+)?\),$", s, re.M)]; end = L[-1]["end"] + .9
for a, b in zip(t, t[1:]):
    if b - a < .35: print("SHORT OR BACKWARDS", round(a, 2), round(b, 2), file=sys.stderr)
print(",".join(str(round((a + (b - a) * k) * 30)) for a, b in zip(t, t[1:] + [end])))
