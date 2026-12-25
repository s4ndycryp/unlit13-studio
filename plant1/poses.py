"""Glasshouse drawings -> public/plant1/*.png, painted kit."""
exec(open("kit/draw.py").read())
import random
_hero=hero
def hero(*a,**k): return _hero(*a,**k).replace("#f3ede3","#d6d2c8")
ME=dict(skin="#c08a68",shade="#7a4a3e",iris="#5a7a86",lip="#8f4f48",hair="#5a2f1c",hairlight="#b06a3c",coat="#35594a",coatS="#1b332e",coatL="#7fa88c",legs="#4a3f38",shoe="#33302c",hand="#b57f5e")
SK,SKS="#8fae7c","#3c5a3e"; V1,V2="#3f7a3c","#1f4527"
def leaf(x,y,rot,L,c=V1): return f'<g transform="translate({x} {y}) rotate({rot})">'+p(f"M 0 0 C {L*.42} {-L*.1} {L*.4} {-L*.7} 0 {-L} C {-L*.4} {-L*.7} {-L*.42} {-L*.1} 0 0 Z",c,5)+line(f"M 0 -4 V {-L*.86} M 0 {-L*.3} l {L*.2} {-L*.16} M 0 {-L*.3} l {-L*.2} {-L*.16} M 0 {-L*.55} l {L*.16} {-L*.14} M 0 {-L*.55} l {-L*.16} {-L*.14}",3,"#b6d98a",.55)+'</g>'
def vine(P,w=26,n=5,seed=1):
    r=random.Random(seed); C=_curve(P); s=finger(P,w,w*.55,V1,None,0,5,(.3,.62),.3)
    for k in range(n):
        x,y=C[int((k+.7)/(n+.5)*(len(C)-1))]; s+=leaf(x,y,r.uniform(-150,150),r.uniform(44,74),r.choice([V1,"#568f45","#2f6236"]))
    return s
def flower(x,y,R,c="#e8a13a",c2="#fbd573",n=11):
    s=''.join(f'<g transform="translate({x} {y}) rotate({k*360/n+(k%2)*5})">'+p(f"M -4 0 C {-R*.34} {-R*.4} {-R*.22} {-R} 0 {-R*1.04} C {R*.22} {-R} {R*.34} {-R*.4} 4 0 Z",c if k%2 else c2,4)+line(f"M 0 {-R*.3} V {-R*.85}",2.5,"#8a4a12",.5)+'</g>' for k in range(n))
    return s
def dave(mode):
    r=random.Random(4); s=""
    # roots he is growing out of
    for i in range(9): x=110+i*60; s+=vine([(350+(x-350)*.35,820),(x,920),(x+r.uniform(-40,40),1040),(x+r.uniform(-60,60),1130)],38,1,i)
    body="M 236 452 C 180 474 150 520 150 600 L 176 930 Q 350 1010 524 930 L 550 600 C 550 520 520 474 464 452 Q 350 500 236 452 Z"
    for m in (-1,1): s+=limb(f"M {350+m*170} 540 Q {350+m*236} 690 {350+m*150} 800",78,"#c9b98f")+vine([(350+m*210,520),(350+m*150,620),(350+m*250,690),(350+m*130,770)],24,3,20+m)
    s+=p(body,"#c9b98f",8)+clip("db"+mode,body,soft("M 410 430 L 380 990 L 620 990 L 600 430 Z","#5d5330",.8)+soft("M 150 800 Q 350 900 550 800 V 1010 H 150 Z","#3c4a24",.7)+''.join(line(f"M {190+k*46} 480 q 8 200 -4 460",3,"#6e6238",.5) for k in range(8)))
    B="M 252 640 H 448 L 470 960 Q 350 1010 230 960 Z"; s+=p(B,"#2f4c6b",7)+clip("dd"+mode,B,soft("M 390 620 L 370 1000 H 520 V 620 Z","#13233a",.8)+line("M 262 664 H 440",3,"#8fb0cf",.6))
    for m in (-1,1): s+=limb(f"M {350+m*84} 650 L {350+m*104} 480",30,"#2f4c6b")+e(350+m*84,658,13,13,"#d9b04a",4)
    s+=p("M 372 708 H 440 V 746 H 372 Z","#efe9d6",4)+f'<text x="406" y="737" font-family="Arial" font-weight="900" font-size="25" text-anchor="middle" fill="#7a1a20">DAVE</text>'
    s+=p("M 312 380 L 304 480 Q 350 520 396 480 L 388 380 Z",SKS,6)
    H="M 350 60 C 470 56 494 170 482 262 C 476 350 420 424 350 428 C 280 424 224 350 218 262 C 206 170 230 56 350 60 Z"
    s+=p(H,SK,8)+clip("dh"+mode,H,soft("M 400 50 Q 460 240 380 440 L 540 440 V 40 Z",SKS,.85)+soft("M 226 270 Q 250 380 330 430 H 210 Z",SKS,.55)+soft("M 210 50 H 490 V 130 Q 350 190 210 130 Z","#1c3420",.7)+''.join(line(q,4,"#2f5a32",.75) for q in ("M 232 250 q 30 20 26 62 q 20 14 14 44","M 470 210 q -26 30 -18 70 q -22 18 -14 46","M 300 100 q 10 34 -8 60","M 360 396 q -6 14 4 30","M 396 116 q -14 26 4 50")))
    s+=pits((292,),222,34,"#1d3322")+line("M 340 226 q -12 40 -18 50 q 12 13 24 4 M 362 226 q 8 34 16 48 q -8 11 -20 4",6)
    s+=teeth(350,306 if mode=="grin" else 300,362 if mode=="grin" else 388,96 if mode=="grin" else 84,14)
    s+=p("M 392 196 q 40 -22 60 10 q 10 40 -26 48 q -40 -4 -34 -58 Z","#0a0f08",5)+vine([(424,226),(446,190),(452,168)],18,0)+flower(438,200,66)+e(438,200,27,27,"#3a1a10",6)+e(438,200,12,12,"url(#redg)")
    r=random.Random(9)
    for k in range(17): x=222+k*16; s+=leaf(x,112-46*math.sin((k+.5)/17*math.pi),-62+k*7.6+r.uniform(-10,10),r.uniform(70,108),r.choice([V1,"#568f45","#2f6236","#77a04a"]))
    for k in range(11): x=240+k*22; s+=leaf(x,128-34*math.sin((k+.5)/11*math.pi),-50+k*10+r.uniform(-14,14),r.uniform(60,88),r.choice([V1,"#568f45","#2f6236"]))
    s+=vine([(196,470),(300,540),(420,520),(520,600)],30,4,31)+vine([(170,760),(290,820),(420,790),(540,860)],34,4,32)+vine([(262,420),(330,462),(430,440)],20,1,33)
    return s
def myhand(sp):  # my own hand hanging down, green work sleeve
    s=limb("M 250 -60 Q 236 60 232 170",112,ME["coat"])+line("M 206 40 q 30 14 64 0 M 200 90 q 30 14 66 2",5,K,.45)+p("M 170 150 L 292 154 L 288 206 L 172 200 Z",ME["coatS"],6)
    return s+f'<g transform="translate(230 214) scale(1.9) translate(-230 -214)">{hand(230,220,4 if sp<.5 else -14,ME["hand"],1,sp,True)}</g>'
if __name__=="__main__":
    save("plant1",{"d_grin":(700,1150,-60,dave("grin")),"d_talk":(700,1150,-60,dave("talk")),"hand0":(460,460,0,myhand(.15)),"hand1":(460,460,0,myhand(1)),
      "sun":(420,420,0,flower(210,210,190,"#d98a22","#f7c64f",17)+e(210,210,92,92,"#3a1c12",8)+''.join(e(210+math.cos(k*2.4)*9.2*k**.5*1.05,210+math.sin(k*2.4)*9.2*k**.5*1.05,5,5,"#8a5426" if k%3 else "#c98c46") for k in range(70))+e(210,210,34,34,"#0a0405",6)+e(210,210,13,13,"url(#redg)")),
      **{n:(700,1200,-60,hero(m,ME,"short",ps)) for n,m,ps in (("g_look","look","down"),("g_blink","blink","down"),("g_side","side","down"),("g_shock","shock","hands"),("g_stare","shock","down"),("g_sideL","shockL","hands"))}},1.4)
