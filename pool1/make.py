"""Drowning Is Silent: sound + captions + final 2K mp4 from out/pool1/render.mp4. Run from the repo root."""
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
# room: low drone + lapping water; it all drops out when the old man stops moving
stop = T[8] + .7
gate = np.where((t > stop) & (t < T[10]), .25, 1.0)
d = lib("drone"); d = np.tile(d, int(N / len(d)) + 1)[:N]
lap = np.convolve(rng.standard_normal(N), np.ones(60) / 60, "same") * (0.5 + 0.5 * np.sin(2 * np.pi * .45 * t + np.sin(t))) ** 3
sfx += (.02 * d / (np.sqrt(np.mean(d ** 2)) + 1e-9) * np.clip(.5 + t / BT, 0, 1.4) + .09 * lap) * gate
for s in np.arange(0.0, stop, .27): add(s + rng.uniform(-.05, .05), noise(.3, int(rng.uniform(6, 20)), 14), rng.uniform(.25, .5) * (.45 if s > 2.9 else 1))  # thrashing
add(0, lib("stinger"), .35); add(stop, thud(48, 1.4, 2.6), .5)
for s in T[1:]: add(s - .02, thud(60, .4, 10), .12)
add(T[11] - .1, noise(.45, 4, 9), .25)                      # whip turn
add(T[12], lib("impact", 1), .25)
for s in np.arange(T[14], T[15], .9): add(s, thud(52, .18, 22), .4); add(s + .22, thud(48, .18, 22), .28)  # heartbeat
add(T[15], noise(.9, 90, 3.5), 1.6); add(T[15], lib("whisper"), .25); add(T[15] + 2.6, lib("stinger", 1), .35)
add(T[17] + .3, noise(1.6, 40, 1.6), .7); add(T[17] + 1.3, lib("stinger"), .45)
voice = np.pad(rd(f"{V}/body.wav"), (0, N))[:N]; voice *= .9 / np.abs(voice).max()
env = np.convolve(np.abs(voice), np.ones(4800) / 4800, "same"); duck = 1 - .5 * np.clip(env / (env.max() + 1e-9) * 3, 0, 1)
mix = voice + sfx * duck; mix /= max(1, np.abs(mix).max() / .97)
with wave.open(f"{O}/mix.wav", "wb") as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype(np.int16).tobytes())
json.dump({"words": f"{V}/words_fixed.json", "hook": "", "dur": BT, "vend": round(BT - 5.0, 3), "phone": [], "top": 1440, "end_top": True,
           "embeds": [[0.0, "HOLLOW LANE BATHS\n2:12 AM"], [T[14] + 1.8, "NOT A\nSOUND"]], "q": "WHAT DO YOU DO?", "a": "PULL JAY OUT", "b": "HIT THE ALARM"}, open(f"{P}/hf.json", "w"))
sp.run(["python3", "scripts/hf_overlay.py", P, "body"], check=True, stdout=sp.DEVNULL)
run("-i", f"{O}/render.mp4", "-i", f"{O}/ov_body.mov", "-i", f"{O}/mix.wav", "-filter_complex",
    "[0:v]scale=1440:2560:flags=lanczos,unsharp=5:5:0.4[u];[u][1:v]overlay=0:0:eof_action=pass,format=yuv420p[v];[2:a]loudnorm=I=-14:TP=-1.5:LRA=11,alimiter=limit=0.8:level=false,aresample=48000[a]",
    "-map", "[v]", "-map", "[a]", "-t", f"{BT}", "-c:v", "libx264", "-crf", "18", "-preset", "veryfast", "-c:a", "aac", "-b:a", "256k", "-movflags", "+faststart", "drowning_is_silent.mp4")
print("length", BT)
