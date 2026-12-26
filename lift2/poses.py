"""Lift drawings -> public/lift2/*.png, painted kit. The other engineer: an old brass floor dial bolted on for a face, two lit lift buttons for eyes, a folding lift gate for a mouth, in an oily boiler suit. He comes through the hatch upside down. Stains and drips only, no wounds."""
exec(open("kit/draw.py").read())
import random
_hero=hero
def hero(*a,**k): return _hero(*a,**k).replace("#f3ede3","#d6d2c8")
ME=dict(skin="#c08a68",shade="#744836",iris="#4a5a7a",lip="#955048",hair="#2c2430",hairlight="#7a6a8a",coat="#2f7fb8",coatS="#123a5e",coatL="#9ad4ff",legs="#3a4152",shoe="#3a3f4c",hand="#b07c5c")
RED,DR="#8e0f18","#5a0810"; B,BS,BL="#d0963a","#6a3f10","#ffe6a0"; S,SS,SL="#4a4a44","#16161a","#9a9a8c"; G,GS="#7a2f2a","#3a100e"
def splat(cx,cy,w,h,seed,n=12):
    r=random.Random(seed); s=""
    for _ in range(n):
        x,y,q=cx+r.uniform(-w,w),cy+r.uniform(-h,h),r.uniform(5,18); s+=f'<ellipse cx="{x:.0f}" cy="{y:.0f}" rx="{q:.0f}" ry="{q*r.uniform(.6,1.1):.0f}" fill="{RED if r.random()<.6 else DR}" opacity=".9"/>'
    return s
def btn(x,y,k,up): 
    t=f"M {x} {y-20*k} L {x+20*k} {y+14*k} H {x-20*k} Z" if up else f"M {x} {y+20*k} L {x+20*k} {y-14*k} H {x-20*k} Z"
    return e(x,y,62*k,62*k,"#20222a",7)+e(x,y,50*k,50*k,"#ffb43a",5)+e(x,y,50*k,50*k,"#ff5a1a",0,'opacity=".45"')+e(x-8*k,y-10*k,30*k,26*k,"#fff0b8",0,'opacity=".7"')+f'<path d="{t}" fill="#3a0a06"/>'+e(x,y,90*k,90*k,"url(#redg)",0,'opacity=".7"')
def dial(cx,cy,k,mode,u=""):
    F="M 110 330 C 100 130 220 30 350 30 C 480 30 600 130 590 330 L 560 560 Q 350 640 140 560 Z"; id=mode+u+str(int(k*100)); op=mode=="open"
    s=p(F,B,10)+clip("dl"+id,F,soft("M 450 20 Q 640 300 500 620 H 700 V 20 Z",BS,.8)+soft("M 150 190 Q 220 60 350 54 L 250 160 Q 170 240 160 360 L 120 360 Z",BL,.7)+soft("M 120 440 Q 350 400 590 440 V 640 H 110 Z",RED,.5))
    s+="".join(e(x,y,10,10,BS,4) for x,y in ((136,350),(564,350),(158,534),(542,534),(350,46),(196,112),(504,112)))
    s+=p("M 170 246 A 180 180 0 0 1 530 246 L 470 246 A 120 120 0 0 0 230 246 Z","#f2e6c4",7)+soft("M 420 90 A 180 180 0 0 1 530 246 L 470 246 A 120 120 0 0 0 400 140 Z","#b89a5a",.7)
    for q,n in enumerate(("B","G","1","2","3","4","5")):
        a=math.pi*(1-(q+.5)/7); x,y=350+150*math.cos(a),252-150*math.sin(a); s+=f'<text x="{x:.0f}" y="{y+12:.0f}" font-family="Georgia,serif" font-weight="900" font-size="36" text-anchor="middle" fill="{"#b3202c" if n=="B" else "#1c1420"}">{n}</text>'
    a=math.pi*(.93); s+=line(f"M 350 246 L {350+122*math.cos(a):.0f} {246-122*math.sin(a):.0f}",15,"#1c1420")+line(f"M 350 246 L {350+122*math.cos(a):.0f} {246-122*math.sin(a):.0f}",6,"#b3202c")+e(350,246,20,20,"#1c1420",4)
    s+=btn(244,324,1,True)+btn(456,324,1,False)
    y0,y1=(418,566) if op else (440,520)
    s+=p(f"M 196 {y0} H 504 V {y1} Q 350 {y1+30} 196 {y1} Z","#0c0507",8)
    if op: s+="".join(p(f"M {206+q*30} {y0+4} L {221+q*30} {y0+56+(q%2)*12} L {236+q*30} {y0+4} Z","#f0e6cc",4) for q in range(10))+"".join(p(f"M {210+q*30} {y1+8} L {224+q*30} {y1-42-(q%2)*12} L {238+q*30} {y1+10} Z","#e2d4b0",4) for q in range(9))
    for q in range(0,11,1 if not op else 2): x=200+q*30; s+=line(f"M {x} {y0} L {x+ (18 if op else 30)} {y1} M {x+ (18 if op else 30)} {y0} L {x} {y1}",7,"#8a8f9a",.95 if not op else .45)
    s+=line(f"M 190 {y0} H 510 M 190 {y1} H 510",12,BS)+"".join(line(f"M {x} {y1+4} v {h}",8,RED,.9) for x,h in ((250,44),(330,70),(410,36),(470,60)))
    return f'<g transform="translate({cx} {cy}) scale({k}) translate(-350 -320)">{s}</g>'
def man(mode):
    s=""
    for m in (-1,1): x=350+m*70; s+=limb(f"M {x} 1040 V 1360",100,S)+p(f"M {x-54} 1330 H {x+54} Q {x+60} 1440 {x+44+m*26} 1476 H {x-44+m*26} Q {x-60} 1440 {x-54} 1330 Z","#141216",7)
    T="M 196 520 Q 350 456 504 520 Q 560 780 540 1120 Q 350 1180 160 1120 Q 140 780 196 520 Z"; s+=p(T,S,8)+clip("lt"+mode,T,soft("M 430 470 L 460 1190 H 640 V 470 Z",SS,.9)+soft("M 200 540 Q 160 800 170 1090 L 214 1090 Q 208 800 250 540 Z",SL,.4)+splat(340,820,120,200,5,18)+soft("M 150 980 Q 350 920 560 980 V 1180 H 150 Z",DR,.6))
    s+=line("M 350 520 V 1140",7,SS)+p("M 170 800 H 536 V 846 H 166 Z","#6a4a2a",6)+p("M 326 792 H 378 V 854 H 326 Z",B,5)+"".join(p(f"M {x} 846 h 26 v 78 h -26 Z",c,5) for x,c in ((206,"#9aa4b0"),(246,"#b3303a"),(440,"#9aa4b0")))+p("M 236 590 h 92 v 50 h -92 Z","#e0a83a",4)+'<text x="282" y="626" font-family="Arial" font-weight="900" font-size="30" text-anchor="middle" fill="#1c1420">LIFTS</text>'
    if mode=="reach":
        for m in (-1,1): s+=limb(f"M {350+m*140} 560 Q {350+m*290} 520 {350+m*270} 300",106,S)+f'<g transform="translate({350+m*268} 270) scale(1.4) translate({-(350+m*268)} -270)">{hand(350+m*268,270,180+m*8,G,m,1)}</g>'
    else:
        for m in (-1,1): s+=limb(f"M {350+m*140} 560 Q {350+m*240} 700 {350+m*206} 870",106,S)+hand(350+m*206,890,0,G,-m,.4,True)
    return s+p("M 300 440 H 400 V 510 H 300 Z","#2a2a2e",6)+dial(350,270,.68,"open" if mode=="reach" else "shut")
def fingers_():
    s=""
    for i in range(4): s+=finger([(40+i*64,10),(38+i*64,80),(46+i*62,150),(58+i*60,176)],56,42,G,"#d8c0a0",.2,6)
    return s
def tbag():
    X="M 40 190 Q 60 120 130 110 H 430 Q 500 120 520 190 L 540 380 Q 280 420 20 380 Z"; s=line("M 180 116 Q 190 20 280 20 Q 370 20 380 116",20,"#3a2414")+p(X,"#7a5230",9)+clip("tb",X,soft("M 380 100 L 420 420 H 580 V 100 Z","#3a2010",.8)+soft("M 30 320 Q 280 280 540 320 V 420 H 20 Z",RED,.7))+p("M 60 176 Q 280 150 500 176 L 494 214 Q 280 190 66 214 Z","#5a3a20",6)+e(280,196,20,16,B,5)
    s+="".join(p(d,c,6) for d,c in (("M 120 110 L 104 30 L 134 24 L 152 108 Z","#9aa4b0"),("M 430 112 L 452 34 L 480 44 L 460 118 Z","#b3303a")))
    return s+p("M 190 250 H 376 V 326 H 190 Z","#f3ecd8",5)+'<text x="283" y="302" font-family="Arial" font-weight="900" font-size="29" text-anchor="middle" fill="#a3222c">ENGINEER 2</text>'
if __name__=="__main__":
    save("lift2",{"l_stand":(700,1540,-60,man("stand")),"l_reach":(760,1540,-60,man("reach")),"face":(720,760,-20,dial(360,350,1.05,"open","f")),"fing":(300,220,-20,fingers_()),"tbag":(560,440,0,tbag()),
      **{n:(700,1200,-60,hero(m,ME,"short","down")) for n,m in (("g_look","look"),("g_blink","blink"),("g_side","side"),("g_stare","shock"),("g_sideL","shockL"),("g_calm","calm"))}},1.3)
