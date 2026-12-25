"""Aquarium drawings -> public/aqua1/*.png, painted kit."""
exec(open("kit/draw.py").read())
import random
_hero=hero
def hero(*a,**k): return _hero(*a,**k).replace("#f3ede3","#bdb8b4")  # duller eye whites, or they glow in the dark tunnel
MAYA=dict(skin="#a8714f",shade="#6a4030",iris="#5a3a22",lip="#8e4640",hair="#17120f",hairlight="#4d3b33",coat="#1f5660",coatS="#103038",coatL="#4d95a0",legs="#262d38",shoe="#d8d2c4",hand="#9c6646")
W,WS,WL="#a9bdbb","#4c6670","#dff1ea"
def webhand(x,y,rot,k=1.0,m=1):
    pts=((-40,-34,150),(-14,-10,186),(14,12,184),(40,36,146)); g=""
    tips=[(bx+a*2.0,L) for bx,a,L in pts]
    web="M -38 20 "+" ".join(f"L {bx+a*1.1:.0f} {L*.66:.0f} Q {(bx+a*1.1+nx+na*1.1)/2:.0f} {L*.36:.0f} {nx+na*1.1:.0f} {nl*.66:.0f}" for (bx,a,L),(nx,na,nl) in zip(pts,pts[1:]))+" L 38 20 Z"
    g+=p(web,"#6f9290",3.5)+soft(web,"#2f5560",.5,4)
    for bx,a,L in pts: g+=finger([(bx,8),(bx+a*.5,L*.36),(bx+a*1.2,L*.7),(bx+a*1.7,L)],25,14,W,"#23323a",1.5,4)
    g+=finger([(m*34,-10),(m*70,18),(m*88,64)],25,15,W,"#23323a",1.3,4)
    return f'<g transform="translate({x} {y}) rotate({rot}) scale({k})">'+g+p("M -40 -34 Q -52 6 -44 26 Q 0 40 44 26 Q 52 6 38 -34 Z",W,5)+line("M -24 0 V 24 M -6 0 V 28 M 14 0 V 26",3,WS,.7)+'</g>'
def mer(mode):  # long pale drowned swimmer: needle mouth, wide black fish eyes, gills, webbed hands
    s=""
    def limbs(P,w=46): return limb(f"M {P[0][0]} {P[0][1]} Q {P[1][0]} {P[1][1]} {P[2][0]} {P[2][1]}",w,W)
    A={"ceil":(((214,560),(20,520),(74,300)),((486,560),(680,520),(626,300))),"face":(((214,560),(60,700),(110,880)),((486,560),(640,700),(590,880)))}[mode]
    for q,m in zip(A,(-1,1)): s+=limbs(q)
    B="M 236 500 C 170 560 190 700 232 800 C 250 900 220 1040 250 1180 C 270 1330 300 1460 350 1540 C 400 1460 430 1330 450 1180 C 480 1040 450 900 468 800 C 510 700 530 560 464 500 Z"
    s+=p("M 350 1460 C 300 1540 210 1590 170 1690 Q 280 1660 350 1580 Q 420 1660 530 1690 C 490 1590 400 1540 350 1460 Z","#6f9290",6)+line("M 340 1540 Q 280 1610 210 1662 M 360 1540 Q 420 1610 490 1662 M 346 1550 Q 310 1620 270 1650 M 354 1550 Q 390 1620 430 1650",4,WS,.8)
    for m in (-1,1): s+=p(f"M {350+m*104} 900 Q {350+m*210} 960 {350+m*196} 1090 Q {350+m*140} 1060 {350+m*98} 1080 Z","#6f9290",5)+line(f"M {350+m*106} 930 Q {350+m*170} 980 {350+m*184} 1060 M {350+m*104} 970 Q {350+m*150} 1010 {350+m*166} 1060",3,WS,.8)
    g=soft("M 420 480 C 470 700 420 1100 372 1540 L 560 1540 L 560 480 Z",WS,.85)+soft("M 250 560 Q 300 700 280 1100 L 310 1100 Q 330 700 300 560 Z",WL,.45)
    g+=''.join(line(f"M {252+k*2} {600+k*34} Q 350 {640+k*36} {448-k*2} {600+k*34}",4,K,.35) for k in range(7))+line("M 350 560 V 820",4,K,.3)
    r=random.Random(2)
    for _ in range(90): x,y=r.uniform(230,470),r.uniform(860,1500); g+=line(f"M {x:.0f} {y:.0f} q 9 12 18 0",2.4,"#355058",.55)
    s+=p(B,W,7)+clip("bd"+mode,B,g)
    s+=p("M 292 420 L 286 540 Q 350 570 414 540 L 408 420 Z",WS)+''.join(line(f"M {350+m*(28+k*0)} {472+k*20} q {m*20} -8 {m*30} 8",6,"#5a1822",.9) for m in (-1,1) for k in range(3))
    F="M 214 230 C 206 60 494 60 486 230 C 494 310 480 380 440 430 C 410 470 380 480 350 480 C 320 480 290 470 260 430 C 220 380 206 310 214 230 Z"
    s+=p(F,W,7)+clip("ff"+mode,F,soft("M 410 80 C 450 200 440 360 372 490 L 520 490 L 520 80 Z",WS,.8)+soft("M 240 130 Q 300 90 350 96 Q 290 140 262 200 Z",WL,.7)+''.join(line(q,3,WS,.8) for q in ("M 300 118 q 50 -14 100 0","M 306 138 q 44 -12 90 0","M 236 300 q 20 20 14 60","M 464 300 q -20 20 -14 60","M 262 96 q -8 40 4 70 q -10 20 -4 40","M 440 96 q 8 40 -4 70")))
    for x,m in ((278,-1),(422,1)):  # wide lidless fish eyes
        s+=f'<ellipse cx="{x}" cy="236" rx="62" ry="64" fill="#22343c" opacity=".8" filter="url(#bl9)"/>'+e(x,234,48,50,"#e6e2b8",6)+e(x-m*4,236,34,38,"#050709")+e(x-m*4,236,40,44,"none",3)+e(x-m*4-10,220,9,11,"#fff")+e(x-m*4+12,252,4,5,"#fff",0,'opacity=".8"')+line(f"M {x-44} 214 Q {x} 176 {x+44} 214",6)
    s+=line("M 338 292 v 14 M 362 292 v 14",6)
    # needle mouth
    top,bot=(338,420) if mode=="ceil" else (324,446); w=112 if mode=="ceil" else 126
    M=f"M {350-w} {top-8} Q 350 {top+26} {350+w} {top-8} Q {350+w*.6} {bot+20} 350 {bot+26} Q {350-w*.6} {bot+20} {350-w} {top-8} Z"; r=random.Random(7); N=''
    for k in range(17):
        x=350-w+2*w*(k+.5)/17; u=1-((x-350)/w)**2; h=(bot-top)*(.3+.5*u)*r.uniform(.75,1.1); y=top-6+30*u*.5; N+=f'<path d="M {x-5:.0f} {y:.0f} L {x+r.uniform(-4,4):.0f} {y+h:.0f} L {x+5:.0f} {y:.0f} Z" fill="#e9efe2" stroke="{K}" stroke-width="1.8"/>'
        y2=top-6+(bot+30-top)*u; N+=f'<path d="M {x-1:.0f} {y2+6:.0f} L {x+4+r.uniform(-4,4):.0f} {y2-h*.9:.0f} L {x+9:.0f} {y2+6:.0f} Z" fill="#cfdccb" stroke="{K}" stroke-width="1.8"/>'
    s+=f'<path d="{M}" fill="#150409"/>'+clip("mm"+mode,M,soft(f"M 290 {bot-10} h 120 v 40 h -120 Z","#7d2436",.9,4)+N)+line(M,7)+line(f"M {350-w} {top-8} q -16 -8 -18 -26 M {350+w} {top-8} q 16 -8 18 -26",4,K,.7)
    s+=''.join(line(f"M {x} {y} v {L}",4,"#cfeaf0",.75)+e(x,y+L+4,5,7,"#cfeaf0",2) for x,y,L in ((300,476,40),(384,478,64),(420,440,30)))
    for q,m in zip(A,(-1,1)): s+=webhand(q[2][0],q[2][1],180 if mode=="ceil" else m*-4,1.0,-m)
    return s
def tap(k):  # one long wet finger rises and taps her on the shoulder; k 0 (up) .. 1 (touching)
    a=-34*(1-k); f=f'<g transform="translate(150 330) rotate({a:.1f} 0 0)">'+finger([(0,0),(44,-34),(92,-22),(112,42)],30,19,W,"#23323a",1.4,4.5)+'</g>'
    back=limb("M 262 640 Q 74 600 128 380",54,W)+line("M 250 622 Q 96 580 134 400",3,WS,.7)
    fist=''.join(finger([(x,y),(x+24,y-20),(x+42,y+8),(x+26,y+34)],27,20,W,None,0,4) for x,y in ((126,408),(134,382),(142,356)))+p("M 104 330 Q 150 300 172 336 Q 176 400 138 432 Q 100 426 96 386 Z",W,5)+line("M 120 350 q 20 6 34 -6",3,WS,.7)
    sh=soft("M 232 352 q 26 -14 50 2 q 2 26 -24 28 q -26 -2 -26 -30 Z","#071418",.7*k,4)
    dent=line("M 226 392 q 30 14 62 -2 M 222 404 q 36 18 72 0",4,K,.45*k)
    return hero("shockL" if k>.3 else "shock",MAYA,"bob","grabbed",sh+dent+fist+f,back)
def shark(_):  # 900x380, facing left
    B="M 40 210 C 120 120 300 96 470 120 C 620 138 720 170 800 190 L 872 90 Q 880 190 850 214 Q 872 260 866 320 L 790 232 C 640 270 420 300 260 280 C 160 270 90 250 40 210 Z"
    return p("M 400 122 Q 470 20 520 14 Q 506 80 540 134 Z","#4d6272",6)+p(B,"#5b7383",7)+clip("sb",B,soft("M 30 226 C 200 262 500 262 820 216 L 820 340 H 30 Z","#c5d4d6",.95)+soft("M 100 150 C 300 110 500 120 700 168 L 700 140 L 100 90 Z","#9db6c2",.6))+p("M 300 262 Q 330 350 420 372 Q 410 310 420 268 Z","#4d6272",6)+e(140,188,10,11,"#050709",4)+e(137,184,3,3,"#fff")+line("M 74 226 Q 130 252 176 236",5)+''.join(line(f"M {232+k*16} 176 q -10 26 0 52",4,K,.7) for k in range(5))+''.join(f'<path d="M {88+k*14} {233+min(k,3)*2} l 5 12 l 6 -11 z" fill="#eef2ea" stroke="{K}" stroke-width="1.5"/>' for k in range(6))
def fish(c,c2):
    B="M 20 90 C 70 20 180 20 220 84 L 280 40 Q 268 90 282 142 L 220 100 C 180 160 70 160 20 90 Z"
    return p("M 90 40 Q 130 0 176 36 Z",c2,4)+p(B,c,5)+clip("f"+c[1:],B,''.join(f'<path d="M {x} 0 q 14 90 0 180 h 22 q 14 -90 0 -180 z" fill="{c2}" opacity=".8"/>' for x in (90,150)))+e(62,78,11,12,"#f5efe0",3)+e(60,79,5,6,"#050709")
def torchup():  # she grips the torch: palm behind it, thumb and four fingers wrapped round the barrel
    d=hero("shock",MAYA,"bob","up"); open_=hand(572,244,176,MAYA["hand"],-1,.8); assert open_ in d; c=MAYA["hand"]
    g=p("M 546 250 C 536 220 538 184 552 172 L 596 172 C 608 190 608 224 596 252 Z",c,4)+limb("M 566 276 L 580 150",30,"#2a2d33")+line("M 560 262 L 572 156",3,"#7b8794",.6)
    g+=p("M 560 158 L 554 100 L 622 108 L 604 164 Z","#3a3e46",5)+e(588,103,34,11,"#fff3cf",5)
    g+=''.join(finger([(606-k,184+k*17),(590,178+k*17),(566,181+k*17),(546,189+k*17)],19,15,c,None,0,3.5,(.4,.7),.4) for k in range(4))
    return d.replace(open_,g)
def octo(_):  # Inky: 520x360, squeezing along on its arms
    H="M 180 190 C 120 60 210 6 280 14 C 370 20 410 110 350 200 Q 270 236 180 190 Z"; s=""
    for i,(x,x2,y2,c) in enumerate(((190,30,300,-40),(206,96,340,-10),(228,170,346,20),(254,236,350,10),(280,300,346,-10),(304,366,344,-20),(326,436,322,10),(344,490,280,40))):
        P=[(x,196),(x+(x2-x)*.35,250+c*.5),(x+(x2-x)*.75,y2-6),(x2,y2-(22 if i%2 else 34))]; s+=finger(P,34,9,["#b4472e","#c4573a"][i%2],None,0,5,(),0)+''.join(e(round(X),round(Y)+5,4,4,"#f0b79a",1.5) for X,Y in _curve(P)[8::4])
    s+=p(H,"#c4573a",6)+clip("oh",H,soft("M 300 10 C 340 90 320 160 280 230 L 430 230 L 430 0 Z","#6e2318",.8)+soft("M 200 60 Q 250 20 290 34 Q 240 60 220 110 Z","#f2a07c",.7)+''.join(e(180+(k*53)%190,30+(k*37)%130,5+k%4,4+k%3,"#7d2a1c",0,'opacity=".5"') for k in range(16)))
    for x in (226,308): s+=e(x,160,24,22,"#f3e6b8",5)+p(f"M {x-15} 158 Q {x} 150 {x+15} 158 Q {x} 172 {x-15} 158 Z","#0a0a0e",0)
    return s
if __name__=="__main__":
    TORCH=limb("M 500 700 L 520 760",30,"#2a2d33")+e(526,776,26,20,"#fff0c0",5)
    save("aqua1",{"m_ceil":(700,1700,40,mer("ceil")),"m_face":(700,1700,40,mer("face")),"octo":(520,370,0,octo(0)),"shark":(900,390,0,shark(0)),"fish1":(300,170,0,fish("#d9822b","#f2e3c0")),"fish2":(300,170,0,fish("#3d8fb5","#d9c84a")),"fish3":(300,170,0,fish("#8c5aa6","#e2a7c0")),
      **{f"t{i}":(700,1200,-60,tap(i/5)) for i in range(6)},
      **{n:(700,1200,-60,hero(m,MAYA,"bob",ps)) for n,m,ps in (("y_calm","calm","down"),("y_blink","blink","down"),("y_look","look","down"),("y_up","shock","up"),("y_shock","shock","hands"),("y_scream","scream","face"))},"y_up":(700,1200,-60,torchup())},1.4)
