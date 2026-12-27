"""Real trainers for the hall (user, 27 Dec: "the shoes look like ketchup bottles"). Reusable: public/ups1/shoes.png + shoes_dark etc. trainer(c, cs) draws one canvas high-top, side view, toe to the left."""
exec(open("count1/poses.py").read().split("\nif __name__")[0])
def trainer(i,c,cs,cl,x=0,y=0,s=1):  # about 620x470
    U="M 80 330 C 96 268 170 240 236 214 C 290 190 322 150 338 96 Q 344 60 372 60 L 520 40 Q 552 40 556 74 C 566 160 584 250 582 352 Q 420 380 84 366 Z"
    g=p("M 336 96 Q 350 20 402 10 L 470 6 Q 490 20 480 60 L 420 120 Z",cl,7)+line("M 396 20 Q 384 60 380 96",4,cs,.6)            # tongue
    g+=p(U,c,9)+clip(f"tr{i}",U,soft("M 440 20 Q 520 200 470 390 H 620 V 20 Z",cs,.75)+soft("M 90 320 Q 200 250 330 210 L 340 250 Q 220 290 110 350 Z",cl,.5)+line("M 330 214 C 400 224 440 280 446 372",5,cs,.9)+line("M 340 206 C 412 216 454 276 460 372",3,"#f4e8cc",.75)+line("M 366 70 Q 392 160 336 212",3,"#f4e8cc",.7)+''.join(line(f"M {a} {b} q 14 20 6 40",3,cs,.5) for a,b in ((250,250),(300,262),(400,300),(520,220),(530,280)))+soft("M 470 300 q 40 -20 80 10 q -20 40 -70 30 Z","#5a4430",.55)+soft("M 180 300 q 40 -20 60 6 q -20 26 -60 10 Z","#5a4430",.45))
    g+=line(U,9)+e(486,168,44,44,"#f2e9d2",6)+p("M 486 140 l 8 19 21 2 -16 14 5 20 -18 -11 -18 11 5 -20 -16 -14 21 -2 Z",cs,3)          # ankle patch
    C="M 78 336 C 90 276 146 252 196 238 Q 226 280 214 366 L 82 366 Z"; g+=p(C,"#efe4c8",8)+soft("M 180 250 Q 214 300 200 362 H 170 Z","#8a7a5c",.5)+line("M 100 316 Q 150 290 206 300",3,"#8a7a5c",.7)      # rubber toe
    E_=[(262,222),(294,196),(320,166),(338,132),(352,98)]; F_=[(300,262),(338,236),(368,200),(388,160),(402,118)]
    g+=''.join(e(a,b,8,8,"#d8d2c0",4) for a,b in E_+F_)+''.join(line(f"M {E_[k][0]} {E_[k][1]} L {F_[min(4,k+1)][0]} {F_[min(4,k+1)][1]} M {F_[k][0]} {F_[k][1]} L {E_[min(4,k+1)][0]} {E_[min(4,k+1)][1]}",15) for k in range(4))+''.join(line(f"M {E_[k][0]} {E_[k][1]} L {F_[min(4,k+1)][0]} {F_[min(4,k+1)][1]} M {F_[k][0]} {F_[k][1]} L {E_[min(4,k+1)][0]} {E_[min(4,k+1)][1]}",9,"#fbf5e4") for k in range(4))
    L="M 372 108 C 320 70 268 96 292 132 C 310 152 350 130 374 110 C 420 70 470 104 440 136 C 420 154 388 132 374 110 M 372 112 C 356 170 306 196 280 262 M 378 112 C 410 170 430 190 424 244"; g+=line(L,15)+line(L,9,"#fbf5e4")   # the bow
    S="M 66 350 Q 60 400 96 410 L 566 410 Q 604 404 598 346 Q 420 376 214 366 Q 130 366 66 350 Z"; g+=p(S,"#efe4c8",9)+line("M 74 376 Q 330 398 594 374",5,cs,.9)+''.join(line(f"M {q} 398 v 10",4,K,.5) for q in range(110,580,26))+soft("M 70 380 Q 330 396 596 380 L 590 412 H 90 Z","#6a563c",.45)
    return f'<g transform="translate({x} {y}) scale({s})">{g}</g>'
def pair(): return trainer(1,"#2f7a7c","#123c44","#6fb6b0",190,0,.98)+trainer(2,"#35878a","#123c44","#7cc4bd",0,130,1.06)
def coat2():  # the count1 coat, wine red with the collar loop on a hook
    return coat(2)
if __name__=="__main__":
    save("ups1",{"shoes":(820,600,0,pair())},1.8); save("ups1",{"coat":(600,1140,0,coat2())},1.4)
