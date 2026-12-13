"""The 3AM Call captions: karaoke rail (<=3 words, active word yellow) on whisper times, three embeds, finale tags and end card."""
import json, re, sys

HDR = open("floor13d/subs/part4_body.ass").read().split("[Events]")[0].replace(
    "Style: Cap,", "Style: CapBox,Inter Display Black,112,&H00FFFFFF,&H00FFFFFF,&H00140C1C,&H00140C1C,0,0,0,0,100,100,3,0,3,22,0,5,150,150,0,1\nStyle: HCap,Inter Display Black,128,&H00FFFFFF,&H00FFFFFF,&H00140C1C,&H96000000,0,0,0,0,100,100,3,0,1,12,6,5,110,110,0,1\nStyle: Cap,")
EV = "[Events]\nFormat: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text\n"
def ts(t):
    t = max(0, t); h = int(t // 3600); m = int(t % 3600 // 60); s = t % 60
    return f"{h}:{m:02d}:{s:05.2f}"
if __name__ == "__main__":
    D = json.load(open("stairs1/voice/timeline.json")); W = [dict(w) for w in D["words"]]
    import re as _re
    LINES = [m[2] for m in (_re.match(r"\s*(\d+)\. (.*)", l) for l in open("stairs1/SCRIPT.txt").read().splitlines()) if m]
    toks = [(li, t) for li, l in enumerate(LINES) for t in l.split()]
    assert len(toks) == len(W), (len(toks), len(W))
    NUM = {}
    ST = json.load(open("stairs1/voice/starts.json")); STARTS = ST["line_starts"]
    for i, (li, t) in enumerate(toks):
        t = t.strip('"'); W[i]["text"] = NUM.get(t.lower(), t); W[i]["line"] = li
        if i == 0 or toks[i - 1][0] != li: W[i]["first"] = True
    W = [w for w in W if w["text"]]
    def chunks(words):
        out, cur = [], []
        for w in words:
            if cur and w.get("first"): out.append(cur); cur = []
            cur.append(w)
            if len(cur) == 3 or re.search(r"[.,?!:…]$", w["text"]): out.append(cur); cur = []
        if cur: out.append(cur)
        return out
    VEND = ST["dur"]; END = ST["total_frames"] / 30
    def find(txt, line):
        return next(w for w in W if w["line"] == line and w["text"].strip('".,') == txt)
    EMB = [("you.", 1, "YOU."), ("open.", 6, "IT'S OPEN"), ("to?", 13, "WHO?")]
    EMBED = {}; DROP = set()
    for key, line, show in EMB:
        w = next(w for w in W if w["line"] == line and w["text"].strip('"') == key)
        EMBED[w["a"]] = (show, w["b"] + 0.9); DROP.add(id(w))
    Wr = [w for w in W if id(w) not in DROP]
    body = []; cs = chunks(Wr)
    for ci, c in enumerate(cs):
        nxt = cs[ci + 1][0]["a"] if ci + 1 < len(cs) else c[-1]["b"] + 0.6
        for i, w in enumerate(c):
            a = w["a"]; b = c[i + 1]["a"] if i + 1 < len(c) else min(nxt, c[-1]["b"] + 0.5)
            col = "&H003838FF&" if c[0]["line"] in (4, 10) else "&H004DD8FF&"
            txt = " ".join(("{\\c" + col + "\\fscx108\\fscy108}" + x["text"].upper() + "{\\c&H00FFFFFF&\\fscx100\\fscy100}") if j == i else x["text"].upper() for j, x in enumerate(c))
            pop = "\\fscx90\\fscy90\\t(0,80,\\fscx100\\fscy100)" if i == 0 else ""
            y = 2380 if STARTS[8] <= a < STARTS[9] else 1760 if any(STARTS[i] <= a < STARTS[j] for i, j in ((1, 3), (4, 5), (10, 11))) else 2090  # phone screens: above the buttons  # the text thread: keep the rail under the bubbles
            body.append(f"Dialogue: 0,{ts(a)},{ts(b)},Cap,,0,0,0,,{{\\an5\\pos(720,{y}){pop}}}{txt}")
    pop = "\\fscx70\\fscy70\\t(0,120,\\fscx100\\fscy100)"
    T = VEND + 0.3
    body += [
    ] + [
        f"Dialogue: 2,{ts(a - 0.03)},{ts(e)},HCap,,0,0,0,,{{\\an5\\pos(720,{1560 if t == 'NOT YOUR FAMILY' else 640})\\fs300\\bord16\\fscx75\\fscy75\\blur10\\alpha&H99&"
        f"\\t(0,260,0.4,\\fscx100\\fscy100\\blur0\\alpha&H00&)\\t({int((e-a)*1000)-170},{int((e-a)*1000)+30},2.5,\\fscx120\\fscy120\\blur10\\alpha&HFF&)}}{t}"
        for a, (t, e) in EMBED.items()
    ] + [
        f"Dialogue: 1,{ts(T + 0.8)},{ts(END)},Cap,,0,0,0,,{{\\an5\\pos(720,2420)\\fad(120,0)}}COMMENT A OR B",
    ]
    open("stairs1/subs/body.ass", "w").write(HDR + EV + "\n".join(body) + "\n")
    print(len(body), EMBED)
