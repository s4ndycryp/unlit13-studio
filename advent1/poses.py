"""The Evergreen (it lives inside the Christmas tree; its eyes are two baubles), the tree, the advent calendar, its doors and tiny pictures -> public/advent1/*.png, painted kit."""
exec(open("baby1/poses.py").read().split("\nif __name__")[0])
R=random.Random(12)
G1,G2,G3,G0="#1f6b45","#13492f","#3f9a5f","#0a2a1e"; RED,GOLD="#d3222f","#f0b63a"; TW,TWS="#6b4630","#3a2230"
KID=dict(skin="#efc3a4",shade="#a9685f",hair="#4a2a22",hairlight="#9a6038",iris="#3f7fae",lip="#b95a58",coat="#e0a02e",coatS="#8f5a24",coatL="#f6cf6a",hand="#efc3a4",legs="#3a4a78",shoe="#b8322c")
def needles(x,y,a,L,c,w=7): return line(f"M {x:.0f} {y:.0f} l {math.cos(a)*L:.0f} {math.sin(a)*L:.0f}",w,c)
def bough(x,y,a,L,s=1.0,c=(G2,G1,G3)):  # one fir branch: a stem with needles both sides
    g=line(f"M {x:.0f} {y:.0f} l {math.cos(a)*L:.0f} {math.sin(a)*L:.0f}",9*s,"#4a3020"); n=int(L/9/s)
    for i in range(n):
        q=i/n; X,Y=x+math.cos(a)*L*q,y+math.sin(a)*L*q
        for m in (-1,1): g+=needles(X,Y,a+m*(.75-.25*q),(46-16*q)*s,c[(i+(m>0))%3],6.5*s)
    return g+needles(x+math.cos(a)*L*.96,y+math.sin(a)*L*.96,a,30*s,c[2],6*s)
def bauble(x,y,r,c,hi="#fff",cap=True):
    s=(p(f"M {x-r*.24} {y-r*1.18} h {r*.48} v {r*.3} h {-r*.48} Z",GOLD,5)+line(f"M {x} {y-r*1.18} q {r*.02} {-r*.3} {r*.16} {-r*.2}",5,GOLD) if cap else "")+e(x,y,r,r,c,7)
    return s+clip(f"bb{int(x)}{int(y)}{int(r)}",f"M {x-r} {y} a {r} {r} 0 1 0 {2*r} 0 a {r} {r} 0 1 0 {-2*r} 0 Z",soft(f"M {x+r*.2} {y-r} Q {x+r*.8} {y+r*.2} {x-r*.3} {y+r} H {x+r} V {y-r} Z","#2a0618",.6))+f'<ellipse cx="{x-r*.38}" cy="{y-r*.42}" rx="{r*.24}" ry="{r*.15}" fill="{hi}" opacity=".9" transform="rotate(-35 {x-r*.38} {y-r*.42})"/>'
def eyeb(x,y,r,mode,look=0):  # a bauble that is an eye
    if mode=="glass": return bauble(x,y,r,RED)
    s=bauble(x,y,r,"#f7ead0"); s+=''.join(line(f"M {x+math.cos(a)*r*.96:.0f} {y+math.sin(a)*r*.96:.0f} q {-math.cos(a)*r*.2:.0f} {-math.sin(a)*r*.2+4:.0f} {-math.cos(a+.3)*r*.45:.0f} {-math.sin(a+.3)*r*.45:.0f}",4,"#c8323c",.8) for a in [q*.7 for q in range(9)])
    s+=e(x+look,y,r*.52,r*.52,RED,6)+e(x+look,y,r*.2,r*.42,"#0a0408")+e(x+look-r*.18,y-r*.2,r*.1,r*.1,"#fff")
    if mode=="half": s+=clip(f"ey{int(x)}{int(y)}",f"M {x-r} {y} a {r} {r} 0 1 0 {2*r} 0 a {r} {r} 0 1 0 {-2*r} 0 Z",f'<rect x="{x-r}" y="{y-r}" width="{2*r}" height="{r*.95}" fill="{RED}"/>'+line(f"M {x-r} {y-r*.05} H {x+r}",8))
    return s
def tree(mode,seed=3):  # 1100x1800, trunk at the bottom; the two big red baubles near the middle are its eyes
    R.seed(seed); s=p("M 490 1560 H 610 L 630 1720 H 470 Z","#5a3826",8)+p("M 400 1690 H 700 L 670 1796 H 430 Z","#b8322c",9)+soft("M 580 1690 H 700 L 670 1796 H 600 Z","#4a0f1c",.6)+line("M 404 1720 H 696",12,GOLD)
    s+=p("M 550 130 C 470 420 260 900 90 1560 Q 550 1690 1010 1560 C 840 900 630 420 550 130 Z",G0,8)
    for row in range(11):
        y=1530-row*132; w=440*(1-row/11.6)+26; n=max(4,int(w/34))
        for i in range(n+1):
            q=-1+2*i/n; s+=bough(550+q*w*.62,y-70,math.pi/2-q*1.05+R.uniform(-.12,.12),150+30*abs(q),.95 if row<9 else .75,(G0,G2,G1) if (i+row)%2 else (G2,G1,G3))
        if row in(1,3,5,7,9): s+=line(f"M {550-w*.9:.0f} {y-30} Q 550 {y+90} {550+w*.92:.0f} {y-60}",13,GOLD)+line(f"M {550-w*.9:.0f} {y-33} Q 550 {y+86} {550+w*.92:.0f} {y-64}",4,"#fff3c0",.8)
    for x,y,r,c in ((330,1420,50,"#3f8fd0"),(560,1500,46,GOLD),(800,1400,52,"#e58fa8"),(250,1230,38,GOLD),(700,1240,44,"#3f8fd0"),(430,1180,42,"#e58fa8"),(860,1180,34,GOLD),(330,960,36,"#3f8fd0"),(770,960,38,GOLD),(560,1010,36,"#e58fa8"),(480,560,32,GOLD),(630,600,34,"#3f8fd0"),(550,390,28,"#e58fa8")): s+=bauble(x,y,r,c)
    r2=random.Random(8)
    for i in range(34):
        q=r2.uniform(.12,.95); y=180+q*1340; x=550+r2.uniform(-1,1)*q*400; c=r2.choice(["#ffe08a","#ff8a7a","#9fd8ff","#ffe08a"]); s+=f'<circle cx="{x:.0f}" cy="{y:.0f}" r="24" fill="{c}" opacity=".55" filter="url(#bl9)"/>'+e(x,y,9,12,"#fffbe6",3)
    if mode=="eyes": s+=soft("M 330 640 Q 550 560 770 640 Q 800 860 550 900 Q 300 860 330 640 Z","#04100c",.85)
    s+=eyeb(452,750,60,"glass" if mode=="tree" else "half" if mode=="half" else "eye")+eyeb(648,750,60,"glass" if mode=="tree" else "half" if mode=="half" else "eye")
    st=' '.join(f"{550+math.cos(-math.pi/2+k*math.pi/5)*(96 if k%2==0 else 42):.0f},{110+math.sin(-math.pi/2+k*math.pi/5)*(96 if k%2==0 else 42):.0f}" for k in range(10))
    return s+f'<circle cx="550" cy="110" r="110" fill="#ffd76a" opacity=".4" filter="url(#bl9)"/>'+p("M "+st.replace(" "," L ")+" Z",GOLD,8)
def ever(mode):  # 1200x1400: its whole face, close. shut = only needles and two baubles; grin; open
    R.seed(5); s=p("M 600 60 C 900 60 1130 330 1130 720 C 1130 1100 900 1360 600 1360 C 300 1360 70 1100 70 720 C 70 330 300 60 600 60 Z",G0,0)
    for ring,(rx,ry,n,sc) in enumerate(((500,600,34,1.35),(440,520,28,1.25),(350,420,22,1.15))):
        for k in range(n): a=2*math.pi*k/n+R.uniform(-.08,.08); s+=bough(600+math.cos(a)*rx*(.84 if ring==0 else .72),710+math.sin(a)*ry*(.84 if ring==0 else .72),a+R.uniform(-.22,.22),190,sc,[(G0,G2,G1),(G2,G1,G2),(G2,G1,G3)][ring])
    F="M 600 270 C 830 270 960 430 950 700 C 940 960 830 1150 600 1160 C 370 1150 260 960 250 700 C 240 430 370 270 600 270 Z"
    s+=soft(F,"#06140f",.8)
    for k in range(26): a=math.pi*(1+k/25); s+=bough(600+math.cos(a)*300,600+math.sin(a)*250,a+math.pi+R.uniform(-.3,.3),120,.9,(G0,G2,G1))
    for m in (-1,1):   # bark cheeks and nose: old wood under the needles
        s+=p(f"M {600+m*30} 560 C {600+m*140} 520 {600+m*330} 600 {600+m*320} 760 C {600+m*300} 900 {600+m*190} 880 {600+m*70} 800 Z",TW,7)+soft(f"M {600+m*200} 600 Q {600+m*330} 700 {600+m*260} 880 L {600+m*120} 840 Z",TWS,.8)+''.join(line(f"M {600+m*(70+i*44)} {640+i*14} q {m*30} 60 {m*10} 130",5,K,.55) for i in range(5))
    s+=p("M 560 560 Q 600 520 640 560 L 668 800 Q 600 850 532 800 Z","#7d553a",7)+line("M 580 600 Q 572 700 560 780 M 616 590 Q 630 690 636 780",5,K,.5)+e(568,800,17,12,"#120608")+e(632,800,17,12,"#120608")
    for m in (-1,1): s+=f'<ellipse cx="{600+m*180}" cy="560" rx="160" ry="146" fill="#030b08" opacity=".9" filter="url(#bl9)"/>'+eyeb(600+m*180,565,112 if mode!="open" else 122,"glass" if mode=="shut" else "eye",0)
    for m in (-1,1): s+=bough(600+m*70,470,-math.pi/2+m*1.25,250,1.15,(G0,G2,G1))   # brows of needles
    if mode!="shut":
        d=0 if mode=="grin" else 130; M=f"M 290 880 Q 600 {980} 910 880 Q 920 {1080+d} 600 {1150+d} Q 280 {1080+d} 290 880 Z"; n=13; T=""
        for i in range(n):
            q=(i+.5)/n; x=300+i*46.5; y=876+62*math.sin(q*3.14); L=92+22*((i*5)%3)
            for up in (1,0):
                yy=y if up else 1062+d+62*math.sin(q*3.14)*.9; l=L if up else -L*.8; t=f"M {x} {yy} H {x+45} L {x+30} {yy+l*.8} L {x+20} {yy+l} L {x+10} {yy+l*.7} Z"
                T+=p(t,"#fbf3e2",5)+clip(f"tc{mode}{i}{up}",t,''.join(line(f"M {x-10} {yy+l*k/4+26} l 70 -44",11,RED) for k in range(0,5)))+line(t,5)   # broken candy canes
        s+=f'<path d="{M}" fill="#2a0610"/>'+clip("em"+mode,M,T)+line(M,12)
        s+=''.join(line(f"M {600+q*250} {900+40*(1-abs(q))} l {q*10} 40",4,"#9fd8ff",.0) for q in (-1,1))
    for k in range(14): q=-1+2*k/13; s+=bough(600+q*330,1210 if mode!="open" else 1290,math.pi/2-q*.7,140,1.0,(G0,G2,G1))
    for x,y,r,c in ((160,430,44,GOLD),(1050,470,48,"#3f8fd0"),(230,1090,46,"#e58fa8"),(990,1060,40,GOLD)): s+=bauble(x,y,r,c)
    return s
def paw(tinsel=True):  # 700x1500: a long arm of twigs, needles at the wrist, twig fingers up
    s=limb("M 350 1560 C 300 1250 420 1000 350 720",96,TW)+soft("M 380 1500 C 350 1250 470 1000 400 720 H 440 V 1500 Z",TWS,.8)+''.join(line(f"M {318+i*9} {1480-i*90} q 30 -60 {6+i} -120",5,K,.5) for i in range(8))
    s+=''.join(bough(350+m*30,1330-i*150,-math.pi/2+m*1.0,150,.95) for i in range(4) for m in (-1,1))
    s+=p("M 250 700 Q 240 540 300 500 H 420 Q 470 560 452 700 Q 350 780 250 700 Z",TW,8)+line("M 300 690 Q 320 600 310 530 M 370 700 Q 360 600 384 530",5,K,.5)
    for i in range(4): s+=finger([(278+i*50,540),(248+i*66,360),(240+i*76,200),(262+i*62,60+abs(i-1.4)*26)],46,16,TW,"#2a1420",.9,6)
    s+=finger([(440,650),(560,560),(590,420)],48,18,TW,"#2a1420",.9,6)
    return s+(''.join(line(f"M {262+i*4} {800+i*16} Q 350 {850+i*16} 446 {780+i*16}",10,GOLD if i%2 else "#fff3c0") for i in range(4)) if tinsel else "")
def scene(mode):  # the tiny pictures, 600x600
    s='<rect width="600" height="600" fill="#a8463c"/>'+''.join(f'<rect x="{i*60}" width="26" height="420" fill="#c05a48"/>' for i in range(10))+p("M 0 420 H 600 V 600 H 0 Z","#7a4a34",5)+p("M 60 80 H 220 V 260 H 60 Z","#f2e4c8",8)+p("M 74 94 H 206 V 246 H 74 Z","#24427e",4)+line("M 140 94 V 246 M 74 170 H 206",7,"#f2e4c8")+''.join(e(80+(i*37)%124,100+(i*53)%140,4,4,"#fff") for i in range(16))
    def tr(k=1): return f'<g transform="translate(330 60) scale(.27)">{tree("tree")}</g>'
    sofa=lambda back:p("M 40 360 Q 40 310 90 310 H 330 Q 380 310 380 360 V 540 H 40 Z","#2f8f8a",9)+soft("M 260 320 H 380 V 540 H 300 Z","#0f4a58",.6)+line("M 210 330 V 530",6,K,.5)+p("M 20 420 Q 20 390 50 390 Q 80 390 80 420 V 560 H 20 Z","#3aa39c",8)+p("M 340 420 Q 340 390 370 390 Q 400 390 400 420 V 560 H 340 Z","#257a78",8)
    you=f'<g transform="translate(88 218) scale(.36)">{hero("look",KID,"crop","hands")}</g>'
    if mode=="face":
        return '<rect width="600" height="600" fill="#5a2a34"/>'+soft("M 0 0 H 600 V 600 H 0 Z","#1a0a1c",.3)+p("M -20 470 Q 300 420 620 470 V 620 H -20 Z","#2f8f8a",9)+f'<g transform="translate(-330 60) scale(1.8)">{hero("shock",KID,"crop","hands")}</g>'+p("M -20 520 Q 300 480 620 520 V 620 H -20 Z","#2f8f8a",9)+framebough(600)
    s+=tr()
    if mode in("you","thing"): s+=clip("yo"+mode,"M 0 0 H 600 V 430 H 0 Z",you)
    s+=sofa(1)
    if mode=="thing":  # tall, thin, beside the tree
        s+=limb("M 410 540 L 420 340",20,"#0b0a14")+limb("M 446 540 L 434 340",20,"#0b0a14")+p("M 396 170 Q 426 140 456 170 L 462 360 H 392 Z","#0b0a14",0)+limb("M 400 190 Q 360 300 372 440",15,"#0b0a14")+limb("M 452 190 Q 486 300 478 440",15,"#0b0a14")+e(426,120,34,44,"#0b0a14")+e(413,116,9,9,"#ff3a3a")+e(440,116,9,9,"#ff3a3a")+''.join(line(f"M {q[0]} {q[1]} l {k*7} 40",6,"#0b0a14") for q in ((372,440),(478,440)) for k in (-1,0,1))
    return s
def sofa():  # 1400x800 the front of the sofa, seen from the tree
    s=p("M 110 330 Q 100 60 220 50 Q 700 10 1180 50 Q 1300 60 1290 330 V 640 H 110 Z","#2f8f8a",10)+soft("M 1000 40 Q 1300 40 1290 330 V 640 H 1080 Z","#0f4a58",.65)+line("M 700 50 V 420",7,K,.5)+''.join(e(x,y,10,10,"#1c5f62",4) for x in (300,500,900,1100) for y in (150,280))+line("M 190 90 Q 700 46 1200 90",8,"#7fd0c4",.6)
    for x in (110,700): s+=p(f"M {x} 430 Q {x} 390 {x+50} 390 H {x+540} Q {x+590} 390 {x+590} 430 V 560 H {x} Z","#3aa39c",9)
    s+=p("M 110 550 H 1290 V 730 H 110 Z","#257a78",9)
    for x in (30,1200): s+=p(f"M {x} 380 Q {x} 270 {x+85} 270 Q {x+170} 270 {x+170} 380 V 740 H {x} Z","#3aa39c",10)+soft(f"M {x+110} 290 H {x+170} V 740 H {x+130} Z","#0f4a58",.6)
    return s+''.join(p(f"M {x} 735 h 60 l -10 60 h -40 Z","#5a3826",6) for x in (90,1250))+p("M 860 250 L 1050 210 L 1100 400 L 910 440 Z","#f0b63a",8)+line("M 890 280 L 1070 370 M 1030 230 L 930 420",6,"#a86a1c",.7)
def tallframe():  # 600x1060: branches round the edge, for the view out of the tree
    R.seed(31); s=""
    for k in range(15): s+=bough(-40,1060*k/14,R.uniform(-.4,.4),R.uniform(150,215),1.0,(G0,G2,G1))+bough(640,1060*k/14,math.pi+R.uniform(-.4,.4),R.uniform(140,205),1.0,(G0,G2,G1))
    for k in range(6): s+=bough(600*k/5,-40,math.pi/2+R.uniform(-.3,.3),200,1.0,(G0,G2,G1))
    return s+bauble(70,250,44,GOLD)
def framebough(w):  # needles round the edge of a picture taken from inside the tree
    R.seed(21); s=""
    for k in range(9): s+=bough(-30,w*k/8,R.uniform(-.35,.35),w*.27,1.0,(G0,G2,G1))+bough(w+30,w*k/8,math.pi+R.uniform(-.35,.35),w*.25,1.0,(G0,G2,G1))
    for k in range(7): s+=bough(w*k/6,-30,math.pi/2+R.uniform(-.3,.3),w*.17,1.0,(G0,G2,G1))
    return s
CB,CBS="#2b4a8c","#16264f"
def tinydoor(x,y,w,h,n,op=False,pic=None):
    if op: return f'<svg x="{x}" y="{y}" width="{w}" height="{h}" viewBox="0 0 600 600" preserveAspectRatio="xMidYMid slice">{scene(pic)}</svg>'+line(f"M {x} {y} h {w} v {h} h {-w} Z",7)+p(f"M {x} {y} L {x-w*.42} {y-h*.1} V {y+h*1.08} L {x} {y+h} Z","#f4e6c6",6)
    return line(f"M {x} {y} h {w} v {h} h {-w} Z",5,"#f4e6c6",.75)+f'<text x="{x+w/2}" y="{y+h*.66}" font-family="DejaVu Serif" font-weight="bold" font-size="{h*.46:.0f}" text-anchor="middle" fill="#f8e7b8" stroke="{K}" stroke-width="5" paint-order="stroke">{n}</text>'
def cal(k,back=False):  # 1000x1300 held in your two hands; k = how many of the extra doors are open
    B="M 90 210 L 500 40 L 910 210 V 1180 H 90 Z"; s=pj(120,1250,30,"",1.1)+pj(880,1250,-30,"",1.1)
    s+=p(B,CB if not back else "#c9a878",11)
    if back:
        s+=soft("M 640 100 L 910 210 V 1180 H 760 Z","#6b4a3a",.5)+''.join(line(f"M 150 {300+i*70} H {850-(i*97)%160}",5,"#7a5a42",.45) for i in (0,1,10,11))
        for i,q in enumerate(("NEVER CLOSE","A DOOR","IT OPENED")): s+=f'<text x="500" y="{420+i*120}" font-family="DejaVu Sans" font-weight="bold" font-size="86" text-anchor="middle" fill="#b3202c" stroke="#5a0f1c" stroke-width="4" transform="rotate({(-2,1.5,-1)[i]} 500 {420+i*120})">{q}</text>'
        s+=line("M 230 720 q 270 40 540 -10",10,"#b3202c")
    else:
        s+=clip("cb","M 90 210 L 500 40 L 910 210 V 1180 H 90 Z",soft("M 640 0 H 960 V 1200 H 780 Z",CBS,.8)+''.join(e(110+(i*173)%780,120+(i*227)%1040,5+i%4,5+i%4,"#fff",0,'opacity=".8"') for i in range(60))+p("M 60 1090 Q 300 1010 520 1090 T 940 1060 V 1220 H 60 Z","#eef4ff",6))
        s+=p("M 60 226 L 500 34 L 940 226 L 920 262 Q 860 300 820 250 Q 770 310 710 244 Q 650 300 600 230 Q 540 290 480 226 Q 420 300 370 236 Q 310 310 260 250 Q 200 310 150 256 Q 110 290 78 262 Z","#f6f9ff",9)
        nums=[17,4,22,9,13,1,24,6,19,11,2,15]; x0,y0,w,h=140,300,170,166
        for i in range(12): s+=tinydoor(x0+(i%4)*184,y0+(i//4)*192,w-22,h-18,nums[i])
        for i,(n,pc) in enumerate(((26,"room"),(27,"you"),(28,"thing"),(29,"face"))): s+=tinydoor(166+i*184,900,134,150,n,i<k,pc)
    s+=line(B,11)
    for m in (-1,1):
        g=''.join(finger([(500+m*470,760+i*84),(500+m*470,742+i*84),(500+m*420,734+i*84),(500+m*330,744+i*82)],58,46,SK,None,0,6) for i in range(4)); s+=g
    return s
def door(n,pic,a):  # 1000x1000: one door, close. a 0 shut, 1 ajar, 2 open; pic "eye"/"reach" for the hook
    s=f'<rect y="-400" width="1000" height="1800" fill="{CB}"/>'+soft("M 700 -400 H 1000 V 1400 H 900 Z",CBS,.8)+''.join(e((i*211)%1000,(i*331)%1760-380,8+i%6,8+i%6,"#fff",0,'opacity=".75"') for i in range(44))
    for x,y,q in ((-120,250,"9"),(860,250,"4"),(330,-210,"13"),(330,890,"22"),(-120,-210,"2"),(860,-210,"11"),(-120,890,"6"),(860,890,"19")): s+=line(f"M {x} {y} h 300 v 300 h -300 Z",7,"#f4e6c6",.6)+f'<text x="{x+150}" y="{y+200}" font-family="DejaVu Serif" font-weight="bold" font-size="130" text-anchor="middle" fill="#f8e7b8">{q}</text>'
    x,y,w=270,230,500
    inner=scene(pic) if pic in("room","you","thing","face") else '<rect width="600" height="600" fill="#04100c"/>'+f'<g transform="translate(-330 -260) scale(1.05)">{ever("grin")}</g>'
    s+=soft(f"M {x-30} {y-20} h {w+80} v {w+90} h {-w-60} Z","#0a1024",.7)+f'<svg x="{x}" y="{y}" width="{w}" height="{w}" viewBox="0 0 600 600">{inner}</svg>'+soft(f"M {x} {y} h {w} v 40 h {-w+40} v {w-40} h -40 Z","#000",.5)+line(f"M {x} {y} h {w} v {w} h {-w} Z",13,"#f4e6c6")+line(f"M {x-6} {y-6} h {w+12} v {w+12} h {-w-12} Z",5)
    if a==0: F=f"M {x} {y} h {w} v {w} h {-w} Z"; tx,sx=x+w/2,1
    elif a==1: F=f"M {x} {y} L {x+w*.62} {y-46} V {y+w+46} L {x} {y+w} Z"; tx,sx=x+w*.31,.62
    else: F=f"M {x} {y} L {x-w*.5} {y-70} V {y+w+70} L {x} {y+w} Z"; tx=0
    s+=p(F,CB if a<2 else "#f2dfb8",10)+(soft(f"M {x-60} {y-20} L {x} {y} V {y+w} L {x-60} {y+w+20} Z","#7a5a42",.6) if a==2 else soft(f"M {x+w*sx*.7} {y-40} h {w*sx*.3} v {w+80} h {-w*sx*.2} Z",CBS,.7))
    if a<2: s+=f'<g transform="translate({tx} {y+w*.68}) scale({sx} 1)"><text font-family="DejaVu Serif" font-weight="bold" font-size="290" text-anchor="middle" fill="#f8e7b8" stroke="{K}" stroke-width="16" paint-order="stroke">{n}</text></g>'
    else: s+=''.join(line(f"M {x-w*.44} {y+60+i*90} L {x-30} {y+66+i*88}",4,"#b59a70",.6) for i in range(5))
    if pic=="reach": s+=''.join(finger([(x+130+i*74,y+w*.80),(x+110+i*84,y+w*.98),(x+100+i*90,y+w*1.22),(x+120+i*80,y+w*1.4)],52,18,TW,"#2a1420",.9,7) for i in range(4))
    return s
if __name__=="__main__":
    SP={**{f"t_{m}":(1100,1810,0,tree(m)) for m in ("tree","half","eyes")},**{f"e_{m}":(1200,1480,0,ever(m)) for m in ("shut","grin","open")},"paw":(700,1500,0,paw()),"pawr":(700,1500,0,'<g transform="translate(700 0) scale(-1 1)">'+paw()+"</g>"),"sofa":(1400,800,0,sofa()),
        **{f"cal{k}":(1000,1300,0,cal(k)) for k in (1,3,4)},"back":(1000,1300,0,cal(0,True)),
        **{f"d{n}_{a}":(1000,1760,-380,door(n,pc,a)) for n,pc in ((26,"room"),(27,"you"),(28,"thing"),(29,"face")) for a in (0,1,2)},"reach":(1000,1760,-380,door(26,"reach",2)),"eye":(1000,1760,-380,door(26,"eye",2)),
        "you":(700,1200,0,hero("shock",KID,"crop","hands")),"you_look":(700,1200,0,hero("look",KID,"crop","hands")),"fr":(600,1060,0,tallframe()),"y_hold":(1300,1000,0,hold().replace("#a8322f","#2f8f8a").replace("#3a0a14","#0f4a58").replace("#f0b9a0","#7fd0c4"))}
    save("advent1",SP,1.4)
    from PIL import Image
    n=["t_tree","t_eyes","e_shut","e_grin","e_open","paw","cal1","cal4","back","d26_2","d27_1","d27_2","d28_2","d29_2","reach","eye","you","y_hold"]; W=Image.new("RGB",(6*330,3*440),"#4a5a78")
    for i,k in enumerate(n): im=Image.open(f"public/advent1/{k}.png"); im.thumbnail((322,432)); W.paste(im,(i%6*330,i//6*440),im.convert("RGBA"))
    W.save("out/advent1/cards.png")
