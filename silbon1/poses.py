"""The Whistler (our own drawing from the old description: very tall and thin, wide straw hat, ragged clothes, a sack of bones), Luna the dog, you -> public/silbon1/*.png, painted kit."""
import os
exec(open("dog1/poses.py").read().split("\nif __name__")[0])
DEFS=DEFS.replace('x="-200" y="-300" width="1200" height="2400"','x="-700" y="-700" width="2600" height="3400"')   # tall figure and a wide hat
SK2,SS="#c9bd92","#5a4a3a"; HAT,HS,HL="#d9b25a","#7a4a1c","#f6dc94"; SH,SHS="#d8d0bc","#6e6478"; TR,TRS="#4a4a72","#1e1c3a"; SA,SAS="#9a7444","#4a2c18"; BO="#efe6cc"
ME2=dict(skin="#b87a56",shade="#6e3c34",hair="#1c1218",hairlight="#5a3a3a",iris="#5a3418",lip="#9a4a44",coat="#c23a34",coatS="#6e1626",coatL="#ec7a5c",hand="#b87a56",legs="#3a4a78",shoe="#8a5a30")
def hat(x,y,k,seed=1):  # wide straw hat, brim centre at x,y; brim is 2*430*k wide
    r=random.Random(seed); B="M -430 10 Q -300 -50 0 -56 Q 300 -50 430 10 Q 300 76 0 82 Q -300 76 -430 10 Z"; C="M -196 -26 C -190 -150 -150 -240 -60 -236 Q 0 -206 60 -236 C 150 -240 190 -150 196 -26 Q 0 34 -196 -26 Z"
    s=p(B,HAT,9)+clip(f"hb{seed}",B,soft("M -430 20 Q 0 60 430 20 V 100 H -430 Z",HS,.9)+''.join(line(f"M {math.cos(a)*170:.0f} {math.sin(a)*22:.0f} L {math.cos(a)*440:.0f} {12+math.sin(a)*76:.0f}",3,HS,.6) for a in [i*.105 for i in range(60)])+''.join(line(f"M {-430+q} 12 Q 0 {-70+q*.5} {430-q} 12",3,HL,.5) for q in (30,80,130)))
    s+=p(C,HAT,9)+clip(f"hc{seed}",C,soft("M 60 -240 C 110 -140 100 -40 60 20 H 210 V -240 Z",HS,.85)+''.join(line(f"M {-190+i*24} -10 Q {-150+i*19} -120 {-70+i*9} -236",3,HS,.5) for i in range(17))+''.join(line(f"M -200 {-40-i*34} Q 0 {14-i*34} 200 {-40-i*34}",3,HL,.45) for i in range(6)))+p("M -198 -66 Q 0 -4 198 -66 L 196 -22 Q 0 38 -196 -22 Z","#7a1f26",7)
    s+=''.join(line(f"M {r.uniform(-420,420):.0f} {30+r.uniform(-8,20):.0f} q {r.uniform(-14,14):.0f} 22 {r.uniform(-20,20):.0f} 46",4,HAT) for _ in range(12))
    return f'<g transform="translate({x} {y}) scale({k})">{s}</g>'
def face(mode):  # 1000x1300: long hungry face under the hat brim
    s=limb("M 500 900 L 500 1340",150,SK2)+soft("M 440 960 Q 500 1010 570 960 V 1320 H 440 Z",SS,.8)+line("M 455 980 Q 470 1120 440 1290 M 548 980 Q 532 1120 566 1290",7,K,.5)
    s+=p("M 60 1310 Q 200 1150 420 1130 L 500 1260 L 580 1130 Q 800 1150 940 1310 Z",SH,8)+soft("M 600 1150 Q 800 1170 940 1310 H 560 Z",SHS,.8)
    F="M 500 240 C 660 240 724 360 712 520 C 706 640 672 740 640 830 C 610 930 560 984 500 986 C 440 984 390 930 360 830 C 328 740 294 640 288 520 C 276 360 340 240 500 240 Z"
    for m in (-1,1): s+=p(f"M {500+m*206} 500 C {500+m*262} 470 {500+m*270} 620 {500+m*210} 660 Z",SK2,7)+''.join(line(f"M {500+m*(196+q*12)} 380 q {m*26} 190 {m*(-6+q*8)} {330+q*20}",8,"#2a2430",.9) for q in range(4))
    s+=f'<path d="{F}" fill="{SK2}" filter="url(#vf)"/>'+clip("sf"+mode,F,soft("M 610 240 C 690 460 660 760 510 990 H 760 V 240 Z",SS,.85)+soft("M 280 230 H 720 V 420 Q 500 500 280 420 Z","#1c1230",.8)+soft("M 300 640 Q 400 700 392 860 L 330 880 Z",SS,.85)+soft("M 700 640 Q 604 700 612 860 L 680 880 Z",SS,.9))+line(F,9)
    for m in (-1,1):
        X=500+m*96; s+=f'<ellipse cx="{X}" cy="520" rx="86" ry="80" fill="#1a0d1c" opacity=".9" filter="url(#bl9)"/>'+e(X,522,52,46 if mode!="grin" else 54,"#f3e2a0",7)+''.join(line(f"M {X+math.cos(a)*50:.0f} {522+math.sin(a)*44:.0f} L {X+math.cos(a)*30:.0f} {522+math.sin(a)*27:.0f}",3,"#a8402a",.8) for a in [q*.7 for q in range(9)])+e(X,524,15,15,"#120608")+e(X-6,517,5,5,"#fff")
        s+=line(f"M {X-m*66} 452 Q {X} 430 {X+m*70} {470}",12,"#2a2430")+line(f"M {X-60} 592 Q {X} 622 {X+58} 590",6,K,.55)
    s+=p("M 478 560 Q 462 660 446 690 Q 470 716 500 706 Q 530 716 554 690 Q 538 660 522 560 Z",SK2,6)+soft("M 510 560 Q 530 650 552 692 L 510 706 Z",SS,.9,4)+e(478,696,9,6,"#1a0d1c")+e(522,696,9,6,"#1a0d1c")
    s+=line("M 372 700 Q 400 760 392 830 M 628 700 Q 600 760 608 830 M 440 300 Q 500 286 560 300",6,K,.45)
    if mode=="whistle": s+=p("M 446 806 Q 460 756 500 762 Q 540 756 554 806 Q 546 858 500 858 Q 454 858 446 806 Z","#8f5a4e",7)+e(500,808,24,26,"#12030a",5)+''.join(line(f"M {500+math.cos(a)*62:.0f} {808+math.sin(a)*56:.0f} L {500+math.cos(a)*88:.0f} {808+math.sin(a)*78:.0f}",5,K,.6) for a in [q*.52 for q in range(12)])
    elif mode=="shut": s+=line("M 400 808 Q 500 830 602 802",11)+line("M 420 850 Q 500 872 580 848",5,K,.5)+line("M 392 792 q -10 16 2 32 M 610 786 q 12 16 0 34",7)
    else:
        M="M 340 740 Q 500 800 662 734 Q 668 900 500 936 Q 334 900 340 740 Z"; s+=f'<path d="{M}" fill="#22040f"/>'+clip("sm"+mode,M,line("M 336 748 Q 500 812 668 742",34,"#8f4a4e")+line("M 350 884 Q 500 950 652 880",38,"#7a3a44")+''.join(p(f"M {344+i*32} {760+30*math.sin((i+.5)/10*3.14):.0f} l 27 4 l {-6+3*(i%3)} {52+10*(i%2)} l -16 -4 Z","#e8d9a8",4)+p(f"M {352+i*30} {904+24*math.sin((i+.5)/10*3.14):.0f} l 24 0 l -6 {-44-8*(i%3)} l -12 0 Z","#d2be88",4) for i in range(10)))+line(M,9)
    s+=soft("M 250 300 Q 500 430 750 300 V 430 Q 500 520 250 430 Z","#140a24",.55)+hat(500,312,1.08)
    return s
def bone(x,y,r,L=120,w=22): return f'<g transform="translate({x} {y}) rotate({r})">'+p(f"M {-L/2} {-w/2} C {-L/2-34} {-w-14} {-L/2-40} 0 {-L/2-18} 0 C {-L/2-40} 4 {-L/2-30} {w+12} {-L/2} {w/2} L {L/2} {w/2} C {L/2+30} {w+12} {L/2+40} 4 {L/2+18} 0 C {L/2+40} 0 {L/2+34} {-w-14} {L/2} {-w/2} Z",BO,6)+soft(f"M {-L/2} 2 H {L/2} V {w/2} H {-L/2} Z","#8a7452",.7,4)+'</g>'
def skull(x,y,k): return f'<g transform="translate({x} {y}) scale({k})">'+p("M 0 -90 C 80 -90 104 -30 92 24 C 88 50 62 54 56 70 L 52 104 H -52 L -56 70 C -62 54 -88 50 -92 24 C -104 -30 -80 -90 0 -90 Z",BO,7)+soft("M 30 -90 C 90 -40 80 40 50 100 H 110 V -90 Z","#8a7452",.7)+e(-38,6,26,28,"#1a0d1c",5)+e(38,6,26,28,"#1a0d1c",5)+p("M 0 30 l -12 26 h 24 Z","#1a0d1c",4)+line("M -36 78 v 24 M -18 78 v 26 M 0 78 v 26 M 18 78 v 26 M 36 78 v 24",5)+'</g>'
def sack(x=0,y=0,k=1,n="a",out=True):  # 800x900, lumpy sack with bones out of the top
    B="M 300 260 C 200 330 90 470 80 640 C 70 800 190 870 400 872 C 620 870 730 800 716 640 C 704 470 600 330 500 260 Z"
    s=(bone(330,190,-68,190,30)+bone(470,170,-112,210,30)+bone(560,226,-150,150,26)+skull(392,176,.92) if out else "")
    s+=p(B,SA,10)+clip("sk"+n,B,soft("M 520 260 C 640 460 640 700 520 880 H 760 V 260 Z",SAS,.9)+''.join(line(f"M {90+i*42} 250 V 880",2.5,SAS,.35)+line(f"M 60 {270+i*42} H 740",2.5,"#d8b27a",.25) for i in range(16))+line("M 330 280 Q 240 480 260 700 M 470 280 Q 560 480 530 720 M 400 280 Q 390 420 410 560",8,SAS,.7)+''.join(soft(f"M {x0} {y0} q 60 -40 120 0 q -10 50 -60 54 q -50 -4 -60 -54 Z",SAS,.6) for x0,y0 in ((150,600),(330,700),(500,560)))+p("M 200 720 h 120 v 96 h -120 Z","#7a3a34",5)+line("M 196 716 l 16 -12 M 230 712 l 6 -16 M 270 712 l 6 -16 M 310 714 l 12 -12 M 200 822 l -8 14 M 250 822 l 0 14 M 300 822 l 8 14",5,"#e9dcb4"))
    s+=p("M 270 240 Q 400 320 530 240 L 546 300 Q 400 380 256 300 Z","#6a4424",8)+line("M 262 276 Q 400 350 540 272",8,"#d8b27a",.7)
    return f'<g transform="translate({x} {y}) scale({k})">{s}</g>'
def man(mode):  # 1100x2300: carries / holds the sack low / points; thin as a rake
    s=""
    if mode=="carry": s+=sack(560,330,.68,"c")
    for m in (-1,1):  # legs
        s+=limb(f"M {500+m*52} 1200 C {500+m*70} 1500 {500+m*46} 1700 {500+m*70} 1990",84,TR)+soft(f"M {500+m*70} 1220 C {500+m*92} 1500 {500+m*70} 1760 {500+m*92} 1980 L {500+m*60} 1980 Z",TRS,.8)+''.join(p(f"M {500+m*70-46+i*24} 1960 l 12 {60+20*(i%2)} l 14 -56 Z",TR,5) for i in range(4))+limb(f"M {500+m*70} 2030 V 2190",40,SK2)+p(f"M {500+m*40} 2170 Q {500+m*70} 2150 {500+m*104} 2176 L {500+m*170} 2250 Q {500+m*110} 2276 {500+m*36} 2256 Z",SK2,7)+line(f"M {500+m*120} 2256 l {m*12} -20 M {500+m*140} 2254 l {m*8} -16",5)
    B="M 420 560 C 330 580 300 640 330 760 C 356 900 372 1040 360 1240 L 400 1300 L 440 1250 L 500 1310 L 560 1250 L 604 1300 L 640 1236 C 628 1040 644 900 670 760 C 700 640 670 580 580 560 Z"
    far=limb("M 646 640 C 760 760 780 640 700 560",70,SH) if mode=="carry" else ""
    s+=p(B,SH,9)+clip("mb"+mode,B,soft("M 570 560 C 650 800 600 1040 590 1310 H 720 V 560 Z",SHS,.9)+line("M 500 590 V 1270 M 420 700 Q 460 860 430 1100 M 580 720 Q 548 880 576 1120",6,SHS,.7)+''.join(e(500,700+i*110,9,9,"#7a5a3a",4) for i in range(5))+''.join(line(f"M {370+q*0} {820+i*56} Q 430 {846+i*56} 470 {830+i*56}",5,SHS,.55) for i,q in enumerate(range(5)))+p("M 540 960 l 70 -10 l 8 84 l -74 6 Z","#8a4a3c",5))
    s+=p("M 336 1180 Q 500 1240 664 1180 L 660 1230 Q 500 1290 340 1230 Z","#7a1f26",7)
    def hnd(x,y,r,m,sp=.4): return f'<g transform="translate({x} {y}) rotate({r}) scale({m*1.25} 1.25)">'+''.join(finger([(q*17,20),(q*24,86),(q*27,150-abs(q)*8),(q*26,216-abs(q)*18)],25,15,SK2,"#6a5030",1.4,5) for q in (-1.5,-.5,.5,1.5))+finger([(28,0),(66,36),(80,90)],25,16,SK2,"#6a5030",1.2,5)+p("M -32 -30 Q -46 10 -36 48 Q 0 66 38 48 Q 46 10 30 -30 Z",SK2,6)+'</g>'
    if mode=="carry": s+=limb("M 354 640 C 250 860 240 1020 262 1190",70,SH)+hnd(264,1226,4,1)+far+line("M 560 800 Q 640 640 700 560 Q 760 500 830 520",26)+line("M 560 800 Q 640 640 700 560 Q 760 500 830 520",16,"#d8b27a")+"".join(finger([(668+i*4,520+i*24),(700+i*3,508+i*24),(738,522+i*24)],32,25,SK2,"#6a5030",.6,5) for i in range(4))+finger([(740,600),(716,560),(690,520)],30,22,SK2,"#6a5030",.6,5)
    elif mode=="low": s+=limb("M 354 640 C 250 860 240 1020 262 1190",70,SH)+hnd(264,1226,4,1)+limb("M 646 640 C 750 860 760 1020 738 1190",70,SH)+hnd(738,1226,-4,-1)
    else: s+=limb("M 354 640 C 250 860 240 1020 262 1190",70,SH)+hnd(264,1226,4,1)+limb("M 646 640 C 800 700 860 600 880 430",70,SH)+bone(886,330,-76,300,40)+limb("M 880 440 V 400",60,SK2)+"".join(finger([(846+i*2,322+i*27),(886+i*2,312+i*27),(928,330+i*26)],34,27,SK2,"#6a5030",.6,5) for i in range(4))+finger([(916,440),(890,420),(852,404)],32,23,SK2,"#6a5030",.6,5)
    s+=f'<g transform="translate(222 -40) scale(.556)">{face({"carry":"whistle","low":"shut","reach":"grin"}[mode])}</g>'
    return s
def legs(): return ""
def dogeyes(X,m,wide=1): return soft(f"M {X-46} 268 Q {X} 214 {X+46} 268 Q {X} 322 {X-46} 268 Z","#1a0a08",.8)+e(X,268,30*wide,30*wide,"#3a1c10",7)+e(X-9,257,9,9,"#fff")+line(f"M {X-m*38} 222 Q {X} 200 {X+m*36} 226",8,FS)
def dog(mode):  # Luna: sit / bark, 800x1100
    r=random.Random(4); B="M 280 420 C 200 560 170 800 190 1070 H 610 C 630 800 600 560 520 420 Z"
    s=limb("M 600 980 C 720 1000 760 900 740 800",50,FU)+p(B,FU,8)+clip("lb"+mode,B,soft("M 470 400 C 520 600 520 900 480 1080 H 680 V 400 Z",FS,.9)+soft("M 330 440 Q 400 700 370 1080 H 440 Q 460 700 470 440 Z",CR,.8)+fur([(x,y,(x-400)*.1,46) for x in range(210,620,50) for y in range(470,1060,60)],[FS,FL,"#6b3a20","#a8683a"],2,9))
    for m in (-1,1): s+=limb(f"M {400+m*84} 640 Q {400+m*100} 860 {400+m*92} 1010",84,FU)+p(f"M {400+m*92-62} 1010 Q {400+m*92} 960 {400+m*92+62} 1010 Q {400+m*92+76} 1070 {400+m*92} 1074 Q {400+m*92-76} 1070 {400+m*92-62} 1010 Z",CR,7)+line(f"M {400+m*92-20} 1036 v 32 M {400+m*92+20} 1036 v 32",5)
    s+=p("M 262 440 Q 400 520 540 440 L 548 490 Q 400 574 254 490 Z","#b3202e",7)+e(402,546,30,30,"#e8b84a",6)
    h=doghead("sleep",0,0,1).split('<path d="M 396 268')[0]; h=doghead("sleep",0,0,1)
    for m in (-1,1): h=h.replace(line(f"M {300+m*96} 268 Q {300+m*64} 292 {300+m*34} 272",9)+line(f"M {300+m*92} 236 Q {300+m*60} 220 {300+m*36} 238",7,FS,.7),dogeyes(300+m*66,m,1.12 if mode=="bark" else 1))
    if mode=="bark": h=h.replace(line("M 300 398 V 424 Q 262 452 228 428 M 300 424 Q 338 452 372 428",7),p("M 232 412 Q 300 396 368 412 Q 380 500 300 520 Q 220 500 232 412 Z","#3a0a10",8)+p("M 262 470 Q 300 446 338 470 Q 336 510 300 512 Q 264 510 262 470 Z","#d8606a",5)+''.join(p(f"M {x} 408 l 22 0 l -11 34 Z","#f6efdc",4) for x in (240,338))+''.join(p(f"M {x} 492 l 18 -4 l -8 -26 Z","#f6efdc",4) for x in (246,336)))
    return s+f'<g transform="translate(72 {-30 if mode=="sit" else -60}) scale(1.1)">{h}</g>'
def count():  # his hand laying a bone in the row, 1100x700
    return ''.join(bone(150+i*150,560+10*(i%2),-86+6*(i%3),190,30) for i in range(5))+limb("M 1130 60 Q 1000 180 860 250",130,SH)+f'<g transform="translate(850 262) rotate(58) scale(1.7)">'+''.join(finger([(q*17,20),(q*22,86),(q*18,150),(q*10,200-abs(q)*10)],27,16,SK2,"#6a5030",1.2,5) for q in (-1.5,-.5,.5,1.5))+p("M -34 -30 Q -46 10 -36 48 Q 0 66 38 48 Q 46 10 32 -30 Z",SK2,6)+'</g>'+bone(640,392,-20,220,32)
def me(mode,pose): return hero(mode,ME2,"bob",pose).replace("#c9ccd2","#e8c86a")
if __name__=="__main__":
    os.makedirs("public/silbon1",exist_ok=True); os.makedirs("out/silbon1",exist_ok=True)
    save("silbon1",{**{f"f_{m}":(1000,1300,0,face(m)) for m in ("whistle","shut","grin")},**{f"w_{m}":(1100,2300,-60,man(m)) for m in ("carry","low","reach")},"sack":(800,900,0,sack()),"count":(1100,700,0,count()),"l_sit":(800,1100,-40,dog("sit")),"l_bark":(800,1100,-40,dog("bark")),"l_sleep":(1100,680,0,lie("sleep")),**{f"y_{n}":(700,1200,-60,me(m,q)) for n,m,q in (("look","look","down"),("shock","shock","hands"),("scream","scream","face"),("side","side","hands"))}},1.3)
    from PIL import Image
    n=["f_whistle","f_shut","f_grin","w_carry","w_low","w_reach","sack","count","l_sit","l_bark","l_sleep","y_look","y_shock","y_scream","y_side"]; W=Image.new("RGB",(8*250,2*500),"#4a5a78")
    for i,k in enumerate(n): im=Image.open(f"public/silbon1/{k}.png"); im.thumbnail((245,490)); W.paste(im,(i%8*250,i//8*500),im)
    W.save("out/silbon1/cards.png")
