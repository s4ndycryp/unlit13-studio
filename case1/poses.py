"""Lost luggage drawings -> public/case1/*.png, painted kit. The Captain: a pilot who never landed, mirrored glasses with something moving behind them, a yellow drop-down oxygen mask strapped over a grin that's too wide for it. Stains and drips only, no wounds."""
exec(open("kit/draw.py").read())
import random
_hero=hero
def hero(*a,**k): return _hero(*a,**k).replace("#f3ede3","#d6d2c8")
ME=dict(skin="#e2b79a",shade="#96624e",iris="#4f6f8a",lip="#a85a54",hair="#d8b060",hairlight="#fff0b0",coat="#d9772a",coatS="#6e3210",coatL="#ffc080",legs="#2f3850",shoe="#3a3f4c",hand="#d6a88e")
BADGE=p("M 388 436 h 84 v 52 h -84 Z","#f0ead8",4)+f'<text x="430" y="473" font-family="Arial" font-weight="900" font-size="31" text-anchor="middle" fill="#1f3f7a">SAM</text>'
RED,DR="#8e0f18","#5a0810"; U,US,UL="#27345c","#0c1228","#7088c4"; GD,GDS="#e8bc4a","#7a5210"; Y,YS,YL="#f0b428","#8a5208","#fff0a0"; F,FS="#b9b4a6","#5c5a58"
def splat(cx,cy,w,h,seed,n=12):
    r=random.Random(seed); s=""
    for _ in range(n):
        x,y,q=cx+r.uniform(-w,w),cy+r.uniform(-h,h),r.uniform(5,18); s+=f'<ellipse cx="{x:.0f}" cy="{y:.0f}" rx="{q:.0f}" ry="{q*r.uniform(.6,1.1):.0f}" fill="{RED if r.random()<.6 else DR}" opacity=".9"/>'
        if r.random()<.5: s+=line(f"M {x:.0f} {y:.0f} q {r.uniform(-4,4):.0f} 26 0 {r.uniform(30,80):.0f}",r.uniform(4,8),RED,.88)
    return s
def wing(x,y,k): return f'<g transform="translate({x} {y}) scale({k})">'+"".join(p(f"M {m*8} 0 Q {m*50} -26 {m*96} -16 Q {m*76} 0 {m*88} 6 Q {m*60} 10 {m*66} 18 Q {m*30} 20 {m*8} 14 Z",GD,4) for m in (-1,1))+e(0,4,17,19,GD,4)+e(0,4,8,9,"#a3222c",2)+'</g>'
def chead(cx,cy,k,mode,u=""):
    H="M 350 100 C 470 100 520 190 512 310 C 504 440 440 530 350 536 C 260 530 196 440 188 310 C 180 190 230 100 350 100 Z"; id=mode+u+str(int(k*100)); op=mode=="open"
    s="".join(p(f"M {350+m*158} 286 q {m*36} -10 {m*24} 50 q {-m*8} 30 {-m*28} 26 Z",F,6) for m in (-1,1))
    s+=p(H,F,9)+clip("ch"+id,H,soft("M 430 90 Q 570 300 420 560 H 640 V 90 Z",FS,.85)+soft("M 190 420 Q 350 380 520 420 V 560 H 190 Z",RED,.45)+"".join(line(q,4,"#6a6664",.8) for q in ("M 214 380 Q 240 396 236 430","M 486 380 Q 460 396 464 430","M 240 200 Q 260 210 262 230")))
    for m in (-1,1): s+=line(f"M {350+m*60} 400 Q {350+m*130} 360 {350+m*170} 320",9,"#e8e4d8")+line(f"M {350+m*60} 400 Q {350+m*130} 360 {350+m*170} 320",3,"#8a8478")
    if op: s+=p("M 196 400 Q 350 470 504 400 Q 490 560 350 584 Q 210 560 196 400 Z","#0c0507",8)+teeth(350,420,562,270,14)
    MK="M 262 372 Q 350 322 438 372 Q 450 450 404 492 Q 350 520 296 492 Q 250 450 262 372 Z"; g=p(MK,Y,8)+clip("mk"+id,MK,soft("M 386 340 Q 460 420 390 520 H 480 V 340 Z",YS,.8)+soft("M 276 380 Q 300 350 340 346 L 310 420 Q 290 440 290 470 L 264 440 Z",YL,.8)+soft("M 250 450 Q 350 430 450 450 V 530 H 250 Z",RED,.6))+"".join(e(x,436,9,9,YS,3) for x in (300,400))+e(350,432,34,34,"#e8e4d8",6)+"".join(line(f"M {334+q*11} 420 v 24",4,"#5c5a58") for q in range(4))
    g+=p("M 334 498 h 32 v 34 h -32 Z","#e8e4d8",5)+line("M 350 530 Q 356 590 340 640",17,"#1a1c26")+line("M 350 530 Q 356 590 340 640",10,"#dfe6ea")
    s+=f'<g transform="translate({-92 if op else 0} {96 if op else 0}) rotate({-34 if op else 0} 350 430)">{g}</g>' if op else g
    for x,m in ((268,-1),(432,1)):
        L=f"M {x-70} 232 Q {x} 208 {x+70} 232 Q {x+72} 316 {x} 326 Q {x-72} 316 {x-70} 232 Z"; s+=p(L,"#20283c",9,GD)+clip(f"gl{m}"+id,L,soft(f"M {x-70} 300 Q {x} 270 {x+70} 300 V 340 H {x-70} Z","#c4583f",.8)+soft(f"M {x-70} 210 H {x+70} V 250 Q {x} 270 {x-70} 250 Z","#5a7ab8",.7)+f'<path d="M {x-58} 320 L {x-6} 210 L {x+18} 210 L {x-34} 330 Z" fill="#ffffff" opacity=".3"/>')+e(x+m*2,268,13,13,"#ff3a2a")+e(x+m*2,268,5,5,"#fff2c0")+e(x+m*2,268,30,30,"url(#redg)")
    s+=line("M 336 238 Q 350 228 364 238",9,GD)
    s+=p("M 196 190 Q 350 140 504 190 L 508 232 Q 350 176 192 232 Z","#12161f",7)+p("M 186 236 Q 350 168 514 236 Q 500 270 470 262 Q 350 210 230 262 Q 200 270 186 236 Z","#0c0e14",8)+line("M 216 246 Q 350 188 484 246",5,GD)
    s+=p("M 190 196 Q 130 150 120 96 Q 220 20 350 14 Q 480 20 580 96 Q 570 150 510 196 Q 350 140 190 196 Z",U,9)+soft("M 400 20 Q 560 60 570 110 L 510 190 L 420 160 Z",US,.7)+soft("M 150 90 Q 240 36 330 32 L 280 80 Q 200 100 170 130 Z",UL,.5)+wing(350,104,1.05)+line("M 196 200 Q 350 146 504 200",8,GD)
    return f'<g transform="translate({cx} {cy}) scale({k}) translate(-350 -300)">{s}</g>'
def man(mode):
    s=""
    for m in (-1,1): x=350+m*70; s+=limb(f"M {x} 1050 V 1370",98,U)+line(f"M {x} 1060 V 1360",5,UL,.5)+p(f"M {x-50} 1350 H {x+50} Q {x+56} 1440 {x+42+m*24} 1470 H {x-42+m*24} Q {x-56} 1440 {x-50} 1350 Z","#0e1016",7)+line(f"M {x-20} 1400 q 20 -12 40 0",5,"#8a90a8",.8)
    T="M 214 500 Q 350 446 486 500 Q 550 760 546 1110 Q 350 1170 154 1110 Q 150 760 214 500 Z"; s+=p(T,U,8)+clip("ct"+mode,T,soft("M 430 460 L 460 1180 H 640 V 460 Z",US,.9)+soft("M 206 520 Q 164 800 168 1090 L 214 1090 Q 208 800 254 520 Z",UL,.45)+soft("M 150 980 Q 350 920 550 980 V 1180 H 150 Z",DR,.6)+splat(300,840,110,130,12,9))
    s+=p("M 286 488 L 350 740 L 414 488 Z","#e8e4d8",6)+p("M 332 508 h 36 l 14 170 l -32 36 l -32 -36 Z","#0e1016",6)+splat(350,590,40,60,4,8)+p("M 280 480 L 232 560 L 296 640 L 348 760 L 328 600 Z",US,6)+p("M 420 480 L 468 560 L 404 640 L 352 760 L 372 600 Z",US,6)+"".join(e(x,y,12,12,GD,4) for x in (312,388) for y in (800,880,960))+wing(438,640,.62)
    st=lambda x,y,r: f'<g transform="rotate({r} {x} {y})">'+p(f"M {x-54} {y-62} H {x+54} V {y+22} H {x-54} Z",U,6)+"".join(line(f"M {x-48} {y-48+q*19} H {x+48}",9,GD) for q in range(4))+'</g>'
    s+=limb("M 210 540 Q 110 690 146 860",102,U)+st(146,880,2)+hand(146,912,0,"#d8d4c8",1,.4,True)+line("M 130 1000 v 40 M 156 1004 v 30",7,RED,.9)
    if mode=="reach": s+=limb("M 490 540 Q 640 560 650 400",102,U)+st(650,362,180)+hand(650,324,180,"#d8d4c8",-1,1)
    else: s+=limb("M 490 540 Q 592 690 556 860",102,U)+st(556,880,-2)+hand(556,912,0,"#d8d4c8",-1,.4,True)
    for m in (-1,1): s+=p(f"M {350+m*96} 494 L {350+m*150} 520 L {350+m*142} 552 L {350+m*88} 524 Z","#12161f",5)+"".join(line(f"M {350+m*(102+q*13)} {500+q*6} l {-m*7} 26",5,GD) for q in range(4))
    return s+p("M 312 430 H 388 V 500 H 312 Z",FS,6)+chead(350,284,.86,"open" if mode=="reach" else "shut")
if __name__=="__main__":
    save("case1",{"k_stand":(760,1540,-60,man("stand")),"k_reach":(800,1540,-60,man("reach")),"face":(760,840,-20,chead(380,350,1.12,"open","f")),
      **{n:(700,1200,-60,hero(m,ME,"short","down",BADGE)) for n,m in (("g_look","look"),("g_blink","blink"),("g_side","side"),("g_stare","shock"),("g_sideL","shockL"),("g_calm","calm"))}},1.3)
