"""You in the hall mirror (right, then wrong), the shape at the top of the stairs, a hand through the glass -> public/ups1/*.png, painted kit."""
exec(open("baby1/poses.py").read().split("\nif __name__")[0])
ME=dict(skin="#d3a184",shade="#8f5f52",hair="#2a2024",hairlight="#5f4a58",iris="#5f7f4a",lip="#a35a52",coat="#d99a2e",coatS="#9a6114",coatL="#f3c767",hand="#d3a184",legs="#e8edf2",shoe="#4a3a5a",fur=False)
_head=head
def head(mode,c):  # the same face every time; only the mouth tells which one is real
    sk,sd=c["skin"],c["shade"]; cx=350; s=_head("calm",c)
    big=lambda k: ''.join(f'<g transform="translate({x} 143) scale({k}) translate({-x} -143)">{eye(x,143,"shock",c["iris"],K,0,m)}</g>' for x,m in ((308,1),(392,-1)))
    patch=f'<path d="M 296 226 Q 350 212 408 226 L 402 268 Q 350 288 300 268 Z" fill="{sk}" filter="url(#bl4)"/>'
    if mode=="shut": return s+big(.9)+line(f"M 268 84 Q 300 66 334 82 M 366 82 Q 400 66 432 84",5,K,.35)
    if mode=="talk": return s+big(.96)+patch+p("M 318 236 Q 350 226 384 236 Q 382 272 350 276 Q 320 272 318 236 Z","#25060d",6)+f'<path d="M 324 236 Q 350 230 378 236 L 376 246 Q 350 252 326 246 Z" fill="#efe8da"/>'
    if mode=="grin": return s+big(1.06)+patch+teeth(350,222,262,86,15)
    return s+big(1.14)+patch+teeth(350,196,300,92,14)
def me(mode,pose="down"): return hero(mode,ME,"crop",pose)
def shade():  # what your voice looks like from the bottom of the stairs: your shape, no colour, eyes and teeth
    c="#07060d"; s=p("M 296 322 C 200 340 170 420 160 640 C 150 760 170 800 210 780 L 240 1190 H 330 L 350 860 L 372 1190 H 462 L 490 780 C 530 800 550 760 540 640 C 530 420 500 340 404 322 Z",c,0)+p("M 300 270 H 400 L 412 340 H 288 Z",c,0)+e(350,170,112,136,c)+p("M 246 150 C 226 40 262 -30 318 -36 C 380 -60 474 -30 462 140 Z",c,0)
    s+=''.join(line(f"M {262+i*20} {40-abs(i-4)*-8} q {(i-4)*6} -40 {(i-4)*12} -58",12,c) for i in range(9))
    for x in (308,392): s+=e(x,160,40,40,"url(#redg)",0,'opacity=".25"')+e(x,160,21,23,"#f7f3e6")+e(x,162,6,6,"#07060d")
    return s+teeth(350,214,268,80,13)
def reach():  # an open hand coming at you, mustard sleeve, 900x1000
    h=batt().split('<g transform="translate(400 560)')[0]
    return h.replace(PJ,"#d99a2e").replace(PJS,"#a8701e")
if __name__=="__main__":
    save("ups1",{**{f"me_{m}":(700,1200,-60,me(m)) for m in ("shut","talk","grin")},"me_open":(700,1200,-60,me("open","bang")),"shade":(700,1200,-60,shade()),"reach":(900,1000,0,reach())},1.6)
    from PIL import Image
    n=["me_shut","me_talk","me_grin","me_open","shade","reach"]; W=Image.new("RGB",(6*330,560),"#4a5a78")
    for i,k in enumerate(n): im=Image.open(f"public/ups1/{k}.png"); im.thumbnail((320,550)); W.paste(im,(i*330,0),im)
    W.save("out/ups1/cards.png")
