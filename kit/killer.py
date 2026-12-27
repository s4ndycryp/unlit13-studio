"""Shared parts for killer drawings (after kit/draw.py): splat, body() in any clothes, sleeves, and the witness set. FACE(cx,cy,k,"open"|"shut",u) is the video's own head."""
import random
_hero=hero
def hero(*a,**k): return _hero(*a,**k).replace("#f3ede3","#d6d2c8")
RED,DR="#a30f1c","#5a0810"
def splat(cx,cy,w,h,seed,n=12):
    r=random.Random(seed); s=""
    for _ in range(n):
        x,y,q=cx+r.uniform(-w,w),cy+r.uniform(-h,h),r.uniform(5,18); s+=f'<ellipse cx="{x:.0f}" cy="{y:.0f}" rx="{q:.0f}" ry="{q*r.uniform(.6,1.1):.0f}" fill="{RED if r.random()<.6 else DR}" opacity=".9"/>'
    return s
def body(mode,FACE,cloth,clothS,clothL,glove,trim="",legs="#2a2c38",boots="#141216",fy=250,fk=.7,held=""):
    s=""
    for m in (-1,1): x=350+m*72; s+=limb(f"M {x} 1040 V 1360",106,legs)+p(f"M {x-54} 1330 H {x+54} Q {x+60} 1440 {x+44+m*26} 1476 H {x-44+m*26} Q {x-60} 1440 {x-54} 1330 Z",boots,7)
    T="M 186 520 Q 350 456 514 520 Q 570 780 546 1120 Q 350 1180 154 1120 Q 130 780 186 520 Z"; s+=p(T,cloth,8)+clip("kb"+mode,T,soft("M 440 470 L 470 1190 H 650 V 470 Z",clothS,.9)+soft("M 196 540 Q 156 800 166 1090 L 210 1090 Q 204 800 246 540 Z",clothL,.45)+splat(350,860,140,200,4,20)+soft("M 150 1020 Q 350 960 560 1020 V 1190 H 150 Z",DR,.55))+trim
    if mode=="reach":
        for m in (-1,1): s+=limb(f"M {350+m*146} 570 Q {350+m*300} 540 {350+m*276} 310",104,cloth)+f'<g transform="translate({350+m*274} 280) scale(1.45) translate({-(350+m*274)} -280)">{hand(350+m*274,280,180+m*8,glove,m,1)}</g>'+splat(350+m*276,225,46,56,20+m,8)
        s+=held
    else:
        for m in (-1,1): s+=limb(f"M {350+m*146} 570 Q {350+m*244} 710 {350+m*206} 870",104,cloth)+hand(350+m*206,890,0,glove,-m,.4,True)+splat(350+m*206,930,30,40,30+m,6)
    return s+p("M 296 440 H 404 V 520 H 296 Z",clothS,6)+FACE(350,fy,fk,"open" if mode=="reach" else "shut","m")
def witness(ME,style="short",extra=""):
    d={n:(700,1200,-60,hero(m,ME,style,"down")+extra) for n,m in (("g_look","look"),("g_blink","blink"),("g_side","side"),("g_stare","shock"),("g_sideL","shockL"),("g_calm","calm"))}
    d["g_flip"]=(700,1200,-60,'<g transform="translate(700 0) scale(-1 1)">'+hero("shockL",ME,style,"down")+"</g>"); return d
