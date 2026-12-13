import numpy as np, soundfile as sf
SR=48000; T=6.1; n=int(SR*T); t=np.arange(n)/SR
v,sr=sf.read("raw.wav"); v=np.pad(v,(0,max(0,n-len(v))))[:n]
m=np.zeros(n); rng=np.random.default_rng(4)
def env(a,d): x=np.zeros(n); i=int(a*SR); L=min(n-i,int(d*SR)); x[i:i+L]=np.exp(-np.arange(L)/SR*5/d); return x
# drone rising to the DON'T hit, then held low
dr=(np.sin(2*np.pi*41*t)+.6*np.sin(2*np.pi*61.5*t)+.3*np.sin(2*np.pi*82*t))
m+=dr*np.clip(t/2.4,0,1)**1.5*.10
riser=np.convolve(rng.standard_normal(n),np.ones(60)/60,'same')*np.clip((t-.6)/1.85,0,1)**3*(t<2.47)*.5
m+=riser
# phone buzzes
for s in (.12,.42):
    i=int(s*SR);L=int(.2*SR);bz=np.sign(np.sin(2*np.pi*165*np.arange(L)/SR))*.12*np.hanning(L);m[i:i+L]+=bz
def boom(s,g=1):
    e=env(s,1.4); f=55*np.exp(-np.clip(t-s,0,None)*2)+32
    ph=np.cumsum(2*np.pi*f/SR); return g*(.9*np.sin(ph)*e+.35*rng.standard_normal(n)*env(s,.12))
m+=boom(2.47)
# reveal sting: dissonant high cluster with tremolo
s=3.73; e=np.clip((t-s)/.05,0,1)*np.exp(-np.clip(t-s,0,None)*.9)*(t>=s)
m+=e*.07*(np.sin(2*np.pi*880*t)+np.sin(2*np.pi*932*t)+np.sin(2*np.pi*622*t))*(1+.5*np.sin(2*np.pi*11*t))
# heartbeats on a 0.6 s grid
for s in (3.85,4.45,5.05):
    for o,g in ((0,1),(.16,.7)):
        e=env(s+o,.18); m+=g*.55*np.sin(2*np.pi*48*t)*e
m+=boom(5.77,1.1)
w=np.cumsum(rng.standard_normal(n))*0; 
mix=v*1.0+m*.55
mix/=np.max(np.abs(mix))*1.05
sf.write("hook_mix.wav",np.stack([mix,mix],1),SR)
