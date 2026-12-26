"""Drive-through drawings -> public/drive1/*.png, painted kit. The new cook: a giant burger pulled down over his head, sesame bun, pickle-slice eyes, a row of teeth where the filling should be, cheese and sauce running, in the stolen red staff uniform. The driver is only pale with a stained shirt. No wounds."""
exec(open("kit/draw.py").read())
import random
_hero=hero
def hero(*a,**k): return _hero(*a,**k).replace("#f3ede3","#d6d2c8")
ME=dict(skin="#8a5a40",shade="#4a2a2a",iris="#6a4a2a",lip="#7a3a38",hair="#1e1a24",hairlight="#5a5470",coat="#c8342c",coatS="#6a1216",coatL="#ff9a80",legs="#2a2c38",shoe="#3a3f4c",hand="#7e5038")
DV=dict(skin="#b9c4b4",shade="#5a6a70",iris="#4a5a7a",lip="#7a7a86",hair="#6a5a3a",hairlight="#a89a6a",coat="#dcd8cc",coatS="#7a7a86",coatL="#ffffff",legs="#3a4152",shoe="#3a3f4c",hand="#a3b0a4")
RED,DR="#a30f1c","#5a0810"; BU,BUS,BUL="#d98a3a","#7a3a14","#ffd890"; U,US,UL="#c8342c","#5a0e14","#ff8a70"; GL="#dfe6ea"
def splat(cx,cy,w,h,seed,n=12):
    r=random.Random(seed); s=""
    for _ in range(n):
        x,y,q=cx+r.uniform(-w,w),cy+r.uniform(-h,h),r.uniform(5,18); s+=f'<ellipse cx="{x:.0f}" cy="{y:.0f}" rx="{q:.0f}" ry="{q*r.uniform(.6,1.1):.0f}" fill="{RED if r.random()<.6 else DR}" opacity=".9"/>'
    return s
def pickle(x,y,k,lit):
    s=e(x,y,80*k,76*k,"#2f5a1c",7)+e(x,y,66*k,62*k,"#a8c83a",4)+"".join(line(f"M {x+math.cos(a)*30*k:.0f} {y+math.sin(a)*28*k:.0f} L {x+math.cos(a)*60*k:.0f} {y+math.sin(a)*56*k:.0f}",4,"#5a8a24") for a in [i*math.pi/5 for i in range(10)])+"".join(e(round(x+math.cos(a)*44*k),round(y+math.sin(a)*41*k),6*k,9*k,"#f0f4b8",2) for a in [.3+i*math.pi/4 for i in range(8)])
    s+=e(x,y,28*k,27*k,"#14080a",5)+e(x,y,(17 if lit else 10)*k,(17 if lit else 10)*k,"#ffef8a" if lit else "#ff5a1a",0)
    return s+(e(x,y,96*k,96*k,"url(#redg)",0,'opacity=".6"') if lit else "")
def burger(cx,cy,k,mode,u=""):
    op=mode=="open"; j=84 if op else 0; id=mode+u+str(int(k*100)); s=""
    s+=p(f"M 104 {440+j} H 596 Q 610 {540+j} 540 {572+j} Q 350 {606+j} 160 {572+j} Q 90 {540+j} 104 {440+j} Z",BU,10)+clip("bb"+id,f"M 104 {440+j} H 596 Q 610 {540+j} 540 {572+j} Q 350 {606+j} 160 {572+j} Q 90 {540+j} 104 {440+j} Z",soft(f"M 450 {430+j} V {610+j} H 640 V {430+j} Z",BUS,.8)+soft(f"M 120 {440+j} H 580 V {474+j} H 120 Z",BUS,.5))
    s+=p(f"M 92 {404+j} Q 350 {380+j} 608 {404+j} Q 630 {440+j} 604 {466+j} Q 350 {494+j} 96 {466+j} Q 70 {440+j} 92 {404+j} Z","#5a2c1c",9)+"".join(e(x,y+j,9,6,"#3a180e",0) for x,y in ((150,436),(240,450),(330,440),(420,452),(520,440)))
    if op: s+=p("M 110 330 H 590 L 596 500 H 104 Z","#12060a",8)+e(350,474,150,44,"#a3222c",6)
    y0=372; s+="".join(p(f"M {118+q*47} {y0-10} H {161+q*47} L {150+q*47+(q%2)*4} {y0+(66 if op else 40)+(q%3)*7} Q {139+q*47} {y0+(80 if op else 52)+(q%3)*7} {128+q*47} {y0+(66 if op else 40)+(q%3)*7} Z","#fff6dc" if q!=6 else "#d8c48a",5) for q in range(10))
    s+="".join(p(f"M {134+q*48} {426+j} H {174+q*48} L {162+q*48} {386+j-(q%2)*12} Q {153+q*48} {376+j-(q%2)*12} {145+q*48} {386+j-(q%2)*12} Z","#f0e2bc",5) for q in range(9))
    w="M 70 344 "+" ".join(f"Q {98+i*56} {400 if i%2 else 384} {126+i*56} {350 if i%2 else 362}" for i in range(9))+" L 640 320 H 70 Z"; s+=p(w,"#6ab03a",8)
    s+=p("M 100 316 H 600 L 566 352 L 520 326 L 470 400 L 424 330 H 280 L 236 380 L 196 328 H 120 Z","#ffc03a",7)
    F="M 78 326 C 60 130 200 36 350 36 C 500 36 640 130 622 326 Q 350 352 78 326 Z"; s+=p(F,BU,10)+clip("bt"+id,F,soft("M 470 20 Q 620 200 560 360 H 680 V 20 Z",BUS,.85)+soft("M 110 280 Q 110 100 300 64 Q 180 130 160 300 Z",BUL,.9)+soft("M 70 300 Q 350 260 630 300 V 360 H 70 Z",BUS,.55))
    s+="".join(f'<g transform="rotate({a} {x} {y})">'+e(x,y,15,9,"#fff0c4",4)+"</g>" for x,y,a in ((236,104,-30),(306,72,10),(392,74,-8),(464,108,30),(350,120,0),(176,168,-50),(524,170,46),(284,140,-14),(420,142,20)))
    s+=pickle(232,240,1.0,op)+pickle(468,240,1.0,op)+p("M 150 150 L 300 196 L 294 216 L 146 176 Z",BUS,5)+p("M 550 150 L 400 196 L 406 216 L 554 176 Z",BUS,5)
    s+="".join(line(f"M {x} {y+j} v {h}",11,RED,.95) for x,y,h in ((170,470,60),(300,486,90),(452,484,50),(540,466,76)))+"".join(line(f"M {x} 336 v {h}",9,RED,.9) for x,h in ((118,60),(586,46)))
    return f'<g transform="translate({cx} {cy}) scale({k}) translate(-350 -320)">{s}</g>'
def man(mode):
    s=""
    for m in (-1,1): x=350+m*72; s+=limb(f"M {x} 1040 V 1360",106,"#2a2c38")+p(f"M {x-54} 1330 H {x+54} Q {x+60} 1440 {x+44+m*26} 1476 H {x-44+m*26} Q {x-60} 1440 {x-54} 1330 Z","#141216",7)
    T="M 186 520 Q 350 456 514 520 Q 570 780 546 1120 Q 350 1180 154 1120 Q 130 780 186 520 Z"; s+=p(T,U,8)+clip("dt"+mode,T,soft("M 440 470 L 470 1190 H 650 V 470 Z",US,.9)+soft("M 196 540 Q 156 800 166 1090 L 210 1090 Q 204 800 246 540 Z",UL,.45)+splat(350,860,140,200,4,26)+soft("M 150 1000 Q 350 940 560 1000 V 1190 H 150 Z",DR,.6))
    s+=p("M 350 540 L 270 490 L 236 560 L 320 620 Z","#ffd25a",6)+p("M 350 540 L 430 490 L 464 560 L 380 620 Z","#ffd25a",6)+line("M 350 600 V 1130",6,US)+p("M 392 680 h 104 v 56 h -104 Z","#f6efd8",5)+'<text x="444" y="720" font-family="Arial" font-weight="900" font-size="34" text-anchor="middle" fill="#a3121c">STAFF</text>'+p("M 176 860 H 528 L 540 1110 Q 350 1160 160 1110 Z","#efe8d6",7)+splat(350,980,150,90,8,22)
    if mode=="reach":
        for m in (-1,1): s+=limb(f"M {350+m*146} 570 Q {350+m*300} 540 {350+m*276} 310",104,U)+f'<g transform="translate({350+m*274} 280) scale(1.45) translate({-(350+m*274)} -280)">{hand(350+m*274,280,180+m*8,GL,m,1)}</g>'+splat(350+m*276,220,50,60,20+m,9)
    else:
        for m in (-1,1): s+=limb(f"M {350+m*146} 570 Q {350+m*244} 710 {350+m*206} 870",104,U)+hand(350+m*206,890,0,GL,-m,.4,True)+splat(350+m*206,930,30,40,30+m,6)
    return s+p("M 296 440 H 404 V 520 H 296 Z",US,6)+burger(350,250,.72,"open" if mode=="reach" else "shut","m")
def headset(front=True):
    return line("M 250 190 C 236 -14 464 -14 450 190",17,"#20222c")+line("M 256 170 C 250 12 450 12 444 170",4,"#8a90a4")+"".join(p(f"M {x-16} 176 Q {x} 158 {x+16} 176 V 232 Q {x} 250 {x-16} 232 Z","#2a2d3a",6) for x in (248,452))+line("M 250 240 Q 256 282 306 268",7,"#20222c")+e(312,266,13,9,"#2a2d3a",4)+e(248,202,7,7,"#5aff8a",0)
if __name__=="__main__":
    dv=hero("blink",DV,"short","down"); T="M 226 330 H 474 V 760 H 226 Z"
    dv+=clip("dsh",T,soft("M 280 370 Q 350 340 424 372 Q 476 540 424 690 Q 340 740 276 680 Q 226 540 280 370 Z",RED,.78)+splat(350,560,110,130,3,20))
    save("drive1",{"k_stand":(700,1540,-60,man("stand")),"k_reach":(760,1540,-60,'<g transform="translate(30 0)">'+man("reach")+"</g>"),"face":(720,740,-20,burger(360,350,1.05,"shut","f")),"faceo":(720,820,-20,burger(360,350,1.05,"open","f")),"driver":(700,1200,-60,dv),
      **{n:(700,1200,-60,hero(m,ME,"short","down")+headset()) for n,m in (("g_look","look"),("g_blink","blink"),("g_side","side"),("g_stare","shock"),("g_sideL","shockL"),("g_calm","calm"))},
      **{n:(700,1200,-60,hero(m,ME,"short","down")) for n,m in (("n_side","side"),("n_stare","shock"))},"n_sideL":(700,1200,-60,'<g transform="translate(700 0) scale(-1 1)">'+hero("shockL",ME,"short","down")+"</g>")},1.3)
