"""Freezer lorry drawings -> public/freeze1/*.png, painted kit. The driver nobody saw: a butcher frozen white, a welded steel mask of a pig's face, icicles off the chin, chain-mail glove. Stains and drips only, no wounds."""
exec(open("kit/draw.py").read())
import random
_hero=hero
def hero(*a,**k): return _hero(*a,**k).replace("#f3ede3","#d6d2c8")
ME=dict(skin="#b98263",shade="#6e4434",iris="#4a5a3a",lip="#8f4c44",hair="#1e1a1c",hairlight="#5c5660",coat="#c8d62a",coatS="#6a7410",coatL="#f6ff9a",legs="#2a3142",shoe="#3a3f4c",hand="#a8745a")
RED,DR="#8e0f18","#5a0810"; M,MS,ML="#b4c4d2","#4c5a6c","#f2fbff"; A,AS="#d8e2e8","#7f93a6"; C,CS="#4a6a8c","#1c2c42"; I="#dff4ff"
def splat(cx,cy,w,h,seed,n=12):
    r=random.Random(seed); s=""
    for _ in range(n):
        x,y,q=cx+r.uniform(-w,w),cy+r.uniform(-h,h),r.uniform(5,19); s+=f'<ellipse cx="{x:.0f}" cy="{y:.0f}" rx="{q:.0f}" ry="{q*r.uniform(.6,1.1):.0f}" fill="{RED if r.random()<.6 else DR}" opacity=".9"/>'
        if r.random()<.5: s+=line(f"M {x:.0f} {y:.0f} q {r.uniform(-4,4):.0f} 26 0 {r.uniform(30,80):.0f}",r.uniform(4,8),RED,.88)
    return s
def ice(xs,y,seed,k=1,c=I): r=random.Random(seed); return "".join((lambda L,w:p(f"M {x-w} {y} L {x+r.uniform(-3,3):.0f} {y+L:.0f} L {x+w} {y} Z",c,4,"#5a7a94")+line(f"M {x-w*.3:.0f} {y+6} l 2 {L*.5:.0f}",3,"#ffffff",.8))(r.uniform(34,96)*k,r.uniform(8,15)*k) for x in xs)
def pig(cx,cy,k,mode,u=""):
    F="M 350 70 C 480 66 560 160 556 290 C 552 420 470 520 350 526 C 230 520 148 420 144 290 C 140 160 220 66 350 70 Z"; id=mode+u+str(int(k*100)); op=mode=="open"; s=""
    for m in (-1,1): s+=p(f"M {350+m*96} 108 L {350+m*150} {-24} Q {350+m*236} 10 {350+m*208} 178 Z",M,8)+p(f"M {350+m*126} 106 L {350+m*156} 24 Q {350+m*204} 52 {350+m*188} 150 Z","#7d5a62",5)
    s+=p(F,M,9)+clip("pg"+id,F,soft("M 440 50 Q 620 300 430 560 H 660 V 50 Z",MS,.85)+soft("M 200 150 Q 260 84 350 84 L 270 170 Q 196 240 200 350 L 160 350 Z",ML,.85)+soft("M 130 430 Q 350 390 570 430 V 560 H 130 Z",RED,.5)+"".join(line(q,5,"#6e8094",.9) for q in ("M 350 70 V 210","M 146 300 Q 200 290 236 330","M 554 300 Q 500 290 464 330")))
    for a in range(16): t=a/16*6.283; s+=e(350+186*math.cos(t),298+206*math.sin(t),8,8,"#dfe9f2",4)
    for x,m in ((248,-1),(452,1)): s+=p(f"M {x-56} {232-m*14} Q {x} {196} {x+56} {232+m*14} Q {x+40} 290 {x} 292 Q {x-40} 290 {x-56} {232-m*14} Z","#060a10",7)+e(x,248,31,25,"#eef6fa",3)+e(x-m*3,250,14,15,"#8fd0f0",3)+e(x-m*3,250,6,7,"#060608")+e(x-m*3-4,245,4,4,"#fff")+line(f"M {x-28} 246 q 12 4 16 0 M {x+28} 256 q -12 2 -14 -4",2.6,"#b3202c",.9)
    s+=p("M 262 340 Q 350 296 438 340 Q 462 420 350 426 Q 238 420 262 340 Z","#c6d4e0",8)+soft("M 372 318 Q 450 330 440 400 L 380 420 Z",MS,.7)+e(314,368,20,28,"#0a0e16",5)+e(386,368,20,28,"#0a0e16",5)+line("M 314 396 v 60 M 386 396 v 44",8,RED,.92)
    s+=p("M 214 434 Q 350 500 486 434 Q 478 560 350 574 Q 222 560 214 434 Z","#0a0608",7)+teeth(350,452,548,220,12) if op else p("M 226 444 Q 350 492 474 444 L 466 474 Q 350 522 234 474 Z","#0a0608",6)+"".join(line(f"M {250+q*40} {452+12*math.sin(q/5*3.1):.0f} v 26",8,"#dfe9f2") for q in range(6))
    s+=ice((196,232,470,506),466,4 if op else 9,.8)+(ice((290,330,372,410),566,6,.75) if op else ice((280,322,366,408),512,2,.9))+p("M 160 214 Q 180 60 350 58 Q 520 60 540 214 Q 500 120 430 128 Q 390 86 350 122 Q 300 88 262 130 Q 190 124 160 214 Z",ML,6,"#8aa6bc",'opacity=".95"')
    return f'<g transform="translate({cx} {cy}) scale({k}) translate(-350 -300)">{s}</g>'
def man(mode):
    s=""
    for m in (-1,1): x=350+m*78; s+=limb(f"M {x} 1080 V 1330",104,C)+p(f"M {x-60} 1290 H {x+60} L {x+58} 1440 Q {x+60} 1476 {x+36+m*30} 1484 H {x-36+m*30} Q {x-60} 1476 {x-58} 1440 Z","#e6eef2",8)+soft(f"M {x+6} 1296 H {x+56} V 1480 H {x+12} Z",AS,.8)+splat(x,1430,30,30,20+m,4)
    B="M 180 500 Q 350 420 520 500 Q 610 760 590 1120 Q 350 1200 110 1120 Q 90 760 180 500 Z"; s+=p(B,C,8)+clip("fb"+mode,B,soft("M 440 440 L 480 1200 H 660 V 440 Z",CS,.85)+soft("M 180 520 Q 116 800 124 1100 L 176 1100 Q 160 800 236 520 Z","#9ac0e0",.45))
    P="M 232 560 H 468 Q 520 860 500 1190 Q 350 1230 200 1190 Q 180 860 232 560 Z"; s+=line("M 240 566 Q 250 470 300 452 M 460 566 Q 450 470 400 452",13,AS)+p(P,A,7)+clip("fa"+mode,P,soft("M 410 540 L 440 1240 H 560 V 540 Z",AS,.85)+splat(340,820,110,180,7,20)+soft("M 190 1040 Q 350 980 520 1040 V 1240 H 190 Z",RED,.7))+line("M 214 860 H 488",8,AS)
    r=random.Random(3); s+="".join(e(r.uniform(150,550),r.uniform(520,1080),r.uniform(4,10),r.uniform(3,7),"#ffffff",0,'opacity=".7"') for _ in range(38))
    mail=lambda x,y,rot,f,sp: hand(x,y,rot,"#9aa8b6",f,sp,True)
    s+=limb("M 200 560 Q 60 720 110 920",128,C)+p("M 56 880 L 172 884 L 168 946 L 58 940 Z",ML,6,"#8aa6bc")+f'<g transform="translate(112 950) scale(1.25) translate(-112 -950)">{mail(112,950,2,1,.4)}</g>'
    if mode=="reach": s+=limb("M 500 560 Q 660 580 670 400",128,C)+p("M 612 350 L 730 350 L 726 414 L 614 414 Z",ML,6,"#8aa6bc")+f'<g transform="translate(670 340) scale(1.5) translate(-670 -340)">{mail(670,340,182,-1,1)}</g>'
    else: s+=limb("M 500 560 Q 640 720 590 920",128,C)+p("M 528 884 L 644 880 L 642 940 L 532 946 Z",ML,6,"#8aa6bc")+f'<g transform="translate(588 950) scale(1.25) translate(-588 -950)">{mail(588,950,-2,-1,.4)}</g>'
    s+=ice((130,170,520,566),1120,8,.9)
    return s+pig(350,290,.95,"open" if mode=="reach" else "shut")
def glove(): return f'<g transform="translate(150 60) scale(2.5) translate(-150 -60)">{hand(150,60,0,"#c98a3a",1,.5,True)}</g>'+p("M 74 0 H 226 L 222 60 H 80 Z","#8a5a20",7)+soft("M 96 200 Q 150 180 206 206 V 300 H 96 Z",RED,.7)
if __name__=="__main__":
    save("freeze1",{"b_stand":(720,1560,-60,man("stand")),"b_reach":(820,1560,-60,man("reach")),"face":(740,800,-60,pig(370,340,1.12,"open","f")),"glove":(340,460,-10,glove()),
      **{n:(700,1200,-60,hero(m,ME,"short","down")) for n,m in (("g_look","look"),("g_blink","blink"),("g_side","side"),("g_stare","shock"),("g_sideL","shockL"),("g_calm","calm"))}},1.3)
