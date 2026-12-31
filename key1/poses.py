"""Station key stall drawings -> public/key1/*.png. The customer: an old railway porter's cap, sagging grey-green face, round eyes with keyhole pupils, a mouth full of brass key bits for teeth, long navy coat lined with a hundred tagged keys. Stains only."""
exec(open("kit/draw.py").read()); exec(open("kit/killer.py").read())
ME=dict(skin="#e8b48c",shade="#8a4a3a",iris="#5a7a3a",lip="#a85048",hair="#c8642a",hairlight="#ffb060",coat="#e8a020",coatS="#7a3a10",coatL="#ffe08a",legs="#2a2c38",shoe="#3a3f4c",hand="#dca880")
SK,SS,SL="#b9c4a0","#4a5a52","#eef4cc"; BR,BD="#e6b040","#7a4a10"
def keyhole(x,y,s): return e(x,y-5*s,7.5*s,7.5*s,"#08050a",0)+f'<path d="M {x-3.5*s} {y} L {x+3.5*s} {y} L {x+7*s} {y+15*s} H {x-7*s} Z" fill="#08050a"/>'
def key(x,y,s=1,rot=0,c=BR,tag=None,tc="#fff2d0"):
    g=e(0,0,26,26,c,7)+e(0,0,11,11,"#120a0a",5)+p("M -7 22 H 7 V 122 H -7 Z",c,5)+p("M 6 78 H 26 V 90 H 16 V 98 H 28 V 114 H 6 Z",c,5)
    if tag: g=p("M -4 -16 L -34 -58 M -30 -60 h 0","none",5)+f'<g transform="translate(-34 -78) rotate(-8)">'+p("M -46 -26 H 46 V 26 H -46 L -58 0 Z",tc,5)+f'<text x="0" y="13" font-family="Arial" font-weight="900" font-size="36" text-anchor="middle" fill="#1c1420">{tag}</text></g>'+g
    return f'<g transform="translate({x} {y}) rotate({rot}) scale({s})">{g}</g>'
def keyman(cx,cy,k,mode,u=""):
    op=mode=="open"; id=mode+u+str(int(k*100)); j=84 if op else 0; s=""
    for m in (-1,1): s+=p(f"M {350+m*200} 250 Q {350+m*290} 210 {350+m*276} 340 Q {350+m*262} 430 {350+m*196} 396 Z",SK,8)+line(f"M {350+m*220} 284 q {m*30} 10 {m*6} 76",5,SS)
    F=f"M 138 200 C 130 60 240 20 350 20 C 460 20 570 60 562 200 C 566 330 590 420 548 {500+j} Q 520 {600+j} 440 {632+j} Q 350 {668+j} 260 {632+j} Q 180 {600+j} 152 {500+j} C 110 420 134 330 138 200 Z"
    s+=p(F,SK,10)+clip("kf"+id,F,soft(f"M 440 0 Q 540 320 430 {720+j} H 640 V 0 Z",SS,.85)+soft("M 150 180 Q 170 110 270 90 Q 200 200 196 380 L 150 420 Z",SL,.8)+soft("M 130 60 H 570 V 176 Q 350 226 130 176 Z",SS,.8)+soft(f"M 150 400 Q 236 450 220 {560+j} Q 150 520 150 400 Z",SS,.6)+splat(230,590+j,80,44,8,10)+"".join(line(d,4,SS,.7) for d in ("M 160 380 Q 210 420 176 520","M 540 380 Q 490 420 524 520","M 176 350 Q 216 384 262 372","M 524 350 Q 484 384 438 372")))
    for m in (-1,1):
        x=350+m*104
        s+=soft(f"M {x-88} 262 Q {x} 160 {x+88} 262 Q {x} 396 {x-88} 262 Z","#2a2430",.95,4)+e(x,266,60 if op else 56,58 if op else 50,"#fbf2c8",7)+"".join(line(f"M {x+a*56} {266+b} q {-a*14} {b*.2} {-a*28} {-b*.3}",3,"#c2302a",.9) for a in (-1,1) for b in (-18,-4,12,24))
        s+=e(x,268,29,29,"#e08a18" if not op else "#d8281c",5)+keyhole(x,264,1.35 if not op else 1.1)+e(x-14,250,7,6,"#fff",0)
        s+=line(f"M {x-52} 330 Q {x} 362 {x+52} 328",6,SS,.9)+line(f"M {x-40} 346 Q {x} 376 {x+40} 344",4,SS,.8)
    s+=p("M 330 270 Q 306 350 300 386 Q 322 416 350 404 Q 380 416 400 386 Q 394 350 370 270 Z",SK,6)+clip("kn"+id,"M 330 270 Q 306 350 300 386 Q 322 416 350 404 Q 380 416 400 386 Q 394 350 370 270 Z",soft("M 360 260 H 410 V 420 H 356 Z",SS,.8))+e(330,392,9,6,"#1a1014",0)+e(372,392,9,6,"#1a1014",0)
    M=f"M 168 440 Q 260 424 350 440 Q 440 424 532 440 Q 548 {500+j} 470 {566+j} Q 350 {606+j} 230 {566+j} Q 152 {500+j} 168 440 Z"
    g=e(350,570+j-20,100,34,"#a3222c",5) if op else ""
    for q in range(9):
        x=176+q*39; h=62-abs(q-4)*3+(q%3)*8; c=BR if q%3 else "#f6cf6a"
        g+=p(f"M {x} 420 H {x+34} V {430+h*.55:.0f} H {x+24} V {430+h*.75:.0f} H {x+34} V {430+h:.0f} H {x+17} L {x+4} {430+h-10:.0f} V {430+h*.6:.0f} H {x} Z",c,5)
        if q<8: b=580+j-abs(q-3.5)*8; g+=p(f"M {x+20} {b+30:.0f} H {x+54} V {b-34:.0f} H {x+42} V {b-20:.0f} H {x+32} V {b-44-(q%2)*8:.0f} H {x+20} Z","#c8902c",5)
    s+=p(M,"#16060a",9)+clip("km"+id,M,g)+line(M,9)+"".join(line(f"M {x} {y+j} v {h}",10,RED,.95) for x,y,h in ((262,572,58),(356,590,60),(448,570,82)))
    C="M 116 150 Q 100 -60 210 -96 Q 350 -140 490 -96 Q 600 -60 584 150 Q 350 90 116 150 Z"
    s+=p(C,"#24407a",10)+clip("kc"+id,C,soft("M 430 -140 Q 500 0 470 170 H 640 V -140 Z","#0a1430",.9)+soft("M 130 120 Q 130 -40 220 -80 L 260 -70 Q 180 0 180 130 Z","#7aa0ea",.6))+p("M 112 156 Q 350 88 588 156 L 584 96 Q 350 30 116 96 Z","#a3121c",8)+p("M 120 150 Q 350 84 580 150 Q 560 206 350 178 Q 140 206 120 150 Z","#10131f",8)+line("M 170 160 Q 350 120 520 158",5,"#6a7aa0",.7)
    s+=e(350,18,52,52,BR,8)+keyhole(350,14,2.2)
    return f'<g transform="translate({cx} {cy}) scale({k}) translate(-350 -300)">{s}</g>'
TR=p("M 350 500 L 262 474 L 214 610 L 330 700 Z","#2f56a4",7)+p("M 350 500 L 438 474 L 486 610 L 370 700 Z","#12234e",7)+line("M 350 700 V 1130",6,"#0a1430")+"".join(e(322+q*56,y,15,15,BR,5) for y in (760,860,960) for q in (0,1))
def lining(m):
    d=f"M {350+m*70} 480 Q {350+m*250} 470 {350+m*380} 600 L {350+m*400} 1130 Q {350+m*250} 1180 {350+m*60} 1120 Z"; r=random.Random(4+m); g=""
    for a in range(4):
        y=610+a*132; g+=line(f"M {350+m*80} {y-24} H {350+m*400}",7,"#5a0d18")
        for b in range(5): x=350+m*(112+b*64); g+=key(x,y,.62,r.uniform(-9,9),(BR,"#c9d2de","#d8803a")[(a+b)%3])+f'<g transform="translate({x} {y-4}) rotate({r.uniform(-9,9):.0f})">'+p("M -27 -15 H 27 V 13 H -27 Z","#fff2d0",4)+f'<text y="8" font-family="Arial" font-weight="900" font-size="21" text-anchor="middle" fill="#1c1420">{["ANN","BEN","CAL","DEE","EVE","FAY","GUS","HAL","IVY","JON","KIM","LEE","MIA","NED","OLA","PIP","RAE","SAM","TIM","VAL"][(a*5+b+(9 if m>0 else 0))%20]}</text></g>'
    return p(d,"#a8283a",9)+clip("kl"+str(m),d,soft(f"M {350+m*300} 460 H {350+m*430} V 1200 H {350+m*340} Z","#4a0814",.8)+g+splat(350+m*230,1010,120,90,7+m,16))+hand(350+m*394,640,150*m,"#b9c4a0",-m,.3)
if __name__=="__main__":
    K_=("#24407a","#0a1430","#7aa0ea"); G=SK
    badge=p("M 236 330 Q 350 380 464 330 L 500 760 H 200 Z","#8a2a2a",7)+""+p("M 290 440 h 120 v 60 h -120 Z","#fff6dc",5)+'<text x="350" y="484" font-family="Arial" font-weight="900" font-size="44" text-anchor="middle" fill="#8a2a2a">KEYS</text>'
    save("key1",{"k_stand":(700,1680,-150,body("stand",keyman,*K_,G,TR,fk=.62)),"k_open":(900,1680,-150,'<g transform="translate(100 0)">'+body("stand",keyman,*K_,G,TR,fk=.62)+lining(-1)+lining(1)+"</g>"),"k_reach":(800,1680,-150,'<g transform="translate(40 0)">'+body("reach",keyman,*K_,G,TR,fk=.62)+"</g>"),
      "face":(720,900,-140,keyman(360,300,1,"shut","f")),"faceo":(720,960,-140,keyman(360,300,1,"open","f")),
      "hand":(420,560,-20,f'<g transform="translate(210 90) scale(2.6) translate(-210 -90)">{hand(210,110,0,G,1,.25,True)}</g>'+splat(210,360,90,80,5,14)),
      "cleankey":(400,560,0,key(230,250,2.2,-4,"#c9d2de")),"mykey":(400,560,0,key(230,250,2.2,6)+splat(230,470,40,50,3,8)),**witness(ME,"short",badge)},1.3)
