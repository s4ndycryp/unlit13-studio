"""Lighthouse drawings -> public/light1/*.png, painted kit."""
exec(open("kit/draw.py").read())
import random
_hero=hero
def hero(*a,**k): return _hero(*a,**k).replace("#f3ede3","#d3cfc6")
FIN=dict(skin="#d0a084",shade="#87574a",iris="#5a7480",lip="#99554c",hair="#6b3a22",hairlight="#b06a3c",coat="#2f4a5e",coatS="#1a2b3a",coatL="#6d93ab",legs="#3b3a42",shoe="#3c2a22",hand="#c08f75")
SK,SKS="#93a69b","#3f5654"
def eyeL(x,y,r):  # a little lamp where the eye should be
    return e(x,y,r+15,r+17,"#0a0f10",5)+soft(f"M {x-r-24} {y} a {r+24} {r+24} 0 1 0 {2*r+48} 0 a {r+24} {r+24} 0 1 0 {-2*r-48} 0","#ffdf8a",.55)+e(x,y,r,r,"#fff3c2",4,'stroke="#c98a2a"')+line(f"M {x-r*.6} {y-r*.8} V {y+r*.8} M {x} {y-r} V {y+r} M {x+r*.6} {y-r*.8} V {y+r*.8}",2.5,"#b9791f",.7)
def weed(x,y,L,seed): r=random.Random(seed); return ''.join(line(f"M {x+i*9} {y} q {r.uniform(-16,16):.0f} {L*.5:.0f} {r.uniform(-8,8):.0f} {L*r.uniform(.7,1.1):.0f}",r.uniform(6,10),["#2f4b2c","#3d5a30","#23391f"][i%3]) for i in range(4))
def keep(k,mode):
    C1,CS,CL=[("#3a4650","#161d26","#7d93a3"),("#4a4632","#201d14","#968c66"),("#33433c","#141d19","#6f8f80")][k]; s=""
    if mode!="climb":
        for m in (-1,1): x=350+m*66; s+=limb(f"M {x} 1080 V 1350",80,"#262a30")+p(f"M {x-46} 1290 L {x-44} 1400 Q {x-44-46*(m<0)} 1450 {x-46-56*(m<0)} 1466 H {x+46+56*(m>0)} Q {x+44+46*(m>0)} 1430 {x+44} 1400 L {x+46} 1290 Z","#17181c",7)
    B=1160 if mode!="climb" else 1260
    C=f"M 232 446 Q 350 400 468 446 Q 516 700 {526} {B} Q 440 {B+34} 350 {B+6} Q 250 {B+40} 174 {B} Q 184 700 232 446 Z"; c=f"k{k}{mode}"
    r=random.Random(k*7+3)
    s+=p(C,C1,8)+clip(c,C,soft(f"M 404 430 Q 460 800 440 1300 H 600 V 430 Z",CS,.85)+soft("M 214 500 Q 190 800 190 1140 L 240 1150 Q 236 800 262 500 Z",CL,.45)+''.join(line(f"M {x} {r.uniform(560,760):.0f} Q {x+r.uniform(-20,20):.0f} 960 {x+r.uniform(-14,14):.0f} {B}",6,CS,.8) for x in (236,284,420,470))+''.join(line(f"M {r.uniform(180,520):.0f} {r.uniform(480,1100):.0f} q 3 26 0 {r.uniform(30,70):.0f}",4,"#c9e4e2",.4) for _ in range(20))+soft(f"M 160 {B-120} Q 350 {B-60} 540 {B-120} V {B+60} H 160 Z","#0c1210",.7))
    s+=line(f"M 350 480 V {B}",6,CS)+''.join(e(m*30+350,y,12,12,"#b08c3e",4) for y in (580,690,800,910) for m in (-1,1))
    for m in (-1,1):
        up=mode=="climb" or (mode=="reach"); hi=(m==1)==(k%2==0)
        P=[(350+m*132,506),(350+m*250,520 if up else 700),(350+m*(200 if up else 206),(210 if hi else 330) if up else 930)]
        s+=limb(f"M {P[0][0]} {P[0][1]} Q {P[1][0]} {P[1][1]} {P[2][0]} {P[2][1]}",92,C1)+line(f"M {P[0][0]-m*4} {P[0][1]+30} Q {P[1][0]-m*22} {P[1][1]} {P[2][0]-m*22} {P[2][1]}",12,CS,.7)
        X,Yy=P[2]; g=''.join(finger([(q*15,8),(q*21,48),(q*25,92+(2-abs(q))*8),(q*24,134+(2-abs(q))*14)],25,18,SK,"#3c3a30",.8,4) for q in (-1.5,-.5,.5,1.5))+finger([(-m*28,-8),(-m*54,26),(-m*56,70)],25,18,SK,"#3c3a30",.8,4)
        s+=f'<g transform="translate({X} {Yy+(-26 if up else 30)}) rotate({180+m*8 if up else -m*6})">'+g+p("M -36 -20 Q -46 16 -36 38 Q 0 54 36 38 Q 46 16 34 -20 Z",SK,5)+'</g>'+p(f"M {X-54} {Yy-22} Q {X} {Yy-40} {X+54} {Yy-22} L {X+52} {Yy+26} Q {X} {Yy+10} {X-52} {Yy+26} Z",C1,6)
    s+=p("M 222 470 Q 260 420 350 440 Q 440 420 478 470 L 452 540 Q 350 494 248 540 Z",CS,6)
    F="M 350 158 Q 462 162 458 300 Q 456 392 400 446 Q 350 480 300 446 Q 244 392 242 300 Q 238 162 350 158 Z"; big=mode in("open","reach")
    f=soft("M 408 170 Q 480 300 400 470 H 520 V 160 Z",SKS,.85)+soft("M 240 236 Q 350 280 460 236 V 160 H 240 Z","#0b1212",.8)+soft("M 250 330 Q 280 400 300 440 L 236 420 Z",SKS,.7)+''.join(line(q,3.5,"#40605c",.7) for q in ("M 262 330 q 18 14 12 44","M 438 330 q -18 14 -12 44","M 330 226 q 20 -8 42 0"))
    f+=line("M 340 318 q -10 30 -16 34 q 10 10 17 3 M 360 318 q 10 30 16 34 q -9 10 -16 3",5)
    s+=p(F,SK,7)+clip("f"+c,F,f)+eyeL(300,292,23)+eyeL(400,292,23)
    bd=["#8d938c","#4a3a2c","#23262a"][k]
    s+=p("M 246 340 Q 262 384 306 374 Q 350 362 394 374 Q 438 384 454 340 Q 470 440 424 500 Q 390 548 350 556 Q 310 548 276 500 Q 230 440 246 340 Z",bd,6)+''.join(line(f"M {x} {398+abs(x-350)*-.1:.0f} q {r.uniform(-8,8):.0f} 50 {(350-x)*.2:.0f} {r.uniform(80,120):.0f}",3.5,K,.45) for x in range(268,440,14))
    s+=teeth(350,392,476 if big else 430,64 if big else 46,9) if big else p("M 310 404 Q 350 392 390 404 Q 380 432 350 434 Q 320 432 310 404 Z","#120d0e",5)
    s+=p("M 236 210 Q 350 168 464 210 L 470 238 Q 350 204 230 238 Z","#0c0e13",5)+p("M 232 214 Q 214 110 292 92 Q 350 76 412 92 Q 488 112 468 214 Q 350 170 232 214 Z",["#1d2733","#2b2a20","#1b2722"][k],7)+line("M 238 196 Q 350 156 462 196",7,"#b08c3e",.8)+e(350,138,20,17,"#b08c3e",5)+line("M 262 122 Q 300 104 330 102",5,"#7d8b99",.6)
    s+=weed(430,190,150,k)+weed(236,470,190,k+5)
    return s
if __name__=="__main__":
    save("light1",{**{f"k{k}_{m}":(700,1500 if m!="climb" else 1330,40 if m!="climb" else -20,keep(k,m)) for k in range(3) for m in ("stand","climb")},**{f"k{k}_reach":(700,1500,-20,keep(k,"reach")) for k in (0,)},
      **{n:(700,1200,-60,hero(m,FIN,"short",ps)) for n,m,ps in (("n_calm","calm","down"),("n_blink","blink","down"),("n_look","look","down"),("n_shock","shock","hands"),("n_side","shockL","hands"),("n_stare","shock","down"))}},1.4)
