"""Snowman drawings -> public/snow1/*.png, painted kit."""
exec(open("kit/draw.py").read())
import random
OWEN=dict(skin="#d9ab8c",shade="#94614c",iris="#5b7fa6",lip="#a3584f",hair="#2a1c17",hairlight="#6d4a3a",coat="#3f5b7d",coatS="#24364f",coatL="#7d9cc0",legs="#3a3a46",shoe="#5a3b2a",hand="#cf9d80")
SN,SS,SL="#cfd9e6","#7384a3","#f6fbff"; SK,SKS="#8d8f92","#474b55"
def blob(cx,cy,rx,ry,seed,n=26,j=.035):  # lumpy hand-packed snowball
    r=random.Random(seed); P=[(cx+rx*(1+r.uniform(-j,j))*math.cos(a),cy+ry*(1+r.uniform(-j,j))*math.sin(a)) for a in [k*2*math.pi/n for k in range(n)]]
    m=lambda a,b:((a[0]+b[0])/2,(a[1]+b[1])/2); s=m(P[-1],P[0]); d=f"M {s[0]:.0f} {s[1]:.0f} "
    for i,q in enumerate(P): e2=m(q,P[(i+1)%n]); d+=f"Q {q[0]:.0f} {q[1]:.0f} {e2[0]:.0f} {e2[1]:.0f} "
    return d+"Z"
def ball(cx,cy,rx,ry,seed):
    d=blob(cx,cy,rx,ry,seed); r=random.Random(seed+9); i=f"b{seed}"
    g=soft(blob(cx+rx*.55,cy+ry*.4,rx*.85,ry*.95,seed+1),SS,.75)+soft(blob(cx-rx*.35,cy-ry*.45,rx*.45,ry*.3,seed+2),SL,.85)
    g+=soft(f"M {cx-rx} {cy+ry*.62} Q {cx} {cy+ry*1.0} {cx+rx} {cy+ry*.55} L {cx+rx} {cy+ry*1.2} H {cx-rx} Z","#28304a",.7)
    for _ in range(34):  # pits, clumps, dirt and grit rolled up with the snow
        a=r.uniform(0,6.28); q=r.uniform(.1,.92); x,y=cx+rx*q*math.cos(a),cy+ry*q*math.sin(a); w=r.uniform(6,20)
        g+=line(f"M {x-w:.0f} {y:.0f} q {w:.0f} {w*.7:.0f} {2*w:.0f} {-w*.1:.0f}",r.uniform(2,4),"#55658a",.4)+line(f"M {x-w:.0f} {y+5:.0f} q {w:.0f} {w*.7:.0f} {2*w:.0f} {-w*.1:.0f}",2.5,SL,.6)
    for _ in range(16):
        a=r.uniform(0,6.28); q=r.uniform(.2,.95); x,y=cx+rx*q*math.cos(a),cy+ry*q*math.sin(a); g+=e(round(x),round(y),r.uniform(2,5),r.uniform(2,4),"#3b2e28",0,'opacity=".6"')
    for _ in range(5):
        a=r.uniform(.2,2.9); q=r.uniform(.3,.85); x,y=cx+rx*q*math.cos(a),cy+ry*q*math.sin(a); g+=line(f"M {x:.0f} {y:.0f} l {r.uniform(-26,26):.0f} {r.uniform(-20,20):.0f} l {r.uniform(-14,14):.0f} {r.uniform(-14,14):.0f}",3,"#4a3a24",.7)
    return p(d,SN,6)+clip(i,d,g)
def coal(x,y,r): return p(f"M {x-r} {y+r*.2} L {x-r*.5} {y-r*.9} L {x+r*.5} {y-r} L {x+r} {y-r*.1} L {x+r*.6} {y+r*.9} L {x-r*.6} {y+r*.8} Z","#0b0b10",4)+line(f"M {x-r*.4} {y-r*.5} l {r*.7} {-r*.15}",3,"#7f8aa5",.7)+soft(f"M {x-r} {y+r*.6} h {2*r} v {r*1.3} h {-2*r} Z","#1b2036",.55,4)
def face(mode):
    s=soft("M 262 420 Q 350 390 440 420 Q 420 500 350 500 Q 280 500 262 420 Z","#28304a",.5)
    if mode in("still","tilt"):
        for x in (298,404): s+=soft(f"M {x-40} 440 a 40 44 0 1 0 80 0 a 40 44 0 1 0 -80 0","#1a1f33",.75,4)+coal(x,438,25 if mode=="still" else 28)
        if mode=="tilt": s+=e(300,440,4,4,"#ffd9c0")+e(406,440,4,4,"#ffd9c0")
        k=0 if mode=="still" else 18
        s+=''.join(coal(x,round(540+k-((x-350)/82)**2*(22+k*1.6)),11) for x in (268,300,334,368,402,434))
    else:  # the snow shell is breaking off a grey living face
        H="M 250 360 L 292 338 L 330 352 L 372 334 L 412 352 L 452 366 L 462 420 L 448 470 L 462 520 L 430 566 L 392 588 L 350 600 L 306 590 L 268 562 L 246 520 L 254 470 L 238 418 Z" if mode=="grin" else "M 352 366 L 398 346 L 440 368 L 456 414 L 440 452 L 452 486 L 412 494 L 372 478 L 344 440 L 360 404 Z"
        s+=p(H,SK,7)+clip("fh"+mode,H,soft("M 240 330 H 470 V 372 Q 350 400 240 372 Z","#0a0c14",.8)+soft("M 400 340 L 480 340 L 480 610 L 390 610 Z",SKS,.8)+''.join(line(q,3,K,.5) for q in ("M 330 372 q 40 -10 80 4","M 340 386 q 40 -8 70 2","M 268 500 q 20 24 10 50","M 440 500 q -20 24 -10 50","M 350 470 q -10 20 -22 24")))
        if mode=="crack": s+=soft("M 258 440 a 40 44 0 1 0 80 0 a 40 44 0 1 0 -80 0","#1a1f33",.75,4)+coal(298,438,26)+pits((404,),426,30,"#15161e")+''.join(coal(x,round(552-((x-350)/82)**2*30),11) for x in (268,300,334,368,402,434))
        else: s+=pits((298,402),424,37,"#15161e")+line("M 342 470 q -6 22 -14 30 q 6 8 14 3 M 360 470 q 6 22 13 29 q -5 9 -13 4",5)+teeth(350,516,574,88,13)
        r=random.Random(4)
        for _ in range(17): a=r.uniform(0,6.28); x,y=(350+118*math.cos(a),468+122*math.sin(a)) if mode=="grin" else (400+66*math.cos(a),420+76*math.sin(a)); s+=line(f"M {x:.0f} {y:.0f} l {30*math.cos(a)+r.uniform(-14,14):.0f} {30*math.sin(a)+r.uniform(-14,14):.0f} l {16*math.cos(a)+r.uniform(-14,14):.0f} {16*math.sin(a)+r.uniform(-14,14):.0f}",4,K,.85)
    if mode=="still" or mode=="tilt": s+=p("M 336 474 L 366 470 L 372 494 L 344 500 Z","#c9622e",4)+p("M 340 474 Q 410 492 452 540 Q 384 526 338 500 Z","#c9622e",5)+line("M 362 486 q 4 8 0 14 M 386 496 q 4 8 -2 14 M 408 510 q 2 8 -4 10",3,"#5a2410",.8)+line("M 352 482 Q 396 492 424 514",3,"#f3a66a",.6)
    return s
def arm(m,up):  # long grey human arm, wrapped in packed snow at the shoulder
    x0=350+m*176; P=[(x0,730),(x0+m*96,850),(x0+m*70,1010)] if not up else [(x0,730),(x0+m*120,800),(x0+m*30,650)]
    d=f"M {P[0][0]} {P[0][1]} Q {P[1][0]} {P[1][1]} {P[2][0]} {P[2][1]}"; s=limb(d,44,SK)+line(f"M {P[0][0]+m*20} {P[0][1]+20} Q {P[1][0]-m*8} {P[1][1]} {P[2][0]-m*8} {P[2][1]}",3,"#3f4c5e",.7)
    X,Y=P[2]; g=''.join(finger([(k*17,10),(k*22,50+(2-abs(k))*6),(k*27+4,100+(2-abs(k))*10),(k*28,150+(2-abs(k))*18)],23,16,SK,"#3a322c",1.0,4) for k in (-1.5,-.5,.5,1.5))+finger([(-m*26,-6),(-m*56,30),(-m*62,78)],23,16,SK,"#3a322c",.9,4)
    s+=f'<g transform="translate({X} {Y}) rotate({(170+m*14) if up else -m*6})">'+g+p("M -32 -16 Q -42 16 -34 34 Q 0 48 34 34 Q 42 16 30 -16 Z",SK,5)+line("M -18 4 V 30 M 0 4 V 34 M 18 4 V 30",3,"#3f4c5e",.5)+'</g>'
    return s+ball(x0-m*14,722,58,50,40+m)
def snowman(mode):
    A={"arms":0,"crack":0,"grin":1}.get(mode); s=""
    s+=ball(350,1090,262,214,1)+ball(350,770,196,170,2)
    s+=coal(352,716,17)+coal(356,790,18)+coal(350,1000,19)
    if A is not None: s+=arm(-1,A)+arm(1,A)
    h={"still":"still","tilt":"tilt","arms":"tilt","crack":"crack","grin":"grin"}[mode]; rot={"tilt":24,"arms":24,"crack":-10,"grin":7}.get(mode,0)
    H=ball(350,470,146,140,3)+face(h)
    H+=p("M 214 372 Q 350 330 490 372 L 496 396 Q 350 352 208 398 Z","#17161d",5)+p("M 262 366 L 250 214 Q 350 186 452 212 L 444 364 Q 350 338 262 366 Z","#201e28",6)+p("M 259 330 Q 350 304 447 330 L 445 362 Q 350 336 261 364 Z","#6e1f26",4)+line("M 280 232 L 288 316",5,"#5d5a6e",.6)+p("M 246 222 Q 300 186 350 194 Q 420 186 456 220 Q 440 236 410 224 Q 370 240 340 222 Q 290 240 246 222 Z",SL,4)
    s+=f'<g transform="rotate({rot} 350 600)">{H}</g>'
    s+=p("M 208 590 Q 350 664 494 588 Q 512 616 494 640 Q 350 712 210 642 Q 192 614 208 590 Z","#7d2430",6)+p("M 236 634 L 292 662 L 272 872 L 250 850 L 236 880 L 220 852 L 204 866 Z","#7d2430",5)+line("M 230 618 Q 350 672 472 616 M 252 690 L 280 700 M 240 760 L 274 768 M 232 820 l 38 6",5,"#d8b27a",.75)+line("M 300 640 q 4 20 -2 38 M 380 646 q 6 14 2 36",4,K,.4)
    return s
if __name__=="__main__":
    save("snow1",{**{f"s_{m}":(700,1310,60,snowman(m)) for m in ("still","tilt","arms","crack","grin")},
      **{n:(700,1200,-60,hero(m,OWEN,"short",ps)) for n,m,ps in (("o_calm","calm","down"),("o_blink","blink","down"),("o_look","look","down"),("o_stare","shock","down"),("o_shock","shock","hands"),("o_shut","blink","hands"),("o_side","shockL","hands"))}},1.4)
