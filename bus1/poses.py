"""Night Bus drawings -> public/bus1/*.png, painted kit."""
exec(open("kit/draw.py").read())
DEE=dict(skin="#dcb59c",shade="#9c6c5a",iris="#3f8f7a",lip="#a8505a",hair="#40241a",hairlight="#8d5a40",coat="#b98836",coatS="#74501f",coatL="#dcb469",legs="#2c3650",shoe="#8d2f33",hand="#d3a78f",fur=1)
STRAP=limb("M 262 340 Q 380 520 470 690",16,"#5b3a26")+line("M 262 340 Q 380 520 470 690",2,"#e0b27a",.5)
G,GS,GL="#a3a69e","#565c5c","#c9ccc0"
def con(mode):  # the conductor: peaked cap, long drowned face, eye pits
    # greatcoat
    body="M 96 910 C 104 730 210 668 290 648 L 412 648 C 492 668 598 730 606 910 L 600 1300 L 626 1580 L 74 1580 L 102 1300 Z"
    d=p(body,"#1d222c")+clip("ct",body,soft("M 420 660 C 520 690 590 760 606 910 L 640 1600 L 440 1600 Z","#05060a",.8))
    d+=''.join(line(q,5,K,.6) for q in ("M 200 960 Q 220 1260 170 1580","M 500 960 Q 480 1260 530 1580","M 270 1010 q 20 300 0 570","M 430 1010 q -20 300 0 570"))+''.join(e(x,y,12,12,"#b08a3c",4) for x in (318,388) for y in (980,1080,1180))+line("M 350 900 V 1580",5)+p("M 104 1040 H 598 V 1078 H 104 Z","#12151d",5)+p("M 322 1032 h 58 v 54 h -58 z","#8d713a",5)
    for m in (-1,1): d+=limb(f"M {350+m*216} 790 Q {350+m*270} 1010 {350+m*246} 1210",74,"#1d222c")+p(f"M {350+m*246-44} 1196 h 88 v 40 h -88 z","#7d2228",5)+''.join(grey(350+m*246+k*17,1246,150+(k!=0)*-14,-k*5,17) for k in (-1,0,1))+p(f"M {350+m*246-34} 1232 h 68 l -6 44 h -56 z",G,5)
    d+=p("M 290 646 L 238 700 L 326 860 L 350 720 Z","#272d3a",5)+p("M 412 646 L 464 700 L 376 860 L 350 720 Z","#181c26",5)+line("M 350 720 V 910",5)
    d+=''.join(e(x,y,12,12,"#b08a3c",4)+e(x-3,y-4,3,3,"#fff3c4") for x,y in ((318,884),(388,884)))+p("M 150 800 h 62 v 22 h -62 z","#7d2228",4)+line("M 156 811 h 50",3,"#e0c070")
    d+=line("M 130 760 q 30 60 24 150 M 566 760 q -26 60 -20 150 M 210 700 q 24 60 30 120",4,K,.6)
    d+=p("M 306 540 L 300 668 Q 350 716 402 668 L 396 540 Z",GS)+line("M 326 590 L 330 676 M 376 590 L 372 676 M 350 600 V 690",4,K,.5)
    # face
    F="M 214 318 C 206 150 494 150 486 318 C 494 420 470 470 452 540 C 436 616 396 664 350 668 C 304 664 264 616 248 540 C 230 470 206 420 214 318 Z"
    d+=p(F,G,7)+f'<clipPath id="cf"><path d="{F}"/></clipPath><g clip-path="url(#cf)">'
    d+=soft("M 400 160 C 440 300 440 480 372 690 L 520 690 L 520 160 Z","#2a2f38",.75)+soft("M 200 230 H 500 V 300 Q 350 330 200 300 Z","#0a0c14",.75)
    d+=soft("M 230 420 Q 280 440 268 560 Q 230 520 220 420 Z M 470 420 Q 420 440 432 560 Q 470 520 482 420 Z","#1f262c",.85)+soft("M 300 200 Q 270 380 300 470 L 318 470 Q 300 330 330 220 Z",GL,.5)
    d+=''.join(line(q,3.5,K,.5) for q in ("M 290 296 q 60 -16 120 2","M 300 282 q 50 -12 100 0","M 252 418 q 34 26 66 4","M 256 436 q 30 24 56 6","M 262 456 q 24 18 44 6","M 448 418 q -34 26 -66 4","M 444 436 q -30 24 -56 6","M 438 456 q -24 18 -44 6","M 244 470 q 24 40 18 90","M 458 470 q -24 40 -18 90","M 330 632 q 20 10 40 0","M 330 640 q 20 8 40 0"))
    d+=''.join(line(q,2.5,"#3f5a68",.55) for q in ("M 232 380 q 14 30 4 60 q 14 20 8 50","M 466 370 q -16 34 -4 62 q -12 24 -4 44","M 300 640 q -20 -24 -34 -30","M 410 590 q 10 -30 30 -44"))+'</g>'
    d+=pits((286,414),345,48,"#15161e")
    d+=line("M 340 404 q -8 40 -18 52 q 6 10 16 4 M 362 404 q 8 40 16 50 q -6 12 -16 6",5)+soft("M 332 440 h 38 v 26 h -38 z","#0a0c14",.7,4)
    if mode=="shut": d+=line("M 252 520 Q 350 560 448 514",8)+''.join(line(f"M {x} {524+16*(1-((x-350)/98)**2):.0f} l -2 -13 m 3 26 l 2 -13",4) for x in range(270,440,20))+line("M 246 516 q -14 -8 -16 -22 M 454 510 q 14 -8 16 -22",4,K,.6)
    else: d+=teeth(350,484,572,86,11) if mode=="open" else teeth(350,462,588,128,15)
    # dripping hair and cap
    d+=''.join(line(f"M {x} 250 q {dx} 120 {dx*.3:.0f} {L}",w,"#0c0e14")+line(f"M {x+2} 262 q {dx} 110 {dx*.3:.0f} {L-40}",1.5,"#5d6a78",.6) for x,dx,L,w in ((206,-26,300,7),(220,-14,250,6),(234,-4,190,5),(246,4,140,4),(494,26,310,7),(482,16,240,6),(468,6,180,5),(456,-4,130,4)))
    d+=p("M 176 214 C 150 70 550 70 524 214 C 530 236 520 244 506 246 Q 350 206 194 246 C 180 244 170 236 176 214 Z","#1b2338")+clip("cap","M 176 214 C 150 70 550 70 524 214 C 530 236 520 244 506 246 Q 350 206 194 246 C 180 244 170 236 176 214 Z",soft("M 380 90 C 470 100 520 150 520 240 L 420 220 Z","#05070e",.8))+soft("M 210 150 Q 270 104 350 104 Q 270 130 226 190 Z","#6d7ea8",.6)
    d+=p("M 190 206 Q 350 164 510 206 L 512 246 Q 350 206 188 246 Z","#6e1f26",5)+line("M 194 214 Q 350 172 506 214",3,"#d6a94a",.9)+p("M 184 240 Q 350 196 516 240 C 540 262 536 280 524 284 Q 350 236 176 284 C 164 280 160 262 184 240 Z","#0a0c13")+line("M 200 252 Q 350 212 480 246",4,"#8fa0c0",.6)
    d+=p("M 350 128 l 26 12 v 26 q -8 20 -26 28 q -18 -8 -26 -28 v -26 z","#c69a3e",5)+line("M 340 152 h 20 M 340 162 h 20",3,K,.8)
    return d
NAIL="#4a4038"
def grey(x0,y0,L,rot,w=20):  # one long jointed finger with a dirty nail
    return f'<g transform="translate({x0} {y0}) rotate({rot})">'+finger([(0,0),(w*.3,L*.35),(w*.35,L*.7),(0,L)],w,w*.72,G,NAIL,.9,4)+'</g>'
def press(_):  # one long grey finger reaching to a red bell button, 640x520
    d=limb("M 660 460 Q 560 440 470 372",92,"#1d222c")+p("M 420 318 L 500 280 L 540 340 L 462 408 Z","#7d2228",5)+line("M 432 322 L 502 290",3,"#d6a94a")
    d+=p("M 366 268 C 414 246 470 286 478 330 C 480 392 442 424 404 420 C 372 398 350 320 366 268 Z",G)+line("M 398 290 q 34 34 34 92 M 424 284 q 30 30 32 76",4,"#3f5a68",.4)
    for y,q in ((392,6),(354,2),(318,0)): d+=finger([(414,y-8),(372,y-12),(340+q,y+2),(346+q,y+26),(380+q,y+30)],33,24,G,None,0,4,(.36,.62))
    d+=finger([(388,280),(330,232),(262,216),(176,224),(74,250)],38,24,G,NAIL,1.1,4.5,(.3,.62))
    d+=finger([(438,330),(404,372),(372,384),(338,374)],34,23,G,NAIL,.4,4,(.45,))
    return d
RIDGE=((206,372,186,-10),(232,352,212,-3),(259,338,206,5),(286,328,166,14))  # where each finger comes over her shoulder: x, y, length, lean
def grab(k):  # 0 nothing .. .7 fingers laid over the shoulder .. 1 clenched, coat bunched in the fist
    u=lambda a,b:(lambda z:z*z*(3-2*z))(max(0,min(1,(k-a)/(b-a)))); c=u(.74,1); J,JS,JL=DEE["coat"],DEE["coatS"],DEE["coatL"]
    up=u(0,.3); bh=(1-up)*80  # back of the hand rises behind the shoulder
    under=f'<g transform="translate(0 {bh+c*8:.1f})">'+limb("M 200 640 Q 196 480 226 384",70,"#1d222c")+p("M 178 392 C 172 330 204 302 236 300 Q 268 286 300 296 C 322 306 320 350 312 380 Z",G,5)+line("M 212 324 q 6 20 4 40 M 240 312 q 4 20 4 40 M 268 306 q 4 20 6 36",3.5,"#3f5a68",.45)+'</g>' if k>0 else ""
    F=[];SH="";over=""
    for i,(x,y,L,a) in enumerate(RIDGE):
        g=u(.1+.07*(3-i),.42+.09*(3-i))
        if g<=.02: continue
        a=math.radians(a); l=L*g; o=(x,y-12); 
        A=[(x-2,y-14),(x-math.sin(a)*-l*.33-4,y+l*.33),(x+math.sin(a)*l*.7-2,y+l*.68),(x+math.sin(a)*l,y+l)]
        gx,gy=250+(i-1.5)*21,462-abs(i-1.3)*7     # the fist closes on the cloth here
        B=[(x-2,y-14),(x*.72+gx*.28-7,y+(gy-y)*.5),(gx-5+i*2,gy-6),(gx+3,gy+26)]
        P=[(p0[0]+(q0[0]-p0[0])*c,p0[1]+(q0[1]-p0[1])*c) for p0,q0 in zip(A,B)]
        pts=" L ".join(f"{X+9:.0f} {Y+11:.0f}" for X,Y in _curve(P)); SH+=f'<path d="M {pts}" fill="none" stroke="#120a08" stroke-width="36" stroke-linecap="round" opacity=".6" filter="url(#bl9)"/>'
        F.append(finger(P,30,21,G,NAIL,.9-.5*c,4.5))
        X,Y=P[-1]; over+=soft(f"M {X-15} {Y+4} q 15 -9 30 0 l 0 20 q -15 8 -30 0 Z","#1a0e06",.55*g,4)
    # cloth: pulled tight towards the fist, bunched between and under the fingers
    T=''.join(soft(q,JS,.95*c) for q in ("M 262 486 Q 330 520 350 600 Q 300 560 250 500 Z","M 240 492 Q 236 580 262 690 Q 214 600 222 490 Z","M 286 476 Q 330 470 352 430 L 352 470 Q 320 500 288 490 Z","M 222 470 Q 196 480 188 520 L 196 560 Q 206 510 230 490 Z"))
    T+=line("M 268 488 Q 322 524 346 606 M 252 496 Q 262 590 300 690 M 238 494 Q 222 580 240 700 M 224 484 Q 200 520 206 580 M 290 478 Q 326 474 350 448 M 292 462 Q 322 446 346 420",5,K,.7*c)+line("M 276 486 Q 330 520 352 596 M 260 498 Q 270 590 306 684 M 246 498 Q 230 584 248 694",4,JL,.55*c)
    lump=""
    if c>.05:  # a pinched fold of coat closes over the fingertips; below it the cloth runs on, only pulled into creases
        y=lambda v:f"{v+(1-c)*26:.0f}"
        top=f"M 188 {y(502)} C 202 {y(478)} 222 {y(482)} 240 {y(479)} C 258 {y(473)} 280 {y(480)} 296 {y(476)} C 308 {y(476)} 316 {y(486)} 326 {y(500)}"
        R=top+f" L 318 {y(530)} Q 256 {y(552)} 196 {y(532)} Z"
        lump=f'<g opacity="{min(1,c*1.8):.2f}">'+clip("rl",f"M 180 440 H 340 V 640 H 180 Z",f'<path d="{R}" fill="{J}"/>'+soft(R,J,1,4)+soft(f"M 194 {y(516)} Q 256 {y(538)} 320 {y(512)} L 314 {y(540)} Q 256 {y(562)} 202 {y(544)} Z",JS,.75)+soft(f"M 204 {y(490)} Q 256 {y(484)} 312 {y(490)} L 308 {y(500)} Q 256 {y(496)} 208 {y(502)} Z",JL,.7,4))+line(top,4.5)+line(f"M 214 {y(500)} Q 236 {y(516)} 268 {y(512)} M 246 {y(494)} Q 276 {y(506)} 308 {y(500)}",3,K,.45)+'</g>'
    body="M 296 322 C 232 336 194 360 186 430 C 192 520 220 560 222 640 L 216 786 Q 350 826 486 786 L 480 640 C 482 560 510 520 516 430 C 508 360 470 336 404 322 Q 350 362 296 322 Z"
    extra=clip("gb",body,T+SH)+''.join(F)+over+lump
    return hero("shock" if k<.45 else "shockL",DEE,"bob","grabbed",extra,under)
GRABS=20
if __name__=="__main__":
    save("bus1",{"press":(640,520,0,press(0)),**{f"g{i}":(700,1200,-60,grab(i/(GRABS-1))) for i in range(GRABS)},**{f"con_{m}":(700,1560,60,con(m)) for m in ("shut","open","grin")},
      **{n:(700,1200,-60,hero(m,DEE,"bob",ps,"" if ps!="down" else STRAP)) for n,m,ps in (("d_calm","calm","down"),("d_blink","blink","down"),("d_shock","shock","hands"),("d_shock_bang","shock","bang"))}})
