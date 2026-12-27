"""Taxi part 2 without voice/body.wav (never on GitHub): sound of the first finished version (same voice timing) + the few new sounds. python3 taxi2/remix.py <first version.mp4>"""
import sys
BASE = sys.argv[1]
exec(open("taxi2/make.py").read().split("gate = np.ones(N)")[0])
c = at_(0, "glass") - .04
add(NOB + .2, snd("cloth", 0, .3, .1), .4); add(c, snd("slam"), .3); add(T[1] + .05, snd("metal", 0, .4, .2), .3); add(T[1] + .6, snd("metal", 0, .3, .2), .2)
add(BACK + .25, snd("breath", 0, .7, .3), .18); add(FAST, snd("boom"), .25); add(B_ + .55, snd("subdrop", 0, 1.2, .6), .3)
mix = np.pad(rd(BASE), (0, N))[:N] + .7 * sfx
with wave.open(f"{O}/mix.wav", "wb") as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(mix, -1.4, 1.4) / 1.4 * 32767).astype(np.int16).tobytes())
json.dump({"words": f"{V}/words_fixed.json", "hook": "", "dur": BT, "vend": round(BT - 3.0, 3), "phone": [], "top": 1440, "end_top": True, "embeds": [], "q": Q, "a": A, "b": B}, open(f"{P}/hf.json", "w"))
if not os.path.exists(f"{O}/ov_body.mov"): sp.run(["python3", "scripts/hf_overlay.py", P, "body"], check=True, stdout=sp.DEVNULL)
run("-i", f"{O}/render.mp4", "-i", f"{O}/ov_body.mov", "-i", f"{O}/mix.wav", "-filter_complex",
    "[0:v]scale=1440:2560:flags=lanczos,unsharp=5:5:0.4[u];[u][1:v]overlay=0:0:eof_action=pass,format=yuv420p[v];[2:a]volume=1.4,alimiter=limit=0.8:level=false,aresample=48000[a]",
    "-map", "[v]", "-map", "[a]", "-t", f"{BT}", "-c:v", "libx264", "-crf", "18", "-preset", "veryfast", "-c:a", "aac", "-b:a", "256k", "-movflags", "+faststart", OUT)
print("length", BT)
