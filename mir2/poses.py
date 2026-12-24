"""Mirror drawings -> public/mir2/*.png. Reuses the pool drawing helpers."""
from playwright.sync_api import sync_playwright
exec(open("pool1/poses.py").read().split("SPEC=")[0])
def me(mode,hold="none",up=False):  # green T-shirt, short black hair
    s=dee(mode,hold).replace("#e23a3f","#4f8a5b").replace("#a8222f","#376340").replace("#2a1c26","#14100f").replace("#d99a72","#b98260").replace("#c98a66","#a8714f").replace("#1c2440","#39404c")
    s=s.replace(p("M 388 450 h 46 v 14 h -46 z m 16 -16 h 14 v 46 h -14 z","#fff",0),"")
    if up: s+=limb("M 215 430 Q 110 400 120 240",54,"#4f8a5b")+e(122,215,34,40,"#a8714f",6)+fingers(100,190,1,"#a8714f",-48)
    return s
def scream():  # both hands on the face, mouth wide
    s=me("shock")+e(352,248,30,36,"#2a0810",7)+p("M 334 222 q 18 8 36 0","none",8,"#efe9c9")
    for d_,x in ((-1,238),(1,462)): s+=limb(f"M {x+d_*30} 470 Q {x+d_*110} 440 {x} 270",50,"#4f8a5b")+e(x,240,34,44,"#a8714f",6)+fingers(x-20,215,1,"#a8714f",-56)
    return s
def back(up):  # seen from behind
    d=p("M 280 760 L 258 1150 L 330 1155 L 350 850 L 380 1155 L 452 1150 L 422 760 Z","#2b303a")+p("M 300 300 C 200 330 180 400 175 500 L 165 720 L 225 725 L 245 540 L 245 790 Q 350 815 458 790 L 462 540 L 480 725 L 540 720 L 525 500 C 515 390 480 330 405 300 Z","#3f7049")
    d+=p("M 314 250 h 72 v 70 q -36 24 -72 0 z","#8f6040")+p("M 250 150 C 240 0 470 0 458 150 C 462 250 420 300 352 300 C 285 300 248 250 250 150 Z","#14100f")+e(250,170,20,32,"#a8714f",6)+e(458,170,20,32,"#a8714f",6)
    if up: d+=limb("M 205 420 Q 90 380 110 220",54,"#3f7049")+e(112,195,34,40,"#a8714f",6)
    return d
def tall(mode):  # my face stretched long; 700x1800, feet at bottom
    C,CS="#b3988a","#80685e"
    d=''.join(limb(f"M {350+s*50} 1100 L {350+s*80} 1450 L {350+s*60} 1770",36,"#232a2c") for s in (-1,1))+p("M 275 620 Q 350 590 425 620 L 410 1130 L 290 1130 Z","#2c4734")
    for s in (-1,1): d+=limb(f"M {350+s*70} 640 Q {350+s*200} 900 {350+s*185} 1330",28,C)+fingers(350+s*185-18,1335,1,C,120)
    d+=p("M 320 520 h 60 v 110 q -30 22 -60 0 z",CS)+p("M 240 210 C 240 20 460 20 460 210 C 466 400 420 560 350 600 C 280 560 234 400 240 210 Z",C)+p("M 410 90 C 465 160 465 250 460 210 C 466 400 420 560 350 600 C 430 470 440 300 410 90 Z",CS,0)
    for x in (298,402): d+=p(f"M {x-40} 225 C {x-35} 165 {x+35} 165 {x+40} 225 C {x+28} 300 {x-28} 300 {x-40} 225 Z","#040304",6)+e(x,232,6,6,"#fff")+p(f"M {x-30} 306 q 30 18 60 -4","none",5,CS)
    d+=p("M 345 300 q -4 40 -12 52 M 356 300 q 4 40 12 52","none",5,CS)
    top,bot,w=(400,425,70) if mode=="shut" else (385,505,100)
    d+=p(f"M {350-w} {top} Q 350 {top+28} {350+w} {top} Q 350 {bot+38} {350-w} {top} Z","#17030a",6)
    if mode!="shut":
        for k in range(9):
            x=350-w*.78+k*w*.195; u=1-((x-350)/w)**2
            d+=p(f"M {x-7} {top+13*u} l 7 {14+18*u} l 8 {-14-18*u}","#e6e2cd",2)+p(f"M {x-6} {top+(bot+36-top)*u*.55} l 6 {-10-12*u} l 7 {10+12*u}","#e6e2cd",2)
    else: d+=''.join(p(f"M {350-44+k*22} 408 l 0 18","none",4,"#17030a") for k in range(5))
    d+=p("M 236 200 C 215 -10 485 -10 464 200 C 440 90 400 80 370 96 C 320 70 270 90 236 200 Z","#14100f",4)
    return d
SPEC={"calm":me("calm"),"look":me("look"),"shock":me("shock"),"scream":scream(),"up":me("calm",up=True),"back":back(False),"back_up":back(True)}
SPEC={**{k:(700,1200,v) for k,v in SPEC.items()},"tall_shut":(700,1800,tall("shut")),"tall_grin":(700,1800,tall("grin"))}
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path="/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell"); g=b.new_page()
    for n,(w,h,body) in SPEC.items():
        y=0 if n.startswith("tall") else -60
        g.set_viewport_size({"width":w,"height":h}); g.set_content(f'<body style="margin:0"><svg width="{w}" height="{h}" viewBox="0 {y} {w} {h-y}" preserveAspectRatio="none">{body}</svg></body>')
        g.screenshot(path=f"public/mir2/{n}.png", omit_background=True)
    b.close()
