"""Taxi drawings -> public/taxi1/*.png, painted kit. The fare: a yellow oilskin with the hood up, and under it a head wrapped like a parcel in brown paper and string, addressed to the driver's own house. Drips and stains only, no wounds."""
exec(open("kit/draw.py").read())
import random
_hero=hero
def hero(*a,**k): return _hero(*a,**k).replace("#f3ede3","#d6d2c8")
ME=dict(skin="#d3a184",shade="#8c5a48",iris="#5a7390",lip="#9c5a52",hair="#3a2a24",hairlight="#7a5a48",coat="#2f6a62",coatS="#143a38",coatL="#6fb0a2",legs="#3a4152",shoe="#e0dccf",hand="#c99678")
RED,DR="#8e0f18","#5a0810"; O,OS,OL="#c9962a","#6d4712","#f0cc6a"; PB,PBS,PBL="#b98a55","#6a4523","#dcb482"; G,GS="#2a2c33","#0f1014"
CAP=p("M 212 214 Q 196 96 350 84 Q 504 96 488 214 Q 420 178 350 180 Q 280 178 212 214 Z","#5b5f6b",8)+soft("M 400 92 Q 500 110 486 208 L 430 190 Z","#2c2e38",.7)+p("M 206 206 Q 350 146 494 206 Q 520 236 488 238 Q 350 184 212 238 Q 180 236 206 206 Z","#474b57",7)+e(350,86,12,8,"#474b57",4)+line("M 350 92 Q 280 110 256 176 M 350 92 Q 420 110 444 176",4,"#2c2e38",.6)
def drips(xs,y,r,k=1): return ''.join(line(f"M {x} {y} q {r.uniform(-3,3):.0f} 20 0 {r.uniform(24,80)*k:.0f}",r.uniform(6,11),RED,.92)+e(x,y+r.uniform(60,86)*k,6,9,RED) for x in xs)
def parcel(cx,cy,k,mode):
    H="M 206 96 L 350 66 L 498 100 L 520 250 L 500 420 L 430 486 L 270 488 L 200 424 L 182 256 Z"
    s=p(H,PB,9)+clip("ph"+mode+str(int(k*100)),H,soft("M 410 60 L 380 500 H 560 V 60 Z",PBS,.7)+soft("M 200 100 L 330 70 L 250 250 L 190 250 Z",PBL,.6)+soft("M 180 420 Q 350 360 520 420 V 500 H 180 Z",RED,.8)
      +''.join(line(q,5,PBS,.7) for q in ("M 206 96 L 268 190 L 182 256","M 498 100 L 440 180 L 520 250","M 268 190 L 440 180","M 200 424 L 280 380 L 270 488","M 500 420 L 424 384 L 430 486","M 230 300 L 210 380","M 480 290 L 492 380"))
      +p("M 196 300 L 250 284 L 262 322 L 206 340 Z","#d9cfae",3,PBS,'opacity=".7"')+drips((250,300,356,410,456),432,random.Random(5),.5))
    s+=p("M 276 112 L 432 106 L 436 176 L 280 184 Z","#f3ecd8",5)+f'<g transform="rotate(-2.4 356 145)"><text x="356" y="140" font-family="Arial" font-weight="900" font-size="30" text-anchor="middle" fill="#1c1d26">14 ASH</text><text x="356" y="170" font-family="Arial" font-weight="900" font-size="30" text-anchor="middle" fill="#1c1d26">LANE</text></g>'
    s+=line("M 184 200 Q 350 186 516 194",13,"#3a2a18")+line("M 184 200 Q 350 186 516 194",7,"#e6dcc0")+line("M 350 68 L 352 108 M 354 180 L 352 200",13,"#3a2a18")+line("M 350 68 L 352 108 M 354 180 L 352 200",7,"#e6dcc0")
    for d in ("M 350 66 Q 270 0 246 40 Q 250 84 350 66","M 350 66 Q 430 0 456 40 Q 450 84 350 66","M 350 66 Q 310 100 290 96","M 350 66 Q 396 98 416 90"): s+=line(d,14,"#3a2a18")+line(d,8,"#e6dcc0")
    for x,m in ((276,-1),(428,1)):   # torn eye holes: paper curls, a pale wet eye staring out
        s+=p(f"M {x-46} {262+m*4} L {x-20} 226 L {x+6} 236 L {x+30} 222 L {x+48} {262-m*4} L {x+26} 296 L {x-4} 288 L {x-26} 304 Z","#0c0607",7)+e(x,262,25,25,"#e9e4d2",3)+e(x+2,264,9,9,"#0a0a0c")+e(x-4,256,4,4,"#ffffff")+line(f"M {x-24} 258 q 8 4 12 2 M {x+24} 268 q -8 2 -12 0 M {x-6} 284 q 2 -8 4 -10",2.5,"#b3202c",.9)
        s+=p(f"M {x-20} 226 L {x+6} 236 L {x-8} 210 Z",PBL,4)+p(f"M {x-26} 304 L {x-4} 288 L {x-2} 316 Z",PBL,4)
    op=mode=="open"; M="M 252 356 L 290 346 L 330 366 L 372 350 L 414 364 L 456 342 L 440 404 L 396 420 L 350 408 L 306 424 L 266 402 Z" if op else "M 254 366 L 300 358 L 350 372 L 404 358 L 454 354 L 440 380 L 396 388 L 350 394 L 300 386 L 266 386 Z"
    s+=p(M,"#0c0607",7)+(teeth(352,358,412,150,10) if op else "")+''.join(line(f"M {276+q*30} {338+(q%2)*6} L {272+q*30} {(424 if op else 402)-(q%2)*4}",11,"#3a2a18")+line(f"M {276+q*30} {338+(q%2)*6} L {272+q*30} {(424 if op else 402)-(q%2)*4}",6,"#e6dcc0") for q in range(6))
    return f'<g transform="translate({cx} {cy}) scale({k}) translate(-350 -276)">{s}</g>'
HOODB="M 350 40 C 520 40 566 200 552 400 Q 540 520 470 560 H 230 Q 160 520 148 400 C 134 200 180 40 350 40 Z"
def hood(mode):   # the hood, black inside; the face only shows when he wants it to
    I="M 350 104 C 460 104 498 220 488 380 Q 470 500 350 520 Q 230 500 212 380 C 202 220 240 104 350 104 Z"
    s=p(HOODB,O,9)+clip("hb"+mode,HOODB,soft("M 440 30 Q 540 260 480 580 H 600 V 30 Z",OS,.8)+soft("M 180 160 Q 220 70 320 60 L 240 130 Q 196 220 196 400 L 160 400 Z",OL,.7))+p(I,"#0a0708",8)
    if mode=="hid": s+=clip("hi",I,soft("M 270 230 L 430 226 L 450 420 L 350 470 L 256 420 Z","#4a331d",.5,"9"))+e(306,300,5,5,"#cfc7b0")+e(396,298,5,5,"#cfc7b0")
    else: s+=clip("hi"+mode,I,parcel(350,316,.88,mode)+soft("M 200 90 H 500 V 190 Q 350 130 200 190 Z","#000",.6)+soft("M 200 190 Q 230 300 220 520 H 190 V 190 Z","#000",.6))
    return s+line("M 262 520 Q 256 580 268 640 M 440 520 Q 446 580 432 640",7,"#e6dcc0")+e(268,646,9,14,"#3a2a18",4)+e(432,646,9,14,"#3a2a18",4)
def lbl(x,y,r,k=1): return f'<g transform="translate({x} {y}) rotate({r}) scale({k})">'+line("M 0 -40 Q 6 -10 0 6",5,"#e6dcc0")+p("M -96 0 H 96 V 96 H -96 Z","#f3ecd8",5)+p("M -96 0 H 96 V 24 H -96 Z","#b3202c",0)+'<text x="0" y="19" font-family="Arial" font-weight="900" font-size="19" text-anchor="middle" fill="#fff">DELIVER BY HAND</text><text x="0" y="58" font-family="Arial" font-weight="900" font-size="34" text-anchor="middle" fill="#1c1d26">14 ASH</text><text x="0" y="88" font-family="Arial" font-weight="900" font-size="30" text-anchor="middle" fill="#1c1d26">LANE</text>'+soft("M 40 60 Q 80 50 96 96 H 30 Z",RED,.75)+'</g>'
def bag(o=False,lb=True):   # a long black holdall, soaked
    B="M 40 210 Q 30 96 110 84 Q 380 58 650 84 Q 730 96 720 210 Q 724 300 650 312 Q 380 336 110 312 Q 36 300 40 210 Z"
    s=line("M 250 90 Q 260 6 380 6 Q 500 6 510 90",20,GS)+p(B,G,9)+clip("bb"+str(o),B,soft("M 60 100 Q 380 70 700 100 L 690 140 Q 380 110 70 140 Z","#8d94a3",.6)+soft("M 40 250 Q 380 290 720 250 V 340 H 40 Z","#000",.7)+soft("M 90 280 Q 380 240 680 280 V 330 H 90 Z",RED,.5))
    for x in (190,570): s+=p(f"M {x-16} 76 H {x+16} V 316 H {x-16} Z","#4a4e5a",5)
    if o: s+=p("M 90 110 Q 380 60 670 110 Q 600 190 380 196 Q 160 190 90 110 Z","#060304",8)+soft("M 150 120 Q 380 90 610 120 Q 540 176 380 180 Q 220 176 150 120 Z",RED,.6)+''.join(line(f"M {104+k*28} {112-26*math.sin(k/20*math.pi):.0f} l 0 12",5,"#c9ccd2") for k in range(21))+line("M 92 112 Q 380 62 668 112",4,"#c9ccd2")
    else: s+=line("M 90 116 Q 380 92 670 116",10,"#c9ccd2")+line("M 90 116 Q 380 92 670 116",4,"#4a4e5a")+p("M 640 108 l 34 4 l 0 22 l -32 -4 Z","#c9ccd2",4)
    return s+(lbl(380,170,-4,1) if lb and not o else "")+drips((120,240,300,430,510,640),300,random.Random(8))
def sit(mode):   # him on the back seat, seen from the front
    s=""
    for m in (-1,1): x=380+m*120; s+=p(f"M {x-66} 760 Q {x} 720 {x+66} 760 L {x+54} 1120 H {x-54} Z","#23252d",8)+soft(f"M {x+10} 760 L {x+54} 760 V 1120 H {x+20} Z","#000",.6)+p(f"M {x-62} 1080 H {x+62} Q {x+80} 1170 {x+70} 1190 H {x-70} Q {x-80} 1170 {x-62} 1080 Z","#3a4a3c",8)+line(f"M {x-60} 1100 H {x+60}",7,"#8aa08a",.7)
    B="M 240 500 Q 380 440 520 500 Q 640 560 660 820 Q 380 880 100 820 Q 120 560 240 500 Z"; s+=p(B,O,9)+clip("st"+mode,B,soft("M 480 440 L 500 900 H 700 V 440 Z",OS,.8)+soft("M 210 520 Q 150 600 140 820 L 190 820 Q 200 640 260 520 Z",OL,.7)+''.join(line(q,6,OS,.6) for q in ("M 280 560 Q 260 700 250 830","M 480 560 Q 500 700 510 830"))+soft("M 90 760 Q 380 700 670 760 V 890 H 90 Z",RED,.45))+line("M 380 540 V 840",7,OS)+''.join(e(400,y,13,13,"#3a2a18",4) for y in (600,690,780))
    s+=f'<g transform="translate(30 10)">{hood("hid" if mode=="hid" else mode)}</g>'+f'<g transform="translate(0 700)">{bag(mode=="bagopen")}</g>'
    s+=limb("M 250 570 Q 90 680 150 800",116,O)+limb("M 510 570 Q 670 680 610 800",116,O)+hand(156,800,-14,G,1,.5,True)+hand(604,800,14,G,-1,.5,True)
    return s
def lean():   # him, leaning through the gap in the glass, one hand out
    B="M 236 500 Q 380 440 524 500 Q 640 560 670 1100 H 90 Q 120 560 236 500 Z"; s=p(B,O,9)+clip("ln",B,soft("M 480 440 L 500 1100 H 700 V 440 Z",OS,.8)+soft("M 210 520 Q 150 600 140 1000 L 190 1000 Q 200 640 260 520 Z",OL,.7))+line("M 380 540 V 1100",7,OS)
    s+=f'<g transform="translate(30 10)">{hood("open")}</g>'+limb("M 250 580 Q 80 640 60 800",120,O)+p("M 4 770 L 118 776 L 112 838 L 8 830 Z",OS,6)
    return s+f'<g transform="translate(60 836) scale(1.7) translate(-60 -836)">{hand(60,836,-14,G,1,1,True)}</g>'+drips((30,70,100),980,random.Random(3),.7)
if __name__=="__main__":
    save("taxi1",{"p_hid":(760,1400,-10,sit("hid")),"p_face":(760,1400,-10,sit("shut")),"p_lean":(760,1200,-10,lean()),"face":(700,640,0,parcel(350,330,1.2,"open")),"bag":(760,420,0,bag()),"bago":(760,420,0,bag(True)),
      **{n:(700,1200,-60,hero(m,ME,"short","down")) for n,m in (("g_look","look"),("g_blink","blink"),("g_side","side"),("g_stare","shock"),("g_sideL","shockL"),("g_calm","calm"))}},1.3)
