import numpy as np, wave, subprocess
SR = 48000; N = SR * 10; t = np.arange(N) / SR; rng = np.random.default_rng(7)
def lp(x, fc):
    k = max(1, int(SR / fc / 2.5)); c = np.cumsum(np.concatenate([np.zeros(k), x])); return (c[k:] - c[:-k]) / k
def env(n, a, r): u = np.arange(n) / SR; return np.minimum(1, u / a) * np.exp(-u / r)
def add(b, t0, x, g=1): i = int(t0 * SR); j = min(N, i + len(x)); b[i:j] += g * x[: j - i]
out = np.zeros(N)
out += 0.05 * (np.sin(2*np.pi*55*t) + 0.7*np.sin(2*np.pi*55.5*t) + 0.4*np.sin(2*np.pi*82.4*t)) * np.interp(t, [0, 1, 7.3, 9.25, 9.3, 9.75, 10], [.5, 1, 1.3, 1.3, .2, 0, 0])
hum = np.sign(np.sin(2*np.pi*60*t)) * 0.012 + np.sin(2*np.pi*120*t) * 0.02; out += lp(hum, 3000) * np.interp(t, [0, 9.25, 9.3], [1, 1, 0])
for s in np.arange(0.25, 2.0, 0.56):  # footsteps on carpet
    n = int(.12*SR); add(out, s, lp(rng.standard_normal(n), 900) * env(n, .003, .03), .35)
for i in range(5):  # doors bang open, near to far
    for side, d in ((0, 0), (1, .06)):
        n = int(.35*SR); u = np.arange(n)/SR
        add(out, 2.1 + i*.12 + d + .15, (np.sin(2*np.pi*(80 - 30*u)*u)*env(n, .002, .08) + lp(rng.standard_normal(n), 2000)*env(n, .001, .03)), .6*(1 - i*.15))
for b in np.arange(3.4, 7.3, .62):  # heartbeat
    n = int(.22*SR); u = np.arange(n)/SR; x = np.sin(2*np.pi*(55-25*u/.22)*u)*env(n, .004, .06); add(out, b, x, .5); add(out, b+.2, x, .32)
n = int(2.5*SR); u = np.arange(n)/SR  # stinger on her face
add(out, 7.3, (sum(np.sign(np.sin(2*np.pi*f*u)) for f in (55, 55.6, 82.4))/3*env(n, .01, .9)*.35 + np.sin(2*np.pi*(2600+80*np.sin(2*np.pi*7*u))*u)*env(n, .01, .5)*.03))
n = int(1.8*SR); u = np.arange(n)/SR; add(out, 9.75, np.sin(2*np.pi*48*np.exp(-u*.6)*u)*env(n, .005, .8)*.6)  # lights die: sub hit
v = np.frombuffer(subprocess.run(["ffmpeg","-loglevel","error","-i","../public/sticktest/voice.wav","-ac","1","-ar",str(SR),"-f","f32le","-"],capture_output=True).stdout, np.float32)[:N].astype(float)
v = np.pad(v, (0, N-len(v))); v *= .8/np.abs(v).max()
ve = lp(np.abs(v), 8); ve /= ve.max(); out *= 1 - .5*np.clip(ve*3, 0, 1)
m = v + out; m /= max(1, np.abs(m).max()/.95)
with wave.open("mix.wav", "wb") as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((m*32767).astype(np.int16).tobytes())
