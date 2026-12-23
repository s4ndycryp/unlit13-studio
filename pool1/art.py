from playwright.sync_api import sync_playwright
K="#10131f"
def p(d,f,w=6,s=K,x=""): return f'<path d="{d}" fill="{f}" stroke="{s}" stroke-width="{w}" stroke-linejoin="round" stroke-linecap="round" {x}/>'
def e(cx,cy,rx,ry,f,w=0,x=""): return f'<ellipse cx="{cx}" cy="{cy}" rx="{rx}" ry="{ry}" fill="{f}" stroke="{K}" stroke-width="{w}" {x}/>'
# tiled Victorian baths
bg='<defs><linearGradient id="w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1fb5ac"/><stop offset="1" stop-color="#04222f"/></linearGradient><linearGradient id="a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a1330"/><stop offset="1" stop-color="#1d4a5e"/></linearGradient><radialGradient id="m"><stop offset="0" stop-color="#e8fbff" stop-opacity=".9"/><stop offset="1" stop-color="#8fe0ff" stop-opacity="0"/></radialGradient></defs>'
bg+='<rect width="1080" height="1920" fill="url(#a)"/>'
bg+=''.join(f'<rect x="{x}" y="{y}" width="52" height="34" fill="{"#2c7280" if (x//56+y//38)%7 else "#3d8f98"}" opacity=".8"/>' for x in range(0,1080,56) for y in range(560,1140,38))
for x in (60,400,740): bg+=p(f"M {x} 700 L {x} 330 Q {x+140} 130 {x+280} 330 L {x+280} 700 Z","#132a52",18,"#c9b98a")+p(f"M {x+140} 232 L {x+140} 700 M {x} 470 L {x+280} 470","none",8,"#c9b98a")
bg+=e(540,250,260,260,"url(#m)")+e(540,300,44,44,"#f2fdff")
bg+='<rect y="1140" width="1080" height="780" fill="url(#w)"/>'+p("M 0 1140 H 1080","none",26,"#e9e2c8")
bg+=''.join(p(f"M {(i*197)%1000} {1190+i*31} q 40 -14 80 0 t 80 0","none",6,"#7ff0e0",'opacity=".35"') for i in range(22))
# the swimmer: old man, striped cap, chin at the water, grin too wide
s='<g transform="translate(790 1290)">'
s+=p("M -150 70 C -170 -20 -130 -40 -90 -40 L 90 -40 C 140 -40 170 0 150 70 Z","#9fb4a8")
s+=p("M -112 -130 C -120 -300 120 -300 112 -130 C 118 -20 60 40 0 42 C -60 40 -118 -20 -112 -130 Z","#bccbb4")
s+=p("M 0 -40 C 60 -40 100 -70 112 -130 C 118 -20 60 40 0 42 Z","#8ea595",0)
s+=p("M -122 -168 C -130 -330 130 -330 122 -168 C 60 -205 -60 -205 -122 -168 Z","#efe6d2")+''.join(p(f"M {x} -186 Q {x*.55} -285 0 -290","none",17,"#b8323c") for x in (-90,-30,30,90))
for x in (-48,48): s+=e(x,-128,34,24,"#f6f4e8",5)+e(x,-126,5,5,K)+p(f"M {x-40} -160 q 40 -20 80 0","none",9)+p(f"M {x-30} -96 q 30 12 60 0","none",4,"#5d7468")
s+=p("M 4 -122 q 26 46 -10 52","none",6)+p("M -92 -48 Q 0 40 92 -48 Q 0 -14 -92 -48 Z","#240813",6)+''.join(p(f"M {x} {-37+(abs(x)*-0.12)} l 7 15 l 7 -14","#efe9c9",3) for x in range(-64,60,19))
s+=p("M -150 -5 q 150 -34 300 0 L 300 80 L -300 80 Z","#10606a",0,K,'opacity=".75"')+p("M -250 -2 q 60 -22 110 0 m 270 0 q 60 -22 110 0","none",7,"#b6fff0")+'</g>'
deck=p("M -20 1560 L 640 1560 L 760 1940 L -20 1940 Z","#d8cfb2",10)+''.join(p(f"M -20 {y} L {640+(y-1560)*0.316} {y}","none",4,"#8f876d") for y in (1640,1740,1850))+p("M 150 1560 L 90 1920 M 390 1560 L 420 1920","none",4,"#8f876d")+e(330,1692,190,22,"#000",0,'opacity=".3"')
# Dee: adult proportions, cropped hair, red guard jacket, cel shadow
d='<g transform="translate(330 560)">'
d+=p("M -70 700 L -92 1090 L -20 1095 L 0 790 L 30 1095 L 102 1090 L 72 700 Z","#1c2440")+p("M -104 1085 h 90 v 45 h -120 z M 24 1085 h 90 l 30 45 h -120 z","#e9e9ee")
d+=p("M -60 258 C -150 280 -170 330 -175 420 L -205 640 L -140 655 L -112 470 L -105 720 Q 0 750 108 720 L 112 470 L 190 590 L 300 520 L 270 470 L 196 505 L 165 370 C 150 300 110 275 62 258 Q 0 300 -60 258 Z","#e23a3f")
d+=p("M 20 290 C 90 290 112 300 112 470 L 108 720 Q 60 734 30 736 Z","#a8222f",0)+p("M -105 470 L -112 300 M 112 470 L 120 320","none",5,"#7d1420")+p("M 0 292 V 735","none",5)+p("M 38 390 h 46 v 14 h -46 z m 16 -16 h 14 v 46 h -14 z","#fff",0)
d+=e(-172,668,30,36,"#c98a66",6)+e(292,500,30,30,"#c98a66",6)+p("M 270 545 L 520 250","none",15,"#dfe6ea")+e(532,235,44,34,"none",0,'style="stroke:#dfe6ea;stroke-width:11"')
d+=p("M -36 200 h 72 v 70 q -36 30 -72 0 z","#b87a5a")
d+=p("M -96 60 C -100 -70 100 -70 100 60 C 100 150 60 225 4 232 C -55 225 -96 150 -96 60 Z","#d99a72")+p("M 30 -20 C 90 0 100 40 100 60 C 100 150 60 225 4 232 C 45 180 55 90 30 -20 Z","#b87a5a",0)
d+=p("M -104 92 C -140 -60 -50 -110 20 -100 C 110 -92 135 -10 104 100 C 100 40 82 0 60 -18 C 20 24 -50 34 -80 14 C -92 36 -100 60 -104 92 Z","#2a1c26")+p("M -55 -68 q 60 -30 120 4","none",8,"#6b4458")
for x in (-40,44): d+=p(f"M {x-28} 82 Q {x} 58 {x+28} 82 Q {x} 100 {x-28} 82 Z","#fbf7f0",5)+e(x+9,80,11,12,"#2b5d5a")+e(x+10,80,5,6,K)+p(f"M {x-32} 74 Q {x} 50 {x+32} 72","none",8)+p(f"M {x-32} 48 q 30 -20 62 {-6 if x<0 else 10}","none",9,"#2a1c26")
d+=p("M 8 92 L 18 140 L -4 144","none",5)+p("M -26 182 q 30 -12 58 2 q -28 22 -58 -2 z","#7c2c35",5)+p("M 92 30 C 104 90 92 150 66 190","none",5,"#9ff3ff")+'</g>'
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path="/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell")
    g=b.new_page(viewport={"width":1080,"height":1920}); g.set_content(f'<body style="margin:0"><svg width="1080" height="1920">{bg}{s}{deck}{d}</svg>'); g.screenshot(path="characters.png"); b.close()
