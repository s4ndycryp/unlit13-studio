"""Ghost train drawings -> public/ghost1/*.png, painted kit. The tenth dummy: a ventriloquist's doll as tall as a man, wooden face, hinged jaw, one eye painted and one eye real, in a showman's red coat that is not all paint. Stains and drips only, no wounds."""
exec(open("kit/draw.py").read())
import random
_hero=hero
def hero(*a,**k): return _hero(*a,**k).replace("#f3ede3","#d6d2c8")
ME=dict(skin="#c98f6e",shade="#7a4a38",iris="#4a6a80",lip="#9c5248",hair="#a8502a",hairlight="#f0a060",coat="#3f4a8a",coatS="#1c2250",coatL="#8a9ae0",legs="#3a4152",shoe="#e0dccf",hand="#bb8464")
RED,DR="#8e0f18","#5a0810"; W,WS,WL="#e0b684","#8a5a34","#fbe2b8"; C,CS,CL="#b3262e","#560c14","#ee7a70"; GD,GDS="#e0b040","#7a5210"; H,HS="#201a24","#0a070c"
def splat(cx,cy,w,h,seed,n=12):
    r=random.Random(seed); s=""
    for _ in range(n):
        x,y,q=cx+r.uniform(-w,w),cy+r.uniform(-h,h),r.uniform(5,18); s+=f'<ellipse cx="{x:.0f}" cy="{y:.0f}" rx="{q:.0f}" ry="{q*r.uniform(.6,1.1):.0f}" fill="{RED if r.random()<.6 else DR}" opacity=".9"/>'
        if r.random()<.5: s+=line(f"M {x:.0f} {y:.0f} q {r.uniform(-4,4):.0f} 26 0 {r.uniform(30,80):.0f}",r.uniform(4,8),RED,.88)
    return s
def dface(cx,cy,k,mode,u=""):
    F="M 350 90 C 480 90 540 190 532 310 C 526 420 470 520 350 530 C 230 520 174 420 168 310 C 160 190 220 90 350 90 Z"; id=mode+u+str(int(k*100)); op=mode=="open"
    s="".join(e(350+m*190,320,30,46,W,7)+e(350+m*192,320,14,26,WS) for m in (-1,1))
    s+=p(F,W,9)+clip("df"+id,F,soft("M 430 80 Q 580 300 420 560 H 640 V 80 Z",WS,.8)+soft("M 210 150 Q 260 100 340 100 L 280 160 Q 220 230 214 330 L 180 330 Z",WL,.7)+"".join(line(f"M {190+q*38} 90 q {8-q*2} 220 {(-1)**q*8} 450",3.5,WS,.35) for q in range(9))+soft("M 180 440 Q 350 410 520 440 V 560 H 180 Z",RED,.45))
    s+=line("M 420 100 l -18 60 l 22 40 l -14 50",5,"#3a1c10",.9)+line("M 402 160 l -26 18 M 424 200 l 22 14",4,"#3a1c10",.8)
    for x in (252,448): s+=soft(f"M {x-44} 372 A 44 34 0 1 0 {x+44} 372 A 44 34 0 1 0 {x-44} 372 Z","#d8403a",.75,4)+line(f"M {x-10} 362 l 20 20 M {x+10} 362 l -20 20",3,"#8a1a1a",.7)
    s+=e(262,276,54,50,"#f6efe0",7)+e(262,276,30,32,"#3f7ab0",4)+e(262,276,14,15,"#0a0a0c")+e(252,264,8,8,"#fff")+"".join(line(f"M {262+58*math.cos(a):.0f} {276-54*math.sin(a):.0f} L {262+82*math.cos(a):.0f} {276-78*math.sin(a):.0f}",7,"#1a1014") for a in (.7,1.1,1.57,2.0,2.45))
    s+=p("M 388 274 L 404 236 L 440 228 L 482 238 L 498 276 L 480 312 L 440 320 L 402 310 Z","#0c0607",7)+e(442,276,38,32,"#f0e6da",3)+e(446,280,16,17,"#6a4a2a",3)+e(446,280,8,9,"#060608")+e(440,273,4,4,"#fff")+"".join(line(q,2.6,"#b3202c",.95) for q in ("M 406 268 q 12 6 20 4","M 478 286 q -10 2 -16 -2","M 428 304 q 4 -8 8 -9","M 456 248 q -4 8 -8 10"))+line("M 430 318 q -4 30 2 70 M 456 320 q 4 20 0 44",7,RED,.9)
    s+=line("M 208 214 Q 256 180 312 214",15,H)+line("M 392 206 Q 442 176 500 214",15,H)+p("M 332 300 Q 350 288 368 300 L 376 346 Q 350 364 324 346 Z",W,5)+soft("M 352 296 L 368 300 L 376 346 L 354 354 Z",WS,.7,4)
    d=54 if op else 10
    s+=p(f"M 234 392 Q 350 436 466 392 L 458 {420+d} Q 350 {462+d} 242 {420+d} Z","#0c0406",7)
    if op: s+=teeth(350,404,470,196,12)
    J=f"M 262 {424+d} Q 350 {452+d} 438 {424+d} L 428 {520+d} Q 350 {560+d} 272 {520+d} Z"; s+=p(J,W,8)+clip("dj"+id,J,soft(f"M 380 {410+d} H 460 V {570+d} H 372 Z",WS,.8)+soft(f"M 250 {500+d} Q 350 {470+d} 450 {500+d} V {580+d} H 250 Z",RED,.55))
    for m in (-1,1): s+=line(f"M {350+m*90} 392 V {520+d}",7,"#2a140c")+e(350+m*90,400,8,8,"#c9ccd2",3)
    s+=line(f"M 300 {438+d} Q 350 {456+d} 400 {438+d}",9,"#a3222c")
    s+=p("M 176 190 Q 160 60 350 50 Q 540 60 524 190 Q 480 120 420 130 Q 380 96 330 128 Q 250 110 176 190 Z",H,8)+line("M 240 92 Q 320 66 420 84",7,"#6a5a74",.8)
    return f'<g transform="translate({cx} {cy}) scale({k}) translate(-350 -300)">{s}</g>'
def tophat(cx,cy,k): return f'<g transform="translate({cx} {cy}) scale({k}) rotate(-7)">'+p("M -120 -8 Q -132 -190 -118 -210 Q 0 -236 118 -210 Q 132 -190 120 -8 Z","#2a2230",8)+soft("M 30 -220 L 50 0 H 124 V -212 Z","#0a070c",.8)+p("M -122 -52 Q 0 -30 122 -52 L 120 -8 Q 0 14 -120 -8 Z",C,6)+p("M -196 0 Q 0 -44 196 0 Q 206 26 0 36 Q -206 26 -196 0 Z","#2a2230",8)+f'<text x="0" y="-14" font-family="Arial" font-weight="900" font-size="38" text-anchor="middle" fill="#ffe9a8">10</text></g>'
def dhand(x,y,m,rot=0):
    s="".join(finger([(x+m*(-24+i*16),y+34),(x+m*(-28+i*18),y+72),(x+m*(-30+i*20),y+112)],20,17,W,None,0,4) for i in range(4))+finger([(x+m*26,y+14),(x+m*50,y+40),(x+m*54,y+72)],21,17,W,None,0,4)
    s+=p(f"M {x-34} {y-12} H {x+34} L {x+38} {y+44} Q {x} {y+60} {x-38} {y+44} Z",W,6)+e(x,y-14,24,14,WS,5)
    return f'<g transform="rotate({rot} {x} {y})">{s}</g>'
def man(mode):
    s=""
    for m in (-1,1): x=350+m*68; s+=limb(f"M {x} 1010 V 1330",88,"#2a2438")+"".join(line(f"M {x-30+q*20} 1030 V 1310",5,"#6a5a8a",.6) for q in range(4))+e(x,1180,30,24,WS,6)+p(f"M {x-46} 1310 H {x+46} Q {x+52} 1390 {x+44+m*26} 1420 H {x-44+m*26} Q {x-56} 1390 {x-46} 1310 Z","#17131c",7)+soft(f"M {x-20} 1330 h 20 v 60 h -20 Z","#7a7090",.6)
    T="M 220 500 Q 350 450 480 500 Q 540 760 566 1120 L 440 1080 L 350 1000 L 260 1080 L 134 1120 Q 160 760 220 500 Z"; s+=p(T,C,8)+clip("tc"+mode,T,soft("M 430 470 L 460 1140 H 640 V 470 Z",CS,.85)+soft("M 214 520 Q 172 800 158 1100 L 206 1090 Q 216 800 262 520 Z",CL,.45)+soft("M 120 1000 Q 350 930 580 1000 V 1140 H 120 Z",DR,.6)+splat(230,860,70,140,4,10))
    s+=p("M 288 490 L 350 760 L 412 490 Z","#e8dcc4",6)+splat(350,610,26,70,9,8)+p("M 280 476 L 236 560 L 300 640 L 346 770 L 330 600 Z",CS,6)+p("M 420 476 L 464 560 L 400 640 L 354 770 L 370 600 Z",CS,6)+"".join(e(350,y,13,13,GD,4) for y in (810,870,930))+line("M 134 1112 L 260 1074 L 350 994 L 440 1074 L 566 1112",9,GD)
    s+=p("M 350 506 L 268 466 L 268 552 Z M 350 506 L 432 466 L 432 552 Z",GD,6)+e(350,508,18,20,GDS,5)
    for m in (-1,1): s+=e(350+m*142,520,54,34,GD,6)+"".join(line(f"M {350+m*(108+q*14)} 540 v 28",6,GDS) for q in range(6))
    s+=limb("M 208 540 Q 110 690 140 860",96,C)+p("M 88 820 H 190 V 880 H 88 Z",GD,6)+dhand(140,896,1)+line("M 150 1010 v 30 M 128 1004 v 44",7,RED,.9)
    if mode=="reach": s+=limb("M 492 540 Q 640 560 650 380",96,C)+p("M 598 350 H 702 V 410 H 598 Z",GD,6)+dhand(650,336,-1,180)
    else: s+=limb("M 492 540 Q 590 690 560 860",96,C)+p("M 510 820 H 612 V 880 H 510 Z",GD,6)+dhand(560,896,-1)
    return s+p("M 312 420 H 388 V 500 H 312 Z",WS,6)+dface(350,270,.82,"open" if mode=="reach" else "shut")+tophat(350,104,.86)
def dummy(kind):  # the ride's own painted figures
    r=random.Random(kind); col=(("#7fae6a","#33521f"),("#a89ac8","#4a3a70"),("#d0d6d8","#5e6a74"))[kind]
    B="M 220 470 Q 350 420 480 470 Q 560 800 580 1300 Q 350 1360 120 1300 Q 140 800 220 470 Z"; cc=("#4a3a5a","#2a2438","#6a6252")[kind]
    s=p(B,cc,8)+clip(f"dm{kind}",B,soft("M 420 420 L 460 1360 H 660 V 420 Z","#0c0a14",.75)+"".join(line(f"M {200+q*50} 520 Q {180+q*56} 900 {150+q*66} 1320",7,"#0c0a14",.5) for q in range(7)))
    s+=limb("M 220 520 Q 60 520 60 380",90,cc)+limb("M 480 520 Q 640 520 640 380",90,cc)+hand(60,350,180,col[0],1,1)+hand(640,350,180,col[0],-1,1)
    F="M 350 90 C 470 90 520 180 512 290 C 504 400 440 470 350 474 C 260 470 196 400 188 290 C 180 180 230 90 350 90 Z"; s+=p(F,col[0],8)+clip(f"dg{kind}",F,soft("M 420 80 Q 560 280 420 490 H 600 V 80 Z",col[1],.8))
    for x in (286,414): s+=e(x,258,44,46,"#0c0a10",6)+e(x,262,16,16,"#ffd84a" if kind<2 else "#0c0a10")
    s+=(p("M 256 360 Q 350 420 444 360 Q 430 440 350 446 Q 270 440 256 360 Z","#0c0a10",6)+"".join(p(f"M {276+q*30} {372+10*math.sin(q/5*3.1):.0f} l 12 26 l 12 -26 Z","#efe6cc",3) for q in range(5)))
    if kind==0: s+=p("M 192 220 Q 180 60 350 60 Q 520 60 508 220 L 470 170 L 440 210 L 400 160 L 350 206 L 300 160 L 260 210 L 230 170 Z","#1c1a22",7)+e(196,380,16,16,"#c9ccd2",4)+e(504,380,16,16,"#c9ccd2",4)
    if kind==1: s+=p("M 170 170 Q 350 90 530 170 L 400 130 L 330 -60 L 290 130 Z","#1c1a2a",8)+p("M 130 180 Q 350 100 570 180 Q 560 214 350 190 Q 140 214 130 180 Z","#1c1a2a",7)
    if kind==2: s+="".join(line(f"M 188 {150+q*46} Q 350 {120+q*50+r.uniform(-20,20):.0f} 512 {160+q*44}",20,"#e8e0cc",.95) for q in range(2))+line("M 230 440 Q 350 470 470 430",22,"#e8e0cc")
    return s
def boss():  # slumped in the car, cap over his face
    s=p("M 200 520 Q 350 440 500 520 Q 570 700 580 900 H 120 Q 130 700 200 520 Z","#5a6a4a",8)+clip("bo","M 200 520 Q 350 440 500 520 Q 570 700 580 900 H 120 Q 130 700 200 520 Z",soft("M 400 480 L 440 900 H 600 V 500 Z","#1c2418",.8))+p("M 300 500 L 350 700 L 400 500 Z","#e0dccf",6)+p("M 334 520 h 32 l 12 150 l -28 30 l -28 -30 Z","#a3222c",6)+limb("M 200 560 Q 120 700 170 860",96,"#5a6a4a")+limb("M 500 560 Q 590 700 530 860",96,"#5a6a4a")+hand(170,880,0,"#c9a88c",1,.4,True)+hand(530,880,0,"#c9a88c",-1,.4,True)
    s+=f'<g transform="rotate(24 350 420)">'+e(350,360,118,140,"#c4a088",8)+line("M 290 440 Q 350 424 404 444",7,"#5a3028")+p("M 222 340 Q 210 200 350 196 Q 490 200 478 340 Q 350 300 222 340 Z","#2a3452",8)+p("M 214 330 Q 350 280 490 334 Q 510 390 460 396 Q 350 350 240 394 Q 190 384 214 330 Z","#1a2036",7)+'<text x="350" y="284" font-family="Arial" font-weight="900" font-size="38" text-anchor="middle" fill="#ffe9a8">BOSS</text></g>'
    return s+p("M 410 560 h 110 v 56 h -110 Z","#f3ecd8",5)+'<text x="465" y="600" font-family="Arial" font-weight="900" font-size="25" text-anchor="middle" fill="#1c1d26">MR FOX</text>'+splat(300,760,60,60,3,7)
def mask():  # his own mask, left on the seat: green rubber, empty eyes, wet
    F="M 350 90 C 480 90 530 180 520 300 C 510 420 440 500 350 510 C 260 500 190 420 180 300 C 170 180 220 90 350 90 Z"
    s=p(F,"#7fae6a",9)+clip("mk",F,soft("M 430 80 Q 570 290 420 530 H 620 V 80 Z","#33521f",.8)+soft("M 170 400 Q 350 360 530 400 V 520 H 170 Z",RED,.75)+soft("M 220 130 Q 280 100 330 110 L 250 220 Q 210 260 210 320 L 186 320 Z","#c4e8a8",.6))
    for x in (278,422): s+=p(f"M {x-50} 262 Q {x} 206 {x+50} 262 Q {x} 312 {x-50} 262 Z","#0a0608",7)
    s+=p("M 250 380 Q 350 440 450 380 Q 436 460 350 466 Q 264 460 250 380 Z","#0a0608",7)+"".join(p(f"M {272+q*30} {392+12*math.sin(q/5*3.1):.0f} l 13 28 l 13 -28 Z","#efe6cc",3) for q in range(5))+p("M 184 236 Q 170 50 350 50 Q 530 50 516 236 L 476 180 L 444 222 L 402 166 L 350 216 L 298 166 L 256 222 L 224 180 Z","#1c1a22",8)
    return s+line("M 180 310 q -60 20 -70 90 M 520 310 q 50 30 60 100",9,"#2a2a30")+splat(350,480,90,24,5,9)
if __name__=="__main__":
    save("ghost1",{"t_stand":(760,1560,-120,man("stand")),"t_reach":(800,1560,-120,man("reach")),"face":(740,960,-120,dface(370,420,1.15,"open","f")+tophat(370,190,1.15)),"mask":(700,720,0,mask()),"boss":(700,960,120,boss()),"d0":(700,1440,-40,dummy(0)),"d1":(700,1480,-90,dummy(1)),"d2":(700,1440,-40,dummy(2)),
      **{n:(700,1200,-60,hero(m,ME,"short","down")) for n,m in (("g_look","look"),("g_blink","blink"),("g_side","side"),("g_stare","shock"),("g_sideL","shockL"),("g_calm","calm"))}},1.3)
