"""All character drawings -> public/pool1/*.png (transparent). Feet/waterline at the bottom edge of each image."""
from playwright.sync_api import sync_playwright
K="#10131f"
def p(d,f,w=6,s=K,x=""): return f'<path d="{d}" fill="{f}" stroke="{s}" stroke-width="{w}" stroke-linejoin="round" stroke-linecap="round" {x}/>'
def e(cx,cy,rx,ry,f,w=0,x=""): return f'<ellipse cx="{cx}" cy="{cy}" rx="{rx}" ry="{ry}" fill="{f}" stroke="{K}" stroke-width="{w}" {x}/>'
def limb(d,w,c): return p(d,"none",w+12)+p(d,"none",w,c)
def fingers(x,y,d,c,L=60,n=4):
    return ''.join(limb(f"M {x+i*13*d} {y} q {d*(6+i*5)} {L*.55} {d*(i*9-8)} {L+(10 if i in (1,2) else 0)}",10,c) for i in range(n))

def man(mode):  # 700x800, waterline at y=800
    skin,sh="#bccbb4","#8ea595"; s=""
    if mode in ("yell1","yell2"):
        k=1 if mode=="yell1" else -1
        for d in (-1,1):
            x=350+d*150; hx=350+d*(250+40*k*d); hy=250+110*k*d
            s+=limb(f"M {x-d*30} 700 Q {x+d*90} 620 {hx} {hy}",54,skin)+e(hx,hy,36,40,skin,6)+fingers(hx-24,hy-22,1,skin,-62)
    s+=p("M 200 800 C 180 700 220 640 270 640 L 430 640 C 480 640 520 700 500 800 Z","#9fb4a8")
    tilt={"yell1":-7,"yell2":7}.get(mode,0)
    h=p("M 238 440 C 230 270 470 270 462 440 C 468 560 410 650 350 655 C 290 650 232 560 238 440 Z",skin)+p("M 350 655 C 410 650 462 560 462 440 C 440 520 420 590 350 600 Z",sh,0)
    h+=p("M 228 402 C 220 240 480 240 472 402 C 410 365 290 365 228 402 Z","#efe6d2")+''.join(p(f"M {x} 384 Q {350+(x-350)*.55} 285 350 280","none",17,"#b8323c") for x in (260,320,380,440))
    for x in (302,398):
        r=5 if mode!="talk" else 7
        h+=e(x,442,34,30 if mode.startswith("yell") else 24,"#f6f4e8",5)+e(x,444,r,r,K)+p(f"M {x-40} {400 if mode.startswith('yell') else 410} q 40 {-30 if mode.startswith('yell') else 14} 80 {0}","none",9)+p(f"M {x-30} 478 q 30 12 60 0","none",4,"#5d7468")
    h+=p("M 354 448 q 26 46 -10 52","none",6)
    if mode.startswith("yell"): h+=e(350,568,48,62,"#240813",7)+p("M 318 524 q 32 14 64 0 l -6 14 q -26 8 -52 0 z","#efe9c9",3)+e(350,610,28,14,"#a83a52")
    else:
        o={"smile":0,"talk":26}[mode]
        h+=p(f"M 258 522 Q 350 {610+o} 442 522 Q 350 {556-o*.3} 258 522 Z","#240813",6)+''.join(p(f"M {x} {533+(1-abs(x-350)/95)*14} l 7 16 l 7 -14","#efe9c9",3) for x in range(290,405,19))
    return s+f'<g transform="rotate({tilt} 350 600)">{h}</g>'

def face(cx,cy,o,skin="#d99a72",shade="#b87a5a",iris="#2b5d5a"):
    shock=o=="shock"; s=p(f"M {cx-96} {cy} C {cx-100} {cy-130} {cx+100} {cy-130} {cx+100} {cy} C {cx+100} {cy+90} {cx+60} {cy+165} {cx+4} {cy+172} C {cx-55} {cy+165} {cx-96} {cy+90} {cx-96} {cy} Z",skin)+p(f"M {cx+30} {cy-80} C {cx+90} {cy-60} {cx+100} {cy-20} {cx+100} {cy} C {cx+100} {cy+90} {cx+60} {cy+165} {cx+4} {cy+172} C {cx+45} {cy+120} {cx+55} {cy+30} {cx+30} {cy-80} Z",shade,0)
    for x in (cx-40,cx+44):
        ry=30 if shock else 20; lx={"look":-10,"side":10}.get(o,0)
        if o=="blink": s+=p(f"M {x-30} {cy+22} q 30 14 60 0","none",8)
        else: s+=p(f"M {x-30} {cy+22} Q {x} {cy+22-ry*1.4} {x+30} {cy+22} Q {x} {cy+22+ry} {x-30} {cy+22} Z","#fbf7f0",5)+e(x+lx,cy+20,8 if shock else 11,9 if shock else 12,iris)+e(x+lx,cy+20,4,5,K)+p(f"M {x-34} {cy+14} Q {x} {cy+14-ry*1.3} {x+34} {cy+12}","none",8)
        s+=p(f"M {x-32} {cy-28 if shock else cy-12} q 30 {-26 if shock else -14} 62 {(-6 if x<cx else 10)}","none",9,"#2a1c26")
    s+=p(f"M {cx+8} {cy+32} L {cx+18} {cy+80} L {cx-4} {cy+84}","none",5)
    s+=e(cx+2,cy+122,22,28,"#3a0f18",6) if shock else p(f"M {cx-26} {cy+122} q 30 -12 58 2 q -28 {22 if o!='blink' else 12} -58 -2 z","#7c2c35",5)
    return s

def dee(mode):  # 700x1200, feet at bottom
    o={"calm":"calm","look":"look","shock":"shock","blink":"blink"}[mode]
    d=p("M 280 760 L 258 1150 L 330 1155 L 350 850 L 380 1155 L 452 1150 L 422 760 Z","#1c2440")+p("M 246 1145 h 90 v 45 h -120 z M 374 1145 h 90 l 30 45 h -120 z","#e9e9ee")
    arm="L 145 700 L 210 715 L 238 530" if mode!="shock" else "L 130 430 L 215 300 L 268 320 L 238 530"
    d+=p(f"M 290 318 C 200 340 180 390 175 480 {arm} L 245 780 Q 350 810 458 780 L 462 530 L 540 650 L 650 580 L 620 530 L 546 565 L 515 430 C 500 360 460 335 412 318 Q 350 360 290 318 Z","#e23a3f")
    d+=p("M 370 350 C 440 350 462 360 462 530 L 458 780 Q 410 794 380 796 Z","#a8222f",0)+p("M 350 352 V 795","none",5)+p("M 388 450 h 46 v 14 h -46 z m 16 -16 h 14 v 46 h -14 z","#fff",0)
    if mode!="shock": d+=e(178,728,30,36,"#c98a66",6)
    else: d+=e(242,292,32,32,"#c98a66",6)
    d+=limb("M 600 640 L 640 180",12,"#dfe6ea")+e(642,135,44,48,"none",0,'style="stroke:#dfe6ea;stroke-width:12"')+e(642,560,30,30,"#c98a66",6)
    d+=p("M 314 260 h 72 v 70 q -36 30 -72 0 z","#b87a5a")+face(350,120+0,o)
    d+=p("M 246 152 C 210 0 300 -50 370 -40 C 460 -32 485 50 454 160 C 450 100 432 78 410 60 C 370 84 300 94 270 74 C 258 96 250 120 246 152 Z","#2a1c26")
    return f'<g transform="translate(0 0)">{d}</g>'

def jay(mode):  # 700x700, waterline at bottom; head tipped back, mouth at the waterline
    skin,sh="#a86c4a","#8a5236"
    s=p("M 170 700 C 180 640 240 615 300 620 L 400 620 C 470 615 520 645 530 700 Z","#2f6fb0")
    s+=p("M 232 430 C 225 300 300 250 350 252 C 420 250 480 300 468 430 C 475 560 430 690 352 700 C 270 692 228 560 232 430 Z",skin)
    s+=p("M 226 420 C 200 250 300 200 360 215 C 470 205 500 320 474 430 C 455 340 420 320 350 318 C 280 320 245 345 226 420 Z","#1d1412")
    for x in (298,404):
        if mode=="blink": s+=p(f"M {x-34} 455 q 34 14 68 0","none",9)
        else: s+=e(x,452,36,26,"#fbf7f0",5)+e(x,464,12,12,"#3a2416")+e(x,465,5,5,K)+p(f"M {x-40} 440 Q {x} 408 {x+40} 440","none",9)
        s+=p(f"M {x-36} {398} q 36 -28 72 {-4 if x<350 else 10}","none",10,"#1d1412")
    s+=e(330,556,14,10,"#4a1f16")+e(374,556,14,10,"#4a1f16")+p("M 318 540 q 34 -34 68 0","none",6)+e(352,640,40,30,"#2a0c10",7)
    return s
def mop(mode):  # 700x1200 Jay on the deck with a mop
    d=p("M 270 760 L 255 1155 L 330 1155 L 350 860 L 380 1155 L 455 1155 L 430 760 Z","#27303f")+p("M 246 1145 h 90 v 45 h -110 z M 374 1145 h 90 l 20 45 h -110 z","#20140f")
    d+=p("M 270 390 C 210 420 200 480 210 560 L 250 780 Q 350 805 452 780 L 480 540 C 480 450 450 400 420 390 Z","#2f6fb0")
    d+=p("M 290 280 C 282 160 418 160 412 280 C 420 360 380 410 350 410 C 310 410 280 360 290 280 Z","#a86c4a")+p("M 282 268 C 260 150 350 110 390 135 C 440 140 440 220 420 270 C 400 210 330 200 282 268 Z","#1d1412")
    d+=p("M 310 285 q 14 8 28 0 M 362 285 q 14 8 28 0","none",8)+p("M 325 355 q 26 14 50 0","none",7)
    dx=60 if mode=="a" else -60
    d+=limb(f"M {470} 300 L {180+dx} 1130",16,"#c9a06a")+p(f"M {130+dx} 1110 q 50 -30 100 0 l 10 70 q -60 20 -120 0 z","#d8dde4")
    d+=limb("M 250 450 Q 190 600 330 690",50,"#2f6fb0")+limb("M 440 450 Q 520 520 420 420",50,"#2f6fb0")+e(335,692,30,30,"#a86c4a",6)+e(420,418,30,30,"#a86c4a",6)
    return d
def ankles(mode):  # 800x1200 underwater: Jay's legs, long white fingers from below
    d=p("M 250 0 L 300 700 L 372 710 L 385 180 L 415 180 L 430 710 L 502 700 L 550 0 Z","#27303f")
    d+=e(335,740,40,60,"#a86c4a",6)+e(466,740,40,60,"#a86c4a",6)
    g=18 if mode=="b" else 0
    for x,dr in ((335,-1),(466,1)):
        d+=limb(f"M {x+dr*190} 1200 Q {x+dr*170} 900 {x+dr*(60-g)} 720",38,"#e8efe6")
        for i,y in enumerate((640,705,770,835)):
            d+=limb(f"M {x+dr*(62-g)} {700+i*30} Q {x} {y-18} {x-dr*(30+g)} {y+8} q {-dr*14} 12 {-dr*6} 38",15,"#e8efe6")
    return d
SPEC={**{f"man_{m}":(700,800,man(m)) for m in ("yell1","yell2","smile","talk")},**{f"dee_{m}":(700,1200,dee(m)) for m in ("calm","look","shock","blink")},
      **{f"jay_{m}":(700,700,jay(m)) for m in ("still","blink")},**{f"mop_{m}":(700,1200,mop(m)) for m in "ab"},**{f"ankles_{m}":(800,1200,ankles(m)) for m in "ab"}}
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path="/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell"); g=b.new_page()
    for n,(w,h,body) in SPEC.items():
        g.set_viewport_size({"width":w,"height":h}); g.set_content(f'<body style="margin:0"><svg width="{w}" height="{h}" viewBox="0 {-60 if n.startswith("dee") else 0} {w} {h+(60 if n.startswith("dee") else 0)}" preserveAspectRatio="none">{body}</svg></body>')
        g.screenshot(path=f"public/pool1/{n}.png", omit_background=True)
    b.close()
