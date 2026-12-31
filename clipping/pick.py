"""Clip F: five pulls, keep only one (a question people answer in the comments). Uses the drawing helpers in modo.py; same work folder."""
import sys,os
src=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'modo.py')).read();STILLS=sys.argv[1:]
sys.argv=['modo.py','C'];exec(src[:src.index('# ---- hook graphics')])
HEAD=headline(['you can only keep ONE.','which one? 😭🔥'])
# number, name, price, card frame, reel landing, face (source, centres, width)
P=[('PIKACHU EX',1271,20.0,17.0,19.55,[(19.55,209),(19.66,197),(20.6,198)],1600),
   ('MEGA GENGAR EX',1286,87.0,83.0,87.05,[(86.83,204),(87.25,192),(87.67,232),(88.3,240)],1500),
   ('MEW EX',1299,117.3,113.45,117.3,[(117.25,220),(117.5,190),(117.75,176),(118.1,215)],1500),
   ('ALAKAZAM STAR',1698,61.0,57.1,63.45,[(63.4,190),(63.8,190),(64.4,190)],2350),
   ('HAUNTER GEM MINT 10',2337,38.0,33.7,130.85,[(130.5,222),(131,226),(131.7,215),(132,212)],1700)]
def getcard(t):
    a=grab(cc,t)[:,:,::-1][612:1280,342:786].copy()
    if t==20.0: a[622:656,90:360]=a[622:656,60:61]
    q=np.dstack([a,np.full(a.shape[:2],255,np.uint8)]).astype(np.float32);q[...,3]=np.array(mk);return q
CARDS=[getcard(p[2]) for p in P]
R=.42;L=.98;E=1.75;n0=round(R*FPS);n1=round(L*FPS);n2=round(E*FPS);N=n0+5*n1+n2;T=N/FPS
def pane(i):   # top: reel, bottom: face
    fr=np.zeros((H,W,3),np.uint8)
    if i<n0: j=i;top=50.52+j/FPS;f=(48.3+j/FPS,[(48.25,130),(48.4,155),(48.8,160)],2300);cy=750;w=1060
    else: k,j=divmod(i-n0,n1);p=P[k];top=p[3]-.12+j/FPS;f=(p[4]+j/FPS,p[5],p[6]);cy=1085;w=800-60*pop(j/FPS,.2)
    im=grab(cap,top);fr[:930]=crop(im,565,cy,w,W,930)
    im=grab(cc,f[0]);xm=1132 if (im[1900:2100,100:1000].mean()<14 and im[150:320,300:1090].max()>235 and im[200:300,300:1090].mean()>50) else 0
    fr[930:]=lift(crop(im,kx(f[1],f[0]),1040,f[2]*(1-.08*max(0,1-j/5)**2),W,990,xm));fr[924:936]=YEL[::-1];return fr[:,:,::-1].copy()
last=None
def frame(i):
    global last
    if i<n0+5*n1:
        fr=pane(i)
        if i>=n0:
            k,j=divmod(i-n0,n1);u=j/FPS
            blit(fr,sprite(str(k+1),230,YEL),150,560,pop(u,.15));blit(fr,sprite(f'${P[k][1]:,}',128,GRN),W/2,932,pop(u-.1,.15))
            if j<6: A=18*(1-j/6);fr=cv2.warpAffine(fr,np.float32([[1.03,0,-.015*W+A*math.sin(i*2.7)],[0,1.03,-.015*H+A*math.cos(i*3.3)]]),(W,H),borderMode=cv2.BORDER_REFLECT)
        else: blit(fr,sprite('SPIN IT!!',128,YEL),W/2,932,pop(i/FPS+.1,.13))
        last=fr if i<n0+5*n1-1 else fr.copy()
    else:
        j=i-n0-5*n1;fr=(cv2.resize(cv2.GaussianBlur(cv2.resize(last,(W//8,H//8)),(0,0),3),(W,H))*.35).astype(np.uint8)
        for k in range(5):
            x,y=[(215,640),(540,640),(865,640),(355,1190),(725,1190)][k];s=pop(j/FPS-k*.07,.16);wob=1+.015*math.sin(j*.3+k)
            blit(fr,CARDS[k],x,y,.68*s*wob);blit(fr,sprite(str(k+1),130,YEL),x-120,y-190,s);blit(fr,sprite(f'${P[k][1]:,}',62,GRN),x,y+248,s)
    fr[:420]=(fr[:420]*TOP).astype(np.uint8);blit(fr,HEAD,W/2,265);return fr
if STILLS:
    cv2.imwrite('st_F.jpg',np.hstack([cv2.resize(frame(min(N-1,int(float(z)*FPS))),(360,640),interpolation=cv2.INTER_AREA) for z in STILLS])[:,:,::-1]);print(T);sys.exit()
a=src.index('# ---- sound');b=src.index('for s in S:',a);exec(src[a:b]);A=A48
def cut(t,d,g):
    x=A[int(t*SR):int((t+d)*SR)].copy();f=int(.008*SR);x[:f]*=np.linspace(0,1,f)[:,None];x[-f:]*=np.linspace(1,0,f)[:,None];return x*min(4,g/(np.sqrt((x**2).mean())+1e-6))
c=src.index('fx=lambda n',b);d=src.index('HT=HF/FPS',c);exec(src[c:d])
add(cut(48.3,n0/FPS,.27),0);add(imp,0,.5)
for k,p in enumerate(P):
    t=(n0+k*n1)/FPS;add(cut(p[4],n1/FPS,.25),t);add(imp,t+.1,.7+.08*k);add(sub,t+.1,.3);add(tone([1175*2**(k*2/12),2350*2**(k*2/12)],.6,7),t+.1,.16);add(who,t-.12,.35)
t=(n0+5*n1)/FPS;add(cut(130.9,E,.10),t);add(boom,t,.8)
for k in range(5): add(tone([1500+k*150],.06,50),t+k*.07,.16)
e=norm(rev);add(e,T-len(e)/SR,.35)
mix=np.tanh(mix[:int(T*SR)]*1.1);name='F'
a=src.index("wv=wave.open(f'm_{name}");exec(src[a:])
