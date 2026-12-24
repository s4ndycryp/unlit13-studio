"""Night Bus drawings -> public/bus1/*.png. Reuses the pool drawing helpers."""
from playwright.sync_api import sync_playwright
exec(open("pool1/poses.py").read().split("SPEC=")[0])
def rider(mode,hold="none"):  # the passenger: mustard coat, bobbed hair, no lifeguard cross
    s=dee(mode,hold).replace("#e23a3f","#d99a2b").replace("#a8222f","#a86f17").replace("#2a1c26","#5a2e1a").replace("#1c2440","#2b2b30")
    s=s.replace(p("M 388 450 h 46 v 14 h -46 z m 16 -16 h 14 v 46 h -14 z","#fff",0),p("M 300 340 q 50 40 100 0","none",14,"#3f6f6a"))
    return s
def con(mode):  # the conductor: peaked cap, long grey face, black eye pits with red pinpricks
    C,CS="#a9aaa6","#6d6f70"
    d=p("M 120 900 C 130 700 240 650 300 640 L 400 640 C 470 650 570 700 590 900 Z","#2c3038")+p("M 350 660 L 320 900 M 350 660 L 380 900","none",7,"#14161c")+''.join(e(350,y,11,11,"#c9a54a",3) for y in (740,800,860))
    d+=p("M 318 540 h 64 v 120 q -32 26 -64 0 z",CS)
    d+=p("M 215 320 C 215 130 485 130 485 320 C 490 470 440 610 350 660 C 260 610 210 470 215 320 Z",C)+p("M 420 210 C 495 260 490 340 485 320 C 490 470 440 610 350 660 C 440 540 455 380 420 210 Z",CS,0)
    for x in (286,414):
        d+=p(f"M {x-52} 320 C {x-45} 262 {x+45} 262 {x+52} 322 C {x+38} 392 {x-38} 392 {x-52} 320 Z","#030405",6)+e(x,332,7,7,"#ff2a2a")+p(f"M {x-40} 398 q 40 24 80 -4 M {x-34} 420 q 34 16 66 -2","none",5,CS)
    d+=p("M 342 390 q -4 34 -14 46 M 358 390 q 4 34 14 46","none",6,CS)
    o={"shut":0,"open":1,"grin":2}[mode]
    top,bot,w=(486,500,100) if o==0 else (468,575,80) if o==1 else (455,575,135)
    d+=p(f"M {350-w} {top-8 if o==2 else top} Q 350 {top+34} {350+w} {top-12 if o==2 else top} Q 350 {bot+44} {350-w} {top-8 if o==2 else top} Z","#14020a",6)
    if o:
        for k in range(11):
            x=350-w*.8+k*w*.16; u=1-((x-350)/w)**2
            d+=p(f"M {x-7} {top+16*u} l 7 {16+22*u} l 8 {-16-22*u}","#dcd9bd",2)+p(f"M {x-6} {top+(bot+42-top)*u*.55} l 6 {-12-14*u} l 7 {12+14*u}","#dcd9bd",2)
    else: d+=''.join(p(f"M {350-w+18+k*27} {492+(8 if 0<k<6 else 0)} l 0 26","none",5,"#14020a") for k in range(7))
    d+=p("M 190 232 C 180 90 520 90 510 232 Q 350 190 190 232 Z","#141c33")+p("M 186 230 Q 350 186 514 230 L 530 262 Q 350 232 170 262 Z","#0b0f1c")+e(350,170,26,30,"#c9a54a",4)
    d+=''.join(p(f"M {x} 262 q {dx} 110 {dx*.4} 230","none",5,"#20242a") for x,dx in ((225,-30),(245,-12),(462,26),(482,34)))
    return d
def press(_):  # one long grey finger reaching to a red bell button
    c="#a9aaa6"
    d=limb("M 640 430 Q 500 420 400 340",70,"#2c3038")+e(380,320,62,50,c,7)
    for y in (330,366,398): d+=limb(f"M 390 {y} q -50 24 -86 {4}",22,c)
    d+=limb("M 370 290 Q 250 210 70 250",30,c)+p("M 66 236 l -46 16 l 46 18 z","#20262a",4)
    return d
SPEC={"press":(640,520,press(0)),"hand":(600,700,hand("a")),**{f"con_{m}":(700,900,con(m)) for m in ("shut","open","grin")},
      "d_calm":(700,1200,rider("calm")),"d_blink":(700,1200,rider("blink")),"d_shock":(700,1200,rider("shock")),"d_shock_bang":(700,1200,rider("shock"))}
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path="/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell"); g=b.new_page()
    for n,(w,h,body) in SPEC.items():
        y=-60 if n.startswith("d_") else 0
        g.set_viewport_size({"width":w,"height":h}); g.set_content(f'<body style="margin:0"><svg width="{w}" height="{h}" viewBox="0 {y} {w} {h-y}" preserveAspectRatio="none">{body}</svg></body>')
        g.screenshot(path=f"public/bus1/{n}.png", omit_background=True)
    b.close()
