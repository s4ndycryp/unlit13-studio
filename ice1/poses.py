"""Ice rink drawings -> public/ice1/*.png, painted kit. The rink's own mascot: a grubby penguin costume with a stitched beak, somebody's eyes behind the holes, and hire skates, size nine. Stains and drips only, no wounds."""
exec(open("kit/draw.py").read())
import random
_hero=hero
def hero(*a,**k): return _hero(*a,**k).replace("#f3ede3","#d6d2c8")
ME=dict(skin="#8a5a42",shade="#50301f",iris="#5a3f2a",lip="#7a3f38",hair="#1c1618",hairlight="#5a4a4c",coat="#c4582a",coatS="#6a2410",coatL="#f0a06a",legs="#2a3142",shoe="#3a3f4c",hand="#7f523c")
RED,DR="#8e0f18","#5a0810"; N,NS,NL="#27324f","#0e1324","#6a7fae"; W,WS="#d9dce0","#8b95a8"; Y,YS,YL="#e0932a","#7a420c","#ffd07a"
def splat(cx,cy,w,h,seed,n=12):
    r=random.Random(seed); s=""
    for _ in range(n):
        x,y,q=cx+r.uniform(-w,w),cy+r.uniform(-h,h),r.uniform(5,18); s+=f'<ellipse cx="{x:.0f}" cy="{y:.0f}" rx="{q:.0f}" ry="{q*r.uniform(.6,1.1):.0f}" fill="{RED if r.random()<.6 else DR}" opacity=".88"/>'
        if r.random()<.5: s+=line(f"M {x:.0f} {y:.0f} q {r.uniform(-4,4):.0f} 26 0 {r.uniform(30,80):.0f}",r.uniform(4,8),RED,.85)
    return s
def phead(cx,cy,k,mode,uid=""):
    H="M 350 20 C 540 20 610 170 596 330 C 584 480 480 560 350 560 C 220 560 116 480 104 330 C 90 170 160 20 350 20 Z"; u=mode+uid+str(int(k*100))
    s=line("M 330 26 Q 310 -30 270 -44 M 350 22 Q 350 -40 330 -72 M 368 26 Q 390 -20 430 -30",20,N)
    s+=p(H,N,9)+clip("pn"+u,H,soft("M 470 0 Q 640 280 440 580 H 700 V 0 Z",NS,.85)+soft("M 150 120 Q 220 40 330 40 L 250 90 Q 170 150 150 280 Z",NL,.6)+''.join(line(f"M {120+q*44} {300+(q*37)%200} q 6 16 0 30",5,NL,.35) for q in range(12)))
    F="M 350 190 C 380 110 500 110 530 220 C 556 330 520 470 350 520 C 180 470 144 330 170 220 C 200 110 320 110 350 190 Z"
    s+=p(F,W,7)+clip("pf"+u,F,soft("M 440 100 Q 560 300 420 540 H 620 V 100 Z",WS,.8)+soft("M 180 430 Q 350 400 520 430 V 540 H 180 Z",RED,.65)+''.join(line(f"M {190+q*31} {200+(q*53)%240} q 5 12 -2 24",4,WS,.7) for q in range(11)))
    s+=line("M 206 150 L 238 178 M 238 150 L 206 178",0.1,NS)
    for x,m in ((262,-1),(438,1)):   # big round costume eyes, one cracked; a real eye deep in the hole
        s+=e(x,262,62,68,"#0b0d16",8)+e(x,262,50,56,"#1a1320",0)+e(x+m*2,268,27,20,"#efe6da",3)+e(x+m*2+4,268,10,11,"#0a0a0c")+e(x+m*2,264,4,4,"#ffffff")+line(f"M {x-24} 264 q 10 6 16 2 M {x+30} 272 q -10 4 -14 0",2.5,"#b3202c",.9)+soft(f"M {x-54} 210 Q {x} 176 {x+54} 210 L {x+48} 250 Q {x} 226 {x-48} 250 Z","#000",.75,4)
        s+=line(f"M {x-58} {214-m*10} Q {x} {186-m*4} {x+58} {214+m*10}",12,NS)
    s+=line("M 470 214 l 16 18 l -10 14 l 22 20",4,W,.8)
    if mode=="open": 
        s+=p("M 236 372 Q 350 316 464 372 Q 500 420 350 412 Q 200 420 236 372 Z",Y,8)+p("M 230 398 Q 350 420 470 398 Q 456 512 350 520 Q 244 512 230 398 Z","#120507",8)+teeth(350,404,486,190,11)+p("M 244 470 Q 350 530 456 470 Q 440 552 350 556 Q 260 552 244 470 Z",YS,7)
    else: s+=p("M 240 366 Q 350 306 460 366 Q 510 412 350 452 Q 190 412 240 366 Z",Y,8)+soft("M 260 360 Q 340 324 420 344 L 360 366 Z",YL,.7)+line("M 214 398 Q 350 432 486 398",7,YS)+''.join(line(f"M {244+q*30} {388+8*math.sin(q/7*math.pi):.0f} l {-3+q%2*6} {30}",6,"#2a1a14") for q in range(8))
    s+=line("M 320 440 q 2 30 -2 58 M 392 438 q -2 26 2 72",8,RED,.9)
    return f'<g transform="translate({cx} {cy}) scale({k}) translate(-350 -290)">{s}</g>'
def skate(x,y,m=1):
    b="M -52 -96 H 34 L 40 -30 Q 96 -20 104 14 Q 104 34 92 36 H -56 Z"
    return f'<g transform="translate({x} {y}) scale({m} 1)">'+p("M -58 74 H 96 Q 122 72 124 52 L 104 60 H -58 Z","#c9d2dc",6)+p("M -40 34 h 22 v 30 h -22 Z M 56 34 h 22 v 30 h -22 Z","#6a7486",5)+p(b,"#3f6fae",8)+soft("M 0 -96 H 40 L 44 -20 L 104 10 V 36 H 10 Z","#16294a",.7)+line("M -56 30 H 98",8,"#e8e4d2")+''.join(line(f"M 4 {-80+q*17} L 36 {-76+q*17}",5,"#e8e4d2") for q in range(4))+e(-24,-52,21,21,"#f3ecd8",4)+'<text x="-24" y="-40" font-family="Arial" font-weight="900" font-size="33" text-anchor="middle" fill="#a3222c"'+(f' transform="translate(-48 0) scale(-1 1)"' if m<0 else "")+'>9</text>'+line("M -50 80 q 40 6 90 2",5,RED,.8)+'</g>'
def body(mode,uid=""):
    s=""
    for m in (-1,1): x=350+m*78; s+=limb(f"M {x} 1120 V 1290",92,Y)+''.join(line(f"M {x-44} {1180+q*36} h 88",5,YS,.6) for q in range(3))+skate(x-6*m,1362,m)
    B="M 350 430 C 560 430 640 760 610 1010 C 590 1170 470 1210 350 1210 C 230 1210 110 1170 90 1010 C 60 760 140 430 350 430 Z"; u=mode+uid; s+=p(B,N,9)+clip("bd"+u,B,soft("M 470 420 Q 620 800 440 1220 H 700 V 420 Z",NS,.85)+soft("M 150 560 Q 90 800 130 1040 L 176 1040 Q 140 800 210 560 Z",NL,.5))
    F="M 350 520 C 500 520 540 800 520 1000 C 500 1130 430 1160 350 1160 C 270 1160 200 1130 180 1000 C 160 800 200 520 350 520 Z"; s+=p(F,W,7)+clip("bf"+u,F,soft("M 430 500 Q 540 820 400 1180 H 600 V 500 Z",WS,.8)+splat(330,760,130,130,11,12)+soft("M 180 1040 Q 350 990 520 1040 V 1180 H 180 Z",RED,.55)+''.join(line(f"M {214+q*24} {620+(q*71)%460} q 5 14 -2 28",4,WS,.7) for q in range(12)))
    s+=line("M 350 560 V 1150",5,WS)+p("M 232 520 Q 350 590 468 520 L 474 572 Q 350 640 226 572 Z","#a3222c",7)+p("M 420 560 L 476 700 L 430 712 L 392 576 Z","#a3222c",7)+line("M 424 690 l 8 30 M 446 686 l 8 30 M 464 682 l 8 28",5,"#a3222c")
    wing=lambda d:p(d,N,9)+soft(d,NS,.35)
    if mode=="reach": s+=wing("M 180 560 Q 40 660 20 900 Q 40 960 90 930 Q 150 800 240 690 Z")+wing("M 520 570 Q 640 520 690 330 Q 742 300 750 360 Q 740 620 560 720 Z")
    elif mode=="crouch": s+=wing("M 170 560 Q 10 760 40 1010 Q 70 1060 110 1020 Q 160 860 230 700 Z")+wing("M 530 560 Q 690 760 660 1010 Q 630 1060 590 1020 Q 540 860 470 700 Z")
    else: s+=wing("M 170 560 Q 40 720 66 960 Q 90 1020 134 980 Q 170 840 230 700 Z")+wing("M 530 560 Q 660 720 634 960 Q 610 1020 566 980 Q 530 840 470 700 Z")
    return s+phead(350,290,.93,"open" if mode=="reach" else "shut",uid)
if __name__=="__main__":
    save("ice1",{"q_stand":(780,1560,-90,body("stand")),"q_reach":(780,1560,-90,body("reach")),"face":(760,760,-60,phead(380,340,1.1,"open","f")),"skate":(260,260,0,skate(100,130)),
      **{n:(700,1200,-60,hero(m,ME,"short","down")) for n,m in (("g_look","look"),("g_blink","blink"),("g_side","side"),("g_stare","shock"),("g_sideL","shockL"),("g_calm","calm"))}},1.3)
