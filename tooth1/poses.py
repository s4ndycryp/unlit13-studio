"""Night dentist drawings -> public/tooth1/*.png. The patient: a big bald lumpy head, mauve skin, bulging pale eyes, red gums with broken stumps and gaps, a turquoise paper dentist's bib over a mustard cardigan. The bag of teeth, six pairs of empty shoes. Stains only."""
exec(open("kit/draw.py").read()); exec(open("kit/killer.py").read())
ME=dict(skin="#8a5a3e",shade="#3a2020",iris="#6a4a1a",lip="#8a3a3a",hair="#1a1420",hairlight="#6a4a7a",coat="#3ab4a0",coatS="#0f4a4a",coatL="#b0ffe8",legs="#3ab4a0",shoe="#f2f2f2",hand="#7e5038")
SK,SS,SL="#d8a2b0","#6a3a62","#ffe0dc"
def tooth(x,y,s=1,rot=0,c="#fff6dc",gold=False):
    c="#f0b830" if gold else c; d="M -30 -34 Q -16 -46 0 -36 Q 16 -46 30 -34 Q 40 -8 26 16 Q 22 52 12 56 Q 4 40 0 22 Q -4 40 -12 56 Q -22 52 -26 16 Q -40 -8 -30 -34 Z"
    return f'<g transform="translate({x} {y}) rotate({rot}) scale({s})">'+p(d,c,6)+f'<path d="M 8 -36 Q 34 -30 28 0 L 14 40 L 8 10 Z" fill="{"#9a5a08" if gold else "#c8a868"}" opacity=".6"/>'+e(-14,-18,6,10,"#fff",0)+f'<path d="M -20 26 Q -14 60 -8 50 Q 0 20 10 52 Q 18 56 22 24 Q 0 36 -20 26 Z" fill="{RED}" opacity=".85"/></g>'
def gums(cx,cy,k,mode,u=""):
    op=mode=="open"; id=mode+u+str(int(k*100)); j=90 if op else 0; s=""
    for m in (-1,1): s+=p(f"M {350+m*226} 240 Q {350+m*306} 210 {350+m*292} 320 Q {350+m*276} 400 {350+m*216} 376 Z",SK,8)+line(f"M {350+m*242} 270 q {m*28} 12 {m*6} 68",5,SS)
    F=f"M 118 260 C 90 60 180 -80 330 -84 C 500 -96 610 40 584 260 C 580 400 600 {470+j} 540 {560+j} Q 460 {668+j} 350 {664+j} Q 236 {668+j} 164 {560+j} C 104 {470+j} 124 400 118 260 Z"
    s+=p(F,SK,10)+clip("tf"+id,F,soft(f"M 450 -100 Q 580 300 430 {720+j} H 660 V -100 Z",SS,.85)+soft("M 130 220 Q 150 20 290 -40 Q 200 100 190 330 L 140 380 Z",SL,.8)+soft(f"M 130 380 Q 210 440 200 {580+j} Q 130 500 130 380 Z",SS,.65)+splat(230,600+j,90,44,8,14)+"".join(line(d,5,SS,.6) for d in ("M 230 30 Q 340 0 460 34","M 210 74 Q 350 40 490 78","M 240 116 Q 350 90 460 118"))+"".join(line(d,4,"#8a3a5a",.7) for d in ("M 440 -60 q 30 40 10 80 q 40 20 30 60","M 250 -50 q -30 30 -20 60")))
    for m in (-1,1):
        x=350+m*112
        s+=soft(f"M {x-92} 244 Q {x} 130 {x+92} 244 Q {x} 384 {x-92} 244 Z","#5a1a3a",.95,4)+e(x,246,66 if op else 62,62 if op else 56,"#fffbe8",7)+"".join(line(f"M {x+a*62} {246+b} q {-a*14} {b*.2} {-a*32} {-b*.3}",3,"#c2302a",.9) for a in (-1,1) for b in (-20,-5,12,26))
        s+=e(x-m*6,250,25,25,"#7ad0d8" if not op else "#e0d020",5)+e(x-m*6,250,11 if not op else 6,11 if not op else 6,"#08050a",0)+e(x-m*6-9,240,7,6,"#fff",0)
        s+=p(f"M {x-70} 206 Q {x} {168 if op else 180} {x+70} 206 Q {x} 156 {x-70} 206 Z",SS,5)+line(f"M {x-50} 318 Q {x} 346 {x+50} 316",6,SS,.9)+line(f"M {x-40} 334 Q {x} 362 {x+40} 332",4,SS,.8)
    s+=p("M 322 280 Q 300 330 304 356 Q 326 382 350 374 Q 374 382 396 356 Q 400 330 378 280","none",7)+e(330,360,10,7,"#2a0a1a",0)+e(370,360,10,7,"#2a0a1a",0)
    M=f"M 150 420 Q 250 390 350 412 Q 450 390 550 420 Q 572 {490+j} 490 {566+j} Q 350 {616+j} 210 {566+j} Q 128 {490+j} 150 420 Z"
    g=p(f"M 140 400 Q 250 380 350 400 Q 450 380 560 400 V 452 Q 450 440 350 462 Q 250 440 140 452 Z","#c83a50",6)+p(f"M 150 {560+j} Q 250 {520+j} 350 {546+j} Q 450 {520+j} 550 {560+j} V {640+j} H 150 Z","#a82a40",6)
    if op: g+=e(350,556+j-30,110,40,"#d8505a",5)
    for q in range(9):
        x=172+q*40; 
        if q in (2,5): g+=e(x+17,452,14,10,"#3a0610",3); continue
        h=(66,40,0,58,74,0,34,70,48)[q]; c=("#f6e6a8","#8a6a2a","","#fff4cc","#e6c878","","#5a3a1a","#fff4cc","#caa050")[q]; g+=p(f"M {x} 438 H {x+34} L {x+30} {440+h-14} L {x+20} {440+h} L {x+12} {440+h-18} L {x+4} {440+h-6} Z",c,5)
    for q in range(8):
        x=190+q*40; b=552+j
        if q in (1,4,6): g+=e(x+17,b-2,14,9,"#3a0610",3); continue
        h=(50,0,64,38,0,60,0,44)[q]; g+=p(f"M {x} {b+8} H {x+34} L {x+28} {b-h+12} L {x+16} {b-h} L {x+6} {b-h+16} Z",("#e6c878","#fff4cc")[q%2],5)
    s+=p(M,"#16040a",9)+clip("tm"+id,M,g)+line(M,10,"#7a1a2a")+line(M,5)+"".join(line(f"M {x} {y+j} v {h}",11,RED,.95) for x,y,h in ((240,574,54),(350,600,50),(462,572,86)))
    return f'<g transform="translate({cx} {cy}) scale({k}) translate(-350 -290)">{s}</g>'
BIB="M 226 540 Q 350 590 474 540 L 494 860 Q 350 890 206 860 Z"
TR=line("M 350 640 V 1130",6,"#5a3a0a")+p(BIB,"#5ad0d8",8)+clip("bib",BIB,soft("M 420 520 V 900 H 520 V 520 Z","#0a5a6a",.7)+splat(340,640,90,70,4,26)+"".join(line(f"M {x} 600 v {h}",13,RED,.9) for x,h in ((280,120),(340,190),(400,90))))+line("M 226 546 Q 280 470 300 450 M 474 546 Q 420 470 400 450",8,"#c9d2de")+e(228,548,12,12,"#e8eef4",5)+e(472,548,12,12,"#e8eef4",5)
def bag():
    d="M 60 110 H 440 L 452 540 Q 250 580 48 540 Z"; r=random.Random(6); g=""
    for a in range(5):
        for b in range(6-(a%2)): g+=tooth(98+b*60+(a%2)*28+r.uniform(-8,8),505-a*52+r.uniform(-8,8),.78,r.uniform(-70,70),("#fff6dc","#f2e0b0","#ffffff")[(a+b)%3],gold=(a==4 and b==2))
    s=f'<path d="{d}" fill="#bfeaf4" opacity=".42" stroke="{K}" stroke-width="9"/>'+clip("bg",d,p("M 40 470 Q 250 430 460 480 V 590 H 40 Z",RED,0)+g+f'<path d="M 40 500 Q 250 470 460 510 V 590 H 40 Z" fill="{RED}" opacity=".6"/>'+splat(250,330,190,150,3,22)+'<path d="M 90 120 L 160 120 L 110 540 H 60 Z" fill="#fff" opacity=".35"/>')
    return s+p("M 50 84 H 450 V 122 H 50 Z","#2a8ad8",7)+line("M 64 98 H 436",5,"#a8dcff")+line(d,8)
def shoes():
    s=""
    for i,(c,h) in enumerate((("#c8342c","t"),("#1c1c26","l"),("#f2f2f2","t"),("#e87ab0","s"),("#7a4a24","l"),("#3a8ad0","t"))):
        for m in (-1,1):
            x=110+i*200+m*40; s+=p(f"M {x-30} 60 Q {x} 40 {x+30} 60 L {x+36} 130 Q {x+38} 196 {x} 200 Q {x-38} 196 {x-36} 130 Z",c,7)+e(x,70,23,13,"#0d0810",5)+p(f"M {x-37} 170 Q {x} 212 {x+37} 170 L {x+34} 196 Q {x} 218 {x-34} 196 Z","#fff" if h=="t" else "#2a1a14",5)+("".join(line(f"M {x-16} {y} L {x+16} {y+8}",5,"#fff" if c!="#f2f2f2" else "#3a3a4a") for y in (98,114,130)) if h!="s" else e(x,120,12,9,"#fff",4))
        s+=splat(110+i*200,176,60,24,i+3,9)
    return s
if __name__=="__main__":
    K_=("#d8a030","#6a3a0c","#ffe48a"); G=SK
    mask=p("M 292 262 Q 350 290 408 262 L 400 316 Q 350 338 300 316 Z","#cfeaf4",6)+line("M 300 282 Q 350 300 400 282 M 304 298 Q 350 316 396 298",4,"#7aa8b8")+p("M 390 440 h 78 v 38 h -78 Z","#fff6dc",5)+'<text x="429" y="469" font-family="Arial" font-weight="900" font-size="27" text-anchor="middle" fill="#0f4a4a">DR JO</text>'
    save("tooth1",{"k_stand":(700,1580,-130,body("stand",gums,*K_,G,TR,fk=.62)),"k_reach":(800,1580,-130,'<g transform="translate(40 0)">'+body("reach",gums,*K_,G,TR,fk=.62)+"</g>"),"face":(720,860,-100,gums(360,300,1,"shut","f")),"faceo":(720,930,-100,gums(360,300,1,"open","f")),
      "hand":(420,560,-20,f'<g transform="translate(210 90) scale(2.6) translate(-210 -90)">{hand(210,110,0,G,1,.25,True)}</g>'+splat(210,360,90,80,5,14)),"bag":(500,600,0,bag()),"gold":(300,360,0,tooth(150,170,2.6,8,gold=True)),"shoes":(1220,250,0,shoes()),**witness(ME,"bob",mask)},1.3)
