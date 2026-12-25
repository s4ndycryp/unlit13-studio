# new TikTok's profile picture: our raincoat villain, one bold background colour, readable at 48 px
from PIL import Image, ImageDraw, ImageFilter, ImageChops, ImageEnhance
N=1080
def make(card, mid, edge, eyes, rim, void):
    g=Image.new("L",(N,N),0);ImageDraw.Draw(g).ellipse((90,60,990,960),fill=255);g=g.filter(ImageFilter.GaussianBlur(170))
    bg=Image.composite(Image.new("RGB",(N,N),mid),Image.new("RGB",(N,N),edge),g).convert("RGBA")
    m=Image.open(f"public/rain1/{card}.png").convert("RGBA");s=1.62;m=m.resize((int(980*s),int(2100*s)),Image.LANCZOS)
    x,y=int(540-490*s),62;a=Image.new("L",(N,N),0);a.paste(m.getchannel("A"),(x,y))
    halo=a.filter(ImageFilter.MaxFilter(15)).filter(ImageFilter.GaussianBlur(22));bg.paste(rim,(0,0),halo.point(lambda v:int(v*.75)))
    c=Image.new("RGBA",(N,N),(0,0,0,0));c.paste(m,(x,y));r=ImageEnhance.Color(c.convert("RGB")).enhance(1.25);r=ImageEnhance.Contrast(r).enhance(1.12)
    bg.paste(r,(0,0),a);out=bg.convert("RGB")
    if void:   # big glowing eyes in the dark hood
        gl=Image.new("RGB",(N,N),(0,0,0));d=ImageDraw.Draw(gl)
        for ex in (445,635): d.ellipse((ex-46,void-46,ex+46,void+46),fill=eyes)
        out=ImageChops.screen(out,gl.filter(ImageFilter.GaussianBlur(34)));out=ImageChops.screen(out,gl.filter(ImageFilter.GaussianBlur(10)))
        d=ImageDraw.Draw(out)
        for ex in (445,635): d.ellipse((ex-27,void-27,ex+27,void+27),fill=(255,250,235))
    else:
        gl=Image.new("RGB",(N,N),(0,0,0));d=ImageDraw.Draw(gl);px=c.load()
        p=[(i,j) for j in range(0,N,3) for i in range(0,N,3) if px[i,j][0]>200 and px[i,j][1]<80 and px[i,j][3]>200]
        for t in (0,1):
            q=[k for k in p if (k[0]>540)==bool(t)];ex,ey=sum(k[0] for k in q)/len(q),sum(k[1] for k in q)/len(q);d.ellipse((ex-46,ey-46,ex+46,ey+46),fill=eyes)
        out=ImageChops.screen(out,gl.filter(ImageFilter.GaussianBlur(24)))
    return out
V={"a":make("m_far",(196,22,30),(58,4,12),(255,170,40),(20,0,4),600),"b":make("m_near",(20,170,176),(4,52,66),(255,40,20),(0,18,26),0),"c":make("m_near",(196,22,30),(58,4,12),(255,60,20),(20,0,4),0)}
P=Image.new("RGB",(1500,560),(18,18,18))
for k,(n,i) in enumerate(V.items()):
    i.save(f"out/avatar_{n}.png")
    for z,X,Y in ((340,20,20),(96,60,400),(48,220,424)):
        q=i.resize((z,z),Image.LANCZOS);mk=Image.new("L",(z,z),0);ImageDraw.Draw(mk).ellipse((0,0,z-1,z-1),fill=255);P.paste(q,(k*490+X,Y),mk)
P.save("out/avatar_preview.png")
