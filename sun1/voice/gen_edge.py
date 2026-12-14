# Sun narrator: Edge "Brian" with per-line delivery. w = whisper (pitch removed by phase randomising, blended), p = panicked (faster, higher)
import certifi; certifi.where = lambda: "/root/.ccr/ca-bundle.crt"
import asyncio, os, re, subprocess, numpy as np, soundfile as sf
V = "/home/user/shorts/sun1/voice"; SR = 48000
STYLE = {"hook": "p", "l01": "p", "l04": "p", "l05": "p", "l06": "w", "l07": "p", "l08": "p", "l09": "w", "l10": "w", "l11": "w", "l12": "w", "l13": "w", "l14": "p", "l15": "p"}
PROS = {"": ("-6%", "+0Hz"), "w": ("-10%", "-2Hz"), "p": ("+12%", "+6Hz")}
jobs = {}
import sys; ONLY = sys.argv[1:]
for l in open("/home/user/shorts/sun1/SCRIPT.txt").read().splitlines():
    m = re.match(r"\s*(\d+)\. (?:[PD]: )?(.*)", l)
    if m: jobs[f"l{int(m[1]):02d}"] = m[2]
    if l.startswith("HOOK: "): jobs["hook"] = l[6:]
def whisper(x):  # keep the spectral envelope, scramble phase -> breathy, no pitch; blend for clarity
    n, h = 1024, 256; w = np.hanning(n); fr = [np.fft.rfft(w * x[i:i + n]) for i in range(0, len(x) - n, h)]
    y = np.zeros(len(x)); rng = np.random.default_rng(1)
    for k, F in enumerate(fr): y[k * h:k * h + n] += w * np.fft.irfft(np.abs(F) * np.exp(2j * np.pi * rng.random(len(F))), n)
    y /= np.abs(y).max() + 1e-9; return 0.75 * y + 0.35 * x / (np.abs(x).max() + 1e-9)
async def go():
    import edge_tts
    for k, t in jobs.items():
        if ONLY and k not in ONLY: continue
        r, p = PROS[STYLE.get(k, "")]
        for tr in range(4):
            try: await edge_tts.Communicate(t, "en-US-BrianMultilingualNeural", rate=r, proxy=os.environ.get("HTTPS_PROXY")).save("/tmp/_e.mp3"); break
            except Exception: await asyncio.sleep(3)
        x = np.frombuffer(subprocess.run(["ffmpeg", "-loglevel", "error", "-i", "/tmp/_e.mp3", "-af", "asetrate=24000*1.04,aresample=24000" if STYLE.get(k) == "p" else "anull", "-ar", str(SR), "-ac", "1", "-f", "f32le", "-"], capture_output=True).stdout, np.float32).astype(np.float64)
        if STYLE.get(k) == "w": x = whisper(x)
        sf.write(f"{V}/qw/{k}_6.wav", x.astype(np.float32), SR); print(k, STYLE.get(k, "-"), round(len(x) / SR, 2), flush=True)
asyncio.run(go())
