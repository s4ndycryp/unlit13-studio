"""The Counter (blind, big ears, counts behind its hands), your own hands, coats -> public/count1/*.png, painted kit."""
exec(open("kit/draw.py").read())
import random
SK,SD,SL="#c8bd98","#6f6248","#efe6c4"; W1,W2,W3="#5a2430","#2a0f1a","#9a4a55"; SH,SHS="#b9b3a4","#6c6675"
def lhand(x,y,rot,s=1,curl=0,flip=1,n=4):  # huge thin hand, wrist at x,y, fingers along rot (0 = down)
    g=''.join(finger([(q*17,40),(q*25,112),(q*(30-curl*10),190-abs(q)*10),(q*(33-curl*22),262-abs(q)*22-curl*60)],27,15,SK,"#6a5a3a",1.1,5) for q in ((-1.5,-.5,.5,1.5) if n==4 else (-1.5,-.5)))
    g+=finger([(30,0),(72,46),(86,104)],27,17,SK,"#6a5a3a",1,5)
    g+=p("M -26 -34 Q -44 10 -38 56 Q 0 78 40 56 Q 46 10 24 -34 Z",SK,6)+''.join(line(f"M {q*9} -10 Q {q*14} 24 {q*17} 48",3,SD,.6) for q in (-1.5,-.5,.5,1.5))
    return f'<g transform="translate({x} {y}) rotate({rot}) scale({flip*s} {s})">{g}</g>'
def headv(mode="calm"):  # centre 350,250; no eyes: the skin has grown over
    s=""
    for d in (-1,1):  # ears it hunts with
        E=f"M {350+d*92} 214 C {350+d*150} 108 {350+d*252} 104 {350+d*250} 196 C {350+d*250} 286 {350+d*168} 330 {350+d*92} 318 Z"
        s+=p(E,SK,7)+clip(f"ea{d}{mode}",E,soft(f"M {350+d*104} 230 C {350+d*150} 142 {350+d*226} 140 {350+d*222} 200 C {350+d*214} 264 {350+d*160} 300 {350+d*104} 300 Z","#5a2f2c",.85)+line(f"M {350+d*112} 240 C {350+d*150} 170 {350+d*206} 170 {350+d*202} 212 C {350+d*190} 250 {350+d*160} 262 {350+d*140} 286",7,"#2c1216",.8)+line(f"M {350+d*230} 150 q {-d*20} 30 {-d*8} 60 M {350+d*236} 200 q {-d*24} 10 {-d*40} 40",3,"#8c3b3a",.7))
    F="M 350 74 C 470 74 476 190 462 270 C 456 350 416 430 350 436 C 284 430 244 350 238 270 C 224 190 230 74 350 74 Z"
    f=soft("M 404 60 C 440 200 430 340 370 450 H 520 V 60 Z",SD,.8)+soft("M 262 116 Q 300 84 352 92 Q 300 116 272 170 Z",SL,.7)
    for x in (298,402):  # sealed eyes: sunken, one crease, veins
        f+=soft(f"M {x-50} 236 Q {x} 176 {x+50} 236 Q {x} 306 {x-50} 236 Z","#3a2a2a",.85)+soft(f"M {x-26} 226 Q {x} 206 {x+26} 226 Q {x} 250 {x-26} 226 Z",SL,.35,4)+line(f"M {x-36} 244 Q {x} 262 {x+36} 242",5)+''.join(line(f"M {x+k*11} {250} q {k*2} 9 {k*1} 15",3,K,.7) for k in (-2,-1,0,1,2))+line(f"M {x-34} 204 Q {x} 186 {x+34} 206 M {x-28} 274 Q {x} 288 {x+28} 272",3,K,.45)
    f+=''.join(line(q,3,"#7c3f49",.55) for q in ("M 300 96 q -20 30 -8 60 q -10 16 -22 18","M 408 100 q 18 26 4 54","M 440 190 q -16 6 -22 24","M 262 330 q 14 6 18 24"))
    f+=line("M 330 150 q 20 -8 42 0 M 322 132 q 30 -10 58 0",3,K,.4)+line("M 341 250 Q 334 296 330 306 q 8 10 18 4 q 10 6 20 -4 Q 362 292 359 250",5)+e(341,307,5,4,"#1a0a0c")+e(360,307,5,4,"#1a0a0c")
    s+=f'<path d="{F}" fill="{SK}" filter="url(#vf)"/>'+clip("hf"+mode,F,f)+line(F,7)
    s+=''.join(line(f"M {x} {y} q {a} -34 {b} -62",2.5,"#3a3230",.9) for x,y,a,b in ((330,80,-14,-30),(352,76,4,14),(372,80,16,38),(300,94,-20,-46),(398,94,20,56)))
    if mode=="open": s+=teeth(350,338,430,84,11)
    elif mode=="grin": s+=teeth(350,344,386,96,13)
    elif mode=="o": s+=p("M 350 336 Q 388 338 386 374 Q 380 412 350 412 Q 320 412 314 374 Q 312 338 350 336 Z","#130307",7)+line("M 326 350 q 24 -10 48 0",6,"#d9d2ae",.8)
    else: s+=line("M 276 362 Q 310 350 350 360 Q 392 350 424 360",7)+line("M 300 380 q 50 14 100 -2 M 268 350 q -6 12 0 24 M 432 348 q 6 12 0 24",3,K,.5)
    return s
def body(pose,mode,tilt=0):
    s=""
    for m in (-1,1):  # thin legs, trousers too short, bare long feet
        x=350+m*58; k=26*m if pose=="walk" else 0
        s+=limb(f"M {x} 980 Q {x+m*16+k} 1250 {x+m*6+k*2} 1500",50,SK)+p(f"M {x+m*6+k*2-28} 1488 Q {x+m*6+k*2-m*46} 1556 {x+m*6+k*2-m*36} 1580 L {x+m*6+k*2+m*92} 1584 Q {x+m*6+k*2+m*88} 1540 {x+m*6+k*2+28} 1488 Z",SK,6)+''.join(e(x+m*6+k*2+m*(40+q*14),1572,10,12,SK,4) for q in range(4))
        s+=p(f"M {x-60} 960 L {x-46+k*1.4} 1360 L {x+56+k*1.4} 1366 L {x+62} 960 Z","#2e2b3a",7)+line(f"M {x-8} 1000 Q {x+k} 1180 {x+4+k*1.4} 1350",4,K,.5)
    C="M 296 440 Q 206 460 190 540 Q 214 780 212 1010 Q 350 1060 488 1010 Q 486 780 510 540 Q 494 460 404 440 Z"
    s+=p("M 306 380 L 300 470 Q 350 500 400 470 L 394 380 Z",SD,6)+p(C,SH,7)
    V="M 286 446 Q 238 470 236 560 Q 246 800 232 1020 Q 300 1050 350 1080 Q 400 1050 468 1020 Q 454 800 464 560 Q 462 470 414 446 L 350 650 Z"
    s+=p(V,W1,7)+clip("vc"+pose+mode,V,soft("M 410 440 Q 420 760 390 1080 H 520 V 440 Z",W2,.9)+soft("M 244 520 Q 250 760 244 1000 L 286 1020 Q 280 760 284 520 Z",W3,.45)+''.join(line(f"M {x} 460 V 1080",2,W3,.35) for x in range(240,470,19)))+line("M 350 650 V 1076",6)+''.join(e(338,y,9,9,"#c9a24a",4) for y in (700,780,860,940,1015))
    s+=''.join(soft(f"M {x} {y} q 30 -20 54 10 q -10 40 -40 30 Z","#1c0508",.7,4) for x,y in ((262,820),(392,700),(300,930)))
    def arm(P,w=60): return limb("M {} {} Q {} {} {} {}".format(*P),w,SH)+line("M {} {} Q {} {} {} {}".format(P[0],P[1]+18,P[2]+14,P[3],P[4]+10,P[5]),9,SHS,.6)
    H=lambda: f'<g transform="rotate({tilt} 350 420)">{headv(mode)}</g>'
    if pose=="cover":
        s+=H()
        for m in (-1,1): s+=arm((350+m*142,520,350+m*300,700,350+m*196,770))+limb(f"M {350+m*196} 770 Q {350+m*170} 600 {350+m*92} 420",40,SK)+p(f"M {350+m*196-44} 726 Q {350+m*196} 700 {350+m*196+40} 736 L {350+m*196+34} 800 Q {350+m*196} 820 {350+m*196-44} 790 Z",SH,6)+lhand(350+m*84,408,180-m*8,.98,.1,-m)
    elif pose=="listen":  # one hand cupped behind an ear
        s+=arm((208,520,150,760,166,900))+limb("M 166 900 Q 150 1010 160 1110",38,SK)+lhand(160,1130,4,1.0,.3)+H()
        s+=arm((492,520,660,640,640,560))+limb("M 640 560 Q 640 440 604 360",38,SK)+lhand(600,352,196,.8,.5,-1)
    elif pose=="walk":  # feeling its way
        s+=H()+arm((208,520,60,640,96,760))+arm((492,520,650,640,604,760))+limb("M 96 760 Q 60 700 120 640",40,SK)+limb("M 604 760 Q 650 700 580 640",40,SK)+lhand(126,620,172,1.12,-.3,-1)+lhand(574,620,188,1.12,-.3,1)
    else: s+=arm((208,520,150,760,166,900))+arm((492,520,550,760,534,900))+limb("M 166 900 Q 150 1010 160 1110",38,SK)+limb("M 534 900 Q 550 1010 540 1110",38,SK)+lhand(160,1130,4,1.0,.3)+lhand(540,1130,-4,1.0,.3,-1)+H()
    return s
def sleeve(x,y,rot,h,c="#8a5a86",cs="#4a2b50"):  # your pyjama arm coming into frame from below
    return f'<g transform="translate({x} {y}) rotate({rot})">'+p("M -46 40 Q -66 300 -84 620 H 84 Q 66 300 46 40 Q 0 20 -46 40 Z",c,7)+''.join(line(f"M {q} 60 Q {q*1.3} 300 {q*1.7} 620",5,"#e6c9da",.55) for q in (-28,0,28))+soft("M 8 60 Q 26 300 40 600 H 62 Q 48 300 30 60 Z",cs,.8)+p("M -52 34 Q 0 10 52 34 L 54 78 Q 0 58 -54 78 Z",cs,6)+h+'</g>'
YS="#cf9f84"
def yours(k):
    if k=="glass":
        G="M 250 90 L 268 380 Q 340 400 412 380 L 430 90 Z"; g=f'<path d="{G}" fill="#a9d6d2" opacity=".62"/>'+f'<path d="M 256 190 L 268 378 Q 340 398 412 378 L 424 190 Q 340 214 256 190 Z" fill="#6fb8b8" opacity=".85"/>'+line(G,7)+f'<ellipse cx="340" cy="90" rx="90" ry="17" fill="#d6f2ee" stroke="{K}" stroke-width="6"/>'+f'<ellipse cx="340" cy="192" rx="83" ry="15" fill="#bfe9e6" stroke="{K}" stroke-width="4"/>'+line("M 276 120 L 288 360",9,"#fff",.75)+line("M 404 130 L 396 250",5,"#fff",.5)
        th=limb("M 470 350 Q 440 300 392 292",40,YS); fg=''.join(finger([(436,y+6),(370,y-4),(300,y),(262,y+10)],36,28,YS,"#e8c4b0",0,5) for y in (250,292,334,374))
        return sleeve(480,430,-14,"")+p("M 420 250 Q 500 250 512 340 Q 520 440 470 470 Q 430 460 412 400 Z",YS,6)+g+fg
    # both hands on the door edges, pulling them shut
    B=lambda x,r,m: f'<g transform="translate({x} 545) rotate({r}) scale({m*2.1} 2.1)">'+hand(0,0,0,YS,1,.3,True)+'</g>'
    return B(150,184,1)+B(650,176,-1)+sleeve(146,520,12,"")+sleeve(654,520,-12,"")
def coat(k):
    c,cs,cl=[("#6a4a34","#2c1a14","#b98a5c"),("#2f5a55","#10292a","#6fa79a"),("#7a3348","#331222","#c06a80"),("#4b4a78","#1c1a3a","#8c8bc0")][k]; r=random.Random(k)
    C=f"M 300 90 Q 170 120 130 210 L 90 1080 Q 300 1130 510 1080 L 470 210 Q 430 120 300 90 Z"
    s=line("M 300 86 V 44 q 0 -30 24 -26",9,"#9aa0a8")+p(C,c,8)+clip(f"ct{k}",C,soft("M 380 90 Q 440 600 420 1120 H 540 V 90 Z",cs,.9)+soft("M 170 200 Q 150 700 140 1080 H 200 Q 210 600 220 180 Z",cl,.4)+''.join(line(f"M {x} {r.uniform(300,500):.0f} Q {x+r.uniform(-20,20):.0f} 800 {x+r.uniform(-20,20):.0f} 1100",6,cs,.7) for x in (190,250,350,410)))
    s+=line("M 300 200 V 1108",7)+p("M 300 92 Q 220 100 214 190 L 290 330 L 300 210 L 310 330 L 386 190 Q 380 100 300 92 Z",cs,6)+''.join(e(322,y,11,11,"#d8c08a",4) for y in (420,560,700))
    for m in (-1,1): s+=limb(f"M {300+m*150} 230 Q {300+m*196} 520 {300+m*178} 800",78,c)+line(f"M {300+m*150} 300 Q {300+m*180} 520 {300+m*166} 780",8,cs,.6)
    return s
def face2(mode):  # the one in the wardrobe: only head, neck and one finger to its lips
    s=p("M 300 400 Q 296 640 240 760 H 460 Q 404 640 400 400 Z",SD,7)+f'{headv(mode)}'
    if mode=="grin": s+=limb("M 560 800 Q 520 640 440 560",46,SK)+finger([(404,540),(372,470),(356,400),(350,322)],38,22,SK,"#6a5a3a",1.2,5)+''.join(finger([(430+i*16,556+i*18),(392+i*12,520+i*26),(376+i*12,548+i*28),(408+i*12,582+i*24)],32,24,SK,None,0,5) for i in range(3))+p("M 400 540 Q 440 520 486 580 Q 500 640 460 652 Q 410 620 400 540 Z",SK,6)
    return s
def tips(): return ''.join(finger([(420,70+i*92),(300,58+i*92),(180,62+i*92),(70+abs(i-1.3)*22,92+i*90)],62,42,SK,"#6a5a3a",1.1,8) for i in range(4))  # its fingers, already round the edge of a coat
if __name__=="__main__":
    save("count1",{"tips":(420,440,0,tips()),**{n:(700,1600,-60,body(ps,m,tl)) for n,ps,m,tl in (("v_cover","cover","calm",0),("v_coverO","cover","open",0),("v_stand","stand","calm",0),("v_listen","listen","calm",-9),("v_open","stand","open",7),("v_walk","walk","o",0),("v_walk2","walk","calm",5))},
      **{f"f_{m}":(700,820,-20,face2(m)) for m in ("calm","grin","open","o")},"y_glass":(700,900,0,yours("glass")),"y_pull":(800,1000,0,yours("pull")),**{f"c_{k}":(600,1140,0,coat(k)) for k in range(4)}},1.4)
