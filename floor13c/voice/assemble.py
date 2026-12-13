import numpy as np, wave, json
def rd(p):
    w=wave.open(p); return np.frombuffer(w.readframes(w.getnframes()),dtype=np.int16).astype(np.float64)/32768
def wr(p,d):
    w=wave.open(p,'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(48000); w.writeframes((np.clip(d,-1,1)*32767).astype(np.int16).tobytes()); w.close()
SR=48000; A={'n':rd('narr.wav'),'d':rd('door.wav')}
rms=lambda a:np.sqrt((a[np.abs(a)>.01]**2).mean()); A['d']*=rms(A['n'])/rms(A['d'])
# (src, a, b, gap_before, [(local start, local end, text), ...])
C=[('n',0,2.5,0.25,[(0,1.0,"So I asked him."),(1.0,2.34,"What happened to me?")]),
 ('d',0,7.3,0.5,[(0,2.98,"You went up to thirteen, Mr. Hayes."),(3.63,4.70,"Three years ago."),(5.64,7.02,"You never came down.")]),
 ('n',2.6,7.0,0.6,[(2.68,4.25,"Then my phone buzzed."),(4.56,6.90,"A text, from an unknown number.")]),
 ('n',7.05,8.6,0.8,[(7.22,8.41,"\"Don't listen to him.\"")]),
 ('n',8.7,13.2,0.5,[(8.82,9.54,"I looked up."),(9.77,11.26,"The doorman was smiling."),(11.49,13.07,"He hadn't smiled once.")]),
 ('d',7.6,12.24,0.5,[(7.71,8.60,"Mr. Hayes..."),(9.16,10.60,"someone's been waiting for you."),(11.24,12.03,"Downstairs.")]),
 ('n',13.3,14.45,0.7,[(13.42,14.34,"Another text.")]),
 ('n',14.5,17.7,0.7,[(14.62,15.87,"\"He isn't the doorman.\""),(16.15,17.50,"\"Don't go to the basement.\"")]),
 ('n',17.75,23.5,0.6,[(17.87,19.82,"Then one more message came in."),(20.07,22.02,"And this time, I knew the number."),(22.35,23.34,"It was mine.")]),
 ('n',23.55,26.6,0.9,[(23.67,24.29,"\"It's me.\""),(24.56,25.63,"\"Three years ago.\""),(26.00,26.53,"\"Run.\"")]),
 ('n',26.9,37.44,1.3,[(27.05,28.45,"So what do I do?"),(28.76,29.16,"A:"),(29.35,31.15,"follow the doorman to the basement."),(31.41,32.26,"Or B:"),(32.48,34.76,"trust the texts, and run for the street."),(35.02,37.29,"Comment A or B for part four.")])]
t=0; out=[]; ph=[]
for src,a,b,gap,P in C:
    t+=gap; seg=A[src][int(a*SR):int(b*SR)].copy(); f=int(.008*SR); seg[:f]*=np.linspace(0,1,f); seg[-f:]*=np.linspace(1,0,f)
    out.append((t,seg))
    for la,lb,tx in P: ph.append({"who":"N" if src=='n' else "D","a":round(t+la-a,3),"b":round(t+lb-a,3),"text":tx})
    t+=len(seg)/SR
TOT=t+1.6; buf=np.zeros(int(TOT*SR))
for t0,s in out: i=int(t0*SR); buf[i:i+len(s)]+=s
buf*=0.9/np.abs(buf).max(); wr('voice.wav',buf)
F=int(np.ceil(TOT*30)); json.dump({"frames":F,"phrases":ph},open('timeline.json','w'),indent=0)
print("total",TOT,"frames",F)
for p in ph: print(f"{p['who']} {p['a']:6.2f}-{p['b']:6.2f} {p['text']}")
