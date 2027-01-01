"""Vertical clip editor for the Modo Rips footage. Run in a work folder holding dl/footage.mp4, a48.wav, sfx/, Montserrat-900.ttf
usage: python3 modo.py <A|B|C|D|E|G> [still times...]   (stills only when times are given)"""
import cv2,numpy as np,sys,subprocess,wave,math,random
from PIL import Image,ImageDraw,ImageFont
W,H,FPS=1080,1920,30; K=10.0   # K: crop centres are written on a 384-wide scale
YEL,WHT,RED,GRN=(255,222,30),(255,255,255),(255,45,75),(60,240,130)
# seg: (in, out, layout, centres[(t,x)], extra)   layouts: full, split, hero
C={
'A':dict(fire=1,head=['“if we hit another one,','what you gonna do?” 😭🔥'],card=87.0,price=1286.08,name='MEGA GENGAR EX',segs=[
  (75.94,78.42,'full',[(75.9,226),(76.78,222),(76.82,132),(77.16,132),(77.25,240),(77.67,298),(78.1,305),(78.45,230)],{}),
  (78.90,84.05,'split',[(78.9,240),(84,250)],{'stop':83.0,'cut':(79.5,80.4),'broll':(80.0,82.75,1.6,[(1.6,170),(2.6,200),(4.4,250)])}),
  (84.05,85.75,'hero',[(84,235),(85.2,228),(85.7,200)],{}),
  (86.35,88.02,'full',[(86.35,248),(86.83,204),(87.25,192),(87.67,232),(88,240)],{'badge':1}),
  (93.72,94.95,'full',[(93.7,205),(95,209)],{'badge':1}),
  (91.55,92.72,'full',[(91.5,270),(92,287),(92.7,290)],{'badge':1})],
 say=[(75.94,'BURN',YEL),(76.28,'DOWN',YEL),(76.52,'THE CITY!!',RED),(77.12,"NO! WE'RE NOT"),(77.8,'BURNING'),(78.1,'THE CITY!!'),(94.0,'GET IT!!',YEL),(91.62,'YEAHHH!!',YEL)],
 tag=[]),
'B':dict(head=["said they'd LOSE THEIR MIND",'over a Pikachu... then THIS 😭'],card=117.3,price=1299.20,name='MEW EX',segs=[
  (104.36,106.80,'full',[(104.36,160),(104.83,150),(105.25,156),(105.67,168),(106.08,186),(106.5,203),(106.8,205)],{}),
  (106.84,114.62,'split',[(106.84,236),(108.6,245),(109.4,262),(114.6,240)],{'stop':113.45,'broll':(109.9,113.3,102.6,[(102.6,190),(102.8,202),(103,190),(103.2,168),(104.3,166)],.5,1700),'cut':(107.5,109.9)}),
  (114.70,116.25,'hero',[(114.7,182),(115.25,228),(115.7,186),(116.25,183)],{}),
  (116.25,118.18,'full',[(116.25,184),(116.5,205),(116.75,176),(117,186),(117.25,220),(117.5,190),(117.75,176),(118.1,215)],{'badge':1}),
  (118.55,122.35,'full',[(118.5,222),(119,210),(119.75,203),(120.5,206),(121,190),(121.3,203),(122.3,192)],{'badge':1})],
 say=[(104.38,'IF IT\'S A'),(105.06,'PIKACHU',YEL),(105.86,"I'MA LOSE"),(106.36,'MY MIND!!',RED),(115.95,'THIS IS'),(116.35,'WHAT I'),(116.75,'WANTED!!',YEL),(118.85,'I LOVE'),(119.4,'THIS'),(119.8,'GAME!!',YEL)],
 tag=[(120.4,122.35,'NOT THE POPCORN')]),
# C, D, E (V4): no cold open. Frame one = wheel already spinning on top + a talking face below + a headline in a friend's voice
# bot: (out start, out end, source, centres, width, centre y) = face and voice in the lower half while the wheel runs on
'C':dict(v4=1,head=["“i don't know what",'i\'m doing here” 😭😭'],card=38.0,price=2337.40,name='HAUNTER  GEM MINT 10',segs=[
  (27.20,34.40,'split',[(27.2,240),(35,235)],{'stop':33.7,'cut':(29.68,33.18),'bot':[(0,.9,134.74,[(134.74,258),(134.9,238),(135,228),(135.4,200)],2150,1080,{'sp':.78,'a':134.42}),(.9,1.78,135.32,[(135.3,205),(135.4,200),(135.8,175),(136.2,150)],2300,1080),(1.78,2.48,136.2,[(136.2,306),(136.45,304)],1750,1080,{'sp':.36})],'broll':(33.18,33.66,151.7,[(151.7,122),(152,106),(152.5,110)],.5,1700)}),
  (35.25,36.45,'hero',[(35.2,240),(36.8,180)],{}),
  (39.68,40.12,'full',[(39.57,248),(39.73,190),(39.9,201),(40.07,211)],{'badge':1}),
  (37.85,38.60,'full',[(37.8,186),(37.95,195),(38.7,205)],{'badge':1}),
  (130.85,131.75,'full',[(130.5,222),(131,226),(131.7,215)],{'badge':1})],
 say=[(134.44,'I LOVE'),(134.8,'THE USA',YEL),(135.34,"AND I DON'T"),(135.95,'KNOW WHAT'),(136.24,"I'M DOING"),(136.6,'HERE!!',YEL)],tag=[(33.2,33.66,'wait...')]),
'D':dict(v4=1,head=['POV: you just wanted to open','ONE pack in peace 😭😭'],card=61.0,price=1698.25,name='ALAKAZAM STAR',segs=[
  (50.45,57.95,'split',[(50,250),(57,250),(58.2,275)],{'stop':57.1,'cut':(52.2,56.45),'bot':[(0,.95,48.25,[(48.25,130),(48.4,155),(48.8,160),(49.2,180)],2300,1080),(.95,1.75,49.2,[(49.2,262),(49.6,274),(50,286)],1300,1000)],'broll':(56.45,57.05,49.5,[(49.5,272),(49.95,286)],.48,1000)}),
  (58.70,59.85,'hero',[(58.7,170),(60.1,250)],{}),
  (63.50,64.36,'full',[(63.5,190),(63.8,170),(64,190),(64.36,175)],{'badge':1}),
  (72.20,73.60,'full',[(72.2,163),(72.4,175),(73,174),(73.6,174)],{'badge':1}),
  (49.22,49.95,'full',[(49.2,258),(49.6,274),(50,286)],{'badge':1})],
 say=[(48.27,'SPIN IT!!',YEL),(49.25,'SPIN IT!!',YEL),(72.25,'ALAKAZAM!!',YEL),(72.8,"THAT'S"),(73.08,'MY MAN!!',YEL)],tag=[(56.47,57.05,'wait...')]),
'E':dict(v4=1,head=['me opening packs at 2am','trying not to wake anyone 😭'],card=20.0,price=1271,name='PIKACHU EX',segs=[
  (10.20,17.85,'split',[(10,240),(16.9,240),(17,225),(17.95,240)],{'stop':17.0,'cut':(11.52,16.48),'bot':[(0,1.32,103.0,[(102.7,178),(103.1,185),(103.6,195)],1900,1050,{'q':1,'sp':.5})],'broll':(16.48,16.98,125.2,[(125.2,186),(126,176)],.5,1700)}),
  (18.10,19.20,'hero',[(18.1,240),(19.35,215)],{}),
  (20.45,21.60,'full',[(20.45,207),(20.6,207),(21,215),(21.4,169),(21.6,165)],{'badge':1}),
  (23.10,23.75,'full',[(23.1,200),(23.4,161),(23.75,190)],{'badge':1})],
 say=[(20.5,'OH MY'),(20.95,'GODDD!!',YEL)],tag=[(10.22,11.5,'shhh...'),(16.5,16.98,'wait...')]),
'G':dict(v4=1,head=['every type of person at','a pack opening 😭😭'],card=117.3,price=1299.20,name='MEW EX',segs=[
  (107.00,114.30,'split',[(106.8,236),(108.6,245),(109.4,262),(114.6,240)],{'stop':113.45,'cut':(110.75,113.0),'bot':[(0,.95,120.62,[(120.5,206),(121,190),(121.3,203),(122.3,192)],1900,1080),(.95,1.7,49.2,[(49.2,262),(49.6,274),(50,286)],1300,1000),(1.7,2.65,128.4,[(128.4,165),(128.6,165),(129.1,165)],1900,1080),(2.65,3.75,135.3,[(135.3,205),(135.4,200),(135.8,175),(136.2,150),(136.4,150)],2300,1080)]}),
  (114.70,115.75,'hero',[(114.7,182),(115.25,228),(115.7,186),(116.25,183)],{}),
  (117.35,118.15,'full',[(117.25,220),(117.5,190),(117.75,176),(118.1,215)],{'badge':1}),
  (63.55,64.36,'full',[(63.5,190),(63.8,170),(64,190),(64.36,175)],{'badge':1})],
 say=[],tag=[(107.0,107.93,'here for the popcorn'),(107.95,108.68,'the one locked in'),(108.7,109.63,'the loud one'),(109.65,110.73,'no idea what is going on'),(113.02,114.3,'then the pull hits...')]),
}
name=sys.argv[1];D=C[name];stills=[float(x) for x in sys.argv[2:]]
# ---- timeline: split cuts out of the spin so it stays tight
S=[];t=0
for a,b,l,kf,x in D['segs']:
    parts=[(a,b)]
    if 'cut' in x: parts=[(a,x['cut'][0]),(x['cut'][1],b)]
    for p,q in parts:
        n=round((q-p)*FPS); S.append(dict(a=p,n=n,f0=t,l=l,kf=kf,x=x)); t+=n
N=t
SP=next(q for q in D['segs'] if q[2]=='split'); V4=D.get('v4')
def out(src,layouts=None):
    for b in SP[4].get('bot',[]):
        a0=b[6].get('a',b[2]) if len(b)>6 else b[2]   # captions follow the sound
        if a0-1e-3<=src<a0+b[1]-b[0]: return (b[0]+src-a0)*FPS
    for s in S:
        if s['a']-1e-3<=src<s['a']+s['n']/FPS+1e-3: return s['f0']+(src-s['a'])*FPS
hero=next(s for s in S if s['l']=='hero'); HF=hero['f0']
# ---- drawing
F={}
def font(z): return F.setdefault(z,ImageFont.truetype('Montserrat-900.ttf',z))
cache={}
def sprite(txt,z,col,box=None,maxw=900,rot=0):
    k=(txt,z,col,box,rot)
    if k in cache: return cache[k]
    while font(z).getlength(txt)>maxw: z-=4
    f=font(z);x0,y0,x1,y1=f.getbbox(txt);st=0 if box else max(6,z//9);p=st+(34 if box else 22)
    im=Image.new('RGBA',(int(x1-x0+2*p),int(y1-y0+2*p)));d=ImageDraw.Draw(im)
    if box:
        d.rounded_rectangle((8,8,im.width-9,im.height-9),22,fill=box+(255,))
    else:
        d.text((p-x0+5,p-y0+9),txt,font=f,fill=(0,0,0,170),stroke_width=st,stroke_fill=(0,0,0,170))
    d.text((p-x0,p-y0),txt,font=f,fill=col+(255,),stroke_width=st,stroke_fill=(0,0,0,255))
    if rot: im=im.rotate(rot,expand=True,resample=Image.BICUBIC)
    a=np.array(im).astype(np.float32);cache[k]=a;return a
def headline(lines,z=54):
    f=font(z);ef=ImageFont.truetype('/usr/share/fonts/truetype/noto/NotoColorEmoji.ttf',109);L=[]
    for t in lines:
        e=[c for c in t if ord(c)>0x1F000];t=''.join(c for c in t if ord(c)<=0x1F000).strip();L.append((t,e,f.getlength(t)+len(e)*(z+10)+(8 if e else 0)))
    lh=z+34;im=Image.new('RGBA',(int(max(l[2] for l in L))+64,lh*len(L)+16));d=ImageDraw.Draw(im)
    for n,(t,e,w) in enumerate(L): x=(im.width-w)/2;d.rounded_rectangle((x-26,n*lh,x+w+26,(n+1)*lh+12),18,fill=(255,255,255,255))
    for n,(t,e,w) in enumerate(L):
        x=(im.width-w)/2;d.text((x,n*lh+lh/2+6),t,font=f,fill=(10,10,12,255),anchor='lm');x+=f.getlength(t)+12
        for c in e:
            q=Image.new('RGBA',(136,128));ImageDraw.Draw(q).text((0,0),c,font=ef,embedded_color=True);q=q.resize((z+6,z+2),Image.LANCZOS);im.alpha_composite(q,(int(x),int(n*lh+(lh-z)/2+5)));x+=z+10
    return np.array(im).astype(np.float32)
def blit(fr,sp,cx,cy,s=1,al=1):
    if s<=.02 or al<=0: return
    if abs(s-1)>.004: sp=cv2.resize(sp,None,fx=s,fy=s,interpolation=cv2.INTER_AREA if s<1 else cv2.INTER_LINEAR)
    h,w=sp.shape[:2];x=int(cx-w/2);y=int(cy-h/2);x0,y0=max(x,0),max(y,0);x1,y1=min(x+w,W),min(y+h,H)
    if x1<=x0 or y1<=y0: return
    q=sp[y0-y:y1-y,x0-x:x1-x];m=q[...,3:]/255*al;r=fr[y0:y1,x0:x1]
    r[:]=(r*(1-m)+q[...,:3]*m).astype(np.uint8)
def pop(u,d=.16):   # overshoot 0->1
    if u<0: return 0
    v=min(u/d,1);return 1+2.4*(v-1)**3+1.4*(v-1)**2
cap=cv2.VideoCapture('dl/footage.mp4');SF=30000/1001;pos=-1
def grab(cp,src):
    want=int(round(src*SF));cur=int(cp.get(cv2.CAP_PROP_POS_FRAMES))
    if want<cur-1 or want>cur+45: cp.set(cv2.CAP_PROP_POS_FRAMES,want);cur=want
    im=grab.last.get(id(cp))
    while cur<=want or im is None: ok,im=cp.read();cur+=1
    grab.last[id(cp)]=im;return im
grab.last={}
def crop(im,cx,cy,w,ow,oh,xmin=0):
    h=w*oh/ow
    if h>2160: h=2160;w=h*ow/oh
    x=min(max(cx-w/2,xmin),3840-w);y=min(max(cy-h/2,0),2160-h)
    return cv2.resize(im[int(y):int(y+h),int(x):int(x+w)],(ow,oh),interpolation=cv2.INTER_AREA if w>ow else cv2.INTER_CUBIC)
def lift(im):  # dark cinema: raise shadows, more in darker shots
    m=float(im[::16,::16].mean());m=lift.m=lift.m*.8+m*.2 if lift.m else m;g=min(1,max(.62,.62+(m-14)/90))
    lut=(255*(np.arange(256)/255)**g).astype(np.uint8);o=cv2.LUT(im,lut).astype(np.float32);gy=o.mean(2,keepdims=True)
    return np.clip(gy+(o-gy)*1.12,0,255).astype(np.uint8)
lift.m=None
cc=cv2.VideoCapture('dl/footage.mp4');still=grab(cc,D['card'])[:,:,::-1]
card=still[612:1280,342:786].copy()
if name=='E': card[622:656,90:360]=card[622:656,60:61]   # price was still counting up in this frame
ca=np.dstack([card,np.full(card.shape[:2],255,np.uint8)]).astype(np.float32)
mk=Image.new('L',(444,668),0);ImageDraw.Draw(mk).rounded_rectangle((3,3,440,664),18,fill=255);ca[...,3]=np.array(mk)
card=cv2.resize(ca,None,fx=1.55,fy=1.55,interpolation=cv2.INTER_CUBIC).clip(0,255)
lg=still[100:365,20:1110];la=np.clip((lg.max(2).astype(np.float32)-35)*2.2,0,255);logo=cv2.resize(np.dstack([lg.astype(np.float32),la]),None,fx=.42,fy=.42,interpolation=cv2.INTER_AREA)
yy,xx=np.mgrid[0:H//4,0:W//4].astype(np.float32);ang=np.arctan2(yy-190,xx-135);rad=np.hypot(yy-190,xx-135)
vig=np.clip(1.12-(((np.mgrid[0:H,0:W][0]-H/2)/H)**2+((np.mgrid[0:H,0:W][1]-W/2)/W)**2)*.75,0,1)[...,None].astype(np.float32)
random.seed(4);conf=[(random.uniform(-1,1),random.uniform(-1.5,.1),random.choice([YEL,(255,150,20),WHT,(120,90,255)]),random.randint(8,20),random.random()*6) for _ in range(110)]
def kx(kf,s): return float(np.interp(s,[k[0] for k in kf],[k[1] for k in kf]))*K
TOP=np.clip(np.linspace(-.15,1.1,420),.12,1)[:,None,None].astype(np.float32)
HEAD=headline(D['head'])
# ---- hook graphics: hidden card, speed lines, flames, shake that follows the voice
hid=card.copy();q=cv2.GaussianBlur(card[...,:3],(0,0),46);hid[...,:3]=np.clip(q*.34+np.array([34,14,62]),0,255)
_w=wave.open('a48.wav');_w.setpos(int(S[0]['a']*_w.getframerate()));_a=np.frombuffer(_w.readframes(int(S[0]['n']/FPS*_w.getframerate())),np.int16).astype(np.float32)
env=np.array([np.sqrt((c**2).mean()) for c in np.array_split(_a,S[0]['n'])]);env/=env.max()+1e-6
hy,hx=np.mgrid[0:H//3,0:W//3].astype(np.float32);HA=np.arctan2(hy-270,hx-180);HR=np.hypot((hx-180)*1.25,hy-270)
def speed(fr,j,al):
    g=np.random.default_rng(j//2+7).random(150);k=((HA+math.pi)/(2*math.pi)*150);n=k.astype(int)%150;edge=1-np.abs(k%1-.5)*2
    m=(g[n]>.62)*np.clip(edge*1.7-.35,0,1)*np.clip((HR-205-110*g[(n*7)%150])/170,0,1)
    m=cv2.resize(m.astype(np.float32),(W,H))[...,None]*al;return (fr*(1-m)+255*m).astype(np.uint8)
_g=np.random.default_rng(3);NO=[cv2.normalize(cv2.GaussianBlur(np.tile(_g.random((256,180)).astype(np.float32),(3,3)),(0,0),sg,sigmaY=sg*1.9)[256:512,180:360],None,0,1,cv2.NORM_MINMAX) for sg in (9,4)]
ram=np.array([[0,0,0],[150,14,0],[255,80,0],[255,180,20],[255,245,170]],np.float32)
EMB=[(_g.random(),_g.random(),_g.random()) for _ in range(46)]
def flames(fr,i,h,al=1):   # h: height as a share of the screen
    fh=int(H*h/6);y=np.linspace(0,1,fh)[:,None]
    n=.6*np.roll(NO[0],-i*5,0)[:fh]+.55*np.roll(np.roll(NO[1],-i*9,0),int(6*math.sin(i*.2)),1)[:fh]
    v=np.clip((n-.98+y*1.0)*2.3,0,1).astype(np.float32);v=cv2.resize(v,(W,fh*6),interpolation=cv2.INTER_CUBIC).clip(0,1)
    col=np.stack([np.interp(v,np.linspace(0,1,5),ram[:,c]) for c in range(3)],2);a=np.clip(v*2.2,0,1)[...,None]*al;q=fr[H-fh*6:]
    q[:]=np.clip(q*(1-a*.8)+col*a,0,255).astype(np.uint8)
    for a0,b0,c0 in EMB:
        t=(b0+i/FPS*(.5+c0*.6))%1;px=int((a0+.03*math.sin(i*.2+b0*9))*W);py=int(H-t*H*h*1.5);z=int(3+7*c0*(1-t))
        cv2.circle(fr,(px,py),z,(255,int(120+110*c0),30),-1,cv2.LINE_AA)
def frame(i):
    s=next(q for q in S if q['f0']<=i<q['f0']+q['n']);j=i-s['f0'];src=s['a']+j/FPS;x=s['x'];l=s['l']
    im=grab(cap,src);xm=1132 if (im[1900:2100,100:1000].mean()<14 and im[150:320,300:1090].max()>235 and im[200:300,300:1090].mean()>50) else 0
    cx=kx(s['kf'],src);first=min(j/4,1)
    if l=='full':
        hit=max([max(0,1-(i-out(q[0]))/12) for q in D['say'] if len(q)>2 and out(q[0]) is not None and i>=out(q[0])]+[0]);w=1215*(1-.05*min(j/40,1))*(1-(D.get('punch',.22)*max(0,1-j/7)**2 if i<S[0]['n'] else .10*(1-first)))*(1-.14*hit); fr=lift(crop(im,cx,1000,w,W,H,xm))
    elif l=='split':
        fr=np.zeros((H,W,3),np.uint8);u=(src-s['x'].get('t0',SP[0]))/(x['stop']-SP[0]);u=min(max(u,0),1)
        w=1060-(300 if V4 else 430)*u**1.5
        landed=src>=x['stop']; w=w*(1-.12*pop(src-x['stop'],.2)) if landed else w
        fr[:930]=crop(im,565,float(np.interp(src-SP[0],[.45,.75],[750,1130-60*w/1080])) if V4 else 1130 if src-SP[0]>1.0 or name=='A' else 960,w,W,930)
        b=x.get('broll')
        bt=next((q for q in x.get('bot',[]) if s['a']==SP[0] and q[0]<=j/FPS+1e-6<q[1]),None)
        if bt: q=bt[2]+(j/FPS-bt[0])*(bt[6].get('sp',1) if len(bt)>6 else 1);zz=(j/FPS-bt[0]);fr[930:]=lift(crop(grab(cc,q),kx(bt[3],q),bt[5],bt[4]*(1-.07*zz)*(1-.08*max(0,1-zz*6)**2),W,990))
        elif b and b[0]<=src<b[1]: v=(b+(1,2250))[4:6] if len(b)<6 else b[4:6];q=b[2]+(src-b[0])*v[0];bi=grab(cc,q);fr[930:]=lift(crop(bi,kx(b[3],q),1010,v[1]*(1-.12*u),W,990))
        else: fr[930:]=lift(crop(im,cx,1080,2300,W,990,xm))
        fr[924:936]=YEL[::-1]
    else:
        bg=lift(crop(im,cx,1000,1215,W,H,xm));sm=cv2.GaussianBlur(cv2.resize(bg,(W//4,H//4)),(0,0),3);fr=(cv2.resize(sm,(W,H))*.55).astype(np.uint8)
    fr=fr[:,:,::-1].copy()
    if l=='hero':
        r=np.clip(np.sin(ang*14+j*.09)*5+.3,0,1)*np.clip(1-rad/330,0,1);r=cv2.resize(r.astype(np.float32),(W,H))[...,None]
        fr=np.clip(fr+r*np.array([255,175,30])*.62,0,255).astype(np.uint8)
        sc=pop(j/FPS,.22)*(1+.05*j/s['n']);wob=math.sin(j*.22)*.07
        c=cv2.resize(card,None,fx=max(.25,math.cos(max(0,1-j/7)*math.pi*1.5)**2 if j<7 else math.cos(wob)),fy=1);blit(fr,c,W/2,870,max(sc*.86,.05))
        v=D['price']*(1-(1-min(max(j-5,0)/22,1))**3);ps=1+.18*max(0,1-abs(j-27)/5)
        blit(fr,sprite(D['name'],58,WHT),W/2,1355,pop((j-5)/FPS))
        blit(fr,sprite(f'${v:,.0f}' if D['price']==int(D['price']) else f'${v:,.2f}',150,GRN),W/2,1480,pop((j-3)/FPS)*ps)
        if j<5: fr=np.clip(fr.astype(np.float32)+255*(1-j/5),0,255).astype(np.uint8)
    ht=(i-HF)/FPS
    if 0<=ht<2.6:
        for vx,vy,col,z,ph in conf:
            px=int(540+vx*760*min(ht*1.6,1.5)**.7);py=int(800+vy*900*ht+950*ht*ht);h2=max(2,int(z*abs(math.cos(ph+ht*9))))
            if 0<=py<H: cv2.rectangle(fr,(px,py),(px+z,py+h2),col,-1)
    if x.get('badge'):
        blit(fr,card,170,545 if V4 else 640,.31*(pop(j/FPS) if s is S[S.index(hero)+1] else 1))
        blit(fr,sprite(f"${D['price']:,.0f}",58,GRN),170,692 if V4 else 785)
    fr=(fr*vig).astype(np.uint8) if l!='split' else fr
    if D.get('fire') and l=='full':
        if s is S[0]:   # city burns on the line, goes out on "NO!"
            z=out(77.12);k=1 if i<z else max(0,1-(i-z)/5)
            if k: flames(fr,i,.40+.18*min(i/24,1),k)
        else: flames(fr,i,.30)
    if s is S[0] and name!='B' and not V4:
        ev=float(env[min(j,len(env)-1)]);fr=speed(fr,j,.25+.5*ev)
        a=16*ev;fr=cv2.warpAffine(fr,np.float32([[1.03,0,-.015*W+a*math.sin(i*2.9)],[0,1.03,-.015*H+a*math.cos(i*3.7)]]),(W,H),borderMode=cv2.BORDER_REFLECT)
        pu=1+.06*math.sin(j*.9);blit(fr,hid,180,650,.36*pu);blit(fr,sprite('?',190,YEL),180,650,pu);blit(fr,sprite('$?,???',62,GRN),180,822)
    # speech captions
    cyc=(D.get('capy',1300) if s is S[0] else 1510 if V4 else 1300) if l=='full' else 932 if V4 else 1080
    for n,q in enumerate(D['say']):
        o=out(q[0])
        if o is None: continue
        nxt=min([out(p[0]) for p in D['say'] if (out(p[0]) or 0)>o]+[o+27,next(z['f0']+z['n'] for z in S if z['f0']<=o<z['f0']+z['n'])]+[q[1]*FPS for q in SP[4].get('bot',[]) if q[0]*FPS<=o<q[1]*FPS]) if l!='hero' else o+20
        if o<=i<nxt: blit(fr,sprite(q[1],164 if s is S[0] and name!='B' and not V4 else 128,q[2] if len(q)>2 else WHT,None,960),W/2,cyc if l!='hero' else 1650,pop((i-o)/FPS+(.09 if o==0 else 0),.13))
    for a,b,tx in D['tag']:
        o=out(a);
        if o is not None and o-.5<=i and s['a']-.02<=src<b and src>=a-.02 and l!='hero':
            y=932 if l=='split' else 1530
            blit(fr,sprite(tx,66,(15,15,20),YEL,900,2),W/2,y,pop((i-o)/FPS,.18))
    if x.get('rew') and s['a']==SP[0] and j<9:
        fr=np.roll(fr,int(90*math.sin(j*2.2)*(1-j/9)),1);fr[::6]=(fr[::6]*.35).astype(np.uint8)
    # shake on reveal / on landing, flash on cuts
    A=0
    if 0<=ht<.6: A=34*(1-ht/.6)
    if l=='split' and 0<=src-x['stop']<.3: A=20*(1-(src-x['stop'])/.3)
    if A: fr=cv2.warpAffine(fr,np.float32([[1.05,0,-.025*W+A*math.sin(i*2.7)],[0,1.05,-.025*H+A*math.cos(i*3.3)]]),(W,H),borderMode=cv2.BORDER_REFLECT)
    if j<3 and i>0 and not V4 and l!='hero' and not(l=='split' and s['a']!=SP[0]): fr=np.clip(fr.astype(np.float32)+90*(1-j/3),0,255).astype(np.uint8)
    fr[:420]=(fr[:420]*TOP).astype(np.uint8);blit(fr,logo,W/2,118,0 if V4 else .62);blit(fr,HEAD,W/2,265)   # story headline never leaves, never shakes
    return fr
if stills:
    ims=[]
    for z in stills: ims.append(cv2.resize(frame(min(N-1,int(z*FPS))),(360,640),interpolation=cv2.INTER_AREA))
    cv2.imwrite(f'st_{name}.jpg',np.hstack(ims)[:,:,::-1]);print(name,N/FPS);sys.exit()
# ---- sound
SR=48000
def rd(p):
    r=subprocess.run(['ffmpeg','-v','error','-i',p,'-f','f32le','-ac','2','-ar',str(SR),'-'],capture_output=True).stdout
    return np.frombuffer(r,np.float32).reshape(-1,2).copy()
A48=rd('a48.wav');mix=np.zeros((int(N/FPS*SR)+SR,2),np.float32);T=N/FPS
def add(x,t,g=1):
    k=int(t*SR)
    if k<0: x=x[-k:];k=0
    e=min(k+len(x),len(mix));mix[k:e]+=x[:e-k]*g
for s in S:
    x=A48[int(s['a']*SR):int((s['a']+s['n']/FPS)*SR)].copy();f=int(.012*SR);f0=int(.002*SR) if s is S[0] else f;x[:f0]*=np.linspace(0,1,f0)[:,None];x[-f:]*=np.linspace(1,0,f)[:,None]
    x*=min(4,(.21 if V4 and s['l']=='split' else .17 if s['l']=='split' else .30 if s is S[0] else .26)/(np.sqrt((x**2).mean())+1e-6))
    if name=='C' and s['l']=='split':   # muffle the crowd before the landing (tension, and hides swearing)
        a,b=max(0,int((32.2-s['a'])*SR)),int((34.5-s['a'])*SR)
        if a<len(x):
            m=x[a:b].copy();n=len(m);X=np.fft.rfft(m,axis=0);fq=np.fft.rfftfreq(n,1/SR);X/=(1+(fq/170)**4)[:,None];x[a:b]=np.fft.irfft(X,n,axis=0)*(1.9 if V4 else .8)
            if V4: c=A48[int(63.5*SR):int(64.3*SR)];c=np.vstack([c,c[::-1]]*(n//(2*len(c))+1))[:n];x[a:b]+=c*.10/(np.sqrt((c**2).mean())+1e-6)   # clean crowd noise from the film, so it never sags
    for b in s['x'].get('bot',[]) if s['l']=='split' and s['a']==SP[0] else []:   # voice of the face on screen
        p=int(b[0]*SR);n=int((b[1]-b[0])*SR);a0=int((b[6].get('a',b[2]) if len(b)>6 else b[2])*SR);y=A48[a0:a0+n].copy();y*=min(4,.27/(np.sqrt((y**2).mean())+1e-6));k=int(.006*SR)
        if len(b)>6 and 'q' in b[6]: X=np.fft.rfft(y,axis=0);y=np.fft.irfft(X/(1+(np.fft.rfftfreq(n,1/SR)/260)**4)[:,None],n,axis=0)*.4
        y[:k]*=np.linspace(0,1,k)[:,None];y[-k:]*=np.linspace(1,0,k)[:,None];y=y[:max(0,len(x)-p)];x[p:p+len(y)]=y
    add(x,s['f0']/FPS)
fx=lambda n:rd(f'sfx/{n}.wav')
def norm(x): return x/(np.abs(x).max()+1e-6)
boom,imp,who,rev,r2,sub=[norm(fx(p)) for p in ('booms-and-bass/boom-hit-strong','impacts/impact-deep-hard','whooshes/whoosh-fast-medium','reverse-whooshes/reverse-whoosh-medium-strong','risers-and-fallers/riser-2s-strong','booms-and-bass/bass-sub-drop-long')]
def tone(fr,d,dec,g=1): 
    q=np.arange(int(d*SR))/SR;w=sum(np.sin(2*np.pi*f*q)/(n+1) for n,f in enumerate(fr))*np.exp(-q*dec)*g;return np.repeat(w[:,None],2,1).astype(np.float32)
HT=HF/FPS;st=[s for s in S if s['l']=='split'];land=out(st[-1]['x']['stop'])/FPS;sp0=st[0]['f0']/FPS
q=sp0+.25;d=.075
while q<land-.05: add(tone([2100,3300],.05,90),q,.11);u=(q-sp0)/(land-sp0);d=.075+.5*u**2.4;q+=d
b=sp0+.5
while b<land: add(tone([62,55],.22,16),b,.42);add(tone([62,55],.2,18),b+.2,.26);b+=.85-.35*(b-sp0)/(land-sp0)
add(r2,HT-len(r2)/SR,.42);add(imp,land,.6);add(tone([1320,1980,2640],.7,6),land,.13)
add(boom,HT,1.15);add(sub,HT,.8);add(imp,0,.6 if name!='B' else .35)
for n in range(14): add(tone([1500+n*90],.05,60),HT+.17+n*.052,.12)
for n,f in enumerate([1568,2093,2637,3136]): add(tone([f,f*2],.9,5),HT+.9+n*.06,.13)
for s in S[1:]:
    if s['l']!='hero': add(who,s['f0']/FPS-.12,.4)
for a,_,_ in D['tag']:
    o=out(a)
    if o: add(tone([700,1050],.09,40),o/FPS,.14)
e=norm(rev);add(e,T-len(e)/SR,.35)     # sucks back into the first frame for the loop
mix=np.tanh(mix[:int(T*SR)]*1.1)
wv=wave.open(f'm_{name}.wav','wb');wv.setnchannels(2);wv.setsampwidth(2);wv.setframerate(SR);wv.writeframes((mix*32000).astype(np.int16).tobytes());wv.close()
p=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-i',f'm_{name}.wav','-c:v','libx264','-preset','veryfast','-crf','18','-pix_fmt','yuv420p','-af','loudnorm=I=-14:TP=-1.5:LRA=9','-ar','48000','-c:a','aac','-b:a','192k','-movflags','+faststart','-shortest',f'modo_{name}.mp4'],stdin=subprocess.PIPE)
for i in range(N): p.stdin.write(frame(i).tobytes())
p.stdin.close();p.wait();print(name,round(T,2),'s')
