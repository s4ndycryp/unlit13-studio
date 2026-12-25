"""Wax museum drawings -> public/wax1/*.png, painted kit. Wax = pale glossy faces with drips and seams; each figure has eyes shut / open / breathing frames."""
exec(open("kit/draw.py").read())
import random
_hero=hero
def hero(*a,**k): return _hero(*a,**k).replace("#f3ede3","#d6d2c8")
ME=dict(skin="#8a5a44",shade="#4d2c28",iris="#7a5a34",lip="#6e3a38",hair="#16121a",hairlight="#4a4560",coat="#2b3550",coatS="#141a2e",coatL="#8090b8",legs="#23262f",shoe="#1a1a1e",hand="#83543f")
BADGE=p("M 402 470 L 440 470 L 444 500 L 421 520 L 398 500 Z","#d9b04a",4)+f'<text x="421" y="498" font-family="Arial" font-weight="900" font-size="18" text-anchor="middle" fill="#3a2408">JOE</text>'
W,WS,WL="#e9cfa6","#a87a58","#fff3d4"
def drips(cx,y,w,seed,n=5): r=random.Random(seed); return ''.join(p(f"M {(x:=cx+r.uniform(-w,w)):.0f} {y} q -7 {(L:=r.uniform(24,80)):.0f} 0 {L+12:.0f} q 11 -4 7 {-L-10:.0f} Z",WL,3) for _ in range(n))
def face(mode,id,melt=False):  # around (350,240): wax face, seam down one side; mode shut / open / smile
    H="M 350 92 C 448 90 468 180 456 262 C 446 340 400 396 350 398 C 300 396 254 340 244 262 C 232 180 252 90 350 92 Z"
    s=p("M 314 360 L 306 470 Q 350 500 394 470 L 386 360 Z",WS,6)+p(H,W,8)+clip("f"+id,H,soft("M 394 80 Q 450 240 372 420 L 520 420 V 70 Z",WS,.8)+soft("M 256 300 Q 280 380 340 398 H 230 Z",WS,.4)+soft("M 274 130 Q 300 104 340 108 Q 300 140 286 190 Z","#fff",.7)+soft("M 268 292 q 22 -14 40 2 q -14 22 -40 -2 Z M 392 294 q 22 -14 40 2 q -14 22 -40 -2 Z","#d0605a",.55))
    for m in (-1,1):
        x=350+m*46
        s+=soft(f"M {x-34} 232 Q {x} 200 {x+34} 232 Q {x} 270 {x-34} 232 Z",WS,.7,4)+line(f"M {x-30} 200 Q {x} {186} {x+30} {200}",7,"#5a3a2a")
        if mode=="shut": s+=p(f"M {x-28} 236 Q {x} 208 {x+28} 236 Q {x} 254 {x-28} 236 Z",W,4)+line(f"M {x-28} 238 Q {x} 256 {x+28} 238",7)
        else: s+=e(x,234,27,20,"#efe8dc",5)+e(x,234,11,11,"#2a0c0c")+e(x,234,5,5,"url(#redg)")+line(f"M {x-28} 226 Q {x} 206 {x+28} 226",6)
    s+=line("M 342 250 q -10 34 -12 42 q 16 12 34 0",5)
    if mode=="smile": s+=teeth(350,318,362,70,12)
    else: s+=p("M 318 336 Q 340 324 350 331 Q 362 324 384 336 Q 352 356 318 336 Z","#b8424a",4)
    s+=line("M 430 150 q -8 26 4 44 q -14 24 0 52 q -10 22 -4 46",3.5,"#6a4630",.8)
    return s+(drips(350,386,26,int(id[-1],36),4) if melt else "")
def hands(y,c=W): return hand(292,y,-34,c,1,.1,True)+hand(408,y,34,c,-1,.1,True)
def stand(name): return p("M 130 1440 H 570 L 590 1500 H 110 Z","#5a2030",7)+line("M 136 1452 H 566",4,"#d9b04a",.8)
def queen(m):
    G="M 262 470 Q 350 520 438 470 L 470 760 Q 610 1100 640 1450 H 60 Q 90 1100 230 760 Z"
    s=p("M 214 500 Q 110 380 170 230 Q 260 190 350 200 Q 440 190 530 230 Q 590 380 486 500 Z","#d8cfb8",7)+"".join(line(f"M {350+k*22} 440 L {350+k*40} {214+abs(k)*5}",4,"#8d8468",.7) for k in range(-4,5))+p(G,"#6d1f38",8)+clip("q"+m,G,soft("M 440 460 L 460 1460 H 700 V 460 Z","#2a0a1c",.8)+''.join(line(f"M {300+k*34} 780 Q {250+k*66} 1100 {190+k*108} 1450",6,"#3a0d20",.7) for k in range(4))+''.join(e(120+k*52,1410,14,14,"#d9b04a",3) for k in range(10)))+p("M 316 500 H 384 L 372 770 H 328 Z","#d9b98a",5)+''.join(e(350,540+k*52,9,9,"#7fd0c0",3) for k in range(4))
    for k in (-1,1): s+=limb(f"M {350+k*100} 510 Q {350+k*190} 680 {350+k*84} 790",92,"#7d2844")+p(f"M {350+k*60} 770 L {350+k*118} 836 L {350+k*90} 860 L {350+k*36} 800 Z","#efe7d2",4)
    s+=hands(800)
    s+=''.join(e(350+96*math.cos(a),480+34*math.sin(a),11,11,"#f3ecd8",3) for a in [k*math.pi/8 for k in range(9)])
    s+=p("M 236 230 C 200 40 500 40 464 230 C 470 160 420 120 350 120 C 280 120 230 160 236 230 Z","#b4552a",7) if 0 else ""
    s+=face(m,"q"+m+"1",True)+p("M 238 240 C 190 30 510 30 462 240 C 456 170 424 140 350 138 C 276 140 244 170 238 240 Z","#a8481f",7)+''.join(line(f"M {262+k*22} {150-abs(k-4)*-6} q 8 -40 20 -56",4,"#5a1f0c",.6) for k in range(9))
    return s+p("M 262 112 L 250 -10 L 300 40 L 350 -30 L 400 40 L 450 -10 L 438 112 Q 350 78 262 112 Z","#d9b04a",7)+e(350,40,14,18,"#b8203a",4)+e(290,62,9,9,"#4fa8a0",3)+e(410,62,9,9,"#4fa8a0",3)
def soldier(m):
    s=""
    for k in (-1,1): s+=limb(f"M {350+k*56} 900 V 1380",96,"#e2dcc8")+p(f"M {350+k*56-56} 1180 H {350+k*56+56} L {350+k*56+50} 1420 L {350+k*56+(70 if k>0 else 46)} 1450 H {350+k*56-(70 if k<0 else 46)} L {350+k*56-50} 1420 Z","#17151c",7)
    B="M 240 460 Q 350 500 460 460 L 500 930 Q 350 980 200 930 Z"; s+=p(B,"#24406a",8)+clip("s"+m,B,soft("M 420 440 L 440 980 H 560 V 440 Z","#0c1830",.8))+p("M 290 484 Q 350 510 410 484 L 396 800 H 304 Z","#d8d0b8",5)
    for y in (530,590,650,710,770):
        for k in (-1,1): s+=e(350+k*34,y,9,9,"#d9b04a",3)
        s+=line(f"M 290 {y} H 410",4,"#a83a34",.8)
    for k in (-1,1): s+=limb(f"M {350+k*122} 510 Q {350+k*176} 700 {350+k*150} 870",84,"#2c4c7c")+p(f"M {350+k*122-62} 472 H {350+k*122+62} L {350+k*122+66} 502 H {350+k*122-66} Z","#d9b04a",5)+''.join(line(f"M {350+k*122-56+i*16} 504 v 30",5,"#d9b04a") for i in range(8))+hand(350+k*150,890,0,W,k*-1,.1,True)
    return s+line("M 246 480 L 452 860",26,"#efe9d6")+face(m,"s"+m+"2",True)+p("M 226 190 Q 250 60 350 56 Q 450 60 474 190 L 350 150 Z","#17151c",7)+p("M 170 190 Q 350 70 530 190 Q 540 60 350 -10 Q 160 60 170 190 Z","#1d1b24",8)+line("M 186 178 Q 350 62 514 178",7,"#d9b04a")+e(350,60,26,26,"#c02a34",5)+e(350,60,13,13,"#efe9d6",3)
def girl(m):
    s=""
    for k in (-1,1): s+=limb(f"M {350+k*46} 1080 V 1370",58,"#ece4d4")+p(f"M {350+k*46-40} 1360 H {350+k*46+40} L {350+k*46+52} 1440 H {350+k*46-52} Z","#1c1518",6)
    B="M 270 560 Q 350 590 430 560 L 452 780 Q 540 960 560 1130 Q 350 1190 140 1130 Q 160 960 248 780 Z"; s+=p(B,"#7fa6a8",8)+clip("g"+m,B,soft("M 420 550 L 450 1190 H 620 V 550 Z","#35525c",.8)+''.join(line(f"M {290+k*40} 800 Q {250+k*66} 980 {200+k*100} 1140",5,"#3f626a",.6) for k in range(4)))+p("M 286 560 Q 350 640 414 560 L 430 620 Q 350 690 270 620 Z","#f3ecdc",5)+line("M 246 790 Q 350 826 454 790",22,"#c04a50")
    for k in (-1,1): s+=limb(f"M {350+k*92} 610 Q {350+k*150} 740 {350+k*66} 830",60,"#7fa6a8")+hand(350+k*58,846,-k*30,W,-k,.1,True)
    s+=p("M 316 850 Q 350 820 384 850 L 392 960 Q 350 985 308 960 Z","#b88a5a",5)+e(350,820,36,34,"#b88a5a",5)+e(338,814,5,5,K)+e(364,814,5,5,K)+e(324,788,12,12,"#b88a5a",4)+e(376,788,12,12,"#b88a5a",4)
    h=f'<g transform="translate(35 120) scale(.9 1)">'+p("M 240 220 C 180 60 520 60 460 220 L 500 470 Q 460 500 440 430 L 260 430 Q 240 500 200 470 Z","#d9a94a",7)+face(m,"g"+m+"3",True)+p("M 238 250 C 206 60 494 60 462 250 C 450 180 420 168 400 178 C 380 160 320 160 300 178 C 280 168 250 180 238 250 Z","#e6bd62",7)+p("M 350 82 L 290 40 Q 276 80 296 112 Z M 350 82 L 410 40 Q 424 80 404 112 Z","#c04a50",6)+e(350,84,16,16,"#c04a50",5)+'</g>'
    return s+h
def gent(m):  # top hat, ruff of melted wax
    s=""
    for k in (-1,1): s+=limb(f"M {350+k*50} 920 V 1400",92,"#2f2a34")+p(f"M {350+k*50-48} 1396 H {350+k*50+48} L {350+k*56+58} 1450 H {350+k*56-58} Z","#121015",6)
    B="M 236 460 Q 350 500 464 460 L 510 1080 Q 440 1110 400 1080 L 350 940 L 300 1080 Q 260 1110 190 1080 Z"; s+=p(B,"#3c2c3e",8)+clip("t"+m,B,soft("M 420 440 L 440 1110 H 560 V 440 Z","#140c18",.8))+p("M 300 480 L 350 700 L 400 480 Q 350 510 300 480 Z","#efe7d2",5)+p("M 350 500 L 318 484 V 524 Z M 350 500 L 382 484 V 524 Z","#7a1a2a",5)
    for k in (-1,1): s+=limb(f"M {350+k*122} 510 Q {350+k*186} 700 {350+k*96} 840",88,"#46344a")+hand(350+k*80,860,-k*34,W,-k,.1,True)
    return s+line("M 350 830 V 1430",16,"#2a1a12")+e(350,826,22,22,"#d9b04a",5)+face(m,"t"+m+"4",True)+p("M 300 312 Q 350 296 400 312 Q 440 316 452 290 Q 440 346 392 336 Q 350 322 308 336 Q 260 346 248 290 Q 260 316 300 312 Z","#4a3a34",5)+p("M 246 150 L 258 -30 Q 350 -54 442 -30 L 454 150 Z","#17131c",8)+p("M 190 150 Q 350 100 510 150 Q 520 184 350 176 Q 180 184 190 150 Z","#1d1824",7)+line("M 252 112 Q 350 84 448 112",18,"#7a1a2a")
def mask(m):  # a death mask on its plaque
    return p("M 90 40 H 610 V 560 H 90 Z","#3a2418",9)+p("M 120 70 H 580 V 530 H 120 Z","#5a1f2c",5)+f'<g transform="translate(0 60)">{face("shut" if m=="shut" else "open","m"+m+"5",True)}</g>'
def fake(mode):  # my own face in wax: the hero, waxy, melting, grinning
    c=dict(ME,skin="#b98c68",shade="#6e4636",hand="#b98c68",hair="#241c22",lip="#a83a40"); s=_hero("shock" if 0 else "calm",c,"short","down",BADGE)
    g=pits((311,381),180,30,"#6a3a2a")+teeth(350,248,300,70,12)+drips(350,296,34,3,4)+drips(300,120,40,8,3)+drips(408,130,30,5,3)
    return s+g
def tally(num,press):  # chrome tally counter in my fist, thumb on the button
    c=ME["hand"]; q=16 if press else 0
    s=limb("M 470 760 Q 430 640 390 560",190,ME["coat"])+p("M 300 600 L 470 500 L 520 590 L 350 700 Z",ME["coatS"],6)+p("M 190 250 Q 130 420 220 560 Q 330 640 440 540 Q 480 400 420 250 Z",c,8)+clip("pm"+num+str(press),"M 190 250 Q 130 420 220 560 Q 330 640 440 540 Q 480 400 420 250 Z",soft("M 380 260 Q 470 420 400 580 L 500 560 V 260 Z",ME["shade"],.7))+"".join(limb(f"M 300 {250+k*66} Q 170 {262+k*66} 104 {256+k*66}",56,c) for k in range(4))
    s+=p(f"M 272 {92+q} H 328 V 170 H 272 Z","#aeb8bf",6)+p(f"M 258 {74+q} H 342 V {100+q} H 258 Z","#dfe6ea",6)+e(300,310,152,152,"#aab4bc",9)+e(300,310,126,126,"#5d6870",5)+soft("M 170 260 Q 200 180 290 164 Q 220 210 196 300 Z","#fff",.8)
    s+=p("M 178 262 H 422 V 366 H 178 Z","#101318",7)+''.join(p(f"M {186+k*59} 270 h 52 v 88 h -52 Z","#f1ead2",3)+f'<text x="{212+k*59}" y="341" font-family="Arial" font-weight="900" font-size="74" text-anchor="middle" fill="{"#a3121e" if k>1 else "#15161c"}">{d}</text>' for k,d in enumerate(num))+soft("M 178 262 H 422 V 286 H 178 Z","#000",.45,4)
    for k in range(4): y=236+k*66; s+=finger([(86,y+34),(96,y+6),(140,y-4),(196-(k==0)*10,y+4)],58,46,c,"#c99a80",0,6)
    return s+finger([(398,520),(466,380),(462,220),(400,116+q),(318,70+q)],92,56,c,"#c99a80",0,7)+f'<ellipse cx="392" cy="522" rx="52" ry="34" transform="rotate(26 392 522)" fill="#7a4c3a" filter="url(#bl9)"/>'
if __name__=="__main__":
    S={}
    for n,f in (("queen",queen),("soldier",soldier),("girl",girl),("gent",gent)):
        for m in ("shut","open","smile"): S[f"{n}_{m}"]=(700,1500,-60,f(m))
    save("wax1",{**S,"t41":(620,760,0,tally("0041",0)),"t42":(620,760,0,tally("0042",0)),"tp":(620,760,0,tally("0041",1)),"mask0":(700,600,0,mask("shut")),"mask1":(700,600,0,mask("open")),"fake":(700,1200,-60,fake("grin")),
      **{n:(700,1200,-60,hero(m,ME,"short",ps,BADGE if ps=="down" else "")) for n,m,ps in (("g_look","look","down"),("g_blink","blink","down"),("g_side","side","down"),("g_shock","shock","hands"),("g_stare","shock","down"),("g_sideL","shockL","hands"),("g_calm","calm","down"))}},1.3)
