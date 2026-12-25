"""Car park drawings -> public/cctv1/*.png, painted kit. The killer: a butcher with his head wrapped in brown paper and string. No wounds, no body parts: stains and drips only."""
exec(open("kit/draw.py").read())
import random
_hero=hero
def hero(*a,**k): return _hero(*a,**k).replace("#f3ede3","#d6d2c8")
ME=dict(skin="#cfa07e",shade="#8a5a48",iris="#5d7f8c",lip="#a05e58",hair="#3b3a42",hairlight="#8c8b98",coat="#c9702a",coatS="#6a2f16",coatL="#f0b070",legs="#2b2f3c",shoe="#1c1c20",hand="#c39472")
VEST=line("M 214 560 Q 350 610 488 560",30,"#d9dfd2")+line("M 214 560 Q 350 610 488 560",4,"#8f988a",.7)+p("M 398 440 h 58 v 66 h -58 Z","#e8eef0",4)+f'<text x="427" y="482" font-family="Arial" font-weight="900" font-size="22" text-anchor="middle" fill="#1d2a40">CCTV</text>'
P1,P2="#b98d5c","#6b4527"; AP,APS="#d9d3c4","#7f7a78"; RED="#8e0f18"; DR="#5a0810"; G,GS="#7a1f22","#3c0d12"
def splat(cx,cy,w,h,seed,n=12):
    r=random.Random(seed); s=""
    for _ in range(n):
        x,y,q=cx+r.uniform(-w,w),cy+r.uniform(-h,h),r.uniform(6,30); s+=f'<ellipse cx="{x:.0f}" cy="{y:.0f}" rx="{q:.0f}" ry="{q*r.uniform(.6,1.1):.0f}" fill="{RED if r.random()<.6 else DR}" opacity=".88"/>'
        if r.random()<.5: s+=line(f"M {x:.0f} {y:.0f} q {r.uniform(-4,4):.0f} 30 0 {r.uniform(40,120):.0f}",r.uniform(4,9),RED,.85)
    return s
def glove(x,y,rot,flip=1,sp=.3): return hand(x,y,rot,G,flip,sp,True)
def paper(cx,cy,k,mode):  # wrapped head: folds, string, one torn eye hole, a smile drawn in red
    H="M 350 60 C 430 40 492 96 486 190 C 500 290 470 392 420 428 Q 350 452 282 428 C 226 392 204 290 216 190 C 206 96 270 40 350 60 Z"
    s=p(H,P1,8)+clip("ph"+mode,H,soft("M 404 40 Q 452 240 396 450 L 540 450 V 30 Z",P2,.85)+soft("M 214 330 Q 240 420 330 446 H 210 Z",P2,.5)+''.join(line(q,5,"#4a2d18",.7) for q in ("M 232 130 L 330 196 L 300 300","M 470 120 L 392 206 L 440 330","M 330 196 L 392 206","M 260 380 L 340 340 L 430 390","M 300 70 L 330 196","M 410 66 L 392 206"))+''.join(line(q,4,"#e2bd8c",.6) for q in ("M 240 126 L 336 190","M 268 374 L 340 334","M 306 72 L 336 190"))+splat(430,120,44,40,3,5))
    s+=line("M 214 236 Q 350 268 488 230 M 350 58 Q 342 250 352 436",9,"#c9b98e")+line("M 214 240 Q 350 272 488 234",3,"#6b5a3c",.7)+line("M 350 252 q -34 -30 -44 -6 q 8 20 44 6 q 34 -30 46 -8 q -8 22 -46 8 M 350 254 l -20 44 M 350 254 l 24 40",7,"#c9b98e")
    if mode!="back":
        for x,y,r in ((290,190,26),(414,186,20)): s+=p(f"M {x-r-6} {y+4} L {x-r+8} {y-r+2} L {x+4} {y-r-6} L {x+r+4} {y-r+8} L {x+r+2} {y+10} L {x+6} {y+r} L {x-r+4} {y+r-6} Z","#070405",5)+e(x,y,8,8,"#f4efe2")+e(x,y,4,4,"#0a0506")
        s+=line("M 268 318 Q 350 402 436 312",15,RED)+line("M 268 318 Q 350 402 436 312",5,"#c22a30",.7)+''.join(line(f"M {x} {y} v {L}",6,RED,.9) for x,y,L in ((290,340,44),(336,362,60),(398,346,36)))+''.join(line(f"M {292+k*24} {328+18*math.sin((k+.5)/6*math.pi):.0f} v 30",5,DR,.9) for k in range(6))
    return f'<g transform="translate({cx} {cy}) scale({k}) translate(-350 -250)">{s}</g>'
def man(mode):
    s=""
    for m in (-1,1): x=350+m*78; s+=limb(f"M {x} 960 V 1340",110,"#2a2d36")+p(f"M {x-62} 1210 L {x-58} 1410 Q {x-62*(m<0)-54} 1460 {x-66*(m<0)-54} 1488 H {x+66*(m>0)+54} Q {x+62*(m>0)+54} 1450 {x+58} 1410 L {x+62} 1210 Z","#e4e0d4",7)+splat(x,1400,40,50,11+m,5)
    B="M 210 404 Q 350 350 490 404 Q 560 640 540 1000 Q 350 1060 160 1000 Q 140 640 210 404 Z"; s+=p(B,"#3a4552",8)+clip("mb"+mode,B,soft("M 430 380 L 440 1060 H 600 V 380 Z","#12161e",.8))
    if mode!="back":
        A="M 262 440 H 438 L 470 640 Q 520 900 506 1200 Q 350 1250 194 1200 Q 180 900 230 640 Z"; s+=line("M 262 444 Q 300 380 330 366 M 438 444 Q 400 380 370 366",14,APS)+p(A,AP,8)+clip("ap"+mode,A,soft("M 420 430 L 440 1240 H 560 V 430 Z",APS,.75)+''.join(line(f"M {250+k*50} 700 Q {244+k*52} 940 {236+k*56} 1220",5,"#8d8778",.5) for k in range(5))+splat(340,800,110,130,5,9)+splat(330,1100,120,60,8,3)+soft("M 230 620 Q 350 560 470 640 Q 440 760 350 740 Q 260 760 230 620 Z",RED,.5))+line("M 206 700 Q 350 740 494 700",12,APS)
    else: s+=line("M 170 700 Q 350 740 530 700",12,AP)+line("M 350 720 l -50 -30 q -20 34 50 30 l 50 -30 q 20 34 -50 30 l -24 70 M 350 720 l 26 66",11,AP)+line("M 262 420 Q 350 460 438 420",12,AP)
    up=mode in("wave1","wave2"); SL="#3a4552"
    s+=limb("M 214 460 Q 130 620 168 800",112,SL)
    if mode=="wipe": s+=limb("M 168 800 Q 220 800 300 800",92,SL)+limb("M 486 460 Q 570 620 532 800 Q 480 800 400 790",100,SL)+p("M 270 740 L 440 730 L 470 960 L 420 940 L 380 980 L 330 936 L 280 966 Z","#c9b9a8",6)+splat(370,850,60,60,21,12)+glove(300,770,-60,1,.2)+glove(410,770,60,-1,.2)
    elif up:
        t=0 if mode=="wave1" else 24; s+=glove(170,826,2,1,.2)+limb("M 486 460 Q 610 540 590 360",110,SL)+p("M 534 330 L 646 336 L 642 392 L 530 384 Z","#2a323c",5)+f'<g transform="translate({588} {330}) scale(1.35) rotate({-14+t}) translate(-588 -330)">{glove(588,330,180,-1,1)}</g>'+line("M 590 380 q -8 60 4 110",9,RED,.9)
    elif mode=="keys": s+=glove(170,826,2,1,.2)+limb("M 486 460 Q 612 560 560 380",110,SL)+p("M 506 352 L 616 352 L 612 404 L 502 396 Z","#2a323c",5)+'<g transform="translate(556 300) scale(1.9) translate(-556 -300)">'+e(556,250,26,26,"none",7)+line("M 556 276 L 536 360 M 560 276 L 566 372 M 566 274 L 596 350",9,"#d9b04a")+p("M 524 356 h 26 v 40 h -26 Z M 556 370 h 24 v 44 h -24 Z M 588 344 h 24 v 40 h -24 Z","#d9b04a",4)+"</g>"+glove(558,300,180,-1,.1)
    elif mode=="drag": s+=glove(170,826,2,1,.2)+limb("M 486 460 Q 580 620 560 800",112,SL)+glove(560,826,0,-1,0)+line("M 566 880 Q 640 1100 690 1420",16,"#d8c48e")+line("M 566 880 Q 640 1100 690 1420",5,"#7d6a3c",.8)
    else: s+=limb("M 486 460 Q 570 620 532 800",112,SL)+glove(170,826,2,1,.2)+glove(530,826,-2,-1,.2)+line("M 168 900 v 40 M 184 906 v 26 M 532 902 v 46",8,RED,.9)
    return s+paper(350,222,.92,mode)
def sheet_(): # someone on the floor, wholly covered: only the shape and a stain
    S="M 30 250 Q 60 150 150 160 Q 210 110 290 150 Q 430 120 560 150 Q 700 140 790 180 Q 860 190 880 254 Q 640 292 440 280 Q 200 296 30 250 Z"
    return e(430,262,430,40,DR)+p(S,"#5f7f96",8)+clip("sh",S,soft("M 30 230 Q 440 200 880 236 V 300 H 30 Z","#1f3446",.8)+''.join(line(q,5,"#2f4a5e",.7) for q in ("M 150 164 Q 180 210 160 262","M 292 154 Q 270 200 300 276","M 420 140 Q 440 200 410 274","M 566 154 Q 540 210 580 270","M 700 150 Q 690 210 720 260"))+soft("M 190 180 Q 270 150 330 210 Q 300 270 210 250 Z",RED,.95))+line("M 250 134 L 262 276 M 610 146 L 600 274",11,"#d8c48e")
def bundle(): 
    S="M 40 190 Q 60 70 190 84 Q 330 40 470 84 Q 600 80 612 180 Q 600 262 440 258 Q 230 276 90 252 Q 40 244 40 190 Z"
    return p(S,"#5f7f96",8)+clip("bn",S,soft("M 30 190 Q 330 160 620 190 V 290 H 30 Z","#1f3446",.8)+soft("M 90 150 Q 180 110 230 180 Q 200 250 110 230 Z",RED,.95))+''.join(line(f"M {x} {80} Q {x+16} 170 {x-4} 262",12,"#d8c48e") for x in (170,320,470))
def phone(kind):
    c=ME["hand"]; s=limb("M 430 800 Q 420 700 400 620",170,ME["coat"])+p("M 316 640 L 500 600 L 520 670 L 336 720 Z",ME["coatS"],6)+p("M 210 330 Q 170 500 270 620 Q 380 690 470 590 Q 500 470 440 330 Z",c,8)
    s+="".join(limb(f"M 330 {250+k*70} Q 190 {262+k*70} 128 {256+k*70}",54,c) for k in range(4))+p("M 176 60 Q 176 36 200 36 H 420 Q 444 36 444 60 V 520 Q 444 544 420 544 H 200 Q 176 544 176 520 Z","#16181f",9)+p("M 192 78 H 428 V 500 H 192 Z","#0f2036",4)
    tx=lambda x,y,t,z,f: f'<text x="{x}" y="{y}" font-family="Arial" font-weight="900" font-size="{z}" text-anchor="middle" fill="{f}">{t}</text>'
    if kind=="999": s+=tx(310,170,"999",86,"#fff")+tx(310,220,"calling...",30,"#8fd0ff")+e(310,420,44,44,"#d23a3a",5)+line("M 288 424 Q 310 404 332 424",12,"#fff")
    else: s+=tx(310,134,"CAN'T SPEAK?",28,"#8fd0ff")+tx(310,176,"PRESS",40,"#fff")+tx(310,300,"55",136,"#ffd83a" if kind=="55b" else "#fff")+''.join(p(f"M {218+(k%3)*66} {336+(k//3)*52} h 52 v 40 h -52 Z","#ffd83a" if (k==4 and kind=="55b") else "#29405e",3)+tx(244+(k%3)*66,366+(k//3)*52,str(k+1),28,"#10161f" if (k==4 and kind=="55b") else "#fff") for k in range(9))
    for k in range(4): y=236+k*70; s+=finger([(108,y+34),(118,y+6),(158,y-4),(208-(k==0)*8,y+4)],56,44,c,"#e3bfa4",0,6)
    q=(330,410) if kind=="55b" else (420,360)
    return s+finger([(440,600),(500,500),(476,420),q],82,54,c,"#e3bfa4",0,7)+f'<ellipse cx="436" cy="604" rx="46" ry="30" fill="{c}" filter="url(#bl9)"/>'
def print_():  # a red glove print, wet
    r=random.Random(2); g=''.join(f'<path d="M {x0} {y0} Q {x1} {y1} {x2} {y2}" stroke="{RED}" stroke-width="{w}" stroke-linecap="round" fill="none" opacity=".93"/>' for x0,y0,x1,y1,x2,y2,w in ((228,330,196,240,176,150,46),(276,310,262,200,256,96,50),(326,312,330,200,340,104,48),(372,336,392,250,412,176,42),(222,420,150,400,104,340,48)))
    g+=f'<path d="M 206 350 Q 300 290 392 350 Q 410 470 340 530 Q 260 560 214 490 Q 190 420 206 350 Z" fill="{RED}" opacity=".93"/>'+soft("M 260 380 Q 310 350 350 400 Q 340 470 290 470 Z","#3a0509",.7)+''.join(line(f"M {x} {y} q {r.uniform(-5,5):.0f} 60 0 {L}",w,RED,.92) for x,y,L,w in ((236,500,190,13),(290,540,250,16),(342,520,150,11),(180,170,90,9),(388,300,120,9)))
    return g+''.join(e(r.uniform(60,520),r.uniform(60,680),(q:=r.uniform(4,13)),q,RED) for _ in range(26))
if __name__=="__main__":
    save("cctv1",{**{f"k_{m}":(760,1500,-60,man(m)) for m in ("back","wipe","front","wave1","wave2","drag","keys")},"face":(700,620,0,paper(350,320,1.2,"face")),"body":(920,320,0,sheet_()),"bundle":(660,300,0,bundle()),"ph999":(620,800,0,phone("999")),"ph55":(620,800,0,phone("55")),"ph55b":(620,800,0,phone("55b")),"print":(580,820,0,print_()),"spat":(700,900,0,splat(110,250,70,170,13,5)+splat(600,640,70,160,4,5)+splat(560,120,90,60,9,2)),
      **{n:(700,1200,-60,hero(m,ME,"short",ps,VEST if ps=="down" else "")) for n,m,ps in (("g_look","look","down"),("g_blink","blink","down"),("g_side","side","down"),("g_shock","shock","hands"),("g_stare","shock","down"),("g_sideL","shockL","down"),("g_calm","calm","down"))}},1.3)
