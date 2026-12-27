"""You (in pyjamas, behind the curtain) and the whole Breather, in colour -> public/breath1/*.png, painted kit. The rest of the drawings: breath1/poses.py"""
src=open("breath1/poses.py").read().split("\nif __name__")[0]; exec(src)
ME=dict(skin="#b07a5c",shade="#6a3f38",hair="#231a22",hairlight="#54405a",iris="#7a5a34",lip="#8f4a48",coat="#8fd0d8",coatS="#3f7f96",coatL="#d2f2f2",hand="#b07a5c",legs="#8fd0d8",shoe="#4a3a5a",fur=False)
_head=head
def wet(): return ''.join(f'<path d="M {x} {y} q -7 13 0 18 q 9 -4 0 -18 z" fill="#d5f0ff" stroke="{K}" stroke-width="2.5"/>' for x,y in ((272,104),(432,118),(424,204),(282,196)))
def head(mode,c):
    sk=c["skin"]; s=_head("calm",c); big=lambda k,md="shock",lk=0: ''.join(f'<g transform="translate({x} 143) scale({k}) translate({-x} -143)">{eye(x,143,md,c["iris"],K,lk,m)}</g>' for x,m in ((308,1),(392,-1)))
    patch=f'<path d="M 296 226 Q 350 212 408 226 L 402 268 Q 350 288 300 268 Z" fill="{sk}" filter="url(#bl4)"/>'; brow=line("M 268 84 Q 300 66 334 82 M 366 82 Q 400 66 432 84",5,K,.35)
    if mode=="held": return s+big(1.0)+brow+wet()
    if mode=="heldup": return s+big(1.0,"up")+brow+wet()
    if mode=="in": return s+big(1.0)+brow+patch+e(351,246,15,17,"#25060d",6)+line("M 322 232 q -8 14 0 28 M 380 232 q 8 14 0 28",3,K,.4)+wet()
    if mode=="out": return s+big(.9,"blink")+patch+e(351,246,20,11,"#25060d",6)+line("M 318 230 q -10 16 0 30 M 384 230 q 10 16 0 30",3,K,.4)+wet()
    if mode=="upopen": return s+big(1.1,"up")+brow+patch+p("M 322 238 Q 350 222 382 238 Q 384 282 350 286 Q 318 282 322 238 Z","#25060d",6)+wet()
    return _head(mode,c)+wet()
def over():  # the hand clamped over the mouth
    return limb("M 560 760 C 640 600 600 420 500 322",72,ME["coat"])+line("M 566 640 q 26 -16 52 -4 M 556 590 q 26 -14 48 -2",4,K,.5)+p("M 470 338 L 518 286 L 544 312 L 494 366 Z",ME["coatS"],5)+f'<g transform="translate(482 312) scale(1.32)">{hand(0,0,112,ME["hand"],1,.32,True)}</g>'
def me(mode,pose="hands",cover=False): return hero(mode,ME,"crop",pose)+(over() if cover else "")
def body(mode,arm="down"):  # the whole Breather in colour, 1100x1900
    LG="M 470 900 C 420 1200 440 1500 420 1880","M 610 900 C 660 1200 640 1500 660 1880"
    s=''.join(limb(q,74,LI)+line(q.replace("M 470","M 488").replace("M 610","M 628"),16,LS,.6) for q in LG)
    B="M 470 480 C 360 510 350 700 420 940 Q 540 990 660 940 C 730 700 720 510 610 480 Z"
    s+=p(B,LI,9)+clip("bd"+mode+arm,B,soft("M 590 460 Q 690 700 600 990 H 800 V 440 Z",LS,.85)+''.join(line(f"M {430+i*3} {600+i*54} q 110 40 220 -4",7,K,.42) for i in range(6))+line("M 540 480 V 900",5,K,.3))
    H="M 412 868 Q 540 900 668 868 L 712 1150 l -32 -20 l -30 24 l -32 -22 l -36 14 L 542 1000 L 506 1148 l -36 -14 l -30 22 l -30 -24 l -34 16 Z"  # torn shorts
    s+=p(H,"#4a3f6b",9)+line("M 424 906 Q 540 938 658 906",6,K,.6)+line("M 470 960 l -14 90 M 616 960 l 16 90",5,K,.4)
    def an(q,rot,x,y): return limb(q,54,LI)+line(q,10,LS,.35)+f'<g transform="translate({x} {y}) rotate({rot}) scale(2.3)">{hand(0,0,0,LI,1,.7,True)}</g>'
    s+=an("M 430 520 C 250 700 240 950 262 1120",4,262,1130)
    s+=an("M 650 520 C 860 560 930 480 880 330",196,876,316) if arm=="ear" else an("M 650 520 C 850 700 860 950 838 1120",-4,838,1130)
    return f'<g transform="translate(540 300) scale(.62) translate(-500 -480)">{breather(mode)}</g><g transform="translate(0 110)">{s}</g>'
def trick():  # it hangs from the ceiling and pushes the bathroom door shut, 1800x1300
    q="M 260 45 C 380 30 450 120 540 165 C 620 205 665 250 695 310"
    s=limb("M 330 -40 C 300 120 320 200 400 230",120,LI)+limb("M 760 -40 C 800 60 700 180 600 200",100,LI)
    s+=f'<g transform="scale(2)">{limb(q,42,LI)}{line(q.replace("M 260 45","M 264 54"),9,LS,.55)}{line("M 520 145 q 25 30 10 35 M 530 140 q 30 25 20 40",3,K,.5)}<g transform="translate(698 316) rotate(-38) scale(1.55)">{hand(0,0,0,LI,1,.9,True)}</g></g>'
    return s+f'<g transform="translate(470 560) rotate(176) scale(.92) translate(-500 -480)">{breather("grin")}</g>'
if __name__=="__main__":
    M={"y_held":("held","down",1),"y_heldup":("heldup","down",1),"y_in":("in","hands",0),"y_out":("out","hands",0),"y_gasp":("scream","hands",0),"y_up":("upopen","hands",0)}
    save("breath1",{**{n:(700,1200,-60,me(m,ps,c)) for n,(m,ps,c) in M.items()},"c_ear":(1100,1900,0,body("shut","ear")),"c_open":(1100,1900,0,body("open")),"c_grin":(1100,1900,0,body("grin")),"trick":(1800,1300,0,trick())},1.4)
    from PIL import Image
    n=[*M,"c_ear","c_open","c_grin","trick"]; W=Image.new("RGB",(5*400,1240),"#4a5a78")
    for i,k in enumerate(n): im=Image.open(f"public/breath1/{k}.png"); im.thumbnail((390,610)); W.paste(im,(i%5*400,i//5*620),im)
    W.save("out/breath2/cards.jpg",quality=88)
