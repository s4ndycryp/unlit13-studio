"""The Draugen (our own drawing from the old description: a drowned fisherman in oilskins, seaweed for a head, half a boat), you and your brother, the boats -> public/draug1/*.png."""
import os, random
exec(open("dog1/poses.py").read().split("\nif __name__")[0])
DEFS=DEFS.replace('x="-200" y="-300" width="1200" height="2400"','x="-900" y="-900" width="3400" height="3800"')
OI,OIS,OIL="#d2a526","#6a4312","#f6dc74"; WD=("#2f6a3c","#4c8a40","#1f4a34","#7a9a3e","#38785a"); SKD,SKDS="#8fb0a4","#38565a"
def ribbon(x,y,L,sw,w,c,r):  # one strap of wrack, wavy, with little air bladders
    q=f"M {x:.0f} {y:.0f} c {sw*.8:.0f} {L*.2:.0f} {-sw*.7:.0f} {L*.45:.0f} {sw*.3:.0f} {L*.66:.0f} s {sw*.6:.0f} {L*.2:.0f} {sw*.2:.0f} {L*.34:.0f}"
    return line(q,w+9)+line(q,w,c)+line(q,max(3,w*.16),"#c8dc84",.4)+''.join(e(x+sw*.2+r.uniform(-w*.5,w*.5),y+L*u,w*.34,w*.42,"#a8b04a",4) for u in (r.uniform(.3,.5),r.uniform(.6,.8)))
def dface(mode,sh=1):  # 1000x1300, centre 500,520
    r=random.Random(5); s=''
    for i in range(13): s+=ribbon(250+i*42,300,r.uniform(560,820),r.uniform(-70,70),r.uniform(34,50),WD[i%3],r)
    if sh: s+=p("M 60 1320 Q 130 1090 360 1040 L 500 1130 L 640 1040 Q 870 1090 940 1320 Z",OI,9)+soft("M 620 1050 Q 860 1100 940 1320 H 560 Z",OIS,.85)+line("M 360 1046 Q 420 1180 500 1320 M 640 1046 Q 600 1180 540 1320",8)
    s+=p("M 500 230 C 700 230 760 380 742 540 C 730 700 670 860 500 900 C 330 860 270 700 258 540 C 240 380 300 230 500 230 Z","#0c1c1e",9)
    op=mode!="still"
    if op:
        s+=soft("M 300 420 Q 500 350 700 420 Q 700 760 500 860 Q 300 760 300 420 Z",SKDS,.8)
        for m in (-1,1):
            X=500+m*94; s+=e(X,500,84,80,"#eef6d8",9)+soft(f"M {X-70} 520 Q {X} 600 {X+70} 520 L {X+60} 580 H {X-60} Z","#6a9a8a",.8,4)+e(X,500,50,50,"#b8d86a",6)+e(X,500,20,24,"#06100e")+e(X-18,500,9,9,"#fff")+soft(f"M {X-m*96} 400 H {X+m*96} L {X+m*92} 452 Q {X} 476 {X-m*88} 506 Z","#0c1c1e",1,4)+line(f"M {X+m*88} 446 Q {X} 470 {X-m*84} 504",10)+''.join(line(f"M {X+math.cos(a)*82:.0f} {500+math.sin(a)*76:.0f} L {X+math.cos(a)*60:.0f} {500+math.sin(a)*56:.0f}",3.5,"#3c7a6a",.9) for a in [q*.52 for q in range(12)])
        M="M 340 690 Q 500 640 660 690 Q 690 850 500 890 Q 310 850 340 690 Z" if mode=="open" else "M 420 720 Q 500 690 580 720 Q 590 830 500 846 Q 410 830 420 720 Z"
        x0,x1=(345,655) if mode=="open" else (424,576); n=11 if mode=="open" else 6; st=(x1-x0)/n
        s+=f'<path d="{M}" fill="#050a0a"/>'+clip("dm"+mode,M,soft("M 400 900 Q 500 780 600 900 Z","#2f5a4a",.9,4)+''.join(p(f"M {x0+i*st:.0f} 640 l {st*.8:.0f} 0 l {-st*.4:.0f} {150 if i%2 else 112} Z","#dfe6c0",4) for i in range(n))+''.join(p(f"M {x0+i*st:.0f} 900 l {st*.8:.0f} 0 l {-st*.4:.0f} {-(120 if i%2 else 90)} Z","#c6d0a0",4) for i in range(n)))+line(M,9)
    else:
        for m in (-1,1): s+=e(500+m*100,510,15,13,"#e8f8a8")+f'<ellipse cx="{500+m*100}" cy="510" rx="40" ry="34" fill="#c8f08a" opacity=".35" filter="url(#bl9)"/>'
    # straps hanging over the front; pushed to the sides when it looks at you
    for i in range(11):
        u=i/10; x=285+u*430
        x+=0 if not op else (-34 if u<.5 else 34)
        if op and .12<u<.88: s+=ribbon(x,330,r.uniform(26,60),r.uniform(-16,16),26,WD[i%5],r); continue
        s+=ribbon(x,330,r.uniform(420,640) if not op else r.uniform(520,700),r.uniform(-34,34)+(0 if not op else (-70 if u<.5 else 70)),r.uniform(38,50),WD[i%5],r)
    if not op:
        for m in (-1,1): s+=e(500+m*100,512,13,11,"#f4ffc8",4)
    # sou'wester
    s+=p("M 270 330 C 270 120 380 40 500 40 C 620 40 730 120 730 330 Z",OI,10)+clip("hc"+mode,"M 270 330 C 270 120 380 40 500 40 C 620 40 730 120 730 330 Z",soft("M 560 20 C 660 120 640 260 600 340 H 760 V 20 Z",OIS,.85)+soft("M 330 300 Q 330 140 430 80 Q 390 180 390 300 Z",OIL,.7)+line("M 500 40 V 330 M 390 66 Q 350 200 356 330 M 612 66 Q 650 200 646 330",6,OIS,.8))
    B="M 150 372 Q 220 270 500 268 Q 780 270 850 372 Q 860 420 800 410 Q 660 352 500 352 Q 340 352 200 410 Q 140 420 150 372 Z"; s+=p(B,OI,10)+clip("hb"+mode,B,soft("M 520 300 Q 760 300 860 430 H 520 Z",OIS,.75)+soft("M 200 350 Q 300 290 460 286 L 440 310 Q 300 316 220 370 Z",OIL,.7))+line("M 210 384 Q 340 322 500 322 Q 660 322 790 384",5,OIS,.8)
    return s+ribbon(300,350,330,-40,30,WD[1],r)+ribbon(700,350,280,46,28,WD[3],r)
def grip(x,y,rot,k=1.5,m=1): return f'<g transform="translate({x} {y}) scale({k})">{hand(0,0,rot,SKD,m,.25)}</g>'
def dbody(mode):  # 900x1300, sitting: from the thighs up, both hands held out to the oars
    s=''
    B="M 330 520 C 220 540 180 620 176 760 L 160 1300 H 740 L 724 760 C 720 620 680 540 570 520 Z"; s+=p(B,OI,9)+clip("db"+mode,B,soft("M 520 520 C 620 700 600 1000 600 1300 H 800 V 520 Z",OIS,.9)+soft("M 230 620 Q 280 580 330 570 Q 270 760 280 1300 H 210 Z",OIL,.55)+line("M 450 540 V 1300",8)+''.join(e(450,650+i*130,15,15,"#3a2418",5) for i in range(5))+soft("M 200 980 q 90 60 60 320 h -90 Z","#2f5a34",.6)+line("M 250 760 q 60 40 30 120 M 640 800 q -50 40 -20 130",6,OIS))
    for m in (-1,1): s+=limb(f"M {450+m*210} 610 C {450+m*330} 760 {450+m*300} 900 {450+m*150} 930",104,OI)+line(f"M {450+m*286} 760 q {-m*40} 30 {-m*60} 20",6,OIS)+grip(450+m*140,930,m*78,1.5,-m)
    r=random.Random(3); s+=''.join(ribbon(300+i*60,520,r.uniform(160,420),r.uniform(-30,30),24,WD[i%5],r) for i in range(6))
    return s+f'<g transform="translate(170 -10) scale(.56)">{dface(mode,0)}</g>'
def cap(c,cs): return p("M 238 104 C 226 -50 330 -84 356 -84 C 440 -84 476 -30 462 104 Q 350 60 238 104 Z",c,8)+clip("kc"+c[1:],"M 238 104 C 226 -50 330 -84 356 -84 C 440 -84 476 -30 462 104 Q 350 60 238 104 Z",soft("M 390 -90 Q 450 0 420 110 H 500 V -90 Z",cs,.8)+''.join(line(f"M {262+i*26} 100 Q {268+i*22} 0 {330+i*7} -80",4,cs,.6) for i in range(8)))+p("M 230 74 Q 350 26 470 74 L 468 124 Q 350 78 232 124 Z",c,8)+''.join(line(f"M {250+i*22} {74-14*math.sin((i+.5)/10*3.14):.0f} v 40",4,cs,.7) for i in range(10))
ME=dict(skin="#e2ab86",shade="#8a4c44",hair="#8a4a22",hairlight="#d08a4a",iris="#3f78b8",lip="#b0564c",coat="#b8382e",coatS="#5a1420",coatL="#ee8a6a",hand="#e2ab86",legs="#3a4a6a",shoe="#3a2a20")
BR=dict(ME,hair="#d8a850",hairlight="#f8dc98",iris="#4a8a5a",coat="#2f78a0",coatS="#173a5e",coatL="#8accdc")
def man(mode,c,pose="row",k=("#e8dcc0","#8a7a68")):
    s=hero(mode,c,"short","none" if pose=="row" else pose)+cap(*k)
    if pose=="row":  # both fists on an oar handle in front of the chest
        for m in (-1,1): s+=limb(f"M {350+m*130} 420 C {350+m*212} 540 {350+m*200} 640 {350+m*92} 640",68,c["coat"])+line(f"M {350+m*176} 560 q {-m*22} 24 {-m*44} 12",5,c["coatS"])+f'<g transform="translate({350+m*96} 640) scale(1.15)">{hand(0,0,m*78,c["skin"],-m,.1,True)}</g>'+p(f"M {350+m*84} 600 L {350+m*112} 606 L {350+m*112} 676 L {350+m*84} 678 Z",c["coatS"],5)
    return s
MK,BK=("#2c5a86","#142c4c"),("#e6a83c","#8a4a1c")
def hull(kind):  # 2200x620 side view; the waterline is about y 470
    top=lambda x: 90+70*(abs(x-1100)/1100)**2.2*-1.6
    if kind=="half": P="M 60 10 Q 420 130 1180 120 L 1150 190 L 1236 236 L 1170 300 L 1262 366 L 1180 420 L 1240 500 L 1160 600 Q 520 640 300 470 Q 130 300 60 10 Z"
    elif kind=="keel": P="M 60 520 Q 260 160 1100 130 Q 1940 160 2140 520 Q 1100 600 60 520 Z"
    else: P="M 60 10 Q 420 130 1100 130 Q 1780 130 2140 10 Q 2070 300 1900 470 Q 1680 640 1100 640 Q 520 640 300 470 Q 130 300 60 10 Z"
    c,cs,cl=("#4f7466","#16302e","#a4c4a0") if kind=="half" else ("#b8683a","#5a2818","#f0ac6a")
    s=''
    if kind=="half": s+=''.join(limb(f"M {1130+i*70} {150+i*26} q {90-i*8} {120} {30-i*10} {300-i*26}",26,"#3a5a50") for i in range(2))+limb("M 1150 470 L 1400 500",30,"#3a5a50")
    s+=p(P,c,11)+clip("hl"+kind,P,''.join(line(f"M 0 {y} Q 1100 {y+150 if kind!='keel' else y-130} 2200 {y}",9,cs) for y in ((90,190,290,390,480) if kind!="keel" else (330,410,490,570)))+soft("M 0 400 Q 1100 560 2200 400 V 700 H 0 Z",cs,.85)+soft("M 200 120 Q 700 190 1500 180 L 1400 220 Q 700 230 260 170 Z",cl,.6)+''.join(e(200+i*150,(210 if kind!="keel" else 330)+(i%3)*90,8,8,"#2a1410") for i in range(13))+''.join(line(f"M {180+i*190} {240+(i%4)*70} q 60 14 130 4",4,cs,.6) for i in range(11)))
    if kind=="full": s+=line("M 62 12 Q 420 132 1100 132 Q 1780 132 2138 12",34)+line("M 62 12 Q 420 132 1100 132 Q 1780 132 2138 12",18,"#f0c890")
    if kind=="half":
        s+=line("M 62 12 Q 420 132 1176 122",30)+line("M 62 12 Q 420 132 1176 122",15,"#8aa890"); r=random.Random(8); s+=''.join(ribbon(200+i*165,70+i*8,r.uniform(200,430),r.uniform(-40,40),30,WD[i%5],r) for i in range(6))
        s+=''.join(e(300+i*97,380+(i*53)%110,18,15,"#d6d2b8",5)+e(300+i*97,380+(i*53)%110,6,5,"#3a4a44") for i in range(9))
    if kind=="keel": s+=line("M 70 500 Q 280 130 1100 112 Q 1920 130 2130 500",40)+line("M 70 500 Q 280 130 1100 112 Q 1920 130 2130 500",22,"#d88a4c")
    return s
def oar(c,cl): return line("M 200 20 L 200 1180",40)+line("M 200 20 L 200 1180",26,c)+line("M 193 20 L 193 1180",6,cl,.7)+p("M 160 1150 Q 200 1100 240 1150 L 262 1560 Q 200 1600 138 1560 Z",c,9)+line("M 200 1180 V 1550",6,"#2a1a18",.5)
if __name__=="__main__":
    save("draug1",{**{f"f_{m}":(1000,1300,0,dface(m)) for m in ("still","open","call")},**{f"d_{m}":(900,1300,-60,dbody(m)) for m in ("still","open")},
      "h_full":(2200,700,-20,hull("full")),"h_half":(1440,700,-20,hull("half")),"h_keel":(2200,640,0,hull("keel")),"oar":(400,1620,0,oar("#d89a5a","#ffd8a0")),"oarD":(400,1620,0,oar("#5a7a6a","#a8c8a8")),
      **{f"y_{m}":(700,1200,-100,man(m,ME,"row" if m!="scream" else "face",MK)) for m in ("look","shock","calm","scream")},**{f"b_{m}":(700,1200,-100,man(m,BR,"row",BK)) for m in ("look","shock","calm","side")}},1.0)
    from PIL import Image
    n=["f_still","f_open","f_call","d_still","d_open","y_look","y_shock","y_calm","b_side","b_shock","h_full","h_half","h_keel","oar"]; W=Image.new("RGB",(7*330,2*460),"#4a5a78")
    for i,k in enumerate(n): im=Image.open(f"public/draug1/{k}.png").convert("RGBA"); im.thumbnail((325,450)); W.paste(im,(i%7*330,i//7*460),im)
    W.save("out/draug1/cards.png")
