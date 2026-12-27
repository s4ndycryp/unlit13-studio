"""Escape room drawings -> public/escape1/*.png. The Butcher: a stitched pink pig mask with a brass padlock hanging through the snout, keys for teeth and a striped boater hat, in a stained white apron. Stains only."""
exec(open("kit/draw.py").read()); exec(open("kit/killer.py").read())
ME=dict(skin="#e0b090",shade="#8a5448",iris="#3a6a8a",lip="#a8545a",hair="#b8622a",hairlight="#ffb870",coat="#4a3a8a",coatS="#1a1440",coatL="#9a8aff",legs="#2a2c38",shoe="#3a3f4c",hand="#d09c80")
PK,PS,PL="#e79a94","#8a3a44","#ffd2c4"; B,BS,BL="#d9a03a","#6a4210","#ffe9a0"
def key(x,y,h,up):
    d=-1 if up else 1; return p(f"M {x-9} {y} H {x+9} V {y+d*h} L {x} {y+d*(h+14)} L {x-9} {y+d*h} Z","#dfe4ea",5)+p(f"M {x+9} {y+d*(h-30)} h 12 v {d*10} h -12 Z","#dfe4ea",4)+p(f"M {x+9} {y+d*(h-12)} h 9 v {d*8} h -9 Z","#dfe4ea",4)
def pig(cx,cy,k,mode,u=""):
    op=mode=="open"; id=mode+u+str(int(k*100)); s=""; j=74 if op else 0
    for m in (-1,1): s+=p(f"M {350+m*170} 190 Q {350+m*330} 110 {350+m*318} 300 Q {350+m*270} 330 {350+m*226} 300 Z",PK,9)+soft(f"M {350+m*210} 210 Q {350+m*290} 170 {350+m*286} 280 Z",PS,.7)
    J=f"M 190 {470+j} Q 200 {600+j} 350 {618+j} Q 500 {600+j} 510 {470+j} Z"; s+=(p(f"M 186 440 H 514 L 506 {520+j} H 194 Z","#12060a",8) if op else "")+p(J,PK,9)+clip("pj"+id,J,soft(f"M 430 {440+j} H 540 V {640+j} H 400 Z",PS,.8))
    F="M 350 110 C 530 110 610 210 590 350 C 580 450 530 510 450 520 H 250 C 170 510 120 450 110 350 C 90 210 170 110 350 110 Z"; s+=p(F,PK,10)+clip("pf"+id,F,soft("M 460 90 Q 620 300 500 540 H 660 V 90 Z",PS,.8)+soft("M 150 320 Q 160 160 320 138 Q 210 200 200 340 Z",PL,.85)+splat(430,190,70,40,5,8))
    s+=line("M 420 128 Q 470 220 440 330",6,"#4a1a24")+"".join(line(f"M {a} {b} l 26 8",6,"#4a1a24") for a,b in ((418,160),(434,196),(440,232),(438,268),(430,304)))
    for m in (-1,1):
        x=350+m*112; s+=e(x,300,66,56,"#1a080c",8)+(e(x,300,32,32,"#ff3a1c",0)+e(x,300,16,16,"#fff0a0",0)+e(x,300,96,96,"url(#redg)",0,'opacity=".7"') if op else e(x,302,15,15,"#ff5a1a",0)+e(x-3,299,6,6,"#fff0a0",0))+p(f"M {x-80} {252+m*-26*-1} L {x+80} {252-m*26} L {x+74} {222-m*26} L {x-74} {222+m*26} Z",PS,6)
    s+=e(350,420,112,78,"#f2b0a6",9)+soft("M 400 350 Q 470 420 400 494 L 360 490 Q 420 420 370 350 Z",PS,.7)+e(308,416,20,30,"#2a0c14",5)+e(392,416,20,30,"#2a0c14",5)
    y0=500; s+="".join(key(214+q*39,y0 if op else y0-6,46 if op else 26,False) for q in range(8))+("".join(key(232+q*39,478+j,34,True) for q in range(7)) if op else "")
    ly=440; s+=line(f"M 312 {ly} C 312 {ly+80} 388 {ly+80} 388 {ly}",15,"#c9d2de")+(line(f"M 350 {ly+58} v 10",12,"#c9d2de"))+p(f"M 300 {ly+58} H 400 Q 412 {ly+58} 412 {ly+72} V {ly+140} Q 412 {ly+156} 396 {ly+156} H 304 Q 288 {ly+156} 288 {ly+140} V {ly+72} Q 288 {ly+58} 300 {ly+58} Z",B,8)+soft(f"M 380 {ly+60} h 30 v 94 h -40 Z",BS,.8)+soft(f"M 298 {ly+68} h 22 v 74 h -22 Z",BL,.8)+e(350,ly+98,13,13,"#1a0c04",0)+p(f"M 343 {ly+100} h 14 l 5 36 h -24 Z","#1a0c04",0)
    s+=p("M 90 140 Q 350 80 610 140 Q 618 166 604 178 Q 350 122 96 178 Q 82 166 90 140 Z","#efe2b8",8)+p("M 190 118 L 200 10 Q 350 -20 500 10 L 510 118 Q 350 90 190 118 Z","#efe2b8",8)+p("M 193 90 L 190 118 Q 350 90 510 118 L 507 90 Q 350 62 193 90 Z","#a3222c",6)+"".join(line(f"M {x} {14-abs(x-350)*-.02:.0f} L {x+(x-350)*.05:.0f} 74",7,"#a3222c",.8) for x in range(230,480,40))
    return f'<g transform="translate({cx} {cy}) scale({k}) translate(-350 -330)">{s}</g>'
apron=p("M 236 560 L 464 560 L 540 1110 Q 350 1160 160 1110 Z","#ece6d8",7)+clip("ap","M 236 560 L 464 560 L 540 1110 Q 350 1160 160 1110 Z",soft("M 430 540 L 470 1160 H 600 V 540 Z","#8a8090",.6)+soft("M 200 900 Q 350 780 520 900 V 1160 H 150 Z",RED,.75)+splat(350,760,120,150,8,26))+line("M 240 560 Q 250 500 290 470 M 460 560 Q 450 500 410 470",12,"#ece6d8")
cleaver='<g transform="translate(632 210) rotate(16)">'+p("M -14 -20 H 14 V 110 H -14 Z","#5a3a20",6)+p("M -34 -190 H 92 V -40 H -34 Z","#c9d2de",7)+soft("M -30 -90 H 90 V -44 H -30 Z",RED,.8)+e(66,-164,10,10,"#20222c",3)+"</g>"
if __name__=="__main__":
    save("escape1",{"k_stand":(700,1540,-90,body("stand",pig,"#b9c4cc","#4a5560","#ffffff","#d8dde2",apron)),"k_reach":(800,1540,-90,'<g transform="translate(40 0)">'+body("reach",pig,"#b9c4cc","#4a5560","#ffffff","#d8dde2",apron,held=cleaver)+"</g>"),"face":(720,740,-50,pig(360,350,1,"shut","f")),"faceo":(720,800,-50,pig(360,350,1,"open","f")),
      "p1":(700,1200,-60,hero("calm",dict(ME,coat="#d8a02c",coatS="#6a4210",coatL="#ffe08a",hair="#2a1c1a",hairlight="#7a5a4a"),"bob","down")),"p2":(700,1200,-60,hero("calm",dict(ME,coat="#3a8a5a",coatS="#123a24",coatL="#9affc0",skin="#8a5a40",shade="#4a2a2a",hand="#7e5038",hair="#1a1a22",hairlight="#5a5a70"),"short","down")),**witness(ME,"short")},1.3)
