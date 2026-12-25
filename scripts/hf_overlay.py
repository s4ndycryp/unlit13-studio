# HyperFrames overlay layer for a short: red-sweep karaoke captions, RGB-glitch punch words, A/B end card.
# Usage: python3 scripts/hf_overlay.py <project> body|hook   (reads <project>/hf.json)
# Writes hfover/index.html and renders a transparent 1440x2560 ProRes 4444 layer to out/<project>/ov_<mode>.mov.
import json, html, sys, subprocess, shutil, os
proj, mode = sys.argv[1], sys.argv[2]
C = json.load(open(f"{proj}/hf.json"))
HF = "/root/.claude/plugins/cache/hyperframes/hyperframes/0.10.15/skills/hyperframes/scripts/plugin-cli.mjs"; HF = ["node", HF] if os.path.exists(HF) else ["npx", "-y", "hyperframes@0.10.15"]   # new chats may not have the plugin
if mode == "body":
    W = json.load(open(C["words"])); W = W["words"] if isinstance(W, dict) else W
    W = [{"text": w["text"], "a": w["a"]} for w in W]; TOTAL = C["dur"]; END = C["vend"]
    PHONE, EMB, TOP = C["phone"], C["embeds"], 1180
else:
    H = json.load(open(C["hook"])); W = [{"text": t, "a": a} for t, a in H["W"]]
    TOTAL = H["NT"] / 30; END = None; PHONE, EMB, TOP = [], [], 1080
# karaoke groups: up to 3 words, break on punctuation
groups, cur = [], []
for i, w in enumerate(W):
    if END is not None and w["a"] >= END: break
    cur.append(w)
    if len(cur) == (4 if mode == "hook" else 3) or w["text"].endswith((".", ",", "?", "!")) or i == len(W) - 1:
        groups.append(cur); cur = []
if cur: groups.append(cur)
caps, tw = [], []
for gi, g in enumerate(groups):
    s = g[0]["a"]; nxt = groups[gi + 1][0]["a"] if gi + 1 < len(groups) else TOTAL
    e = min(nxt, g[-1]["a"] + 1.4 if gi + 1 < len(groups) else TOTAL)
    if END is not None: e = min(e, END)
    up = any(a <= s < b for a, b in PHONE)
    words = "".join(f'<span class="w" id="w{gi}_{k}"><i></i><b>{html.escape(x["text"].upper())}</b></span>' for k, x in enumerate(g))
    caps.append(f'<div class="clip cap{" up" if up else ""}" id="g{gi}" data-start="{s:.3f}" data-duration="{max(0.25, e - s):.3f}" data-track-index="3">{words}</div>')
    for k, x in enumerate(g):
        t = x["a"]
        tw.append(f'tl.fromTo("#w{gi}_{k} i",{{scaleX:0}},{{scaleX:1,duration:0.12,ease:"power3.out"}},{t:.3f});'
                  f'tl.fromTo("#w{gi}_{k}",{{scale:0.86}},{{scale:1.08,duration:0.1,ease:"back.out(2)"}},{t:.3f});'
                  f'tl.to("#w{gi}_{k}",{{scale:1,duration:0.12}},{t + 0.1:.3f});')
        if k + 1 < len(g):
            tw.append(f'tl.to("#w{gi}_{k} i",{{scaleX:0,transformOrigin:"right center",duration:0.1}},{g[k + 1]["a"]:.3f});')
emb = []
for j, (t, txt, *dd) in enumerate(EMB):   # optional third value = seconds on screen; bare numbers are drawn big (a countdown)
    h = html.escape(txt).replace("\n", "<br/>"); d = dd[0] if dd else 2.4 if "\n" in txt else 1.5
    emb.append(f'<div class="clip emb{" num" if txt.isdigit() else ""}" id="e{j}" data-layout-allow-overlap data-start="{t:.3f}" data-duration="{d}" data-track-index="4"><div>{h}<div class="r">{h}</div><div class="c">{h}</div></div></div>')
    tw.append(f'tl.fromTo("#e{j} > div",{{scale:{1.25 if t == 0 else 1.6},opacity:{1 if t == 0 else 0}}},{{scale:1,opacity:1,duration:0.18,ease:"power4.out"}},{t:.3f});'
              f'tl.fromTo("#e{j} .r",{{x:-26}},{{x:0,duration:0.5,ease:"steps(6)"}},{t:.3f});tl.fromTo("#e{j} .c",{{x:26}},{{x:0,duration:0.5,ease:"steps(6)"}},{t:.3f});'
              f'tl.to("#e{j} .r",{{x:12,duration:0.06,yoyo:true,repeat:3}},{t + d * 0.5:.3f});tl.to("#e{j} .c",{{x:-12,duration:0.06,yoyo:true,repeat:3}},{t + d * 0.5:.3f});'
              f'tl.to("#e{j} > div",{{opacity:0,scale:0.92,duration:0.18}},{t + d - 0.2:.3f});')
end = ""
if END is not None:
    L = TOTAL - END
    end = (f'<div class="clip" id="end" data-start="{END:.3f}" data-duration="{L:.3f}" data-track-index="6"><div class="q" id="eq">{html.escape(C["q"])}</div>'
           f'<div class="opt{" solo" if C.get("sa") == "" else ""}" id="oa">{C.get("sa", "<span>A</span>")}{html.escape(C["a"])}</div><div class="opt{" solo" if C.get("sb") == "" else ""}" id="ob">{C.get("sb", "<span>B</span>")}{html.escape(C["b"])}</div>'
           f'<div id="bar"><i></i></div><div id="cta">{html.escape(C.get("cta", "COMMENT A OR B"))}</div></div>')
    E = END
    tw.append(f'tl.fromTo("#eq",{{y:60,opacity:0}},{{y:0,opacity:1,duration:0.3,ease:"power4.out"}},{E:.3f});'
              f'tl.fromTo("#oa",{{x:-760}},{{x:0,duration:0.38,ease:"power4.out"}},{E + 0.15:.3f});tl.fromTo("#ob",{{x:760}},{{x:0,duration:0.38,ease:"power4.out"}},{E + 0.3:.3f});'
              f'tl.fromTo("#bar, #cta",{{opacity:0}},{{opacity:1,duration:0.2}},{E + 0.55:.3f});tl.fromTo("#bar i",{{scaleX:1}},{{scaleX:0,duration:{max(0.5, L - 0.7):.2f},ease:"none"}},{E + 0.6:.3f});'
              f'tl.to("#oa",{{scale:1.05,duration:0.25,yoyo:true,repeat:3,ease:"sine.inOut"}},{E + 1.0:.3f});tl.to("#ob",{{scale:1.05,duration:0.25,yoyo:true,repeat:3,ease:"sine.inOut"}},{E + 1.25:.3f});')
big = mode == "hook"
TOP = C.get("top", TOP); END_AT, END_PAD = ("flex-start", "250px 0 0") if C.get("end_top") else ("flex-end", "0 0 410px")
page = f'''<!doctype html>
<html lang="en"><head><meta charset="UTF-8" /><meta name="viewport" content="width=1440, height=2560" />
<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js"></script>
<style>
:root {{ --red:#ff1f3d; --green:#38e07b; }}
* {{ margin:0; padding:0; box-sizing:border-box; }}
html,body {{ width:1440px; height:2560px; overflow:hidden; background:transparent; }}
#root {{ position:relative; width:1440px; height:2560px; overflow:hidden; font-family:"Montserrat","Inter",sans-serif; }}
#ui {{ position:absolute; left:0; top:0; width:1080px; height:1920px; zoom:1.3333333; }}
.cap {{ position:absolute; left:0; width:100%; top:{TOP}px; display:flex; justify-content:center; gap:14px; padding:0 130px; flex-wrap:wrap; z-index:10; }}
.cap.up {{ top:1120px; }} .cap.up .w b {{ font-size:64px; }}
.w {{ position:relative; display:inline-block; padding:8px 16px 10px; }}
.w i {{ position:absolute; inset:0; background:linear-gradient(135deg,#ff1f3d,#c4102b); border-radius:12px; transform:scaleX(0); transform-origin:left center; box-shadow:0 0 30px #ff1f3d88; }}
.w b {{ position:relative; font-weight:900; font-size:{92 if big else 78}px; color:#fff; line-height:1; -webkit-text-stroke:3px #000; paint-order:stroke fill; text-shadow:0 5px 0 #000, 0 0 18px #000; }}
.emb {{ position:absolute; top:150px; left:0; width:100%; text-align:center; z-index:12; }}
.emb > div {{ position:relative; display:inline-block; background:#000a; box-shadow:0 0 0 22px #000a; border-radius:6px; font-weight:900; font-size:100px; line-height:.95; color:#fff; -webkit-text-stroke:4px #000; paint-order:stroke fill; }}
.emb.num > div {{ font-size:230px; line-height:.85; padding:0 26px; }}
.emb .r, .emb .c {{ position:absolute; inset:0; mix-blend-mode:screen; -webkit-text-stroke:0; }} .emb .r {{ color:#ff1f3d; }} .emb .c {{ color:#20e6ff; }}
#end {{ position:absolute; inset:0; z-index:15; display:flex; flex-direction:column; align-items:center; justify-content:{END_AT}; padding:{END_PAD}; gap:20px; }}
#end .q {{ font-weight:900; font-size:64px; color:#fff; -webkit-text-stroke:3px #000; paint-order:stroke fill; text-align:center; line-height:1; }}
.opt {{ display:flex; align-items:center; gap:26px; width:760px; padding:22px 30px; border-radius:30px; background:rgba(10,6,18,.88); border:6px solid; font-weight:900; font-size:58px; color:#fff; }}
.opt.solo {{ justify-content:center; font-size:66px; padding:30px; }}
.opt span {{ display:flex; align-items:center; justify-content:center; width:96px; height:96px; border-radius:50%; font-size:60px; color:#0b0712; flex:none; }}
#oa {{ border-color:var(--green); box-shadow:0 0 50px #38e07b66; }} #oa span {{ background:var(--green); }}
#ob {{ border-color:var(--red); box-shadow:0 0 50px #ff1f3d66; }} #ob span {{ background:var(--red); }}
#bar {{ width:760px; height:14px; border-radius:7px; background:#ffffff22; overflow:hidden; }} #bar i {{ display:block; height:100%; width:100%; background:#fff; transform-origin:left center; }}
#cta {{ font-weight:900; font-size:44px; color:#ffd23f; letter-spacing:.06em; background:rgba(10,6,18,.88); border-radius:18px; padding:10px 26px; }}
</style></head><body>
<div id="root" data-composition-id="main" data-start="0" data-duration="{TOTAL:.3f}" data-width="1440" data-height="2560"><div id="ui">
{"".join(caps)}
{"".join(emb)}
{end}
</div></div>
<script>
const tl = gsap.timeline({{ paused: true }});
{"".join(tw)}
window.__timelines = window.__timelines || {{}}; window.__timelines["main"] = tl;
</script></body></html>'''
open("hfover/index.html", "w").write(page)
out = os.path.abspath(f"out/{os.path.basename(proj)}/ov_{mode}.mov")
r = subprocess.run(HF + ["render", "--format", "mov", "--quiet", "--output", out], cwd="hfover", capture_output=True, text=True)
print(mode, len(groups), "groups", len(EMB), "punch words", "->", out if os.path.exists(out) else r.stdout[-800:] + r.stderr[-800:])
