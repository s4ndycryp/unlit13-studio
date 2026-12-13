import numpy as np, wave, json
def rd(p):
    w=wave.open(p); return np.frombuffer(w.readframes(w.getnframes()),dtype=np.int16).astype(np.float64)/32768
def wr(p,d):
    w=wave.open(p,'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(48000); w.writeframes((np.clip(d,-1,1)*32767).astype(np.int16).tobytes()); w.close()
SR=48000; x=rd('narr.wav')
CUTS=[(6.75,0.5),(13.88,0.4),(19.4,1.2),(26.45,1.0),(29.65,0.9),(31.0,0.8),(35.75,0.6),(41.65,1.5)]
LEAD=0.1; TAIL=2.3
def shift(t): return LEAD+t+sum(g for c,g in CUTS if t>=c)
parts=[]; prev=0
for c,g in CUTS: parts+= [x[int(prev*SR):int(c*SR)], np.zeros(int(g*SR))]; prev=c
parts.append(x[int(prev*SR):])
y=np.concatenate([np.zeros(int(LEAD*SR))]+parts+[np.zeros(int(TAIL*SR))]); y*=0.9/np.abs(y).max(); wr('voice.wav',y)
W=json.load(open('words.json'))['words']
# fix Whisper's spellings to the script
FIX={"passed":"Past","threw":"through","2am,":"two A.M.","5.":"five.","ran,":"ran.","night,":"night.","bus,":"bus.","one,":"one.","me,":"me.","her,":"her.","Okafor,":"Okafor.","seat,":"seat.","doorway,":"doorway.","smiling,":"Smiling.","A.":"A:","B.":"B:","Get":"get","Call":"call","street,":"street.","and":"and","doors":"doors"}
out=[]
for w in W:
    t=FIX.get(w['text'],w['text']); out.append({"text":t,"a":round(shift(w['start']),3),"b":round(shift(w['end']),3)})
F=int(np.ceil(len(y)/SR*30)); json.dump({"frames":F,"words":out},open('timeline.json','w'),indent=0)
print("total",len(y)/SR,"frames",F)
print(" ".join(f"{w['text']}@{w['a']}" for w in out))
