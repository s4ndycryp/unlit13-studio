"""The Breather (blind, big ears, long neck, hangs from the bathroom ceiling), its shape behind the curtain, your hands -> public/breath1/*.png, painted kit."""
exec(open("baby1/poses.py").read().split("\nif __name__")[0])
LI,LS="#c3b8d6","#5b4a7e"
def breather(mode):  # 1000x1700: head on top, a neck as long as an arm under it (hung upside down in the set)
    s=limb("M 500 800 C 470 1050 540 1300 500 1760",190,LI)+soft("M 540 800 C 520 1050 590 1300 560 1720 H 620 C 650 1300 580 1050 600 800 Z",LS,.85)+''.join(line(f"M {410+6*math.sin(i)} {900+i*62} q 90 {34+6*(i%3)} 186 -4",6,K,.42) for i in range(13))
    for m in (-1,1):
        E=f"M {500+m*250} 330 C {500+m*340} 180 {500+m*470} 210 {500+m*468} 360 C {500+m*464} 500 {500+m*350} 600 {500+m*252} 560 Z"
        s+=p(E,LI,8)+soft(f"M {500+m*280} 360 C {500+m*340} 270 {500+m*420} 290 {500+m*416} 380 C {500+m*410} 470 {500+m*340} 530 {500+m*286} 510 Z","#7d4a78",.8)+line(f"M {500+m*292} 360 C {500+m*350} 280 {500+m*424} 300 {500+m*416} 390 C {500+m*404} 460 {500+m*340} 470 {500+m*330} 420",7,K,.6)
    F="M 500 90 C 700 90 790 250 776 430 C 768 600 720 780 610 860 C 550 900 450 900 390 860 C 280 780 232 600 224 430 C 210 250 300 90 500 90 Z"
    s+=f'<path d="{F}" fill="{LI}" filter="url(#vf)"/>'+clip("bf"+mode,F,soft("M 640 80 C 740 360 700 700 540 900 H 820 V 80 Z",LS,.85)+soft("M 220 90 H 780 V 220 Q 500 150 220 240 Z","#efe8f6",.35)+''.join(line(f"M {500+q*90} 96 Q {500+q*130} 170 {500+q*118} 250",3,"#7a5aa8",.55) for q in (-1.6,-.7,.5,1.5))+soft("M 260 560 Q 380 640 372 840 L 240 880 Z",LS,.6)+soft("M 740 560 Q 624 640 632 840 L 760 880 Z",LS,.7))+line(F,9)
    for m in (-1,1):
        X=500+m*122; s+=f'<ellipse cx="{X}" cy="390" rx="104" ry="96" fill="#4a3566" opacity=".75" filter="url(#bl9)"/>'
        if mode=="shut": s+=p(f"M {X-74} 386 Q {X} 316 {X+74} 386 Q {X} 436 {X-74} 386 Z","#b3a6c9",6)+line(f"M {X-74} 390 Q {X} 446 {X+74} 390",10)+''.join(line(f"M {X+q*24} {416-abs(q)*6} l {q*3} 18",6) for q in (-2,-1,0,1,2))
        else:
            k=1.0 if mode=="grin" else 1.12; s+=e(X,390,80*k,78*k,"#f5f1ea",8)+''.join(line(f"M {X+math.cos(a)*78*k:.0f} {390+math.sin(a)*76*k:.0f} q {-math.cos(a)*18:.0f} {-math.sin(a)*18+5:.0f} {-math.cos(a+.3)*42:.0f} {-math.sin(a+.3)*42:.0f}",4,"#a8487a",.75) for a in [q*.63 for q in range(10)])+e(X,394,36,36,"#cfd8e4",4)+e(X,394,13,13,"#8a93a8")+e(X-14,376,9,9,"#fff")
        s+=line(f"M {X-m*92} 300 Q {X} 262 {X+m*96} 316 M {X-86} 488 Q {X} 518 {X+88} 484",6,K,.45)
    for m in (-1,1): s+=p(f"M {500+m*8} 560 C {500+m*20} 520 {500+m*66} 530 {500+m*64} 574 C {500+m*60} 610 {500+m*18} 610 {500+m*8} 560 Z","#1a0a1c",6)
    s+=line("M 470 440 Q 456 500 436 540 M 532 440 Q 546 500 566 540",5,K,.4)
    if mode=="shut": s+=line("M 330 706 Q 500 748 672 700",12)+''.join(line(f"M {350+i*32} {702+26*math.sin(i/10*3.14):.0f} v 26",5,K,.55) for i in range(11))+line("M 318 688 q -12 16 0 36 M 684 682 q 14 16 2 36",8)
    elif mode=="grin":
        M="M 296 664 Q 500 740 706 656 Q 716 800 500 838 Q 290 804 296 664 Z"; s+=f'<path d="{M}" fill="#22040f"/>'+clip("bm"+mode,M,line("M 290 670 Q 500 750 712 662",40,"#a8506e")+line("M 300 800 Q 500 850 700 796",44,"#8f3f5c")+''.join(f'<rect x="{294+i*34.5}" y="{684+42*math.sin((i+.5)/12*3.14):.0f}" width="33" height="{58+12*((i*5)%3)}" rx="9" fill="#ede4c8" stroke="{K}" stroke-width="4"/>'+f'<rect x="{300+i*34}" y="{756+28*math.sin((i+.5)/12*3.14):.0f}" width="32" height="60" rx="9" fill="#d9cda6" stroke="{K}" stroke-width="4"/>' for i in range(12)))+line(M,9)
    else:  # breathing in: a great round hole of a mouth, the air going into it
        s+=e(500,742,142,128,"#a8506e",10)+e(500,742,116,102,"#14020a",6)+''.join(p(f"M {500+math.cos(a-.12)*120:.0f} {742+math.sin(a-.12)*106:.0f} L {500+math.cos(a)*74:.0f} {742+math.sin(a)*64:.0f} L {500+math.cos(a+.12)*120:.0f} {742+math.sin(a+.12)*106:.0f} Z","#ede4c8",4) for a in [q*2*math.pi/16 for q in range(16)])+''.join(line(f"M {500+math.cos(a)*190:.0f} {742+math.sin(a)*170:.0f} L {500+math.cos(a)*158:.0f} {742+math.sin(a)*142:.0f}",6,K,.4) for a in [q*2*math.pi/14 for q in range(14)])
    return s
def sil(mode):  # its shape through the wet curtain, 900x1900
    c="#0a0a1c"; lean=60 if mode=="listen" else 0
    s=p(f"M {410+lean*.5} 420 C 330 480 300 700 330 1000 L 300 1900 H 420 L 450 1200 L 480 1900 H 600 L 570 1000 C 600 700 570 480 {490+lean*.5} 420 Z",c,0)+limb(f"M 450 480 C {440+lean} 380 {450+lean} 330 {450+lean*1.6} 250",84,c)+e(450+lean*1.7,170,104,130,c)
    for m in (-1,1): s+=e(450+lean*1.7+m*124,176,48,70,c)
    A=("M 350 520 Q 210 800 240 1160","M 550 520 Q 700 800 670 1160") if mode!="listen" else ("M 350 520 Q 210 800 240 1160","M 550 520 Q 760 560 700 250")
    for q in A:
        s+=limb(q,46,c); X,Y=[float(v) for v in q.split()[-2:]]; u=1 if Y>600 else -1; s+=''.join(line(f"M {X+k*12} {Y} q {k*12} {u*60} {k*16} {u*130}",14,c) for k in (-1.5,-.5,.5,1.5))
    return s
def flat(svg,c="#0a0a1c"):  # any drawing as a plain dark shape
    return '<filter id="fl"><feColorMatrix values="0 0 0 0 0.04  0 0 0 0 0.04  0 0 0 0 0.11  0 0 0 1 0"/></filter><g filter="url(#fl)">'+svg+'</g>'
def above():  # seen from the room: it hangs over you, arms down on both sides, 1000x1900
    b=breather("shut"); L=''.join(f'<g transform="translate({500+m*330} 1500) rotate(180) scale({.62*m} .78) translate(-350 0)">{claw()}</g>' for m in (-1,1))
    return flat(f'<g transform="translate(500 850) rotate(180) scale(.62) translate(-500 0)">{b}</g>'+L)
def hang(): return claw().replace(PALE,LI).replace(PS,LS)
def hands():  # both your hands up by your mouth, 1300x700
    g=hold(); i=g.index('<path d="M -240 480'); return g
if __name__=="__main__":
    H='<g transform="translate(200 0)">'+pj(220,580,8,"",1.1)+pj(680,580,-8,"",1.1)
    save("breath1",{**{f"b_{m}":(1000,1700,0,breather(m)) for m in ("shut","grin","open")},**{f"s_{m}":(900,1900,0,sil(m)) for m in ("stand","listen")},"above":(1000,1900,0,above()),"you":(900,1300,0,flat('<g transform="translate(100 60)">'+hero("calm",dict(skin="#111",shade="#111",hair="#111",hairlight="#111",iris="#111",lip="#111",coat="#111",coatS="#111",coatL="#111",hand="#111",legs="#111",shoe="#111"),"crop","hands")+"</g>")),"hang":(700,1900,0,hang()),"y_hold":(1300,1000,0,hold().replace("#a8322f","#8fd0d8").replace("#3a0a14","#1c4a66").replace("#f0b9a0","#ffffff"))},1.3)
    from PIL import Image
    n=["b_shut","b_grin","b_open","s_stand","s_listen","above","you","hang","y_hold"]; W=Image.new("RGB",(9*330,560),"#4a5a78")
    for i,k in enumerate(n): im=Image.open(f"public/breath1/{k}.png"); im.thumbnail((320,550)); W.paste(im,(i*330,0),im)
    W.save("out/breath1/cards.png")
