"""Part 5 captions: karaoke chunks of up to 3 words (active word yellow), plus the hook and title overlays."""
import json, re
HDR = open("floor13d/subs/part4_body.ass").read().split("[Events]")[0].replace(
    "Style: Cap,", "Style: HCap,Inter Display Black,128,&H00FFFFFF,&H00FFFFFF,&H00140C1C,&H96000000,0,0,0,0,100,100,3,0,1,12,6,5,110,110,0,1\nStyle: Cap,")
EV = "[Events]\nFormat: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text\n"
W = json.load(open("floor13e/voice/timeline.json"))["words"]
HOOK0, HOOK1 = 30.95, 34.283
def ts(t):
    t = max(0, t); h = int(t // 3600); m = int(t % 3600 // 60); s = t % 60
    return f"{h}:{m:02d}:{s:05.2f}"
def chunks(words):
    out, cur = [], []
    for w in words:
        cur.append(w)
        if len(cur) == 3 or re.search(r"[.,?!:…]$", w["text"]): out.append(cur); cur = []
    if cur: out.append(cur)
    return out
def karaoke(words, off, style, posfn, end_cap=None):
    L = []
    cs = chunks(words)
    for ci, c in enumerate(cs):
        nxt = cs[ci + 1][0]["a"] if ci + 1 < len(cs) else c[-1]["b"] + 0.6
        for i, w in enumerate(c):
            a = w["a"]; b = c[i + 1]["a"] if i + 1 < len(c) else min(nxt, c[-1]["b"] + 0.5)
            if end_cap: b = min(b, end_cap)
            txt = " ".join(("{\\c&H004DD8FF&\\fscx108\\fscy108}" + x["text"].upper() + "{\\c&H00FFFFFF&\\fscx100\\fscy100}") if j == i else x["text"].upper() for j, x in enumerate(c))
            x, y = posfn(a)
            pop = "\\fscx90\\fscy90\\t(0,80,\\fscx100\\fscy100)" if i == 0 else ""
            L.append(f"Dialogue: 0,{ts(a - off)},{ts(b - off)},{style},,0,0,0,,{{\\an5\\pos({x},{y}){pop}}}{txt}")
    return L
for w in W: w["text"] = w["text"].replace("6.", "6").replace("Okerfor", "Okafor")
# ---- body (starts at voice t = 0) ----
body = karaoke(W, 0, "Cap", lambda a: (720, 560) if a >= 49.1 else (720, 2090))
pop = "\\fscx70\\fscy70\\t(0,120,\\fscx100\\fscy100)"
body += [
    f"Dialogue: 1,{ts(0.0)},{ts(4.4)},Tag,,0,0,0,,{{\\an8\\pos(720,210){pop}}} UNLIT13 · PART 5 ",
    f"Dialogue: 1,{ts(0.25)},{ts(4.4)},Chip,,0,0,0,,{{\\an8\\pos(720,350){pop}}} YOU CHOSE {{\\c&H004E5AFF&}}B{{\\c&H00E6F1F6&}}: CALL MY OWN NUMBER ",
    f"Dialogue: 1,{ts(4.95)},{ts(7.6)},Chip,,0,0,0,,{{\\an8\\pos(720,230){pop}\\fs64}} PREVIOUSLY: I LOST 3 YEARS ON FLOOR 13 ",
]
open("floor13e/subs/part5_body.ass", "w").write(HDR + EV + "\n".join(body) + "\n")
# ---- hook (voice 31.05 .. 33.85) ----
hw = [w for w in W if w["a"] >= HOOK0 - 0.05 and w["a"] < HOOK1]
hook = karaoke(hw, HOOK0, "HCap", lambda a: (720, 2090), end_cap=HOOK1)
hook += [f"Dialogue: 1,{ts(0.0)},{ts(HOOK1 - HOOK0)},Tag,,0,0,0,,{{\\an8\\pos(720,210)}} UNLIT13 · PART 5 "]
open("floor13e/subs/hook.ass", "w").write(HDR + EV + "\n".join(hook) + "\n")
print(len(body), [w["text"] for w in hw])
