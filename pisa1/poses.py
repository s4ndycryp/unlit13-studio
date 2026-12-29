"""The Pisadeira (our own drawing from the old description: thin, short legs, wild hair, big hooked nose, red eyes, turned-up chin, green teeth, very long yellow nails), you and your sister in bed from above -> public/pisa1/*.png."""
import os
exec(open("dog1/poses.py").read().split("\nif __name__")[0])
DEFS=DEFS.replace('x="-200" y="-300" width="1200" height="2400"','x="-700" y="-700" width="2600" height="3400"')
PS,PD,PL="#9fa07a","#3f4a3e","#d6d6a4"; NAIL="#d8b83c"; DR,DRS,DRL="#6a3a5c","#2a1430","#a8648c"; HR="#c9c3bc"
def wild(cx,cy,rx,ry,a0,a1,n,L,seed,cs=("#8d8790","#c9c3bc","#5a5468","#e6e0d2")):
    r=random.Random(seed); s=""
    for i in range(n):
        a=a0+(a1-a0)*i/(n-1)+r.uniform(-.06,.06); x,y=cx+rx*math.cos(a),cy+ry*math.sin(a); l=L*r.uniform(.6,1.15); dx,dy=math.cos(a)*l,math.sin(a)*l*.7+l*.45
        q=f"M {x:.0f} {y:.0f} q {dx*.6+r.uniform(-40,40):.0f} {dy*.2-30:.0f} {dx:.0f} {dy:.0f}"; w=r.uniform(12,22); s+=line(q,w+7)+line(q,w,r.choice(cs))
    return s
def pface(mode,sh=1):  # 1000x1300
    s=wild(500,430,250,300,-3.5,.36,46,330,3)
    s+=limb(f"M 500 900 L 500 {1320 if sh else 1120}",130,PS)+soft(f"M 450 960 Q 500 1010 560 960 V {1320 if sh else 1150} H 450 Z",PD,.8)+("" if not sh else p("M 100 1320 Q 240 1160 430 1150 L 500 1220 L 570 1150 Q 760 1160 900 1320 Z",DR,8)+soft("M 600 1160 Q 780 1170 900 1320 H 560 Z",DRS,.8))
    F="M 500 150 C 690 150 770 300 750 460 C 742 600 690 700 650 800 C 640 890 640 960 560 1010 C 530 1030 470 1030 440 1010 C 360 960 360 890 350 800 C 310 700 258 600 250 460 C 230 300 310 150 500 150 Z"
    s+=f'<path d="{F}" fill="{PS}" filter="url(#vf)"/>'+clip("pf"+mode,F,soft("M 630 150 C 730 460 690 800 520 1040 H 800 V 150 Z",PD,.85)+soft("M 262 520 Q 380 600 372 800 L 300 860 Z",PD,.8)+soft("M 738 520 Q 624 600 632 800 L 700 860 Z",PD,.9)+soft("M 300 260 Q 400 170 520 180 Q 420 220 350 330 Z",PL,.6)+''.join(line(f"M {330+i*8} {250+i*32} Q 500 {220+i*34} {670-i*8} {256+i*32}",6,PD,.65) for i in range(4))+''.join(e(x,y,r1,r1*.8,"#5a5a3e",3) for x,y,r1 in ((340,640,12),(690,560,10),(610,930,15),(376,420,9))))+line(F,9)
    for m in (-1,1):
        X=500+m*122; s+=f'<ellipse cx="{X}" cy="470" rx="104" ry="92" fill="#1a0a18" opacity=".95" filter="url(#bl9)"/>'+e(X,470,74,68,"#f6e6b0",8)+''.join(line(f"M {X+math.cos(a)*70:.0f} {470+math.sin(a)*64:.0f} Q {X+math.cos(a+.2)*54:.0f} {470+math.sin(a+.2)*48:.0f} {X+math.cos(a)*42:.0f} {470+math.sin(a)*38:.0f}",3.5,"#c2301e",.9) for a in [q*.48 for q in range(13)])+e(X,472,36,36,"#e0261a",5)+e(X,472,25,25,"#ff7a1c")+e(X,472,11,17,"#0c0306")+e(X-13,457,9,9,"#fff")
        s+=p(f"M {X-m*84} 414 Q {X} 372 {X+m*92} 366 L {X+m*96} 392 Q {X+m*10} 404 {X-m*80} 446 Z","#8d8790",6)+line(f"M {X-74} 556 Q {X} 594 {X+72} 552 M {X-54} 582 Q {X} 612 {X+52} 578",5,K,.5)
    N="M 462 430 C 440 540 400 600 392 660 C 388 720 440 744 470 724 C 480 772 500 800 512 800 C 526 780 530 750 534 724 C 566 744 614 716 608 660 C 600 600 560 540 540 430 Z"  # beak of a nose
    s+=p(N,PS,8)+clip("pn"+mode,N,soft("M 520 430 C 560 560 580 640 520 800 H 640 V 430 Z",PD,.85)+soft("M 470 440 Q 450 590 480 690 Q 500 600 496 440 Z",PL,.75))+line(N,7)+e(438,712,19,12,"#160810")+e(568,710,19,12,"#160810")+''.join(line(f"M {x} 716 q {d} 26 {d*1.6} 48",4,"#2a2430") for x,d in ((428,-8),(438,-1),(448,5),(558,-5),(568,1),(578,8)))
    if mode=="laugh": M="M 330 780 Q 500 850 670 776 Q 690 960 560 996 Q 500 1010 440 996 Q 310 960 330 780 Z"; k=1
    else: M="M 366 836 Q 500 872 636 832 Q 640 900 560 922 Q 500 934 440 922 Q 360 900 366 836 Z"; k=.45
    s+=f'<path d="{M}" fill="#1c0410"/>'+clip("pm"+mode,M,(p("M 420 1000 Q 500 880 590 1000 Z","#8a3550",5) if k==1 else "")+line("M 326 "+("786 Q 500 862 676 782" if k==1 else "840 Q 500 878 646 836"),30,"#6a3a4a")+''.join(p(f"M {336+i*33+(0 if k==1 else 14)} {(796 if k==1 else 846)+30*k*math.sin((i+.5)/10*3.14):.0f} l 29 2 l {-9+5*(i%3)} {(64+22*(i%2))*k:.0f} l -11 -3 Z",["#a9b85c","#8f9e48","#c3c878"][i%3],4) for i in range(10))+''.join(p(f"M {372+i*32} {992 if k==1 else 930} l 26 0 l -8 {-(54+16*(i%2))*k:.0f} l -10 0 Z",["#8f9e48","#a9b85c"][i%2],4) for i in range(8)))+line(M,9)
    s+=p("M 430 1000 Q 440 950 500 950 Q 566 950 574 1004 Q 566 1050 500 1046 Q 440 1050 430 1000 Z",PS,8)+soft("M 520 956 Q 570 980 560 1040 H 600 V 950 Z",PD,.7)+''.join(line(f"M {x} 1040 q {d} 18 {d*2} 30",4,"#5a5468") for x,d in ((470,-4),(490,-1),(512,3),(530,6)))
    return s+wild(500,240,190,80,-3.0,-.15,17,200,9)
def claw(x,y,rot,k=1,flip=1,sp=1):  # long dry hand, enormous dirty nails; wrist at x,y, fingers along rot (0 = down)
    g=''.join(finger([(q*17,30),(q*25*sp,110),(q*30*sp,190-abs(q)*8),(q*33*sp,260-abs(q)*20)],27,15,PS,NAIL,3.4,5) for q in (-1.5,-.5,.5,1.5))+finger([(28,0),(74,46),(90,108)],27,17,PS,NAIL,3,5)
    return f'<g transform="translate({x} {y}) rotate({rot}) scale({flip*k} {k})">{g}'+p("M -28 -34 Q -44 10 -38 56 Q 0 78 40 56 Q 46 10 26 -34 Z",PS,6)+''.join(line(f"M {q*9} -10 Q {q*14} 24 {q*17} 48",3,PD,.6) for q in (-1.5,-.5,.5,1.5))+'</g>'
def foot(x,y,m): return p(f"M {x-m*30} {y-60} Q {x-m*60} {y} {x-m*50} {y+44} H {x+m*120} Q {x+m*130} {y+10} {x+m*30} {y-60} Z",PS,7)+''.join(e(x+m*(30+q*24),y+40,14,13,PS,4)+p(f"M {x+m*(26+q*24)} {y+38} q {m*16} -4 {m*30} 18 q {-m*20} 2 {-m*30} -6 Z",NAIL,3) for q in range(4))
def rag(P,n,w=9): return p(P,DR,9)+clip("rg"+n,P,soft("M 620 500 C 660 800 640 1100 600 1500 H 900 V 500 Z",DRS,.9)+''.join(line(f"M {400+i*34} 640 Q {380+i*40+(i%3)*10} 900 {370+i*42} 1400",7,DRS if i%2 else DRL,.55) for i in range(8))+p("M 540 1000 l 80 -8 l 6 90 l -84 6 Z","#8a5a4a",5))+line(P,w)
def head_(mode,x,y,k): return f'<g transform="translate({x} {y}) scale({k})">{pface(mode,0)}</g>'
def pbody(mode):
    if mode=="stand":  # 1100x1700: on top of you, arms hanging to her feet
        s=''.join(limb(f"M {550+m*70} 1180 Q {550+m*92} 1330 {550+m*76} 1500",62,PS)+foot(550+m*76,1560,m) for m in (-1,1))
        s+=''.join(limb(f"M {550+m*150} 660 C {550+m*330} 860 {550+m*330} 1000 {550+m*280} 1160",54,PS)+claw(550+m*276,1180,-m*6,1.15,m) for m in (-1,1))
        s+=rag("M 440 580 C 370 600 350 680 380 820 C 400 960 360 1120 330 1290 L 390 1260 L 430 1330 L 490 1270 L 550 1340 L 610 1270 L 680 1330 L 716 1260 L 772 1290 C 740 1120 700 960 720 820 C 750 680 730 600 660 580 Z","s")
        return s+head_("laugh",230,-20,.64)
    # crouch: 1200x1250, knees up by her ears
    s=''.join(claw(600+m*330,900,-m*10,1.1,m) for m in (-1,1))
    s+=rag("M 480 520 C 380 560 340 700 360 900 C 380 1010 450 1080 600 1090 C 750 1080 820 1010 840 900 C 860 700 820 560 720 520 Z","c")
    for m in (-1,1): s+=limb(f"M {600+m*120} 1010 Q {600+m*210} 840 {600+m*290} 640",70,PS)+limb(f"M {600+m*290} 640 Q {600+m*250} 860 {600+m*170} 1080",62,PS)+e(600+m*290,640,46,42,PS,6)+foot(600+m*170,1140,m)
    for m in (-1,1): s+=limb(f"M {600+m*150} 580 C {600+m*330} 500 {600+m*400} 700 {600+m*330} 890",50,PS)
    return s+head_("laugh" if mode=="crouchL" else "still",270,-10,.66)
ME2=dict(skin="#b87a56",shade="#6e3c34",hair="#1c1218",hairlight="#5a3a3a",iris="#5a3418",lip="#9a4a44",coat="#e0a63c",coatS="#8a5418",coatL="#f6d488",hand="#b87a56",legs="#3a4a78",shoe="#8a5a30")
SIS=dict(ME2,hair="#3a1c14",hairlight="#8a4a2c",coat="#3c9aa0",coatS="#1c4a58")
def bed(mode,c,q1,q2,q3,seed,arms=1):  # 900x1600, from above: pillow, face, quilt
    r=random.Random(seed); s=p("M 60 40 H 840 Q 870 40 870 80 V 1560 Q 870 1590 840 1590 H 60 Q 30 1590 30 1560 V 80 Q 30 40 60 40 Z","#e6dcc8",9)+p("M 20 10 H 880 V 90 H 20 Z","#6a3c22",9)+line("M 40 34 H 860 M 40 62 H 850",4,"#a8683a",.6)
    P="M 150 130 Q 450 90 750 130 Q 800 300 750 470 Q 450 510 150 470 Q 100 300 150 130 Z"; s+=p(P,"#f6f0e2",8)+clip(f"pl{seed}{mode}",P,soft("M 560 100 Q 700 300 560 520 H 820 V 100 Z","#a89aa8",.7)+soft("M 300 180 Q 450 130 600 180 Q 660 330 600 440 Q 450 480 300 440 Q 240 330 300 180 Z","#8a7a96",.6)+line("M 180 160 q 40 60 20 110 M 720 170 q -40 60 -14 120 M 200 440 q 50 -30 40 -70",5,"#8a7a96",.7))
    bk,fr=hair(c,"bob"); s+=f'<g transform="translate(30 126) scale(1.2)">{bk}{head(mode,c)}{fr}</g>'
    s+=p("M 262 640 C 280 540 360 500 450 500 C 540 500 620 540 638 640 L 660 760 H 240 Z",c["coat"],8)+line("M 400 506 Q 450 560 500 506",7)
    Q="M 40 640 Q 240 590 450 640 Q 660 590 860 640 L 866 1590 H 34 Z"; col=[q1,q2,q3]
    s+=p(Q,q1,9)+clip(f"qu{seed}{mode}",Q,''.join(p(f"M {30+i*106} {640+j*106} h 106 v 106 h -106 Z",col[(i*2+j)%3],3)+p(f"M {83+i*106} {656+j*106} l 36 37 l -36 37 l -36 -37 Z",col[(i*2+j+1)%3],2) for i in range(8) for j in range(9))+soft("M 330 700 Q 300 1100 320 1590 H 400 Q 380 1100 420 700 Z","#1a0c26",.35)+soft("M 600 660 Q 680 1100 640 1600 H 880 V 660 Z","#1a0c26",.5)+soft("M 420 760 Q 460 1100 450 1590 H 520 Q 540 1100 520 760 Z","#fff0cf",.22))+p("M 40 640 Q 240 590 450 640 Q 660 590 860 640 L 862 712 Q 660 660 450 710 Q 240 660 38 712 Z","#f6f0e2",8)
    if arms:
        for m in (-1,1): s+=limb(f"M {450+m*180} 640 Q {450+m*300} 760 {450+m*286} 930",74,c["coat"])+f'<g transform="translate({450+m*284} 962) scale(1.5)">{hand(0,0,m*4,c["skin"],-m,.35,True)}</g>'
    return s
def plate(x,y,k,food): return f'<g transform="translate({x} {y}) scale({k})">'+e(0,0,190,176,"#f4efe2",8)+e(0,0,146,134,"#fffaf0",4)+(soft("M -110 -20 Q -60 -110 30 -100 Q 110 -80 100 10 Q 60 90 -30 90 Q -120 60 -110 -20 Z","#3a1c1c",1,4)+''.join(e(random.Random(i).uniform(-80,70),random.Random(i+50).uniform(-70,60),17,13,["#4a2024","#6a2c2a","#2c1218"][i%3],4) for i in range(26))+p("M 20 -80 Q 100 -70 104 0 Q 60 30 30 -10 Z","#f6f0e2",5) if food else soft("M -120 -30 Q -90 -120 10 -112 Q 60 -100 30 -76 Q -50 -80 -84 -20 Q -110 10 -120 -30 Z","#7a3424",.8,4)+soft("M 60 70 Q 100 60 112 14 Q 122 50 90 90 Q 60 100 60 70 Z","#7a3424",.8,4)+''.join(e(random.Random(i).uniform(-20,95),random.Random(i+50).uniform(-60,95),random.Random(i+9).uniform(4,9),6,"#8a5a30",2.5) for i in range(11)))+'</g>'
def table():  # 1100x900 from above: two empty plates and a pot, all yours
    s=p("M 20 20 H 1080 V 880 H 20 Z","#b0522c",9)+clip("tb","M 20 20 H 1080 V 880 H 20 Z",''.join(p(f"M {20+i*106} {20+j*108} h 106 v 108 h -106 Z",("#e8b84a","#d8483a","#f6e6c0")[(i+j)%3],2) for i in range(10) for j in range(8)))
    s+=plate(330,420,1.15,0)+plate(770,520,1.15,0)+e(560,170,150,120,"#2a2430",9)+e(560,166,122,94,"#4a2024",6)+line("M 520 160 Q 640 60 800 40",26)+line("M 520 160 Q 640 60 800 40",14,"#c9ccd2")
    for x,y,a in ((330,420,20),(770,520,-16)): s+=f'<g transform="translate({x} {y}) rotate({a})">'+line("M 40 -20 L 190 210",22)+line("M 40 -20 L 190 210",12,"#d6d9de")+e(26,-40,30,44,"#d6d9de",6)+'</g>'
    return s
def me(mode,pose): return hero(mode,ME2,"bob",pose)
if __name__=="__main__":
    you=("#d8483a","#f0c04a","#2f6a9a"); sis=("#3c9a70","#f6e6c0","#c04a7a")
    save("pisa1",{**{f"f_{m}":(1000,1300,-100,pface(m)) for m in ("still","laugh")},"p_stand":(1100,1700,-140,pbody("stand")),"p_crouch":(1200,1250,-140,pbody("crouch")),"p_crouchL":(1200,1250,-140,pbody("crouchL")),"claw":(700,1500,0,limb("M 350 -40 Q 330 500 350 900",96,PS)+claw(350,930,0,1.5,1,.8)),
     "b_sleep":(900,1600,0,bed("blink",ME2,*you,1)),"b_shock":(900,1600,0,bed("shock",ME2,*you,1)),"b_side":(900,1600,0,bed("sideS" if False else "side",ME2,*you,1)),"s_sleep":(900,1600,0,bed("blink",SIS,*sis,2,0)),"table":(1100,900,0,table()),"y_look":(700,1200,-60,me("look","down")),"y_up":(700,1200,-60,me("calm","hands"))},1.3)
    from PIL import Image
    n=["f_still","f_laugh","p_stand","p_crouch","p_crouchL","claw","b_sleep","b_shock","b_side","s_sleep","table","y_up"]; W=Image.new("RGB",(6*330,2*560),"#4a5a78")
    for i,k in enumerate(n): im=Image.open(f"public/pisa1/{k}.png"); im.thumbnail((325,550)); W.paste(im,(i%6*330,i//6*560),im)
    W.save("out/pisa1/cards.png")
