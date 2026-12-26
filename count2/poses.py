"""THE COUNTDOWN, episodes 2-5: Mara (hiding in your wardrobe), her hand over your mouth, the key round her neck, the Counter sniffing -> public/count2/*.png. The Counter itself, coats and your hands are in public/count1 (copied here)."""
exec(open("count1/poses.py").read().split("\nif __name__")[0])
import shutil
MS,MD,ML="#cfc8bd","#6d6478","#f3ecdf"; HR,HRL="#17131f","#4a3f5e"; CD,CDS="#b8862e","#5e3d14"; RB="#a8242c"
def meye(x,y,look=(0,0),big=1):
    i=f"me{x}{look[0]}{look[1]}{int(big*10)}"; W,H=50,int(44*big); S=f"M {x-W} {y+4} C {x-W*.6} {y-H*1.25} {x+W*.6} {y-H*1.25} {x+W} {y+4} C {x+W*.6} {y+H*1.05} {x-W*.6} {y+H*1.05} {x-W} {y+4} Z"
    s=soft(f"M {x-76} {y} Q {x} {y-92} {x+76} {y} Q {x} {y+104} {x-76} {y} Z","#3a2440",.8)
    g=f'<path d="{S}" fill="#fbf6ea"/>'+soft(f"M {x-W} {y-H} H {x+W} V {y-H*.35} Q {x} {y-H*.75} {x-W} {y-H*.35} Z","#3a2a48",.6,4)+''.join(line(f"M {x+k*W} {y+q} q {-k*12} {q*.3} {-k*25} {-q*.3}",2.2,"#c2362f",.75) for k in (-1,1) for q in (-12,2,14))
    X,Y=x+look[0],y+look[1]; g+=e(X,Y,17,17,"#5f8f86",4)+e(X,Y,7,7,"#050507")+e(X-6,Y-7,5,5,"#fff")
    return s+clip(i,S,g)+line(S,7)+line(f"M {x-44} {y-H-14} Q {x} {y-H-34} {x+44} {y-H-14} M {x-38} {y+H+10} Q {x} {y+H+26} {x+38} {y+H+10} M {x-28} {y+H+26} Q {x} {y+H+38} {x+28} {y+H+24}",3,K,.45)
def mara(mode):  # 900x1150, face centre 450,330
    r=random.Random(11); big,look={"scare":(1.12,(0,2)),"calm":(.95,(0,0)),"side":(1.0,(-20,2)),"fear":(1.15,(-6,-3)),"sad":(.72,(4,8)),"whisper":(.95,(0,0))}[mode]
    s=p("M 450 40 C 210 30 170 250 180 430 C 150 600 160 760 120 930 Q 200 900 220 980 Q 270 930 300 1000 L 610 1000 Q 640 920 690 980 Q 710 890 780 930 C 742 760 752 600 720 430 C 730 250 690 30 450 40 Z",HR,8)
    s+=p("M 388 560 L 380 740 Q 450 800 520 740 L 512 560 Z",MD,7)+soft("M 386 590 Q 450 660 514 590 L 516 660 Q 450 720 384 660 Z","#1a0c22",.7)+line("M 400 690 Q 424 740 440 770 M 500 690 Q 478 740 462 770",4,K,.5)
    B="M 384 726 C 250 760 150 800 130 960 L 110 1180 H 790 L 770 960 C 750 800 650 760 516 726 Q 450 850 384 726 Z"
    s+=p(B,CD,8)+clip("mb"+mode,B,soft("M 560 720 C 720 800 720 1000 700 1200 H 820 V 740 Z",CDS,.9)+''.join(line(f"M {x} 740 q {(x-450)*.12:.0f} 200 {(x-450)*.2:.0f} 460",5,CDS,.5) for x in range(170,760,34))+''.join(line(f"M 110 {y} Q 450 {y+40} 790 {y}",3,CDS,.35) for y in range(790,1180,30)))
    s+=p("M 384 726 Q 450 850 516 726 L 540 760 Q 540 900 450 1180 Q 356 900 360 760 Z","#d9cfc4",6)+line("M 384 726 Q 372 960 446 1180 M 516 726 Q 530 960 454 1180",8,CDS)
    s+=line("M 392 700 Q 400 860 446 936 M 508 700 Q 500 860 454 936",9,RB)+e(450,960,34,32,"#d6a63c",7)+e(450,952,13,12,"#2a1206",4)+p("M 440 990 H 460 V 1090 H 482 V 1106 H 460 V 1118 H 476 V 1134 H 440 Z","#d6a63c",6)
    F="M 450 104 C 590 104 602 260 590 360 C 584 450 530 560 450 572 C 370 560 316 450 310 360 C 298 260 310 104 450 104 Z"
    f=soft("M 510 90 C 560 260 540 460 470 590 H 640 V 90 Z",MD,.85)+soft("M 316 390 Q 350 420 372 520 L 300 520 Z M 590 390 Q 548 420 528 520 L 610 520 Z",MD,.95)+soft("M 350 180 Q 400 130 470 150 Q 410 180 372 240 Z",ML,.7)+''.join(line(q,3,"#7c5a78",.5) for q in ("M 340 250 q -10 30 4 54","M 560 230 q 14 30 0 56","M 500 130 q 16 24 6 48"))
    f+=''.join(e(r.uniform(330,570),r.uniform(400,545),r.uniform(3,9),r.uniform(2,5),"#5b4a4a",0,'opacity=".45"') for _ in range(16))
    s+=f'<path d="{F}" fill="{MS}" filter="url(#vf)"/>'+clip("mf"+mode,F,f)+line(F,7)+meye(383,310,look,big)+meye(517,310,look,big)
    u=-14 if mode in("scare","fear") else 0; k=1 if mode!="scare" else -.4
    s+=''.join(p(f"M {450-m*24} {222+u-10*k} Q {450-m*70} {204+u} {450-m*118} {236+u+8*k} Q {450-m*70} {216+u} {450-m*24} {238+u-10*k} Z",HR,4) for m in (1,-1))+line("M 420 176 q 30 -10 62 0 M 412 156 q 36 -10 76 0",3,K,.4)
    s+=line("M 440 350 Q 432 400 426 414 q 10 12 24 5 q 12 7 24 -5 Q 470 400 464 350",5)+e(438,415,5,4,"#1a0a0c")+e(463,415,5,4,"#1a0a0c")
    if mode in("scare","fear"):
        h=92 if mode=="scare" else 46; w=52 if mode=="scare" else 36; M=f"M {450-w} 470 Q 450 440 {450+w} 470 Q {450+w+6} {470+h} 450 {476+h} Q {450-w-6} {470+h} {450-w} 470 Z"
        s+=clip("mm"+mode,M,f'<path d="{M}" fill="#1b0409"/>'+e(450,474+h,w*.7,h*.35,"#8f3a46")+p(f"M {450-w} 452 H {450+w} V 478 Q 450 494 {450-w} 478 Z","#ddd4bd",3)+''.join(line(f"M {450+q} 456 v 30",2.5,K,.5) for q in range(-40,41,14)))+line(M,7)+line(f"M {450-w-16} 456 q -14 30 0 {h*.8:.0f} M {450+w+16} 456 q 14 30 0 {h*.8:.0f}",4,K,.4)
    elif mode=="whisper": s+=p("M 426 480 Q 450 466 476 480 Q 482 506 450 510 Q 420 506 426 480 Z","#1b0409",6)+line("M 420 474 Q 450 462 480 474",6,"#8a5560")
    else: s+=p("M 402 486 Q 432 470 450 478 Q 470 470 500 486 Q 450 510 402 486 Z","#8a5a64",5)+line("M 396 488 Q 450 496 506 488",6)+line("M 428 520 q 22 8 46 0 M 440 474 v 10 M 464 476 v 8",3,K,.5)
    # hair falling over the face, tangled
    s+=p("M 450 60 C 300 50 250 200 262 420 C 262 560 230 660 250 800 C 300 700 300 560 306 440 C 308 300 352 200 440 128 Z",HR,7)+p("M 450 60 C 610 50 654 200 640 420 C 640 560 676 660 652 800 C 600 700 602 560 596 440 C 594 300 560 190 440 128 Z",HR,7)
    s+=''.join(line(f"M {450+m*20} 74 C {450+m*a} 110 {450+m*(a+50)} 260 {450+m*(a+40)} {b}",4,HRL,.6) for m in (-1,1) for a,b in ((90,480),(116,600),(130,720)))+line("M 430 100 Q 392 200 410 300 Q 420 380 398 460",5,HR)+line("M 470 100 Q 540 190 548 330 Q 552 430 534 500",6,HR)+line("M 300 60 q -40 -30 -80 -14 M 600 70 q 50 -30 90 0 M 200 300 q -40 20 -50 60 M 716 420 q 40 30 44 70",5,HR)
    return s
def over():  # 1100x700: her hand clamped across the bottom of what you see, thumb up the left cheek
    s=limb("M 985 760 Q 960 600 880 480",190,CD)+p("M 940 330 L 800 590 L 860 650 L 1000 400 Z",CDS,7)
    s+=p("M 900 400 C 800 250 660 230 590 300 L 560 520 C 640 640 820 640 900 560 Z",MS,8)+soft("M 620 520 Q 760 600 890 540 L 880 620 Q 700 660 580 560 Z",MD,.8)
    s+=finger([(700,300),(600,190),(520,110),(470,50)],96,66,MS,"#8f8a78",.3,8)
    return s+''.join(finger([(640,340+i*78),(480,300+i*84),(300,310+i*88),(130+abs(i-1.2)*34,356+i*88)],88,62,MS,"#8f8a78",.3,8) for i in (3,2,1,0))+line("M 660 330 q 20 20 10 44 M 664 410 q 20 18 8 42 M 662 488 q 18 16 6 38",4,K,.5)
def key():  # 800x1000: the key on its ribbon, held up to you, with a paper tag
    G,GS="#e0b04a","#7a5216"; s=line("M 250 -20 Q 300 200 392 320 M 560 -20 Q 520 200 408 320",20,K)+line("M 250 -20 Q 300 200 392 320 M 560 -20 Q 520 200 408 320",13,RB)
    s+=p("M 400 300 m -96 90 a 96 92 0 1 0 192 0 a 96 92 0 1 0 -192 0 Z",G,9)+e(400,368,38,34,"#241008",7)+line("M 330 380 q 4 -60 60 -72",9,"#fff2c0",.8)+p("M 366 470 H 434 V 830 L 400 866 L 366 830 Z",G,8)+p("M 434 560 l 40 16 v 40 l -26 14 v 26 l 34 18 v 40 l -30 12 v 30 l 22 14 v 30 l -40 20 Z",G,7)+line("M 392 490 V 830",7,GS,.7)
    s+=line("M 372 360 Q 250 420 220 470",6,"#d9cfb0")+f'<g transform="rotate(-14 170 560)">'+p("M 60 470 H 250 L 286 510 V 650 H 60 Z","#e9dcb8",7)+e(256,512,9,9,"#2a1a10")+f'<g font-family="DejaVu Sans" font-weight="bold" font-size="40" fill="#2a1a24"><text x="78" y="552">FRONT</text><text x="78" y="608">DOOR</text></g></g>'
    return s+limb("M 900 1000 Q 760 760 640 560",120,CD)+finger([(700,560),(620,440),(560,400),(492,410)],66,48,MS,"#8f8a78",.3,7)+p("M 600 470 Q 700 440 740 540 L 720 660 Q 640 660 590 560 Z",MS,7)+finger([(640,600),(570,560),(520,500),(482,452)],64,48,MS,None,0,7)
def reach():  # 800x1100: its hand coming through the gap for you
    return limb("M 470 1200 Q 440 900 404 700",104,SK)+lhand(400,690,180,2.15,.05)
def sniff(): return face2("calm").replace('cx="341" cy="307" rx="5" ry="4"','cx="337" cy="305" rx="12" ry="9"').replace('cx="360" cy="307" rx="5" ry="4"','cx="365" cy="305" rx="12" ry="9"')
if __name__=="__main__":
    save("count2",{**{f"m_{k}":(900,1150,-10,mara(k)) for k in ("scare","calm","side","fear","sad","whisper")},"m_hand":(1000,700,0,over()),"m_key":(800,1000,0,key()),"v_reach":(800,1100,0,reach()),"f_sniff":(700,820,-20,sniff())},1.3)
    for f in glob.glob("public/count1/*.png") if "glob" in globals() else __import__("glob").glob("public/count1/*.png"): shutil.copy(f,"public/count2/")
    from PIL import Image
    n=["m_scare","m_calm","m_side","m_fear","m_sad","m_whisper","m_hand","m_key","f_sniff","v_reach"]; W=Image.new("RGB",(5*400,1040),"#4a5a78")
    for i,k in enumerate(n): im=Image.open(f"public/count2/{k}.png"); im.thumbnail((390,510)); W.paste(im,(i%5*400,i//5*520),im)
    W.save("out/count2/cards.png")
