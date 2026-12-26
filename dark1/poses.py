"""Darkroom drawings -> public/dark1/*.png, painted kit. The customer: an old photographer's black cloth thrown over his head, a brass lens poking out where the face should be with one live eye behind the glass, and a strip of film hanging out like a tongue. Stains and drips only, no wounds."""
exec(open("kit/draw.py").read())
import random
_hero=hero
def hero(*a,**k): return _hero(*a,**k).replace("#f3ede3","#d6d2c8")
ME=dict(skin="#e0b49c",shade="#94604f",iris="#6a7a52",lip="#a85a54",hair="#9a9ca4",hairlight="#e8eaf0",coat="#d8cfb8",coatS="#6a6252",coatL="#fff8e6",legs="#3a4152",shoe="#e0dccf",hand="#d6a88e")
RED,DR="#8e0f18","#5a0810"; C,CS,CL="#33303c","#0c0a10","#7f7a90"; B,BS,BL="#c48a34","#5a3510","#ffe09a"; G,GS="#8f3a34","#4a1512"
def splat(cx,cy,w,h,seed,n=12):
    r=random.Random(seed); s=""
    for _ in range(n):
        x,y,q=cx+r.uniform(-w,w),cy+r.uniform(-h,h),r.uniform(5,18); s+=f'<ellipse cx="{x:.0f}" cy="{y:.0f}" rx="{q:.0f}" ry="{q*r.uniform(.6,1.1):.0f}" fill="{RED if r.random()<.6 else DR}" opacity=".9"/>'
        if r.random()<.5: s+=line(f"M {x:.0f} {y:.0f} q {r.uniform(-4,4):.0f} 26 0 {r.uniform(30,80):.0f}",r.uniform(4,8),RED,.88)
    return s
def lens(x,y,k):
    s=e(x,y,150*k,150*k,BS,8)+e(x,y,138*k,138*k,B,5)+e(x-10*k,y-12*k,122*k,120*k,BL,0,'opacity=".45"')+e(x,y,112*k,112*k,BS,6)
    s+=''.join(f'<rect x="{x-5*k}" y="{y-148*k}" width="{10*k}" height="{22*k}" fill="{BS}" transform="rotate({a} {x} {y})"/>' for a in range(0,360,18))
    s+=e(x,y,98*k,98*k,"#08080c",6)+e(x,y,84*k,84*k,"#1a1420",0)+p(f"M {x-76*k} {y} Q {x} {y-66*k} {x+76*k} {y} Q {x} {y+66*k} {x-76*k} {y} Z","#efe4d4",6)
    for a,b,c,d in ((-70,2,-34,-10),(-62,12,-32,16),(70,-2,36,8),(60,-14,34,-10),(-40,28,-24,20),(44,26,26,18)): s+=line(f"M {x+a*k:.0f} {y+b*k:.0f} Q {x+(a+c)/2*k:.0f} {y+(b+d)/2*k+6:.0f} {x+c*k:.0f} {y+d*k:.0f}",4*k,"#b3202c",.9)
    s+=e(x,y,33*k,34*k,"#8a2a1a",5)+e(x,y,24*k,25*k,"#ff7a2a",0,'opacity=".55"')+e(x,y,15*k,16*k,"#060608")+e(x-10*k,y-11*k,7*k,7*k,"#ffffff")
    return s+f'<ellipse cx="{x-44*k}" cy="{y-52*k}" rx="{34*k}" ry="{14*k}" fill="#ffffff" opacity=".4" transform="rotate(-38 {x-44*k} {y-52*k})"/>'
def film(x,y,L,k=1,sw=0):
    s=f'<g transform="translate({x} {y}) rotate({sw}) scale({k})">'+p(f"M -34 0 H 34 V {L} Q 20 {L+16} 0 {L-4} Q -16 {L-22} -34 {L} Z","#2a1c1a",6)
    for q in range(int(L//62)): s+=f'<rect x="-20" y="{14+q*62}" width="40" height="44" rx="4" fill="{"#c86a3a" if q%2 else "#e09a5a"}" opacity=".85"/>'+e(0,30+q*62,8,9,"#2a1c1a")+f'<rect x="-11" y="{40+q*62}" width="22" height="18" rx="8" fill="#2a1c1a"/>'
    for q in range(int(L//18)): s+=f'<rect x="-31" y="{6+q*18}" width="6" height="9" fill="#d8c0a0"/><rect x="25" y="{6+q*18}" width="6" height="9" fill="#d8c0a0"/>'
    return s+'</g>'
def cloth(mode,u=""):
    H="M 350 20 C 470 16 540 90 556 220 C 572 330 610 430 640 560 Q 600 600 560 566 Q 520 620 470 578 Q 420 632 350 588 Q 284 632 232 578 Q 180 620 142 566 Q 98 600 60 560 C 92 430 128 330 144 220 C 160 90 230 16 350 20 Z"
    s=p(H,C,9)+clip("cl"+mode+u,H,soft("M 440 0 Q 580 260 520 640 H 720 V 0 Z",CS,.9)+soft("M 190 120 Q 240 40 340 34 L 260 110 Q 180 220 150 420 L 110 420 Z",CL,.55)+''.join(line(q,7,CS,.8) for q in ("M 216 300 Q 170 440 142 566","M 270 420 Q 240 500 232 578","M 352 440 V 588","M 430 420 Q 456 500 470 578","M 486 300 Q 530 440 560 566"))+soft("M 40 520 Q 350 460 660 520 V 640 H 40 Z",RED,.45))
    return s+line("M 300 34 Q 350 60 402 32",6,CL,.7)+film(352,372,250 if mode!="reach" else 310,.95,4 if mode=="reach" else -2)+lens(350,262,1.0)
def flashgun(x,y,on):
    s=p(f"M {x-13} {y-20} h 26 v 190 h -26 Z","#3a3a44",6)+p(f"M {x-92} {y-96} Q {x} {y-150} {x+92} {y-96} L {x+58} {y-18} H {x-58} Z","#c9ced8",8)+soft(f"M {x+10} {y-130} L {x+90} {y-96} L {x+56} {y-18} H {x+16} Z","#5a5e6a",.7)
    return s+e(x,y-78,34,38,"#fff6d8" if on else "#e8e4d8",6)+(e(x,y-78,130,130,"url(#redg)",0) if on else "")+line(f"M {x-12} {y-90} q 12 20 24 0",4,"#8a6a3a")
def man(mode):
    s=""
    for m in (-1,1): x=350+m*66; s+=limb(f"M {x} 1080 V 1370",92,"#2a2630")+p(f"M {x-50} 1340 H {x+50} Q {x+62} 1450 {x+50+22*(m>0)} 1488 H {x-50-22*(m<0)} Q {x-62} 1450 {x-50} 1340 Z","#14121a",7)+line(f"M {x-48} 1476 h 96",5,"#5e5a6e",.7)
    A="M 206 470 Q 350 420 494 470 Q 540 760 540 1180 Q 350 1230 160 1180 Q 160 760 206 470 Z"; s+=p(A,"#5a4f58",8)+clip("ap"+mode,A,soft("M 430 440 L 450 1240 H 620 V 440 Z","#1c161e",.85)+soft("M 200 500 Q 170 800 176 1160 L 220 1160 Q 216 800 250 500 Z","#a898a8",.4))
    P="M 246 620 H 454 L 496 1140 Q 350 1180 204 1140 Z"; s+=p(P,"#cfc4ae",7)+clip("pp"+mode,P,soft("M 410 600 L 430 1200 H 540 V 600 Z","#7a6a58",.8)+splat(350,900,100,170,6,17)+soft("M 200 1040 Q 350 990 500 1040 V 1190 H 200 Z",RED,.6))+line("M 250 860 H 450 M 350 860 V 960",5,"#7a6a58",.7)
    s+=limb("M 214 520 Q 110 680 150 880",108,"#5a4f58")+hand(150,900,2,G,1,.4,True)
    if mode=="reach": s+=limb("M 486 520 Q 640 560 650 380",108,"#5a4f58")+flashgun(652,250,True)+hand(650,398,180,G,-1,.1)
    else: s+=limb("M 486 520 Q 600 690 566 860",108,"#5a4f58")+f'<g transform="rotate(160 566 940)">{flashgun(566,900,False)}</g>'+hand(566,880,0,G,-1,.1,True)
    return s+cloth(mode)
def claws():  # gloved fingers curling round a cupboard door
    s=""
    for i in range(4): s+=finger([(20,60+i*74),(110,46+i*74),(190,56+i*74),(214,86+i*74)],62,46,G,"#d8c0a0",.2,6)
    return s
if __name__=="__main__":
    save("dark1",{"s_stand":(760,1560,-60,man("stand")),"s_reach":(800,1560,-60,man("reach")),"face":(720,760,-20,cloth("face","f")),"claws":(260,400,0,claws()),
      **{n:(700,1200,-60,hero(m,ME,"short","down")) for n,m in (("g_look","look"),("g_blink","blink"),("g_side","side"),("g_stare","shock"),("g_sideL","shockL"),("g_calm","calm"))}},1.3)
