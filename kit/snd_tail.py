voice = np.pad(rd(f"{V}/body.wav"), (0, N))[:N]; voice *= .9 / np.abs(voice).max()
env = np.convolve(np.abs(voice), np.ones(4800) / 4800, "same"); talk = np.clip(env / (env.max() + 1e-9) * 3, 0, 1)
HH = globals().get("HOOK_HIT"); duck = .62 if HH is None else np.where(t < HH + 1.2, .4, .62)
mix = voice + sfx * (1 - duck * talk) + under * (1 - .45 * talk); mix /= max(1, np.abs(mix).max() / .97)
with wave.open(f"{O}/mix.wav", "wb") as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype(np.int16).tobytes())
AF = "loudnorm=I=-14:TP=-1.5:LRA=14," + (f"volume='1+0.45*between(t,0,0.7)+0.45*between(t,{HH - .05:.2f},{HH + .8:.2f})+0.2*between(t,0.7,{HH - .05:.2f})':eval=frame," if HH else "") + "alimiter=limit=0.8:level=false,aresample=48000"  # after loudnorm, which would even the hook out again
if os.environ.get("SOUND_ONLY"):  # new sound on the finished picture, in seconds
    run("-i", OUT, "-i", f"{O}/mix.wav", "-map", "0:v:0", "-map", "1:a", "-c:v", "copy", "-af", AF, "-c:a", "aac", "-b:a", "256k", "-t", f"{BT}", "-movflags", "+faststart", f"{O}/new.mp4"); os.replace(f"{O}/new.mp4", OUT); print("sound swapped", BT); raise SystemExit
W = json.load(open(f"{V}/words_fixed.json")); W["words"][0]["a"] = 0.0; json.dump(W, open(f"{V}/words_fixed.json", "w"))
json.dump({"words": f"{V}/words_fixed.json", "hook": "", "dur": BT, "vend": round(BT - 5.0, 3), "phone": [], "top": 1440, "end_top": True,
           "embeds": ([[T[1], STAMP]] if STAMP else []) + globals().get("EXTRA", []), "q": Q, "a": A, "b": B, **globals().get("CARD", {})}, open(f"{P}/hf.json", "w"))
if not os.environ.get("KEEP_OVERLAY"): sp.run(["python3", "scripts/hf_overlay.py", P, "body"], check=True, stdout=sp.DEVNULL)
run("-i", f"{O}/render.mp4", "-i", f"{O}/ov_body.mov", "-i", f"{O}/mix.wav", "-filter_complex",
    "[0:v]scale=1440:2560:flags=lanczos,unsharp=5:5:0.4[u];[u][1:v]overlay=0:0:eof_action=pass,format=yuv420p[v];[2:a]" + AF + "[a]",
    "-map", "[v]", "-map", "[a]", "-t", f"{BT}", "-c:v", "libx264", "-crf", "18", "-preset", "veryfast", "-c:a", "aac", "-b:a", "256k", "-movflags", "+faststart", OUT)
print("length", BT)
