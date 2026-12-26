"""Mummy (old nanny under the bed), the baby monitor with its little screen, its box, your hands -> public/baby1/*.png, painted kit."""
exec(open("bags1/poses.py").read().split("\nif __name__")[0])
SKN,SKS="#efe3d6","#8a6f7c"; LACE="#f3eadb"; HR="#a9a3ad"
def mum(mode):  # 900x1100: a porcelain nanny face in a lace bonnet, rosy cheeks, cracks, rows of baby teeth
    s=''.join(e(450+400*math.cos(a),470+410*math.sin(a),74,74,LACE,6) for a in [math.pi*(.93+k*.095) for k in range(13)])
    s+=p("M 450 90 C 160 90 70 330 96 620 C 104 760 150 860 210 930 L 690 930 C 750 860 796 760 804 620 C 830 330 740 90 450 90 Z",LACE,8)+''.join(line(f"M 450 100 Q {450+q*300} 260 {450+q*380} 640",5,"#b7a58f",.6) for q in (-1,-.8,-.55,.55,.8,1))
    for k in range(11): a=math.pi*(1.02+k*.096); s+=e(450+285*math.cos(a),500+300*math.sin(a),50,46,HR,6)+line(f"M {450+285*math.cos(a)-22:.0f} {500+300*math.sin(a):.0f} q 20 -26 40 0 q -8 20 -24 10",4,K,.5)
    F="M 450 220 C 630 220 716 350 706 540 C 700 740 610 900 450 910 C 290 900 200 740 194 540 C 184 350 270 220 450 220 Z"
    s+=f'<path d="{F}" fill="{SKN}" filter="url(#vf)"/>'+clip("mf"+mode,F,soft("M 590 200 C 680 440 650 760 490 920 H 760 V 200 Z",SKS,.75)+soft("M 180 220 H 720 V 330 Q 450 250 180 330 Z","#4a3a56",.6)+e(292,640,66,54,"#e0525e",0,'opacity=".6" filter="url(#bl9)"')+e(610,640,66,54,"#c43f52",0,'opacity=".6" filter="url(#bl9)"'))+line(F,8)
    for m in (-1,1):
        X=450+m*118; s+=f'<ellipse cx="{X}" cy="500" rx="98" ry="92" fill="#5a3a58" opacity=".7" filter="url(#bl9)"/>'+e(X,500,70,64,"#fbf7ee",7)+e(X-m*4,506,34,34,"#5fa6c9",5)+e(X-m*4,506,15,15,"#07060a")+e(X-m*4-10,494,8,8,"#fff")
        s+=''.join(line(f"M {X+k*30} {438+abs(k)*9} l {k*9} {-28+abs(k)*5}",6) for k in (-2,-1,0,1,2))+line(f"M {X-m*78} 384 Q {X} 348 {X+m*80} 404",9,"#6a5f70")
    s+=line("M 432 590 Q 424 640 440 648 Q 452 658 470 644",7,"#8a5a60")
    s+=line("M 640 290 l -34 46 l 20 30 l -40 44 M 606 336 l -36 6 M 250 760 l 40 -30 l 6 -40 l 30 -16 M 290 730 l -36 -20",5,"#3a2a38",.9)
    if mode=="shut": s+=p("M 340 748 Q 400 730 450 746 Q 500 730 560 748 Q 500 800 450 800 Q 400 800 340 748 Z","#c81f34",6)+line("M 326 744 Q 450 776 574 744",6)
    else:
        d=0 if mode=="grin" else 60; M=f"M 262 700 Q 450 760 638 700 Q 640 {800+d} 450 {862+d*.6} Q 260 {800+d} 262 700 Z"; n=13
        s+=p(M,"#2a040c",18,"#c81f34")+clip("mm"+mode,M,''.join(f'<rect x="{262+i*29}" y="{704+34*math.sin((i+.5)/n*3.14):.0f}" width="27" height="{38+8*math.sin((i+.5)/n*3.14):.0f}" rx="9" fill="#f6f0dc" stroke="{K}" stroke-width="3"/>'+f'<rect x="{262+i*29}" y="{772+d*.75+52*math.sin((i+.5)/n*3.14):.0f}" width="27" height="38" rx="9" fill="#e6dcc0" stroke="{K}" stroke-width="3"/>' for i in range(n)))+line(M,5)
    return '<g transform="translate(36 40) scale(.92 .97)">'+s+p("M 300 930 Q 450 890 600 930 L 640 1010 Q 540 980 450 1000 Q 360 980 260 1010 Z","#e58fa8",7)+p("M 420 920 h 60 v 70 h -60 Z","#c9607f",6)+p("M 210 930 Q 90 1000 60 1100 H 840 Q 810 1000 690 930 L 610 1000 Q 450 960 290 1000 Z","#5a4a72",8)+'</g>'
def grip():  # 600x700: her hand hooked over an edge from below: lace cuff, long tidy red nails
    s=limb("M 300 560 L 310 760",130,"#5a4a72")+''.join(e(236+i*32,590,24,24,LACE,5) for i in range(5))+p("M 214 330 Q 300 290 396 330 Q 420 460 372 570 H 236 Q 190 460 214 330 Z",SKN,7)+soft("M 330 320 Q 380 460 350 560 H 400 V 330 Z",SKS,.7)
    return s+''.join(finger([(232+i*46,390),(222+i*50,240),(218+i*52,120),(222+i*51,40+abs(i-1.4)*16)],46,26,SKN,"#c81f34",.7,6) for i in range(4))+finger([(400,440),(480,360),(500,250)],46,27,SKN,"#c81f34",.7,6)
def fig(x,y,k,c="#0a1c10",f="#d8ffd8"):  # her shape in the night camera: bonnet, long dress, long arms, two bright eyes
    g=p("M -34 60 Q -110 300 -130 620 H 130 Q 110 300 34 60 Z",c,0)+limb("M -40 90 Q -120 300 -96 520",26,c)+limb("M 40 90 Q 120 300 96 520",26,c)+e(0,0,74,78,c)+''.join(e(74*math.cos(a),-6+78*math.sin(a),17,17,c) for a in [math.pi*(1+q*.125) for q in range(9)])+e(0,12,46,50,"#7fc58c")+e(-18,6,9,9,f)+e(18,6,9,9,f)+line("M -22 34 Q 0 50 22 34",6,c)
    return f'<g transform="translate({x} {y}) scale({k})">{g}</g>'
def screen(mode):  # inside 440x330 at 0,0
    s=f'<rect width="440" height="330" fill="{"#0c0f10" if mode=="off" else "#2f6b3e"}"/>'
    if mode=="1": s+=p("M 0 230 H 440 V 330 H 0 Z","#234f30",0)+p("M 150 70 H 290 V 236 H 150 Z","#122a19",5)+p("M 20 170 h 90 v 70 h -90 Z M 330 180 h 90 v 60 h -90 Z","#1c4427",5)+fig(220,140,.15)
    if mode=="2": s+=''.join(p(f"M {60+i*14} {320-i*34} H {380-i*14} V {290-i*34} H {60+i*14} Z",["#4c935c","#3a7a49"][i%2],4) for i in range(8))+line("M 40 330 L 160 40 M 400 330 L 280 40",10,"#122a19")+fig(224,90,.29)
    if mode=="3": s+=p("M 90 0 H 350 V 330 H 90 Z","#3f7f4e",6)+p("M 130 30 H 310 V 150 H 130 Z M 130 180 H 310 V 330 H 130 Z","#356e43",5)+e(326,190,12,12,"#c8ffc8",3)+fig(210,120,.62)
    if mode=="lips": s+=e(220,170,250,190,"#5fa86e")+p("M 70 150 Q 150 100 220 140 Q 290 100 370 150 Q 300 250 220 250 Q 140 250 70 150 Z","#123a1c",6)+''.join(f'<rect x="{104+i*26}" y="{150+16*math.sin(i/8*3.14):.0f}" width="24" height="34" rx="7" fill="#d9ffd9" stroke="{K}" stroke-width="3"/>' for i in range(9))+line("M 196 40 Q 188 76 206 84 M 246 40 Q 254 76 236 84",5,"#1c4427")
    r=random.Random(len(mode)+3)
    if mode!="off": s+=''.join(f'<rect y="{y}" width="440" height="3" fill="#04140a" opacity=".28"/>' for y in range(0,330,9))+''.join(f'<rect x="{r.uniform(0,430):.0f}" y="{r.uniform(0,326):.0f}" width="{r.uniform(2,22):.0f}" height="2" fill="#e0ffe0" opacity="{r.uniform(.1,.5 if mode!="static" else .9):.2f}"/>' for _ in range(90 if mode!="static" else 700))
    return s+soft("M 0 0 H 440 V 60 Q 220 20 0 80 Z","#fff",.14)
def mon(mode,hand_=True):  # 900x1300: your hand holding the monitor
    n={"1":1,"2":2,"3":3,"lips":3,"static":1}.get(mode,0)
    s=(pj(470,980,0,"",1.15)+p("M 250 760 Q 230 940 330 1010 H 610 Q 700 940 690 760 Z",SK,7) if hand_ else "")+line("M 250 150 V 40",20)+line("M 250 150 V 44",10,"#d8cfe0")+e(250,36,16,16,"#e58fa8",5)
    B="M 190 130 Q 160 130 160 170 L 176 860 Q 180 920 240 920 H 660 Q 720 920 724 860 L 740 170 Q 740 130 710 130 Z"
    s+=p(B,"#f2dbe0",9)+soft("M 620 140 Q 680 500 640 910 H 740 V 140 Z","#8a5a76",.6)+p("M 206 180 H 694 V 556 H 206 Z","#3a2a38",8)+f'<svg x="230" y="203" width="440" height="330" viewBox="0 0 440 330">{screen(mode)}</svg>'
    for i in range(3): on=i<n; c="#58ff6a" if on else "#4a5a4a"; h=44+i*34; s+=(f'<rect x="{268+i*62}" y="{726-h}" width="46" height="{h}" rx="9" fill="#58ff6a" opacity=".8" filter="url(#bl9)"/>' if on else "")+f'<rect x="{268+i*62}" y="{726-h}" width="46" height="{h}" rx="9" fill="{c}" stroke="{K}" stroke-width="6"/>'
    s+=''.join(e(490+(i%5)*40,626+(i//5)*34,9,9,"#6a4a5e") for i in range(20))+e(450,820,44,44,"#e58fa8",7)+line("M 450 800 v 20 M 434 808 a 20 20 0 1 0 32 0",6)
    if not hand_: return s+p('M 300 870 h 300 v 40 h -300 Z','#fbf1e2',4)+f'<text x="450" y="903" font-family="DejaVu Sans" font-weight="bold" font-size="38" text-anchor="middle" fill="#7a2f4a">BABY</text>'
    return s+''.join(finger([(190+0*i,730+i*56),(150,716+i*56),(176,704+i*56),(228,716+i*54)],54,44,SK,None,0,6) for i in range(4))+finger([(700,860),(742,770),(700,690)],62,48,SK,None,0,6)
def batt():  # 900x1000: two batteries in your open hand
    c=lambda x,y,r: f'<g transform="translate({x} {y}) rotate({r})">'+p("M -34 -110 H 34 V 110 H -34 Z","#2b2b38",6)+p("M -34 -110 H 34 V -56 H -34 Z","#e0a02e",5)+p("M -12 -128 h 24 v 18 h -24 Z","#d8dde4",4)+line("M -18 -90 V 96",7,"#fff",.35)+line("M 0 60 v 34 M -16 77 h 32",6,"#e9e2d0")+'</g>'
    return pj(450,760,0,"",1.2)+p("M 270 480 Q 250 700 350 800 H 560 Q 660 700 640 480 Q 450 420 270 480 Z",SK,8)+soft("M 300 640 Q 460 740 620 620 V 780 H 320 Z","#8a4a3e",.45)+''.join(finger([(300+i*80,500),(286+i*90,360),(276+i*98,240),(290+i*94,170+abs(i-1.5)*26)],66,48,SK,None,0,6) for i in range(4))+finger([(630,640),(740,560),(790,450)],70,50,SK,None,0,6)+c(400,560,-24)+c(510,580,-14)+line("M 330 700 Q 440 640 560 720",5,K,.35)
def pack():  # 1000x1000: the old box: a set of two, one is missing
    s=p("M 60 150 H 940 V 900 H 60 Z","#e79ab0",10)+soft("M 700 150 H 940 V 900 H 780 Z","#7a3a5e",.6)+p("M 60 150 L 130 70 H 870 L 940 150 Z","#c9708e",9)+p("M 110 200 H 890 V 330 H 110 Z","#fbf1e2",7)+f'<text x="500" y="298" font-family="DejaVu Sans" font-weight="bold" font-size="86" text-anchor="middle" fill="#7a2f4a">SET OF TWO</text>'
    for x,on in ((300,1),(700,0)):
        s+=p(f"M {x-150} 380 H {x+150} V 850 H {x-150} Z","#4a2a3e",8)
        if on: s+=p(f"M {x-150+8} 388 H {x+142} V 842 H {x-142} Z","#20121c",0)+line(f"M {x-90} 470 h 180 v 330 h -180 Z",5,"#e79ab0",.6)
        else: s+=p(f"M {x-150+8} 388 H {x+142} V 842 H {x-142} Z","#20121c",0)+line(f"M {x-90} 470 h 180 v 330 h -180 Z",5,"#e79ab0",.6)
        s+=f'<text x="{x}" y="640" font-family="DejaVu Sans" font-weight="bold" font-size="{54 if on else 62}" text-anchor="middle" fill="#ffd3df">{"MOTHER" if on else "BABY"}</text>'
    return s
def cover():  # your hands on the quilt edge
    return hold().replace("#a8322f","#2f8f8a").replace("#3a0a14","#0a2a34").replace("#f0b9a0","#f6e3c6")
if __name__=="__main__":
    M=("lips","static","1","2","3","off")
    save("baby1",{**{f"f_{m}":(900,1100,0,mum(m)) for m in ("shut","grin","open")},**{f"m_{m}":(900,1300,0,mon(m)) for m in M},"grip":(600,700,0,grip()),"m_baby":(900,930,0,mon("lips",False)),"batt":(900,1000,0,batt()),"pack":(1000,960,0,pack()),"y_hold":(1300,1000,0,cover())},1.3)
    from PIL import Image
    n=["f_shut","f_grin","f_open"]+["m_"+m for m in M]+["m_baby","grip","batt","pack","y_hold"]; W=Image.new("RGB",(7*330,2*440),"#4a5a78")
    for i,k in enumerate(n): im=Image.open(f"public/baby1/{k}.png"); im.thumbnail((320,430)); W.paste(im,(i%7*330,i//7*440),im)
    W.save("out/baby1/cards.png")
