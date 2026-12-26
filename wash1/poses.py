"""Launderette drawings -> public/wash1/*.png, painted kit. The customer: a long wet coat and a white pillowcase over his head, two iron scorch marks burned where the eyes go. Stains and drips only, no wounds."""
exec(open("kit/draw.py").read())
import random
_hero=hero
def hero(*a,**k): return _hero(*a,**k).replace("#f3ede3","#d6d2c8")
ME=dict(skin="#d9a888",shade="#94604f",iris="#4f7f63",lip="#ab625f",hair="#c79a4a",hairlight="#f0d38a",coat="#6b4b93",coatS="#33214f",coatL="#a88bd0",legs="#3a4152",shoe="#e0dccf",hand="#cf9d7d")
TAG=p("M 390 440 h 72 v 44 h -72 Z","#f0ead8",4)+f'<text x="426" y="472" font-family="Arial" font-weight="900" font-size="28" text-anchor="middle" fill="#7a1a2a">LEE</text>'
TORN=p("M 390 440 l 18 6 l 16 -8 l 20 8 l 18 -4 l -4 44 l -20 -6 l -16 8 l -18 -8 l -14 4 Z","#33214f",3)+line("M 390 440 l -8 -14 M 462 442 l 10 -12 M 458 484 l 12 10 M 394 484 l -10 12 M 424 446 l 4 -16",3,"#cbb8e6")+e(396,446,5,5,"#c9ccd2",2)
RED,DR="#8e0f18","#5a0810"; CO,COS,COL="#3d4a45","#141c1d","#7f938a"; PC,PCS="#e4dfd2","#8f8a86"; G,GS="#c7c2b2","#7a766c"
def splat(cx,cy,w,h,seed,n=12):
    r=random.Random(seed); s=""
    for _ in range(n):
        x,y,q=cx+r.uniform(-w,w),cy+r.uniform(-h,h),r.uniform(5,20); s+=f'<ellipse cx="{x:.0f}" cy="{y:.0f}" rx="{q:.0f}" ry="{q*r.uniform(.6,1.1):.0f}" fill="{RED if r.random()<.6 else DR}" opacity=".88"/>'
        if r.random()<.5: s+=line(f"M {x:.0f} {y:.0f} q {r.uniform(-4,4):.0f} 30 0 {r.uniform(30,90):.0f}",r.uniform(4,8),RED,.85)
    return s
def iron(x,y,k,rot):  # scorch mark shaped like the bottom of an iron
    D="M 0 -58 C 34 -30 44 10 42 44 Q 0 58 -42 44 C -44 10 -34 -30 0 -58 Z"
    return f'<g transform="translate({x} {y}) rotate({rot}) scale({k})">'+soft("M 0 -74 C 50 -36 60 14 56 58 Q 0 76 -56 58 C -60 14 -50 -36 0 -74 Z","#8a4a16",.75)+p(D,"#1a0c06",5)+soft("M 0 -40 C 20 -20 28 10 26 30 Q 0 38 -26 30 C -28 10 -20 -20 0 -40 Z","#000",.9,4)+''.join(e(a,b,4,4,"#6a3312") for a,b in ((-20,30),(0,36),(20,30),(-26,8),(26,8),(-14,-18),(14,-18)))+'</g>'
def pillow(cx,cy,k,mode,blk=""):
    H="M 350 34 C 420 20 470 60 484 130 C 510 260 500 380 520 470 Q 480 452 452 486 Q 420 458 390 492 Q 350 462 312 492 Q 280 458 248 486 Q 220 452 180 470 C 200 380 190 260 216 130 C 230 60 280 20 350 34 Z"
    s=p(H,PC,8)+clip("pc"+mode+str(int(k*100)),H,soft("M 410 20 Q 470 250 420 500 L 560 500 V 10 Z",PCS,.85)+soft("M 180 420 Q 350 380 520 420 V 510 H 180 Z",RED,.62)+''.join(line(q,5,"#8c877c",.6) for q in ("M 262 80 Q 250 240 226 440","M 350 40 Q 356 90 344 120","M 440 90 Q 462 250 480 430","M 300 390 Q 296 440 306 480","M 404 390 Q 412 440 398 480"))+line("M 226 470 v -30 M 306 480 v -44 M 398 484 v -50 M 470 470 v -36",7,DR,.8))
    if mode=="back": return f'<g transform="translate({cx} {cy}) scale({k}) translate(-350 -270)">{s}</g>'
    s+=iron(292,212,.86,-8)+iron(414,208,.86,9)+e(292,222,6,6,"#ffb45a")+e(414,218,6,6,"#ffb45a")+e(292,222,18,18,"url(#redg)")+e(414,218,18,18,"url(#redg)")
    op=mode=="talk"
    s+=(p("M 270 318 Q 350 372 434 314 Q 420 398 352 404 Q 286 398 270 318 Z","#16080a",7) if op else "")+line("M 262 314 Q 350 376 442 310",9,"#2a1a14")+''.join(line(f"M {278+q*21} {316+30*math.sin((q+.5)/8*math.pi):.0f} l {-4+q} {34 if not op else 60}",6,"#2a1a14") for q in range(8))
    return f'<g transform="translate({cx} {cy}) scale({k}) translate(-350 -270)">{s}</g>'
def man(mode):
    s=""
    for m in (-1,1): x=350+m*70; s+=limb(f"M {x} 1150 V 1380",96,"#20262c")+p(f"M {x-54} 1330 L {x-52} 1410 Q {x-60*(m<0)-50} 1460 {x-64*(m<0)-50} 1488 H {x+64*(m>0)+50} Q {x+60*(m>0)+50} 1450 {x+52} 1410 L {x+54} 1330 Z","#15171b",7)+line(f"M {x-50} 1474 h 100",5,"#5e666e",.7)
    B="M 226 430 Q 350 370 474 430 Q 556 680 580 1300 Q 350 1370 120 1300 Q 144 680 226 430 Z"; s+=p(B,CO,8)+clip("cb"+mode,B,soft("M 430 400 L 440 1380 H 640 V 400 Z",COS,.85)+soft("M 200 480 Q 170 800 160 1280 L 220 1290 Q 226 800 254 480 Z",COL,.45)+''.join(line(f"M {250+k*50} 760 Q {236+k*56} 1020 {214+k*66} 1300",6,COS,.6) for k in range(5))+("" if mode=="plain" else splat(350,1200,190,80,4,9)+soft("M 110 1220 Q 350 1160 590 1220 V 1380 H 110 Z",RED,.4)))
    if mode not in("back","plain"): s+=line("M 350 470 V 1330",8,COS)+''.join(e(372,y,13,13,"#1a1d20",4) for y in (560,690,820,950,1080))+p("M 276 420 L 350 560 L 424 420 L 470 450 L 392 600 L 350 580 L 308 600 L 230 450 Z",CO,6)
    else: s+=line("M 350 480 V 1330",5,COS,.6)+p("M 230 760 H 470 V 806 H 230 Z",COS,6)+e(270,783,12,12,"#8a8f86",3)+e(430,783,12,12,"#8a8f86",3)
    s+=limb("M 222 480 Q 130 650 164 860",116,CO)
    if mode=="reach": s+=hand(164,890,0,G,1,.3,True)+limb("M 478 480 Q 620 560 640 430",112,CO)+p("M 584 400 L 700 404 L 694 462 L 580 454 Z",COS,5)+f'<g transform="translate(642 396) scale(1.5) translate(-642 -396)">{hand(642,396,182,G,-1,1)}</g>'
    else: s+=limb("M 478 480 Q 570 650 536 860",116,CO)+hand(164,890,2,G,1,.2,True)+hand(536,890,-2,G,-1,.2,True)+("" if mode=="plain" else line("M 160 966 v 34 M 540 966 v 40",7,RED,.9))
    if mode=="plain":  # just a man in a hat, seen from behind
        s+=p("M 306 330 L 300 440 Q 350 470 400 440 L 394 330 Z","#a87a62",6)+p("M 252 210 Q 250 380 350 392 Q 450 380 448 210 Z","#6d655c",7)+''.join(line(f"M {272+k*22} 250 q {-4+k} 60 {4-k*1.4:.0f} 116",4,"#3d3833",.6) for k in range(8))
        for m in (-1,1): s+=p(f"M {350+m*96} 230 q {m*30} 10 {m*8} 66 Z","#b5866c",5)
        s+=p("M 236 432 Q 350 380 464 432 L 452 486 Q 350 440 248 486 Z",COS,6)
        return s+p("M 254 214 Q 250 70 300 60 Q 350 86 400 60 Q 450 70 446 214 Z","#2c2a2e",8)+line("M 256 190 Q 350 214 444 190",22,"#5a4636")+p("M 160 216 Q 350 160 540 216 Q 560 250 350 250 Q 140 250 160 216 Z","#353237",8)
    return s+pillow(350,250,.92,mode)
def bag(): return p("M 90 520 Q 40 300 130 200 Q 190 150 200 110 H 300 Q 310 150 370 200 Q 460 300 410 520 Q 250 560 90 520 Z","#c9c3b0",8)+clip("bg","M 90 520 Q 40 300 130 200 Q 190 150 200 110 H 300 Q 310 150 370 200 Q 460 300 410 520 Q 250 560 90 520 Z",soft("M 290 100 Q 420 300 340 560 H 480 V 100 Z","#6f6a5c",.8)+soft("M 90 500 Q 250 470 410 500 V 560 H 80 Z",RED,.35))+line("M 196 130 Q 250 156 304 130",12,"#7a5a32")+p("M 200 110 Q 180 60 220 50 Q 250 80 280 50 Q 320 60 300 110 Z","#c9c3b0",6)
def spray(on):  # my hand on the trigger of the police bottle
    c=ME["hand"]; s=limb("M 420 800 Q 400 700 370 620",150,ME["coat"])+p("M 290 640 L 460 596 L 482 664 L 312 712 Z",ME["coatS"],6)
    s+=p("M 200 300 Q 200 262 244 250 H 356 Q 400 262 400 300 V 640 Q 400 668 372 668 H 228 Q 200 668 200 640 Z","#dfe8ec",8)+soft("M 330 260 Q 360 460 330 660 L 398 660 V 270 Z","#7f98a6",.8)+soft("M 206 420 H 394 V 660 H 206 Z","#4fb6ff",.55)+p("M 262 200 H 338 V 254 H 262 Z","#27384e",6)+p("M 150 128 H 372 Q 404 134 404 168 L 396 204 H 262 L 250 176 H 150 Z","#27384e",7)+p("M 118 134 H 156 V 172 H 118 Z","#d9443a",5)
    s+=p("M 214 470 H 386 V 586 H 214 Z","#f4f6f2",4)+p("M 214 470 H 386 V 502 H 214 Z","#1d4f8a",0)+f'<text x="300" y="494" font-family="Arial" font-weight="900" font-size="24" text-anchor="middle" fill="#fff">POLICE</text><text x="300" y="546" font-family="Arial" font-weight="900" font-size="33" text-anchor="middle" fill="#14202c">LUMINOL</text>'
    q=26 if on else 0
    s+=p(f"M 246 196 Q {204+q} 236 {216+q} 300 L {240+q} 296 Q {236+q} 246 270 214 Z","#d9443a",6)
    s+=p("M 384 250 Q 452 290 460 420 Q 468 560 444 640 Q 408 660 400 560 Z",c,8)
    for k in range(3): s+=finger([(420,330+k*62),(330,318+k*62),(252,322+k*62),(216,344+k*62)] if k else [(420,290),(330,262),(258+q,266),(222+q,290)],56,44,c,"#ecc7b0",0,6)
    s+=finger([(436,330),(430,240),(380,184),(312,168)],66,48,c,"#ecc7b0",0,6)+f'<ellipse cx="428" cy="350" rx="36" ry="112" fill="{c}" filter="url(#bl9)"/>'
    if on: s+=''.join(e(random.Random(k).uniform(-10,110),random.Random(k+50).uniform(60,240),random.Random(k+9).uniform(3,9),random.Random(k+9).uniform(3,9),"#a8e4ff",0,'opacity=".85"') for k in range(46))
    return s
if __name__=="__main__":
    save("wash1",{**{f"c_{m}":(760,1500,-60,man(m)) for m in ("plain","front","talk","reach")},"face":(700,640,0,pillow(350,330,1.2,"front")),"bag":(500,580,0,bag()),"spray0":(620,800,0,spray(False)),"spray1":(620,800,0,spray(True)),
      **{n:(700,1200,-60,hero(m,ME,"short",ps,("" if ps!="down" else TORN if n in("g_stare","g_sideL") else TAG))) for n,m,ps in (("g_look","look","down"),("g_blink","blink","down"),("g_side","side","down"),("g_shock","shock","hands"),("g_stare","shock","down"),("g_sideL","shockL","down"),("g_calm","calm","down"))}},1.3)
