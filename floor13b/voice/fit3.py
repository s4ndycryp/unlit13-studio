"""VALF narration at natural speed. The picture is retimed to it in the first 17.4 s (warp knots -> warp.json);
everything after the blackout shifts by D. Writes voice/voice.wav, warp.json, subs/part2.ass."""
import json, numpy as np, wave, os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
def rd(p):
    w=wave.open(p); d=np.frombuffer(w.readframes(w.getnframes()),dtype=np.int16).astype(np.float64).reshape(-1,w.getnchannels()).mean(1)/32768; return d,w.getframerate()
def wr(p,d,sr=48000):
    w=wave.open(p,'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes((np.clip(d,-1,1)*32767).astype(np.int16).tobytes()); w.close()
W=[x for x in json.load(open('valf_words.json'))['words'] if x.get('type','word')=='word']
P=[("I got back in the elevator.",.28),("That was my first mistake.",1.70),("I hit the lobby button so hard it cracked,",3.30),("and we started going down.",5.45),
("But the screen said 13.",7.20),("Then 13.",9.22),("Then 13.",10.46),("I pressed every button:",11.89),("12,",13.29),("six,",13.89),("one.",14.53),
("Nothing lit up",15.25),("except 13.",16.36),("Ding.",18.61),("The doors opened on my lobby,",19.81),("but it was daytime,",21.56),
("and there was a doorman I'd never seen before.",22.85),("I asked him what day it was.",25.27),("He stared at me for a long time.",26.89),
("On the mailboxes, my name was scratched out,",34.84),("and painted over it was Mrs. Okafor's.",37.74),("Behind me, the elevator doors were still open,",40.54),
("waiting for me.",44.37),("The screen above them said 13.",45.52),("From somewhere inside,",48.14),("I heard Mrs. Okafor call my name.",49.75),
("So what do I do?",52.44),("A,",53.78),("go back up and check my apartment,",54.40),("or B,",56.10),("ask the doorman what happened to me.",56.90),("Comment A or B for part three.",58.82)]
SUB={4:"But the screen said thirteen.",5:"Then thirteen.",6:"Then... thirteen.",8:"Twelve.",9:"Six.",10:"One.",11:"Nothing lit up.",12:"Except thirteen.",
     23:"The screen above them said thirteen.",27:"A:",28:"go back up and check my apartment.",29:"Or B:",2:"I hit the lobby button so hard it cracked,"}
ANC={1:(4,2.65),2:(8,5.05),4:(4,8.09),5:(1,9.41),6:(1,10.75),8:(0,13.33),9:(0,14.01),10:(0,14.65),12:(1,16.75)}
x,sr=rd('valf_narr.wav'); old,_=rd('voice_jesse_62s.wav')
rms=lambda a:np.sqrt((a[np.abs(a)>.01]**2).mean()); g=rms(old[:int(28*sr)])/rms(x)
segs=[]; WOFF=[]; k=0
for t,_ in P:
    n=len(t.split()); ws=W[k:k+n]; k+=n; parts=[]; offs=[]; acc=0
    for i,w in enumerate(ws):
        a=w['start']-(0.04 if i==0 else 0); b=(ws[i+1]['start'] if i+1<n else w['end']+0.07)
        if i+1<n and b-w['end']>0.3: b=w['end']+0.3
        offs.append(acc+(w['start']-a)); s_=x[int(a*sr):int(b*sr)]; acc+=len(s_)/sr; parts.append(s_)
    s=np.concatenate(parts)*g; f=int(.006*sr); s[:f]*=np.linspace(0,1,f); s[-f:]*=np.linspace(1,0,f); segs.append(s); WOFF.append(offs)
assert k==len(W)
GAP=0.14; Ln=lambda i: len(segs[i])/sr
# opening (phrases 0-12): natural speed; each anchored word lands where the picture will be warped to; keep the delivery's own gaps
st=[]
for i in range(13):
    want=(ANC[i][1]-WOFF[i][ANC[i][0]]) if i in ANC else P[i][1]-0.04
    st.append(max(want, st[-1]+Ln(i-1)+GAP if st else 0.2))
knots=[(0.0,0.0)]+[(ANC[i][1], st[i]+WOFF[i][ANC[i][0]]) for i in sorted(ANC)]
end0=st[12]+Ln(12); BL=max(17.4, end0+0.12); D=round((BL-17.4)*30)/30; BL=17.4+D
knots.append((17.4,BL))
# the rest: the old placements, shifted by D, natural speed (they already fit)
for i in range(13,len(P)): st.append(P[i][1]-0.04+D)
for i in range(13,len(P)-1):
    if st[i]+Ln(i)+0.1>st[i+1]: st[i+1]=st[i]+Ln(i)+0.1
N=len(old)+int(D*sr); out=np.zeros(N+sr)
door=old[int(29.30*sr):int(34.30*sr)]; o=int((29.30+D)*sr); out[o:o+len(door)]+=door
for i,s in enumerate(segs): o=int(st[i]*sr); out[o:o+len(s)]+=s
out=out[:N]; out*=0.9/np.abs(out).max(); wr('voice.wav',out)
json.dump({"knots":knots,"D":D,"total":N/sr},open('../warp.json','w'),indent=1)
for (a,b) in knots: print(f"picture {a:6.2f} -> {b:6.2f}")
print("D",D,"total",N/sr)
# subtitles
def ts(t): return f"0:{int(t//60):02d}:{t%60:05.2f}"
hdr=open('../subs/part2.ass').read().split('[Events]')[0]
ev=[(st[i],st[i]+Ln(i),"N",SUB.get(i,t.replace('13','thirteen'))) for i,(t,_) in enumerate(P)]
ev+= [(29.46+D,30.36+D,"D","Sir..."),(30.62+D,34.13+D,"D","Nobody's lived in 1212 for three years.")]
ev.sort(); col={"N":("NARRATOR","&H004DD8FF"),"D":("DOORMAN","&H004A6BFF")}
L=[]; CH=41.83+361/30+D-0.1
for j,(a,b,w,t) in enumerate(ev):
    b=min(b+0.15, ev[j+1][0]-0.02) if j+1<len(ev) else b+0.4; a+=0.03
    name,c=col[w]; top="\\an8\\pos(720,330)" if a>=CH else ""
    L.append(f"Dialogue: 0,{ts(a)},{ts(b)},Sub,,0,0,0,,{{{top}\\fad(50,60)\\fscx92\\fscy92\\t(0,90,\\fscx100\\fscy100)}}{{\\fs54\\c{c}\\bord5}}{name}\\N{{\\fs96\\c&H00FFFFFF&\\bord8}}{t}")
open('../subs/part2.ass','w').write(hdr+"[Events]\nFormat: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text\n"+"\n".join(L)+"\n")
