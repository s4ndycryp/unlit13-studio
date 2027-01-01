"""V5 clips: quiet opening, the winner held back, one scream at the payoff. One hook type per clip. Uses modo.py helpers; same work folder.
usage: python3 tense.py <C|D|E|F|G|H> [still times...]"""
import sys,os
HERE=os.path.dirname(os.path.abspath(__file__));src=open(os.path.join(HERE,'modo.py')).read()
NAME=sys.argv[1];STILLS=[float(x) for x in sys.argv[2:]]
sys.argv=['modo.py',{'H':'A','F':'C'}.get(NAME,NAME)];exec(src[:src.index('# ---- hook graphics')])
SPLIT=1240
# shot: d=length; top=(source,speed,crop width from,to,centre y); bot/full=(source,speed,[(t,x)],width,centre y); a=(source,'q' muffled|'v' voice|'x' loud|'0' silent)
# caps=[(from,to,text,colour,size)]; land=seconds into the shot when the reel locks; num=label the cards on the line
def spin(rip,slow,stop,bot1,bot2,pre=(),mid=(),end=(),aud=None,num=None,w=(640,560),hold=.5):
    """pack tears -> fast reel -> slow crawl -> dead silence -> lock"""
    fast=1.5
    return [dict(d=1.15,top=(rip,1,760,700,870),bot=bot1,a=(aud or rip,'q'),caps=list(pre)),
            dict(d=fast,top=(rip+1.3,1,700,w[0],1010),bot=bot1,bo=1.15,a=((aud or rip)+1.2,'q'),caps=list(mid)),
            dict(d=stop-slow+hold,top=(slow,1,w[0],w[1],1085),bot=bot2,a=((aud or rip)+2.7,'q'),land=stop-slow,caps=list(end),num=num)]
PRO=dict(
# near miss: open on the line stuck between two cards, go back, play it out
D=dict(head=['$72 or $1,698...','watch the line 😬'],shots=[
   ]
   +spin(50.28,54.9,57.25,(49.0,.3,[(49,258),(50,284)],1900,1000),(50.9,.9,[(50.9,232),(53,260),(57,250)],2300,1080),end=[(.75,1.85,"don't stop there",0,0)],aud=73.9,num=('$72','$1,698'))
   +[dict(d=1.45,hero=1,a=(58.7,'x')),dict(d=1.0,full=(61.0,1,[(61,207),(61.25,232),(61.5,252),(62,256)],1215,1000),a=(61.0,'x'),badge=1),
     dict(d=1.5,full=(72.2,1,[(72.2,163),(72.4,175),(73,174),(73.6,174)],1215,1000),a=(72.2,'v'),badge=1,caps=[(.05,.6,'ALAKAZAM!!',YEL,1),(.6,.88,"THAT'S",WHT,1),(.88,1.5,'MY MAN!!',YEL,1)])]),
# promise, price hidden
C=dict(head=['the BIGGEST of 5 packs','is inside this one 🤫'],hide=1,shots=[
   dict(d=1.7,top=(50.31,.08,700,600,860),bot=(24.9,.5,[(24.9,112),(25.3,130),(26,160)],2000,1100),a=(5.2,'q'),caps=[(.95,1.7,'$?,???',GRN,1)])]
   +spin(27.05,31.5,34.0,(150.3,.3,[(150,165),(152,172)],1700,1000),(150.6,.28,[(150,165),(151,168),(151.4,150)],1600,1000),mid=[(.1,1.4,'here we go...',0,0)],end=[(1.0,2.1,'so close...',0,0)],aud=5.2,num=('$230','$2,337'))
   +[dict(d=1.5,hero=1,a=(35.25,'x')),dict(d=.95,full=(37.8,1,[(37.8,186),(37.95,195),(38.7,205)],1215,1000),a=(37.8,'x'),badge=1),dict(d=.7,full=(39.68,1,[(39.57,248),(39.73,190),(39.9,201),(40.2,207),(40.4,207)],1215,1000),a=(39.68,'x'),badge=1)]),
# guess where it lands
E=dict(head=['guess where it stops...','1 or 2? 👀'],shots=[
   dict(d=1.9,top=(15.6,.25,640,570,1120),bot=(7.3,.3,[(7.3,285),(9,265)],1900,1000),a=(4.0,'q'),trip=1)]
   +spin(10.0,14.4,17.0,(7.75,.28,[(7.3,285),(8,275),(9,265)],1900,1000),(8.0,.18,[(7.3,285),(8,275),(9,265)],1800,1000),mid=[(.1,1.4,'lock in your guess',0,0)],aud=4.0)
   +[dict(d=1.45,hero=1,a=(18.1,'x')),dict(d=1.15,full=(20.45,1,[(20.45,207),(20.6,207),(21,215),(21.4,169),(21.6,165)],1215,1000),a=(20.45,'x'),badge=1,caps=[(.05,.5,'OH MY',WHT,1),(.5,1.15,'GODDD!!',YEL,1)]),
     dict(d=.75,full=(23.05,1,[(23.1,200),(23.4,161),(23.8,190)],1215,1000),a=(23.05,'x'),badge=1)]),
# calm face first, same face at the end
G=dict(head=['this is them seconds','before losing it 😐'],shots=[
   dict(d=2.3,full=(102.95,.42,[(102.7,172),(103.1,178),(103.6,190),(104.2,178)],1215,1000),a=(103.0,'q'),caps=[(1.0,2.3,'totally calm',0,0)])]
   +spin(106.72,111.0,113.45,(103.1,.5,[(103.1,182),(104.2,178)],1900,1050),(103.0,.2,[(103.0,180),(104.2,178)],1500,900),end=[(.5,1.9,'still calm...',0,0)],aud=74.0,w=(660,540))
   +[dict(d=1.3,hero=1,a=(114.7,'x')),dict(d=2.35,full=(115.9,1,[(115.9,186),(116.25,184),(116.5,205),(116.75,176),(117,186),(117.25,220),(117.5,190),(117.75,176),(118.2,215)],1215,1000),a=(115.9,'v'),badge=1,caps=[(.05,.45,'THIS IS',WHT,1),(.45,.85,'WHAT I',WHT,1),(.85,2.35,'WANTED!!',YEL,1)])]),
# pressure: everyone is watching
H=dict(head=['when the WHOLE room is','watching you open it 😬'],shots=[
   dict(d=2.3,full=(74.0,.8,[(74,225),(75,228),(76,215)],1215,1000),a=(3.2,'q'),caps=[(1.0,2.3,'one tap. no pressure.',0,0)])]
   +[dict(d=1.1,top=(50.3,1,760,700,870),bot=(75.2,.5,[(75,178),(77,165)],1700,1000),a=(4.5,'q')),
     dict(d=1.5,top=(78.85,1,700,640,1010),bot=(75.75,.5,[(75,178),(77,165)],1700,1000),a=(5.6,'q')),
     dict(d=3.0,top=(80.3,1,640,540,1085),bot=(2.0,.3,[(2,150),(4,200)],2100,1250),a=(4.0,'q'),land=2.5,num=None,caps=[(.9,2.1,'did it go past it??',0,0)])]
   +[dict(d=1.45,hero=1,a=(84.5,'x')),dict(d=1.65,full=(86.35,1,[(86.35,248),(86.83,204),(87.25,192),(87.67,232),(88,240)],1215,1000),a=(86.35,'x'),badge=1),
     dict(d=.95,full=(91.65,1,[(91.5,255),(92,268),(92.7,272)],1215,1000),a=(91.65,'x'),badge=1,caps=[(.05,.95,'YEAHHH!!',YEL,1)])]))
# money counter over five pulls
FP=[(1271,15.75,17.0,(7.4,.3,[(7.3,285),(9,265)],1900,1000)),(1286,81.75,82.8,(74.2,.6,[(74,178),(77,165)],1700,1000)),(1299,112.4,113.45,(102.9,.5,[(102.7,175),(103.6,190),(104.2,178)],1900,1050)),(1698,56.1,57.25,(49.1,.4,[(49,258),(50,284)],1900,1000))]
PRO['F']=dict(head=['5 packs. guess the total','before the last one 👀'],shots=[dict(d=1.25,top=(50.28,.6,720,640,860),bot=(150.2,.4,[(150,165),(152,172)],1700,1000),a=(3.4,'q'),tot=(0,0))])
tt=0
for k,(v,a,b,bt) in enumerate(FP):
    PRO['F']['shots'].append(dict(d=b-a+.62,top=(a,1,600,520,1085),bot=bt,a=(3.6+k,'q'),land=b-a,tot=(tt,tt+v),pk=k+1));tt+=v
PRO['F']['shots']+=[dict(d=.8,top=(27.28,1,720,660,870),bot=(150.4,.3,[(150,165),(152,172)],1600,1000),a=(5.2,'q'),tot=(tt,tt),pk=5),
   dict(d=3.15,top=(31.35,1,640,500,1085),bot=(150.6,.25,[(150,165),(151,168),(151.4,150)],1450,1000),a=(5.2,'q'),land=2.65,tot=(tt,tt),pk=5,caps=[(.5,2.2,'last one...',0,0)]),
   dict(d=1.5,hero=1,a=(35.25,'x')),dict(d=.95,full=(37.75,1,[(37.5,190),(37.8,186),(37.95,195),(38.7,205),(39.2,215),(39.6,248)],1215,1000),a=(37.8,'x'),fin=(tt,tt+2338)),dict(d=.75,full=(39.68,1,[(39.57,248),(39.73,190),(39.9,201),(40.2,207),(40.5,207)],1215,1000),a=(39.68,'x'),fin=(tt+2338,tt+2338))]
# flash forward: under a second of the reaction, the card still hidden, then rewind
FL=dict(D=(61.16,[(61.1,214),(61.3,222),(61.5,222),(61.7,228)],1215),C=(37.8,[(37.8,186),(37.95,195),(38.7,205)],1215),E=(20.75,[(20.6,207),(21,215),(21.4,169),(21.6,165)],1215),
  G=(117.25,[(117.25,220),(117.5,190),(117.75,176),(118.2,215)],1215),H=(87.2,[(87.2,193),(87.67,232),(88,240),(88.3,240)],1215),F=(39.7,[(39.57,248),(39.73,190),(39.9,201),(40.2,207),(40.5,207)],1215))[NAME]
Q=PRO[NAME];SH=Q['shots'];SH.insert(0,dict(d=.85,full=(FL[0],.33 if NAME=='D' else .6,FL[1],FL[2],1000),a=(FL[0],'f'),flash=1))
SH[1]['caps']=[(0,.9,'moments earlier',0,0)]+list(SH[1].get('caps',[]));FD=.85;HEAD=headline(Q['head']);t=0
for s in SH: s['f0']=t;s['n']=round(s['d']*FPS);t+=s['n']
N=t;T=N/FPS;hs=next(s for s in SH if 'hero' in s);HF=hs['f0']
class Rd:   # smooth slow motion: blend neighbouring frames
    def __init__(s): s.c=cv2.VideoCapture('dl/footage.mp4');s.i=-9;s.a=s.b=None
    def __call__(s,t):
        f=t*SF;n=int(f)
        if n!=s.i:
            if n==s.i+1: s.a=s.b;s.b=s.c.read()[1]
            else:
                if not(s.i+1<n<s.i+30): s.c.set(cv2.CAP_PROP_POS_FRAMES,n);s.a=s.c.read()[1]
                else:
                    for _ in range(n-s.i-1): s.a=s.c.read()[1]
                s.b=s.c.read()[1]
            s.i=n
        r=f-n
        if r<.12 or np.abs(s.a[::40,::40].astype(int)-s.b[::40,::40]).mean()>24: return s.a
        return cv2.addWeighted(s.a,1-r,s.b,r,0)
RT,RB=Rd(),Rd();HID=card.copy();HID[...,:3]=np.clip(cv2.GaussianBlur(card[...,:3],(0,0),46)*.34+np.array([34,14,62]),0,255)
def panel(im): return 1132 if (im[1900:2100,100:1000].mean()<14 and im[150:320,300:1090].max()>235 and im[200:300,300:1090].mean()>50) else 0
def tag(fr,tx,y,u,z=64): blit(fr,sprite(tx,z,(15,15,20),YEL,960),W/2,y,pop(u+.05,.16))
TOPF=np.clip(np.linspace(-.1,1.1,400),.10,1)[:,None,None].astype(np.float32)
def frame(i):
    s=next(q for q in SH if q['f0']<=i<q['f0']+q['n']);j=i-s['f0'];u=j/FPS;z=j/s['n'];ht=(i-HF)/FPS;land=s.get('land')
    if 'top' in s:
        fr=np.zeros((H,W,3),np.uint8);a,sp,w0,w1,cy=s['top'];im=RT(a+u*sp);w=w0+(w1-w0)*z
        if land and u>=land: w*=1-.10*pop(u-land,.2)
        fr[:SPLIT]=crop(im,561,cy-55*w/640,w,W,SPLIT)
        a,sp,kf,bw,by=s['bot'];q=a+(u+s.get('bo',0))*sp;b=RB(q);fr[SPLIT:]=lift(crop(b,kx(kf,q),by,bw*(1-.10*z),W,H-SPLIT,panel(b)));fr[SPLIT-5:SPLIT+5]=YEL[::-1]
        if land and u<land:   # lights go down as it slows
            k=max(0,u/land-.3)/.7;fr[SPLIT+5:]=(fr[SPLIT+5:]*(1-.35*k)).astype(np.uint8)
        fr=fr[:,:,::-1].copy();Y=lambda y:(y-(cy-55*w/640))*W/w+SPLIT/2
        if s.get('num') and u<(land or 9) and u>.25: 
            for tx,y,c in ((s['num'][0],1010,(200,205,220)),(s['num'][1],1345,GRN)): blit(fr,sprite(tx,76,c,None,300),900,Y(y),pop(u-.25))
        if s.get('trip'):
            for k,y in enumerate((1010,1345)): blit(fr,sprite(str(k+1),220,YEL),190,Y(y),pop(u-k*.25+.05))
    elif 'full' in s:
        a,sp,kf,w,cy=s['full'];q=a+u*sp;b=RB(q);first=s is SH[0];fr=lift(crop(b,kx(kf,q),cy,w*(1-(.16 if first else .06)*z),W,H,panel(b)))[:,:,::-1].copy();fr=(fr*vig).astype(np.uint8)
    else:
        fr=np.zeros((H,W,3),np.float32);r=np.clip(np.sin(ang*14+j*.09)*5+.3,0,1)*np.clip(1-rad/330,0,1);r=cv2.resize(r.astype(np.float32),(W,H))[...,None]
        fr=np.clip(np.array([14,10,34])+r*np.array([255,175,30])*.6,0,255).astype(np.uint8);sc=pop(u+.05,.2)*(1+.05*z)
        blit(fr,card,W/2,870,sc*.9);v=D['price']*(1-(1-min(max(j-3,0)/18,1))**3)
        blit(fr,sprite(D['name'],58,WHT),W/2,1370,pop(u-.1));blit(fr,sprite(f'${v:,.0f}' if D['price']==int(D['price']) else f'${v:,.2f}',150,GRN),W/2,1495,pop(u-.06))
        if j<4: fr=np.clip(fr.astype(np.float32)+255*(1-j/4),0,255).astype(np.uint8)
    if 0<=ht<2.6:
        for vx,vy,col,zz,ph in conf:
            px=int(540+vx*760*min(ht*1.6,1.5)**.7);py=int(800+vy*900*ht+950*ht*ht);h2=max(2,int(zz*abs(math.cos(ph+ht*9))))
            if 0<=py<H: cv2.rectangle(fr,(px,py),(px+zz,py+h2),col,-1)
    if s.get('flash'):
        k=pop(u+.1,.16)*(1+.04*math.sin(j*.9));blit(fr,HID,225,1300,.5*k);blit(fr,sprite('?',210,YEL),225,1300,k);blit(fr,sprite('$?,???',84,GRN),240,1510,k)
    if s.get('badge'): blit(fr,card,170,560,.31);blit(fr,sprite(f"${D['price']:,.0f}",58,GRN),170,707)
    if 'tot' in s:
        a,b=s['tot'];k=0 if not land or a==b else 1-(1-min(max((u-land)/.4,0),1))**3;blit(fr,sprite(f'${a+(b-a)*k:,.0f}',130,GRN),W/2,SPLIT,1+.14*max(0,1-abs(u-(land or 9)-.15)*6) if a!=b else 1)
        if 'pk' in s: blit(fr,sprite(f'PACK {s["pk"]}',58,(15,15,20),YEL),170,470,pop(u+.05))
    if 'fin' in s:
        a,b=s['fin'];k=1-(1-min(u/.6,1))**3;blit(fr,sprite('TOTAL',70,WHT),W/2,1330);blit(fr,sprite(f'${a+(b-a)*k:,.0f}',190,GRN),W/2,1480,1+.12*max(0,1-abs(u-.6)*5))
    for a,b,tx,c,big in s.get('caps',[]):
        if a<=u<b:
            y=SPLIT if 'top' in s else 1480
            if big: blit(fr,sprite(tx,130,c,None,960),W/2,y,pop(u-a+.05,.13))
            else: tag(fr,tx,y if not('tot' in s) else SPLIT+130,u-a)
    A=0
    if 0<=ht<.5: A=30*(1-ht/.5)
    if land and 0<=u-land<.2: A=14*(1-(u-land)/.2)
    if A: fr=cv2.warpAffine(fr,np.float32([[1.05,0,-.025*W+A*math.sin(i*2.7)],[0,1.05,-.025*H+A*math.cos(i*3.3)]]),(W,H),borderMode=cv2.BORDER_REFLECT)
    rw=j if s is SH[1] and j<8 else s['n']-1-j if s.get('flash') and s['n']-j<=5 else None
    if rw is not None:   # tape rewind over the cut
        g=1-rw/8;fr=np.roll(fr,int(110*math.sin(i*2.2)*g),1);fr=cv2.addWeighted(fr,1-.5*g,np.roll(fr,int(160*g),0),.5*g,0);fr[::6]=(fr[::6]*(1-.6*g)).astype(np.uint8)
    fr[:400]=(fr[:400]*TOPF).astype(np.uint8);blit(fr,HEAD,W/2,265);return fr
if STILLS:
    cv2.imwrite(f'st_{NAME}.jpg',np.hstack([cv2.resize(frame(min(N-1,int(z*FPS))),(270,480),interpolation=cv2.INTER_AREA) for z in STILLS])[:,:,::-1]);print(NAME,round(T,2),'reveal',round(HF/FPS,2));sys.exit()
# ---- sound: almost quiet, ticking, a heartbeat, nothing, then the hit
a=src.index('# ---- sound');exec(src[a:src.index('for s in S:',a)]);c=src.index('fx=lambda n',a);exec(src[c:src.index('HT=HF/FPS',c)])
def lp(x,f): X=np.fft.rfft(x,axis=0);return np.fft.irfft(X/(1+(np.fft.rfftfreq(len(x),1/SR)/f)**4)[:,None],len(x),axis=0).astype(np.float32)
for s in SH:
    at,m=s['a'];n=int(s['n']/FPS*SR);x=A48[int(at*SR):int(at*SR)+n].copy();m0=m
    if m=='q': x=lp(x,420)
    x*=min(8,{'q':.040,'v':.20,'x':.16,'f':.13}[m]/(np.sqrt((x**2).mean())+1e-6));f=int(.02*SR);x[:f]*=np.linspace(0,1,f)[:,None];x[-f:]*=np.linspace(1,0,f)[:,None]
    if m=='f': h=int(.3*SR);x[-h:]=lp(x,300)[-h:]*np.linspace(1,.2,h)[:,None]   # the scream is pulled away, never finished
    if 'land' in s: k=int(s['land']*SR);h=int(.45*SR);x[max(0,k-h):k]*=np.linspace(1,0,min(h,k))[:,None]**2
    add(x,s['f0']/FPS)
HT=HF/FPS;LD=[s['f0']/FPS+s['land'] for s in SH if 'land' in s];land=LD[-1]
k=np.arange(int((land-.35-FD)*SR))/SR;dr=(np.sin(2*np.pi*55*k)+.6*np.sin(2*np.pi*58.3*k)+.35*np.sin(2*np.pi*110.4*k))*np.linspace(.02,.085,len(k))*np.minimum(1,(k[-1]-k)*12);add(np.repeat(dr[:,None],2,1).astype(np.float32),FD);e=norm(rev);add(e[::-1][:int(.5*SR)],FD-.1,.4);add(who,FD-.15,.45)
b=FD+.15
while b<land-.4: add(tone([62,55],.22,16),b,.5);add(tone([62,55],.2,18),b+.2,.3);b+=1.0-.5*b/land
sl=next((s for s in SH[::-1] if 'land' in s));tk=next((s['f0']/FPS for s in SH if 'top' in s and s not in SH[:2]),0)+.3
q=tk
while q<land-.32:
    u=(q-tk)/(land-tk);add(tone([2100,3300],.05,90),q,.05+.11*u);q+=.07+.42*u**2.6
for l in LD[:-1]: add(imp,l,.55);add(tone([1175*2**(LD.index(l)*2/12),2350*2**(LD.index(l)*2/12)],.6,7),l,.15)
add(imp,land,.55);add(tone([1320,1980,2640],.5,8),land,.12);add(imp,0,.4)
add(boom,HT,.9);add(sub,HT,.6)
for n in range(12): add(tone([1500+n*90],.05,60),HT+.1+n*.045,.10)
for n,f in enumerate([1568,2093,2637,3136]): add(tone([f,f*2],.9,5),HT+.75+n*.06,.12)
mix=mix[:int(T*SR)];mix=np.tanh(mix*1.1)*.84
wv=wave.open(f'm_{NAME}.wav','wb');wv.setnchannels(2);wv.setsampwidth(2);wv.setframerate(SR);wv.writeframes((mix*32000).astype(np.int16).tobytes());wv.close()
if os.environ.get('AUDIO'):   # sound only: keep the finished picture
    subprocess.run(['ffmpeg','-v','error','-y','-i',f'v5_{NAME}.mp4','-i',f'm_{NAME}.wav','-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-b:a','192k','-movflags','+faststart','-shortest',f'x5_{NAME}.mp4']);os.replace(f'x5_{NAME}.mp4',f'v5_{NAME}.mp4');sys.exit()
# no automatic levelling here: it would lift the quiet part and kill the jump
p=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-i',f'm_{NAME}.wav','-c:v','libx264','-preset','veryfast','-crf','18','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-movflags','+faststart','-shortest',f'v5_{NAME}.mp4'],stdin=subprocess.PIPE)
for i in range(N): p.stdin.write(frame(i).tobytes())
p.stdin.close();p.wait();print(NAME,round(T,2),'s reveal',round(HT,2))
