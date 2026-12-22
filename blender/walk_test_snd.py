import numpy as np,wave,sys
R=48000; N=R*10; t=np.arange(N)/R; rng=np.random.default_rng(3)
def lp(x,n): return np.convolve(x,np.ones(n)/n,"same")
a=(np.sin(2*np.pi*46*t)*.09+np.sin(2*np.pi*48.7*t)*.07+lp(rng.standard_normal(N),300)*.5)*np.clip(.35+t/9,0,1)
def add(at,x): i=int(at*R); a[i:i+len(x)]+=x[:N-i]
def env(d,k): n=int(d*R); return np.arange(n)/R, np.exp(-np.arange(n)/R*k)
for i,at in enumerate(np.arange(.42,6.1,.806)):
    s,e=env(.35,22); add(at,(np.sin(2*np.pi*(70-s*60)*s)*.6+lp(rng.standard_normal(len(s)),40)*1.6)*e*(.25+.09*i))
s,e=env(.5,3); add(3.0,(np.sign(np.sin(2*np.pi*100*s))*.05+rng.standard_normal(len(s))*.03)*(np.sin(2*np.pi*7.5*s)>0))
s,e=env(1.2,1); add(6.9,lp(rng.standard_normal(len(s)),12)*(np.sin(np.pi*s/1.2)**2)*(np.sin(2*np.pi*23*s)>.6)*.7)  # neck creak
a[int(8.35*R):int(8.9*R)]*=.03
s,e=env(1.1,3.5); add(8.9,(rng.standard_normal(len(s))*.45+np.sin(2*np.pi*(55-s*20)*s)*.9+sum(np.sin(2*np.pi*f*s*(1+.15*s)) for f in (523,554,587,880))*.12)*e)
a=np.int16(np.tanh(a)*30000)
w=wave.open(sys.argv[1],"wb"); w.setnchannels(1); w.setsampwidth(2); w.setframerate(R); w.writeframes(a.tobytes())
