"""THE COUNTDOWN, episode 4: Mum at the front door, you under the floor, and the Counter with its eyes open (they are yours) -> public/count4/*.png. Everything else is copied from public/count3."""
exec(open("count3/poses.py").read().split("\nif __name__")[0])
import os, glob, shutil
IR="#38c47a"  # your eyes: bright green, so they are known again in its face
MUM=dict(skin="#e8b898",shade="#9a5a52",hair="#8d8a98",hairlight="#dcd8e0",iris="#5a78a0",lip="#c04a54",coat="#3f7fb0",coatS="#1c3a66",coatL="#8cc8e8",hand="#e8b898",legs="#5a4a6a",shoe="#7a3a34")
YOU=dict(skin="#cf9f84",shade="#7a4640",hair="#4a2418",hairlight="#a8623a",iris=IR,lip="#b05a54",coat="#8a5a86",coatS="#4a2b50",coatL="#c894c0",hand="#cf9f84",legs="#8a5a86",shoe="#cf9f84")
def glasses(): return "".join(f'<circle cx="{x}" cy="177" r="31" fill="#d8f0ff" fill-opacity=".16"/>'+f'<circle cx="{x}" cy="177" r="31" fill="none" stroke="#7a2430" stroke-width="8"/>' for x in (314,386))+line("M 344 172 h 12 M 284 170 l -14 -6 M 416 170 l 14 -6",7,"#7a2430")
def scarf(): return p("M 270 330 Q 350 400 430 330 L 440 384 Q 350 450 260 384 Z","#e8b43c",7)+p("M 380 400 L 440 390 L 456 560 L 396 566 Z","#e8b43c",7)+line("M 400 540 l 50 -6 M 398 520 l 50 -6",6,"#a8601c")
def mum(mode,pose): return hero(mode,MUM,"bob",pose,extra=scarf())+glasses()
def mumcall():  # calling into the flat: mouth open, friendly
    return mum("look","down")+p("M 326 268 Q 350 262 376 268 Q 374 300 350 302 Q 328 300 326 268 Z","#3a0a12",5)+p("M 332 270 h 38 v 7 q -19 5 -38 0 Z","#f4eee0",2)+p("M 338 294 Q 350 284 364 294 Q 350 304 338 294 Z","#c85a60",2)
def mumrun():  # from behind, running: coat, grey hair, one leg up
    c=MUM; s=limb("M 300 760 C 290 900 330 960 300 1120",92,c["legs"])+p("M 262 1110 H 340 L 344 1184 H 240 Z",c["shoe"],7)+limb("M 410 760 C 440 880 430 900 420 960 C 410 1000 470 1020 480 1010",88,c["legs"])+p("M 440 960 L 520 1000 L 500 1080 L 424 1040 Z",c["shoe"],7)
    s+=limb("M 214 430 C 110 520 100 580 180 640",66,c["coat"])+limb("M 488 430 C 600 470 620 420 590 320",66,c["coat"])+hand(188,650,-60,c["skin"],1,.5)+hand(588,312,184,c["skin"],-1,.6)
    B="M 296 322 C 232 336 194 360 186 430 C 192 520 214 560 210 640 L 196 830 Q 350 880 510 820 L 484 640 C 482 560 510 520 516 430 C 508 360 470 336 404 322 Z"; s+=p(B,c["coat"],8)+clip("mr",B,soft("M 400 330 C 480 500 440 700 440 860 H 560 V 330 Z",c["coatS"],.9)+line("M 350 360 V 850",6,c["coatS"]))
    H="M 238 130 C 210 -40 330 -66 372 -50 C 490 -46 490 60 466 140 C 478 220 470 290 420 312 Q 350 332 280 312 C 226 280 228 200 238 130 Z"; s+=f'<g transform="translate(350 356) scale(.88) translate(-350 -346)">'+p(H,c["hair"],8)+clip("mh",H,soft("M 400 -60 C 460 100 440 240 380 340 H 520 V -60 Z","#4a4658",.8)+"".join(line(f"M 350 -40 Q {230+i*30} 100 {250+i*25} 310",4,c["hairlight"] if i%2 else "#5a5668",.7) for i in range(9)))+'</g>'+p("M 266 326 Q 350 372 434 326 L 440 380 Q 350 424 260 380 Z","#e8b43c",7)
    return s
_h=headv
def headv(mode="calm"):
    if not mode.startswith("eye"): return _h(mode)
    s=_h({"eye":"calm","eyeO":"open","eyeH":"calm"}[mode])
    for x,m in ((298,1),(402,-1)):
        half=mode=="eyeH"; s+=e(x,240,50,34 if half else 45,"#2a1418",6)+f'<g transform="translate({x} 240) scale(1.42 {.8 if half else 1.42})">'+eye(0,0,"shock",IR,"#2a1a18",0,m)+'</g>'
        s+="".join(line(f"M {x+math.cos(a)*46:.0f} {240+math.sin(a)*(30 if half else 40):.0f} l {math.cos(a)*20:.0f} {math.sin(a)*16:.0f}",4,"#8c2f34",.85) for a in [q*.63 for q in range(10)])+"".join(line(f"M {x+k*13} {240-(28 if half else 40)} q {k} 7 {k*2} 14",3.5,SK) for k in (-2,-1,0,1,2))   # the skin has just torn open
    return s
def strip(inner,vb,w=1000,h=560,bg="#1a1220"): return f'<rect width="{w}" height="{h}" fill="{bg}"/><svg x="0" y="0" width="{w}" height="{h}" viewBox="{vb}" preserveAspectRatio="xMidYMid slice">{inner}</svg>'
if __name__=="__main__":
    os.makedirs("out/count4",exist_ok=True)
    for f in glob.glob("public/count3/*.png"): shutil.copy(f,"public/count4/")
    ph=lambda m: face2(m)
    save("count4",{"u_look":(700,1200,-60,mum("look","down")),"u_call":(700,1200,-60,mumcall()),"u_shock":(700,1200,-60,mum("shock","hands")),"u_run":(700,1200,-60,mumrun()),
      "y_me":(700,1200,-60,hero("look",YOU,"short","down")),"y_shock":(700,1200,-60,hero("shock",YOU,"short","hands")),"y_scream":(700,1200,-60,hero("scream",YOU,"short","face")),
      "f_eyeH":(700,820,-20,ph("eyeH")),"f_eye":(700,820,-20,ph("eye")),"f_eyeO":(700,820,-20,ph("eyeO")),"v_eye":(700,1600,-60,body("stand","eyeO",5)),
      "e_you":(1000,560,0,strip(hero("shock",YOU,"short","down"),"262 122 176 98")),"e_it":(1000,560,0,strip(headv("eye"),"222 170 256 143"))},1.4)
    from PIL import Image
    n=["u_look","u_call","u_shock","u_run","y_me","y_shock","y_scream","f_eyeH","f_eye","f_eyeO","v_eye","e_you","e_it"]; W=Image.new("RGB",(7*280,2*480),"#4a5a78")
    for i,k in enumerate(n): im=Image.open(f"public/count4/{k}.png").convert("RGBA"); im.thumbnail((275,470)); W.paste(im,(i%7*280,i//7*480),im)
    W.save("out/count4/cards.png")
