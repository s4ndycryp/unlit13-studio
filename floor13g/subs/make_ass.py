"""Part 6 captions: karaoke chunks of up to 3 words (active word yellow), script text on whisper times
(each line's first word clamped to its true line start), the hook and the overlays."""
import json, re, sys
sys.path.insert(0, "floor13e/subs")
HDR = open("floor13d/subs/part4_body.ass").read().split("[Events]")[0].replace(
    "Style: Cap,", "Style: CapBox,Inter Display Black,112,&H00FFFFFF,&H00FFFFFF,&H00140C1C,&H00140C1C,0,0,0,0,100,100,3,0,3,22,0,5,150,150,0,1\nStyle: HCap,Inter Display Black,128,&H00FFFFFF,&H00FFFFFF,&H00140C1C,&H96000000,0,0,0,0,100,100,3,0,1,12,6,5,110,110,0,1\nStyle: Cap,")
EV = "[Events]\nFormat: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text\n"
D = json.load(open("floor13g/voice/timeline.json"))
W = []
for w in D["words"]:
    if W and W[-1]["text"].lower() == "oka" and w["text"].lower() == "for": W[-1] = dict(text="Okafor", a=W[-1]["a"], b=w["b"])
    else: W.append(dict(w))
LINES = [l.split(". ", 1)[1] for l in open("floor13g/SCRIPT.txt").read().splitlines()[1:11]]
toks = [(li, t) for li, l in enumerate(LINES) for t in l.split()]
assert len(toks) == len(W), (len(toks), len(W))
NUM = {"thirteen": "13", "thirteen.": "13.", "seven.": "7."}
for i, (li, t) in enumerate(toks):
    t = t.strip('"'); W[i]["text"] = NUM.get(t.lower(), t); W[i]["line"] = li
    if i == 0 or toks[i - 1][0] != li: W[i]["a"] = max(W[i]["a"], D["line_starts"][li]); W[i]["first"] = True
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
TEASER, END = 62.23, 1942 / 30
EMBED = {30.44: ("ME.", 31.07), 46.26: ("HELP.", 46.9)}  # word, end (ME ends on its cut; HELP carries over the cut onto Danny)  # captions-overlay: scarce peak words, big, zoom-through in, push out
Wr = [w for w in W if w["text"] != "Help."]  # HELP. is shown only as the embed
body = karaoke(Wr, 0, "Cap", lambda a: (720, 560) if a >= 54.1 else (720, 1180) if 18.3 <= a < 24.85 else (720, 2090), end_cap=TEASER,
               boxfn=lambda a: 26.25 <= a < 29.88)  # phone: mid-screen (empty chat), poster: on a dark box over the small print
pop = "\\fscx70\\fscy70\\t(0,120,\\fscx100\\fscy100)"
body += [
    f"Dialogue: 1,{ts(0.0)},{ts(3.3)},Tag,,0,0,0,,{{\\an8\\pos(720,210){pop}}} UNLIT13 · PART 6 ",
    f"Dialogue: 1,{ts(0.2)},{ts(3.3)},Chip,,0,0,0,,{{\\an8\\pos(720,350){pop}}} YOU CHOSE {{\\c&H004E5AFF&}}B{{\\c&H00E6F1F6&}}: RUN ",
    f"Dialogue: 1,{ts(3.4)},{ts(6.3)},Chip,,0,0,0,,{{\\an8\\pos(720,230){pop}\\fs62}} PREVIOUSLY: I LOST 3 YEARS ON FLOOR 13. ",
] + [
    f"Dialogue: 2,{ts(a - 0.03)},{ts(e)},HCap,,0,0,0,,{{\\an5\\pos(720,640)\\fs300\\bord16\\fscx75\\fscy75\\blur10\\alpha&H99&"
    f"\\t(0,260,0.4,\\fscx100\\fscy100\\blur0\\alpha&H00&)\\t({int((e-a)*1000)-170},{int((e-a)*1000)+30},2.5,\\fscx120\\fscy120\\blur10\\alpha&HFF&)}}{t}"
    for a, (t, e) in EMBED.items()
] + [
    # end teaser: floor 13 is waiting
    f"Dialogue: 1,{ts(TEASER + 0.1)},{ts(END)},HCap,,0,0,0,,{{\\an5\\pos(720,420)\\fscx60\\fscy60\\t(0,250,\\fscx100\\fscy100)}}PART 7",
    f"Dialogue: 1,{ts(TEASER + 0.45)},{ts(END)},Chip,,0,0,0,,{{\\an8\\pos(720,540){pop}}} {{\\c&H004E5AFF&}}FLOOR 13{{\\c&H00E6F1F6&}} IS WAITING ",
    f"Dialogue: 1,{ts(TEASER + 0.9)},{ts(END)},Cap,,0,0,0,,{{\\an5\\pos(720,2090)\\fad(150,0)}}FOLLOW SO YOU DON'T MISS IT",
]
open("floor13g/subs/part6_body.ass", "w").write(HDR + EV + "\n".join(body) + "\n")
# hook: the two voiced cuts (same as floor13g/hook/make_hook_audio.py)
CUTS = [(42.9, 112)]
hook, o = [], 0.0
for t0, n in CUTS:
    t1 = t0 + n / 30
    hw = [dict(w) for w in W if t0 - 0.1 <= w["a"] < t1 - 0.05]
    for w in hw: w["a"] = max(w["a"], t0) - t0 + o; w["b"] = min(w["b"], t1) - t0 + o; w.pop("first", None)
    hook += karaoke(hw, 0, "HCap", lambda a: (720, 2090), end_cap=o + n / 30)
    o += n / 30
hook += [f"Dialogue: 1,{ts(0)},{ts(o)},Tag,,0,0,0,,{{\\an8\\pos(720,210)}} UNLIT13 · PART 6 ",
         f"Dialogue: 1,{ts(0.1)},{ts(o)},Chip,,0,0,0,,{{\\an8\\pos(720,350)}} MISSING 3 YEARS. SHE'S ON FLOOR 13 "]
open("floor13g/subs/hook.ass", "w").write(HDR + EV + "\n".join(hook) + "\n")
print(len(body), round(o, 3))
print([w["text"] for w in W if w.get("first")])
