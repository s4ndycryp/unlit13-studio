# builds hf3am/index.html from the 3AM Call word timings (body time) for two test segments
import json, html
W = json.load(open("ring1/voice/timeline.json")); W = W["words"] if isinstance(W, dict) else W
SEGS = [("a", 0.0, 10.0, 0.0), ("b", 53.0, 8.1, 10.0)]   # id, body start, length, film start
PHONE = [(2.777, 11.552), (14.329, 15.829), (37.055, 39.79)]
END_AT = 10.0 + (56.739 - 53.0); TOTAL = 18.1
groups = []
for sid, b0, L, f0 in SEGS:
    ws = [w for w in W if b0 <= w["a"] < b0 + L]
    cur = []
    for w in ws:
        cur.append(w)
        if len(cur) == 3 or w["text"].endswith((".", ",", "?", "!")) or w is ws[-1]:
            groups.append([(x, x["a"] - b0 + f0) for x in cur]); cur = []
caps, tw = [], []
for gi, g in enumerate(groups):
    s = g[0][1]; e = (groups[gi + 1][0][1] if gi + 1 < len(groups) and groups[gi + 1][0][1] - g[-1][1] < 1.2 else g[-1][1] + 0.6)
    if gi + 1 < len(groups): e = min(e, groups[gi + 1][0][1])
    if s < END_AT <= e: e = END_AT
    phone = any(a <= g[0][0]["a"] < b for a, b in PHONE)
    words = "".join(f'<span class="w" id="w{gi}_{k}"><i></i><b>{html.escape(x["text"].upper())}</b></span>' for k, (x, t) in enumerate(g))
    caps.append(f'<div class="clip cap{" up" if phone else ""}" id="g{gi}" data-start="{s:.3f}" data-duration="{max(0.2, e - s):.3f}" data-track-index="3">{words}</div>')
    for k, (x, t) in enumerate(g):
        tw.append(f'tl.fromTo("#w{gi}_{k} i",{{scaleX:0}},{{scaleX:1,duration:0.12,ease:"power3.out"}},{t:.3f});'
                  f'tl.fromTo("#w{gi}_{k}",{{scale:0.86}},{{scale:1.08,duration:0.1,ease:"back.out(2)"}},{t:.3f});'
                  f'tl.to("#w{gi}_{k}",{{scale:1,duration:0.12}},{t + 0.1:.3f});'
                  + (f'tl.to("#w{gi}_{k} i",{{scaleX:0,transformOrigin:"right center",duration:0.1}},{g[k + 1][1]:.3f});' if k + 1 < len(g) else ""))
HOOK = 10.0 * 0 + 3.92
open("hf3am/index.html", "w").write(f'''<!doctype html>
<html lang="en"><head><meta charset="UTF-8" /><meta name="viewport" content="width=1080, height=1920" />
<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js"></script>
<style>
:root {{ --red:#ff1f3d; --ink:#fff; --green:#38e07b; }}
* {{ margin:0; padding:0; box-sizing:border-box; }}
html,body {{ width:1080px; height:1920px; overflow:hidden; background:#000; }}
#root {{ position:relative; width:1080px; height:1920px; overflow:hidden; font-family:"Montserrat","Inter",sans-serif; }}
video {{ position:absolute; inset:0; width:100%; height:100%; object-fit:cover; }}
.cap {{ position:absolute; left:0; width:100%; top:1180px; display:flex; justify-content:center; gap:14px; padding:0 130px; flex-wrap:wrap; z-index:10; }}
.cap.up {{ top:1120px; }} .cap.up .w b {{ font-size:64px; }}
.w {{ position:relative; display:inline-block; padding:8px 16px 10px; }}
.w i {{ position:absolute; inset:0; background:linear-gradient(135deg,#ff1f3d,#c4102b); border-radius:12px; transform:scaleX(0); transform-origin:left center; box-shadow:0 0 30px #ff1f3d88; }}
.w b {{ position:relative; font-weight:900; font-size:78px; color:var(--ink); letter-spacing:.01em; line-height:1; text-shadow:0 5px 0 #000, 0 0 18px #000; -webkit-text-stroke:3px #000; paint-order:stroke fill; }}
#hook {{ position:absolute; top:150px; left:0; width:100%; text-align:center; z-index:12; }}
#hook div {{ position:relative; font-weight:900; font-size:100px; line-height:.95; color:#fff; -webkit-text-stroke:4px #000; paint-order:stroke fill; }}
#hook .r, #hook .c {{ position:absolute; inset:0; mix-blend-mode:screen; }}
#hook .r {{ color:#ff1f3d; -webkit-text-stroke:0; }} #hook .c {{ color:#20e6ff; -webkit-text-stroke:0; }}
#flash {{ position:absolute; inset:0; background:#ff1f3d; mix-blend-mode:screen; z-index:20; opacity:0; }}
#end {{ position:absolute; inset:0; z-index:15; display:flex; flex-direction:column; align-items:center; justify-content:flex-end; padding-bottom:410px; gap:20px; }}
#end .q {{ font-weight:900; font-size:64px; color:#fff; -webkit-text-stroke:3px #000; paint-order:stroke fill; text-align:center; line-height:1; }}
.opt {{ display:flex; align-items:center; gap:26px; width:760px; padding:22px 30px; border-radius:30px; background:rgba(10,6,18,.88); border:6px solid; font-weight:900; font-size:58px; color:#fff; }}
.opt span {{ display:flex; align-items:center; justify-content:center; width:96px; height:96px; border-radius:50%; font-size:60px; color:#0b0712; flex:none; }}
#oa {{ border-color:var(--green); box-shadow:0 0 50px #38e07b66; }} #oa span {{ background:var(--green); }}
#ob {{ border-color:var(--red); box-shadow:0 0 50px #ff1f3d66; }} #ob span {{ background:var(--red); }}
#bar {{ width:760px; height:14px; border-radius:7px; background:#ffffff22; overflow:hidden; }} #bar i {{ display:block; height:100%; width:100%; background:#fff; transform-origin:left center; }}
#cta {{ font-weight:900; font-size:46px; color:#ffd23f; letter-spacing:.08em; }}
</style></head>
<body>
<div id="root" data-composition-id="main" data-start="0" data-duration="{TOTAL}" data-width="1080" data-height="1920">
  <video class="clip" id="va" src="assets/seg_a.mp4" muted data-start="0" data-duration="10" data-track-index="0"></video>
  <video class="clip" id="vb" src="assets/seg_b.mp4" muted data-start="10" data-duration="3.69" data-track-index="0"></video>
  <img class="clip" id="still" src="assets/end_still.jpg" data-start="13.69" data-duration="4.41" data-track-index="0" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover" />
  <audio id="aa" class="clip" src="assets/seg_a.wav" data-start="0" data-duration="10" data-track-index="1"></audio>
  <audio id="ab" class="clip" src="assets/seg_b.wav" data-start="10" data-duration="8.1" data-track-index="1"></audio>
  {"".join(caps)}
  <div class="clip" id="hook" data-layout-allow-overlap data-start="{HOOK}" data-duration="3.4" data-track-index="4"><div>IT'S YOUR<br/>OWN NUMBER<div class="r">IT'S YOUR<br/>OWN NUMBER</div><div class="c">IT'S YOUR<br/>OWN NUMBER</div></div></div>
  <div class="clip" id="flashc" data-start="9.9" data-duration="0.35" data-track-index="5"><div id="flash"></div></div>
  <div class="clip" id="end" data-start="{END_AT:.3f}" data-duration="{TOTAL - END_AT:.3f}" data-track-index="6">
    <div class="q" id="eq">WHO DO YOU TRUST?</div>
    <div class="opt" id="oa"><span>A</span>THE PHONE</div>
    <div class="opt" id="ob"><span>B</span>THE OLD MAN</div>
    <div id="bar"><i></i></div><div id="cta">COMMENT A OR B</div>
  </div>
</div>
<script>
const tl = gsap.timeline({{ paused: true }});
{"".join(tw)}
const H={HOOK};
tl.fromTo("#hook > div",{{scale:1.6,opacity:0}},{{scale:1,opacity:1,duration:0.18,ease:"power4.out"}},H);
tl.fromTo("#hook .r",{{x:-26}},{{x:0,duration:0.5,ease:"steps(6)"}},H); tl.fromTo("#hook .c",{{x:26}},{{x:0,duration:0.5,ease:"steps(6)"}},H);
tl.to("#hook .r",{{x:14,duration:0.06,yoyo:true,repeat:5}},H+1.2); tl.to("#hook .c",{{x:-14,duration:0.06,yoyo:true,repeat:5}},H+1.2);
tl.to("#hook > div",{{opacity:0,scale:0.92,duration:0.2}},H+3.15);
tl.fromTo("#flash",{{opacity:0}},{{opacity:0.85,duration:0.05}},9.9); tl.to("#flash",{{opacity:0,duration:0.25}},9.95);
const E={END_AT:.3f};
tl.fromTo("#still",{{scale:1}},{{scale:1.05,duration:4.41,ease:"none"}},13.69);
tl.fromTo("#eq",{{y:60,opacity:0}},{{y:0,opacity:1,duration:0.3,ease:"power4.out"}},E);
tl.fromTo("#oa",{{x:-700}},{{x:0,duration:0.38,ease:"power4.out"}},E+0.15);
tl.fromTo("#ob",{{x:700}},{{x:0,duration:0.38,ease:"power4.out"}},E+0.3);
tl.fromTo("#bar, #cta",{{opacity:0}},{{opacity:1,duration:0.2}},E+0.55);
tl.fromTo("#bar i",{{scaleX:1}},{{scaleX:0,duration:{TOTAL - END_AT - 0.7:.2f},ease:"none"}},E+0.6);
tl.to("#oa",{{scale:1.05,duration:0.25,yoyo:true,repeat:5,ease:"sine.inOut"}},E+1.0);
tl.to("#ob",{{scale:1.05,duration:0.25,yoyo:true,repeat:5,ease:"sine.inOut"}},E+1.25);
window.__timelines = window.__timelines || {{}}; window.__timelines["main"] = tl;
</script></body></html>''')
print(len(groups), "caption groups")
