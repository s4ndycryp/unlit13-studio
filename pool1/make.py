"""It Can Hear You: sound + captions + final 2K mp4 from out/pool1/render.mp4. Run from the repo root."""
import json, subprocess as sp, glob, wave, numpy as np, os
B = "/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell"
os.environ.update(HYPERFRAMES_BROWSER_PATH=B, PRODUCER_HEADLESS_SHELL_PATH=B)
P, O, V, SR = "pool1", "out/pool1", "pool1/voice", 48000; rng = np.random.default_rng(5)
def run(*a): sp.run(["ffmpeg", "-v", "error", "-y", *a], check=True)
def rd(p): return np.frombuffer(sp.run(["ffmpeg", "-v", "error", "-i", p, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout, np.float32).astype(float)
L = json.load(open(f"{V}/body.json")); T = [l["start"] for l in L]; BT = round((L[-1]["end"] + 0.9) * 30) / 30; N = int(BT * SR); t = np.arange(N) / SR
def lib(cat, k=0): x = rd(sorted(glob.glob(f"sfxlib/{cat}/*.flac"))[k]); return x / (np.abs(x).max() + 1e-9)
sfx = np.zeros(N)
def add(at, x, g):
    i = int(at * SR)
    if 0 <= i < N: sfx[i:i + len(x)] += g * x[:N - i]
def noise(d, w, k): u = np.arange(int(d * SR)) / SR; return np.convolve(rng.standard_normal(len(u)), np.ones(w) / w, "same") * np.exp(-u * k) * np.minimum(1, u * 80)
def thud(f, d, k): u = np.arange(int(d * SR)) / SR; return np.sin(2 * np.pi * (f - f * .4 * u / d) * u) * np.exp(-u * k) * np.minimum(1, u * 300)
# quiet start, then each sound closer than the last
d = lib("drone"); d = np.tile(d, int(N / len(d)) + 1)[:N]
lap = np.convolve(rng.standard_normal(N), np.ones(60) / 60, "same") * (0.5 + 0.5 * np.sin(2 * np.pi * .4 * t + np.sin(t))) ** 3
ramp = np.interp(t, [0, T[1], T[3], T[8], T[13], T[16], BT], [1.0, .35, .6, 1.1, 1.4, 1.9, 2.2])
hush = np.where((t > T[5] + 1.3) & (t < T[6]), .2, 1.0)  # the tapping stops: nothing at all
sfx += (.02 * ramp * d / (np.sqrt(np.mean(d ** 2)) + 1e-9) + .06 * lap * (t < T[10])) * hush
def tap(at, g): add(at, thud(900, .09, 60), g); add(at, noise(.08, 3, 55), g * .5)
add(0, lib("whisper"), .3); add(.05, noise(.8, 30, 3), .6)
add(T[2] + 1.7, thud(70, .5, 8), .5)                                    # lamps off
for k, s in enumerate(np.arange(T[3] + .5, T[4], .62)): tap(s, .18 + .05 * k)
for s in T[4] + np.array([0, .5, 1.0]): tap(s, .55)
add(T[7], lib("impact", 1), .12); add(T[8], noise(2.4, 70, .9), .9); add(T[8] + 1.6, lib("stinger"), .3)
add(T[9] + .2, lib("whisper"), .3); add(T[10] + 1.2, lib("door"), .5)
for k, s in enumerate((0, .2, .4)): add(T[10] + 2.4 + s, thud(1300, .12, 25), .18)   # 9 9 9
for s in (T[13] + .4, T[13] + .65, T[14] + .4, T[14] + .65): add(s, thud(1100, .22, 14), .4)  # 5 5
for k, s in enumerate(np.arange(T[13] + 1.4, T[14], .34)): tap(s, .2 + .07 * k)
add(T[14] + 1.2, thud(48, 1.4, 2.6), .7); add(T[14] + 1.25, lib("stinger", 1), .25)
for s in np.arange(T[15], T[18], .8): add(s, thud(52, .18, 22), .45); add(s + .2, thud(48, .18, 22), .3)
add(T[16], lib("riser"), .3); add(T[16] + .6, lib("whisper"), .35)
add(T[18], lib("stinger"), .7); add(T[18], lib("impact"), .5)
voice = np.pad(rd(f"{V}/body.wav"), (0, N))[:N]; voice *= .9 / np.abs(voice).max()
env = np.convolve(np.abs(voice), np.ones(4800) / 4800, "same"); duck = 1 - .5 * np.clip(env / (env.max() + 1e-9) * 3, 0, 1)
mix = voice + sfx * duck; mix /= max(1, np.abs(mix).max() / .97)
with wave.open(f"{O}/mix.wav", "wb") as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype(np.int16).tobytes())
W = json.load(open(f"{V}/words_fixed.json")); W["words"][0]["a"] = 0.0; json.dump(W, open(f"{V}/words_fixed.json", "w"))
json.dump({"words": f"{V}/words_fixed.json", "hook": "", "dur": BT, "vend": round(BT - 5.0, 3), "phone": [], "top": 1440, "end_top": True,
           "embeds": [[T[1], "HOLLOW LANE BATHS\n2:12 AM"], [T[12] + 2.6, "PRESS\n55"]], "q": "WHAT DO YOU DO?", "a": "THROW THE PHONE", "b": "DON'T BREATHE"}, open(f"{P}/hf.json", "w"))
sp.run(["python3", "scripts/hf_overlay.py", P, "body"], check=True, stdout=sp.DEVNULL)
run("-i", f"{O}/render.mp4", "-i", f"{O}/ov_body.mov", "-i", f"{O}/mix.wav", "-filter_complex",
    "[0:v]scale=1440:2560:flags=lanczos,unsharp=5:5:0.4[u];[u][1:v]overlay=0:0:eof_action=pass,format=yuv420p[v];[2:a]loudnorm=I=-14:TP=-1.5:LRA=11,alimiter=limit=0.8:level=false,aresample=48000[a]",
    "-map", "[v]", "-map", "[a]", "-t", f"{BT}", "-c:v", "libx264", "-crf", "18", "-preset", "veryfast", "-c:a", "aac", "-b:a", "256k", "-movflags", "+faststart", "it_can_hear_you.mp4")
print("length", BT)
