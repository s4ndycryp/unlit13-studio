"""SEVEN KNOCKS, shared by all seven episodes: Mr. Latch (a narrow old front door for a face), his knocking hand, your phone with the door camera, your hands in the yellow raincoat -> public/knock/*.png.
Another night's number: latch(mode, number="14")."""
exec(open("baby1/poses.py").read().split("\nif __name__")[0])
WD,WDS,WDL="#35544a","#13251f","#5f8a78"; BR,BRS="#d0a040","#6b4712"; CT,CTS="#5c6570","#262c38"; HN="#a9aba0"; YL,YLS="#f2c230","#b98a12"
def doorface(mode,number="12",x=300,y=20,w=400,h=760):
    P=f"M {x} {y+40} Q {x+w/2} {y-34} {x+w} {y+40} L {x+w-6} {y+h} L {x+8} {y+h} Z"; r=random.Random(5)
    s=p(f"M {x-34} {y+34} Q {x+w/2} {y-84} {x+w+34} {y+34} L {x+w+30} {y+h+12} H {x-28} Z","#2a2018",9)+f'<path d="{P}" fill="{WD}" filter="url(#vf)"/>'
    g=''.join(line(f"M {x+r.uniform(0,w):.0f} {y} q {r.uniform(-12,12):.0f} {h/2} {r.uniform(-8,8):.0f} {h}",r.uniform(1.5,4),[WDS,WDL][i%3==0],.5) for i in range(34))+soft(f"M {x+w*.7} {y-40} H {x+w+60} V {y+h+30} H {x+w*.55} Q {x+w*.8} {y+h/2} {x+w*.7} {y-40} Z","#081410",.75)
    for a,b,c,d in ((40,70,140,250),(220,70,140,250),(40,520,140,190),(220,520,140,190)): g+=p(f"M {x+a} {y+b} h {c} v {d} h {-c} Z",WDS,6)+p(f"M {x+a+16} {y+b+18} h {c-32} v {d-36} h {-(c-32)} Z",WD,5)
    g+=''.join(p(f"M {x+a} {y+b} q 18 -14 34 2 q 16 22 -6 40 q -30 6 -34 -14 Z","#8a5c34",3) for a,b in ((26,330),(330,60),(300,690),(150,470),(90,30)))
    s+=clip(f"ld{mode}{number}",P,g)+line(P,9)
    # the eye: a big brass keyhole plate, something bright looking out
    X,Y=x+w/2,y+176; s+=p(f"M {X-76} {Y-104} Q {X} {Y-142} {X+76} {Y-104} L {X+66} {Y+104} Q {X} {Y+140} {X-66} {Y+104} Z",BR,8)+e(X,Y-26,42,42,"#050306",6)+p(f"M {X-20} {Y-6} L {X-34} {Y+84} H {X+34} L {X+20} {Y-6} Z","#050306",6)+e(X,Y-26,40,40,"#050306")+e(X,Y-24,30,30,"#f6f1dc",3)+e(X+2,Y-22,11,11,"#7a1210")+e(X+2,Y-22,5,5,"#050306")+line(f"M {X-26} {Y-34} l 12 4 M {X+27} {Y-14} l -12 -4 M {X-8} {Y-52} l 3 10",3,"#b8322e")+e(X-52,Y-80,8,8,BRS,3)+e(X+52,Y-80,8,8,BRS,3)+e(X-46,Y+90,8,8,BRS,3)+e(X+46,Y+90,8,8,BRS,3)
    # the number of the last house he emptied
    s+=f'<g font-family="DejaVu Serif" font-weight="bold" font-size="100" text-anchor="middle"><text x="{X+4}" y="{y+414}" fill="#1a1008">{number}</text><text x="{X}" y="{y+408}" fill="{BR}" stroke="{K}" stroke-width="5" paint-order="stroke">{number}</text></g>'
    # the mouth: a letterbox with a flap
    L,M=X-142,y+462; s+=p(f"M {L-16} {M-16} h 316 v 116 h -316 Z",BR,8)
    if mode=="shut": s+=p(f"M {L} {M} h 284 v 84 h -284 Z","#b98a30",6)+line(f"M {L+20} {M+66} h 244",6,BRS)+p(f"M {X-40} {M+26} h 80 v 20 h -80 Z",BRS,5)
    else:
        d=0 if mode=="ajar" else 150; s+=p(f"M {L} {M} h 284 v {84+d} h -284 Z","#070205",7)+''.join(p(f"M {L+4+i*28} {M+2} h 26 l -5 {30+(i*7)%13+d*.16:.0f} q -8 9 -16 0 Z",["#d9cda6","#c9b98a"][i%2],4) for i in range(10))+''.join(p(f"M {L+6+i*28} {M+82+d} h 25 l -6 {-(24+(i*5)%11+d*.14):.0f} q -7 -8 -14 0 Z",["#c9b98a","#d9cda6"][i%2],4) for i in range(10))
        s+=p(f"M {L-6} {M-6} L {L-30} {M-34} H {L+314} L {L+290} {M-6} Z","#b98a30",7)
        if d: s+=p(f"M {X-60} {M+232} Q {X-80} {M+330} {X-30} {M+390} Q {X+10} {M+420} {X+44} {M+380} Q {X+84} {M+320} {X+58} {M+232} Z","#8f2f40",7)+line(f"M {X} {M+240} Q {X-6} {M+310} {X+6} {M+376}",6,"#4c101b")
    return s
def arm(m,up=0):  # his arm: sleeve, then a hand with brass on every knuckle
    X=500+m*250; s=limb(f"M {500+m*190} 900 Q {X+m*90} 1130 {X+m*40} 1400",124,CT)+soft(f"M {500+m*220} 920 Q {X+m*120} 1130 {X+m*70} 1400 H {X+m*10} Q {X+m*60} 1130 {500+m*180} 940 Z",CTS,.6)
    hx,hy=X+m*36,1420; s+=''.join(finger([(hx+(i-1.5)*26,hy+50),(hx+(i-1.5)*32,hy+190),(hx+(i-1.5)*35,hy+330),(hx+(i-1.5)*32,hy+470-abs(i-1.5)*40)],38,20,HN,"#3a352a",1.0,6)+e(hx+(i-1.5)*28,hy+92,22,17,BR,5) for i in range(4))+finger([(hx-m*52,hy+20),(hx-m*92,hy+120),(hx-m*86,hy+230)],40,24,HN,"#3a352a",1.0,6)
    return s+p(f"M {hx-60} {hy-20} H {hx+60} L {hx+56} {hy+70} Q {hx} {hy+96} {hx-56} {hy+70} Z",HN,7)
def latch(mode,number="12"):  # 1000x2300: too tall, a wet coat down to the floor
    r=random.Random(3); B="M 330 800 C 200 840 170 960 180 1200 L 130 2070 H 870 L 820 1200 C 830 960 800 840 670 800 Z"
    s=p(B,CT,10)+clip("lc",B,soft("M 640 780 C 760 1200 720 1800 760 2320 H 960 V 780 Z",CTS,.9)+''.join(line(f"M {x} 1000 q {(x-500)*.12:.0f} 600 {(x-500)*.35:.0f} 1300",14,CTS,.5) for x in (300,400,600,700))+''.join(line(f"M {r.uniform(170,840):.0f} {r.uniform(900,2100):.0f} v {r.uniform(40,130):.0f}",5,"#c9dcea",.45) for _ in range(46)))
    s+=line("M 500 860 V 2070",9)+''.join(e(540,y,17,17,BR,5) for y in (980,1180,1380,1580))+p("M 330 800 L 250 900 L 440 1010 L 500 860 Z",CT,8)+p("M 670 800 L 750 900 L 560 1010 L 500 860 Z",CTS,8)
    return s+arm(-1)+arm(1)+doorface(mode,number)
def fist():  # 900x1100: knuckles first
    s=limb("M 560 640 Q 660 860 700 1200",190,CT)+p("M 300 380 Q 300 300 420 290 H 640 Q 740 320 730 460 L 700 660 Q 560 720 420 660 Q 320 560 300 380 Z",HN,8)+soft("M 600 300 Q 700 460 640 680 H 740 V 320 Z","#4a4c50",.7)
    return s+''.join(finger([(360+i*92,330),(330+i*92,440),(350+i*88,560),(390+i*80,600)],82,58,HN,"#3a352a",.6,7)+p(f"M {316+i*92} 330 Q {358+i*92} 280 {402+i*92} 330 L {396+i*92} 392 Q {358+i*92} 412 {322+i*92} 392 Z",BR,7)+line(f"M {334+i*92} 330 q 22 -20 44 0",5,"#fff0b0",.8) for i in range(4))+p("M 500 740 L 780 700 L 800 780 L 520 830 Z",CTS,8)
def cam(mode):  # the picture inside the phone, 360x640
    s=f'<rect width="360" height="640" fill="#1c3040"/>'
    if mode=="street":
        s+=p("M 0 0 H 360 V 250 H 0 Z","#16243c",0)+e(290,60,22,22,"#f4ecd0")+''.join(p(f"M {x} 250 V {y} L {x+45} {y-44} L {x+90} {y} V 250 Z",c,5) for x,y,c in ((-10,130,"#3a3040"),(86,110,"#4a3438"),(182,126,"#33404a"),(276,112,"#40333c")))+''.join(p(f"M {x} {y} h 20 v 26 h -20 Z",c,3) for x,y,c in ((16,160,"#ffd27a"),(50,160,"#1a1c28"),(112,150,"#1a1c28"),(210,160,"#ffd27a"),(306,150,"#1a1c28")))
        s+=p("M 0 250 H 360 V 640 H 0 Z","#2a3444",0)+p("M 130 250 H 230 L 330 640 H 30 Z","#58606c",5)+line("M 180 270 V 640",5,"#8a929c",.4)+line("M 318 70 V 330",9,"#14181f")+e(318,70,40,30,"url(#redg)",0,'opacity="0"')+e(300,74,16,9,"#ffe0a0",3)+soft("M 300 80 L 210 330 H 356 Z","#ffe6a8",.25)
    else:
        s+=p("M 0 0 H 360 V 640 H 0 Z","#4a3a30",0)+p("M 60 0 H 300 V 470 H 60 Z","#6b5038",0)+p("M 0 640 L 90 470 H 270 L 360 640 Z","#3a2a24",5)+line("M 60 0 V 480 M 300 0 V 480",6)+p("M 250 120 H 300 V 330 Q 276 350 250 330 Z","#d9a92a",5)
        if mode=="him": s+=f'<svg x="58" y="60" width="244" height="560" viewBox="0 -40 1000 2120">{latch("ajar")}</svg>'
    r=random.Random(len(mode)); s+=''.join(f'<rect y="{y}" width="360" height="3" fill="#000" opacity=".2"/>' for y in range(0,640,9))+''.join(f'<rect x="{r.uniform(0,350):.0f}" y="{r.uniform(0,636):.0f}" width="{r.uniform(2,16):.0f}" height="2" fill="#fff" opacity="{r.uniform(.1,.4):.2f}"/>' for _ in range(60))
    t="FRONT DOOR" if mode=="street" else "HALL"; return s+e(24,26,8,8,"#ff3a30")+f'<text x="40" y="33" font-family="DejaVu Sans" font-weight="bold" font-size="21" fill="#fff">LIVE  {t}</text><text x="344" y="622" font-family="DejaVu Sans Mono" font-weight="bold" font-size="20" text-anchor="end" fill="#fff">23:0{"4" if mode=="street" else "5"}</text>'
def yel(s): return s.replace(PJS,YLS).replace(PJ,YL)
def phone(mode):  # 900x1300
    s=yel(pj(480,980,0,"",1.15))+p("M 250 800 Q 240 960 340 1020 H 620 Q 710 950 700 800 Z",SK,7)+p("M 232 60 H 668 Q 700 60 700 94 V 900 Q 700 936 668 936 H 232 Q 200 936 200 900 V 94 Q 200 60 232 60 Z","#14141c",10)+f'<svg x="220" y="92" width="460" height="812" viewBox="0 0 360 640" preserveAspectRatio="none">{cam(mode)}</svg>'
    return s+''.join(finger([(196,650+i*66),(150,634+i*66),(176,622+i*66),(236,634+i*64)],56,46,SK,None,0,6) for i in range(4))+finger([(716,900),(764,800),(716,700)],64,50,SK,None,0,6)
def peek():  # your hands pulling the coats apart, 1300x1000
    return yel(hold()).replace("#a8322f","#3f4a6a").replace("#3a0a14","#141a30").replace("#f0b9a0","#6a78a0")
if __name__=="__main__":
    save("knock",{f"h_{m}":(600,960,0,doorface(m,x=100,y=110)) for m in ("shut","ajar","open")},1.8)
    save("knock",{**{f"l_{m}":(1000,2080,-70,latch(m)) for m in ("shut","ajar","open")},"fist":(900,1150,0,fist()),**{f"p_{m}":(900,1300,0,phone(m)) for m in ("street","hall","him")},"y_hold":(1300,1000,0,peek())},1.0)
    from PIL import Image
    n=["l_shut","l_ajar","l_open","fist","p_street","p_hall","p_him","y_hold"]; W=Image.new("RGB",(8*300,640),"#4a5a78")
    for i,k in enumerate(n): im=Image.open(f"public/knock/{k}.png"); im.thumbnail((290,630)); W.paste(im,(i*300,0),im)
    W.save("out/knock7/cards.png")
