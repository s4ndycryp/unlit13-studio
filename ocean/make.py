"""Drained-ocean video: plates -> moving shots -> sound -> captions -> hook -> final mp4. Run from the repo root."""
import json, subprocess as sp, glob, wave, numpy as np
from faster_whisper import WhisperModel
import os, sys
B = "/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell"  # full chrome aborts here
os.environ.update(HYPERFRAMES_BROWSER_PATH=B, PRODUCER_HEADLESS_SHELL_PATH=B)
P, O, V = "ocean", "out/ocean", "ocean/voice"
SR = 48000; rng = np.random.default_rng(11)
def run(*a): sp.run(["ffmpeg", "-v", "error", "-y", *a], check=True)
def rd(p): return np.frombuffer(sp.run(["ffmpeg", "-v", "error", "-i", p, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout, np.float32).astype(float)
def wav(p, x):
    with wave.open(p, "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(x, -1, 1) * 32767).astype(np.int16).tobytes())
st = json.load(open(f"{V}/starts.json")); VEND = st["dur"]; BF = round((VEND + 2.8) * 30); BT = BF / 30
# ---- picture: (start s, plate, zoom per frame, pan x, pan y)
C = [(0, "hut", 16, 0, 0), (3.9, "void", 12, 0, 30), (6.77, "down", 9, 0, 40), (11.7, "wide", 7, 40, 0), (17.27, "ships", 10, -30, 0),
     (21.0, "signal", 8, 0, 0), (26.84, "torch", 11, -20, 10), (29.6, "closer", 18, 0, -20), (32.1, "climb", 9, 0, -50), (35.0, "neck", 14, 10, -20),
     (37.49, "people", 9, 45, 0), (40.0, "peoplef", 12, 0, -15), (42.46, "mum", 9, -25, 0), (47.44, "rise", 14, 0, -20), (49.3, "eye1", 10, 0, 0),
     (50.2, "eye2", 24, 0, 0), (52.66, "wideeye", 7, 0, 25)]
def blink(t):  # SOS: three short, three long, three short
    pat = [(.18, .16)] * 3 + [(.5, .18)] * 3 + [(.18, .16)] * 3; u = (t - 21.3) % 4.6; a = 0
    for on, off in pat:
        if a <= u < a + on: return True
        a += on + off
    return False
L = []
for i, (t0, n, z, px, py) in enumerate(C if "--keep" not in sys.argv else []):
    a = round(t0 * 30); b = round(C[i + 1][0] * 30) if i + 1 < len(C) else BF; N = b - a
    zp = (f"zoompan=z='1.04+{z/10000}*on':d=1:x='iw/2-iw/zoom/2+{px}*(on/{N}-.5)+5*sin(on/23)+2*sin(on/7.3)':"
          f"y='ih/2-ih/zoom/2+{py}*(on/{N}-.5)+4*sin(on/31)':s=1440x2560:fps=30")
    inp = ["-loop", "1", "-framerate", "30", "-i", f"{O}/p/p_{n}.png"]; fc = "[0:v]"
    if n == "signal":
        inp += ["-loop", "1", "-framerate", "30", "-i", f"{O}/p/p_signal0.png"]
        on = "+".join(f"between(n,{k},{k})" for k in range(N) if blink((a + k) / 30)) or "0"
        fc = f"[0:v][1:v]overlay=enable='not({on})',"
    fc += f"scale=1440:2560:flags=lanczos,{zp}"
    if n == "eye2": fc += ",eq=eval=frame:brightness='0.3*exp(-n/3)'"
    elif n in ("climb", "neck", "closer"): fc += ",eq=eval=frame:brightness='0.015*sin(n*.9)*sin(n*.23)'"
    if n in ("ships", "wide", "signal", "torch", "void"): fc += ",eq=gamma=1.25:saturation=1.08"
    fc += ",unsharp=5:5:0.5,noise=alls=3:allf=t,vignette=PI/5,format=yuv420p"
    run(*inp, "-filter_complex", fc, "-frames:v", str(N), "-c:v", "libx264", "-crf", "17", "-preset", "veryfast", f"{O}/s{i:02}.mp4"); L.append(f"file 's{i:02}.mp4'")
if L: open(f"{O}/s.txt", "w").write("\n".join(L) + "\n"); run("-f", "concat", "-safe", "0", "-i", f"{O}/s.txt", "-c", "copy", f"{O}/render2k.mp4")
print("picture done", flush=True)
# ---- sound
N = int(BT * SR); t = np.arange(N) / SR
def lib(cat, k=0): x = rd(sorted(glob.glob(f"sfxlib/{cat}/*.flac"))[k]); return x / (np.abs(x).max() + 1e-9)
def bed(x, gain):
    x = np.tile(x, int(N / len(x)) + 1)[:N]; return gain * x / (np.sqrt(np.mean(x ** 2)) + 1e-9)
sfx = np.zeros(N)
def add(at, x, g):
    i = int(at * SR)
    if 0 <= i < N: sfx[i:i + len(x)] += g * x[:N - i]
def thud(f, d, k): u = np.arange(int(d * SR)) / SR; return np.sin(2 * np.pi * (f - f * .4 * u / d) * u) * np.exp(-u * k) * np.minimum(1, u * 300)
def noisy(d, w, k): u = np.arange(int(d * SR)) / SR; return np.convolve(rng.standard_normal(len(u)), np.ones(w) / w, "same") * np.exp(-u * k) * np.minimum(1, u * 200)
sfx += bed(lib("wind"), .022) + bed(lib("drone"), .02) * np.clip(.4 + t / VEND, 0, 1.4)
add(.1, lib("door"), .35)
for i in range(C[0][0] * 30, int(VEND * 30), 1):  # the blinking light clicks
    s = i / 30
    if 21.3 <= s < 26.8 and blink(s) and not blink(s - 1 / 30): add(s, thud(900, .05, 90), .12)
for c, *_ in C[1:]: add(c - .02, thud(55, .5, 9), .22)
add(29.6, lib("riser"), .2)
for k, s in enumerate((32.3, 33.4, 34.6, 35.9)): add(s, lib("impact", k % 3), .3); add(s + .2, lib("creak", k % 3), .18)  # claws on rock
for s in np.arange(37.6, 46.8, .62): add(s, noisy(.22, 30, 20), .5)  # bare feet on sand
def roar(d):
    u = np.arange(int(d * SR)) / SR; f = 62 + 22 * np.sin(np.pi * u / d); ph = 2 * np.pi * np.cumsum(f) / SR
    x = sum(np.sin(ph * h + rng.random()) / h for h in range(1, 9)) * (1 + .6 * np.sin(2 * np.pi * 27 * u)) + noisy(d, 24, 0) * 3
    return np.tanh(x) * np.sin(np.pi * np.minimum(u / d, 1)) ** .6
add(44.9, roar(1.6), .12); add(50.15, lib("stinger"), .45); add(50.15, roar(2.3), .4); add(52.66, thud(45, 1.4, 2.5), .5)
voice = np.pad(rd(f"{V}/body.wav"), (0, N))[:N]; voice *= .9 / np.abs(voice).max()
env = np.convolve(np.abs(voice), np.ones(4800) / 4800, "same"); duck = 1 - .5 * np.clip(env / (env.max() + 1e-9) * 3, 0, 1)
mix = voice + sfx * duck; mix /= max(1, np.abs(mix).max() / .97); wav(f"{O}/mix.wav", mix)
# ---- hook words and layout
h = rd(f"{V}/hook.wav"); on = np.flatnonzero(np.abs(h) > .02); h = h[max(0, on[0] - 1000):on[-1] + 5000]; h *= .9 / np.abs(h).max()
m = WhisperModel("small.en", device="cpu", compute_type="int8")
W = [[w.word.strip().upper(), round(w.start + .05, 3)] for s in m.transcribe(np.interp(np.arange(0, len(h), 3), np.arange(len(h)), h).astype(np.float32), word_timestamps=True)[0] for w in s.words]
W[0][1] = 0.0; NT = round((len(h) / SR + .3) * 30); HL = NT / 30
k = next((i for i, w in enumerate(W) if w[0].startswith("AND")), len(W) // 3)
c1 = round(W[k][1] * 30); c2 = round(W[min(k + 5, len(W) - 1)][1] * 30)
SEGS = [(50.3, c1), (32.3, c2 - c1), (50.9, NT - c2)]
json.dump({"SEGS": SEGS, "L": HL, "NT": NT, "W": W}, open(f"{O}/hook.json", "w"))
x = np.zeros(int(HL * SR)); x[:len(h)] += h[:len(x)]
for s, g in ((0, .4), (c1 / 30, .25), (c2 / 30, .35)):
    r = lib("stinger", 1) if s == 0 else thud(50, .5, 8); i = int(s * SR); x[i:i + len(r)] += g * r[:len(x) - i]
x += .5 * roar(HL)[:len(x)] * np.linspace(0, .5, len(x)); x /= max(1, np.abs(x).max() / .97); wav(f"{O}/hook_audio.wav", x)
json.dump({"words": f"{V}/words_fixed.json", "hook": f"{O}/hook.json", "dur": BT, "vend": VEND, "phone": [],
           "embeds": [[1.3, "6:04 AM\nCORNWALL"], [33.0, "IT'S\nCLIMBING"]], "q": "WHAT DO YOU DO?", "a": "CLIMB DOWN", "b": "KEEP LOOKING"}, open(f"{P}/hf.json", "w"))
for mode in ("body", "hook"):
    sp.run(["python3", "scripts/hf_overlay.py", P, mode], check=True, stdout=sp.DEVNULL)
print("captions done", flush=True)
# ---- assemble: hook cold open (cuts of the body) + body
E = ["-c:v", "libx264", "-crf", "16", "-preset", "veryfast", "-pix_fmt", "yuv420p"]
parts = []
for j, (s, n) in enumerate(SEGS):
    run("-ss", f"{s}", "-i", f"{O}/render2k.mp4", "-frames:v", str(n), "-vf", "zoompan=z='1.06+0.002*in':d=1:x='iw/2-iw/zoom/2+14*sin(in*2.9)':y='ih/2-ih/zoom/2':s=1440x2560:fps=30,setsar=1,eq=contrast=1.08:saturation=1.1", *E, "-an", f"{O}/hk_{j}.mp4")
    parts.append(f"file 'hk_{j}.mp4'")
open(f"{O}/hk.txt", "w").write("\n".join(parts) + "\n")
run("-f", "concat", "-safe", "0", "-i", f"{O}/hk.txt", "-i", f"{O}/ov_hook.mov", "-filter_complex", "[0:v]fps=30[h];[h][1:v]overlay=0:0:eof_action=pass", "-frames:v", str(NT), *E, "-an", f"{O}/hook_v.mp4")
run("-i", f"{O}/render2k.mp4", "-i", f"{O}/ov_body.mov", "-filter_complex", "[0:v][1:v]overlay=0:0:eof_action=pass", "-frames:v", str(BF), *E, "-an", f"{O}/body.mp4")
run("-i", f"{O}/hook_v.mp4", "-i", f"{O}/body.mp4", "-i", f"{O}/hook_audio.wav", "-i", f"{O}/mix.wav", "-filter_complex",
    f"[0:v]settb=1/30,setpts=N/30/TB[h];[1:v]settb=1/30,setpts=N/30/TB[b];[h][b]concat=n=2:v=1:a=0[v];[2:a]apad,atrim=0:{HL}[ha];[3:a]apad,atrim=0:{BT}[ba];"
    "[ha][ba]concat=n=2:v=0:a=1,loudnorm=I=-14:TP=-1.5:LRA=11,alimiter=limit=0.8:level=false,aresample=48000[a]",
    "-map", "[v]", "-map", "[a]", "-c:v", "libx264", "-crf", "17", "-preset", "veryfast", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "256k", "-movflags", "+faststart", "drained_ocean.mp4")
run("-ss", f"{HL + 50.9}", "-i", "drained_ocean.mp4", "-frames:v", "1", "-q:v", "2", f"{O}/cover.jpg")
print("W", W); print("length", HL + BT)
