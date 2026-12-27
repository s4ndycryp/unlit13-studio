"""Extra drawings for the Door 26 remake -> public/advent1/*.png. Everything else: advent1/poses.py"""
src=open("advent1/poses.py").read().split("\nif __name__")[0]
src=src.replace('if mode=="thing":','if mode in("thing","by"):').replace('pic in("room","you","thing","face")','pic in("room","you","thing","face","by")')
exec(src)
def slam():  # your hand pushing the little door shut, 900x1200
    return limb("M 760 1300 C 740 1000 660 820 560 640",150,"#e0a030")+line("M 640 900 q 60 -20 100 10 M 690 1010 q 50 -10 80 10",5,K,.5)+f'<g transform="translate(590 700) rotate(150) scale(3.4)">{hand(0,0,0,SK,1,.55,True)}</g>'
if __name__=="__main__":
    save("advent1",{**{f"b{n}_{a}":(1000,1760,-380,door(n,pc,a)) for n,pc in ((27,"by"),(28,"thing")) for a in (0,1,2)},"g28_2":(1000,1760,-380,door(28,"you",2)),"slam":(900,1200,0,slam())},1.4)
    from PIL import Image
    n=["b27_1","b27_2","b28_2","g28_2","slam"]; W=Image.new("RGB",(5*330,600),"#4a5a78")
    for i,k in enumerate(n): im=Image.open(f"public/advent1/{k}.png"); im.thumbnail((322,590)); W.paste(im,(i*330,0),im.convert("RGBA"))
    W.save("out/advent2/cards.jpg",quality=88)
