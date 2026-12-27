"""Car wash drawings -> public/foam1/*.png. The Scrubber: a head made of spinning blue brush bristles, two car headlights for eyes, wiper blades for eyebrows and a chrome grille of teeth, in yellow oilskins. Stains only."""
exec(open("kit/draw.py").read()); exec(open("kit/killer.py").read())
ME=dict(skin="#caa07a",shade="#6a4a3a",iris="#5a7a3a",lip="#96584c",hair="#e0c060",hairlight="#fff0a0",coat="#e0622a",coatS="#6a1e0c",coatL="#ffb07a",legs="#2a2c38",shoe="#3a3f4c",hand="#ba906c")
def brush(cx,cy,k,mode,u=""):
    op=mode=="open"; id=mode+u+str(int(k*100)); s=""; r=random.Random(7); j=64 if op else 0
    for ring,(R0,R1,cs,n) in enumerate(((150,330,("#123a7a","#1a4a9a"),46),(120,292,("#1f66c8","#2a7ae0"),42),(90,244,("#3a94f0","#58b0ff","#2f82dc"),36))):
        for i in range(n):
            a=i*2*math.pi/n+ring*.07; q=R1*r.uniform(.9,1.06); b=a+.22; x0,y0,x1,y1=350+R0*math.cos(a),330+R0*math.sin(a),350+q*math.cos(b),330+q*math.sin(b)*1.02
            c=r.choice(cs) if not (ring==0 and r.random()<.2) else RED; s+=line(f"M {x0:.0f} {y0:.0f} Q {350+.8*q*math.cos(a):.0f} {330+.8*q*math.sin(a):.0f} {x1:.0f} {y1:.0f}",30,"#081428")+line(f"M {x0:.0f} {y0:.0f} Q {350+.8*q*math.cos(a):.0f} {330+.8*q*math.sin(a):.0f} {x1:.0f} {y1:.0f}",21,c)
    F="M 350 150 C 480 150 540 230 530 330 C 524 400 500 440 470 456 H 230 C 200 440 176 400 170 330 C 160 230 220 150 350 150 Z"; s+=p(F,"#20304a",9)+clip("bf"+id,F,soft("M 440 140 Q 560 300 460 470 H 580 V 140 Z","#060c1c",.9))
    for m in (-1,1):
        x=350+m*88; s+=e(x,286,78,78,"#c9d2de",8)+e(x,286,62,62,"#fff6c8" if op else "#ffd860",5)+"".join(line(f"M {x-50} {y} H {x+50}",3,"#b08a2a",.6) for y in (262,286,310))+e(x+m*-6,290,20,24,"#1a0a08",0)+e(x+m*-6,288,8,9,"#ff3a1c",0)+(e(x,286,120,120,"url(#redg)",0,'opacity=".55"') if op else "")
        s+=line(f"M {350+m*20} {216} L {350+m*176} {176}",20,"#0c1018")+line(f"M {350+m*24} {213} L {350+m*170} {175}",7,"#7a8494")
    G=f"M 190 {388} H 510 Q 526 {388} 524 {410} L 506 {486+j} Q 500 {506+j} 480 {506+j} H 220 Q 200 {506+j} 194 {486+j} L 176 {410} Q 174 {388} 190 {388} Z"; s+=p(G,"#c9d2de",9)+p(f"M 206 408 H 494 L 482 {486+j} H 218 Z","#0c0507",6)
    h=30+j*.5; s+="".join(p(f"M {212+q*31} 408 H {239+q*31} L {226+q*31} {408+h+(q%2)*8} Z","#eef2f6",5) for q in range(9))+"".join(p(f"M {226+q*31} {486+j} H {252+q*31} L {239+q*31} {486+j-h+(q%2)*6} Z","#c9d2de",5) for q in range(8))+"".join(line(f"M {x} {506+j} v {q}",11,RED,.95) for x,q in ((230,60),(300,90),(372,50),(440,80)))
    return f'<g transform="translate({cx} {cy}) scale({k}) translate(-350 -330)">{s}</g>'
trim=line("M 350 540 V 1140",12,"#6a4a08")+"".join(e(350,y,14,14,"#c9d2de",4) for y in (620,740,860,980))+p("M 392 640 h 110 v 60 h -110 Z","#1f66c8",5)+'<text x="447" y="683" font-family="Arial" font-weight="900" font-size="34" text-anchor="middle" fill="#fff">WASH</text>'
def foam(w,h,seed,red=0):
    r=random.Random(seed); top=lambda x: 70+(h-120)*abs((x-w/2)/(w/2))**2.4; B1,B2,B3=("#e8707a","#c8303c","#ffd0d0") if red else ("#eef6ff","#b8d4ea","#ffffff"); s="M 10 %d "%h+" ".join(f"L {x} {top(x)+30:.0f}" for x in range(20,w-10,30))+f" L {w-10} {h} Z"
    s=f'<path d="{s}" fill="{B1}"/>'; pts=[(x,top(x)+r.uniform(18,40),r.uniform(30,50)) for x in range(30,w-20,44)]+[(x:=r.uniform(40,w-40),r.uniform(top(x)+60,h-20),r.uniform(26,58)) for _ in range(80)]
    for x,y,q in sorted(pts,key=lambda v:v[1]):
        c=B2 if r.random()<.25 else B1; s+=e(round(x),round(min(y,h-q)),round(q),round(q*.92),c,4)+soft(f"M {x-q*.2:.0f} {min(y,h-q)+q*.8:.0f} Q {x+q*.9:.0f} {min(y,h-q)+q*.7:.0f} {x+q*.8:.0f} {min(y,h-q)-q*.3:.0f} Q {x+q*.4:.0f} {min(y,h-q)+q*.4:.0f} {x-q*.2:.0f} {min(y,h-q)+q*.8:.0f} Z",B2,.8)+e(round(x-q*.32),round(min(y,h-q)-q*.34),round(q*.28),round(q*.2),B3,0,'opacity=".95"')
    return s
def prints(): 
    s=""
    for i in range(5): s+=f'<g transform="translate({150+(i%2)*130} {90+i*150}) rotate({-6+(i%2)*12})">'+e(0,0,34,54,"#8e0f18",0)+e(0,74,24,26,"#8e0f18",0)+"</g>"
    return s
if __name__=="__main__":
    Y=("#e8b820","#6a4a08","#fff08a","#1c1e26")
    save("foam1",{"k_stand":(700,1540,-90,body("stand",brush,*Y,trim,legs="#c89a18",fk=.66)),"k_reach":(800,1540,-90,'<g transform="translate(40 0)">'+body("reach",brush,*Y,trim,legs="#c89a18",fk=.66)+"</g>"),"face":(740,760,-30,brush(370,350,1,"shut","f")),"faceo":(740,780,-30,brush(370,350,1,"open","f")),
      "foamw":(1000,520,0,foam(1000,520,3)),"foamr":(1000,520,0,foam(1000,520,3,.75)),"prints":(430,800,0,prints()),**witness(ME,"short")},1.3)
