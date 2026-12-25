"""Rain drawings -> public/rain1/*.png, painted kit."""
exec(open("kit/draw.py").read())
import random
_hero=hero
def hero(*a,**k): return _hero(*a,**k).replace("#f3ede3","#d6d2c8")
NATE=dict(skin="#b98563",shade="#74473a",iris="#6a7f4d",lip="#8a4a44",hair="#1d1718",hairlight="#54413c",coat="#8a4b3c",coatS="#552c28",coatL="#c98a6c",legs="#34384a",shoe="#5a3b2a",hand="#ab7656")
Y,YS,YL="#d9a520","#8a5a14","#ffe58a"; SK,SKS="#a3b3aa","#4b5d62"
def wetlines(n,x0,x1,y0,y1,seed): r=random.Random(seed); return ''.join(line(f"M {r.uniform(x0,x1):.0f} {(y:=r.uniform(y0,y1)):.0f} q {r.uniform(-6,6):.0f} 26 {r.uniform(-4,4):.0f} {r.uniform(30,80):.0f}",r.uniform(3,6),"#fff6cf",.55) for _ in range(n))
def palm(k=1.0):  # pale swollen hand, palm to the glass, drawn around 0,0 with the fingers up
    g=''.join(finger([(q*20,-20),(q*31,-84),(q*41,-146-(2-abs(q))*12),(q*47,-206-(2-abs(q))*20)],36,27,SK,"#5b5a4c",.4,5) for q in (-1.5,-.5,.5,1.5))+finger([(40,34),(88,-2),(118,-54)],36,27,SK,"#5b5a4c",.4,5)
    g+=p("M -46 -34 Q -66 40 -42 104 Q 0 128 44 104 Q 66 44 46 -34 Q 0 -60 -46 -34 Z",SK,6)+soft("M 4 -40 Q 70 -30 60 50 L 44 106 L 10 112 Z",SKS,.5)+line("M -34 10 Q 0 40 34 -2 M -36 38 Q -4 66 20 92 M -6 -24 Q -14 30 -30 74",4,"#5f7270",.8)
    return f'<g transform="scale({k})">{g}</g>'
def man(mode):
    s=""
    for m in (-1,1):  # legs and wellies
        x=350+m*74; s+=limb(f"M {x} 1150 V 1370",82,"#22303a")+p(f"M {x-50} 1270 L {x-46} 1400 Q {x-60*(m<0)-40} 1470 {x-62*(m<0)-44} 1486 H {x+62*(m>0)+46} Q {x+60*(m>0)+40} 1440 {x+48} 1400 L {x+50} 1270 Z","#1f3b35",7)+line(f"M {x-36} 1296 V 1390",7,"#7fb3a3",.55)+line(f"M {x-60} 1474 H {x+60}",6,"#0b1512",.8)
    C="M 236 420 Q 350 372 464 420 Q 520 640 540 900 Q 556 1080 572 1232 Q 350 1290 128 1232 Q 144 1080 160 900 Q 180 640 236 420 Z"
    s+=p(C,Y,8)+clip("c"+mode,C,soft("M 410 400 Q 470 800 460 1300 L 620 1300 L 560 400 Z",YS,.8)+soft("M 130 1130 Q 350 1200 580 1120 V 1300 H 120 Z",YS,.65)+soft("M 214 470 Q 180 800 176 1180 L 236 1190 Q 230 800 262 470 Z",YL,.6)+''.join(line(q,6,YS,.75) for q in ("M 262 640 Q 236 900 232 1240","M 300 900 Q 296 1080 306 1260","M 430 660 Q 470 900 478 1240","M 398 960 Q 408 1100 402 1260"))+wetlines(26,170,530,450,1180,3)+line("M 128 1206 Q 350 1262 572 1206",5,YS,.8))
    s+=line("M 350 470 V 1262",7,YS,.9)+line("M 366 470 V 1262",4,YL,.5)
    for y in (560,720,880,1040): s+=e(350,y,17,17,"#23262e",5)+e(345,y-5,5,4,"#aab4c4")
    for m in (-1,1):  # sleeves: nothing comes out of them but water, until the end
        up=mode=="grin"; P=[(350+m*128,476),(350+m*214,650),(350+m*196,900)] if not up else [(350+m*128,476),(350+m*270,560),(350+m*214,360)]
        s+=limb(f"M {P[0][0]} {P[0][1]} Q {P[1][0]} {P[1][1]} {P[2][0]} {P[2][1]}",104,Y)+line(f"M {P[0][0]-m*8} {P[0][1]+30} Q {P[1][0]-m*20} {P[1][1]} {P[2][0]-m*26} {P[2][1]-6}",15,YS,.6)+line(f"M {P[0][0]+m*30} {P[0][1]} Q {P[1][0]+m*22} {P[1][1]} {P[2][0]+m*24} {P[2][1]}",8,YL,.6)
        X,Yy=P[2]
        if up: s+=f'<g transform="translate({X} {Yy-96}) rotate({m*8}) scale({m*.62} .62)">'+palm()+'</g>'+p(f"M {X-62} {Yy-36} Q {X} {Yy-58} {X+62} {Yy-36} L {X+58} {Yy+18} Q {X} {Yy+2} {X-58} {Yy+18} Z",Y,6)
        else: s+=p(f"M {X-60} {Yy-10} Q {X} {Yy+14} {X+60} {Yy-10} L {X+66} {Yy+58} Q {X} {Yy+86} {X-66} {Yy+58} Z",Y,7)+e(X,Yy+62,56,17,"#120d0a",5)
    H="M 350 62 Q 540 74 530 290 Q 524 420 452 470 Q 350 512 248 470 Q 176 420 170 290 Q 160 74 350 62 Z"; O="M 350 136 Q 466 146 462 296 Q 456 416 350 446 Q 244 416 238 296 Q 234 146 350 136 Z"
    s+=p(H,Y,8)+clip("h"+mode,H,soft("M 430 60 Q 560 200 470 500 L 620 480 L 600 40 Z",YS,.8)+soft("M 210 150 Q 250 80 340 78 Q 270 130 224 240 Z",YL,.8)+wetlines(9,186,250,120,400,5)+wetlines(7,456,520,140,380,8))
    F="#050608" if mode=="far" else SK
    s+=p(O,F,7)
    if mode=="far": s+=clip("o"+mode,O,soft("M 280 352 Q 350 408 420 352 Q 392 420 350 424 Q 308 420 280 352 Z","#cfd2bf",.85,4)+''.join(line(f"M {x} {366+abs(0)} v 40",4,"#0a0c10",.9) for x in range(296,412,15))+e(312,268,5,5,"#e9efe0")+e(388,268,5,5,"#e9efe0"))
    else:
        g=soft("M 238 130 H 462 V 214 Q 350 250 238 214 Z","#06080c",.92)+soft("M 410 180 Q 470 300 400 450 H 500 V 160 Z",SKS,.85)+soft("M 236 300 Q 262 420 330 450 H 220 Z",SKS,.6)+pits((302,398),266,36,"#1b262b")+line("M 340 300 q -8 26 -14 30 q 8 9 15 3 M 360 300 q 8 26 14 30 q -7 9 -14 3",5)
        g+=teeth(350,338 if mode=="grin" else 348,428 if mode=="grin" else 392,92 if mode=="grin" else 78,14)
        g+=''.join(line(q,3.5,"#4a6a70",.7) for q in ("M 262 300 q 14 16 8 40","M 438 300 q -14 16 -8 40","M 276 226 q 20 -12 44 -4","M 424 226 q -20 -12 -44 -4"))
        s+=clip("o"+mode,O,g)
    s+=line("M 350 136 Q 466 146 462 296 Q 456 416 350 446 Q 244 416 238 296 Q 234 146 350 136 Z",5,"#7a4e12",.8)+line("M 318 450 q -8 60 -18 90 M 382 450 q 8 50 16 78",6,"#e9e2cc")
    return s
if __name__=="__main__":
    save("rain1",{**{f"m_{m}":(700,1500,30,man(m)) for m in ("far","near","grin")},"hand":(420,560,0,f'<g transform="translate(196 350) scale(1.18)">{palm()}</g>'),
      **{n:(700,1200,-60,hero(m,NATE,"short",ps)) for n,m,ps in (("n_calm","calm","down"),("n_blink","blink","down"),("n_look","look","down"),("n_shock","shock","hands"),("n_side","shockL","hands"),("n_stare","shock","down"))}},1.4)
