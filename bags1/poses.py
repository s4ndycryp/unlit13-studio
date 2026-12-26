"""The thing at the bottom of the bag, its long arm, your friends, your hands, torch and feet -> public/bags1/*.png, painted kit."""
exec(open("kit/draw.py").read())
import random
PALE,PS="#c9cdb8","#5d6a5c"; SK="#d3a184"; PJ,PJS="#e8edf2","#5b86c4"; HA="#17131c"
def strands(P,n,seed,c=HA,w=(5,12)):
    r=random.Random(seed); s=""
    for (x,y,dx,L) in P:
        for _ in range(n): X=x+r.uniform(-26,26); s+=line(f"M {X:.0f} {y+r.uniform(-14,14):.0f} C {X+dx*.4+r.uniform(-18,18):.0f} {y+L*.35:.0f} {X+dx*.9+r.uniform(-26,26):.0f} {y+L*.7:.0f} {X+dx+r.uniform(-16,16):.0f} {y+L*r.uniform(.8,1.05):.0f}",r.uniform(*w),r.choice([c,c,"#2b2433"]),1)
    return s
def face(mode):  # 900x1100: a long pale face squeezed into the end of the bag, wet black hair, far too wide a grin
    s=p("M 450 60 C 180 60 110 330 130 640 C 140 860 90 1000 60 1100 H 840 C 810 1000 760 860 770 640 C 790 330 720 60 450 60 Z",HA,8)
    F="M 450 150 C 620 150 690 300 680 480 C 674 640 660 800 590 900 C 540 970 360 970 310 900 C 240 800 226 640 220 480 C 210 300 280 150 450 150 Z"
    f=soft("M 560 140 C 640 420 640 700 520 980 H 760 V 140 Z",PS,.9)+soft("M 230 560 Q 330 640 330 860 L 200 900 Z",PS,.8)+soft("M 670 560 Q 575 640 580 860 L 720 900 Z",PS,.9)+soft("M 220 160 H 680 V 300 Q 450 200 220 300 Z","#2a2438",.6)
    s+=f'<path d="{F}" fill="{PALE}" filter="url(#vf)"/>'+clip("ff"+mode,F,f)+line(F,8)
    for m in (-1,1):
        X=450+m*112; s+=f'<ellipse cx="{X}" cy="440" rx="104" ry="112" fill="#2a2030" opacity=".85" filter="url(#bl9)"/>'
        s+=e(X,440,76,82,"#f4f0e4",7)+clip(f"fe{m}{mode}",f"M {X-76} 440 a 76 82 0 1 0 152 0 a 76 82 0 1 0 -152 0 Z",soft(f"M {X-90} 340 H {X+90} V 400 Q {X} 372 {X-90} 400 Z","#3a2c4c",.7)+''.join(line(f"M {X+k*78} {440+q} q {-k*20} {q*.2} {-k*38} {-q*.3}",3,"#b8322e",.75) for k in (-1,1) for q in (-34,-8,20,40)))
        s+=e(X-m*6,446,17,17,"#08060a")+e(X-m*6-6,438,5,5,"#fff")
        s+=line(f"M {X-m*84} 344 Q {X} 322 {X+m*84} 372",6,K,.5)+line(f"M {X-80} 540 Q {X} 566 {X+80} 536 M {X-60} 562 Q {X} 584 {X+60} 560",5,K,.4)
    s+=soft("M 430 420 L 486 610 L 420 616 Z",PS,1)+line("M 418 604 Q 432 626 448 612 Q 466 628 484 602",7)+e(432,606,8,6,"#0a0608")+e(470,606,8,6,"#0a0608")
    if mode=="shut": s+=line("M 330 760 Q 450 800 570 752 M 316 742 q -8 10 -4 24 M 586 734 q 8 12 2 26",9)
    elif mode=="grin": s+=teeth(450,722,850,196,15)
    else: s+=teeth(450,690,930,204,14)
    s+=strands([(300,130,-150,900),(230,220,-90,820),(600,130,150,900),(670,220,90,820),(400,110,-150,420),(500,110,170,400)],7,5)+strands([(450,120,-60,360),(480,120,70,330)],2,8,w=(3,6))
    return s
def claw(mode="spread"):  # 700x1900: a hand far too long, on an arm far too long
    a=limb("M 350 640 C 380 1000 300 1400 350 2000",112,PALE)+soft("M 380 700 C 410 1000 340 1400 392 1900 H 420 C 380 1400 450 1000 410 700 Z",PS,.8)+line("M 300 820 q 40 26 90 6 M 296 1180 q 30 20 84 6 M 330 900 Q 340 1100 316 1300",4,K,.4)
    A=[(-150,.94),(-52,1.08),(54,1.05),(148,.9)]; g=""
    for i,(q,L) in enumerate(A): g+=finger([(290+i*42,520),(300+i*34+q*.45,520-150*L),(310+i*28+q*.95,520-300*L),(320+i*22+q*(1.3 if mode=="spread" else .7),520-(440 if mode=="spread" else 400)*L)],42,20,PALE,"#4a4436",1.3,6)
    g+=finger([(420,600),(530,520),(590,410),(600,300)],46,22,PALE,"#4a4436",1.2,6)
    return a+g+p("M 262 500 Q 350 462 440 510 Q 470 610 420 700 Q 350 730 286 700 Q 232 600 262 500 Z",PALE,7)+line("M 306 520 Q 300 580 318 640 M 350 512 V 640 M 394 520 Q 398 580 384 640",5,PS,.8)
def zhand():  # 900x1000: pinching a zip pull, arm from the lower right
    s=limb("M 560 420 C 700 560 740 900 760 1900",104,PALE)+soft("M 640 480 C 760 640 800 1000 806 1900 L 770 1900 C 740 1000 700 620 600 500 Z",PS,.8)
    s+=p("M 236 560 L 300 560 L 312 740 Q 268 770 224 740 Z","#d8dde4",7)+e(268,706,16,18,"#3a4048",5)+e(268,560,40,26,"#aab2bd",7)
    s+=''.join(finger([(520+i*14,360+i*46),(430+i*22,330+i*52),(350+i*34,400+i*46),(320+i*46,520+i*34)],44,22,PALE,"#4a4436",1.2,6) for i in (3,2,1,0))+finger([(500,500),(400,560),(320,620)],50,26,PALE,"#4a4436",1,6)
    return s+p("M 470 330 Q 600 300 650 420 Q 690 540 620 600 Q 520 620 480 540 Q 440 440 470 330 Z",PALE,7)+line("M 506 372 Q 560 400 600 460 M 496 430 Q 540 460 566 510",5,PS,.8)
def pj(x,y,r,h,w=1): return f'<g transform="translate({x} {y}) rotate({r}) scale({w} 1)">'+p("M -62 40 Q -84 300 -100 800 H 100 Q 84 300 62 40 Q 0 16 -62 40 Z",PJ,7)+''.join(line(f"M {q} 60 Q {q*1.35} 380 {q*1.6} 800",11,PJS,.8) for q in (-42,-14,14,42))+soft("M 14 60 Q 34 300 50 780 H 90 Q 66 300 46 60 Z","#2a3458",.6)+p("M -64 32 Q 0 6 64 32 L 66 86 Q 0 66 -66 86 Z",PJS,6)+h+'</g>'
def torch():  # 800x1100
    H=''.join(finger([(290+0*i,560+i*50),(360,540+i*50),(440,552+i*50),(470,590+i*46)],50,42,SK,None,0,6) for i in range(4))
    t=p("M 330 300 L 300 180 Q 390 140 480 180 L 450 300 Z","#c8322c",8)+e(390,178,92,34,"#fff6cf",8)+p("M 336 300 H 444 L 440 820 Q 390 840 340 820 Z","#c8322c",8)+line("M 352 330 V 800",9,"#ff9a88",.7)+p("M 366 380 h 48 v 70 h -48 Z","#23222c",5)
    return pj(330,760,-14,"")+p("M 262 540 Q 230 660 270 770 Q 330 800 400 780 L 400 540 Z",SK,7)+t+H+finger([(300,560),(330,480),(372,430)],52,40,SK,None,0,6)
def hold():  # both your hands gripping the edge of the bag, 900x1000
    H=lambda x,m: f'<g transform="translate({x} 0) scale({m} 1)">'+''.join(finger([(-90+i*52,430),(-96+i*52,340),(-92+i*50,300),(-88+i*48,390)],50,44,SK,None,0,6) for i in range(4))+p("M -122 420 Q -20 380 116 420 Q 126 540 70 620 H -80 Q -130 540 -122 420 Z",SK,7)+finger([(100,520),(130,430),(96,370)],50,40,SK,None,0,6)+''.join(line(f"M {-90+i*52} 424 q 4 16 0 30",4,K,.4) for i in range(4))+'</g>'
    B="M -240 480 Q 450 400 1140 480 L 1160 1040 H -260 Z"
    return '<g transform="translate(200 0)">'+pj(220,580,8,"",1.1)+pj(680,580,-8,"",1.1)+p(B,"#a8322f",9)+clip("hb",B,''.join(soft(f"M {x} 400 Q {x+30} 700 {x} 1040 H {x+44} Q {x+70} 700 {x+44} 400 Z","#3a0a14",.7) for x in range(-230,1140,150)))+line("M -240 496 Q 450 416 1140 496",16,"#f0b9a0")+line("M -240 510 Q 450 430 1140 510",4)+H(240,1)+H(660,-1)+'</g>'
def legs(mode):  # 1000x1100, seen from your chest: knees near, socks far
    s=""
    for m in (-1,1):
        s+=p(f"M {500+m*60} 1100 C {500+m*40} 900 {500+m*60} 700 {500+m*84} 520 L {500+m*200} 520 C {500+m*250} 700 {500+m*330} 900 {500+m*380} 1100 Z",PJ,8)+''.join(line(f"M {500+m*(100+q*66)} 1100 C {500+m*(90+q*52)} 900 {500+m*(94+q*34)} 700 {500+m*(100+q*26)} 530",12,PJS,.8) for q in range(5))
        s+=soft(f"M {500+m*60} 1100 C {500+m*40} 900 {500+m*60} 700 {500+m*84} 520 L {500+m*120} 520 Q {500+m*110} 800 {500+m*150} 1100 Z","#2a3458",.7)
        c=500+m*142; F=f"M {c-m*58} 545 C {c-m*66} 460 {c-m*92} 380 {c-m*84} 300 C {c-m*76} 226 {c+m*30} 196 {c+m*88} 262 C {c+m*124} 310 {c+m*78} 440 {c+m*60} 545 Z"
        s+=p(F,"#4fa79a",8)+clip(f"sk{m}",F,''.join(line(f"M {c-130} {y} Q {c} {y+26} {c+130} {y}",17,"#f3ead2") for y in (400,452,504))+soft(f"M {c+m*20} 200 Q {c+m*60} 400 {c+m*20} 560 H {c+m*140} V 200 Z","#123a44",.7))
        s+=line(f"M {c-m*80} 322 Q {c} 350 {c+m*98} 312",6)+''.join(line(f"M {c-m*(46-q*34)} {262-abs(q-1)*6} q 4 22 0 34",4,K,.5) for q in range(4))
    if mode=="grab": s+=limb("M 716 480 C 800 520 900 420 1080 330",64,PALE)+p("M 690 404 Q 740 384 770 430 L 768 540 Q 730 570 690 548 Z",PALE,6)+''.join(finger([(726,424+i*34),(676,390+i*34),(606,396+i*34),(558,440+i*32)],38,20,PALE,"#4a4436",1.2,6) for i in range(4))
    return s
FR=dict(skin="#dba98a",shade="#9b6a5c",hair="#2a2630",hairlight="#6a5f86",iris="#4f8f6a",lip="#b0605a",coat="#d96a8a",coatS="#8f3a5c",coatL="#f29ab2",hand="#dba98a",legs="#334",shoe="#333")
def lying(mode):  # 1100x700: a friend's head sideways on the pillow
    b,f=hair(FR,"bob"); h=head("calm" if mode=="shock" else mode,FR)
    if mode=="shock": h+=''.join(f'<g transform="translate({x} 143) scale(1.25) translate({-x} -143)">{eye(x,143,"shock",FR["iris"],K,6,m)}</g>' for x,m in ((308,1),(392,-1)))
    if mode=="blink": h+=e(352,250,20,15,"#3a0c14",5)
    s=p("M 60 420 Q 40 250 160 220 Q 520 170 800 240 Q 900 300 860 470 Q 840 600 700 620 Q 300 660 120 600 Q 50 560 60 420 Z","#e7e3f0",8)+soft("M 200 520 Q 480 620 820 500 L 800 640 H 160 Z","#6a628a",.7)
    s+=f'<g transform="translate(480 330) rotate(-74) scale(1.12) translate(-350 -130)">{b}{h}{f}</g>'
    return s+p("M 640 200 Q 720 260 716 400 Q 716 560 660 700 H 1100 V 140 Q 860 120 640 200 Z","#e0a02e",9)+''.join(line(f"M {760+i*110} {166-i*6} Q {800+i*110} 420 {750+i*110} 700",7,"#8a5a12",.7) for i in range(3))+line("M 672 212 Q 748 270 744 410 Q 742 560 690 700",9,"#fff0b8",.6)
def sit():  # 700x900: your best friend from behind, sitting up
    r=random.Random(2); C="M 350 330 C 180 340 120 480 110 900 H 590 C 580 480 520 340 350 330 Z"
    s=p(C,"#d96a8a",8)+clip("sc",C,''.join(e(140+(i%6)*88+(i//6%2)*44,420+(i//6)*84,15,15,"#ffe0ea") for i in range(36))+soft("M 420 320 C 540 500 540 700 500 900 H 640 V 320 Z","#5a2444",.8))
    H="M 350 60 C 480 60 520 170 500 280 C 496 360 440 400 350 400 C 260 400 204 360 200 280 C 180 170 220 60 350 60 Z"
    s+=p(H,"#6b3a22",8)+clip("sh",H,soft("M 420 60 C 500 200 480 320 420 410 H 540 V 60 Z","#2e1610",.9)+''.join(line(f"M {350+(i-6)*5} 70 Q {350+(i-6)*30} 200 {350+(i-6)*24} 410",5,["#3a1c12","#a8653a"][i%2],.7) for i in range(13)))
    return s+''.join(line(f"M {350+q*150:.0f} {150+abs(q)*70:.0f} q {q*30+r.uniform(-20,20):.0f} -40 {q*60+r.uniform(-30,30):.0f} {-90+abs(q)*70+r.uniform(-20,20):.0f}",7,["#6b3a22","#3a1c12"][i%2]) for i,q in enumerate([k/9-1 for k in range(19)]))
if __name__=="__main__":
    save("bags1",{**{f"f_{m}":(900,1100,0,face(m)) for m in ("shut","grin","open")},"claw":(700,1900,0,claw()),"clawg":(700,1900,0,claw("grip")),"zhand":(900,1700,0,zhand()),"y_torch":(800,1100,0,torch()),"y_hold":(1300,1000,0,hold()),"legs":(1000,1100,0,legs("")),"legs_grab":(1000,1100,0,legs("grab")),"l_blink":(990,700,0,lying("blink")),"l_shock":(990,700,0,lying("shock")),"sit":(700,900,0,sit())},1.3)
    from PIL import Image
    n=["f_shut","f_grin","f_open","claw","clawg","zhand","y_torch","y_hold","legs","legs_grab","l_blink","l_shock","sit"]; W=Image.new("RGB",(7*330,2*440),"#4a5a78")
    for i,k in enumerate(n): im=Image.open(f"public/bags1/{k}.png"); im.thumbnail((320,430)); W.paste(im,(i%7*330,i//7*440),im)
    W.save("out/bags1_cards.png")
