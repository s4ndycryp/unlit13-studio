"""Painted basin and your feet in the bath (user, 27 Dec: props must not look like building blocks) -> public/breath1/{sink,feet}.png"""
exec(open("count1/poses.py").read().split("\nif __name__")[0])
W_,WS,WL="#e9e2cc","#7d7466","#fffdf0"; CH,CHS,CHL="#9fb0b8","#3c4a55","#eef8fb"; SKN,SKS,SKH="#a8755a","#5f3a34","#d9a688"
def sink():  # 1000x1300, floor at the bottom, basin rim about y 420
    P="M 400 640 Q 420 900 380 1200 Q 372 1280 340 1294 H 660 Q 628 1280 620 1200 Q 580 900 600 640 Z"
    s=p(P,W_,9)+clip("pd",P,soft("M 540 620 Q 560 960 560 1300 H 700 V 620 Z",WS,.85)+soft("M 430 660 Q 440 940 420 1240 H 460 Q 480 940 470 660 Z",WL,.8))
    B="M 90 440 Q 80 400 140 392 H 860 Q 920 400 910 440 C 900 600 770 700 640 716 H 360 C 230 700 100 600 90 440 Z"
    s+=p(B,W_,10)+clip("bs",B,soft("M 700 380 Q 740 600 520 730 H 960 V 380 Z",WS,.8)+soft("M 130 470 Q 180 620 340 680 L 360 650 Q 230 590 190 460 Z",WL,.9)+line("M 604 560 l 24 34 -10 30 26 40 M 628 594 l 30 6",4,"#6b5f4c",.8)+soft("M 470 470 q 30 -10 60 0 l -10 230 h -40 Z","#a8763a",.35))
    # rim and the hollow, seen a little from above
    s+=e(500,420,404,66,"#f6f0dd",9)+e(500,428,340,46,"#b9bfae",7)+f'<ellipse cx="500" cy="440" rx="300" ry="30" fill="#7f8f8a" opacity=".75" filter="url(#bl9)"/>'+e(500,446,30,9,"#1a1c22",5)+line("M 480 446 h 40 M 500 440 v 12",3,"#9aa6a8")+f'<path d="M 484 400 Q 500 420 494 442 H 508 Q 512 418 516 400 Z" fill="#a8763a" opacity=".5"/>'
    # taps: porcelain-capped cross handles
    def cross(x,c,L): return p(f"M {x-20} 372 L {x-13} 296 H {x+13} L {x+20} 372 Z",CH,7)+line(f"M {x-6} 304 L {x-9} 364",5,CHL,.9)+limb(f"M {x-50} 280 H {x+50}",20,CH)+limb(f"M {x} 262 V 300",20,CH)+line(f"M {x-44} 275 H {x-14} M {x+18} 275 H {x+46}",4,CHL,.9)+e(x,278,25,22,"#fbf6e6",6)+e(x,278,16,14,c,3)+f'<text x="{x}" y="287" font-family="DejaVu Sans" font-weight="bold" font-size="24" text-anchor="middle" fill="#fff">{L}</text>'+p(f"M {x-30} 366 H {x+30} L {x+36} 386 H {x-36} Z",CHS,5)
    s+=cross(300,"#b8322c","H")+cross(700,"#2f62b0","C")
    A="M 500 372 V 226 Q 500 158 450 158 Q 400 158 400 226"  # swan neck
    s+=p("M 462 366 H 538 L 546 390 H 454 Z",CHS,6)+limb(A,40,CH)+line("M 488 366 V 228 Q 488 172 450 170 Q 414 172 412 214",7,CHL,.9)+line("M 512 362 V 226 Q 510 146 450 144",6,CHS,.7)+p("M 374 222 H 426 L 430 262 H 370 Z",CH,7)+e(400,262,24,7,"#141820",4)+p("M 480 300 H 520 V 326 H 480 Z","#c9a24a",5)
    # beaker with two brushes, toothpaste, cracked soap
    s+=limb("M 814 330 L 846 150",13,"#e8e2d0")+p("M 836 156 L 862 86 L 884 94 L 860 164 Z","#2f8f8a",5)+''.join(line(f"M {846+i*7} {146-i*20} l 26 9",5,"#f6f2e4") for i in range(3))+limb("M 786 330 L 752 176",13,"#d8b23a")+p("M 740 182 L 724 112 L 746 106 L 764 176 Z","#d8b23a",5)+''.join(line(f"M {748-i*6} {168-i*20} l -26 7",5,"#f6f2e4") for i in range(3))
    G="M 744 284 L 758 398 Q 800 410 842 398 L 856 284 Z"; s+=f'<path d="{G}" fill="#a9d2cf" opacity=".85"/>'+line(G,7)+e(800,284,56,11,"#d6ece6",5)+line("M 766 306 L 774 380",7,"#fff",.7)+line("M 762 340 Q 800 352 840 340",4,"#4f8a88",.8)
    s+=p("M 120 392 Q 126 354 176 350 H 232 Q 268 356 264 392 Q 190 408 120 392 Z","#d98f9a",6)+soft("M 200 350 Q 260 360 262 396 H 210 Z","#8c4a5c",.6)+line("M 156 370 q 30 -8 60 2 M 180 352 l 8 20 -6 16",3,K,.5)
    return s
def feet():  # 1000x1000 from above, toes up, half under water
    s=""
    for m in (-1,1):
        X=lambda v: 500+m*v
        L=f"M {X(96)} 1010 Q {X(70)} 800 {X(84)} 650 Q {X(180)} 620 {X(290)} 660 Q {X(330)} 820 {X(330)} 1010 Z"
        F=f"M {X(112)} 700 C {X(120)} 560 {X(70)} 430 {X(72)} 320 Q {X(150)} 250 {X(262)} 340 C {X(280)} 470 {X(236)} 560 {X(262)} 700 Z"
        s+=soft(f"M {X(60)} 300 Q {X(170)} 190 {X(300)} 330 L {X(300)} 760 H {X(80)} Z","#123c48",.5)
        T=[(104,262,41,58),(166,250,27,43),(208,268,24,39),(245,294,22,35),(278,326,20,31)]
        s+=''.join(e(X(a),b,rx,ry,SKN,7)+e(X(a),b-ry*.42,rx*.56,ry*.34,"#ecd0bc",3.5)+line(f"M {X(a)-rx*.5} {b+ry*.2} q {rx*.5} 7 {rx} 0 M {X(a)-rx*.45} {b+ry*.42} q {rx*.45} 6 {rx*.9} 0",3,K,.45) for a,b,rx,ry in T[::-1])
        s+=p(F,SKN,8)+clip(f"ft{m}",F,soft(f"M {X(200)} 300 Q {X(300)} 480 {X(210)} 720 H {X(330)} V 300 Z",SKS,.8)+soft(f"M {X(96)} 340 Q {X(140)} 440 {X(140)} 640 L {X(176)} 640 Q {X(170)} 440 {X(130)} 330 Z",SKH,.7)+''.join(line(f"M {X(a)} 330 Q {X(a+4)} 420 {X(160+(a-160)*.4)} 540",4,SKS,.55) for a in (112,166,208,242))+line(f"M {X(130)} 650 q {m*50} 20 {m*110} -6",4,K,.45)+line(f"M {X(190)} 470 q {m*20} 40 {m*4} 90",4,"#5a6a8a",.45))
        s+=p(L,"#e9edf2",9)+clip(f"lg{m}",L,''.join(p(f"M {X(q)} 600 L {X(q+22)} 600 L {X(q+26)} 1020 H {X(q-4)} Z","#4f78b8",0) for q in (84,136,188,240,292))+soft(f"M {X(250)} 620 Q {X(300)} 820 {X(270)} 1020 H {X(360)} V 620 Z","#26304f",.7)+line(f"M {X(110)} 760 q {m*60} 30 {m*120} -4 M {X(150)} 880 q {m*70} 24 {m*130} -10",5,K,.4))+line(L,9)+p(f"M {X(80)} 652 Q {X(180)} 616 {X(292)} 660 L {X(296)} 700 Q {X(180)} 654 {X(76)} 694 Z","#4f78b8",7)
    return s
if __name__=="__main__":
    save("breath1",{"sink":(1000,1300,0,sink()),"feet":(1000,1000,0,feet())},1.6)
    from PIL import Image
    W=Image.new("RGB",(1300,800),"#4a5a78")
    for i,n in enumerate(("sink","feet")): im=Image.open(f"public/breath1/{n}.png"); im.thumbnail((640,790)); W.paste(im,(i*640,0),im)
    W.save("out/new2/props.jpg")
