"""Night shop drawings -> public/list1/*.png. The customer: a crumpled paper shopping bag pulled over his head, torn eye holes with wet staring eyes, a ripped mouth full of teeth, THANK YOU printed on the forehead, long mustard coat, pink rubber gloves. Stains only."""
exec(open("kit/draw.py").read()); exec(open("kit/killer.py").read())
ME=dict(skin="#f0c4a8",shade="#a06458",iris="#3a7a5a",lip="#c0485a",hair="#8a3a22",hairlight="#e08a4a",coat="#2f9a6a",coatS="#0f4a34",coatL="#8affc0",legs="#2a2c38",shoe="#3a3f4c",hand="#e4b498")
PA,PS,PL="#c99a62","#6a4422","#f6d8a4"
def bag(cx,cy,k,mode,u=""):
    op=mode=="open"; id=mode+u+str(int(k*100)); j=70 if op else 0; s=""
    F=f"M 96 40 L 140 8 L 190 34 L 246 4 L 300 32 L 356 2 L 412 32 L 470 6 L 520 36 L 566 12 L 606 44 L 622 330 L 600 {600+j} L 540 {640+j} L 470 {612+j} L 400 {650+j} L 330 {616+j} L 250 {648+j} L 180 {614+j} L 110 {632+j} L 84 330 Z"
    s+=p(F,PA,11)+clip("bg"+id,F,soft(f"M 470 0 L 520 330 L 480 {700+j} H 660 V 0 Z",PS,.85)+soft("M 110 30 L 170 30 L 150 600 L 90 600 Z",PL,.75)+soft("M 90 20 H 620 V 74 Q 350 110 90 74 Z",PS,.6)+splat(180,540+j,80,60,4,12)+splat(520,470,60,90,9,12)
      +"".join(line(d,4,PS,.75) for d in ("M 150 90 L 210 180 L 170 260","M 560 110 L 500 190 L 556 280","M 120 420 L 190 470 L 150 560","M 590 400 L 530 470 L 570 570","M 300 60 L 330 120","M 420 70 L 390 124"))+"".join(line(d,3,PL,.8) for d in ("M 158 92 L 218 180 L 178 262","M 128 420 L 198 470","M 552 112 L 492 190")))
    s+='<g transform="rotate(-3 350 130)"><text x="350" y="150" font-family="Arial" font-weight="900" font-size="66" text-anchor="middle" fill="#b3121e" opacity=".92">THANK YOU</text></g>'
    for m in (-1,1):
        x=350+m*122; q=1.14 if op else 1
        s+=p(f"M {x-84} 270 L {x-50} {212-m*6} L {x-8} 226 L {x+30} {204+m*6} L {x+82} 262 L {x+66} 318 L {x+20} 350 L {x-34} 338 L {x-70} 316 Z","#12060a",8)
        s+=e(x,276,56*q,50*q,"#efe6d2",5)+"".join(line(f"M {x+a*54} {276+b} q {-a*14} {b*.2} {-a*26} {-b*.3}",3,"#c2302a",.9) for a in (-1,1) for b in (-18,-4,12,24))
        s+=e(x,280,25 if not op else 19,25 if not op else 19,"#c9a020",4)+e(x,280,12 if not op else 7,12 if not op else 7,"#08050a",0)+e(x-9,268,7,6,"#fff",0)
        s+=line(f"M {x-20} 346 v {60+20*(m>0)}",9,RED,.9)+line(f"M {x+24} 340 v {42+30*(m<0)}",7,RED,.9)
    M=f"M 150 430 L 200 404 L 250 426 L 310 402 L 360 424 L 420 400 L 470 424 L 556 416 L 540 {500+j} L 480 {540+j} L 420 {526+j} L 350 {556+j} L 280 {528+j} L 220 {544+j} L 168 {506+j} Z"
    s+=p(M,"#16060a",9)
    if op: s+=e(350,528+j-20,110,34,"#a3222c",5)
    n=9
    s+="".join(p(f"M {176+q*41} {424+(q%2)*4} H {212+q*41} V {462+(q%3)*6+j*.3:.0f} Q {194+q*41} {480+(q%3)*6+j*.3:.0f} {176+q*41} {462+(q%3)*6+j*.3:.0f} Z","#fff2cc" if q not in (2,6) else "#d2b060",5) for q in range(n))
    s+="".join(p(f"M {200+q*41} {526+j-(q%2)*6} H {234+q*41} V {490+j-(q%2)*8} Q {217+q*41} {476+j-(q%2)*8} {200+q*41} {490+j-(q%2)*8} Z","#efdcae",5) for q in range(8))
    s+="".join(line(f"M {x} {y+j} v {h}",11,RED,.95) for x,y,h in ((230,536,64),(352,548,50),(470,530,84)))
    return f'<g transform="translate({cx} {cy}) scale({k}) translate(-350 -330)">{s}</g>'
TR=p("M 350 500 L 262 470 L 226 590 L 330 640 Z","#e0b048",7)+p("M 350 500 L 438 470 L 474 590 L 370 640 Z","#a87a20",7)+line("M 350 640 V 1130",6,"#5a3a0a")+"".join(e(376,y,14,14,"#3a2410",4)+e(373,y-3,4,4,"#caa060",0) for y in (700,800,900,1000))+p("M 410 720 H 500 V 830 H 410 Z","#c9962c",6)+line("M 410 748 H 500",4,"#5a3a0a")
if __name__=="__main__":
    K=("#dba638","#6a430c","#ffe48a"); G="#ee7aa8"
    tag=p("M 416 606 h 96 v 46 h -96 Z","#fff6dc",5)+'<text x="464" y="640" font-family="Arial" font-weight="900" font-size="32" text-anchor="middle" fill="#0f4a34">ABI</text>'
    save("list1",{"k_stand":(700,1580,-150,body("stand",bag,*K,G,TR,fk=.64)),"k_reach":(800,1580,-150,'<g transform="translate(40 0)">'+body("reach",bag,*K,G,TR,fk=.64)+"</g>"),"face":(720,760,-20,bag(360,350,1,"shut","f")),"faceo":(720,840,-20,bag(360,350,1,"open","f")),
      "glove":(420,560,-20,f'<g transform="translate(210 90) scale(2.6) translate(-210 -90)">{hand(210,110,0,G,1,.25,True)}</g>'+splat(210,360,90,80,5,14)),**witness(ME,"bob",tag)},1.3)
