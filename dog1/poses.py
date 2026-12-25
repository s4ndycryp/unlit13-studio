"""What is asleep on your feet (a dog shape with the wrong face), the thing at the front door, your hand -> public/dog1/*.png, painted kit."""
exec(open("kit/draw.py").read())
import random
FU,FS,FL="#8a4f2c","#3a1c14","#d39a5c"; CR="#e6cfa4"; SK="#c9a58c"
def fur(P,c,n,seed,w=(5,9),L=(26,52)):  # tufts along a list of (x,y,dx,dy)
    r=random.Random(seed); return ''.join(line(f"M {x+r.uniform(-14,14):.0f} {y+r.uniform(-14,14):.0f} q {dx*.5+r.uniform(-8,8):.0f} {dy*.5:.0f} {dx+r.uniform(-10,10):.0f} {dy+r.uniform(-8,8):.0f}",r.uniform(*w),r.choice(c),.85) for x,y,dx,dy in P for _ in range(n))
def sleepbody(up=0):  # curled on a blanket, 1100x640, head at the left on its paws
    B="M 250 420 C 250 250 420 150 620 150 C 860 150 1010 290 1010 440 C 1010 560 900 590 640 590 C 380 590 250 560 250 420 Z"
    s=limb("M 940 500 C 1040 560 880 640 700 610 C 640 600 600 596 560 604",46,FU)+p(B,FU,8)+clip("db",B,soft("M 260 500 Q 640 640 1010 470 V 620 H 260 Z",FS,.9)+soft("M 420 230 Q 620 150 860 230 Q 640 210 420 290 Z",FL,.7)+line("M 800 250 C 700 330 700 470 800 580",9,FS,.8)+fur([(x,y,34,26) for x in range(320,980,56) for y in range(200,560,56)],[FS,FL,"#6b3a20","#a8683a"],2,3))
    s+=clip("nk",B,line("M 512 150 Q 590 330 556 520",50,"#4a2416",.9)+line("M 512 150 Q 590 330 556 520",36,"#c99a68",.95)+line("M 500 170 Q 574 330 542 510 M 526 160 Q 604 330 572 510",3,"#5a2f1c",.7))  # the bare ring where a collar has always been
    s+=fur([(300+i*46,250-90*math.sin(i/14*3.14),20,-26) for i in range(15)],[FU,"#6b3a20"],3,5)
    for x in (330,430): s+=limb(f"M {x+60} 540 Q {x-20} 590 {x-90} 586",56,FU)+p(f"M {x-60} 552 Q {x-140} 548 {x-150} 590 Q {x-140} 620 {x-60} 616 Z",CR,6)+line(f"M {x-128} 574 v 30 M {x-108} 570 v 36",4)
    return s
def doghead(mode,x=0,y=0,k=1):  # centre 300,300: a shaggy dog head; the face is right only while the eyes are shut
    s=""
    for m in (-1,1):
        E=f"M {300+m*96} 190 C {300+m*190} 170 {300+m*226} 300 {300+m*196} 410 C {300+m*170} 440 {300+m*130} 390 {300+m*112} 300 Z"; s+=p(E,"#5e3019",8)+clip(f"de{m}{mode}",E,fur([(300+m*150,y,m*8,44) for y in range(200,400,34)],[FS,"#8a4f2c","#a8683a"],4,m+7))
    F="M 300 120 C 420 116 446 220 430 320 C 424 400 390 480 300 486 C 210 480 176 400 170 320 C 154 220 180 116 300 120 Z"
    f=soft("M 356 110 C 420 260 400 400 320 500 H 470 V 110 Z",FS,.75)+soft("M 280 120 L 320 120 Q 336 300 380 420 Q 300 500 220 420 Q 264 300 280 120 Z",CR,.85)+fur([(x,y,(x-300)*.12,34) for x in range(190,430,34) for y in range(140,300,38) if abs(x-300)>26],[FS,FL,"#6b3a20"],2,11)
    s+=f'<path d="{F}" fill="{FU}" filter="url(#vf)"/>'+clip("df"+mode,F,f)+line(F,8)+fur([(196+i*26,150-30*math.sin(i/8*3.14),(i-4)*4,-34) for i in range(9)],[FU,"#6b3a20",FL],3,2)
    if mode=="sleep":
        for m in (-1,1): s+=line(f"M {300+m*96} 268 Q {300+m*64} 292 {300+m*34} 272",9)+line(f"M {300+m*92} 236 Q {300+m*60} 220 {300+m*36} 238",7,FS,.7)
        s+=line("M 300 398 V 424 Q 262 452 228 428 M 300 424 Q 338 452 372 428",7)
    else:  # human eyes, human mouth
        for m in (-1,1):
            X=300+m*66; s+=soft(f"M {X-56} 268 Q {X} 200 {X+56} 268 Q {X} 336 {X-56} 268 Z","#1a0a08",.9)+f'<g transform="translate({X} 268) scale(1.35) translate({-X} -268)">'+eye(X,268,"shock","#6fa3b5","#2a1612",-7 if mode=="wide" else 0,-m)+'</g>'
        if mode=="wide": s+=p("M 206 420 Q 300 440 394 420 Q 372 452 300 454 Q 228 452 206 420 Z","#b0606a",6)+line("M 204 420 Q 300 446 396 420",6)
        else:
            M="M 188 396 Q 300 430 412 396 Q 398 478 300 486 Q 202 478 188 396 Z"; s+=f'<path d="{M}" fill="#2a060c"/>'+clip("dm"+mode,M,''.join(f'<rect x="{190+i*22.4}" y="{398+14*math.sin(i/9*3.14)}" width="21" height="{30+6*math.sin(i/9*3.14)}" rx="5" fill="#efe6cf" stroke="{K}" stroke-width="3"/>'+f'<rect x="{196+i*21.4}" y="{446+20*math.sin(i/9*3.14)-6}" width="20" height="30" rx="5" fill="#ddd2b4" stroke="{K}" stroke-width="3"/>' for i in range(10)))+line(M,8)
    s+=p("M 252 336 Q 300 316 348 336 Q 344 384 300 398 Q 256 384 252 336 Z","#1c1214",7)+e(278,360,10,8,"#000")+e(322,360,10,8,"#000")+line("M 274 336 q 20 -8 42 -2",6,"#8d8088",.8)
    return f'<g transform="translate({x} {y}) scale({k})">{s}</g>'
def lie(mode): return sleepbody()+(doghead("sleep",60,170,.92) if mode=="sleep" else doghead(mode,90,40,.98))
def rise(mode):  # sitting up at the end of the sofa, far too tall, human hands where the paws were: 800x1300
    r=random.Random(4); B="M 270 420 C 200 620 150 900 160 1300 H 640 C 650 900 600 620 530 420 Z"
    s=p(B,FU,8)+clip("rb",B,soft("M 470 400 C 520 700 520 1000 480 1300 H 680 V 400 Z",FS,.9)+soft("M 330 440 Q 400 700 370 1300 H 440 Q 460 700 470 440 Z",CR,.7)+fur([(x,y,(x-400)*.1,46) for x in range(190,640,50) for y in range(480,1290,60)],[FS,FL,"#6b3a20","#a8683a"],2,9))
    for m in (-1,1):
        s+=limb(f"M {400+m*150} 640 Q {400+m*270} 860 {400+m*190} 1040",78,FU)+fur([(400+m*(190+30*math.sin(i)),700+i*50,m*22,36) for i in range(7)],[FS,"#6b3a20",FL],3,m+3)
        s+=f'<g transform="translate({400+m*186} 1050) rotate({m*10}) scale({-m*1.5} 1.5)">'+''.join(finger([(q*17,30),(q*24,90),(q*27,150-abs(q)*8),(q*26,206-abs(q)*18)],25,15,SK,"#5a3a30",.8,4) for q in (-1.5,-.5,.5,1.5))+finger([(28,0),(62,36),(74,82)],25,17,SK,"#5a3a30",.8,4)+p("M -30 -24 Q -44 10 -36 50 Q 0 68 38 50 Q 44 10 28 -24 Z",SK,5)+'</g>'+fur([(400+m*186+q*18,1050,q*4,40) for q in range(-2,3)],[FU,"#6b3a20"],3,m)
    return s+doghead(mode,72,-40,1.1)
def shape(mode):  # behind the frosted glass, 700x1500; only a soft shape is ever seen
    c="#0b0a16"
    def hd(x,y,k):  # shaggy head, ears hanging
        q=f'<ellipse cx="{x}" cy="{y}" rx="{78*k}" ry="{92*k}" fill="{c}"/>'
        for m in (-1,1): q+=f'<ellipse cx="{x+m*96*k}" cy="{y+18*k}" rx="{32*k}" ry="{82*k}" transform="rotate({-m*17} {x+m*96*k} {y+18*k})" fill="{c}"/>'
        return q
    if mode=="low": return hd(360,1000,1)+f'<path d="M 318 1060 L 402 1060 Q 420 1130 470 1180 Q 510 1290 496 1500 H 226 Q 212 1290 250 1180 Q 300 1130 318 1060 Z" fill="{c}"/>'
    s=hd(350,300,1.05)+f'<path d="M 316 370 L 384 370 Q 390 440 470 480 Q 470 760 440 980 L 486 1500 H 400 L 352 1040 L 300 1500 H 214 L 260 980 Q 230 760 230 480 Q 310 440 316 370 Z" fill="{c}"/>'
    a={"high":("M 254 510 Q 80 440 130 170","M 446 510 Q 620 440 570 130"),"mid":("M 254 510 Q 110 700 170 880","M 446 510 Q 610 560 590 760"),"collar":("M 254 510 Q 110 760 140 980","M 446 510 Q 590 540 512 350")}[mode]
    for q in a:
        s+=f'<path d="{q}" fill="none" stroke="{c}" stroke-width="50" stroke-linecap="round"/>'; X,Y=[float(v) for v in q.split()[-2:]]; u=1 if mode=="mid" or (mode=="collar" and X<350) else -1
        s+=''.join(f'<path d="M {X+k*13} {Y} q {k*15} {u*56} {k*22} {u*124}" fill="none" stroke="{c}" stroke-width="15" stroke-linecap="round"/>' for k in (-1.5,-.5,.5,1.5))
    if mode=="collar": s+=f'<ellipse cx="516" cy="262" rx="66" ry="74" fill="none" stroke="#c81f2c" stroke-width="24"/><circle cx="516" cy="356" r="28" fill="#f0c04a"/>'
    return s
def paw(n=4):  # claws dragged over the glass
    return limb("M 246 660 Q 260 1000 330 1500",150,"#2a2028")+''.join(finger([(150+i*62,560),(140+i*66,400),(136+i*70,250),(134+i*72,130+abs(i-1.5)*26)],44,24,"#2a2028","#d8ccb0",1.6,6) for i in range(n))+finger([(120,650),(40,560),(20,450)],46,26,"#2a2028","#d8ccb0",1.6,6)+p("M 100 520 Q 250 474 388 520 Q 410 640 330 730 Q 240 760 170 724 Q 90 640 100 520 Z","#2a2028",7)
YS="#cf9f84"
def arm(mode):  # your arm in a mustard jumper
    S=lambda x,y,r,h: f'<g transform="translate({x} {y}) rotate({r})">'+p("M -56 40 Q -80 300 -96 760 H 96 Q 80 300 56 40 Q 0 16 -56 40 Z","#c98f2e",7)+''.join(line(f"M {q} 70 Q {q*1.4} 380 {q*1.8} 760",5,"#7a4d14",.5) for q in (-36,-12,12,36))+soft("M 10 60 Q 30 300 46 740 H 72 Q 56 300 38 60 Z","#5e3a12",.8)+p("M -60 36 Q 0 8 60 36 L 62 92 Q 0 70 -62 92 Z","#a8701e",6)+h+'</g>'
    H=lambda x,y,r,m,sp: f'<g transform="translate({x} {y}) rotate({r}) scale({m*2.3} 2.3)">'+hand(0,0,0,YS,1,sp,True)+'</g>'
    if mode=="reach": return H(330,520,186,1,.55)+S(326,488,-6,"")
    return H(170,470,170,1,.1)+H(630,470,190,-1,.1)+S(150,440,14,"")+S(650,440,-14,"")
def collar(): return f'<ellipse cx="260" cy="210" rx="190" ry="120" fill="none" stroke="{K}" stroke-width="66"/><ellipse cx="260" cy="210" rx="190" ry="120" fill="none" stroke="#b3202e" stroke-width="50" filter="url(#vm)"/>'+line("M 80 190 Q 120 90 260 84 Q 400 90 440 190",5,"#ff8a80",.6)+''.join(e(260+190*math.cos(a),210+120*math.sin(a),9,9,"#d6d9de",3) for a in [k*.52 for k in range(12)])+e(260,392,62,62,"#e8b84a",8)+line("M 226 376 h 68 M 232 398 h 56 M 240 418 h 40",7,"#6a4410")
if __name__=="__main__":
    save("dog1",{**{f"d_{m}":(1100,680,0,lie(m)) for m in ("sleep","wide")},**{f"r_{m}":(800,1300,-60,rise(m)) for m in ("wide","grin")},**{f"s_{m}":(700,1500,0,shape(m)) for m in ("low","mid","high","collar")},"paw":(500,1400,0,paw()),"y_reach":(700,1100,0,arm("reach")),"y_hold":(800,1000,0,arm("hold")),"collar":(520,470,0,collar())},1.3)
