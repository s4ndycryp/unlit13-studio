"""Painted character kit (24 Dec look upgrade). exec this AFTER pool1/poses.py: it overrides p/e/limb with
volume-shaded versions (soft shadow, rim light, paint grain) and adds hero(): a detailed person, 700x1200, feet at the bottom."""
import re, math
from playwright.sync_api import sync_playwright
K="#0d0f18"
def _f(i,b,dx,dy,sh,hl,gr): return f'''<filter id="{i}" filterUnits="userSpaceOnUse" x="-200" y="-300" width="1200" height="2400" color-interpolation-filters="sRGB">
<feGaussianBlur in="SourceAlpha" stdDeviation="{b}" result="b"/><feOffset in="b" dx="{-dx}" dy="{-dy}" result="o"/><feComposite in="SourceAlpha" in2="o" operator="out" result="s"/>
<feFlood flood-color="#120a26" flood-opacity="{sh}"/><feComposite in2="s" operator="in" result="S"/>
<feGaussianBlur in="SourceAlpha" stdDeviation="{b*.45}" result="b2"/><feOffset in="b2" dx="{dx*.6}" dy="{dy*.6}" result="o2"/><feComposite in="SourceAlpha" in2="o2" operator="out" result="l"/>
<feFlood flood-color="#fff0cf" flood-opacity="{hl}"/><feComposite in2="l" operator="in" result="L"/>
<feTurbulence type="fractalNoise" baseFrequency="0.035 0.05" numOctaves="4" seed="4"/><feColorMatrix values="0 0 0 0 0.05  0 0 0 0 0.03  0 0 0 0 0.1  0 {gr} 0 0 {-gr*.42}"/><feComposite in2="SourceAlpha" operator="in" result="G"/>
<feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="G"/><feMergeNode in="S"/><feMergeNode in="L"/></feMerge></filter>'''
DEFS="<defs>"+_f("vf",26,20,12,.6,.3,.12)+_f("vb",26,26,16,.72,.34,.5)+_f("vm",12,11,8,.62,.32,.4)+_f("vs",5,5,4,.5,.3,.3)+'''
<filter id="bl4"><feGaussianBlur stdDeviation="4"/></filter><filter id="bl9" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="9"/></filter>
<radialGradient id="pit"><stop offset="0" stop-color="#1a0004"/><stop offset=".55" stop-color="#050306"/><stop offset="1" stop-color="#000"/></radialGradient>
<radialGradient id="redg"><stop offset="0" stop-color="#fff0d8"/><stop offset=".25" stop-color="#ff3a22"/><stop offset="1" stop-color="#ff1a10" stop-opacity="0"/></radialGradient></defs>'''
def _size(d):
    n=[float(x) for x in re.findall(r"-?\d+\.?\d*",d)]
    if len(n)<6: return 0
    if re.search(r"[a-y]",d.replace("e","")): return 20
    xs,ys=n[0::2],n[1::2]; return min(max(xs)-min(xs),max(ys)-min(ys))
def _fl(s): return ' filter="url(#vb)"' if s>150 else ' filter="url(#vm)"' if s>55 else ' filter="url(#vs)"' if s>24 else ""
def p(d,f,w=6,s=K,x=""):
    w=w*.78
    b=f'stroke="{s}" stroke-width="{w}" stroke-linejoin="round" stroke-linecap="round" {x}'
    if f=="none" or w==0 or "style" in x: return f'<path d="{d}" fill="{f}" {b}/>'
    return f'<path d="{d}" fill="{f}"{_fl(_size(d))}/><path d="{d}" fill="none" {b}/>'
def e(cx,cy,rx,ry,f,w=0,x=""):
    b=f'<ellipse cx="{cx}" cy="{cy}" rx="{rx}" ry="{ry}"'
    if f=="none" or w==0: return f'{b} fill="{f}" stroke="{K}" stroke-width="{w}" {x}/>'
    return f'{b} fill="{f}"{_fl(2*min(rx,ry))}/>{b} fill="none" stroke="{K}" stroke-width="{w}" {x}/>'
def limb(d,w,c): return p(d,"none",(w+9)/.78)+f'<path d="{d}" fill="none" stroke="{c}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round"{_fl(w)}/>'
def fingers(x,y,d,c,L=60,n=4):
    return ''.join(limb(f"M {x+i*13*d} {y} q {d*(6+i*5)} {L*.55} {d*(i*9-8)} {L+(10 if i in (1,2) else 0)}",11,c) for i in range(n))
def soft(d,c,o,b=9): return f'<path d="{d}" fill="{c}" opacity="{o}" filter="url(#bl{b})"/>'
def clip(i,d,g): return f'<clipPath id="{i}"><path d="{d}"/></clipPath><g clip-path="url(#{i})">{g}</g>'
def line(d,w=4,c=K,o=1): return f'<path d="{d}" fill="none" stroke="{c}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round" opacity="{o}"/>'
def _curve(P,n=9):  # smooth centreline through the points (Catmull-Rom)
    Q=[(2*P[0][0]-P[1][0],2*P[0][1]-P[1][1])]+list(P)+[(2*P[-1][0]-P[-2][0],2*P[-1][1]-P[-2][1])]; o=[]
    for i in range(1,len(Q)-2):
        for j in range(n+(i==len(Q)-3)):
            t=j/n; o.append(tuple(.5*(2*Q[i][k]+(Q[i+1][k]-Q[i-1][k])*t+(2*Q[i-1][k]-5*Q[i][k]+4*Q[i+1][k]-Q[i+2][k])*t*t+(3*Q[i][k]-Q[i-1][k]-3*Q[i+1][k]+Q[i+2][k])*t**3) for k in (0,1)))
    return o
def finger(P,w0,w1,c,nail=None,claw=0,lw=4,joints=(.38,.7),crease=.5):
    """one finger along the points P: knuckle bulges, creases, rounded tip, nail (claw = how far the nail sticks out)"""
    C=_curve(P); n=len(C)-1; L=[];R=[];N=[]
    for i,(x,y) in enumerate(C):
        u=i/n; x0,y0=C[max(0,i-1)]; x1,y1=C[min(n,i+1)]; d=math.hypot(x1-x0,y1-y0) or 1; tx,ty=(x1-x0)/d,(y1-y0)/d
        w=(w0+(w1-w0)*u)/2*(1+sum(.11*math.exp(-((u-j)/.07)**2) for j in joints)-(.05 if .45<u<.6 else 0)); N.append((x,y,tx,ty,w)); L.append((x-ty*w,y+tx*w)); R.append((x+ty*w,y-tx*w))
    x,y,tx,ty,w=N[-1]; a0=math.atan2(tx,-ty); tip=[(x+w*(math.cos(q)*-ty+math.sin(q)*tx*1.15),y+w*(math.cos(q)*tx+math.sin(q)*ty*1.15)) for q in [k*math.pi/6 for k in range(1,6)]]
    s=p("M "+" L ".join(f"{X:.1f} {Y:.1f}" for X,Y in L+tip+R[::-1]),c,lw)
    for j in joints:
        X,Y,tx,ty,w=N[int(j*n)]
        for o in (-w*.16,w*.2): s+=line(f"M {X-ty*w*.6+tx*o:.1f} {Y+tx*w*.6+ty*o:.1f} Q {X+tx*(o+w*.22):.1f} {Y+ty*(o+w*.22):.1f} {X+ty*w*.6+tx*o:.1f} {Y-tx*w*.6+ty*o:.1f}",max(1.5,w0*.07),K,crease)
    if nail:
        q=lambda a,b:f"{x+tx*a*w-ty*b*w:.1f} {y+ty*a*w+tx*b*w:.1f}"
        s+=f'<path d="M {q(-1.1,-.62)} C {q(-1.5,-.3)} {q(-1.5,.3)} {q(-1.1,.62)} L {q(.75,.6)} Q {q(1.15+claw*1.6,.22)} {q(1.2+claw*2.1,0)} Q {q(1.15+claw*1.6,-.22)} {q(.75,-.6)} Z" fill="{nail}" stroke="{K}" stroke-width="{max(1.6,lw*.6)}" stroke-linejoin="round"/>'+line(f"M {q(-.9,-.25)} L {q(.7,-.22)}",max(1.2,w*.12),"#fff",.35)
    return s
def hand(x,y,rot,c,flip=1,spread=0,back=False):  # wrist at x,y; fingers point along rot (0 = down); thumb on the +x side
    g=''; sp=spread
    for i,(bx,by,a,L) in enumerate(((-21,47,-16,37),(-7.5,53,-5,49),(6.5,54,5,54),(20,50,15,46))):
        a=math.radians(a*(.35+sp*1.15)); L*=(.86+.14*min(1,sp*1.4)); dx,dy=math.sin(a),math.cos(a); cv=(1-min(1,sp*1.3))*7
        g+=finger([(bx,by-10),(bx+dx*L*.4,by+dy*L*.4),(bx+dx*L*.75+cv*.4,by+dy*L*.75),(bx+dx*L+cv,by+dy*L)],15,11.5,c,None,0,3.5,(.42,.72),.38)
    g+=finger([(17,16),(33+sp*5,28),(40+sp*12,46-sp*6),(40+sp*19,64-sp*16)],18,12.5,c,None,0,3.5,(.55,),.38)
    P="M -19 -8 C -24 10 -31 26 -29 50 Q -14 60 0 60 Q 16 60 28 52 C 30 38 28 26 24 14 L 18 -8 Z"
    g+=p(P,c,3.5)+(line("M -20 38 q 2 10 0 16 M -7 42 q 2 9 0 14 M 7 42 q 0 8 0 14 M 19 40 q 0 8 0 13",2,K,.3) if back else "")+("" if back else soft("M -24 46 Q 0 56 26 48 L 26 58 L -26 58 Z",c,1,4)+line("M 18 20 C 6 28 4 44 9 54 M -24 36 Q -6 28 14 34 M -22 47 Q -4 40 20 44",2.2,K,.28))
    return f'<g transform="translate({x} {y}) rotate({rot}) scale({flip*1.12} 1.12)">{g}</g>'

def eye(x,y,mode,iris,lash,look=0,m=1):  # m=1 left on screen, -1 right (outer corner outward)
    H={"shock":27,"calm":17,"look":17,"up":17,"half":12}.get(mode,17); W=31
    if mode=="blink": return line(f"M {x-W} {y+4} Q {x} {y+16} {x+W} {y+4}",8,lash)+line(f"M {x-W+4} {y-12} Q {x} {y-18} {x+W-4} {y-12}",3,K,.35)
    sh=f"M {x-W} {y+3} C {x-W*.55} {y-H*1.25} {x+W*.55} {y-H*1.25} {x+W} {y+3} C {x+W*.5} {y+H*.95} {x-W*.5} {y+H*.95} {x-W} {y+3} Z"
    i=f"c{int(x)}{int(y)}"; r=11 if mode=="shock" else 14.5
    s=f'<clipPath id="{i}"><path d="{sh}"/></clipPath><path d="{sh}" fill="#f3ede3"/><g clip-path="url(#{i})">'
    if mode=="shock": s+=''.join(line(f"M {x+k*W} {y+q} q {-k*9} {q*.3} {-k*15} {-q*.2}",1.6,"#c2473f",.7) for k in (-1,1) for q in (-6,2,8))
    s+=e(x+look,y,r+2.5,r+2.5,"#12100f")+e(x+look,y,r,r,iris)+f'<ellipse cx="{x+look}" cy="{y+5}" rx="{r*.75}" ry="{r*.5}" fill="#fff" opacity=".22"/>'+e(x+look,y,r*.42,r*.42,"#050507")
    s+=f'<path d="M {x-W} {y-H*1.3} h {2*W} v {H*.75} q {-W} {-H*.35} {-2*W} 0 z" fill="#2b2140" opacity=".42" filter="url(#bl4)"/></g>'
    s+=e(x+look-5,y-6,4.2,4.2,"#fff")+e(x+look+5,y+5,1.8,1.8,"#fff",0,'opacity=".8"')
    s+=line(f"M {x-W} {y+3} C {x-W*.5} {y+H*.95} {x+W*.5} {y+H*.95} {x+W} {y+3}",2.5,K,.75)
    o=-m*W; s+=f'<path d="M {x-W-3} {y+4} C {x-W*.55} {y-H*1.45} {x+W*.55} {y-H*1.45} {x+W+3} {y+4} C {x+W*.5} {y-H*.98} {x-W*.5} {y-H*.98} {x-W-3} {y+4} Z" fill="{lash}" stroke="{lash}" stroke-width="3" stroke-linejoin="round"/>'+line(f"M {x+o} {y+1} l {-m*8} -7 M {x+o*.8} {y-7} l {-m*7} -8",4,lash)
    s+=line(f"M {x-W+5} {y-H-9} Q {x} {y-H-19} {x+W-5} {y-H-8}",3,K,.4)+line(f"M {x-W+8} {y+H+8} Q {x} {y+H+16} {x+W-8} {y+H+7}",3,K,.28)
    return s

def head(mode,c):
    sk,sd=c["skin"],c["shade"]; cx,cy=350,150; S=mode in("shock","scream","shockL"); drop=18 if S else 0
    # neck, ears, face with a painted shadow side
    s=p("M 312 250 L 306 338 Q 350 372 396 338 L 390 250 Z",sd)+soft(f"M 312 280 Q 350 330 392 280 L 392 318 Q 350 350 310 318 Z","#1a0c22",.55)
    for d in (-1,1): s+=p(f"M {cx+d*92} 128 C {cx+d*124} 108 {cx+d*126} 172 {cx+d*96} 196 Z",sk,5)+line(f"M {cx+d*100} 140 q {d*14} 6 {d*2} 34",3,sd)
    F=f"M {cx-97} 110 C {cx-98} -20 {cx+98} -20 {cx+97} 110 C {cx+98} 178 {cx+80} {232+drop} {cx+34} {276+drop} Q {cx} {294+drop} {cx-34} {276+drop} C {cx-80} {232+drop} {cx-98} 178 {cx-97} 110 Z"
    s+=f'<path d="{F}" fill="{sk}" filter="url(#vf)"/>'+line(F,6)+f'<clipPath id="fc"><path d="{F}"/></clipPath><g clip-path="url(#fc)">'
    s+=soft(f"M {cx+48} 0 C {cx+66} 120 {cx+48} 220 {cx+8} 310 L 480 320 L 480 0 Z",sd,.85)+soft(f"M {cx-100} 60 Q {cx} 118 {cx+100} 60 L {cx+100} -30 L {cx-100} -30 Z","#1c0f22",.55)
    s+=soft(f"M {cx-84} 188 q 30 -18 52 6 q -20 28 -52 -6 Z M {cx+38} 194 q 24 -24 50 -6 q -20 30 -50 6 Z","#c4483c",.35)
    for x in (308,392): s+=soft(f"M {x-34} 138 Q {x} 104 {x+34} 138 Q {x} 186 {x-34} 138 Z",sd,.8,4)
    s+='</g>'
    lk={"look":-9,"side":9,"shockL":-13}.get(mode,0); em="shock" if S else mode
    s+=eye(308,143,em,c["iris"],K,lk,1)+eye(392,143,em,c["iris"],K,lk,-1)
    up=-20 if S else 0
    for x,m in ((308,1),(392,-1)):
        ix,ox=x+m*30,x-m*38; iy=104+up-(8 if mode!="calm" else 4) if S or mode!="calm" else 104; oy=112+up*.6
        s+=f'<path d="M {ox} {oy} Q {x-m*8} {iy-20} {ix} {iy-2} L {ix} {iy+9} Q {x-m*8} {iy-7} {ox} {oy} Z" fill="{c["hair"]}" stroke="{c["hair"]}" stroke-width="4" stroke-linejoin="round"/>'
    if S: s+=line(f"M {cx-12} 92 q 4 10 0 18 M {cx+10} 92 q -4 10 0 18 M {cx-40} 72 q 40 -10 80 0",3,K,.4)
    # nose: bridge shadow, tip, nostrils, highlight
    s+=soft(f"M {cx+4} 130 L {cx+22} 200 L {cx+2} 208 Z",sd,1,4)+line(f"M {cx-15} 203 Q {cx-11} 212 {cx-3} 208 Q {cx+3} 213 {cx+9} 208 Q {cx+18} 211 {cx+19} 200",4)+line(f"M {cx+13} 170 Q {cx+19} 188 {cx+20} 196",3,K,.5)+e(cx-1,194,5,7,"#fff",0,'opacity=".28" filter="url(#bl4)"')
    if S:
        M=f"M {cx-30} 240 C {cx-26} 222 {cx+30} 222 {cx+34} 240 C {cx+40} 268 {cx+22} 288 {cx+2} 288 C {cx-20} 288 {cx-36} 268 {cx-30} 240 Z"
        s+=f'<clipPath id="mc"><path d="{M}"/></clipPath><path d="{M}" fill="#25060d"/><g clip-path="url(#mc)">'+e(cx+4,288,24,18,"#a8404a")+f'<path d="M {cx-30} 224 h 64 v 15 q -32 9 -64 0 z" fill="#efe8da"/>'+line(f"M {cx-12} 226 v 14 M {cx+2} 226 v 15 M {cx+16} 226 v 14",1.5,K,.4)+'</g>'+line(M,5)
        s+=line(f"M {cx-50} 226 q -8 20 0 38 M {cx+54} 226 q 8 20 0 38",2.5,K,.2)
        s+=''.join(f'<path d="M {x} {y} q -8 14 0 19 q 9 -4 0 -19 z" fill="#d5f0ff" stroke="{K}" stroke-width="2.5"/>' for x,y in ((268,96),(436,120),(428,206)))
    else:
        s+=f'<path d="M {cx-27} 242 Q {cx-8} 231 {cx+1} 236 Q {cx+12} 231 {cx+30} 241 Q {cx+4} 262 {cx-27} 242 Z" fill="{c["lip"]}"/>'+line(f"M {cx-32} 243 Q {cx-10} 240 {cx+1} 244 Q {cx+14} 240 {cx+34} 241",4)+line(f"M {cx-14} 264 q 16 6 32 0",3,K,.35)
    return s

def hair(c,style):
    h,hl,cx=c["hair"],c["hairlight"],350
    if style=="bob":
        back=p("M 238 130 C 210 -40 330 -66 372 -50 C 490 -46 490 60 466 140 C 474 200 474 236 456 262 C 440 262 430 244 430 210 L 270 210 C 268 246 258 262 242 260 C 226 226 228 190 238 130 Z",h)
        fr="M 240 158 C 214 6 296 -52 368 -46 C 470 -40 492 60 462 158 C 460 124 450 104 436 84 C 428 98 418 104 406 106 C 410 92 408 82 402 72 C 384 96 352 106 322 108 C 332 98 336 90 338 80 C 312 104 280 110 262 112 C 252 126 246 142 240 158 Z"
    else:
        back=p("M 246 120 C 226 -30 330 -52 366 -46 C 478 -44 474 60 456 124 L 446 170 L 256 170 Z",h)
        fr="M 246 140 C 226 40 262 -34 318 -40 C 326 -56 352 -58 366 -48 C 386 -58 408 -48 414 -38 C 470 -20 476 60 456 140 C 452 112 448 96 438 80 C 430 84 420 84 412 78 C 408 88 396 92 384 90 C 388 80 386 72 382 66 C 366 84 344 90 326 88 C 332 78 332 70 330 64 C 308 84 288 88 268 90 C 256 106 250 122 246 140 Z"
    front=p(fr,h)+f'<clipPath id="hc"><path d="{fr}"/></clipPath><g clip-path="url(#hc)">'
    front+=soft("M 262 36 Q 340 -22 440 30 Q 440 46 430 48 Q 344 4 268 60 Z",hl,.75,4)
    front+=''.join(line(f"M {356+i*5} -44 Q {300+i*24-(20 if i<4 else -14)} {0+abs(i-4)*3} {256+i*25} {104-abs(i-4)*4}",3,K if i%2 else hl,.45) for i in range(9))+'</g>'
    return back,front

def _hs(g): return f'<g transform="translate(350 356) scale(.84) translate(-350 -356)">{g}</g>'  # head at about 1/5 of the height
def hero(mode,c,style="bob",pose=None,extra="",under_svg=""):
    """mode: calm blink look up shock scream; pose: down (default) / hands (raised by the chest) / bang (palms out) / face (hands on cheeks) / point"""
    pose=pose or ("hands" if mode in("shock",) else "face" if mode=="scream" else "down"); J,JS,JL=c["coat"],c["coatS"],c["coatL"]; sk=c["hand"]
    bk,fr=hair(c,style); d=_hs(bk)
    d+=under_svg
    # jeans and trainers
    d+=p("M 268 742 C 256 900 250 1020 248 1130 L 334 1136 C 338 1020 344 930 352 850 C 360 930 366 1020 370 1136 L 456 1130 C 454 1020 446 900 434 742 Z",c["legs"])
    d+=line("M 278 930 q 26 12 52 2 M 274 950 q 20 10 40 4 M 376 934 q 24 10 50 -4 M 384 954 q 20 8 36 0 M 258 1094 q 34 14 74 4 M 374 1100 q 40 10 76 -6 M 352 850 V 790",4,K,.5)+line("M 290 800 Q 282 960 276 1080 M 424 800 Q 428 960 432 1080",3,"#fff",.12)
    for x,m in ((290,-1),(412,1)): d+=p(f"M {x-m*38} 1126 L {x-m*42} 1182 L {x+m*66} 1182 C {x+m*68} 1156 {x+m*44} 1148 {x+m*34} 1126 Z",c["shoe"],6)+p(f"M {x-m*44} 1174 H {x+m*68} V 1194 H {x-m*44} Z","#ece7dc",5)+line(f"M {x+m*6} 1140 l {m*20} 8 M {x+m*12} 1152 l {m*20} 6",4,"#f4efe4")
    def sleeve(path,w=66): return limb(path,w,J)
    hands=""; arms=""
    if pose=="down":
        arms=sleeve("M 214 420 C 176 520 176 600 190 690")+sleeve("M 488 420 C 528 520 528 600 514 690")
        hands=hand(192,712,4,sk,1,.12,True)+hand(512,712,-4,sk,-1,.12,True); cuffs=[("M 156 686 L 226 676 L 228 712 L 162 722 Z"),("M 478 676 L 548 686 L 542 722 L 476 712 Z")]
        fold="M 170 560 q 24 14 46 2 M 172 584 q 20 10 38 2 M 488 562 q 24 12 46 -2 M 494 586 q 20 8 36 -2"
    elif pose=="none": cuffs=[]; fold="M 0 0"  # no arms: the video draws its own
    elif pose=="grabbed":  # screen-left arm pinned down, the other hand up by the chest
        arms=sleeve("M 488 420 C 552 540 552 600 514 610 C 488 600 476 540 462 470")
        d+=sleeve("M 214 420 C 176 520 176 600 190 690")+hand(192,712,4,sk,1,.45,True)+p("M 156 686 L 226 676 L 228 712 L 162 722 Z",JS,5)
        hands=hand(458,452,174,sk,-1,.7); cuffs=["M 428 484 L 496 470 L 502 498 L 432 512 Z"]; fold="M 498 594 q 30 -20 52 -2"
    elif pose=="hands":
        arms=sleeve("M 214 420 C 150 540 150 600 188 610 C 214 600 226 540 240 470")+sleeve("M 488 420 C 552 540 552 600 514 610 C 488 600 476 540 462 470")
        hands=hand(244,452,186,sk,1,.7)+hand(458,452,174,sk,-1,.7); cuffs=["M 206 470 L 274 484 L 270 512 L 200 498 Z","M 428 484 L 496 470 L 502 498 L 432 512 Z"]
        fold="M 152 590 q 30 -16 52 4 M 498 594 q 30 -20 52 -2"
    elif pose=="face":
        arms=sleeve("M 214 420 C 120 500 110 560 150 550 C 190 520 214 400 234 300")+sleeve("M 488 420 C 582 500 592 560 552 550 C 512 520 488 400 468 300")
        hands=hand(236,284,176,sk,1,.25)+hand(466,284,184,sk,-1,.25); cuffs=["M 196 296 L 268 312 L 260 342 L 190 326 Z","M 434 312 L 506 296 L 512 326 L 442 342 Z"]
        fold="M 124 530 q 26 -20 46 0 M 532 532 q 24 -20 46 -2"
    else:  # bang / up
        l=pose=="bang"
        arms=(sleeve("M 214 420 C 110 480 96 400 128 260") if l else sleeve("M 214 420 C 176 520 176 600 190 690"))+(sleeve("M 488 420 C 592 480 606 400 574 260"))
        hands=(hand(130,244,184,sk,1,.8) if l else hand(192,712,4,sk,1,.3))+hand(572,244,176,sk,-1,.8)
        cuffs=(["M 92 262 L 164 266 L 160 296 L 90 290 Z"] if l else ["M 156 686 L 226 676 L 228 712 L 162 722 Z"])+["M 538 266 L 610 262 L 612 290 L 542 296 Z"]; fold=("M 104 400 q 22 -18 44 2 " if l else "")+"M 556 402 q 22 -20 44 -2"
    under=pose=="down"; behind=pose not in("down","hands","face","grabbed")
    A=arms+line(fold,4,K,.55)
    body="M 296 322 C 232 336 194 360 186 430 C 192 520 220 560 222 640 L 216 786 Q 350 826 486 786 L 480 640 C 482 560 510 520 516 430 C 508 360 470 336 404 322 Q 350 362 296 322 Z"
    if under or behind: d+=A
    d+=p(body,J)+f'<clipPath id="bc"><path d="{body}"/></clipPath><g clip-path="url(#bc)">'
    d+=soft("M 372 330 C 470 350 440 620 420 830 L 560 830 L 560 330 Z",JS,.9)+soft("M 210 380 q 30 -30 70 -36 l -10 60 q -40 40 -60 80 Z",JL,.6)+soft("M 280 318 Q 350 420 420 318 L 420 372 Q 350 450 280 372 Z","#140b22",.5)
    d+=line("M 236 470 Q 280 500 334 494 M 232 556 Q 270 590 330 580 M 238 690 q 40 26 92 14 M 466 470 Q 430 500 372 494 M 470 556 Q 430 590 374 582 M 462 690 q -40 26 -86 14",5,K,.34)+line("M 218 744 Q 350 784 484 744",4,K,.6)+line("M 218 752 Q 350 792 484 752",2.5,JL,.5)+'</g>'
    d+=line("M 351 372 V 806",9)+line("M 351 376 V 802",3,"#c9ccd2")+e(351,404,6,9,"#d6d9de",3)
    for m,x in ((1,250),(-1,452)): d+=line(f"M {x} 640 l {m*52} 34",9)+line(f"M {x} 640 l {m*52} 34",3,JL,.7)
    # hood / collar
    d+=p("M 296 318 C 250 316 236 344 246 372 C 280 366 320 392 346 424 C 344 380 326 344 296 318 Z",JL if c.get("fur") else J)+p("M 404 318 C 450 316 464 344 454 372 C 420 366 380 392 356 424 C 358 380 374 344 404 318 Z",JS)
    d+=extra
    if not under and not behind and pose!="face": d+=A
    if pose=="face": d+=A
    for q in cuffs: pass
    H=_hs(head(mode,c)+fr)
    C=''.join(p(q,JS,5) for q in cuffs)
    return d+(hands+C+H if under else H+hands+C)

def pits(xs,y,r,skinShade):  # sunken eye pits with a glowing pinprick, veins and heavy creases
    s=""
    for x in xs:
        s+=f'<ellipse cx="{x}" cy="{y}" rx="{r*1.35}" ry="{r*1.45}" fill="{skinShade}" opacity=".8" filter="url(#bl9)"/>'+f'<path d="M {x-r} {y-4} C {x-r*.9} {y-r*1.2} {x+r*.9} {y-r*1.2} {x+r} {y-2} C {x+r*.8} {y+r*1.3} {x-r*.8} {y+r*1.3} {x-r} {y-4} Z" fill="url(#pit)" stroke="{K}" stroke-width="5"/>'
        s+=''.join(line(f"M {x+math.cos(a)*r*1.05:.0f} {y+math.sin(a)*r*1.15:.0f} q {math.cos(a)*r*.3:.0f} {math.sin(a)*r*.2+6:.0f} {math.cos(a+.3)*r*.62:.0f} {math.sin(a+.3)*r*.62:.0f}",2.5,K,.5) for a in [k*.7+.2 for k in range(9)])
        s+=e(x,y+4,r*.42,r*.42,"url(#redg)")+e(x,y+4,4,4,"#ffd9c0")
    return s
def teeth(cx,top,bot,w,n=12):  # wide wet grin: gums, crooked stained teeth, spit
    M=f"M {cx-w} {top-10} Q {cx} {top+36} {cx+w} {top-14} Q {cx+w*.5} {bot+34} {cx} {bot+36} Q {cx-w*.5} {bot+34} {cx-w} {top-10} Z"; i=f"t{int(cx)}{int(top)}"
    s=f'<clipPath id="{i}"><path d="{M}"/></clipPath><path d="{M}" fill="#120207"/><g clip-path="url(#{i})">'+line(f"M {cx-w} {top-6} Q {cx} {top+42} {cx+w} {top-10}",20,"#5a1420")+line(f"M {cx-w*.8} {bot+16} Q {cx} {bot+44} {cx+w*.8} {bot+16}",18,"#4c101b")
    st=2*w/n
    for k in range(n):
        x=cx-w+st*(k+.5); u=1-((x-cx)/w)**2; j=((k*37)%11)/11; h=(bot-top)*.5*(.55+.45*u)*(.8+.4*j); y=top+18*u-2
        s+=f'<path d="M {x-st*.46} {y-6} Q {x-st*.4} {y+h*.6} {x+j*4-2} {y+h} Q {x+st*.42} {y+h*.5} {x+st*.46} {y-6} Z" fill="{["#d9d2ae","#c9bd90","#e2dcc0"][k%3]}" stroke="{K}" stroke-width="2.5"/>'+line(f"M {x-st*.2} {y} v {h*.45}",2,"#7d6a3a",.5)
        y2=top+(bot+34-top)*(.42+.58*u); h2=h*.75; s+=f'<path d="M {x-st*.42} {y2+8} Q {x-st*.3} {y2-h2*.5} {x+2-j*4} {y2-h2} Q {x+st*.4} {y2-h2*.4} {x+st*.42} {y2+8} Z" fill="{["#c9bd90","#d9d2ae"][k%2]}" stroke="{K}" stroke-width="2.5"/>'
    s+=line(f"M {cx-w*.4} {top+20} q 3 {(bot-top)*.5} -2 {(bot-top)*.8} M {cx+w*.3} {top+16} q -3 {(bot-top)*.5} 1 {(bot-top)*.8}",2,"#dfe8ea",.6)+'</g>'
    return s+line(M,7)+line(f"M {cx-w-4} {top-12} q -16 -10 -18 -26 M {cx+w+4} {top-16} q 16 -10 18 -26 M {cx-w-12} {top+6} q -20 4 -28 -10 M {cx+w+12} {top+2} q 20 4 28 -10",4,K,.6)
def save(folder,SPEC,scale=1.5):  # SPEC: name -> (w,h,y0,svg)
    with sync_playwright() as pw:
        b=pw.chromium.launch(executable_path="/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell"); g=b.new_page(device_scale_factor=scale)
        for n,(w,h,y,body) in SPEC.items():
            H=h if y>=-60 else h-y; g.set_viewport_size({"width":w,"height":H}); g.set_content(f'<body style="margin:0;overflow:hidden"><svg style="display:block" width="{w}" height="{H}" viewBox="0 {y} {w} {h-y}" preserveAspectRatio="none">{DEFS}{body}</svg></body>')
            g.screenshot(path=f"public/{folder}/{n}.png", omit_background=True)
        b.close()
