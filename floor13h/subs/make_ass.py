"""Part 6 captions: karaoke chunks of up to 3 words (active word yellow), script text on whisper times
(each line's first word clamped to its true line start), the hook and the overlays."""
import json, re, sys
sys.path.insert(0, "floor13e/subs")
HDR = open("floor13d/subs/part4_body.ass").read().split("[Events]")[0].replace(
    "Style: Cap,", "Style: CapBox,Inter Display Black,112,&H00FFFFFF,&H00FFFFFF,&H00140C1C,&H00140C1C,0,0,0,0,100,100,3,0,3,22,0,5,150,150,0,1\nStyle: HCap,Inter Display Black,128,&H00FFFFFF,&H00FFFFFF,&H00140C1C,&H96000000,0,0,0,0,100,100,3,0,1,12,6,5,110,110,0,1\nStyle: Cap,")
EV = "[Events]\nFormat: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text\n"
D = json.load(open("floor13h/voice/timeline.json"))
W = [dict(w) for w in D["words"]]
LINES = [l.split(". ", 1)[1] for l in open("floor13h/SCRIPT.txt").read().splitlines()[1:12]]
toks = [(li, t) for li, l in enumerate(LINES) for t in l.split()]
assert len(toks) == len(W), (len(toks), len(W))
NUM = {"thirteen.": "13.", "ten.": "10.", "eleven.": "11.", "twelve.": "12.", "twelve,": "12,", "twelve": "12", "eleven": "11"}
STARTS = json.load(open("floor13h/voice/starts.json"))["line_starts"]
for i, (li, t) in enumerate(toks):
    t = t.strip('"'); W[i]["text"] = NUM.get(t.lower(), t); W[i]["line"] = li
    if i == 0 or toks[i - 1][0] != li: W[i]["a"] = max(W[i]["a"], STARTS[li] - 0.02); W[i]["first"] = True
# "twelve eleven" is one number on screen
for i in range(len(W) - 1):
    if W[i]["text"] == "12" and W[i + 1]["text"] == "11": W[i]["text"] = "1211"; W[i + 1]["text"] = ""
W = [w for w in W if w["text"]]
def ts(t):
    t = max(0, t); h = int(t // 3600); m = int(t % 3600 // 60); s = t % 60
    return f"{h}:{m:02d}:{s:05.2f}"
def chunks(words):
    out, cur = [], []
    for w in words:
        if cur and w.get("first"): out.append(cur); cur = []
        cur.append(w)
        if len(cur) == 3 or re.search(r"[.,?!:…]$", w["text"]): out.append(cur); cur = []
    if cur: out.append(cur)
    return out
def karaoke(words, off, style, posfn, end_cap=None, gap_after=None, boxfn=lambda a: False):
    L = []; cs = chunks(words)
    for ci, c in enumerate(cs):
        nxt = cs[ci + 1][0]["a"] if ci + 1 < len(cs) else c[-1]["b"] + 0.6
        for i, w in enumerate(c):
            a = w["a"]; b = c[i + 1]["a"] if i + 1 < len(c) else min(nxt, c[-1]["b"] + 0.5)
            if end_cap: b = min(b, end_cap)
            txt = " ".join(("{\\c&H004DD8FF&\\fscx108\\fscy108}" + x["text"].upper() + "{\\c&H00FFFFFF&\\fscx100\\fscy100}") if j == i else x["text"].upper() for j, x in enumerate(c))
            x, y = posfn(a)
            pop = "\\fscx90\\fscy90\\t(0,80,\\fscx100\\fscy100)" if i == 0 else ""
            L.append(f"Dialogue: 0,{ts(a - off)},{ts(b - off)},{'CapBox' if boxfn(a) else style},,0,0,0,,{{\\an5\\pos({x},{y}){pop}}}{txt}")
    return L
TEASER, END, CHOICE = 63.1, 1930 / 30, 55.25
EMBED = {17.46: ("13", 18.3), 39.14: ("DON'T", 39.9), 46.48: ("SMILING.", 47.45)}  # captions-overlay: scarce peak words; each ends on (or just after) its cut
DROP = {"13.", "don't", "Smiling."}
Wr = [w for w in W if w["text"] not in DROP]
body = karaoke(Wr, 0, "Cap", lambda a: (720, 560) if a >= CHOICE else (720, 2090), end_cap=TEASER)
pop = "\\fscx70\\fscy70\\t(0,120,\\fscx100\\fscy100)"
body += [
    f"Dialogue: 1,{ts(0.0)},{ts(3.2)},Tag,,0,0,0,,{{\\an8\\pos(720,210){pop}}} UNLIT13 · PART 7 ",
    f"Dialogue: 1,{ts(0.2)},{ts(3.2)},Chip,,0,0,0,,{{\\an8\\pos(720,350){pop}}} YOU CHOSE {{\\c&H004E5AFF&}}B{{\\c&H00E6F1F6&}}: THE STAIRS ",
    # the mid-video ask, at the scariest beat (her warning lands, the far door is about to open)
    f"Dialogue: 1,{ts(41.15)},{ts(44.0)},Chip,,0,0,0,,{{\\an8\\pos(720,230){pop}}} WHAT WOULD {{\\c&H004DD8FF&}}YOU{{\\c&H00E6F1F6&}} DO? COMMENT ↓ ",
] + [
    f"Dialogue: 2,{ts(a - 0.03)},{ts(e)},HCap,,0,0,0,,{{\\an5\\pos(720,640)\\fs300\\bord16\\fscx75\\fscy75\\blur10\\alpha&H99&"
    f"\\t(0,260,0.4,\\fscx100\\fscy100\\blur0\\alpha&H00&)\\t({int((e-a)*1000)-170},{int((e-a)*1000)+30},2.5,\\fscx120\\fscy120\\blur10\\alpha&HFF&)}}{t}"
    for a, (t, e) in EMBED.items()
] + [
    f"Dialogue: 1,{ts(TEASER + 0.08)},{ts(END)},HCap,,0,0,0,,{{\\an5\\pos(720,420)\\fscx60\\fscy60\\t(0,200,\\fscx100\\fscy100)}}THE FINALE",
    f"Dialogue: 1,{ts(TEASER + 0.3)},{ts(END)},Chip,,0,0,0,,{{\\an8\\pos(720,540){pop}}} PART 8 · {{\\c&H004E5AFF&}}A{{\\c&H00E6F1F6&}} OR {{\\c&H004E5AFF&}}B{{\\c&H00E6F1F6&}}? ",
    f"Dialogue: 1,{ts(TEASER + 0.5)},{ts(END)},Cap,,0,0,0,,{{\\an5\\pos(720,2090)\\fad(120,0)}}FOLLOW SO YOU DON'T MISS IT",
]
open("floor13h/subs/part7_body.ass", "w").write(HDR + EV + "\n".join(body) + "\n")
print(len(body))
