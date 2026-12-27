"""THE COUNTDOWN, episode 3: its bare soles from below, your phone, the Counter on the phone to Mum -> public/count3/*.png. Everything else is copied from public/count2."""
exec(open("count2/poses.py").read().split("\nif __name__")[0])
import glob as _g
def sole(m=1):  # 500x1200, bottom of one long bare foot, toes up
    x=lambda v: 250+m*(v-250); P=f"M {x(150)} 330 C {x(120)} 520 {x(200)} 640 {x(170)} 860 C {x(150)} 1040 {x(200)} 1150 {x(270)} 1150 C {x(360)} 1150 {x(380)} 1020 {x(360)} 880 C {x(340)} 700 {x(410)} 520 {x(400)} 340 Q {x(280)} 270 {x(150)} 330 Z"
    s=''.join(e(x(c),y,rx,ry,SK,7)+soft(f"M {x(c)-rx*.6} {y+ry*.3} q {rx*.6} {ry*.5} {rx*1.2} 0 z",SD,.6) for c,y,rx,ry in ((175,250,58,84),(250,226,36,60),(308,238,33,56),(358,262,30,50),(398,292,27,44)))
    s+=p(P,SK,8)+clip(f"so{m}",P,soft(f"M {x(300)} 280 Q {x(420)} 700 {x(300)} 1160 H {x(460)} V 280 Z",SD,.8)+soft(f"M {x(160)} 360 Q {x(280)} 300 {x(390)} 370 Q {x(300)} 480 {x(170)} 440 Z","#8c5a4c",.55)+soft(f"M {x(190)} 960 Q {x(270)} 900 {x(350)} 970 Q {x(330)} 1130 {x(220)} 1120 Z","#8c5a4c",.55)+''.join(line(q,4,SD,.7) for q in (f"M {x(180)} 520 Q {x(280)} 560 {x(370)} 500",f"M {x(210)} 640 Q {x(280)} 670 {x(350)} 620",f"M {x(200)} 760 Q {x(270)} 780 {x(340)} 740")))
    return s
def screen_(k):  # 360x660 inside the phone
    T=lambda x,y,s,t,f="#fff",a="middle",w="bold": f'<text x="{x}" y="{y}" font-family="DejaVu Sans" font-weight="{w}" font-size="{s}" fill="{f}" text-anchor="{a}">{t}</text>'
    s='<rect width="360" height="660" fill="#1d2f52"/>'+soft("M 0 0 H 360 V 300 Q 180 420 0 300 Z","#3d6aa0",.8)
    if k=="ring":
        s+=e(180,240,86,86,"#f0c9a8",7)+p("M 98 236 Q 96 146 180 146 Q 264 146 262 236 Q 240 184 180 186 Q 120 184 98 236 Z","#b8b4b8",6)+e(150,246,8,10,K)+e(210,246,8,10,K)+line("M 146 282 Q 180 306 214 282",7)+line("M 124 246 a 26 24 0 1 0 52 0 a 26 24 0 1 0 -52 0 M 184 246 a 26 24 0 1 0 52 0 a 26 24 0 1 0 -52 0 M 176 246 h 8",4)
        return s+T(180,92,64,"MUM")+T(180,376,28,"calling...","#cfe0f8")+e(90,560,50,50,"#d23a36",6)+e(270,560,50,50,"#3fae5a",6)+line("M 66 568 q 24 -22 48 0",13,"#fff")+line("M 252 542 q 2 34 36 36",13,"#fff")
    s+=T(180,64,40,"MUM")+line("M 0 90 H 360",3,"#0d1830")
    s+=p("M 24 130 H 270 Q 290 130 290 150 V 230 Q 290 250 270 250 H 24 Z","#e9e4da",5)+T(44,180,28,"On my way,","#1a1c28","start")+T(44,220,28,"love! x","#1a1c28","start")
    return s+T(40,290,22,"5 MINUTES AWAY","#ffd27a","start")+p("M 40 330 H 330 V 600 H 40 Z","#3a5a4a",5)+line("M 40 560 L 150 470 L 230 500 L 330 380 M 120 330 L 150 470 L 130 600",12,"#d8d2b8",.8)+e(150,470,17,17,"#4aa0ff",5)+p("M 292 392 q -30 -40 0 -58 q 30 18 0 58 Z","#e23a30",5)
def cell(k): return p("M 90 40 H 510 Q 550 40 550 80 V 880 Q 550 920 510 920 H 90 Q 50 920 50 880 V 80 Q 50 40 90 40 Z","#14141c",10)+f'<svg x="76" y="76" width="448" height="808" viewBox="0 0 360 660" preserveAspectRatio="none">{screen_(k)}</svg>'
def caller(mode): return body("listen",mode,-9)+'<g transform="translate(548 262) rotate(14)">'+p("M -34 -100 H 34 Q 44 -100 44 -88 V 92 Q 44 104 34 104 H -34 Q -44 104 -44 92 V -88 Q -44 -100 -34 -100 Z","#14141c",7)+p("M -30 -86 H 4 V 88 H -30 Z","#7fd0ff",3)+'</g>'+''.join(finger([(640,330+i*30),(600,312+i*31),(560,316+i*31),(520,328+i*31)],25,16,SK,"#6a5a3a",.8,5) for i in range(4))
def reachL(): return limb("M 470 2300 Q 446 1500 440 1060 Q 432 860 404 700",104,SK)+lhand(400,690,180,2.15,.05)
if __name__=="__main__":
    for f in _g.glob("public/count2/*.png"): shutil.copy(f,"public/count3/")
    save("count3",{"soleL":(500,1200,0,sole(1)),"soleR":(500,1200,0,sole(-1)),"y_ring":(600,960,0,cell("ring")),"y_text":(600,960,0,cell("text")),"v_reachL":(800,2100,0,reachL()),"v_phone":(700,1600,-60,caller("calm")),"v_phoneO":(700,1600,-60,caller("o")),"v_phoneG":(700,1600,-60,caller("open"))},1.3)
    from PIL import Image
    n=["soleL","soleR","y_ring","y_text","v_phone","v_phoneO","v_phoneG"]; W=Image.new("RGB",(7*330,640),"#4a5a78")
    for i,k in enumerate(n): im=Image.open(f"public/count3/{k}.png"); im.thumbnail((320,630)); W.paste(im,(i*330,0),im)
    W.save("out/count3/cards.png")
