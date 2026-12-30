"""THE COUNTDOWN, episode 5: you with your hands over your eyes, it running away, Mara walking out into the morning -> public/count5/*.png. Everything else is copied from public/count4 and count2."""
exec(open("count4/poses.py").read().split("\nif __name__")[0])
import glob, shutil
def cover(mode="calm"):  # you, counting: both hands flat over your eyes
    c=YOU; s=hero("blink",c,"short","none")
    if mode=="count": s+=p("M 322 232 Q 350 222 378 232 Q 374 268 350 270 Q 326 268 322 232 Z","#3a0a12",5)+p("M 328 234 h 44 v 7 q -22 5 -44 0 Z","#f4eee0",2)
    for m in (-1,1): s+=limb(f"M {350+m*126} 420 C {350+m*250} 560 {350+m*250} 440 {350+m*120} 270",70,c["coat"])+line(f"M {350+m*210} 470 q {-m*16} 26 {-m*46} 20",5,c["coatS"])+f'<g transform="translate({350+m*106} 226) scale(1.55)">{hand(0,0,180-m*42,c["skin"],m,.3,True)}</g>'
    return s
def vrun():  # it, from behind, running
    s=limb("M 310 800 C 290 940 330 1080 300 1330",74,"#1c1a30")+p("M 262 1330 H 336 L 346 1400 H 236 Z",SK,7)+limb("M 410 800 C 450 940 430 980 430 1040 C 420 1090 480 1110 500 1100",72,"#1c1a30")+p("M 470 1060 L 560 1090 L 540 1160 L 456 1130 Z",SK,7)
    s+=limb("M 226 470 C 90 540 70 640 130 720",56,"#d8d6c8")+lhand(132,730,-20,1.1,.1)+limb("M 474 470 C 620 500 650 420 640 320",56,"#d8d6c8")+lhand(640,316,176,1.1,.1,-1)
    B="M 300 392 C 236 402 206 430 204 500 C 206 600 236 640 232 720 L 226 860 Q 350 900 474 860 L 468 720 C 464 640 494 600 496 500 C 494 430 464 402 400 392 Z"; s+=p(B,"#7a1f38",8)+clip("vrb",B,soft("M 400 390 C 480 560 440 760 440 900 H 560 V 390 Z","#2a0a1c",.85)+line("M 350 410 V 860",6,"#3a0e20"))
    for m in (-1,1): s+=p(f"M {350+m*112} 190 C {350+m*170} 90 {350+m*250} 130 {350+m*236} 220 C {350+m*226} 290 {350+m*160} 310 {350+m*112} 290 Z",SK,8)+soft(f"M {350+m*130} 200 Q {350+m*190} 140 {350+m*216} 210 Q {350+m*190} 280 {350+m*130} 270 Z","#7a3a3c",.6)
    H="M 350 60 C 470 60 490 180 478 260 C 466 350 420 392 350 400 C 280 392 234 350 222 260 C 210 180 230 60 350 60 Z"; s+=p("M 304 380 L 300 440 Q 350 460 400 440 L 396 380 Z",SK,7)+p(H,SK,8)+clip("vh",H,soft("M 400 50 C 460 160 440 300 390 400 H 520 V 50 Z","#5a5a44",.75)+line("M 300 110 q 20 60 -6 120 M 392 330 q 20 -40 8 -80",5,"#8a5a6a",.7)+line("M 316 360 Q 350 376 384 360",5,"#5a5a44"))
    return s+"".join(line(f"M {300+i*20} 66 q {-14+i*6} -50 {-24+i*11} -84",4,"#7a6a8a") for i in range(6))
def maraback():  # Mara from behind, walking out: long black hair, mustard cardigan, long skirt
    J,JS="#d8a03c","#7a4a14"; s=p("M 236 700 C 200 900 190 1020 176 1130 Q 350 1170 520 1130 C 508 1020 496 900 464 700 Z","#5a3a6a",8)+line("M 290 760 Q 260 960 256 1140 M 350 760 V 1150 M 410 760 Q 440 960 446 1140",6,"#2c1a3c")+limb("M 300 1130 V 1210",34,"#c8b4c8")+limb("M 400 1130 V 1190",34,"#c8b4c8")
    s+=limb("M 216 440 C 150 560 150 660 176 760",70,J)+hand(178,770,4,"#d8c4d4",1,.4)+limb("M 484 440 C 550 560 550 660 524 760",70,J)+hand(522,770,-4,"#d8c4d4",-1,.4)
    B="M 296 322 C 232 336 200 360 192 430 C 198 520 220 580 216 660 L 206 770 Q 350 810 494 770 L 484 660 C 480 580 502 520 508 430 C 500 360 470 336 404 322 Z"; s+=p(B,J,8)+clip("mb",B,soft("M 400 330 C 480 500 440 700 440 860 H 560 V 330 Z",JS,.8))
    H="M 350 -40 C 470 -44 500 60 490 200 C 500 340 510 480 476 620 Q 350 670 224 620 C 190 480 200 340 210 200 C 200 60 230 -44 350 -40 Z"; s+=p(H,"#1c1230",8)+clip("mhb",H,"".join(line(f"M {340+i*2} -30 Q {220+i*26} 200 {236+i*23} 640",5,"#5a4688" if i%2 else "#322250",.8) for i in range(11)))
    return s
if __name__=="__main__":
    for d,n in (("count4","v_* f_* m_fear m_scare y_* e_it"),("count2","m_calm c_* tips")):
        for q in n.split():
            for f in glob.glob(f"public/{d}/{q}.png"): shutil.copy(f,"public/count5/")
    B=lambda m: hero(m,YOU,"short","down")
    save("count5",{"y_cover":(700,1200,-60,cover()),"y_count":(700,1200,-60,cover("count")),"y_calm":(700,1200,-60,B("calm")),"y_side":(700,1200,-60,B("side")),"v_run":(700,1480,-60,vrun()),"m_back":(700,1240,-60,maraback())},1.3)
    from PIL import Image
    n=["y_cover","y_count","y_calm","y_side","v_run","m_back","m_calm","v_eye","f_eyeO"]; W=Image.new("RGB",(9*280,480),"#4a5a78")
    for i,k in enumerate(n): im=Image.open(f"public/count5/{k}.png").convert("RGBA"); im.thumbnail((275,470)); W.paste(im,(i*280,0),im)
    W.save("out/count5/cards.png")
