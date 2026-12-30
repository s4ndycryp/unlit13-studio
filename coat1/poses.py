"""New Year's cloakroom drawings -> public/coat1/*.png. The guest: a long bone-white face stretched into a grin from ear to ear, ringed eyes, gold paper party hat, streamers, and a stolen fur coat over a plum dinner suit. The girl behind the last coat, and the coat itself. Stains only."""
exec(open("kit/draw.py").read()); exec(open("kit/killer.py").read())
ME=dict(skin="#7a4e36",shade="#3a2020",iris="#7a5a2a",lip="#7a3a3a",hair="#141018",hairlight="#5a4a6a",coat="#f2ead8",coatS="#8a7a8a",coatL="#ffffff",legs="#2a2c38",shoe="#3a3f4c",hand="#6e4430")
GI=dict(skin="#f2c8ac",shade="#a06458",iris="#3a7aa0",lip="#c0485a",hair="#e8b850",hairlight="#fff0b0",coat="#2ac0c8",coatS="#0a4a5a",coatL="#b8ffff",legs="#e4b498",shoe="#ffffff",hand="#e4b498")
SK,SS,SL="#e9e2d2","#7a6a86","#ffffff"
def grin(cx,cy,k,mode,u=""):
    op=mode=="open"; id=mode+u+str(int(k*100)); j=80 if op else 0; s=""
    for m in (-1,1): s+=p(f"M {350+m*206} 250 Q {350+m*286} 226 {350+m*268} 330 Q {350+m*250} 400 {350+m*200} 380 Z",SK,8)+line(f"M {350+m*222} 280 q {m*26} 10 {m*8} 64",5,SS)
    F=f"M 134 250 C 120 60 230 -10 350 -10 C 470 -10 580 60 566 250 C 572 400 560 {500+j} 470 {600+j} Q 350 {690+j} 230 {600+j} C 140 {500+j} 128 400 134 250 Z"
    s+=p(F,SK,10)+clip("gf"+id,F,soft(f"M 440 -20 Q 560 300 420 {700+j} H 620 V -20 Z",SS,.85)+soft("M 150 200 Q 170 60 290 24 Q 210 120 190 340 L 150 380 Z",SL,.8)+soft(f"M 150 360 Q 230 420 200 {540+j} Q 150 480 150 360 Z",SS,.7)+soft(f"M 550 360 Q 470 420 500 {540+j} Q 560 480 550 360 Z",SS,.8)+splat(220,560+j,70,50,3,10)+soft("M 130 60 Q 350 130 570 60 V -20 H 130 Z",SS,.55))
    for m in (-1,1):
        x=350+m*100
        s+=soft(f"M {x-84} 240 Q {x} 150 {x+84} 240 Q {x} 372 {x-84} 240 Z","#3a1a4a",.95,4)+e(x,248,54,50 if op else 42,"#fffdf0",7)+"".join(line(f"M {x+a*52} {248+b} q {-a*14} {b*.2} {-a*28} {-b*.3}",3,"#c2302a",.9) for a in (-1,1) for b in (-16,-3,11,22))
        s+=e(x,250,20,20,"#d8a020" if not op else "#d8281c",4)+e(x,250,9 if not op else 6,9 if not op else 6,"#08050a",0)+e(x-7,242,6,5,"#fff",0)
        s+=p(f"M {x-m*78} {196} Q {x} {150} {x+m*76} {128} L {x+m*70} {112} Q {x} {130} {x-m*82} {176} Z","#20141c",5)+"".join(line(f"M {x-50} {306+q*12} Q {x} {330+q*12} {x+50} {304+q*12}",4,SS,.8) for q in range(2))
    s+=line("M 334 280 Q 316 350 326 372 Q 350 392 376 370",7,SS)+e(334,372,8,6,"#3a1a2a",0)+e(364,372,8,6,"#3a1a2a",0)
    M=f"M 148 384 Q 250 440 350 440 Q 450 440 552 384 Q 548 {500+j} 460 {560+j} Q 350 {606+j} 240 {560+j} Q 152 {500+j} 148 384 Z"
    s+=p(M,"#1a060c",9)
    T1=lambda x:440-((x-350)/200)**2*46
    if op: s+=e(350,556+j-24,96,36,"#a3222c",5)
    g=""
    for q in range(11):
        x=174+q*32.5; y=T1(x+16); h=52-abs(q-5)*4+(q%2)*8
        g+=p(f"M {x:.0f} {y-8:.0f} H {x+30:.0f} V {y+h-12:.0f} Q {x+15:.0f} {y+h+6:.0f} {x:.0f} {y+h-12:.0f} Z","#fff4cc" if q!=3 else "#e0a83a",5)
        yb=(566+j)-((x-335)/170)**2*74; g+=p(f"M {x+14:.0f} {yb+20:.0f} H {x+43:.0f} V {yb-38+(q%2)*6:.0f} Q {x+28:.0f} {yb-52+(q%2)*6:.0f} {x+14:.0f} {yb-38+(q%2)*6:.0f} Z","#f0deae",5) if q<10 else ""
    s+=clip("gm"+id,M,g)+line(f"M 148 384 Q 250 440 350 440 Q 450 440 552 384",9)+line("M 128 372 Q 140 366 156 390",7)+line("M 572 372 Q 560 366 544 390",7)
    s+="".join(line(f"M {x} {y+j} v {h}",10,RED,.95) for x,y,h in ((262,566,60),(352,590,56),(440,564,80)))
    s+=p("M 196 50 L 330 -300 L 470 40 Q 340 -20 196 50 Z","#f0b830",9)+clip("gh"+id,"M 196 50 L 330 -300 L 470 40 Q 340 -20 196 50 Z",soft("M 380 -300 L 400 60 H 520 V -300 Z","#7a4a08",.8)+"".join(e(x,y,15,15,c,4) for x,y,c in ((300,-150,"#e0287a"),(352,-90,"#2ac0c8"),(286,-50,"#ffffff"),(400,-20,"#e0287a"),(250,10,"#2ac0c8"),(338,-10,"#7a3ac0"))))+"".join(line(f"M 330 -300 q {dx} {dy} {dx*1.6} {dy+44}",11,c) for dx,dy,c in ((-50,-30,"#e0287a"),(44,-36,"#2ac0c8"),(-14,-60,"#fff0a0")))
    return f'<g transform="translate({cx} {cy}) scale({k}) translate(-350 -300)">{s}</g>'
def fur(x0,x1,y0,y1,c,seed,n=70):
    r=random.Random(seed); return "".join(line(f"M {x:.0f} {y:.0f} q {r.uniform(-12,12):.0f} 14 {r.uniform(-14,14):.0f} {r.uniform(22,40):.0f}",r.uniform(5,9),c,.9) for x,y in ((r.uniform(x0,x1),r.uniform(y0,y1)) for _ in range(n)))
SH=p("M 290 500 L 350 820 L 410 500 Z","#f4f0ea",6)+splat(350,680,30,90,9,12)+p("M 350 548 L 290 512 V 590 Z","#e0287a",6)+p("M 350 548 L 410 512 V 590 Z","#a3104a",6)+e(350,548,16,18,"#ff6aa8",5)
for m,c in ((-1,"#c98a4a"),(1,"#7a4a24")):
    d=f"M {350+m*60} 470 Q {350+m*190} 480 {350+m*196} 620 L {350+m*190} 1150 H {350+m*70} Q {350+m*110} 800 {350+m*60} 470 Z"; SH+=p(d,c,8)+clip("fu"+str(m),d,fur(350+min(m*50,m*200),350+max(m*50,m*200),470,1120,"#f0c080" if m<0 else "#b87a40",5+m,90)+fur(350+min(m*50,m*200),350+max(m*50,m*200),470,1120,"#5a3014",9+m,60))
SH+=line("M 250 480 Q 330 640 250 760 Q 200 860 280 940",12,"#2ac0c8")+line("M 450 480 Q 400 620 460 720 Q 500 800 430 880",12,"#f0b830")
def coat():
    s=line("M 350 60 Q 350 10 384 20 Q 410 40 380 66 Q 350 80 350 120",10,"#c9d2de")+line("M 200 190 L 350 118 L 500 190",18,"#8a5a2a")
    d="M 250 160 Q 350 220 450 160 L 540 210 L 620 640 L 530 670 L 510 480 L 540 1040 Q 350 1090 160 1040 L 190 480 L 170 670 L 80 640 L 160 210 Z"
    s+=p(d,"#d8283a",10)+clip("cc",d,soft("M 420 150 L 460 1080 H 660 V 150 Z","#5a0818",.85)+soft("M 190 220 L 220 1040 H 170 V 220 Z","#ff9aa0",.6))
    s+=p("M 250 160 L 350 420 L 236 340 Z","#ff5a6a",7)+p("M 450 160 L 350 420 L 464 340 Z","#a3121c",7)+line("M 350 420 V 1064",6,"#5a0818")+"".join(e(376,y,15,15,"#f0b830",5) for y in (500,620,740,860))+p("M 206 720 h 104 v 26 h -104 Z","#a3121c",6)+p("M 404 720 h 104 v 26 h -104 Z","#7a0a18",6)
    return s
if __name__=="__main__":
    K=("#5a2458","#200820","#c86ac0"); G="#e9e2d2"
    vest=p("M 236 330 L 350 560 L 464 330 L 480 760 H 220 Z","#7a1a3a",7)+p("M 280 330 L 350 540 L 420 330 Z","#fffaf0",6)+p("M 350 372 L 306 346 V 400 Z","#14101a",5)+p("M 350 372 L 394 346 V 400 Z","#14101a",5)+"".join(e(350,y,8,8,"#f0b830",3) for y in (590,640,690))
    save("coat1",{"k_stand":(700,1680,-250,body("stand",grin,*K,G,SH,fk=.62)),"k_reach":(800,1680,-250,'<g transform="translate(40 0)">'+body("reach",grin,*K,G,SH,fk=.62)+"</g>"),"face":(720,1080,-330,grin(360,300,1,"shut","f")),"faceo":(720,1140,-330,grin(360,300,1,"open","f")),
      "hand":(420,560,-20,f'<g transform="translate(210 90) scale(2.6) translate(-210 -90)">{hand(210,110,0,G,1,.25,True)}</g>'+splat(210,360,90,80,5,14)),"coat":(700,1100,0,coat()),
      **{n:(700,1200,-60,hero(m,GI,"bob","down")) for n,m in (("girl","shock"),("girlL","shockL"))},"girlR":(700,1200,-60,'<g transform="translate(700 0) scale(-1 1)">'+hero("shockL",GI,"bob","down")+"</g>"),**witness(ME,"short",vest)},1.3)
