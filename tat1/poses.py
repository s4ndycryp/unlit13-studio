"""Tattoo shop drawings -> public/tat1/*.png, painted kit. The customer: a face like an old tattoo flash sheet, a bone skull mask with red roses for eyes, a dagger down through the crown and a blank name ribbon under the chin. Names on his back, wet red gloves. Stains only, no wounds."""
exec(open("kit/draw.py").read())
import random
_hero=hero
def hero(*a,**k): return _hero(*a,**k).replace("#f3ede3","#d6d2c8")
ME=dict(skin="#d9a58a",shade="#8a4a44",iris="#3f7a5a",lip="#a04a4c",hair="#3a1f3f",hairlight="#b06ac0",coat="#2a8a80",coatS="#0f3f48",coatL="#8af0dc",legs="#33303f",shoe="#3a3f4c",hand="#cf9a80")
RED,DR="#a30f1c","#5a0810"; O,OS,OL="#efe0ba","#9c7a4a","#fffbe8"; K,KS,KL="#2b2a35","#0c0b12","#6e6c82"; W,WS,WL="#b9a89c","#5c4650","#e6dccf"
NAMES=["TOM","ELLA","MARK","JOAN","PAUL","RUTH","SEAN","GAIL","OWEN","BETH","LUCY"]
def splat(cx,cy,w,h,seed,n=12):
    r=random.Random(seed); s=""
    for _ in range(n):
        x,y,q=cx+r.uniform(-w,w),cy+r.uniform(-h,h),r.uniform(5,18); s+=f'<ellipse cx="{x:.0f}" cy="{y:.0f}" rx="{q:.0f}" ry="{q*r.uniform(.6,1.1):.0f}" fill="{RED if r.random()<.6 else DR}" opacity=".9"/>'
    return s
def rose(x,y,k,lit):
    s="".join(p(f"M {x+math.cos(a)*50*k:.0f} {y+math.sin(a)*50*k:.0f} Q {x+math.cos(a+.45)*112*k:.0f} {y+math.sin(a+.45)*112*k:.0f} {x+math.cos(a+.1)*108*k:.0f} {y+math.sin(a+.1)*108*k:.0f} Q {x+math.cos(a-.3)*96*k:.0f} {y+math.sin(a-.3)*96*k:.0f} {x+math.cos(a)*50*k:.0f} {y+math.sin(a)*50*k:.0f} Z","#2f7a4a",6) for a in (2.5,3.6,-.35,.75))
    for r_,n,o,c in ((76,6,0,"#8e0f1c"),(58,5,.5,"#c01c28"),(40,4,.2,"#e2323a")):
        for i in range(n):
            a=o+i*2*math.pi/n; s+=e(round(x+math.cos(a)*r_*.42*k),round(y+math.sin(a)*r_*.42*k),r_*.62*k,r_*.56*k,c,5)
    s+=e(x,y,25*k,23*k,"#1a0408",5)+(e(x,y,13*k,13*k,"#fff0a0",0)+e(x,y,17*k,17*k,"#ff5a1a",0,'opacity=".6"')+e(x,y,80*k,80*k,"url(#redg)",0,'opacity=".6"') if lit else e(x,y,9*k,9*k,"#ffb43a",0))
    return s
def skull(cx,cy,k,mode,u="",word=""):
    op=mode=="open"; j=70 if op else 0; id=mode+u+str(int(k*100))
    s=p("M 150 640 L 60 610 L 96 672 L 58 728 L 160 716 Z","#c9b27a",7)+p("M 550 640 L 640 610 L 604 672 L 642 728 L 540 716 Z","#c9b27a",7) if False else ""
    J=f"M 206 {452+j} Q 214 {596+j} 290 {622+j} H 410 Q 486 {596+j} 494 {452+j} Q 350 {520+j} 206 {452+j} Z"
    if op: s+=p(f"M 214 440 H 486 L 480 {500+j} H 220 Z","#0c0507",8)
    s+=p(J,O,10)+clip("sj"+id,J,soft(f"M 420 {440+j} Q 440 {580+j} 380 {640+j} H 520 V {440+j} Z",OS,.8))
    F="M 350 60 C 520 60 612 180 596 320 C 590 400 540 410 520 440 Q 512 486 470 492 H 230 Q 188 486 180 440 C 160 410 110 400 104 320 C 88 180 180 60 350 60 Z"
    s+=p(F,O,10)+clip("sk"+id,F,soft("M 450 40 Q 600 260 500 500 H 640 V 40 Z",OS,.85)+soft("M 150 260 Q 180 110 320 88 Q 220 150 196 290 Z",OL,.9)+soft("M 180 440 Q 350 400 520 440 V 500 H 180 Z",OS,.6))
    s+="".join(line(d,6,"#5a3a2a",.8) for d in ("M 168 180 q 40 20 30 60 q 30 10 24 40","M 500 120 q -20 40 14 60 q -10 30 16 50"))
    s+=e(240,300,92,88,"#160a10",8)+e(460,300,92,88,"#160a10",8)+rose(240,300,.98,op)+rose(460,300,.98,op)
    s+=p("M 350 350 L 322 416 Q 336 430 350 414 Q 364 430 378 416 Z","#160a10",6)
    s+="".join(p(f"M {222+q*32} 456 H {250+q*32} V {506+(q%2)*8} Q {236+q*32} {522+(q%2)*8} {222+q*32} {506+(q%2)*8} Z","#fff6dc" if q!=2 else "#e8b53a",5) for q in range(8))
    s+="".join(p(f"M {236+q*33} {548+j} H {264+q*33} V {504+j-(q%2)*6} Q {250+q*33} {488+j-(q%2)*6} {236+q*33} {504+j-(q%2)*6} Z","#f4e6c0",5) for q in range(7))
    s+=p("M 326 96 L 350 176 L 374 96 Z","#c9d2de",7)+p("M 330 -20 H 370 V 66 H 330 Z","#b3303a",7)+"".join(line(f"M 330 {y} H 370",5,"#5a0810") for y in (0,20,40))+p("M 270 60 H 430 Q 440 80 430 98 H 270 Q 260 80 270 60 Z","#e8b53a",7)+e(350,-36,24,22,"#e8b53a",7)+"".join(line(f"M {x} 176 v {h}",8,RED,.9) for x,h in ((350,46),(338,24)))
    y=618+j; s+=p(f"M 130 {y+20} L 50 {y-16} L 84 {y+44} L 44 {y+96} L 146 {y+92} Z","#c9a860",7)+p(f"M 570 {y+20} L 650 {y-16} L 616 {y+44} L 656 {y+96} L 554 {y+92} Z","#c9a860",7)+p(f"M 110 {y} Q 350 {y+50} 590 {y} V {y+78} Q 350 {y+128} 110 {y+78} Z","#f0dca0",9)
    s+=(f'<text x="350" y="{y+88}" font-family="Georgia,serif" font-weight="900" font-size="64" text-anchor="middle" fill="#a3121c">{word}</text>' if word else line(f"M 210 {y+72} Q 350 {y+92} 490 {y+72}",5,"#8a6a34",.8))
    return f'<g transform="translate({cx} {cy}) scale({k}) translate(-350 -330)">{s}</g>'
def ink(x,y,k):  # small old-school marks on his arms
    return line(f"M {x-20*k} {y} q {20*k} {-26*k} {40*k} 0 q {-20*k} {30*k} {-40*k} 0",5,"#24405a",.9)+line(f"M {x-14*k} {y+34*k} h {30*k} M {x} {y+20*k} v {40*k}",5,"#7a1f2a",.9)
def gun(x,y,a):
    s=p("M -16 -90 H 16 V 20 H -16 Z","#c9d2de",6)+p("M -60 -150 H 40 V -84 H -60 Z","#e8b53a",7)+e(-34,-117,20,26,"#8e2a1c",5)+e(12,-117,20,26,"#8e2a1c",5)+p("M -10 20 H 10 L 4 70 H -4 Z","#6a7080",5)+line("M 0 68 V 112",5,"#f2f6ff")+e(0,116,7,9,RED,0)
    return f'<g transform="translate({x} {y}) rotate({a}) scale(1.35)">{s}</g>'
def man(mode):
    s=""
    for m in (-1,1): x=350+m*72; s+=limb(f"M {x} 1040 V 1360",106,"#34324a")+p(f"M {x-54} 1330 H {x+54} Q {x+60} 1440 {x+44+m*26} 1476 H {x-44+m*26} Q {x-60} 1440 {x-54} 1330 Z","#141216",7)
    T="M 190 520 Q 350 470 510 520 Q 570 780 540 1120 Q 350 1170 160 1120 Q 130 780 190 520 Z"; s+=p(T,K,8)+clip("tt"+mode,T,soft("M 430 470 L 470 1190 H 640 V 470 Z",KS,.9)+soft("M 200 540 Q 160 800 170 1090 L 214 1090 Q 208 800 250 540 Z",KL,.4)+splat(360,840,130,200,3,20))
    s+=p("M 240 500 Q 350 640 460 500 L 430 490 Q 350 560 270 490 Z",W,6)
    def arm(m,d,hx,hy,a): 
        return limb(d,100,W)+ink(350+m*(292 if a>90 else 200),450 if a>90 else 650,1.2)+f'<g transform="translate({hx} {hy}) scale(1.35) translate({-hx} {-hy})">{hand(hx,hy,a,RED,m,1 if a>90 else .4,a<90)}</g>'
    if mode=="reach":
        for m in (-1,1): s+=arm(m,f"M {350+m*150} 570 Q {350+m*300} 560 {350+m*280} 330",350+m*278,300,180+m*8)
        s+=gun(632,250,24)
    elif mode=="point":
        s+=arm(-1,"M 200 570 Q 110 720 144 870",144,890,0)+limb("M 500 570 Q 660 610 760 450",100,W)+ink(600,600,1.2)+p("M 712 400 Q 780 356 826 384 L 838 446 Q 800 490 736 484 Z",RED,7)+limb("M 818 402 L 916 338",36,RED)
    else:
        for m in (-1,1): s+=arm(m,f"M {350+m*150} 570 Q {350+m*240} 720 {350+m*206} 870",350+m*206,890,0)
    return s+p("M 300 440 H 400 V 530 H 300 Z",W,6)+skull(350,250,.66,"open" if mode=="reach" else "shut","m",{"reach":"SAM"}.get(mode,""))
def back(n):
    s=""
    for m in (-1,1): s+=limb(f"M {450+m*300} 420 Q {450+m*380} 640 {450+m*330} 960",150,W)+ink(450+m*350,640,1.8)
    T="M 130 380 Q 300 270 400 240 H 500 Q 600 270 770 380 Q 800 700 730 1100 H 170 Q 100 700 130 380 Z"
    s+=p("M 380 120 H 520 V 290 H 380 Z",W,8)+p(T,W,10)+clip("bk"+str(n),T,soft("M 640 240 Q 760 700 660 1120 H 840 V 240 Z",WS,.8)+soft("M 160 420 Q 150 760 210 1080 L 260 1080 Q 200 760 230 400 Z",WL,.6)+soft("M 440 280 Q 430 700 445 1100 H 470 Q 480 700 470 280 Z",WS,.35)+splat(450,1030,280,60,9,16))
    H="M 450 -190 C 590 -190 640 -90 630 20 C 622 110 560 170 450 172 C 340 170 278 110 270 20 C 260 -90 310 -190 450 -190 Z"; s+=p(H,O,10)+clip("bh"+str(n),H,soft("M 540 -200 Q 640 0 530 180 H 700 V -200 Z",OS,.85)+soft("M 300 -40 Q 320 -150 430 -168 Q 350 -110 340 0 Z",OL,.8))+line("M 272 0 Q 450 60 628 0",22,"#3a2414")+p("M 420 6 H 480 V 56 H 420 Z","#e8b53a",6)+p("M 430 -290 H 470 V -190 H 430 Z","#b3303a",7)+p("M 380 -204 H 520 V -172 H 380 Z","#e8b53a",7)
    for i,w in enumerate(NAMES):
        y=350+i*62; s+=f'<text x="450" y="{y}" font-family="Georgia,serif" font-weight="900" font-size="60" text-anchor="middle" fill="#1d2f4a">{w}</text>'
        if i<n: s+=line(f"M {330-(i%3)*8} {y-18+(i%2)*5} L {572+(i%2)*10} {y-24+(i%3)*5}",12,RED)+(line(f"M {560-(i%4)*50} {y-18} v {24+(i%3)*12}",7,RED,.9) if i>5 else "")
    return s
def money():
    s=""
    for i,(a,x) in enumerate(((-14,-20),(6,20),(-3,0))):
        s+=f'<g transform="translate({300+x} {190+i*8}) rotate({a})">'+p("M -230 -110 H 230 V 110 H -230 Z","#8ab59a",8)+p("M -206 -88 H 206 V 88 H -206 Z","#b9dcc0",4)+e(0,0,62,66,"#5f8f78",5)+"".join(f'<text x="{q}" y="24" font-family="Georgia,serif" font-weight="900" font-size="66" text-anchor="middle" fill="#2f5a48">50</text>' for q in (-140,140))+'</g>'
    return s+soft("M 90 230 Q 300 180 520 240 V 320 H 90 Z",RED,.9)+splat(300,210,190,90,7,24)+"".join(line(f"M {x} 300 v {h}",12,RED) for x,h in ((180,50),(300,76),(410,40)))
if __name__=="__main__":
    save("tat1",{"k_stand":(700,1600,-120,man("stand")),"k_reach":(860,1600,-120,'<g transform="translate(80 0)">'+man("reach")+'</g>'),"k_point":(980,1600,-120,'<g transform="translate(980 0) scale(-1 1)">'+man("point")+"</g>"),"face":(720,900,-60,skull(360,350,1.0,"shut","f")),"faceo":(720,960,-60,skull(360,350,1.0,"open","f")),
      "back0":(900,1420,-320,back(10)),"back1":(900,1420,-320,back(11)),"money":(600,420,0,money()),
      **{n:(700,1200,-60,hero(m,ME,"bob","down")) for n,m in (("g_look","look"),("g_blink","blink"),("g_side","side"),("g_stare","shock"),("g_sideL","shockL"),("g_calm","calm"))}},1.3)
